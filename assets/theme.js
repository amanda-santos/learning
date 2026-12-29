/* Reusable light/dark theme toggle for GCP ACE lessons.
 *
 * Usage: add <script src="../assets/theme.js"></script> near the top of <body>
 * (before content is fine; it injects its own button and applies the saved theme).
 *
 * - Respects the OS preference on first visit (prefers-color-scheme).
 * - Remembers the user's choice in localStorage ("gcp-ace-theme").
 * - Sets data-theme="light|dark" on <html>; the stylesheet does the rest.
 */
(function () {
  var KEY = "gcp-ace-theme";
  var root = document.documentElement;

  function systemPref() {
    return window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark" : "light";
  }

  function current() {
    return localStorage.getItem(KEY) || systemPref();
  }

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    if (btn) {
      var dark = theme === "dark";
      btn.querySelector(".icon").textContent = dark ? "\u2600\uFE0F" : "\uD83C\uDF19";
      btn.querySelector(".label").textContent = dark ? "Light" : "Dark";
      btn.setAttribute("aria-label", "Switch to " + (dark ? "light" : "dark") + " mode");
    }
  }

  // Apply immediately to avoid a flash (before button exists).
  root.setAttribute("data-theme", current());

  var btn;
  function build() {
    btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-toggle";
    btn.innerHTML = '<span class="icon"></span><span class="label"></span>';
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      localStorage.setItem(KEY, next);
      apply(next);
    });
    document.body.appendChild(btn);
    apply(current());
  }

  if (document.body) build();
  else document.addEventListener("DOMContentLoaded", build);

  // Follow OS changes only if the user hasn't chosen explicitly.
  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
      if (!localStorage.getItem(KEY)) apply(e.matches ? "dark" : "light");
    });
  }
})();
