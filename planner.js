// ---------- Week planner + ItGetsBetter export ----------
// Bare planner: one list of meal entries ({ date, slot, time, portions,
// recipeId }) kept in localStorage, shown per day for the chosen range.
// Its only job right now is to hold what the ItGetsBetter export needs.

const APP_NAME = "Tally and Thyme";
const SERVINGS_PER_RECIPE = 3; // every recipe's `use` amounts are sized for 3 servings
const WEEK_PLAN_KEY = "tallyAndThymeWeekPlan";
const SAVED_MENUS_KEY = "tallyAndThymeSavedMenus";
const CURRENT_PLAN_KEY = "tallyAndThymeCurrentPlan";
const SLOTS = ["breakfast", "lunch", "dinner", "snack"];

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
function loadState() {
  const s = readJSON(WEEK_PLAN_KEY, {});
  return {
    entries: Array.isArray(s.entries) ? s.entries : [],
    kcalTarget: typeof s.kcalTarget === "number" ? s.kcalTarget : null,
  };
}
let state = loadState();
let range = currentWeek();

function persistState() {
  try {
    localStorage.setItem(WEEK_PLAN_KEY, JSON.stringify(state));
  } catch {}
}
const newEntryId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const recipeById = (id) => RECIPES.find(r => r.id === id);
const SORTED_RECIPES = [...RECIPES].sort((a, b) => a.name.localeCompare(b.name));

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

function buildExport(from, to) {
  const planned = state.entries
    .filter(e => e.date >= from && e.date <= to && recipeById(e.recipeId))
    .sort((a, b) =>
      a.date.localeCompare(b.date) ||
      (a.time || "99:99").localeCompare(b.time || "99:99") ||
      SLOTS.indexOf(a.slot) - SLOTS.indexOf(b.slot));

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
      time: e.time || null,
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
const fillSource = document.getElementById("fillSource");
const fillTime = document.getElementById("fillTime");
const daysEl = document.getElementById("days");
const statusEl = document.getElementById("planStatus");

function renderFillSources() {
  const options = [];
  const current = readJSON(CURRENT_PLAN_KEY, []);
  if (current.length) options.push(`<option value="current">Last generated plan (${current.length} dinners)</option>`);
  readJSON(SAVED_MENUS_KEY, []).forEach(m => {
    options.push(`<option value="menu:${escapeHtml(m.id)}">Saved: ${escapeHtml(m.name)} (${m.recipeIds.length})</option>`);
  });
  fillSource.innerHTML = options.length
    ? options.join("")
    : `<option value="">Generate or save a plan first</option>`;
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
    state.entries.push({ id: newEntryId(), date: days[i], slot: "dinner", time: fillTime.value || null, portions: 1, recipeId });
  });
  persistState();
  renderDays();
}

function recipeOptions(selectedId) {
  return SORTED_RECIPES.map(r =>
    `<option value="${r.id}"${r.id === selectedId ? " selected" : ""}>${escapeHtml(r.name)}</option>`
  ).join("");
}

function entryRowHTML(e) {
  const r = recipeById(e.recipeId);
  return `
    <div class="pl-plan-row" data-id="${e.id}">
      <select class="pl-input" data-field="slot">
        ${SLOTS.map(s => `<option value="${s}"${s === e.slot ? " selected" : ""}>${s}</option>`).join("")}
      </select>
      <input type="time" class="pl-input" data-field="time" value="${e.time || ""}" />
      <input type="number" class="pl-input pl-plan-portions" data-field="portions" min="0.25" step="0.25" value="${e.portions}" title="Portions" />
      <select class="pl-input pl-plan-recipe" data-field="recipeId">${recipeOptions(e.recipeId)}</select>
      <span class="pl-plan-kcal">${r ? Math.round(r.calories * e.portions) + " kcal" : ""}</span>
      <button type="button" class="pl-plan-btn" data-action="switch" title="Switch to a random recipe">⇄</button>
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
      .sort((a, b) => (a.time || "99:99").localeCompare(b.time || "99:99"));
    const kcal = entries.reduce((sum, e) => sum + (recipeById(e.recipeId)?.calories || 0) * e.portions, 0);
    const label = parseISODate(date).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
    return `
      <div class="pl-saved-card pl-plan-day" data-date="${date}">
        <div class="pl-saved-card-head">
          <span class="pl-saved-name">${label}</span>
          <span class="pl-saved-date">${Math.round(kcal)}${state.kcalTarget ? " / " + state.kcalTarget : ""} kcal</span>
        </div>
        ${entries.map(entryRowHTML).join("")}
        <button type="button" class="pl-plan-add" data-action="add">+ Add meal</button>
      </div>`;
  }).join("");
}

daysEl.addEventListener("click", (ev) => {
  const btn = ev.target.closest("button[data-action]");
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === "add") {
    const date = btn.closest(".pl-plan-day").dataset.date;
    const recipeId = SORTED_RECIPES[Math.floor(Math.random() * SORTED_RECIPES.length)].id;
    state.entries.push({ id: newEntryId(), date, slot: "dinner", time: fillTime.value || null, portions: 1, recipeId });
  } else {
    const id = btn.closest(".pl-plan-row").dataset.id;
    const entry = state.entries.find(e => e.id === id);
    if (action === "remove") state.entries = state.entries.filter(e => e.id !== id);
    if (action === "switch" && entry) {
      const others = RECIPES.filter(r => r.id !== entry.recipeId);
      entry.recipeId = others[Math.floor(Math.random() * others.length)].id;
    }
  }
  persistState();
  renderDays();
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
  } else if (field === "time") {
    entry.time = ev.target.value || null;
  } else {
    entry[field] = ev.target.value;
  }
  persistState();
  renderDays();
});

function setRange(from, to) {
  range = { from, to };
  fromInput.value = from;
  toInput.value = to;
  renderDays();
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
renderFillSources();
setRange(range.from, range.to);

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
