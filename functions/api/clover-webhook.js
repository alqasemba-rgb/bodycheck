// Clover Hosted Checkout webhook: Clover calls this the moment a payment is approved.
// It checks the Clover-Signature (HMAC-SHA256 of "t.<raw body>" with CLOVER_WEBHOOK_SECRET),
// finds the order this checkout session belongs to, and marks it paid. No personal data is read or stored.
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const hex = (buf) => [...new Uint8Array(buf)].map(x => x.toString(16).padStart(2, '0')).join('');
function same(a, b) { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }
export async function onRequestPost({ request, env }) {
  if (!env.CLOVER_WEBHOOK_SECRET || !env.SUBS) return json({ ok: false, error: 'not_configured' }, 503);
  const raw = await request.text();
  if (raw.length > 20000) return json({ ok: false, error: 'too_large' }, 413);
  const sig = request.headers.get('clover-signature') || '';
  const parts = Object.fromEntries(sig.split(',').map(s => s.trim().split('=')).filter(p => p.length === 2));
  if (!parts.t || !parts.v1) return json({ ok: false, error: 'no_signature' }, 401);
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(env.CLOVER_WEBHOOK_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mine = hex(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(parts.t + '.' + raw)));
  if (!same(mine, String(parts.v1).toLowerCase())) return json({ ok: false, error: 'bad_signature' }, 401);
  let p; try { p = JSON.parse(raw); } catch (e) { return json({ ok: false, error: 'bad_json' }, 400); }
  const g = (n) => p[n] ?? p[n.charAt(0).toUpperCase() + n.slice(1)];
  const status = String(g('status') || '').toUpperCase(), session = String(g('data') || ''), mid = String(g('merchantId') || '');
  if (env.CLOVER_MERCHANT_ID && mid && mid !== env.CLOVER_MERCHANT_ID) return json({ ok: false, error: 'wrong_merchant' }, 400);
  if (status !== 'APPROVED' || !session) return json({ ok: true, ignored: status || 'no_status' });
  const key = await env.SUBS.get('cs:' + session);
  if (!key) return json({ ok: true, ignored: 'unknown_session' });
  const r = await env.SUBS.getWithMetadata(key);
  if (!r || r.value === null) return json({ ok: true, ignored: 'order_gone' });
  const md = r.metadata || {};
  const payId = String(g('id') || '').slice(0, 40);
  if (md.paid) {
    // same payment retried by Clover: nothing to do. A different approved payment for the same order: flag it so the doctor refunds one.
    if (payId && md.payId && payId !== md.payId && !String(md.dupPay || '').includes(payId)) {
      await env.SUBS.put(key, r.value, { metadata: { ...md, dup: true, dupPay: String(((md.dupPay ? md.dupPay + ',' : '') + payId)).slice(0, 200) } });
      return json({ ok: true, duplicate: true, order: md.order });
    }
    return json({ ok: true, already: true });
  }
  const amount = (String(g('message') || '').match(/(\d+)/) || [])[1] || '';
  await env.SUBS.put(key, r.value, { metadata: { ...md, paid: true, paidAt: new Date().toISOString(), payId, amount } });
  return json({ ok: true, order: md.order });
}
