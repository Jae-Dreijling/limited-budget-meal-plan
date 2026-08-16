# Pantry Ledger — Software Architecture Document (SAD)

**Version:** 1.0
**Status:** Reflects current implementation
**Last updated:** 16 August 2026

---

## Document Purpose

This document describes what Pantry Ledger *is*, how it's built, and why it's built that way — as of right now. It's meant to be a reference you can build on top of as the project grows, and a record of the decisions already made so you don't have to re-derive them later.

It's split into non-technical chapters (what the thing does and why) and technical chapters (how it's actually built). A separate **Plan of Action** document will track what's planned next; this one only describes the present state.

---

# Part 1 — Non-Technical Overview

## 1.1 What Pantry Ledger Is

Pantry Ledger is a small web app that plans a week of dinners around a budget. You tell it how much money you want to spend and how many dinners you want, and it builds a plan that deliberately reuses the same ingredients across multiple meals — so a bag of rice or a net of onions gets used up rather than left half-finished in the cupboard.

It runs entirely in the browser. There's no account, no server-side logic, and no database — everything the app needs (recipes, ingredient prices, pack sizes) is bundled into the app itself.

## 1.2 Who It's For

Right now, it's a personal tool — built for a household of two (three servings per recipe), using Dutch supermarket pricing. It's not built for multiple users, sharing, or accounts.

## 1.3 What It Currently Does

- Lets you set a weekly budget (€) and a number of dinners (3–7).
- Generates a plan of dinners drawn from a fixed recipe list, favoring combinations that share ingredients to avoid waste and stretch the budget.
- Shows, per ingredient, exactly how much is needed, how many retail packs that requires, and the resulting cost — rounded up to whole packs, since that's what you actually pay for in a shop.
- Shows how many meals in the plan use each ingredient (via a tally-mark visual).
- Works offline and can be installed on a phone home screen like a native app.

## 1.4 What It Currently Does Not Do

- It doesn't know your actual pantry stock — it assumes you're starting from zero each week.
- It doesn't track partial ingredient depletion across separate weekly plans (each "Generate" is a fresh calculation).
- It has a fixed list of 17 recipes and 26 ingredients — it doesn't fetch or suggest new ones.
- It doesn't adjust for dietary restrictions, allergies, or preferences.
- It doesn't have persistent storage — nothing is saved between visits; every session starts blank.
- Prices are hand-estimated, not pulled from any live source.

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
│  │ app.js                │ │  ← logic (planning algorithm + rendering)
│  │ sw.js (Service Worker) │ │  ← offline caching
│  └─────────────────────┘ │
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

There is no API, no database, and no server-side computation anywhere in the system. All "intelligence" (the plan-generation algorithm) executes client-side, synchronously, in plain JavaScript.

## 2.2 Technology Stack

| Layer | Choice | Notes |
|---|---|---|
| Markup | Plain HTML5 | Single page (`index.html`) |
| Styling | Plain CSS | CSS custom properties for theming; no preprocessor |
| Logic | Vanilla JavaScript (ES6+) | No framework, no bundler, no transpilation step |
| Fonts | Google Fonts (Fraunces, Inter, Space Mono), loaded via `@import` in `style.css` | Loaded at runtime from the browser, not self-hosted |
| PWA | Web App Manifest + Service Worker | Enables install-to-home-screen and offline caching |
| Hosting | Cloudflare Pages | Static asset hosting, auto-deploy from Git |
| Source control / CI trigger | GitHub | Cloudflare's native Git integration watches `main` |

No package manager, dependency list, or `node_modules` exists in this project — there is nothing to `npm install`.

## 2.3 File Structure

```
/
├── index.html            Page shell: controls, layout containers, script/style includes
├── style.css              All styling (design tokens as CSS variables, layout, components)
├── data.js                Ingredient + recipe data (content, no logic)
├── app.js                 Planning algorithm + DOM rendering (logic, no content)
├── manifest.json           PWA manifest (name, icons, colors, display mode)
├── sw.js                   Service worker (asset caching for offline use)
├── icon-192.png            App icon, 192×192
├── icon-512.png            App icon, 512×512
├── apple-touch-icon.png    iOS home-screen icon, 180×180
├── favicon.png             Browser tab icon
├── README.md               Setup, deployment, and customization instructions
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
    unit: string,        // base unit of measure: "g" | "ml" | "clove" | "onion" |
                          // "lime" | "wrap" | "egg" | "tbsp" | "slice" | "pepper" | "can"
    packSize: number,    // how many units come in one retail pack
    packLabel: string,   // human-readable pack description, e.g. "1 kg net (~6 onions)"
    price: number,       // price of ONE pack, in euros
  }
}
```

Currently: **26 ingredients** defined.

### 2.4.2 `RECIPES` — Recipe list

An array of recipe objects. Each recipe references ingredients by their `ING` key and states how much of that ingredient (in the ingredient's own unit) the recipe needs, for **3 servings**.

```js
RECIPES = [
  {
    id: string,           // unique slug
    name: string,          // display name
    effort: "quick" | "moderate",
    time: string,           // display string, e.g. "20 min"
    use: [ [ingredientKey, amount], ... ]
  }
]
```

Currently: **17 recipes** defined.

### 2.4.3 Data model constraints (implicit, not enforced in code)

- Every `use` key in a recipe must exist in `ING`.
- The `amount` in a recipe's `use` entry must be expressed in the *same unit* as that ingredient's `unit` field (e.g. garlic is always counted in cloves, never bulbs).
- These constraints are **not validated at runtime** — a typo or unit mismatch will silently produce wrong costs rather than an error. This is a known gap (see §2.8).

## 2.5 Core Algorithm (`app.js`)

### 2.5.1 Pack-aware costing — `planCost(recipes)`

Given a set of recipes, this function:
1. Sums the required amount of every ingredient across all recipes in that set (same unit as defined in `ING`).
2. For each ingredient, computes `packs = ceil(totalAmount / packSize)`.
3. Costs that ingredient as `packs × price`.
4. Returns the total cost and a per-ingredient breakdown.

This is the fix for a bug identified during development: ingredient cost must be based on *cumulative demand across the whole plan*, rounded up to whole packs — not priced per-recipe in isolation. A recipe needing 300g of pasta and another needing 300g of the same pasta must jointly trigger a second 500g bag, not be treated as two independent "sub-pack" purchases.

### 2.5.2 Plan generation — `generatePlan(budget, mealCount)`

A **greedy, randomized selection algorithm**:

1. Start with an empty plan.
2. Repeat until `mealCount` recipes are selected or no affordable recipe remains:
   a. For every not-yet-selected recipe, compute the **marginal cost** of adding it — i.e. `planCost(selected + candidate) − planCost(selected)`. Because `planCost` is pack-aware, this marginal cost is naturally near-zero when the candidate only uses ingredients already "covered" by unused capacity in packs already being bought.
   b. Discard candidates whose marginal cost exceeds the remaining budget.
   c. Score each remaining candidate as `-marginal_cost × 1.4 + random(0, 0.6)` — cheaper marginal cost is preferred, with a random component so repeated generations produce varied plans rather than the same one every time.
   d. Select the highest-scoring candidate and add it to the plan.
3. Return the selected recipes, total spend, remaining budget, and a full per-ingredient ledger.

This is a **local greedy heuristic, not an optimal solver** — it does not guarantee the cheapest possible combination of N recipes for a given budget, only a reasonable one found by making locally-best choices in a randomized order. This is an intentional simplicity/variety trade-off, not an oversight.

### 2.5.3 Ledger construction

After a plan is generated, each ingredient's row in the shopping ledger is built from the same `breakdown` object produced by `planCost`, plus a count of how many selected recipes reference that ingredient (used to draw the tally-mark visual).

## 2.6 UI Rendering

There is no virtual DOM or templating engine. `app.js` builds result HTML via template literals and assigns it to `innerHTML` on a single `#results` container. State is held in three plain module-level variables (`budget`, `mealCount`, `plan`); range inputs update `budget`/`mealCount` directly via `input` event listeners, and the **Generate** button triggers `generatePlan()` followed by a full re-render of `#results`. There is no diffing — every generation replaces the results HTML wholesale.

## 2.7 Visual Design System

Defined entirely as CSS custom properties at the top of `style.css`:

| Token | Value | Use |
|---|---|---|
| `--bg` | `#223225` | Page background (deep forest green) |
| `--panel` | `#2c3f2f` | Card/panel background |
| `--chalk` | `#ECE6D6` | Primary text |
| `--chalk-dim` | `#B9C2B2` | Secondary/muted text |
| `--mustard` | `#D8A93B` | Accent — prices, highlights, primary button |
| `--sage` | `#8FAE8B` | "Quick" effort badge, positive/under-budget indicator |
| `--rust` | `#C15B41` | "Over budget" indicator, tally-mark diagonal stroke |

Typography: **Fraunces** (serif, headings/recipe names), **Inter** (sans, body/UI), **Space Mono** (monospace, prices and numeric values) — loaded from Google Fonts at runtime.

The signature visual element is the **tally mark** (`tallyHTML()` in `app.js`): groups of four vertical bars crossed by a fifth diagonal stroke, used to represent how many meals reuse a given ingredient. This motif is also the basis of the app icon.

## 2.8 Known Technical Limitations

- **No input validation** on the `data.js` content — a mistyped ingredient key or mismatched unit fails silently (produces `NaN` or an incorrect cost) rather than raising a visible error.
- **No persistence** — budget, meal count, and generated plans are lost on page reload. Nothing is written to `localStorage` or any storage layer.
- **No automated tests** — correctness currently relies on manual review of the cost logic.
- **Single fixed serving size** (3 servings) baked into every recipe's `use` amounts — there's no serving-size scaling logic.
- **Non-optimal solver** — see §2.5.2. For a small (17) recipe pool this is a non-issue in practice, but it won't scale to guaranteeing best-possible plans if the recipe list grows large.
- **No offline-first data updates** — the service worker caches a fixed asset list (`sw.js` → `ASSETS`); adding new files (like `data.js`, already included) requires remembering to update that list and bump `CACHE_NAME` so returning users get the new version rather than a stale cached one.

## 2.9 Deployment & CI/CD

- **Source of truth:** GitHub repository, `main` branch.
- **Trigger:** any `git push` to `main`.
- **Build step:** none — Cloudflare Pages is configured with an empty build command and output directory `/`, since the repo root already contains the final static files.
- **Deploy:** Cloudflare Pages' native GitHub integration rebuilds and republishes automatically; no GitHub Actions workflow is used.
- **Rollback:** available via the Cloudflare Pages dashboard's Deployments tab (per-deploy history).
- **Environments:** single environment (production `.pages.dev` URL). No staging/preview workflow currently configured beyond whatever Cloudflare provides by default for non-`main` branches/PRs.

## 2.10 Security & Privacy Notes

- No user data is collected, stored, or transmitted — there is no backend to send it to.
- No authentication, no cookies (beyond whatever Cloudflare's edge may set for infrastructure purposes), no third-party analytics or trackers currently included.
- The only outbound network request the app makes itself is the Google Fonts `@import` in `style.css`, which means font loading depends on Google Fonts being reachable; this has no effect on the app's core functionality if it fails (fonts just fall back to system defaults).

---

## Appendix A — Glossary

- **Marginal cost** — the extra euros a candidate recipe adds to an already-selected plan, accounting for pack capacity already paid for.
- **Pack rounding** — the rule that any partial need for an ingredient still requires buying a whole additional pack.
- **Ledger** — the per-ingredient shopping summary shown alongside a generated plan (quantity needed → packs to buy → cost → meals it's used in).
- **PWA (Progressive Web App)** — a website that can be installed and behave like a native app via a manifest and service worker.
- **Service worker** — a background script, run by the browser, that intercepts network requests to serve cached files (enables offline use).

## Appendix B — Current Content Inventory

- Ingredients defined: 26
- Recipes defined: 17
- Serving size: 3 per recipe
- Currency/market: EUR, Netherlands supermarket estimates
