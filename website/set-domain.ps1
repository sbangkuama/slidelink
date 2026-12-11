# Point every SlideLink URL at the production domain.
# Usage: .\set-domain.ps1 slidelink.dev
# Rewrites canonical/OG/JSON-LD tags, robots.txt, sitemap.xml and the docs, then
# reports anything left pointing at the old workers.dev host.
param(
  [Parameter(Mandatory = $true)]
  [string]$Domain
)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$Domain = $Domain.Trim().ToLowerInvariant() -replace "^https?://", "" -replace "/.*$", ""
if ($Domain -notmatch "^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$") {
  Write-Host "Not a valid domain: $Domain" -ForegroundColor Red
  exit 1
}

$OldHost = "slidelink.sbangkuama.workers.dev"
$OldUrl = "https://$OldHost"
$NewUrl = "https://$Domain"
# The class relay keeps its own worker; give it a subdomain at the same time
# (Cloudflare dashboard: slidelink-relay -> Settings -> Domains & Routes).
$OldRelayHost = "slidelink-relay.sbangkuama.workers.dev"
$NewRelayHost = "join.$Domain"

$targets = @(
  "public\index.html",
  "public\docs\index.html",
  "public\privacy\index.html",
  "public\terms\index.html",
  "public\join\index.html",
  "public\config.js",
  "public\robots.txt",
  "public\sitemap.xml",
  "README.md",
  "LAUNCH.md"
)

$changed = @()
foreach ($file in $targets) {
  if (-not (Test-Path $file)) { continue }
  $raw = Get-Content $file -Raw -Encoding UTF8
  if ($raw -notmatch [regex]::Escape($OldHost) -and $raw -notmatch [regex]::Escape($OldRelayHost)) { continue }
  $updated = $raw.Replace($OldUrl, $NewUrl).Replace($OldHost, $Domain)
  $updated = $updated.Replace($OldRelayHost, $NewRelayHost)
  if ($updated -ceq $raw) { continue }
  [System.IO.File]::WriteAllText((Resolve-Path $file), $updated, (New-Object System.Text.UTF8Encoding($false)))
  $changed += $file
}

if ($changed.Count -eq 0) {
  Write-Host "Nothing referenced $OldHost; already on $Domain." -ForegroundColor Yellow
} else {
  Write-Host "Updated $($changed.Count) file(s) for $Domain :" -ForegroundColor Green
  $changed | ForEach-Object { Write-Host "  $_" }
}

$leftover = Get-ChildItem -Path "public" -Recurse -File |
  Where-Object { $_.Extension -in ".html", ".txt", ".xml", ".js" } |
  Select-String -Pattern "workers\.dev" -SimpleMatch |
  Where-Object { $_.Line -notmatch [regex]::Escape($Domain) }

if ($leftover) {
  Write-Host ""
  Write-Host "Still mentioning workers.dev (keep only if intentional):" -ForegroundColor Yellow
  $leftover | ForEach-Object { Write-Host "  $($_.Path):$($_.LineNumber)" }
} else {
  Write-Host "No workers.dev references left in public\." -ForegroundColor Green
}

Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "  1. Cloudflare dashboard -> Workers & Pages -> slidelink -> Settings -> Domains & Routes -> Add custom domain -> $Domain"
Write-Host "  2. .\deploy.ps1"
Write-Host "  3. node ..\qa\site-check.cjs && node ..\qa\site-validate.cjs"
Write-Host "  4. Update the GitHub release notes to the new domain."
