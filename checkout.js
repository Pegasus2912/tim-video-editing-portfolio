const crypto = require("crypto"), { startCheckout } = require("./_checkout");
const { db, limited, ip, send, originOk, sha, mail, wrap, configProblems, stripeProblems } = require("./_lib"), { getContent } = require("./_content"), { sessionUser } = require("./_user");
const S = (v, min, max) => typeof v === "string" && v.trim().length >= min && v.trim().length <= max;
const TYPES = ["Gameplay edit", "Highlights", "Montage", "Trailer", "Advertisement", "Other"], GAMES = ["Valorant", "Minecraft", "Other"], SUBS = ["No subtitles", "German", "English", "German & English"];
const okRef = (u) => { try { return u.length <= 300 && new URL(u).protocol === "https:"; } catch { return false; } };
module.exports = wrap("checkout", async (req, res) => {
  if (req.method !== "POST") return send(res, 405, { error: "Method not allowed" });
  const e = process.env;
  const cp = configProblems().concat(stripeProblems().filter((x) => x.startsWith("STRIPE_SECRET_KEY")));
  if (cp.length) { console.error("[api:checkout] setup incomplete:", cp.join(", ")); return send(res, 503, { error: "Online ordering is temporarily unavailable because the shop is not fully set up yet.", code: "SETUP_INCOMPLETE" }); }
  if (!originOk(req) || !/^application\/json/.test(req.headers["content-type"] || "")) return send(res, 403, { error: "Forbidden" });
  if (limited(ip(req), 5, 600000)) return send(res, 429, { error: "Too many requests. Please try again later." });
  const b = req.body || {}, pk = ((await getContent("packages")) || []).find((x) => x.id === b.packageId && x.active), p = pk && { ...pk, cents: Math.round(pk.price * 100) }, refs = (typeof b.refs === "string" ? b.refs : "").split("\n").map((s) => s.trim()).filter(Boolean);
  if (!p || !S(b.name, 2, 80) || !S(b.email, 5, 254) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email.trim()) || !TYPES.includes(b.videoType) || !S(b.length, 1, 40) || !GAMES.includes(b.game) || !SUBS.includes(b.subs) || !S(b.notes, 10, 4000) || (b.prefs && !S(b.prefs, 0, 1000)) || refs.length > 5 || !refs.every(okRef) || b.consent !== true)
    return send(res, 400, { error: "Please check your details and try again." });
  const sess = await sessionUser(req, res).catch(() => null), token = crypto.randomBytes(24).toString("hex");
  const { data, error } = await db().from("orders").insert({ customer_name: b.name.trim(), customer_email: b.email.trim().toLowerCase(), package_id: b.packageId, package_name: p.name, service: p.service, amount_cents: p.cents, video_type: b.videoType, video_length: b.length.trim(), game: b.game, reference_links: refs, preferences: (b.prefs || "").trim(), subtitles: b.subs, notes: b.notes.trim(), access_token_hash: sha(token), user_id: sess ? sess.u.id : null }).select("id,order_number").single();
  if (error) return send(res, 500, { error: "Could not create the order." });
  try {
    const s = await startCheckout({ id: data.id, order_number: data.order_number, amount_cents: p.cents, package_name: p.name }, b.email.trim().toLowerCase(), sess ? null : token); // logged-in customers return to their account; guests get the private order link
    await mail(b.email.trim(), `Order ${data.order_number} received`, `Thank you! We received your order ${data.order_number} (${p.name}). It starts once payment is confirmed. ${e.SITE_URL}/account.html`);
    return send(res, 200, { url: s.url });
  } catch (err) {
    console.error("[api:checkout] could not start Stripe Checkout:", err && err.type, err && err.code, err && err.message);
    await db().from("orders").update({ status: "cancelled" }).eq("id", data.id);
    const auth = err && (err.type === "StripeAuthenticationError" || err.type === "StripePermissionError");
    return send(res, auth ? 503 : 502, { error: auth ? "Online ordering is temporarily unavailable because the shop is not fully set up yet." : "We could not start the payment. Please try again later.", code: auth ? "SETUP_INCOMPLETE" : "STRIPE_ERROR" });
  }
});
