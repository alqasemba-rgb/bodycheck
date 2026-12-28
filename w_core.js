/* "My space" hub: Wellness Passport, 21-day experiment, Movement mirror, Majlis mode, evidence lenses, modest-capture tips.
   Everything stays on the user's device (localStorage). Text is written in 3 languages here, so the section is data-noi18n. */
(function(){
'use strict';
var LG=window.__LANG||'ar',T=function(a,e,s){return LG==='en'?e:LG==='es'?s:a};
function ld(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var DAY=864e5;
function dstr(t){try{return new Date(t).toLocaleDateString(({en:'en-US',es:'es'})[LG]||'ar',{day:'numeric',month:'short',year:'numeric'})}catch(e){return new Date(t).toDateString()}}
function num(n){return LG==='ar'?String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]}):String(n)}
var MODS=[],built=false;
window.__W={T:T,LG:LG,ld:ld,sv:sv,esc:esc,num:num,dstr:dstr,add:function(m){MODS.push(m);if(built)list()},open:openMod};

/* ---------- styles ---------- */
var css=document.createElement('style');css.textContent=[
'#mine .wm{border:1px solid var(--line);border-radius:16px;margin:10px 0;background:var(--pan);overflow:hidden}',
'#mine .wm>summary{list-style:none;cursor:pointer;padding:14px 16px;display:flex;gap:12px;align-items:center}',
'#mine .wm>summary::-webkit-details-marker{display:none}',
'#mine .wm>summary .ic{font-size:26px;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:color-mix(in srgb,var(--gold) 16%,transparent);flex:none}',
'#mine .wm>summary b{display:block;font-size:17px}#mine .wm>summary small{color:var(--mut);font-size:13px}',
'#mine .wm[open]>summary{border-bottom:1px solid var(--line)}#mine .wb{padding:14px 16px}',
'#mine .wgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:8px}',
'#mine .wk{border:1px solid var(--line);border-radius:12px;padding:10px 12px}#mine .wk b{display:block}',
'#mine .wtag{display:inline-block;font-size:12px;padding:2px 8px;border-radius:999px;border:1px solid var(--line);margin:2px 4px 2px 0;color:var(--mut)}',
'#mine input[type=range]{width:100%}#mine .rate{display:grid;grid-template-columns:1fr auto;gap:4px 10px;align-items:center;margin:6px 0}',
'#mine .wbar{height:8px;border-radius:9px;background:var(--line);overflow:hidden}#mine .wbar i{display:block;height:100%;background:var(--acc)}',
'#mine .up2{color:#0e7c66;font-weight:700}#mine .dn2{color:#d2553f;font-weight:700}',
'#mine table{width:100%;border-collapse:collapse;font-size:14px}#mine td,#mine th{border-bottom:1px solid var(--line);padding:6px 4px;text-align:start;vertical-align:top}',
'.lens{display:flex;flex-wrap:wrap;gap:4px;margin:0 0 8px}.lens span{font-size:12px;padding:2px 9px;border-radius:999px;border:1px solid var(--line);color:var(--mut);background:var(--pan)}',
'.modest{border:1px dashed var(--gold);border-radius:12px;padding:8px 12px;margin:8px 0;font-size:14px}.modest summary{cursor:pointer;font-weight:600}',
'html.majlis{font-size:19px}html.majlis body{font-size:19px;line-height:1.75}html.majlis .note{font-size:17px}html.majlis button,html.majlis .up{min-height:56px;font-size:18px}',
'html.majlis .tabs button[data-t=brain],html.majlis .tabs button[data-t=prod],html.majlis .tabs button[data-t=reset],html.majlis .tabs button[data-t=ready],html.majlis .tabs button[data-t=emomap]{display:none}',
'html.majlis label{font-size:18px}html.majlis input[type=checkbox],html.majlis input[type=radio]{width:24px;height:24px}',
'html.majlis .tabs button{min-height:52px}'
].join('\n');document.head.appendChild(css);

/* ---------- hub section + tab ---------- */
function build(){
 if(built||!document.querySelector('.tabs'))return;built=true;
 var tabs=document.querySelector('.tabs'),ref=tabs.querySelector('button[data-t=plan]');
 var b=document.createElement('button');b.dataset.t='mine';b.setAttribute('data-noi18n','1');b.textContent=T('✨ عالمي','✨ My space','✨ Mi espacio');
 if(ref)ref.parentNode.insertBefore(b,ref.nextSibling);else tabs.appendChild(b);
 b.addEventListener('click',function(){document.querySelectorAll('.tabs button').forEach(function(x){x.classList.toggle('on',x===b)});document.querySelectorAll('section').forEach(function(s){s.classList.toggle('on',s.id==='mine')});autoSnap()});
 /* other tab buttons must also hide our section */
 document.querySelectorAll('.tabs button').forEach(function(x){if(x!==b)x.addEventListener('click',function(){var s=document.getElementById('mine');if(s)s.classList.remove('on');b.classList.remove('on')})});
 var sec=document.createElement('section');sec.id='mine';sec.setAttribute('data-noi18n','1');
 var anchor=document.getElementById('plan')||document.querySelector('section:last-of-type');anchor.parentNode.insertBefore(sec,anchor.nextSibling);
 sec.innerHTML='<div class="card"><h2>'+T('عالمي الصحي','My wellness space','Mi espacio de bienestar')+'</h2><p class="note">'+
  T('جوازك الصحي، وتجاربك، وبرامجك الخاصة: رمضان، حركات الصلاة، مطبخ الخليج، والمدارس التقليدية. كله محفوظ على جهازك بس.',
    'Your health passport, experiments and special programs: Ramadan, prayer movements, the Gulf kitchen and the traditional schools. Everything stays on your device only.',
    'Tu pasaporte de salud, tus experimentos y programas especiales: Ramadán, movimientos de oración, la cocina del Golfo y las escuelas tradicionales. Todo se queda solo en tu dispositivo.')+
  '</p><div class="lens" style="margin-top:10px">'+lensChips(['m','ai','tr','you'])+'</div><p class="note">'+T('هالعلامات تطلع فوق كل نتيجة عشان تعرف وش اللي مقاس، ووش اللي تقدير، ووش اللي من الطب التقليدي.','These labels appear on every result so you know what was measured, what is an estimate, and what comes from traditional medicine.','Estas etiquetas aparecen en cada resultado para que sepas qué se midió, qué es una estimación y qué viene de la medicina tradicional.')+'</p></div><div id="wmods"></div>';
 list();majlisInit();lensInit();modestInit();
}
function list(){var box=document.getElementById('wmods');if(!box)return;
 MODS.sort(function(a,b){return ((a.g||2)-(b.g||2))||((a.o||50)-(b.o||50))});
 var G={1:T('📈 تقدّمي','📈 My progress','📈 Mi progreso'),2:T('🌿 عافية يومية','🌿 Daily wellness','🌿 Bienestar diario'),3:T('🕌 عافية إسلامية','🕌 Islamic wellness','🕌 Bienestar islámico'),4:T('📜 مكتبة المدارس التقليدية','📜 Library of traditional schools','📜 Biblioteca de escuelas tradicionales')},lastG=0;box.innerHTML=MODS.map(function(m){var g=m.g||2,hd='';if(g!==lastG){lastG=g;hd='<h3 style="margin:18px 4px 4px;font-size:16px;color:var(--gold)">'+G[g]+'</h3>'+(g===4?'<p class="note" style="margin:0 4px 6px">'+T('للثقافة والتاريخ والتأمل، مو للتشخيص ولا للعلاج.','For culture, history and reflection, not diagnosis or treatment.','Para cultura, historia y reflexión, no para diagnóstico ni tratamiento.')+'</p>':'')}return hd+'<details class="wm" id="wm_'+m.id+'"><summary><span class="ic">'+m.ic+'</span><span><b>'+esc(m.t)+'</b><small>'+esc(m.s||'')+'</small></span></summary><div class="wb"></div></details>'}).join('');
 MODS.forEach(function(m){var d=document.getElementById('wm_'+m.id);d.addEventListener('toggle',function(){if(d.open&&!d.dataset.r){d.dataset.r='1';try{m.r(d.querySelector('.wb'))}catch(e){d.querySelector('.wb').textContent='⚠️ '+e.message}}})});
}
function openMod(id){var t=document.querySelector('.tabs button[data-t=mine]');if(t)t.click();var d=document.getElementById('wm_'+id);if(d){d.open=true;setTimeout(function(){d.scrollIntoView({behavior:'smooth',block:'start'})},120)}}

/* ---------- lenses ---------- */
var LENS={m:['🔬 مقاس','🔬 Measured','🔬 Medido'],ai:['🤖 تقدير ذكاء اصطناعي','🤖 AI estimate','🤖 Estimación de IA'],tr:['📜 تفسير تقليدي','📜 Traditional reading','📜 Lectura tradicional'],you:['📝 من إجاباتك','📝 From your answers','📝 De tus respuestas'],sci:['📚 علم حديث','📚 Modern science','📚 Ciencia moderna']};
function lensChips(a){return a.map(function(k){var L=LENS[k];return '<span>'+T(L[0],L[1],L[2])+'</span>'}).join('')}
var LMAP={tr:['ai','tr'],er:['tr'],fr:['ai','tr'],pr:['m','ai'],vres:['m','ai'],pres:['you','tr','sci'],mzres:['you','tr'],lbres:['m','sci'],slres:['you','tr'],toothres:['you','tr','sci'],biteres:['you','sci'],emres:['you','tr'],wres:['you','ai','tr']};
function lensInit(){Object.keys(LMAP).forEach(function(id){var el=document.getElementById(id);if(!el)return;
 var put=function(){if(!el.textContent.trim()||el.querySelector(':scope > .lens'))return;var d=document.createElement('div');d.className='lens';d.setAttribute('data-noi18n','1');d.innerHTML=lensChips(LMAP[id]);el.insertBefore(d,el.firstChild)};
 new MutationObserver(function(){put()}).observe(el,{childList:true});put()})}

/* ---------- modest capture tips ---------- */
var MOD={
 tongue:[T('تصوير بخصوصية','Private, modest capture','Captura privada y discreta'),T('نحتاج الفم واللسان بس، ما يحتاج يطلع وجهك كامل. قرّب الجوال وخلّ الصورة من الأنف لتحت. الصورة ما تطلع من جهازك.','We only need the mouth and tongue, not your whole face. Hold the phone close and frame from the nose down. The photo never leaves your device.','Solo necesitamos la boca y la lengua, no toda la cara. Acerca el teléfono y encuadra desde la nariz hacia abajo. La foto nunca sale de tu dispositivo.')],
 eye:[T('تصوير بخصوصية','Private, modest capture','Captura privada y discreta'),T('نحتاج العين بس. تقدرين تلبسين الحجاب أو النقاب وتطلعين العين لحالها. الصورة تتحلل على جهازك وما تنرفع.','We only need the eye. You can keep your hijab or niqab on and show just the eye. The photo is analysed on your device and never uploaded.','Solo necesitamos el ojo. Puedes llevar hiyab o nicab y mostrar solo el ojo. La foto se analiza en tu dispositivo y no se sube.')],
 face:[T('تصوير بخصوصية','Private, modest capture','Captura privada y discreta'),T('الحجاب ما يأثر: نحتاج من الجبهة للذقن بس. لو تفضلين، خلّي وحدة من أهلك تصورك. الصورة ما تطلع من جهازك أبداً.','A hijab is fine: we only need forehead to chin. If you prefer, ask a woman in your family to take the photo. The photo never leaves your device.','El hiyab no afecta: solo necesitamos de la frente a la barbilla. Si prefieres, pide a una mujer de tu familia que tome la foto. La foto nunca sale de tu dispositivo.')],
 posture:[T('تصوير بخصوصية','Private, modest capture','Captura privada y discreta'),T('البس ملابس رياضة أو عباية مع حزام خفيف عند الخصر عشان تبان الأكتاف والورك والركب. الوجه مو ضروري: لو غطيته ممكن ما تطلع قراءة تقدّم الرأس بس، والباقي يطلع. صوّر في غرفة مقفلة، والصورة ما تطلع من جهازك.','Wear sportswear, or an abaya with a light belt at the waist so shoulders, hips and knees show. The face is not needed: covering it may only skip the forward-head reading. Take it in a private room; the photo never leaves your device.','Usa ropa deportiva, o una abaya con un cinturón ligero en la cintura para que se vean hombros, caderas y rodillas. La cara no es necesaria: si la cubres, quizá solo falte la lectura de cabeza adelantada. Hazla en una habitación privada; la foto nunca sale de tu dispositivo.')],
 vitals:[T('تصوير بخصوصية','Private, modest capture','Captura privada y discreta'),T('القراءة تحتاج الجبهة والخدود. الحجاب ما يأثر، بس خلّ الجبهة مكشوفة شوي. الفيديو يتحلل على جهازك وما ينحفظ.','The reading needs the forehead and cheeks. A hijab is fine; just keep a little of the forehead visible. The video is analysed on your device and not saved.','La lectura necesita la frente y las mejillas. El hiyab está bien; deja ver un poco la frente. El video se analiza en tu dispositivo y no se guarda.')]};
function modestInit(){Object.keys(MOD).forEach(function(id){var s=document.getElementById(id);if(!s||s.querySelector('.modest'))return;var c=s.querySelector('.card')||s;var d=document.createElement('details');d.className='modest';d.setAttribute('data-noi18n','1');d.innerHTML='<summary>🧕 '+esc(MOD[id][0])+'</summary><p class="note" style="margin-top:6px">'+esc(MOD[id][1])+'</p>';var h=c.querySelector('h2');if(h)h.parentNode.insertBefore(d,h.nextSibling);else c.insertBefore(d,c.firstChild)})}

/* ---------- Majlis mode: large text + simple tabs + the existing step-by-step guide, in one switch ---------- */
function setMaj(on){document.documentElement.classList.toggle('majlis',on);sv('bc_majlis',on?1:0);
 var big=document.getElementById('bcbig');if(big&&document.documentElement.classList.contains('bigtext')!==on)big.click();
 var o=document.getElementById('bcsimple');if(o)o.remove()}
function majlisInit(){if(ld('bc_majlis',0))document.documentElement.classList.add('majlis')}
function renderMaj(el){var on=document.documentElement.classList.contains('majlis');
 el.innerHTML='<p class="note">'+T('لكبار السن ولمن يحب الشي البسيط: خط كبير، أزرار كبيرة، نخفي الأقسام المتقدمة، ونمشي معك خطوة بخطوة وتقدر تسمع كل خطوة بصوت. وتقدر يساعدك أحد من أهلك، وكل النتائج تبقى على جهازك.','For older adults and anyone who likes it simple: large text, large buttons, advanced sections hidden, and we guide you step by step with each step read aloud. A family member can help, and all results stay on your device.','Para mayores y para quien prefiera lo sencillo: letra grande, botones grandes, secciones avanzadas ocultas, y te guiamos paso a paso leyendo cada paso en voz alta. Un familiar puede ayudarte, y todos los resultados se quedan en tu dispositivo.')+'</p><div class="row" style="margin-top:8px"><button type="button" id="mjon">'+(on?T('✖ طفّي وضع المجلس','✖ Turn Majlis mode off','✖ Desactivar el modo Majlis'):T('🛋️ شغّل وضع المجلس','🛋️ Turn on Majlis mode','🛋️ Activar el modo Majlis'))+'</button><button type="button" class="pchip" id="mjgo">'+T('👣 ابدأ معي خطوة بخطوة','👣 Guide me step by step','👣 Guíame paso a paso')+'</button></div>';
 el.querySelector('#mjon').onclick=function(){setMaj(!document.documentElement.classList.contains('majlis'));renderMaj(el)};
 el.querySelector('#mjgo').onclick=function(){if(!document.documentElement.classList.contains('majlis'))setMaj(true);var go=document.querySelector('header.hero .bgo');if(go){scrollTo({top:0});go.click()}}}
window.__W.add({id:'majlis',g:2,o:1,ic:'🛋️',t:T('وضع المجلس','Majlis mode','Modo Majlis'),s:T('خط كبير وخطوة بخطوة بالصوت، لكبار السن','Large text and voice-guided steps for older adults','Letra grande y pasos guiados por voz para mayores'),r:renderMaj});

/* ---------- Passport ---------- */
function txt(id){var e=document.getElementById(id);if(!e)return '';var c=e.cloneNode(true);c.querySelectorAll('.lens,.bcrest,button,script,style').forEach(function(x){x.remove()});return c.textContent.replace(/\s+/g,' ').trim()}
function firstB(id){var e=document.getElementById(id);if(!e)return '';var b=[].slice.call(e.querySelectorAll('b,h3,strong')).map(function(x){return x.textContent.trim()}).filter(function(x){return x&&x.length<90})[0];return b||''}
function snapshot(){var B=window.BCS||{},s={t:Date.now(),l:LG,m:{}},m=s.m;
 if(B.tongue&&B.tongue.ks)m.tongue=B.tongue.ks.length;
 if(B.eye)m.eye=1;
 if(B.face&&B.face.flags)m.face=(B.face.flags.length||0);
 if(B.posture&&B.posture.length!=null)m.posture=B.posture.length;
 if(B.vitals&&B.vitals.hr){m.hr=B.vitals.hr;if(B.vitals.rr)m.rr=B.vitals.rr}
 if(B.pain){m.pain=(B.pain.regs||[]).length;if(B.pain.none)m.pain=0}
 if(B.mizaj){s.miz=firstB('mzres')||B.mizaj.un}
 try{var LR=window.__labsResult?window.__labsResult():[];if(LR&&LR.length){m.labs=LR.filter(function(r){return r.st==='high'||r.st==='low'}).length}}catch(e){}
 var x=ld('bc_exp21',null);if(x&&x.r&&x.r.length){var L=x.r[x.r.length-1];['sleep','energy','pain','mood','digest'].forEach(function(k){if(L[k]!=null)m['r_'+k]=L[k]})}
 var mo=ld('bc_motion',null);if(mo&&mo.keys)m.motion=mo.keys.length;
 s.notes=['tr','er','fr','pr','pres','mzres','lbres'].map(function(id){var b=firstB(id);return b?[id,b]:null}).filter(Boolean);
 return Object.keys(m).length||s.miz?s:null}
function autoSnap(){var s=snapshot();if(!s)return;var P=ld('bc_pass',[]);var today=new Date().toDateString();var last=P[P.length-1];if(last&&new Date(last.t).toDateString()===today){P[P.length-1]=s}else P.push(s);sv('bc_pass',P.slice(-60))}
var MET=[['tongue',['ملاحظات اللسان','Tongue findings','Hallazgos de la lengua'],-1],['face',['علامات الوجه','Face signs','Signos faciales'],-1],['posture',['ملاحظات القوام','Posture notes','Notas de postura'],-1],['hr',['النبض','Pulse','Pulso'],0],['rr',['التنفس/دقيقة','Breaths/min','Respiraciones/min'],0],['pain',['أماكن الألم','Pain areas','Zonas de dolor'],-1],['labs',['تحاليل تحتاج انتباه','Labs needing attention','Análisis a vigilar'],-1],['motion',['ملاحظات الحركة','Movement notes','Notas de movimiento'],-1],['r_sleep',['النوم /١٠','Sleep /10','Sueño /10'],1],['r_energy',['الطاقة /١٠','Energy /10','Energía /10'],1],['r_pain',['الألم /١٠','Pain /10','Dolor /10'],-1],['r_mood',['المزاج /١٠','Mood /10','Ánimo /10'],1],['r_digest',['الهضم /١٠','Digestion /10','Digestión /10'],1]];
function arrow(a,b,dir){if(a==null||b==null)return '';if(a===b)return '<span class="note">=</span>';var better=dir===0?null:(dir>0?b>a:b<a);return '<span class="'+(better==null?'':better?'up2':'dn2')+'">'+(b>a?'▲':'▼')+'</span>'}
function renderPass(el){var P=ld('bc_pass',[]);
 var h='<p class="note">'+T('كل ما تخلّص فحص، افتح هالتبويب أو اضغط «احفظ صفحة اليوم». مع الوقت تشوف وش تحسّن ووش ما تغيّر.','Each time you finish a check, open this tab or press «Save today\'s page». Over time you will see what improved and what did not change.','Cada vez que termines un chequeo, abre esta pestaña o pulsa «Guardar la página de hoy». Con el tiempo verás qué mejoró y qué no cambió.')+'</p>';
 h+='<div class="row" style="margin:8px 0"><button type="button" id="psave">'+T('📌 احفظ صفحة اليوم','📌 Save today\'s page','📌 Guardar la página de hoy')+'</button><button type="button" class="pchip" id="pprint">'+T('🖨️ اطبع أو احفظ PDF','🖨️ Print or save PDF','🖨️ Imprimir o guardar PDF')+'</button><button type="button" class="pchip" id="pcopy">'+T('📋 انسخ الملخص','📋 Copy summary','📋 Copiar resumen')+'</button><button type="button" class="pchip" id="pdel">'+T('🗑️ امسح الجواز','🗑️ Erase passport','🗑️ Borrar pasaporte')+'</button></div>';
 if(!P.length){h+='<div class="item"><b>'+T('جوازك فاضي للحين','Your passport is empty','Tu pasaporte está vacío')+'</b><span class="note">'+T('سوّ أي فحص (اللسان، النبض، الألم، المزاج...) وارجع هنا.','Do any check (tongue, pulse, pain, temperament…) and come back here.','Haz cualquier chequeo (lengua, pulso, dolor, temperamento…) y vuelve aquí.')+'</span></div>';el.innerHTML=h;wirePass(el);return}
 var A=P[0],Z=P[P.length-1];
 h+='<div class="wk" style="margin:8px 0;background:linear-gradient(135deg,color-mix(in srgb,var(--gold) 14%,transparent),transparent)"><b>🛂 '+T('جواز العافية','Wellness passport','Pasaporte de bienestar')+'</b><span class="note">'+num(P.length)+T(' صفحة · من ',' pages · from ',' páginas · desde ')+dstr(A.t)+T(' إلى ',' to ',' hasta ')+dstr(Z.t)+'</span>'+(Z.miz?'<div style="margin-top:6px">🌿 '+esc(Z.miz)+'</div>':'')+'</div>';
 if(P.length>1){h+='<h3 style="margin:12px 0 6px">'+T('أول صفحة مقابل آخر صفحة','First page vs latest page','Primera página frente a la última')+'</h3><table><tr><th></th><th>'+dstr(A.t)+'</th><th>'+dstr(Z.t)+'</th><th></th></tr>';
  MET.forEach(function(M){var a=A.m[M[0]],b=Z.m[M[0]];if(a==null&&b==null)return;h+='<tr><td>'+esc(T(M[1][0],M[1][1],M[1][2]))+'</td><td>'+(a==null?'–':num(a))+'</td><td>'+(b==null?'–':num(b))+'</td><td>'+arrow(a,b,M[2])+'</td></tr>'});
  h+='</table><p class="note">'+T('▲▼ بالأخضر يعني تحسّن، وبالأحمر يعني يحتاج انتباه. التغيير ما يعني تشخيص؛ ناقشه مع الدكتور.','Green ▲▼ means better, red means it needs attention. A change is not a diagnosis; discuss it with the doctor.','▲▼ en verde significa mejor, en rojo necesita atención. Un cambio no es un diagnóstico; coméntalo con el médico.')+'</p>'}
 h+='<h3 style="margin:12px 0 6px">'+T('صفحات الجواز','Passport pages','Páginas del pasaporte')+'</h3>';
 P.slice().reverse().slice(0,12).forEach(function(s){var parts=MET.filter(function(M){return s.m[M[0]]!=null}).map(function(M){return '<span class="wtag">'+esc(T(M[1][0],M[1][1],M[1][2]))+': '+num(s.m[M[0]])+'</span>'}).join('');
  h+='<div class="wk" style="margin:6px 0"><b>📅 '+dstr(s.t)+'</b>'+(s.miz?'<span class="wtag">🌿 '+esc(s.miz)+'</span>':'')+parts+((s.notes||[]).length?'<div class="note">'+s.notes.map(function(n){return esc(n[1])}).join(' · ')+'</div>':'')+'</div>'});
 el.innerHTML=h;wirePass(el)}
function passText(){var P=ld('bc_pass',[]);return T('جواز العافية — Remedy Wellness','Wellness passport — Remedy Wellness','Pasaporte de bienestar — Remedy Wellness')+'\n'+P.map(function(s){return dstr(s.t)+(s.miz?' · '+s.miz:'')+'\n'+MET.filter(function(M){return s.m[M[0]]!=null}).map(function(M){return '  '+T(M[1][0],M[1][1],M[1][2])+': '+s.m[M[0]]}).join('\n')}).join('\n\n')+'\n\n'+T('للتثقيف فقط، مو تشخيص.','For education only, not a diagnosis.','Solo educativo, no es un diagnóstico.')}
function wirePass(el){var q=function(s){return el.querySelector(s)};
 if(q('#psave'))q('#psave').onclick=function(){autoSnap();var s=ld('bc_pass',[]);renderPass(el);if(!s.length){var n=document.createElement('p');n.className='note';n.textContent=T('ما فيه نتائج نحفظها للحين.','There are no results to save yet.','Todavía no hay resultados para guardar.');el.appendChild(n)}};
 if(q('#pprint'))q('#pprint').onclick=function(){var w=window.open('','_blank');if(!w)return;w.document.write('<!doctype html><meta charset="utf-8"><title>Passport</title><body dir="'+(LG==='ar'?'rtl':'ltr')+'" style="font-family:system-ui;padding:24px;white-space:pre-wrap;line-height:1.6"><div style="border:2px solid #b08d57;border-radius:10px;padding:8px 12px;margin-bottom:14px"><b>'+esc(T('ليس سجلاً طبياً ولا تشخيصاً','Not a medical record or a diagnosis','No es un historial médico ni un diagnóstico'))+'</b><br>'+esc(T('طُبع: ','Printed: ','Impreso: ')+new Date().toLocaleString())+'<br>'+esc(T('الأرقام خليط: بعضها مقاس، وبعضها تقدير ذكاء اصطناعي، وبعضها من إجاباتك.','The numbers are mixed: some measured, some AI estimates, some from your answers.','Los números son mixtos: algunos medidos, algunos estimaciones de IA, algunos de tus respuestas.'))+'</div>'+esc(passText())+'</body>');w.document.close();setTimeout(function(){try{w.print()}catch(e){}},300)};
 if(q('#pcopy'))q('#pcopy').onclick=function(){try{navigator.clipboard.writeText(passText());q('#pcopy').textContent='✓'}catch(e){}};
 if(q('#pdel'))q('#pdel').onclick=function(){if(q('#pdel').dataset.k){localStorage.removeItem('bc_pass');renderPass(el)}else{q('#pdel').dataset.k='1';q('#pdel').textContent=T('اضغط مرة ثانية للتأكيد','Press again to confirm','Pulsa otra vez para confirmar')}}}
window.__W.add({id:'pass',g:1,o:1,ic:'🛂',t:T('جواز العافية','Wellness passport','Pasaporte de bienestar'),s:T('نتائجك بالتاريخ، وقارن قبل وبعد','Your results by date, compare before and after','Tus resultados por fecha, compara antes y después'),r:renderPass});

/* ---------- 21-day experiment ---------- */
var HAB=[['walk',T('مشي ١٠ دقايق بعد الأكل','10-minute walk after meals','Caminar 10 minutos después de comer')],['sleep',T('النوم قبل ١١ بالليل','Asleep before 11 pm','Dormir antes de las 11 pm')],['screens',T('بدون شاشات قبل النوم بساعة','No screens an hour before bed','Sin pantallas una hora antes de dormir')],['chew',T('امضغ كل لقمة ٢٠ مرة','Chew each bite 20 times','Mastica cada bocado 20 veces')],['water',T('٨ أكواب ماي موزعة على اليوم','8 glasses of water spread through the day','8 vasos de agua repartidos en el día')],['breath',T('تنفّس ٥ دقايق (شهيق ٤، زفير ٦)','5 minutes of breathing (in 4, out 6)','5 minutos de respiración (inhala 4, exhala 6)')],['sugar',T('بدون سكر مضاف','No added sugar','Sin azúcar añadido')],['dental',T('علاج سن أو تنظيف عند طبيب الأسنان، وأراقب الأعراض','Dental treatment or cleaning, and I watch my symptoms','Tratamiento o limpieza dental, y observo mis síntomas')],['moves',T('تمارين حالتي كل يوم','My condition\'s exercises every day','Los ejercicios de mi afección cada día')]];
var RAT=[['sleep',T('النوم','Sleep','Sueño'),1],['energy',T('الطاقة','Energy','Energía'),1],['pain',T('الألم','Pain','Dolor'),-1],['mood',T('المزاج','Mood','Ánimo'),1],['digest',T('الهضم','Digestion','Digestión'),1]];
function render21(el){var X=ld('bc_exp21',null);var h='';
 if(!X){h='<p class="note">'+T('اختر عادة وحدة أو ثنتين، وقيّم نفسك اليوم. بعد ٧ و١٤ و٢١ يوم نقيّم مرة ثانية ونشوف الفرق، حتى اللي ما تغيّر.','Pick one or two habits and rate yourself today. After 7, 14 and 21 days we rate again and see the difference, including what did not change.','Elige uno o dos hábitos y valórate hoy. A los 7, 14 y 21 días valoramos otra vez y vemos la diferencia, incluso lo que no cambió.')+'</p><div class="wgrid">'+HAB.map(function(x){return '<label class="wk"><input type="checkbox" value="'+x[0]+'"> '+esc(x[1])+'</label>'}).join('')+'</div><h3 style="margin:12px 0 4px">'+T('قيّم نفسك اليوم (٠–١٠)','Rate yourself today (0–10)','Valórate hoy (0–10)')+'</h3>'+rates({})+'<button type="button" id="xgo" style="margin-top:10px">'+T('ابدأ التجربة','Start the experiment','Empezar el experimento')+'</button>';
  el.innerHTML=h;el.querySelector('#xgo').onclick=function(){var hb=[].slice.call(el.querySelectorAll('.wgrid input:checked')).map(function(i){return i.value});if(!hb.length){alertBox(el,T('اختر عادة وحدة على الأقل.','Pick at least one habit.','Elige al menos un hábito.'));return}var r=readRates(el);r.d=0;r.t=Date.now();sv('bc_exp21',{s:Date.now(),h:hb,r:[r],tick:{}});render21(el)};wireRates(el);return}
 var day=Math.floor((Date.now()-X.s)/DAY);var dayN=Math.min(21,day+1);var due=[7,14,21].filter(function(d){return day>=d&&!X.r.some(function(r){return r.d===d})});
 h+='<div class="wk"><b>🧪 '+T('اليوم ','Day ','Día ')+num(dayN)+T(' من ٢١',' of 21',' de 21')+'</b><div class="wbar" style="margin-top:6px"><i style="width:'+Math.round(dayN/21*100)+'%"></i></div><div style="margin-top:6px">'+X.h.map(function(k){var x=HAB.find(function(y){return y[0]===k});return '<span class="wtag">'+esc(x?x[1]:k)+'</span>'}).join('')+'</div></div>';
 var tk=X.tick||{},todayK=new Date().toDateString();h+='<label class="wk" style="display:block;margin:8px 0"><input type="checkbox" id="xtick" '+(tk[todayK]?'checked':'')+'> '+T('سويت عاداتي اليوم','I did my habits today','Hice mis hábitos hoy')+' <span class="note">('+num(Object.keys(tk).length)+T(' يوم',' days',' días')+')</span></label>';
 if(due.length){h+='<div class="item amber"><b>'+T('وقت التقييم: اليوم ','Rating time: day ','Hora de valorar: día ')+num(due[0])+'</b>'+rates(X.r[X.r.length-1])+'<button type="button" id="xrate" style="margin-top:8px">'+T('احفظ التقييم','Save rating','Guardar valoración')+'</button></div>'}
 var A=X.r[0],Z=X.r[X.r.length-1];
 if(X.r.length>1){h+='<h3 style="margin:12px 0 6px">'+T('النتيجة للحين','Results so far','Resultados hasta ahora')+'</h3><table><tr><th></th><th>'+T('البداية','Start','Inicio')+'</th><th>'+T('اليوم ','Day ','Día ')+num(Z.d)+'</th><th></th></tr>';var same=[];
  RAT.forEach(function(R){var a=A[R[0]],b=Z[R[0]];if(a===b)same.push(R[1]);h+='<tr><td>'+esc(R[1])+'</td><td>'+num(a)+'</td><td>'+num(b)+'</td><td>'+arrow(a,b,R[2])+'</td></tr>'});h+='</table>';
  if(same.length)h+='<p class="note">'+T('ما تغيّر: ','Did not change: ','No cambió: ')+esc(same.join('، '))+'. '+T('هذا مهم بعد: يعني نجرب شي ثاني لهالجانب.','This matters too: it means we try something else for that area.','Esto también importa: significa probar otra cosa para esa área.')+'</p>'}
 h+='<p class="note">'+T('هذي تجربة شخصية للتثقيف، مو دراسة ولا علاج. إذا الأعراض زادت، راجع طبيب.','This is a personal experiment for education, not a study or a treatment. If symptoms get worse, see a doctor.','Es un experimento personal educativo, no un estudio ni un tratamiento. Si los síntomas empeoran, consulta a un médico.')+'</p><button type="button" class="pchip" id="xnew">'+T('ابدأ تجربة جديدة','Start a new experiment','Empezar un experimento nuevo')+'</button>';
 el.innerHTML=h;wireRates(el);
 el.querySelector('#xtick').onchange=function(e){var x=ld('bc_exp21',X);x.tick=x.tick||{};if(e.target.checked)x.tick[todayK]=1;else delete x.tick[todayK];sv('bc_exp21',x);render21(el)};
 var xr=el.querySelector('#xrate');if(xr)xr.onclick=function(){var r=readRates(el);r.d=due[0];r.t=Date.now();var x=ld('bc_exp21',X);x.r.push(r);sv('bc_exp21',x);render21(el)};
 var xn=el.querySelector('#xnew');xn.onclick=function(){if(xn.dataset.k){localStorage.removeItem('bc_exp21');render21(el)}else{xn.dataset.k='1';xn.textContent=T('اضغط مرة ثانية: التجربة الحالية بتنمسح','Press again: the current experiment will be erased','Pulsa otra vez: se borrará el experimento actual')}}}
function rates(v){return RAT.map(function(R){var x=v&&v[R[0]]!=null?v[R[0]]:5;return '<div class="rate"><span>'+esc(R[1])+(R[2]<0?' <small class="note">('+T('٠ ما فيه، ١٠ أقوى','0 none, 10 worst','0 nada, 10 el peor')+')</small>':'')+'</span><b data-o="'+R[0]+'">'+num(x)+'</b><input type="range" min="0" max="10" value="'+x+'" data-r="'+R[0]+'" style="grid-column:1/-1"></div>'}).join('')}
function wireRates(el){el.querySelectorAll('input[data-r]').forEach(function(i){i.oninput=function(){var o=el.querySelector('b[data-o="'+i.dataset.r+'"]');if(o)o.textContent=num(i.value)}})}
function readRates(el){var r={};el.querySelectorAll('input[data-r]').forEach(function(i){r[i.dataset.r]=+i.value});return r}
function alertBox(el,m){var p=el.querySelector('.walert');if(!p){p=document.createElement('p');p.className='note walert';p.style.color='var(--hot)';el.appendChild(p)}p.textContent=m}
window.__W.add({id:'exp21',g:1,o:2,ic:'🧪',t:T('تجربة ٢١ يوم','21-day experiment','Experimento de 21 días'),s:T('نوم وطاقة وألم ومزاج وهضم: قبل وبعد','Sleep, energy, pain, mood, digestion: before and after','Sueño, energía, dolor, ánimo, digestión: antes y después'),r:render21});
window.__W.start21=function(hab){var x=ld('bc_exp21',null);openMod('exp21');if(!x&&hab){setTimeout(function(){var c=document.querySelector('#wm_exp21 input[value="'+hab+'"]');if(c)c.checked=true},200)}};

/* ---------- Movement mirror ---------- */
function renderMirror(el){var H=ld('bc_motion_hist',[]);var one=ld('bc_motion',null);if(one&&!H.some(function(r){return r.t===one.t}))H.push(one);
 var h='<p class="note">'+T('سجّل حركتك (قرفصاء أو مشي أو وقفة) في «تحليل الحركة»، وبعد أسابيع سجّل مرة ثانية. هنا نحطهم جنب بعض. هذي مقارنة للتثقيف، مو تشخيص.','Record your movement (squat, walk or stance) in «Movement analysis», then again weeks later. Here we put them side by side. This is an educational comparison, not a diagnosis.','Graba tu movimiento (sentadilla, marcha o postura) en «Análisis de movimiento» y repítelo semanas después. Aquí los ponemos lado a lado. Es una comparación educativa, no un diagnóstico.')+'</p><a class="up" href="./move.html" style="text-decoration:none;margin:6px 0">'+T('🎥 افتح تحليل الحركة','🎥 Open movement analysis','🎥 Abrir análisis de movimiento')+'</a>';
 if(H.length<2){h+='<div class="item" style="margin-top:8px"><b>'+(H.length?T('عندك تسجيل واحد','You have one recording','Tienes una grabación'):T('ما فيه تسجيلات للحين','No recordings yet','Aún no hay grabaciones'))+'</b><span class="note">'+T('نحتاج تسجيلين عشان نقارن.','We need two recordings to compare.','Necesitamos dos grabaciones para comparar.')+'</span></div>';el.innerHTML=h;return}
 H.sort(function(a,b){return a.t-b.t});var opt=function(sel){return H.map(function(r,i){return '<option value="'+i+'"'+(i===sel?' selected':'')+'>'+dstr(r.t)+' · '+esc(r.label||r.mode||'')+'</option>'}).join('')};
 h+='<div class="row" style="margin:10px 0"><select id="mA">'+opt(0)+'</select><select id="mB">'+opt(H.length-1)+'</select></div><div id="mOut" class="wgrid"></div>';el.innerHTML=h;
 var draw=function(){var a=H[+el.querySelector('#mA').value],b=H[+el.querySelector('#mB').value];var ka=a.keys||[],kb=b.keys||[];
  var gone=ka.filter(function(k){return kb.indexOf(k)<0}),nw=kb.filter(function(k){return ka.indexOf(k)<0});
  var K={shoulder:T('الأكتاف مو مستوية','Shoulders not level','Hombros desnivelados'),pelvis:T('الحوض مو مستوي','Hips not level','Caderas desniveladas'),shift:T('الجسم مايل لجهة','Upper body shifts to one side','Tronco desplazado a un lado'),forward_head:T('الرأس متقدّم','Forward head','Cabeza adelantada'),valgus:T('الركب تدخل لداخل','Knees move inward','Rodillas hacia dentro')};
  el.querySelector('#mOut').innerHTML='<div class="wk"><b>'+dstr(a.t)+'</b>'+(a.lines||[]).map(function(l){return '<div class="note">'+esc(l)+'</div>'}).join('')+'</div><div class="wk"><b>'+dstr(b.t)+'</b>'+(b.lines||[]).map(function(l){return '<div class="note">'+esc(l)+'</div>'}).join('')+'</div><div class="wk" style="grid-column:1/-1">'+(gone.length?'<div class="up2">✓ '+T('ما عاد يطلع: ','No longer showing: ','Ya no aparece: ')+gone.map(function(k){return esc(K[k]||k)}).join('، ')+'</div>':'')+(nw.length?'<div class="dn2">• '+T('جديد: ','New: ','Nuevo: ')+nw.map(function(k){return esc(K[k]||k)}).join('، ')+'</div>':'')+(!gone.length&&!nw.length?'<div class="note">'+T('نفس الملاحظات في التسجيلين.','Same notes in both recordings.','Las mismas notas en ambas grabaciones.')+'</div>':'')+'<p class="note">'+T('زاوية الكاميرا والملابس تغيّر الأرقام؛ صوّر بنفس المكان والملابس كل مرة.','Camera angle and clothing change the numbers; record in the same place and clothes each time.','El ángulo de la cámara y la ropa cambian los números; graba en el mismo lugar y con la misma ropa cada vez.')+'</p></div>'};
 el.querySelector('#mA').onchange=draw;el.querySelector('#mB').onchange=draw;draw()}
window.__W.add({id:'mirror',g:1,o:3,ic:'🪞',t:T('مرآة الحركة','Movement mirror','Espejo de movimiento'),s:T('قارن تسجيلين لحركتك بتاريخين مختلفين','Compare two recordings of your movement on different dates','Compara dos grabaciones de tu movimiento en fechas distintas'),r:renderMirror});

if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(build,60)});else setTimeout(build,60);
})();
