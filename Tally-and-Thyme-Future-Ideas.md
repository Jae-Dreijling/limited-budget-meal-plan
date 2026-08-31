# Tally and Thyme — Future Ideas

**Status:** backlog / brainstorm, nothing here is committed or scheduled
**Last updated:** 31 August 2026

## How to use this document

This is not a roadmap. Section order is by theme, not priority. Each idea gets a short problem statement, a rough shape for how it could work given the current architecture (see `Tally-and-Thyme-SAD.md`), and a gut-check on effort/impact so a future planning session doesn't have to re-derive that from scratch. Pick from it; don't treat it as a queue.

---

## 1. Meal Rounds / Courses

**The idea, as requested:** let a "dinner" be more than one dish. An appetizer plus main, or main plus dessert, or all three, instead of the current model where one dinner is always exactly one recipe.

### Why it's worth doing

Right now every generated plan is N mains, full stop. Real dinner planning (especially for anything beyond a weeknight) often wants a starter or a dessert in the mix, and the app's whole value proposition, sharing ingredients across the week to stretch a budget, gets *more* powerful with more dishes to share ingredients across, not less. A shared side of rice or a shared dessert base could piggyback on packs already being bought for the mains.

### What it touches

This is the single biggest architectural change on this list. It affects data, generation, and UI:

- **Data model (`data.js`):** every recipe needs a `course` field: `"starter" | "main" | "dessert" | "side"`. All 264 existing recipes are implicitly `"main"` and need backfilling with that value. There is currently zero starter or dessert content; this is a real content gap, not just a schema change. Writing 20 to 30 starters and desserts, with the same sourced-price rigor as the mains, is its own significant chunk of work.
- **Generation algorithm (`app.js`):** `generatePlan()` currently picks `mealCount` recipes from one flat pool. With courses, each "dinner slot" becomes a bundle of 1 recipe per active course type, and the greedy marginal-cost logic needs to reason about total bundles, not single recipes. The cheapest starter+main+dessert combination isn't just the three individually-cheapest recipes, because pack-sharing across courses matters (a dessert and a main both wanting cream should be scored as a bundle, not independently). This needs real design thought, not just a loop change.
- **UI (`index.html` / `app.js`):** a way to choose which courses are wanted, most naturally a small multi-select (checkboxes: Starter / Main / Dessert) that applies to every dinner in the plan uniformly. Recipe cards need a course label; the ledger and tally-mark logic are probably unaffected, since they already just sum across whatever's `selected`.

### Open questions worth resolving before building

- **Same structure for every dinner, or per-dinner?** "Always main + dessert for all 5 dinners" is much simpler to build and reason about than "Monday is just a main, Wednesday gets a starter too." Start with the uniform version.
- **Does tag filtering apply per-course or globally?** If someone filters to `thai`, do they want a Thai starter *and* Thai main, or is that too restrictive given how sparse starter/dessert content will be early on? Likely needs "tags apply to mains only" as the pragmatic first cut.
- **Content bootstrapping.** Is it worth shipping the course *field* and UI before there's enough starter/dessert content to make it useful, so the mechanism exists and content can be added incrementally? Probably yes. Ship "main-only" and "main + dessert" as the first two selectable structures, since dessert needs the least new content to feel real (10 to 15 desserts is enough; starters arguably need more variety to not feel repetitive).

**Suggested phasing:** (1) add the `course` field, backfill existing recipes as `"main"`, no behavior change yet. (2) Write a small dessert set, add a "+ dessert" toggle, extend generation to bundle 1 main + 1 dessert per dinner slot. (3) Once that's proven out, generalize to starters and to per-dinner structure if it still feels worth it.

---

## 2. Other Ideas

### Personalization & filtering

- **Serving size control.** Every recipe is hardcoded to 3 servings. Letting the user pick 1/2/4/6 and scaling `use` amounts (and re-rounding to packs) would make this useful to households other than the one it was built for. Medium effort; the scaling math is simple, but rounding behavior at small/large multiples needs care (1 serving of a recipe needing "3 cloves garlic" shouldn't round to a fraction).
- **Allergen / diet filters beyond `vegetarian`.** The tag system already has a `vegetarian` tag. A proper allergen model (nuts, shellfish, gluten, dairy) as a structured field, not just another free-text tag, would let the UI exclude rather than just filter-toward, and would need to be an AND-NOT rather than the current AND-only tag logic.
- **Exclude a specific ingredient or tag for one session** (e.g. "no seafood this week") without permanently removing it from the data. Cheap to build on top of the existing `matchingRecipes()` filter, just needs a negative-filter UI alongside the positive tag chips.
- **Favorite / hide a recipe.** Thumbs up to bias the random scoring toward it, thumbs down to exclude it from generation entirely. Would need its own small `localStorage` entry, similar in shape to saved menus.
- **Lock a recipe into the next generation** and let the algorithm fill the remaining slots around it. Useful when you already know you want Tuesday's leftovers to be X, and want the rest of the week to reuse its ingredients.

### Planning & organization

- **Assign dinners to days of the week.** Currently a plan is just an unordered list of N dinners. A lightweight Monday–Sunday assignment (even just drag-to-reorder or day labels) would make the output map more directly onto how people actually plan.
- **True multi-week pantry tracking.** This is the feature the app's original name implied but doesn't yet do. Carrying over "you bought a full pack but only used 60% of it" into next week's cost calculation, so next week's plan can lean on that leftover capacity for free, would be a meaningfully different, more powerful mode than the current "every week starts from zero" model. Large effort; needs real state design, not just a UI addition.
- **Printable / exportable shopping list.** A dedicated print stylesheet or a plain-text/checklist export, ideally grouped by supermarket section, so the ledger is usable standing in a store without a phone open. Low-to-medium effort, high day-to-day value.
- **Export/import saved menus.** Saved menus currently live in one browser's `localStorage` only (see SAD §2.7). A JSON export/import, or a shareable encoded link, would let a menu move between devices, relevant given the app has no accounts and probably never will.

### Cost & data quality

- **Surface sourced-vs-estimated pricing in the UI.** The SAD documents which prices are verified against real listings vs. hand-estimated (§2.4.4), but the app itself shows no distinction. A small marker on ledger rows for the ingredients still flagged as estimates (a dozen or so at last count, spanning specialty toko items like `egusiseeds` and `baharat` to plain gaps like `okra` and `freshdill`) would make the "ballpark NL estimates" disclaimer more honest and specific.
- **A repeatable price-refresh process.** Prices were verified via manual web search, batch by batch, with no mechanism to catch drift over time (supermarket promotions, inflation, discontinued products). Even a semi-manual "re-run this checklist every few months" process, formalized as a script that flags which ingredients haven't been checked recently, would help. A fully live price feed is a much bigger, and possibly ToS-fraught, undertaking; not recommended as a first step.
- **Multi-store comparison.** Pricing is AH-only right now. Adding a second source (Jumbo, Lidl) per ingredient and letting the planner pick the cheaper of the two, or showing "cheapest store for this week's list," is a natural extension once single-store pricing is trustworthy, but roughly doubles the data-maintenance burden.
- **A real optimizer as an alternative to the greedy heuristic.** The current algorithm (SAD §2.5.6) is explicitly non-optimal by design, and that's fine at the current scale, especially with tag filtering narrowing the pool first. Worth revisiting only if the recipe pool grows much larger and users start noticing the greedy choice leaving obvious savings on the table. Not worth the complexity pre-emptively.

### Recipe content & richness

- **Recipe images.** Purely visual, but meal-planning apps live and die by whether the food looks appealing. Would need either sourced/licensed images or an explicit "no images, text-only by design" decision; worth deciding deliberately rather than leaving unaddressed.
- **Fuller nutrition data** (protein/carbs/fat, not just calories) for anyone tracking macros. Same caveat as existing calorie data: would be estimated, not measured, unless a real nutrition API/database gets involved.
- **Verified dietary claims** (vegan, gluten-free, nut-free) as opposed to today's "Plant-Based" bucket, which only checks for the absence of specific meat/fish ingredient keys and isn't a vetted claim. Would need an actual review pass per recipe before it could be trusted, not just a tag.

### UX polish

- **"Surprise me" single-recipe button**, independent of the budget/mealCount flow, for browsing the recipe set rather than planning a week.
- **History of generated (not just explicitly saved) plans**, so a good result isn't lost just because you forgot to hit Save before closing the tab. Would need to be capped and pruned (e.g. last 10) to avoid unbounded `localStorage` growth.
- **Partial regenerate.** "Keep 3 of these 5, reroll the rest" instead of the current all-or-nothing Generate button. Would reuse most of the existing `generatePlan` machinery by seeding `selected` with the kept recipes before the greedy loop runs.
- **Accessibility pass.** Keyboard navigation through tag chips and saved-menu actions, ARIA labeling, visible focus states. Nothing here is currently broken, but nothing has been deliberately checked either.

### Dev / data tooling

- **Turn the ad hoc validation script into something checked into the repo**, and ideally into a CI gate (a plain GitHub Action running `node validate-data.js` on push, since the project already has no build step to hook into). This directly closes the "no input validation" gap called out in SAD §2.10. Every content batch so far has been checked manually, off-repo, by whoever happened to be adding content that session.
