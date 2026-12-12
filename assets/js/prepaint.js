(function () {
  "use strict";
  var root = document.documentElement;
  try {
    var theme = localStorage.getItem("ram-theme");
    if (theme !== "light" && theme !== "dark") {
      theme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    }
    root.setAttribute("data-theme", theme);
    var size = localStorage.getItem("ram-font-size");
    root.setAttribute("data-font-size", size === "sm" || size === "lg" ? size : "md");
  } catch (err) {
    root.setAttribute("data-theme", "dark");
    root.setAttribute("data-font-size", "md");
  }
})();
