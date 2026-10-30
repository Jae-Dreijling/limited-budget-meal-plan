# Tally and Thyme — Software Architecture Document (SAD)

**Version:** 6.0
**Status:** Reflects current implementation
**Last updated:** 30 October 2026

---

## Document Purpose

This document describes what Tally and Thyme *is*, how it's built, and why. It's meant as a reference to build on top of as the project grows, and a record of decisions already made so they don't need re-deriving later.

It's split into non-technical chapters (what the thing does and why) and technical chapters (how it's actually built). Future plans, not-yet-built ideas, and open questions belong in **Tally-and-Thyme-Future-Ideas.md**, not here. This document only describes the present state.

---

# Part 1 — Non-Technical Overview

## 1.1 What Tally and Thyme Is

Tally and Thyme is a small web app that plans a week of dinners around a budget. Tell it how much money to spend, how many dinners are wanted, and (optionally) what kind of dinners sound good, and it builds a plan that deliberately reuses the same ingredients across multiple meals, so a bag of rice or a net of onions gets used up rather than left half-finished in the cupboard.

It runs entirely in the browser. There's no account and no server-side logic. Everything the app needs (recipes, ingredient prices, pack sizes) is bundled into the app itself, and the only thing it writes anywhere is your own saved menus, kept locally on your device.

## 1.2 Who It's For

Right now it's a personal tool, built for a household of two (three servings per recipe), using Dutch supermarket pricing. It's not built for multiple users, sharing, or accounts.

## 1.3 What It Currently Does

- Lets you set a budget (€) and plan either dinners only (1–7) or whole days: tick any of breakfast, lunch, dinner and snack, and pick the number of days (1–7). Every recipe is labeled with the meals it fits ("Breakfast · Lunch", "Dinner", …), and "Meal type" is a filter.
- Shows **nutrition**: per serving in the recipe popup (energy, protein, carbs, sugars, fat, saturated fat, fibre, salt as % of the daily reference intake, plus vitamins and minerals), and per plan as coverage bars per person. A **Balanced nutrition** goal builds plans that cover more vitamins and minerals. Values come from the Dutch food composition database NEVO (RIVM); the app shows the required "Based on data from NEVO online version 2025/9.0, RIVM, Bilthoven" wherever they're used.
- Lets you mark a recipe "eaten" / "not for a month" to keep it out of plans on both pages for 30 days.
- Can export a main-page plan to ItGetsBetter directly (optional, with a start date), or hand it to the week planner to adjust per date first.
- Lets you narrow the recipe pool through a **two-level filter hierarchy**: nine parent categories (Cuisine, Diet, Health, Price, Occasion, Main Protein, Calories, Effort, Practical) plus a pinned ★ Favorites toggle. Clicking a parent expands a drawer of its child options, each showing how many recipes currently carry it. Selections within one category combine with OR logic (Thai *or* Chinese); selections across different categories combine with AND (Thai-or-Chinese *and* Healthy). A live counter shows how many recipes match before you generate.
- Generates a plan of dinners drawn from that (possibly filtered) recipe pool, favoring combinations that share ingredients to avoid waste and stretch the budget, while prioritizing hitting the exact number of dinners requested.
- Keeps plans varied: recipes that are variations of the same meal (like different tacos and quesadillas) are grouped, and a plan avoids repeating a group, dish type, main protein or carb unless that saves real money. A setting switches groups from "rarely together" (Soft, default) to "never together" (Strict). The recipe popup lists a recipe's variations and can swap one into the plan.
- Lets you pick what a plan aims for: **Use up packs** (default), **Cheapest**, **Variety** or **Quick**, or a custom mix via sliders. Shows "Left in packs": roughly how much of what you bought would be left over in opened packs that won't keep.
- Lets you **lock** meals you like and reroll the rest around them.
- Has a **week planner** that fills breakfast, lunch, dinner and snacks for a range of days in one go (recipes plus simple items like yogurt or a sandwich), with fixed meals ("oatmeal every weekday"), per-day choice of which meals to plan, one combined shopping list, and an export for ItGetsBetter. No meal times, just slots.
- Keeps a **pantry** of what you already have (always have / unopened packs / some left, optionally "use soon"). Owned items are free in plans and marked "in your pantry" on the shopping list; the **Use what I have** goal builds plans around them, and "Cooked it" in a recipe popup takes its amounts out of the pantry.
- Shows, per ingredient, exactly how much is needed, how many retail packs that requires, and the resulting cost, rounded up to whole packs since that's what you actually pay for in a shop.
- Shows how many meals in the plan use each ingredient, via a tally-mark visual.
- Shows each recipe's effort tier (`quick` / `moderate` / `involved`), prep time, and an estimated calorie count.
- Lets you click any meal card to open a **recipe detail popup**: full ingredient list with amounts, numbered cooking steps, a meal-prep indicator, all tags, and a standalone price (what this one recipe would cost bought on its own, separate from the shared-pack plan cost).
- Lets you **favorite** a recipe from that popup (heart/star toggle, stored locally). Favorited recipes can then be isolated via the ★ Favorites filter.
- Lets you **report an issue** with a recipe from the popup. This opens a small message form that hands off to your own email client via a `mailto:` link (see §2.6.3 for why, given this is a backend-less static site).
- Lets you save a generated plan under a name you choose, purely on your own device (`localStorage`), no account, no server round-trip. Saved menus are listed below the generator, and each can be reloaded (restoring the budget/meal-count sliders and recalculating the ledger against current prices) or deleted.
- Works offline and can be installed on a phone home screen like a native app.

## 1.4 What It Currently Does Not Do

- It only knows your pantry as far as you enter it. It doesn't add your shopping to the pantry automatically, and doesn't track expiry dates beyond a manual "use soon" flag.
- It doesn't track partial ingredient depletion across separate weekly plans. Each "Generate" is a fresh calculation; saved menus are just a labeled snapshot you can reload, not a running pantry ledger across weeks.
- It doesn't fetch or suggest new recipes. The pool is a fixed, hand-authored list (currently 264 recipes).
- It doesn't adjust for allergies, and the only diet filter today is `vegetarian`. There's no verified allergen model (nut-free, gluten-free, etc. are deliberately not offered; see §2.10 for why that was a conscious decision, not an oversight).
- The main page only plans dinners; breakfast, lunch and snacks are planned on the week planner page. There's no concept of courses (starter/main/dessert).
- Prices are hand-verified against real Dutch supermarket listings as of when each batch was added, but aren't pulled from any live/current source. See §2.4.4 for exactly what's verified vs. estimated.
- Saved menus and favorites live in one browser's `localStorage` only. They don't sync across devices or browsers, and clearing site data deletes them.
- The report form cannot silently submit anywhere. See §2.6.3.
- Calorie figures and the "healthy"/"unhealthy" labels are casual, estimated planning aids, not medical or dietary advice. This is stated directly to end users in the app's footer disclaimer.

## 1.5 How It's Delivered

The app lives in a GitHub repository. Every push to the `main` branch triggers Cloudflare Pages to rebuild and redeploy automatically; there's no manual upload step. It's reachable at a Cloudflare Pages URL and installable on a phone via "Add to Home Screen" (iOS) or "Install app" (Android). Work is underway to also publish it to the Google Play Store as a Trusted Web Activity (a thin native wrapper around this same site).

---

# Part 2 — Technical Overview

## 2.1 Architecture Style

Tally and Thyme is a **static, client-side-only web app**: no backend, no build tooling, no framework. All logic runs in the browser after the static files are downloaded. This was a deliberate simplicity choice. The app's logic is small enough that a build pipeline (bundler, transpiler, framework runtime) would add complexity without adding capability.

```
┌─────────────────────────┐
│        Browser           │
│  ┌─────────────────────┐ │
│  │ index.html             │ │  ← structure (incl. recipe modal markup)
│  │ style.css              │ │  ← presentation
│  │ data.js                │ │  ← content (ingredients + recipes)
│  │ app.js                 │ │  ← logic: planning algorithm, tag taxonomy,
│  │                         │ │    recipe modal, favorites, saved menus
│  │ sw.js (Service Worker)  │ │  ← offline caching
│  └─────────────────────┘ │
│           │                │
│           ▼                │
│    localStorage             │  ← saved menus + favorites (per-browser, per-device)
└─────────────────────────┘
            ▲
            │  static files served over HTTPS
            │
┌─────────────────────────┐
│   Cloudflare Pages        │
│   (auto-deploys on push)  │
└─────────────────────────┘
            ▲
            │  git push
            │
┌─────────────────────────┐
│   GitHub repository       │
└─────────────────────────┘
```

There is no API, no database, and no server-side computation anywhere in the system. All "intelligence" (the plan-generation algorithm) executes client-side, synchronously, in plain JavaScript. The only client-side persistence is the browser's own `localStorage`, used for saved menus and favorites.

## 2.2 Technology Stack

| Layer | Choice | Notes |
|---|---|---|
| Markup | Plain HTML5 | Single page (`index.html`) plus a static privacy policy page |
| Styling | Plain CSS | CSS custom properties for theming; no preprocessor |
| Logic | Vanilla JavaScript (ES6+) | No framework, no bundler, no transpilation step |
| Persistence | `localStorage` (via `JSON.parse`/`stringify`) | Used for saved menus and favorites; everything else is in-memory per session |
| Fonts | Google Fonts (Fraunces, Inter, Space Mono), loaded via `@import` in `style.css` | Loaded at runtime from the browser, not self-hosted |
| PWA | Web App Manifest + Service Worker | Enables install-to-home-screen and offline caching; manifest includes maskable icons for Android |
| Hosting | Cloudflare Pages | Static asset hosting, auto-deploy from Git |
| Source control / CI trigger | GitHub | Cloudflare's native Git integration watches `main` |

No package manager, dependency list, or `node_modules` exists in this project. There is nothing to `npm install`.

## 2.3 File Structure

```
/
├── index.html               Dinner generator: controls, plan-options card (goal / filters /
│                             pantry / settings tabs), results, saved menus, recipe modal
├── plan.html                 Week planner: meals per day, fixed meals, generate, export
├── style.css                 All styling (design tokens as CSS variables, layout, components)
├── data.js                   Ingredient + recipe data (content, no logic)
├── nutrition.js              GENERATED from NEVO by tools/build-nutrition.js: per-100 g values
│                             for 26 nutrients per ingredient (§2.4.5); do not edit by hand
├── planning.js               Shared core: costing, pantry, variety, plan goals, nutrition,
│                             generator, eaten cooldown, ItGetsBetter export, settings (§2.5)
├── app.js                    Dinner page: tag taxonomy/filtering, recipe modal, favorites,
│                             saved menus, plan-options UI, DOM rendering
├── planner.js                Week planner page: slots, fixed meals, range generation,
│                             shopping list, ItGetsBetter export (§2.13)
├── manifest.json              PWA manifest (name, icons, colors, display mode)
├── sw.js                      Service worker (asset caching for offline use)
├── privacy-policy.html         Static privacy policy page (linked from the footer)
├── icon-192.png               App icon, 192×192
├── icon-512.png               App icon, 512×512
├── apple-touch-icon.png       iOS home-screen icon, 180×180
├── favicon.png                 Browser tab icon
├── README.md                   Setup, deployment, and customization instructions
├── Tally-and-Thyme-SAD.md       This document
├── Tally-and-Thyme-Future-Ideas.md   Backlog / ideas for future versions
├── Tally-and-Thyme-Roadmap.md   Agreed, phased plan for the next round of work
├── tools/similarity.js         Manual check: variety fields present, near-duplicate recipes (§2.4.3)
├── tools/build-nutrition.js    Regenerates nutrition.js from the NEVO CSV in sources/ (§2.4.5)
├── sources/                    Raw source datasets (NEVO), local only, gitignored
└── .gitignore
```

The split between `data.js` (content) and `app.js` (logic) is deliberate, so recipes and ingredients can be extended without touching the algorithm, and vice versa.

## 2.4 Data Model

Two in-memory JavaScript objects, defined in `data.js`, hold all content. Nothing is fetched at runtime; both are loaded as static script content.

### 2.4.1 `ING` — Ingredient master list

A dictionary keyed by a short ingredient ID. Each entry describes how that ingredient is actually sold, so cost can be computed in whole packs rather than fractional grams.

```js
ING = {
  <key>: {
    name: string,        // display name, e.g. "chicken thighs"
    unit: string,        // base unit of measure: "g" | "ml" | "clove" | "onion" | "tbsp" |
                          // "tsp" | "can" | "cube" | "egg" | "slice" | "pepper" | ... (~40 distinct units)
    packSize: number,    // how many units come in one retail pack
    packLabel: string,   // human-readable pack description, e.g. "1 kg net (~6 onions)"
    price: number,       // price of ONE pack, in euros
  }
}
```

Currently: **248 ingredients** defined, drawn from Dutch cooking plus dozens of national cuisines added in country-by-country batches (see Appendix B for the current count of distinct cuisine tags).

### 2.4.2 `RECIPES` — Recipe list

An array of recipe objects. Each recipe references ingredients by their `ING` key and states how much of that ingredient (in the ingredient's own unit) the recipe needs, for **3 servings**.

```js
RECIPES = [
  {
    id: string,                             // unique slug
    name: string,                           // display name
    effort: "quick" | "moderate" | "involved",
    time: string,                           // display string, e.g. "20 min"
    calories: number,                       // estimated kcal per serving
    tags: string[],                         // cuisine / health / price / diet / occasion tags, flat namespace
    mealPrep: boolean,                      // does it keep/reheat well for a few days?
    steps: string[],                        // numbered cooking instructions, shown in the recipe modal
    use: [ [ingredientKey, amount], ... ],
    group?: string,                         // variation group: recipes that are versions of one meal
    format: string,                         // dish type: soup, curry, stew, wrap, rice-dish, bowl, pasta, porridge, ...
    protein: string,                        // main protein: chicken, beef, pork, lamb, fish, beans, egg, cheese, none, ...
    carb: string                            // main starch: rice, potato, bread, tortilla, noodles, maize, none, ...
  }
]
```

The last four fields exist only to keep plans varied (§2.5.6). They are hand-assigned, not derived:

- **`group`** marks recipes that are variations of the same meal, e.g. `filled-tortillas` covers Black Bean Tacos, Beef Tacos, both quesadillas, Beef Fajitas and Baleadas. 37 groups currently cover 108 recipes; the rest have no `group`. Groups were chosen by ingredient overlap *and* by how similar two dishes feel on a menu, since ingredient overlap alone misses "tacos vs quesadillas" (only ~60% overlap) while flagging genuinely different dishes that happen to share staples.
- **`format` / `protein` / `carb`** are on every recipe and catch milder repetition (two curries, three rice dishes) between recipes in different groups. `protein` here is a single value per recipe and is separate from the multi-valued Main Protein filter facet (§2.5.3).

Exact duplicates are not kept: when two recipes for different countries turned out to be the same dish, the second country's recipe was replaced with a different dish from that country (Estonia, Eritrea and Canada, October 2026).

Two more optional fields say where a recipe can go in a day:

- **`meals`**: the slots it can fill, any of `"breakfast" | "lunch" | "dinner" | "snack"`. Missing means `["dinner"]` (`mealsOf()` in `planning.js`), which is what every recipe was before slots existed. Some dinners also have `"lunch"` (salads, soups, wraps, sandwiches, quiches) or `"breakfast"` (shakshuka, ful medames).
- **`kind: "item"`**: a *simple item*, assembled rather than cooked (yogurt with granola, a cheese sandwich, an apple). Same shape as a recipe, priced the same way and still sized for 3 servings, but its `steps` are a line or two, or empty for things like fruit. The recipe popup hides the Method section when `steps` is empty, and the export sends `steps: []`.

Currently: **296 entries**: the 264 dinner recipes, plus 32 breakfast, lunch and snack recipes and simple items added in October 2026. Per slot: 264 can be dinner, 30 lunch, 15 breakfast, 9 snack. The original 264 have `calories`, `tags`, `mealPrep`, and `steps` populated. **186 distinct authored tags** are in use, the large majority of them cuisine tags added as the recipe set grew to cover home dishes from most of the world's countries. 30 recipes currently use the `involved` effort tier (see §2.5.5).

Most recipes were researched against real published recipes for their dish and cuisine, then scaled down to this app's fixed 3-serving convention and adapted so every ingredient is realistically available at a Dutch supermarket or toko. Where an authentic ingredient genuinely isn't obtainable in the Netherlands, the closest practical substitute was used and flagged in the recipe's own steps (for example, spinach standing in for a leafy green not sold locally, or canned tuna in place of fresh raw fish for food-safety reasons).

### 2.4.3 Data model constraints (implicit, not enforced in code)

- Every `use` key in a recipe must exist in `ING`.
- The `amount` in a recipe's `use` entry must be expressed in the *same unit* as that ingredient's `unit` field (e.g. garlic is always counted in cloves, never bulbs).
- These constraints are **not validated at runtime**. A typo or unit mismatch will silently produce wrong costs rather than an error. This is a known gap (see §2.10). In practice, every batch of new content added so far has been validated ad hoc with a one-off Node script that checks for dangling ingredient references and duplicate recipe IDs before shipping; that script isn't checked into the repo.
- Every recipe needs `format`, `protein` and `carb`, and every `group` should have at least two recipes. `node tools/similarity.js` checks both, and lists ungrouped recipe pairs with high ingredient overlap so new recipes can be grouped or reconsidered before shipping. It is run by hand, not in CI.

### 2.4.4 Price sourcing status

Ingredient prices are checked against real Dutch supermarket listings, primarily Albert Heijn, via web search against `ah.nl` (not a live scrape, since AH.nl and Jumbo.nl are JS-heavy SPAs that don't respond to a simple fetch). A small number of ingredients, mostly specialty items from toko/international stores, have no clean listing available and carry a hand-estimated price instead; these are flagged with an inline `// estimate` comment directly in `data.js` at the point they're defined, rather than tracked in a separate list here.

Because sourcing was done via cached search snippets rather than a live price feed, and because supermarkets run frequent promotions, any given price should be read as "roughly correct as of when it was checked," not "current." There is no mechanism in the app to re-verify or flag staleness; see the Future Ideas doc for a proposed fix.

**Calories and nutrition** are calculated from NEVO ingredient data (§2.4.5). The original hand-estimated `calories` are kept as `caloriesEstimate` at runtime and only used for the two recipes where less than 90% of the weight has NEVO data. The footer states that figures are planning aids, not medical or dietary advice.

### 2.4.5 Nutrition data (NEVO)

Source: **NEVO online 2025/9.0** (RIVM), the Dutch food composition database: 2,328 foods, about 130 nutrients, per 100 g edible part. Downloaded once by the project owner (accepting RIVM's terms) into `sources/nevo-2025/`, which is gitignored; only the derived `nutrition.js` is committed.

- **`ING_NUTRITION`** (in `data.js`) maps every ingredient to `[NEVO code, grams per unit]`. Grams per unit converts the ingredient's own unit (clove, can, slice, tbsp…) to grams; cans use drained weight where the liquid is poured off, and ml counts as g. 248 of 261 ingredients have a NEVO food. Some are the closest stand-in and are marked `≈` in a comment (fish sauce → soy sauce, paneer → mozzarella, spice blends → curry powder, red lentils → dried green/brown lentils, pigeon peas → black-eyed beans…). 13 have no usable NEVO food and are `null` (saffron, sumac, egusi, allspice, cardamom, ground coriander, lemongrass, fenugreek, nigella, vine leaves, mirin, nutritional yeast, dried lime); they count as zero, which is negligible since they're almost all small amounts of spice.
- **`tools/build-nutrition.js`** reads the NEVO CSV and writes `nutrition.js`: `NUTRIENTS` (26: energy, protein, carbs, sugars, fat, saturated fat, fibre, sodium, potassium, calcium, magnesium, iron, zinc, selenium, iodine, vitamins A, D, E, K, B1, B2, niacin, B6, folate, B12, C) and `NUTRITION` (per-100 g values per ingredient, **copied unchanged**, as NEVO's terms require), plus `NUTRITION_SOURCE`. Rerun it after changing `ING_NUTRITION` or downloading a new NEVO version (RIVM asks users to switch to new versions).
- **Terms of use** (NEVO 2025/9.0 conditions): values unchanged; any additions clearly marked; output must say "Based on data from NEVO online version 2025/9.0, RIVM, Bilthoven" (shown in both pages' footers, the recipe popup, nutrition drawers, and the export's `source.nutrition_data`); users may not be charged for the data. Fine while the app is free; ask RIVM (nevo@rivm.nl) before any paid version.
- **Data fixes found by the calorie check**: comparing computed calories with the old estimates exposed recipes with flour in grams entered as tablespoons (Fish and Chips, Chicken Roti, Naan-e-Afghani, Khachapuri, Lahoh) and 375 ml of frying oil in Saoto soup that the steps don't use. All were corrected; this also fixed their prices (Roti was buying four 1 kg bags of flour). After the fixes, computed calories are a median 7% above the old estimates, which is expected (e.g. chicken thighs with skin and coconut milk are richer than estimated).

## 2.5 Core Algorithm (`app.js`)

### 2.5.1 Pack-aware costing — `planCost(recipes)`

Given a set of recipes, this function:
1. Sums the required amount of every ingredient across all recipes in that set (same unit as defined in `ING`).
2. For each ingredient, computes `packs = ceil(totalAmount / packSize)`.
3. Costs that ingredient as `packs × price`.
4. Returns the total cost and a per-ingredient breakdown.

This fixes a bug identified early in development: ingredient cost must be based on cumulative demand across the whole plan, rounded up to whole packs, not priced per-recipe in isolation. A recipe needing 300g of pasta and another needing 300g of the same pasta must jointly trigger a second 500g bag, not be treated as two independent "sub-pack" purchases.

With a pantry (§2.6.6), step 2 first takes what's owned: `fromPantry = min(needed, owned)`, and only `needed − fromPantry` is rounded up to packs. The breakdown carries `fromPantry` so the ledger can say "in your pantry". `planCost` also returns `leftover` and `pantryUsed`, used for plan-goal scoring (§2.5.6).

### 2.5.2 Tag taxonomy — `TAG_CATEGORIES` / `TAG_META` (`app.js`)

Filtering is built on a small, centralized taxonomy registry rather than treating `recipe.tags` as one flat, ungrouped list. The original flat tag list didn't scale as more tags got added, and scattering "which category does this tag belong to" logic across the rendering code would mean every future category needs edits in multiple places. Instead:

```js
TAG_CATEGORIES = [
  { key: "cuisine",   label: "Cuisine" },
  { key: "diet",      label: "Diet" },
  { key: "health",    label: "Health" },
  { key: "price",     label: "Price" },
  { key: "occasion",  label: "Occasion" },
  { key: "protein",   label: "Main Protein" },
  { key: "calorie",   label: "Calories" },
  { key: "effort",    label: "Effort" },
  { key: "practical", label: "Practical" },
]

TAG_META = {
  <tagKey>: { category: <one of the keys above>, label: <display text> },
  ...
}
```

`TAG_META` is the single source of truth for both grouping (which parent a tag renders under) and display text, so a tag's internal key (`unhealthy`, `cheap`) can differ from what the user sees ("Indulgent", "Budget-Friendly") without touching `data.js`. Adding a brand-new category is one entry in `TAG_CATEGORIES` plus entries in `TAG_META`. Nothing else in the filtering or rendering code needs to know it exists.

### 2.5.3 Facet tags: authored vs. derived (`deriveFacetTags`)

Not every filterable tag lives in `data.js`. Four of the nine categories, Main Protein, Calories, and Effort entirely, plus most of Practical, are computed once at load time from fields the recipes already have, at zero manual tagging cost:

- **Main Protein**: `PROTEIN_INGREDIENT_MAP` lists which `ING` keys imply which protein (`chicken` → Chicken, `beef`/`beeftartare` → Beef, `pork`/`bacon`/`baconlardons`/`ham`/`bratwurst`/`chorizo` → Pork, `lambmince` → Lamb, `salmon`/`codfillet`/`mussels`/`prawns` → Fish & Seafood). A recipe with none of those ingredient keys is bucketed Plant-Based. A recipe can land in more than one bucket; Coq au Vin has both chicken and bacon lardons, so it's filterable under either.
- **Calories**: bucketed straight from `recipe.calories`: Light (<450), Moderate (450–700), Hearty (700+).
- **Effort**: `recipe.effort` itself (`quick`/`moderate`/`involved`). This field already existed for the badge shown on every card; it just wasn't filterable until this was added.
- **Practical → Meal-Preppable**: `recipe.mealPrep === true`.

`deriveFacetTags(recipe)` computes this list once. At load time every recipe gets `recipe._facets = [...(recipe.tags || []), ...deriveFacetTags(recipe)]`, a single merged array combining authored tags (Cuisine, Diet, Health, Price, Occasion, still hand-set in `data.js`) and derived ones. All filter matching reads `_facets`, so the matching code doesn't need to know or care which tags were authored and which were computed.

### 2.5.4 Faceted matching — `matchingRecipes()` / `matchesActiveFilters()`

Active filter state is `activeFilters = { [categoryKey]: Set<tagKey> }`, a set of selected child tags per parent category the user has touched, instead of one flat `Set` of tags. This gives standard faceted search semantics:

- **Within one category, selections OR together.** Selecting Thai and Chinese under Cuisine shows recipes from either.
- **Across different categories, selections AND together.** Cuisine:(Thai or Chinese) *and* Health:Healthy only shows recipes that satisfy both.

```js
function matchesActiveFilters(recipe) {
  return Object.values(activeFilters).every(tagSet =>
    [...tagSet].some(t => recipe._facets.includes(t))
  );
}
```

`matchingRecipes()` layers the ★ Favorites toggle (a separate boolean, not part of `activeFilters`) on top of this. This pool is what gets passed into `cheapestFullCost()` and `generatePlan()`; filtering happens entirely upstream of the planning algorithm, which has no awareness of tags or categories itself. `updateTagCount()` re-runs the same filter on every click purely to update the live "N recipes match" counter, independent of whether Generate has been clicked.

### 2.5.5 UI: parent/child drawers (`renderTagFilters()`)

Only one category's child drawer is open at a time (`openCategory: string | null`), toggled by clicking its parent button. Clicking an already-open parent closes it; clicking a different parent switches to it. This keeps the filter UI compact regardless of how many categories or tags exist, which was the concern that motivated this design: with 186 tags now in use, a single flat row would be unusable. Selected child tags remain active in `activeFilters` even while their drawer is collapsed; a small count badge on the parent button (`.pl-tag-parent-count`) shows how many are currently active inside it without needing the drawer open.

Each child chip shows a count (`tagCount(tag)`): how many recipes (respecting only the ★ Favorites toggle, not other active category selections) carry that tag. This is a static count, not a live faceted preview of what selecting it would do combined with current selections. That's a deliberate simplicity choice, keeping the number stable and easy to reason about while browsing rather than recalculating on every hover. A future pass could make it contextual; see the Future Ideas doc.

### 2.5.6 Plan generation — `generateSlots` / `generatePlan` (`planning.js`)

The generator lives in `planning.js`, shared by both pages. Its general form is `generateSlots(budgetAmount, requests, regenerateAttempt, options)`: `requests` is a list of slots to fill, one pick each (`{ slot: "lunch", pool, ...anything else, like the planner's date }`), and `options.locked` holds already-placed `{ slot, recipe }` picks. Every pick is costed against everything picked so far across all slots, so a lunch can finish a pack a dinner opened. Variety and "no repeat" look only within the same slot type (two breakfasts shouldn't both be oats, but oats and a curry don't compete). Requests that carry a `date` also never get a recipe already planned that day, and the same recipe in a different slot on another day costs as much as a variation-group repeat (measured over 100 simulated weeks: no same-day duplicates, about one cross-slot repeat per week, typically a sandwich used for both a breakfast and a lunch). It returns `{ picks, unfilled }`.

`generatePlan(budgetAmount, mealCount, pool, regenerateAttempt, options)` is the dinner page's wrapper: `mealCount` dinner requests from one pool, locked dinners passed as plain recipes. Everything below describes the shared algorithm in terms of that dinner case.

A two-phase greedy, randomized selection algorithm. Reaching the requested number of dinners is treated as more important than any single pick being cost-optimal. `options` carries `strictGroups` (§2.6.4), the plan-goal `weights` (below) and `locked`, the recipes the user locked on the current plan: `selected` starts as the locked recipes (whether or not they still match the filters), so their packs already count as bought and the rest is filled around them.

**Phase 1.** Repeat until `mealCount` recipes are selected or no candidate remains:
1. For every not-yet-selected recipe in the pool, compute the marginal cost of adding it: `planCost(selected + candidate) − planCost(selected)`. Because `planCost` is pack-aware, this is naturally near-zero when the candidate only uses ingredients already covered by unused capacity in packs already being bought.
2. Reserve enough of the remaining budget to still afford every dinner slot still needed after this pick, costed at the cheapest still-available recipe's own standalone price (a worst case that ignores any pack-sharing discount). Discard any candidate whose marginal cost would eat into that reserve.
3. Score each remaining candidate with `scoreCandidate` (plan goals, below), and pick by weighted random: weight `exp(−(score − bestScore) / temperature)`. The temperature starts low and ramps up each time Generate is pressed again with unchanged budget, dinner count, filters, settings, goal and locks (`regenerateAttempt`), so the first plan is close to the best-scoring one and repeated presses loosen toward variety.

**Phase 2.** The reserve in phase 1 is conservative and can occasionally stop the plan short of the requested count, even when real (pack-sharing-aware) costs would still fit. If phase 1 didn't reach `mealCount`, keep filling remaining slots best-score-first, still only from candidates whose real marginal cost fits the budget, to maximize the chance of still hitting the requested number.

**Variety penalty — `varietyPenalty(recipe, selected)`.** Scoring on marginal cost alone pulls plans toward clusters of near-identical dinners: once one tortilla recipe has bought the wraps and beans, every other tortilla-and-bean recipe is almost free to add. Measured over 400 generated plans (€45, 5 dinners), 61% contained two or more tortilla/bean meals and 76% contained two variations of the same meal. The penalty is charged in euros, so it combines directly with marginal cost, once per already-selected recipe the candidate repeats something with (`VARIETY_PENALTY`):

| Repeat | Penalty per already-selected match |
|---|---|
| same `group` | €6 |
| same `format` | €1.50 |
| same `protein` (not `none`) | €0.60 |
| same `carb` (not `none`) | €0.40 |

With it, the same measurement drops to about 3.5% and 1.8%, at roughly €1–2.50 more per weekly plan. The penalty only affects *which* affordable recipe gets picked; budget checks always use real marginal cost.

**Strict mode.** With the "Similar recipes: Strict" setting (§2.6.4), `strictGroups` is true and a candidate sharing a `group` with any selected recipe is excluded outright in both phases instead of penalized.

**Plan goals — `PLAN_GOALS` / `scoreCandidate`.** A candidate's score (lower is better) is a weighted sum of five terms, all in euros or euro-equivalents:

```
score = w.cost     × marginal cost
      + w.leftover × change in "left in packs" (negative when it uses up an opened pack)
      + w.variety  × variety penalty
      + w.time     × prep minutes / 15
      − w.pantry   × change in pantry value used (§2.6.6)
```

"Left in packs" (`planCost(...).leftover`) is the euro value of what's still in bought packs after the plan, counting only ingredients that spoil once opened: `LONG_KEEPING` in `data.js` (rice, pasta, flours, dried goods, frozen veg, onions, garlic, potatoes, ...) and anything measured in tbsp / tsp / cube / pinch are left out. Prep minutes are parsed from `recipe.time` by `recipeMinutes`.

The user picks a preset, or moves the Advanced sliders to make a custom mix. Preset weights were tuned by simulating 300 plans per preset:

| Preset | cost | leftover | variety | time | pantry | €45, 5 dinners, empty pantry: spent / left in packs / min per dinner |
|---|---|---|---|---|---|---|
| Use up packs (default) | 1.5 | 1 | 1.5 | 0 | 0 | €29.18 / €4.50 / 29 |
| Cheapest | 3 | 0 | 1.5 | 0 | 0 | €27.01 / €5.32 / 27 |
| Variety | 1 | 0 | 2.5 | 0 | 0 | €32.92 / €7.02 / 29 (max 1.05 dinners per dish type) |
| Quick | 1 | 0.3 | 1.5 | 3 | 0 | €31.11 / €6.83 / 21 |
| Use what I have | 1.5 | 1 | 1.5 | 0 | 2 | same as the default with an empty pantry; see §2.6.6 |
| Balanced nutrition | 1 | 0.5 | 1.5 | 0 | 0 (+ nutrition 15) | see below |
| *(Phase 1 scoring, for comparison)* | 1 | 0 | 1 | 0 | 0 | €32.45 / €6.81 / 29 |

Weights higher than 1 also sharpen the pick, since the temperature is fixed in euros: "Cheapest" at cost weight 3 behaves close to always taking the cheapest candidate. Variation-group repeats stay at or under ~3% for every preset. Custom weights saved before the pantry term existed get `pantry: 0`.

This is a local greedy heuristic, not an optimal solver. It doesn't guarantee the cheapest possible combination of N recipes for a given budget, only a reasonable one found by making locally-good choices in a randomized order, with a safeguard against under-filling the requested count. At 264 recipes this remains fine in practice, since filtering typically narrows the live pool back down to a manageable size before the algorithm runs.

### 2.5.7 Result construction — `buildPlanResult(selected, budgetAmount, requested)`

Factored out of `generatePlan` so it can be reused by the saved-menu Load path (§2.7.2) and by the recipe modal's standalone-price calculation (§2.6.1), both of which need the same shopping-ledger shape without re-running the generator. Builds the ledger from `planCost`'s breakdown, plus a per-ingredient count of how many selected recipes reference it, used for the tally-mark visual.

### 2.5.8 Effort tiers

`effort` is a free-form string used as display text, as a CSS class name (`pl-badge.quick` / `.moderate` / `.involved`), and, since §2.5.3, as one of the auto-derived Effort facet tags. The third tier, `involved`, was added to give genuinely multi-step, long-prep dishes (biryani, rendang, paella, coq au vin, pho, tagine, and many of the slower-cooked national dishes added since) a visually distinct badge from `moderate`.

## 2.6 Recipe Modal, Favorites & Report (`app.js`)

### 2.6.1 Recipe detail modal

Clicking a `.pl-card` in the results (event delegation on `#results`, reading `data-recipe-id`) looks the recipe up in `RECIPES` and calls `openRecipeModal(recipe)`, which populates `#recipeModalContent` and toggles the `.open` class on a fixed-position backdrop (`#recipeModalBackdrop`). The modal shows the recipe's name, effort/time badge, a meal-prep badge when `recipe.mealPrep` is true, all tags, the full ingredient list (reusing `formatAmount()`), the numbered `steps`, and a standalone price: `planCost([recipe]).total`, i.e. what buying every ingredient for just this one recipe would cost with no pack-sharing against other meals in a plan. That figure is deliberately labeled "if made on its own," since it runs somewhat against the app's core pack-sharing premise and could otherwise read as inconsistent with the plan-level ledger. The modal closes via its close button, clicking the backdrop, or Escape.

For a recipe with a `group`, the modal also lists its **Variations**: the other recipes in that group. Clicking one opens its modal. When the open recipe is in the current plan, each variation not already in the plan gets a "Swap in" button that replaces the recipe in the plan with that variation, rebuilds the ledger via `buildPlanResult`, and updates the stored current plan.

### 2.6.2 Favorites (`localStorage`)

A star button in the modal toggles the recipe's id in a `localStorage` array (key `tallyAndThymeFavorites`) via `toggleFavorite(id)`, using the same read/write/try-catch pattern as saved menus (§2.7). Favoriting a recipe doesn't move it anywhere on its own; it only becomes visible through the pinned ★ Favorites toggle in the filter row (§2.5.5), which narrows `matchingRecipes()` to just the favorited set before any category filters are applied.

### 2.6.3 Report form — why it's a `mailto:` link, not a submission

The modal's "Report an issue" button reveals a small panel with a textarea and a send button. Clicking send builds a `mailto:info@kaeljourney.com` URL (recipe name and id plus the typed message, URL-encoded) and sets `window.location.href` to it. This opens the visitor's own email client with the message pre-filled; nothing is transmitted by the app itself. This follows directly from §2.1: there is no backend, so a static site has no server endpoint to POST a report to. A third-party form service, or a real backend, would both add an external dependency and ongoing maintenance the rest of this architecture avoids. `mailto:` needs no new infrastructure and is honest about what's actually happening. The in-panel copy says this explicitly, so it doesn't read as a broken "Send" button when nothing appears to happen; the actual send has to complete in whatever mail client picks up the link.

### 2.6.4 Settings (`localStorage`)

Per-device preferences are stored as one JSON object under the `localStorage` key `tallyAndThymeSettings` and merged over `DEFAULT_SETTINGS` on load, so new settings can be added without migrating old saved objects. Changing any of them resets the regenerate ramp, since they're all part of the Generate fingerprint.

- **Plan goal** (`goal`, `weights`), shown as chips under the budget controls with an "Advanced" drawer of four weight sliders. `goal` is a `PLAN_GOALS` key, or `"custom"` once a slider is moved; `weights` is only read for `"custom"`, so tuning a preset's weights in code reaches everyone using that preset.
- **Similar recipes: Soft / Strict** (`strictGroups`, default `false` = Soft), in the collapsible "Settings" panel below the filters. Soft keeps the heavy variety penalty for a second recipe from the same variation group; Strict excludes it entirely (§2.5.6).

### 2.6.5 Locking meals

Each meal card has a Lock button. Locked ids live in memory only (`lockedIds`), not in `localStorage`: they belong to the plan on screen. While any meal is locked, the Generate button reads "Reroll unlocked", and generating keeps the locked meals and refills the rest around them (§2.5.6). Swapping in a variation moves the lock to the new recipe; loading a saved menu clears all locks.

### 2.6.6 Pantry (`localStorage`)

A collapsible "Pantry" panel lets the user mark what they already have. It's stored under the `localStorage` key `tallyAndThymePantry`, keyed by ingredient:

```js
{
  chicken:     { state: "partial", amount: 450, useSoon: true },  // 450 g left, use first
  coconutmilk: { state: "full", amount: 2 },                      // 2 unopened packs
  rice:        { state: "staple" },                                // always on hand
}
```

- **staple**: always free and never on the shopping list (salt, oil, rice).
- **full**: `amount` unopened packs. **partial**: `amount` in the ingredient's own unit.
- **useSoon**: should be used first. Using it counts double toward `pantryUsed`, and any of it the plan doesn't use counts toward "left in packs", since it's about to go off.

`pantryHas(key)` turns an entry into an amount (Infinity for staples). `planCost` uses it, so pantry stock is free everywhere: plan costs, the ledger, the cheapest-dinner check and the popup's "if made on its own" price. Changing the pantry re-prices the plan on screen (same meals) and is part of the Generate fingerprint.

`pantryUsed` is the euro value of owned, non-staple stock the plan uses (use-soon counted double). The **Use what I have** goal adds `pantry: 2`, which subtracts the change in `pantryUsed` from a candidate's score. Owned items are already free under every goal, so plans lean on the pantry anyway; this goal pulls harder. Simulated over 250 plans with 600 g of use-soon chicken, a bag of use-soon spinach, 2 cans of coconut milk, 6 eggs and rice as a staple (€45, 5 dinners): the default goal used €15.42 of pantry stock and spent €20.37; Use what I have used €17.75 and spent €22.02, with the chicken and spinach in 100% of plans.

The panel lists the pantry's contents, or with text in the search box, up to 30 matching ingredients from `ING`. Each row has a state dropdown, an amount field (packs or units) and a use-soon checkbox. Ingredients that disappear from `data.js` are dropped on load.

**Cooked it.** The recipe popup marks ingredients that are in the pantry, and, when the recipe uses any non-staple pantry items, offers "Cooked it: take from pantry": `takeFromPantry(recipe)` subtracts its amounts, removes what's used up, leaves staples alone, and keeps whole unopened packs as unopened. There is no automatic "add my shopping to the pantry" yet; bought items are added by hand.

## 2.7 Saved Menus (`localStorage`)

A generated plan can be named and saved locally, independent of the recipe/ingredient data itself.

### 2.7.1 Storage shape

One `localStorage` key, `tallyAndThymeSavedMenus`, holding a JSON array:

```js
{
  id: string,          // `${Date.now()}-${random}`, not a UUID, but collision-safe enough here
  name: string,         // user-supplied, or a default "Menu – <date>" if left blank
  recipeIds: string[],  // NOT full recipe objects; resolved against RECIPES at load/render time
  budget: number,
  mealCount: number,
  spent: number,        // snapshot of cost at save time
  savedAt: number,       // Date.now()
}
```

Storing `recipeIds` rather than full recipe snapshots is deliberate: a saved menu always reflects the current `data.js` content when reloaded. If a recipe's price changes (or the recipe is renamed), the saved menu picks that up automatically. The trade-off: if a recipe is ever deleted from `RECIPES` entirely, that ID silently drops out of the reloaded plan (`.filter(Boolean)` after the `RECIPES.find()` lookup) rather than erroring.

### 2.7.2 Save / Load / Delete

- **Save**: appends to the array (`unshift`, so newest-first) and writes the whole array back with `JSON.stringify`.
- **Load**: resolves `recipeIds` back to recipe objects, restores the `budget`/`mealCount` module state (and the corresponding slider UI), and calls `buildPlanResult()` to recompute the ledger against current prices. It does not replay the generator, so a reloaded menu is always the exact same recipes, just re-priced.
- **Delete**: filters the array by ID and rewrites it.

All three localStorage reads/writes are wrapped in `try`/`catch` and fail silently (returning `[]` on read failure), since private-browsing modes and storage-disabled contexts can throw on access.

## 2.8 UI Rendering

**Layout of the dinner page.** Under the budget/dinners controls sits one **Plan options** card with four tabs: Goal, Filters, Pantry and Settings. Each tab shows a one-line summary under its name (the active goal, "2 active" filters, "3 items" in the pantry, "strict" when that setting is on), so the state of all four is visible without opening them. Only one panel is shown at a time; the open tab is remembered per device (`tallyAndThymeOptionsTab`, falling back to Goal) and left/right arrow keys move between tabs. Goals are shown as cards with their one-line description; the weight sliders sit in a "Fine-tune the mix" drawer. A filter category with more than 24 options (Cuisine has ~180) gets a search box above its chips; selected chips stay visible while searching. This replaced an earlier layout where goal, advanced sliders, filters, pantry and settings were five stacked sections with the same small labels.

There is no virtual DOM or templating engine. `app.js` builds result HTML via template literals and assigns it to `innerHTML` on dedicated containers (`#results`, `#tagParents`, `#tagChildren`, `#savedMenus`, `#recipeModalContent`). State is held in plain module-level variables (`budget`, `mealCount`, `plan`, `activeFilters`, `openCategory`, `favoritesOnly`). Range inputs update `budget`/`mealCount` directly via `input` event listeners, filter chip clicks mutate `activeFilters`/`openCategory`/`favoritesOnly`, and the Generate button triggers the filtered `generatePlan()` followed by a full re-render of `#results`.

There is no diffing. Every generation (or filter toggle, modal open, or save/load/delete) replaces the relevant container's HTML wholesale. Click handling on the parent chips, child chips, the saved-menus list, and card clicks that open the modal all use event delegation (`closest()` inside a single listener on the container) rather than per-element listeners, since these lists are fully rebuilt on every change. A stale reference to a chip captured before a re-render won't reflect the new state, so any code (or test) touching these needs to re-query after a render rather than hold onto a node.

## 2.9 Visual Design System

Defined entirely as CSS custom properties at the top of `style.css`:

| Token | Value | Use |
|---|---|---|
| `--bg` | `#223225` | Page background (deep forest green) |
| `--panel` | `#2c3f2f` | Card/panel background |
| `--chalk` | `#ECE6D6` | Primary text |
| `--chalk-dim` | `#B9C2B2` | Secondary/muted text |
| `--mustard` | `#D8A93B` | Accent: prices, highlights, primary button, active parent-count badge, favorites toggle |
| `--sage` | `#8FAE8B` | "Quick" effort badge, positive/under-budget indicator, save button, active child chip, open parent drawer |
| `--rust` | `#C15B41` | "Involved" effort badge, over-budget indicator, tally-mark diagonal stroke, delete button, report button |

Typography: **Fraunces** (serif, headings/recipe names), **Inter** (sans, body/UI), **Space Mono** (monospace, prices and numeric values), loaded from Google Fonts at runtime.

The signature visual element is the **tally mark** (`tallyHTML()` in `app.js`): groups of four vertical bars crossed by a fifth diagonal stroke, used to represent how many meals reuse a given ingredient. This motif is also the basis of the app icon, and the source of half the app's name.

Shared components: tabs (`.pl-tab`, mustard underline on the selected one), goal cards (`.pl-goal-card`, mustard border when selected), drawers (`details.pl-drawer` with a chevron, used for "Fine-tune the mix", the planner's Fixed meals and its shopping list), a segmented on/off control (`.pl-segmented`) for settings, and one search input style (`.pl-search`).

Filter chips come in two visual tiers. Parent chips (`.pl-tag-parent`) are rectangular with a caret and, when they have active children, a small circular mustard count badge. Child chips (`.pl-tag`, rendered inside the `.pl-tag-children` drawer) are the original pill shape with a small dimmed count. The ★ Favorites toggle is styled as a parent chip but behaves as a direct on/off switch with no drawer. Saved-menu cards, the recipe modal, and the effort badges all reuse the same panel/rule/mustard/sage/rust tokens rather than introducing new colors.

## 2.10 Known Technical Limitations

- **No input validation** on the `data.js` content. A mistyped ingredient key or mismatched unit fails silently (produces `NaN` or an incorrect cost) rather than raising a visible error. Every content batch so far has been checked with an ad hoc, not-checked-in Node script rather than an automated CI gate.
- **No persistence of planning state.** Budget, meal count, active filters, and the currently-displayed (unsaved) plan are lost on page reload. Only explicitly-saved menus and favorites survive, via `localStorage`.
- **No automated tests.** Correctness currently relies on manual review of the cost/matching logic plus ad hoc validation scripts and manual browser smoke tests after each content/feature change.
- **Single fixed serving size** (3 servings) baked into every recipe's `use` amounts. There's no serving-size scaling logic.
- **Non-optimal solver.** See §2.5.6. Fine at the current recipe-pool size, especially with filtering narrowing the live pool, but won't scale to guaranteeing best-possible plans if the recipe list grows much larger.
- **Prices are not live.** See §2.4.4. No mechanism exists to re-check or flag stale prices.
- **Calories are unsourced estimates** across the board. See §2.4.4. This also means the auto-derived Calories facet category (§2.5.3) inherits that same uncertainty, even though the bucketing arithmetic itself is exact.
- **No verified allergen or vegan data.** Deliberately not offered as a filter. Main Protein's "Plant-Based" bucket only guarantees the absence of the specific meat/fish ingredient keys listed in `PROTEIN_INGREDIENT_MAP` (§2.5.3). It is not a vetted vegetarian or vegan claim and must not be read as one; see the Future Ideas doc for what a real allergen pass would require before shipping.
- **Facet child counts are static, not live-faceted.** See §2.5.5. A count shown while a drawer is open doesn't shrink to reflect filters already active in other categories.
- **Saved menus and favorites are single-device, single-browser.** No export/import, no sync, no cross-device access; clearing browser storage deletes them permanently with no recovery path.
- **Report form cannot submit silently.** See §2.6.3; it hands off to the visitor's email client via `mailto:` rather than transmitting anything itself, which is a hard constraint of having no backend, not a bug.
- **Service worker is network-first.** When online, every same-origin request goes to the server (revalidating the HTTP cache) and the fresh response is stored for offline use; the cache is only read when the network fails. The install step precaches `ASSETS` with `cache: "reload"` so the offline copy is never an older HTTP-cached file. This replaced a cache-first worker (October 2026) that could serve a mismatched mix of old and new files after an update (a new `index.html` loading `planning.js` next to an old `app.js` that redeclared the same constants), which stopped `app.js` entirely: empty filters, dead sliders. New files still need adding to `ASSETS` to be available offline before first use, and bumping `CACHE_NAME` on release still clears old offline copies, but a forgotten bump no longer leaves users on a stale or broken version.
- **Only dinners, only one "round".** No concept of courses or of assigning meals to specific days. See the Future Ideas doc.

## 2.11 Deployment & CI/CD

- **Source of truth:** GitHub repository, `main` branch.
- **Trigger:** any `git push` to `main`.
- **Build step:** none. Cloudflare Pages is configured with an empty build command and output directory `/`, since the repo root already contains the final static files.
- **Deploy:** Cloudflare Pages' native GitHub integration rebuilds and republishes automatically; no GitHub Actions workflow is used.
- **Rollback:** available via the Cloudflare Pages dashboard's Deployments tab (per-deploy history).
- **Environments:** single environment (production URL). No staging/preview workflow currently configured beyond whatever Cloudflare provides by default for non-`main` branches/PRs.
- **Android distribution:** planned via PWABuilder, wrapping the live site as a Trusted Web Activity for the Google Play Store. See the README for the current step-by-step.

## 2.12 Security & Privacy Notes

- No user data is collected, stored, or transmitted to any server. There is no backend to send it to. Saved menus and favorites are the user-generated state the app persists, and neither ever leaves the browser's own `localStorage`.
- No authentication, no cookies (beyond whatever Cloudflare's edge may set for infrastructure purposes), no third-party analytics or trackers currently included.
- The only outbound network requests the app can make are the Google Fonts `@import` in `style.css` (font loading depends on Google Fonts being reachable, but fails over to system fonts harmlessly) and, if the visitor uses the report form, the `mailto:` handoff to their own mail client (§2.6.3). Nothing else in the app initiates network activity.
- Saved-menu names and the report message are rendered via a small local `escapeHtml()` helper before being injected into `innerHTML`, since both are free-text user input reflected back into the page.
- A static `privacy-policy.html` page documents all of the above for end users and Play Store review, and is linked from the app's footer.

### 2.5.9 Nutrition in planning

`recipeNutrition(recipe)` (in `planning.js`) sums each ingredient's grams × per-100 g values and divides by the 3 servings, giving per-serving values (plus salt = sodium × 2.5) and `coverage`, the share of the recipe's weight that has NEVO data. Targets are the **EU reference intakes for an average adult** (Regulation (EU) 1169/2011, Annex XIII, the "% RI" on food labels: e.g. vitamin C 80 mg, iron 14 mg, vitamin D 5 µg), with fibre at EFSA's 25 g.

- **Coverage nutrients** (protein, fibre, 7 minerals, 11 vitamins) should be reached; **limit nutrients** (salt, saturated fat, sugars) should not be exceeded. `nutritionGap(total, target)` adds up each coverage nutrient's missing share (0–1) and how far each limit is exceeded.
- A plan's target is the reference intake scaled by the **slot shares** of everything in it (breakfast 25%, lunch 30%, dinner 35%, snack 10% of a day), one serving per meal per person, so a dinners-only plan aims for dinner-sized amounts.
- The **Balanced nutrition** goal adds `nutrition × €1 × change in gap` to each candidate's score (weight 15). Simulated over full weeks (7 breakfasts, lunches and dinners, €130): average coverage of the 20 coverage nutrients rose from 76% (default goal) to 85%, nutrients fully covered from ~5 to ~8 of 20, for about €8 more per week. Vitamin D stays low under every setting, as expected from food alone.
- Plans show an "average coverage" figure: the mean of each coverage nutrient's % of target, capped at 100%.

## 2.13 Week Planner (`plan.html` / `planner.js`)

Plans breakfast, lunch, dinner and snacks for a date range and exports them for ItGetsBetter. State lives under `localStorage` key `tallyAndThymeWeekPlan`:

```js
{
  entries: [{ id, date: "2026-10-27", slot: "lunch", portions: 1, recipeId }],
  kcalTarget: 2000 | null,
  pattern: ["breakfast", "lunch", "dinner"],       // slots Generate fills each day
  dayPatterns: { "2026-11-01": ["lunch", "dinner"] }, // per-day overrides
  fixed: [{ id, slot: "breakfast", recipeId, weekdays: [0, 1, 2, 3, 4] }], // 0 = Monday
  budget: 100,                                     // for the whole range
}
```

There are **no meal times**. Entries saved before slots replaced times may still carry `time`; it's ignored.

- **Generate** replaces the range's meals (after a confirm when it has any). Fixed meals that match a day's enabled slots go in first as locked picks; every other enabled `(date, slot)` becomes a request, ordered dinners → lunches → breakfasts → snacks so cheaper slots can finish packs the dinners opened. It uses the plan goal, strict/soft setting and pantry from the main page (all in `planning.js` storage). When a slot type runs out of unique options (say 14 snacks from 9 items), a second pass relabels earlier picks to a different slot name so repeats are allowed but still costed. If the budget runs out, the status line says how many meals stayed empty.
- Generate leaves out recipes on the shared "eaten" cooldown, like the main page.
- **Days** list each day's entries in slot order, with per-row slot, portions, recipe (only options for that slot, plus the current one), kcal, a "switch" to a random option for that slot, **"Not for a month"** (marks the recipe eaten for 30 days, shared with the main page, and swaps in another option) and remove. Chips under each date toggle which slots Generate fills that day. Each day's header shows its kcal and average nutrient coverage.
- **Fill from a main-page plan** lays the last generated plan or a saved menu over the range (its day 1 on the start date), replacing only the meal types that plan contains. Plans and menus from before meal slots are read as one dinner per day.
- **Nutrition** drawer: daily average per person over the range (portions included) against the reference intakes.
- **Shopping**: every entry counts as one cooked recipe (3 servings), priced together via `buildPlanResult` with pack sharing and the pantry. A summary row shows meals, shopping cost, budget left and "left in packs"; the full list is in a drawer.
- **Export** (`itgetsbetter-meal-plan`, version 1; built by `buildItGetsBetterExport` in `planning.js`, shared with the main page) keeps its shape: `time` is always `null`, entries are sorted by date then slot order, simple items export as recipes with their (possibly empty) `steps`, `nutrition_per_portion` is filled from NEVO (kcal, protein, carbs, fat, fibre, sugar, salt per serving), and `source.nutrition_data` carries the NEVO reference.

### 2.13.1 Main page: full days, export, cooldown

The main page plans the same way: `settings.mealSlots` (default `["dinner"]`) picks the meals, the count slider is "Dinners" or "Days", and generation runs `generateSlots` with one request per day and meal (dinners first), `date: "day-N"` so the same-day rule applies. Filters apply to every meal; a meal type they empty entirely falls back to all its recipes, with a note. The plan result is `{ ...ledger, picks: [{ day, slot, recipe }], days, slots }`; locks are per `day|slot`; saved menus and the current plan store picks (`{ day, slot, recipeId }`), and older dinner-only ones still load. Below a plan, an optional "Export for ItGetsBetter" drawer puts day 1 on a chosen start date and downloads the same file as the planner. The "eaten" cooldown (`tallyAndThymeEatenLog`, now in `planning.js`) is 30 days, up from 14.

Measured over 100 simulated weeks (7 breakfasts, 7 lunches, 7 dinners, 5 snacks, €120 budget): about €113 of shopping and €13.60 left in packs per week, with 15 of 2,600 meals left empty because the budget ran out.

---

## Appendix A — Glossary

- **Marginal cost**: the extra euros a candidate recipe adds to an already-selected plan, accounting for pack capacity already paid for.
- **Pack rounding**: the rule that any partial need for an ingredient still requires buying a whole additional pack.
- **Ledger**: the per-ingredient shopping summary shown alongside a generated plan (quantity needed, packs to buy, cost, meals it's used in).
- **Pool**: the set of recipes eligible for a given generation run; equal to all of `RECIPES` unless narrowed by active filters or the Favorites toggle.
- **Facet / facet tag**: a tag (authored or derived) attached to a recipe's precomputed `_facets` array, used uniformly by the matching logic regardless of where it came from.
- **Tag category**: one of the nine parent groupings (Cuisine, Diet, Health, Price, Occasion, Main Protein, Calories, Effort, Practical) defined in `TAG_CATEGORIES`; each has its own child drawer in the UI.
- **Derived tag**: a facet tag computed at load time from a field the recipe already has (ingredients, calories, effort, mealPrep) rather than authored by hand in `data.js`. See §2.5.3.
- **Effort tier**: `quick` / `moderate` / `involved`; shown as a badge and also filterable as a derived Effort facet.
- **Saved menu**: a named, locally-stored (`localStorage`) reference to a specific set of recipe IDs plus the budget/meal-count it was generated under; reloading re-prices it against current `data.js` rather than replaying a frozen snapshot.
- **Favorite**: a recipe id stored in `localStorage`, surfaced only through the pinned ★ Favorites filter toggle.
- **PWA (Progressive Web App)**: a website that can be installed and behave like a native app via a manifest and service worker.
- **Service worker**: a background script, run by the browser, that intercepts network requests to serve cached files (enables offline use).
- **TWA (Trusted Web Activity)**: the Android mechanism used to publish a PWA to the Google Play Store as a thin native wrapper around the same live site.

## Appendix B — Current Content Inventory

- Ingredients defined: 261 (248 + 13 breakfast/lunch/snack basics added October 2026)
- Recipes and simple items defined: 296 (264 dinners; 15 can be breakfast, 30 lunch, 9 snack)
- Distinct authored tags in use: 186, across 5 authored categories (Cuisine, Diet, Health, Price, Occasion); Cuisine alone accounts for 178 of them, spanning national dishes from most of the world's countries
- Derived facet categories (zero authoring cost): Main Protein (6 buckets), Calories (3 buckets), Effort (3 buckets), Practical → Meal-Preppable
- Effort tiers: quick / moderate / involved (30 recipes currently `involved`)
- Serving size: 3 per recipe
- Currency/market: EUR, Netherlands supermarket estimates (see §2.4.4 for sourcing status)
- Service worker cache version: `tally-and-thyme-v14` (network-first, see §2.10)
- Nutrition: NEVO online 2025/9.0, 248 of 261 ingredients mapped, 26 nutrients
