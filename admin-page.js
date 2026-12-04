const $ = (s) => document.querySelector(s), app = $("#app");
const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = T(x); return n; };
const post = async (url, body) => {
  let r; try { r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); } catch (e) { console.error("Network error:", url, e); return { r: { ok: false, status: 0 }, d: { error: "Network error. Please check your connection and try again." } }; }
  const text = await r.text(); let j = null; try { j = JSON.parse(text); } catch {}
  if (!j || typeof j !== "object") { console.error("Non-JSON answer from", url, "HTTP", r.status, text.slice(0, 160), "-> open /deploy-check.html"); j = { error: r.status === 404 ? "The service is not available on this server (API not found). Open /deploy-check.html." : "The server is not responding correctly. Please try again later." }; }
  return { r, d: j };
};
const input = (label, type, name) => { const w = el("label", "o-f"), i = el("input"); i.type = type; i.name = name; i.required = true; i.autocomplete = type === "password" ? "current-password" : "off"; w.append(el("span", null, label), i); return w; };
const form = (fields, btn, onSubmit, msg) => { const f = el("form", "o-form"), m = el("p", "muted", msg || ""); m.setAttribute("role", "status"); f.append(...fields, el("button", "btn", btn), m); f.addEventListener("submit", async (e) => { e.preventDefault(); m.textContent = ""; const err = await onSubmit(f); if (err) m.textContent = T(err); }); return f; };
const view = (...n) => { app.replaceChildren(el("p", "eyebrow", "Pegasus2912 Admin"), ...n); };
const LBL = { pending_payment: "Awaiting Payment", paid: "Paid", confirmed: "Confirmed", in_progress: "In Progress", waiting_for_customer: "Waiting for Customer Response", completed: "Completed", cancelled: "Cancelled" };

function login(msg) { view(el("h2", null, "Sign in"), form([input("Email", "email", "email"), input("Password", "password", "password")], "Continue", async (f) => {
  const { r, d } = await post("/api/admin-auth", { action: "login", email: f.elements.namedItem("email").value, password: f.elements.namedItem("password").value });
  if (!r.ok) return d.error || "Sign-in failed."; return d.stage === "mfa" ? mfa(d.factorId) : enroll(); }, msg), firstTime()); }
function firstTime() { const h = el("details", "muted"); h.append(el("summary", null, "First time here?"), el("p", null, "1. In Supabase open Authentication > Users > Add user and create Info@statelight.de with a strong password (tick Auto Confirm User)."), el("p", null, "2. In the Supabase SQL Editor run: insert into public.admins (user_id) select id from auth.users where email = 'Info@statelight.de';"), el("p", null, "3. Sign in here. The first time you set up an authenticator app (Google Authenticator, Microsoft Authenticator or Authy): tap the link or type the key, then enter the 6-digit code.")); return h; }
async function enroll() { const { r, d } = await post("/api/admin-auth", { action: "enroll" }); if (!r.ok) return login(d.error || "Setup failed.");
  view(el("h2", null, "Set up two-factor authentication"), el("p", "muted", "Add this secret as a TOTP account in your authenticator app, then enter the 6-digit code:"), el("code", null, d.secret), (() => { const a = el("a", "btn ghost sm", "Open in authenticator app"); if (typeof d.uri === "string" && d.uri.startsWith("otpauth://")) a.href = d.uri; else a.hidden = true; return a; })(), mfaForm(d.factorId)); }
const mfaForm = (id) => form([input("6-digit code", "text", "code")], "Verify", async (f) => { const { r, d } = await post("/api/admin-auth", { action: "mfa", factorId: id, code: f.elements.namedItem("code").value.trim() }); if (!r.ok) return d.error || "Invalid code."; dash(); });
function mfa(id) { view(el("h2", null, "Two-factor code"), mfaForm(id)); }

const api = async (body) => { const { r, d } = await post("/api/admin", body); if (r.status === 401) { login("Session expired. Please sign in again."); return null; } return r.ok ? d : (alert(T(d.error || "Error")), null); };
let tab = "overview", search = "";
function dash() {
  const bar = el("div", "row"); ["overview", "orders", "messages", "customers", "prices", "portfolio", "content", "system"].forEach((t) => { const b = el("button", "chip", t[0].toUpperCase() + t.slice(1)); b.type = "button"; b.setAttribute("aria-pressed", t === tab); b.addEventListener("click", () => { tab = t; dash(); }); bar.append(b); });
  const out = el("button", "btn ghost sm", "Sign out"); out.type = "button"; out.addEventListener("click", async () => { await post("/api/admin-auth", { action: "logout" }); login(); }); bar.append(out);
  const box = el("div"); view(el("h2", null, "Dashboard"), bar, box);
  ({ overview, customers, prices: pricesEd, portfolio: portfolioEd, content: contentEd, system: systemTab }[tab] || ((b) => orders(b, tab === "messages")))(box);
}
async function overview(box) {
  const d = await api({ action: "overview" }); if (!d) return; const g = el("div", "cards3");
  [["Total orders", d.total], ["New orders (7 days)", d.newOrders], ["Paid orders", d.paid], ["In progress", d.counts.in_progress || 0], ["Completed", d.counts.completed || 0], ["Cancelled", d.counts.cancelled || 0], ["Awaiting Payment", d.counts.pending_payment || 0], ["Unread messages", d.unread]].forEach(([k, v]) => { const c = el("div", "card"); c.append(el("small", "muted", k), el("div", "price", String(v))); g.append(c); });
  const l = el("ul", "list"); d.recent.forEach((o) => l.append(el("li", null, `${o.order_number} · ${o.customer_name} · ${LBL[o.status]} · ${new Date(o.created_at).toLocaleString()}`)));
  const m = el("ul", "list"); if (!d.recentMessages.length) m.append(el("li", null, "No messages yet.")); d.recentMessages.forEach((x) => { const li = el("li"); li.textContent = `${x.order_number} · ${x.sender === "admin" ? T("You") : T("Customer")} · ${x.body} · ${new Date(x.created_at).toLocaleString()}`; m.append(li); });
  box.append(g, el("h3", null, "Recent activity"), l, el("h3", null, "Recent messages"), m);
}
async function orders(box, onlyUnread) { const d = await api({ action: "orders" }); if (!d) return;
  const s = el("input"); s.type = "search"; s.placeholder = T("Search customer name or email"); s.value = search; s.setAttribute("aria-label", T("Search customers")); const t = el("div", "tbl"); box.append(s, t);
  const draw = () => { search = s.value.toLowerCase(); t.replaceChildren(); d.orders.filter((o) => (!onlyUnread || o.unread) && (o.customer_name + o.customer_email).toLowerCase().includes(search)).forEach((o) => { const b = el("button", "o-choice"); b.type = "button"; b.append(el("strong", null, `${o.order_number} · ${o.customer_name}`), el("span", null, `€${o.amount_cents / 100}`), el("small", null, `${o.customer_email} · ${o.package_name} · ${LBL[o.status]} · ${o.payment_status}${o.unread ? " · " + o.unread + " unread" : ""}`)); b.addEventListener("click", () => detail(o.id)); t.append(b); }); };
  s.addEventListener("input", draw); draw(); }
async function detail(id) { const d = await api({ action: "order", id }); if (!d) return; const o = d.order;
  const back = el("button", "btn ghost sm", "← Back"); back.type = "button"; back.addEventListener("click", dash);
  const dl = el("dl", "o-sum"); [["Order", o.order_number], ["Customer", `${o.customer_name} <${o.customer_email}>`], ["Package", `${o.package_name} (€${o.amount_cents / 100})`], ["Payment", o.payment_status], ["Ordered", new Date(o.created_at).toLocaleString()], ["Video type", o.video_type], ["Length", o.video_length], ["Game", o.game], ["Subtitles", o.subtitles], ["Preferences", o.preferences || "–"], ["Instructions", o.notes]].forEach(([k, v]) => { const r = el("div"); r.append(el("dt", null, k), el("dd", null, v)); dl.append(r); });
  const refs = el("dd"); (o.reference_links || []).forEach((u) => { if (u.startsWith("https://")) { const a = el("a", null, u); a.href = u; a.target = "_blank"; a.rel = "noopener noreferrer nofollow"; refs.append(a, el("br")); } }); if (!refs.childNodes.length) refs.textContent = "–"; const rr = el("div"); rr.append(el("dt", null, "References"), refs); dl.append(rr);
  const sel = el("select"); Object.entries(LBL).forEach(([k, v]) => { const op = el("option", null, v); op.value = k; sel.append(op); }); sel.value = o.status;
  const sv = el("button", "btn sm", "Save status"); sv.type = "button"; sv.addEventListener("click", async () => { if (await api({ action: "setStatus", id, status: sel.value })) detail(id); });
  const th = el("div", "thread"); d.messages.forEach((m) => { const b = el("div", "msg " + m.sender); b.append(el("small", null, (m.sender === "admin" ? "You" : o.customer_name) + " · " + new Date(m.created_at).toLocaleString()), el("p", null, m.body)); th.append(b); });
  const ta = el("textarea"); ta.rows = 4; ta.maxLength = 4000; ta.required = true; ta.setAttribute("aria-label", T("Reply"));
  const rf = el("form", "o-form"); rf.append(ta, el("button", "btn", "Send reply")); rf.addEventListener("submit", async (e) => { e.preventDefault(); if (ta.value.trim() && await api({ action: "reply", id, body: ta.value })) detail(id); });
  const sr = el("div", "row"); sr.append(sel, sv); view(back, el("h2", null, o.order_number), dl, sr, el("h3", null, "Conversation"), th, rf); }
/* ---- customers ---- */
async function customers(box) {
  const d = await api({ action: "customers" }); if (!d) return; if (!d.customers.length) box.append(el("p", "muted", "No registered customers yet."));
  d.customers.forEach((c) => { const b = el("button", "o-choice"); b.type = "button"; b.append(el("strong", null, c.name || c.email), el("span", null, c.orders + " orders"), el("small", null, `${c.email} · ${c.status} · registered ${new Date(c.created_at).toLocaleDateString()}`));
    b.addEventListener("click", async () => { const o = await api({ action: "customerOrders", id: c.id }); if (!o) return; const back = el("button", "btn ghost sm", "← Back"); back.type = "button"; back.addEventListener("click", dash); const l = el("div", "tbl");
      o.orders.forEach((x) => { const ob = el("button", "o-choice"); ob.type = "button"; ob.append(el("strong", null, `${x.order_number} · ${x.package_name}`), el("span", null, "€" + x.amount_cents / 100), el("small", null, `${LBL[x.status]} · ${x.payment_status} · ${new Date(x.created_at).toLocaleDateString()}`)); ob.addEventListener("click", () => detail(x.id)); l.append(ob); });
      view(back, el("h2", null, c.name || c.email), el("p", "muted", `${c.email} · account ${c.status}`), el("h3", null, "Order history"), l); }); box.append(b); });
}
/* ---- content editors (prices, portfolio, about, contact) ---- */
function mediaField(k, l, kind, r) {
  const w = el("div", "o-f media"), inp = el("input"), file = el("input"), pv = el("div", "pv"), msg = el("small", "muted"), row = el("div", "row"), up = el("button", "btn ghost sm", "Upload"), clr = el("button", "btn ghost sm", "Clear");
  inp.type = "text"; inp.value = r[k] ?? ""; file.type = "file"; file.accept = kind === "video" ? "video/mp4,video/webm" : "image/jpeg,image/png,image/webp"; up.type = clr.type = "button"; let chosen = null;
  const show = (src) => { pv.replaceChildren(); if (!src || !(/^blob:/.test(src) || /\/storage\/v1\/object\/public\/media\//.test(src) || /^\/?[\w.-]+\.(mp4|webm|jpe?g|png|webp)$/i.test(src))) return; const x = el(kind === "video" ? "video" : "img"); x.src = /^(https:|blob:)/.test(src) ? src : "/" + src.replace(/^\//, ""); if (kind === "video") { x.controls = true; x.preload = "metadata"; x.muted = true; x.playsInline = true; } else x.alt = ""; pv.append(x); };
  inp.addEventListener("input", () => { r[k] = inp.value; show(inp.value); }); show(inp.value);
  file.addEventListener("change", () => { chosen = file.files[0] || null; if (chosen) show(URL.createObjectURL(chosen)); }); // local preview before anything is uploaded
  up.addEventListener("click", async () => {
    if (!chosen) { msg.textContent = T("Choose a file first."); return; }
    const g = await api({ action: "uploadUrl", kind, contentType: chosen.type, size: chosen.size }); if (!g) return;
    const fd = new FormData(); fd.append("cacheControl", "3600"); fd.append("", chosen);
    let ok = false; try { ok = (await fetch(g.signedUrl, { method: "PUT", headers: { "x-upsert": "false" }, body: fd })).ok; } catch {}
    if (!ok) { msg.textContent = T("Upload failed."); return; } inp.value = r[k] = g.url; show(g.url); msg.textContent = T("Uploaded. Don't forget to save changes.");
  });
  clr.addEventListener("click", () => { inp.value = r[k] = ""; chosen = null; file.value = ""; show(""); });
  row.append(up, clr); w.append(el("span", null, l), inp, file, pv, row, msg); return w;
}
const afield = (k, l, t, o, r) => { if (t === "media") return mediaField(k, l, o, r); const w = el("label", "o-f"); w.append(el("span", null, l)); let i;
  if (t === "select") { i = el("select"); o.forEach((x) => { const op = el("option", null, x); op.value = x; i.append(op); }); }
  else if (t === "lines" || t === "area") { i = el("textarea"); i.rows = t === "area" ? 9 : 4; }
  else { i = el("input"); i.type = t === "check" ? "checkbox" : t === "number" ? "number" : "text"; if (t === "number") i.step = "0.01"; }
  if (t === "check") i.checked = !!r[k]; else i.value = r[k] ?? "";
  const up = () => { r[k] = t === "check" ? i.checked : i.value; }; i.addEventListener("input", up); i.addEventListener("change", up); w.append(i); return w; };
const SAVED = "Saved. The public website updates within about 10 seconds.";
async function editor(box, key, S, blank, toUI, fromUI) {
  const g = await api({ action: "contentGet", key }); if (!g) return; const rows = g.value.map(toUI), list = el("div", "tbl");
  const draw = () => { list.replaceChildren(); rows.forEach((r, i) => { const c = el("div", "card ed"), bar = el("div", "row");
    [["↑", -1], ["↓", 1], ["Delete", 0]].forEach(([l, s]) => { const b = el("button", "btn ghost sm", l); b.type = "button"; b.addEventListener("click", () => { if (!s) { if (!confirm(T("Delete this entry?"))) return; rows.splice(i, 1); } else { const j = i + s; if (j < 0 || j >= rows.length) return; [rows[i], rows[j]] = [rows[j], rows[i]]; } draw(); }); bar.append(b); });
    c.append(...S.map(([k, l, t, o]) => afield(k, l, t, o, r)), bar); list.append(c); }); };
  const add = el("button", "btn ghost", "+ Add"), sv = el("button", "btn", "Save changes"), r2 = el("div", "row"); add.type = sv.type = "button";
  add.addEventListener("click", () => { rows.push(blank()); draw(); }); sv.addEventListener("click", async () => { if (await api({ action: "contentSet", key, value: rows.map(fromUI) })) alert(T(SAVED)); });
  r2.append(add, sv); box.append(list, r2); draw();
}
async function objEditor(box, key, S, toUI, fromUI) {
  const g = await api({ action: "contentGet", key }); if (!g) return; const r = toUI(g.value), f = el("div", "o-form"), sv = el("button", "btn", "Save changes"); sv.type = "button";
  sv.addEventListener("click", async () => { if (await api({ action: "contentSet", key, value: fromUI(r) })) alert(T(SAVED)); }); f.append(...S.map(([k, l, t, o]) => afield(k, l, t, o, r)), sv); box.append(f);
}
const lines = (s) => String(s || "").split("\n").map((x) => x.trim()).filter(Boolean);
function pricesEd(box) { box.append(el("p", "muted", "Prices are charged exactly as saved here (server-side). Disable a package to hide it.")); editor(box, "packages", [["name", "Name", "text"], ["name_de", "Name (German)", "text"], ["price", "Price (EUR)", "number"], ["service", "Service", "select", ["short", "long"]], ["items", "Included items (one per line)", "lines"], ["items_de", "Included items, German (one per line)", "lines"], ["hot", "Highlight as popular", "check"], ["active", "Active (visible and orderable)", "check"], ["id", "ID (lowercase letters, digits, dashes; keep for existing packages)", "text"]],
  () => ({ id: "pkg-" + Date.now().toString(36), name: "", name_de: "", items_de: "", price: 10, service: "short", items: "", hot: false, active: true }), (p) => ({ ...p, items: p.items.join("\n"), items_de: (p.items_de || []).join("\n"), name_de: p.name_de || "" }), (p) => ({ id: p.id.trim(), service: p.service, name: p.name, name_de: p.name_de || "", price: Number(p.price), items: lines(p.items), items_de: lines(p.items_de), hot: !!p.hot, active: !!p.active })); }
const parseSrc = (s) => { s = (s || "").trim(); const m = s.match(/(?:youtu\.be\/|shorts\/|[?&]v=|embed\/)([\w-]{11})/) || (/^[\w-]{11}$/.test(s) ? [0, s] : null); return m ? { youtubeId: m[1], file: "" } : (/^\/?videos\//.test(s) || /\/storage\/v1\/object\/public\/media\/videos\//.test(s)) ? { youtubeId: "", file: s } : { youtubeId: "", file: "" }; };
function portfolioEd(box) {
  box.append(el("p", "muted", "Entries appear in this order on the website. Video: YouTube link/ID or upload a file (MP4/WebM, max. 50 MB). Thumbnail: upload JPG/PNG/WebP (max. 5 MB). Choose a file to preview it, then upload."));
  const cl = el("button", "btn ghost sm", "Delete unused files"); cl.type = "button"; cl.addEventListener("click", async () => { if (!confirm(T("Delete uploaded files that no saved portfolio entry uses? Save your changes first."))) return; const r = await api({ action: "mediaCleanup" }); if (r) alert(T("Deleted files: " + r.deleted)); }); box.append(cl);
  editor(box, "projects", [["title", "Title", "text"], ["title_de", "Title (German, optional)", "text"], ["cat", "Category", "select", ["Valorant", "Minecraft", "Other"]], ["type", "Format", "select", ["Short", "Video"]], ["dur", "Duration (optional, e.g. 0:45)", "text"], ["src", "Video (YouTube link/ID, or upload)", "media", "video"], ["thumb", "Thumbnail (optional)", "media", "thumb"]],
    () => ({ title: "", title_de: "", cat: "Valorant", type: "Short", dur: "", src: "", thumb: "" }), (p) => ({ ...p, title_de: p.title_de || "", src: p.youtubeId || p.file }), (p) => ({ title: p.title, title_de: p.title_de || "", cat: p.cat, type: p.type, dur: p.dur || "", thumb: p.thumb || "", ...parseSrc(p.src) }));
}
function contentEd(box) {
  const a = el("div"), c = el("div"); box.append(el("h3", null, "About section"), a, el("h3", null, "Contact information"), c);
  objEditor(a, "about", [["heading", "Heading", "text"], ["heading_de", "Heading (German)", "text"], ["paragraphs", "Text (separate paragraphs with a blank line)", "area"], ["paragraphs_de", "Text, German (blank line between paragraphs)", "area"], ["name", "Name", "text"], ["age", "Age", "text"], ["since", "Editing since", "text"], ["languages", "Languages", "text"], ["languages_de", "Languages (German)", "text"]],
    (v) => ({ heading: v.heading, heading_de: v.heading_de || "", paragraphs: v.paragraphs.join("\\n\\n"), paragraphs_de: (v.paragraphs_de || []).join("\\n\\n"), ...v.facts, languages_de: v.facts.languages_de || "" }),
    (r) => ({ heading: r.heading, heading_de: r.heading_de || "", paragraphs: pars(r.paragraphs), paragraphs_de: pars(r.paragraphs_de), facts: { name: r.name, age: r.age, since: r.since, languages: r.languages, languages_de: r.languages_de || "" } }));
  objEditor(c, "contact", [["email", "Email address (shown on the website)", "text"], ["discord", "Discord username", "text"], ["youtube", "YouTube URL (https://, optional)", "text"], ["tiktok", "TikTok URL (https://, optional)", "text"]], (v) => v, (r) => ({ email: r.email, discord: r.discord, youtube: r.youtube || "", tiktok: r.tiktok || "" }));
}
const pars = (s) => String(s || "").split(/\\n\\s*\\n/).map((x) => x.trim()).filter(Boolean);
const lg = $("#lang"); lg.textContent = I18N.lang === "de" ? "EN" : "DE"; lg.addEventListener("click", () => I18N.set(I18N.lang === "de" ? "en" : "de"));
/* ---- system check: what is configured, what is missing, what to do ---- */
const FIX = [
  [/^SUPABASE_URL/, "Set SUPABASE_URL in Vercel to your Project URL (https://xxxx.supabase.co) and redeploy.", "Setze SUPABASE_URL in Vercel auf deine Project URL (https://xxxx.supabase.co) und deploye neu."],
  [/^SUPABASE_ANON_KEY_REJECTED/, "Supabase rejects the public key. Copy the anon / publishable key of THIS project into SUPABASE_ANON_KEY.", "Supabase lehnt den öffentlichen Schlüssel ab. Kopiere den anon-/publishable-Key DIESES Projekts in SUPABASE_ANON_KEY."],
  [/^SUPABASE_ANON_KEY|^SERVICE_KEY|^SUPABASE_SERVICE/, "Check SUPABASE_ANON_KEY (public: anon or sb_publishable_…) and SUPABASE_SERVICE_ROLE_KEY (secret: service_role or sb_secret_…). They must be two different keys of the same project.", "Prüfe SUPABASE_ANON_KEY (öffentlich: anon oder sb_publishable_…) und SUPABASE_SERVICE_ROLE_KEY (geheim: service_role oder sb_secret_…). Es müssen zwei verschiedene Schlüssel desselben Projekts sein."],
  [/^SUPABASE_UNREACHABLE|^SUPABASE_AUTH_ERROR/, "Supabase cannot be reached from the server. Check SUPABASE_URL and that the project is not paused.", "Supabase ist vom Server nicht erreichbar. Prüfe SUPABASE_URL und ob das Projekt pausiert ist."],
  [/^SITE_URL_DIFFERS/, "SITE_URL must be exactly the address you use (e.g. https://pegasus2912-portfolio.vercel.app).", "SITE_URL muss genau die Adresse sein, die du benutzt (z. B. https://pegasus2912-portfolio.vercel.app)."],
  [/^SITE_URL/, "Set SITE_URL to your website address, https://…, without a trailing slash.", "Setze SITE_URL auf deine Website-Adresse, https://…, ohne Schrägstrich am Ende."],
  [/^SIGNUP_DISABLED/, "In Supabase: Authentication > Sign In / Providers > enable 'Allow new users to sign up'.", "In Supabase: Authentication > Sign In / Providers > 'Allow new users to sign up' einschalten."],
  [/^MIGRATION_/, "Run the SQL files from the supabase folder in the Supabase SQL Editor (schema.sql, migration-002, migration-003), in this order.", "Führe die SQL-Dateien aus dem Ordner supabase im Supabase SQL Editor aus (schema.sql, migration-002, migration-003), in dieser Reihenfolge."],
  [/^ADMIN_EMAIL/, "Set ADMIN_EMAIL=Info@statelight.de in Vercel.", "Setze ADMIN_EMAIL=Info@statelight.de in Vercel."],
  [/^STRIPE_SECRET_KEY/, "Set STRIPE_SECRET_KEY to your SECRET key (sk_test_… or sk_live_…), not the publishable key (pk_…). Stripe Dashboard > Developers > API keys.", "Setze STRIPE_SECRET_KEY auf deinen GEHEIMEN Schlüssel (sk_test_… oder sk_live_…), nicht auf den veröffentlichbaren (pk_…). Stripe Dashboard > Entwickler > API-Schlüssel."],
  [/^STRIPE_WEBHOOK_SECRET/, "Set STRIPE_WEBHOOK_SECRET to the signing secret (whsec_…) of your webhook endpoint (Stripe Dashboard > Developers > Webhooks).", "Setze STRIPE_WEBHOOK_SECRET auf das Signing-Secret (whsec_…) deines Webhook-Endpunkts (Stripe Dashboard > Entwickler > Webhooks)."],
  [/^STRIPE_KEY_REJECTED|^STRIPE_UNREACHABLE|^STRIPE_KEY_LACKS/, "Stripe rejects or cannot check the secret key. Use the full secret key of the account that should receive the money.", "Stripe lehnt den geheimen Schlüssel ab oder kann ihn nicht prüfen. Nutze den vollständigen geheimen Schlüssel des Kontos, das das Geld erhalten soll."],
  [/^STRIPE_PAYOUTS/, "Payouts are not active: add your bank account in the Stripe Dashboard (Settings > Business > Bank accounts and currencies) and finish identity verification.", "Auszahlungen sind nicht aktiv: Hinterlege dein Bankkonto im Stripe Dashboard (Einstellungen > Unternehmen > Bankkonten und Währungen) und schließe die Identitätsprüfung ab."],
  [/^STRIPE_CHARGES|^STRIPE_DETAILS/, "Finish the Stripe account setup (business details) in the Stripe Dashboard.", "Schließe die Einrichtung deines Stripe-Kontos (Unternehmensdaten) im Stripe Dashboard ab."],
  [/^STRIPE_WEBHOOK_NOT/, "Create a webhook endpoint in Stripe: URL <SITE_URL>/api/stripe-webhook with the 4 checkout.session events (see SETUP.md).", "Lege in Stripe einen Webhook-Endpunkt an: URL <SITE_URL>/api/stripe-webhook mit den 4 checkout.session-Ereignissen (siehe SETUP.md)."],
  [/^STRIPE_WEBHOOK/, "Open the webhook endpoint in Stripe: it must be enabled and listen to checkout.session.completed, .async_payment_succeeded, .expired, .async_payment_failed.", "Öffne den Webhook-Endpunkt in Stripe: Er muss aktiv sein und auf checkout.session.completed, .async_payment_succeeded, .expired, .async_payment_failed hören."],
];
async function systemTab(box) {
  const d = await api({ action: "diagnostics" }); if (!d) return; const de = window.I18N && I18N.lang === "de", yes = (v) => (v ? T("Yes") : T("No"));
  box.append(el("p", "todo", d.ok ? "Everything is configured correctly." : "Some settings are missing or wrong. Fix the items below, then redeploy in Vercel and reload this page."));
  const s = el("dl", "o-sum"), row = (k, v) => { const x = el("div"); x.append(el("dt", null, k), el("dd", null, v)); s.append(x); };
  row("Stripe mode", d.stripe_mode === "live" ? "Live mode (real money)" : d.stripe_mode === "test" ? "Test mode (no real money)" : "–");
  if (d.stripe) { row("Stripe charges enabled", yes(d.stripe.charges_enabled)); row("Stripe payouts enabled", yes(d.stripe.payouts_enabled)); row("Stripe country / currency", `${d.stripe.country || "–"} / ${(d.stripe.currency || "–").toUpperCase()}`); }
  row("New customers can register", d.signup_enabled === undefined ? "–" : yes(d.signup_enabled)); row("Email confirmation required", d.email_confirmation_required === undefined ? "–" : yes(d.email_confirmation_required)); box.append(s);
  if (d.problems.length) { box.append(el("h3", null, "Problems")); const l = el("div", "tbl"); d.problems.forEach((p) => { const f = FIX.find((x) => x[0].test(p)), c = el("div", "o-choice"); c.append(el("strong", null, p), el("small", null, f ? (de ? f[2] : f[1]) : "")); l.append(c); }); box.append(l); }
  const rf = el("button", "btn ghost sm", "Check again"); rf.type = "button"; rf.addEventListener("click", dash); box.append(rf);
}
login(); I18N.apply(document.body);
