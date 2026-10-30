const eur = (x) => "€" + x.toFixed(2).replace(".", ",");

function plural(unit, amt) {
  if (["g", "ml", "tbsp"].includes(unit)) return unit;
  return amt === 1 ? unit : unit + "s";
}
function formatAmount(key, amt) {
  const u = ING[key].unit;
  return `${amt} ${plural(u, amt)}`;
}
function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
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

// options:
//   strictGroups: never two recipes from the same variation group
//   weights:      plan-goal weights (see PLAN_GOALS)
//   locked:       recipes that must stay in the plan; the rest is filled
//                 around them, with their packs already counted as bought
function generatePlan(budgetAmount, mealCount, pool, regenerateAttempt = 0, options = {}) {
  const { strictGroups = false, weights = PLAN_GOALS[DEFAULT_GOAL].weights, locked = [] } = options;
  const selected = [...locked];
  let current = planCost(selected);
  const temperature = SHARING_TEMPERATURE_FLOOR +
    (SHARING_TEMPERATURE_CEILING - SHARING_TEMPERATURE_FLOOR) * (1 - Math.pow(SHARING_RAMP_DECAY, regenerateAttempt));

  // Phase 1: reserve enough budget first to still cover every remaining slot
  // at worst case (cheapest available recipe, no pack sharing). Otherwise an
  // early pick can eat the budget and leave the plan short of the requested
  // count, even though a full-count combination was possible.
  const available = (r) => !selected.includes(r) && !(strictGroups && sharesGroup(r, selected));

  while (selected.length < mealCount) {
    const remainingPool = pool.filter(available);
    if (remainingPool.length === 0) break;

    const remainingBudget = budgetAmount - current.total;
    const slotsLeftAfterThisPick = mealCount - selected.length - 1;
    const reserve = slotsLeftAfterThisPick > 0
      ? slotsLeftAfterThisPick * cheapestFullCost(remainingPool)
      : 0;

    const candidates = remainingPool
      .map(r => ({ r, trial: planCost([...selected, r]) }))
      .filter(c => (c.trial.total - current.total) <= remainingBudget - reserve + 0.005)
      .map(c => ({ ...c, score: scoreCandidate(c.r, c.trial, current, selected, weights) }));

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

    selected.push(pick.r);
    current = pick.trial;
  }

  // Phase 2: that reserve is conservative and can stop short even when real
  // (pack-sharing-aware) costs would still fit. If we're short, fill the
  // rest best-score-first, still only from what actually fits the budget.
  while (selected.length < mealCount) {
    const remainingBudget = budgetAmount - current.total;
    const affordable = pool
      .filter(available)
      .map(r => ({ r, trial: planCost([...selected, r]) }))
      .filter(c => (c.trial.total - current.total) <= remainingBudget + 0.005)
      .map(c => ({ ...c, score: scoreCandidate(c.r, c.trial, current, selected, weights) }))
      .sort((a, b) => a.score - b.score);

    if (affordable.length === 0) break;

    const pick = affordable[0];
    selected.push(pick.r);
    current = pick.trial;
  }

  return buildPlanResult(selected, budgetAmount, Math.max(mealCount, locked.length));
}

function tallyHTML(count) {
  const groups = Math.floor(count / 5);
  const rem = count % 5;
  const items = [];
  for (let g = 0; g < groups; g++) items.push(5);
  if (rem > 0) items.push(rem);
  return `<div class="tally-row">${items.map(n => {
    const bars = Math.min(n, 4);
    let html = `<span class="tally-group">`;
    for (let j = 0; j < bars; j++) html += `<span class="tally-bar"></span>`;
    if (n === 5) html += `<span class="tally-bar tally-diag"></span>`;
    html += `</span>`;
    return html;
  }).join("")}</div>`;
}

// ---------- Tag taxonomy: parent categories + child tag metadata ----------
// New category or tag reclassification: edit here, nothing else needs to
// change. Categories can pull from authored recipe.tags or be derived at
// runtime (see deriveFacetTags); filtering treats both the same way, so
// derived categories need zero per-recipe tagging.
const TAG_CATEGORIES = [
  { key: "cuisine",   label: "Cuisine" },
  { key: "diet",      label: "Diet" },
  { key: "health",    label: "Health" },
  { key: "price",     label: "Price" },
  { key: "occasion",  label: "Occasion" },
  { key: "protein",   label: "Main Protein" },
  { key: "calorie",   label: "Calories" },
  { key: "effort",    label: "Effort" },
  { key: "practical", label: "Practical" },
];

const TAG_META = {
  // ---- cuisine (authored tags) ----
  dutch:         { category: "cuisine", label: "Dutch" },
  italian:       { category: "cuisine", label: "Italian" },
  french:        { category: "cuisine", label: "French" },
  spanish:       { category: "cuisine", label: "Spanish" },
  greek:         { category: "cuisine", label: "Greek" },
  mediterranean: { category: "cuisine", label: "Mediterranean" },
  indian:        { category: "cuisine", label: "Indian" },
  thai:          { category: "cuisine", label: "Thai" },
  vietnamese:    { category: "cuisine", label: "Vietnamese" },
  chinese:       { category: "cuisine", label: "Chinese" },
  japanese:      { category: "cuisine", label: "Japanese" },
  korean:        { category: "cuisine", label: "Korean" },
  indonesian:    { category: "cuisine", label: "Indonesian" },
  mexican:       { category: "cuisine", label: "Mexican" },
  american:      { category: "cuisine", label: "American" },
  german:        { category: "cuisine", label: "German" },
  moroccan:      { category: "cuisine", label: "Moroccan" },
  british:       { category: "cuisine", label: "British" },
  caribbean:     { category: "cuisine", label: "Caribbean" },
  african:       { category: "cuisine", label: "African" },
  surinamese:    { category: "cuisine", label: "Surinamese" },
  asian:         { category: "cuisine", label: "Asian (general)" },
  afghan:        { category: "cuisine", label: "Afghan" },
  albanian:      { category: "cuisine", label: "Albanian" },
  algerian:      { category: "cuisine", label: "Algerian" },
  andorran:      { category: "cuisine", label: "Andorran" },
  angolan:       { category: "cuisine", label: "Angolan" },
  antiguan:      { category: "cuisine", label: "Antiguan" },
  argentinian:   { category: "cuisine", label: "Argentinian" },
  armenian:      { category: "cuisine", label: "Armenian" },
  australian:    { category: "cuisine", label: "Australian" },
  austrian:      { category: "cuisine", label: "Austrian" },
  azerbaijani:   { category: "cuisine", label: "Azerbaijani" },
  bahamian:      { category: "cuisine", label: "Bahamian" },
  bahraini:      { category: "cuisine", label: "Bahraini" },
  bangladeshi:   { category: "cuisine", label: "Bangladeshi" },
  barbadian:     { category: "cuisine", label: "Barbadian" },
  belarusian:    { category: "cuisine", label: "Belarusian" },
  belgian:       { category: "cuisine", label: "Belgian" },
  belizean:      { category: "cuisine", label: "Belizean" },
  beninese:      { category: "cuisine", label: "Beninese" },
  bhutanese:     { category: "cuisine", label: "Bhutanese" },
  bolivian:      { category: "cuisine", label: "Bolivian" },
  botswanan:     { category: "cuisine", label: "Botswanan" },
  bosnian:       { category: "cuisine", label: "Bosnian" },
  brazilian:     { category: "cuisine", label: "Brazilian" },
  bruneian:      { category: "cuisine", label: "Bruneian" },
  bulgarian:     { category: "cuisine", label: "Bulgarian" },
  burkinabe:     { category: "cuisine", label: "Burkinabé" },
  burundian:     { category: "cuisine", label: "Burundian" },
  caboverdean:   { category: "cuisine", label: "Cabo Verdean" },
  cambodian:     { category: "cuisine", label: "Cambodian" },
  cameroonian:   { category: "cuisine", label: "Cameroonian" },
  canadian:      { category: "cuisine", label: "Canadian" },
  centralafrican:{ category: "cuisine", label: "Central African" },
  chadian:       { category: "cuisine", label: "Chadian" },
  chilean:       { category: "cuisine", label: "Chilean" },
  colombian:     { category: "cuisine", label: "Colombian" },
  comorian:      { category: "cuisine", label: "Comorian" },
  congolese:     { category: "cuisine", label: "Congolese (DRC)" },
  congorepublic: { category: "cuisine", label: "Congolese (Rep.)" },
  costarican:    { category: "cuisine", label: "Costa Rican" },
  ivorian:       { category: "cuisine", label: "Ivorian" },
  croatian:      { category: "cuisine", label: "Croatian" },
  cuban:         { category: "cuisine", label: "Cuban" },
  cypriot:       { category: "cuisine", label: "Cypriot" },
  czech:         { category: "cuisine", label: "Czech" },
  danish:        { category: "cuisine", label: "Danish" },
  djiboutian:    { category: "cuisine", label: "Djiboutian" },
  dominica:      { category: "cuisine", label: "Dominican (Dominica)" },
  dominican:     { category: "cuisine", label: "Dominican (DR)" },
  ecuadorian:    { category: "cuisine", label: "Ecuadorian" },
  egyptian:      { category: "cuisine", label: "Egyptian" },
  salvadoran:    { category: "cuisine", label: "Salvadoran" },
  equatoguinean: { category: "cuisine", label: "Equatoguinean" },
  eritrean:      { category: "cuisine", label: "Eritrean" },
  estonian:      { category: "cuisine", label: "Estonian" },
  eswatini:      { category: "cuisine", label: "Eswatini" },
  ethiopian:     { category: "cuisine", label: "Ethiopian" },
  fijian:        { category: "cuisine", label: "Fijian" },
  finnish:       { category: "cuisine", label: "Finnish" },
  gabonese:        { category: "cuisine", label: "Gabonese" },
  gambian:         { category: "cuisine", label: "Gambian" },
  georgian:        { category: "cuisine", label: "Georgian" },
  ghanaian:        { category: "cuisine", label: "Ghanaian" },
  grenadian:       { category: "cuisine", label: "Grenadian" },
  guatemalan:      { category: "cuisine", label: "Guatemalan" },
  guinean:         { category: "cuisine", label: "Guinean" },
  guineabissauan:  { category: "cuisine", label: "Guinea-Bissauan" },
  guyanese:        { category: "cuisine", label: "Guyanese" },
  haitian:         { category: "cuisine", label: "Haitian" },
  honduran:        { category: "cuisine", label: "Honduran" },
  hungarian:       { category: "cuisine", label: "Hungarian" },
  icelandic:       { category: "cuisine", label: "Icelandic" },
  iranian:         { category: "cuisine", label: "Iranian" },
  iraqi:           { category: "cuisine", label: "Iraqi" },
  irish:           { category: "cuisine", label: "Irish" },
  israeli:         { category: "cuisine", label: "Israeli" },
  jamaican:        { category: "cuisine", label: "Jamaican" },
  jordanian:       { category: "cuisine", label: "Jordanian" },
  kazakh:          { category: "cuisine", label: "Kazakh" },
  kenyan:          { category: "cuisine", label: "Kenyan" },
  kiribati:        { category: "cuisine", label: "Kiribati" },
  kosovan:         { category: "cuisine", label: "Kosovan" },
  kyrgyz:          { category: "cuisine", label: "Kyrgyz" },
  laotian:         { category: "cuisine", label: "Laotian" },
  latvian:         { category: "cuisine", label: "Latvian" },
  lebanese:        { category: "cuisine", label: "Lebanese" },
  lesothan:        { category: "cuisine", label: "Lesothan" },
  liberian:        { category: "cuisine", label: "Liberian" },
  libyan:          { category: "cuisine", label: "Libyan" },
  liechtensteiner: { category: "cuisine", label: "Liechtensteiner" },
  lithuanian:      { category: "cuisine", label: "Lithuanian" },
  luxembourgish:   { category: "cuisine", label: "Luxembourgish" },
  malagasy:        { category: "cuisine", label: "Malagasy" },
  malawian:        { category: "cuisine", label: "Malawian" },
  malaysian:       { category: "cuisine", label: "Malaysian" },
  maldivian:       { category: "cuisine", label: "Maldivian" },
  maltese:         { category: "cuisine", label: "Maltese" },
  moldovan:        { category: "cuisine", label: "Moldovan" },
  mongolian:       { category: "cuisine", label: "Mongolian" },
  montenegrin:     { category: "cuisine", label: "Montenegrin" },
  mozambican:      { category: "cuisine", label: "Mozambican" },
  burmese:         { category: "cuisine", label: "Burmese" },
  namibian:        { category: "cuisine", label: "Namibian" },
  nepali:          { category: "cuisine", label: "Nepali" },
  newzealand:      { category: "cuisine", label: "New Zealand" },
  nicaraguan:      { category: "cuisine", label: "Nicaraguan" },
  nigerian:        { category: "cuisine", label: "Nigerian" },
  northkorean:     { category: "cuisine", label: "North Korean" },
  macedonian:      { category: "cuisine", label: "North Macedonian" },
  norwegian:       { category: "cuisine", label: "Norwegian" },
  omani:           { category: "cuisine", label: "Omani" },
  pakistani:       { category: "cuisine", label: "Pakistani" },
  palestinian:     { category: "cuisine", label: "Palestinian" },
  panamanian:      { category: "cuisine", label: "Panamanian" },
  paraguayan:      { category: "cuisine", label: "Paraguayan" },
  peruvian:        { category: "cuisine", label: "Peruvian" },
  filipino:        { category: "cuisine", label: "Filipino" },
  polish:          { category: "cuisine", label: "Polish" },
  portuguese:      { category: "cuisine", label: "Portuguese" },
  romanian:        { category: "cuisine", label: "Romanian" },
  russian:         { category: "cuisine", label: "Russian" },
  rwandan:         { category: "cuisine", label: "Rwandan" },
  kittitian:       { category: "cuisine", label: "Kittitian (St Kitts & Nevis)" },
  saintlucian:     { category: "cuisine", label: "Saint Lucian" },
  vincentian:      { category: "cuisine", label: "Vincentian" },
  samoan:          { category: "cuisine", label: "Samoan" },
  saotomean:       { category: "cuisine", label: "São Toméan" },
  saudi:           { category: "cuisine", label: "Saudi" },
  senegalese:      { category: "cuisine", label: "Senegalese" },
  serbian:         { category: "cuisine", label: "Serbian" },
  seychellois:     { category: "cuisine", label: "Seychellois" },
  singaporean:     { category: "cuisine", label: "Singaporean" },
  slovak:          { category: "cuisine", label: "Slovak" },
  slovenian:       { category: "cuisine", label: "Slovenian" },
  somali:          { category: "cuisine", label: "Somali" },
  southafrican:    { category: "cuisine", label: "South African" },
  southsudanese:   { category: "cuisine", label: "South Sudanese" },
  srilankan:       { category: "cuisine", label: "Sri Lankan" },
  swedish:         { category: "cuisine", label: "Swedish" },
  swiss:           { category: "cuisine", label: "Swiss" },
  syrian:          { category: "cuisine", label: "Syrian" },
  taiwanese:       { category: "cuisine", label: "Taiwanese" },
  tajik:           { category: "cuisine", label: "Tajik" },
  tanzanian:       { category: "cuisine", label: "Tanzanian" },
  togolese:        { category: "cuisine", label: "Togolese" },
  trinidadian:     { category: "cuisine", label: "Trinidadian" },
  tunisian:        { category: "cuisine", label: "Tunisian" },
  turkish:         { category: "cuisine", label: "Turkish" },
  turkmen:         { category: "cuisine", label: "Turkmen" },
  ugandan:         { category: "cuisine", label: "Ugandan" },
  ukrainian:       { category: "cuisine", label: "Ukrainian" },
  emirati:         { category: "cuisine", label: "Emirati" },
  uruguayan:       { category: "cuisine", label: "Uruguayan" },
  uzbek:           { category: "cuisine", label: "Uzbek" },
  venezuelan:      { category: "cuisine", label: "Venezuelan" },
  yemeni:          { category: "cuisine", label: "Yemeni" },

  // ---- diet (authored) ----
  vegetarian: { category: "diet", label: "Vegetarian" },

  // ---- health (authored) ----
  healthy:              { category: "health", label: "Healthy" },
  unhealthy:            { category: "health", label: "Indulgent" },
  "high-volume-low-cal": { category: "health", label: "High-Volume, Low-Cal" },

  // ---- price (authored) ----
  cheap: { category: "price", label: "Budget-Friendly" },
  fancy: { category: "price", label: "Fancy" },

  // ---- occasion (authored) ----
  lunchbox: { category: "occasion", label: "Lunchbox-Friendly" },

  // ---- main protein (derived, see deriveFacetTags) ----
  chicken:      { category: "protein", label: "Chicken" },
  beef:         { category: "protein", label: "Beef" },
  pork:         { category: "protein", label: "Pork" },
  lamb:         { category: "protein", label: "Lamb" },
  seafood:      { category: "protein", label: "Fish & Seafood" },
  plantprotein: { category: "protein", label: "Plant-Based" },

  // ---- calories (derived from recipe.calories) ----
  caloriesLight:    { category: "calorie", label: "Light (<450 kcal)" },
  caloriesModerate: { category: "calorie", label: "Moderate (450–700 kcal)" },
  caloriesHearty:   { category: "calorie", label: "Hearty (700+ kcal)" },

  // ---- effort (derived from recipe.effort, which was already authored but wasn't filterable) ----
  quick:    { category: "effort", label: "Quick" },
  moderate: { category: "effort", label: "Moderate" },
  involved: { category: "effort", label: "Involved" },

  // ---- practical (derived from recipe.mealPrep) ----
  mealprep: { category: "practical", label: "Meal-Preppable" },
};

// Ingredient keys that mark a recipe as containing a given protein.
// No match = bucketed as plant-based. To extend, add a key list here;
// no recipe needs editing since this just reads the existing `use` list.
const PROTEIN_INGREDIENT_MAP = [
  { tag: "chicken", keys: ["chicken"] },
  { tag: "beef",    keys: ["beef", "beeftartare"] },
  { tag: "pork",    keys: ["pork", "bacon", "baconlardons", "ham", "bratwurst", "chorizo"] },
  { tag: "lamb",    keys: ["lambmince"] },
  { tag: "seafood", keys: ["salmon", "codfillet", "mussels", "prawns"] },
];

function deriveFacetTags(recipe) {
  const derived = [];
  const usedKeys = recipe.use.map(([k]) => k);
  let hasAnimalProtein = false;
  PROTEIN_INGREDIENT_MAP.forEach(({ tag, keys }) => {
    if (keys.some(k => usedKeys.includes(k))) {
      derived.push(tag);
      hasAnimalProtein = true;
    }
  });
  if (!hasAnimalProtein) derived.push("plantprotein");

  if (recipe.calories < 450) derived.push("caloriesLight");
  else if (recipe.calories <= 700) derived.push("caloriesModerate");
  else derived.push("caloriesHearty");

  if (recipe.mealPrep) derived.push("mealprep");
  derived.push(recipe.effort);

  return derived;
}

// Precompute once: every recipe's full facet-tag list (authored + derived),
// used for all filter matching and counting below.
RECIPES.forEach(r => { r._facets = [...(r.tags || []), ...deriveFacetTags(r)]; });

// ---------- Tag filtering (faceted: OR within a category, AND across categories) ----------
let activeFilters = {}; // { categoryKey: Set(tagKey) }
let openCategory = null; // which category's child drawer is expanded, or null
let favoritesOnly = false;

function toggleFilterTag(category, tag) {
  if (!activeFilters[category]) activeFilters[category] = new Set();
  const set = activeFilters[category];
  if (set.has(tag)) set.delete(tag); else set.add(tag);
  if (set.size === 0) delete activeFilters[category];
}

function matchesActiveFilters(recipe) {
  return Object.values(activeFilters).every(tagSet =>
    [...tagSet].some(t => recipe._facets.includes(t))
  );
}

function matchingRecipes() {
  let pool = RECIPES;
  if (favoritesOnly) {
    const favs = loadFavorites();
    pool = pool.filter(r => favs.includes(r.id));
  }
  const eatenLog = loadEatenLog();
  pool = pool.filter(r => !eatenLog[r.id]);
  return pool.filter(matchesActiveFilters);
}

// ---------- Favorites (localStorage) ----------
const FAVORITES_KEY = "tallyAndThymeFavorites";

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
  } catch {
    return [];
  }
}
function persistFavorites(favs) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
  } catch {}
}
function toggleFavorite(id) {
  const favs = loadFavorites();
  const idx = favs.indexOf(id);
  if (idx === -1) favs.push(id); else favs.splice(idx, 1);
  persistFavorites(favs);
}

// ---------- "Eaten" cooldown (localStorage) ----------
// Marking a recipe eaten hides it from generation for EATEN_COOLDOWN_DAYS.
// This is what makes repeat visits (a fresh page load resets the in-session
// sharing-ramp back to fully-optimized, see generatePlan) actually produce
// different plans over time: the exclusion set is what changes week to
// week, not just a session-local random seed.
const EATEN_LOG_KEY = "tallyAndThymeEatenLog";
const EATEN_COOLDOWN_DAYS = 14;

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

// ---------- Saved menus (localStorage) ----------
const SAVED_MENUS_KEY = "tallyAndThymeSavedMenus";

function loadSavedMenus() {
  try {
    return JSON.parse(localStorage.getItem(SAVED_MENUS_KEY) || "[]");
  } catch {
    return [];
  }
}
function persistSavedMenus(menus) {
  try {
    localStorage.setItem(SAVED_MENUS_KEY, JSON.stringify(menus));
  } catch {}
}
function saveMenu(name, result) {
  const menus = loadSavedMenus();
  menus.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    recipeIds: result.selected.map(r => r.id),
    budget,
    mealCount: result.requested,
    spent: result.spent,
    savedAt: Date.now(),
  });
  persistSavedMenus(menus);
}
function deleteMenu(id) {
  persistSavedMenus(loadSavedMenus().filter(m => m.id !== id));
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

// ---------- Current plan (localStorage) ----------
// The last generated or loaded plan's recipe ids, so the week planner page
// (plan.html) can lay those dinners out over dates.
const CURRENT_PLAN_KEY = "tallyAndThymeCurrentPlan";

function persistCurrentPlan(result) {
  try {
    localStorage.setItem(CURRENT_PLAN_KEY, JSON.stringify(result.selected.map(r => r.id)));
  } catch {}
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

// ---------- App state & rendering ----------
let budget = 45;
let mealCount = 5;
let plan = null; // null | "too-low" | "no-recipes" | result object
let regenerateAttempt = 0;
let lastGenerateFingerprint = null;
let lockedIds = new Set(); // meals in the current plan that Generate keeps

const budgetInput = document.getElementById("budgetInput");
const mealCountInput = document.getElementById("mealCountInput");
const budgetValue = document.getElementById("budgetValue");
const mealCountValue = document.getElementById("mealCountValue");
const generateBtn = document.getElementById("generateBtn");
const resultsEl = document.getElementById("results");
const tagParentsEl = document.getElementById("tagParents");
const tagChildrenEl = document.getElementById("tagChildren");
const tagMatchCountEl = document.getElementById("tagMatchCount");
const savedMenusEl = document.getElementById("savedMenus");
const eatenListEl = document.getElementById("eatenList");
const recipeModalBackdrop = document.getElementById("recipeModalBackdrop");
const recipeModalClose = document.getElementById("recipeModalClose");
const recipeModalContent = document.getElementById("recipeModalContent");

const REPORT_EMAIL = "info@kaeljourney.com";

budgetInput.addEventListener("input", (e) => {
  budget = Number(e.target.value);
  budgetValue.textContent = eur(budget);
});
mealCountInput.addEventListener("input", (e) => {
  mealCount = Number(e.target.value);
  mealCountValue.textContent = mealCount;
});
generateBtn.addEventListener("click", () => {
  const pool = matchingRecipes();
  // Locked meals stay even if they no longer match the filters.
  const locked = [...lockedIds].map(id => RECIPES.find(r => r.id === id)).filter(Boolean);
  if (pool.length === 0 && locked.length === 0) {
    plan = "no-recipes";
  } else {
    const minCost = pool.length ? cheapestFullCost(pool) : 0;
    if (budget < minCost && locked.length === 0) {
      plan = "too-low";
    } else {
      // Same budget, dinner count, matching pool, settings and locks as last
      // time = a true regenerate, so ramp the sharing temperature up one
      // notch. Anything actually different (a slider moved, a filter,
      // setting, lock or pantry item changed) is a fresh request and should start back
      // at fully sharing-optimized.
      const weights = goalWeights();
      const fingerprint = [budget, mealCount, settings.strictGroups, JSON.stringify(weights),
        locked.map(r => r.id).sort().join(","), JSON.stringify(pantryStock), pool.map(r => r.id).sort().join(",")].join("|");
      regenerateAttempt = (fingerprint === lastGenerateFingerprint) ? regenerateAttempt + 1 : 0;
      lastGenerateFingerprint = fingerprint;
      plan = generatePlan(budget, mealCount, pool, regenerateAttempt, { strictGroups: settings.strictGroups, weights, locked });
      persistCurrentPlan(plan);
    }
  }
  render();
});

// Recipes carrying a given facet tag, scoped to the favorites toggle but
// ignoring other active filters. This is "how many recipes have this tag
// at all," not a live count of the current selection, so the number stays
// stable while browsing a category.
function tagCount(tag) {
  const base = favoritesOnly ? RECIPES.filter(r => loadFavorites().includes(r.id)) : RECIPES;
  return base.filter(r => r._facets.includes(tag)).length;
}

function renderTagFilters() {
  const favActive = favoritesOnly;
  const parentsHTML = `<button type="button" class="pl-tag-parent pl-tag-fav${favActive ? " active" : ""}" id="favoritesToggle">★ Favorites</button>` +
    TAG_CATEGORIES.map(cat => {
      const activeCount = activeFilters[cat.key] ? activeFilters[cat.key].size : 0;
      const isOpen = openCategory === cat.key;
      return `<button type="button" class="pl-tag-parent${isOpen ? " open" : ""}${activeCount ? " has-active" : ""}" data-category="${cat.key}">
        ${cat.label}${activeCount ? `<span class="pl-tag-parent-count">${activeCount}</span>` : ""}
        <span class="pl-tag-caret">${isOpen ? "▾" : "▸"}</span>
      </button>`;
    }).join("");
  tagParentsEl.innerHTML = parentsHTML;

  if (!openCategory) {
    tagChildrenEl.innerHTML = "";
    return;
  }
  const childTags = Object.keys(TAG_META)
    .filter(t => TAG_META[t].category === openCategory)
    .sort((a, b) => TAG_META[a].label.localeCompare(TAG_META[b].label));
  const activeSet = activeFilters[openCategory] || new Set();
  tagChildrenEl.innerHTML = childTags.map(t => {
    const isActive = activeSet.has(t);
    return `<button type="button" class="pl-tag${isActive ? " active" : ""}" data-category="${openCategory}" data-tag="${t}">
      ${TAG_META[t].label}<span class="pl-tag-count">${tagCount(t)}</span>
    </button>`;
  }).join("");
}
function updateTagCount() {
  const n = matchingRecipes().length;
  const filtersActive = favoritesOnly || Object.keys(activeFilters).length > 0;
  tagMatchCountEl.textContent = filtersActive
    ? `${n} recipe${n === 1 ? "" : "s"} match`
    : `${n} recipes total`;
}
tagParentsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".pl-tag-parent");
  if (!btn) return;
  if (btn.id === "favoritesToggle") {
    favoritesOnly = !favoritesOnly;
  } else {
    const cat = btn.dataset.category;
    openCategory = (openCategory === cat) ? null : cat;
  }
  renderTagFilters();
  updateTagCount();
});
tagChildrenEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".pl-tag");
  if (!btn) return;
  toggleFilterTag(btn.dataset.category, btn.dataset.tag);
  renderTagFilters();
  updateTagCount();
});

const groupModeToggle = document.getElementById("groupModeToggle");
const groupModeHelp = document.getElementById("groupModeHelp");

function renderSettings() {
  const mode = settings.strictGroups ? "strict" : "soft";
  groupModeToggle.querySelectorAll("button[data-mode]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mode === mode);
  });
  groupModeHelp.textContent = settings.strictGroups
    ? "Never two variations of the same meal (like two kinds of tacos) in one plan."
    : "Variations of the same meal (like two kinds of tacos) rarely end up in one plan, but can if little else fits.";
}
groupModeToggle.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-mode]");
  if (!btn) return;
  settings = { ...settings, strictGroups: btn.dataset.mode === "strict" };
  persistSettings(settings);
  renderSettings();
});

// ---------- Plan goal picker ----------
const goalOptionsEl = document.getElementById("goalOptions");
const goalHelpEl = document.getElementById("goalHelp");
const goalSlidersEl = document.getElementById("goalSliders");
const WEIGHT_LABELS = {
  cost: "Low cost",
  leftover: "Finish opened packs",
  variety: "Variety",
  time: "Short prep time",
  pantry: "Use what I have",
};

function renderGoalChips() {
  const custom = settings.goal === "custom";
  goalOptionsEl.innerHTML = Object.entries(PLAN_GOALS).map(([key, g]) =>
    `<button type="button" class="pl-tag${settings.goal === key ? " active" : ""}" data-goal="${key}">${g.label}</button>`
  ).join("") + (custom ? `<button type="button" class="pl-tag active" disabled>Custom</button>` : "");
  goalHelpEl.textContent = custom
    ? "Your own mix, set with the sliders under Advanced."
    : PLAN_GOALS[settings.goal].help;
}
function renderGoalSliders() {
  const weights = goalWeights();
  goalSlidersEl.innerHTML = Object.entries(WEIGHT_LABELS).map(([key, label]) => `
    <label class="pl-goal-slider">
      <span>${label}</span>
      <input type="range" min="0" max="4" step="0.1" value="${weights[key]}" data-weight="${key}" />
      <span class="pl-goal-slider-value">${weights[key].toFixed(1)}</span>
    </label>`).join("");
}
goalOptionsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-goal]");
  if (!btn) return;
  settings = { ...settings, goal: btn.dataset.goal };
  persistSettings(settings);
  renderGoalChips();
  renderGoalSliders();
});
goalSlidersEl.addEventListener("input", (e) => {
  const key = e.target.dataset.weight;
  if (!key) return;
  // Moving a slider starts from whatever was in effect, then becomes
  // "custom". The sliders themselves aren't re-rendered, so a drag in
  // progress isn't interrupted.
  settings = { ...settings, goal: "custom", weights: { ...goalWeights(), [key]: Number(e.target.value) } };
  persistSettings(settings);
  e.target.nextElementSibling.textContent = Number(e.target.value).toFixed(1);
  renderGoalChips();
});

// ---------- Pantry panel ----------
// With an empty search box the list shows what's in the pantry; typing
// searches every ingredient so new ones can be added.
const pantrySearchEl = document.getElementById("pantrySearch");
const pantryListEl = document.getElementById("pantryList");
const pantryCountEl = document.getElementById("pantryCount");
const PANTRY_SEARCH_LIMIT = 30;
const PANTRY_STATES = {
  none: "Don't have",
  staple: "Always have",
  full: "Unopened pack(s)",
  partial: "Some left",
};

function pantryRowHTML(key) {
  const ing = ING[key];
  const p = pantryStock[key];
  const state = p ? p.state : "none";
  let amountHTML = "";
  if (state === "full") {
    amountHTML = `<input type="number" class="pl-input pl-pantry-amount" data-field="amount" min="1" step="1" value="${p.amount || 1}" aria-label="Number of packs" />
      <span class="pl-pantry-unit">× ${escapeHtml(ing.packLabel)}</span>`;
  } else if (state === "partial") {
    amountHTML = `<input type="number" class="pl-input pl-pantry-amount" data-field="amount" min="0" step="any" value="${p.amount}" aria-label="Amount left" />
      <span class="pl-pantry-unit">${plural(ing.unit, p.amount)}</span>`;
  }
  const useSoonHTML = state === "full" || state === "partial"
    ? `<label class="pl-pantry-soon"><input type="checkbox" data-field="useSoon"${p.useSoon ? " checked" : ""} /> use soon</label>`
    : "";
  return `
    <div class="pl-pantry-row${p ? " owned" : ""}" data-key="${key}">
      <div class="pl-pantry-name">${escapeHtml(ing.name)} <span class="pl-pantry-pack">${escapeHtml(ing.packLabel)}</span></div>
      <div class="pl-pantry-controls">
        <select class="pl-input" data-field="state" aria-label="Do you have ${escapeHtml(ing.name)}?">
          ${Object.entries(PANTRY_STATES).map(([s, label]) => `<option value="${s}"${s === state ? " selected" : ""}>${label}</option>`).join("")}
        </select>
        ${amountHTML}
        ${useSoonHTML}
      </div>
    </div>`;
}

function renderPantry() {
  const owned = Object.keys(pantryStock);
  pantryCountEl.textContent = owned.length ? `· ${owned.length} item${owned.length === 1 ? "" : "s"}` : "";
  const query = pantrySearchEl.value.trim().toLowerCase();
  const byName = (a, b) => ING[a].name.localeCompare(ING[b].name);
  if (query) {
    const matches = Object.keys(ING).filter(k => ING[k].name.toLowerCase().includes(query)).sort(byName);
    pantryListEl.innerHTML = matches.length
      ? matches.slice(0, PANTRY_SEARCH_LIMIT).map(pantryRowHTML).join("") +
        (matches.length > PANTRY_SEARCH_LIMIT ? `<p class="pl-setting-help">${matches.length - PANTRY_SEARCH_LIMIT} more; type more of the name to narrow it down.</p>` : "")
      : `<p class="pl-setting-help">No ingredient matches "${escapeHtml(query)}".</p>`;
  } else {
    pantryListEl.innerHTML = owned.length
      ? owned.sort(byName).map(pantryRowHTML).join("")
      : `<p class="pl-setting-help">Nothing in your pantry yet. Search above to add something.</p>`;
  }
}

// A pantry change re-prices the plan on screen (same meals, new ledger).
function pantryChanged() {
  persistPantry();
  renderPantry();
  if (plan && typeof plan === "object") {
    plan = buildPlanResult(plan.selected, budget, plan.requested);
    render();
  }
}

pantrySearchEl.addEventListener("input", renderPantry);
pantryListEl.addEventListener("change", (e) => {
  const row = e.target.closest(".pl-pantry-row");
  const field = e.target.dataset.field;
  if (!row || !field) return;
  const key = row.dataset.key;
  const current = pantryStock[key];
  if (field === "state") {
    const state = e.target.value;
    if (state === "none") delete pantryStock[key];
    else if (state === "staple") pantryStock[key] = { state };
    else if (state === "full") pantryStock[key] = { state, amount: 1, useSoon: Boolean(current && current.useSoon) };
    else pantryStock[key] = { state, amount: Math.round(ING[key].packSize / 2), useSoon: Boolean(current && current.useSoon) };
  } else if (field === "amount") {
    const n = Number(e.target.value);
    if (!(n > 0)) delete pantryStock[key];
    else pantryStock[key] = { ...current, amount: current.state === "full" ? Math.round(n) : n };
  } else if (field === "useSoon") {
    pantryStock[key] = { ...current, useSoon: e.target.checked };
  }
  pantryChanged();
});

function render() {
  const hasPlan = Boolean(plan && typeof plan === "object");
  if (!hasPlan) lockedIds.clear();
  generateBtn.textContent = lockedIds.size ? "Reroll unlocked" : "Generate plan";
  if (!plan) {
    resultsEl.innerHTML = `<div class="pl-empty">Nothing planned yet. Pick your numbers above and generate a ledger.</div>`;
    return;
  }
  if (plan === "no-recipes") {
    resultsEl.innerHTML = `<div class="pl-warn">No recipes match the selected filters. Try removing one.</div>`;
    return;
  }
  if (plan === "too-low") {
    const minCost = cheapestFullCost(matchingRecipes());
    resultsEl.innerHTML = `<div class="pl-warn">Even the cheapest dinner here runs about ${eur(minCost)}. Bump the budget up a bit and try again.</div>`;
    return;
  }

  const result = plan;

  const mealsHTML = result.selected.map(r => {
    const locked = lockedIds.has(r.id);
    return `
    <div class="pl-card${locked ? " locked" : ""}" data-recipe-id="${r.id}">
      <div class="pl-card-name">${r.name}</div>
      <div class="pl-badges">
        <span class="pl-badge ${r.effort}">${r.effort} · ${r.time}</span>
        <button type="button" class="pl-lock${locked ? " active" : ""}" data-lock="${r.id}" aria-pressed="${locked}"
          title="${locked ? "Unlock: Generate may replace this meal" : "Lock: keep this meal when you generate again"}">${locked ? "Locked" : "Lock"}</button>
      </div>
      <div class="pl-ing">${r.use.map(([k, amt]) =>
        `<b>${ING[k].name}</b> (${formatAmount(k, amt)})`
      ).join(", ")}</div>
    </div>
  `;
  }).join("");

  const ledgerMeta = (row) => {
    const needed = `${formatAmount(row.key, row.amount)} needed`;
    if (!row.fromPantry) return `${needed} → ${row.packs} × ${row.packLabel}`;
    if (!row.packs) return `${needed} → in your pantry`;
    return `${needed}, ${formatAmount(row.key, row.fromPantry)} from pantry → ${row.packs} × ${row.packLabel}`;
  };
  const ledgerHTML = result.ledger.map(row => `
    <div class="pl-ledger-row${row.fromPantry && !row.packs ? " covered" : ""}">
      <div class="pl-ledger-line1">
        <span class="pl-ledger-name">${row.name}</span>
        <span class="pl-ledger-price">${row.packs ? eur(row.cost) : "have"}</span>
      </div>
      <div class="pl-ledger-meta">${ledgerMeta(row)}</div>
      <div class="pl-ledger-line3">
        ${tallyHTML(row.meals)}
        <span class="pl-ledger-meals">used in ${row.meals} meal${row.meals > 1 ? "s" : ""}</span>
      </div>
    </div>
  `).join("");

  resultsEl.innerHTML = `
    <div class="pl-body">
      <div class="pl-meals">${mealsHTML}</div>
      <div class="pl-ledger">
        <p class="pl-ledger-title">Shopping ledger</p>
        <p class="pl-ledger-sub">Total needed → packs to buy → cost. Tally = meals it's used in.</p>
        ${ledgerHTML}
      </div>
    </div>
    <div class="pl-footer">
      <div><span class="label">Dinners planned</span>${result.selected.length} of ${result.requested}${result.selected.length < result.requested ? " (ran out of budget)" : ""}</div>
      <div><span class="label">Spent</span>${eur(result.spent)}</div>
      <div><span class="label">Left over</span><span class="${result.remaining < 5 ? "over" : "under"}">${eur(result.remaining)}</span></div>
      <div title="Value of what's still in opened packs that won't keep, like half a bag of spinach. Rice, spices and other long-keeping items aren't counted."><span class="label">Left in packs</span>≈ ${eur(result.leftover)}</div>
    </div>
    <p class="pl-note">Costs are the sum of every ingredient's total need across the week, rounded up to full packs. Needing 600 g of pasta means paying for two 500 g bags, not a fraction of one. Pantry basics (salt, spices) are assumed on hand. Prices are ballpark NL estimates and will vary by store and season.</p>
    <div class="pl-save-row">
      <input type="text" id="menuNameInput" class="pl-save-input" placeholder="Name this menu…" maxlength="40" />
      <button type="button" class="pl-save-btn" id="saveMenuBtn">Save menu</button>
    </div>
  `;

  document.getElementById("saveMenuBtn").addEventListener("click", () => {
    const nameInput = document.getElementById("menuNameInput");
    const name = nameInput.value.trim() || `Menu – ${new Date().toLocaleDateString()}`;
    saveMenu(name, result);
    nameInput.value = "";
    renderSavedMenus();
  });
}

// ---------- Recipe detail modal ----------
resultsEl.addEventListener("click", (e) => {
  const lockBtn = e.target.closest("[data-lock]");
  if (lockBtn) {
    const id = lockBtn.dataset.lock;
    if (lockedIds.has(id)) lockedIds.delete(id); else lockedIds.add(id);
    render();
    return;
  }
  const card = e.target.closest(".pl-card");
  if (!card) return;
  const recipe = RECIPES.find(r => r.id === card.dataset.recipeId);
  if (recipe) openRecipeModal(recipe);
});

function openRecipeModal(recipe) {
  renderRecipeModal(recipe);
  recipeModalBackdrop.classList.add("open");
}
function closeRecipeModal() {
  recipeModalBackdrop.classList.remove("open");
}
recipeModalClose.addEventListener("click", closeRecipeModal);
recipeModalBackdrop.addEventListener("click", (e) => {
  if (e.target === recipeModalBackdrop) closeRecipeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && recipeModalBackdrop.classList.contains("open")) closeRecipeModal();
});

function renderRecipeModal(recipe) {
  const isFav = loadFavorites().includes(recipe.id);
  const daysLeft = cooldownDaysLeft(recipe.id);
  const isEaten = daysLeft > 0;
  const standaloneCost = planCost([recipe]).total;
  const usesPantry = recipe.use.some(([k]) => pantryStock[k] && pantryStock[k].state !== "staple");
  const ingredientsHTML = recipe.use.map(([k, amt]) =>
    `<li><b>${ING[k].name}</b> — ${formatAmount(k, amt)}${pantryStock[k] ? ` <span class="pl-have">in pantry</span>` : ""}</li>`
  ).join("");
  const tagsHTML = recipe.tags.map(t => `<span class="pl-modal-tag">${t}</span>`).join("");
  const stepsHTML = recipe.steps.map(s => `<li>${escapeHtml(s)}</li>`).join("");

  // Other recipes in the same variation group. When this recipe is in the
  // current plan, each one can be swapped in to take its place.
  const inPlan = (id) => Boolean(plan && typeof plan === "object" && plan.selected.some(r => r.id === id));
  const canSwap = inPlan(recipe.id);
  const variations = recipe.group ? RECIPES.filter(r => r.group === recipe.group && r.id !== recipe.id) : [];
  const variationsHTML = variations.length ? `
    <p class="pl-modal-section-title">Variations</p>
    <ul class="pl-modal-variations">${variations.map(v => `
      <li>
        <button type="button" class="pl-variation-open" data-open="${v.id}">${escapeHtml(v.name)}</button>
        ${inPlan(v.id) ? `<span class="pl-variation-note">already in plan</span>`
          : canSwap ? `<button type="button" class="pl-tag" data-swap="${v.id}">Swap in</button>` : ""}
      </li>`).join("")}
    </ul>` : "";

  recipeModalContent.innerHTML = `
    <div class="pl-modal-head">
      <h2 class="pl-modal-name">${escapeHtml(recipe.name)}</h2>
      <div class="pl-modal-head-actions">
        <button type="button" class="pl-modal-eaten${isEaten ? " active" : ""}" id="modalEatenBtn" title="${isEaten ? "Mark as not eaten (bring back into rotation now)" : "Mark as eaten (hide from plans for " + EATEN_COOLDOWN_DAYS + " days)"}">${isEaten ? "✓ Eaten" : "Mark eaten"}</button>
        <button type="button" class="pl-modal-fav${isFav ? " active" : ""}" id="modalFavBtn" title="${isFav ? "Remove from favorites" : "Add to favorites"}">${isFav ? "★" : "☆"}</button>
      </div>
    </div>
    <div class="pl-modal-badges">
      <span class="pl-badge ${recipe.effort}">${recipe.effort} · ${recipe.time}</span>
      ${recipe.mealPrep ? `<span class="pl-mealprep-badge">Meal-preppable</span>` : ""}
      ${isEaten ? `<span class="pl-eaten-badge">Back in rotation in ${daysLeft} day${daysLeft === 1 ? "" : "s"}</span>` : ""}
    </div>
    <div class="pl-modal-meta">${eur(standaloneCost)} if made on its own · ${recipe.calories} kcal per serving</div>
    <div class="pl-modal-tags">${tagsHTML}</div>
    ${variationsHTML}

    <p class="pl-modal-section-title">Ingredients</p>
    <ul class="pl-modal-ing-list">${ingredientsHTML}</ul>

    <p class="pl-modal-section-title">Method</p>
    <ol class="pl-modal-steps">${stepsHTML}</ol>

    <div class="pl-modal-actions">
      ${usesPantry ? `<button type="button" class="pl-modal-report-btn pl-cooked-btn" id="modalCookedBtn" title="Subtract this recipe's amounts from your pantry">Cooked it: take from pantry</button>` : ""}
      <button type="button" class="pl-modal-report-btn" id="modalReportBtn">Report an issue with this recipe</button>
    </div>
    <div class="pl-report-panel" id="reportPanel">
      <p class="pl-report-note">This opens your email app with a message to ${REPORT_EMAIL} pre-filled. Tally and Thyme is a static site with no server, so nothing sends automatically; it only goes out once you hit send there.</p>
      <textarea id="reportText" placeholder="What's wrong with this recipe?" maxlength="1000"></textarea>
      <button type="button" class="pl-report-send" id="reportSendBtn">Open email to send</button>
    </div>
  `;

  document.getElementById("modalEatenBtn").addEventListener("click", () => {
    if (isEaten) unmarkEaten(recipe.id); else markEaten(recipe.id);
    renderRecipeModal(recipe);
    renderEatenList();
    updateTagCount();
  });

  document.getElementById("modalFavBtn").addEventListener("click", () => {
    toggleFavorite(recipe.id);
    renderRecipeModal(recipe);
    renderTagFilters();
    updateTagCount();
  });

  recipeModalContent.querySelectorAll("[data-open]").forEach(btn => btn.addEventListener("click", () => {
    renderRecipeModal(RECIPES.find(r => r.id === btn.dataset.open));
  }));
  recipeModalContent.querySelectorAll("[data-swap]").forEach(btn => btn.addEventListener("click", () => {
    const variation = RECIPES.find(r => r.id === btn.dataset.swap);
    const selected = plan.selected.map(r => r.id === recipe.id ? variation : r);
    if (lockedIds.delete(recipe.id)) lockedIds.add(variation.id);
    plan = buildPlanResult(selected, budget, plan.requested);
    persistCurrentPlan(plan);
    render();
    renderRecipeModal(variation);
  }));

  const cookedBtn = document.getElementById("modalCookedBtn");
  if (cookedBtn) cookedBtn.addEventListener("click", () => {
    takeFromPantry(recipe);
    pantryChanged();
    renderRecipeModal(recipe);
    const note = document.createElement("span");
    note.className = "pl-variation-note";
    note.textContent = "Taken from your pantry.";
    recipeModalContent.querySelector(".pl-modal-actions").prepend(note);
  });

  document.getElementById("modalReportBtn").addEventListener("click", () => {
    document.getElementById("reportPanel").classList.toggle("open");
  });

  document.getElementById("reportSendBtn").addEventListener("click", () => {
    const text = document.getElementById("reportText").value.trim();
    const subject = encodeURIComponent(`Tally and Thyme recipe report: ${recipe.name}`);
    const body = encodeURIComponent(`Recipe: ${recipe.name} (${recipe.id})\n\n${text}`);
    window.location.href = `mailto:${REPORT_EMAIL}?subject=${subject}&body=${body}`;
  });
}

function renderSavedMenus() {
  const menus = loadSavedMenus();
  if (menus.length === 0) {
    savedMenusEl.innerHTML = `<div class="pl-empty">No saved menus yet. Generate a plan and save it to keep it here.</div>`;
    return;
  }
  savedMenusEl.innerHTML = menus.map(m => {
    const names = m.recipeIds.map(id => RECIPES.find(r => r.id === id)?.name).filter(Boolean);
    return `
      <div class="pl-saved-card">
        <div class="pl-saved-card-head">
          <span class="pl-saved-name">${escapeHtml(m.name)}</span>
          <span class="pl-saved-date">${new Date(m.savedAt).toLocaleDateString()}</span>
        </div>
        <div class="pl-saved-meta">${names.length} dinner${names.length === 1 ? "" : "s"} · ${eur(m.spent)} spent of ${eur(m.budget)} budget</div>
        <div class="pl-saved-meals">${names.join(", ")}</div>
        <div class="pl-saved-actions">
          <button type="button" class="pl-saved-load" data-action="load" data-id="${m.id}">Load</button>
          <button type="button" class="pl-saved-delete" data-action="delete" data-id="${m.id}">Delete</button>
        </div>
      </div>
    `;
  }).join("");
}

savedMenusEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const id = btn.dataset.id;

  if (btn.dataset.action === "delete") {
    deleteMenu(id);
    renderSavedMenus();
    return;
  }

  if (btn.dataset.action === "load") {
    const menu = loadSavedMenus().find(m => m.id === id);
    if (!menu) return;
    const recipes = menu.recipeIds.map(rid => RECIPES.find(r => r.id === rid)).filter(Boolean);

    budget = menu.budget;
    budgetInput.value = budget;
    budgetValue.textContent = eur(budget);
    mealCount = menu.mealCount;
    mealCountInput.value = mealCount;
    mealCountValue.textContent = mealCount;

    lockedIds.clear();
    plan = buildPlanResult(recipes, budget, mealCount);
    persistCurrentPlan(plan);
    render();
    resultsEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

function renderEatenList() {
  const log = loadEatenLog();
  const entries = Object.keys(log)
    .map(id => ({ recipe: RECIPES.find(r => r.id === id), daysLeft: cooldownDaysLeft(id) }))
    .filter(e => e.recipe)
    .sort((a, b) => a.daysLeft - b.daysLeft);

  if (entries.length === 0) {
    eatenListEl.innerHTML = `<div class="pl-empty">Nothing marked eaten right now. Mark a recipe eaten from its detail popup to keep it out of plans for a couple of weeks.</div>`;
    return;
  }
  eatenListEl.innerHTML = entries.map(e => `
    <div class="pl-eaten-row">
      <span class="pl-eaten-name">${escapeHtml(e.recipe.name)}</span>
      <span class="pl-eaten-countdown">back in ${e.daysLeft} day${e.daysLeft === 1 ? "" : "s"}</span>
      <button type="button" class="pl-eaten-undo" data-id="${e.recipe.id}">Bring back now</button>
    </div>
  `).join("");
}

eatenListEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;
  unmarkEaten(btn.dataset.id);
  renderEatenList();
  updateTagCount();
});

renderTagFilters();
updateTagCount();
renderSettings();
renderGoalChips();
renderGoalSliders();
renderPantry();
render();
renderSavedMenus();
renderEatenList();

// ---------- PWA service worker registration ----------
// Registered immediately rather than deferred to the load event: modern
// browsers handle this fine without competing for initial-load bandwidth,
// and some PWA auditing tools (PWABuilder included) can miss a registration
// that only happens after their own scan timeout.
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
