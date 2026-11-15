# Tally and Thyme — Roadmap: Variety, Plan Goals, Pantry, Full-Day Planning, Nutrition

**Status:** Phases 1–7 done (October 2026); Phase 8 in progress; Phase 9 proposed (November 2026)
**Last updated:** 15 November 2026

## How to use this document

This is the committed plan for the next round of work, in build order. It differs from `Tally-and-Thyme-Future-Ideas.md`, which is an unprioritized backlog: everything here has been decided and is meant to be built, phase by phase. When a phase ships, update `Tally-and-Thyme-SAD.md` to describe the new present state, tick the phase off here, and remove any overlapping entries from the Future Ideas doc.

Each phase lists its goal, the concrete changes (data, algorithm, UI), and what "done" means.

---

## 0. Decisions already made

These were settled while planning and should not be re-litigated during the build:

| Topic | Decision |
|---|---|
| Similar recipes | Group near-identical recipes into **variation groups**. Exact duplicates from different countries: keep one, and replace the other with a genuinely different dish from that country. |
| Group strictness | **Soft by default:** a second recipe from the same group is allowed but heavily penalized. A setting in the app switches to **strict** (never two from one group in a plan). |
| Breakfast / lunch / snack content | Both **full recipes** and **simple items** (no cooking steps, e.g. yogurt with fruit, a cheese sandwich) are allowed. |
| Leftovers | **Not modelled in the app at all.** Every slot that's turned on gets a real recipe or item. Eating leftovers instead of a planned meal is something the user does in real life, not something the app plans. |
| Meal times | **No times.** Plans only say which slot (breakfast, lunch, dinner, snack). The export sends `time: null`. |
| Pricing | Whole-pack pricing at Dutch supermarket prices stays at the center of every mode. That's what sets this app apart from other meal planners. |

---

## 1. Findings that motivated this plan

### 1.1 Why similar meals cluster

The generator (`generatePlan()` in `app.js`) scores each candidate by **marginal cost**, i.e. how much the plan's total goes up if this recipe is added. Once one tortilla recipe has bought an 8-pack of wraps and a can of black beans, every other tortilla-and-bean recipe becomes almost free to add, so it wins. The reuse logic itself creates the clusters. Fixing this needs both data (knowing which recipes are "the same kind of meal") and an algorithm change (a variety penalty that pushes back against cheap-but-repetitive picks).

### 1.2 Measured similarity in the current data (264 recipes, 248 ingredients)

Measured with ingredient overlap (Jaccard similarity), ignoring staples such as garlic, onion and oil:

- **60 recipe pairs** share at least 50% of their ingredients.
- **17 recipes** use tortillas or black beans.
- Examples:
  - Bratwurst with Sauerkraut & Mash ↔ Estonian Sausage with Mash & Sauerkraut: **100%** (a true duplicate)
  - Butter Chicken with Rice ↔ Chicken Tikka Masala: 88%
  - Lamb Koftas with Tahini Sauce ↔ Khorovats: 86%
  - Chicken & Rice Bowl ↔ Chicken Stir Fry: 80%
  - Several West/Central African peanut-and-greens stews and okra-fish stews, at 56–75%
- **Ingredient overlap alone misses dish-type similarity.** Black Bean Tacos ↔ Bean & Cheese Quesadillas only score 60%, yet on a menu they feel like the same meal. By name there are also 26 soups and 11 curries.

Conclusion: comparing ingredients is a good way to *find* candidate groups, but the groups and dish types themselves need a human review pass.

### 1.3 State of the planner and export

`plan.html` / `planner.js` already support `breakfast`, `lunch`, `dinner` and `snack` slots, and the ItGetsBetter export format carries them. However:

- "Fill" only fills **dinners**.
- It forces a **time** on every entry.
- There is almost no breakfast or lunch content: no breakfast recipes, and only 7 recipes tagged `lunchbox`.

---

## 2. Phase 1 — Variety

**Status: done (30 October 2026).** 37 groups over 108 recipes; Estonian Sausage, Eritrean Shiro Wat and Canadian Mac and Cheese replaced by Hakklihakaste, Zigni and Tourtière. Measured over 400 plans (€45, 5 dinners): plans with 2+ tortilla/bean meals went from 61% to 3.5%, plans repeating a group from 76% to 1.8% (0% in strict mode), at about €1–2.50 more per plan. Details in the SAD, §2.4.2 and §2.5.6.

**Goal:** a generated plan never feels repetitive, even when repetition would be cheapest.

### 2.1 Data (`data.js`)

New optional fields per recipe:

```js
{
  group:   "tortilla-beans",   // variation group id; recipes sharing it are variations of one meal
  format:  "wrap",             // dish type: wrap | soup | curry | stew | rice-bowl | pasta | bake | salad | skillet | dumpling | grill | sandwich | ...
  protein: "beans",            // main protein: chicken | beef | pork | fish | egg | beans | lentils | tofu | cheese | none | ...
  carb:    "tortilla",         // carrier: rice | pasta | potato | bread | tortilla | noodles | grain | none | ...
}
```

- `protein` can start from the existing `PROTEIN_INGREDIENT_MAP` derivation in `app.js` and then be corrected by hand.
- **Merge exact duplicates** (first case: Bratwurst / Estonian Sausage). Remove the redundant recipe, and if it had a distinct name or cuisine worth keeping, mention it in the remaining recipe's description or tags.
- **Review step:** before the generator changes, produce a list of the proposed groups for the user to approve.

### 2.2 Algorithm (`app.js`)

- Add a **variety penalty** to candidate scoring, in euros so it combines directly with marginal cost:
  - same `group` as an already-selected recipe → large penalty (soft mode), or the candidate is excluded entirely (strict mode)
  - same `format` → medium penalty, growing with each repeat
  - same `protein` / same `carb` → small penalty each
- The exact penalty sizes get tuned by generating many plans and checking (a) how often a group repeats and (b) how much the average plan cost goes up.

### 2.3 UI

- **Recipe popup:** a "Variations" line listing the other recipes in the same group, each clickable to swap.
- **Settings panel** (new, saved to `localStorage`): first setting is *Variation groups: Soft / Strict*. Later phases add their defaults here too.

### 2.4 Tooling

- `tools/similarity.js` (Node, run manually): lists recipe pairs above an overlap threshold and points out recipes with no `group` / `format`. This is the first step toward the "checked-in validation script" item in Future Ideas.

**Done when:** 50 generated plans with default settings contain no repeated group, and no format more than twice in a 5-dinner plan, unless filters leave no alternative; strict mode never repeats a group; the user has approved the groups.

---

## 3. Phase 2 — Plan goals

**Status: done (30 October 2026).** Four presets (Use up packs, Cheapest, Variety, Quick) plus Advanced sliders, and lock & reroll. Added a fourth scoring term not in the original plan: **leftover**, the value left in opened packs that won't keep (shown as "Left in packs" under each plan), so "Use up packs" and "Cheapest" mean different things. Measured over 300 plans (€45, 5 dinners): the default spends €29.18 with €4.50 left in packs, vs €32.45 / €6.81 with Phase 1 scoring; Cheapest €27.01; Quick 21 vs 29 min per dinner; Variety max 1.05 dinners per dish type. Details in the SAD, §2.5.6, §2.6.4 and §2.6.5.

**Goal:** the user picks what the plan should optimize for, instead of one hard-coded behavior.

### 3.1 Algorithm

Refactor candidate scoring into one function with weights:

```
score = w_cost      × marginal cost
      + w_variety   × variety penalty        (Phase 1)
      − w_pantry    × value of pantry items used   (Phase 3)
      − w_nutrition × nutrient gaps filled         (Phase 5)
      + w_time      × prep-time / effort cost
```

The existing temperature-based weighted-random pick and the two-phase budget-reserve logic stay; they just consume this score instead of raw marginal cost.

### 3.2 Presets

| Preset | Emphasis |
|---|---|
| Use up packs (default, today's behavior) | marginal cost with reuse, normal variety |
| Cheapest | lowest total cost, weaker variety |
| Variety | strong variety penalty, light cost weight |
| Use what I have | pantry weight high (available after Phase 3) |
| Balanced nutrition | nutrition weight high (available after Phase 5) |
| Quick | low prep time and effort |

An "Advanced" section exposes the raw weights as sliders. A preset that depends on a phase not yet built stays hidden until then.

### 3.3 Lock and reroll

Each meal card gets a lock toggle. Generating again keeps locked meals and fills the rest around them, with reuse scoring including the locked meals. (This combines "Lock a recipe" and "Partial regenerate" from Future Ideas.)

**Done when:** each visible preset produces measurably different plans (cost, variety, prep time), and locked meals survive regeneration.

---

## 4. Phase 3 — Pantry ("what I already have")

**Status: done (30 October 2026).** Pantry panel (always have / unopened packs / some left, plus "use soon"), pantry-aware costing and ledger, a "Use what I have" plan goal with its own slider, and "Cooked it" in the recipe popup. Simulated with a small pantry (use-soon chicken and spinach, coconut milk, eggs, rice), plans used the chicken and spinach in ~100% of cases. Not built: automatically adding a plan's shopping to the pantry after buying. Details in the SAD, §2.6.6.

**Goal:** the app knows what's in the cupboard and can plan around it.

### 4.1 Data and state

- Pantry stored in `localStorage`: `{ [ingredientKey]: { state: "staple" | "full" | "partial", amount?: number, useSoon?: boolean } }`
  - **staple**: always on hand (salt, oil, rice); always free, never on the shopping list.
  - **full**: one unopened pack.
  - **partial**: a specific amount left, in the ingredient's unit.
  - **useSoon**: flag for things that should be used up first.

### 4.2 Algorithm

- `planCost()` subtracts pantry amounts before rounding up to packs, so owned stock is free up to what's there.
- With **Use what I have** on (preset or toggle), recipes using pantry items, especially `useSoon` ones, get a bonus.

### 4.3 UI

- Pantry screen: searchable ingredient list with the three states, an amount field for partial, and a "use soon" flag.
- Shopping list / ledger: shows "already have" for covered items and only counts what still needs buying.
- Optional "I cooked this" action subtracts the recipe's amounts from the pantry. This is the first step toward multi-week pantry tracking.

**Done when:** marking ingredients as owned lowers plan cost correctly, they drop off the shopping list, and "use what I have" visibly favors them.

---

## 5. Phase 4 — Plan the whole day and export it

**Status: done (30 October 2026).** 13 new ingredients (AH prices, with pack-count estimates marked), 32 new breakfasts, lunches, snacks and simple items, and 19 existing dinners also marked as lunch or breakfast: 15 breakfast, 30 lunch and 9 snack options. Planning logic moved into a shared `planning.js`; the generator now fills any mix of slots in one pass (`generateSlots`) and never repeats a recipe on the same day. The week planner has meals-per-day (with per-day overrides), fixed meals, a range budget, one combined shopping list and no times; the export's `time` is always `null`. Fewer new recipes than the 15–20 per slot planned for breakfast; snacks are simple items only. Same session: the dinner page's goal, filters, pantry and settings were redesigned into one tabbed "Plan options" card. Details in the SAD, §2.4.2, §2.5.6, §2.8 and §2.13.

**Goal:** generate a full planning grid (breakfast, lunch, dinner, snacks) and export it to ItGetsBetter.

### 5.1 Content

- New recipe field `meals: ["breakfast"] | ["lunch", "dinner"] | ...`. Existing recipes get `["dinner"]`; the 7 `lunchbox` ones also get `"lunch"`.
- New content type **simple item**: ingredients and amounts, no cooking steps (e.g. "Yogurt with banana & granola", "Cheese sandwich (2 slices)", "Apple"). Priced through the same pack logic, so a breakfast's yogurt and a dinner sauce share one tub. Stored in the same `RECIPES` array with `kind: "item"`, or in a separate `ITEMS` array; decide when building.
- Target content: about **15–20 breakfasts**, **15–20 lunches**, and a set of simple snack items. The same sourced-price standards apply to any new ingredients.

### 5.2 Planner (`plan.html` / `planner.js`)

- **Plan setup:** date range plus slot checkboxes (breakfast / lunch / dinner / snack), applied as a default pattern to every day and adjustable per day.
- **Fixed meals:** pin an item to a slot on chosen days (e.g. "oatmeal every weekday breakfast"). Fixed meals take part in pack-reuse scoring.
- **Generate** fills every enabled slot using the Phase 1–3 scoring, with each slot drawn only from content whose `meals` includes it. Variety is checked within each slot type (no three identical lunches) and across the plan.
- **Remove times:** drop the time inputs and the "Dinner time" field; entries carry only `date`, `slot`, `portions`, `recipeId`.
- **No leftovers:** every enabled slot gets real content.

### 5.3 Export

- The format stays the same (`itgetsbetter-meal-plan`, version 1). Changes:
  - `time` is always `null`.
  - Simple items export as recipes with `steps: []` and `prep_minutes: null` or a small value.
  - Plan entries sort by date, then slot order (breakfast, lunch, dinner, snack).

**Done when:** one press produces a full week with every enabled slot filled, prices it as one combined shopping list, and the export imports cleanly into ItGetsBetter.

---

## 6. Phase 5 — Nutrition and a complete-diet mode

**Status: done (30 October 2026).** NEVO 2025/9.0 mapped for 248 of 261 ingredients (13 small spices without a NEVO food), `tools/build-nutrition.js` → `nutrition.js`, computed calories and nutrition per serving, a Balanced nutrition goal (average coverage 76% → 85% on full weeks, about €8 more per week), nutrition in the recipe popup and per plan on both pages, NEVO data in the export. Differences from the plan: EU reference intakes (food-label values) instead of a configurable Gezondheidsraad profile, and no per-person profile yet. The calorie check also found and fixed five recipes with flour amounts in grams entered as tablespoons, and one with 375 ml of unused frying oil. Added in the same round at the user's request: whole-day planning on the main page (meal checkboxes, days), meal-type labels and filter, an optional ItGetsBetter export on the main page, a "Not for a month" button in the planner, and a 30-day (was 14) cooldown shared by both pages. Details in the SAD, §2.4.5, §2.5.9 and §2.13.

**Goal:** real nutrient data per ingredient, and a plan mode that covers daily needs.

### 6.1 Data source

- **Preferred: NEVO** (RIVM, Dutch food composition database), version 2025/9.0: 2,328 foods, about 130 nutrients including vitamins and minerals, per 100 g edible part. It matches Dutch products.
  - **Terms of use (checked 30 Oct 2026, [conditions PDF](https://www.rivm.nl/sites/default/files/2025-11/Conditions-of-use-NEVO-online-2025-dataset.pdf)):** requesting the dataset counts as agreeing to them. They allow our use, with these rules:
    - **Values unchanged:** NEVO values may not be modified. Our own values for ingredients NEVO lacks are allowed, but must be clearly marked as additions and say which ingredients they apply to.
    - **Reference required:** any nutrition output must state *"Based on data from NEVO online version 2025/9.0, RIVM, Bilthoven"* (or *"… and other data sources"* once we add our own values). Put it in the app footer and recipe popup, and in the export's `source`.
    - **No charging:** users may not be charged for the use of the data. Fine while the app is free; if it ever becomes paid or gets a subscription, ask RIVM first (nevo@rivm.nl).
    - **Updates:** RIVM asks users to switch to new NEVO versions when released (announced in the Dutch "RIVM Nieuwsbrief Voeding").
  - The raw dataset lives locally in `sources/nevo-2025/`, which `.gitignore` excludes; commit only the generated `nutrition.js` subset. Anyone else working on this needs to download NEVO themselves (accepting the terms) and place it there.
- **Fallback: USDA FoodData Central** (public domain) for any ingredient NEVO doesn't cover.

### 6.2 Data work

- Per ingredient in `ING`: `nutrition: { source: "NEVO", code: <id> }` plus `gramsPerUnit` for count units (clove, can, onion, egg, wrap, slice, ...).
- A small build-free script turns the source dataset into a compact `nutrition.js` holding only the nutrients in use, so the app doesn't ship the full dataset.
- Recipe nutrition is computed from ingredients and replaces the hand-estimated `calories`. The export's `nutrition_per_portion` fields (protein, carbs, fat, fiber, sugar, salt) get filled in.

### 6.3 Health mode

- Daily reference values from the Dutch Health Council (Gezondheidsraad) for an adult; the per-person profile is configurable in Settings.
- **Balanced nutrition** preset scores candidates by how much they close the plan's remaining nutrient gaps across the week.
- Planner shows per-day and per-week coverage bars per nutrient.
- Keep the existing disclaimer: planning aid, not medical advice.
- This only makes sense once breakfasts and lunches exist (Phase 4); dinners alone can't cover daily needs.

**Done when:** every ingredient has nutrition data or is explicitly marked as missing, recipe nutrition is computed rather than hand-entered, and the health preset measurably raises weekly nutrient coverage compared with the default.

---

## 6b. Phase 6 — One page instead of two

**Status: done (30 October 2026).** One page with dates, per-day meals, fixed meals (now a tab), compact meal rows with Lock / Swap / Not for a month / Remove, hand picking from the popup, a saved plan that survives reloads, menus that load onto any start date, and an optional export. The old planner's saved week, budget, calorie target and meal choice carried over in testing; `plan.html` redirects to the main page and `planner.js` is gone. Details in the SAD, §2.13.

**Goal:** one page where you generate, adjust, check and export a plan, with every feature in one place. Today the main page and the week planner both generate plans, each with features the other lacks:

| | Main page (`index.html`) | Week planner (`plan.html`) |
|---|---|---|
| Generate dinners / full days | yes | yes |
| Goal, strict/soft, pantry | yes | uses the main page's |
| Filters, favorites | yes | no |
| Recipe popup (variations, mark eaten, cooked it, nutrition) | yes | no |
| Lock meals and reroll | yes | no (only fixed meals) |
| Real dates, per-day meal choice, fixed meals | no (Day 1, Day 2…) | yes |
| Edit a meal by hand, portions, add/remove | no | yes |
| Plan survives a reload | no | yes |
| Saved menus | yes | can load them |
| Export | optional drawer | yes |

### 6b.1 The merged page

Everything lives on `index.html`; `plan.html` becomes a redirect to it (so bookmarks and installed apps keep working) and `planner.js` is removed.

- **Top controls:** date range (From / To, with "This week" and "Next week") instead of the Days slider, the budget, and the Meals checkboxes. Generate fills every enabled meal of every day in the range.
- **Plan options card** (tabs): Goal · Filters · Pantry · **Fixed meals** (moved from the planner) · Settings (adds the daily kcal target).
- **The plan, per date:** one card per day with its date, kcal and nutrient figure, and chips for which meals Generate fills that day. Each meal is a compact row: meal type, recipe name (opens the popup), portions, kcal, and actions **Lock · Swap · Not for a month · Remove**. "+ Add meal" per day. Ingredients move into the popup to keep a full week readable; the shopping list shows everything you need to buy anyway.
  - **Swap** picks another option for that meal (respecting filters and the cooldown); the popup's Variations list still offers "Swap in".
  - Changing a recipe by hand uses a searchable picker instead of the planner's long dropdown of every recipe.
- **Beside or below the plan:** shopping list, the totals row (meals, spent, budget left, left in packs), nutrition drawer, then **Save menu** and **Export for ItGetsBetter**.
- **Saved menus** keep the day-by-day shape (day 1, day 2…) so they can be loaded onto any date range. Recently eaten stays as it is.

### 6b.2 State

- The plan is stored like the planner's entries today (`{ date, slot, portions, recipeId, locked }`), so it **survives a reload**. Locks become part of each entry.
- **Migration:** the planner's saved week (`tallyAndThymeWeekPlan`: entries, pattern, per-day choices, fixed meals, kcal target, budget) is read as the plan on first load, so nothing planned there is lost. Saved menus and the old "current plan" keep loading.
- One generator path: requests per `(date, slot)` through `generateSlots`, fixed meals and locked meals as locked picks, filters per meal with the existing fallback note.

### 6b.3 Done when

- Every row in the table above says "yes" for the one page.
- A plan made before the merge (in either page) is still there afterwards.
- Generate, lock, swap, add/remove, portions, not-for-a-month, save/load, export and the popup all work on a full week, on desktop and phone width, with no console errors.
- The SAD describes one page; old planner sections are folded into it.

### 6b.4 Decisions (30 October 2026)

1. **Meal rows:** compact rows; ingredients and nutrition in the recipe popup.
2. **Starting range:** "This week" (Monday–Sunday) on a fresh start, then whatever was used last.
3. **Shopping list:** beside the week on desktop, below it on phones.

---

## 6c. Phase 7 — Content, household size, personal targets, upkeep

**Status:** done (30 October 2026). Chosen from the options after Phase 6; automatic pantry tracking was ruled out (not everything cooked goes through the app) and an in-store shopping list is low priority.

Build order: automatic checks first, so new content is checked as it's added.

1. **Automatic data checks (CI).** `tools/check-data.js`: every ingredient reference exists, no duplicate ids, every recipe has variety fields and at least one meal type, every ingredient has a nutrition mapping, suspicious amounts (like flour in grams entered as tablespoons) and calories far off the old estimate are flagged. A GitHub Action runs it and `tools/similarity.js` on every push and pull request.
2. **Price refresh tool.** `tools/price-age.js`: lists ingredients by when their price line last changed (from git history), most-used first, so a periodic re-check against AH can start with what matters. Shown as a warning in CI, never a failure.
3. **Household size.** Choose how many servings to cook (1–8; recipes are written for 3). Amounts, shopping and packs scale; nutrition stays per serving; the export carries the chosen servings and scaled amounts.
4. **Personal nutrition targets.** A profile in Settings (sex, age group, activity, optional weight) sets daily energy and nutrient targets from the Dutch Health Council's reference values (2018, based on EFSA's), with energy from the Henry BMR equations × activity level. "Average adult" (the EU label values) stays the default, and a daily calorie target overrides the estimated energy.
5. **More breakfast, lunch and snack content.** Added 13 breakfasts, 10 lunches and 15 snacks (38 entries; Spanish tortilla and the potato & egg skillet also became breakfasts), with 10 new AH-priced ingredients (muesli, oranges, pears, kiwis, mandarins, grapes, crispbread, dark chocolate, popcorn kernels, split peas for snert), all mapped to NEVO. New groups: muesli, breakfast wraps, pancakes, chicken wraps, sweet dairy and nuts.

---

## 6d. Phase 8 — Clear buttons, backups, seasons, nutrition hints, recipes from every country

**Status:** in progress (started 30 October 2026). Chosen from the options after Phase 7. Done: 6d.1–6d.4; 6d.5 batch 1 (Benelux and Western Europe). Next: batch 2, Northern Europe.

Build order: the small, self-contained pieces first; seasonal data before the big content push, so new recipes get season data as they're written.

### 6d.1 Every icon button explains itself

Every button that shows only an icon (×, ☆, lock, swap, "not for a month", remove, the pantry and fixed-meal controls, close buttons) gets a `title` (the hover text) and an `aria-label` (for screen readers) saying what it does, e.g. "Lock this meal: Generate keeps it". A browser check lists every visible button without text and fails if one has no `title`. Rule for later: no icon-only button without both.

### 6d.2 Backup and move between devices

One file format for everything: the ItGetsBetter meal-plan file (`format: "itgetsbetter-meal-plan"`, version 1). ItGetsBetter's importer (`src/lib/mealPlanImport.ts`) only reads the fields it knows, so extra data doesn't break it.

- **Export for ItGetsBetter** stays as it is: the plan and its recipes.
- **Back up everything** (new, Settings tab, under "Your data") writes the same file plus a `tally_and_thyme` section: `{ version: 1, plan` (the week state: entries with locks, range, meals per day, per-day exceptions, fixed meals, budget, calorie target)`, settings, pantry, favorites, saved_menus, eaten }`. ItGetsBetter can still import it as a plan.
- **Import…** reads either kind of file. It shows what's in it ("28 meals, 12 pantry items, 4 saved menus, 9 favorites") with a checkbox per part and replaces the checked parts. A plain ItGetsBetter file only offers the plan. Recipes the app doesn't know (ids not in `data.js`) are skipped and counted in the summary.
- **Saved menus use the same format.** Each saved menu is stored as the plan part of an ItGetsBetter file (`range`, `plan` rows with date, slot, portions, recipe_id) plus its name, budget and when it was saved; loading one shifts the dates to the chosen start date. Old saved menus (a list of dinner recipe ids) are converted on first load: dinners on consecutive days. Each saved menu gets its own "Export" too.

### 6d.3 Seasonal produce

- **Data:** `SEASON` in `data.js` maps fresh vegetables, fruit and herbs to the months they're in season in the Netherlands (grown outdoors or in unheated greenhouses, plus stored produce like apples, carrots, onions and potatoes in winter), based on the Milieu Centraal groente- en fruitkalender. Imported produce with no Dutch season (bananas, avocados, limes) isn't listed and counts as neutral. `tools/check-data.js` checks keys and months.
- **Planning:** always on, a gentle lean. A recipe gets a small bonus for the share of its fresh produce (by cost) that's in season in the month of the meal's date. Out-of-season produce is never blocked. The bonus is tuned by simulation so it shifts a choice between similar recipes, not cost or variety.
- **UI:** "In season" mark on a recipe in the popup (and which ingredients are in season this month); the week shows how many meals are mostly seasonal.

### 6d.4 Nutrition hints

Below the plan's nutrition bars, up to three hints for what the plan is short on:

- Nutrients under about 70% of target for the plan's meals, worst first. Vitamin D is left out of the hints when only food can't reach it, and mentioned once in a note ("hard to get from food; the Health Council advises a supplement for some groups").
- For each hint, the single best swap: try every unlocked meal against the other recipes for that meal (same rules as Swap: never twice on one day, groups, filters, repeats setting, budget) and pick the one that closes the most of the gap for the least extra money. "Low on iron (62%). Swapping Thursday's dinner for Lentil Dal brings it to 81% for +€1.10." with an **Apply** button.
- Hints follow the active targets (average adult or your own profile). Nothing is shown when every nutrient is above the threshold.

### 6d.5 Recipes from every country, for every meal

Today: 268 dinners covering most countries, but breakfasts, lunches and snacks (30 / 46 / 25) are mostly Dutch or generic.

- **Goal:** for every country, a real local breakfast and a lunch or snack, where such a tradition exists; two where they're clearly different dishes. Countries that share a dish (a Levantine breakfast, a Nordic open sandwich) share one recipe tagged with each cuisine instead of near-copies. About 300+ new recipes in total.
- **Batches by region**, one per session, about 30–40 recipes each, in this order: Benelux and Western Europe; Northern Europe; Southern Europe; Central and Eastern Europe; Middle East and North Africa; West Africa; Central, East and Southern Africa; South Asia; East Asia; Southeast Asia; Central Asia and the Caucasus; Caribbean (with Suriname); Latin America; North America and the Pacific.
- **Batch 1 (done, 30 October 2026): Benelux and Western Europe**, 30 recipes. Netherlands: broodje kroket, poffertjes, huzarensalade, krentenbol with cheese, broodje gezond. Belgium: pistolets with speculoos, tomate-crevettes. Luxembourg: gromperekichelcher, bouneschlupp. France: tartines, jambon-beurre, salade niçoise, crêpes au sucre. Germany: Brötchen, Bauernfrühstück, Frikadellen with potato salad. Austria: Kaiserschmarrn, Frittatensuppe, Liptauer. Switzerland: Älplermagronen. Liechtenstein: Ribel. Monaco (new cuisine tag): socca, barbagiuan. UK: full English, beans on toast, ploughman's lunch, Scottish porridge, Welsh rarebit. Ireland: boxty, smoked salmon on brown bread. 9 new ingredients (bake-off rolls, oven croquettes, krentenbollen, gherkins, speculoos spread, ricotta, baked beans, cheddar, smoked salmon). New groups: filled rolls, potato pancakes; pancakes extended.
- **Same standard as before:** authentic dish, cooked from ingredients sold at AH or a toko (new ingredients priced and marked when estimated), 3 servings, NEVO mapping for every new ingredient, `meals`, `format`/`protein`/`carb`, groups for variations, season data for new produce. Each batch passes `tools/check-data.js` and `tools/similarity.js` and is tried in a full-day plan in the browser before the next one.

### 6d.6 Decisions (30 October 2026)

- Recipes: every country, in regional batches (rather than a deeper top-40 or Europe only).
- Export: one file format; "Export for ItGetsBetter" and "Back up everything" stay separate buttons.
- Seasons: a gentle lean that's always on (not a plan goal or a setting).

---

## 6e. Phase 9 — Ingredients and products, a health score, spices

**Status:** in progress (15 November 2026); decisions in 6e.5. Done: 6e.1 (ingredient/product split: plans, costs and exports identical over 288 test scenarios), 6e.2 (health score), 6e.3 (spices). Next: 6d.5, the regional recipe batches from batch 2. Comes before the remaining recipe batches of 6d.5, so new recipes are written with products, health scores and spices from the start.

Measured in the current data (364 recipes, 280 ingredients):
- Every ingredient is also its one product: `ING.chicken` is both "chicken thighs" and "~600 g pack, €5.99". Two pack sizes of the same thing can't exist.
- Salt and black pepper aren't ingredients at all ("pantry basics are assumed on hand"). Of 321 cooked recipes, 130 use no spice ingredient and 99 use one; 84 mention salt, pepper or spices in their steps without listing them.
- Health is a yes/no tag: 127 recipes "healthy", 22 "indulgent", the rest nothing.

### 6e.1 Ingredients and products (data model, no visible change yet) — done 15 November 2026

As built: `ING` kept its name and now holds only `name` and `unit`; `PRODUCTS` is a list of `{ id, ingredient, label, size, price, checked, estimate?, store? }`. The old `// estimate` comments became `estimate` fields and each product's `checked` date came from git blame, so `price-age.js` now reads dates instead of git history. Every ingredient has one product for now; adding a second pack size is a data change only.

Split `ING` into two lists:

- **`INGREDIENTS`**: what a recipe uses. Name, the unit recipes measure it in, grams per unit, NEVO mapping, **health score**, season months, keeps long. Example: `chickenbreast`, measured in g.
- **`PRODUCTS`**: what you buy. Each product belongs to one ingredient and has a label, a size (in that ingredient's unit), a price, optionally a store, whether the price is an estimate, and when it was last checked. Example: chicken breast 400 g €4.29 and chicken breast 700 g €6.99, both products of `chickenbreast`.

Costing picks, per ingredient, the cheapest mix of its products that covers what the plan needs (needing 900 g: 700 + 400 g, or 2 × 700 g, whichever is cheaper; ties go to less left over). With 1–4 products per ingredient this is a small search, cached per amount. The shopping list then lists products ("1 × chicken breast 700 g, 1 × chicken breast 400 g").

Migration: every current `ING` entry becomes one ingredient plus one product with the same key, so no recipe changes. The pantry stays by ingredient (amounts, not packs). `check-data.js` checks that every ingredient has at least one product and every product a real ingredient. The export's shopping list lists products and their ingredient; `price-age.js` works per product. This also makes a second store (Jumbo, Lidl) a data addition later, not a redesign.

### 6e.2 The health score: what each number means — done 15 November 2026

As built: `ING_HEALTH` in `data.js` (a score, or `[score, "why"]` where it differs from the draft; 103 of 280 do), drafted by `tools/health-draft.js` and checked by `check-data.js`. Two changes from the plan below: the micronutrient-density lift was dropped (per 100 kcal it favours watery vegetables like cucumber over legumes and fish, so it made 5s random); instead Nutri-Score A splits into 5 (score −6 or lower) and 4, and refined starch is capped at 3. Liquid stock, wine and beer score a neutral 3: they're mostly water by weight, and stock's salt already counts through the salt rule. Recipe scores: 1 treat, 23 in moderation, 224 fine, 110 very healthy, 6 superfood; targets hit (kapsalon 2.3, white pasta dishes about 3, dal tadka 4.1). The "Healthier" goal uses health weight 4 (7 dinners: average 3.2 → 3.65 at about the same cost). Day and plan averages are weighted by calories.

A score from 1 to 5 for every **ingredient**, and from it for every **recipe**, meal and day.

| Score | Label | What it means | Typical ingredients |
|---|---|---|---|
| **5** | Superfood | Whole, unprocessed and packed with nutrients for its calories: fibre, vitamins, minerals, protein or healthy fats, with hardly any salt, sugar or saturated fat. | Spinach, kale, broccoli, lentils, beans, chickpeas, oily fish (salmon, mackerel), berries, unsalted nuts and seeds |
| **4** | Very healthy | Whole or lightly processed, good nutrients, few downsides. Everyday foods you can eat freely. | Most vegetables and fruit, oats, brown rice, wholemeal bread, eggs, chicken breast, white fish, tofu, plain yogurt, canned tomatoes, olive oil |
| **3** | Fine | Refined or plainer staples: fine in normal portions, not much extra goodness. | White rice, pasta, white bread, potatoes, lean mince, milk, tortillas, most sauces without much sugar |
| **2** | In moderation | Clearly high in saturated fat, salt or sugar, or processed, but with some nutritional value. | Cheese, butter, cream, coconut milk, sausages, bacon, stock cubes, soy sauce, sweetened yogurt, white sugar |
| **1** | Treat | Greasy, calorie-heavy and nutrient-poor; usually ultra-processed or deep-fried. | Deep-fry croquettes, crisps, sweets, chocolate and speculoos spread, mayonnaise, frying fat, soft drinks, biscuits |

**How an ingredient gets its score:** a draft computed from its NEVO values per 100 g with the Nutri-Score (2023 version) points: energy, saturated fat, sugars and salt count against; fibre, protein and the fruit/vegetable/legume share count for. Nutri-Score A–E maps to 5–1. Two adjustments: ultra-processed foods lose a point, and high micronutrient density (vitamins and minerals per 100 kcal) can lift a whole food to 5. Then every draft is reviewed by hand; a score that differs from the draft keeps a one-line reason ("olive oil: 4, healthy fats despite the calories"). Ingredients without NEVO data are scored by hand. Spices and herbs get a score, but in a recipe they weigh almost nothing.

**How a recipe gets its score:** the average of its ingredients' scores, each weighted half by its share of the recipe's grams and half by its share of the calories. Grams alone would let a salad's oil disappear; calories alone would let the oil drown out the vegetables. More than 2.5 g salt per serving costs half a point. Rounded to a whole number for the badge; the exact value is kept for sorting and the export. Targets the tuning has to hit: fries with mayonnaise about 1–2, white pasta with tomato sauce about 3, lentil and spinach curry about 4–5.

**Where it shows:** a 1–5 badge on every meal row and in the recipe popup (with the "why": its best and worst ingredients), the average for each day and the whole plan, a "Health score" filter, optionally a plan-goal weight, and in the export: per ingredient, per recipe, per plan row, per day and for the plan (rule in §7).

### 6e.3 Spices: salt, pepper and the rest — done 15 November 2026

As built: 13 new ingredients (salt, ground black pepper, paprika, cayenne, ground turmeric, ground ginger, garlic powder, cumin seeds, mustard seeds, fennel seeds, caraway, bay leaves, dried rosemary) with AH or Verstegen-at-AH jars (3 prices estimated from a per-kg price or ah.be), NEVO where it exists (6 of 13) and health scores. All 321 cooked recipes went through in 10 batches: 212 now list salt and 199 black pepper, plus the dish's own spices (cumin, bay leaves, paprika, nutmeg, caraway in goulash and Liptauer, mustard and fennel seeds in Sri Lankan curry), with the amounts in the steps. Salt was kept modest and left out where the dish is already salty (feta, ham, soy sauce), so recipes over the 2.5 g salt limit went from 42 to 43 and the health distribution barely moved. `check-data.js` now fails a cooked recipe without salt or 0.5 g salt per serving from its ingredients, unless `noSalt: true` (7: sweet oats, crêpes, boiled eggs). The pass also fixed two old data bugs: soy sauce and ketjap amounts entered as tablespoons in an ml unit (17 recipes, e.g. 2 ml soy in kung pao), and sour cream as 1 g in 8 Eastern European recipes (now a 125 g tub). Spice rack: 16 chips at the top of the Pantry tab (`SPICE_RACK`); 7 dinners cost about €49 with an empty pantry and €42 with the rack ticked. `similarity.js` now ignores salt and pepper. Spoon amounts show as fractions ("¾ tsp"), small tbsp amounts as tsp.


1. New ingredients and products: salt, ground black pepper, and the common dried spices still missing (for example ground ginger, chili powder, mustard seed, fennel seed, bay leaves, dried rosemary, caraway), each with a real AH jar, NEVO mapping where it exists, and a health score.
2. **Spice pass over all 321 cooked recipes**, in batches: add the salt, pepper, spices and herbs the authentic dish uses, in tsp or pinches, starting with the 84 whose steps already mention them and the 130 with none. Steps get the amounts too ("1 tsp cumin"). Simple items (fruit, yogurt) are left alone.
3. **Cost: a full jar, like any product, unless it's in the pantry.** Spices you have (pantry "always have" or "some left") cost nothing; a spice you don't have means buying the jar. So plans for someone with no spices listed would lean away from spiced dishes, the Pantry gets a **"Spice rack"** shortcut: one click marks the common spices (salt, pepper, and the most-used dried spices) as always have, and each can be unticked. The shopping list shows bought jars as normal rows, kept long, so their leftover never counts as waste.

Each batch passes `check-data.js` and `similarity.js`. `check-data.js` also gets a check that every cooked recipe lists salt or a salty ingredient, unless marked as not needing it.

### 6e.4 Order

1. 6e.1 ingredient/product split (migration only; plans and prices must come out identical).
2. 6e.2 health scores for all 280 ingredients (draft computed, then reviewed in groups), recipe score, UI, filter, export.
3. 6e.3 spice ingredients, then the spice pass in batches.
4. Then back to the regional recipe batches (6d.5, batch 2 onward), written with products, scores and spices.

### 6e.5 Decisions (15 November 2026)

- Health scale: as in 6e.2, NEVO draft (Nutri-Score style) then reviewed by hand.
- Spices: full jar, like any product; free when in the pantry; a "Spice rack" pantry shortcut.
- Health score: replaces the hand-set Healthy/Indulgent tags (derived: 4–5 healthy, 1–2 indulgent); a Health score filter; a "Healthier" plan-goal weight; day and plan averages shown.
- Order: products, then health score, then spices (6e.4).

---

## 7. Throughout

- Update `Tally-and-Thyme-SAD.md` at the end of each phase.
- **Every setting that changes a generated plan is visible and exported.** Any new option or change that affects what Generate picks (or how a plan is costed or sized) must be shown in Settings or the planner, and included in the ItGetsBetter export's `settings` (via `buildItGetsBetterExport` in `planning.js`, or `generationSettings` in `app.js` for page state). Saved menus keep these too. Decided 15 November 2026.
- Remove ideas from `Tally-and-Thyme-Future-Ideas.md` once covered here (Lock a recipe, Partial regenerate, Fuller nutrition data, the first step of multi-week pantry tracking, the validation script).
- Bump the service-worker cache version in `sw.js` whenever shipped files change, so installed copies update.
- New files (`nutrition.js`, `settings`-related code) must be added to the service-worker precache list.

---

## 8. Inspiration from other apps

| App | Feature borrowed |
|---|---|
| Eat This Much | Generating per meal slot; recurring / fixed foods; swapping a single meal; nutrition targets |
| Mealime | A small, curated recipe set and one combined shopping list; simplicity as a feature |
| Plan to Eat / Paprika | Calendar-style planning; shopping list grouped by aisle; pantry staples left off the list |
| Roux, Tasty Tray, FreshPlan, Menu Miser | Plan around what you have first; "missing ingredients" view; use-soon priority |

Sources:
- [Eat This Much review](https://macaron.im/blog/eat-this-much-review), [Eat This Much on the App Store](https://apps.apple.com/app/id981637806)
- [Best meal planning apps compared](https://grate-six.vercel.app/blog/best-meal-planning-app), [Fortune: best meal planning apps](https://fortune.com/article/best-meal-planning-apps)
- [Plan to Eat: saving money on groceries](https://www.plantoeat.com/blog/2026/06/whats-the-best-app-for-saving-money-on-groceries/)
- [Roux Meal Planner](https://mwm.ai/apps/roux-meal-planner/6772749400), [Tasty Tray](https://apps.apple.com/app/6743952987), [FreshPlan](https://apps.apple.com/ca/app/freshplan/id6759577803), [Menu Miser](https://mwm.ai/apps/menu-miser/6758177930)
- [RIVM: about NEVO data](https://www.rivm.nl/en/dutch-food-composition-database/about-nevo-data), [RIVM: requesting the NEVO dataset](https://www.rivm.nl/en/dutch-food-composition-database/use-of-nevo-online/request-dataset)

Many of the app sources are vendor or review blogs; feature details may have changed since.
