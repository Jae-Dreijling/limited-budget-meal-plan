# Tally and Thyme — Software Architecture Document (SAD)

**Version:** 8.0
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

Right now it's a personal tool, using Dutch supermarket pricing. Recipes are written for three servings; a setting scales them to any whole number from 1 to 50. It's not built for multiple users, sharing, or accounts.

## 1.3 What It Currently Does

- Everything happens on **one page** with real dates: pick a date range ("This week", "Next week" or any dates), which meals to plan each day (breakfast, lunch, dinner, snack, with per-day exceptions) and a budget, then Generate. The plan is saved on the device and is still there after a reload. Every recipe is labeled with the meals it fits, and the "Meal type" chips under Filters are the same choice as "Meals each day" (they set which meals get planned).
- Shows a **health score** from 1 (treat) to 5 (superfood) on every meal, in the recipe popup (with what lifts and lowers it), per day and for the plan, worked out from a score per ingredient. Recipes can be filtered by it, and a **Healthier** goal leans plans toward higher scores.
- Shows **nutrition**: per serving in the recipe popup (energy, protein, carbs, sugars, fat, saturated fat, fibre, salt as % of the daily reference intake, plus vitamins and minerals), and per plan as coverage bars per person. A **Balanced nutrition** goal builds plans that cover more vitamins and minerals. Values come from the Dutch food composition database NEVO (RIVM); the app shows the required "Based on data from NEVO online version 2025/9.0, RIVM, Bilthoven" wherever they're used.
- Cooks for **1–50 servings** per meal (Settings, typed in): shopping amounts, packs, costs, the popup's ingredient list and the export all scale; nutrition stays per serving.
- Compares nutrition with the **average adult** (EU food-label values) by default, or with **your own targets** from a short profile (sex, age group, activity, optional weight) using the Dutch Health Council's reference values.
- Gives **nutrition hints**: what the plan is short on, with the one swap that fixes most of it and an Apply button.
- Lets you mark a recipe "eaten" / "not for a month" to keep it out of plans for 30 days.
- Shows the plan per date as compact rows (meal, recipe, kcal, portions) with **Lock**, **Swap**, **Not for a month** and **Remove** on every meal, "+ Add meal" per day, fixed meals ("oatmeal every weekday"), a daily calorie target, and an optional **Export for ItGetsBetter**.
- Lets you narrow the recipe pool through a **two-level filter hierarchy**: nine parent categories (Cuisine, Diet, Health, Price, Occasion, Main Protein, Calories, Effort, Practical) plus a pinned ★ Favorites toggle. Clicking a parent expands a drawer of its child options, each showing how many recipes currently carry it. Selections within one category combine with OR logic (Thai *or* Chinese); selections across different categories combine with AND (Thai-or-Chinese *and* Health 4). A live counter shows how many recipes match before you generate.
- Generates a plan of dinners drawn from that (possibly filtered) recipe pool, favoring combinations that share ingredients to avoid waste and stretch the budget, while prioritizing hitting the exact number of dinners requested.
- Can **repeat meals** to save money (Settings): the same breakfast, lunch, dinner or snack up to 5 times a week when that is cheaper, like finishing a big tub of yogurt; off by default.
- Leans toward **produce in season** in the Netherlands in the month of each meal (Voedingscentrum season calendar): the recipe popup says what is and isn't in season, and the plan counts its seasonal meals. Nothing is ever blocked.
- Keeps plans varied: recipes that are variations of the same meal (like different tacos and quesadillas) are grouped, and a plan avoids repeating a group, dish type, main protein or carb unless that saves real money. A setting switches groups from "rarely together" (Soft, default) to "never together" (Strict). The recipe popup lists a recipe's variations and can swap one into the plan.
- Lets you pick what a plan aims for: **Use up packs** (default), **Cheapest**, **Variety** or **Quick**, or a custom mix via sliders. Shows "Left in packs": roughly how much of what you bought would be left over in opened packs that won't keep.
- Lets you **lock** meals you like and reroll the rest around them, swap a single meal, or pick another recipe for it by hand from its popup.
- Saves a plan as a menu and loads it onto any start date later.
- Keeps a **pantry** of what you already have (always have / unopened packs / some left, optionally "use soon"). Owned items are free in plans and marked "in your pantry" on the shopping list; the **Use what I have** goal builds plans around them, and "Cooked it" in a recipe popup takes its amounts out of the pantry.
- Shows, per ingredient, exactly how much is needed, how many retail packs that requires, and the resulting cost, rounded up to whole packs since that's what you actually pay for in a shop.
- Shows how many meals in the plan use each ingredient, via a tally-mark visual.
- Shows each recipe's effort tier (`quick` / `moderate` / `involved`), prep time, and an estimated calorie count.
- Lets you click any meal card to open a **recipe detail popup**: full ingredient list with amounts, numbered cooking steps, a meal-prep indicator, all tags, and a standalone price (what this one recipe would cost bought on its own, separate from the shared-pack plan cost).
- Lets you **favorite** a recipe from that popup (heart/star toggle, stored locally). Favorited recipes can then be isolated via the ★ Favorites filter.
- Lets you **report an issue** with a recipe from the popup. This opens a small message form that hands off to your own email client via a `mailto:` link (see §2.6.3 for why, given this is a backend-less static site).
- Lets you save a generated plan under a name you choose, purely on your own device (`localStorage`), no account, no server round-trip. Saved menus are listed below the generator, and each can be reloaded (restoring the budget/meal-count sliders and recalculating the ledger against current prices) or deleted.
- **Backs up** everything (plan, pantry, favorites, saved menus, settings) to one file and imports it on another device; the file is also a valid ItGetsBetter meal plan, and each saved menu can be exported on its own.
- Works offline and can be installed on a phone home screen like a native app.

## 1.4 What It Currently Does Not Do

- It only knows your pantry as far as you enter it. It doesn't add your shopping to the pantry automatically, and doesn't track expiry dates beyond a manual "use soon" flag.
- It doesn't track partial ingredient depletion across separate weekly plans. Each "Generate" is a fresh calculation; saved menus are just a labeled snapshot you can reload, not a running pantry ledger across weeks.
- It doesn't fetch or suggest new recipes. The pool is a fixed, hand-authored list (currently 364 recipes and simple items).
- It doesn't adjust for allergies, and the only diet filter today is `vegetarian`. There's no verified allergen model (nut-free, gluten-free, etc. are deliberately not offered; see §2.10 for why that was a conscious decision, not an oversight).
- There's no concept of courses (starter/main/dessert).
- Prices are hand-verified against real Dutch supermarket listings as of when each batch was added, but aren't pulled from any live/current source. See §2.4.4 for exactly what's verified vs. estimated.
- Saved menus and favorites live in one browser's `localStorage` only. They don't sync across devices or browsers, and clearing site data deletes them.
- The report form cannot silently submit anywhere. See §2.6.3.
- Calorie figures and health scores are casual, estimated planning aids, not medical or dietary advice. This is stated directly to end users in the app's footer disclaimer.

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
├── index.html               The app: dates / meals / budget controls, plan-options card (goal,
│                             filters, pantry, fixed meals, settings), the week, saved menus, popup
├── plan.html                 Redirect to index.html (the week planner page was merged into it)
├── style.css                 All styling (design tokens as CSS variables, layout, components)
├── data.js                   Ingredient + recipe data (content, no logic)
├── nutrition.js              GENERATED from NEVO by tools/build-nutrition.js: per-100 g values
│                             for 26 nutrients per ingredient (§2.4.5); do not edit by hand
├── planning.js               Shared core: costing, pantry, variety, plan goals, nutrition,
│                             generator, eaten cooldown, ItGetsBetter export, settings (§2.5)
├── app.js                    The page: plan state by date, generate, week view and meal actions,
│                             tag filtering, recipe popup, favorites, saved menus, options UI (§2.13)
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
├── tools/check-data.js         Data checks, run in CI (§2.4.3)
├── tools/check-buttons.js      Icon-only buttons have a title and aria-label, run in CI (§2.9)
├── tools/price-age.js          Lists product prices not checked in N months (§2.4.4)
├── tools/health-draft.js       Drafts ingredient health scores from NEVO, Nutri-Score style (§2.4.6)
├── .github/workflows/check-data.yml   GitHub Action: check-data, similarity, price-age on push / PR
├── sources/                    Raw source datasets (NEVO), local only, gitignored
└── .gitignore
```

The split between `data.js` (content) and `app.js` (logic) is deliberate, so recipes and ingredients can be extended without touching the algorithm, and vice versa.

## 2.4 Data Model

Two in-memory JavaScript objects, defined in `data.js`, hold all content. Nothing is fetched at runtime; both are loaded as static script content.

### 2.4.1 `ING` (ingredients) and `PRODUCTS`

Since November 2026 what a recipe **uses** and what you **buy** are separate. `ING` is the ingredient list: what recipes refer to, with everything that belongs to the food itself (nutrition via `ING_NUTRITION`, `SEASON`, `LONG_KEEPING`, and from Phase 9 the health score). `PRODUCTS` is what shops sell, for pricing only; an ingredient can have several (a 400 g and a 700 g pack of chicken breast).

```js
ING = {
  <key>: {
    name: string,        // display name, e.g. "chicken thighs"
    unit: string,        // unit recipes measure it in: "g" | "ml" | "clove" | "onion" | "tbsp" |
                         // "tsp" | "can" | "cube" | "egg" | "slice" | "pepper" | ... (~45 distinct units)
  }
}
PRODUCTS = [
  {
    id: string,          // unique; products migrated from the old single-pack ING keep the
                         // ingredient key ("chicken"), new ones use key-size ("chicken-700g")
    ingredient: string,  // the ING key it is a pack of
    label: string,       // as sold, e.g. "1 kg net (~6 onions)"
    size: number,        // how many of the ingredient's units are in it
    price: number,       // euros for one pack
    checked: "YYYY-MM-DD", // when the price was last checked (tools/price-age.js)
    estimate?: true | string, // no real listing found; a string says why
    store?: string,      // default Albert Heijn
  }
]
```

The first product listed for an ingredient is its **usual pack**: the pantry counts "unopened packs" in it, and pantry stock and leftovers not tied to a bought pack are valued at its price per unit (`usualProduct`, `unitPriceOf` in `planning.js`).

Currently: **293 ingredients** and **293 products** (one each so far; the 13 spices and seasonings of Phase 9 included), drawn from Dutch cooking plus dozens of national cuisines added in country-by-country batches (see Appendix B for the current count of distinct cuisine tags).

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
    noSalt?: true,                          // a cooked recipe that needs no salt (sweet oats, plain eggs)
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
- **Seasoning** (since November 2026, Roadmap 6e.3): salt, black pepper and spices are ingredients like any other, with the amounts written into the steps too ("Season with ¾ tsp salt and ¼ tsp black pepper"). Every cooked recipe lists `salt`, or gets at least 0.5 g salt per serving from its other ingredients (stock, soy sauce, cheese, bacon), or is marked `noSalt: true` (7 are: sweet oats, crêpes, plain boiled eggs); `check-data.js` enforces it. Amounts stay modest, mostly ¼–1 tsp salt for 3 servings, and where the other ingredients are already salty (feta, ham, soy sauce) only pepper or spices were added, so few recipes cross the 2.5 g health-score salt limit (43 do, mostly ones salty by nature: snert, kapsalon, adobo). Spoon amounts display as fractions, and a small tbsp amount as tsp (`formatAmount`: 0.33 tbsp ground cumin reads "1 tsp").
- **`kind: "item"`**: a *simple item*, assembled rather than cooked (yogurt with granola, a cheese sandwich, an apple). Same shape as a recipe, priced the same way and still sized for 3 servings, but its `steps` are a line or two, or empty for things like fruit. The recipe popup hides the Method section when `steps` is empty, and the export sends `steps: []`.

Currently: **364 entries**: the 264 dinner recipes, plus 100 breakfast, lunch and snack recipes and simple items added in October 2026 (from the first regional batch on, national breakfasts, lunches and snacks per country; Roadmap §6d.5). Per slot: 272 can be dinner, 67 lunch, 44 breakfast, 35 snack. The original 264 have `calories`, `tags`, `mealPrep`, and `steps` populated. **186 distinct authored tags** are in use, the large majority of them cuisine tags added as the recipe set grew to cover home dishes from most of the world's countries. 31 recipes currently use the `involved` effort tier (see §2.5.5).

Most recipes were researched against real published recipes for their dish and cuisine, then scaled down to this app's fixed 3-serving convention and adapted so every ingredient is realistically available at a Dutch supermarket or toko. Where an authentic ingredient genuinely isn't obtainable in the Netherlands, the closest practical substitute was used and flagged in the recipe's own steps (for example, spinach standing in for a leafy green not sold locally, or canned tuna in place of fresh raw fish for food-safety reasons).

### 2.4.3 Data model constraints (checked by `tools/check-data.js`)

- Every `use` key in a recipe must exist in `ING`. Every ingredient has at least one product, every product a real ingredient, a unique id, a positive size and price, a valid `checked` date and only known fields; an ingredient carries only `name` and `unit` (a price or pack on it is an error).
- The `amount` in a recipe's `use` entry must be expressed in the *same unit* as that ingredient's `unit` field (e.g. garlic is always counted in cloves, never bulbs).
- These constraints are **not validated at runtime**. A typo or unit mismatch will silently produce wrong costs rather than an error. This is a known gap (see §2.10). In practice, every batch of new content added so far has been validated ad hoc with a one-off Node script that checks for dangling ingredient references and duplicate recipe IDs before shipping; that script isn't checked into the repo.
- Every recipe needs `format`, `protein` and `carb`, and every `group` should have at least two recipes. `node tools/similarity.js` checks both, and lists ungrouped recipe pairs with high ingredient overlap (ignoring staples everything shares: garlic, onion, oils, butter, salt and pepper) so new recipes can be grouped or reconsidered before shipping. It runs in CI next to `tools/check-data.js`, which fails the build on broken data (unknown ingredient keys, duplicate ids, missing variety fields or meal types, invalid effort tiers, ingredients without a NEVO mapping or grams per unit, `nutrition.js` out of date, groups with one recipe, a cooked recipe without salt or anything salty unless it's `noSalt`) and warns about suspicious amounts (over 40 spoons, over 450 g of one ingredient per serving) and calories far from the old estimate. Warnings show as annotations in GitHub; they don't fail the build.

### 2.4.4 Price sourcing status

Ingredient prices are checked against real Dutch supermarket listings, primarily Albert Heijn, via web search against `ah.nl` (not a live scrape, since AH.nl and Jumbo.nl are JS-heavy SPAs that don't respond to a simple fetch). A small number of ingredients, mostly specialty items from toko/international stores, have no clean listing available and carry a hand-estimated price instead; these carry `estimate` on their product (`true` or a note saying why), and the export marks them (`price_is_estimate`).

Because sourcing was done via cached search snippets rather than a live price feed, and because supermarkets run frequent promotions, any given price should be read as "roughly correct as of when it was checked," not "current." Each product's `checked` date says when; `tools/price-age.js` lists products not checked for 6 months (a warning in CI), oldest and most used first. After re-checking a price, update its `checked` date even if the price was right. (Until November 2026 the age came from `git blame` on the ingredient's line; the migration copied those dates into `checked`.)

**Calories and nutrition** are calculated from NEVO ingredient data (§2.4.5). The original hand-estimated `calories` are kept as `caloriesEstimate` at runtime and only used for the two recipes where less than 90% of the weight has NEVO data. The footer states that figures are planning aids, not medical or dietary advice.

### 2.4.5 Nutrition data (NEVO)

Source: **NEVO online 2025/9.0** (RIVM), the Dutch food composition database: 2,328 foods, about 130 nutrients, per 100 g edible part. Downloaded once by the project owner (accepting RIVM's terms) into `sources/nevo-2025/`, which is gitignored; only the derived `nutrition.js` is committed.

- **`ING_NUTRITION`** (in `data.js`) maps every ingredient to `[NEVO code, grams per unit]`. Grams per unit converts the ingredient's own unit (clove, can, slice, tbsp…) to grams; cans use drained weight where the liquid is poured off, and ml counts as g. 248 of 261 ingredients have a NEVO food. Some are the closest stand-in and are marked `≈` in a comment (fish sauce → soy sauce, paneer → mozzarella, spice blends → curry powder, red lentils → dried green/brown lentils, pigeon peas → black-eyed beans…). 13 have no usable NEVO food and are `null` (saffron, sumac, egusi, allspice, cardamom, ground coriander, lemongrass, fenugreek, nigella, vine leaves, mirin, nutritional yeast, dried lime); they count as zero, which is negligible since they're almost all small amounts of spice.
- **`tools/build-nutrition.js`** reads the NEVO CSV and writes `nutrition.js`: `NUTRIENTS` (26: energy, protein, carbs, sugars, fat, saturated fat, fibre, sodium, potassium, calcium, magnesium, iron, zinc, selenium, iodine, vitamins A, D, E, K, B1, B2, niacin, B6, folate, B12, C) and `NUTRITION` (per-100 g values per ingredient, **copied unchanged**, as NEVO's terms require), plus `NUTRITION_SOURCE`. Rerun it after changing `ING_NUTRITION` or downloading a new NEVO version (RIVM asks users to switch to new versions).
- **Terms of use** (NEVO 2025/9.0 conditions): values unchanged; any additions clearly marked; output must say "Based on data from NEVO online version 2025/9.0, RIVM, Bilthoven" (shown in both pages' footers, the recipe popup, nutrition drawers, and the export's `source.nutrition_data`); users may not be charged for the data. Fine while the app is free; ask RIVM (nevo@rivm.nl) before any paid version.
- **Data fixes found by the calorie check**: comparing computed calories with the old estimates exposed recipes with flour in grams entered as tablespoons (Fish and Chips, Chicken Roti, Naan-e-Afghani, Khachapuri, Lahoh) and 375 ml of frying oil in Saoto soup that the steps don't use. All were corrected; this also fixed their prices (Roti was buying four 1 kg bags of flour). After the fixes, computed calories are a median 7% above the old estimates, which is expected (e.g. chicken thighs with skin and coconut milk are richer than estimated).

### 2.4.6 Health scores (`ING_HEALTH`)

Every ingredient has a score from 1 to 5 in `ING_HEALTH` (`data.js`): **5** superfood (leafy greens, broccoli, legumes, oily fish, berries, unsalted nuts and seeds), **4** very healthy (most vegetables and fruit, whole grains, eggs, white fish, tofu, plain yogurt, olive oil), **3** fine (white rice, pasta, white bread, potatoes, lean red meat, milk), **2** in moderation (cheese, butter, cream, sausages, stock cubes, salty and sugary sauces, sugar), **1** treat (croquettes, crisps, sweets, sweet spreads, mayonnaise). A score is a number, or `[score, "why"]` when it differs from the draft.

The draft comes from `tools/health-draft.js`: the Nutri-Score (2023 version) of the food's NEVO values per 100 g, with the categories for fats/oils/nuts, cheese and red meat and a hand-set fruit/vegetable/legume share; A with a strong score (−6 or lower) is 5, other A and B 4, C 3, D 2, E 1. Ultra-processed foods lose a point, and refined starch (≥ 50 g carbohydrate, < 4 g fibre, hardly any vitamins or minerals) is at most 3. All drafts were reviewed by hand against the scale; 111 of 293 differ, each with its reason (white fish 4 not 5, butter 2 not 1, sausages 2, liquid stock 3 because it's mostly water and its salt already counts). Drinks and ingredients without NEVO data have no draft and are scored by hand. `tools/check-data.js` fails on a missing or non-whole score, and on a score that differs from the draft without a reason.

**Recipes** (`recipeHealth` in `planning.js`): the average of the ingredients' scores, each weighted half by its share of the recipe's grams and half by its share of its calories, so neither a salad's oil nor its vegetables disappear. More than 2.5 g salt per serving costs half a point. The exact value is kept (sorting, export); the badge rounds it. `best`/`worst` are the two ingredients pulling it up and down most (weight × distance from the average). Day and plan averages (`averageHealth`) weight meals by calories, so a snack counts less than a dinner. Over the 364 recipes: 1 treat, 23 in moderation, 226 fine, 108 very healthy, 6 superfood (after the spice pass); kapsalon (fries, shoarma, cheese, garlic sauce) 2.3, dal tadka 4.1, three-bean salad 4.7. The score replaced the hand-set Healthy/Indulgent tags (November 2026); the export still adds `healthy` (4–5) and `indulgent` (1–2) to a recipe's tags.

## 2.5 Core Algorithm (`app.js`)

### 2.5.1 Pack-aware costing — `planCost(recipes)`

Given a set of recipes, this function:
1. Sums the required amount of every ingredient across all recipes in that set (same unit as defined in `ING`).
2. For each ingredient, buys the cheapest mix of its products that covers it: `buyFor(key, amount)`. With one product that's `ceil(amount / size)` packs; with several it tries every count of each product but the smallest-last one, which covers the rest, and keeps the cheapest (ties: less bought, then fewer packs). Needing 900 g with 400 g (€4.29) and 700 g (€6.99) packs buys one of each, €11.28. Results are cached per ingredient and amount.
3. Costs that ingredient as the sum of what it buys.
4. Returns the total cost and a per-ingredient breakdown (`amount`, `fromPantry`, `packs`, `cost`, `bought`, `buy`: the products and counts). The ledger shows the mix ("1 × 400 g tray + 1 × 700 g tray"); what's left in bought packs is valued at what was paid.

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

`TAG_META` is the single source of truth for both grouping (which parent a tag renders under) and display text, so a tag's internal key (`health4`, `cheap`) can differ from what the user sees ("4 · Very healthy", "Budget-Friendly") without touching `data.js`. Adding a brand-new category is one entry in `TAG_CATEGORIES` plus entries in `TAG_META`. Nothing else in the filtering or rendering code needs to know it exists.

### 2.5.3 Facet tags: authored vs. derived (`deriveFacetTags`)

Not every filterable tag lives in `data.js`. Four of the nine categories, Main Protein, Calories, and Effort entirely, plus most of Practical, are computed once at load time from fields the recipes already have, at zero manual tagging cost:

- **Main Protein**: `PROTEIN_INGREDIENT_MAP` lists which `ING` keys imply which protein (`chicken` → Chicken, `beef`/`beeftartare` → Beef, `pork`/`bacon`/`baconlardons`/`ham`/`bratwurst`/`chorizo` → Pork, `lambmince` → Lamb, `salmon`/`codfillet`/`mussels`/`prawns` → Fish & Seafood). A recipe with none of those ingredient keys is bucketed Plant-Based. A recipe can land in more than one bucket; Coq au Vin has both chicken and bacon lardons, so it's filterable under either.
- **Calories**: bucketed straight from `recipe.calories`: Light (<450), Moderate (450–700), Hearty (700+).
- **Effort**: `recipe.effort` itself (`quick`/`moderate`/`involved`). This field already existed for the badge shown on every card; it just wasn't filterable until this was added.
- **Practical → Meal-Preppable**: `recipe.mealPrep === true`.
- **Health → 5 · Superfood … 1 · Treat**: the recipe's rounded health score (`health1`–`health5`, §2.4.6), listed 5 to 1 rather than alphabetically. "High-Volume, Low-Cal" in the same category is still authored.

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

The generator lives in `planning.js`, apart from the page code. Its general form is `generateSlots(budgetAmount, requests, regenerateAttempt, options)`: `requests` is a list of slots to fill, one pick each (`{ slot: "lunch", pool, ...anything else, like the planner's date }`), and `options.locked` holds already-placed `{ slot, recipe }` picks. Every pick is costed against everything picked so far across all slots, so a lunch can finish a pack a dinner opened. Variety and "no repeat" look only within the same slot type (two breakfasts shouldn't both be oats, but oats and a curry don't compete). Requests that carry a `date` also never get a recipe already planned that day, and the same recipe in a different slot on another day costs as much as a variation-group repeat (measured over 100 simulated weeks: no same-day duplicates, about one cross-slot repeat per week, typically a sandwich used for both a breakfast and a lunch). It returns `{ picks, unfilled }`.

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

**Plan goals — `PLAN_GOALS` / `scoreCandidate`.** A candidate's score (lower is better) is a weighted sum of these terms, all in euros or euro-equivalents:

```
score = w.cost     × marginal cost
      + w.leftover × change in "left in packs" (negative when it uses up an opened pack)
      + w.variety  × variety penalty
      + w.time     × prep minutes / 15
      − w.pantry   × change in pantry value used (§2.6.6)
      + w.health   × (5 − recipe health score) × €1   (§2.4.6)
```
(plus the nutrition term, §2.5.9, and the season term, §2.5.10).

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
| Healthier | 1 | 0.5 | 1.5 | 0 | 0 (+ health 4) | 7 dinners, €60: average health 3.2 → 3.65 for about the same cost (8 plans each; weight 2 gave 3.5, 6 gave 3.7 for €3 more) |
| *(Phase 1 scoring, for comparison)* | 1 | 0 | 1 | 0 | 0 | €32.45 / €6.81 / 29 |

Weights higher than 1 also sharpen the pick, since the temperature is fixed in euros: "Cheapest" at cost weight 3 behaves close to always taking the cheapest candidate. Variation-group repeats stay at or under ~3% for every preset. Custom weights saved before the pantry, nutrition or health term existed get 0 for it. The Health score slider goes to 8.

This is a local greedy heuristic, not an optimal solver. It doesn't guarantee the cheapest possible combination of N recipes for a given budget, only a reasonable one found by making locally-good choices in a randomized order, with a safeguard against under-filling the requested count. At 264 recipes this remains fine in practice, since filtering typically narrows the live pool back down to a manageable size before the algorithm runs.

### 2.5.7 Result construction — `buildPlanResult(selected, budgetAmount, requested)`

Factored out of `generatePlan` so it can be reused by the saved-menu Load path (§2.7.2) and by the recipe modal's standalone-price calculation (§2.6.1), both of which need the same shopping-ledger shape without re-running the generator. Builds the ledger from `planCost`'s breakdown, plus a per-ingredient count of how many selected recipes reference it, used for the tally-mark visual.

### 2.5.8 Effort tiers

`effort` is a free-form string used as display text, as a CSS class name (`pl-badge.quick` / `.moderate` / `.involved`), and, since §2.5.3, as one of the auto-derived Effort facet tags. The third tier, `involved`, was added to give genuinely multi-step, long-prep dishes (biryani, rendang, paella, coq au vin, pho, tagine, and many of the slower-cooked national dishes added since) a visually distinct badge from `moderate`.

## 2.6 Recipe Modal, Favorites & Report (`app.js`)

### 2.6.1 Recipe detail modal

Clicking a `.pl-card` in the results (event delegation on `#results`, reading `data-recipe-id`) looks the recipe up in `RECIPES` and calls `openRecipeModal(recipe)`, which populates `#recipeModalContent` and toggles the `.open` class on a fixed-position backdrop (`#recipeModalBackdrop`). The modal shows the recipe's name, effort/time badge, its health score badge, a meal-prep badge when `recipe.mealPrep` is true, all tags, the full ingredient list (reusing `formatAmount()`), the numbered `steps`, and a standalone price: `planCost([recipe]).total`, i.e. what buying every ingredient for just this one recipe would cost with no pack-sharing against other meals in a plan. That figure is deliberately labeled "if made on its own," since it runs somewhat against the app's core pack-sharing premise and could otherwise read as inconsistent with the plan-level ledger. The modal closes via its close button, clicking the backdrop, or Escape.

Each ingredient in the list shows its own health score (its reason on hover, if it has one), and a **Health score** section says what lifts and pulls the score down and whether the salt cost half a point. Meal rows show the rounded score as a colored badge, each day's header and the plan footer the calorie-weighted average.

For a recipe with a `group`, the modal also lists its **Variations**: the other recipes in that group. Clicking one opens its modal. When the open recipe is in the current plan, each variation not already in the plan gets a "Swap in" button that replaces the recipe in the plan with that variation, rebuilds the ledger via `buildPlanResult`, and updates the stored current plan.

### 2.6.2 Favorites (`localStorage`)

A star button in the modal toggles the recipe's id in a `localStorage` array (key `tallyAndThymeFavorites`) via `toggleFavorite(id)`, using the same read/write/try-catch pattern as saved menus (§2.7). Favoriting a recipe doesn't move it anywhere on its own; it only becomes visible through the pinned ★ Favorites toggle in the filter row (§2.5.5), which narrows `matchingRecipes()` to just the favorited set before any category filters are applied.

### 2.6.3 Report form — why it's a `mailto:` link, not a submission

The modal's "Report an issue" button reveals a small panel with a textarea and a send button. Clicking send builds a `mailto:info@kaeljourney.com` URL (recipe name and id plus the typed message, URL-encoded) and sets `window.location.href` to it. This opens the visitor's own email client with the message pre-filled; nothing is transmitted by the app itself. This follows directly from §2.1: there is no backend, so a static site has no server endpoint to POST a report to. A third-party form service, or a real backend, would both add an external dependency and ongoing maintenance the rest of this architecture avoids. `mailto:` needs no new infrastructure and is honest about what's actually happening. The in-panel copy says this explicitly, so it doesn't read as a broken "Send" button when nothing appears to happen; the actual send has to complete in whatever mail client picks up the link.

### 2.6.4 Settings (`localStorage`)

Per-device preferences are stored as one JSON object under the `localStorage` key `tallyAndThymeSettings` and merged over `DEFAULT_SETTINGS` on load, so new settings can be added without migrating old saved objects. Changing any of them resets the regenerate ramp, since they're all part of the Generate fingerprint.

- **Plan goal** (`goal`, `weights`), shown as chips under the budget controls with an "Advanced" drawer of four weight sliders. `goal` is a `PLAN_GOALS` key, or `"custom"` once a slider is moved; `weights` is only read for `"custom"`, so tuning a preset's weights in code reaches everyone using that preset.
- **Servings per meal** (`servings`, a typed whole number from 1 to 50 (`MAX_SERVINGS`), default 3; anything else is ignored and the box goes back to the current value). Sets `servingScale` in `planning.js`, used by costing, the pantry and the export.
- **Nutrition targets** (`profile`: `null` for the average adult, or `{sex, age, activity, weight}`), see §2.5.9.
- **Repeat meals: Off / Allowed** (`repeats`, default `false`). Allowed lets `generateSlots` give the same recipe to the same meal on other days, at most 5 times in any 7 days and never twice on one day. Each earlier time adds €0.75 × the variety weight instead of the full variety penalty, so a repeat is only picked when it saves money. Simulated full weeks (4 meals a day, €150): €101 → €75, 28 → 12 distinct recipes.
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

**Spice rack.** Spices are priced like any product: a recipe needing ½ tsp of cumin buys the whole jar unless the pantry has it (jars keep, so their leftover never counts as waste). At the top of the Pantry panel, the **Spice rack** shows `SPICE_RACK` (`planning.js`): salt, black pepper and the 14 dried spices recipes use most (cumin, bay leaves, paprika, smoked paprika, chili flakes, curry powder, oregano, allspice, cinnamon, nutmeg, turmeric, coriander, cardamom, thyme), as chips. A lit chip is `{ state: "staple" }`; "I have all of these" lights them all, and each can be unticked. Lit rack spices aren't listed again in the pantry list below, but count in the Pantry badge and are exported with the pantry like any staple. Measured (7 dinners, €60, default goal, 10 plans): €49.34 with an empty pantry, €41.72 with the whole rack ticked; before the spice pass about €42.
- **full**: `amount` unopened packs. **partial**: `amount` in the ingredient's own unit.
- **useSoon**: should be used first. Using it counts double toward `pantryUsed`, and any of it the plan doesn't use counts toward "left in packs", since it's about to go off.

`pantryHas(key)` turns an entry into an amount (Infinity for staples). `planCost` uses it, so pantry stock is free everywhere: plan costs, the ledger, the cheapest-dinner check and the popup's "if made on its own" price. Changing the pantry re-prices the plan on screen (same meals) and is part of the Generate fingerprint.

`pantryUsed` is the euro value of owned, non-staple stock the plan uses (use-soon counted double). The **Use what I have** goal adds `pantry: 2`, which subtracts the change in `pantryUsed` from a candidate's score. Owned items are already free under every goal, so plans lean on the pantry anyway; this goal pulls harder. Simulated over 250 plans with 600 g of use-soon chicken, a bag of use-soon spinach, 2 cans of coconut milk, 6 eggs and rice as a staple (€45, 5 dinners): the default goal used €15.42 of pantry stock and spent €20.37; Use what I have used €17.75 and spent €22.02, with the chicken and spinach in 100% of plans.

The panel lists the pantry's contents, or with text in the search box, up to 30 matching ingredients from `ING`. Each row has a state dropdown, an amount field (packs or units) and a use-soon checkbox. Ingredients that disappear from `data.js` are dropped on load.

**Cooked it.** The recipe popup marks ingredients that are in the pantry, and, when the recipe uses any non-staple pantry items, offers "Cooked it: take from pantry": `takeFromPantry(recipe)` subtracts its amounts, removes what's used up, leaves staples alone, and keeps whole unopened packs as unopened. There is no automatic "add my shopping to the pantry" yet; bought items are added by hand.

## 2.7 Saved Menus (`localStorage`)

A generated plan can be named and saved locally, independent of the recipe/ingredient data itself.

### 2.7.1 Storage shape

One `localStorage` key, `tallyAndThymeSavedMenus`, holding a JSON array. Each menu keeps its meals the way an ItGetsBetter file does (§2.13), so a menu can be exported as one directly:

```js
{
  id: string,          // `${Date.now()}-${random}`
  name: string,        // user-supplied, or "Menu – <date>" if left blank
  range: { from, to }, // the dates it was saved for
  plan: [{ date, slot, time: null, portions, recipe_id }], // recipe ids, NOT recipe snapshots
  slots: string[],     // meals per day when saved
  budget: number,
  servings: number,    // servings per meal when saved (since November 2026)
  generation: object,  // generationSettings() when saved: meals each day, filters, fixed meals
  spent: number,       // snapshot of cost at save time
  savedAt: number,     // Date.now()
}
```

Menus saved before October 2026 stored day numbers (`picks`) or only dinner `recipeIds`; `loadSavedMenus()` converts them on first read, dating them from the day they were saved, and writes them back.

Storing recipe ids rather than recipe snapshots is deliberate: a saved menu always reflects the current `data.js` content (prices, names). A recipe that no longer exists is skipped when the menu is shown or loaded.

### 2.7.2 Save / Load / Export / Delete

- **Save**: the meals in the current date range, newest menu first.
- **Load**: day 1 of the menu lands on the current start date; the range takes the menu's length, those days' meals are replaced, and meals per day and budget are restored. It doesn't rerun the generator, so a loaded menu is the exact same recipes, re-priced.
- **Export**: downloads the menu as an ItGetsBetter meal-plan file, on the dates it was saved for.
- **Delete**: removes it.

All reads and writes are wrapped in `try`/`catch` and fail quietly, since private browsing and storage-disabled contexts can throw on access.

### 2.7.3 Back up and import (Settings → Your data)

- **Back up everything** downloads the ItGetsBetter meal-plan file for the current range plus a `tally_and_thyme` section: `{ version: 1, plan` (the whole week state), `settings, pantry, favorites, saved_menus, eaten }`. ItGetsBetter's importer only reads the fields it knows, so it imports a backup as a plan (checked against its `parseMealPlanFile`).
- **Import…** reads a backup or a plain ItGetsBetter file (`format: "itgetsbetter-meal-plan"`, version 1) and lists what it holds, with a checkbox per part. Checked parts are written to their `localStorage` keys and the page reloads, so the normal load functions check what came in; unknown recipes and ingredients are dropped and counted. A plain ItGetsBetter file only offers the plan: its meals replace the meals on its dates.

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

Every button that shows only an icon (lock, swap ⇄, not for a month, remove ×, favorite ☆, close ×) has a `title` saying what it does, shown on hover, and the same text as `aria-label` for screen readers. `tools/check-buttons.js` enforces this in CI.

## 2.10 Known Technical Limitations

- **Data is validated in CI, not at runtime.** `tools/check-data.js` catches broken references and suspicious amounts on every push, and parses the four page scripts together, since they share one global scope and a top-level `const` declared in two of them stops the page at load, but the app itself still fails silently (`NaN` or a wrong cost) on bad data that reaches it.
- **No persistence of planning state.** Budget, meal count, active filters, and the currently-displayed (unsaved) plan are lost on page reload. Only explicitly-saved menus and favorites survive, via `localStorage`.
- **No automated tests.** Correctness currently relies on manual review of the cost/matching logic plus ad hoc validation scripts and manual browser smoke tests after each content/feature change.
- **Servings scale linearly.** Recipes are written for 3 servings and scaled by `servings / 3` (`scaledUse` in `planning.js`); things that don't scale linearly (spices, a single egg in a batter, cooking times) are not adjusted.
- **Non-optimal solver.** See §2.5.6. Fine at the current recipe-pool size, especially with filtering narrowing the live pool, but won't scale to guaranteeing best-possible plans if the recipe list grows much larger.
- **Prices are not live.** See §2.4.4. `tools/price-age.js` lists products whose `checked` date is 6+ months old (shown as a CI warning), so re-checking against AH can start with the most-used ones; the re-check itself is by hand.
- **Calories are unsourced estimates** across the board. See §2.4.4. This also means the auto-derived Calories facet category (§2.5.3) inherits that same uncertainty, even though the bucketing arithmetic itself is exact.
- **No verified allergen or vegan data.** Deliberately not offered as a filter. Main Protein's "Plant-Based" bucket only guarantees the absence of the specific meat/fish ingredient keys listed in `PROTEIN_INGREDIENT_MAP` (§2.5.3). It is not a vetted vegetarian or vegan claim and must not be read as one; see the Future Ideas doc for what a real allergen pass would require before shipping.
- **Facet child counts are static, not live-faceted.** See §2.5.5. A count shown while a drawer is open doesn't shrink to reflect filters already active in other categories.
- **Saved data is single-device.** Plan, pantry, favorites and saved menus live in one browser's `localStorage`. There is no sync; "Back up everything" and "Import…" (§2.7.3) move them by hand, and clearing browser storage without a backup deletes them.
- **Report form cannot submit silently.** See §2.6.3; it hands off to the visitor's email client via `mailto:` rather than transmitting anything itself, which is a hard constraint of having no backend, not a bug.
- **Service worker is network-first.** When online, every same-origin request goes to the server (revalidating the HTTP cache) and the fresh response is stored for offline use; the cache is only read when the network fails. The install step precaches `ASSETS` with `cache: "reload"` so the offline copy is never an older HTTP-cached file. This replaced a cache-first worker (October 2026) that could serve a mismatched mix of old and new files after an update (a new `index.html` loading `planning.js` next to an old `app.js` that redeclared the same constants), which stopped `app.js` entirely: empty filters, dead sliders. New files still need adding to `ASSETS` to be available offline before first use, and bumping `CACHE_NAME` on release still clears old offline copies, but a forgotten bump no longer leaves users on a stale or broken version.
- **Only dinners, only one "round".** No concept of courses or of assigning meals to specific days. See the Future Ideas doc.

## 2.11 Deployment & CI/CD

- **Source of truth:** GitHub repository, `main` branch.
- **Trigger:** any `git push` to `main`.
- **Build step:** none. Cloudflare Pages is configured with an empty build command and output directory `/`, since the repo root already contains the final static files.
- **Deploy:** Cloudflare Pages' native GitHub integration rebuilds and republishes automatically.
- **Checks:** a GitHub Actions workflow (`.github/workflows/check-data.yml`) runs `tools/check-data.js`, `tools/similarity.js` and `tools/price-age.js --warn` on every push and pull request. It doesn't block Cloudflare's deploy; a red check is a signal to fix the data.
- **Rollback:** available via the Cloudflare Pages dashboard's Deployments tab (per-deploy history).
- **Environments:** single environment (production URL). No staging/preview workflow currently configured beyond whatever Cloudflare provides by default for non-`main` branches/PRs.
- **Android distribution:** planned via PWABuilder, wrapping the live site as a Trusted Web Activity for the Google Play Store. See the README for the current step-by-step.

## 2.12 Security & Privacy Notes

- No user data is collected, stored, or transmitted to any server. There is no backend to send it to. Saved menus and favorites are the user-generated state the app persists, and neither ever leaves the browser's own `localStorage`.
- No authentication, no cookies (beyond whatever Cloudflare's edge may set for infrastructure purposes), no third-party analytics or trackers currently included.
- The only outbound network requests the app can make are the Google Fonts `@import` in `style.css` (font loading depends on Google Fonts being reachable, but fails over to system fonts harmlessly) and, if the visitor uses the report form, the `mailto:` handoff to their own mail client (§2.6.3). Nothing else in the app initiates network activity.
- Saved-menu names and the report message are rendered via a small local `escapeHtml()` helper before being injected into `innerHTML`, since both are free-text user input reflected back into the page.
- A static `privacy-policy.html` page documents all of the above for end users and Play Store review, and is linked from the app's footer.

### 2.5.10 Seasons

`SEASON` in `data.js` lists the months fresh produce is in season in the Netherlands (outdoors, unheated greenhouse or storage), from the Voedingscentrum groente- en fruitkalender (based on Velt, with Bionext). Only produce with a real season is listed; all-year local produce (leek, onions, carrots, beetroot, mushrooms), imported fruit and frozen or canned produce count as neutral. In `generateSlots`, each candidate's score gets `seasonScore(recipe, month)`: −€1.50 per in-season ingredient and +€0.80 per out-of-season one, at most 3 of each, for the month of the request's date (option `seasons`, on by default). Simulated full weeks (4 meals a day, €130): in-season produce +35–45% in July and October, out-of-season produce −25% in January, cost within ±€3. `isSeasonal()` (some in-season produce and no more out-of-season than in) drives the popup's "In season" badge and the plan's "In season" count. `tools/check-data.js` checks keys and months.

### 2.5.9 Nutrition in planning

`recipeNutrition(recipe)` (in `planning.js`) sums each ingredient's grams × per-100 g values and divides by the 3 servings, giving per-serving values (plus salt = sodium × 2.5) and `coverage`, the share of the recipe's weight that has NEVO data. Targets are the **EU reference intakes for an average adult** (Regulation (EU) 1169/2011, Annex XIII, the "% RI" on food labels: e.g. vitamin C 80 mg, iron 14 mg, vitamin D 5 µg), with fibre at EFSA's 25 g.

With a **profile** set, `personalReference(profile, kcal)` replaces these with the Dutch Health Council's reference values (report 2018/19e, based on EFSA's): energy from the Henry BMR equations × a physical activity level (1.4 / 1.6 / 1.8 / 2.0) using the entered weight or a reference weight (63 kg women, 74 kg men), or the user's daily calorie target if set; protein 0.8 g/kg; fibre 3.4 g/MJ; saturated fat under 10% of energy; salt 6 g; vitamins and minerals by sex and age group (e.g. iron 16 mg for women under 50, vitamin D 20 µg from 70). `activeReference` holds the values in use, and the popup's column reads "% target" instead of "% RI".

- **Coverage nutrients** (protein, fibre, 7 minerals, 11 vitamins) should be reached; **limit nutrients** (salt, saturated fat, sugars) should not be exceeded. `nutritionGap(total, target)` adds up each coverage nutrient's missing share (0–1) and how far each limit is exceeded.
- A plan's target is the reference intake scaled by the **slot shares** of everything in it (breakfast 25%, lunch 30%, dinner 35%, snack 10% of a day), one serving per meal per person, so a dinners-only plan aims for dinner-sized amounts.
- The **Balanced nutrition** goal adds `nutrition × €1 × change in gap` to each candidate's score (weight 15). Simulated over full weeks (7 breakfasts, lunches and dinners, €130): average coverage of the 20 coverage nutrients rose from 76% (default goal) to 85%, nutrients fully covered from ~5 to ~8 of 20, for about €8 more per week. Vitamin D stays low under every setting, as expected from food alone.
- **Nutrition hints** (`nutritionHints` in `app.js`): in the plan's Nutrition drawer, up to 3 coverage nutrients under 70% of target, worst first, each with the single swap that helps most. Every unlocked meal is tried against the other recipes for its meal type under Swap's rules (filters, never twice on a day, repeats, strict groups); a swap must not raise the plan's overall `nutritionGap`, must fit the budget, and scores the share of target it adds minus 5 points per euro extra (it must come out above zero). **Apply** makes the swap. Vitamin D is left out of the hints and gets one note instead (food alone rarely covers it; the Health Council advises a supplement for some groups). Results are cached per plan, so ordinary clicks don't recompute them.
- Plans show an "average coverage" figure: the mean of each coverage nutrient's % of target, capped at 100%.

## 2.13 The week (`index.html` / `app.js`)

Until October 2026 there were two pages that both generated plans: the main page (filters, goal, popup, locks; days numbered 1, 2, 3) and a separate week planner (`plan.html` / `planner.js`: real dates, per-day meals, fixed meals, hand edits, saved state). They were merged into one page with all of it; `plan.html` is now a redirect so bookmarks and installed shortcuts keep working.

**State** lives under `localStorage` key `tallyAndThymeWeekPlan`, the key the old planner used, so a week planned there carried over:

```js
{
  entries: [{ id, date: "2026-11-03", slot: "lunch", portions: 1, recipeId, locked: true }],
  range: { from: "2026-11-02", to: "2026-11-08" },     // starts as this week, then remembered
  pattern: ["breakfast", "lunch", "dinner"],            // meals Generate fills each day
  dayPatterns: { "2026-11-08": ["lunch", "dinner"] },    // per-day exceptions
  fixed: [{ id, slot: "breakfast", recipeId, weekdays: [0, 1, 2, 3, 4] }], // 0 = Monday
  budget: 140,                                           // for the whole range
  kcalTarget: 2000 | null,
}
```

There are **no meal times**; a `time` left on old planner entries is dropped on load. Without a saved pattern, the main page's old `settings.mealSlots` is used, otherwise dinner only.

- **Controls:** date range (From / To, "This week", "Next week"; moving the start keeps the range's length), "Meals each day" chips, budget slider (up to €300), Generate. The options card has five tabs: Goal, Filters, Pantry, **Fixed** (fixed meals), Settings (daily calorie target, similar recipes).
- **Clear plan** (next to Generate, shown when the dates have meals) removes every meal on the dates shown, locked ones included, after a confirmation; meals on other dates stay.
- **Generate** (`generateRange`) fills every enabled meal of every day through one `generateSlots` call, dinners first so other meals can finish their packs. Locked meals and fixed meals go in as locked picks; every other meal in the range is replaced. Filters apply to every meal, and a meal type they empty falls back to all its recipes, with a note in the status line. When a meal type runs out of unique options, a second pass relabels earlier picks so repeats are allowed but still costed. Recipes on the "eaten" cooldown are left out. With any locked meal the button reads "Reroll unlocked".
- **The week:** one card per date with kcal (against the target), average nutrient coverage, the day's meal chips, and a compact row per meal: meal type, recipe name (opens the popup), kcal, portions, and icon buttons **Lock**, **Swap**, **Not for a month** (marks the recipe eaten for 30 days and swaps it) and **Remove**. "+ Add meal" fills the day's first missing meal. Swap and Add use `pickReplacement`: a one-request `generateSlots` with every other meal locked and high randomness (`SWAP_RANDOMNESS`), so the pick respects cost, goal, variety and the same-day rule but varies between presses. On phones a row wraps: name on one line, kcal, portions and buttons below.
- **Popup:** opened from a meal it knows that meal (`modalEntryId`): Variations' "Swap in" replaces just that meal, and "Pick a different …" is a searchable list of that meal type's recipes. Opened elsewhere, "Swap in" replaces every meal on screen with that recipe.
- **Beside the week** (below it on phones): the shopping ledger. Below: the nutrition drawer (per person, portions included, against the slot-share target), totals (meals, spent, budget left, left in packs), Save menu and **Export for ItGetsBetter** (optional).
- **Saved menus** store meals by day number (`{ day, slot, recipeId, portions }`) and load onto the current start date, resizing the range to the menu's length and replacing those days. Dinner-only menus from before meal slots still load.
- **Export** (`itgetsbetter-meal-plan`, version 1; `buildItGetsBetterExport` in `planning.js`): `time` always `null`, entries sorted by date and meal, simple items as recipes with their (possibly empty) `steps`, `nutrition_per_portion` from NEVO, `source.nutrition_data` with the NEVO reference. Since October 2026 it carries everything the app knows, in fields ItGetsBetter's v1 importer ignores (checked against its `parseMealPlanFile`): `nutrition_per_portion` has all 26 NEVO nutrients plus salt (`kcal`, `protein_g` … `vitamin_c_mg`, µg as `ug`; the v1 fields first, unknown as `null`); each recipe adds `kind`, `meal_types`, `effort`, `time`, `meal_prep`, `dish_type`, `main_protein`, `main_carb`, `variation_group`, `servings_as_written`, `cost_on_its_own_eur`, `health` (score, exact, label, scale, lifted_by, pulled_down_by, over_salt_limit), `nutrition_percent_of_daily_target`, `nutrition_coverage` and `nutrition_missing_ingredients`; each ingredient adds `ingredient_id`, `original_unit`, `grams`, `pack` (its usual product: label, size, unit, price), `products` (every product it's sold as: id, label, size, unit, price, store, when checked, whether estimated), `nevo_code`, `health_score`, `health_label`, `health_note` (the reason, when it differs from the draft) and `season_months` (its `unit` stays g/ml/tbsp/tsp/piece for ItGetsBetter); each plan row adds `recipe_name`, `kcal` (portions included), `locked`, `in_season`, `health_score` and `health_score_exact`; `settings` holds every setting that shaped the plan: budget, servings (and as written), plan goal and its weights, repeat meals and their limit, similar recipes, the seasonal lean, the nutrition profile, recipes on "not for a month" (with the date they come back), and from the page (`generationSettings` in `app.js`) the meals each day, days with other meals, active filters (category and tags, by label), favorites only and fixed meals. Rule: any new option that changes what Generate picks is shown in Settings or the planner and added here; and the file adds `summary` (days, meals, budget, spent, budget left, left in packs, seasonal meals, average nutrient coverage, average health score), `nutrition_targets` (basis and per-day values), `nutrition_total_per_person`, `daily_totals` (every nutrient, the cost and the average health score per day), `shopping_list` and `shopping_summary`, and `pantry`. Money: each shopping row has needed amount, from pantry, amount to buy, packs, pack label/size/price (the first product bought), `buy` (the mix as text) and `products_to_buy` (each product with its count), price per unit and per kg or litre, cost, value used, amount and value left over, whether it keeps, pantry state and which meals use it; `shopping_summary` has items, packs, total, value used, value left over (all and perishable only), pantry value used and budget left; each plan row has `cost_eur`, its share of the shopping cost (each ingredient's cost split over the meals by the amount they use, so meal and day costs add up to what's spent); `summary` adds cost per meal and per day; `pantry` lists what you have with amounts and value. Backups and saved-menu exports use the same function. Saved menus keep the servings and generation settings they were saved with (`servings`, `generation`), and a menu's export uses those (`withServings`), not the current setting; older menus fall back to the current servings and just their meals each day.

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

- Ingredients defined: 293 (248 + 32 breakfast/lunch/snack ingredients added October 2026 + 13 spices and seasonings November 2026), with 293 products (one per ingredient so far)
- Seasoning: 212 cooked recipes list salt, 199 black pepper; 7 are marked `noSalt`; the Spice rack lists 16
- Recipes and simple items defined: 364 (272 can be dinner, 44 breakfast, 67 lunch, 35 snack)
- Distinct authored tags in use: 187, across 5 authored categories (Cuisine, Diet, Health, Price, Occasion); Cuisine alone accounts for 179 of them, spanning national dishes from most of the world's countries
- Derived facet categories (zero authoring cost): Main Protein (6 buckets), Calories (3 buckets), Effort (3 buckets), Practical → Meal-Preppable
- Effort tiers: quick / moderate / involved (31 recipes currently `involved`)
- Serving size: recipes written for 3, scalable to 1–50 in Settings
- Currency/market: EUR, Netherlands supermarket estimates (see §2.4.4 for sourcing status)
- Service worker cache version: `tally-and-thyme-v25` (network-first, see §2.10)
- Nutrition: NEVO online 2025/9.0, 273 of 293 ingredients mapped, 26 nutrients
