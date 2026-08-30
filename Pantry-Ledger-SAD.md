# Pantry Ledger — Software Architecture Document (SAD)

**Version:** 3.0
**Status:** Reflects current implementation
**Last updated:** 30 August 2026

---

## Document Purpose

This document describes what Pantry Ledger *is*, how it's built, and why it's built that way — as of right now. It's meant to be a reference you can build on top of as the project grows, and a record of the decisions already made so you don't have to re-derive them later.

It's split into non-technical chapters (what the thing does and why) and technical chapters (how it's actually built). Future plans, not-yet-built ideas, and open questions belong in **Pantry-Ledger-Future-Ideas.md**, not here — this document only describes the present state.

---

# Part 1 — Non-Technical Overview

## 1.1 What Pantry Ledger Is

Pantry Ledger is a small web app that plans a week of dinners around a budget. You tell it how much money you want to spend, how many dinners you want, and (optionally) what kind of dinners you're in the mood for — then it builds a plan that deliberately reuses the same ingredients across multiple meals, so a bag of rice or a net of onions gets used up rather than left half-finished in the cupboard.

It runs entirely in the browser. There's no account and no server-side logic — everything the app needs (recipes, ingredient prices, pack sizes) is bundled into the app itself, and the only thing it writes anywhere is your own saved menus, kept locally on your device.

## 1.2 Who It's For

Right now, it's a personal tool — built for a household of two (three servings per recipe), using Dutch supermarket pricing. It's not built for multiple users, sharing, or accounts.

## 1.3 What It Currently Does

- Lets you set a weekly budget (€) and a number of dinners (3–7).
- Lets you narrow the recipe pool through a **two-level filter hierarchy**: eight parent categories (Cuisine, Diet, Health, Price, Occasion, Main Protein, Calories, Effort, Practical) plus a pinned ★ Favorites toggle. Clicking a parent expands a drawer of its child options, each showing how many recipes currently carry it. Selections within one category combine with OR logic (Thai *or* Chinese); selections across different categories combine with AND (Thai-or-Chinese *and* Healthy). A live counter shows how many recipes match before you generate.
- Generates a plan of dinners drawn from that (possibly filtered) recipe pool, favoring combinations that share ingredients to avoid waste and stretch the budget.
- Shows, per ingredient, exactly how much is needed, how many retail packs that requires, and the resulting cost — rounded up to whole packs, since that's what you actually pay for in a shop.
- Shows how many meals in the plan use each ingredient (via a tally-mark visual).
- Shows each recipe's effort tier (`quick` / `moderate` / `involved`), prep time, and an estimated calorie count.
- Lets you click any meal card to open a **recipe detail popup**: full ingredient list with amounts, numbered cooking steps, a meal-prep indicator, all tags, and a standalone price (what this one recipe would cost bought on its own, separate from the shared-pack plan cost).
- Lets you **favorite** a recipe from that popup (heart/star toggle, stored locally) — favorited recipes can then be isolated via the ★ Favorites filter.
- Lets you **report an issue** with a recipe from the popup — opens a small message form that hands off to the visitor's own email client via a `mailto:` link (see §2.6.3 for why, given this is a backend-less static site).
- Lets you save a generated plan under a name you choose, purely on your own device (`localStorage`) — no account, no server round-trip. Saved menus are listed below the generator, and each can be reloaded (restoring the budget/meal-count sliders and recalculating the ledger against current prices) or deleted.
- Works offline and can be installed on a phone home screen like a native app.

## 1.4 What It Currently Does Not Do

- It doesn't know your actual pantry stock — it assumes you're starting from zero each week.
- It doesn't track partial ingredient depletion across separate weekly plans (each "Generate" is a fresh calculation; saved menus are just a labeled snapshot you can reload, not a running pantry ledger across weeks).
- It doesn't fetch or suggest new recipes — the pool is a fixed, hand-authored list (currently 101 recipes).
- It doesn't adjust for allergies, and the only diet filter today is `vegetarian` — there's no verified allergen model (nut-free, gluten-free, etc. are deliberately not offered; see §2.9 for why that was a conscious decision, not an oversight).
- It only plans dinners — there's no concept of courses (starter/main/dessert) or of other meals (breakfast/lunch).
- Prices are hand-verified against real Dutch supermarket listings as of this writing, but are not pulled from any live/current source — see §2.4.4 for exactly what's verified vs. estimated.
- Saved menus and favorites live in one browser's `localStorage` only — they don't sync across devices or browsers, and clearing site data deletes them.
- The report form cannot silently submit anywhere — see §2.6.3.

## 1.5 How It's Delivered

The app lives in a GitHub repository. Every time a change is pushed to the `main` branch, Cloudflare Pages automatically rebuilds and redeploys it — there's no manual upload step. It's reachable at a `.pages.dev` URL and installable on a phone via "Add to Home Screen" (iOS) or "Install app" (Android).

---

# Part 2 — Technical Overview

## 2.1 Architecture Style

Pantry Ledger is a **static, client-side-only web app** — no backend, no build tooling, no framework. All logic runs in the browser after the static files are downloaded. This was a deliberate simplicity choice: the app's logic is small enough that a build pipeline (bundler, transpiler, framework runtime) would add complexity without adding capability.

```
┌─────────────────────────┐
│        Browser           │
│  ┌─────────────────────┐ │
│  │ index.html            │ │  ← structure (incl. recipe modal markup)
│  │ style.css             │ │  ← presentation
│  │ data.js               │ │  ← content (ingredients + recipes)
│  │ app.js                │ │  ← logic: planning algorithm, tag taxonomy,
│  │                        │ │    recipe modal, favorites, saved menus
│  │ sw.js (Service Worker) │ │  ← offline caching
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

There is no API, no database, and no server-side computation anywhere in the system. All "intelligence" (the plan-generation algorithm) executes client-side, synchronously, in plain JavaScript. The only client-side persistence is the browser's own `localStorage`, used solely for saved menus.

## 2.2 Technology Stack

| Layer | Choice | Notes |
|---|---|---|
| Markup | Plain HTML5 | Single page (`index.html`) |
| Styling | Plain CSS | CSS custom properties for theming; no preprocessor |
| Logic | Vanilla JavaScript (ES6+) | No framework, no bundler, no transpilation step |
| Persistence | `localStorage` (via `JSON.parse`/`stringify`) | Used for saved menus and favorites; everything else is in-memory per session |
| Fonts | Google Fonts (Fraunces, Inter, Space Mono), loaded via `@import` in `style.css` | Loaded at runtime from the browser, not self-hosted |
| PWA | Web App Manifest + Service Worker | Enables install-to-home-screen and offline caching |
| Hosting | Cloudflare Pages | Static asset hosting, auto-deploy from Git |
| Source control / CI trigger | GitHub | Cloudflare's native Git integration watches `main` |

No package manager, dependency list, or `node_modules` exists in this project — there is nothing to `npm install`.

## 2.3 File Structure

```
/
├── index.html            Page shell: controls, tag filter parents/children, results,
│                          saved-menus containers, recipe modal markup
├── style.css              All styling (design tokens as CSS variables, layout, components)
├── data.js                Ingredient + recipe data (content, no logic)
├── app.js                 Planning algorithm + tag taxonomy/filtering + recipe modal +
│                          favorites + saved menus + DOM rendering
├── manifest.json           PWA manifest (name, icons, colors, display mode)
├── sw.js                   Service worker (asset caching for offline use)
├── icon-192.png            App icon, 192×192
├── icon-512.png            App icon, 512×512
├── apple-touch-icon.png    iOS home-screen icon, 180×180
├── favicon.png             Browser tab icon
├── README.md               Setup, deployment, and customization instructions
├── Pantry-Ledger-SAD.md     This document
├── Pantry-Ledger-Future-Ideas.md   Backlog / ideas for future versions
└── .gitignore
```

Note the deliberate split between `data.js` (content) and `app.js` (logic) — this was done specifically so recipes/ingredients can be extended without touching the algorithm, and vice versa.

## 2.4 Data Model

Two in-memory JavaScript objects, defined in `data.js`, hold all content. Nothing is fetched at runtime; both are loaded as static script content.

### 2.4.1 `ING` — Ingredient master list

A dictionary keyed by a short ingredient ID. Each entry describes how that ingredient is actually sold, so cost can be computed in whole packs rather than fractional grams.

```js
ING = {
  <key>: {
    name: string,        // display name, e.g. "chicken thighs"
    unit: string,        // base unit of measure: "g" | "ml" | "clove" | "onion" | "tbsp" |
                          // "tsp" | "can" | "cube" | "egg" | "slice" | "pepper" | ... (~35 distinct units)
    packSize: number,    // how many units come in one retail pack
    packLabel: string,   // human-readable pack description, e.g. "1 kg net (~6 onions)"
    price: number,       // price of ONE pack, in euros
  }
}
```

Currently: **189 ingredients** defined, spanning Dutch, Italian, French, Spanish, Greek, Mediterranean/Middle Eastern, Indian, Thai, Vietnamese, Chinese, Japanese, Korean, Indonesian, Mexican, American, German, Moroccan, British, Caribbean, African, and Surinamese cuisines.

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
    use: [ [ingredientKey, amount], ... ]
  }
]
```

Currently: **101 recipes** defined, all with `calories`, `tags`, `mealPrep`, and `steps` populated (calories/tags were backfilled onto the earliest 17 recipes, which originally shipped without those fields; `mealPrep`/`steps` were backfilled onto all 101 in the same later pass). **29 distinct tags** are in use across the recipe set. 11 recipes currently use the `involved` effort tier (see §2.5.5).

`steps` provenance is split and noted in a comment at the top of the `RECIPES` array in `data.js`: the 16 recipes originally converted from real AH.nl (Allerhande) recipe pages carry steps adapted from those published recipes (re-searched and re-verified in the same pass that added `steps` to everything else); every other recipe's steps were authored to match its fixed `use` list, not sourced from a specific page. Nothing in the data model itself distinguishes the two — same pattern as the price-sourcing split in §2.4.4.

### 2.4.3 Data model constraints (implicit, not enforced in code)

- Every `use` key in a recipe must exist in `ING`.
- The `amount` in a recipe's `use` entry must be expressed in the *same unit* as that ingredient's `unit` field (e.g. garlic is always counted in cloves, never bulbs).
- These constraints are **not validated at runtime** — a typo or unit mismatch will silently produce wrong costs rather than an error. This is a known gap (see §2.9). In practice, every batch of new content added so far has been validated ad hoc with a one-off Node script that checks for dangling ingredient references and duplicate recipe IDs before shipping — that script isn't checked into the repo.

### 2.4.4 Price sourcing status

Ingredient prices are a mix of two provenances, currently **not distinguished anywhere in the data itself**:

- **Sourced**: prices checked against real Dutch supermarket listings (primarily Albert Heijn, via web search against `ah.nl` — not a live scrape, since AH.nl and Jumbo.nl are JS-heavy SPAs that don't respond to a simple fetch). This covers all 189 ingredients as of this writing, with three named exceptions below.
- **Estimated**: `dashigranules`, `gochugaru`, and `springonion` have no confirmed real-world price — no matching product turned up in search, or no price was legible in the result. These three still hold plausible hand-estimated values.

Because sourcing was done via cached search snippets rather than a live price feed, and because AH runs frequent promotions, any given price should be read as "roughly correct as of when it was checked," not "current." There is no mechanism in the app to re-verify or flag staleness — see the Future Ideas doc for a proposed fix.

**Calories**, unlike prices, are *entirely* estimates across all 101 recipes — rough per-100g arithmetic, not measured or sourced from any nutrition database.

## 2.5 Core Algorithm (`app.js`)

### 2.5.1 Pack-aware costing — `planCost(recipes)`

Given a set of recipes, this function:
1. Sums the required amount of every ingredient across all recipes in that set (same unit as defined in `ING`).
2. For each ingredient, computes `packs = ceil(totalAmount / packSize)`.
3. Costs that ingredient as `packs × price`.
4. Returns the total cost and a per-ingredient breakdown.

This is the fix for a bug identified early in development: ingredient cost must be based on *cumulative demand across the whole plan*, rounded up to whole packs — not priced per-recipe in isolation. A recipe needing 300g of pasta and another needing 300g of the same pasta must jointly trigger a second 500g bag, not be treated as two independent "sub-pack" purchases.

### 2.5.2 Tag taxonomy — `TAG_CATEGORIES` / `TAG_META` (`app.js`)

Filtering is built on a small, centralized taxonomy registry rather than treating `recipe.tags` as one flat, ungrouped list. This was a deliberate refactor: the original flat tag list (29 values in one row) doesn't scale as more tags get added, and scattering "which category does this tag belong to" logic across the rendering code would mean every future category needs edits in multiple places. Instead:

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

`TAG_META` is the single source of truth for both grouping (which parent a tag renders under) and display text (so a tag's internal key — `unhealthy`, `cheap` — can differ from what the user sees — "Indulgent", "Budget-Friendly" — without touching `data.js`). Adding a brand-new category is one entry in `TAG_CATEGORIES` plus entries in `TAG_META`; nothing else in the filtering or rendering code needs to know it exists.

### 2.5.3 Facet tags: authored vs. derived (`deriveFacetTags`)

Not every filterable tag lives in `data.js`. Five of the nine categories — **Main Protein**, **Calories**, and **Effort** entirely, plus most of **Practical** — are computed once at load time from fields the recipes already have, and cost **zero manual tagging**, on any of the 101 recipes today or any recipe added in the future:

- **Main Protein**: `PROTEIN_INGREDIENT_MAP` lists which `ING` keys imply which protein (`chicken` → Chicken, `beef`/`beeftartare` → Beef, `pork`/`bacon`/`baconlardons`/`ham`/`bratwurst`/`chorizo` → Pork, `lambmince` → Lamb, `salmon`/`codfillet`/`mussels`/`prawns` → Fish & Seafood). A recipe with none of those ingredient keys is bucketed Plant-Based. A recipe can land in more than one bucket (e.g. Coq au Vin has both chicken and bacon lardons, so it's filterable under either).
- **Calories**: bucketed straight from `recipe.calories` — Light (<450), Moderate (450–700), Hearty (700+).
- **Effort**: `recipe.effort` itself (`quick`/`moderate`/`involved`) — this field already existed for the badge shown on every card; it just wasn't filterable until this pass.
- **Practical → Meal-Preppable**: `recipe.mealPrep === true`.

`deriveFacetTags(recipe)` computes this list once; at load time every recipe gets `recipe._facets = [...(recipe.tags || []), ...deriveFacetTags(recipe)]` — a single merged array combining authored tags (Cuisine, Diet, Health, Price, Occasion — still hand-set in `data.js`, same as before) and derived ones. All filter matching reads `_facets`, so the matching code doesn't need to know or care which tags were authored and which were computed.

### 2.5.4 Faceted matching — `matchingRecipes()` / `matchesActiveFilters()`

Active filter state is `activeFilters = { [categoryKey]: Set<tagKey> }` — a set of selected child tags per parent category the user has touched, instead of one flat `Set` of tags. This changes the matching semantics from the old all-AND model to standard faceted search:

- **Within one category, selections OR together** — selecting Thai and Chinese under Cuisine shows recipes from either.
- **Across different categories, selections AND together** — Cuisine:(Thai or Chinese) *and* Health:Healthy only shows recipes that satisfy both.

```js
function matchesActiveFilters(recipe) {
  return Object.values(activeFilters).every(tagSet =>
    [...tagSet].some(t => recipe._facets.includes(t))
  );
}
```

`matchingRecipes()` layers the ★ Favorites toggle (a separate boolean, not part of `activeFilters`) on top of this, then this pool is what gets passed into `cheapestFullCost()` and `generatePlan()` — filtering happens entirely upstream of the planning algorithm, which has no awareness of tags or categories itself. `updateTagCount()` re-runs the same filter on every click purely to update the live "N recipes match" counter, independent of whether Generate has been clicked.

### 2.5.5 UI: parent/child drawers (`renderTagFilters()`)

Only one category's child drawer is open at a time (`openCategory: string | null`), toggled by clicking its parent button — clicking an already-open parent closes it; clicking a different parent switches to it. This keeps the filter UI compact regardless of how many categories or tags exist (the concern that motivated this whole redesign — a single flat row of tags was already visually heavy at 29 values and would only get worse). Selected child tags remain active in `activeFilters` even while their drawer is collapsed; a small count badge on the parent button (`.pl-tag-parent-count`) shows how many are currently active inside it without needing the drawer open.

Each child chip shows a count (`tagCount(tag)`) — how many recipes (respecting only the ★ Favorites toggle, not other active category selections) carry that tag. This is a **static** count, not a live faceted preview of what selecting it would do combined with current selections — a deliberate simplicity choice to keep the number stable and easy to reason about while browsing, rather than recalculating on every hover. A future pass could make it contextual; see the Future Ideas doc.

### 2.5.6 Plan generation — `generatePlan(budgetAmount, mealCount, pool)`

A **greedy, randomized selection algorithm**:

1. Start with an empty plan.
2. Repeat until `mealCount` recipes are selected or no affordable recipe remains:
   a. For every not-yet-selected recipe *in the given pool*, compute the **marginal cost** of adding it — i.e. `planCost(selected + candidate) − planCost(selected)`. Because `planCost` is pack-aware, this marginal cost is naturally near-zero when the candidate only uses ingredients already "covered" by unused capacity in packs already being bought.
   b. Discard candidates whose marginal cost exceeds the remaining budget.
   c. Score each remaining candidate as `-marginal_cost × 1.4 + random(0, 0.6)` — cheaper marginal cost is preferred, with a random component so repeated generations produce varied plans rather than the same one every time.
   d. Select the highest-scoring candidate and add it to the plan.
3. Return the selected recipes, total spend, remaining budget, and a full per-ingredient ledger (via `buildPlanResult`, §2.5.7).

This is a **local greedy heuristic, not an optimal solver** — it does not guarantee the cheapest possible combination of N recipes for a given budget, only a reasonable one found by making locally-best choices in a randomized order. This was already an intentional simplicity/variety trade-off at 17 recipes; at 101 recipes (and growing) it remains fine in practice, since filtering typically narrows the live pool back down to a manageable size before the algorithm runs.

### 2.5.7 Result construction — `buildPlanResult(selected, budgetAmount, requested)`

Factored out of `generatePlan` so it can be reused by the saved-menu **Load** path (§2.7.2) and by the recipe modal's standalone-price calculation (§2.6.1), both of which need the same shopping-ledger shape without re-running the generator. Builds the ledger from `planCost`'s breakdown, plus a per-ingredient count of how many selected recipes reference it (used for the tally-mark visual).

### 2.5.8 Effort tiers

`effort` is a free-form string used as display text, as a CSS class name (`pl-badge.quick` / `.moderate` / `.involved`), and — since §2.5.3 — as one of the auto-derived Effort facet tags. The third tier, `involved`, was added when the recipe set grew past 33 to give genuinely multi-step, long-prep dishes (biryani, rendang, paella, coq au vin, pho, tagine, …) a visually distinct badge from `moderate`.

## 2.6 Recipe Modal, Favorites & Report (`app.js`)

### 2.6.1 Recipe detail modal

Clicking a `.pl-card` in the results (event delegation on `#results`, reading `data-recipe-id`) looks the recipe up in `RECIPES` and calls `openRecipeModal(recipe)`, which populates `#recipeModalContent` and toggles the `.open` class on a fixed-position backdrop (`#recipeModalBackdrop`). The modal shows the recipe's name, effort/time badge, a meal-prep badge when `recipe.mealPrep` is true, all tags, the full ingredient list (reusing `formatAmount()`), the numbered `steps`, and a **standalone price** — `planCost([recipe]).total`, i.e. what buying every ingredient for just this one recipe would cost with no pack-sharing against other meals in a plan. That figure is deliberately labeled "if made on its own," since it runs somewhat against the app's core pack-sharing premise and could otherwise read as inconsistent with the plan-level ledger. The modal closes via its close button, clicking the backdrop, or Escape.

### 2.6.2 Favorites (`localStorage`)

A star button in the modal toggles the recipe's id in a `localStorage` array (key `pantryLedgerFavorites`) via `toggleFavorite(id)` — same read/write/try-catch pattern as saved menus (§2.7). Favoriting a recipe doesn't move it anywhere on its own; it only becomes visible through the pinned ★ Favorites toggle in the filter row (§2.5.5), which narrows `matchingRecipes()` to just the favorited set before any category filters are applied.

### 2.6.3 Report form — why it's a `mailto:` link, not a submission

The modal's "Report an issue" button reveals a small panel with a textarea and a send button. Clicking send builds a `mailto:info@kaeljourney.com` URL (recipe name and id plus the typed message, URL-encoded) and sets `window.location.href` to it — this opens the visitor's own email client with the message pre-filled; nothing is transmitted by the app itself. This is a direct consequence of §2.1: **there is no backend**, so a static site has no server endpoint to POST a report to. The alternatives — a third-party form service (e.g. Formspree), or building a real backend — would both add an external dependency and ongoing maintenance the rest of this architecture deliberately avoids; `mailto:` was chosen as the option that requires no new infrastructure and is honest about what's actually happening. The in-panel copy says this explicitly, so it doesn't read as a broken "Send" button when nothing appears to happen — the actual send has to complete in whatever mail client picks up the link.

## 2.7 Saved Menus (`localStorage`)

A generated plan can be named and saved locally, independent of the recipe/ingredient data itself.

### 2.7.1 Storage shape

One `localStorage` key, `pantryLedgerSavedMenus`, holding a JSON array:

```js
{
  id: string,          // `${Date.now()}-${random}` — not a UUID, but collision-safe enough here
  name: string,         // user-supplied, or a default "Menu – <date>" if left blank
  recipeIds: string[],  // NOT full recipe objects — resolved against RECIPES at load/render time
  budget: number,
  mealCount: number,
  spent: number,        // snapshot of cost at save time
  savedAt: number,       // Date.now()
}
```

Deliberately storing `recipeIds` rather than full recipe snapshots means a saved menu always reflects the *current* `data.js` content when reloaded — if a recipe's price changes (or the recipe is renamed), the saved menu picks that up automatically. The trade-off: if a recipe is ever deleted from `RECIPES` entirely, that ID silently drops out of the reloaded plan (`.filter(Boolean)` after the `RECIPES.find()` lookup) rather than erroring.

### 2.7.2 Save / Load / Delete

- **Save**: appends to the array (`unshift`, so newest-first) and writes the whole array back with `JSON.stringify`.
- **Load**: resolves `recipeIds` back to recipe objects, restores the `budget`/`mealCount` module state (and the corresponding slider UI), and calls `buildPlanResult()` to recompute the ledger against current prices — it does not replay the generator, so a reloaded menu is always the exact same recipes, just re-priced.
- **Delete**: filters the array by ID and rewrites it.

All three localStorage reads/writes are wrapped in `try`/`catch` and fail silently (returning `[]` on read failure), since private-browsing modes and storage-disabled contexts can throw on access.

## 2.8 UI Rendering

There is no virtual DOM or templating engine. `app.js` builds result HTML via template literals and assigns it to `innerHTML` on dedicated containers (`#results`, `#tagParents`, `#tagChildren`, `#savedMenus`, `#recipeModalContent`). State is held in plain module-level variables (`budget`, `mealCount`, `plan`, `activeFilters`, `openCategory`, `favoritesOnly`); range inputs update `budget`/`mealCount` directly via `input` event listeners, filter chip clicks mutate `activeFilters`/`openCategory`/`favoritesOnly`, and the **Generate** button triggers the filtered `generatePlan()` followed by a full re-render of `#results`. There is no diffing — every generation (or filter toggle, modal open, or save/load/delete) replaces the relevant container's HTML wholesale. Click handling on the parent chips, child chips, the saved-menus list, and card clicks that open the modal all use event delegation (`closest()` inside a single listener on the container) rather than per-element listeners, since these lists are fully rebuilt on every change — a stale reference to a chip captured before a re-render will not reflect the new state, so any code (or test) touching these must re-query after a render rather than hold onto a node.

## 2.9 Visual Design System

Defined entirely as CSS custom properties at the top of `style.css`:

| Token | Value | Use |
|---|---|---|
| `--bg` | `#223225` | Page background (deep forest green) |
| `--panel` | `#2c3f2f` | Card/panel background |
| `--chalk` | `#ECE6D6` | Primary text |
| `--chalk-dim` | `#B9C2B2` | Secondary/muted text |
| `--mustard` | `#D8A93B` | Accent — prices, highlights, primary button, active parent-count badge, favorites toggle |
| `--sage` | `#8FAE8B` | "Quick" effort badge, positive/under-budget indicator, save button, active child chip, open parent drawer |
| `--rust` | `#C15B41` | "Involved" effort badge, over-budget indicator, tally-mark diagonal stroke, delete button, report button |

Typography: **Fraunces** (serif, headings/recipe names), **Inter** (sans, body/UI), **Space Mono** (monospace, prices and numeric values) — loaded from Google Fonts at runtime.

The signature visual element is the **tally mark** (`tallyHTML()` in `app.js`): groups of four vertical bars crossed by a fifth diagonal stroke, used to represent how many meals reuse a given ingredient. This motif is also the basis of the app icon.

Filter chips come in two visual tiers: **parent** chips (`.pl-tag-parent`) are rectangular with a caret and, when they have active children, a small circular mustard count badge; **child** chips (`.pl-tag`, rendered inside the `.pl-tag-children` drawer) are the original pill shape with a small dimmed count. The ★ Favorites toggle is styled as a parent chip but behaves as a direct on/off switch with no drawer. Saved-menu cards, the recipe modal, and the effort badges all reuse the same panel/rule/mustard/sage/rust tokens rather than introducing new colors.

## 2.10 Known Technical Limitations

- **No input validation** on the `data.js` content — a mistyped ingredient key or mismatched unit fails silently (produces `NaN` or an incorrect cost) rather than raising a visible error. Every content batch so far has been checked with an ad hoc, not-checked-in Node script rather than an automated CI gate.
- **No persistence of planning state** — budget, meal count, active filters, and the currently-displayed (unsaved) plan are lost on page reload. Only explicitly-saved menus and favorites survive, via `localStorage`.
- **No automated tests** — correctness currently relies on manual review of the cost/matching logic plus ad hoc validation scripts and manual browser smoke tests after each content/feature change.
- **Single fixed serving size** (3 servings) baked into every recipe's `use` amounts — there's no serving-size scaling logic.
- **Non-optimal solver** — see §2.5.6. Fine at the current recipe-pool size, especially with filtering narrowing the live pool, but won't scale to guaranteeing best-possible plans if the recipe list grows much larger.
- **Prices are not live** — see §2.4.4. No mechanism exists to re-check or flag stale prices.
- **Calories are unsourced estimates** across the board — see §2.4.4. This also means the auto-derived Calories facet category (§2.5.3) inherits that same uncertainty, even though the bucketing arithmetic itself is exact.
- **No verified allergen or vegan data** — deliberately not offered as a filter. Main Protein's "Plant-Based" bucket only guarantees the *absence of the specific meat/fish ingredient keys* listed in `PROTEIN_INGREDIENT_MAP` (§2.5.3); it is not a vetted vegetarian or vegan claim and must not be read as one — see the Future Ideas doc for what a real allergen pass would require before shipping.
- **Facet child counts are static, not live-faceted** — see §2.5.5. A count shown while a drawer is open doesn't shrink to reflect filters already active in other categories.
- **Saved menus and favorites are single-device, single-browser** — no export/import, no sync, no cross-device access; clearing browser storage deletes them permanently with no recovery path.
- **Report form cannot submit silently** — see §2.6.3; it hands off to the visitor's email client via `mailto:` rather than transmitting anything itself, which is a hard constraint of having no backend, not a bug.
- **No offline-first data updates** — the service worker caches a fixed asset list (`sw.js` → `ASSETS`); adding new files requires remembering to update that list, and *any* change to `data.js`, `app.js`, `style.css`, or `index.html` requires bumping `CACHE_NAME` so returning users get the new version rather than a stale cached one. This has been a recurring manual step across every recent change (currently at `pantry-ledger-v8`).
- **Only dinners, only one "round"** — no concept of courses or of assigning meals to specific days. See the Future Ideas doc.

## 2.11 Deployment & CI/CD

- **Source of truth:** GitHub repository, `main` branch.
- **Trigger:** any `git push` to `main`.
- **Build step:** none — Cloudflare Pages is configured with an empty build command and output directory `/`, since the repo root already contains the final static files.
- **Deploy:** Cloudflare Pages' native GitHub integration rebuilds and republishes automatically; no GitHub Actions workflow is used.
- **Rollback:** available via the Cloudflare Pages dashboard's Deployments tab (per-deploy history).
- **Environments:** single environment (production `.pages.dev` URL). No staging/preview workflow currently configured beyond whatever Cloudflare provides by default for non-`main` branches/PRs.

## 2.12 Security & Privacy Notes

- No user data is collected, stored, or transmitted to any server — there is no backend to send it to. Saved menus and favorites are the user-generated state the app persists, and neither ever leaves the browser's own `localStorage`.
- No authentication, no cookies (beyond whatever Cloudflare's edge may set for infrastructure purposes), no third-party analytics or trackers currently included.
- The only outbound network requests the app can make are the Google Fonts `@import` in `style.css` (font loading depends on Google Fonts being reachable, but fails over to system fonts harmlessly) and, if the visitor uses the report form, the `mailto:` handoff to their own mail client (§2.6.3) — nothing else in the app initiates network activity.
- Saved-menu names and the report message are rendered via a small local `escapeHtml()` helper before being injected into `innerHTML`, since both are free-text user input reflected back into the page.

---

## Appendix A — Glossary

- **Marginal cost** — the extra euros a candidate recipe adds to an already-selected plan, accounting for pack capacity already paid for.
- **Pack rounding** — the rule that any partial need for an ingredient still requires buying a whole additional pack.
- **Ledger** — the per-ingredient shopping summary shown alongside a generated plan (quantity needed → packs to buy → cost → meals it's used in).
- **Pool** — the set of recipes eligible for a given generation run; equal to all of `RECIPES` unless narrowed by active filters or the Favorites toggle.
- **Facet / facet tag** — a tag (authored or derived) attached to a recipe's precomputed `_facets` array, used uniformly by the matching logic regardless of where it came from.
- **Tag category** — one of the nine parent groupings (Cuisine, Diet, Health, Price, Occasion, Main Protein, Calories, Effort, Practical) defined in `TAG_CATEGORIES`; each has its own child drawer in the UI.
- **Derived tag** — a facet tag computed at load time from a field the recipe already has (ingredients, calories, effort, mealPrep) rather than authored by hand in `data.js` — see §2.5.3.
- **Effort tier** — `quick` / `moderate` / `involved`; shown as a badge and, since this pass, also filterable as a derived Effort facet.
- **Saved menu** — a named, locally-stored (`localStorage`) reference to a specific set of recipe IDs plus the budget/meal-count it was generated under; reloading re-prices it against current `data.js` rather than replaying a frozen snapshot.
- **Favorite** — a recipe id stored in `localStorage`, surfaced only through the pinned ★ Favorites filter toggle.
- **PWA (Progressive Web App)** — a website that can be installed and behave like a native app via a manifest and service worker.
- **Service worker** — a background script, run by the browser, that intercepts network requests to serve cached files (enables offline use).

## Appendix B — Current Content Inventory

- Ingredients defined: 189
- Recipes defined: 101 (all with `tags`, `calories`, `mealPrep`, and `steps`)
- Distinct authored tags in use: 29, across 5 categories (Cuisine, Diet, Health, Price, Occasion)
- Derived facet categories (zero authoring cost): Main Protein (6 buckets), Calories (3 buckets), Effort (3 buckets), Practical → Meal-Preppable
- Effort tiers: quick / moderate / involved (11 recipes currently `involved`)
- Serving size: 3 per recipe
- Currency/market: EUR, Netherlands supermarket estimates (see §2.4.4 for sourcing status)
- Service worker cache version: `pantry-ledger-v8`
