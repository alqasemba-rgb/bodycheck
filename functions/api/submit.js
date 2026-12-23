// Body Check report orders. The browser encrypts the results with Dr. Qasem's public key before sending,
// so this endpoint only ever stores ciphertext. Storage: Workers KV binding SUBS.
const MAX = 700 * 1024;
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', ...CORS } });

export const onRequestOptions = () => new Response(null, { status: 204, headers: CORS });

export async function onRequestPost({ request, env }) {
  if (!env.SUBS) return json({ ok: false, error: 'storage_not_configured' }, 503);
  const len = +request.headers.get('content-length') || 0;
  if (len > MAX) return json({ ok: false, error: 'too_large' }, 413);
  let b;
  try { const t = await request.text(); if (t.length > MAX) return json({ ok: false, error: 'too_large' }, 413); b = JSON.parse(t); } catch (e) { return json({ ok: false, error: 'bad_json' }, 400); }
  if (!b || b.v !== 1 || typeof b.ek !== 'string' || typeof b.iv !== 'string' || typeof b.ct !== 'string') return json({ ok: false, error: 'bad_payload' }, 400);
  // light rate limit: 6 submissions per hour per IP (hashed)
  const ip = request.headers.get('cf-connecting-ip') || '0';
  const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip + (env.ADMIN_TOKEN || ''))))].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join('');
  const rk = 'rl:' + h, n = +(await env.SUBS.get(rk) || 0);
  if (n >= 6) return json({ ok: false, error: 'rate_limited' }, 429);
  await env.SUBS.put(rk, String(n + 1), { expirationTtl: 3600 });
  const now = new Date();
  const order = 'BC-' + now.toISOString().slice(2, 10).replace(/-/g, '') + '-' + [...crypto.getRandomValues(new Uint8Array(3))].map(x => x.toString(16).padStart(2, '0')).join('').toUpperCase();
  const rec = { order, at: now.toISOString(), lang: String(b.lang || '').slice(0, 5), ek: b.ek, iv: b.iv, ct: b.ct, v: 1 };
  await env.SUBS.put('sub:' + now.toISOString() + ':' + order, JSON.stringify(rec), { metadata: { order, at: rec.at, status: 'new' } });
  return json({ ok: true, order });
}
