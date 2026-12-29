/* Remedy Body Check — «Ask about my medicine»: type a question in Arabic, English or Spanish
   ("does magnesium interfere with insulin or metformin") and get each medicine × supplement answer.
   Drug names: ~4,000 active medicines and ~24,000 names/brands (open data: drug-named-entity-recognition (MIT),
   built from DrugBank open vocabulary, MeSH and MedlinePlus; classes by WHO ATC group). Supplement rules written
   from NIH ODS and NCCIH fact sheets. Education only: no result does not mean safe. */
(function(){'use strict';function go(){var W=window.__W;if(!W||!W.add){return setTimeout(go,50)}var T=W.T,esc=W.esc,ld=W.ld,sv=W.sv;
var DR=null,SP=null,loading=null;
function load(){if(DR&&SP)return Promise.resolve();if(loading)return loading;loading=Promise.all([fetch('data_drugs.json?v=1').then(function(r){return r.json()}),fetch('data_sups.json?v=1').then(function(r){return r.json()})]).then(function(a){DR=a[0];SP=a[1];buildIdx()});return loading}
var SA=null,COMMON={same:1,iron:0,tea:1,coffee:0};
function norm(s){s=String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');s=s.replace(/[إأآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064B-\u0652\u0640]/g,'');s=s.replace(/[^\w\u0600-\u06FF\s\-\/\.]/g,' ').replace(/\s+/g,' ').trim();return s}
function buildIdx(){SA={};Object.keys(SP.S).forEach(function(k){var s=SP.S[k];s.a.concat([s.n[1]]).forEach(function(a){var n=norm(a);if(!COMMON[n])SA[n]=k})});var N2={};Object.keys(DR.N).forEach(function(k){N2[norm(k)]=DR.N[k]});DR.N2=N2}
function strip(w){return w.length>4&&w.indexOf('ال')===0?w.slice(2):w}
function parse(q){var t=norm(q).split(' ').filter(Boolean),drugs=[],sups=[],used={};
 for(var n=4;n>=1;n--)for(var i=0;i+n<=t.length;i++){var skip=false;for(var j=i;j<i+n;j++)if(used[j])skip=true;if(skip)continue;var ph=t.slice(i,i+n).join(' '),ph2=t.slice(i,i+n).map(strip).join(' ');
  var s=SA[ph]||SA[ph2],d=DR.N2[ph];if(d==null)d=DR.N2[ph2];
  if(s&&sups.indexOf(s)<0){sups.push(s);for(j=i;j<i+n;j++)used[j]=1}
  else if(d!=null&&(n>1||ph.length>=4)&&drugs.indexOf(d)<0&&!STOP[ph]){drugs.push(d);for(j=i;j<i+n;j++)used[j]=1}}
 return {d:drugs,s:sups}}
var STOP={'does':1,'with':1,'take':1,'taking':1,'iron man':1,'water':1,'sugar':1,'salt':1,'food':1,'tea':1,'medicine':1,'medication':1,'interfere':1,'interact':1};
var SEV={avoid:['🔴','لا تجمعهم بدون طبيبك','Do not combine without your doctor','No combinar sin tu médico','#b0442f',0],caution:['🟠','انتبه وراقب','Use caution and monitor','Precaución y vigilar','#c07a1f',1],space:['🟡','افصل بينهم بالوقت','Separate the timing','Separar los horarios','#9a8a1f',2],ok:['🟢','ما فيه تداخل ضار معروف','No known harmful interaction','Sin interacción dañina conocida','#2f7a4f',3]};
var TO_PLAN={insulin:'insulin',metformin:'dm',sulfonyl:'dm',sglt2:'dm',glp1:'dm',dpp4:'dm',statin:'statin',acearb:'bp',thiazide:'bp',loop:'bp',ccb:'bp',beta:'bp',ksparing:'bp',levothy:'thyroid',warfarin:'thin',doac:'thin',antiplat:'thin',ppi:'ppi',h2:'ppi',ssri:'ssri',snri:'ssri',tca:'ssri',otherad:'ssri',benzo:'anx',opioid:'add',naltrex:'add',levodopa:'pd',dopag:'pd',msdmt:'ms',nsaid:'nsaid'};
var TO_COND={insulin:'prediabetes',metformin:'prediabetes',sulfonyl:'prediabetes',sglt2:'prediabetes',glp1:'weight',dpp4:'prediabetes',statin:'cholesterol',acearb:'bp',thiazide:'bp',loop:'bp',ccb:'bp',beta:'bp',levothy:'thyroid',antithy:'thyroid',warfarin:'palpitations',ppi:'reflux',h2:'reflux',ssri:'depression',snri:'depression',tca:'depression',otherad:'depression',benzo:'anxiety',levodopa:'parkinson',dopag:'parkinson',msdmt:'ms',nsaid:'knee',bisphos:'osteoporosis',pde5:'ed',triptan:'migraine'};
function t3(a){return T(a[0],a[1],a[2])}
function rule(sk,cls){var s=SP.S[sk];var best=null;cls.forEach(function(c){var r=s.r[c];if(r&&(!best||SEV[r[0]][5]<SEV[best[0]][5]))best=r.concat([c])});return best}
function card(title,sev,txt,extra){var S=SEV[sev];return '<div class="item" style="margin-top:6px;border-color:'+S[4]+'"><b style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap"><span>'+title+'</span><span style="color:'+S[4]+';font-size:13px">'+S[0]+' '+esc(T(S[1],S[2],S[3]))+'</span></b><span class="note">'+esc(txt)+'</span>'+(extra||'')+'</div>'}
function drugHead(i){var c=DR.C[i],cl=c[2];var h='<b>💊 '+esc(c[0])+'</b>'+(cl.length?' <span class="note">· '+cl.map(function(k){return esc(t3(SP.CL[k]))}).join('، ')+'</span>':'');return h}
function links(i){var c=DR.C[i],cl=c[2],L=[];var p=null,cd=null;cl.forEach(function(k){if(!p&&TO_PLAN[k])p=TO_PLAN[k];if(!cd&&TO_COND[k])cd=TO_COND[k]});
 if(p)L.push('<a href="#" class="pchip" style="text-decoration:none" data-askplan="'+p+'">💊 '+T('خطتي مع هذا الدواء','My plan with this medicine','Mi plan con este fármaco')+'</a>');
 if(cd)L.push('<a href="#" class="pchip" style="text-decoration:none" data-cond="'+cd+'">📚 '+T('الحالة وكل المدارس','The condition and every school','La condición y cada escuela')+'</a>');
 var cond=cd&&(window.__conds||[]).filter(function(x){return x.i===cd})[0];if(cond&&cond.b)L.push('<a href="https://www.drqba.com/post/'+cond.b+'" target="_blank" rel="noopener" class="pchip" style="text-decoration:none">📰 '+T('المقال','The article','El artículo')+'</a>');
 if(c[1])L.push('<a href="https://medlineplus.gov/druginfo/meds/'+c[1]+'.html" target="_blank" rel="noopener" class="pchip" style="text-decoration:none">🏛️ MedlinePlus</a>');
 L.push('<a href="#" class="pchip" style="text-decoration:none" data-wtab="tongue">👅 '+T('افحص لسانك','Scan your tongue','Escanea tu lengua')+'</a>');L.push('<a href="#" class="pchip" style="text-decoration:none" data-wtab="eye">👁️ '+T('افحص عينك','Scan your eye','Escanea tu ojo')+'</a>');
 return '<div class="row" style="flex-wrap:wrap;gap:6px;margin-top:6px">'+L.join('')+'</div>'}
function answer(P){var h='';
 if(!P.d.length&&!P.s.length)return '<p class="note" style="margin-top:8px">'+T('ما لقيت اسم دواء أو مكمّل. جرّب: «هل المغنيسيوم يتعارض مع الميتفورمين؟» أو اكتب اسم دوائك بس.','I did not find a medicine or supplement name. Try: «Does magnesium interfere with metformin?» or just type your medicine.','No encontré un fármaco ni suplemento. Prueba: «¿El magnesio interfiere con la metformina?» o escribe solo tu medicamento.')+'</p>';
 if(P.d.length&&P.s.length){P.d.forEach(function(i){var c=DR.C[i];h+='<div class="wk" style="margin-top:8px">'+drugHead(i);
   P.s.forEach(function(sk){var s=SP.S[sk],r=rule(sk,c[2]);var ttl=s.i+' '+esc(t3(s.n))+' + '+esc(c[0]);
    if(r)h+=card(ttl,r[0],T(r[1],r[2],r[3]),'<span class="note" style="opacity:.75">📚 '+esc(s.s)+'</span>');
    else h+='<div class="item" style="margin-top:6px"><b>'+ttl+'</b><span class="note">'+esc(c[2].length?T('ما عندنا تداخل مسجّل بين هذا المكمّل وهذي المجموعة من الأدوية. هذا ما يعني إنه آمن أكيد؛ اسأل الصيدلي.','We have no listed interaction between this supplement and this medicine group. That does not prove it is safe; ask the pharmacist.','No tenemos interacción registrada entre este suplemento y este grupo de fármacos. Eso no prueba que sea seguro; pregunta al farmacéutico.'):T('هذا الدواء ما ربطناه بمجموعة عندنا للحين؛ اسأل الصيدلي، وشوف صفحته في MedlinePlus.','We have not linked this medicine to one of our groups yet; ask the pharmacist and see its MedlinePlus page.','Aún no vinculamos este fármaco a uno de nuestros grupos; pregunta al farmacéutico y mira su página de MedlinePlus.'))+'</span><span class="note">'+esc(t3(s.g))+'</span></div>'});
   h+=links(i)+'</div>'});return h}
 if(P.d.length){P.d.forEach(function(i){var c=DR.C[i];h+='<div class="wk" style="margin-top:8px">'+drugHead(i);
   var rows=[];Object.keys(SP.S).forEach(function(sk){var r=rule(sk,c[2]);if(r)rows.push([sk,r])});rows.sort(function(a,b){return SEV[a[1][0]][5]-SEV[b[1][0]][5]});
   if(!rows.length)h+='<p class="note">'+esc(c[2].length?T('ما عندنا تداخلات مسجلة لهذي المجموعة مع المكملات اللي في قاعدتنا. اسأل الصيدلي قبل أي مكمّل.','We have no listed supplement interactions for this group. Ask the pharmacist before any supplement.','No tenemos interacciones registradas con suplementos para este grupo. Pregunta al farmacéutico antes de cualquier suplemento.'):T('هذا الدواء ما ربطناه بمجموعة للحين؛ شوف صفحته في MedlinePlus واسأل الصيدلي.','We have not linked this medicine to a group yet; see its MedlinePlus page and ask the pharmacist.','Aún no vinculamos este fármaco a un grupo; mira MedlinePlus y pregunta al farmacéutico.'))+'</p>';
   else h+='<p class="note">'+T('كل المكملات والأعشاب اللي عندنا مع هذا الدواء، الأخطر أول:','Every supplement and herb we track with this medicine, most serious first:','Todos los suplementos y hierbas que seguimos con este fármaco, lo más serio primero:')+'</p>'+rows.map(function(x){var s=SP.S[x[0]];return card(s.i+' '+esc(t3(s.n)),x[1][0],T(x[1][1],x[1][2],x[1][3]))}).join('');
   h+=links(i)+'</div>'});return h}
 P.s.forEach(function(sk){var s=SP.S[sk];h+='<div class="wk" style="margin-top:8px"><b>'+s.i+' '+esc(t3(s.n))+'</b><span class="note">'+esc(t3(s.g))+'</span>';
  var ks=Object.keys(s.r).sort(function(a,b){return SEV[s.r[a][0]][5]-SEV[s.r[b][0]][5]});
  h+=ks.length?ks.map(function(k){var r=s.r[k];return card('💊 '+esc(t3(SP.CL[k])),r[0],T(r[1],r[2],r[3]))}).join(''):'';
  h+='<span class="note" style="opacity:.75;margin-top:6px">📚 '+esc(s.s)+'</span></div>'});
 return h}
function render(el){var my=ld('bc_mymeds',[]);
 var h='<p class="note">'+T('اكتب سؤالك بأي لغة، مثل: «هل المغنيسيوم يتعارض مع الإنسولين أو الميتفورمين؟» أو «أنا آخذ ليبيتور وزيت السمك». أو اكتب اسم دوائك بس وبيطلع لك كل المكملات والأعشاب معه. فيه تقريباً ٤٠٠٠ دواء و٢٤ ألف اسم تجاري.','Ask in any language, for example: «Does magnesium interfere with insulin or metformin?» or «I take Lipitor and fish oil». Or type just your medicine to see every supplement and herb with it. About 4,000 medicines and 24,000 brand names.','Pregunta en cualquier idioma, por ejemplo: «¿El magnesio interfiere con la insulina o la metformina?» o «Tomo Lipitor y aceite de pescado». O escribe solo tu fármaco para ver todos los suplementos y hierbas. Unos 4.000 fármacos y 24.000 nombres comerciales.')+'</p>';
 h+='<div style="display:flex;gap:6px"><input type="search" class="aq" style="flex:1;padding:11px 12px;border-radius:12px;border:1px solid #0002;font:inherit" placeholder="'+T('مثلاً: مغنيسيوم مع ميتفورمين','e.g. magnesium with metformin','p. ej. magnesio con metformina')+'"><button type="button" class="pchip ago">🔎</button></div>';
 h+='<div class="row amy" style="flex-wrap:wrap;gap:6px;margin-top:6px"></div><div class="aout"></div>';
 h+='<p class="note" style="margin-top:8px">⚠️ '+T('هذي معلومات تثقيفية. إذا ما طلع تداخل، هذا ما يعني إنه آمن أكيد. قبل أي مكمّل مع دوائك، اسأل الصيدلي أو طبيبك، ولا توقف دواءك بنفسك.','This is educational information. No interaction shown does not prove it is safe. Before any supplement with your medicine, ask your pharmacist or doctor, and never stop a medicine on your own.','Información educativa. Que no aparezca una interacción no prueba que sea seguro. Antes de cualquier suplemento con tu fármaco, pregunta a tu farmacéutico o médico, y nunca dejes un fármaco por tu cuenta.')+'</p>';
 el.innerHTML=h;var q=el.querySelector('.aq'),out=el.querySelector('.aout'),amy=el.querySelector('.amy');
 function myDraw(){amy.innerHTML=my.length?('<span class="note">'+T('أدويتي: ','My medicines: ','Mis fármacos: ')+'</span>'+my.map(function(m,i){return '<span class="pchip">'+esc(m)+' <a href="#" data-amx="'+i+'" style="text-decoration:none">✕</a></span>'}).join('')+'<button type="button" class="pchip" data-amall="1">🔎 '+T('افحص كل أدويتي مع مكمل','Check all my medicines with a supplement','Revisar todos con un suplemento')+'</button>'):''}
 function run(){var v=q.value.trim();if(!v)return;out.innerHTML='<p class="note">⏳</p>';load().then(function(){var P=parse(v);if(!P.d.length&&my.length&&P.s.length){P.d=my.map(function(m){return parse(m).d[0]}).filter(function(x){return x!=null})}
   out.innerHTML=answer(P);if(P.d.length)out.insertAdjacentHTML('beforeend','<div class="row" style="margin-top:6px">'+P.d.filter(function(i){return my.indexOf(DR.C[i][0])<0}).map(function(i){return '<button type="button" class="pchip" data-amadd="'+esc(DR.C[i][0])+'">➕ '+T('أضف ','Add ','Añadir ')+esc(DR.C[i][0])+T(' لأدويتي',' to my medicines',' a mis fármacos')+'</button>'}).join('')+'</div>')}).catch(function(){out.innerHTML='<p class="note">⚠️ '+T('ما قدرت أحمّل القاعدة. جرّب مرة ثانية.','Could not load the database. Try again.','No se pudo cargar la base. Inténtalo de nuevo.')+'</p>'})}
 el.querySelector('.ago').onclick=run;q.addEventListener('keydown',function(e){if(e.key==='Enter')run()});
 el.addEventListener('click',function(e){var a=e.target.closest('[data-amadd],[data-amx],[data-amall],[data-askplan]');if(!a)return;e.preventDefault();
  if(a.dataset.amadd){my.push(a.dataset.amadd);sv('bc_mymeds',my);myDraw();a.remove()}
  else if(a.dataset.amx!=null){my.splice(+a.dataset.amx,1);sv('bc_mymeds',my);myDraw()}
  else if(a.dataset.amall){q.value=T('مغنيسيوم','magnesium','magnesio');q.focus();q.select()}
  else if(a.dataset.askplan){W.open('medplan');setTimeout(function(){var b=document.querySelector('#wm_medplan [data-mp="'+a.dataset.askplan+'"]');if(b){b.click();b.scrollIntoView({behavior:'smooth',block:'center'})}},450)}});
 myDraw();
 var u=new URLSearchParams(location.search).get('ask');if(u){q.value=u;run()}}
window.__askMed=function(text){return load().then(function(){return parse(text)})};
W.add({id:'askmed',g:2,o:-2,ic:'🔎',ev:['sci','dr'],t:T('اسأل عن دوائي والمكمّلات','Ask about my medicine and supplements','Pregunta por mi fármaco y suplementos'),s:T('اكتب: «هل المغنيسيوم يتعارض مع الميتفورمين؟» — ٤٠٠٠ دواء و٤٨ مكمّل وعشبة','Type: «Does magnesium interfere with metformin?» — 4,000 medicines and 48 supplements and herbs','Escribe: «¿El magnesio interfiere con la metformina?» — 4.000 fármacos y 48 suplementos y hierbas'),r:render});
if(new URLSearchParams(location.search).get('ask'))setTimeout(function(){W.open('askmed')},900);
}go();})();
