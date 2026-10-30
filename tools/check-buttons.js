// Every button that shows only an icon (×, ⇄, ☆, an SVG) must say what it
// does on hover (`title`) and to screen readers (`aria-label`). Run in CI:
//
//   node tools/check-buttons.js
//
// Reads the <button> markup in index.html and app.js, including template
// literals. Inside `${...}`, an ICON_* constant counts as an icon, string
// literals count as what they say, and anything else (a recipe name, a
// label lookup) counts as text.

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const FILES = ["index.html", "app.js"];
const inCI = Boolean(process.env.GITHUB_ACTIONS);

// Replaces each ${...} with what it can show, so "${isFav ? "★" : "☆"}"
// becomes "★☆" and "${escapeHtml(r.name)}" becomes "text".
function resolveExpressions(s) {
  let out = "";
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "$" && s[i + 1] === "{") {
      let depth = 1, j = i + 2;
      while (j < s.length && depth) { if (s[j] === "{") depth++; else if (s[j] === "}") depth--; j++; }
      const expr = s.slice(i + 2, j - 1);
      const literals = [...expr.matchAll(/"([^"]*)"|'([^']*)'/g)].map(m => m[1] ?? m[2]);
      out += /^\s*ICON_\w+\s*$/.test(expr) ? "" : literals.length ? literals.join("") : "text";
      i = j - 1;
    } else out += s[i];
  }
  return out;
}

const problems = [];
for (const file of FILES) {
  const src = fs.readFileSync(path.join(ROOT, file), "utf8");
  for (const m of src.matchAll(/<button\b([\s\S]*?)>([\s\S]*?)<\/button>/g)) {
    const [, attrs, inner] = m;
    const visible = resolveExpressions(inner).replace(/<[^>]*>/g, "").replace(/&\w+;/g, "×");
    if (/\p{L}{2,}/u.test(visible)) continue; // has words
    const missing = ["title", "aria-label"].filter(a => !new RegExp(`\\b${a}=`).test(attrs));
    if (!missing.length) continue;
    const line = src.slice(0, m.index).split("\n").length;
    problems.push({ file, line, missing, snippet: m[0].replace(/\s+/g, " ").slice(0, 100) });
  }
}

for (const p of problems) {
  const msg = `icon-only button without ${p.missing.join(" and ")}: ${p.snippet}`;
  console.log(`error ${p.file}:${p.line}  ${msg}`);
  if (inCI) console.log(`::error file=${p.file},line=${p.line}::${msg}`);
}
console.log(`${problems.length} icon-only button${problems.length === 1 ? "" : "s"} without hover text.`);
process.exit(problems.length ? 1 : 0);
