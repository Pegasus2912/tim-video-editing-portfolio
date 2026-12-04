/* Runs first (not deferred): an empty page is never shown. If the page script did not render within 3 s, say exactly why. */
(function () {
  var errs = [];
  addEventListener("error", function (e) { errs.push((e.message || "error") + (e.filename ? " (" + e.filename.split("/").pop() + ":" + e.lineno + ")" : "")); });
  addEventListener("unhandledrejection", function (e) { errs.push("Promise: " + (e.reason && e.reason.message || e.reason)); });
  document.addEventListener("DOMContentLoaded", function () { setTimeout(check, 3000); });
  function p(box, txt, cls) { var n = document.createElement("p"); n.textContent = txt; if (cls) n.className = cls; box.appendChild(n); }
  function check() {
    var app = document.getElementById("app"); if (!app || !app.querySelector("#boot")) return;
    var s = document.querySelector("script[data-page]"), src = s ? s.getAttribute("src") : "", box = document.createElement("div"); box.className = "todo"; box.setAttribute("role", "alert");
    p(box, "This page could not start. / Diese Seite konnte nicht gestartet werden."); 
    function done() { if (errs.length) p(box, "JavaScript: " + errs.slice(0, 3).join(" | ")); p(box, "Owner: open /deploy-check.html and compare with SETUP.md (section 11).", "muted"); app.replaceChildren(box); }
    if (!src) return done();
    fetch(src, { cache: "no-store" }).then(function (r) { return r.text().then(function (t) { return [r, t]; }); }).then(function (x) {
      var r = x[0], t = x[1], ct = r.headers.get("content-type") || "";
      p(box, "Script " + src + ": HTTP " + r.status + ", " + (ct || "no content type"));
      if (r.status === 404) p(box, "-> The file is missing in the deployment. Upload it to GitHub and redeploy.");
      else if (/^\s*</.test(t)) p(box, "-> The server returned a web page instead of JavaScript.");
      else if (/require\(|module\.exports/.test(t)) p(box, "-> This is a SERVER file (it was uploaded over the browser script). Re-upload the file from the ZIP root, not from api/.");
      done();
    }).catch(function () { p(box, "Script " + src + " could not be loaded (network)."); done(); });
  }
})();
