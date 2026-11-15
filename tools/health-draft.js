// Draft health scores (1-5) for ingredients, from their NEVO values per 100 g:
//
//   node tools/health-draft.js            every ingredient: draft, score set, why
//   node tools/health-draft.js --diff     only where the score set differs
//   node tools/health-draft.js <key> ...  just these, with the points worked out
//
// The draft is the Nutri-Score (2023 version) of the food: A with a strong
// score (-6 or lower: lots of fibre, protein and vegetable) is 5, other A
// and B are 4, C 3, D 2, E 1. Then (Tally-and-Thyme-Roadmap.md, 6e.2):
//   - ultra-processed foods lose a point (ULTRA_PROCESSED below);
//   - refined starch (mostly carbohydrate, little fibre, hardly any vitamins
//     or minerals) is at most 3: Nutri-Score rates white pasta A, but on
//     this scale it's "fine", not "very healthy".
// The score actually used is ING_HEALTH in data.js, reviewed by hand; where
// it differs from this draft it carries a one-line reason. Ingredients
// without NEVO data have no draft and are scored by hand only.

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const { ING, ING_HEALTH, NUTRITION, NUTRIENTS } = new Function(
  read("data.js") + "\n" + read("nutrition.js") + "\nreturn { ING, ING_HEALTH: typeof ING_HEALTH === 'undefined' ? {} : ING_HEALTH, NUTRITION, NUTRIENTS };"
)();

// Nutri-Score 2023 categories other than general foods.
const FATS = new Set(["butter", "oliveoil", "wokoil", "sunfloweroil", "sesameoil", "peanutoil", "palmoil", "cookingcream", "sourcream",
  "plantcookingcream", "tahini", "pistachiopaste", "pistachios", "hazelnuts", "peanuts", "cashews", "walnuts", "pinenuts", "pumpkinseeds",
  "sesameseeds", "egusiseeds", "nigellaseeds", "almondflour", "peanutbutter", "desiccatedcoconut"]);
const CHEESE = new Set(["parmesan", "cheese", "goatcheese", "gruyere", "goudacheese", "mozzarella", "paneer", "feta", "cheeseslices",
  "cheddar", "ricotta", "cottagecheese", "creamcheesespread"]);
// Red meat: protein counts at most 2 points.
const RED_MEAT = new Set(["beef", "beeftartare", "beefsteak", "stewingbeef", "pork", "lambmince", "lambleg", "veal", "beefmeatballs",
  "bacon", "baconlardons", "ham", "chorizo", "bratwurst", "rookworst", "shoarmastrips"]);
// Drinks and alcohol: not scored the general way, so no draft.
const NO_DRAFT = new Set(["milk", "redwine", "cognac", "darkbeer", "mirin"]);
// Share of fruit, vegetables and legumes, in %. Unlisted: 0.
const FVL = {
  spinach: 100, broccoli: 100, blackbeans: 100, onion: 100, lime: 100, salsa: 80, frozenveg: 100, oliveoil: 0, tomatoes: 100,
  chickpeas: 100, pepper: 100, bamiveg: 100, soepgroente: 100, tomatopuree: 100, passata: 100, leek: 100, courgette: 100,
  cherrytomatoes: 100, ginger: 100, shallot: 100, lemongrass: 100, celery: 100, adjumapepper: 100, freshturmeric: 100, boksoy: 100,
  freshcilantro: 100, edamame: 100, pointedcabbage: 100, pastaveg: 100, freshbasil: 100, freshthyme: 100, cucumber: 100, freshtomato: 100,
  iceberglettuce: 100, lemon: 100, freshparsley: 100, rucola: 100, greenbeans: 100, peas: 100, whitebeans: 100, mushroommix: 100,
  chestnutmushrooms: 100, redlentils: 100, cauliflower: 100, beansprouts: 100, freshmint: 100, springonion: 100, kimchi: 100,
  jalapenos: 100, avocado: 100, refriedbeans: 90, driedapricots: 100, sauerkraut: 100, olives: 100, corncob: 100, carrot: 100,
  eggplant: 100, kidneybeans: 100, pumpkin: 100, okra: 100, raisins: 100, pigeonpeas: 100, sweetcorn: 100, vineleaves: 100,
  turnip: 100, chilipepper: 100, favabeans: 100, freshdill: 100, plantain: 100, chickpeaflour: 100, kale: 100, beetroot: 100,
  banana: 100, apple: 100, frozenberries: 100, hummus: 60, oranges: 100, pears: 100, kiwis: 100, mandarins: 100, grapes: 100,
  splitpeas: 100, augurken: 100, bakedbeans: 90, garlic: 100, enchiladasauce: 70, jam: 45, lingonberryjam: 45, tamarindpaste: 100,
  pesto: 40, sweetpotato: 0, potatoes: 0, cassava: 0, attieke: 0, tofu: 0, tempeh: 0, garlicsauce: 0, friedonions: 60, capers: 100,
  driedlime: 100,
};
// Ultra-processed (NOVA 4): industrial formulations, not just cooked or
// preserved foods.
const ULTRA_PROCESSED = new Set(["vegchicken", "veganmince", "cassavecrackers", "chickenstock", "beefstockcube", "veganstockcube",
  "beefstockliquid", "chickenstockliquid", "dashigranules", "minifries", "frenchfries", "friedonions", "peanutsauce", "ketjapmanis",
  "tacoseasoning", "bbqsauce", "hoisinsauce", "teriyakisauce", "oystersauce", "garlicsauce", "mayonnaise", "creamcheesespread",
  "plantcookingcream", "puffpastry", "driedramen", "burgerbuns", "rookworst", "bratwurst", "chorizo", "kroketten", "hagelslag",
  "speculoospasta", "ontbijtkoek", "krentenbollen", "granola", "balsamicglaze", "bakedbeans", "shoarmastrips", "beefmeatballs",
  "dumplingwrappers", "parbakedbaguette", "bakerolls", "naan", "tortillas", "pesto", "enchiladasauce", "worcestershiresauce",
  "bamikruiden", "ricecakes", "darkchocolate"]);
const MICRO_KEYS = ["potassium", "calcium", "magnesium", "iron", "zinc", "selenium", "iodine", "vitA", "vitD", "vitE", "vitK",
  "vitB1", "vitB2", "niacin", "vitB6", "folate", "vitB12", "vitC"];
const RI = { potassium: 2000, calcium: 800, magnesium: 375, iron: 14, zinc: 10, selenium: 55, iodine: 150, vitA: 800, vitD: 5,
  vitE: 12, vitK: 75, vitB1: 1.1, vitB2: 1.4, niacin: 16, vitB6: 1.4, folate: 200, vitB12: 2.5, vitC: 80 };

const steps = (value, thresholds) => thresholds.filter(t => value > t).length;
const at = (row, key) => row[NUTRIENTS.findIndex(n => n.key === key)] || 0;

// Micronutrients giving at least `share` of the reference intake per 100 kcal.
function density(row, share = 0.1) {
  const kcal = Math.max(at(row, "kcal"), 1);
  return MICRO_KEYS.filter(k => (at(row, k) / RI[k]) * (100 / kcal) >= share).length;
}
const refinedStarch = (row) => at(row, "carbs") >= 50 && at(row, "fiber") < 4 && density(row) <= 1;

function nutriScore(key, row) {
  const kcal = at(row, "kcal"), sugar = at(row, "sugar"), sat = at(row, "satfat"), fat = at(row, "fat");
  const salt = at(row, "sodium") * 2.5 / 1000, protein = at(row, "protein"), fibre = at(row, "fiber");
  const kj = kcal * 4.184;
  const fats = FATS.has(key);
  const energy = fats ? steps(sat * 37, [120, 240, 360, 480, 600, 720, 840, 960, 1080, 1200]) : steps(kj, [335, 670, 1005, 1340, 1675, 2010, 2345, 2680, 3015, 3350]);
  const saturates = fats
    ? steps(fat > 0 ? 100 * sat / fat : 0, [10, 16, 22, 28, 34, 40, 46, 52, 58, 64].map(t => t - 1e-9))
    : steps(sat, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  const sugars = steps(sugar, [3.4, 6.8, 10, 14, 17, 20, 24, 27, 31, 34, 37, 41, 44, 48, 51]);
  const salts = steps(salt, Array.from({ length: 20 }, (_, i) => +(0.2 * (i + 1)).toFixed(1)));
  const N = energy + saturates + sugars + salts;
  let proteins = steps(protein, [2.4, 4.8, 7.2, 9.6, 12, 14, 17]);
  if (RED_MEAT.has(key)) proteins = Math.min(proteins, 2);
  const fibres = steps(fibre, [3.0, 4.1, 5.2, 6.3, 7.4]);
  const fv = FVL[key] || 0;
  const fvl = fv > 80 ? 5 : fv > 60 ? 2 : fv > 40 ? 1 : 0;
  const countProtein = CHEESE.has(key) || (fats ? N < 7 : N < 11);
  const P = (countProtein ? proteins : 0) + fibres + fvl;
  const score = N - P;
  const letter = fats
    ? (score <= -6 ? "A" : score <= 2 ? "B" : score <= 10 ? "C" : score <= 18 ? "D" : "E")
    : (score <= 0 ? "A" : score <= 2 ? "B" : score <= 10 ? "C" : score <= 18 ? "D" : "E");
  return { letter, score, N, P, parts: { energy, saturates, sugars, salts, proteins: countProtein ? proteins : 0, fibres, fvl } };
}

function draft(key) {
  const row = NUTRITION[key];
  if (!row || NO_DRAFT.has(key)) return null;
  const ns = nutriScore(key, row);
  let value = ns.letter === "A" && ns.score <= -6 ? 5 : { A: 4, B: 4, C: 3, D: 2, E: 1 }[ns.letter];
  const notes = [`Nutri-Score ${ns.letter} (${ns.score})`];
  if (ULTRA_PROCESSED.has(key)) { value -= 1; notes.push("ultra-processed -1"); }
  const d = density(row);
  if (refinedStarch(row) && value > 3) { value = 3; notes.push("refined starch, at most 3"); }
  return { value: Math.max(1, Math.min(5, value)), notes, ns, density: d };
}

module.exports = { draft };

if (require.main === module) {
  const args = process.argv.slice(2);
  const onlyDiff = args.includes("--diff");
  const keys = args.filter(a => !a.startsWith("--"));
  const list = keys.length ? keys : Object.keys(ING);
  const setOf = (k) => {
    const h = ING_HEALTH[k];
    return h === undefined ? null : Array.isArray(h) ? { score: h[0], why: h[1] } : { score: h, why: "" };
  };
  for (const k of list) {
    if (!ING[k]) { console.log(`${k}: no such ingredient`); continue; }
    const d = draft(k), s = setOf(k);
    if (onlyDiff && (!s || (d && d.value === s.score))) continue;
    const drafted = d ? `${d.value}  ${d.notes.join(", ")}` : "-  (no NEVO draft)";
    console.log(`${k.padEnd(20)} ${ING[k].name.padEnd(34).slice(0, 34)} draft ${drafted}${s ? `  | set ${s.score}${s.why ? `: ${s.why}` : ""}` : ""}`);
    if (keys.length && d) console.log(`    N ${d.ns.N} P ${d.ns.P}`, d.ns.parts, `density ${d.density}`);
  }
}
