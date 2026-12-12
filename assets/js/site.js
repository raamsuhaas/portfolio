(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  /* ---------- Appearance: theme and text size ---------- */

  var THEME_KEY = "ram-theme";
  var FONT_KEY = "ram-font-size";
  var THEME_COLORS = { dark: "#0c0807", light: "#faf5f0" };

  var read = function (key) {
    try {
      return window.localStorage.getItem(key);
    } catch (err) {
      return null;
    }
  };

  var write = function (key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (err) {
      /* Storage may be unavailable (private mode); settings still apply for this page. */
    }
  };

  var applyTheme = function (theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist) write(THEME_KEY, theme);

    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      var next = theme === "light" ? "dark" : "light";
      button.setAttribute("aria-label", "Switch to " + next + " theme");
      button.setAttribute("title", "Switch to " + next + " theme");
      button.setAttribute("aria-pressed", String(theme === "light"));
    });

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_COLORS[theme]);
  };

  var applyFontSize = function (size, persist) {
    root.setAttribute("data-font-size", size);
    if (persist) write(FONT_KEY, size);

    document.querySelectorAll("[data-font-size-set]").forEach(function (button) {
      var active = button.getAttribute("data-font-size-set") === size;
      button.setAttribute("aria-checked", String(active));
      button.tabIndex = active ? 0 : -1;
    });
  };

  var storedTheme = read(THEME_KEY);
  applyTheme(storedTheme === "light" || storedTheme === "dark" ? storedTheme : root.getAttribute("data-theme") || "dark", false);

  var storedFont = read(FONT_KEY);
  applyFontSize(storedFont === "sm" || storedFont === "lg" ? storedFont : "md", false);

  document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
    button.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light", true);
    });
  });

  document.querySelectorAll("[data-font-size-set]").forEach(function (button) {
    button.addEventListener("click", function () {
      applyFontSize(button.getAttribute("data-font-size-set"), true);
    });
  });

  var fontSizes = ["sm", "md", "lg"];
  document.querySelectorAll(".font-size").forEach(function (group) {
    group.addEventListener("keydown", function (event) {
      var key = event.key;
      if (key !== "ArrowRight" && key !== "ArrowLeft" && key !== "ArrowUp" && key !== "ArrowDown") return;
      event.preventDefault();
      var current = fontSizes.indexOf(root.getAttribute("data-font-size"));
      if (current === -1) current = 1;
      var step = key === "ArrowRight" || key === "ArrowDown" ? 1 : -1;
      var next = (current + step + fontSizes.length) % fontSizes.length;
      applyFontSize(fontSizes[next], true);
      var active = group.querySelector('[data-font-size-set="' + fontSizes[next] + '"]');
      if (active) active.focus();
    });
  });

  var colorScheme = window.matchMedia("(prefers-color-scheme: light)");
  var onSchemeChange = function (event) {
    if (!read(THEME_KEY)) applyTheme(event.matches ? "light" : "dark", false);
  };
  if (colorScheme.addEventListener) colorScheme.addEventListener("change", onSchemeChange);
  else if (colorScheme.addListener) colorScheme.addListener(onSchemeChange);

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
      if (window.innerWidth > 960) closeNav();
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
