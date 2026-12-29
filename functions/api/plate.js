// «Snap my plate»: the customer's meal photo goes to a vision model once, comes back as a list of foods with
// estimated grams, calories and macros, and is not stored anywhere. POST /api/plate {image:"data:image/jpeg;base64,..."}
// Needs the FAL_KEY secret (fal.ai, OpenRouter vision router). Without it the app falls back to picking foods by hand.
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type', 'Cache-Control': 'no-store' };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', ...CORS } });
const CATS = ['grain','bread','legume','red_meat','poultry','fish','egg','dairy','leafy_veg','vegetable','fruit','dates','nuts_seeds','olive_oil','fat_fried','sweet','sugary_drink','sauce','soup','coffee_tea','herbs_spices','processed','other'];
const SYS = 'You are a careful nutrition estimator. You look at one photo of a meal and list each separate food you can see. ' +
  'Estimate the portion in grams from plate size and common serving sizes, and estimate calories, protein, carbohydrate, fat and fibre for that portion using typical USDA values. ' +
  'Never guess hidden ingredients you cannot see; if unsure, give your best estimate and lower confidence. Reply with JSON only, no prose.';
const PROMPT = 'Return JSON exactly in this shape: {"is_food":true,"dish":"short dish name in English","dish_ar":"اسم الطبق بالعربي","items":[{"en":"food name","ar":"الاسم بالعربي","es":"nombre en español","grams":150,"kcal":200,"protein":10,"carbs":20,"fat":8,"fiber":2,"cat":"one of: ' + CATS.join(', ') + '","cooking":"grilled|fried|boiled|baked|raw|stewed|other"}],"confidence":0.0,"has_pork":false,"has_alcohol":false}. ' +
  'List at most 8 items, largest first. If the photo is not food, return {"is_food":false,"items":[]}.';

export async function onRequestOptions() { return new Response(null, { headers: CORS }); }

export async function onRequestPost({ request, env }) {
  if (!env.FAL_KEY) return json({ ok: false, error: 'not_configured' }, 503);
  let body; try { body = await request.json(); } catch (e) { return json({ ok: false, error: 'bad_json' }, 400); }
  const img = String(body && body.image || '');
  if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(img)) return json({ ok: false, error: 'bad_image' }, 400);
  if (img.length > 1600000) return json({ ok: false, error: 'too_large' }, 413);
  // First model that the router still serves wins; a retired model answers 422, so we move to the next one.
  const MODELS = (env.PLATE_MODEL ? [env.PLATE_MODEL] : []).concat(['google/gemini-3-flash-preview', 'google/gemini-3-flash', 'google/gemini-2.5-flash-lite', 'openai/gpt-5-mini', 'openai/gpt-4.1-mini', 'anthropic/claude-haiku-4.5']);
  let r, model;
  for (model of MODELS) {
    try {
      r = await fetch('https://fal.run/openrouter/router/vision', {
        method: 'POST',
        headers: { 'Authorization': 'Key ' + env.FAL_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ image_urls: [img], model, system_prompt: SYS, prompt: PROMPT, temperature: 0.2 })
      });
    } catch (e) { return json({ ok: false, error: 'upstream_unreachable' }, 502); }
    if (r.status !== 422) break;
    const t = await r.clone().text().catch(() => '');
    if (!/no longer available|not (a )?valid model|not found|unknown model|model/i.test(t)) break;
  }
  if (!r.ok) { let det = ''; try { det = (await r.text()).slice(0, 400); } catch (e) {} return json({ ok: false, error: 'upstream_' + r.status, detail: det }, 502); }
  let out; try { out = await r.json(); } catch (e) { return json({ ok: false, error: 'upstream_bad' }, 502); }
  const txt = String(out && (out.output || out.text) || '');
  const m = txt.match(/\{[\s\S]*\}/);
  if (!m) return json({ ok: false, error: 'no_json' }, 502);
  let d; try { d = JSON.parse(m[0]); } catch (e) { return json({ ok: false, error: 'bad_model_json' }, 502); }
  const num = (x, hi) => { x = Number(x); return isFinite(x) && x >= 0 ? Math.min(Math.round(x * 10) / 10, hi) : 0; };
  const str = (x) => String(x == null ? '' : x).slice(0, 60);
  const items = (Array.isArray(d.items) ? d.items : []).slice(0, 8).map(it => ({
    en: str(it.en), ar: str(it.ar), es: str(it.es), grams: num(it.grams, 1500), kcal: num(it.kcal, 3000),
    protein: num(it.protein, 300), carbs: num(it.carbs, 500), fat: num(it.fat, 300), fiber: num(it.fiber, 100),
    cat: CATS.includes(it.cat) ? it.cat : 'other', cooking: str(it.cooking).toLowerCase()
  })).filter(it => it.en || it.ar);
  return json({ ok: true, is_food: d.is_food !== false && items.length > 0, dish: str(d.dish), dish_ar: str(d.dish_ar),
    confidence: num(d.confidence, 1), has_pork: !!d.has_pork, has_alcohol: !!d.has_alcohol, items });
}
