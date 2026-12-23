// Admin API for the review agent. Needs header  Authorization: Bearer <ADMIN_TOKEN>.
// GET  /api/admin/list            -> pending orders (metadata only)
// GET  /api/admin/get?key=...     -> one encrypted record
// POST /api/admin/done?key=...    -> delete a record once it is safely in Jane
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
function ok(request, env) { const a = request.headers.get('authorization') || ''; return env.ADMIN_TOKEN && a === 'Bearer ' + env.ADMIN_TOKEN; }
export async function onRequest({ request, env, params }) {
  if (!ok(request, env)) return json({ ok: false, error: 'unauthorized' }, 401);
  if (!env.SUBS) return json({ ok: false, error: 'storage_not_configured' }, 503);
  const p = (params.path || []).join('/'), u = new URL(request.url), key = u.searchParams.get('key') || '';
  if (p === 'list' && request.method === 'GET') {
    const out = []; let cursor;
    do { const r = await env.SUBS.list({ prefix: 'sub:', cursor }); for (const k of r.keys) out.push({ key: k.name, ...(k.metadata || {}) }); cursor = r.list_complete ? null : r.cursor; } while (cursor);
    return json({ ok: true, count: out.length, items: out });
  }
  if (!key.startsWith('sub:')) return json({ ok: false, error: 'bad_key' }, 400);
  if (p === 'get' && request.method === 'GET') { const v = await env.SUBS.get(key); return v ? new Response(v, { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } }) : json({ ok: false, error: 'not_found' }, 404); }
  if (p === 'done' && request.method === 'POST') { await env.SUBS.delete(key); return json({ ok: true }); }
  return json({ ok: false, error: 'not_found' }, 404);
}
