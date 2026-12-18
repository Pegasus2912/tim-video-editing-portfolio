if (!window.T) window.T = (s) => s;
/* ===== EDIT YOUR CONTENT HERE (everything marked REPLACE) ===== */
const PLACEHOLDER_ID = ""; // empty = project shows "Coming Soon" (no video is ever loaded)
const P = (title, cat, type, dur, src = "", thumb = "") => { const f = /\.(mp4|webm)$/i.test(src); return { title, cat, type, dur, thumb, file: f ? src : "", youtubeId: f ? "" : src }; };
const CONFIG = {
  contact: {
    discord: "Pegasus2912",       // your Discord name (visitors can copy it with one click)
  },
  // SOCIAL MEDIA (platform, handle, link)
  socials: [
    ["TikTok", "@tbvisuals_editing", "https://www.tiktok.com/@tbvisuals_editing", "tiktok"],
    ["TikTok", "@pegasus2912_clips", "https://www.tiktok.com/@pegasus2912_clips", "tiktok"],
    ["TikTok", "@statelightsmp", "https://www.tiktok.com/@statelightsmp", "tiktok"],
    ["YouTube", "@Pegasus2912", "https://www.youtube.com/@Pegasus2912", "youtube"],
    ["Instagram", "@pegasus2912_tim", "https://www.instagram.com/pegasus2912_tim/", "instagram"],
    ["Twitch", "pegasus2912_", "https://www.twitch.tv/pegasus2912_", "twitch"],
    ["X", "@Pegasus29122", "https://x.com/Pegasus29122", "x"],
  ],
  // SERVICES: title, short description (flowing text)
  serviceText: {
    "Long-Form Video Editing": "YouTube videos, vlogs and talking-head videos, gaming and highlight videos: with clean cuts and transitions, sound effects, background music and engaging pacing.",
    "Short-Form Content": "YouTube Shorts and TikTok videos in vertical 9:16 format: with captions and subtitles, engaging cuts, attention-grabbing openings, sound effects and music.",
    "Promo & Brand Videos": "Trailers and teasers, ads for apps, servers and communities, product and service videos and social media clips for brands, always with a clean, on-brand look.",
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
    P("TB Visuals Promo Short #2", "Other", "Short", "0:29", "/tb-visuals-promo-2.mp4", "/tb-visuals-promo-2-poster.jpg"),
    P("Minecraft Server Release Short", "Minecraft", "Short", "0:40", "/minecraft-server-release.mp4", "/minecraft-server-release-poster.jpg"),
    P("Valorant Edit Short", "Valorant", "Short", "0:49", "/valorant-edit.mp4", "/valorant-edit-poster.jpg"),
    P("Minecraft Server Event Short", "Minecraft", "Short", "0:22", "/minecraft-server-event.mp4", "/minecraft-server-event-poster.jpg"),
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
CONFIG.services.forEach(([t], n) => { const r = el("article", "svc-row rv"); r.append(el("span", "num", `${pad2(n + 1)} / ${pad2(CONFIG.services.length)}`), el("h3", null, t), el("p", null, CONFIG.serviceText[t] || "")); $("#services-grid").append(r); });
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
const ICONS = {"discord": "M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z", "tiktok": "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z", "youtube": "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z", "instagram": "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077", "twitch": "M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z", "x": "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"};
const NS = "http://www.w3.org/2000/svg";
const icon = (k) => { const v = document.createElementNS(NS, "svg"); v.setAttribute("viewBox", "0 0 24 24"); v.setAttribute("aria-hidden", "true"); const p = document.createElementNS(NS, "path"); p.setAttribute("d", ICONS[k]); v.append(p); return v; };
const extLink = (cls, [name, handle, url, k], withName) => { const a = el("a", cls); a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.setAttribute("aria-label", `${name} ${handle}`); a.append(icon(k)); if (withName) a.append(el("span", "s-name", name)); a.append(el("span", "s-handle", handle)); return a; };
CONFIG.socials.forEach((x) => $("#socials").append(extLink("soc", x, true)));
{ const li = el("li"), d = el("a", "f-soc"); d.href = "#contact"; d.append(icon("discord"), el("span", null, "Discord")); li.append(d); $("#f-con").append(li); }
CONFIG.socials.forEach((x) => { const li = el("li"); li.append(extLink("f-soc", x, false)); $("#f-con").append(li); });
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
