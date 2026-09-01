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
function planCost(recipes) {
  const totals = {};
  recipes.forEach(r => r.use.forEach(([k, amt]) => { totals[k] = (totals[k] || 0) + amt; }));
  const breakdown = {};
  let total = 0;
  Object.entries(totals).forEach(([k, amt]) => {
    const ing = ING[k];
    const packs = Math.ceil(amt / ing.packSize - 1e-9);
    const cost = packs * ing.price;
    breakdown[k] = { amount: amt, packs, cost };
    total += cost;
  });
  return { total, breakdown };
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
      packs: v.packs,
      cost: v.cost,
      meals: selected.filter(r => r.use.some(u => u[0] === key)).length,
    }))
    .sort((a, b) => b.meals - a.meals || a.name.localeCompare(b.name));

  return {
    selected,
    spent: current.total,
    remaining: budgetAmount - current.total,
    ledger,
    requested,
  };
}

// How strongly a plan favors shared ingredients is controlled by a
// "temperature": 0 means always take the cheapest (most sharing-friendly)
// candidate, higher means progressively closer to picking uniformly at
// random. `regenerateAttempt` is how many times Generate has been pressed
// in a row under the *same* budget/dinner-count/filters (the caller resets
// it to 0 whenever any of those change). Temperature ramps up from 0 with
// each attempt, approaching TEMPERATURE_CEILING, so the very first plan for
// a given set of settings is fully sharing-optimized, and each subsequent
// regenerate loosens that a little further toward genuine variety, slowly.
const SHARING_TEMPERATURE_CEILING = 4; // euros; temperature this ramp approaches at high attempt counts
const SHARING_RAMP_DECAY = 0.9; // lower = ramps toward randomness faster; higher = stays sharing-optimized longer

function generatePlan(budgetAmount, mealCount, pool, regenerateAttempt = 0) {
  const selected = [];
  let current = planCost([]);
  const temperature = SHARING_TEMPERATURE_CEILING * (1 - Math.pow(SHARING_RAMP_DECAY, regenerateAttempt));

  // Phase 1: reserve enough budget first to still cover every remaining slot
  // at worst case (cheapest available recipe, no pack sharing). Otherwise an
  // early pick can eat the budget and leave the plan short of the requested
  // count, even though a full-count combination was possible.
  while (selected.length < mealCount) {
    const remainingPool = pool.filter(r => !selected.includes(r));
    if (remainingPool.length === 0) break;

    const remainingBudget = budgetAmount - current.total;
    const slotsLeftAfterThisPick = mealCount - selected.length - 1;
    const reserve = slotsLeftAfterThisPick > 0
      ? slotsLeftAfterThisPick * cheapestFullCost(remainingPool)
      : 0;

    const candidates = remainingPool
      .map(r => ({ r, trial: planCost([...selected, r]) }))
      .filter(c => (c.trial.total - current.total) <= remainingBudget - reserve + 0.005);

    if (candidates.length === 0) break;

    let pick;
    if (temperature < 0.01) {
      // Attempt 0 (or anything else that rounds down to zero temperature):
      // always take the candidate that reuses the most already-bought pack
      // capacity, full stop. No randomness at all here by design.
      pick = candidates.reduce((best, c) =>
        (c.trial.total - current.total) < (best.trial.total - current.total) ? c : best
      );
    } else {
      // Weighted random pick: every affordable candidate can still be
      // chosen, but candidates with lower marginal cost (more ingredient
      // reuse) get proportionally better odds rather than a guaranteed win.
      const weighted = candidates.map(c => ({
        ...c,
        weight: Math.exp(-(c.trial.total - current.total) / temperature),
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
  // rest cheapest-first using actual marginal cost.
  while (selected.length < mealCount) {
    const remainingBudget = budgetAmount - current.total;
    const affordable = pool
      .filter(r => !selected.includes(r))
      .map(r => ({ r, trial: planCost([...selected, r]) }))
      .filter(c => (c.trial.total - current.total) <= remainingBudget + 0.005)
      .sort((a, b) => (a.trial.total - current.total) - (b.trial.total - current.total));

    if (affordable.length === 0) break;

    const pick = affordable[0];
    selected.push(pick.r);
    current = pick.trial;
  }

  return buildPlanResult(selected, budgetAmount, mealCount);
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

// ---------- App state & rendering ----------
let budget = 45;
let mealCount = 5;
let plan = null; // null | "too-low" | "no-recipes" | result object
let regenerateAttempt = 0;
let lastGenerateFingerprint = null;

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
  if (pool.length === 0) {
    plan = "no-recipes";
  } else {
    const minCost = cheapestFullCost(pool);
    if (budget < minCost) {
      plan = "too-low";
    } else {
      // Same budget, dinner count, and matching pool as last time = a true
      // regenerate, so ramp the sharing temperature up one notch. Anything
      // actually different (a slider moved, a filter changed) is a fresh
      // request and should start back at fully sharing-optimized.
      const fingerprint = `${budget}|${mealCount}|${pool.map(r => r.id).sort().join(",")}`;
      regenerateAttempt = (fingerprint === lastGenerateFingerprint) ? regenerateAttempt + 1 : 0;
      lastGenerateFingerprint = fingerprint;
      plan = generatePlan(budget, mealCount, pool, regenerateAttempt);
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

function render() {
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

  const mealsHTML = result.selected.map(r => `
    <div class="pl-card" data-recipe-id="${r.id}">
      <div class="pl-card-name">${r.name}</div>
      <div class="pl-badges"><span class="pl-badge ${r.effort}">${r.effort} · ${r.time}</span></div>
      <div class="pl-ing">${r.use.map(([k, amt]) =>
        `<b>${ING[k].name}</b> (${formatAmount(k, amt)})`
      ).join(", ")}</div>
    </div>
  `).join("");

  const ledgerHTML = result.ledger.map(row => `
    <div class="pl-ledger-row">
      <div class="pl-ledger-line1">
        <span class="pl-ledger-name">${row.name}</span>
        <span class="pl-ledger-price">${eur(row.cost)}</span>
      </div>
      <div class="pl-ledger-meta">${formatAmount(row.key, row.amount)} needed → ${row.packs} × ${row.packLabel}</div>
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
  const standaloneCost = planCost([recipe]).total;
  const ingredientsHTML = recipe.use.map(([k, amt]) =>
    `<li><b>${ING[k].name}</b> — ${formatAmount(k, amt)}</li>`
  ).join("");
  const tagsHTML = recipe.tags.map(t => `<span class="pl-modal-tag">${t}</span>`).join("");
  const stepsHTML = recipe.steps.map(s => `<li>${escapeHtml(s)}</li>`).join("");

  recipeModalContent.innerHTML = `
    <div class="pl-modal-head">
      <h2 class="pl-modal-name">${escapeHtml(recipe.name)}</h2>
      <button type="button" class="pl-modal-fav${isFav ? " active" : ""}" id="modalFavBtn" title="${isFav ? "Remove from favorites" : "Add to favorites"}">${isFav ? "★" : "☆"}</button>
    </div>
    <div class="pl-modal-badges">
      <span class="pl-badge ${recipe.effort}">${recipe.effort} · ${recipe.time}</span>
      ${recipe.mealPrep ? `<span class="pl-mealprep-badge">Meal-preppable</span>` : ""}
    </div>
    <div class="pl-modal-meta">${eur(standaloneCost)} if made on its own · ${recipe.calories} kcal per serving</div>
    <div class="pl-modal-tags">${tagsHTML}</div>

    <p class="pl-modal-section-title">Ingredients</p>
    <ul class="pl-modal-ing-list">${ingredientsHTML}</ul>

    <p class="pl-modal-section-title">Method</p>
    <ol class="pl-modal-steps">${stepsHTML}</ol>

    <div class="pl-modal-actions">
      <button type="button" class="pl-modal-report-btn" id="modalReportBtn">Report an issue with this recipe</button>
    </div>
    <div class="pl-report-panel" id="reportPanel">
      <p class="pl-report-note">This opens your email app with a message to ${REPORT_EMAIL} pre-filled. Tally and Thyme is a static site with no server, so nothing sends automatically; it only goes out once you hit send there.</p>
      <textarea id="reportText" placeholder="What's wrong with this recipe?" maxlength="1000"></textarea>
      <button type="button" class="pl-report-send" id="reportSendBtn">Open email to send</button>
    </div>
  `;

  document.getElementById("modalFavBtn").addEventListener("click", () => {
    toggleFavorite(recipe.id);
    renderRecipeModal(recipe);
    renderTagFilters();
    updateTagCount();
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

    plan = buildPlanResult(recipes, budget, mealCount);
    render();
    resultsEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

renderTagFilters();
updateTagCount();
render();
renderSavedMenus();

// ---------- PWA service worker registration ----------
// Registered immediately rather than deferred to the load event: modern
// browsers handle this fine without competing for initial-load bandwidth,
// and some PWA auditing tools (PWABuilder included) can miss a registration
// that only happens after their own scan timeout.
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
