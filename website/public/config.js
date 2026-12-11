/* ============================================================
   SlideLink site configuration
   ------------------------------------------------------------
   EDIT THIS FILE after you publish your first GitHub Release.

   1. Create a public GitHub repository for SlideLink releases.
   2. Create a release tagged v1.1.0 and upload:
        SlideLink-Setup-1.1.0.exe
        SlideLink-Setup-1.1.0.exe.blockmap
   3. Replace YOUR-GITHUB-ORG below with your GitHub username/org.
   4. Update version, size, released, and downloadUrl for each release.
   ============================================================ */

window.SLIDELINK_CONFIG = {
  version: "1.1.0",
  size: "81.5 MB",
  released: "December 11, 2026",

  // Direct installer asset. GitHub Releases has no bandwidth limit for public repos.
  downloadUrl:
    "https://github.com/sbangkuama/slidelink/releases/latest/download/SlideLink-Setup-1.1.0.exe",

  // Human-facing releases page.
  releaseUrl: "https://github.com/sbangkuama/slidelink/releases",

  // Online class relay (Phase 2). Students enter a class code on /join/ and are
  // sent to this relay, which works on any network.
  cloudJoinUrl: "https://slidelink-relay.sbangkuama.workers.dev/join",

  sha256:
    "94698283F2527238792C43BD7A7E5FCC7026A9E00EE18D48D090984F4808D199",
};
