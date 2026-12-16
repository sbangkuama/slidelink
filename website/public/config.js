/* ============================================================
   Tameno site configuration
   ------------------------------------------------------------
   EDIT THIS FILE after you publish your first GitHub Release.

   1. Create a public GitHub repository for Tameno releases.
   2. Create a release tagged v2.4.0 and upload:
        Tameno-Setup-2.4.0.exe
        Tameno-Setup-2.4.0.exe.blockmap
   3. The downloadUrl and releaseUrl below point at sbangkuama/tameno.
   4. Update version, size, released, sha256, and downloadUrl for each release.
   ============================================================ */

window.TAMENO_CONFIG = {
  version: "2.4.0",
  size: "80.9 MB",
  released: "December 16, 2026",

  // Direct installer asset. GitHub Releases has no bandwidth limit for public repos.
  downloadUrl:
    "https://github.com/sbangkuama/tameno/releases/latest/download/Tameno-Setup-2.4.0.exe",

  // Human-facing releases page.
  releaseUrl: "https://github.com/sbangkuama/tameno/releases",

  // Online class relay (Phase 2). Students enter a class code on /join/ and are
  // sent to this relay, which works on any network.
  cloudJoinUrl: "https://tameno-relay.sbangkuama.workers.dev/join",

  sha256:
    "7513CC0789F210F1D7DDEF6AF75C16CE3AE188E8CD43CC9848F1F8DDBCC7DA4F",
};
