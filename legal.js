/* Legal page: show German or English (same language setting as the main site). Without JavaScript both versions stay visible. */
(() => {
  const pair = { impressum: "imprint-en", "imprint-en": "impressum", datenschutz: "privacy", privacy: "datenschutz" };
  const lang = (localStorage.getItem("lang") || (navigator.language || "en").slice(0, 2)).toLowerCase() === "de" ? "de" : "en";
  function show(l, keepScroll) {
    document.documentElement.lang = l;
    document.title = l === "de" ? "Impressum & Datenschutz | TB Visuals" : "Imprint & Privacy Policy | TB Visuals";
    document.querySelectorAll(".lang-part").forEach((p) => { p.hidden = p.dataset.l !== l; });
    document.querySelectorAll("[data-set]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.set === l)));
    document.querySelectorAll("[data-de]").forEach((e) => { e.textContent = e.dataset[l]; });
    let id = decodeURIComponent(location.hash.slice(1)), t = document.getElementById(id);
    if (t && t.closest(".lang-part").hidden && pair[id]) { id = pair[id]; history.replaceState(null, "", "#" + id); t = document.getElementById(id); } // e.g. #privacy -> #datenschutz in German
    if (t && !keepScroll) t.scrollIntoView();
  }
  document.addEventListener("DOMContentLoaded", () => {
    show(lang);
    document.querySelectorAll("[data-set]").forEach((b) => b.addEventListener("click", () => { try { localStorage.setItem("lang", b.dataset.set); } catch (e) {} show(b.dataset.set, !location.hash); }));
  });
})();
