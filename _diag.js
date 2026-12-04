const { db, configProblems, stripeProblems, stripeClient } = require("./_lib");
const EVENTS = ["checkout.session.completed", "checkout.session.async_payment_succeeded", "checkout.session.expired", "checkout.session.async_payment_failed"];
// Self-check of Supabase + Stripe configuration. Returns problem CODES (never keys or URLs). detailed=true (admin only) adds Stripe account facts.
async function diagnostics({ host, detailed }) {
  const e = process.env, problems = configProblems().concat(stripeProblems()), info = {};
  if (!e.ADMIN_EMAIL) problems.push("ADMIN_EMAIL_MISSING");
  if (e.SITE_URL && host && e.SITE_URL.replace(/^https?:\/\//, "") !== host) problems.push("SITE_URL_DIFFERS_FROM_THIS_DOMAIN");
  if (!problems.some((p) => /^(SUPABASE_|SERVICE_KEY|SITE_URL_(MISSING|INVALID))/.test(p))) {
    try { // is Supabase Auth reachable and does it accept the public key?
      const r = await fetch(e.SUPABASE_URL + "/auth/v1/settings", { headers: { apikey: e.SUPABASE_ANON_KEY }, signal: AbortSignal.timeout(6000) });
      if (r.status === 401 || r.status === 403) problems.push("SUPABASE_ANON_KEY_REJECTED");
      else if (!r.ok) problems.push("SUPABASE_AUTH_ERROR_" + r.status);
      else { const s = await r.json().catch(() => ({})); info.signup_enabled = !s.disable_signup; info.email_confirmation_required = !s.mailer_autoconfirm; if (s.disable_signup) problems.push("SIGNUP_DISABLED_IN_SUPABASE"); }
    } catch { problems.push("SUPABASE_UNREACHABLE"); }
    if (!problems.some((p) => /^(SUPABASE_UNREACHABLE|SUPABASE_ANON_KEY_REJECTED|SUPABASE_AUTH_ERROR)/.test(p))) {
      const chk = async (code, fn) => { try { const x = await fn(); if (x && x.error) problems.push(x.error.code === "42P01" || /does not exist|schema cache|not found/i.test(x.error.message || "") ? code : /permission|jwt|api key|invalid/i.test(x.error.message || "") ? "SUPABASE_SERVICE_ROLE_KEY_REJECTED" : code + "_ERROR"); } catch { problems.push(code + "_ERROR"); } };
      await chk("MIGRATION_001_MISSING", () => db().from("orders").select("id").limit(1));
      await chk("MIGRATION_002_MISSING", () => db().from("profiles").select("id").limit(1));
      await chk("MIGRATION_002_MISSING", () => db().from("site_content").select("key").limit(1));
      await chk("MIGRATION_003_MISSING", () => db().storage.getBucket("media"));
    }
  }
  if (!problems.some((p) => /^STRIPE_SECRET_KEY/.test(p))) {
    info.stripe_mode = e.STRIPE_SECRET_KEY.includes("_live_") ? "live" : "test";
    try {
      const st = stripeClient(), acct = await st.accounts.retrieve();
      info.stripe = { charges_enabled: !!acct.charges_enabled, payouts_enabled: !!acct.payouts_enabled, details_submitted: !!acct.details_submitted, country: acct.country || "", currency: acct.default_currency || "" };
      if (!acct.charges_enabled) problems.push("STRIPE_CHARGES_DISABLED");
      if (!acct.payouts_enabled) problems.push("STRIPE_PAYOUTS_DISABLED");
      if (!acct.details_submitted) problems.push("STRIPE_DETAILS_NOT_SUBMITTED");
      const eps = await st.webhookEndpoints.list({ limit: 100 }), ep = eps.data.find((x) => x.url === e.SITE_URL + "/api/stripe-webhook");
      if (!ep) problems.push("STRIPE_WEBHOOK_NOT_REGISTERED");
      else { if (ep.status !== "enabled") problems.push("STRIPE_WEBHOOK_DISABLED"); const ev = ep.enabled_events || []; if (!ev.includes("*") && !EVENTS.every((x) => ev.includes(x))) problems.push("STRIPE_WEBHOOK_EVENTS_MISSING"); }
    } catch (err) { problems.push(err && err.type === "StripeAuthenticationError" ? "STRIPE_KEY_REJECTED" : err && err.type === "StripePermissionError" ? "STRIPE_KEY_LACKS_PERMISSION_FOR_CHECKS" : "STRIPE_UNREACHABLE"); }
  }
  const list = [...new Set(problems)], out = { ok: list.length === 0, problems: list, signup_enabled: info.signup_enabled, email_confirmation_required: info.email_confirmation_required };
  if (detailed) Object.assign(out, { stripe_mode: info.stripe_mode, stripe: info.stripe });
  return out;
}
module.exports = { diagnostics };
