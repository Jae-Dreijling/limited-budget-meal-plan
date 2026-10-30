// ---------- Planning core ----------
// Shared by the dinner generator (index.html / app.js) and the week
// planner (plan.html / planner.js): pack-aware costing, pantry, variety,
// plan goals, the generator itself, and the settings and pantry storage
// they read. Load after data.js, before the page script.

const eur = (x) => "€" + x.toFixed(2).replace(".", ",");

function plural(unit, amt) {
  if (["g", "ml", "tbsp"].includes(unit)) return unit;
  return amt === 1 ? unit : unit + "s";
}
function formatAmount(key, amt) {
  const u = ING[key].unit;
  return `${amt} ${plural(u, amt)}`;
}

// Cost of a set of recipes: sums real quantity needed per ingredient,
// then rounds UP to whole packs before pricing.
//
// `leftover` is the euro value of what's still in the bought packs after
// the plan, counting only ingredients that spoil once opened. Long-keeping
// ones (LONG_KEEPING in data.js, plus anything measured in spoons, cubes or
// pinches) are left out, since a half-used bag of rice isn't waste.
const LONG_KEEPING_UNITS = ["tbsp", "tsp", "cube", "pinch"];
const isLongKeeping = (key) => LONG_KEEPING.has(key) || LONG_KEEPING_UNITS.includes(ING[key].unit);

// ---------- Pantry ----------
// What the user already has, by ingredient key:
//   { state: "staple" }                 always on hand, always free
//   { state: "full", amount: packs }    unopened packs
//   { state: "partial", amount: n }     n of the ingredient's unit left
//   useSoon: true                       should be used up first
// Owned stock is free in planCost up to the amount owned; only the rest is
// rounded up to packs and bought. Loaded from localStorage further down;
// kept here so the costing code can read it.
let pantryStock = {};

function pantryHas(key) {
  const p = pantryStock[key];
  if (!p) return 0;
  if (p.state === "staple") return Infinity;
  if (p.state === "full") return (p.amount || 1) * ING[key].packSize;
  return p.amount || 0;
}

// Besides total and leftover (see above), planCost reports `pantryUsed`:
// the euro value of owned stock the recipes use, counting "use soon" items
// double. The "Use what I have" weight rewards raising it. Staples don't
// count, since using salt you always have isn't an achievement. Unused
// "use soon" stock counts toward `leftover`, since it's about to be waste.
const USE_SOON_FACTOR = 2;

function planCost(recipes) {
  const totals = {};
  recipes.forEach(r => r.use.forEach(([k, amt]) => { totals[k] = (totals[k] || 0) + amt; }));
  const breakdown = {};
  let total = 0;
  let leftover = 0;
  let pantryUsed = 0;
  Object.entries(totals).forEach(([k, amt]) => {
    const ing = ING[k];
    const unitPrice = ing.price / ing.packSize;
    const have = pantryHas(k);
    const fromPantry = Math.min(amt, have);
    const packs = Math.max(0, Math.ceil((amt - fromPantry) / ing.packSize - 1e-9));
    const cost = packs * ing.price;
    breakdown[k] = { amount: amt, fromPantry, packs, cost };
    total += cost;
    if (!isLongKeeping(k)) leftover += (packs * ing.packSize - (amt - fromPantry)) * unitPrice;
    const p = pantryStock[k];
    if (p && p.state !== "staple") {
      pantryUsed += fromPantry * unitPrice * (p.useSoon ? USE_SOON_FACTOR : 1);
      if (p.useSoon) leftover += (have - fromPantry) * unitPrice;
    }
  });
  // Use-soon stock the plan doesn't touch at all is still about to go off.
  Object.entries(pantryStock).forEach(([k, p]) => {
    if (p.useSoon && p.state !== "staple" && !totals[k] && ING[k]) leftover += pantryHas(k) * ING[k].price / ING[k].packSize;
  });
  return { total, leftover, pantryUsed, breakdown };
}

function cheapestFullCost(pool) {
  return Math.min(...pool.map(r => planCost([r]).total));
}

function buildPlanResult(selected, budgetAmount, requested) {
  const current = planCost(selected);
  const ledger = Object.entries(current.breakdown)
    .map(([key, v]) => ({
      key,
      name: ING[key].name,
      packLabel: ING[key].packLabel,
      amount: v.amount,
      fromPantry: v.fromPantry,
      packs: v.packs,
      cost: v.cost,
      meals: selected.filter(r => r.use.some(u => u[0] === key)).length,
    }))
    .sort((a, b) => b.meals - a.meals || a.name.localeCompare(b.name));

  return {
    selected,
    spent: current.total,
    remaining: budgetAmount - current.total,
    leftover: current.leftover,
    ledger,
    requested,
  };
}

// How strongly a plan favors shared ingredients is controlled by a
// "temperature": near 0 means almost always take the cheapest (most
// sharing-friendly) candidate, higher means progressively closer to picking
// uniformly at random. `regenerateAttempt` is how many times Generate has
// been pressed in a row under the *same* budget/dinner-count/filters (the
// caller resets it to 0 whenever any of those change). Temperature ramps up
// from SHARING_TEMPERATURE_FLOOR with each attempt, approaching CEILING, so
// even the first plan for a given set of settings has a little give in it
// (not a perfectly rigid repeat every time you land on the same settings),
// and each subsequent regenerate loosens that further toward genuine
// variety, slowly. The main defense against staleness across separate
// visits is the "eaten" cooldown (§ Eaten cooldown) reshaping the candidate
// pool itself; this floor is just a smaller, complementary nudge.
const SHARING_TEMPERATURE_FLOOR = 0.6; // euros; temperature even at attempt 0
const SHARING_TEMPERATURE_CEILING = 4; // euros; temperature this ramp approaches at high attempt counts
const SHARING_RAMP_DECAY = 0.9; // lower = ramps toward randomness faster; higher = stays sharing-optimized longer

// ---------- Variety ----------
// Pack sharing on its own pulls plans toward clusters of near-identical
// dinners: once one taco recipe has bought the wraps and beans, every other
// tortilla-and-bean recipe is almost free to add. So candidates are scored on
// marginal cost *plus* a variety penalty, in euros, charged once for every
// already-selected recipe they repeat something with. Each repeat costs more
// than the last, since every earlier match counts again.
//   group:   recipes marked as variations of one meal (data.js `group`)
//   format:  dish type (soup, curry, wrap, ...)
//   protein / carb: main protein and starch; "none" never counts as a repeat
// In strict mode a second recipe from the same group is excluded outright
// instead of penalized.
const VARIETY_PENALTY = { group: 6, format: 1.5, protein: 0.6, carb: 0.4 }; // euros per repeat

function varietyPenalty(recipe, selected) {
  let penalty = 0;
  for (const s of selected) {
    if (recipe.group && s.group === recipe.group) penalty += VARIETY_PENALTY.group;
    if (s.format === recipe.format) penalty += VARIETY_PENALTY.format;
    if (recipe.protein !== "none" && s.protein === recipe.protein) penalty += VARIETY_PENALTY.protein;
    if (recipe.carb !== "none" && s.carb === recipe.carb) penalty += VARIETY_PENALTY.carb;
  }
  return penalty;
}

function sharesGroup(recipe, selected) {
  return Boolean(recipe.group) && selected.some(s => s.group === recipe.group);
}

// ---------- Plan goals ----------
// What a plan optimizes for. Every candidate gets one score (lower is
// better), a weighted sum of four terms, all in euros or euro-equivalents:
//   cost:     marginal cost, what adding the recipe adds to the shopping bill
//   leftover: change in the value left over in opened, perishable packs
//             (negative when the recipe uses up something already bought)
//   variety:  the variety penalty above
//   time:     prep time, at €1 per PREP_MINUTES_PER_EURO minutes
//   pantry:   value of owned stock the recipe uses (see Pantry); subtracted,
//             so a higher weight pulls harder toward what you already have
// Presets are just named weight sets; the Advanced sliders edit the
// weights directly, which turns the goal into "custom".
const PREP_MINUTES_PER_EURO = 15;
const PLAN_GOALS = {
  packs: {
    label: "Use up packs",
    help: "Spends little and finishes what it opens, so less ends up half-used in the fridge.",
    weights: { cost: 1.5, leftover: 1, variety: 1.5, time: 0, pantry: 0 },
  },
  cheapest: {
    label: "Cheapest",
    help: "The lowest shopping bill, with a bit less care for variety.",
    weights: { cost: 3, leftover: 0, variety: 1.5, time: 0, pantry: 0 },
  },
  variety: {
    label: "Variety",
    help: "As different as possible: dish types, proteins and carbs all change. Costs a bit more.",
    weights: { cost: 1, leftover: 0, variety: 2.5, time: 0, pantry: 0 },
  },
  quick: {
    label: "Quick",
    help: "Favors short prep times, still keeping an eye on cost.",
    weights: { cost: 1, leftover: 0.3, variety: 1.5, time: 3, pantry: 0 },
  },
  pantry: {
    label: "Use what I have",
    help: "Builds the plan around what's in your pantry, especially things marked 'use soon'.",
    weights: { cost: 1.5, leftover: 1, variety: 1.5, time: 0, pantry: 2 },
  },
};
const DEFAULT_GOAL = "packs";

// "15 min", "1 hr 30 min", "40 min (plus marinating)" -> minutes.
function recipeMinutes(recipe) {
  const h = /(\d+)\s*hr/.exec(recipe.time);
  const m = /(\d+)\s*min/.exec(recipe.time);
  return (h ? Number(h[1]) * 60 : 0) + (m ? Number(m[1]) : 0);
}

function scoreCandidate(recipe, trial, current, selected, weights) {
  return weights.cost * (trial.total - current.total) +
    weights.leftover * (trial.leftover - current.leftover) +
    weights.variety * varietyPenalty(recipe, selected) +
    weights.time * recipeMinutes(recipe) / PREP_MINUTES_PER_EURO -
    (weights.pantry || 0) * (trial.pantryUsed - current.pantryUsed);
}

// ---------- Meal slots ----------
// Which slots a recipe or simple item can fill. Recipes without `meals`
// are dinners, which is what every recipe was before slots existed.
const MEAL_SLOTS = ["breakfast", "lunch", "dinner", "snack"];
const mealsOf = (recipe) => recipe.meals || ["dinner"];

// ---------- Generator ----------
// Fills a list of slot requests, one pick each, in order:
//   requests: [{ slot: "lunch", pool: [recipes that may fill it] }, ...]
// Every pick is costed against everything picked so far, across all slots,
// so a lunch can use up the rest of a pack a dinner opened. Variety, and
// "no repeat", only look within the same slot: two different breakfasts
// shouldn't both be oats, but oats for breakfast and a curry for dinner
// don't compete.
//
// options:
//   strictGroups: never two recipes from the same variation group (per slot)
//   weights:      plan-goal weights (see PLAN_GOALS)
//   locked:       [{ slot, recipe }] already placed (locked dinners, fixed
//                 meals); their packs count as bought and the rest is
//                 filled around them
//
// Returns { picks: [{ slot, recipe, ...rest of the request }], unfilled:
// [requests left over] }, picks in the order requests were filled, after
// the locked ones.
function generateSlots(budgetAmount, requests, regenerateAttempt = 0, options = {}) {
  const { strictGroups = false, weights = PLAN_GOALS[DEFAULT_GOAL].weights, locked = [] } = options;
  const picks = [...locked];
  const recipesSoFar = () => picks.map(p => p.recipe);
  const sameSlot = (slot) => picks.filter(p => p.slot === slot).map(p => p.recipe);
  let current = planCost(recipesSoFar());
  const temperature = SHARING_TEMPERATURE_FLOOR +
    (SHARING_TEMPERATURE_CEILING - SHARING_TEMPERATURE_FLOOR) * (1 - Math.pow(SHARING_RAMP_DECAY, regenerateAttempt));

  // Requests that carry a `date` (the week planner's) also never get a
  // recipe already planned that day, in any slot: no quesadillas for both
  // lunch and dinner. The same recipe in another slot on another day is
  // allowed but costs as much as a variation-group repeat.
  const available = (r, request) => {
    const taken = sameSlot(request.slot);
    if (taken.includes(r) || (strictGroups && sharesGroup(r, taken))) return false;
    return !(request.date && picks.some(p => p.date === request.date && p.recipe === r));
  };
  const candidatesFor = (request, budgetLeft) => {
    const taken = sameSlot(request.slot);
    const elsewhere = new Set(recipesSoFar());
    return request.pool
      .filter(r => available(r, request))
      .map(r => ({ r, trial: planCost([...recipesSoFar(), r]) }))
      .filter(c => (c.trial.total - current.total) <= budgetLeft + 0.005)
      .map(c => ({
        ...c,
        score: scoreCandidate(c.r, c.trial, current, taken, weights) +
          (elsewhere.has(c.r) ? weights.variety * VARIETY_PENALTY.group : 0),
      }));
  };
  // A pick keeps everything its request carried (like the planner's `date`).
  const take = (request, c) => {
    const { pool, ...rest } = request;
    picks.push({ ...rest, recipe: c.r });
    current = c.trial;
  };
  // Worst-case cost of a request: its cheapest recipe bought on its own.
  // Constant during one generation, so worked out once per pool.
  const cheapestByPool = new Map();
  const cheapestFor = (pool) => {
    if (!cheapestByPool.has(pool)) cheapestByPool.set(pool, pool.length ? cheapestFullCost(pool) : 0);
    return cheapestByPool.get(pool);
  };

  // Phase 1: reserve enough budget first to still cover every request after
  // this one at worst case (cheapest recipe for it, no pack sharing).
  // Otherwise an early pick can eat the budget and leave the plan short,
  // even though a full combination was possible.
  let i = 0;
  for (; i < requests.length; i++) {
    const request = requests[i];
    const reserve = requests.slice(i + 1).reduce((sum, q) => sum + cheapestFor(q.pool), 0);
    const candidates = candidatesFor(request, budgetAmount - current.total - reserve);
    if (candidates.length === 0) break;
    // Scores can be negative (a recipe that uses up opened packs), so shift
    // them to start at 0 before weighting; only the differences matter.
    const bestScore = Math.min(...candidates.map(c => c.score));

    let pick;
    if (temperature < 0.01) {
      // Attempt 0 (or anything else that rounds down to zero temperature):
      // always take the best-scoring candidate (most already-bought pack
      // capacity reused, least repetition), full stop. No randomness at all
      // here by design.
      pick = candidates.reduce((best, c) => c.score < best.score ? c : best);
    } else {
      // Weighted random pick: every affordable candidate can still be
      // chosen, but candidates with a lower score (more ingredient reuse,
      // less repetition) get proportionally better odds rather than a
      // guaranteed win.
      const weighted = candidates.map(c => ({
        ...c,
        weight: Math.exp(-(c.score - bestScore) / temperature),
      }));
      const totalWeight = weighted.reduce((sum, c) => sum + c.weight, 0);
      let roll = Math.random() * totalWeight;
      pick = weighted[weighted.length - 1];
      for (const c of weighted) {
        roll -= c.weight;
        if (roll <= 0) { pick = c; break; }
      }
    }
    take(request, pick);
  }

  // Phase 2: that reserve is conservative and can stop short even when real
  // (pack-sharing-aware) costs would still fit. Fill whatever is left
  // best-score-first, still only from what actually fits the budget.
  const unfilled = [];
  for (; i < requests.length; i++) {
    const request = requests[i];
    const candidates = candidatesFor(request, budgetAmount - current.total);
    if (candidates.length === 0) { unfilled.push(request); continue; }
    take(request, candidates.reduce((best, c) => c.score < best.score ? c : best));
  }

  return { picks, unfilled };
}

// The dinner generator on the main page: `mealCount` dinners from `pool`,
// with `options.locked` as a plain list of locked dinner recipes.
function generatePlan(budgetAmount, mealCount, pool, regenerateAttempt = 0, options = {}) {
  const locked = (options.locked || []).map(recipe => ({ slot: "dinner", recipe }));
  const requests = Array.from({ length: Math.max(0, mealCount - locked.length) }, () => ({ slot: "dinner", pool }));
  const { picks } = generateSlots(budgetAmount, requests, regenerateAttempt, { ...options, locked });
  return buildPlanResult(picks.map(p => p.recipe), budgetAmount, Math.max(mealCount, locked.length));
}

// ---------- Pantry (localStorage) ----------
// Shape and meaning: see Pantry near planCost.
const PANTRY_KEY = "tallyAndThymePantry";

function loadPantry() {
  try {
    const stored = JSON.parse(localStorage.getItem(PANTRY_KEY) || "{}");
    // Drop ingredients that no longer exist in data.js.
    return Object.fromEntries(Object.entries(stored).filter(([k]) => ING[k]));
  } catch {
    return {};
  }
}
function persistPantry() {
  try {
    localStorage.setItem(PANTRY_KEY, JSON.stringify(pantryStock));
  } catch {}
}
pantryStock = loadPantry();

// After cooking a recipe: take its amounts out of the pantry. Staples stay;
// anything used up is removed.
function takeFromPantry(recipe) {
  recipe.use.forEach(([k, amt]) => {
    const p = pantryStock[k];
    if (!p || p.state === "staple") return;
    const left = pantryHas(k) - amt;
    const packSize = ING[k].packSize;
    if (left <= 0) delete pantryStock[k];
    // Taking whole packs out of unopened ones leaves the rest unopened.
    else if (p.state === "full" && amt % packSize === 0) pantryStock[k] = { ...p, amount: left / packSize };
    else pantryStock[k] = { ...p, state: "partial", amount: Math.round(left * 100) / 100 };
  });
  persistPantry();
}

// ---------- Settings (localStorage) ----------
// strictGroups: never put two variations of the same meal (same recipe
//               `group`) in one plan, instead of the default heavy penalty
//               (see Variety).
// goal:         a PLAN_GOALS key, or "custom" when the Advanced sliders
//               were moved; `weights` is only read for "custom", so preset
//               weights tuned in code reach everyone on a preset.
const SETTINGS_KEY = "tallyAndThymeSettings";
const DEFAULT_SETTINGS = { strictGroups: false, goal: DEFAULT_GOAL, weights: { ...PLAN_GOALS[DEFAULT_GOAL].weights } };

function loadSettings() {
  try {
    const s = { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}") };
    if (s.goal !== "custom" && !PLAN_GOALS[s.goal]) s.goal = DEFAULT_GOAL;
    return s;
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}
function goalWeights() {
  // Custom weights saved before a term existed (e.g. pantry) default it to 0.
  return settings.goal === "custom" ? { pantry: 0, ...settings.weights } : PLAN_GOALS[settings.goal].weights;
}
function persistSettings(s) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  } catch {}
}
let settings = loadSettings();
