(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Sticky header state */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Mobile navigation */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    var closeNav = function () {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) closeNav();
    });
  }

  /* Reveal-on-scroll */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      );
      revealEls.forEach(function (el) { observer.observe(el); });
    }
  }

  /* Coming Soon console sequence */
  var consoleEl = document.querySelector("[data-console]");
  if (consoleEl && !prefersReducedMotion) {
    var lines = Array.prototype.slice.call(consoleEl.querySelectorAll(".console-line"));
    consoleEl.classList.add("console--animate");

    var showNext = function (index) {
      if (index >= lines.length) return;
      lines[index].classList.add("is-visible");
      window.setTimeout(function () { showNext(index + 1); }, 260 + lines[index].textContent.length * 5);
    };
    showNext(0);
  }

  /* Auto-size embedded games to their content */
  document.querySelectorAll("iframe[data-auto-height]").forEach(function (frame) {
    var sync = function () {
      try {
        var doc = frame.contentDocument;
        if (!doc || !doc.documentElement) return;
        var height = Math.max(doc.documentElement.scrollHeight, doc.body ? doc.body.scrollHeight : 0);
        if (height > 200) frame.style.height = height + "px";
      } catch (err) {
        /* Cross-origin or file:// — keep the CSS fallback height. */
      }
    };

    frame.addEventListener("load", function () {
      sync();
      try {
        var doc = frame.contentDocument;
        if (doc && "ResizeObserver" in window) {
          var observer = new ResizeObserver(sync);
          observer.observe(doc.documentElement);
          if (doc.body) observer.observe(doc.body);
        }
      } catch (err) {
        /* Ignore inaccessible documents. */
      }
      window.setTimeout(sync, 400);
    });

    window.addEventListener("resize", sync);
  });

  /* Footer year */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
