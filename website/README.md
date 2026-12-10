# SlideLink public site

Static marketing site, documentation host, and the future student join entry
point. No framework, no build step: everything in `public/` is shipped as-is.

## Chosen stack (zero cost)

| Piece | Service | Why |
| --- | --- | --- |
| Site | **Cloudflare** (Pages, served by Workers) | Free, no card, global CDN, free HTTPS |
| Installer | **GitHub Releases** | Free, 2 GiB per file, no download cap |
| Domain | `slidelink.sbangkuama.workers.dev` for now | Free; connect a purchased domain later |

Live URL: **https://slidelink.sbangkuama.workers.dev**

`slidelink.pages.dev` is already registered by another Cloudflare account, so it
is not available to us — Cloudflare offered `slidelink-avn.pages.dev` instead. The
Workers subdomain is predictable and already wired into the canonical tags,
Open Graph tags, sitemap, and robots file.

Firebase Hosting also works, but its free Spark plan includes only 360 MB/day of
transfer. A single install is 81.5 MB, so ~4 downloads a day would exhaust it.
Cloudflare Pages has no such cap, which matters the day a release gets shared.
The site already includes `firebase.json`, so switching later is a one-command
change if Phase 2 needs Firebase for auth or a database.

```
website/
  public/            ← deploy this folder
    index.html       landing page
    docs/            quick-start documentation
    join/            "Join a class" placeholder (Phase 2 wires this up)
    privacy/ terms/  legal pages
    manual/          SlideLink-User-Manual.pdf
    assets/          fonts + screenshots
    config.js        version, download URL, checksum
  deploy.ps1         Cloudflare Pages deploy helper
  firebase.json      Firebase Hosting config (alternative)
  netlify.toml       Netlify config (alternative)
  public/_headers    Cloudflare Pages / Netlify headers
  public/_redirects  Cloudflare Pages redirects
  serve.mjs          local preview server
```

## Preview locally

```powershell
cd website
node serve.mjs
# http://localhost:4173
```

## Before going live

1. Create a **public** GitHub repository (for example `slidelink`).
2. Create a release tagged `v1.0.0` and upload:
   - `release/SlideLink-Setup-1.0.0.exe`
   - `release/SlideLink-Setup-1.0.0.exe.blockmap` if you add electron-updater
3. Edit `public/config.js`:
   - `downloadUrl` → `https://github.com/<org>/slidelink/releases/latest/download/SlideLink-Setup-1.0.0.exe`
   - `releaseUrl` → `https://github.com/<org>/slidelink/releases`
   - bump `version`, `size`, `released`, and `sha256` for each release
4. Replace `YOUR-GITHUB-ORG` in `public/index.html` (footer + download links).
5. Contact and privacy links point at
   `https://github.com/sbangkuama/slidelink/issues`. When a domain and mailbox
   exist, swap them back to `mailto:` links.
6. When a domain is purchased, run `.\set-domain.ps1 <domain>` and redeploy. It
   rewrites the canonical, Open Graph and JSON-LD URLs plus `robots.txt` and
   `sitemap.xml`, then reports any `workers.dev` references left behind.

`script.js` blocks the download button and shows a setup warning while
`config.js` still contains `YOUR-GITHUB-ORG`, so an unconfigured deploy cannot
silently ship a broken download.

## Deploy to Cloudflare

```powershell
cd website
.\deploy.ps1
```

The script runs `npx wrangler deploy`, which uploads only changed files from
`public/` (configured in `wrangler.jsonc`) and serves them at
https://slidelink.sbangkuama.workers.dev. Run `npx wrangler login` once before
the first deploy.

Notes:
- `wrangler pages deploy` now delegates to the Workers-based flow. The project is
  a Worker named `slidelink` with static assets, not a classic Pages project.
- `public/_headers` and `public/_redirects` are both honoured.
- `not_found_handling: "404-page"` in `wrangler.jsonc` makes `/404.html` the
  custom not-found page.

## Deploy to Firebase Hosting (alternative)

```powershell
npx firebase-tools login
cd website
npx firebase-tools use --add slidelink-site
npx firebase-tools deploy --only hosting
```

Update `.firebaserc` first if your project ID differs.

## Deploy to Netlify (alternative)

```powershell
cd website
npx netlify-cli deploy --prod --dir public
```

## Custom domain later

1. Add the domain in the Cloudflare dashboard under **Workers & Pages →
   slidelink → Settings → Domains & Routes → Add custom domain**.
2. Cloudflare creates the DNS record automatically because the domain's zone is
   in this account; otherwise follow the CNAME it shows.
3. Enable **Always Use HTTPS** and **Automatic HTTPS Rewrites** in the zone.
4. Run `.\set-domain.ps1 <domain>` to replace every `workers.dev` URL, then
   redeploy.

```powershell
cd website
.\set-domain.ps1 slidelink.dev
.\deploy.ps1
```

## Test the site

```powershell
cd ..
node qa/site-validate.cjs           # configs, sitemap, internal links
node qa/site-check.cjs              # 6 pages × 4 viewports, overflow, 404
node qa/contrast-check.cjs          # WCAG AA contrast
node qa/site-interact.cjs           # nav, copy, download guard, join form
```

Run the browser checks against `http://localhost:4173` while `serve.mjs` is up.

## Phase 2 hooks

`/join/` currently validates the class code locally and explains that online
joining is coming. When the session service ships:

- `join/index.html` posts `{ code, name }` to the session API
- the API returns the live session socket URL and the student token
- the desktop app publishes slides to the cloud instead of only the LAN
- the join page swaps the amber notice for the live activity UI

Keep `public/config.js` as the single place for environment URLs so the site
can point at staging or production without touching HTML.
