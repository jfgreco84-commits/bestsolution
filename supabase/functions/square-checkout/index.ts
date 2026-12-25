// Best Solution: Square checkout for bestsolutionpolish.com.
//
// Three jobs, one function:
//
//   1. START (default). The website sends the cart and the ship-to. This builds a Square
//      payment link for the exact order (items, WI sales tax when it applies), emails
//      Justin a "CHECKOUT STARTED, NOT PAID" heads-up that carries the pay link, and
//      hands the link back. The customer lands on Square's secure page with the total
//      already filled in.
//
//   2. CONFIRM ({ action: "confirm", order_id }). Square sends the customer back to the
//      site after paying. The site asks here whether Square really has the money. If it
//      does, Justin gets the "PAID ORDER, SHIP IT" email. Nothing is called an order
//      until this says paid.
//
//   3. SWEEP ({ action: "sweep" }). The backup. A buyer can pay and close the page before
//      it gets back to the site, so CONFIRM never runs. The database calls this every 10
//      minutes. It asks Square about each checkout that has no PAID email yet and sends the
//      email if the money landed. It only reads from Square: no charge, no refund, and no
//      email to a customer. Table and schedule: supabase/paid-order-backup.sql.
//
// Secrets (set in Supabase, never in this file):
//   SQUARE_ACCESS_TOKEN   required. Square production access token.
//   SQUARE_LOCATION_ID    optional. If missing, the first active location is used.
//
// Prices live here on purpose so nobody can change a price from their browser.
// KEEP THIS TABLE IN STEP WITH THE PRICES IN index.html.

const PRICES: Record<string, { name: string; price: number }> = {
  show100: { name: "$100 Show Special", price: 100 },
  b32L: { name: "32oz Polish + Large C5 (8oz)", price: 60 },
  b16L: { name: "16oz Polish + Large C5 (8oz)", price: 55 },
  b8L: { name: "8oz Polish + Large C5 (8oz)", price: 50 },
  b32S: { name: "32oz Polish + Small C5 (2oz)", price: 50 },
  b16S: { name: "16oz Polish + Small C5 (2oz)", price: 45 },
  b8S: { name: "8oz Polish + Small C5 (2oz)", price: 40 },
  b2S: { name: "2oz Polish + Small C5 (2oz)", price: 30 },
  gl15: { name: "Glasses Set", price: 20 },
  gl25: { name: "Glasses Set + 8oz", price: 30 },
  p32: { name: "32oz Best Solution", price: 35 },
  p16: { name: "16oz Best Solution", price: 30 },
  p8: { name: "8oz Best Solution", price: 25 },
  p2: { name: "2oz Best Solution", price: 15 },
  c8: { name: "Large C5 (8oz)", price: 30 },
  c2: { name: "Small C5 (2oz)", price: 20 },
};

const TAX_STATE = "WI";
const TAX_PERCENT = "5.5";
const SITE = "https://bestsolutionpolish.com";
const ALLOWED_ORIGINS = [SITE, "https://www.bestsolutionpolish.com"];
const SQUARE = "https://connect.squareup.com";
const SQUARE_VERSION = "2025-01-23";
// Same Formspree form the site has always used for order emails (public id, not a secret).
const FORMSPREE = "https://formspree.io/f/xykqyrnz";

function cors(origin: string | null) {
  return {
    "Access-Control-Allow-Origin": origin && ALLOWED_ORIGINS.includes(origin) ? origin : SITE,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, authorization, apikey",
    "Vary": "Origin",
  };
}
function reply(body: unknown, status: number, origin: string | null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors(origin), "Content-Type": "application/json" },
  });
}
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const dollars = (cents: unknown) => (Number(cents || 0) / 100).toFixed(2);
const orderRef = (id: string) => id.slice(-6).toUpperCase();

async function square(path: string, token: string, body?: unknown) {
  const res = await fetch(SQUARE + path, {
    method: body ? "POST" : "GET",
    headers: {
      "Authorization": "Bearer " + token,
      "Square-Version": SQUARE_VERSION,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

// Email Justin through Formspree. Never throws: the answer says whether it went out,
// and the site sends the email itself when this says it did not.
async function emailJustin(fields: Record<string, string>): Promise<boolean> {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 6000);
  try {
    const res = await fetch(FORMSPREE, {
      method: "POST",
      signal: ctl.signal,
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Origin": SITE,
        "Referer": SITE + "/",
      },
      body: JSON.stringify(fields),
    });
    if (!res.ok) console.error("Formspree said", res.status);
    return res.ok;
  } catch (e) {
    console.error("Formspree failed", String(e));
    return false;
  } finally {
    clearTimeout(timer);
  }
}

// ---------- which checkouts still need a PAID email ----------
// Table web_checkouts holds order ids and times only, never who bought or what.
// Every call here is best effort: if the database is down, checkout works as it did before.
async function db(path: string, method: string, body?: unknown, prefer = ""): Promise<any[] | null> {
  const url = Deno.env.get("SUPABASE_URL"), key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return null;
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 4000);
  try {
    const res = await fetch(url + "/rest/v1/web_checkouts" + path, {
      method,
      signal: ctl.signal,
      headers: {
        "apikey": key,
        "Authorization": "Bearer " + key,
        "Content-Type": "application/json",
        "Prefer": ["return=representation", prefer].filter(Boolean).join(","),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) { console.error("web_checkouts said", res.status); return null; }
    return await res.json();
  } catch (e) {
    console.error("web_checkouts failed", String(e));
    return null;
  } finally {
    clearTimeout(timer);
  }
}
const track = (id: string) =>
  db("?on_conflict=order_id", "POST", { order_id: id }, "resolution=ignore-duplicates");

// One sender at a time, so CONFIRM and SWEEP never both email the same order. A claim runs
// out after 5 minutes: if a sender dies halfway, the next sweep picks the order up again.
async function claim(id: string): Promise<"mine" | "taken" | "unknown"> {
  if (!(await track(id))) return "unknown";
  const stale = new Date(Date.now() - 5 * 60_000).toISOString();
  const rows = await db(
    `?order_id=eq.${encodeURIComponent(id)}&emailed_at=is.null&or=(claimed_at.is.null,claimed_at.lt.${stale})`,
    "PATCH", { claimed_at: new Date().toISOString() });
  return rows === null ? "unknown" : rows.length ? "mine" : "taken";
}

function isPaid(order: any): boolean {
  const total = Number(order.total_money?.amount || 0);
  const due = order.net_amount_due_money?.amount;
  return total > 0 && (
    (Array.isArray(order.tenders) && order.tenders.length > 0) ||
    (typeof due === "number" && due === 0)
  );
}

// The PAID email, built from Square's own record. True means it went out now or earlier.
async function emailPaid(order_id: string, order: any): Promise<boolean> {
  const got = await claim(order_id);
  if (got === "taken") return true;
  const m = order.metadata ?? {};
  const ref = orderRef(order_id), total = dollars(order.total_money?.amount);
  const items = (order.line_items ?? []).map((l: any) => `${l.name} x${l.quantity}`).join(", ");
  const tax = Number(order.total_tax_money?.amount || 0);
  const sent = await emailJustin({
    _subject: `PAID ORDER #${ref}: ${m.name || "website customer"}, ${m.city_state || ""} ($${total})`,
    payment_status: `PAID by card through Square. $${total} is in your Square account. SHIP IT.`,
    order_number: ref,
    customer_name: m.name || "(see Square)",
    customer_contact: m.contact || "(see Square)",
    shipping_address: m.ship_to || "(see the payment note in Square)",
    order_items: items,
    order_total: `$${total} total` + (tax ? ` (includes $${dollars(tax)} WI sales tax)` : " (no sales tax)") + ", free shipping",
    salesman: m.salesman || "(none)",
    salesman_note: m.salesman_note || "(none)",
    notes: m.notes || "(none)",
    square_order_id: order_id,
    ...(m.email ? { _replyto: m.email } : {}),
  });
  if (sent) await db(`?order_id=eq.${encodeURIComponent(order_id)}`, "PATCH", { emailed_at: new Date().toISOString() });
  return sent;
}

// ---------- SWEEP: paid, but the buyer never came back to the site ----------
async function sweep(token: string, origin: string | null) {
  // 10 minutes gives the normal path first go. 30 days covers a pay link he texts later.
  const from = new Date(Date.now() - 30 * 24 * 3600_000).toISOString();
  const to = new Date(Date.now() - 10 * 60_000).toISOString();
  // Least recently checked first, so a pile of unpaid carts cannot hide a paid one.
  const rows = await db(
    `?select=order_id&emailed_at=is.null&created_at=gte.${from}&created_at=lte.${to}&order=checked_at.asc.nullsfirst,created_at.desc&limit=20`, "GET");
  if (rows === null) return reply({ error: "Backup check could not read the list" }, 502, origin);
  await Promise.all(rows.map(async ({ order_id }: any) => {
    try {
      const res = await square("/v2/orders/" + encodeURIComponent(order_id), token);
      if (!res.ok) console.error("Sweep: Square order lookup", res.status);
      else if (res.data?.order && isPaid(res.data.order)) await emailPaid(order_id, res.data.order);
      await db(`?order_id=eq.${encodeURIComponent(order_id)}`, "PATCH", { checked_at: new Date().toISOString() });
    } catch (e) {
      console.error("Sweep failed on one order", String(e));
    }
  }));
  return reply({ ok: true }, 200, origin);
}

// ---------- CONFIRM: did Square get the money for this order? ----------
async function confirm(input: any, token: string, origin: string | null) {
  const order_id = clean(input?.order_id, 80);
  if (!/^[A-Za-z0-9_-]{6,80}$/.test(order_id)) return reply({ error: "Bad order id" }, 400, origin);

  const res = await square("/v2/orders/" + encodeURIComponent(order_id), token);
  const order = res.data?.order;
  if (!res.ok || !order) {
    if (res.status !== 404) console.error("Square order lookup", res.status, JSON.stringify(res.data?.errors ?? res.data));
    return reply({ error: "Order not found" }, res.status === 404 ? 404 : 502, origin);
  }

  const paid = isPaid(order);
  const out = { paid, total: dollars(order.total_money?.amount), ref: orderRef(order_id), emailed: false };
  // The site sets notify only the first time it sees this order paid. emailPaid also checks
  // the list, so a reload or the backup check cannot send Justin the same email twice.
  if (paid && input?.notify === true) out.emailed = await emailPaid(order_id, order);
  return reply(out, 200, origin);
}

// ---------- START: build the Square payment link ----------
async function start(input: any, token: string, origin: string | null) {
  // Cart -> line items, priced from the table above.
  const items = Array.isArray(input?.items) ? input.items.slice(0, 40) : [];
  const line_items = [];
  for (const it of items) {
    const p = PRICES[String(it?.id)];
    const qty = Math.floor(Number(it?.qty));
    if (!p || !(qty >= 1 && qty <= 99)) return reply({ error: "Unknown item in cart" }, 400, origin);
    line_items.push({
      name: p.name,
      quantity: String(qty),
      base_price_money: { amount: p.price * 100, currency: "USD" },
    });
  }
  if (!line_items.length) return reply({ error: "Cart is empty" }, 400, origin);

  const a = input?.address ?? {};
  const state = clean(a.state, 2).toUpperCase();
  const name = clean(input?.name, 80);
  const street = clean(a.street, 120), apt = clean(a.apt, 60), city = clean(a.city, 80), zip = clean(a.zip, 10);
  const email = clean(input?.email, 120);
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  const phone = clean(input?.phone, 30);
  const notes = clean(input?.notes, 250);
  const salesman = clean(input?.salesman, 80);
  const salesman_note = clean(input?.salesman_note, 250);

  let location_id = Deno.env.get("SQUARE_LOCATION_ID") || "";
  if (!location_id) {
    const loc = await square("/v2/locations", token);
    const active = (loc.data?.locations ?? []).find((l: any) => l.status === "ACTIVE");
    if (!active) return reply({ error: "No Square location found" }, 502, origin);
    location_id = active.id;
  }

  const shipTo = [name, street + (apt ? ", " + apt : ""), `${city}, ${state} ${zip}`].filter(Boolean).join(" | ");
  const contact = [phone && ("Phone: " + phone), emailOk && ("Email: " + email)].filter(Boolean).join("  |  ");

  // Who and where rides on the Square order itself, so the PAID email can be built from
  // Square's own record even if the customer comes back on a different browser.
  const metadata: Record<string, string> = {};
  const put = (k: string, v: string) => { if (v) metadata[k] = v.slice(0, 250); };
  put("name", name); put("contact", contact); put("email", emailOk ? email : "");
  put("ship_to", shipTo); put("city_state", `${city} ${state}`.trim());
  put("notes", notes); put("salesman", salesman); put("salesman_note", salesman_note);

  const order: any = { location_id, line_items };
  if (state === TAX_STATE) {
    order.taxes = [{ uid: "wi-sales-tax", name: "WI Sales Tax", percentage: TAX_PERCENT, scope: "ORDER" }];
  }

  const base = (withMeta: boolean): any => ({
    order: withMeta && Object.keys(metadata).length ? { ...order, metadata } : order,
    checkout_options: {
      redirect_url: SITE + "/?paid=1",
      ask_for_shipping_address: false,
    },
    payment_note: ("Website order. Ship to: " + shipTo).slice(0, 500),
  });

  // Pre-fill what we already know so the customer types as little as possible.
  const pre: any = {};
  if (emailOk) pre.buyer_email = email;
  const digits = phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  if (digits.length === 10) pre.buyer_phone_number = "+1" + digits;
  if (street && city && state && zip) {
    const parts = name.split(/\s+/);
    pre.buyer_address = {
      address_line_1: street,
      ...(apt ? { address_line_2: apt } : {}),
      locality: city,
      administrative_district_level_1: state,
      postal_code: zip,
      country: "US",
      ...(parts[0] ? { first_name: parts[0] } : {}),
      ...(parts.length > 1 ? { last_name: parts.slice(1).join(" ") } : {}),
    };
  }

  // Square rejects the whole link if it dislikes one optional piece (a pre-filled phone,
  // a metadata value). Try the full version first, then strip the extras.
  const attempts: any[] = [
    { ...base(true), pre_populated_data: pre },
    { ...base(true) },
    { ...base(false) },
  ];
  let res: any = null;
  for (const body of attempts) {
    res = await square("/v2/online-checkout/payment-links", token, { ...body, idempotency_key: crypto.randomUUID() });
    if (res.ok || res.status !== 400) break;
    console.error("Square rejected a link attempt", JSON.stringify(res.data?.errors ?? res.data));
  }
  const url = res?.data?.payment_link?.url;
  const order_id = res?.data?.payment_link?.order_id || "";
  if (!res?.ok || !url) {
    console.error("Square error", res?.status, JSON.stringify(res?.data?.errors ?? res?.data));
    return reply({ error: "Could not start card checkout" }, 502, origin);
  }

  // Put it on the list the backup check works from.
  if (order_id) await track(order_id);

  // Heads-up to Justin. Skipped for callers that send their own (the older site did).
  let emailed = false;
  if (input?.notify === true) {
    const sub = line_items.reduce((t, l) => t + l.base_price_money.amount * Number(l.quantity), 0);
    const total = res.data?.related_resources?.orders?.[0]?.total_money?.amount ??
      Math.round(sub * (state === TAX_STATE ? 1 + Number(TAX_PERCENT) / 100 : 1));
    emailed = await emailJustin({
      _subject: `Checkout started, NOT PAID: ${name || "website customer"}, ${city} ${state} ($${dollars(total)})`,
      payment_status: "NOT PAID. This is NOT an order yet. The customer was sent to Square's card page. " +
        "You get a second email that says PAID ORDER when the money lands. Do not ship off this email.",
      if_no_paid_email_in_an_hour: "They left before paying. Text or email them the pay link below. It is their exact cart and total.",
      pay_link: url,
      customer_name: name || "(none)",
      customer_contact: contact || "(none)",
      shipping_address: shipTo,
      order_items: line_items.map((l) => `${l.name} x${l.quantity}`).join(", "),
      order_total: `$${dollars(total)} total` + (state === TAX_STATE ? " (includes 5.5% WI sales tax)" : " (no sales tax, ships to " + state + ")") + ", free shipping",
      salesman: salesman || "I do not remember / I found you online",
      salesman_note: salesman_note || "(none)",
      notes: notes || "(none)",
      square_order_id: order_id,
      ...(emailOk ? { _replyto: email } : {}),
    });
  }
  return reply({ url, order_id, ref: order_id ? orderRef(order_id) : "", emailed }, 200, origin);
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
  if (req.method !== "POST") return reply({ error: "POST only" }, 405, origin);

  const token = Deno.env.get("SQUARE_ACCESS_TOKEN");
  if (!token) return reply({ error: "Card checkout is not set up yet." }, 503, origin);

  let input: any;
  try { input = await req.json(); } catch { return reply({ error: "Bad request" }, 400, origin); }

  try {
    if (input?.action === "sweep") return await sweep(token, origin);
    return input?.action === "confirm" ? await confirm(input, token, origin) : await start(input, token, origin);
  } catch (e) {
    console.error("Unhandled", String(e));
    return reply({ error: "Checkout hit a snag" }, 502, origin);
  }
});
