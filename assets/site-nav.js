/* Shared top navigation header for every page in the workspace.
 *
 * Usage: add near the top of <body>, after theme.js:
 *   <script src="RELATIVE/assets/site-nav.js"></script>
 * where RELATIVE is "./", "../", or "../../" depending on page depth — the same
 * prefix the page already uses for assets. The script reads its own src to learn
 * that prefix, so links resolve correctly from any folder without hard-coding.
 *
 * It injects a header with:
 *   - "All courses" → the site root index.html
 *   - the current course name → that course's index.html (shown only inside a course)
 * The header is injected as the first element of <body> so it sits above content.
 */
(function () {
  // Find this script's own path to recover the relative prefix to the site root.
  var me = document.currentScript;
  if (!me) {
    var all = document.getElementsByTagName("script");
    me = all[all.length - 1];
  }
  var src = me.getAttribute("src") || "";
  // Strip trailing "assets/site-nav.js" → the prefix that points at the site root.
  var rootPrefix = src.replace(/assets\/site-nav\.js.*$/, "");
  if (rootPrefix === "") rootPrefix = "./";

  // Known courses: folder → display name. Keep in sync with the root index.
  var COURSES = {
    "micro-frontends": "Building Micro-Frontends",
    "gcp-ace": "Google Associate Cloud Engineer"
  };

  // Which course are we in, if any? Look at the path.
  var path = decodeURIComponent(location.pathname || "");
  var course = null;
  for (var folder in COURSES) {
    if (COURSES.hasOwnProperty(folder) && path.indexOf("/" + folder + "/") !== -1) {
      course = folder;
      break;
    }
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  var header = el("header", "site-nav");
  var inner = el("div", "site-nav-inner");

  // "All courses" always points to the site root index.
  var home = el("a", "site-nav-link", "All courses");
  home.href = rootPrefix + "index.html";
  inner.appendChild(home);

  if (course) {
    var sep = el("span", "site-nav-sep", "›");
    inner.appendChild(sep);
    var courseLink = el("a", "site-nav-link", COURSES[course]);
    // Course index lives at <root>/<course>/index.html
    courseLink.href = rootPrefix + course + "/index.html";
    inner.appendChild(courseLink);
  }

  header.appendChild(inner);

  if (document.body) document.body.insertBefore(header, document.body.firstChild);
  else document.addEventListener("DOMContentLoaded", function () {
    document.body.insertBefore(header, document.body.firstChild);
  });
})();
