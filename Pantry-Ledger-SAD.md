# Pantry Ledger — Software Architecture Document (SAD)

**Version:** 2.0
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
- Lets you narrow the recipe pool by tag before generating — cuisine (`dutch`, `thai`, `mexican`, …), health (`healthy`, `unhealthy`, `high-volume-low-cal`), price (`cheap`, `fancy`), diet (`vegetarian`), and occasion (`lunchbox`) tags are all mixed into one flat, clickable tag list. Selected tags are combined with AND logic (a recipe must carry every active tag), and a live counter shows how many recipes currently match before you even generate.
- Generates a plan of dinners drawn from that (possibly tag-filtered) recipe pool, favoring combinations that share ingredients to avoid waste and stretch the budget.
- Shows, per ingredient, exactly how much is needed, how many retail packs that requires, and the resulting cost — rounded up to whole packs, since that's what you actually pay for in a shop.
- Shows how many meals in the plan use each ingredient (via a tally-mark visual).
- Shows each recipe's effort tier (`quick` / `moderate` / `involved`), prep time, and an estimated calorie count.
- Lets you save a generated plan under a name you choose, purely on your own device (`localStorage`) — no account, no server round-trip. Saved menus are listed below the generator, and each can be reloaded (restoring the budget/meal-count sliders and recalculating the ledger against current prices) or deleted.
- Works offline and can be installed on a phone home screen like a native app.

## 1.4 What It Currently Does Not Do

- It doesn't know your actual pantry stock — it assumes you're starting from zero each week.
- It doesn't track partial ingredient depletion across separate weekly plans (each "Generate" is a fresh calculation; saved menus are just a labeled snapshot you can reload, not a running pantry ledger across weeks).
- It doesn't fetch or suggest new recipes — the pool is a fixed, hand-authored list (currently 101 recipes).
- It doesn't adjust for dietary restrictions or allergies beyond what the `vegetarian` tag happens to cover — there's no allergen model.
- It only plans dinners — there's no concept of courses (starter/main/dessert) or of other meals (breakfast/lunch).
- Prices are hand-verified against real Dutch supermarket listings as of this writing, but are not pulled from any live/current source — see §2.4.4 for exactly what's verified vs. estimated.
- Saved menus live in one browser's `localStorage` only — they don't sync across devices or browsers, and clearing site data deletes them.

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
│  │ index.html            │ │  ← structure
│  │ style.css             │ │  ← presentation
│  │ data.js               │ │  ← content (ingredients + recipes)
│  │ app.js                │ │  ← logic (planning algorithm + rendering + saved menus)
│  │ sw.js (Service Worker) │ │  ← offline caching
│  └─────────────────────┘ │
│           │                │
│           ▼                │
│    localStorage             │  ← saved menus only (per-browser, per-device)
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
| Persistence | `localStorage` (via `JSON.parse`/`stringify`) | Used only for saved menus; everything else is in-memory per session |
| Fonts | Google Fonts (Fraunces, Inter, Space Mono), loaded via `@import` in `style.css` | Loaded at runtime from the browser, not self-hosted |
| PWA | Web App Manifest + Service Worker | Enables install-to-home-screen and offline caching |
| Hosting | Cloudflare Pages | Static asset hosting, auto-deploy from Git |
| Source control / CI trigger | GitHub | Cloudflare's native Git integration watches `main` |

No package manager, dependency list, or `node_modules` exists in this project — there is nothing to `npm install`.

## 2.3 File Structure

```
/
├── index.html            Page shell: controls, tag filter, results, saved-menus containers
├── style.css              All styling (design tokens as CSS variables, layout, components)
├── data.js                Ingredient + recipe data (content, no logic)
├── app.js                 Planning algorithm + tag filtering + saved menus + DOM rendering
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
    use: [ [ingredientKey, amount], ... ]
  }
]
```

Currently: **101 recipes** defined, all with `calories` and `tags` populated (this was backfilled onto the earliest 17 recipes, which originally shipped without those fields). **29 distinct tags** are in use across the recipe set; `ALL_TAGS` in `app.js` is derived from this at load time rather than hand-maintained. 11 recipes currently use the `involved` effort tier (see §2.5.4).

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

### 2.5.2 Tag-based pool filtering — `matchingRecipes()`

Before generation, the candidate pool is narrowed by whatever tags the user has toggled on:

- No tags active → the pool is the full `RECIPES` array.
- One or more tags active → a recipe must carry **every** active tag (`tags.every(...)`, i.e. AND, not OR) to be included.

This pool is what gets passed into `cheapestFullCost()` and `generatePlan()` — tag filtering happens entirely upstream of the planning algorithm, which has no awareness of tags itself. `updateTagCount()` re-runs this same filter on every tag click purely to update the live "N recipes match" counter, independent of whether the user has clicked Generate.

### 2.5.3 Plan generation — `generatePlan(budgetAmount, mealCount, pool)`

A **greedy, randomized selection algorithm**:

1. Start with an empty plan.
2. Repeat until `mealCount` recipes are selected or no affordable recipe remains:
   a. For every not-yet-selected recipe *in the given pool*, compute the **marginal cost** of adding it — i.e. `planCost(selected + candidate) − planCost(selected)`. Because `planCost` is pack-aware, this marginal cost is naturally near-zero when the candidate only uses ingredients already "covered" by unused capacity in packs already being bought.
   b. Discard candidates whose marginal cost exceeds the remaining budget.
   c. Score each remaining candidate as `-marginal_cost × 1.4 + random(0, 0.6)` — cheaper marginal cost is preferred, with a random component so repeated generations produce varied plans rather than the same one every time.
   d. Select the highest-scoring candidate and add it to the plan.
3. Return the selected recipes, total spend, remaining budget, and a full per-ingredient ledger (via `buildPlanResult`, §2.5.4a).

This is a **local greedy heuristic, not an optimal solver** — it does not guarantee the cheapest possible combination of N recipes for a given budget, only a reasonable one found by making locally-best choices in a randomized order. This was already an intentional simplicity/variety trade-off at 17 recipes; at 101 recipes (and growing) it remains fine in practice, since tag filtering typically narrows the live pool back down to a manageable size before the algorithm runs.

### 2.5.4 Result construction — `buildPlanResult(selected, budgetAmount, requested)`

Factored out of `generatePlan` so it can be reused by the saved-menu **Load** path (§2.6.2), which reconstructs a result object from a stored list of recipe IDs without re-running the generator. Builds the shopping ledger from `planCost`'s breakdown, plus a per-ingredient count of how many selected recipes reference it (used for the tally-mark visual).

### 2.5.4a Effort tiers

`effort` is a free-form string used both as display text and as a CSS class name (`pl-badge.quick` / `.moderate` / `.involved`) — nothing in the algorithm reads it. The third tier, `involved`, was added when the recipe set grew past 33 to give genuinely multi-step, long-prep dishes (biryani, rendang, paella, coq au vin, pho, tagine, …) a visually distinct badge from `moderate`.

## 2.6 Saved Menus (`localStorage`)

A generated plan can be named and saved locally, independent of the recipe/ingredient data itself.

### 2.6.1 Storage shape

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

### 2.6.2 Save / Load / Delete

- **Save**: appends to the array (`unshift`, so newest-first) and writes the whole array back with `JSON.stringify`.
- **Load**: resolves `recipeIds` back to recipe objects, restores the `budget`/`mealCount` module state (and the corresponding slider UI), and calls `buildPlanResult()` to recompute the ledger against current prices — it does not replay the generator, so a reloaded menu is always the exact same recipes, just re-priced.
- **Delete**: filters the array by ID and rewrites it.

All three localStorage reads/writes are wrapped in `try`/`catch` and fail silently (returning `[]` on read failure), since private-browsing modes and storage-disabled contexts can throw on access.

## 2.7 UI Rendering

There is no virtual DOM or templating engine. `app.js` builds result HTML via template literals and assigns it to `innerHTML` on dedicated containers (`#results`, `#tagFilters`, `#savedMenus`). State is held in plain module-level variables (`budget`, `mealCount`, `plan`, `activeTags`); range inputs update `budget`/`mealCount` directly via `input` event listeners, tag chip clicks toggle membership in the `activeTags` `Set`, and the **Generate** button triggers the tag-filtered `generatePlan()` followed by a full re-render of `#results`. There is no diffing — every generation (or tag toggle, or save/load/delete) replaces the relevant container's HTML wholesale. Click handling on the tag list and the saved-menus list uses event delegation (`closest()` inside a single listener on the container) rather than per-element listeners, since both lists are fully rebuilt on every change.

## 2.8 Visual Design System

Defined entirely as CSS custom properties at the top of `style.css`:

| Token | Value | Use |
|---|---|---|
| `--bg` | `#223225` | Page background (deep forest green) |
| `--panel` | `#2c3f2f` | Card/panel background |
| `--chalk` | `#ECE6D6` | Primary text |
| `--chalk-dim` | `#B9C2B2` | Secondary/muted text |
| `--mustard` | `#D8A93B` | Accent — prices, highlights, primary button |
| `--sage` | `#8FAE8B` | "Quick" effort badge, positive/under-budget indicator, save button, active tag chip |
| `--rust` | `#C15B41` | "Involved" effort badge, over-budget indicator, tally-mark diagonal stroke, delete button |

Typography: **Fraunces** (serif, headings/recipe names), **Inter** (sans, body/UI), **Space Mono** (monospace, prices and numeric values) — loaded from Google Fonts at runtime.

The signature visual element is the **tally mark** (`tallyHTML()` in `app.js`): groups of four vertical bars crossed by a fifth diagonal stroke, used to represent how many meals reuse a given ingredient. This motif is also the basis of the app icon.

Tag chips (`.pl-tag`) are pill-shaped toggle buttons; the active state swaps to a solid sage fill. Saved-menu cards (`.pl-saved-card`) and the effort badges reuse the same panel/rule/mustard/sage/rust tokens rather than introducing new colors.

## 2.9 Known Technical Limitations

- **No input validation** on the `data.js` content — a mistyped ingredient key or mismatched unit fails silently (produces `NaN` or an incorrect cost) rather than raising a visible error. Every content batch so far has been checked with an ad hoc, not-checked-in Node script rather than an automated CI gate.
- **No persistence of planning state** — budget, meal count, active tag filters, and the currently-displayed (unsaved) plan are lost on page reload. Only explicitly-saved menus survive, via `localStorage`.
- **No automated tests** — correctness currently relies on manual review of the cost logic plus ad hoc validation scripts and manual browser smoke tests after each content/feature change.
- **Single fixed serving size** (3 servings) baked into every recipe's `use` amounts — there's no serving-size scaling logic.
- **Non-optimal solver** — see §2.5.3. Fine at the current recipe-pool size, especially with tag filtering narrowing the live pool, but won't scale to guaranteeing best-possible plans if the recipe list grows much larger.
- **Prices are not live** — see §2.4.4. No mechanism exists to re-check or flag stale prices.
- **Calories are unsourced estimates** across the board — see §2.4.4.
- **Saved menus are single-device, single-browser** — no export/import, no sync, no cross-device access; clearing browser storage deletes them permanently with no recovery path.
- **No offline-first data updates** — the service worker caches a fixed asset list (`sw.js` → `ASSETS`); adding new files requires remembering to update that list, and *any* change to `data.js`, `app.js`, `style.css`, or `index.html` requires bumping `CACHE_NAME` so returning users get the new version rather than a stale cached one. This has been a recurring manual step across every recent change (currently at `pantry-ledger-v6`).
- **Only dinners, only one "round"** — no concept of courses or of assigning meals to specific days. See the Future Ideas doc.

## 2.10 Deployment & CI/CD

- **Source of truth:** GitHub repository, `main` branch.
- **Trigger:** any `git push` to `main`.
- **Build step:** none — Cloudflare Pages is configured with an empty build command and output directory `/`, since the repo root already contains the final static files.
- **Deploy:** Cloudflare Pages' native GitHub integration rebuilds and republishes automatically; no GitHub Actions workflow is used.
- **Rollback:** available via the Cloudflare Pages dashboard's Deployments tab (per-deploy history).
- **Environments:** single environment (production `.pages.dev` URL). No staging/preview workflow currently configured beyond whatever Cloudflare provides by default for non-`main` branches/PRs.

## 2.11 Security & Privacy Notes

- No user data is collected, stored, or transmitted to any server — there is no backend to send it to. Saved menus are the one piece of user-generated state the app persists, and it never leaves the browser's own `localStorage`.
- No authentication, no cookies (beyond whatever Cloudflare's edge may set for infrastructure purposes), no third-party analytics or trackers currently included.
- The only outbound network request the app makes itself is the Google Fonts `@import` in `style.css`, which means font loading depends on Google Fonts being reachable; this has no effect on the app's core functionality if it fails (fonts just fall back to system defaults).
- Saved-menu names are rendered via a small local `escapeHtml()` helper before being injected into `innerHTML`, since they're free-text user input reflected back into the page.

---

## Appendix A — Glossary

- **Marginal cost** — the extra euros a candidate recipe adds to an already-selected plan, accounting for pack capacity already paid for.
- **Pack rounding** — the rule that any partial need for an ingredient still requires buying a whole additional pack.
- **Ledger** — the per-ingredient shopping summary shown alongside a generated plan (quantity needed → packs to buy → cost → meals it's used in).
- **Pool** — the set of recipes eligible for a given generation run; equal to all of `RECIPES` unless narrowed by active tag filters.
- **Tag** — a free-form string on a recipe (cuisine, health, price tier, diet, or occasion) drawn from one flat namespace; `ALL_TAGS` is derived from whatever tags currently appear across `RECIPES`, not hand-maintained separately.
- **Effort tier** — `quick` / `moderate` / `involved`; a display-only classification with no effect on the planning algorithm.
- **Saved menu** — a named, locally-stored (`localStorage`) reference to a specific set of recipe IDs plus the budget/meal-count it was generated under; reloading re-prices it against current `data.js` rather than replaying a frozen snapshot.
- **PWA (Progressive Web App)** — a website that can be installed and behave like a native app via a manifest and service worker.
- **Service worker** — a background script, run by the browser, that intercepts network requests to serve cached files (enables offline use).

## Appendix B — Current Content Inventory

- Ingredients defined: 189
- Recipes defined: 101 (all with `tags` and `calories`)
- Distinct tags in use: 29
- Effort tiers: quick / moderate / involved (11 recipes currently `involved`)
- Serving size: 3 per recipe
- Currency/market: EUR, Netherlands supermarket estimates (see §2.4.4 for sourcing status)
- Service worker cache version: `pantry-ledger-v6`
