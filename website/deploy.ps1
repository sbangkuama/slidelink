# Deploy the SlideLink site to Cloudflare (Pages, now served by Workers).
# Usage: .\deploy.ps1
# First run: run `npx wrangler login` once, then this script just deploys.
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$config = Get-Content "public\config.js" -Raw
if ($config -match "YOUR-GITHUB-ORG") {
  Write-Warning "config.js still has YOUR-GITHUB-ORG. The download button will show a setup alert until you publish the GitHub Release and update it."
}

Write-Host "Deploying website\public to Cloudflare worker 'slidelink'..." -ForegroundColor Cyan
npx --yes wrangler@latest deploy

if ($LASTEXITCODE -eq 0) {
  Write-Host ""
  Write-Host "Deployed. Live URL: https://slidelink.sbangkuama.workers.dev" -ForegroundColor Green
  Write-Host "Custom domain later: Workers & Pages -> slidelink -> Settings -> Domains & Routes." -ForegroundColor Green
} else {
  Write-Host "Deploy failed. Run 'npx wrangler login' and try again." -ForegroundColor Red
  exit $LASTEXITCODE
}
