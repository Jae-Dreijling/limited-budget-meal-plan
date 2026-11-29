# Tally and Thyme

A tiny static web app. No build step, no framework, no server: just
`index.html`, `style.css`, `data.js` and `app.js`, plus a manifest and
service worker so it can be installed on your phone like a native app.

## Files

```
index.html            the app (plan, week, shopping list, export)
plan.html              redirect to index.html (old week planner address)
style.css              styling
data.js                ingredient prices and recipes
nutrition.js           GENERATED nutrition values (NEVO, RIVM); rebuild with tools/build-nutrition.js
planning.js            shared planning logic (costing, pantry, goals, nutrition, generator, export)
app.js                 the page: plan by date, week view, filters, popup
tools/similarity.js    manual check for near-duplicate recipes (not deployed content)
tools/build-nutrition.js  rebuilds nutrition.js from the NEVO CSV in sources/ (not in git)
tools/check-data.js    data checks (ingredient references, units, nutrition mapping, odd amounts); run in CI
tools/check-buttons.js every icon-only button has hover text (title) and an aria-label; run in CI
tools/price-age.js     lists products whose price wasn't checked in N months (default 6), from their checked dates
.github/workflows/     GitHub Action running the data checks on every push and pull request
manifest.json          makes it installable (name, icons, colors)
sw.js                  service worker, caches the app so it works offline
privacy-policy.html    the privacy policy page
icon-192.png / icon-512.png / apple-touch-icon.png / favicon.png
```
