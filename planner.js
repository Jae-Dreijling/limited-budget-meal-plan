// ---------- Week planner + ItGetsBetter export ----------
// One list of meal entries ({ date, slot, portions, recipeId }) kept in
// localStorage, shown per day for the chosen range. Generate fills every
// enabled slot (breakfast / lunch / dinner / snack) for the range with the
// shared generator in planning.js, so the whole range is priced as one
// shopping list. There are no meal times: the export only says which slot.

const APP_NAME = "Tally and Thyme";
const SERVINGS_PER_RECIPE = 3; // every recipe's `use` amounts are sized for 3 servings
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
  const pools = Object.fromEntries(MEAL_SLOTS.map(slot => [slot, RECIPES.filter(r => mealsOf(r).includes(slot))]));
  const requests = open
    .sort((a, b) => GENERATE_ORDER.indexOf(a.slot) - GENERATE_ORDER.indexOf(b.slot) || a.date.localeCompare(b.date))
    .map(r => ({ ...r, pool: pools[r.slot] }));

  const weights = goalWeights();
  const fingerprint = [range.from, range.to, state.budget, JSON.stringify(state.pattern), JSON.stringify(state.dayPatterns),
    JSON.stringify(state.fixed), JSON.stringify(weights), settings.strictGroups, JSON.stringify(pantryStock)].join("|");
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

// ---------- Export mapping ----------
// "15 min", "2 hr 15 min", "40 min (plus marinating)" -> minutes.
function parseMinutes(time) {
  const h = /(\d+)\s*hr/.exec(time);
  const m = /(\d+)\s*min/.exec(time);
  if (!h && !m) return null;
  return (h ? Number(h[1]) * 60 : 0) + (m ? Number(m[1]) : 0);
}

// The importer understands g/ml/tbsp/tsp. Count-style units ("clove",
// "can", "onion", ...) become "piece", with the original unit kept in
// the note so nothing is lost.
const PASSTHROUGH_UNITS = ["g", "ml", "tbsp", "tsp"];
function exportIngredient([key, amount]) {
  const ing = ING[key];
  if (PASSTHROUGH_UNITS.includes(ing.unit)) {
    return { name: ing.name, amount, unit: ing.unit, note: null };
  }
  let note = ing.unit;
  if (ing.packSize === 1 && /\d/.test(ing.packLabel) && ing.packLabel.includes(ing.unit)) note = ing.packLabel; // "400 g can"
  else if (ing.unit === "piece" || ing.name.includes(ing.unit)) note = null; // "tortilla wraps" + "wrap" says nothing new
  return { name: ing.name, amount, unit: "piece", note };
}

function exportRecipe(r) {
  return {
    id: r.id,
    name: r.name,
    servings: SERVINGS_PER_RECIPE,
    nutrition_per_portion: {
      kcal: typeof r.calories === "number" ? r.calories : null,
      protein_g: null, carbs_g: null, fat_g: null, fiber_g: null, sugar_g: null, salt_g: null,
    },
    ingredients: r.use.map(exportIngredient),
    steps: [...r.steps],
    prep_minutes: parseMinutes(r.time),
    tags: [...(r.tags || []), ...(r.mealPrep ? ["meal prep"] : [])],
  };
}

const entriesInRange = (from, to) => state.entries
  .filter(e => e.date >= from && e.date <= to && recipeById(e.recipeId))
  .sort((a, b) => a.date.localeCompare(b.date) || slotOrder(a.slot) - slotOrder(b.slot));

function buildExport(from, to) {
  const planned = entriesInRange(from, to);
  const recipeIds = [...new Set(planned.map(e => e.recipeId))];
  const now = new Date();
  return {
    format: "itgetsbetter-meal-plan",
    version: 1,
    source: { app: APP_NAME, exported_at: now.toISOString().replace(/\.\d{3}Z$/, "Z") },
    range: { from, to },
    settings: { daily_kcal_target: state.kcalTarget },
    recipes: recipeIds.map(id => exportRecipe(recipeById(id))),
    plan: planned.map(e => ({
      date: e.date,
      slot: e.slot,
      time: null,
      portions: e.portions,
      recipe_id: e.recipeId,
    })),
  };
}

function downloadExport() {
  const data = buildExport(range.from, range.to);
  const blob = new Blob([JSON.stringify(data, null, 2) + "\n"], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `itgetsbetter-meal-plan-${toISODate(new Date())}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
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
function renderFillSources() {
  const options = [];
  const current = readJSON(CURRENT_PLAN_KEY, []);
  if (current.length) options.push(`<option value="current">Last generated plan (${current.length} dinners)</option>`);
  readJSON(SAVED_MENUS_KEY, []).forEach(m => {
    options.push(`<option value="menu:${escapeHtml(m.id)}">Saved: ${escapeHtml(m.name)} (${m.recipeIds.length})</option>`);
  });
  fillSource.innerHTML = options.length
    ? options.join("")
    : `<option value="">Generate or save a dinner plan first</option>`;
}

function fillRecipeIds() {
  const v = fillSource.value;
  if (v === "current") return readJSON(CURRENT_PLAN_KEY, []);
  if (v.startsWith("menu:")) {
    const menu = readJSON(SAVED_MENUS_KEY, []).find(m => m.id === v.slice(5));
    return menu ? menu.recipeIds : [];
  }
  return [];
}

// Replace the dinners in the range with the chosen plan, one per day from
// the start date, until either the dinners or the days run out.
function fillDinners() {
  const ids = fillRecipeIds().filter(recipeById);
  if (!ids.length) return;
  const days = datesInRange(range.from, range.to);
  state.entries = state.entries.filter(e => !(e.slot === "dinner" && e.date >= range.from && e.date <= range.to));
  ids.slice(0, days.length).forEach((recipeId, i) => {
    state.entries.push({ id: newEntryId(), date: days[i], slot: "dinner", portions: 1, recipeId });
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
    </details>`;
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
    const label = parseISODate(date).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
    return `
      <div class="pl-saved-card pl-plan-day" data-date="${date}">
        <div class="pl-saved-card-head">
          <span class="pl-saved-name">${label}</span>
          <span class="pl-saved-date">${Math.round(kcal)}${state.kcalTarget ? " / " + state.kcalTarget : ""} kcal</span>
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
    if (action === "switch" && entry) {
      const others = recipesForSlot(entry.slot).filter(r => r.id !== entry.recipeId);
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
document.getElementById("fillBtn").addEventListener("click", fillDinners);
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
