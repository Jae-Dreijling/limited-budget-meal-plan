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

## Deploy to Cloudflare Pages

No Git needed for this. Cloudflare Pages has a plain drag-and-drop upload
option.

**Option A: Dashboard, no CLI, no Git (fastest)**

1. Go to https://dash.cloudflare.com, then **Workers & Pages** > **Create**
   > **Pages** > **Upload assets**.
2. Give the project a name, e.g. `tally-and-thyme`.
3. Drag the whole project folder (or all the files inside it) into the
   upload box.
4. Click **Deploy**. Cloudflare gives you a URL like
   `https://tally-and-thyme.pages.dev` within a few seconds.
5. That URL is live and permanent. Re-upload any time you want to push
   changes; Pages keeps a version history and lets you roll back.

**Option B: Wrangler CLI (if you want repeatable deploys)**

```bash
npm install -g wrangler
cd tally-and-thyme
wrangler login
wrangler pages deploy . --project-name=tally-and-thyme
```

**Option C: Connect a GitHub repo (if you want auto-deploys on push)**

1. Push this folder to a new GitHub repo.
2. Dashboard > Workers & Pages > Create > Pages > **Connect to Git**.
3. Pick the repo. Build settings: leave **Build command** empty and set
   **Build output directory** to `/` (it's a static site, nothing to build).
4. Deploy. Every future `git push` auto-deploys.

No environment variables, no backend, no database. Fully static, and free
on Cloudflare's free tier.

## Install it on your phone

Once it's live at your `.pages.dev` URL (or a custom domain attached to it
in the Cloudflare dashboard):

**iPhone (Safari):**
Open the link in Safari, tap the Share icon, then **Add to Home Screen**.

**Android (Chrome):**
Open the link in Chrome, tap the ⋮ menu, then **Install app** (Chrome may
also prompt automatically).

Either way it opens full-screen with its own icon and no browser bar. The
manifest and service worker are what make that possible.

## Publishing to the Google Play Store

The app is already PWA-ready (manifest with maskable icons, service
worker, offline caching), so it can go to the Play Store as a **Trusted
Web Activity (TWA)**: a thin native wrapper that shows this same site
full-screen with no browser chrome. No rewrite needed.

**Recommended tool: [PWABuilder](https://www.pwabuilder.com/).** Paste in
your live Cloudflare Pages URL and it audits the manifest and service
worker, then generates a signed Android App Bundle (`.aab`). No Android
Studio or local SDK required. (Bubblewrap CLI is the alternative if you
later want deeper native customization; it needs Node, a JDK, and the
Android SDK installed locally.)

Steps, once ready:

1. Deploy the current code to Cloudflare Pages (see above) and confirm the
   live URL loads correctly.
2. Go to pwabuilder.com, enter that URL, and generate the Android package.
   It also generates an `assetlinks.json` file, which proves you own the
   domain so the wrapped app opens without any browser UI.
3. Upload that `assetlinks.json` to `/.well-known/assetlinks.json` on this
   same site (create a `.well-known` folder alongside `index.html` and
   re-deploy).
4. Create a Google Play Developer account ($25 one-time) at
   [play.google.com/console](https://play.google.com/console).
5. In the store listing, set the privacy policy URL to
   `https://<your-domain>/privacy-policy.html` (already included in this
   repo). Fill out the data-safety questionnaire truthfully: no data is
   collected, see that page for why.
6. Upload the `.aab` PWABuilder generated, add screenshots and a feature
   graphic, and submit for review.

Before submitting, double-check the package's target SDK version in
PWABuilder's output. Google Play now requires new submissions to target
Android 16 (API level 36); if the generated package is still on an older
target, wait for PWABuilder to catch up or switch to Bubblewrap, where you
set it yourself.

## Customizing later

- **Add/change recipes or prices:** edit the `ING` and `RECIPES` objects
  in `data.js`.
- **Filter categories and tag labels:** `TAG_CATEGORIES` and `TAG_META` in
  `app.js`.
- **Colors/fonts:** CSS variables at the top of `style.css`.
- **App name/icon:** `manifest.json` and the icon PNGs.

After editing, just re-upload to Cloudflare Pages (or `git push` if you
used Option C). No build step required.
