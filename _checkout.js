const { db, stripeClient } = require("./_lib");
// Creates a Stripe Checkout Session for an existing order. The amount always comes from the order row (set server-side), never from the browser.
async function startCheckout(o, email, token) {
  const site = process.env.SITE_URL;
  const s = await stripeClient().checkout.sessions.create({
    mode: "payment", customer_email: email, client_reference_id: o.id, metadata: { order_id: o.id },
    line_items: [{ quantity: 1, price_data: { currency: "eur", unit_amount: o.amount_cents, product_data: { name: `${o.package_name} (${o.order_number})` } } }],
    success_url: token ? `${site}/order-success.html?o=${o.order_number}&t=${token}` : `${site}/account.html?payment=success`,
    cancel_url: token ? `${site}/order-cancelled.html?o=${o.order_number}` : `${site}/account.html?payment=cancelled`,
  });
  const { error } = await db().from("orders").update({ stripe_session_id: s.id }).eq("id", o.id);
  if (error) throw new Error("could not store the Stripe session id");
  return s;
}
module.exports = { startCheckout };
