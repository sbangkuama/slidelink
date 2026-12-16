# Tameno launch checklist (Phase 1)

Status: **the release is published and the site is live.**

Current release: **2.2.0 (Tameno)** — see [Release 2.2.0](#release-220--presenter-view-and-presentation-tools-done).

- Original launch release: https://github.com/sbangkuama/tameno/releases/tag/v1.0.0
- Site: **https://tameno.sbangkuama.workers.dev**
- 1.x installer: https://github.com/sbangkuama/tameno/releases/download/v1.0.0/SlideLink-Setup-1.0.0.exe

## Release 2.3.0 - activities and quiz mode (done)

- Tag `v2.3.0` published as **Tameno 2.3.0** with `Tameno-Setup-2.3.0.exe` (84,858,457 bytes / 80.9 MB) and its blockmap.
- SHA-256 `738DF66F52C4C8657AE7AD50469B40F723D85D2AF200FB43F020B53F5B696867` (GitHub asset digest matched).
- Packaged by private GitHub Actions pipeline (`sbangkuama/tameno-build`, run `49684618672`, success) and uploaded to public release `v2.3.0`.
- Adds true/false, ordering, poll, exit ticket activities and image-as-question-media; quiz mode (sequential with per-question timers, or self-paced). Self-paced answers are accepted per-activity (not only current slide) with no global per-question deadline.
- Local verification passed: `npm run typecheck`, `npm run build`, `node qa/phase6.cjs` (7/7), `node qa/scoring.cjs` (11/11), `node qa/run.cjs` (e2e, class GYYTLQ), `node qa/site-validate.cjs`.
- Cloud QA passed: `node qa/cloud-relay.cjs https://tameno-relay.sbangkuama.workers.dev` (15 checks, DCABXN) and `node qa/cloud-join.cjs https://tameno-relay.sbangkuama.workers.dev` (TJMBJZ).
- Relay worker `tameno-relay` deployed version `122eeec2-11c8-46d5-b5f7-01e1d626c1dc` (Phase 6 room/state support). Site worker `tameno` deployed (2.3.0 docs/config/hash).

## Release 2.2.0 — presenter view and presentation tools (done)

- Tag `v2.2.0` published as **Tameno 2.2.0** with
  `Tameno-Setup-2.2.0.exe` (84,855,670 bytes) and its blockmap.
- SHA-256 `10D16DF891243A9DE755C95922ADE0889AE5F56433C8D5508566431205785292`.
- Packaged by the private GitHub Actions pipeline (`sbangkuama/tameno-build`,
  run `49227627329`); the release asset digest from the GitHub API matched.
- Adds a presenter view window with speaker notes, next-slide preview, and
  timer; pen annotations, laser pointer, spotlight, zoom, blank screen, and an
  on-slide timer. Both windows stay in sync over a `BroadcastChannel`.
- Site worker `tameno` deployed version `c70fbbe1-016a-47a4-a9ed-7b42f3fe1e2d`;
  live page shows 2.2.0 / 80.9 MB, the manual PDF is 507,153 bytes, and the
  download URL returns 84,855,670 bytes. Production site QA passed.
- `qa/presenter.cjs`, `qa/run.cjs`, the packaged smoke, file-association, and
  close-guard tests passed. The packaged smoke also opened the real second
  presenter window and closed it cleanly.

## Release 2.1.0 — streaks, badges and team play (done)

- Tag `v2.1.0` published as **Tameno 2.1.0** with
  `Tameno-Setup-2.1.0.exe` (84,846,299 bytes) and its blockmap.
- SHA-256 `712A3C93364A1D7648F4CC6665B467DA5C6BE70B9EC96E855E57C33A0013FB44`.
- Packaged by the private GitHub Actions pipeline (`sbangkuama/tameno-build`)
  on a Windows runner because the local connection could not upload the 85 MB
  asset. The published file was downloaded again, its SHA-256 matched, and the
  packaged smoke, file-association, and close-guard tests passed against it.
- Adds streak bonuses, badges, four-team standings, a teacher-revealed
  leaderboard, and teacher game controls. The relay worker applies the same
  rules for remote students.

- Tag `v2.0.0` published as **Tameno 2.0.0** with
  `Tameno-Setup-2.0.0.exe` (85,524,569 bytes) and its blockmap.
- SHA-256 `3143B29EDD88A471B6C32EE78DB615F47D9908F5424C33412190DCD572FF8FB3`;
  the public download was pulled back and the hash matched.
- Site worker `tameno` redeployed; homepage, docs, manual PDF and screenshots
  verified live with no SlideLink text remaining.

## 1. GitHub release — done

- Tag `v1.0.0` published, asset `SlideLink-Setup-1.0.0.exe` (85,506,141 bytes).
- Download URL verified end to end: the full 81.6 MB file was pulled back and its
  SHA-256 matched `61741B2E79C9854DD6119398BC75287FA15728B408EDBD595F797B0679B54947`.

Checking it yourself:

```powershell
(Invoke-RestMethod https://api.github.com/repos/sbangkuama/tameno/releases/latest) |
  Select-Object tag_name, draft, prerelease, published_at

Get-FileHash "$env:USERPROFILE\Downloads\SlideLink-Setup-1.0.0.exe" -Algorithm SHA256
```

## 2. Site hosting — done

- Cloudflare account created, `npx wrangler login` completed.
- Worker `tameno` with static assets deployed from `public/`.
- Custom 404 page, `_headers`, `_redirects` and asset caching all verified live.
- `tameno.pages.dev` belongs to another Cloudflare account, so the site uses
  `tameno.sbangkuama.workers.dev`. Canonical tags, Open Graph tags, sitemap and
  robots.txt were updated to match.

Redeploying after an edit:

```powershell
cd website
.\deploy.ps1
```

## 3. Still open

- [x] Site source is on GitHub (`sbangkuama/tameno`, commits `7ce2260`,
      `a5e94f3`, `09d6ba2`).
- [x] Contact and privacy links point at the GitHub issue tracker instead of
      the `tameno.app` mailboxes, which do not exist yet. Swap them back to
      `mailto:` once a domain and mailbox are set up.
- [x] The unused Cloudflare Pages project `tameno` (serving
      `tameno-avn.pages.dev`) was deleted; the Worker is the only deployment.
- [x] Pushing from this machine works again with the stored git credentials.
- [ ] Purchase **tameno.dev** (verified unregistered), add it under
      **Workers & Pages → tameno → Settings → Domains & Routes**, then run
      `.\set-domain.ps1 tameno.dev` and redeploy. Also update the GitHub
      release notes to the new domain.
- [ ] Decide on code signing. The 1.0.0 installer is unsigned, so SmartScreen
      warns and some browsers leave a `.crdownload` file until the download is
      confirmed. Signing needs a paid certificate; do it for a later release.

## Local preview

```powershell
cd website
node serve.mjs        # http://localhost:4173
```
