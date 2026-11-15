// Which product prices are due for a re-check against the supermarket:
//
//   node tools/price-age.js             prices checked 6+ months ago
//   node tools/price-age.js --months 3  ... 3+ months ago
//   node tools/price-age.js --all       every product, oldest first
//   node tools/price-age.js --warn      CI mode: GitHub warnings, never fails
//
// "Checked" is each product's `checked` date in data.js (PRODUCTS), so after
// re-checking a price, update its date even when the price was still right.
// Sorted by age, then by how many recipes use the product's ingredient, so a
// re-check can start with what affects the most plans. Estimated prices are
// marked; they deserve a real listing when one turns up.

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const args = process.argv.slice(2);
const months = args.includes("--months") ? Number(args[args.indexOf("--months") + 1]) : 6;
const all = args.includes("--all");
const warnMode = args.includes("--warn");

const source = fs.readFileSync(path.join(ROOT, "data.js"), "utf8");
const { PRODUCTS, RECIPES } = new Function(source + "\nreturn { PRODUCTS, RECIPES };")();

const uses = {};
RECIPES.forEach(r => r.use.forEach(([k]) => { uses[k] = (uses[k] || 0) + 1; }));
const now = Date.now();
const MONTH = 30.44 * 24 * 3600 * 1000;
const rows = PRODUCTS.map(p => {
  const at = Date.parse(p.checked + "T00:00:00Z");
  return { id: p.id, at, age: (now - at) / MONTH, uses: uses[p.ingredient] || 0, price: p.price, pack: p.label, estimate: Boolean(p.estimate) };
});
rows.sort((a, b) => a.at - b.at || b.uses - a.uses);

const due = all ? rows : rows.filter(r => r.age >= months);
const date = (t) => new Date(t).toISOString().slice(0, 10);
if (warnMode) {
  if (due.length) {
    console.log(`::warning::${due.length} product price${due.length === 1 ? "" : "s"} not checked for ${months}+ months. Run node tools/price-age.js and re-check them against AH.`);
  } else {
    console.log(`All product prices checked within the last ${months} months.`);
  }
  process.exit(0);
}
if (!due.length) {
  console.log(`No prices older than ${months} months. Oldest: ${rows[0].id}, checked ${date(rows[0].at)}.`);
  process.exit(0);
}
console.log(`${all ? "All" : `Not checked for ${months}+ months:`} ${due.length} of ${rows.length} products (oldest first, then most used)\n`);
console.log("checked       months  recipes  price   product (pack)");
due.forEach(r => console.log(
  `${date(r.at)}    ${r.age.toFixed(1).padStart(5)}   ${String(r.uses).padStart(6)}  €${r.price.toFixed(2).padStart(5)}  ${r.id} (${r.pack})${r.estimate ? "  [estimate]" : ""}`
));
