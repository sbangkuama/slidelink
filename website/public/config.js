/* ============================================================
   SlideLink site configuration
   ------------------------------------------------------------
   EDIT THIS FILE after you publish your first GitHub Release.

   1. Create a public GitHub repository for SlideLink releases.
   2. Create a release tagged v1.0.0 and upload:
        SlideLink-Setup-1.0.0.exe
        SlideLink-Setup-1.0.0.exe.blockmap
   3. Replace YOUR-GITHUB-ORG below with your GitHub username/org.
   4. Update version, size, released, and downloadUrl for each release.
   ============================================================ */

window.SLIDELINK_CONFIG = {
  version: "1.0.0",
  size: "81.5 MB",
  released: "December 8, 2026",

  // Direct installer asset. GitHub Releases has no bandwidth limit for public repos.
  downloadUrl:
    "https://github.com/sbangkuama/slidelink/releases/latest/download/SlideLink-Setup-1.0.0.exe",

  // Human-facing releases page.
  releaseUrl: "https://github.com/sbangkuama/slidelink/releases",

  sha256:
    "61741B2E79C9854DD6119398BC75287FA15728B408EDBD595F797B0679B54947",
};
