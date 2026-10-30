// ---------- Week planner + ItGetsBetter export ----------
// One list of meal entries ({ date, slot, portions, recipeId }) kept in
// localStorage, shown per day for the chosen range. Generate fills every
// enabled slot (breakfast / lunch / dinner / snack) for the range with the
// shared generator in planning.js, so the whole range is priced as one
// shopping list. There are no meal times: the export only says which slot.

const WEEK_PLAN_KEY = "tallyAndThymeWeekPlan";
const SAVED_MENUS_KEY = "tallyAndThymeSavedMenus";
const CURRENT_PLAN_KEY = "tallyAndThymeCurrentPlan";
const SLOT_LABELS = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", snack: "Snack" };
const DEFAULT_PATTERN = ["breakfast", "lunch", "dinner"];
const DEFAULT_RANGE_BUDGET = 100;
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
// Fill order when generating: dinners first, since they open the most
// packs, so lunches, breakfasts and snacks can finish them.
const GENERATE_ORDER = ["dinner", "lunch", "breakfast", "snack"];

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function readJSON(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

// ---------- Local dates (YYYY-MM-DD, no timezone) ----------
const pad = (n) => String(n).padStart(2, "0");
function toISODate(d) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function parseISODate(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function addDays(s, n) {
  const d = parseISODate(s);
  d.setDate(d.getDate() + n);
  return toISODate(d);
}
// 0 = Monday ... 6 = Sunday
const weekdayIndex = (s) => (parseISODate(s).getDay() + 6) % 7;
// Monday-to-Sunday week containing today.
function currentWeek() {
  const today = new Date();
  const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ((today.getDay() + 6) % 7));
  const from = toISODate(monday);
  return { from, to: addDays(from, 6) };
}
function datesInRange(from, to) {
  const out = [];
  for (let d = from; d <= to && out.length < 366; d = addDays(d, 1)) out.push(d);
  return out;
}

// ---------- State ----------
// pattern:     slots Generate fills on every day
// dayPatterns: per-day overrides of `pattern`, { date: [slots] }
// fixed:       [{ id, slot, recipeId, weekdays: [0-6] }], placed first
function loadState() {
  const s = readJSON(WEEK_PLAN_KEY, {});
  const validSlots = (list) => Array.isArray(list) ? list.filter(x => MEAL_SLOTS.includes(x)) : null;
  return {
    // Entries from before slots replaced times may still carry `time`; it's ignored.
    entries: Array.isArray(s.entries) ? s.entries : [],
    kcalTarget: typeof s.kcalTarget === "number" ? s.kcalTarget : null,
    pattern: validSlots(s.pattern) || [...DEFAULT_PATTERN],
    dayPatterns: s.dayPatterns && typeof s.dayPatterns === "object" ? s.dayPatterns : {},
    fixed: Array.isArray(s.fixed) ? s.fixed : [],
    budget: typeof s.budget === "number" ? s.budget : DEFAULT_RANGE_BUDGET,
  };
}
let state = loadState();
let range = currentWeek();
let regenerateAttempt = 0;
let lastGenerateFingerprint = null;

function persistState() {
  try {
    localStorage.setItem(WEEK_PLAN_KEY, JSON.stringify(state));
  } catch {}
}
const newEntryId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const recipeById = (id) => RECIPES.find(r => r.id === id);
const SORTED_RECIPES = [...RECIPES].sort((a, b) => a.name.localeCompare(b.name));
const recipesForSlot = (slot) => SORTED_RECIPES.filter(r => mealsOf(r).includes(slot));
const slotsForDay = (date) => state.dayPatterns[date] || state.pattern;
const slotOrder = (slot) => MEAL_SLOTS.indexOf(slot);
const randomFrom = (list) => list[Math.floor(Math.random() * list.length)];

// ---------- Generate ----------
// Replaces the range's meals: fixed meals first (as locked picks), then
// every other enabled slot, all through one generateSlots call so packs are
// shared across the whole range. A slot type can run out of unique options
// (e.g. 14 snacks from 9 snack items); then a second pass allows repeats
// by relabelling earlier picks, which keeps them in the costing but out of
// the "already used in this slot" check.
function generateRange() {
  const days = datesInRange(range.from, range.to);
  const locked = [];
  const open = [];
  days.forEach(date => {
    slotsForDay(date).forEach(slot => {
      const rule = state.fixed.find(f => f.slot === slot && f.weekdays.includes(weekdayIndex(date)) && recipeById(f.recipeId));
      if (rule) locked.push({ slot, date, recipe: recipeById(rule.recipeId) });
      else open.push({ slot, date });
    });
  });
  // Like the main page: recipes marked "not for a month" are left out.
  const eaten = loadEatenLog();
  const pools = Object.fromEntries(MEAL_SLOTS.map(slot => [slot, RECIPES.filter(r => mealsOf(r).includes(slot) && !eaten[r.id])]));
  const requests = open
    .sort((a, b) => GENERATE_ORDER.indexOf(a.slot) - GENERATE_ORDER.indexOf(b.slot) || a.date.localeCompare(b.date))
    .map(r => ({ ...r, pool: pools[r.slot] }));

  const weights = goalWeights();
  const fingerprint = [range.from, range.to, state.budget, JSON.stringify(state.pattern), JSON.stringify(state.dayPatterns),
    JSON.stringify(state.fixed), JSON.stringify(weights), settings.strictGroups, JSON.stringify(pantryStock), JSON.stringify(eaten)].join("|");
  regenerateAttempt = fingerprint === lastGenerateFingerprint ? regenerateAttempt + 1 : 0;
  lastGenerateFingerprint = fingerprint;
  const options = { strictGroups: settings.strictGroups, weights };

  let { picks, unfilled } = generateSlots(state.budget, requests, regenerateAttempt, { ...options, locked });
  while (unfilled.length) {
    const before = unfilled.length;
    const relabelled = picks.map(p => ({ ...p, slot: `${p.slot}:earlier`, realSlot: p.realSlot || p.slot }));
    const next = generateSlots(state.budget, unfilled, regenerateAttempt, { ...options, locked: relabelled });
    picks = next.picks.map(p => ({ ...p, slot: p.realSlot || p.slot }));
    unfilled = next.unfilled;
    if (unfilled.length === before) break; // budget, not variety, is what's short
  }

  state.entries = state.entries.filter(e => e.date < range.from || e.date > range.to);
  picks.forEach(p => state.entries.push({ id: newEntryId(), date: p.date, slot: p.slot, portions: 1, recipeId: p.recipe.id }));
  persistState();
  const total = locked.length + requests.length;
  statusEl.textContent = unfilled.length
    ? `Filled ${total - unfilled.length} of ${total} meals; the budget ran out for ${unfilled.length}. Raise the budget or turn some meals off.`
    : `Filled ${total} meal${total === 1 ? "" : "s"}.`;
  render();
}

const entriesInRange = (from, to) => state.entries
  .filter(e => e.date >= from && e.date <= to && recipeById(e.recipeId))
  .sort((a, b) => a.date.localeCompare(b.date) || slotOrder(a.slot) - slotOrder(b.slot));

function downloadExport() {
  const data = buildItGetsBetterExport(entriesInRange(range.from, range.to), range.from, range.to, state.kcalTarget);
  downloadJSON(data, `itgetsbetter-meal-plan-${toISODate(new Date())}.json`);
  statusEl.textContent = `Exported ${data.plan.length} meal${data.plan.length === 1 ? "" : "s"} (${data.recipes.length} recipe${data.recipes.length === 1 ? "" : "s"}) for ${range.from} to ${range.to}.`;
}

// ---------- UI ----------
const fromInput = document.getElementById("rangeFrom");
const toInput = document.getElementById("rangeTo");
const kcalInput = document.getElementById("kcalTarget");
const budgetInput = document.getElementById("rangeBudget");
const patternEl = document.getElementById("patternOptions");
const generateNoteEl = document.getElementById("generateNote");
const fillSource = document.getElementById("fillSource");
const fixedCountEl = document.getElementById("fixedCount");
const fixedListEl = document.getElementById("fixedList");
const fixedSlotEl = document.getElementById("fixedSlot");
const fixedRecipeEl = document.getElementById("fixedRecipe");
const fixedDaysEl = document.getElementById("fixedDays");
const shoppingEl = document.getElementById("shopping");
const daysEl = document.getElementById("days");
const statusEl = document.getElementById("planStatus");

const slotChips = (selected, attr) => MEAL_SLOTS.map(slot =>
  `<button type="button" class="pl-tag${selected.includes(slot) ? " active" : ""}" ${attr}="${slot}" aria-pressed="${selected.includes(slot)}">${SLOT_LABELS[slot]}</button>`
).join("");

function renderGeneratePanel() {
  patternEl.innerHTML = slotChips(state.pattern, "data-pattern");
  budgetInput.value = state.budget;
  const goal = settings.goal === "custom" ? "your custom mix" : `"${PLAN_GOALS[settings.goal].label}"`;
  generateNoteEl.textContent = `Replaces the meals in this range. Uses the plan goal from the main page (${goal}) and your pantry.`;
}

// ---------- Fixed meals ----------
let fixedDraftDays = [0, 1, 2, 3, 4];

function recipeOptions(list, selectedId) {
  return list.map(r =>
    `<option value="${r.id}"${r.id === selectedId ? " selected" : ""}>${escapeHtml(r.name)}</option>`
  ).join("");
}

function renderFixed() {
  fixedCountEl.textContent = state.fixed.length ? `${state.fixed.length} set` : "none";
  fixedListEl.innerHTML = state.fixed.length
    ? state.fixed.map(f => {
      const r = recipeById(f.recipeId);
      const days = f.weekdays.length === 7 ? "every day" : f.weekdays.map(i => WEEKDAYS[i]).join(", ");
      return `<div class="pl-pantry-row owned" data-fixed="${f.id}">
        <div class="pl-pantry-name">${SLOT_LABELS[f.slot]}: ${escapeHtml(r ? r.name : f.recipeId)} <span class="pl-pantry-pack">${days}</span></div>
        <button type="button" class="pl-plan-btn" data-action="remove-fixed" title="Remove">×</button>
      </div>`;
    }).join("")
    : `<p class="pl-setting-help">No fixed meals yet.</p>`;
  if (!fixedSlotEl.options.length) {
    fixedSlotEl.innerHTML = MEAL_SLOTS.map(s => `<option value="${s}"${s === "breakfast" ? " selected" : ""}>${SLOT_LABELS[s]}</option>`).join("");
  }
  const keep = fixedRecipeEl.value;
  fixedRecipeEl.innerHTML = recipeOptions(recipesForSlot(fixedSlotEl.value), keep);
  fixedDaysEl.innerHTML = WEEKDAYS.map((d, i) =>
    `<button type="button" class="pl-tag${fixedDraftDays.includes(i) ? " active" : ""}" data-weekday="${i}">${d}</button>`
  ).join("");
}

fixedSlotEl.addEventListener("change", renderFixed);
fixedDaysEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-weekday]");
  if (!btn) return;
  const i = Number(btn.dataset.weekday);
  fixedDraftDays = fixedDraftDays.includes(i) ? fixedDraftDays.filter(x => x !== i) : [...fixedDraftDays, i].sort();
  renderFixed();
});
document.getElementById("fixedAddBtn").addEventListener("click", () => {
  if (!fixedRecipeEl.value || !fixedDraftDays.length) return;
  state.fixed.push({ id: newEntryId(), slot: fixedSlotEl.value, recipeId: fixedRecipeEl.value, weekdays: [...fixedDraftDays] });
  persistState();
  renderFixed();
});
fixedListEl.addEventListener("click", (e) => {
  const row = e.target.closest("[data-fixed]");
  if (!row || !e.target.closest("[data-action='remove-fixed']")) return;
  state.fixed = state.fixed.filter(f => f.id !== row.dataset.fixed);
  persistState();
  renderFixed();
});

// ---------- Fill dinners from a dinner plan ----------
// A main-page plan as [{ day, slot, recipeId }]. The current plan and saved
// menus from before meal slots are plain dinner lists: one dinner per day.
function planPicks(saved) {
  if (Array.isArray(saved)) return saved.map((recipeId, i) => ({ day: i + 1, slot: "dinner", recipeId }));
  return saved && Array.isArray(saved.picks) ? saved.picks : [];
}
const menuPicks = (m) => (m.picks ? m.picks : planPicks(m.recipeIds));
const describePicks = (picks) => {
  const dinners = picks.every(p => p.slot === "dinner");
  return `${picks.length} ${dinners ? "dinner" : "meal"}${picks.length === 1 ? "" : "s"}`;
};

function renderFillSources() {
  const options = [];
  const current = planPicks(readJSON(CURRENT_PLAN_KEY, []));
  if (current.length) options.push(`<option value="current">Last generated plan (${describePicks(current)})</option>`);
  readJSON(SAVED_MENUS_KEY, []).forEach(m => {
    options.push(`<option value="menu:${escapeHtml(m.id)}">Saved: ${escapeHtml(m.name)} (${describePicks(menuPicks(m))})</option>`);
  });
  fillSource.innerHTML = options.length
    ? options.join("")
    : `<option value="">Generate or save a plan on the main page first</option>`;
}

function fillPicks() {
  const v = fillSource.value;
  if (v === "current") return planPicks(readJSON(CURRENT_PLAN_KEY, []));
  if (v.startsWith("menu:")) {
    const menu = readJSON(SAVED_MENUS_KEY, []).find(m => m.id === v.slice(5));
    return menu ? menuPicks(menu) : [];
  }
  return [];
}

// Lay the chosen plan over the range: its day 1 on the start date, and so
// on, until its days or the range run out. Only the meals the plan has
// (e.g. just dinners) are replaced; other meals in the range stay.
function fillFromPlan() {
  const picks = fillPicks().filter(p => recipeById(p.recipeId));
  if (!picks.length) return;
  const days = datesInRange(range.from, range.to);
  const slots = new Set(picks.map(p => p.slot));
  state.entries = state.entries.filter(e => !(slots.has(e.slot) && e.date >= range.from && e.date <= range.to));
  picks.filter(p => p.day <= days.length).forEach(p => {
    state.entries.push({ id: newEntryId(), date: days[p.day - 1], slot: p.slot, portions: 1, recipeId: p.recipeId });
  });
  persistState();
  render();
}

// ---------- Shopping list for the range ----------
// Every entry counts as one cooked recipe (3 servings), priced together
// with pack sharing and the pantry, like the dinner page's ledger.
function renderShopping() {
  const planned = entriesInRange(range.from, range.to);
  if (!planned.length) {
    shoppingEl.innerHTML = "";
    return;
  }
  const result = buildPlanResult(planned.map(e => recipeById(e.recipeId)), state.budget, planned.length);
  const rows = result.ledger.map(row => `
    <div class="pl-ledger-row${row.fromPantry && !row.packs ? " covered" : ""}">
      <div class="pl-ledger-line1">
        <span class="pl-ledger-name">${escapeHtml(row.name)}</span>
        <span class="pl-ledger-price">${row.packs ? eur(row.cost) : "have"}</span>
      </div>
      <div class="pl-ledger-meta">${formatAmount(row.key, row.amount)} needed${row.fromPantry ? `, ${formatAmount(row.key, row.fromPantry)} from pantry` : ""} → ${row.packs ? `${row.packs} × ${escapeHtml(row.packLabel)}` : "in your pantry"} · ${row.meals} meal${row.meals === 1 ? "" : "s"}</div>
    </div>`).join("");
  // Nutrition: daily average per person (entries x portions) vs reference.
  let nutritionHTML = "";
  if (HAS_NUTRITION) {
    const days = datesInRange(range.from, range.to).length;
    const total = sumNutrition(planned.map(e => ({ recipe: recipeById(e.recipeId), portions: e.portions })));
    const perDay = Object.fromEntries(Object.entries(total).map(([k, v]) => [k, v / days]));
    nutritionHTML = `
    <details class="pl-drawer pl-shopping-list">
      <summary>Nutrition <span class="pl-tab-badge">${Math.round(100 * coverageShare(perDay, REFERENCE_INTAKE))}% average coverage</span></summary>
      <div class="pl-drawer-body">
        <p class="pl-panel-intro">Daily average per person over these ${days} day${days === 1 ? "" : "s"} (portions included), compared with the daily reference intake for an average adult. Empty slots count as nothing eaten. Pick the "Balanced nutrition" goal on the main page to cover more.</p>
        ${nutrientBarsHTML(perDay, REFERENCE_INTAKE)}
        <p class="pl-nutri-source">${NUTRITION_SOURCE}.</p>
      </div>
    </details>`;
  }
  shoppingEl.innerHTML = `
    <div class="pl-footer pl-range-summary">
      <div><span class="label">Meals</span>${planned.length}</div>
      <div><span class="label">Shopping</span>${eur(result.spent)}</div>
      <div><span class="label">Budget left</span><span class="${result.remaining < 0 ? "over" : "under"}">${eur(result.remaining)}</span></div>
      <div><span class="label">Left in packs</span>≈ ${eur(result.leftover)}</div>
    </div>
    <details class="pl-drawer pl-shopping-list">
      <summary>Shopping list <span class="pl-tab-badge">${result.ledger.filter(r => r.packs).length} to buy</span></summary>
      <div class="pl-drawer-body pl-shopping-rows">${rows}</div>
    </details>${nutritionHTML}`;
}

// ---------- Days ----------
function entryRowHTML(e) {
  const r = recipeById(e.recipeId);
  const options = recipesForSlot(e.slot);
  if (r && !options.includes(r)) options.unshift(r);
  return `
    <div class="pl-plan-row" data-id="${e.id}">
      <select class="pl-input" data-field="slot" aria-label="Meal">
        ${MEAL_SLOTS.map(s => `<option value="${s}"${s === e.slot ? " selected" : ""}>${SLOT_LABELS[s]}</option>`).join("")}
      </select>
      <input type="number" class="pl-input pl-plan-portions" data-field="portions" min="0.25" step="0.25" value="${e.portions}" title="Portions" aria-label="Portions" />
      <select class="pl-input pl-plan-recipe" data-field="recipeId" aria-label="Recipe">${recipeOptions(options, e.recipeId)}</select>
      <span class="pl-plan-kcal">${r ? Math.round(r.calories * e.portions) + " kcal" : ""}</span>
      <button type="button" class="pl-plan-btn" data-action="switch" title="Switch to a random ${SLOT_LABELS[e.slot].toLowerCase()} option">⇄</button>
      <button type="button" class="pl-plan-btn pl-plan-later" data-action="later" title="Not for a month: keep this recipe out of plans for ${EATEN_COOLDOWN_DAYS} days and swap in another">Not for a month</button>
      <button type="button" class="pl-plan-btn" data-action="remove" title="Remove">×</button>
    </div>`;
}

function renderDays() {
  const days = datesInRange(range.from, range.to);
  if (!days.length) {
    daysEl.innerHTML = `<div class="pl-warn">The end date is before the start date.</div>`;
    return;
  }
  daysEl.innerHTML = days.map(date => {
    const entries = state.entries
      .filter(e => e.date === date)
      .sort((a, b) => slotOrder(a.slot) - slotOrder(b.slot));
    const kcal = entries.reduce((sum, e) => sum + (recipeById(e.recipeId)?.calories || 0) * e.portions, 0);
    const dayTotal = HAS_NUTRITION ? sumNutrition(entries.filter(e => recipeById(e.recipeId)).map(e => ({ recipe: recipeById(e.recipeId), portions: e.portions }))) : null;
    const dayCoverage = dayTotal && entries.length ? ` · <span title="Average coverage of protein, fibre, vitamins and minerals (each capped at 100% of the daily reference intake)">${Math.round(100 * coverageShare(dayTotal, REFERENCE_INTAKE))}% nutrients</span>` : "";
    const label = parseISODate(date).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
    return `
      <div class="pl-saved-card pl-plan-day" data-date="${date}">
        <div class="pl-saved-card-head">
          <span class="pl-saved-name">${label}</span>
          <span class="pl-saved-date">${Math.round(kcal)}${state.kcalTarget ? " / " + state.kcalTarget : ""} kcal${dayCoverage}</span>
        </div>
        <div class="pl-day-slots" title="Which meals Generate fills on this day">${slotChips(slotsForDay(date), "data-day-slot")}</div>
        ${entries.map(entryRowHTML).join("")}
        <button type="button" class="pl-plan-add" data-action="add">+ Add meal</button>
      </div>`;
  }).join("");
}

function render() {
  renderShopping();
  renderDays();
}

patternEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-pattern]");
  if (!btn) return;
  const slot = btn.dataset.pattern;
  state.pattern = state.pattern.includes(slot)
    ? state.pattern.filter(s => s !== slot)
    : MEAL_SLOTS.filter(s => s === slot || state.pattern.includes(s));
  persistState();
  renderGeneratePanel();
  renderDays();
});
budgetInput.addEventListener("change", () => {
  const n = Number(budgetInput.value);
  state.budget = n >= 0 ? n : DEFAULT_RANGE_BUDGET;
  persistState();
  render();
});
document.getElementById("generateBtn").addEventListener("click", () => {
  if (range.from > range.to) return;
  const existing = entriesInRange(range.from, range.to).length;
  if (existing && !confirm(`Replace the ${existing} meal${existing === 1 ? "" : "s"} planned from ${range.from} to ${range.to}?`)) return;
  generateRange();
});

daysEl.addEventListener("click", (ev) => {
  const daySlot = ev.target.closest("[data-day-slot]");
  if (daySlot) {
    const date = daySlot.closest(".pl-plan-day").dataset.date;
    const slot = daySlot.dataset.daySlot;
    const current = slotsForDay(date);
    const next = current.includes(slot) ? current.filter(s => s !== slot) : MEAL_SLOTS.filter(s => s === slot || current.includes(s));
    if (JSON.stringify(next) === JSON.stringify(state.pattern)) delete state.dayPatterns[date];
    else state.dayPatterns[date] = next;
    persistState();
    renderDays();
    return;
  }
  const btn = ev.target.closest("button[data-action]");
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === "add") {
    const date = btn.closest(".pl-plan-day").dataset.date;
    const taken = state.entries.filter(e => e.date === date).map(e => e.slot);
    const slot = slotsForDay(date).find(s => !taken.includes(s)) || "dinner";
    state.entries.push({ id: newEntryId(), date, slot, portions: 1, recipeId: randomFrom(recipesForSlot(slot)).id });
  } else {
    const id = btn.closest(".pl-plan-row").dataset.id;
    const entry = state.entries.find(e => e.id === id);
    if (action === "remove") state.entries = state.entries.filter(e => e.id !== id);
    if (action === "later" && entry) {
      markEaten(entry.recipeId);
      statusEl.textContent = `${recipeById(entry.recipeId).name} is out of your plans for ${EATEN_COOLDOWN_DAYS} days. Undo it on the main page under "Recently eaten".`;
    }
    if ((action === "switch" || action === "later") && entry) {
      const eaten = loadEatenLog();
      const others = recipesForSlot(entry.slot).filter(r => r.id !== entry.recipeId && !eaten[r.id]);
      if (others.length) entry.recipeId = randomFrom(others).id;
    }
  }
  persistState();
  render();
});

daysEl.addEventListener("change", (ev) => {
  const field = ev.target.dataset.field;
  const row = ev.target.closest(".pl-plan-row");
  if (!field || !row) return;
  const entry = state.entries.find(e => e.id === row.dataset.id);
  if (!entry) return;
  if (field === "portions") {
    const n = Number(ev.target.value);
    entry.portions = n > 0 ? n : 1;
  } else {
    entry[field] = ev.target.value;
  }
  persistState();
  render();
});

function setRange(from, to) {
  range = { from, to };
  fromInput.value = from;
  toInput.value = to;
  render();
}
fromInput.addEventListener("change", () => fromInput.value && setRange(fromInput.value, range.to));
toInput.addEventListener("change", () => toInput.value && setRange(range.from, toInput.value));
document.getElementById("thisWeekBtn").addEventListener("click", () => {
  const w = currentWeek();
  setRange(w.from, w.to);
});
kcalInput.addEventListener("change", () => {
  const n = Number(kcalInput.value);
  state.kcalTarget = kcalInput.value !== "" && n > 0 ? n : null;
  persistState();
  renderDays();
});
document.getElementById("fillBtn").addEventListener("click", fillFromPlan);
document.getElementById("exportBtn").addEventListener("click", () => {
  if (range.from > range.to) return;
  downloadExport();
});

kcalInput.value = state.kcalTarget ?? "";
renderGeneratePanel();
renderFixed();
renderFillSources();
setRange(range.from, range.to);

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
