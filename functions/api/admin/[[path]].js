// Admin API for the review agent. Needs header  Authorization: Bearer <token>; only the token's SHA-256 is stored here.
const ADMIN_HASH = 'af340744aae31c92eecf2d2b9b514621e76094a6d2807441040bb1422738def0';
// GET  /api/admin/list            -> pending orders (metadata only)
// GET  /api/admin/get?key=...     -> one encrypted record
// POST /api/admin/mark?key=...&status=processed|unpaid|review|sent -> keep the record, change its status
// POST /api/admin/done?key=...    -> delete a record (only when Dr. Qasem asks)
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
async function ok(request) { const a = request.headers.get('authorization') || ''; if (!a.startsWith('Bearer ')) return false; const d = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(a.slice(7))))].map(x => x.toString(16).padStart(2, '0')).join(''); return d === ADMIN_HASH; }
export async function onRequest({ request, env, params }) {
  if (!(await ok(request))) return json({ ok: false, error: 'unauthorized' }, 401);
  if (!env.SUBS) return json({ ok: false, error: 'storage_not_configured' }, 503);
  const p = (params.path || []).join('/'), u = new URL(request.url), key = u.searchParams.get('key') || '';
  if (p === 'list' && request.method === 'GET') {
    const out = []; let cursor;
    do { const r = await env.SUBS.list({ prefix: 'sub:', cursor }); for (const k of r.keys) out.push({ key: k.name, ...(k.metadata || {}) }); cursor = r.list_complete ? null : r.cursor; } while (cursor);
    return json({ ok: true, count: out.length, items: out });
  }
  if (!key.startsWith('sub:')) return json({ ok: false, error: 'bad_key' }, 400);
  if (p === 'get' && request.method === 'GET') { const v = await env.SUBS.get(key); return v ? new Response(v, { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } }) : json({ ok: false, error: 'not_found' }, 404); }
  if (p === 'mark' && request.method === 'POST') {
    const st = (u.searchParams.get('status') || '').toLowerCase();
    if (!/^(new|processed|unpaid|review|sent)$/.test(st)) return json({ ok: false, error: 'bad_status' }, 400);
    const r = await env.SUBS.getWithMetadata(key); if (!r.value) return json({ ok: false, error: 'not_found' }, 404);
    // Once the report is sent, the clinic record lives in the patient's chart in Jane App (HIPAA, BAA); this encrypted
    // order copy then removes itself after 90 days. Any other status keeps it with no expiry.
    const opt = { metadata: { ...(r.metadata || {}), status: st, marked: new Date().toISOString(), ...(st === 'sent' ? { purgeAfter: new Date(Date.now() + 90 * 86400000).toISOString() } : {}) } };
    if (st === 'sent') opt.expirationTtl = 90 * 86400;
    await env.SUBS.put(key, r.value, opt);
    return json({ ok: true, status: st });
  }
  if (p === 'done' && request.method === 'POST') { await env.SUBS.delete(key); return json({ ok: true }); }
  return json({ ok: false, error: 'not_found' }, 404);
}
