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
  // light rate limit: 200 submissions per hour per IP (clinic events share one network) (hashed). Uses the edge cache, not KV, so it costs no KV writes.
  const ip = request.headers.get('cf-connecting-ip') || '0';
  const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip + 'bodycheck-rl-v1')))].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join('');
  try {
    const c = caches.default, ck = new Request('https://rl.bodycheck.internal/' + h);
    const hit = await c.match(ck), n = hit ? +(await hit.text()) || 0 : 0;
    if (n >= 200) return json({ ok: false, error: 'rate_limited' }, 429);
    await c.put(ck, new Response(String(n + 1), { headers: { 'Cache-Control': 'max-age=3600' } }));
  } catch (e) { /* cache not available: skip rate limit */ }
  const now = new Date();
  const order = 'BC-' + now.toISOString().slice(2, 10).replace(/-/g, '') + '-' + [...crypto.getRandomValues(new Uint8Array(3))].map(x => x.toString(16).padStart(2, '0')).join('').toUpperCase();
  const key = 'sub:' + now.toISOString() + ':' + order;
  const rec = { order, at: now.toISOString(), lang: String(b.lang || '').slice(0, 5), ek: b.ek, iv: b.iv, ct: b.ct, v: 1 };
  await env.SUBS.put(key, JSON.stringify(rec), { metadata: { order, at: rec.at, status: 'new' } });
  return json({ ok: true, order, key });
}
