/* Remedy Body Check — the simple path: safety check first, then quick scan, signs, health page, labs.
   Everything stays on the device. Wellness education, not diagnosis. */
(function(){
'use strict';
var LG=function(){return window.__LANG||'ar'};
var T=function(a,e,s){var l=LG();return l==='en'?e:l==='es'?(s||e):a};
var ld=function(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
var sv=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};

/* ---------- safety check ---------- */
var Q=[
 ['chest',T('ألم في الصدر أو ضيق نفس قوي الحين؟','Chest pain or strong shortness of breath right now?','¿Dolor de pecho o falta de aire fuerte ahora mismo?'),'911'],
 ['stroke',T('ضعف أو تنميل مفاجئ في جهة من الجسم، أو صعوبة في الكلام، أو ميلان في الوجه؟','Sudden weakness or numbness on one side, trouble speaking, or a drooping face?','¿Debilidad o adormecimiento repentino de un lado, dificultad para hablar o la cara caída?'),'911'],
 ['bleed',T('نزيف قوي، أو دم في القيء أو البراز، أو براز أسود؟','Heavy bleeding, blood in vomit or stool, or black stool?','¿Sangrado fuerte, sangre en el vómito o las heces, o heces negras?'),'911'],
 ['fever',T('حرارة عالية مع تيبّس في الرقبة أو تشوّش أو نعاس شديد؟','High fever with a stiff neck, confusion or severe drowsiness?','¿Fiebre alta con rigidez de cuello, confusión o mucha somnolencia?'),'911'],
 ['leg',T('رجل وحدة منتفخة فجأة وحمرا وحارة وتوجع؟','One leg suddenly swollen, red, warm and painful?','¿Una pierna de repente hinchada, roja, caliente y dolorosa?'),'911'],
 ['yellow',T('اصفرار جديد في العين أو الجلد، أو بول غامق جداً؟','New yellowing of the eyes or skin, or very dark urine?','¿Color amarillo nuevo en ojos o piel, u orina muy oscura?'),'dr'],
 ['pain',T('ألم شديد جديد ما تعرف سببه، أو ألم بطن قوي ما يروح؟','New severe pain with no known cause, or strong belly pain that will not go away?','¿Dolor fuerte nuevo sin causa conocida, o dolor de barriga fuerte que no se va?'),'dr'],
 ['self',T('تفكر تأذي نفسك أو إن حياتك ما تستاهل؟','Thinking of hurting yourself, or that life is not worth living?','¿Piensas en hacerte daño o que la vida no vale la pena?'),'988']
];
function safetyHTML(){var S=ld('bc_safety',null)||{a:{}};
 var h='<div class="card" id="pathsafe" style="margin:10px 0"><h2 style="margin:0 0 4px">🛡️ '+T('الخطوة ١: فحص السلامة','Step 1: Safety check','Paso 1: Control de seguridad')+'</h2><p class="note">'+T('قبل أي قراءة، نتأكد إن ما فيه شي يحتاج طبيب أو طوارئ الحين. جاوب بـ«لا» أو «إيه».','Before any reading, we make sure nothing needs a doctor or emergency care right now. Answer «no» or «yes».','Antes de cualquier lectura, comprobamos que nada necesita un médico o urgencias ahora. Responde «no» o «sí».')+'</p>';
 h+=Q.map(function(q){var v=S.a[q[0]];return '<div class="item" style="display:flex;justify-content:space-between;gap:8px;align-items:center"><span>'+esc(q[1])+'</span><span style="display:flex;gap:6px;flex-shrink:0"><button type="button" class="pchip'+(v===0?' on':'')+'" data-sq="'+q[0]+'" data-v="0">'+T('لا','No','No')+'</button><button type="button" class="pchip'+(v===1?' on':'')+'" data-sq="'+q[0]+'" data-v="1">'+T('إيه','Yes','Sí')+'</button></span></div>'}).join('');
 h+='<div id="pathsafeout"></div></div>';return h}
function safetyFlags(){var S=ld('bc_safety',null);if(!S)return [];return Q.filter(function(q){return S.a[q[0]]===1})}
window.__safetyFlags=safetyFlags;
function redHTML(fl){if(!fl.length)return '';var lvl=fl.some(function(q){return q[2]==='911'})?'911':fl.some(function(q){return q[2]==='988'})?'988':'dr';
 var h='<div class="item" style="border:2px solid #b0442f;background:#b0442f14;margin-top:8px"><b style="color:#b0442f;font-size:17px">';
 if(lvl==='911')h+='🚑 '+T('اتصل بالطوارئ ٩١١ الحين، أو روح لأقرب طوارئ.','Call 911 now, or go to the nearest emergency room.','Llama al 911 ahora o ve a la sala de urgencias más cercana.');
 else if(lvl==='988')h+='💛 '+T('اتصل أو ارسل رسالة لـ ٩٨٨ الحين (خط الأزمات في أمريكا، ٢٤ ساعة). وإذا أنت في خطر الحين، اتصل ٩١١.','Call or text 988 now (the US crisis line, 24 hours). If you are in danger right now, call 911.','Llama o escribe al 988 ahora (línea de crisis de EE. UU., 24 horas). Si estás en peligro ahora, llama al 911.');
 else h+='🩺 '+T('شوف طبيب اليوم أو بكرة بالكثير.','See a doctor today, or tomorrow at the latest.','Ve a un médico hoy o, como mucho, mañana.');
 h+='</b>';if(fl.some(function(q){return q[2]==='988'})&&lvl==='911')h+='<span class="note">💛 '+T('وإذا تفكر تأذي نفسك: ٩٨٨.','And if you are thinking of hurting yourself: 988.','Y si piensas en hacerte daño: 988.')+'</span>';
 h+='<span class="note">'+T('القراءات التقليدية في الموقع ما تنفع في هالحالة، ولا تأخر طلب المساعدة عشانها.','The traditional readings on this site do not help in this situation; do not delay getting help because of them.','Las lecturas tradicionales de este sitio no sirven en esta situación; no retrases pedir ayuda por ellas.')+'</span>';
 h+='<span style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><a class="pchip" href="tel:911" style="text-decoration:none">📞 911</a><a class="pchip" href="tel:988" style="text-decoration:none">💛 988</a><a class="pchip" href="https://dralqasem.janeapp.com" target="_blank" rel="noopener" style="text-decoration:none">🩺 '+T('احجز مع الدكتور','Book with the doctor','Reserva con el médico')+'</a></span></div>';return h}
function drawSafe(){var o=document.getElementById('pathsafeout');if(!o)return;var S=ld('bc_safety',null);var done=S&&Q.every(function(q){return S.a[q[0]]===0||S.a[q[0]]===1});var fl=safetyFlags();
 if(fl.length)o.innerHTML=redHTML(fl)+'<div class="row" style="margin-top:8px"><button type="button" class="pchip" data-pgo="next">'+T('فهمت، كمّل للخطوة الجاية ←','Understood, go to the next step →','Entendido, ir al siguiente paso →')+'</button></div>';
 else if(done)o.innerHTML='<div class="item" style="margin-top:8px;border-color:#2f7a66"><b style="color:#2f7a66">✅ '+T('ما فيه علامات خطر. يلا نكمّل.','No warning signs. Let\'s continue.','Sin señales de alarma. Sigamos.')+'</b><span class="row" style="margin-top:6px"><button type="button" class="pchip" data-pgo="next">'+T('الخطوة الجاية ←','Next step →','Siguiente paso →')+'</button></span></div>';
 else o.innerHTML='<p class="note" style="margin-top:6px">'+T('باقي ','Left: ','Faltan: ')+(Q.length-Q.filter(function(q){return S&&(S.a[q[0]]===0||S.a[q[0]]===1)}).length)+'</p>'}

/* ---------- the path ---------- */
function hasBCS(k){var B=window.BCS||{};return !!B[k]}
var STEPS=[
 {id:'safe',ic:'🛡️',t:function(){return T('السلامة','Safety','Seguridad')},s:function(){return T('٨ أسئلة، دقيقة وحدة','8 questions, one minute','8 preguntas, un minuto')},done:function(){var S=ld('bc_safety',null);return !!S&&Q.every(function(q){return S.a[q[0]]===0||S.a[q[0]]===1})},go:function(){openSafe()}},
 {id:'scan',ic:'📸',t:function(){return T('الفحص السريع','Quick scan','Escaneo rápido')},s:function(){return T('صورة لسانك ووجهك','Your tongue and face photo','Foto de tu lengua y cara')},done:function(){return hasBCS('tongue')||hasBCS('face')||ld('bc_p_scan',0)},go:function(){sv('bc_p_scan',1);var g=document.querySelector('header.hero .bgo');if(g)g.click();else tab('tongue')}},
 {id:'signs',ic:'🗺️',t:function(){return T('علاماتك','Your signs','Tus señales')},s:function(){return T('علّم اللي تشوفه في جسمك وقدمك','Tick what you notice on your body and feet','Marca lo que notas en tu cuerpo y pies')},done:function(){return (ld('bc_ogs',[])||[]).length>0||(ld('bc_feet',[])||[]).length>0},go:function(){if(window.__W&&window.__W.open)window.__W.open('ogsigns')}},
 {id:'page',ic:'🌿',t:function(){return T('صفحتي الصحية','My health page','Mi página de salud')},s:function(){return T('صفحتك الشخصية: جسمك، نوعك، أكلك وخطتك','Your personal page: your body, your type, your food and your plan','Tu página personal: tu cuerpo, tu tipo, tu comida y tu plan')},done:function(){return !!ld('bc_p_page',0)},go:function(){sv('bc_p_page',1);location.href='page/'+(ld('bc_sex','')==='f'?'f.html':'')}},
 {id:'map',ic:'🧭',t:function(){return T('خريطتي الصحية','My health map','Mi mapa de salud')},s:function(){return T('كل نتايجك وكل المدارس في مكان واحد','All your results and every school in one place','Todos tus resultados y todas las escuelas en un lugar')},done:function(){return !!ld('bc_p_map',0)},go:function(){sv('bc_p_map',1);if(window.__hosOpen)window.__hosOpen();else tab('whole')}},
 {id:'labs',ic:'🧪',t:function(){return T('تحاليلي (اختياري)','My labs (optional)','Mis análisis (opcional)')},s:function(){return T('ارفع تحاليلك وشوف وش تقول كل مدرسة','Add your labs and see what each school says','Sube tus análisis y mira qué dice cada escuela')},done:function(){return hasBCS('labs')||!!ld('bc_labs',null)},go:function(){tab('labs')}}
];
function tab(id){var b=document.querySelector('.tabs button[data-t="'+id+'"]');if(b){b.click();setTimeout(function(){var s=document.getElementById(id);(s||b).scrollIntoView({behavior:'smooth',block:'start'})},60)}}
function nextStep(){for(var i=0;i<STEPS.length;i++)if(!STEPS[i].done())return STEPS[i];return null}
function pathHTML(){var n=nextStep();var dn=STEPS.filter(function(s){return s.done()}).length;
 var h='<div class="card" id="pathcard" style="margin-top:10px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:17px">🧭 '+T('مسارك السهل','Your easy path','Tu camino fácil')+'</b><span class="note">'+dn+' / '+STEPS.length+'</span></div>';
 h+='<div style="height:6px;border-radius:9px;background:#0001;margin:8px 0;overflow:hidden"><div style="height:100%;width:'+Math.round(dn/STEPS.length*100)+'%;background:#2f7a66"></div></div><ol style="list-style:none;padding:0;margin:0;display:grid;gap:6px">';
 STEPS.forEach(function(s,i){var d=s.done(),cur=n&&n.id===s.id;h+='<li><button type="button" data-pstep="'+s.id+'" style="width:100%;text-align:start;display:flex;gap:10px;align-items:center;padding:10px 12px;border-radius:12px;border:1px solid '+(cur?'#2f7a66':'#0002')+';background:'+(cur?'#2f7a6612':'transparent')+';cursor:pointer;font:inherit;color:inherit"><span style="font-size:20px">'+(d?'✅':s.ic)+'</span><span style="flex:1"><b style="display:block">'+(i+1)+'. '+esc(s.t())+'</b><span class="note">'+esc(s.s())+'</span></span>'+(cur?'<span class="pchip on">'+T('ابدأ','Start','Empezar')+'</span>':'')+'</button></li>'});
 h+='</ol><p class="note" style="margin-top:6px">'+T('كل شي يتحفظ في جوالك بس. هذا تثقيف وطب داعم، مو تشخيص ولا بديل عن الدواء، والجرعات يحددها طبيبك.','Everything stays on your phone. This is education and supportive medicine, not a diagnosis or a replacement for medication; your doctor sets any dose.','Todo se queda en tu teléfono. Es educación y medicina de apoyo, no un diagnóstico ni sustituto de la medicación; tu médico decide cualquier dosis.')+'</p></div>';return h}
function renderPath(){var host=document.getElementById('starthere');if(!host)return;var w=document.getElementById('pathwrap');if(!w){w=document.createElement('div');w.id='pathwrap';host.parentNode.insertBefore(w,host);host.style.display='none'}w.innerHTML=pathHTML();renderBar()}
function openSafe(){var w=document.getElementById('pathwrap');if(!w)return;var s=document.getElementById('pathsafe');if(!s){w.insertAdjacentHTML('beforeend',safetyHTML());drawSafe()}document.getElementById('pathsafe').scrollIntoView({behavior:'smooth',block:'start'})}
/* floating next-step bar */
function renderBar(){var n=nextStep(),b=document.getElementById('pathbar');if(sessionStorage.getItem('bc_pbar_off')==='1'||!n||document.documentElement.classList.contains('jmode')){if(b)b.remove();return}
 if(!b){b=document.createElement('div');b.id='pathbar';b.setAttribute('data-noi18n','1');b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:72px;z-index:60;display:flex;gap:8px;align-items:center;background:#0e3b33;color:#f6efe0;border-radius:99px;padding:8px 10px 8px 14px;box-shadow:0 6px 24px #0005;max-width:92vw;font-size:14px';document.body.appendChild(b)}
 b.dir=LG()==='ar'?'rtl':'ltr';var dn=STEPS.filter(function(s){return s.done()}).length;
 b.innerHTML='<span style="opacity:.8">'+(dn+1)+'/'+STEPS.length+'</span><button type="button" data-pstep="'+n.id+'" style="background:#C8A96A;color:#1b1b1b;border:0;border-radius:99px;padding:6px 12px;font:inherit;font-weight:700;cursor:pointer">'+n.ic+' '+esc(n.t())+' '+(LG()==='ar'?'←':'→')+'</button><button type="button" id="pathbarx" aria-label="'+T('إخفاء','Hide','Ocultar')+'" style="background:none;border:0;color:#f6efe0;font-size:18px;cursor:pointer;padding:0 4px">×</button>'}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-pstep],[data-sq],[data-pgo],#pathbarx');if(!t)return;
 if(t.id==='pathbarx'){sessionStorage.setItem('bc_pbar_off','1');renderBar();return}
 if(t.dataset.sq){var S=ld('bc_safety',null)||{a:{}};S.a[t.dataset.sq]=+t.dataset.v;S.t=Date.now();sv('bc_safety',S);t.parentNode.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===t)});drawSafe();renderPathSoon();return}
 if(t.dataset.pgo==='next'){var s=document.getElementById('pathsafe');if(s)s.remove();renderPath();var n=nextStep();if(n)n.go();return}
 var st=STEPS.filter(function(s){return s.id===t.dataset.pstep})[0];if(st){e.preventDefault();st.go();renderPathSoon()}});
var tm;function renderPathSoon(){clearTimeout(tm);tm=setTimeout(function(){var keep=document.getElementById('pathsafe');var html=keep?keep.outerHTML:'';renderPath();if(html){document.getElementById('pathwrap').insertAdjacentHTML('beforeend',html);drawSafe()}},250)}
/* show safety flags at the top of the health page too */
function hosBanner(){var fl=safetyFlags();var h=document.getElementById('hos');if(!h)return;var x=document.getElementById('hossafe');if(!fl.length){if(x)x.remove();return}if(!x){x=document.createElement('div');x.id='hossafe';h.insertBefore(x,h.firstChild)}x.innerHTML=redHTML(fl)}
function wrapHos(){if(window.__hosOpen&&!window.__hosOpen.__p){var o=window.__hosOpen;window.__hosOpen=function(){var r=o.apply(this,arguments);sv('bc_p_map',1);setTimeout(hosBanner,300);renderPathSoon();return r};window.__hosOpen.__p=1}}
window.addEventListener('storage',renderPathSoon);
setInterval(function(){wrapHos();var b=document.getElementById('pathbar');if(b||!sessionStorage.getItem('bc_pbar_off'))renderBar()},2500);
function init(){renderPath();wrapHos();document.addEventListener('bc:lang',renderPath)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(init,300)});else setTimeout(init,300);
window.__path={STEPS:STEPS,Q:Q,render:renderPath,openSafe:openSafe,flags:safetyFlags};
})();
