function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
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
  { key: "meal",      label: "Meal type" },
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

  // ---- meal type (derived from recipe.meals, see mealsOf) ----
  "meal-breakfast": { category: "meal", label: "Breakfast" },
  "meal-lunch":     { category: "meal", label: "Lunch" },
  "meal-dinner":    { category: "meal", label: "Dinner" },
  "meal-snack":     { category: "meal", label: "Snack" },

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
  mealsOf(recipe).forEach(slot => derived.push(`meal-${slot}`));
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

// Recipes that aren't on an "eaten" cooldown.
function availableRecipes() {
  const eatenLog = loadEatenLog();
  return RECIPES.filter(r => !eatenLog[r.id]);
}
function matchingRecipes() {
  let pool = availableRecipes();
  if (favoritesOnly) {
    const favs = loadFavorites();
    pool = pool.filter(r => favs.includes(r.id));
  }
  return pool.filter(matchesActiveFilters);
}
// Recipes for one meal slot. Filters apply to every slot, but a slot they
// empty completely (a "Thai" filter has no breakfasts) falls back to all of
// its recipes instead of leaving the meal out; `fallback` says so.
function poolForSlot(slot, matching = matchingRecipes()) {
  const pool = matching.filter(r => mealsOf(r).includes(slot));
  if (pool.length) return { pool, fallback: false };
  return { pool: availableRecipes().filter(r => mealsOf(r).includes(slot)), fallback: true };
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
// A menu stores its meals as { day, slot, recipeId }. Menus saved before
// slots existed only have `recipeIds`: those are dinners, one per day.
function saveMenu(name, result) {
  const menus = loadSavedMenus();
  menus.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    recipeIds: result.selected.map(r => r.id),
    picks: result.picks.map(p => ({ day: p.day, slot: p.slot, recipeId: p.recipe.id })),
    slots: result.slots,
    budget,
    mealCount: result.days,
    spent: result.spent,
    savedAt: Date.now(),
  });
  persistSavedMenus(menus);
}
function menuPicks(menu) {
  const picks = menu.picks || menu.recipeIds.map((recipeId, i) => ({ day: i + 1, slot: "dinner", recipeId }));
  return picks.map(p => ({ day: p.day, slot: p.slot, recipe: RECIPES.find(r => r.id === p.recipeId) })).filter(p => p.recipe);
}
function deleteMenu(id) {
  persistSavedMenus(loadSavedMenus().filter(m => m.id !== id));
}

// ---------- Current plan (localStorage) ----------
// The last generated or loaded plan, { picks: [{ day, slot, recipeId }] },
// so the week planner page (plan.html) can lay it out over dates. (Before
// meal slots it was a plain array of dinner recipe ids; the planner reads
// both.)
const CURRENT_PLAN_KEY = "tallyAndThymeCurrentPlan";

function persistCurrentPlan(result) {
  try {
    localStorage.setItem(CURRENT_PLAN_KEY, JSON.stringify({
      picks: result.picks.map(p => ({ day: p.day, slot: p.slot, recipeId: p.recipe.id })),
    }));
  } catch {}
}

// ---------- App state & rendering ----------
// mealCount is the number of days (dinners, when dinner is the only slot).
let mealCount = 5;
let plan = null; // null | "too-low" | "no-recipes" | result object (see buildPlan)
let regenerateAttempt = 0;
let lastGenerateFingerprint = null;
// Meals in the current plan that Generate keeps: "day|slot" -> recipe id.
let lockedPicks = new Map();
const pickKey = (p) => `${p.day}|${p.slot}`;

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
const slotOptionsEl = document.getElementById("slotOptions");
const mealCountLabelEl = document.getElementById("mealCountLabel");
const SLOT_LABELS = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", snack: "Snack" };
// Fill order: dinners first, since they open the most packs.
const GENERATE_ORDER = ["dinner", "lunch", "breakfast", "snack"];
const dinnersOnly = () => settings.mealSlots.length === 1 && settings.mealSlots[0] === "dinner";
let budget = Number(budgetInput.value);

budgetInput.addEventListener("input", (e) => {
  budget = Number(e.target.value);
  budgetValue.textContent = eur(budget);
});
mealCountInput.addEventListener("input", (e) => {
  mealCount = Number(e.target.value);
  mealCountValue.textContent = mealCount;
});

function renderSlotOptions() {
  slotOptionsEl.innerHTML = MEAL_SLOTS.map(slot => {
    const on = settings.mealSlots.includes(slot);
    return `<button type="button" class="pl-tag${on ? " active" : ""}" data-slot="${slot}" aria-pressed="${on}">${SLOT_LABELS[slot]}</button>`;
  }).join("");
  mealCountLabelEl.textContent = dinnersOnly() ? "Dinners" : "Days";
}
slotOptionsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-slot]");
  if (!btn) return;
  const slot = btn.dataset.slot;
  const next = settings.mealSlots.includes(slot)
    ? settings.mealSlots.filter(s => s !== slot)
    : MEAL_SLOTS.filter(s => s === slot || settings.mealSlots.includes(s));
  if (!next.length) return; // at least one meal
  settings = { ...settings, mealSlots: next };
  persistSettings(settings);
  renderSlotOptions();
});

// Plan result: the shopping ledger for all meals plus the meals themselves
// as { day, slot, recipe }, sorted by day and meal order.
function buildPlan(picks, days, slots, fallbackSlots = []) {
  const sorted = [...picks].sort((a, b) => a.day - b.day || MEAL_SLOTS.indexOf(a.slot) - MEAL_SLOTS.indexOf(b.slot));
  return {
    ...buildPlanResult(sorted.map(p => p.recipe), budget, days * slots.length),
    picks: sorted,
    days,
    slots,
    fallbackSlots,
  };
}
generateBtn.addEventListener("click", () => {
  const slots = settings.mealSlots;
  const days = mealCount;
  const matching = matchingRecipes();
  const pools = Object.fromEntries(slots.map(slot => [slot, poolForSlot(slot, matching)]));
  const fallbackSlots = slots.filter(slot => pools[slot].fallback);
  // Locked meals stay (even if they no longer match the filters) as long as
  // their day and meal are still part of the plan.
  const locked = [...lockedPicks].map(([key, id]) => {
    const [day, slot] = key.split("|");
    return { day: Number(day), slot, recipe: RECIPES.find(r => r.id === id) };
  }).filter(p => p.recipe && p.day <= days && slots.includes(p.slot));
  const lockedKeys = new Set(locked.map(pickKey));

  if (fallbackSlots.length === slots.length && Object.keys(activeFilters).length + (favoritesOnly ? 1 : 0) > 0 && !locked.length) {
    plan = "no-recipes";
  } else {
    const minCost = Math.min(...slots.map(slot => (pools[slot].pool.length ? cheapestFullCost(pools[slot].pool) : Infinity)));
    if (budget < minCost && locked.length === 0) {
      plan = "too-low";
    } else {
      const requests = [];
      GENERATE_ORDER.filter(slot => slots.includes(slot)).forEach(slot => {
        for (let day = 1; day <= days; day++) {
          if (!lockedKeys.has(`${day}|${slot}`)) requests.push({ slot, day, date: `day-${day}`, pool: pools[slot].pool });
        }
      });
      // Same budget, days, meals, matching pool, settings and locks as last
      // time = a true regenerate, so ramp the sharing temperature up one
      // notch. Anything actually different (a slider moved, a filter,
      // setting, lock or pantry item changed) is a fresh request and should
      // start back at fully sharing-optimized.
      const weights = goalWeights();
      const fingerprint = [budget, days, slots.join(","), settings.strictGroups, JSON.stringify(weights),
        [...lockedPicks].join(","), JSON.stringify(pantryStock), matching.map(r => r.id).sort().join(",")].join("|");
      regenerateAttempt = (fingerprint === lastGenerateFingerprint) ? regenerateAttempt + 1 : 0;
      lastGenerateFingerprint = fingerprint;
      const lockedWithDates = locked.map(p => ({ ...p, date: `day-${p.day}` }));
      const { picks } = generateSlots(budget, requests, regenerateAttempt, { strictGroups: settings.strictGroups, weights, locked: lockedWithDates });
      plan = buildPlan(picks, days, slots, fallbackSlots);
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

const SEARCHABLE_TAG_LIST = 24;
const tagChildSearchEl = document.getElementById("tagChildSearch");
const filterBadgeEl = document.getElementById("filterBadge");
tagChildSearchEl.addEventListener("input", applyTagChildSearch);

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

  const activeCount = Object.values(activeFilters).reduce((n, set) => n + set.size, 0) + (favoritesOnly ? 1 : 0);
  filterBadgeEl.textContent = activeCount ? `${activeCount} active` : "none";

  if (!openCategory) {
    tagChildrenEl.innerHTML = "";
    tagChildSearchEl.hidden = true;
    return;
  }
  const childTags = Object.keys(TAG_META)
    .filter(t => TAG_META[t].category === openCategory)
    .sort((a, b) => TAG_META[a].label.localeCompare(TAG_META[b].label));
  const activeSet = activeFilters[openCategory] || new Set();
  // Long lists (Cuisine has ~180) get a search box; short ones don't need it.
  tagChildSearchEl.hidden = childTags.length <= SEARCHABLE_TAG_LIST;
  tagChildSearchEl.placeholder = `Search ${TAG_CATEGORIES.find(c => c.key === openCategory).label.toLowerCase()}…`;
  tagChildrenEl.innerHTML = childTags.map(t => {
    const isActive = activeSet.has(t);
    return `<button type="button" class="pl-tag${isActive ? " active" : ""}" data-category="${openCategory}" data-tag="${t}">
      ${TAG_META[t].label}<span class="pl-tag-count">${tagCount(t)}</span>
    </button>`;
  }).join("");
  applyTagChildSearch();
}
// Hides child chips not matching the search box; selected ones always stay.
function applyTagChildSearch() {
  const q = tagChildSearchEl.hidden ? "" : tagChildSearchEl.value.trim().toLowerCase();
  tagChildrenEl.querySelectorAll(".pl-tag").forEach(btn => {
    btn.hidden = Boolean(q) && !btn.classList.contains("active") && !TAG_META[btn.dataset.tag].label.toLowerCase().includes(q);
  });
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
    tagChildSearchEl.value = "";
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
    btn.setAttribute("aria-pressed", String(btn.dataset.mode === mode));
  });
  document.getElementById("settingsBadge").textContent = settings.strictGroups ? "strict" : "";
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

// ---------- Plan options tabs ----------
// Goal / Filters / Pantry / Settings share one card; the open tab is a
// per-device convenience, so a missing value just falls back to Goal.
const OPTIONS_TAB_KEY = "tallyAndThymeOptionsTab";
const optionTabs = [...document.querySelectorAll(".pl-tab")];
let openTab = "goal";
try { openTab = localStorage.getItem(OPTIONS_TAB_KEY) || "goal"; } catch {}
if (!optionTabs.some(t => t.dataset.tab === openTab)) openTab = "goal";

function renderTabs() {
  optionTabs.forEach(tab => {
    const selected = tab.dataset.tab === openTab;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(`panel-${tab.dataset.tab}`).hidden = !selected;
  });
}
function selectTab(name, focus = false) {
  openTab = name;
  try { localStorage.setItem(OPTIONS_TAB_KEY, name); } catch {}
  renderTabs();
  if (focus) optionTabs.find(t => t.dataset.tab === name).focus();
}
document.querySelector(".pl-tabs").addEventListener("click", (e) => {
  const tab = e.target.closest(".pl-tab");
  if (tab) selectTab(tab.dataset.tab);
});
document.querySelector(".pl-tabs").addEventListener("keydown", (e) => {
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  const i = optionTabs.findIndex(t => t.dataset.tab === openTab);
  const next = optionTabs[(i + (e.key === "ArrowRight" ? 1 : optionTabs.length - 1)) % optionTabs.length];
  selectTab(next.dataset.tab, true);
});

// ---------- Plan goal picker ----------
const goalOptionsEl = document.getElementById("goalOptions");
const goalBadgeEl = document.getElementById("goalBadge");
const goalSlidersEl = document.getElementById("goalSliders");
const WEIGHT_LABELS = {
  cost: "Low cost",
  leftover: "Finish opened packs",
  variety: "Variety",
  time: "Short prep time",
  pantry: "Use what I have",
  nutrition: "Vitamins & minerals",
};
// Slider range per weight; nutrition works on a different scale (see planning.js).
const WEIGHT_MAX = { nutrition: 30 };

const goalCard = (key, label, help, active, disabled = false) => `
  <button type="button" class="pl-goal-card" ${key ? `data-goal="${key}"` : ""} aria-pressed="${active}"${disabled ? " disabled" : ""}>
    <span class="pl-goal-card-title">${label}</span>
    <span class="pl-goal-card-help">${help}</span>
  </button>`;

function renderGoalChips() {
  const custom = settings.goal === "custom";
  goalOptionsEl.innerHTML = Object.entries(PLAN_GOALS).map(([key, g]) => goalCard(key, g.label, g.help, settings.goal === key)).join("") +
    (custom ? goalCard(null, "Custom", "Your own mix, set with the sliders below.", true, true) : "");
  goalBadgeEl.textContent = custom ? "Custom" : PLAN_GOALS[settings.goal].label;
}
function renderGoalSliders() {
  const weights = goalWeights();
  goalSlidersEl.innerHTML = Object.entries(WEIGHT_LABELS).map(([key, label]) => `
    <label class="pl-goal-slider">
      <span>${label}</span>
      <input type="range" min="0" max="${WEIGHT_MAX[key] || 4}" step="${WEIGHT_MAX[key] ? 0.5 : 0.1}" value="${weights[key]}" data-weight="${key}" />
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
  pantryCountEl.textContent = owned.length ? `${owned.length} item${owned.length === 1 ? "" : "s"}` : "empty";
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
  if (!hasPlan) lockedPicks.clear();
  generateBtn.textContent = lockedPicks.size ? "Reroll unlocked" : "Generate plan";
  if (!plan) {
    resultsEl.innerHTML = `<div class="pl-empty">Nothing planned yet. Pick your numbers above and generate a ledger.</div>`;
    return;
  }
  if (plan === "no-recipes") {
    resultsEl.innerHTML = `<div class="pl-warn">No recipes match the selected filters. Try removing one.</div>`;
    return;
  }
  if (plan === "too-low") {
    const minCost = Math.min(...settings.mealSlots.map(slot => cheapestFullCost(poolForSlot(slot).pool)));
    resultsEl.innerHTML = `<div class="pl-warn">Even the cheapest meal here runs about ${eur(minCost)}. Bump the budget up a bit and try again.</div>`;
    return;
  }

  const result = plan;

  const multiSlot = result.slots.length > 1 || result.slots[0] !== "dinner";
  const cardHTML = (p) => {
    const r = p.recipe;
    const key = pickKey(p);
    const locked = lockedPicks.get(key) === r.id;
    return `
    <div class="pl-card${locked ? " locked" : ""}" data-recipe-id="${r.id}">
      ${multiSlot ? `<div class="pl-card-slot">${SLOT_LABELS[p.slot]}</div>` : ""}
      <div class="pl-card-name">${r.name}</div>
      <div class="pl-badges">
        <span class="pl-badge ${r.effort}">${r.effort} · ${r.time}</span>
        ${mealTypesHTML(r)}
        <button type="button" class="pl-lock${locked ? " active" : ""}" data-lock="${key}" data-lock-recipe="${r.id}" aria-pressed="${locked}"
          title="${locked ? "Unlock: Generate may replace this meal" : "Lock: keep this meal when you generate again"}">${locked ? "Locked" : "Lock"}</button>
      </div>
      <div class="pl-ing">${r.use.map(([k, amt]) =>
        `<b>${ING[k].name}</b> (${formatAmount(k, amt)})`
      ).join(", ")}</div>
    </div>
  `;
  };
  const mealsHTML = multiSlot
    ? Array.from({ length: result.days }, (_, i) => i + 1).map(day => {
      const dayPicks = result.picks.filter(p => p.day === day);
      return dayPicks.length ? `<p class="pl-day-label">Day ${day}</p>${dayPicks.map(cardHTML).join("")}` : "";
    }).join("")
    : result.picks.map(cardHTML).join("");
  // Nutrition for the plan, per person (one serving per meal), against what
  // these meals should roughly provide: the same target the Balanced
  // nutrition goal aims for.
  let nutritionHTML = "";
  if (HAS_NUTRITION && result.picks.length) {
    const share = result.slots.reduce((sum, s) => sum + SLOT_SHARE[s], 0);
    const target = scaledReference(share * result.days);
    const total = sumNutrition(result.picks);
    nutritionHTML = `
      <details class="pl-drawer pl-plan-nutrition">
        <summary>Nutrition <span class="pl-tab-badge">${Math.round(100 * coverageShare(total, target))}% average coverage</span></summary>
        <div class="pl-drawer-body">
          <p class="pl-panel-intro">Per person, one serving per meal, compared with what ${multiSlot ? "these meals" : "dinners"} should roughly provide over ${result.days} day${result.days === 1 ? "" : "s"} (${Math.round(share * 100)}% of the daily reference intake per day). Pick the "Balanced nutrition" goal to cover more.</p>
          ${nutrientBarsHTML(total, target)}
          <p class="pl-nutri-source">${NUTRITION_SOURCE}.</p>
        </div>
      </details>`;
  }
  const fallbackNote = result.fallbackSlots.length
    ? `<p class="pl-note">No ${result.fallbackSlots.map(s => SLOT_LABELS[s].toLowerCase()).join(" or ")} options match your filters, so ${result.fallbackSlots.length === 1 ? "that meal uses" : "those meals use"} all ${result.fallbackSlots.length === 1 ? "its" : "their"} recipes.</p>`
    : "";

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
    ${fallbackNote}
    ${nutritionHTML}
    <div class="pl-footer">
      <div><span class="label">${multiSlot ? "Meals" : "Dinners"} planned</span>${result.selected.length} of ${result.requested}${result.selected.length < result.requested ? " (ran out of budget)" : ""}</div>
      <div><span class="label">Spent</span>${eur(result.spent)}</div>
      <div><span class="label">Left over</span><span class="${result.remaining < 5 ? "over" : "under"}">${eur(result.remaining)}</span></div>
      <div title="Value of what's still in opened packs that won't keep, like half a bag of spinach. Rice, spices and other long-keeping items aren't counted."><span class="label">Left in packs</span>≈ ${eur(result.leftover)}</div>
    </div>
    <p class="pl-note">Costs are the sum of every ingredient's total need across the week, rounded up to full packs. Needing 600 g of pasta means paying for two 500 g bags, not a fraction of one. Pantry basics (salt, spices) are assumed on hand. Prices are ballpark NL estimates and will vary by store and season.</p>
    <div class="pl-save-row">
      <input type="text" id="menuNameInput" class="pl-save-input" placeholder="Name this menu…" maxlength="40" />
      <button type="button" class="pl-save-btn" id="saveMenuBtn">Save menu</button>
    </div>
    <details class="pl-drawer pl-export-drawer">
      <summary>Export for ItGetsBetter <span class="pl-tab-badge">optional</span></summary>
      <div class="pl-drawer-body">
        <p class="pl-panel-intro">Puts this plan on dates (day 1 on the start date) and downloads the import file. To edit meals per date first, open it in the week planner.</p>
        <div class="pl-export-row">
          <label class="pl-field-label" for="exportStart">Start date</label>
          <input type="date" id="exportStart" class="pl-input" value="${isoDate(new Date())}" />
          <button type="button" class="pl-gen-btn" id="exportPlanBtn">Download export</button>
        </div>
        <p class="pl-nutri-source" id="exportStatus"></p>
      </div>
    </details>
  `;

  document.getElementById("exportPlanBtn").addEventListener("click", () => {
    const start = document.getElementById("exportStart").value || isoDate(new Date());
    const [y, m, d] = start.split("-").map(Number);
    const dateOf = (day) => isoDate(new Date(y, m - 1, d + day - 1));
    const entries = result.picks.map(p => ({ date: dateOf(p.day), slot: p.slot, portions: 1, recipeId: p.recipe.id }));
    const data = buildItGetsBetterExport(entries, dateOf(1), dateOf(result.days));
    downloadJSON(data, `itgetsbetter-meal-plan-${isoDate(new Date())}.json`);
    document.getElementById("exportStatus").textContent = `Exported ${data.plan.length} meal${data.plan.length === 1 ? "" : "s"} for ${dateOf(1)} to ${dateOf(result.days)}.`;
  });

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
    const key = lockBtn.dataset.lock;
    if (lockedPicks.has(key)) lockedPicks.delete(key); else lockedPicks.set(key, lockBtn.dataset.lockRecipe);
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

// Per serving: the main figures with % of daily reference intake, then a
// drawer with vitamins and minerals.
function recipeNutritionHTML(recipe) {
  const n = recipeNutrition(recipe);
  if (!n) return "";
  const v = n.values;
  const main = ["kcal", "protein", "carbs", "sugar", "fat", "satfat", "fiber", "salt"].map(k => `
    <tr><th>${k === "kcal" ? "Energy" : NUTRIENTS.find(x => x.key === k)?.label || "Salt"}</th>
      <td>${formatNutrient(v[k], nutrientUnit(k))} ${nutrientUnit(k)}</td>
      <td>${Math.round(100 * v[k] / REFERENCE_INTAKE[k])}%</td></tr>`).join("");
  return `
    <p class="pl-modal-section-title">Nutrition per serving</p>
    <table class="pl-nutri-table">
      <thead><tr><th></th><th></th><th title="Share of the daily reference intake for an average adult">% RI</th></tr></thead>
      <tbody>${main}</tbody>
    </table>
    <details class="pl-drawer pl-drawer-inline">
      <summary>Vitamins &amp; minerals (% of daily reference per serving)</summary>
      ${nutrientBarsHTML(v, REFERENCE_INTAKE, COVERAGE_NUTRIENTS.filter(k => k !== "protein" && k !== "fiber"), true)}
    </details>
    <p class="pl-nutri-source">${n.missing.length ? `No nutrition data for: ${n.missing.join(", ")}. ` : ""}${NUTRITION_SOURCE}.</p>`;
}

// Which meals a recipe can be: "Breakfast · Lunch", or "Any meal" for all.
function mealTypesHTML(recipe) {
  const meals = mealsOf(recipe);
  const label = meals.length === MEAL_SLOTS.length ? "Any meal" : meals.map(m => SLOT_LABELS[m]).join(" · ");
  return `<span class="pl-meal-badge" title="Fits: ${label}">${label}</span>`;
}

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
  const inPlan = (id) => Boolean(plan && typeof plan === "object" && plan.picks.some(p => p.recipe.id === id));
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
      ${mealTypesHTML(recipe)}
      ${recipe.mealPrep ? `<span class="pl-mealprep-badge">Meal-preppable</span>` : ""}
      ${isEaten ? `<span class="pl-eaten-badge">Back in rotation in ${daysLeft} day${daysLeft === 1 ? "" : "s"}</span>` : ""}
    </div>
    <div class="pl-modal-meta">${eur(standaloneCost)} if made on its own · ${recipe.calories} kcal per serving</div>
    <div class="pl-modal-tags">${tagsHTML}</div>
    ${variationsHTML}

    <p class="pl-modal-section-title">Ingredients</p>
    <ul class="pl-modal-ing-list">${ingredientsHTML}</ul>

    ${recipeNutritionHTML(recipe)}

    ${recipe.steps.length ? `<p class="pl-modal-section-title">Method</p>
    <ol class="pl-modal-steps">${stepsHTML}</ol>` : ""}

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
    const picks = plan.picks.map(p => (p.recipe.id === recipe.id ? { ...p, recipe: variation } : p));
    lockedPicks.forEach((id, key) => { if (id === recipe.id) lockedPicks.set(key, variation.id); });
    plan = buildPlan(picks, plan.days, plan.slots, plan.fallbackSlots);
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
    const picks = menuPicks(m);
    const names = picks.map(p => p.recipe.name);
    const dinnerMenu = picks.every(p => p.slot === "dinner");
    return `
      <div class="pl-saved-card">
        <div class="pl-saved-card-head">
          <span class="pl-saved-name">${escapeHtml(m.name)}</span>
          <span class="pl-saved-date">${new Date(m.savedAt).toLocaleDateString()}</span>
        </div>
        <div class="pl-saved-meta">${names.length} ${dinnerMenu ? "dinner" : "meal"}${names.length === 1 ? "" : "s"} · ${eur(m.spent)} spent of ${eur(m.budget)} budget</div>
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
    const picks = menuPicks(menu);
    const slots = menu.slots || ["dinner"];

    budget = menu.budget;
    budgetInput.value = budget;
    budgetValue.textContent = eur(budget);
    mealCount = menu.mealCount;
    mealCountInput.value = mealCount;
    mealCountValue.textContent = mealCount;
    settings = { ...settings, mealSlots: slots };
    persistSettings(settings);
    renderSlotOptions();

    lockedPicks.clear();
    plan = buildPlan(picks, mealCount, slots);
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
    eatenListEl.innerHTML = `<div class="pl-empty">Nothing marked eaten right now. Mark a recipe eaten from its detail popup (or "Not for a month" in the week planner) to keep it out of plans for a month.</div>`;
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

renderTabs();
renderTagFilters();
updateTagCount();
renderSettings();
renderSlotOptions();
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
