// Recipe variety check. Run before adding a batch of recipes:
//
//   node tools/similarity.js [threshold]
//
// Lists (1) recipes missing the variety fields (format / protein / carb),
// (2) groups with only one recipe, and (3) pairs of recipes that share at
// least `threshold` (default 0.5) of their ingredients but are NOT in the
// same variation group. Those pairs are candidates for a shared `group`, a
// rewrite, or a conscious "these are different enough". Pantry staples are
// ignored when comparing, since nearly everything shares garlic, oil, salt
// and pepper.
// Exits with code 1 when there are missing fields or lone groups.

const fs = require("fs");
const path = require("path");

const threshold = Number(process.argv[2] || 0.5);
const src = fs.readFileSync(path.join(__dirname, "..", "data.js"), "utf8");
const { RECIPES } = new Function(src + "\nreturn { ING, RECIPES };")();

const STAPLES = new Set(["garlic", "onion", "oliveoil", "butter", "wokoil", "sunfloweroil", "salt", "blackpepper"]);
const keySet = (r) => new Set(r.use.map(([k]) => k).filter(k => !STAPLES.has(k)));

let problems = 0;

const missing = RECIPES.filter(r => !r.format || !r.protein || !r.carb);
if (missing.length) {
  problems += missing.length;
  console.log(`Missing format/protein/carb (${missing.length}):`);
  missing.forEach(r => console.log(`  ${r.id}`));
}

const groupSizes = {};
RECIPES.forEach(r => { if (r.group) groupSizes[r.group] = (groupSizes[r.group] || 0) + 1; });
const lone = Object.entries(groupSizes).filter(([, n]) => n === 1);
if (lone.length) {
  problems += lone.length;
  console.log(`\nGroups with only one recipe (${lone.length}):`);
  lone.forEach(([g]) => console.log(`  ${g}`));
}

const sets = RECIPES.map(keySet);
const pairs = [];
for (let i = 0; i < RECIPES.length; i++) {
  for (let j = i + 1; j < RECIPES.length; j++) {
    const a = RECIPES[i], b = RECIPES[j];
    if (a.group && a.group === b.group) continue;
    let shared = 0;
    sets[i].forEach(k => { if (sets[j].has(k)) shared++; });
    const overlap = shared / (sets[i].size + sets[j].size - shared);
    if (overlap >= threshold) pairs.push([overlap, a, b]);
  }
}
pairs.sort((x, y) => y[0] - x[0]);
console.log(`\nUngrouped pairs with ${Math.round(threshold * 100)}%+ ingredient overlap (${pairs.length}):`);
pairs.forEach(([o, a, b]) => {
  const same = a.format === b.format ? `, both ${a.format}` : "";
  console.log(`  ${Math.round(o * 100)}%  ${a.name}  <->  ${b.name}${same}`);
});

console.log(`\n${RECIPES.length} recipes, ${Object.keys(groupSizes).length} variation groups.`);
process.exit(problems ? 1 : 0);
