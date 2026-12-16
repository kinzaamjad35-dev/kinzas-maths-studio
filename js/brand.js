// THE product name lives here, in one place (plus manifest.webmanifest, which a browser reads before any script runs).
// To rename the product: change BRAND.name below and the name/short_name in manifest.webmanifest.
// Pages mark where the name goes with data-brand attributes; this script fills them in.
(function () {
  "use strict";
  var BRAND = { name: "RevisionBook", mark: "R" };
  window.BRAND = BRAND;
  function apply() {
    document.querySelectorAll("[data-brand]").forEach(function (el) {
      var kind = el.getAttribute("data-brand");
      if (kind === "mark") el.textContent = BRAND.mark;
      else if (kind === "title") document.title = el.getAttribute("data-brand-text").replace("{name}", BRAND.name);
      else if (kind === "aria") el.setAttribute("aria-label", el.getAttribute("data-brand-text").replace("{name}", BRAND.name));
      else el.textContent = (el.getAttribute("data-brand-text") || "{name}").replace("{name}", BRAND.name);
    });
    if (!document.querySelector('[data-brand="title"]')) document.title = BRAND.name;
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply); else apply();
})();
