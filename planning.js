// ---------- Planning core ----------
// Used by the app (index.html / app.js), kept apart from the page code:
// pack-aware costing, pantry, variety,
// plan goals, the generator itself, and the settings and pantry storage
// they read. Load after data.js, before the page script.

const eur = (x) => "€" + x.toFixed(2).replace(".", ",");

function plural(unit, amt) {
  if (["g", "ml", "tbsp", "tsp"].includes(unit)) return unit;
  if (unit === "leaf") return amt === 1 ? "leaf" : "leaves";
  return amt === 1 ? unit : unit + "s";
}
// Amounts scaled for a household size (see Servings) can come out
// fractional: grams and ml round to whole numbers (to 5 above 20), spoons
// and counts to quarters. Whole amounts show as they are.
function niceAmount(key, amt) {
  if (Number.isInteger(amt)) return amt;
  const unit = ING[key].unit;
  const rounded = unit === "g" || unit === "ml"
    ? (amt >= 20 ? Math.round(amt / 5) * 5 : Math.round(amt))
    : Math.round(amt * 4) / 4;
  return rounded > 0 ? rounded : Math.round(amt * 100) / 100;
}
// Quarters as fractions ("1½ tsp"); a small tbsp amount that isn't a whole
// or half spoon reads better in tsp (1/3 tbsp is "1 tsp").
const FRACTIONS = { 0.25: "¼", 0.5: "½", 0.75: "¾" };
function fractionText(n) {
  const whole = Math.floor(n), part = Math.round((n - whole) * 100) / 100;
  if (!FRACTIONS[part]) return String(n);
  return `${whole || ""}${FRACTIONS[part]}`;
}
function formatAmount(key, amt) {
  let u = ING[key].unit;
  let n = niceAmount(key, amt);
  if (u === "tbsp" && amt < 2 && Math.abs(amt * 2 - Math.round(amt * 2)) > 0.02) {
    u = "tsp";
    n = Math.round(amt * 3 * 4) / 4 || Math.round(amt * 300) / 100;
  }
  return `${fractionText(n)} ${plural(u, n)}`;
}

// ---------- Products ----------
// Recipes use ingredients (ING); shops sell products (PRODUCTS in data.js),
// one or more per ingredient. The first product listed is the usual pack.
const PRODUCTS_OF = {};
PRODUCTS.forEach(p => { (PRODUCTS_OF[p.ingredient] = PRODUCTS_OF[p.ingredient] || []).push(p); });
const PRODUCT_BY_ID = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const usualProduct = (key) => PRODUCTS_OF[key][0];
// Price per unit of the ingredient, from its usual pack: what pantry stock
// and leftovers in no particular pack are worth.
const unitPriceOf = (key) => usualProduct(key).price / usualProduct(key).size;

// The cheapest mix of an ingredient's products that covers `amount` (in the
// ingredient's unit): { items: [{ product, count }], packs, cost, size }.
// Ties go to less bought, then fewer packs. With one product that's simply
// rounding up to whole packs; with a few it tries every count of each
// product but the last, which covers the rest. Cached, since the generator
// prices the same amounts over and over.
const buyCache = new Map();
function buyFor(key, amount) {
  if (!(amount > 1e-9)) return { items: [], packs: 0, cost: 0, size: 0 };
  const cacheKey = `${key}|${Math.round(amount * 1e6)}`;
  const cached = buyCache.get(cacheKey);
  if (cached) return cached;
  const products = PRODUCTS_OF[key];
  const packsOf = (rem, size) => Math.max(0, Math.ceil(rem / size - 1e-9));
  let best;
  if (products.length === 1) {
    const count = packsOf(amount, products[0].size);
    best = { counts: [count], cost: count * products[0].price, size: count * products[0].size, packs: count };
  } else {
    const order = products.map((p, i) => i).sort((a, b) => products[b].size - products[a].size);
    const counts = new Array(products.length).fill(0);
    const better = (c) => !best || c.cost < best.cost - 1e-9 ||
      (Math.abs(c.cost - best.cost) <= 1e-9 && (c.size < best.size - 1e-9 || (Math.abs(c.size - best.size) <= 1e-9 && c.packs < best.packs)));
    const search = (j, rem, cost, size, packs) => {
      const i = order[j];
      const p = products[i];
      if (j === order.length - 1) {
        counts[i] = packsOf(rem, p.size);
        const c = { cost: cost + counts[i] * p.price, size: size + counts[i] * p.size, packs: packs + counts[i] };
        if (better(c)) best = { ...c, counts: [...counts] };
        return;
      }
      for (let n = 0, max = packsOf(rem, p.size); n <= max; n++) {
        counts[i] = n;
        search(j + 1, Math.max(0, rem - n * p.size), cost + n * p.price, size + n * p.size, packs + n);
      }
      counts[i] = 0;
    };
    search(0, amount, 0, 0, 0);
  }
  const result = {
    items: products.map((product, i) => ({ product, count: best.counts[i] })).filter(x => x.count > 0),
    packs: best.packs,
    cost: best.cost,
    size: best.size,
  };
  if (buyCache.size > 50000) buyCache.clear();
  buyCache.set(cacheKey, result);
  return result;
}
// "2 × 500 g" or "1 × 700 g + 1 × 400 g"; "0 × <usual pack>" when nothing is bought.
const buyLabel = (key, buy) => buy.items.length
  ? buy.items.map(x => `${x.count} × ${x.product.label}`).join(" + ")
  : `0 × ${usualProduct(key).label}`;

// Cost of a set of recipes: sums real quantity needed per ingredient,
// then buys the cheapest whole packs that cover it (buyFor).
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
//   { state: "full", amount: packs }    unopened packs of the usual product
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
  if (p.state === "full") return (p.amount || 1) * usualProduct(key).size;
  return p.amount || 0;
}

// Besides total and leftover (see above), planCost reports `pantryUsed`:
// the euro value of owned stock the recipes use, counting "use soon" items
// double. The "Use what I have" weight rewards raising it. Staples don't
// count, since using salt you always have isn't an achievement. Unused
// "use soon" stock counts toward `leftover`, since it's about to be waste.
const USE_SOON_FACTOR = 2;

// The Pantry's Spice rack: salt, pepper and the dried spices recipes use
// most (each in 7 to 212 recipes, November 2026). A spice costs its whole
// jar unless the pantry has it, so marking these "always have" (one click,
// each can be unticked) makes them free.
const SPICE_RACK = [
  "salt", "blackpepper", "groundcumin", "bayleaves", "paprika", "smokedpaprika", "chiliflakes", "currypowder",
  "oregano", "allspice", "groundcinnamon", "nutmeg", "groundturmeric", "groundcoriander", "groundcardamom", "driedthyme",
];

// ---------- Servings ----------
// Every recipe's amounts are written for RECIPE_SERVINGS (3). The household
// setting (settings.servings) scales what gets cooked, bought and exported;
// nutrition stays per serving. Set from settings when they load, below.
let servingScale = 1;
const scaledUse = (recipe) => recipe.use.map(([k, amt]) => [k, amt * servingScale]);

function planCost(recipes) {
  const totals = {};
  recipes.forEach(r => scaledUse(r).forEach(([k, amt]) => { totals[k] = (totals[k] || 0) + amt; }));
  const breakdown = {};
  let total = 0;
  let leftover = 0;
  let pantryUsed = 0;
  Object.entries(totals).forEach(([k, amt]) => {
    const unitPrice = unitPriceOf(k);
    const have = pantryHas(k);
    const fromPantry = Math.min(amt, have);
    const buy = buyFor(k, amt - fromPantry);
    const { packs, cost } = buy;
    breakdown[k] = { amount: amt, fromPantry, packs, cost, bought: buy.size, buy };
    total += cost;
    // What's left in bought packs is worth what was paid for it.
    if (!isLongKeeping(k) && buy.size) leftover += (buy.size - (amt - fromPantry)) * (cost / buy.size);
    const p = pantryStock[k];
    if (p && p.state !== "staple") {
      pantryUsed += fromPantry * unitPrice * (p.useSoon ? USE_SOON_FACTOR : 1);
      if (p.useSoon) leftover += (have - fromPantry) * unitPrice;
    }
  });
  // Use-soon stock the plan doesn't touch at all is still about to go off.
  Object.entries(pantryStock).forEach(([k, p]) => {
    if (p.useSoon && p.state !== "staple" && !totals[k] && ING[k]) leftover += pantryHas(k) * unitPriceOf(k);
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
      packLabel: (v.buy.items[0] ? v.buy.items[0].product : usualProduct(key)).label,
      buyLabel: buyLabel(key, v.buy),
      buy: v.buy.items.map(x => ({ productId: x.product.id, count: x.count })),
      amount: v.amount,
      fromPantry: v.fromPantry,
      packs: v.packs,
      bought: v.bought,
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

// ---------- Seasons ----------
// A gentle lean toward produce in season (SEASON in data.js) in the month a
// meal is planned for: each in-season ingredient lowers a candidate's score
// a little, each out-of-season one raises it a little, a few at most per
// recipe. Small next to cost and variety, so it mostly decides between
// otherwise similar recipes. Produce without a season counts for neither.
// Simulated full weeks (4 meals a day, €130): in-season produce +35-45% in
// July and October, out-of-season produce -25% in January, cost within ±€3.
const SEASON_BONUS = 1.5;   // euros per in-season ingredient
const SEASON_PENALTY = 0.8; // euros per out-of-season ingredient
const SEASON_MAX_COUNTED = 3;
const HAS_SEASONS = typeof SEASON !== "undefined";
const monthOf = (date) => (date ? Number(date.slice(5, 7)) : new Date().getMonth() + 1);
function seasonalProduce(recipe, month) {
  const inSeason = [], outOfSeason = [];
  if (HAS_SEASONS) recipe.use.forEach(([k]) => {
    if (SEASON[k]) (SEASON[k].includes(month) ? inSeason : outOfSeason).push(k);
  });
  return { inSeason, outOfSeason };
}
function seasonScore(recipe, month) {
  const { inSeason, outOfSeason } = seasonalProduce(recipe, month);
  return SEASON_PENALTY * Math.min(outOfSeason.length, SEASON_MAX_COUNTED) -
    SEASON_BONUS * Math.min(inSeason.length, SEASON_MAX_COUNTED);
}
// "Seasonal" meal: some in-season produce and no more out-of-season than in.
function isSeasonal(recipe, month) {
  const { inSeason, outOfSeason } = seasonalProduce(recipe, month);
  return inSeason.length > 0 && inSeason.length >= outOfSeason.length;
}

// ---------- Plan goals ----------
// What a plan optimizes for. Every candidate gets one score (lower is
// better), a weighted sum of these terms, all in euros or euro-equivalents:
//   cost:     marginal cost, what adding the recipe adds to the shopping bill
//   leftover: change in the value left over in opened, perishable packs
//             (negative when the recipe uses up something already bought)
//   variety:  the variety penalty above
//   time:     prep time, at €1 per PREP_MINUTES_PER_EURO minutes
//   pantry:   value of owned stock the recipe uses (see Pantry); subtracted,
//             so a higher weight pulls harder toward what you already have
//   nutrition: change in the plan's nutrient gap (see Nutrition), in
//             NUTRITION_EURO_PER_GAP per nutrient; added in generateSlots
//   health:   how far the recipe's health score is below 5 (see Health
//             score), at HEALTH_EURO_PER_POINT per point
// Presets are just named weight sets; the Advanced sliders edit the
// weights directly, which turns the goal into "custom".
const PREP_MINUTES_PER_EURO = 15;
const HEALTH_EURO_PER_POINT = 1;
const PLAN_GOALS = {
  packs: {
    label: "Use up packs",
    help: "Spends little and finishes what it opens, so less ends up half-used in the fridge.",
    weights: { cost: 1.5, leftover: 1, variety: 1.5, time: 0, pantry: 0, nutrition: 0, health: 0 },
  },
  cheapest: {
    label: "Cheapest",
    help: "The lowest shopping bill, with a bit less care for variety.",
    weights: { cost: 3, leftover: 0, variety: 1.5, time: 0, pantry: 0, nutrition: 0, health: 0 },
  },
  variety: {
    label: "Variety",
    help: "As different as possible: dish types, proteins and carbs all change. Costs a bit more.",
    weights: { cost: 1, leftover: 0, variety: 2.5, time: 0, pantry: 0, nutrition: 0, health: 0 },
  },
  quick: {
    label: "Quick",
    help: "Favors short prep times, still keeping an eye on cost.",
    weights: { cost: 1, leftover: 0.3, variety: 1.5, time: 3, pantry: 0, nutrition: 0, health: 0 },
  },
  pantry: {
    label: "Use what I have",
    help: "Builds the plan around what's in your pantry, especially things marked 'use soon'.",
    weights: { cost: 1.5, leftover: 1, variety: 1.5, time: 0, pantry: 2, nutrition: 0, health: 0 },
  },
  nutrition: {
    label: "Balanced nutrition",
    help: "Covers as many vitamins and minerals as it can, without going far over on salt, sugar or saturated fat.",
    weights: { cost: 1, leftover: 0.5, variety: 1.5, time: 0, pantry: 0, nutrition: 15, health: 0 },
  },
  healthier: {
    label: "Healthier",
    help: "Leans toward recipes with a higher health score: more vegetables, legumes and whole foods, less fried, fatty and sugary. Costs a bit more.",
    weights: { cost: 1, leftover: 0.5, variety: 1.5, time: 0, pantry: 0, nutrition: 0, health: 4 },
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
    (weights.pantry || 0) * (trial.pantryUsed - current.pantryUsed) +
    (weights.health || 0) * HEALTH_EURO_PER_POINT * (5 - recipeHealth(recipe).score);
}

// ---------- Nutrition ----------
// Per-serving nutrients for recipes, from nutrition.js (generated from NEVO,
// per 100 g) and data.js ING_NUTRITION (which NEVO food, grams per unit).
// Ingredients without NEVO data count as zero and lower `coverage`, the
// share of a recipe's weight that has data. Every recipe is sized for 3
// servings. If nutrition.js isn't loaded, all of this quietly returns null.
const RECIPE_SERVINGS = 3;
const HAS_NUTRITION = typeof NUTRITION !== "undefined";

// EU reference intakes for an average adult (Regulation (EU) 1169/2011,
// Annex XIII), the values behind "% RI" on food labels. Fibre has no EU
// reference intake; 25 g is EFSA's adequate intake for adults.
const REFERENCE_INTAKE = {
  kcal: 2000, protein: 50, carbs: 260, sugar: 90, fat: 70, satfat: 20, fiber: 25, salt: 6,
  potassium: 2000, calcium: 800, magnesium: 375, iron: 14, zinc: 10, selenium: 55, iodine: 150,
  vitA: 800, vitD: 5, vitE: 12, vitK: 75, vitB1: 1.1, vitB2: 1.4, niacin: 16, vitB6: 1.4, folate: 200, vitB12: 2.5, vitC: 80,
};
// ---------- Personal targets ----------
// With a profile in Settings, targets come from the Dutch Health Council's
// dietary reference values for adults (Gezondheidsraad, report 2018/19e,
// tables 3 and 4: population reference intakes, or adequate intakes where
// there's no PRI) instead of the EU label values above. Not in that report:
//   energy:  Henry (Oxford) equations for basal metabolism from weight,
//            times a physical activity level; an estimate. A daily calorie
//            target set by the user replaces it.
//   protein: 0.8 g per kg body weight (Health Council 2001).
//   fibre:   3.4 g per MJ (Health Council 2006).
//   limits:  salt 6 g; saturated fat 10% of energy; sugars, carbs and fat
//            scaled from the EU label values by energy.
// Without a body weight, a healthy weight (BMI 22) at average Dutch adult
// height is assumed.
const PROFILE_AGES = ["18-24", "25-49", "50-69", "70+"];
const ACTIVITY_PAL = { low: 1.4, moderate: 1.6, high: 1.8, "very-high": 2.0 };
const REFERENCE_WEIGHT = { female: 63, male: 74 }; // kg
const KCAL_PER_MJ = 239;

// Henry (2005) BMR in MJ/day from body weight, by sex and age band.
function henryBMR(sex, age, weight) {
  const band = age === "18-24" ? 0 : age === "70+" ? 2 : 1; // 18-30, 30-60, 60+
  const eq = sex === "male"
    ? [[0.0669, 2.28], [0.0592, 2.48], [0.0563, 2.15]]
    : [[0.0546, 2.33], [0.0407, 2.90], [0.0424, 2.38]];
  const [a, b] = eq[band];
  return a * weight + b;
}

function personalReference(profile, kcalOverride = null) {
  const male = profile.sex === "male";
  const age = profile.age;
  const over50 = age === "50-69" || age === "70+";
  const over70 = age === "70+";
  const weight = profile.weight > 0 ? profile.weight : REFERENCE_WEIGHT[profile.sex];
  const kcal = kcalOverride || Math.round(henryBMR(profile.sex, age, weight) * ACTIVITY_PAL[profile.activity] * KCAL_PER_MJ / 10) * 10;
  const mj = kcal / KCAL_PER_MJ;
  const byEnergy = (euValue) => Math.round(euValue * kcal / REFERENCE_INTAKE.kcal);
  return {
    kcal,
    protein: Math.round(0.8 * weight),
    carbs: byEnergy(REFERENCE_INTAKE.carbs),
    sugar: byEnergy(REFERENCE_INTAKE.sugar),
    fat: byEnergy(REFERENCE_INTAKE.fat),
    satfat: Math.round(kcal * 0.1 / 9),
    fiber: Math.round(3.4 * mj),
    salt: 6,
    potassium: 3500,
    calcium: age === "18-24" ? 1000 : over70 ? 1200 : !male && over50 ? 1100 : 950,
    magnesium: male ? 350 : 300,
    iron: !male && !over50 ? 16 : 11, // premenopausal women; age 50 stands in for menopause
    zinc: male ? 9 : 7,
    selenium: 70,
    iodine: 150,
    vitA: male ? 800 : 680,
    vitD: over70 ? 20 : 10,
    vitE: male ? 13 : 11,
    vitK: 70,
    vitB1: Math.round(0.1 * mj * 100) / 100,
    vitB2: 1.6,
    niacin: Math.round(1.6 * mj * 10) / 10,
    vitB6: male && over50 ? 1.8 : 1.5,
    folate: 300,
    vitB12: 2.8,
    vitC: 75,
  };
}

// The targets everything compares against: the EU label values, or the
// profile's. Set from settings when they load (below) and on changes.
let activeReference = REFERENCE_INTAKE;
function setActiveReference(kcalOverride = null) {
  activeReference = settings.profile ? personalReference(settings.profile, kcalOverride) : REFERENCE_INTAKE;
}

// "Get at least this much": what the Balanced nutrition goal tries to cover.
const COVERAGE_NUTRIENTS = [
  "protein", "fiber", "potassium", "calcium", "magnesium", "iron", "zinc", "selenium", "iodine",
  "vitA", "vitD", "vitE", "vitK", "vitB1", "vitB2", "niacin", "vitB6", "folate", "vitB12", "vitC",
];
// "Stay under this": counted against a plan when exceeded.
const LIMIT_NUTRIENTS = ["salt", "satfat", "sugar"];
// Rough share of a day's intake each slot is expected to provide, used to
// size targets for plans that don't cover whole days (e.g. dinners only).
const SLOT_SHARE = { breakfast: 0.25, lunch: 0.3, dinner: 0.35, snack: 0.1 };
// Euro-equivalent of one nutrient going from 0% to 100% covered, for scoring.
const NUTRITION_EURO_PER_GAP = 1;

const ingredientGrams = (key, amount) => amount * ((ING_NUTRITION[key] && ING_NUTRITION[key][1]) || 1);
const recipeNutritionCache = new Map();

// { values: { kcal, protein, ..., salt }, coverage, missing: [ingredient names] }
// per serving, or null without nutrition data.
function recipeNutrition(recipe) {
  if (!HAS_NUTRITION) return null;
  if (recipeNutritionCache.has(recipe)) return recipeNutritionCache.get(recipe);
  const values = Object.fromEntries(NUTRIENTS.map(n => [n.key, 0]));
  let grams = 0;
  let gramsWithData = 0;
  const missing = [];
  recipe.use.forEach(([key, amount]) => {
    const g = ingredientGrams(key, amount);
    grams += g;
    const row = NUTRITION[key];
    if (!row) { missing.push(ING[key].name); return; }
    gramsWithData += g;
    NUTRIENTS.forEach((n, i) => { values[n.key] += (row[i] || 0) * g / 100; });
  });
  Object.keys(values).forEach(k => { values[k] /= RECIPE_SERVINGS; });
  values.salt = values.sodium * 2.5 / 1000; // g salt from mg sodium
  const result = { values, coverage: grams ? gramsWithData / grams : 0, missing };
  recipeNutritionCache.set(recipe, result);
  return result;
}

// Sum of per-serving values over a list of { recipe, portions? }.
function sumNutrition(items) {
  const total = {};
  items.forEach(({ recipe, portions = 1 }) => {
    const n = recipeNutrition(recipe);
    if (!n) return;
    Object.entries(n.values).forEach(([k, v]) => { total[k] = (total[k] || 0) + v * portions; });
  });
  return total;
}

// Reference intakes scaled to a number of days (or a share of a day).
const scaledReference = (days) => Object.fromEntries(Object.entries(activeReference).map(([k, v]) => [k, v * days]));

// ---------- Health score ----------
// 1-5 for a recipe from its ingredients' scores (data.js ING_HEALTH): the
// average, each ingredient weighted half by its share of the recipe's grams
// and half by its share of the calories. Grams alone would let a salad's oil
// disappear; calories alone would let the oil drown out the vegetables. More
// than HEALTH_SALT_LIMIT g salt per serving costs half a point.
const HEALTH_LABELS = { 5: "Superfood", 4: "Very healthy", 3: "Fine", 2: "In moderation", 1: "Treat" };
const HEALTH_SALT_LIMIT = 2.5; // g per serving
const HEALTH_SALT_PENALTY = 0.5;
const ingredientHealth = (key) => (Array.isArray(ING_HEALTH[key]) ? ING_HEALTH[key][0] : ING_HEALTH[key]);
const ingredientHealthWhy = (key) => (Array.isArray(ING_HEALTH[key]) ? ING_HEALTH[key][1] : null);
const healthLabel = (score) => HEALTH_LABELS[Math.min(5, Math.max(1, Math.round(score)))];
const recipeHealthCache = new Map();

// { score (exact, 1-5), rounded, label, weights: [{ key, score, weight }]
// heaviest first, salty (lost the salt half point), best and worst: the
// ingredients that lift it and pull it down most }.
function recipeHealth(recipe) {
  if (recipeHealthCache.has(recipe)) return recipeHealthCache.get(recipe);
  const parts = recipe.use.map(([key, amount]) => {
    const grams = ingredientGrams(key, amount);
    const row = HAS_NUTRITION ? NUTRITION[key] : null;
    return { key, score: ingredientHealth(key), grams, kcal: row ? (row[0] || 0) * grams / 100 : 0 };
  });
  const grams = parts.reduce((s, p) => s + p.grams, 0) || 1;
  const kcal = parts.reduce((s, p) => s + p.kcal, 0);
  parts.forEach(p => { p.weight = kcal > 0 ? 0.5 * p.grams / grams + 0.5 * p.kcal / kcal : p.grams / grams; });
  const n = recipeNutrition(recipe);
  const salty = Boolean(n && n.values.salt > HEALTH_SALT_LIMIT);
  const average = parts.reduce((s, p) => s + p.weight * p.score, 0);
  const score = Math.min(5, Math.max(1, average - (salty ? HEALTH_SALT_PENALTY : 0)));
  // What moves it: each ingredient's pull away from the average, by weight;
  // only fine-or-better ones "lift" and fine-or-worse ones "pull down".
  const pull = (p) => p.weight * (p.score - average);
  const weights = parts.map(({ key, score: s, weight }) => ({ key, score: s, weight })).sort((a, b) => b.weight - a.weight);
  const best = parts.filter(p => p.score >= 3 && pull(p) > 0.05).sort((a, b) => pull(b) - pull(a)).slice(0, 2).map(p => p.key);
  const worst = parts.filter(p => p.score <= 3 && pull(p) < -0.05).sort((a, b) => pull(a) - pull(b)).slice(0, 2).map(p => p.key);
  const result = { score, rounded: Math.round(score), label: healthLabel(score), weights, salty, best, worst };
  recipeHealthCache.set(recipe, result);
  return result;
}

// Average over a list of { recipe, portions? }, weighted by calories (a
// snack counts less than a dinner); null for an empty list.
function averageHealth(items) {
  let sum = 0, weight = 0;
  items.forEach(({ recipe, portions = 1 }) => {
    const w = Math.max(recipe.calories || 0, 1) * portions;
    sum += recipeHealth(recipe).score * w;
    weight += w;
  });
  return weight ? sum / weight : null;
}

// How far a nutrient total is from a target: for each coverage nutrient
// the missing share (0..1), plus how far each limit nutrient goes over.
// 0 = everything covered and nothing over.
function nutritionGap(total, target) {
  let gap = 0;
  COVERAGE_NUTRIENTS.forEach(k => { gap += Math.max(0, 1 - (total[k] || 0) / target[k]); });
  LIMIT_NUTRIENTS.forEach(k => { gap += Math.max(0, (total[k] || 0) / target[k] - 1); });
  return gap;
}

// Recipes keep their hand-estimated `calories` as `caloriesEstimate`; when
// at least 90% of a recipe's weight has NEVO data, the computed figure
// replaces it everywhere `calories` is shown or exported.
const CALORIE_COVERAGE_MIN = 0.9;
if (HAS_NUTRITION) {
  RECIPES.forEach(r => {
    const n = recipeNutrition(r);
    r.caloriesEstimate = r.calories;
    if (n.coverage >= CALORIE_COVERAGE_MIN) r.calories = Math.round(n.values.kcal);
  });
}

// ---------- Nutrition display ----------
// Shared by both pages. Bars show a total as % of a target; coverage
// nutrients fill toward 100%, limit nutrients (salt, saturated fat, sugar)
// turn red past 100%. With `neutral` (a single serving against a whole
// day's needs, where 30% is fine) bars don't use warning colours.
const NUTRIENT_SHORT_LABELS = { salt: "Salt", satfat: "Saturated fat", sugar: "Sugars" };
const nutrientLabel = (key) => NUTRIENT_SHORT_LABELS[key] || NUTRIENTS.find(n => n.key === key).label;
const nutrientUnit = (key) => (key === "salt" ? "g" : NUTRIENTS.find(n => n.key === key).unit);
const formatNutrient = (v, unit) => (unit === "kcal" ? Math.round(v) : v >= 10 ? Math.round(v) : Math.round(v * 10) / 10);

function nutrientBarsHTML(total, target, keys = [...COVERAGE_NUTRIENTS, ...LIMIT_NUTRIENTS], neutral = false) {
  return `<div class="pl-nutri-bars${neutral ? " neutral" : ""}">${keys.map(k => {
    const pct = target[k] ? Math.round(100 * (total[k] || 0) / target[k]) : 0;
    const limit = LIMIT_NUTRIENTS.includes(k);
    const state = limit ? (pct > 100 ? "over" : "ok") : pct >= 100 ? "full" : pct >= 50 ? "mid" : "low";
    return `<div class="pl-nutri-row ${state}" title="${formatNutrient(total[k] || 0, nutrientUnit(k))} ${nutrientUnit(k)} of ${formatNutrient(target[k], nutrientUnit(k))} ${nutrientUnit(k)}${limit ? " (limit)" : ""}">
      <span class="pl-nutri-name">${nutrientLabel(k)}${limit ? " <small>max</small>" : ""}</span>
      <span class="pl-nutri-track"><span class="pl-nutri-fill" style="width:${Math.min(100, pct)}%"></span></span>
      <span class="pl-nutri-pct">${pct}%</span>
    </div>`;
  }).join("")}</div>`;
}

// Average coverage of the coverage nutrients, each capped at 100%, 0..1.
function coverageShare(total, target) {
  return COVERAGE_NUTRIENTS.reduce((sum, k) => sum + Math.min(1, (total[k] || 0) / target[k]), 0) / COVERAGE_NUTRIENTS.length;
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
//   repeats:      the same recipe may come back for the same meal on other
//                 days (requests with a `date`), at most MAX_REPEATS times
//                 in any REPEAT_WINDOW_DAYS days. Each earlier time costs
//                 REPEAT_PENALTY instead of the full variety penalty, so a
//                 repeat wins when it saves money (a big pack finished
//                 over several breakfasts), not by default.
//   seasons:      lean toward produce in season in the month of each
//                 request's `date` (today without one); default on, see Seasons
//   weights:      plan-goal weights (see PLAN_GOALS)
//   locked:       [{ slot, recipe }] already placed (locked dinners, fixed
//                 meals); their packs count as bought and the rest is
//                 filled around them
//
// Returns { picks: [{ slot, recipe, ...rest of the request }], unfilled:
// [requests left over] }, picks in the order requests were filled, after
// the locked ones.
const MAX_REPEATS = 5;
const REPEAT_WINDOW_DAYS = 7;
const REPEAT_PENALTY = 0.75; // euros per earlier time in the plan
const daysApart = (a, b) => Math.abs(Date.parse(a) - Date.parse(b)) / 86400000;

function generateSlots(budgetAmount, requests, regenerateAttempt = 0, options = {}) {
  const { strictGroups = false, repeats = false, seasons = true, weights = PLAN_GOALS[DEFAULT_GOAL].weights, locked = [] } = options;
  const picks = [...locked];
  const recipesSoFar = () => picks.map(p => p.recipe);
  const sameSlot = (slot) => picks.filter(p => p.slot === slot).map(p => p.recipe);
  let current = planCost(recipesSoFar());
  // Nutrition (only with a nutrition weight): the target is the reference
  // intake scaled by the slot shares of everything in the plan, one serving
  // per meal, so a dinners-only plan aims for dinner-sized amounts.
  const useNutrition = HAS_NUTRITION && (weights.nutrition || 0) > 0;
  const nutritionTarget = useNutrition
    ? scaledReference([...locked, ...requests].reduce((sum, p) => sum + (SLOT_SHARE[p.realSlot || p.slot] || SLOT_SHARE.dinner), 0))
    : null;
  let nutritionTotal = useNutrition ? sumNutrition(picks) : null;
  const withRecipe = (total, recipe) => {
    const next = { ...total };
    Object.entries(recipeNutrition(recipe).values).forEach(([k, v]) => { next[k] = (next[k] || 0) + v; });
    return next;
  };
  const temperature = SHARING_TEMPERATURE_FLOOR +
    (SHARING_TEMPERATURE_CEILING - SHARING_TEMPERATURE_FLOOR) * (1 - Math.pow(SHARING_RAMP_DECAY, regenerateAttempt));

  // Requests that carry a `date` (the week planner's) also never get a
  // recipe already planned that day, in any slot: no quesadillas for both
  // lunch and dinner. The same recipe in another slot on another day is
  // allowed but costs as much as a variation-group repeat.
  // With `repeats`, every pick of the recipe within the window counts
  // toward MAX_REPEATS (whatever its slot), the new one included.
  const timesNear = (r, date) =>
    picks.filter(p => p.recipe === r && p.date && daysApart(p.date, date) < REPEAT_WINDOW_DAYS).length;
  const canRepeat = (request) => repeats && Boolean(request.date);
  const available = (r, request) => {
    const taken = sameSlot(request.slot);
    if (request.date && picks.some(p => p.date === request.date && p.recipe === r)) return false;
    if (canRepeat(request) && timesNear(r, request.date) >= MAX_REPEATS) return false;
    // A repeat is the same recipe, not a variation, so strict groups don't apply.
    if (taken.includes(r)) return canRepeat(request);
    return !(strictGroups && sharesGroup(r, taken));
  };
  const candidatesFor = (request, budgetLeft) => {
    const taken = sameSlot(request.slot);
    const elsewhere = new Set(recipesSoFar());
    const gapBefore = useNutrition ? nutritionGap(nutritionTotal, nutritionTarget) : 0;
    const nutritionScore = (r) => useNutrition
      ? weights.nutrition * NUTRITION_EURO_PER_GAP * (nutritionGap(withRecipe(nutritionTotal, r), nutritionTarget) - gapBefore)
      : 0;
    return request.pool
      .filter(r => available(r, request))
      .map(r => ({ r, trial: planCost([...recipesSoFar(), r]) }))
      .filter(c => (c.trial.total - current.total) <= budgetLeft + 0.005)
      .map(c => {
        // A repeat is only compared with the other recipes for this meal,
        // plus a smaller penalty per earlier time.
        const repeat = taken.includes(c.r);
        const others = repeat ? taken.filter(t => t !== c.r) : taken;
        const repeatPenalty = repeat
          ? REPEAT_PENALTY * picks.filter(p => p.recipe === c.r).length
          : elsewhere.has(c.r) ? VARIETY_PENALTY.group : 0;
        return {
          ...c,
          score: scoreCandidate(c.r, c.trial, current, others, weights) + nutritionScore(c.r) + weights.variety * repeatPenalty +
            (seasons ? seasonScore(c.r, monthOf(request.date)) : 0),
        };
      });
  };
  // A pick keeps everything its request carried (like the planner's `date`).
  const take = (request, c) => {
    const { pool, ...rest } = request;
    picks.push({ ...rest, recipe: c.r });
    current = c.trial;
    if (useNutrition) nutritionTotal = withRecipe(nutritionTotal, c.r);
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
  scaledUse(recipe).forEach(([k, amt]) => {
    const p = pantryStock[k];
    if (!p || p.state === "staple") return;
    const left = pantryHas(k) - amt;
    const packSize = usualProduct(k).size;
    if (left <= 0) delete pantryStock[k];
    // Taking whole packs out of unopened ones leaves the rest unopened.
    else if (p.state === "full" && amt % packSize === 0) pantryStock[k] = { ...p, amount: left / packSize };
    else pantryStock[k] = { ...p, state: "partial", amount: Math.round(left * 100) / 100 };
  });
  persistPantry();
}

// ---------- "Eaten" cooldown (localStorage) ----------
// Marking a recipe eaten ("not for a month") hides it from generation on
// both pages for EATEN_COOLDOWN_DAYS.
// This is what makes repeat visits (a fresh page load resets the in-session
// sharing-ramp back to fully-optimized, see generatePlan) actually produce
// different plans over time: the exclusion set is what changes week to
// week, not just a session-local random seed.
const EATEN_LOG_KEY = "tallyAndThymeEatenLog";
const EATEN_COOLDOWN_DAYS = 30;

function loadEatenLog() {
  let log;
  try {
    log = JSON.parse(localStorage.getItem(EATEN_LOG_KEY) || "{}");
  } catch {
    return {};
  }
  const cutoff = Date.now() - EATEN_COOLDOWN_DAYS * 24 * 60 * 60 * 1000;
  let pruned = false;
  for (const id of Object.keys(log)) {
    if (log[id] < cutoff) { delete log[id]; pruned = true; }
  }
  if (pruned) persistEatenLog(log);
  return log;
}
function persistEatenLog(log) {
  try {
    localStorage.setItem(EATEN_LOG_KEY, JSON.stringify(log));
  } catch {}
}
function markEaten(id) {
  const log = loadEatenLog();
  log[id] = Date.now();
  persistEatenLog(log);
}
function unmarkEaten(id) {
  const log = loadEatenLog();
  delete log[id];
  persistEatenLog(log);
}
function cooldownDaysLeft(id) {
  const log = loadEatenLog();
  if (!log[id]) return 0;
  const msLeft = log[id] + EATEN_COOLDOWN_DAYS * 24 * 60 * 60 * 1000 - Date.now();
  return Math.max(1, Math.ceil(msLeft / (24 * 60 * 60 * 1000)));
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
  const pack = usualProduct(key);
  if (pack.size === 1 && /\d/.test(pack.label) && pack.label.includes(ing.unit)) note = pack.label; // "400 g can"
  else if (ing.unit === "piece" || ing.name.includes(ing.unit)) note = null; // "tortilla wraps" + "wrap" says nothing new
  return { name: ing.name, amount, unit: "piece", note };
}

// Nutrients in the export: snake_case with the unit, as ItGetsBetter names
// them (protein_g, salt_g); µg becomes ug. kcal stays "kcal".
const EXPORT_NUTRIENT_NAMES = {
  kcal: "kcal", protein: "protein", carbs: "carbs", sugar: "sugar", fat: "fat", satfat: "saturated_fat", fiber: "fiber",
  sodium: "sodium", potassium: "potassium", calcium: "calcium", magnesium: "magnesium", iron: "iron", zinc: "zinc",
  selenium: "selenium", iodine: "iodine", vitA: "vitamin_a", vitD: "vitamin_d", vitE: "vitamin_e", vitK: "vitamin_k",
  vitB1: "vitamin_b1", vitB2: "vitamin_b2", niacin: "niacin", vitB6: "vitamin_b6", folate: "folate", vitB12: "vitamin_b12", vitC: "vitamin_c",
};
const exportNutrientField = (key) => {
  if (key === "kcal") return "kcal";
  if (key === "salt") return "salt_g";
  const unit = NUTRIENTS.find(n => n.key === key).unit.replace("µ", "u");
  return `${EXPORT_NUTRIENT_NAMES[key]}_${unit}`;
};
// Three significant digits: 452, 12.3, 0.123. Whole kcal.
const exportNumber = (v, key) => (key === "kcal" ? Math.round(v) : Number(Number(v).toPrecision(3)));
const roundEuro = (v) => Math.round(v * 100) / 100;

// Values keyed { protein: 12.3, ... } (planning keys) -> export fields, the
// ItGetsBetter v1 ones first (kcal, protein_g, carbs_g, fat_g, fiber_g,
// sugar_g, salt_g), then every other NEVO nutrient.
const EXPORT_NUTRIENT_ORDER = ["kcal", "protein", "carbs", "fat", "fiber", "sugar", "salt",
  ...(HAS_NUTRITION ? NUTRIENTS.map(n => n.key).filter(k => !["kcal", "protein", "carbs", "fat", "fiber", "sugar"].includes(k)) : [])];
function exportNutrientValues(values) {
  return Object.fromEntries(EXPORT_NUTRIENT_ORDER.map(k => [exportNutrientField(k), values && values[k] != null ? exportNumber(values[k], k) : null]));
}

// Per serving, from NEVO via recipeNutrition. Without nutrition data
// everything but the hand-estimated kcal is null (unknown, not zero).
function exportNutrition(r) {
  const n = recipeNutrition(r);
  if (!n) return { ...exportNutrientValues(null), kcal: typeof r.calories === "number" ? r.calories : null };
  return { ...exportNutrientValues(n.values), kcal: r.calories };
}

// Ingredients: ItGetsBetter's fields (name, amount, unit, note) as before,
// plus the app's own detail: its key, the unit as written, grams, its usual
// pack and every product it's sold as, its NEVO food and the months it's in
// season.
function exportIngredientFull([key, amount]) {
  const ing = ING[key];
  const map = HAS_NUTRITION ? ING_NUTRITION[key] : null;
  return {
    ...exportIngredient([key, amount]),
    ingredient_id: key,
    original_unit: ing.unit,
    grams: map ? Math.round(ingredientGrams(key, amount)) : null,
    pack: { label: usualProduct(key).label, size: usualProduct(key).size, unit: ing.unit, price_eur: usualProduct(key).price },
    products: PRODUCTS_OF[key].map(exportProduct),
    nevo_code: map ? map[0] : null,
    health_score: ingredientHealth(key),
    health_label: HEALTH_LABELS[ingredientHealth(key)],
    health_note: ingredientHealthWhy(key),
    season_months: HAS_SEASONS && SEASON[key] ? [...SEASON[key]] : null,
  };
}

// The health score as the export gives it (see recipeHealth).
function exportHealth(r) {
  const h = recipeHealth(r);
  return {
    score: h.rounded,
    exact: Math.round(h.score * 100) / 100,
    label: h.label,
    scale: "1 treat, 2 in moderation, 3 fine, 4 very healthy, 5 superfood",
    lifted_by: h.best.map(k => ING[k].name),
    pulled_down_by: h.worst.map(k => ING[k].name),
    over_salt_limit: h.salty,
  };
}
// The old hand-set tags, now from the score: 4-5 healthy, 1-2 indulgent.
const healthTags = (r) => (recipeHealth(r).rounded >= 4 ? ["healthy"] : recipeHealth(r).rounded <= 2 ? ["indulgent"] : []);
const roundHealth = (x) => (x == null ? null : Math.round(x * 100) / 100);

function exportRecipe(r) {
  const n = recipeNutrition(r);
  return {
    id: r.id,
    name: r.name,
    servings: settings.servings,
    nutrition_per_portion: exportNutrition(r),
    ingredients: scaledUse(r).map(([k, amt]) => exportIngredientFull([k, Math.round(amt * 100) / 100])),
    steps: [...r.steps],
    prep_minutes: parseMinutes(r.time),
    tags: [...(r.tags || []), ...(r.mealPrep ? ["meal prep"] : []), ...healthTags(r)],
    // Beyond the ItGetsBetter v1 fields (its importer ignores these):
    kind: r.kind === "item" ? "simple item" : "recipe",
    meal_types: [...mealsOf(r)],
    effort: r.effort,
    time: r.time,
    meal_prep: Boolean(r.mealPrep),
    dish_type: r.format,
    main_protein: r.protein,
    main_carb: r.carb,
    variation_group: r.group || null,
    servings_as_written: RECIPE_SERVINGS,
    cost_on_its_own_eur: roundEuro(planCost([r]).total),
    health: exportHealth(r),
    nutrition_percent_of_daily_target: n
      ? Object.fromEntries(EXPORT_NUTRIENT_ORDER.filter(k => activeReference[k]).map(k => [exportNutrientField(k), Math.round(100 * (n.values[k] || 0) / activeReference[k])]))
      : null,
    nutrition_coverage: n ? Math.round(n.coverage * 100) / 100 : null,
    nutrition_missing_ingredients: n ? [...n.missing] : null,
  };
}

// The ItGetsBetter import file for a list of { date, slot, portions,
// recipeId, locked? } entries. No meal times, only slots. Everything the
// app knows about the plan rides along in fields ItGetsBetter's v1
// importer ignores: per-meal kcal and season, a summary (budget, cost,
// leftovers), daily nutrient totals, the targets used and the shopping list.
// `budget` is the plan's budget, when there is one; `generation` is what
// the page used to generate the plan (meals each day, filters, fixed
// meals; see generationSettings in app.js), when known. Rule: every
// setting that changes a generated plan appears in the export's settings.
const APP_NAME = "Tally and Thyme";

// Money in the export. Each ingredient's shopping cost is shared out over
// the meals that use it, by the amount each uses, so meal costs add up to
// what's spent; pantry stock is free and lowers every share alike.
// Prices per kg (g), per litre (ml) or per the ingredient's own unit.
// A product as the export lists it.
function exportProduct(p) {
  return {
    product_id: p.id,
    label: p.label,
    size: p.size,
    unit: ING[p.ingredient].unit,
    price_eur: p.price,
    store: p.store || "Albert Heijn",
    price_checked: p.checked,
    price_is_estimate: Boolean(p.estimate),
  };
}
function unitPrices(key) {
  const ing = ING[key];
  const perUnit = unitPriceOf(key);
  return {
    price_per_unit_eur: Math.round(perUnit * 10000) / 10000,
    price_per_kg_eur: ing.unit === "g" ? roundEuro(perUnit * 1000) : null,
    price_per_litre_eur: ing.unit === "ml" ? roundEuro(perUnit * 1000) : null,
  };
}
function mealCostShares(recipes, breakdown) {
  return recipes.map(r => scaledUse(r).reduce((sum, [k, amt]) => {
    const b = breakdown[k];
    return sum + (b && b.amount ? b.cost * amt / b.amount : 0);
  }, 0));
}
const EXPORT_PANTRY_STATES = { staple: "always have", full: "unopened packs", partial: "some left" };
function exportPantry() {
  return Object.entries(pantryStock).filter(([k]) => ING[k]).map(([k, p]) => ({
    ingredient_id: k,
    name: ING[k].name,
    state: EXPORT_PANTRY_STATES[p.state] || p.state,
    amount: p.state === "staple" ? null : pantryHas(k),
    unit: ING[k].unit,
    use_soon: Boolean(p.useSoon),
    value_eur: p.state === "staple" ? null : roundEuro(pantryHas(k) * unitPriceOf(k)),
  }));
}
function buildItGetsBetterExport(entries, from, to, kcalTarget = null, { budget = null, generation = null } = {}) {
  const planned = entries
    .filter(e => RECIPES.some(r => r.id === e.recipeId))
    .sort((a, b) => a.date.localeCompare(b.date) || MEAL_SLOTS.indexOf(a.slot) - MEAL_SLOTS.indexOf(b.slot));
  const recipeOf = (e) => RECIPES.find(r => r.id === e.recipeId);
  const recipeIds = [...new Set(planned.map(e => e.recipeId))];
  const now = new Date();
  const result = buildPlanResult(planned.map(recipeOf), budget ?? Infinity, planned.length);
  const breakdown = planCost(planned.map(recipeOf)).breakdown;
  const shares = mealCostShares(planned.map(recipeOf), breakdown);
  const bought = (row) => row.bought;
  const used = (row) => row.amount - row.fromPantry;
  // Value of what's used or left: at what was paid when bought, else the usual pack's price.
  const paidPrice = (row) => (row.bought ? row.cost / row.bought : unitPriceOf(row.key));
  const firstProduct = (row) => (row.buy[0] ? PRODUCT_BY_ID[row.buy[0].productId] : usualProduct(row.key));
  const items = planned.map(e => ({ recipe: recipeOf(e), portions: e.portions || 1 }));
  const total = HAS_NUTRITION ? sumNutrition(items) : null;
  const target = HAS_NUTRITION && planned.length
    ? scaledReference(planned.reduce((sum, e) => sum + (SLOT_SHARE[e.slot] || SLOT_SHARE.dinner), 0))
    : null;
  const dates = [...new Set(planned.map(e => e.date))];
  return {
    format: "itgetsbetter-meal-plan",
    version: 1,
    source: { app: APP_NAME, exported_at: now.toISOString().replace(/\.\d{3}Z$/, "Z"), nutrition_data: HAS_NUTRITION ? NUTRITION_SOURCE : null },
    range: { from, to },
    settings: {
      budget_eur: budget,
      daily_kcal_target: kcalTarget,
      servings_per_meal: settings.servings,
      servings_as_written: RECIPE_SERVINGS,
      plan_goal: settings.goal,
      plan_goal_weights: { ...goalWeights() },
      repeat_meals: Boolean(settings.repeats),
      repeat_limit: settings.repeats ? { max_times: MAX_REPEATS, within_days: REPEAT_WINDOW_DAYS } : null,
      similar_recipes: settings.strictGroups ? "strict" : "soft",
      seasonal_produce: HAS_SEASONS ? "gentle lean toward produce in season (always on)" : null,
      nutrition_profile: settings.profile ? { ...settings.profile } : null,
      not_for_a_month: Object.entries(loadEatenLog()).map(([id, at]) => ({ recipe_id: id, until: isoDate(new Date(at + EATEN_COOLDOWN_DAYS * 86400000)) })),
      ...(generation || {}),
    },
    recipes: recipeIds.map(id => exportRecipe(RECIPES.find(r => r.id === id))),
    plan: planned.map(e => {
      const r = recipeOf(e);
      return {
        date: e.date,
        slot: e.slot,
        time: null,
        portions: e.portions || 1,
        recipe_id: e.recipeId,
        recipe_name: r.name,
        kcal: typeof r.calories === "number" ? Math.round(r.calories * (e.portions || 1)) : null,
        cost_eur: roundEuro(shares[planned.indexOf(e)]),
        locked: Boolean(e.locked),
        in_season: isSeasonal(r, monthOf(e.date)),
        health_score: recipeHealth(r).rounded,
        health_score_exact: roundHealth(recipeHealth(r).score),
      };
    }),
    summary: {
      days: datesBetween(from, to),
      meals: planned.length,
      servings_per_meal: settings.servings,
      budget_eur: budget,
      spent_eur: roundEuro(result.spent),
      budget_left_eur: budget == null ? null : roundEuro(budget - result.spent),
      left_in_packs_eur: roundEuro(result.leftover),
      cost_per_meal_eur: planned.length ? roundEuro(result.spent / planned.length) : null,
      cost_per_day_eur: roundEuro(result.spent / datesBetween(from, to)),
      in_season_meals: planned.filter(e => isSeasonal(recipeOf(e), monthOf(e.date))).length,
      average_nutrient_coverage_percent: total && target ? Math.round(100 * coverageShare(total, target)) : null,
      // Average of the meals' health scores, weighted by their calories.
      average_health_score: roundHealth(averageHealth(planned.map(e => ({ recipe: recipeOf(e), portions: e.portions || 1 })))),
    },
    nutrition_targets: HAS_NUTRITION ? {
      basis: settings.profile
        ? "Personal targets from the Dutch Health Council's reference values (2018)"
        : "EU reference intakes for an average adult (food-label values)",
      per_day: exportNutrientValues(activeReference),
    } : null,
    nutrition_total_per_person: total ? exportNutrientValues(total) : null,
    daily_totals: total ? dates.map(date => {
      const day = planned.filter(e => e.date === date);
      return { date, meals: day.length, cost_eur: roundEuro(day.reduce((sum, e) => sum + shares[planned.indexOf(e)], 0)),
        health_score: roundHealth(averageHealth(day.map(e => ({ recipe: recipeOf(e), portions: e.portions || 1 })))), ...exportNutrientValues(sumNutrition(day.map(e => ({ recipe: recipeOf(e), portions: e.portions || 1 })))) };
    }) : null,
    shopping_list: result.ledger.map(row => {
      const leftAmount = bought(row) - used(row);
      const usedBy = planned.filter(e => recipeOf(e).use.some(([k]) => k === row.key));
      return {
        ingredient_id: row.key,
        name: row.name,
        needed_amount: Math.round(row.amount * 100) / 100,
        unit: ING[row.key].unit,
        from_pantry: row.fromPantry ? Math.round(row.fromPantry * 100) / 100 : 0,
        to_buy_amount: Math.round(used(row) * 100) / 100,
        packs_to_buy: row.packs,
        // The first product bought (or the usual one); products_to_buy has the full mix.
        pack_label: row.packLabel,
        pack_size: firstProduct(row).size,
        pack_price_eur: firstProduct(row).price,
        buy: row.buyLabel,
        products_to_buy: row.buy.map(b => ({ ...exportProduct(PRODUCT_BY_ID[b.productId]), count: b.count })),
        ...unitPrices(row.key),
        cost_eur: roundEuro(row.cost),
        value_used_eur: roundEuro(Math.min(used(row), bought(row)) * paidPrice(row)),
        left_over_amount: Math.round(Math.max(0, leftAmount) * 100) / 100,
        left_over_value_eur: roundEuro(Math.max(0, leftAmount) * paidPrice(row)),
        keeps_long: isLongKeeping(row.key),
        in_pantry: pantryStock[row.key] ? EXPORT_PANTRY_STATES[pantryStock[row.key].state] || pantryStock[row.key].state : null,
        used_in_meals: row.meals,
        used_by: usedBy.map(e => ({ date: e.date, slot: e.slot, recipe_id: e.recipeId })),
      };
    }),
    shopping_summary: {
      items: result.ledger.filter(row => row.packs > 0).length,
      packs: result.ledger.reduce((n, row) => n + row.packs, 0),
      total_eur: roundEuro(result.spent),
      value_used_eur: roundEuro(result.ledger.reduce((sum, row) => sum + Math.min(used(row), bought(row)) * paidPrice(row), 0)),
      value_left_over_eur: roundEuro(result.ledger.reduce((sum, row) => sum + Math.max(0, bought(row) - used(row)) * paidPrice(row), 0)),
      value_left_over_perishable_eur: roundEuro(result.leftover),
      from_pantry_value_eur: roundEuro(result.ledger.reduce((sum, row) => sum + (Number.isFinite(row.fromPantry) ? row.fromPantry : 0) * unitPriceOf(row.key), 0)),
      budget_eur: budget,
      budget_left_eur: budget == null ? null : roundEuro(budget - result.spent),
      prices: "Ballpark Albert Heijn (NL) prices from when each ingredient was added; packs rounded up to whole packs",
    },
    pantry: exportPantry(),
  };
}
// Days from `from` to `to`, both included (YYYY-MM-DD).
const datesBetween = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / 86400000) + 1;

// Local dates as YYYY-MM-DD (no timezone shifts).
const isoDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function downloadJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2) + "\n"], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ---------- Settings (localStorage) ----------
// strictGroups: never put two variations of the same meal (same recipe
//               `group`) in one plan, instead of the default heavy penalty
//               (see Variety).
// repeats:      allow the same recipe for a meal up to MAX_REPEATS times
//               in a week when that saves money (see Generator).
// goal:         a PLAN_GOALS key, or "custom" when the Advanced sliders
//               were moved; `weights` is only read for "custom", so preset
//               weights tuned in code reach everyone on a preset.
const SETTINGS_KEY = "tallyAndThymeSettings";
// mealSlots:    meals per day before the plan moved to the week state
//               (only read once, to carry the choice over).
// servings:     how many servings each meal is cooked for (household size);
//               recipes are written for RECIPE_SERVINGS and scale from it.
// profile:      null (EU label values) or { sex: "female" | "male",
//               age: PROFILE_AGES, activity: ACTIVITY_PAL key, weight: kg
//               or null } for personal targets (see Personal targets).
const MAX_SERVINGS = 50;
const DEFAULT_SETTINGS = { strictGroups: false, repeats: false, goal: DEFAULT_GOAL, weights: { ...PLAN_GOALS[DEFAULT_GOAL].weights }, mealSlots: ["dinner"], servings: RECIPE_SERVINGS, profile: null };

function loadSettings() {
  try {
    const s = { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}") };
    if (s.goal !== "custom" && !PLAN_GOALS[s.goal]) s.goal = DEFAULT_GOAL;
    s.mealSlots = Array.isArray(s.mealSlots) ? MEAL_SLOTS.filter(m => s.mealSlots.includes(m)) : ["dinner"];
    if (!s.mealSlots.length) s.mealSlots = ["dinner"];
    s.repeats = s.repeats === true;
    s.servings = Number.isInteger(s.servings) && s.servings >= 1 && s.servings <= MAX_SERVINGS ? s.servings : RECIPE_SERVINGS;
    const p = s.profile;
    s.profile = p && ["female", "male"].includes(p.sex) && PROFILE_AGES.includes(p.age) && ACTIVITY_PAL[p.activity]
      ? { sex: p.sex, age: p.age, activity: p.activity, weight: p.weight > 0 ? p.weight : null }
      : null;
    return s;
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}
function goalWeights() {
  // Custom weights saved before a term existed (pantry, nutrition, health) default it to 0.
  return settings.goal === "custom" ? { pantry: 0, nutrition: 0, health: 0, ...settings.weights } : PLAN_GOALS[settings.goal].weights;
}
function persistSettings(s) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  } catch {}
}
let settings = loadSettings();
servingScale = settings.servings / RECIPE_SERVINGS;
setActiveReference();
function setServings(n) {
  settings = { ...settings, servings: n };
  servingScale = n / RECIPE_SERVINGS;
  persistSettings(settings);
}
// Whole servings from 1 to MAX_SERVINGS, or null for anything else.
function parseServings(value) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= MAX_SERVINGS ? n : null;
}
// Runs fn as if each meal were cooked for n servings (a saved menu's own
// household size), without changing the setting.
function withServings(n, fn) {
  if (!parseServings(n) || n === settings.servings) return fn();
  const saved = { settings, servingScale };
  settings = { ...settings, servings: n };
  servingScale = n / RECIPE_SERVINGS;
  try { return fn(); } finally { ({ settings, servingScale } = saved); }
}
