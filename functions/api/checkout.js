// Per-order Clover Hosted Checkout for the $39 report.
// POST /api/checkout {key, email}  ->  {ok:true, href}  (a Clover payment page tied to this one order)
// If the Clover keys are not set in Cloudflare yet, it answers {ok:false, fallback:true} and the site keeps
// using the fixed Clover payment link, so nothing breaks before setup.
// Cloudflare Pages secrets: CLOVER_PRIVATE_TOKEN, CLOVER_MERCHANT_ID, CLOVER_WEBHOOK_SECRET (and CLOVER_ENV=sandbox to test).
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Cache-Control': 'no-store' };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', ...CORS } });
const KEY_RE = /^sub:\d{4}-\d\d-\d\dT[\d:.]+Z:BC-\d{6}-[0-9A-F]{6}$/;
export const onRequestOptions = () => new Response(null, { status: 204, headers: CORS });
export async function onRequestPost({ request, env }) {
  if (!env.CLOVER_PRIVATE_TOKEN || !env.CLOVER_MERCHANT_ID) return json({ ok: false, fallback: true });
  if (!env.SUBS) return json({ ok: false, fallback: true });
  let b; try { b = await request.json(); } catch (e) { return json({ ok: false, error: 'bad_json', fallback: true }, 400); }
  const key = String((b && b.key) || ''), email = String((b && b.email) || '').trim().slice(0, 120);
  const nm = String((b && b.name) || '').trim().replace(/\s+/g, ' ').slice(0, 80), sp = nm.indexOf(' ');
  const firstName = sp > 0 ? nm.slice(0, sp) : nm, lastName = sp > 0 ? nm.slice(sp + 1) : '';
  if (!KEY_RE.test(key)) return json({ ok: false, error: 'bad_key', fallback: true }, 400);
  const r = await env.SUBS.getWithMetadata(key, { type: 'stream' });
  if (!r || r.value === null) return json({ ok: false, error: 'not_found', fallback: true }, 404);
  try { r.value.cancel(); } catch (e) {}
  const md = r.metadata || {};
  if (md.paid) return json({ ok: false, paid: true });
  if (md.cs && md.csHref && md.csExp && +md.csExp - Date.now() > 60000 && /^https:\/\/[a-z0-9.-]*clover\.com\//i.test(md.csHref)) return json({ ok: true, href: md.csHref, expires: +md.csExp, reused: true });
  const order = md.order || key.split(':').pop();
  const site = new URL(request.url).origin;
  const host = env.CLOVER_API_BASE || (env.CLOVER_ENV === 'sandbox' ? 'https://apisandbox.dev.clover.com' : 'https://api.clover.com');
  const body = {
    customer: Object.assign(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? { email } : {}, firstName ? { firstName } : {}, lastName ? { lastName } : {}, (email || firstName) ? {} : { firstName: order }),
    shoppingCart: { lineItems: [{ name: 'Body Check written wellness report', note: order, price: 3900, unitQty: 1 }] },
    redirectUrls: { success: site + '/?paid=' + encodeURIComponent(order), failure: site + '/?payfail=1', cancel: site + '/?paycancel=1' }
  };
  const call = (bd) => fetch(host + '/invoicingcheckoutservice/v1/checkouts', { method: 'POST', headers: { accept: 'application/json', 'content-type': 'application/json', 'X-Clover-Merchant-Id': env.CLOVER_MERCHANT_ID, authorization: 'Bearer ' + env.CLOVER_PRIVATE_TOKEN }, body: JSON.stringify(bd) });
  let res, j;
  try {
    res = await call(body);
    // Clover allows ~16 requests/second per token: on 429 wait (retry-after, else 1s, 2s) and try again, up to 3 times
    for (let i = 0; i < 3 && res.status === 429; i++) { const ra = Math.min(5, +res.headers.get('retry-after') || (i + 1)); await new Promise(z => setTimeout(z, ra * 1000)); res = await call(body); }
    if (res.status === 400) { const { redirectUrls, ...rest } = body; res = await call(rest); } // older accounts: redirects are set in the dashboard
    j = await res.json().catch(() => ({}));
  } catch (e) { return json({ ok: false, error: 'clover_unreachable', fallback: true }, 502); }
  if (!res.ok || !j.href || !j.checkoutSessionId) return json({ ok: false, error: 'clover_' + res.status, fallback: true }, 502);
  // remember which order this payment session belongs to (index key, kept 3 days) — the webhook uses it
  try {
    await env.SUBS.put('cs:' + j.checkoutSessionId, key, { expirationTtl: 3 * 86400 });
    // remember the open session on the order itself so a second tap reuses it instead of opening a second payment
    const cur = await env.SUBS.getWithMetadata(key);
    if (cur && cur.value !== null) await env.SUBS.put(key, cur.value, { metadata: { ...(cur.metadata || {}), cs: j.checkoutSessionId, csHref: j.href, csExp: String(j.expirationTime || (Date.now() + 14 * 60000)) } });
  } catch (e) { return json({ ok: false, error: 'storage', fallback: true }, 503); }
  return json({ ok: true, href: j.href, expires: j.expirationTime || null });
}
