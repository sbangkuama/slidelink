/* SlideLink public site behavior */
(function () {
  "use strict";

  var config = window.SLIDELINK_CONFIG || {};

  function each(selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  }

  /* ---------- Config-driven content ---------- */

  function applyConfig() {
    each("[data-version]", function (node) {
      if (config.version) node.textContent = config.version;
    });
    each("[data-size]", function (node) {
      if (config.size) node.textContent = config.size;
    });
    each("[data-released]", function (node) {
      if (config.released) node.textContent = config.released;
    });
    each("[data-download]", function (node) {
      if (config.downloadUrl) node.setAttribute("href", config.downloadUrl);
    });
    each("[data-release-link]", function (node) {
      if (config.releaseUrl) node.setAttribute("href", config.releaseUrl);
    });
    each("[data-year]", function (node) {
      node.textContent = String(new Date().getFullYear());
    });

    var sha = document.getElementById("sha256");
    if (sha && config.sha256) sha.textContent = config.sha256;
  }

  /* ---------- Mobile navigation ---------- */

  function setupNav() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    if (!header || !toggle) return;

    function setOpen(open) {
      header.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    toggle.addEventListener("click", function () {
      setOpen(!header.classList.contains("nav-open"));
    });

    each(".nav-links a", function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });

    document.addEventListener("click", function (event) {
      if (!header.contains(event.target)) setOpen(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) setOpen(false);
    });
  }

  /* ---------- Header shadow on scroll ---------- */

  function setupHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    function update() {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* ---------- Reveal on scroll ---------- */

  function setupReveal() {
    var nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    document.body.classList.add("reveal-ready");

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    Array.prototype.forEach.call(nodes, function (node) {
      observer.observe(node);
    });
  }

  /* ---------- Copy checksum ---------- */

  function setupCopy() {
    var button = document.querySelector("[data-copy-sha]");
    var sha = document.getElementById("sha256");
    if (!button || !sha) return;

    var label = button.querySelector("span");

    button.addEventListener("click", function () {
      var text = sha.textContent.trim();

      function done() {
        if (!label) return;
        label.textContent = "Copied";
        window.setTimeout(function () {
          label.textContent = "Copy";
        }, 1800);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }

      function fallback() {
        var area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        try {
          document.execCommand("copy");
          done();
        } catch (error) {
          /* ignore */
        }
        document.body.removeChild(area);
      }
    });
  }

  /* ---------- Warn developers about placeholder links ---------- */

  function checkConfigured() {
    var url = config.downloadUrl || "";
    if (url.indexOf("YOUR-GITHUB-ORG") === -1) return;

    each("[data-download]", function (node) {
      node.addEventListener("click", function (event) {
        event.preventDefault();
        window.alert(
          "The download link is not configured yet.\n\n" +
            "Publish the installer to GitHub Releases, then update " +
            "website/public/config.js.",
        );
      });
    });
  }

  function init() {
    applyConfig();
    setupNav();
    setupHeader();
    setupReveal();
    setupCopy();
    checkConfigured();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
