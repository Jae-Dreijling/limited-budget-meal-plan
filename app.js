// ---------- Ingredient master list ----------
// packSize/unit = how the item is actually sold at an NL supermarket.
// Quantities needed across the whole plan are summed in this unit, then
// rounded UP to whole packs — so needing 600g of pasta means buying two
// 500g bags, not 1.2 of one.
const ING = {
  pasta:       { name: "pasta",              unit: "g",      packSize: 500,  packLabel: "500 g",                    price: 1.09 },
  rice:        { name: "rice",                unit: "g",      packSize: 1000, packLabel: "1 kg",                     price: 1.89 },
  garlic:      { name: "garlic",              unit: "clove",  packSize: 30,   packLabel: "3-bulb net (~30 cloves)",  price: 0.89 },
  butter:      { name: "butter",              unit: "g",      packSize: 250,  packLabel: "250 g",                    price: 2.29 },
  spinach:     { name: "fresh spinach",       unit: "g",      packSize: 300,  packLabel: "300 g bag",                price: 1.79 },
  parmesan:    { name: "grated parmesan",     unit: "g",      packSize: 100,  packLabel: "100 g",                    price: 2.29 },
  chicken:     { name: "chicken thighs",      unit: "g",      packSize: 600,  packLabel: "~600 g pack",              price: 5.49 },
  soy:         { name: "soy sauce",           unit: "ml",     packSize: 250,  packLabel: "250 ml",                   price: 1.49 },
  broccoli:    { name: "broccoli",            unit: "g",      packSize: 350,  packLabel: "~350 g head",              price: 1.29 },
  tortillas:   { name: "tortilla wraps",      unit: "wrap",   packSize: 8,    packLabel: "8-pack, 320 g",            price: 1.89 },
  blackbeans:  { name: "black beans",         unit: "can",    packSize: 1,    packLabel: "400 g can",                price: 0.89 },
  cheese:      { name: "grated cheese",       unit: "g",      packSize: 200,  packLabel: "200 g",                    price: 2.49 },
  onion:       { name: "onions",              unit: "onion",  packSize: 6,    packLabel: "1 kg net (~6 onions)",     price: 1.09 },
  lime:        { name: "limes",               unit: "lime",   packSize: 2,    packLabel: "2-pack",                   price: 0.99 },
  salsa:       { name: "salsa",               unit: "g",      packSize: 300,  packLabel: "300 g jar",                price: 1.99 },
  eggs:        { name: "eggs",                unit: "egg",    packSize: 10,   packLabel: "10-pack",                  price: 2.59 },
  frozenveg:   { name: "frozen mixed vegetables", unit: "g",  packSize: 750,  packLabel: "750 g bag",                price: 1.69 },
  potatoes:    { name: "potatoes",            unit: "g",      packSize: 2000, packLabel: "2 kg bag",                 price: 2.29 },
  oliveoil:    { name: "olive oil",           unit: "tbsp",   packSize: 33,   packLabel: "500 ml (~33 tbsp)",        price: 3.49 },
  tomatoes:    { name: "canned tomatoes",     unit: "can",    packSize: 1,    packLabel: "400 g can",                price: 0.79 },
  chickpeas:   { name: "chickpeas",           unit: "can",    packSize: 1,    packLabel: "400 g can",                price: 0.89 },
  coconutmilk: { name: "coconut milk",        unit: "can",    packSize: 1,    packLabel: "400 ml can",               price: 1.29 },
  beef:        { name: "ground beef",         unit: "g",      packSize: 500,  packLabel: "500 g",                    price: 5.49 },
  bread:       { name: "bread loaf",          unit: "slice",  packSize: 18,   packLabel: "750 g loaf (~18 slices)",  price: 1.79 },
  pepper:      { name: "bell peppers",        unit: "pepper", packSize: 3,    packLabel: "3-pack",                   price: 2.29 },
};

// ---------- Recipes (3 servings), amounts in the ingredient's base unit ----------
const RECIPES = [
  { id: "pasta-spinach", name: "Garlic Butter Pasta with Spinach", effort: "quick", time: "15 min",
    use: [["pasta",300],["garlic",3],["butter",30],["spinach",150],["parmesan",30]] },
  { id: "chicken-rice", name: "Chicken & Rice Bowl", effort: "moderate", time: "35 min",
    use: [["chicken",450],["rice",250],["garlic",2],["soy",30],["broccoli",200]] },
  { id: "bean-tacos", name: "Black Bean Tacos", effort: "quick", time: "15 min",
    use: [["tortillas",6],["blackbeans",1],["cheese",80],["onion",1],["lime",1],["salsa",100]] },
  { id: "veg-fried-rice", name: "Veggie Fried Rice", effort: "quick", time: "20 min",
    use: [["rice",300],["eggs",3],["frozenveg",300],["soy",30],["garlic",2]] },
  { id: "baked-chicken-potato", name: "Baked Chicken Thighs with Potatoes", effort: "moderate", time: "40 min",
    use: [["chicken",600],["potatoes",700],["onion",1],["garlic",3],["oliveoil",2]] },
  { id: "spaghetti-marinara", name: "Spaghetti Marinara", effort: "quick", time: "20 min",
    use: [["pasta",300],["tomatoes",1],["garlic",2],["onion",1],["parmesan",30]] },
  { id: "chickpea-curry", name: "Chickpea Curry", effort: "moderate", time: "35 min",
    use: [["chickpeas",1],["tomatoes",1],["onion",1],["garlic",2],["coconutmilk",1],["rice",250]] },
  { id: "beef-tacos", name: "Beef Tacos", effort: "quick", time: "20 min",
    use: [["beef",400],["tortillas",6],["onion",1],["cheese",80],["salsa",100]] },
  { id: "potato-egg-skillet", name: "Potato & Egg Skillet", effort: "quick", time: "20 min",
    use: [["potatoes",500],["eggs",4],["onion",1],["cheese",80]] },
  { id: "chicken-stir-fry", name: "Chicken Stir Fry", effort: "moderate", time: "30 min",
    use: [["chicken",450],["broccoli",250],["pepper",1],["soy",30],["garlic",2],["rice",250]] },
  { id: "bean-quesadillas", name: "Bean & Cheese Quesadillas", effort: "quick", time: "15 min",
    use: [["tortillas",6],["blackbeans",1],["cheese",100],["onion",1]] },
  { id: "tomato-soup-grilled-cheese", name: "Tomato Basil Soup with Grilled Cheese", effort: "moderate", time: "30 min",
    use: [["tomatoes",2],["onion",1],["garlic",2],["bread",6],["cheese",100],["butter",20]] },
  { id: "beef-potato-hash", name: "Ground Beef & Potato Hash", effort: "moderate", time: "35 min",
    use: [["beef",400],["potatoes",600],["onion",1],["pepper",1],["garlic",2]] },
  { id: "chickpea-salad", name: "Chickpea Salad Bowls", effort: "quick", time: "15 min",
    use: [["chickpeas",1],["spinach",150],["pepper",1],["lime",1],["oliveoil",2]] },
  { id: "broccoli-cheddar-rice", name: "Broccoli Cheddar Rice Bowl", effort: "quick", time: "20 min",
    use: [["rice",250],["broccoli",250],["cheese",100],["garlic",2],["butter",20]] },
  { id: "chicken-quesadillas", name: "Chicken Quesadillas", effort: "quick", time: "20 min",
    use: [["chicken",450],["tortillas",6],["cheese",100],["onion",1]] },
  { id: "coconut-chickpea-spinach", name: "Coconut Curry Chickpea & Spinach", effort: "moderate", time: "30 min",
    use: [["chickpeas",1],["coconutmilk",1],["spinach",150],["garlic",2],["onion",1],["rice",250]] },
];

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

function cheapestFullCost() {
  return Math.min(...RECIPES.map(r => planCost([r]).total));
}

function generatePlan(budget, mealCount) {
  const pool = [...RECIPES];
  const selected = [];
  let current = planCost([]);

  while (selected.length < mealCount) {
    const remaining = budget - current.total;
    const candidates = pool
      .filter(r => !selected.includes(r))
      .map(r => {
        const trial = planCost([...selected, r]);
        const marginal = trial.total - current.total;
        return { r, marginal, trial };
      })
      .filter(c => c.marginal <= remaining + 0.005);

    if (candidates.length === 0) break;

    candidates.forEach(c => { c.score = -c.marginal * 1.4 + Math.random() * 0.6; });
    candidates.sort((a, b) => b.score - a.score);
    const pick = candidates[0];

    selected.push(pick.r);
    current = pick.trial;
  }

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
    remaining: budget - current.total,
    ledger,
    requested: mealCount,
  };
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

// ---------- App state & rendering ----------
let budget = 70;
let mealCount = 5;
let plan = null; // null | "too-low" | result object

const budgetInput = document.getElementById("budgetInput");
const mealCountInput = document.getElementById("mealCountInput");
const budgetValue = document.getElementById("budgetValue");
const mealCountValue = document.getElementById("mealCountValue");
const generateBtn = document.getElementById("generateBtn");
const resultsEl = document.getElementById("results");

budgetInput.addEventListener("input", (e) => {
  budget = Number(e.target.value);
  budgetValue.textContent = eur(budget);
});
mealCountInput.addEventListener("input", (e) => {
  mealCount = Number(e.target.value);
  mealCountValue.textContent = mealCount;
});
generateBtn.addEventListener("click", () => {
  const minCost = cheapestFullCost();
  plan = budget < minCost ? "too-low" : generatePlan(budget, mealCount);
  render();
});

function render() {
  if (!plan) {
    resultsEl.innerHTML = `<div class="pl-empty">Nothing planned yet — pick your numbers above and generate a ledger.</div>`;
    return;
  }
  if (plan === "too-low") {
    const minCost = cheapestFullCost();
    resultsEl.innerHTML = `<div class="pl-warn">Even the cheapest dinner here runs about ${eur(minCost)}. Bump the budget up a bit and try again.</div>`;
    return;
  }

  const result = plan;

  const mealsHTML = result.selected.map(r => `
    <div class="pl-card">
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
    <p class="pl-note">Costs are the sum of every ingredient's total need across the week, rounded up to full packs — needing 600 g of pasta means paying for two 500 g bags, not a fraction of one. Pantry basics (salt, spices) are assumed on hand. Prices are ballpark NL estimates and will vary by store and season.</p>
  `;
}

render();

// ---------- PWA service worker registration ----------
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
