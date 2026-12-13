/* ============================================================
   SlideLink site configuration
   ------------------------------------------------------------
   EDIT THIS FILE after you publish your first GitHub Release.

   1. Create a public GitHub repository for SlideLink releases.
   2. Create a release tagged v1.2.0 and upload:
        SlideLink-Setup-1.2.0.exe
        SlideLink-Setup-1.2.0.exe.blockmap
   3. Replace YOUR-GITHUB-ORG below with your GitHub username/org.
   4. Update version, size, released, and downloadUrl for each release.
   ============================================================ */

window.SLIDELINK_CONFIG = {
  version: "1.2.0",
  size: "81.6 MB",
  released: "December 14, 2026",

  // Direct installer asset. GitHub Releases has no bandwidth limit for public repos.
  downloadUrl:
    "https://github.com/sbangkuama/slidelink/releases/latest/download/SlideLink-Setup-1.2.0.exe",

  // Human-facing releases page.
  releaseUrl: "https://github.com/sbangkuama/slidelink/releases",

  // Online class relay (Phase 2). Students enter a class code on /join/ and are
  // sent to this relay, which works on any network.
  cloudJoinUrl: "https://slidelink-relay.sbangkuama.workers.dev/join",

  sha256:
    "27814AD9A601499A30A9335284092768A4C0698E8C8DC5AA91AB6DB4AB7DA8FB",
};
