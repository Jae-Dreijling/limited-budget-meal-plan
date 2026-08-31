# Pantry Ledger

A tiny static web app — no build step, no framework, no server. Just
`index.html` + `style.css` + `app.js` plus a manifest and service worker so
it can be installed on your phone like a native app.

## Files

```
index.html      the page
style.css       styling
app.js          all the planning logic + rendering
manifest.json   makes it installable (name, icons, colors)
sw.js           service worker, caches the app so it works offline
icon-192.png / icon-512.png / apple-touch-icon.png / favicon.png
```

## Deploy to Cloudflare Pages

You don't need Git for this — Cloudflare Pages has a plain drag-and-drop
upload option.

**Option A — Dashboard, no CLI, no Git (fastest)**

1. Go to https://dash.cloudflare.com → **Workers & Pages** → **Create** →
   **Pages** → **Upload assets**.
2. Give the project a name, e.g. `pantry-ledger`.
3. Drag the whole `pantry-ledger-app` folder (or all the files inside it)
   into the upload box.
4. Click **Deploy**. Cloudflare gives you a URL like
   `https://pantry-ledger.pages.dev` within a few seconds.
5. Done — that URL is live and permanent. Re-upload any time you want to
   push changes (Pages keeps a version history and lets you roll back).

**Option B — Wrangler CLI (if you want repeatable deploys)**

```bash
npm install -g wrangler
cd pantry-ledger-app
wrangler login
wrangler pages deploy . --project-name=pantry-ledger
```

**Option C — Connect a GitHub repo (if you want auto-deploys on push)**

1. Push this folder to a new GitHub repo.
2. Dashboard → Workers & Pages → Create → Pages → **Connect to Git**.
3. Pick the repo. Build settings: leave **Build command** empty and set
   **Build output directory** to `/` (it's a static site, nothing to build).
4. Deploy. Every future `git push` auto-deploys.

No environment variables, no backend, no database — it's fully static and
free on Cloudflare's free tier.

## Install it on your phone

Once it's live at your `.pages.dev` URL (or a custom domain you attach to
it in the Cloudflare dashboard):

**iPhone (Safari):**
Open the link in Safari → tap the Share icon → **Add to Home Screen**.

**Android (Chrome):**
Open the link in Chrome → tap the ⋮ menu → **Install app** (or Chrome may
prompt you automatically).

Either way it opens full-screen, with its own icon, no browser bar — the
manifest + service worker are what make that possible.

## Publishing to the Google Play Store

The app is already PWA-ready (manifest with maskable icons, service
worker, offline caching), so it can go to Play Store as a **Trusted Web
Activity (TWA)** — a thin native wrapper that shows this same site
full-screen, no browser chrome. No rewrite needed.

**Recommended tool: [PWABuilder](https://www.pwabuilder.com/).** Paste
your live Cloudflare Pages URL in, it audits the manifest/service worker
and generates a signed Android App Bundle (`.aab`) — no Android Studio or
local SDK required. (Bubblewrap CLI is the alternative if you later want
deeper native customization; it needs Node + JDK + the Android SDK
installed locally.)

Steps, once you're ready:

1. Deploy the current code to Cloudflare Pages (see above) and confirm
   the live URL loads correctly.
2. Go to pwabuilder.com, enter that URL, and generate the Android package.
   It will also generate a `assetlinks.json` file (proves you own the
   domain, so the wrapped app opens without any browser UI).
3. Upload that `assetlinks.json` to `/.well-known/assetlinks.json` on
   this same site (create a `.well-known` folder alongside `index.html`
   and re-deploy).
4. Create a Google Play Developer account ($25 one-time) at
   [play.google.com/console](https://play.google.com/console).
5. In the store listing, set the privacy policy URL to
   `https://<your-domain>/privacy-policy.html` (already included in this
   repo — see `privacy-policy.html`). Fill out the data-safety
   questionnaire truthfully: no data is collected (see that page for why).
6. Upload the `.aab` PWABuilder generated, add screenshots + a feature
   graphic, and submit for review.

## Customizing later

- **Add/change recipes or prices:** edit the `ING` and `RECIPES` objects
  at the top of `app.js`.
- **Colors/fonts:** CSS variables at the top of `style.css`.
- **App name/icon:** `manifest.json` and the icon PNGs.

After editing, just re-upload to Cloudflare Pages (or `git push` if you
used Option C) — no build step required.
