// Square, Formspree and the database are all faked here. Nothing real is called.
import assert from "node:assert/strict";
let handler, rows, orders, emails, squareCalls, dbUp, mailUp;
globalThis.Deno = { serve: (h) => { handler = h; }, env: { get: (k) => ({ SQUARE_ACCESS_TOKEN: "t", SQUARE_LOCATION_ID: "L",
  SUPABASE_URL: "https://db.test", SUPABASE_SERVICE_ROLE_KEY: "k" })[k] } };
console.error = () => {};
const json = (b, status = 200) => new Response(JSON.stringify(b), { status });
const tick = () => new Promise((r) => setTimeout(r, 1));
globalThis.fetch = async (u, o = {}) => {
  const url = new URL(u), body = o.body ? JSON.parse(o.body) : null; await tick();
  if (url.hostname === "formspree.io") { if (!mailUp) return json({}, 500); emails.push(body); return json({}); }
  if (url.hostname === "connect.squareup.com") {
    squareCalls.push([o.method, url.pathname]);
    if (url.pathname.endsWith("/payment-links")) return json({ payment_link: { url: "https://square.link/x", order_id: "NEWORDER1" } });
    const order = orders[url.pathname.split("/").pop()]; return order ? json({ order }) : json({}, 404);
  }
  assert.equal(url.hostname, "db.test"); if (!dbUp) return json({}, 500);
  const q = url.searchParams, id = q.get("order_id")?.slice(3);
  if (o.method === "POST") { if (rows[body.order_id]) return json([]);
    rows[body.order_id] = { order_id: body.order_id, created_at: new Date().toISOString() }; return json([rows[body.order_id]], 201); }
  const lt = /claimed_at\.lt\.([^)]+)/.exec(q.get("or") || "")?.[1];
  const hit = Object.values(rows).filter((r) => (!id || r.order_id === id) && (!q.has("emailed_at") || !r.emailed_at) &&
    (!lt || !r.claimed_at || r.claimed_at < lt) &&
    q.getAll("created_at").every((c) => c.startsWith("gte.") ? r.created_at >= c.slice(4) : r.created_at <= c.slice(4)));
  if (o.method === "PATCH") hit.forEach((r) => Object.assign(r, body));
  return json(hit);
};
await import("./index.ts");
const call = async (b) => { const r = await handler(new Request("https://f.test", { method: "POST", body: JSON.stringify(b) })); return { status: r.status, ...(await r.json()) }; };
const ago = (min) => new Date(Date.now() - min * 60000).toISOString();
const paid = { total_money: { amount: 3000 }, tenders: [{}], metadata: { name: "Test Buyer" }, line_items: [{ name: "2oz", quantity: "1" }] };
const unpaid = { total_money: { amount: 3000 }, net_amount_due_money: { amount: 3000 } };
const reset = () => { rows = {}; orders = {}; emails = []; squareCalls = []; dbUp = true; mailUp = true; };
const add = (id, order, min) => { orders[id] = order; rows[id] = { order_id: id, created_at: ago(min) }; };
let n = 0; const t = async (name, f) => { reset(); await f(); n++; console.log("ok", name); };

await t("paid and never came back: one email, and no second one", async () => {
  add("PAIDORDER", paid, 20); await call({ action: "sweep" }); await call({ action: "sweep" });
  assert.equal(emails.length, 1); assert.match(emails[0]._subject, /^PAID ORDER #DORDER: Test Buyer/); });
await t("unpaid: no email, looked at again next time", async () => {
  add("UNPAID1", unpaid, 20); await call({ action: "sweep" }); assert.equal(emails.length, 0);
  orders.UNPAID1 = paid; await call({ action: "sweep" }); assert.equal(emails.length, 1); });
await t("under 10 minutes or over 30 days: left alone", async () => {
  add("FRESH11", paid, 3); add("ANCIENT", paid, 60 * 24 * 31); await call({ action: "sweep" }); assert.equal(emails.length, 0); });
await t("site confirms, then the sweep: one email", async () => {
  add("PAIDORDER", paid, 20); const r = await call({ action: "confirm", order_id: "PAIDORDER", notify: true });
  assert.deepEqual([r.paid, r.emailed, r.total, r.ref], [true, true, "30.00", "DORDER"]); await call({ action: "sweep" }); assert.equal(emails.length, 1); });
await t("site and two sweeps at the same moment: one email", async () => {
  add("PAIDORDER", paid, 20); const [r] = await Promise.all([call({ action: "confirm", order_id: "PAIDORDER", notify: true }), call({ action: "sweep" }), call({ action: "sweep" })]);
  assert.equal(r.emailed, true); assert.equal(emails.length, 1); });
await t("email service down: retried once the claim runs out", async () => {
  add("PAIDORDER", paid, 20); mailUp = false; await call({ action: "sweep" }); mailUp = true; await call({ action: "sweep" }); assert.equal(emails.length, 0);
  rows.PAIDORDER.claimed_at = ago(6); await call({ action: "sweep" }); assert.equal(emails.length, 1); });
await t("database down: confirm still emails, sweep reports the failure", async () => {
  orders.PAIDORDER = paid; dbUp = false; const r = await call({ action: "confirm", order_id: "PAIDORDER", notify: true });
  assert.equal(r.emailed, true); assert.equal(emails.length, 1); assert.equal((await call({ action: "sweep" })).status, 502); });
await t("confirm without notify, or unpaid: no email", async () => {
  orders.PAIDORDER = paid; orders.UNPAID1 = unpaid; await call({ action: "confirm", order_id: "PAIDORDER" });
  assert.equal((await call({ action: "confirm", order_id: "UNPAID1", notify: true })).paid, false); assert.equal(emails.length, 0); });
await t("one order Square cannot find does not stop the others", async () => {
  add("MISSING", undefined, 20); add("PAIDORDER", paid, 20); await call({ action: "sweep" }); assert.equal(emails.length, 1); });
await t("a new checkout goes on the list, and still works with the database down", async () => {
  const cart = { items: [{ id: "p2", qty: 1 }], name: "T", address: { state: "IL" } };
  assert.equal((await call(cart)).url, "https://square.link/x"); assert.ok(rows.NEWORDER1); dbUp = false; assert.equal((await call(cart)).status, 200); });
await t("the sweep only reads from Square", async () => {
  add("PAIDORDER", paid, 20); add("UNPAID1", unpaid, 20); await call({ action: "sweep" });
  assert.equal(squareCalls.length, 2); assert.ok(squareCalls.every(([m, p]) => m === "GET" && p.startsWith("/v2/orders/"))); });
console.log(n + " passed");
