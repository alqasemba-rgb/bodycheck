/* Remedy Body Check — mineral & vitamin pyramids. Five layers each, built from the foundation up.
   Tap an element: what it does, signs that may go with low levels, food, supplement forms, what to know,
   which test measures it, when and how to take it, and how it sits with your medicines.
   Facts from NIH Office of Dietary Supplements fact sheets. Education only: doses are decided with the doctor. */
(function(){'use strict';function go(){var W=window.__W;if(!W||!W.add){return setTimeout(go,50)}var T=W.T,esc=W.esc,ld=W.ld,sv=W.sv;
var P=null,SD=null,ld0=null,BOOK='https://dralqasem.janeapp.com';
function t3(a){return a?T(a[0],a[1],a[2]):''}
function load(){if(ld0)return ld0;ld0=Promise.all([fetch('data_pyr.json?v=1').then(function(r){return r.json()}),(window.__supData?window.__supData():Promise.resolve(null)).catch(function(){return null})]).then(function(a){P=a[0];SD=a[1]});return ld0}
var SEVO={avoid:0,caution:1,space:2},SEVL={avoid:['🔴','لا تجمعهم بدون طبيبك','Do not combine without your doctor','No combinar sin tu médico'],caution:['🟠','انتبه وراقب','Use caution and monitor','Precaución y vigilar'],space:['🟡','افصل بينهم بالوقت','Separate the timing','Separar los horarios']};
var TOP=22,ROWS=5;
function pyramid(kind){var tiers=P[kind].slice().reverse(),h='<div class="pyr" style="position:relative;max-width:520px;margin:12px auto 4px">';
 tiers.forEach(function(t,i){var a=TOP*(1-i/ROWS),b=TOP*(1-(i+1)/ROWS),lvl=ROWS-1-i;
  var bg=['linear-gradient(180deg,#b8955a,#a8844c)','linear-gradient(180deg,#c8a96a,#b8955a)','linear-gradient(180deg,#d6bb83,#c8a96a)','linear-gradient(180deg,#e4cfa2,#d6bb83)','linear-gradient(180deg,#f3e3bd,#e4cfa2)'][lvl];
  h+='<div style="clip-path:polygon('+a+'% 0,'+(100-a)+'% 0,'+(100-b)+'% 100%,'+b+'% 100%);background:'+bg+';min-height:86px;margin-top:3px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:6px calc('+b+'% + 6px) 8px">'+
   '<span style="font-size:12px;font-weight:700;color:#13261f;opacity:.85">'+t.ic+' '+esc(t3(t.n))+'</span><div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;margin-top:4px;max-width:calc(100% - '+(2*(a-b))+'%)">'+
   t.k.map(function(k){var e=P.E[k];return '<button type="button" class="pyc" data-pyk="'+k+'" aria-label="'+esc(t3(e.n))+'" style="min-height:40px;min-width:38px;padding:4px 6px;border-radius:11px;border:1px solid #13261f33;background:#fffaf0e6;color:#13261f;font-weight:800;font-size:14px;cursor:pointer">'+esc(e.y)+'</button>'}).join('')+'</div></div>'});
 h+='</div><p class="note" style="text-align:center;margin-top:2px">'+T('ابدأ من تحت: الأساس أول، والإضافية آخر شي. اضغط أي عنصر.','Start from the bottom: the foundation first, extras last. Tap any element.','Empieza por abajo: la base primero, los extras al final. Toca cualquier elemento.')+'</p>';
 h+='<div style="margin-top:8px">'+P[kind].map(function(t,i){return '<div class="item" style="margin-top:6px"><b>'+(i+1)+'. '+t.ic+' '+esc(t3(t.n))+'</b><span class="note">'+esc(t3(t.d))+'</span><span class="note">'+t.k.map(function(k){var e=P.E[k];return e.ic+' '+esc(t3(e.n))}).join(' · ')+'</span></div>'}).join('')+'</div>';
 return h}
function row(ic,lab,txt){return txt?'<span class="note" style="margin-top:6px">'+ic+' <b>'+esc(lab)+'</b> '+esc(txt)+'</span>':''}
function detail(k){var e=P.E[k],S=SD&&SD.SP.S[k],tm=SD&&SD.TM[k],h='<div class="wk" style="margin-top:10px;border-color:#C8A96A"><b style="font-size:18px">'+e.ic+' '+esc(t3(e.n))+(t3(e.n).indexOf(e.y)<0?' <span style="opacity:.7">('+esc(e.y)+')</span>':'')+'</b>';
 h+=row('🔧',T('وش يسوي:','What it does:','Qué hace:'),t3(e.role));
 h+=row('🔎',T('قد يرتبط نقصه بـ:','Low levels may go with:','La falta puede asociarse a:'),t3(e.low));
 h+='<span class="note" style="opacity:.75">'+T('هالعلامات لها أسباب كثيرة؛ التحليل يوضّح قبل المكمّل.','These signs have many causes; a test clarifies before any supplement.','Estas señales tienen muchas causas; el análisis aclara antes del suplemento.')+'</span>';
 h+=row('🥗',T('من الأكل:','From food:','En la comida:'),t3(e.food));
 h+=row('💊',T('أشكال المكمّل:','Supplement forms:','Formas de suplemento:'),t3(e.forms));
 if(e.know&&e.know.length)h+='<span class="note" style="margin-top:6px">💡 <b>'+T('اعرف هذا:','Good to know:','Conviene saber:')+'</b></span><ul style="margin:4px 0 0;padding-inline-start:20px">'+e.know.map(function(x){return '<li class="note" style="display:list-item">'+esc(t3(x))+'</li>'}).join('')+'</ul>';
 if(tm)h+='<div class="item" style="margin-top:8px;border-color:#C8A96A"><b>⏰ '+T('متى وكيف تاخذه','When and how to take it','Cuándo y cómo tomarlo')+'</b>'+row('🍽️','',t3(tm.w))+row('🕐','',t3(tm.wh))+row('↔️','',t3(tm.sp))+row('🔬','',t3(tm.y))+'</div>';
 var labs=(e.lab||[]).map(function(x){return window.__labCard?window.__labCard(x):''}).join('');
 h+='<div class="item" style="margin-top:8px"><b>🧪 '+T('التحليل','The test','El análisis')+'</b>'+(e.labt?'<span class="note">'+esc(t3(e.labt))+'</span>':'')+labs+'<a href="#" class="pchip" data-wmod="labguide" style="text-decoration:none;margin-top:6px">🧪 '+T('كل التحاليل','All tests','Todos los análisis')+'</a></div>';
 h+='<div class="item" style="margin-top:8px"><b>💊 '+T('مع الأدوية','With medicines','Con medicamentos')+'</b>';
 if(S){var rs=Object.keys(S.r||{}).filter(function(c){return SEVO[S.r[c][0]]!=null&&SD.SP.CL[c]}).sort(function(x,y){return SEVO[S.r[x][0]]-SEVO[S.r[y][0]]});
  if(S.g)h+='<span class="note">'+esc(t3(S.g))+'</span>';
  if(rs.length)h+=rs.map(function(c){var r=S.r[c],L=SEVL[r[0]];return '<span class="note" style="margin-top:6px">'+L[0]+' <b>'+esc(t3(SD.SP.CL[c]))+'</b> · '+esc(T(L[1],L[2],L[3]))+': '+esc(T(r[1],r[2],r[3]))+'</span>'}).join('');
  else h+='<span class="note">'+T('ما عندنا تداخل مسجّل مع مجموعات الأدوية. هذا ما يعني إنه آمن أكيد؛ اسأل الصيدلي.','We have no listed interaction with medicine groups. That does not prove it is safe; ask the pharmacist.','No tenemos interacción registrada con grupos de fármacos. Eso no prueba que sea seguro; pregunta al farmacéutico.')+'</span>';
  var my=ld('bc_mymeds',[]);
  h+='<span class="note" style="margin-top:8px">'+T('اكتب أدويتك ونفحصها مع هذا العنصر:','Type your medicines and we check them with this one:','Escribe tus fármacos y los revisamos con este:')+'</span><div style="display:flex;gap:6px;margin-top:4px"><input type="search" class="pyq" data-pyq="'+esc(S.a[0])+'" value="'+esc(my.join(' '))+'" placeholder="'+T('مثلاً: ميتفورمين، ليبيتور','e.g. metformin, Lipitor','p. ej. metformina, Lipitor')+'" style="flex:1;padding:10px;border-radius:12px;border:1px solid #0002;font:inherit"><button type="button" class="pchip pygo">🔎</button></div><div class="pyout"></div>'}
 else h+='<span class="note">'+T('افتح «اسأل عن دوائي والمكمّلات» عشان تفحصه مع أدويتك.','Open “Ask about my medicine and supplements” to check it with your medicines.','Abre “Pregunta por mi fármaco y suplementos” para revisarlo con tus fármacos.')+'</span>';
 h+='</div>';
 h+='<p class="note" style="margin-top:8px">⚖️ '+T('هذا طب داعم مو علاج. إذا تحتاج جرعة لازم تستشير الطبيب.','This is supportive care, not treatment. If you need a dose, consult the doctor.','Esto es apoyo, no tratamiento. Si necesitas una dosis, consulta al médico.')+'</p>';
 h+='<div class="row" style="flex-wrap:wrap;gap:6px;margin-top:6px"><a href="'+BOOK+'" target="_blank" rel="noopener" class="pchip" style="text-decoration:none">🩺 '+T('احجز مع الطبيب','Book with the doctor','Reserva con el médico')+'</a><a href="#" class="pchip" data-wmod="askmed" style="text-decoration:none">🔎 '+T('اسأل عن دوائي','Ask about my medicine','Pregunta por mi fármaco')+'</a><a href="#" class="pchip" data-wmod="shop" style="text-decoration:none">🛒 '+T('متجر العيادة','Clinic shop','Tienda de la clínica')+'</a></div>';
 return h+'</div>'}
function render(el){var st=ld('bc_pyr',{v:'min'});el.innerHTML='<p class="note">⏳</p>';
 load().then(function(){
  function draw(){var h='<p class="note">'+T('المعادن والفيتامينات مرتّبة مثل الهرم: الأساس تحت وكل طبقة تبني على اللي تحتها. لكل عنصر: وش يسوي، أكله، شكل المكمّل، التحليل، الوقت، والتداخل مع أدويتك.','Minerals and vitamins arranged as a pyramid: the foundation at the bottom, each layer building on the one below. For each: what it does, food, supplement form, test, timing and medicine interactions.','Minerales y vitaminas en forma de pirámide: la base abajo y cada capa sobre la anterior. Para cada uno: qué hace, comida, forma de suplemento, análisis, horario e interacciones.')+'</p>';
   h+='<div class="row" style="gap:6px;margin-top:8px"><button type="button" class="pchip'+(st.v==='min'?' on':'')+'" data-pyv="min">⛰️ '+T('هرم المعادن','Mineral pyramid','Pirámide de minerales')+'</button><button type="button" class="pchip'+(st.v==='vit'?' on':'')+'" data-pyv="vit">🌈 '+T('هرم الفيتامينات','Vitamin pyramid','Pirámide de vitaminas')+'</button></div>';
   h+=pyramid(st.v)+'<div class="pyd"></div>';
   h+='<p class="note" style="margin-top:8px;opacity:.8">📚 '+T('المصدر: صحائف المكمّلات من المعاهد الوطنية للصحة الأمريكية (NIH ODS). للتثقيف، والتشخيص والجرعة عند الطبيب.','Source: NIH Office of Dietary Supplements fact sheets. For education; diagnosis and dosing are with the doctor.','Fuente: fichas de la Oficina de Suplementos Dietéticos de los NIH. Educativo; diagnóstico y dosis con el médico.')+'</p>';
   el.innerHTML=h;if(st.k&&P.E[st.k]&&P[st.v].some(function(t){return t.k.indexOf(st.k)>=0}))show(st.k,false)}
  function show(k,scroll){st.k=k;sv('bc_pyr',st);var d=el.querySelector('.pyd');d.innerHTML=detail(k);el.querySelectorAll('[data-pyk]').forEach(function(b){var on=b.dataset.pyk===k;b.style.background=on?'#13261f':'#fffaf0e6';b.style.color=on?'#f3e3bd':'#13261f'});if(scroll)setTimeout(function(){d.scrollIntoView({behavior:'smooth',block:'start'})},60)}
  function ask(b){var box=b.closest('.item'),q=box.querySelector('.pyq'),o=box.querySelector('.pyout'),v=q.value.trim();if(!v||!window.__askHTML)return;o.innerHTML='<p class="note">⏳</p>';window.__askHTML(q.dataset.pyq+' '+v).then(function(h){o.innerHTML=h}).catch(function(){o.innerHTML='<p class="note">⚠️</p>'})}
  el.onclick=function(e){var b=e.target.closest('[data-pyv],[data-pyk],.pygo');if(!b)return;
   if(b.dataset.pyv){st.v=b.dataset.pyv;st.k=null;sv('bc_pyr',st);draw()}else if(b.dataset.pyk)show(b.dataset.pyk,true);else ask(b)};
  el.onkeydown=function(e){if(e.key==='Enter'&&e.target.classList.contains('pyq'))ask(e.target)};
  draw()}).catch(function(){el.innerHTML='<p class="note">⚠️ '+T('ما قدرت أحمّل الهرم. جرّب مرة ثانية.','Could not load the pyramid. Try again.','No se pudo cargar la pirámide. Inténtalo de nuevo.')+'</p>'})}
W.add({id:'pyramid',g:2,o:-1.8,ic:'⛰️',ev:['sci'],t:T('هرم المعادن والفيتامينات','Mineral & vitamin pyramid','Pirámide de minerales y vitaminas'),s:T('٣٣ عنصر في ٥ طبقات: وش يسوي، أكله، تحليله، وقته، وتداخله مع أدويتك','33 nutrients in 5 layers: what each does, food, test, timing and medicine interactions','33 nutrientes en 5 capas: qué hacen, comida, análisis, horario e interacciones'),r:render});
if(/[?&]pyr=1/.test(location.search))setTimeout(function(){W.open('pyramid')},800);
}go();})();
