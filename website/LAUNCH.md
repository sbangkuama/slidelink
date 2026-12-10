# SlideLink launch checklist (Phase 1)

Status: **the release is published and the site is live.**

- Release: https://github.com/sbangkuama/slidelink/releases/tag/v1.0.0
- Site: **https://slidelink.sbangkuama.workers.dev**
- Installer: https://github.com/sbangkuama/slidelink/releases/latest/download/SlideLink-Setup-1.0.0.exe

## 1. GitHub release — done

- Tag `v1.0.0` published, asset `SlideLink-Setup-1.0.0.exe` (85,506,141 bytes).
- Download URL verified end to end: the full 81.5 MB file was pulled back and its
  SHA-256 matched `61741B2E79C9854DD6119398BC75287FA15728B408EDBD595F797B0679B54947`.

Checking it yourself:

```powershell
(Invoke-RestMethod https://api.github.com/repos/sbangkuama/slidelink/releases/latest) |
  Select-Object tag_name, draft, prerelease, published_at

Get-FileHash "$env:USERPROFILE\Downloads\SlideLink-Setup-1.0.0.exe" -Algorithm SHA256
```

## 2. Site hosting — done

- Cloudflare account created, `npx wrangler login` completed.
- Worker `slidelink` with static assets deployed from `public/`.
- Custom 404 page, `_headers`, `_redirects` and asset caching all verified live.
- `slidelink.pages.dev` belongs to another Cloudflare account, so the site uses
  `slidelink.sbangkuama.workers.dev`. Canonical tags, Open Graph tags, sitemap and
  robots.txt were updated to match.

Redeploying after an edit:

```powershell
cd website
.\deploy.ps1
```

## 3. Still open

- [x] Site source is on GitHub (`sbangkuama/slidelink`, commit `7ce2260`).
- [x] Contact and privacy links point at the GitHub issue tracker instead of
      the `slidelink.app` mailboxes, which do not exist yet. Swap them back to
      `mailto:` once a domain and mailbox are set up.
- [ ] Purchase a domain, then replace `https://slidelink.sbangkuama.workers.dev`
      in `public/index.html`, `public/docs/index.html`, `public/robots.txt`,
      `public/sitemap.xml` and the GitHub release notes.
- [ ] Pushing further site updates needs a GitHub login in Git Credential
      Manager or a personal access token; the CLI is not authenticated yet.

## Local preview

```powershell
cd website
node serve.mjs        # http://localhost:4173
```
