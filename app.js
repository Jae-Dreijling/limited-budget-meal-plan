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
  monegasque:    { category: "cuisine", label: "Monégasque" },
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

  // ---- health score (derived from recipeHealth, see deriveFacetTags) ----
  health5: { category: "health", label: "5 · Superfood" },
  health4: { category: "health", label: "4 · Very healthy" },
  health3: { category: "health", label: "3 · Fine" },
  health2: { category: "health", label: "2 · In moderation" },
  health1: { category: "health", label: "1 · Treat" },
  // ---- health (authored) ----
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
  derived.push(`health${recipeHealth(recipe).rounded}`);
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

// "Meal type" isn't a recipe filter: it is the same choice as "Meals each
// day" (every meal already only draws recipes labeled for it), so its chips
// show and change state.pattern.
const isMealCategory = (category) => category === "meal";
const mealTypeTags = () => new Set(state.pattern.map(slot => `meal-${slot}`));

function toggleFilterTag(category, tag) {
  if (isMealCategory(category)) {
    toggleSlot(tag.replace(/^meal-/, ""));
    return;
  }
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

// Everything on the page that shapes a generated plan, for the export's
// settings (see buildItGetsBetterExport). A new option that changes what
// Generate picks belongs here, and in Settings or the planner where people
// can see it.
function generationSettings() {
  return {
    meals_each_day: [...state.pattern],
    days_with_other_meals: Object.entries(state.dayPatterns)
      .filter(([date]) => date >= state.range.from && date <= state.range.to)
      .map(([date, slots]) => ({ date, meals: [...slots] })),
    filters: Object.entries(activeFilters).map(([category, tags]) => ({
      category: TAG_CATEGORIES.find(c => c.key === category)?.label || category,
      any_of: [...tags].map(t => TAG_META[t]?.label || t),
    })),
    favorites_only: favoritesOnly,
    fixed_meals: state.fixed.filter(f => recipeById(f.recipeId)).map(f => ({
      slot: f.slot,
      recipe_id: f.recipeId,
      weekdays: f.weekdays.map(i => WEEKDAYS[i] || i),
    })),
  };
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

// A menu keeps its meals the way an ItGetsBetter file does: `range` and
// `plan` rows { date, slot, time: null, portions, recipe_id }, plus its
// name, slots, budget, spent and savedAt. Loading it moves the dates to the
// chosen start date. Older menus stored day numbers (`picks`) or only
// dinner `recipeIds`; they are converted when read, dated from the day
// they were saved.
function loadSavedMenus() {
  let menus;
  try {
    menus = JSON.parse(localStorage.getItem(SAVED_MENUS_KEY) || "[]");
  } catch {
    return [];
  }
  if (!Array.isArray(menus)) return [];
  let converted = false;
  menus = menus.filter(m => m && typeof m.name === "string").map(m => {
    if (Array.isArray(m.plan) && m.range) return m;
    if (!Array.isArray(m.picks) && !Array.isArray(m.recipeIds)) return null;
    converted = true;
    const picks = m.picks || m.recipeIds.map((recipeId, i) => ({ day: i + 1, slot: "dinner", recipeId }));
    const from = isoDate(new Date(m.savedAt || Date.now()));
    const days = Math.max(m.mealCount || 1, ...picks.map(p => p.day));
    const { picks: _, recipeIds: __, mealCount: ___, ...rest } = m;
    return {
      ...rest,
      range: { from, to: addDays(from, days - 1) },
      plan: picks.map(p => ({ date: addDays(from, p.day - 1), slot: p.slot, time: null, portions: p.portions || 1, recipe_id: p.recipeId })),
    };
  }).filter(Boolean);
  if (converted) persistSavedMenus(menus);
  return menus;
}
function persistSavedMenus(menus) {
  try {
    localStorage.setItem(SAVED_MENUS_KEY, JSON.stringify(menus));
  } catch {}
}
function saveMenu(name) {
  const entries = entriesInRange();
  const menus = loadSavedMenus();
  menus.unshift({
    id: newId(),
    name,
    range: { ...state.range },
    plan: entries.map(e => ({ date: e.date, slot: e.slot, time: null, portions: e.portions, recipe_id: e.recipeId })),
    slots: [...state.pattern],
    budget: state.budget,
    servings: settings.servings,
    generation: generationSettings(),
    spent: planResult().spent,
    savedAt: Date.now(),
  });
  persistSavedMenus(menus);
}
// A menu's meals by day number (1 = its first day), recipes that still exist.
function menuPicks(menu) {
  const dates = datesInRange(menu.range.from, menu.range.to);
  return menu.plan
    .filter(p => recipeById(p.recipe_id) && dates.includes(p.date))
    .map(p => ({ day: dates.indexOf(p.date) + 1, slot: p.slot, recipeId: p.recipe_id, portions: p.portions || 1 }));
}
const menuDays = (menu) => datesInRange(menu.range.from, menu.range.to).length;
// The menu as an ItGetsBetter file, on the dates it was saved for.
// Cooked for the servings it was saved with; menus saved before that was
// kept use the current setting.
function menuExport(menu) {
  const entries = menu.plan.map(p => ({ date: p.date, slot: p.slot, portions: p.portions || 1, recipeId: p.recipe_id }));
  const generation = menu.generation || { meals_each_day: [...(menu.slots || ["dinner"])] };
  return withServings(menu.servings, () =>
    buildItGetsBetterExport(entries, menu.range.from, menu.range.to, state.kcalTarget, { budget: menu.budget ?? null, generation }));
}
function deleteMenu(id) {
  persistSavedMenus(loadSavedMenus().filter(m => m.id !== id));
}

// ---------- Dates (local, YYYY-MM-DD, no timezone shifts) ----------
function parseISODate(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function addDays(s, n) {
  const d = parseISODate(s);
  d.setDate(d.getDate() + n);
  return isoDate(d);
}
const weekdayIndex = (s) => (parseISODate(s).getDay() + 6) % 7; // 0 = Monday
// Monday-to-Sunday week: 0 = this week, 1 = next week.
function weekOf(offsetWeeks) {
  const today = new Date();
  const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ((today.getDay() + 6) % 7) + 7 * offsetWeeks);
  const from = isoDate(monday);
  return { from, to: addDays(from, 6) };
}
function datesInRange(from, to) {
  const out = [];
  for (let d = from; d <= to && out.length < 366; d = addDays(d, 1)) out.push(d);
  return out;
}
const dayLabel = (date) => parseISODate(date).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });

// ---------- The plan (localStorage) ----------
// Meals by date: { id, date, slot, portions, recipeId, locked }. Stored
// under the key the separate week planner page used before the pages were
// merged, so a week planned there carries over. Other fields:
//   range:       { from, to }, the dates on screen (starts as this week)
//   pattern:     which meals Generate fills each day
//   dayPatterns: per-day overrides of `pattern`, { date: [slots] }
//   fixed:       [{ id, slot, recipeId, weekdays: [0-6] }], the same meal on
//                those weekdays; Generate places these first
//   budget:      for the whole range
//   kcalTarget:  daily calorie target, or null
const WEEK_PLAN_KEY = "tallyAndThymeWeekPlan";
const DEFAULT_BUDGET = 70;
const SLOT_LABELS = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", snack: "Snack" };
// Fill order when generating: dinners first, since they open the most
// packs, so lunches, breakfasts and snacks can finish them.
const GENERATE_ORDER = ["dinner", "lunch", "breakfast", "snack"];
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const newId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
const recipeById = (id) => RECIPES.find(r => r.id === id);
const recipesForSlot = (slot) => RECIPES.filter(r => mealsOf(r).includes(slot)).sort((a, b) => a.name.localeCompare(b.name));

function loadState() {
  let s = {};
  try {
    s = JSON.parse(localStorage.getItem(WEEK_PLAN_KEY)) || {};
  } catch {}
  const validSlots = (list) => (Array.isArray(list) ? MEAL_SLOTS.filter(m => list.includes(m)) : []);
  // Before the merge, the main page kept its meal choice in settings.
  const pattern = validSlots(s.pattern).length ? validSlots(s.pattern) : validSlots(settings.mealSlots);
  return {
    // Entries from the planner's time-of-day era may still carry `time`; dropped.
    entries: (Array.isArray(s.entries) ? s.entries : [])
      .filter(e => e && e.date && MEAL_SLOTS.includes(e.slot) && e.recipeId)
      .map(({ time, ...e }) => ({ portions: 1, ...e })),
    range: s.range && s.range.from && s.range.to ? s.range : weekOf(0),
    pattern: pattern.length ? pattern : ["dinner"],
    dayPatterns: s.dayPatterns && typeof s.dayPatterns === "object" ? s.dayPatterns : {},
    fixed: Array.isArray(s.fixed) ? s.fixed : [],
    budget: typeof s.budget === "number" ? s.budget : DEFAULT_BUDGET,
    kcalTarget: typeof s.kcalTarget === "number" ? s.kcalTarget : null,
  };
}
let state = loadState();
function persistState() {
  try {
    localStorage.setItem(WEEK_PLAN_KEY, JSON.stringify(state));
  } catch {}
}

const rangeDates = () => datesInRange(state.range.from, state.range.to);
const slotsForDay = (date) => state.dayPatterns[date] || state.pattern;
const slotOrder = (slot) => MEAL_SLOTS.indexOf(slot);
const entriesInRange = () => state.entries
  .filter(e => e.date >= state.range.from && e.date <= state.range.to && recipeById(e.recipeId))
  .sort((a, b) => a.date.localeCompare(b.date) || slotOrder(a.slot) - slotOrder(b.slot));
// Ledger and totals for the meals on screen; every meal is one cooked
// recipe (3 servings), priced together with pack sharing and the pantry.
function planResult() {
  const entries = entriesInRange();
  return buildPlanResult(entries.map(e => recipeById(e.recipeId)), state.budget, entries.length);
}
// Nutrition target for some days, per person: reference intakes scaled by
// the share of a day each planned meal type covers (one serving per meal).
// Null when those days plan no meals at all.
function nutritionTargetFor(dates) {
  const share = dates.reduce((sum, d) => sum + slotsForDay(d).reduce((s, slot) => s + SLOT_SHARE[slot], 0), 0);
  return share > 0 ? scaledReference(share) : null;
}
const entryNutrition = (entries) => sumNutrition(entries.map(e => ({ recipe: recipeById(e.recipeId), portions: e.portions })));

// ---------- Controls: dates, meals, budget ----------
let statusMessage = "";
let regenerateAttempt = 0;
let lastGenerateFingerprint = null;

const budgetInput = document.getElementById("budgetInput");
const budgetValue = document.getElementById("budgetValue");
const generateBtn = document.getElementById("generateBtn");
const resultsEl = document.getElementById("results");
const planStatusEl = document.getElementById("planStatus");
const rangeFromEl = document.getElementById("rangeFrom");
const rangeToEl = document.getElementById("rangeTo");
const kcalTargetEl = document.getElementById("kcalTarget");
const slotOptionsEl = document.getElementById("slotOptions");
const tagParentsEl = document.getElementById("tagParents");
const tagChildrenEl = document.getElementById("tagChildren");
const tagMatchCountEl = document.getElementById("tagMatchCount");
const savedMenusEl = document.getElementById("savedMenus");
const eatenListEl = document.getElementById("eatenList");
const recipeModalBackdrop = document.getElementById("recipeModalBackdrop");
const recipeModalClose = document.getElementById("recipeModalClose");
const recipeModalContent = document.getElementById("recipeModalContent");

const REPORT_EMAIL = "info@kaeljourney.com";

const slotChips = (selected, attr) => MEAL_SLOTS.map(slot =>
  `<button type="button" class="pl-tag${selected.includes(slot) ? " active" : ""}" ${attr}="${slot}" aria-pressed="${selected.includes(slot)}">${SLOT_LABELS[slot]}</button>`
).join("");

function renderControls() {
  rangeFromEl.value = state.range.from;
  rangeToEl.value = state.range.to;
  budgetInput.value = state.budget;
  budgetValue.textContent = eur(state.budget);
  kcalTargetEl.value = state.kcalTarget ?? "";
  slotOptionsEl.innerHTML = slotChips(state.pattern, "data-slot");
}
function setRange(from, to) {
  state.range = { from, to: to < from ? from : to };
  statusMessage = "";
  persistState();
  renderControls();
  render();
}
rangeFromEl.addEventListener("change", () => {
  if (!rangeFromEl.value) return;
  // Moving the start keeps the length of the range.
  const length = rangeDates().length;
  setRange(rangeFromEl.value, addDays(rangeFromEl.value, Math.max(0, length - 1)));
});
rangeToEl.addEventListener("change", () => rangeToEl.value && setRange(state.range.from, rangeToEl.value));
document.querySelectorAll("[data-range]").forEach(btn => btn.addEventListener("click", () => {
  const week = weekOf(btn.dataset.range === "next" ? 1 : 0);
  setRange(week.from, week.to);
}));
budgetInput.addEventListener("input", () => {
  state.budget = Number(budgetInput.value);
  budgetValue.textContent = eur(state.budget);
});
budgetInput.addEventListener("change", () => {
  persistState();
  render();
});
kcalTargetEl.addEventListener("change", () => {
  const n = Number(kcalTargetEl.value);
  const next = kcalTargetEl.value !== "" && n > 0 ? n : null;
  // A second change on blur with the same value must not re-render, or the
  // click that caused the blur (say, on a meal) lands on replaced elements.
  if (next === state.kcalTarget) return;
  state.kcalTarget = next;
  persistState();
  setActiveReference(state.kcalTarget);
  renderSettings();
  render();
});
// Meals planned each day; also shown as the "Meal type" filter chips.
function toggleSlot(slot) {
  const next = state.pattern.includes(slot)
    ? state.pattern.filter(s => s !== slot)
    : MEAL_SLOTS.filter(s => s === slot || state.pattern.includes(s));
  if (!next.length) return; // at least one meal
  state.pattern = next;
  persistState();
  renderControls();
  renderTagFilters();
  updateTagCount();
  render();
}
slotOptionsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-slot]");
  if (btn) toggleSlot(btn.dataset.slot);
});

// ---------- Generate ----------
// Fills every enabled meal of every day in the range through one
// generateSlots call, so packs are shared across the whole range. Locked
// meals and fixed meals go in first as locked picks; everything else in the
// range is replaced. A meal type can run out of unique options (14 snacks
// from 9 items); then a second pass allows repeats by relabelling earlier
// picks, which keeps them in the costing but out of the "already used for
// this meal" check.
function generateRange() {
  const dates = rangeDates();
  if (!dates.length) return;
  const matching = matchingRecipes();
  const slotsUsed = MEAL_SLOTS.filter(slot => dates.some(d => slotsForDay(d).includes(slot)));
  const pools = Object.fromEntries(slotsUsed.map(slot => [slot, poolForSlot(slot, matching)]));
  const fallbackSlots = slotsUsed.filter(slot => pools[slot].fallback);
  const filtersOn = Object.keys(activeFilters).length > 0 || favoritesOnly;

  const lockedEntries = entriesInRange().filter(e => e.locked);
  const locked = lockedEntries.map(e => ({ slot: e.slot, date: e.date, recipe: recipeById(e.recipeId), fromEntry: true }));
  const open = [];
  dates.forEach(date => slotsForDay(date).forEach(slot => {
    if (lockedEntries.some(e => e.date === date && e.slot === slot)) return;
    const rule = state.fixed.find(f => f.slot === slot && f.weekdays.includes(weekdayIndex(date)) && recipeById(f.recipeId));
    if (rule) locked.push({ slot, date, recipe: recipeById(rule.recipeId) });
    else open.push({ slot, date });
  }));

  if (filtersOn && slotsUsed.length && fallbackSlots.length === slotsUsed.length && !locked.length) {
    statusMessage = "No recipes match the selected filters. Try removing one.";
    render();
    return;
  }
  const cheapest = Math.min(...slotsUsed.map(slot => (pools[slot].pool.length ? cheapestFullCost(pools[slot].pool) : Infinity)));
  if (open.length && !locked.length && state.budget < cheapest) {
    statusMessage = `Even the cheapest meal here runs about ${eur(cheapest)}. Raise the budget a bit and try again.`;
    render();
    return;
  }

  const requests = open
    .sort((a, b) => GENERATE_ORDER.indexOf(a.slot) - GENERATE_ORDER.indexOf(b.slot) || a.date.localeCompare(b.date))
    .map(r => ({ ...r, pool: pools[r.slot].pool }));
  // Same range, meals, budget, filters, settings, locks and pantry as last
  // time = a true regenerate, so ramp the sharing temperature up one notch.
  // Anything actually different is a fresh request and starts back at
  // fully sharing-optimized.
  const weights = goalWeights();
  const fingerprint = [state.range.from, state.range.to, state.budget, JSON.stringify(state.pattern), JSON.stringify(state.dayPatterns),
    JSON.stringify(state.fixed), JSON.stringify(weights), settings.strictGroups, settings.repeats, settings.servings, JSON.stringify(settings.profile), state.kcalTarget, JSON.stringify(pantryStock),
    lockedEntries.map(e => e.id + e.recipeId).join(","), matching.map(r => r.id).sort().join(",")].join("|");
  regenerateAttempt = fingerprint === lastGenerateFingerprint ? regenerateAttempt + 1 : 0;
  lastGenerateFingerprint = fingerprint;
  const options = { strictGroups: settings.strictGroups, repeats: settings.repeats, weights };

  let { picks, unfilled } = generateSlots(state.budget, requests, regenerateAttempt, { ...options, locked });
  while (unfilled.length) {
    const before = unfilled.length;
    const relabelled = picks.map(p => ({ ...p, slot: `${p.realSlot || p.slot}:earlier`, realSlot: p.realSlot || p.slot }));
    const next = generateSlots(state.budget, unfilled, regenerateAttempt, { ...options, locked: relabelled });
    picks = next.picks.map(p => ({ ...p, slot: p.realSlot || p.slot }));
    unfilled = next.unfilled;
    if (unfilled.length === before) break; // budget, not variety, is what's short
  }

  state.entries = state.entries.filter(e => e.date < state.range.from || e.date > state.range.to || e.locked);
  picks.filter(p => !p.fromEntry).forEach(p => {
    state.entries.push({ id: newId(), date: p.date, slot: p.slot, portions: 1, recipeId: p.recipe.id });
  });
  persistState();

  const notes = [];
  if (unfilled.length) notes.push(`The budget ran out for ${unfilled.length} meal${unfilled.length === 1 ? "" : "s"}; raise it or turn some meals off.`);
  if (fallbackSlots.length) {
    const names = fallbackSlots.map(s => SLOT_LABELS[s].toLowerCase()).join(" or ");
    notes.push(`No ${names} options match your filters, so ${fallbackSlots.length === 1 ? "that meal uses" : "those meals use"} all ${fallbackSlots.length === 1 ? "its" : "their"} recipes.`);
  }
  statusMessage = notes.join(" ");
  render();
}
generateBtn.addEventListener("click", generateRange);

// Clear plan: removes every meal on the dates shown, locked ones included,
// so the next Generate starts from nothing. Other dates are kept.
const clearPlanBtn = document.getElementById("clearPlanBtn");
clearPlanBtn.addEventListener("click", () => {
  const count = entriesInRange().length;
  if (!count || !confirm(`Remove all ${count} meal${count === 1 ? "" : "s"} from ${dayLabel(state.range.from)} to ${dayLabel(state.range.to)}?`)) return;
  state.entries = state.entries.filter(e => e.date < state.range.from || e.date > state.range.to);
  statusMessage = `Cleared ${count} meal${count === 1 ? "" : "s"}.`;
  persistState();
  render();
});

// Another recipe for one meal, chosen the way Generate would (cost, goal,
// variety, never twice on a day) but with plenty of randomness, so
// repeated swaps don't keep landing on the same few. Null if nothing fits.
const SWAP_RANDOMNESS = 8; // a regenerate-attempt level; higher = more random
function pickReplacement(entry) {
  const candidates = poolForSlot(entry.slot).pool.filter(r => r.id !== entry.recipeId);
  if (!candidates.length) return null;
  const others = entriesInRange()
    .filter(e => e.id !== entry.id)
    .map(e => ({ slot: e.slot, date: e.date, recipe: recipeById(e.recipeId) }));
  const { picks } = generateSlots(Infinity, [{ slot: entry.slot, date: entry.date, pool: candidates }], SWAP_RANDOMNESS,
    { strictGroups: settings.strictGroups, repeats: settings.repeats, weights: goalWeights(), locked: others });
  return picks.length > others.length ? picks[picks.length - 1].recipe : null;
}

// ---------- Nutrition hints ----------
// Under the plan's nutrition bars: up to HINT_MAX nutrients below
// HINT_THRESHOLD of target, worst first, each with the single swap that
// helps most. A swap is tried for every unlocked meal against the other
// recipes for that meal, under the same rules as Swap (filters, never twice
// on a day, repeats and strict groups), must not make the plan's overall
// nutrient gap worse, and must fit the budget. Each option scores the share
// of the nutrient's target it adds minus HINT_POINTS_PER_EURO per euro of
// extra cost, and has to come out above zero. Vitamin D is left out: food alone rarely covers it, so it
// gets one note instead. Worked out once per plan (cached by its meals,
// budget and targets).
const HINT_THRESHOLD = 0.7;
const HINT_MAX = 3;
const HINT_MIN_GAIN = 0.1;        // at least 10 points of the target
const HINT_POINTS_PER_EURO = 0.05; // €1 extra weighs as much as 5 points
const HINT_SHORTLIST = 5;         // per meal, best gains costed in full
let hintCache = { key: null, hints: [] };
// The plan's Nutrition drawer stays open across re-renders once opened.
let nutritionOpen = false;

function nutritionHints(entries, target) {
  const key = JSON.stringify([entries.map(e => [e.id, e.recipeId, e.portions, e.locked]), state.budget, target, settings.repeats, settings.strictGroups,
    Object.keys(activeFilters).map(k => [k, [...activeFilters[k]]]), favoritesOnly]);
  if (hintCache.key === key) return hintCache.hints;

  const total = entryNutrition(entries);
  const share = (k, t = total) => (t[k] || 0) / target[k];
  const low = COVERAGE_NUTRIENTS
    .filter(k => k !== "vitD" && share(k) < HINT_THRESHOLD)
    .sort((a, b) => share(a) - share(b))
    .slice(0, HINT_MAX);
  const gapBefore = nutritionGap(total, target);
  const recipes = entries.map(e => recipeById(e.recipeId));
  const spent = planCost(recipes).total;
  const matching = matchingRecipes();
  const pools = {};

  const hints = low.map(k => {
    let best = null;
    entries.forEach((entry, i) => {
      if (entry.locked) return;
      const current = recipes[i];
      const sameDay = entries.filter(e => e.date === entry.date).map(e => e.recipeId);
      const sameSlot = entries.filter(e => e !== entry && e.slot === entry.slot).map(e => recipeById(e.recipeId));
      pools[entry.slot] = pools[entry.slot] || poolForSlot(entry.slot, matching).pool;
      const now = recipeNutrition(current).values;
      const shortlist = pools[entry.slot]
        .filter(r => !sameDay.includes(r.id))
        .filter(r => settings.repeats || !sameSlot.includes(r))
        .filter(r => !settings.strictGroups || sameSlot.includes(r) || !sharesGroup(r, sameSlot))
        .map(r => {
          const v = recipeNutrition(r).values;
          const next = { ...total };
          Object.keys(v).forEach(n => { next[n] = (next[n] || 0) + (v[n] - (now[n] || 0)) * entry.portions; });
          return { r, next, gain: Math.min(1, share(k, next)) - Math.min(1, share(k)) };
        })
        .filter(c => c.gain >= HINT_MIN_GAIN && nutritionGap(c.next, target) < gapBefore)
        .sort((a, b) => b.gain - a.gain)
        .slice(0, HINT_SHORTLIST);
      shortlist.forEach(c => {
        const cost = planCost(recipes.map((r, j) => (j === i ? c.r : r))).total;
        if (cost > state.budget + 0.005 && cost > spent) return;
        const score = c.gain - HINT_POINTS_PER_EURO * (cost - spent);
        if (score > 0 && (!best || score > best.score)) best = { ...c, entry, extra: cost - spent, score };
      });
    });
    return { nutrient: k, pct: Math.round(100 * share(k)), swap: best && {
      entryId: best.entry.id, date: best.entry.date, slot: best.entry.slot,
      from: recipeById(best.entry.recipeId).name, to: best.r, newPct: Math.round(100 * share(k, best.next)), extra: best.extra,
    } };
  });
  hintCache = { key, hints };
  return hints;
}

// "Vitamin B1" -> "vitamin B1", "Selenium" -> "selenium".
const lowerFirst = (s) => s.charAt(0).toLowerCase() + s.slice(1);

function nutritionHintsHTML(entries, target) {
  const hints = nutritionHints(entries, target);
  const total = entryNutrition(entries);
  const vitDLow = (total.vitD || 0) / target.vitD < HINT_THRESHOLD;
  if (!hints.length && !vitDLow) return "";
  const cost = (extra) => (Math.abs(extra) < 0.005 ? "at no extra cost" : extra > 0 ? `for ${eur(extra)} more` : `and saves ${eur(-extra)}`);
  return `<div class="pl-hints">
    ${hints.map(h => `<div class="pl-hint">
      <p><strong>Low on ${lowerFirst(nutrientLabel(h.nutrient))}</strong> (${h.pct}%).
      ${h.swap
        ? `Swapping ${escapeHtml(h.swap.from)} (${SLOT_LABELS[h.swap.slot].toLowerCase()}, ${dayLabel(h.swap.date)}) for <strong>${escapeHtml(h.swap.to.name)}</strong> brings it to ${h.swap.newPct}% ${cost(h.swap.extra)}.`
        : "No single swap within your budget and filters helps much; the Balanced nutrition goal may."}</p>
      ${h.swap ? `<button type="button" class="pl-save-btn pl-secondary-btn" data-action="apply-hint" data-entry="${h.swap.entryId}" data-recipe="${h.swap.to.id}" title="Swap in ${escapeHtml(h.swap.to.name)}">Apply</button>` : ""}
    </div>`).join("")}
    ${vitDLow ? `<p class="pl-setting-help">Vitamin D is hard to get from food alone. The Health Council advises a supplement for some groups, such as women over 50, everyone over 70 and people who get little sun.</p>` : ""}
  </div>`;
}

// ---------- Fixed meals (tab) ----------
const fixedCountEl = document.getElementById("fixedCount");
const fixedListEl = document.getElementById("fixedList");
const fixedSlotEl = document.getElementById("fixedSlot");
const fixedRecipeEl = document.getElementById("fixedRecipe");
const fixedDaysEl = document.getElementById("fixedDays");
let fixedDraftDays = [0, 1, 2, 3, 4];

function renderFixed() {
  fixedCountEl.textContent = state.fixed.length ? `${state.fixed.length} set` : "none";
  fixedListEl.innerHTML = state.fixed.length
    ? state.fixed.map(f => {
      const r = recipeById(f.recipeId);
      const days = f.weekdays.length === 7 ? "every day" : f.weekdays.map(i => WEEKDAYS[i]).join(", ");
      return `<div class="pl-pantry-row owned" data-fixed="${f.id}">
        <div class="pl-pantry-name">${SLOT_LABELS[f.slot]}: ${escapeHtml(r ? r.name : f.recipeId)} <span class="pl-pantry-pack">${days}</span></div>
        <button type="button" class="pl-plan-btn" data-action="remove-fixed" title="Remove this fixed meal" aria-label="Remove this fixed meal">×</button>
      </div>`;
    }).join("")
    : `<p class="pl-setting-help">No fixed meals yet.</p>`;
  if (!fixedSlotEl.options.length) {
    fixedSlotEl.innerHTML = MEAL_SLOTS.map(s => `<option value="${s}"${s === "breakfast" ? " selected" : ""}>${SLOT_LABELS[s]}</option>`).join("");
  }
  const keep = fixedRecipeEl.value;
  fixedRecipeEl.innerHTML = recipesForSlot(fixedSlotEl.value).map(r =>
    `<option value="${r.id}"${r.id === keep ? " selected" : ""}>${escapeHtml(r.name)}</option>`).join("");
  fixedDaysEl.innerHTML = WEEKDAYS.map((d, i) =>
    `<button type="button" class="pl-tag${fixedDraftDays.includes(i) ? " active" : ""}" data-weekday="${i}" aria-pressed="${fixedDraftDays.includes(i)}">${d}</button>`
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
  state.fixed.push({ id: newId(), slot: fixedSlotEl.value, recipeId: fixedRecipeEl.value, weekdays: [...fixedDraftDays] });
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
      const activeCount = isMealCategory(cat.key) ? state.pattern.length : activeFilters[cat.key] ? activeFilters[cat.key].size : 0;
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
  // Alphabetical, except Health, which keeps its order (scores 5 to 1 first).
  const childTags = Object.keys(TAG_META)
    .filter(t => TAG_META[t].category === openCategory)
    .sort((a, b) => (openCategory === "health" ? 0 : TAG_META[a].label.localeCompare(TAG_META[b].label)));
  const activeSet = isMealCategory(openCategory) ? mealTypeTags() : activeFilters[openCategory] || new Set();
  // Long lists (Cuisine has ~180) get a search box; short ones don't need it.
  tagChildSearchEl.hidden = childTags.length <= SEARCHABLE_TAG_LIST;
  tagChildSearchEl.placeholder = `Search ${TAG_CATEGORIES.find(c => c.key === openCategory).label.toLowerCase()}…`;
  tagChildrenEl.innerHTML = childTags.map(t => {
    const isActive = activeSet.has(t);
    const title = isMealCategory(openCategory) ? ` title="Plan ${TAG_META[t].label.toLowerCase()} every day (same as Meals each day)"` : "";
    return `<button type="button" class="pl-tag${isActive ? " active" : ""}" data-category="${openCategory}" data-tag="${t}"${title}>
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

const servingsInput = document.getElementById("servingsInput");
servingsInput.max = MAX_SERVINGS;
// Typed in: any whole number from 1 to MAX_SERVINGS. Anything else goes back
// to the current value.
servingsInput.addEventListener("change", () => {
  const n = parseServings(servingsInput.value);
  if (n && n !== settings.servings) {
    setServings(n);
    render();
  }
  renderSettings();
});
// Nutrition targets: average adult (EU label values) or a personal profile.
const profileEls = {
  who: document.getElementById("profileWho"),
  sex: document.getElementById("profileSex"),
  age: document.getElementById("profileAge"),
  activity: document.getElementById("profileActivity"),
  weight: document.getElementById("profileWeight"),
};
const PROFILE_DEFAULT = { sex: "female", age: "25-49", activity: "moderate", weight: null };
function renderProfile() {
  const p = settings.profile;
  profileEls.who.value = p ? "me" : "average";
  ["sex", "age", "activity", "weight"].forEach(k => {
    profileEls[k].hidden = !p;
    if (p) profileEls[k].value = p[k] ?? "";
  });
  const r = activeReference;
  document.getElementById("profileHelp").textContent = p
    ? `About ${r.kcal} kcal a day${state.kcalTarget ? " (your calorie target)" : ""}; protein ${r.protein} g, fibre ${r.fiber} g, iron ${r.iron} mg, calcium ${r.calcium} mg, vitamin D ${r.vitD} µg. Dutch Health Council reference values (2018).`
    : "Compares plans with the reference values on EU food labels: 2000 kcal, protein 50 g, iron 14 mg, calcium 800 mg, vitamin D 5 µg.";
}
function profileChanged() {
  if (profileEls.who.value === "average") {
    settings = { ...settings, profile: null };
  } else if (!settings.profile) {
    settings = { ...settings, profile: { ...PROFILE_DEFAULT } };
  } else {
    const weight = Number(profileEls.weight.value);
    settings = {
      ...settings,
      profile: {
        sex: profileEls.sex.value,
        age: profileEls.age.value,
        activity: profileEls.activity.value,
        weight: weight >= 30 && weight <= 250 ? weight : null,
      },
    };
  }
  persistSettings(settings);
  setActiveReference(state.kcalTarget);
  renderSettings();
  render();
}
Object.values(profileEls).forEach(el => el.addEventListener("change", profileChanged));

const groupModeToggle = document.getElementById("groupModeToggle");
const groupModeHelp = document.getElementById("groupModeHelp");
const repeatToggle = document.getElementById("repeatToggle");

function renderSettings() {
  servingsInput.value = settings.servings;
  renderProfile();
  const mode = settings.strictGroups ? "strict" : "soft";
  groupModeToggle.querySelectorAll("button[data-mode]").forEach(btn => {
    btn.setAttribute("aria-pressed", String(btn.dataset.mode === mode));
  });
  document.getElementById("settingsBadge").textContent = [
    settings.servings !== RECIPE_SERVINGS ? `${settings.servings} servings` : "",
    settings.profile ? "my targets" : "",
    settings.strictGroups ? "strict" : "",
    settings.repeats ? "repeats" : "",
  ].filter(Boolean).join(" · ");
  repeatToggle.querySelectorAll("button[data-repeats]").forEach(btn => {
    btn.setAttribute("aria-pressed", String((btn.dataset.repeats === "on") === settings.repeats));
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
repeatToggle.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-repeats]");
  if (!btn) return;
  settings = { ...settings, repeats: btn.dataset.repeats === "on" };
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
  health: "Health score",
};
// Slider range per weight; nutrition works on a different scale (see planning.js).
const WEIGHT_MAX = { nutrition: 30, health: 8 };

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
      <span class="pl-pantry-unit">× ${escapeHtml(usualProduct(key).label)}</span>`;
  } else if (state === "partial") {
    amountHTML = `<input type="number" class="pl-input pl-pantry-amount" data-field="amount" min="0" step="any" value="${p.amount}" aria-label="Amount left" />
      <span class="pl-pantry-unit">${plural(ing.unit, p.amount)}</span>`;
  }
  const useSoonHTML = state === "full" || state === "partial"
    ? `<label class="pl-pantry-soon"><input type="checkbox" data-field="useSoon"${p.useSoon ? " checked" : ""} /> use soon</label>`
    : "";
  return `
    <div class="pl-pantry-row${p ? " owned" : ""}" data-key="${key}">
      <div class="pl-pantry-name">${escapeHtml(ing.name)} <span class="pl-pantry-pack">${escapeHtml(usualProduct(key).label)}</span></div>
      <div class="pl-pantry-controls">
        <select class="pl-input" data-field="state" aria-label="Do you have ${escapeHtml(ing.name)}?">
          ${Object.entries(PANTRY_STATES).map(([s, label]) => `<option value="${s}"${s === state ? " selected" : ""}>${label}</option>`).join("")}
        </select>
        ${amountHTML}
        ${useSoonHTML}
      </div>
    </div>`;
}

// Spice rack: a chip per common spice, lit when it's "always have".
const spiceRackEl = document.getElementById("spiceRack");
const onRack = (key) => pantryStock[key] && pantryStock[key].state === "staple";
function renderSpiceRack() {
  const have = SPICE_RACK.filter(onRack).length;
  spiceRackEl.innerHTML = `
    <div class="pl-spice-rack-head">
      <span class="pl-tags-label">Spice rack</span>
      <span class="pl-tags-count">${have} of ${SPICE_RACK.length}</span>
      <button type="button" class="pl-link-btn" data-rack="${have === SPICE_RACK.length ? "none" : "all"}">${have === SPICE_RACK.length ? "Clear all" : "I have all of these"}</button>
    </div>
    <p class="pl-setting-help">A spice you don't have costs its whole jar in a plan. Tick the ones you keep at home and they're free.</p>
    <div class="pl-spice-rack-chips">${SPICE_RACK.map(k => `<button type="button" class="pl-tag${onRack(k) ? " active" : ""}" data-spice="${k}" aria-pressed="${onRack(k)}">${escapeHtml(ING[k].name)}</button>`).join("")}</div>`;
}
spiceRackEl.addEventListener("click", (e) => {
  const chip = e.target.closest("[data-spice]");
  const all = e.target.closest("[data-rack]");
  if (chip) {
    const k = chip.dataset.spice;
    if (onRack(k)) delete pantryStock[k];
    else pantryStock[k] = { state: "staple" };
  } else if (all) {
    SPICE_RACK.forEach(k => {
      if (all.dataset.rack === "all") pantryStock[k] = { state: "staple" };
      else if (onRack(k)) delete pantryStock[k];
    });
  } else return;
  pantryChanged();
});

function renderPantry() {
  renderSpiceRack();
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
    // Spice-rack spices you always have show as chips above, not again here.
    const listed = owned.filter(k => !(SPICE_RACK.includes(k) && onRack(k)));
    pantryListEl.innerHTML = listed.length
      ? listed.sort(byName).map(pantryRowHTML).join("")
      : `<p class="pl-setting-help">${owned.length ? "Nothing else in your pantry." : "Nothing in your pantry yet."} Search above to add something.</p>`;
  }
}

// A pantry change re-prices the plan on screen (same meals, new ledger).
function pantryChanged() {
  persistPantry();
  renderPantry();
  render();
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
    else pantryStock[key] = { state, amount: Math.round(usualProduct(key).size / 2), useSoon: Boolean(current && current.useSoon) };
  } else if (field === "amount") {
    const n = Number(e.target.value);
    if (!(n > 0)) delete pantryStock[key];
    else pantryStock[key] = { ...current, amount: current.state === "full" ? Math.round(n) : n };
  } else if (field === "useSoon") {
    pantryStock[key] = { ...current, useSoon: e.target.checked };
  }
  pantryChanged();
});

// ---------- The week on screen ----------
const ICON_LOCK = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>';
const ICON_LATER = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.5"/><path d="M8 5v3l2 1.5"/></svg>';

// Health score: a 1-5 badge, colored by score.
const healthClass = (score) => `h${Math.min(5, Math.max(1, Math.round(score)))}`;
function healthBadgeHTML(recipe, { long = false } = {}) {
  const h = recipeHealth(recipe);
  const title = `Health score ${h.score.toFixed(1)} of 5: ${h.label.toLowerCase()}. Worked out from its ingredients; open the recipe for why.`;
  return `<span class="pl-health ${healthClass(h.score)}${long ? " long" : ""}" title="${title}">${long ? `Health ${h.rounded} · ${h.label}` : h.rounded}</span>`;
}
const entryItems = (entries) => entries.map(e => ({ recipe: recipeById(e.recipeId), portions: e.portions }));

function mealRowHTML(e) {
  const r = recipeById(e.recipeId);
  const slot = SLOT_LABELS[e.slot].toLowerCase();
  return `
    <div class="pl-meal-row${e.locked ? " locked" : ""}" data-id="${e.id}">
      <span class="pl-meal-slot">${SLOT_LABELS[e.slot]}</span>
      <button type="button" class="pl-meal-name" data-action="open" title="Recipe, nutrition and variations">${escapeHtml(r.name)}</button>
      <span class="pl-meal-tail">
        ${healthBadgeHTML(r)}
        <span class="pl-meal-kcal">${Math.round(r.calories * e.portions)} kcal</span>
        <input type="number" class="pl-input pl-meal-portions" data-field="portions" min="0.25" step="0.25" value="${e.portions}" title="Portions you eat (each meal is cooked for ${settings.servings})" aria-label="Portions of ${escapeHtml(r.name)}" />
        <button type="button" class="pl-icon-btn${e.locked ? " active" : ""}" data-action="lock" aria-pressed="${Boolean(e.locked)}" aria-label="Lock this meal"
          title="${e.locked ? "Locked: Generate keeps this meal. Click to unlock." : "Lock: keep this meal when you generate again"}">${ICON_LOCK}</button>
        <button type="button" class="pl-icon-btn" data-action="swap" aria-label="Swap for another ${slot}" title="Swap for another ${slot}">⇄</button>
        <button type="button" class="pl-icon-btn" data-action="later" aria-label="Not for a month" title="Not for a month: keep this recipe out of plans for ${EATEN_COOLDOWN_DAYS} days and swap in another">${ICON_LATER}</button>
        <button type="button" class="pl-icon-btn" data-action="remove" aria-label="Remove this meal from the plan" title="Remove this meal from the plan">×</button>
      </span>
    </div>`;
}

// The calorie figure each day is compared with: the user's own target, or
// with a nutrition profile, the energy estimated for it.
const dailyKcalTarget = () => state.kcalTarget || (settings.profile ? activeReference.kcal : null);

function dayHTML(date, entries) {
  const kcal = entries.reduce((sum, e) => sum + recipeById(e.recipeId).calories * e.portions, 0);
  const target = HAS_NUTRITION ? nutritionTargetFor([date]) : null;
  const coverage = target && entries.length
    ? ` · <span title="Average coverage of protein, fibre, vitamins and minerals for this day's meals (each capped at 100%)">${Math.round(100 * coverageShare(entryNutrition(entries), target))}% nutrients</span>`
    : "";
  const dayHealth = averageHealth(entryItems(entries));
  const health = dayHealth == null ? ""
    : ` · <span class="pl-health-text ${healthClass(dayHealth)}" title="Average health score of this day's meals (1-5), weighted by their calories">health ${dayHealth.toFixed(1)}</span>`;
  return `
    <div class="pl-day" data-date="${date}">
      <div class="pl-day-head">
        <span class="pl-day-name">${dayLabel(date)}</span>
        <span class="pl-day-meta">${Math.round(kcal)}${dailyKcalTarget() ? " / " + dailyKcalTarget() : ""} kcal${coverage}${health}</span>
      </div>
      <div class="pl-day-slots" title="Which meals Generate fills on this day">${slotChips(slotsForDay(date), "data-day-slot")}</div>
      ${entries.map(mealRowHTML).join("")}
      <button type="button" class="pl-plan-add" data-action="add">+ Add meal</button>
    </div>`;
}

function render() {
  const dates = rangeDates();
  const entries = entriesInRange();
  generateBtn.textContent = entries.some(e => e.locked) ? "Reroll unlocked" : "Generate plan";
  clearPlanBtn.hidden = !entries.length;
  planStatusEl.textContent = statusMessage;
  planStatusEl.hidden = !statusMessage;
  const weekHTML = dates.map(d => dayHTML(d, entries.filter(e => e.date === d))).join("");
  if (!entries.length) {
    resultsEl.innerHTML = `<div class="pl-empty">Nothing planned for these days yet. Press Generate plan, or add meals by hand.</div>
      <div class="pl-week pl-week-empty">${weekHTML}</div>`;
    return;
  }

  const result = planResult();
  let nutritionHTML = "";
  const target = HAS_NUTRITION ? nutritionTargetFor(dates) : null;
  if (target) {
    const total = entryNutrition(entries);
    const share = Math.round(100 * target.kcal / activeReference.kcal / dates.length);
    nutritionHTML = `
      <details class="pl-drawer pl-plan-nutrition"${nutritionOpen ? " open" : ""}>
        <summary>Nutrition <span class="pl-tab-badge">${Math.round(100 * coverageShare(total, target))}% average coverage</span></summary>
        <div class="pl-drawer-body">
          <p class="pl-panel-intro">Per person (portions included), compared with what these meals should roughly provide over ${dates.length} day${dates.length === 1 ? "" : "s"}: about ${share}% of the daily reference intake per day for the meals planned. Pick the "Balanced nutrition" goal to cover more.</p>
          ${nutritionHintsHTML(entries, target)}
          ${nutrientBarsHTML(total, target)}
          <p class="pl-nutri-source">${NUTRITION_SOURCE}.</p>
        </div>
      </details>`;
  }

  const ledgerMeta = (row) => {
    const needed = `${formatAmount(row.key, row.amount)} needed`;
    if (!row.fromPantry) return `${needed} → ${row.buyLabel}`;
    if (!row.packs) return `${needed} → in your pantry`;
    return `${needed}, ${formatAmount(row.key, row.fromPantry)} from pantry → ${row.buyLabel}`;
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
      <div class="pl-week">${weekHTML}</div>
      <div class="pl-ledger">
        <p class="pl-ledger-title">Shopping ledger</p>
        <p class="pl-ledger-sub">Total needed → packs to buy → cost. Tally = meals it's used in.</p>
        ${ledgerHTML}
      </div>
    </div>
    ${nutritionHTML}
    <div class="pl-footer">
      <div><span class="label">Meals planned</span>${entries.length}</div>
      <div title="Average health score of the planned meals, 1 (treat) to 5 (superfood), weighted by their calories. Pick the Healthier goal to raise it."><span class="label">Health</span><span class="pl-health-text ${healthClass(averageHealth(entryItems(entries)))}">${averageHealth(entryItems(entries)).toFixed(1)} of 5</span></div>
      <div title="Meals whose fresh produce is mostly in season on their date, by the Dutch season calendar. Plans lean toward these a little."><span class="label">In season</span>${entries.filter(e => isSeasonal(recipeById(e.recipeId), monthOf(e.date))).length} of ${entries.length}</div>
      <div><span class="label">Spent</span>${eur(result.spent)}</div>
      <div><span class="label">Budget left</span><span class="${result.remaining < 5 ? "over" : "under"}">${eur(result.remaining)}</span></div>
      <div title="Value of what's still in opened packs that won't keep, like half a bag of spinach. Rice, spices and other long-keeping items aren't counted."><span class="label">Left in packs</span>≈ ${eur(result.leftover)}</div>
    </div>
    <p class="pl-note">Costs are the sum of every ingredient's total need across these days, rounded up to full packs. Needing 600 g of pasta means paying for two 500 g bags, not a fraction of one. Salt and spices are bought as a whole jar unless your pantry has them (tick yours in Pantry → Spice rack). Prices are ballpark NL estimates and will vary by store and season.</p>
    <div class="pl-save-row">
      <input type="text" id="menuNameInput" class="pl-save-input" placeholder="Name this menu…" maxlength="40" />
      <button type="button" class="pl-save-btn" id="saveMenuBtn">Save menu</button>
      <button type="button" class="pl-save-btn pl-export-btn" id="exportPlanBtn" title="Download the import file for ItGetsBetter (optional)">Export for ItGetsBetter</button>
    </div>
    <p class="pl-nutri-source" id="exportStatus"></p>
  `;

  resultsEl.querySelector(".pl-plan-nutrition")?.addEventListener("toggle", (e) => { nutritionOpen = e.target.open; });
  document.getElementById("exportPlanBtn").addEventListener("click", () => {
    const data = buildItGetsBetterExport(entriesInRange(), state.range.from, state.range.to, state.kcalTarget, { budget: state.budget, generation: generationSettings() });
    downloadJSON(data, `itgetsbetter-meal-plan-${isoDate(new Date())}.json`);
    document.getElementById("exportStatus").textContent = `Exported ${data.plan.length} meal${data.plan.length === 1 ? "" : "s"} for ${state.range.from} to ${state.range.to}.`;
  });
  document.getElementById("saveMenuBtn").addEventListener("click", () => {
    const nameInput = document.getElementById("menuNameInput");
    const name = nameInput.value.trim() || `Menu – ${new Date().toLocaleDateString()}`;
    saveMenu(name);
    nameInput.value = "";
    renderSavedMenus();
  });
}

// Week interactions: per-day meal chips, add, and each meal's actions.
resultsEl.addEventListener("click", (ev) => {
  const daySlot = ev.target.closest("[data-day-slot]");
  if (daySlot) {
    const date = daySlot.closest(".pl-day").dataset.date;
    const slot = daySlot.dataset.daySlot;
    const current = slotsForDay(date);
    const next = current.includes(slot) ? current.filter(s => s !== slot) : MEAL_SLOTS.filter(s => s === slot || current.includes(s));
    if (JSON.stringify(next) === JSON.stringify(state.pattern)) delete state.dayPatterns[date];
    else state.dayPatterns[date] = next;
    persistState();
    render();
    return;
  }
  const btn = ev.target.closest("[data-action]");
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === "apply-hint") {
    const entry = state.entries.find(e => e.id === btn.dataset.entry);
    if (!entry || !recipeById(btn.dataset.recipe)) return;
    statusMessage = `Swapped in ${recipeById(btn.dataset.recipe).name}.`;
    entry.recipeId = btn.dataset.recipe;
    nutritionOpen = true;
  } else if (action === "add") {
    const date = btn.closest(".pl-day").dataset.date;
    const taken = state.entries.filter(e => e.date === date).map(e => e.slot);
    const slot = slotsForDay(date).find(s => !taken.includes(s)) || MEAL_SLOTS.find(s => !taken.includes(s)) || "snack";
    const entry = { id: newId(), date, slot, portions: 1, recipeId: null };
    const recipe = pickReplacement(entry);
    if (!recipe) return;
    state.entries.push({ ...entry, recipeId: recipe.id });
  } else {
    const entry = state.entries.find(e => e.id === btn.closest(".pl-meal-row").dataset.id);
    if (!entry) return;
    if (action === "open") {
      openRecipeModal(recipeById(entry.recipeId), entry.id);
      return;
    }
    if (action === "lock") entry.locked = !entry.locked;
    if (action === "remove") state.entries = state.entries.filter(e => e !== entry);
    if (action === "later") {
      markEaten(entry.recipeId);
      statusMessage = `${recipeById(entry.recipeId).name} is out of your plans for ${EATEN_COOLDOWN_DAYS} days (see "Recently eaten" to undo).`;
      renderEatenList();
      updateTagCount();
    }
    if (action === "swap" || action === "later") {
      const recipe = pickReplacement(entry);
      if (recipe) entry.recipeId = recipe.id;
      else statusMessage = `No other ${SLOT_LABELS[entry.slot].toLowerCase()} options fit here.`;
    }
  }
  persistState();
  render();
});
resultsEl.addEventListener("change", (ev) => {
  if (ev.target.dataset.field !== "portions") return;
  const entry = state.entries.find(e => e.id === ev.target.closest(".pl-meal-row").dataset.id);
  if (!entry) return;
  const n = Number(ev.target.value);
  const next = n > 0 ? n : 1;
  if (next === entry.portions) return; // see the calorie target handler
  entry.portions = next;
  persistState();
  render();
});

// ---------- Recipe detail modal ----------
// Opened from a meal in the week, the popup can also change that meal
// (Variations "Swap in", or pick another recipe by hand).
let modalEntryId = null;
const modalEntry = () => (modalEntryId ? state.entries.find(e => e.id === modalEntryId) || null : null);

const monthName = (month) => new Date(2000, month - 1, 1).toLocaleDateString(undefined, { month: "long" });

function openRecipeModal(recipe, entryId = null) {
  modalEntryId = entryId;
  renderRecipeModal(recipe);
  recipeModalBackdrop.classList.add("open");
}
function closeRecipeModal() {
  modalEntryId = null;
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
      <td>${Math.round(100 * v[k] / activeReference[k])}%</td></tr>`).join("");
  return `
    <p class="pl-modal-section-title">Nutrition per serving</p>
    <table class="pl-nutri-table">
      <thead><tr><th></th><th></th><th title="${settings.profile ? "Share of your daily target" : "Share of the daily reference intake for an average adult"}">${settings.profile ? "% target" : "% RI"}</th></tr></thead>
      <tbody>${main}</tbody>
    </table>
    <details class="pl-drawer pl-drawer-inline">
      <summary>Vitamins &amp; minerals (% of ${settings.profile ? "your daily target" : "daily reference"} per serving)</summary>
      ${nutrientBarsHTML(v, activeReference, COVERAGE_NUTRIENTS.filter(k => k !== "protein" && k !== "fiber"), true)}
    </details>
    <p class="pl-nutri-source">${n.missing.length ? `No nutrition data for: ${n.missing.join(", ")}. ` : ""}${NUTRITION_SOURCE}.</p>`;
}

// An ingredient's own score, small, before its name in the popup.
function ingredientHealthHTML(key) {
  const score = ingredientHealth(key);
  const why = ingredientHealthWhy(key);
  return `<span class="pl-health small ${healthClass(score)}" title="${escapeHtml(`${ING[key].name}: health ${score} of 5, ${HEALTH_LABELS[score].toLowerCase()}${why ? ` (${why})` : ""}`)}">${score}</span>`;
}

// Why a recipe has its health score: what lifts it and what pulls it down.
function recipeHealthHTML(recipe) {
  const h = recipeHealth(recipe);
  const names = (keys) => keys.map(k => ING[k].name).join(" and ");
  const parts = [
    h.best.length ? `Lifted by ${names(h.best)}.` : "",
    h.worst.length ? `Pulled down by ${names(h.worst)}.` : "",
    h.salty ? `Over ${HEALTH_SALT_LIMIT} g salt per serving, which costs half a point.` : "",
  ].filter(Boolean);
  return `
    <p class="pl-modal-section-title">Health score <span class="pl-health-text ${healthClass(h.score)}">${h.score.toFixed(1)} of 5 · ${h.label}</span></p>
    <p class="pl-health-why">${parts.join(" ") || "Its ingredients all score about the same."} It's the average of its ingredients' scores (the small numbers by the ingredients), weighted half by weight and half by calories. Scale: 5 superfood, 4 very healthy, 3 fine, 2 in moderation, 1 treat.</p>`;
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
  const ingredientsHTML = scaledUse(recipe).map(([k, amt]) =>
    `<li>${ingredientHealthHTML(k)}<b>${ING[k].name}</b> — ${formatAmount(k, amt)}${pantryStock[k] ? ` <span class="pl-have">in pantry</span>` : ""}</li>`
  ).join("");
  const tagsHTML = recipe.tags.map(t => `<span class="pl-modal-tag">${t}</span>`).join("");
  const stepsHTML = recipe.steps.map(s => `<li>${escapeHtml(s)}</li>`).join("");

  // Other recipes in the same variation group. When this recipe is in the
  // current plan, each one can be swapped in to take its place.
  const entry = modalEntry();
  const inPlan = (id) => entriesInRange().some(e => e.recipeId === id);
  // Seasons for the meal's date when opened from the plan, otherwise today.
  const month = monthOf(entry ? entry.date : null);
  const produce = seasonalProduce(recipe, month);
  const ingNames = (keys) => keys.map(k => ING[k].name).join(", ");
  const seasonHTML = produce.inSeason.length || produce.outOfSeason.length ? `
    <div class="pl-modal-season">${[
      produce.inSeason.length ? `In season in ${monthName(month)}: ${ingNames(produce.inSeason)}.` : "",
      produce.outOfSeason.length ? `Not in season then: ${ingNames(produce.outOfSeason)}.` : "",
    ].filter(Boolean).join(" ")}</div>` : "";
  const canSwap = Boolean(entry) || inPlan(recipe.id);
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
        <button type="button" class="pl-modal-fav${isFav ? " active" : ""}" id="modalFavBtn" title="${isFav ? "Remove from favorites" : "Add to favorites"}" aria-label="${isFav ? "Remove from favorites" : "Add to favorites"}">${isFav ? "★" : "☆"}</button>
      </div>
    </div>
    <div class="pl-modal-badges">
      <span class="pl-badge ${recipe.effort}">${recipe.effort} · ${recipe.time}</span>
      ${mealTypesHTML(recipe)}
      ${healthBadgeHTML(recipe, { long: true })}
      ${isSeasonal(recipe, month) ? `<span class="pl-season-badge" title="Most of its fresh produce is in season in ${monthName(month)} (Dutch season calendar)">In season</span>` : ""}
      ${recipe.mealPrep ? `<span class="pl-mealprep-badge">Meal-preppable</span>` : ""}
      ${isEaten ? `<span class="pl-eaten-badge">Back in rotation in ${daysLeft} day${daysLeft === 1 ? "" : "s"}</span>` : ""}
    </div>
    <div class="pl-modal-meta">${eur(standaloneCost)} for ${settings.servings} serving${settings.servings === 1 ? "" : "s"} if made on its own · ${recipe.calories} kcal per serving</div>
    ${seasonHTML}
    <div class="pl-modal-tags">${tagsHTML}</div>
    ${variationsHTML}
    ${entry ? `
    <details class="pl-drawer pl-drawer-inline">
      <summary>Pick a different ${SLOT_LABELS[entry.slot].toLowerCase()} for ${dayLabel(entry.date)}</summary>
      <input type="search" class="pl-search" id="modalPickSearch" placeholder="Search ${SLOT_LABELS[entry.slot].toLowerCase()} recipes…" autocomplete="off" />
      <ul class="pl-modal-variations pl-modal-picks" id="modalPickList"></ul>
    </details>` : ""}

    <p class="pl-modal-section-title">Ingredients <span class="pl-modal-servings">for ${settings.servings} serving${settings.servings === 1 ? "" : "s"}</span></p>
    <ul class="pl-modal-ing-list">${ingredientsHTML}</ul>

    ${recipeHealthHTML(recipe)}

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
  // Swap in: replaces the meal the popup was opened from, or otherwise
  // every meal on screen using this recipe.
  const replaceWith = (next) => {
    if (entry) entry.recipeId = next.id;
    else entriesInRange().forEach(e => { if (e.recipeId === recipe.id) e.recipeId = next.id; });
    persistState();
    render();
    renderRecipeModal(next);
  };
  recipeModalContent.querySelectorAll("[data-swap]").forEach(btn => btn.addEventListener("click", () => {
    replaceWith(recipeById(btn.dataset.swap));
  }));
  const pickSearch = document.getElementById("modalPickSearch");
  if (pickSearch && entry) {
    const pickList = document.getElementById("modalPickList");
    const options = recipesForSlot(entry.slot).filter(r => r.id !== recipe.id);
    const renderPicks = () => {
      const q = pickSearch.value.trim().toLowerCase();
      const matches = options.filter(r => !q || r.name.toLowerCase().includes(q)).slice(0, 12);
      pickList.innerHTML = matches.map(r => `
        <li>
          <button type="button" class="pl-variation-open" data-open="${r.id}">${escapeHtml(r.name)}</button>
          <button type="button" class="pl-tag" data-pick="${r.id}">Use this</button>
        </li>`).join("") || `<li class="pl-setting-help">No match.</li>`;
    };
    renderPicks();
    pickSearch.addEventListener("input", renderPicks);
    pickList.addEventListener("click", (e) => {
      const use = e.target.closest("[data-pick]");
      if (use) replaceWith(recipeById(use.dataset.pick));
      const open = e.target.closest("[data-open]");
      if (open) renderRecipeModal(recipeById(open.dataset.open));
    });
  }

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
    const names = picks.map(p => recipeById(p.recipeId).name);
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
          <button type="button" class="pl-saved-load" data-action="export" data-id="${m.id}" title="Download this menu as an ItGetsBetter meal plan file">Export</button>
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

  if (btn.dataset.action === "export") {
    const menu = loadSavedMenus().find(m => m.id === id);
    if (menu) downloadJSON(menuExport(menu), `itgetsbetter-meal-plan-${menu.name.replace(/[^\p{L}\p{N}]+/gu, "-").toLowerCase()}.json`);
    return;
  }

  if (btn.dataset.action === "load") {
    const menu = loadSavedMenus().find(m => m.id === id);
    if (!menu) return;
    // Day 1 of the menu lands on the current start date; the range grows
    // or shrinks to the menu's length, and those days' meals are replaced.
    const picks = menuPicks(menu);
    const days = menuDays(menu);
    const from = state.range.from;
    state.range = { from, to: addDays(from, days - 1) };
    const dates = rangeDates();
    state.entries = state.entries.filter(e => e.date < from || e.date > state.range.to);
    picks.forEach(p => state.entries.push({ id: newId(), date: dates[p.day - 1], slot: p.slot, portions: p.portions, recipeId: p.recipeId }));
    state.pattern = menu.slots || ["dinner"];
    state.budget = menu.budget;
    statusMessage = `Loaded "${menu.name}" starting ${dayLabel(from)}.`;
    persistState();
    renderControls();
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
    eatenListEl.innerHTML = `<div class="pl-empty">Nothing marked eaten right now. Mark a recipe eaten from its popup, or use "Not for a month" on a meal, to keep it out of plans for a month.</div>`;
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

// ---------- Back up and import ----------
// One file format for everything: the ItGetsBetter meal-plan file. A backup
// adds a `tally_and_thyme` section with everything this app keeps on the
// device; ItGetsBetter only reads the fields it knows, so it can still import
// a backup as a plan. Import reads either kind. Each part is written back to
// its localStorage key and the page reloads, so the usual load functions
// check and clean what came in (unknown recipes and ingredients dropped).
const BACKUP_VERSION = 1;
const IMPORT_NOTICE_KEY = "tallyAndThymeImportNotice";
const knownRecipeIds = (ids) => (Array.isArray(ids) ? ids : []).filter(id => typeof id === "string" && recipeById(id));

function buildBackup() {
  const file = buildItGetsBetterExport(entriesInRange(), state.range.from, state.range.to, state.kcalTarget, { budget: state.budget, generation: generationSettings() });
  file.tally_and_thyme = {
    version: BACKUP_VERSION,
    plan: state,
    settings,
    pantry: pantryStock,
    favorites: loadFavorites(),
    saved_menus: loadSavedMenus(),
    eaten: loadEatenLog(),
  };
  return file;
}

// What an imported file can restore: [{ key, label, count, write() }].
function importParts(file) {
  const tt = file.tally_and_thyme && typeof file.tally_and_thyme === "object" ? file.tally_and_thyme : null;
  const parts = [];
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

  if (tt && tt.plan && typeof tt.plan === "object") {
    const entries = (Array.isArray(tt.plan.entries) ? tt.plan.entries : []).filter(e => e && recipeById(e.recipeId));
    const skipped = (Array.isArray(tt.plan.entries) ? tt.plan.entries.length : 0) - entries.length;
    parts.push({
      key: "plan", label: "Plan", count: `${plural(entries.length, "meal")}${tt.plan.fixed?.length ? `, ${plural(tt.plan.fixed.length, "fixed meal")}` : ""}`,
      skipped,
      write: () => localStorage.setItem(WEEK_PLAN_KEY, JSON.stringify({ ...tt.plan, entries })),
    });
  } else if (Array.isArray(file.plan)) {
    // A plain ItGetsBetter file: its meals replace those days in the plan.
    const rows = file.plan.filter(p => p && typeof p.date === "string" && MEAL_SLOTS.includes(p.slot) && recipeById(p.recipe_id));
    const dates = rows.map(p => p.date).sort();
    if (rows.length) parts.push({
      key: "plan", label: "Plan", count: plural(rows.length, "meal"),
      skipped: file.plan.length - rows.length,
      write: () => {
        const from = file.range?.from || dates[0];
        const to = file.range?.to || dates[dates.length - 1];
        const kept = state.entries.filter(e => e.date < from || e.date > to);
        const added = rows.map(p => ({ id: newId(), date: p.date, slot: p.slot, portions: p.portions > 0 ? p.portions : 1, recipeId: p.recipe_id }));
        localStorage.setItem(WEEK_PLAN_KEY, JSON.stringify({ ...state, range: { from, to }, entries: [...kept, ...added] }));
      },
    });
  }
  if (!tt) return parts;

  if (tt.settings && typeof tt.settings === "object") parts.push({
    key: "settings", label: "Settings", count: "goal, servings, targets and options",
    write: () => localStorage.setItem(SETTINGS_KEY, JSON.stringify(tt.settings)),
  });
  if (tt.pantry && typeof tt.pantry === "object") {
    const pantry = Object.fromEntries(Object.entries(tt.pantry).filter(([k, v]) => ING[k] && v && typeof v === "object"));
    parts.push({
      key: "pantry", label: "Pantry", count: plural(Object.keys(pantry).length, "item"),
      write: () => localStorage.setItem(PANTRY_KEY, JSON.stringify(pantry)),
    });
  }
  if (Array.isArray(tt.favorites)) {
    const favorites = knownRecipeIds(tt.favorites);
    parts.push({
      key: "favorites", label: "Favorites", count: plural(favorites.length, "recipe"),
      write: () => localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites)),
    });
  }
  if (Array.isArray(tt.saved_menus)) {
    const menus = tt.saved_menus.filter(m => m && typeof m.name === "string" && (Array.isArray(m.plan) || Array.isArray(m.picks) || Array.isArray(m.recipeIds)));
    parts.push({
      key: "menus", label: "Saved menus", count: plural(menus.length, "menu"),
      write: () => localStorage.setItem(SAVED_MENUS_KEY, JSON.stringify(menus)),
    });
  }
  if (tt.eaten && typeof tt.eaten === "object") {
    const eaten = Object.fromEntries(Object.entries(tt.eaten).filter(([id, t]) => recipeById(id) && typeof t === "number"));
    parts.push({
      key: "eaten", label: "Recently eaten", count: plural(Object.keys(eaten).length, "recipe"),
      write: () => localStorage.setItem(EATEN_LOG_KEY, JSON.stringify(eaten)),
    });
  }
  return parts;
}

const importPreviewEl = document.getElementById("importPreview");
const importFileEl = document.getElementById("importFile");
let pendingImport = null;

function showImportPreview(name, parts, error) {
  importPreviewEl.hidden = false;
  if (error) {
    importPreviewEl.innerHTML = `<p class="pl-import-error">${escapeHtml(error)}</p>`;
    pendingImport = null;
    return;
  }
  pendingImport = parts;
  const skipped = parts.reduce((n, p) => n + (p.skipped || 0), 0);
  importPreviewEl.innerHTML = `
    <p class="pl-import-title">In <strong>${escapeHtml(name)}</strong>. Checked parts replace what's on this device:</p>
    ${parts.map(p => `
      <label class="pl-import-part"><input type="checkbox" data-part="${p.key}" checked /> ${p.label} <span class="pl-import-count">${escapeHtml(p.count)}</span></label>`).join("")}
    ${skipped ? `<p class="pl-setting-help">${skipped} meal${skipped === 1 ? "" : "s"} use recipes this app doesn't have and will be skipped.</p>` : ""}
    <div class="pl-import-actions">
      <button type="button" class="pl-save-btn" id="importApplyBtn">Replace checked</button>
      <button type="button" class="pl-save-btn pl-secondary-btn" id="importCancelBtn">Cancel</button>
    </div>`;
}

document.getElementById("backupBtn").addEventListener("click", () => {
  downloadJSON(buildBackup(), `tally-and-thyme-backup-${isoDate(new Date())}.json`);
});
document.getElementById("importBtn").addEventListener("click", () => importFileEl.click());
importFileEl.addEventListener("change", async () => {
  const fileEl = importFileEl.files[0];
  importFileEl.value = "";
  if (!fileEl) return;
  let file;
  try {
    file = JSON.parse(await fileEl.text());
  } catch {
    return showImportPreview(fileEl.name, [], "This file isn't valid JSON. Use a file from \"Back up everything\" or \"Export for ItGetsBetter\".");
  }
  if (!file || file.format !== "itgetsbetter-meal-plan" || file.version !== 1) {
    return showImportPreview(fileEl.name, [], "This isn't a Tally and Thyme backup or an ItGetsBetter meal plan file.");
  }
  const parts = importParts(file);
  if (!parts.length) return showImportPreview(fileEl.name, [], "There's nothing in this file this app can use (no known recipes).");
  showImportPreview(fileEl.name, parts);
});
importPreviewEl.addEventListener("click", (e) => {
  if (e.target.id === "importCancelBtn") {
    importPreviewEl.hidden = true;
    pendingImport = null;
  }
  if (e.target.id === "importApplyBtn" && pendingImport) {
    const chosen = [...importPreviewEl.querySelectorAll("input[data-part]:checked")].map(i => i.dataset.part);
    const applied = pendingImport.filter(p => chosen.includes(p.key));
    if (!applied.length) return;
    try {
      applied.forEach(p => p.write());
      sessionStorage.setItem(IMPORT_NOTICE_KEY, `Imported: ${applied.map(p => p.label.toLowerCase()).join(", ")}.`);
    } catch {}
    location.reload();
  }
});
// After the reload an import causes, say what came in.
try {
  const notice = sessionStorage.getItem(IMPORT_NOTICE_KEY);
  if (notice) {
    sessionStorage.removeItem(IMPORT_NOTICE_KEY);
    statusMessage = notice;
  }
} catch {}

renderTabs();
renderTagFilters();
updateTagCount();
setActiveReference(state.kcalTarget);
renderSettings();
renderControls();
renderFixed();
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
