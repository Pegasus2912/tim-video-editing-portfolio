const { limited, ip, send, wrap } = require("./_lib"), { diagnostics } = require("./_diag");
// Public, rate-limited configuration self-check. Returns problem CODES only (never keys, URLs or account details).
module.exports = wrap("health", async (req, res) => {
  if (req.method !== "GET") return send(res, 405, { error: "Method not allowed" });
  if (limited("hl" + ip(req), 20, 600000)) return send(res, 429, { error: "Too many requests" });
  return send(res, 200, await diagnostics({ host: req.headers.host, detailed: false }));
});
