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
let budget = 45;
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
