if (!window.T) window.T = (s) => s;
/* ===== EDIT YOUR CONTENT HERE (everything marked REPLACE) ===== */
const PLACEHOLDER_ID = ""; // empty = project shows "Coming Soon" (no video is ever loaded)
const P = (title, cat, type, dur, src = "", thumb = "") => { const f = /\.(mp4|webm)$/i.test(src); return { title, cat, type, dur, thumb, file: f ? src : "", youtubeId: f ? "" : src }; };
const CONFIG = {
  contact: {
    discord: "Pegasus2912",       // your Discord name (visitors can copy it with one click)
  },
  services: [
    ["Long-Form Video Editing", ["YouTube videos","Gameplay editing","Funny moments","Highlights","Clean cuts and transitions","Sound effects","Background music","Engaging pacing"]],
    ["Short-Form Content", ["YouTube Shorts","TikTok videos","Vertical 9:16 editing","Captions and subtitles","Engaging cuts","Attention-grabbing openings","Sound effects and music"]],
    ["Gaming Video Editing", ["Valorant gameplay","Minecraft gameplay","Gaming highlights","Funny moments","Compilation videos","Entertaining gaming content"]],
  ],
  // VIDEOS, shown in this order. P(title, game, type, duration, source, optionalThumbnail)
  // game: "Valorant" | "Minecraft" | "Other"   type: "Short" (vertical) | "Video" (16:9)
  // source: 11-character YouTube ID, or a video file in the site root such as "/clip.mp4" (then add a poster image such as "/clip-poster.jpg" as 6th argument).
  // Empty source = "Coming Soon". YouTube thumbnails load from i.ytimg.com unless you set your own.
  projects: [
    P("Valorant Montage Short", "Valorant", "Short", "", "7B44hmiakzg"),
    P("Valorant Montage Short", "Valorant", "Short", "", "JgmB7NDMo60"),
    P("Minecraft Server Advertisement Short", "Minecraft", "Short", "", "NKDW2TMC3wQ"),
    P("Minecraft Cheater Caught Short", "Minecraft", "Short", "", "wkA3Ethj0Mo"),
    P("Discord Bot Advertisement Short", "Other", "Short", "0:20", "/discord-bot-ad.mp4", "/discord-bot-ad-poster.jpg"),
    P("Minecraft Trailer (1 Minute)", "Minecraft", "Video", "1:00", "xJP4jjOpkiQ"),
    P("Minecraft Long-Form Video", "Minecraft", "Video", "", "wGCyaZ7YLY0"),
  ],
  // MONTHLY PACKAGES (price in EUR per month). Edit freely: id (unique), name, price, items (list), hot: true = "popular" badge.
  pricesShort: [
    { id: "shorts-starter", name: "Shorts Starter", price: 35, items: ["8 Shorts per month", "Basic cuts", "Simple subtitles", "Basic sound effects"] },
    { id: "shorts-creator", name: "Shorts Creator", price: 140, items: ["16 Shorts per month", "Animated captions", "Sound effects", "Better pacing"], hot: true },
    { id: "shorts-pro", name: "Shorts Pro", price: 390, items: ["30 Shorts per month", "Detailed editing", "Advanced captions", "More effects", "Polished final result"] },
  ],
  pricesLong: [
    { id: "long-starter", name: "Long-Form Starter", price: 45, items: ["2 videos per month (up to 10 min each)", "Clean cuts and transitions", "Sound effects", "Background music"] },
    { id: "long-creator", name: "Long-Form Creator", price: 85, items: ["4 videos per month (up to 10 min each)", "More detailed editing", "Sound effects", "Background music", "Better pacing"], hot: true },
    { id: "long-pro", name: "Long-Form Pro", price: 140, items: ["4 videos per month (up to 20 min each)", "Detailed editing", "Advanced cuts", "Sound effects", "More polished editing"] },
  ],
  why: [
    ["🎯","Focus on Valorant & Minecraft","I know these games, their pacing and what their audiences enjoy."],
    ["🎬","Good long-form editing","Clean cuts, sound design and pacing that holds attention."],
    ["⚡","Engaging, entertaining shorts","Hooks, captions and quick cuts built for Shorts and TikTok."],
    ["💬","Friendly communication","Clear, relaxed and respectful, from first message to delivery."],
    ["🔍","Attention to detail","I review each edit carefully before I send it."],
    ["🌱","Willing to adapt","I keep improving and happily adjust to your style and feedback."],
  ],
  steps: [
    ["✉️","Contact Me","Tell me about your project."],
    ["📁","Send Your Footage","Provide your gameplay recordings and instructions."],
    ["✂️","Editing","I edit your video according to your requirements."],
    ["📦","Delivery","Receive your finished video."],
  ],
};
/* ===== END CONFIG ===== */

const $ = (s) => document.querySelector(s);
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = T(text); return n; }; // textContent only: no HTML injection
const safeUrl = (u) => { try { const x = new URL(u); return x.protocol === "https:" ? x.href : "#"; } catch { return "#"; } };
const goContact = () => { const a = el("a", "btn ghost", "Contact Me"); a.href = "#contact"; return a; };

function list(items) { const ul = el("ul"); items.forEach((i) => ul.append(el("li", null, i))); return ul; }
function orderBtn() { const b = el("a", "btn", "Contact me on Discord"); b.href = "#contact"; return b; } // no online ordering: prices are shown, contact goes through Discord
function priceCard(p) {
  const c = el("article", "card pc" + (p.hot ? " hot" : ""));
  if (p.hot) c.append(el("span", "tag", "POPULAR"));
  c.append(el("h3", null, p.name));
  const pr = el("div", "price", "€" + p.price); pr.append(el("small", null, " / month")); c.append(pr, list(p.items), orderBtn());
  return c;
}
CONFIG.services.forEach(([t, i]) => { const c = el("article", "card rv"); c.append(el("h3", null, t), list(i)); $("#services-grid").append(c); });
/* Pricing toggle */
const PRICES = { short: CONFIG.pricesShort, long: CONFIG.pricesLong }, pg = $("#price-grid"), tg = $("#toggle");
pg.replaceChildren(...PRICES.short.map(priceCard));
tg.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
  const m = b.dataset.m; if (tg.dataset.m === m) return;
  tg.dataset.m = m; tg.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
  pg.classList.add("out"); setTimeout(() => { pg.replaceChildren(...PRICES[m].map(priceCard)); pg.classList.remove("out"); }, 220);
}));
CONFIG.why.forEach(([i, t, d]) => { const c = el("article", "card rv"); c.append(el("div", "ic", i), el("h3", null, t), el("p", null, d)); $("#why-grid").append(c); });
CONFIG.steps.forEach(([i, t, d], n) => { const li = el("li", "rv"); li.append(el("div", "ic", i), el("h3", null, `${n + 1}. ${T(t)}`), el("p", null, d)); $("#steps").append(li); });

/* Portfolio */
const cats = ["All", "Valorant", "Minecraft", "Other"], gal = $("#gallery");
let active = "All";
const match = (p, c) => c === "All" || p.cat === c;
const isYT = (id) => /^[\w-]{11}$/.test(id);
function renderGallery() {
  gal.replaceChildren();
  const list = CONFIG.projects.filter((p) => match(p, active));
  $("#gstat").textContent = T(`Showing ${list.length} project${list.length === 1 ? "" : "s"}: ${active}`);
  list.forEach((p) => {
    const vert = p.type === "Short", ok = !!p.file || isYT(p.youtubeId);
    const card = el("article", "proj " + (vert ? "vert" : "wide")), b = el("button", "thumb");
    b.type = "button"; b.setAttribute("aria-label", (ok ? "Play " : "Coming soon: ") + p.title);
    const src = p.thumb || (isYT(p.youtubeId) ? `https://i.ytimg.com/vi/${p.youtubeId}/hqdefault.jpg` : "");
    const fallback = () => b.classList.add("t-none"); // clean neutral panel, no placeholder words
    if (src) { const im = el("img"); im.alt = ""; im.loading = "lazy"; im.addEventListener("error", () => { im.remove(); fallback(); }, { once: true }); im.src = src; b.append(im); } else fallback();
    b.append(el("span", "badge", vert ? "SHORT" : "VIDEO"));
    if (p.dur) b.append(el("span", "dur", p.dur));
    b.append(el("span", "play", "▶")); b.addEventListener("click", () => openModal(p));
    const body = el("div", "pb"); body.append(el("span", "cat", p.cat + " · " + p.type), el("h3", null, p.title));
    card.append(b, body); gal.append(card);
  });
}
cats.forEach((c) => {
  const b = el("button", "chip", c); b.type = "button"; b.setAttribute("aria-pressed", c === active);
  b.append(el("em", null, String(CONFIG.projects.filter((p) => match(p, c)).length)));
  b.addEventListener("click", () => {
    if (active === c) return; active = c;
    document.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", x === b));
    gal.classList.add("out"); setTimeout(() => { renderGallery(); gal.classList.remove("out"); }, 200);
  });
  $("#filters").append(b);
});
renderGallery();

/* Modal: placeholders show "Coming Soon"; real IDs load a click-to-play YouTube embed */
const modal = $("#modal"); let lastFocus;
const setInert = (on) => ["#main", "#nav", ".foot", "#top-btn"].forEach((s) => { const n = $(s); if (n) on ? n.setAttribute("inert", "") : n.removeAttribute("inert"); });
const soonBox = (t, s) => { const d = el("div", "soon-in"); d.append(el("p", "soon-t", t), el("p", null, s)); return d; };
function openModal(p) {
  lastFocus = document.activeElement; $("#m-title").textContent = p.title;
  const box = $("#m-vid"), yt = isYT(p.youtubeId), vert = p.type === "Short";
  box.classList.toggle("soon", !yt && !p.file); box.classList.toggle("v", vert); $(".m-box").classList.toggle("v", vert);
  if (p.file) {
    const v = el("video"), s = el("source"); v.controls = true; v.playsInline = true; v.preload = "auto"; if (p.thumb) v.poster = p.thumb; v.setAttribute("controlslist", "nodownload");
    s.src = p.file; s.type = "video/mp4"; v.append(s);
    const fail = () => { box.classList.add("soon"); box.replaceChildren(soonBox("Video could not be loaded", "The file " + p.file + " is missing or unreadable. Please try again later.")); console.warn("Video failed to load:", p.file); };
    v.addEventListener("error", fail); s.addEventListener("error", fail); box.replaceChildren(v); v.play().catch(() => {});
  }
  else if (yt) {
    const f = el("iframe"); f.src = `https://www.youtube-nocookie.com/embed/${p.youtubeId}?autoplay=1&rel=0`;
    f.title = p.title; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.referrerPolicy = "strict-origin-when-cross-origin";
    box.replaceChildren(f);
  } else box.replaceChildren(soonBox("Coming Soon", "This project video will be added soon."));
  setInert(true); document.body.classList.add("lock"); modal.hidden = false; $("#m-x").focus();
}
function closeModal() { modal.hidden = true; $("#m-vid").replaceChildren(); setInert(false); document.body.classList.remove("lock"); if (lastFocus) lastFocus.focus(); }
$("#m-x").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => {
  if (modal.hidden) return;
  if (e.key === "Escape") return closeModal();
  if (e.key === "Tab") { const f = [...modal.querySelectorAll("button,iframe")], i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
});

/* Contact: Discord only */
const C = CONFIG.contact, row = $("#contact-row");
const dc = el("button", "btn", "Copy my Discord name"); dc.type = "button"; dc.setAttribute("aria-describedby", "toast");
dc.addEventListener("click", async () => { let m = "Discord username: " + C.discord; try { await navigator.clipboard.writeText(C.discord); m += " (copied to clipboard)"; } catch {} $("#toast").textContent = T(m); });
row.append(dc); $("#c-dc").textContent = C.discord;

/* UI behaviour */
$("#yr").textContent = new Date().getFullYear();
const nav = $("#nav"), topBtn = $("#top-btn"), menu = $("#menu"), burger = $("#burger");
addEventListener("scroll", () => { nav.classList.toggle("s", scrollY > 30); topBtn.classList.toggle("on", scrollY > 600); }, { passive: true });
topBtn.addEventListener("click", () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
menu.addEventListener("click", (e) => { if (e.target.closest("a")) { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });
/* Scroll animations */
document.querySelectorAll("section:not(.hero) :is(h2,.eyebrow,.sub,.note,.filters,.toggle)").forEach((n) => n.classList.add("rv"));
$(".about > div:first-child").classList.add("rv", "l"); $(".about .txt").classList.add("rv", "r"); $(".glass.center").classList.add("rv", "z");
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return; const n = e.target; n.classList.add("in"); io.unobserve(n);
  setTimeout(() => { n.classList.remove("rv", "in", "l", "r", "z", "reveal"); n.style.transitionDelay = ""; }, 1600); // frees hover transitions afterwards
}), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
document.querySelectorAll(".reveal,.rv").forEach((n) => { n.style.transitionDelay = Math.min([...n.parentNode.children].indexOf(n), 5) * 90 + "ms"; io.observe(n); });
const so = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("seen")), { threshold: 0.1 });
document.querySelectorAll(".sec").forEach((s) => so.observe(s));

/* Active nav link, scroll progress, cursor glow */
const links = [...menu.querySelectorAll("a:not(.btn)")];
const ao = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((a) => { const on = a.hash === "#" + e.target.id; a.classList.toggle("act", on); if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); }); }), { rootMargin: "-45% 0px -50% 0px" });
["about", "services", "work", "pricing", "why", "process", "contact"].forEach((id) => ao.observe($("#" + id)));
const root = document.documentElement;
addEventListener("scroll", () => root.style.setProperty("--sp", scrollY / Math.max(1, root.scrollHeight - innerHeight)), { passive: true });
addEventListener("pointermove", (e) => { root.style.setProperty("--gx", e.clientX + "px"); root.style.setProperty("--gy", e.clientY + "px"); }, { passive: true });

/* Footer links */
[["Discord", "#contact"]].forEach(([t, h]) => { const li = el("li"), x = el("a", null, t); x.href = h; li.append(x); $("#f-con").append(li); });

/* Hero particles (skipped for reduced motion; paused off-screen) */
(function () {
  const c = $("#fx"); if (!c || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const x = c.getContext("2d"); if (!x) return; let w, h, ps = [], run = true;
  const init = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight;
    ps = Array.from({ length: w < 700 ? 28 : 60 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.8 + 0.4, v: Math.random() * 0.35 + 0.08, d: Math.random() * 2 - 1, c: Math.random() < 0.5 ? "139,92,246" : "59,130,246", a: Math.random() * 0.6 + 0.2 })); };
  init(); addEventListener("resize", init);
  new IntersectionObserver((e) => { run = e[0].isIntersecting; }).observe(c);
  (function f(t) {
    if (run) { x.clearRect(0, 0, w, h);
      for (const p of ps) { p.y -= p.v; p.x += Math.sin(t / 2000 + p.d * 6) * 0.25; if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
        x.beginPath(); x.fillStyle = `rgba(${p.c},${p.a * (0.6 + 0.4 * Math.sin(t / 900 + p.d * 9))})`; x.arc(p.x, p.y, p.r, 0, 6.3); x.fill(); } }
    requestAnimationFrame(f);
  })(0);
})();

/* Escape closes the mobile menu and returns focus to the burger */
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("open")) { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); burger.focus(); } });

/* Hero illustration: pause/play button (WCAG 2.2.2) and automatic pause while off-screen */
(function () {
  const svg = $("#hero-svg"), b = $("#anim-toggle"); if (!svg || !b) return;
  const set = (p) => { svg.classList.toggle("paused", p); b.setAttribute("aria-pressed", String(p)); b.setAttribute("aria-label", T(p ? "Play animation" : "Pause animation")); b.firstChild.textContent = p ? "▶" : "❚❚"; };
  b.addEventListener("click", () => set(!svg.classList.contains("paused")));
  if ("IntersectionObserver" in window) new IntersectionObserver((e) => svg.classList.toggle("off", !e[0].isIntersecting)).observe(svg);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) b.hidden = true;
})();

/* Language switch and German translation of static text */
(function () {
  const lg = $("#lang"); if (!window.I18N) return;
  lg.textContent = I18N.lang === "de" ? "EN" : "DE"; lg.addEventListener("click", () => I18N.set(I18N.lang === "de" ? "en" : "de")); I18N.apply(document.body);
})();
