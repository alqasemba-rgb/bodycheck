// Order status for the customer's "track my report" view. Returns only a status word — no personal data.
// GET /api/status?key=sub:<iso>:<order>   (the key is returned to the customer's phone at submit time)
const CORS = { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', ...CORS } });
export async function onRequestGet({ request, env }) {
  if (!env.SUBS) return json({ ok: false, error: 'storage_not_configured' }, 503);
  const key = new URL(request.url).searchParams.get('key') || '';
  if (!/^sub:\d{4}-\d\d-\d\dT[\d:.]+Z:BC-\d{6}-[0-9A-F]{6}$/.test(key)) return json({ ok: false, error: 'bad_key' }, 400);
  const r = await env.SUBS.getWithMetadata(key, { type: 'stream' });
  if (!r || r.value === null) return json({ ok: true, status: 'unknown' });
  try { r.value.cancel(); } catch (e) {}
  let st = (r.metadata && r.metadata.status) || 'new';
  if ((st === 'new' || st === 'unpaid') && r.metadata && r.metadata.paid) st = 'paid';
  return json({ ok: true, status: st });
}
