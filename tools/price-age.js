// Which ingredient prices are due for a re-check against the supermarket:
//
//   node tools/price-age.js             prices last changed 6+ months ago
//   node tools/price-age.js --months 3  ... 3+ months ago
//   node tools/price-age.js --all       every ingredient, oldest first
//   node tools/price-age.js --warn      CI mode: GitHub warnings, never fails
//
// "Last changed" is when the ingredient's line in data.js last changed in
// git (git blame), so re-checking a price that turned out to be right means
// touching its line anyway (e.g. updating its comment) to reset the clock.
// Sorted by age, then by how many recipes use the ingredient, so a re-check
// can start with what affects the most plans.

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const args = process.argv.slice(2);
const months = args.includes("--months") ? Number(args[args.indexOf("--months") + 1]) : 6;
const all = args.includes("--all");
const warnMode = args.includes("--warn");

const source = fs.readFileSync(path.join(ROOT, "data.js"), "utf8");
const { ING, RECIPES } = new Function(source + "\nreturn { ING, RECIPES };")();

// Line number of each ingredient inside `const ING = { ... };`.
const lines = source.split(/\r?\n/);
const start = lines.findIndex(l => l.startsWith("const ING = {"));
const end = lines.findIndex((l, i) => i > start && l.startsWith("};"));
const lineOf = {};
for (let i = start + 1; i < end; i++) {
  const m = /^\s+(\w+):\s*\{\s*name:/.exec(lines[i]);
  if (m && ING[m[1]]) lineOf[m[1]] = i + 1; // git blame is 1-based
}

let blame;
try {
  blame = execFileSync("git", ["blame", "--line-porcelain", "-L", `${start + 1},${end + 1}`, "data.js"], { cwd: ROOT, encoding: "utf8", maxBuffer: 32 * 1024 * 1024 });
} catch (e) {
  console.error("git blame failed (needs a git checkout with history; in CI use fetch-depth: 0).");
  process.exit(warnMode ? 0 : 1);
}
// --line-porcelain: a header "<sha> <orig> <final> [n]" per line, then
// fields including "author-time <unix>", then the line content.
const changedAt = {};
let finalLine = null;
for (const row of blame.split("\n")) {
  const header = /^[0-9a-f]{40} \d+ (\d+)/.exec(row);
  if (header) { finalLine = Number(header[1]); continue; }
  const time = /^author-time (\d+)/.exec(row);
  if (time) changedAt[finalLine] = Number(time[1]) * 1000;
}

const uses = {};
RECIPES.forEach(r => r.use.forEach(([k]) => { uses[k] = (uses[k] || 0) + 1; }));
const now = Date.now();
const MONTH = 30.44 * 24 * 3600 * 1000;
const rows = Object.entries(lineOf).map(([key, line]) => {
  // Uncommitted lines have no real author time yet: treat as just changed.
  const at = changedAt[line] && changedAt[line] < now ? changedAt[line] : now;
  return { key, at, age: (now - at) / MONTH, uses: uses[key] || 0, price: ING[key].price, pack: ING[key].packLabel };
});
rows.sort((a, b) => a.at - b.at || b.uses - a.uses);

const due = all ? rows : rows.filter(r => r.age >= months);
const date = (t) => new Date(t).toISOString().slice(0, 10);
if (warnMode) {
  if (due.length) {
    console.log(`::warning::${due.length} ingredient price${due.length === 1 ? "" : "s"} unchanged for ${months}+ months. Run node tools/price-age.js and re-check them against AH.`);
  } else {
    console.log(`All ingredient prices changed within the last ${months} months.`);
  }
  process.exit(0);
}
if (!due.length) {
  console.log(`No prices older than ${months} months. Oldest: ${rows[0].key}, last changed ${date(rows[0].at)}.`);
  process.exit(0);
}
console.log(`${all ? "All" : `Unchanged for ${months}+ months:`} ${due.length} of ${rows.length} ingredients (oldest first, then most used)\n`);
console.log("last changed  months  recipes  price   ingredient (pack)");
due.forEach(r => console.log(
  `${date(r.at)}    ${r.age.toFixed(1).padStart(5)}   ${String(r.uses).padStart(6)}  €${r.price.toFixed(2).padStart(5)}  ${r.key} (${r.pack})`
));
