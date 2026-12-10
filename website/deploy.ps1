# Deploy the SlideLink site to Cloudflare (Workers static assets).
# Usage: .\deploy.ps1
# First run: run `npx wrangler login` once, then this script just deploys.
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$config = Get-Content "public\config.js" -Raw
if ($config -match "github\.com/YOUR-GITHUB-ORG") {
  Write-Warning "config.js still points the download at YOUR-GITHUB-ORG. The download button will show a setup alert until you publish the GitHub Release and update it."
}

Write-Host "Deploying website\public to Cloudflare worker 'slidelink'..." -ForegroundColor Cyan

# Wrangler writes progress and its upgrade banner to stderr. With
# $ErrorActionPreference = "Stop" that aborts the script before the deploy
# runs, so keep stderr non-fatal here and trust the exit code instead.
$env:WRANGLER_HIDE_BANNER = "true"
$result = & {
  $ErrorActionPreference = "Continue"
  npx --yes wrangler@latest deploy 2>&1
}
$code = $LASTEXITCODE
$result | ForEach-Object { Write-Host $_ }

if ($code -eq 0) {
  Write-Host ""
  Write-Host "Deployed. Live URL: https://slidelink.sbangkuama.workers.dev" -ForegroundColor Green
  Write-Host "Custom domain: Workers & Pages -> slidelink -> Settings -> Domains & Routes." -ForegroundColor Green
} else {
  Write-Host "Deploy failed. Run 'npx wrangler login' and try again." -ForegroundColor Red
  exit $code
}
