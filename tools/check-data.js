// Data checks for data.js (and nutrition.js), run in CI on every push:
//
//   node tools/check-data.js
//
// Errors make it exit with code 1: things that would silently break prices,
// plans or nutrition. Warnings are printed but don't fail: things worth a
// human look, like the flour amounts once entered in grams where the unit
// is tablespoons. In GitHub Actions both are also emitted as annotations.

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const browserStubs = "const localStorage = { getItem: () => null, setItem() {} };\n";
// Products are checked before planning.js runs, since it indexes them at load.
const { PRODUCTS: RAW_PRODUCTS, ING: RAW_ING } = new Function(read("data.js") + "\nreturn { PRODUCTS, ING };")();
const { ING, PRODUCTS, RECIPES, LONG_KEEPING, SEASON, ING_NUTRITION, ING_HEALTH, NUTRITION, MEAL_SLOTS, recipeNutrition, ingredientGrams } = (() => {
  if (!RAW_ING || !Object.keys(RAW_ING).every(k => RAW_PRODUCTS.some(p => p.ingredient === k))) return { ING: RAW_ING, PRODUCTS: RAW_PRODUCTS, broken: true };
  return new Function(
    read("data.js") + "\n" + read("nutrition.js") + "\n" + browserStubs + read("planning.js") +
    "\nreturn { ING, PRODUCTS, RECIPES, LONG_KEEPING, SEASON, ING_NUTRITION, ING_HEALTH, NUTRITION, MEAL_SLOTS, recipeNutrition, ingredientGrams };"
  )();
})();

const inCI = Boolean(process.env.GITHUB_ACTIONS);

// The page loads these as classic scripts that share one global scope, so a
// top-level const or let declared in two of them (say, in planning.js and
// again in app.js) stops the page at load. Each file passes a syntax check
// on its own; parsing them as one script (without running it) catches it.
const PAGE_SCRIPTS = ["data.js", "nutrition.js", "planning.js", "app.js"];
try {
  new Function(PAGE_SCRIPTS.map(read).join("\n;\n"));
} catch (e) {
  console.log(`error page scripts: ${e.message} (${PAGE_SCRIPTS.join(", ")} share one global scope)`);
  if (inCI) console.log(`::error::page scripts: ${e.message}`);
  process.exit(1);
}
const errors = [];
const warnings = [];
const error = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);

// ---------- Products ----------
const productIds = new Set();
for (const p of PRODUCTS) {
  const where = `product ${p.id || "(no id)"}`;
  if (!p.id) error(`${where}: needs an id`);
  if (productIds.has(p.id)) error(`${where}: duplicate id`);
  productIds.add(p.id);
  if (!ING[p.ingredient]) error(`${where}: no such ingredient "${p.ingredient}"`);
  if (!p.label) error(`${where}: needs a label`);
  if (!(p.size > 0)) error(`${where}: size must be a positive number`);
  if (!(p.price > 0)) error(`${where}: price must be a positive number`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.checked || "") || Number.isNaN(Date.parse(p.checked))) error(`${where}: checked must be a date like "2026-11-15"`);
  else if (Date.parse(p.checked) > Date.now() + 86400000) error(`${where}: checked date ${p.checked} is in the future`);
  if (p.estimate !== undefined && p.estimate !== true && !(typeof p.estimate === "string" && p.estimate)) error(`${where}: estimate must be true or a note`);
  if (p.store !== undefined && !(typeof p.store === "string" && p.store)) error(`${where}: store must be a name`);
  const known = ["id", "ingredient", "label", "size", "price", "checked", "estimate", "store"];
  Object.keys(p).filter(k => !known.includes(k)).forEach(k => error(`${where}: unknown field "${k}"`));
}
for (const key of Object.keys(ING)) {
  const own = PRODUCTS.filter(p => p.ingredient === key);
  if (!own.length) error(`ingredient ${key}: no product to buy it as`);
  const labels = own.map(p => p.label);
  if (new Set(labels).size !== labels.length) error(`ingredient ${key}: two products with the same label`);
}
if (errors.length) {
  // planning.js can't load without a product for every ingredient.
  errors.forEach(m => console.log(inCI ? `::error::${m}` : `ERROR ${m}`));
  process.exit(1);
}

// ---------- Ingredients ----------
const MASS_UNITS = ["g", "ml"];
for (const [key, ing] of Object.entries(ING)) {
  if (!ing.name || !ing.unit) error(`ingredient ${key}: needs name and unit`);
  Object.keys(ing).filter(k => !["name", "unit"].includes(k)).forEach(k => error(`ingredient ${key}: "${k}" belongs on a product (PRODUCTS), not the ingredient`));
  const mapping = ING_NUTRITION[key];
  if (!mapping) { error(`ingredient ${key}: no ING_NUTRITION entry (use [null] if NEVO has no match)`); continue; }
  const [code, grams] = mapping;
  if (code !== null && !NUTRITION[key]) error(`ingredient ${key}: NEVO code ${code} but no row in nutrition.js; run tools/build-nutrition.js`);
  if (code !== null && !MASS_UNITS.includes(ing.unit) && !(grams > 0)) error(`ingredient ${key}: unit "${ing.unit}" needs grams per unit in ING_NUTRITION`);
}
for (const key of Object.keys(ING_NUTRITION)) if (!ING[key]) error(`ING_NUTRITION.${key}: no such ingredient`);
for (const key of Object.keys(NUTRITION)) if (!ING[key] || ING_NUTRITION[key]?.[0] === null) error(`nutrition.js has ${key}, which has no NEVO mapping; rebuild nutrition.js`);
for (const key of LONG_KEEPING) if (!ING[key]) error(`LONG_KEEPING: no such ingredient "${key}"`);
for (const [key, months] of Object.entries(SEASON)) {
  if (!ING[key]) error(`SEASON: no such ingredient "${key}"`);
  if (!Array.isArray(months) || !months.length || months.some(m => !Number.isInteger(m) || m < 1 || m > 12) || new Set(months).size !== months.length)
    error(`SEASON ${key}: months must be distinct numbers 1-12`);
  else if (months.length === 12) warn(`SEASON ${key}: in season all year, so it changes nothing; leave it out`);
}

// ---------- Health scores ----------
// Every ingredient has a whole score 1-5, or [score, "why"] when it differs
// from the NEVO draft (tools/health-draft.js); a differing score needs that reason.
const { draft: healthDraft } = require("./health-draft.js");
for (const key of Object.keys(ING)) {
  const h = ING_HEALTH[key];
  if (h === undefined) { error(`ingredient ${key}: no health score in ING_HEALTH`); continue; }
  const [score, why] = Array.isArray(h) ? h : [h, null];
  if (!Number.isInteger(score) || score < 1 || score > 5) { error(`ING_HEALTH.${key}: score must be a whole number 1-5`); continue; }
  if (Array.isArray(h) && !(typeof why === "string" && why.trim())) error(`ING_HEALTH.${key}: [score, why] needs a reason`);
  const d = healthDraft(key);
  if (!Array.isArray(h) && (!d || d.value !== score))
    error(`ING_HEALTH.${key}: ${d ? `differs from the NEVO draft (${d.value})` : "has no NEVO draft"}; write it as [${score}, "why"]`);
  if (Array.isArray(h) && d && d.value === score) warn(`ING_HEALTH.${key}: same as the draft, so the reason isn't needed`);
}
for (const key of Object.keys(ING_HEALTH)) if (!ING[key]) error(`ING_HEALTH.${key}: no such ingredient`);

// ---------- Recipes ----------
const EFFORTS = ["quick", "moderate", "involved"];
// A cooked recipe gets at least this much salt per serving (g) from its
// ingredients (stock, soy sauce, cheese, bacon) if it doesn't list salt.
const SALTY_ENOUGH = 0.5;
const ids = new Set();
const groupSizes = {};
for (const r of RECIPES) {
  const where = `recipe ${r.id || "(no id)"}`;
  if (!r.id || !r.name) error(`${where}: needs id and name`);
  if (ids.has(r.id)) error(`${where}: duplicate id`);
  ids.add(r.id);
  if (!EFFORTS.includes(r.effort)) error(`${where}: effort must be one of ${EFFORTS.join(", ")}`);
  if (!/\d+\s*(min|hr)/.test(r.time || "")) error(`${where}: time should look like "20 min" or "1 hr 15 min"`);
  if (typeof r.calories !== "number") error(`${where}: calories must be a number`);
  if (!Array.isArray(r.tags)) error(`${where}: tags must be a list`);
  if (!Array.isArray(r.steps)) error(`${where}: steps must be a list`);
  if (!r.steps?.length && r.kind !== "item") error(`${where}: only simple items (kind: "item") may have no steps`);
  if (!r.format || !r.protein || !r.carb) error(`${where}: needs format, protein and carb (variety fields)`);
  if (r.meals && (!r.meals.length || r.meals.some(m => !MEAL_SLOTS.includes(m)))) error(`${where}: meals must be a non-empty list of ${MEAL_SLOTS.join(", ")}`);
  if (r.group) groupSizes[r.group] = (groupSizes[r.group] || 0) + 1;
  if (!Array.isArray(r.use) || !r.use.length) { error(`${where}: needs at least one ingredient in use`); continue; }
  const seen = new Set();
  for (const [key, amount] of r.use) {
    if (!ING[key]) { error(`${where}: unknown ingredient "${key}"`); continue; }
    if (seen.has(key)) error(`${where}: "${key}" is listed twice`);
    seen.add(key);
    if (!(amount > 0)) error(`${where}: amount for "${key}" must be positive`);
    // More than 40 spoons usually means grams were entered for a spoon unit
    // (doughs legitimately use 20-30 tbsp of flour). Big weights per serving
    // (recipes make 3) deserve a second look too.
    const unit = ING[key].unit;
    if ((unit === "tbsp" || unit === "tsp") && amount > 40) warn(`${where}: ${amount} ${unit} of ${key}; grams entered as spoons?`);
    const gramsPerServing = ingredientGrams(key, amount) / 3;
    if (gramsPerServing > 450) warn(`${where}: about ${Math.round(gramsPerServing)} g of ${key} per serving`);
  }
  // Seasoning (6e.3): a cooked recipe lists salt, or is salty enough from
  // its other ingredients, unless it's marked noSalt: true (sweet oats, say).
  const n = recipeNutrition(r);
  if (r.noSalt !== undefined && r.noSalt !== true) error(`${where}: noSalt must be true or left out`);
  if (r.kind !== "item" && !r.noSalt && !r.use.some(([k]) => k === "salt") && !(n && n.values.salt >= SALTY_ENOUGH))
    error(`${where}: no salt, and under ${SALTY_ENOUGH} g salt per serving from its ingredients; add salt, or noSalt: true if it doesn't need any`);
  if (r.noSalt && r.use.some(([k]) => k === "salt")) error(`${where}: noSalt but lists salt`);
  if (n && n.coverage >= 0.9) {
    const kcal = n.values.kcal;
    if (kcal > 1300 || kcal < 40) warn(`${where}: ${Math.round(kcal)} kcal per serving from NEVO data; amounts or units off?`);
    const estimate = r.caloriesEstimate;
    if (estimate && (kcal / estimate > 2.2 || kcal / estimate < 0.45)) warn(`${where}: ${Math.round(kcal)} kcal per serving vs ${estimate} estimated`);
  }
}
for (const [group, size] of Object.entries(groupSizes)) if (size < 2) error(`group "${group}" has only one recipe`);

// ---------- Report ----------
const emit = (level, msg) => console.log(inCI ? `::${level}::${msg}` : `${level === "error" ? "ERROR" : "warn "} ${msg}`);
errors.forEach(m => emit("error", m));
warnings.forEach(m => emit("warning", m));
console.log(`${RECIPES.length} recipes, ${Object.keys(ING).length} ingredients: ${errors.length} error${errors.length === 1 ? "" : "s"}, ${warnings.length} warning${warnings.length === 1 ? "" : "s"}.`);
process.exit(errors.length ? 1 : 0);
