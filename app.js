if (!window.T) window.T = (s) => s;
/* ===== EDIT YOUR CONTENT HERE (everything marked REPLACE) ===== */
const PLACEHOLDER_ID = ""; // empty = project shows "Coming Soon" (no video is ever loaded)
const P = (title, cat, type, dur, src = "", thumb = "") => { const f = /\.(mp4|webm)$/i.test(src); return { title, cat, type, dur, thumb, file: f ? src : "", youtubeId: f ? "" : src }; };
const CONFIG = {
  contact: {
    discord: "Pegasus2912",       // your Discord name (visitors can copy it with one click)
  },
  services: [
    ["Long-Form Video Editing", ["YouTube videos","Vlogs and talking-head videos","Gaming and highlight videos","Clean cuts and transitions","Sound effects","Background music","Engaging pacing"]],
    ["Short-Form Content", ["YouTube Shorts","TikTok videos","Vertical 9:16 editing","Captions and subtitles","Engaging cuts","Attention-grabbing openings","Sound effects and music"]],
    ["Promo & Brand Videos", ["Trailers and teasers","Ads for apps, servers and communities","Product and service videos","Social media clips for brands","Clean, on-brand look"]],
  ],
  // VIDEOS, shown in this order. P(title, game, type, duration, source, optionalThumbnail)
  // game: "Valorant" | "Minecraft" | "Other"   type: "Short" (vertical) | "Video" (16:9)
  // source: 11-character YouTube ID, or a video file in the site root such as "/clip.mp4" (then add a poster image such as "/clip-poster.jpg" as 6th argument).
  // Empty source = "Coming Soon". Thumbnails are hosted on this website (folder /thumbs). Nothing is loaded from YouTube until a visitor clicks play.
  projects: [
    P("TB Visuals Promo Short", "Other", "Short", "0:28", "/tb-visuals-promo.mp4", "/tb-visuals-promo-poster.jpg"),
    P("Valorant Montage Short", "Valorant", "Short", "", "7B44hmiakzg", "/thumbs/7B44hmiakzg.webp"),
    P("Valorant Montage Short", "Valorant", "Short", "", "JgmB7NDMo60", "/thumbs/JgmB7NDMo60.webp"),
    P("Minecraft Server Advertisement Short", "Minecraft", "Short", "", "NKDW2TMC3wQ", "/thumbs/NKDW2TMC3wQ.webp"),
    P("Minecraft Cheater Caught Short", "Minecraft", "Short", "", "wkA3Ethj0Mo", "/thumbs/wkA3Ethj0Mo.webp"),
    P("Discord Bot Advertisement Short", "Other", "Short", "0:20", "/discord-bot-ad.mp4", "/discord-bot-ad-poster.jpg"),
    P("Minecraft Long-Form Video", "Minecraft", "Video", "", "wGCyaZ7YLY0", "/thumbs/wGCyaZ7YLY0.webp"),
    P("Minecraft Trailer (1 Minute)", "Minecraft", "Video", "1:00", "xJP4jjOpkiQ", "/thumbs/xJP4jjOpkiQ.webp"),
  ],
  // MONTHLY PACKAGES (internal pricing basis in EUR per month; extra hours €65). Small business (§ 19 UStG): no VAT charged, see note under the cards. Each package covers Short-Form AND Long-Form editing.
  // id (unique), name, price, items (list); hot: true = highlighted "Recommended" package.
  packages: [
    { id: "starter", name: "Starter", price: 990, items: ["15 hours of editing & project work per month", "For creators and businesses getting started with regular content", "Short-form and long-form editing", "1 revision round per video", "Monthly overview of working hours"] },
    { id: "creator", name: "Creator", price: 1790, items: ["30 hours of editing & project work per month", "For active creators and brands", "Short-form and long-form editing", "Advanced editing, effects and transitions", "2 revision rounds per video", "Monthly overview of working hours"], hot: true },
    { id: "pro", name: "Pro", price: 2390, items: ["40 hours of editing & project work per month", "No fixed number of videos", "Short-form and long-form editing", "Individual editing styles", "Priority handling", "2 revision rounds per video", "Monthly overview of working hours"] },
  ],
  why: [
    ["🎯","Experience across formats","Gaming, creator and promo content: I adapt the pacing to your audience."],
    ["🎬","Good long-form editing","Clean cuts, sound design and pacing that holds attention."],
    ["⚡","Engaging, entertaining shorts","Hooks, captions and quick cuts built for Shorts and TikTok."],
    ["💬","Friendly communication","Clear, relaxed and respectful, from first message to delivery."],
    ["🔍","Attention to detail","I review each edit carefully before I send it."],
    ["🌱","Willing to adapt","I keep improving and happily adjust to your style and feedback."],
  ],
  steps: [
    ["✉️","Contact Me","Tell me about your project."],
    ["📁","Send Your Footage","Provide your recordings and instructions."],
    ["✂️","Editing","I edit your video according to your requirements."],
    ["📦","Delivery","Receive your finished video."],
  ],
};
/* ===== END CONFIG ===== */

const $ = (s) => document.querySelector(s);
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = T(text); return n; }; // textContent only: no HTML injection
const DE = !!(window.I18N && I18N.lang === "de");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pad2 = (n) => String(n).padStart(2, "0");

/* Rich text with italic accents (built from nodes, both languages) */
const rich = (node, parts) => node.replaceChildren(...parts.map(([t, em]) => { if (!em) return document.createTextNode(t); const e = document.createElement("em"); e.textContent = t; return e; }));
rich($("#statement"), DE
  ? [["Ich mache aus deinem Rohmaterial "], ["packende Videos", 1], [" und Shorts, bei denen man "], ["nicht weiterscrollt.", 1]]
  : [["I turn your footage into "], ["engaging videos", 1], [" and Shorts that people "], ["don’t scroll past.", 1]]);
rich($("#contact-h"), DE ? [["Lass uns etwas "], ["Großes schaffen.", 1]] : [["Let’s create "], ["something great.", 1]]);

/* Marquee (decorative, duplicated once for a seamless loop) */
const MQ = ["Long-Form", "Shorts", "TikTok", "Trailers", "Promo Videos", "Captions", "Sound Design", "Pacing"];
const mq = $("#mq"); [0, 1].forEach(() => MQ.forEach((w) => mq.append(el("span", null, w))));

/* Price cards */
function list(items) { const ul = el("ul"); items.forEach((i) => ul.append(el("li", null, i))); return ul; }
function priceCard(p) {
  const c = el("article", "pc rv" + (p.hot ? " hot" : ""));
  if (p.hot) c.append(el("span", "tag", "RECOMMENDED"));
  c.append(el("h3", null, p.name));
  const pr = el("div", "price");
  pr.textContent = DE ? p.price.toLocaleString("de-DE") + " €" : "€" + p.price.toLocaleString("en-US"); pr.append(el("small", null, " / month")); // German: 1.790 € / Monat, English: €1,790 / month
  const b = el("a", "btn", "Contact me on Discord"); b.href = "#contact";
  c.append(pr, list(p.items), b);
  return c;
}
$("#price-grid").replaceChildren(...CONFIG.packages.map(priceCard));

/* Services, why, process */
CONFIG.services.forEach(([t, i], n) => { const r = el("article", "svc-row rv"); r.append(el("span", "num", `${pad2(n + 1)} / ${pad2(CONFIG.services.length)}`), el("h3", null, t), list(i)); $("#services-grid").append(r); });
CONFIG.why.forEach(([, t, d], n) => { const c = el("article", "rv"); c.append(el("span", "n", pad2(n + 1)), el("h3", null, t), el("p", null, d)); $("#why-grid").append(c); });
CONFIG.steps.forEach(([, t, d], n) => { const li = el("li", "rv"); li.append(el("span", "tcode", `00:0${n}:00 · ${T("Step")} ${n + 1}`), el("h3", null, t), el("p", null, d)); $("#steps").append(li); });

/* Portfolio */
const cats = ["All", "Valorant", "Minecraft", "Other"], gal = $("#gallery");
let active = "All";
const match = (p, c) => c === "All" || p.cat === c;
const isYT = (id) => /^[\w-]{11}$/.test(id);
function renderGallery() {
  gal.replaceChildren();
  const items = CONFIG.projects.filter((p) => match(p, active));
  $("#gstat").textContent = T(`Showing ${items.length} project${items.length === 1 ? "" : "s"}: ${active}`);
  let firstWide = true;
  items.forEach((p) => {
    const vert = p.type === "Short", ok = !!p.file || isYT(p.youtubeId);
    const card = el("article", "proj " + (vert ? "vert" : "wide")), b = el("button", "thumb");
    card.dataset.c = p.cat;
    b.type = "button"; b.setAttribute("aria-label", T((ok ? "Play " : "Coming soon: ") + p.title));
    if (p.thumb) { const im = el("img"); im.alt = ""; im.loading = "lazy"; im.decoding = "async"; im.addEventListener("error", () => { im.remove(); b.classList.add("t-none"); }, { once: true }); im.src = p.thumb; b.append(im); } else b.classList.add("t-none"); // local thumbnails only: nothing is loaded from YouTube before a click
    b.append(el("span", "badge", vert ? "SHORT" : "VIDEO"));
    if (p.dur) b.append(el("span", "dur", p.dur));
    b.append(el("span", "play")); b.addEventListener("click", () => openModal(p));
    const body = el("div", "pb"); body.append(el("span", "cat", p.cat + " · " + p.type), el("h3", null, p.title));
    if (!vert && firstWide) { card.classList.add("row-start"); firstWide = false; } // long-form videos start on their own row, side by side
    card.append(b, body); gal.append(card);
  });
}
cats.forEach((c) => {
  const b = el("button", "chip", c); b.type = "button"; b.setAttribute("aria-pressed", c === active);
  b.append(el("em", null, pad2(CONFIG.projects.filter((p) => match(p, c)).length)));
  b.addEventListener("click", () => {
    if (active === c) return; active = c;
    document.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", x === b));
    if (reduced) return renderGallery();
    gal.classList.add("out"); setTimeout(() => { renderGallery(); gal.classList.remove("out"); }, 180);
  });
  $("#filters").append(b);
});
renderGallery();
$("#reel-play").addEventListener("click", () => openModal(CONFIG.projects[0]));

/* Video modal: self-hosted MP4, or YouTube (youtube-nocookie) only after a click */
const modal = $("#modal"); let lastFocus;
const setInert = (on) => ["#main", "#nav", ".foot"].forEach((s) => { const n = $(s); if (n) on ? n.setAttribute("inert", "") : n.removeAttribute("inert"); });
const soonBox = (t, s) => { const d = el("div", "soon-in"); d.append(el("p", "soon-t", t), el("p", null, s)); return d; };
function openModal(p) {
  lastFocus = document.activeElement; $("#m-title").textContent = T(p.title);
  const box = $("#m-vid"), yt = isYT(p.youtubeId), vert = p.type === "Short";
  box.classList.toggle("soon", !yt && !p.file); box.classList.toggle("v", vert); $(".m-box").classList.toggle("v", vert);
  if (p.file) {
    const v = el("video"), s = el("source"); v.controls = true; v.playsInline = true; v.preload = "auto"; if (p.thumb) v.poster = p.thumb; v.setAttribute("controlslist", "nodownload");
    s.src = p.file; s.type = "video/mp4"; v.append(s);
    const fail = () => { box.classList.add("soon"); box.replaceChildren(soonBox("Video could not be loaded", "The file " + p.file + " is missing or unreadable. Please try again later.")); };
    v.addEventListener("error", fail); s.addEventListener("error", fail); box.replaceChildren(v); v.play().catch(() => {});
  } else if (yt) {
    const f = el("iframe"); f.src = `https://www.youtube-nocookie.com/embed/${p.youtubeId}?autoplay=1&rel=0`;
    f.title = T(p.title); f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.referrerPolicy = "strict-origin-when-cross-origin";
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
  if (e.key === "Tab") { const f = [...modal.querySelectorAll("button,iframe,video")], i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
});

/* Contact: Discord only */
const C = CONFIG.contact;
const dc = el("button", "btn", "Copy my Discord name"); dc.type = "button"; dc.setAttribute("aria-describedby", "toast");
dc.addEventListener("click", async () => { let m = "Discord username: " + C.discord; try { await navigator.clipboard.writeText(C.discord); m += " (copied to clipboard)"; } catch {} $("#toast").textContent = T(m); });
$("#contact-row").append(dc); $("#c-dc").textContent = C.discord;
[["Discord", "#contact"]].forEach(([t, h]) => { const li = el("li"), x = el("a", null, t); x.href = h; li.append(x); $("#f-con").append(li); });
$("#yr").textContent = new Date().getFullYear();

/* Navigation: solid background after the hero top (observer instead of a scroll listener) */
const nav = $("#nav"), menu = $("#menu"), burger = $("#burger");
const sentinel = el("div"); sentinel.style.cssText = "position:absolute;top:0;height:40px;width:1px"; $("#top").prepend(sentinel);
new IntersectionObserver(([e]) => nav.classList.toggle("s", !e.isIntersecting)).observe(sentinel);
const setMenu = (o) => { menu.classList.toggle("open", o); nav.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); };
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); burger.focus(); } });
const links = [...menu.querySelectorAll("a:not(.btn)")];
const ao = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((a) => { const on = a.hash === "#" + e.target.id; a.classList.toggle("act", on); on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); }); }), { rootMargin: "-45% 0px -50% 0px" });
["about", "services", "work", "pricing", "why", "process", "contact"].forEach((id) => ao.observe($("#" + id)));

/* Reveal on scroll (opacity/transform only, each element animates once) */
const heads = document.querySelectorAll(".sh, .sec-head, .statement, .about-grid, .filters, .price-note, .terms, .proc-head, .contact .wrap > *:not(.sh)");
heads.forEach((n) => n.classList.add("rv"));
if (!reduced && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; const n = e.target; n.classList.add("in"); io.unobserve(n);
    setTimeout(() => { n.classList.remove("rv", "in"); n.style.transitionDelay = ""; }, 1200);
  }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".rv").forEach((n) => { const sib = [...n.parentNode.children].filter((x) => x.classList.contains("rv")); n.style.transitionDelay = Math.min(sib.indexOf(n), 4) * 70 + "ms"; io.observe(n); });
  const so = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("on", e.isIntersecting || e.boundingClientRect.top < 0)), { rootMargin: "0px 0px -40% 0px" });
  document.querySelectorAll("#steps li").forEach((li) => so.observe(li));
} else { document.querySelectorAll(".rv").forEach((n) => n.classList.remove("rv")); document.querySelectorAll("#steps li").forEach((li) => li.classList.add("on")); }

/* Language switch and German translation of static text */
(function () {
  const lg = $("#lang"); if (!window.I18N) return;
  lg.addEventListener("click", () => I18N.set(I18N.lang === "de" ? "en" : "de")); I18N.apply(document.body);
})();
