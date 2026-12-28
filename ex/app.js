// Exercises by condition: search → understand your body → follow-along player (voice + optional camera).
const XW={'bells-palsy':'ضعف الوجه المفاجئ لحاله ممكن يكون جلطة دماغية. إذا بدأ خلال الأيام الماضية ولا شافه طبيب: اتصل بالطوارئ الحين، وهالتمارين تكون بعد التشخيص بس.','stroke-face':'إذا الضعف جديد أو زاد: هذي طوارئ. التمارين للمتعافي اللي يتابع مع فريق التأهيل.','stroke':'تمارين التوازن والوقوف لازم يكون معك شخص يساعدك وكرسي ثابت جنبك. إذا فيه ضعف جديد أو زاد: طوارئ.','stroke-shoulder':'لا تشد الذراع الضعيفة ولا تعلّقها. حركها بهدوء، ويفضّل بإشراف معالج.','foot-drop':'ضعف القدم الجديد أو اللي يزيد يحتاج طبيب اليوم. القدم الساقطة تزيد خطر الطيحة، فتمرّن جنب جدار أو كرسي ثابت، وفي مكان مافيه سجاد يتزحلق.','pregnancy-back':'وقّفي إذا صار نزيف، أو ماء ينزل، أو انقباضات منتظمة، أو دوخة، أو صداع قوي، أو قلّت حركة الجنين، وكلّمي طبيبتك. لا تنسدحين على ظهرك فترة طويلة بعد الشهر الرابع.','pregnancy-fit':'وقّفي إذا صار نزيف، أو ماء ينزل، أو انقباضات منتظمة، أو دوخة، أو ضيق نفس قبل الجهد، أو ألم صدر، أو قلّت حركة الجنين، وكلّمي طبيبتك.','diabetes':'إذا تاخذ إنسولين أو حبوب تنزّل السكر، قيس السكر قبل التمرين وخلّ معك شي حلو. وقّف إذا صار رجفة أو عرق أو دوخة. وافحص قدميك كل يوم.','diabetic-foot':'لا تمشي حافي، وافحص قدميك قبل وبعد. أي جرح أو لون جديد في القدم يحتاج طبيب بسرعة.','neuropathy':'الإحساس الضعيف يعني ممكن تنجرح وما تحس. تمرّن جنب سند ثابت، وافحص قدميك كل يوم.','cardiac':'بعد الجلطة القلبية التمرين يكون ضمن برنامج تأهيل قلبي يحدده طبيبك. وقّف فوراً إذا صار ألم صدر أو ضيق نفس أو خفقان أو دوخة.','chronic-fatigue':'إذا التعب يزيد بعد المجهود بيوم أو يومين (توعّك بعد الجهد)، لا تزيد التمرين بشكل ثابت. خلّ الجهد أقل من طاقتك، وارتاح، وتابع مع طبيبك.','balance-elderly':'لازم يكون معك شخص وجنبك كرسي ثابت أو جدار، والأرض نظيفة. لا تسوي تمارين التوازن لحالك.','fear-falling':'خلّ معك شخص أول مرات، وجنبك سند ثابت.','parkinson':'تمرّن جنب سند ثابت، ويفضّل شخص معك في تمارين التوازن.','osteoporosis':'تجنّب الانحناء القوي لقدام ولفّ الظهر مع حمل، وتمرّن جنب سند.','osteoporosis-spine':'تجنّب الانحناء القوي لقدام ولفّ الظهر مع حمل. ألم ظهر مفاجئ قوي يحتاج طبيب.','copd':'خلّ البخاخ قريب منك. وقّف إذا زاد ضيق النفس عن المعتاد أو صار ألم صدر.','elderly-back':'ألم ظهر جديد مع حرارة أو نزول وزن أو ألم بالليل يحتاج طبيب قبل التمارين.'};
(function(){
const $=s=>document.querySelector(s),C=window.EXC,I=window.EXI,R=window.EXR,D=window.EXD,F=window.ExFig;
const ANC=window.EXANC||{};
const AR=['صفر','واحد','اثنين','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','إحدى عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر','عشرين'];
const num=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm=s=>String(s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/\s+/g,' ').trim();
// ---------- voice ----------
const V={on:true,voice:null,ok:false};
function vlab(){return !V.ok?'🔈 الصوت العربي مو متوفر · الكلمات على الشاشة':V.on?'🔊 الصوت شغال':'🔈 الصوت مسكر'}
function pickVoice(){try{const vs=speechSynthesis.getVoices();const LG=window.__LANG||'ar';if(LG!=='ar'){V.ok=!vs.length||vs.some(v=>v.lang&&v.lang.toLowerCase().indexOf(LG)===0);return}V.voice=vs.find(v=>/^ar[-_]SA/i.test(v.lang))||vs.find(v=>/^ar/i.test(v.lang))||null;V.ok=!!V.voice}catch(e){V.ok=false}}
try{pickVoice();speechSynthesis.onvoiceschanged=pickVoice}catch(e){}
let VA=null;const VQ=[];
function vplay(u){VA=new Audio(u.startsWith('F:')?'https://v3b.fal.media/files/b/'+u.slice(2):u);VA.onended=()=>{VA=null;const n=VQ.shift();if(n)vplay(n)};VA.play().catch(()=>{VA=null})}
function sayL(t,q,LG){let tt=window.__tr?window.__tr(t):t;tt=String(tt).replace(/[\u0600-\u06FF]+[\u0600-\u06FF\s،؟]*/g,' ').replace(/\s+/g,' ').trim();if(!tt||!/[a-zA-Z]/.test(tt))return;try{if(!q)speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(tt);u.lang=LG==='es'?'es-ES':'en-US';const vs=speechSynthesis.getVoices();const vv=vs.find(v=>v.lang&&v.lang.toLowerCase().indexOf(LG)===0&&/natural|google|samantha|paulina|monica|enhanced|premium/i.test(v.name))||vs.find(v=>v.lang&&v.lang.toLowerCase().indexOf(LG)===0);if(vv)u.voice=vv;u.rate=.95;speechSynthesis.speak(u)}catch(e){}}
function say(t,q){if(!V.on||!t)return;const LG=window.__LANG||'ar';if(LG!=='ar')return sayL(t,q,LG);const rec=(window.EXVO||{})[t];
 if(rec){try{speechSynthesis.cancel()}catch(e){}if(!q){VQ.length=0;if(VA){VA.onended=null;VA.pause();VA=null}}if(VA)VQ.push(rec);else vplay(rec);return}
 try{if(!q)speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ar-SA';if(V.voice)u.voice=V.voice;u.rate=.95;speechSynthesis.speak(u)}catch(e){}}
let AC=null;function beep(f,d){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f||880;g.gain.value=.06;o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+(d||.12))}catch(e){}}
// ---------- photos (our generated images) ----------
const PHM=window.EXPH||{},ANM=window.EXAN||{},VDM=window.EXVID||{};const PH=new Set(Object.keys(PHM)),AN=new Set(Object.keys(ANM));const phURL=id=>PHM[id]&&PHM[id].startsWith('http')?PHM[id]:'ex/ph/'+id+'.webp';const anURL=id=>ANM[id]&&ANM[id].startsWith('http')?ANM[id]:'ex/an/'+id+'.webp';
// ---------- search ----------
const IDX=C.map(c=>({c,k:norm([c.n,c.e,...c.s].join(' | '))}));
const unacc=s=>s.replace(/[áàä]/g,'a').replace(/[éèë]/g,'e').replace(/[íìï]/g,'i').replace(/[óòö]/g,'o').replace(/[úùü]/g,'u').replace(/ñ/g,'n');let IDXT=null;
function idx(){const LG=window.__LANG||'ar';if(LG==='ar'||!window.__tr)return IDX;if(IDXT)return IDXT;const t=window.__tr;if(t('الكتف المتجمد')==='الكتف المتجمد')return IDX;IDXT=C.map(c=>({c,w:unacc(norm(t(c.w||''))),n:unacc(norm(t(c.n)+' | '+(c.e||''))),k:unacc(norm([c.n,c.e,...c.s,t(c.n),t(c.e||''),...c.s.map(x=>t(x))].join(' | ')))}));return IDXT}
const QSYN={hormigueo:'entumecimiento',tingling:'numbness',adormecimiento:'entumecimiento',dormido:'entumecimiento',numb:'numbness',ache:'pain',dolor:'dolor',tingle:'numbness'};
function search(q){q=unacc(norm(q));if(!q)return[];const words=q.split(' ').filter(w=>w.length>1);words.slice().forEach(w=>{if(QSYN[w]&&!words.includes(QSYN[w]))words.push(QSYN[w])});const out=[];
 for(const {c,k,n,w} of idx()){let sc=0;if(n&&n.includes(q))sc+=8;if(w)for(const x of words)if(x.length>3&&w.includes(x))sc+=1;if(k.includes(q))sc+=10;if(norm(c.n).startsWith(q))sc+=6;for(const w of words)if(k.includes(w))sc+=2;if(sc)out.push([sc,c])}
 return out.sort((a,b)=>b[0]-a[0]).slice(0,30).map(x=>x[1])}
// ---------- views ----------
const main=$('#main');
function card(c){return `<a class="cc" href="#/c/${c.id}"><span class="ci">${R[c.r].ic}</span><span><b>${esc(c.n)}</b>${(window.__LANG||'ar')==='ar'?`<small>${esc(c.e)}</small>`:''}</span>${c.g?'<em class="gt">مع الطبيب</em>':''}</a>`}
function home(){
 const fav=C.filter(c=>c.fav);
 main.innerHTML=`<section class="hero"><h1>تمارين حسب ألمك</h1><p>اكتب اللي تحس فيه، نشرح لك بشكل تثقيفي الأسباب المحتملة لأعراضك، وبعدها نتمرن مع بعض خطوة بخطوة.</p>
 <div class="sbox"><input id="q" type="search" placeholder="مثلاً: الكتف المتجمد، عرق النسا، الحدبة، مسمار القدم" autocomplete="off" aria-label="ابحث عن حالتك"><span>🔎</span></div><div id="res"></div><a class="go wm" href="#/p/desk-full/0">🏃 تمرّن معي الحين: روتين ١٠ دقايق لكل الجسم</a></section>
 <h2 class="sh">الأكثر طلباً</h2><div class="chips">${fav.map(c=>`<a class="chip" href="#/c/${c.id}">${esc(c.n)}</a>`).join('')}</div>
 <h2 class="sh">اختر المنطقة</h2><div class="regs">${Object.entries(R).map(([k,r])=>`<a class="rg" href="#/r/${k}"><span>${r.ic}</span><b>${esc(r.n)}</b><small>${num(C.filter(c=>c.r===k).length)} حالة</small></a>`).join('')}</div>
 <p class="note" data-noi18n="1">${(window.__LANG==='en')?`${C.length} conditions and ${window.EXB.length} exercises, written in our own words from rehab and physical therapy references. This page is for education and safe home exercise and doesn't replace an exam. If you have any of the warning signs listed for a condition, see a doctor.`:(window.__LANG==='es')?`${C.length} afecciones y ${window.EXB.length} ejercicios, escritos con nuestras palabras a partir de referencias de rehabilitación y fisioterapia. Esta página es para educación y ejercicio seguro en casa y no sustituye una revisión. Si tienes alguna de las señales de alarma de una afección, ve al médico.`:`${num(C.length)} حالة و${num(window.EXB.length)} تمرين، مكتوبة بأسلوبنا من مراجع التأهيل والعلاج الطبيعي. هذي الصفحة للتثقيف والتمرين الآمن في البيت، وما تغني عن الفحص. إذا عندك علامة من علامات الخطر المكتوبة في كل حالة، روح للطبيب.`}</p>`;
 const q=$('#q'),res=$('#res');q.oninput=()=>{const r=search(q.value);res.innerHTML=q.value.trim()?(r.length?r.map(card).join(''):'<p class="none">ما لقينا هالكلمة. جرب كلمة ثانية أو اختر المنطقة تحت.</p>'):''};
 q.onkeydown=e=>{if(e.key==='Enter'){const r=search(q.value);if(r[0])location.hash='#/c/'+r[0].id}};
}
function region(k){const r=R[k];if(!r)return home();const list=C.filter(c=>c.r===k);
 main.innerHTML=`<a class="back" href="#/">→ كل المناطق</a><h1 class="rt">${r.ic} ${esc(r.n)}</h1><div class="list">${list.map(card).join('')}</div>`;window.scrollTo(0,0)}
function anFig(c){const lb=(window.EXLB||{})[c.id]||[],vid=(window.EXANV||{})[c.id];
 const pins=lb.map(([x,y,t,lx,ly])=>`<line x1="${x}" y1="${y}" x2="${lx}" y2="${ly}"/><circle cx="${x}" cy="${y}" r="1"/>`).join('');
 const tags=lb.map(([x,y,t,lx,ly])=>`<span class="tag" style="left:${lx}%;top:${ly}%">${esc(t)}</span>`).join('');
 const media=vid?`<video src="${vid}" poster="${anURL(c.id)}" muted loop playsinline autoplay preload="auto"></video>`:`<img src="${anURL(c.id)}" alt="${esc(c.n)}" loading="lazy">`;
 return `<figure class="anr"><div class="anbox">${media}${lb.length?`<svg class="pins" viewBox="0 0 100 100" preserveAspectRatio="none">${pins}</svg>${tags}`:''}</div><figcaption>رسم توضيحي واقعي للمنطقة، مو صورة أشعة لجسمك.</figcaption></figure>`}
function diag(c){const svg=D[c.d]||'';return svg.replace(new RegExp(`data-k="${c.h}"`,'g'),`data-k="${c.h}" data-on="1"`)}
const BLOG={"neck-pain": "neck-pain-milpitas", "text-neck": "neck-pain-milpitas", "desk-neck": "neck-pain-milpitas", "wry-neck": "neck-pain-milpitas", "upper-trap": "neck-pain-milpitas", "tennis-elbow": "tennis-elbow-milpitas", "carpal-tunnel": "carpal-tunnel-milpitas", "hand-tingling": "carpal-tunnel-milpitas", "frozen-shoulder": "frozen-shoulder-milpitas", "rotator-cuff": "frozen-shoulder-milpitas", "cuff-tear": "frozen-shoulder-milpitas", "impingement": "frozen-shoulder-milpitas", "sciatica": "sciatica-milpitas", "lumbar-disc": "sciatica-milpitas", "piriformis": "sciatica-milpitas", "lbp-acute": "how-long-does-back-pain-take-to-heal", "lbp-chronic": "how-long-does-back-pain-take-to-heal", "back-spasm": "how-long-does-back-pain-take-to-heal", "lifting-injury": "how-long-does-back-pain-take-to-heal", "plantar-fasciitis": "plantar-fasciitis-milpitas", "heel-spur": "plantar-fasciitis-milpitas", "fat-pad": "plantar-fasciitis-milpitas", "knee-oa": "knee-osteoarthritis-milpitas", "bone-on-bone": "knee-osteoarthritis-milpitas", "fibromyalgia": "fibromyalgia-milpitas", "long-covid": "long-covid-milpitas", "chronic-fatigue": "long-covid-milpitas", "restless-legs": "restless-legs-milpitas", "bells-palsy": "bells-palsy-milpitas", "vertigo": "vertigo-bppv-milpitas", "stroke": "stroke-recovery-milpitas", "stroke-shoulder": "stroke-recovery-milpitas", "stroke-face": "stroke-recovery-milpitas", "migraine": "migraine-milpitas", "neuropathy": "peripheral-neuropathy-milpitas", "diabetic-foot": "peripheral-neuropathy-milpitas", "parkinson": "parkinsons-disease-milpitas", "ms": "multiple-sclerosis-milpitas", "diabetes": "prediabetes-insulin-resistance-milpitas", "whiplash": "car-accident-chiropractor-milpitas"};
let thumbs=[];
function cond(id){const c=C.find(x=>x.id===id);if(!c)return home();const r=R[c.r];stopThumbs();
 const flags=(c.f||[]).concat(r.f);
 main.innerHTML=`<a class="back" href="#/r/${c.r}">→ ${esc(r.n)}</a>
 <h1 class="ct">${esc(c.n)}</h1>${(window.__LANG||'ar')==='ar'?`<p class="ce">${esc(c.e)}</p>`:''}
 <section class="und"><div class="uh"><span>١</span><h2>افهم جسمك</h2><button class="lis" id="lis">🔊 اسمع الشرح</button></div>
 ${(window.EXST&&EXST.S[c.id])?'<div id="story"></div>':AN.has(c.id)?anFig(c):'<div class="anwait">الصورة التوضيحية لهالحالة تتجهز الحين.</div>'}
 ${LR(c).why?`<div class="why2"><b>ليش يصير؟</b><ul>${LR(c).why.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
 ${LR(c).stg?`<div class="stg"><b>المراحل</b><ol>${LR(c).stg.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>`:''}
 ${LR(c).sx?`<div class="why2"><b>أعراض ممكن ترتبط بهالحالة (ما تكفي للتشخيص)</b><ul>${LR(c).sx.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
 <p class="w">${esc(c.w)}</p>
 <div class="cr"><b>سبحان الخالق</b><p>${esc(r.c)}</p></div>
 <div class="tr"><b>في الطب التقليدي</b><p>${esc(c.t)}</p><small>نظرة تقليدية للفهم، مو تشخيص طبي.</small></div>${BLOG[c.id]?`<a class="blogln" href="https://www.drqba.com/post/${BLOG[c.id]}" target="_blank" rel="noopener">📖 اقرأ مقالنا الكامل عن ${esc(c.n)} في مكتبة Remedy الصحية (بالإنجليزي) ←</a>`:''}</section>
 ${XW[c.id]?`<div class="gate">⚠️ ${esc(XW[c.id])}</div>`:''}
 ${c.g?`<div class="gate">⚕️ هذي الحالة تحتاج تقييم من الطبيب أو المعالج أول، خاصة في البداية. التمارين تحت لطيفة، وكمّلها بعد موافقته.<a href="https://dralqasem.janeapp.com" target="_blank" rel="noopener">احجز مع د. قاسم</a></div>`:''}
 <section class="flags"><h3>متى توقف وتروح للطبيب؟</h3><ul>${flags.map(f=>`<li>${esc(f)}</li>`).join('')}</ul></section>
 <section class="prog"><div class="uh"><span>٢</span><h2>تمارينك</h2></div>
 <div class="exl">${c.x.map((x,i)=>{const e=I[x];return `<a class="ex" href="#/p/${c.id}/${i}"><div class="th" data-x="${x}"></div><div><b>${esc(e.n)}</b><small>${e.m==='hold'?`اثبت ${num(e.h)} ثانية × ${num(e.r)}`:e.m==='time'?`${num(Math.round(e.h/60)||1)} دقيقة`:`${num(e.r)} ${e.r>10?'مرة':'مرات'} × ${num(e.s)} مجموعات`}${e.side==='each'?'، كل جهة':''}</small></div></a>`}).join('')}</div>
 ${c.k?`<p class="tip">💡 ${esc(c.k)}</p>`:''}
 <a class="go" href="#/p/${c.id}/0">ابدأ التمارين معنا ▶</a>
 <p class="rule">${/^(bells-palsy|stroke|stroke-face|stroke-shoulder|cardiac|chronic-fatigue|pregnancy-back|pregnancy-fit|foot-drop|neuropathy|diabetic-foot|parkinson|copd)$/.test(c.id)?'في هالحالة لا تتمرن على ألم: أي ألم جديد، أو تعب يزيد بعدها، أو أعراض غريبة، وقّف وكلّم طبيبك أو المعالج.':'القاعدة: ألم خفيف وقت التمرين (لين ٣ من ١٠) مقبول إذا رجع لطبيعته بكرة. ألم حاد أو يزيد، خفف أو وقف.'}</p></section>`;
 if(document.getElementById('story'))storyPlayer(document.getElementById('story'),EXST.S[c.id],c.id);
 {const lb=$('#lis'),idle='🔊 اسمع الشرح';let watch=0;const stopL=()=>{clearInterval(watch);VQ.length=0;if(VA){VA.onended=null;try{VA.pause()}catch(x){}VA=null}try{speechSynthesis.cancel()}catch(x){}lb.textContent=idle;lb.classList.remove('on')};
 lb.onclick=()=>{if(lb.classList.contains('on')){stopL();return}V.on=true;lb.classList.add('on');lb.textContent='⏳ يحمّل الصوت…';say(c.n+'. '+c.w);setTimeout(()=>say(r.c,1),50);let seen=false;clearInterval(watch);
  watch=setInterval(()=>{const playing=(VA&&!VA.paused&&VA.currentTime>0)||(window.speechSynthesis&&speechSynthesis.speaking);if(playing){seen=true;lb.textContent='⏸ إيقاف الشرح'}else if(seen&&!VA&&!VQ.length&&!(window.speechSynthesis&&speechSynthesis.speaking)){stopL()}},300)};
 window.addEventListener('hashchange',stopL,{once:true})}
 document.querySelectorAll('.th').forEach(el=>{const x=el.dataset.x;if(VDM[x]){el.classList.add('hasph');el.innerHTML=`<video src="${VDM[x]}" muted loop playsinline autoplay preload="metadata"></video>`}else if(PH.has(x+'-A')){el.classList.add('hasph');el.innerHTML=`<img class="phA" src="${phURL(x+'-A')}" alt="" loading="lazy">`+(PH.has(x+'-B')?`<img class="phB" src="${phURL(x+'-B')}" alt="" loading="lazy">`:'')}else thumbs.push(loopFig(el,I[x],true))});window.scrollTo(0,0)}


// ---------- doctor-prescribed programs (#/rx = builder for the clinic, #/rx/<code> = the patient's program) ----------
const RXB=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const RXD=c=>{try{c=c.replace(/-/g,'+').replace(/_/g,'/');while(c.length%4)c+='=';return JSON.parse(decodeURIComponent(escape(atob(c))))}catch(e){return null}};
const AN2=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function rxLoad(code){const o=RXD(code);if(!o||!Array.isArray(o.x))return null;const xs=o.x.filter(a=>Array.isArray(a)&&I[a[0]]).slice(0,12);if(!xs.length)return null;
 const ids=xs.map((a,k)=>{const key='rx'+k+'_'+a[0];I[key]=Object.assign({},I[a[0]],a[1]?{s:+a[1]}:{},a[2]?{r:+a[2]}:{},a[3]?{h:+a[3]}:{});return key});
 let c=C.find(x=>x.id==='rx');if(!c){c={id:'rx',r:'body',d:'body',n:'برنامجك من الدكتور',e:'Your program from the doctor',s:[],w:'',t:'',x:[],k:''};C.push(c)}c.x=ids;c.code=code;c.note=String(o.n||'').slice(0,300);c.days=+o.d||0;window.__RXC=code;try{sessionStorage.setItem('bc_rxc',code)}catch(e){}return c}
function rxLog(code){try{return JSON.parse(localStorage.getItem('bc_rx_'+code.slice(0,40))||'{}')}catch(e){return{}}}
function rxSave(code,L){try{localStorage.setItem('bc_rx_'+code.slice(0,40),JSON.stringify(L))}catch(e){}}
function rxPage(code){stopThumbs();const c=rxLoad(code);if(!c){main.innerHTML='<div class="pl"><h1 class="pt">الرابط ما اشتغل</h1><p>اطلب من العيادة رابط جديد.</p><a class="btn" href="#/">كل التمارين</a></div>';return}
 const L=rxLog(code),today=new Date().toISOString().slice(0,10),T=L[today]||{};const week=Object.keys(L).filter(k=>Date.now()-new Date(k).getTime()<7*864e5&&L[k].done).length;
 const pain=(k,lab)=>`<div class="rxp"><b>${lab}</b><div class="rxs" data-k="${k}">${[0,1,2,3,4,5,6,7,8,9,10].map(v=>`<button data-v="${v}" class="${T[k]===v?'on':''}">${AN2(v)}</button>`).join('')}</div></div>`;
 main.innerHTML=`<a class="back" href="#/">→ كل التمارين</a><h1 class="ct">برنامجك من الدكتور</h1><p class="ce">Remedy Wellness · د. قاسم آل سواد</p>
 ${c.note?`<div class="rxnote"><b>ملاحظة الدكتور</b><p>${esc(c.note)}</p></div>`:''}
 <div class="gate">⚠️ وقّف التمرين إذا صار ألم حاد، أو تنميل جديد، أو دوخة، أو ضيق نفس، وكلّم العيادة. ألم صدر أو ضعف مفاجئ: طوارئ (٩١١ في أمريكا).</div>
 <p class="rxw">سوّيت البرنامج <b>${AN2(week)}</b> ${week===1?'يوم':'أيام'} في آخر ٧ أيام${c.days?` · الهدف ${AN2(c.days)} أيام بالأسبوع`:''}.</p>
 ${pain('pre','ألمك قبل التمرين اليوم (٠ ما فيه، ١٠ أقوى ألم)')}
 <ol class="rxl">${c.x.map((k,i)=>{const e=I[k];const dose=e.m==='hold'?`${AN2(e.s||1)} × ثبات ${AN2(e.h||10)} ثواني`:`${AN2(e.s||1)} مجموعات × ${AN2(e.r||10)} مرات`;
  const th=PH.has(e.id+'-A')?`<img src="${phURL(e.id+'-A')}" alt="" loading="lazy">`:'';return `<li><a href="#/p/rx/${i}">${th}<span><b>${esc(e.n)}</b><small>${dose}</small></span><em>ابدأ ←</em></a></li>`}).join('')}</ol>
 ${pain('post','ألمك بعد التمرين')}
 <div class="sgb"><button class="btn" id="rxdone">${T.done?'✓ سجّلت تمرين اليوم':'سجّل إني خلصت تمرين اليوم'}</button></div>
 <p class="note">كل اللي تسجله هنا يبقى على جوالك بس. وريه الدكتور في موعدك الجاي.</p>`;
 main.querySelectorAll('.rxs').forEach(g=>g.onclick=e=>{const b=e.target.closest('button');if(!b)return;const L2=rxLog(code);L2[today]=L2[today]||{};L2[today][g.dataset.k]=+b.dataset.v;rxSave(code,L2);g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))});
 $('#rxdone').onclick=()=>{const L2=rxLog(code);L2[today]=L2[today]||{};L2[today].done=1;rxSave(code,L2);rxPage(code)};window.scrollTo(0,0)}
function rxBuild(){stopThumbs();if(!window.qrcode){const s=document.createElement('script');s.src='lib/qrcode.js';s.onload=rxBuild;document.head.appendChild(s);main.innerHTML='<p class="note">يحمّل…</p>';return}
 const all=Object.keys(I).filter(k=>!/^rx\d+_/.test(k)).map(k=>I[k]).sort((a,b)=>a.n.localeCompare(b.n,'ar'));
 main.innerHTML=`<a class="back" href="#/">→ كل التمارين</a><h1 class="ct">وصفة تمارين للمريض</h1><p class="ce">للعيادة: اختار التمارين والجرعة، وأعطِ المريض الرابط أو الـ QR.</p>
 <div class="gate">لا تكتب اسم المريض أو أي معلومة تعرّف عليه في الملاحظة، لأنها تنحفظ داخل الرابط.</div>
 <label class="rxf">ملاحظة الدكتور (اختياري)<textarea id="rxn" maxlength="300" rows="3" placeholder="مثال: ابدأ بالتمارين ٥ أيام بالأسبوع، ووقّف إذا زاد الألم فوق ٤ من ١٠."></textarea></label>
 <label class="rxf">كم يوم بالأسبوع؟<input id="rxd" type="number" min="1" max="7" value="5"></label>
 <input id="rxq" class="rxq" placeholder="دوّر على تمرين…">
 <div id="rxall" class="rxall">${all.map(e=>`<div class="rxi" data-id="${e.id}" data-k="${esc(norm(e.n+' '+(e.e||'')))}"><label><input type="checkbox"> <b>${esc(e.n)}</b> <small>${esc(e.e||'')}</small></label>
  <span>${e.m==='hold'?`مجموعات <input class="s" type="number" min="1" max="6" value="${e.s||1}"> ثبات/ث <input class="h" type="number" min="3" max="120" value="${e.h||10}">`:`مجموعات <input class="s" type="number" min="1" max="6" value="${e.s||2}"> مرات <input class="r" type="number" min="1" max="50" value="${e.r||10}">`}</span></div>`).join('')}</div>
 <div class="sgb"><button class="btn" id="rxgo">سوّ الرابط</button></div><div id="rxout"></div>`;
 $('#rxq').oninput=e=>{const q=norm(e.target.value);main.querySelectorAll('.rxi').forEach(d=>d.hidden=q&&d.dataset.k.indexOf(q)<0)};
 $('#rxgo').onclick=()=>{const x=[...main.querySelectorAll('.rxi')].filter(d=>d.querySelector('input[type=checkbox]').checked).slice(0,12).map(d=>{const v=c=>{const i=d.querySelector('.'+c);return i?+i.value||0:0};return[d.dataset.id,v('s'),v('r'),v('h')]});
  if(!x.length){$('#rxout').innerHTML='<p class="note">اختار تمرين واحد على الأقل.</p>';return}
  const url=location.origin+location.pathname+'#/rx/'+RXB({v:1,x,n:$('#rxn').value.trim(),d:+$('#rxd').value||0});
  const q=qrcode(0,'M');q.addData(url);q.make();
  $('#rxout').innerHTML=`<div class="rxlink"><p><b>رابط المريض (${AN2(x.length)} تمارين)</b></p><input readonly value="${esc(url)}" onclick="this.select()"><div class="sgb"><button class="btn" id="rxcp">انسخ الرابط</button><a class="btn" href="${esc(url)}" target="_blank" rel="noopener">افتحه</a></div><div class="rxqr">${q.createSvgTag({cellSize:5,margin:4,scalable:true})}</div></div>`;
  $('#rxcp').onclick=()=>{try{navigator.clipboard.writeText(url);$('#rxcp').textContent='✓ انسخ'}catch(e){}}}}
const LR=c=>(window.EXLR||{})[c.id]||{};
// ---------- animated story ("افهم جسمك") ----------
let ST=null;
function storyPlayer(host,scenes,sid){if(ST)ST.stop();const AU=(EXST.AU||{})[sid]||[],aud=new Audio();aud.preload='auto';
 host.innerHTML=`<div class="sty"><div class="stf"><div class="sti"><img alt=""><svg class="pins" viewBox="0 0 100 100" preserveAspectRatio="none"></svg><div class="tags"></div></div><div class="sub"></div><button class="stp">▶ شغّل الشرح</button></div><div class="stc"><button class="sb">⏮</button><div class="dots">${scenes.map((_,i)=>`<i data-i="${i}"></i>`).join('')}</div><button class="sf">⏭</button></div><p class="cred">${esc(EXST.credit)}</p></div>`;
 const fr=host.querySelector('.stf'),inner=host.querySelector('.sti'),img=inner.querySelector('img'),pins=inner.querySelector('svg'),tags=inner.querySelector('.tags'),sub=host.querySelector('.sub'),dots=[...host.querySelectorAll('.dots i')],btn=host.querySelector('.stp');
 let i=0,timer=0,playing=false;
 function layout(a){const W=fr.clientWidth,H=fr.clientHeight;let w,h;if(a>W/H){w=W;h=W/a}else{h=H;w=H*a}inner.style.width=w+'px';inner.style.height=h+'px';inner.style.left=(W-w)/2+'px';inner.style.top=(H-h)/2+'px';return[w,h,W,H]}
 function show(k,instant){i=(k+scenes.length)%scenes.length;const [key,cx,cy,z,say,lb]=scenes[i],im=EXST.IMG[key];
  const go=()=>{const [w,h,W,H]=layout(im.a);const px=cx/100*w,py=cy/100*h;const tx=W/2-(inner.offsetLeft+px),ty=H/2-(inner.offsetTop+py);
   inner.style.transformOrigin=`${cx}% ${cy}%`;inner.style.transition=instant?'none':'transform 2.2s cubic-bezier(.4,0,.2,1)';inner.style.transform=`translate(${tx}px,${ty}px) scale(${z})`;inner.style.setProperty('--z',z);
   pins.innerHTML=lb.map(([x,y,t,lx,ly])=>`<line x1="${x}" y1="${y}" x2="${lx}" y2="${ly}"/><circle cx="${x}" cy="${y}" r="${1.2/z}"/>`).join('');
   tags.innerHTML=lb.map(([x,y,t,lx,ly],j)=>`<span class="tag" style="left:${lx}%;top:${ly}%;animation-delay:${.6+j*.5}s">${esc(t)}</span>`).join('');
   sub.textContent=say;sub.classList.remove('in');void sub.offsetWidth;sub.classList.add('in');dots.forEach((d,j)=>d.classList.toggle('on',j===i))};
  if(img.dataset.k!==key){img.onload=()=>{img.dataset.k=key;fr.classList.remove('noimg');go()};img.onerror=()=>{fr.classList.add('noimg');if(!fr.querySelector('.stnoimg')){const d=document.createElement('div');d.className='stnoimg';d.textContent='الرسم التوضيحي ما تحمّل على جهازك. الشرح مكتوب ومسموع تحت.';fr.appendChild(d)}go()};img.src=im.u;if(img.complete&&img.naturalWidth){img.dataset.k=key;go()}}else go();
  clearTimeout(timer);aud.pause();aud.onended=null;if(playing){const next=()=>{if(!playing)return;if(i<scenes.length-1)show(i+1);else{playing=false;btn.hidden=false;btn.textContent='↺ أعد الشرح'}};
   const u=AU[i];if(u&&V.on){aud.src=u.startsWith('F:')?'https://v3b.fal.media/files/b/'+u.slice(2):u;aud.onended=()=>{timer=setTimeout(next,900)};aud.play().catch(()=>{timer=setTimeout(next,Math.max(5200,say.length*85))})}
   else timer=setTimeout(next,Math.max(5200,say.length*85));
   if(AU[i+1]){const p=new Audio();p.preload='auto';p.src=AU[i+1].startsWith('F:')?'https://v3b.fal.media/files/b/'+AU[i+1].slice(2):AU[i+1]}}}
 btn.onclick=()=>{playing=true;btn.hidden=true;show(i===scenes.length-1&&btn.textContent.includes('أعد')?0:i)};
 host.querySelector('.sb').onclick=()=>show(i-1);host.querySelector('.sf').onclick=()=>show(i+1);dots.forEach(d=>d.onclick=()=>show(+d.dataset.i));
 window.addEventListener('resize',()=>show(i,true));show(0,true);
 ST={stop(){playing=false;clearTimeout(timer);aud.pause()}};}
// ---------- figure animation ----------
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function prepFig(host,e,small){const f=new F.Figure(host,{small});f.reset();const pA=F.pose(e.b,e.A),pB=F.pose(e.b,Object.assign({},e.A,e.B));
 if(e.b==='face'){f.render(pA);return {f,pA,pB,draw:t=>f.render(F.lerp(pA,pB,t))}}
 const anc=e.anc||ANC[e.b]||'pel';f.render(pA);const fix=f.last[anc].slice();return {f,pA,pB,draw:t=>f.render(F.lerp(pA,pB,t),anc,fix)}}
function loopFig(host,e,small){const g=prepFig(host,e,small);let st=performance.now(),run=true;const T=(e.t||2)*1000;
 const fr=now=>{if(!run)return;const ph=((now-st)%(2*T+800))/T;const t=ph<1?ease(ph):ph<1.4?1:ph<2.4?1-ease(ph-1.4):0;g.draw(t);requestAnimationFrame(fr)};requestAnimationFrame(fr);return {stop:()=>{run=false}}}
function stopThumbs(){thumbs.forEach(t=>t.stop());thumbs=[]}
// ---------- player ----------
let P=null;
const T3={"chin_tuck":"seated-chin-tuck-neck-retraction","chin_tuck_sup":"seated-chin-tuck-neck-retraction","neck_tilt":"seated-lateral-neck-flexion-hold","shrug_roll":"seated-shoulder-rolls-scapular-retraction","scap_squeeze":"seated-shoulder-rolls-scapular-retraction","doorway_st":"standing-wall-shoulder-opening-stretch","thoracic_ext":"seated-thoracic-extension-chest-opener","prone_y":"prone-y-t-raises","prone_t":"prone-y-t-raises","cat_cow":"cat-camel","stick_flex":"supine-overhead-shoulder-flexion-test","er_band":"band-external-rotation","ir_band":"band-internal-rotation-endurance-test","wall_pushup":"incline-push-up","row_band":"band-row","wrist_ext_ecc":"loaded-wrist-extensor-eccentric","wrist_flex_ecc":"loaded-wrist-flexor-eccentric","wrist_ext_st":"seated-wrist-extensor-stretch","wrist_flex_st":"seated-wrist-flexor-stretch","supinate":"controlled-forearm-pronation-supination","pelvic_tilt":"seated-pelvic-tilt-anterior-posterior","dead_bug":"dead-bug","bird_dog":"bird-dog","bridge":"glute-bridge","bridge_1":"single-leg-glute-bridge","press_up":"prone-press-up-spinal-extension","hip_hinge":"hip-hinge-drill","clam":"banded-clamshell","side_leg":"bodyweight-hip-abduction","hip_flexor_st":"half-kneeling-hip-flexor-rock","sit_stand":"bodyweight-box-squat","step_up":"bodyweight-step-up","hip_circles":"hip-circles","heel_slide":"knee-flexion-extension-range-of-motion","mini_squat":"bodyweight-squat","wall_sit":"wall-sit","calf_raise":"single-leg-standing-calf-raise","calf_ecc":"eccentric-calf-lowers","balance_1":"single-leg-balance","heel_walk":"heel-and-toe-walks","toe_raise":"tibialis-raise","df_band":"banded-ankle-dorsiflexion-mobilization","ankle_abc":"seated-ankle-circles","arm_circles":"arm-circles-front-back"};
function player(cid,i){stopThumbs();const c=C.find(x=>x.id===cid);if(!c)return home();i=Math.max(0,Math.min(c.x.length-1,+i||0));const e=I[c.x[i]];
 {let rf=0;try{const t=+localStorage.getItem('bc_rf');rf=t&&(Date.now()-t<864e5)}catch(_){}
  if(rf){if(P){P.stop();P=null}main.innerHTML=`<div class="pl sgate" role="alert"><h1 class="pt">التمارين موقوفة الحين</h1><div class="gate">⚠️ فحصك فيه علامة تحتاج طبيب أو طوارئ. لا تتمرن قبل ما تنشاف. إذا عندك ألم صدر، أو ضيق نفس، أو ضعف مفاجئ في الوجه أو اليد أو الرجل، أو صعوبة في الكلام: اتصل بالطوارئ الحين (٩١١ في أمريكا).</div><p class="note">بعد ما تشوف الطبيب، ارجع لفحص الجسم وعدّل إجاباتك.</p><div class="sgb"><a class="btn" href="index.html">رجوع لفحص الجسم</a></div></div>`;return}}
 {const gk='exg_'+c.id;let ok=false;try{ok=sessionStorage.getItem(gk)==='1'}catch(_){}

  const xw=XW[c.id]||'';const helper=/^(stroke|balance-elderly|fear-falling|parkinson|foot-drop)$/.test(c.id);
  if(!ok){if(P){P.stop();P=null}
   main.innerHTML=`<div class="pl sgate" role="dialog" aria-labelledby="sgt"><h1 class="pt" id="sgt">قبل ما تبدأ: سلامتك أول</h1>
   ${xw?`<div class="gate">⚠️ ${esc(xw)}</div>`:''}
   ${c.g?`<div class="gate">⚕️ <b>${esc(c.n)}</b> تحتاج تقييم من طبيب أو معالج قبل التمارين. إذا الضعف أو الأعراض جديدة أو تزيد، روح للطبيب اليوم، ولا تبدأ هنا.</div>`:''}
   <ul class="sgl"><li>وقّف فوراً إذا صار ألم حاد، أو تنميل جديد، أو دوخة، أو ضيق نفس.</li>
   <li>ضعف جديد في اليد أو الرجل أو الوجه، أو صعوبة في الكلام: هذي طوارئ، اتصل بالطوارئ (٩١١ في أمريكا).</li>
   <li>ألم ظهر مع تنميل في منطقة الجلوس أو مشكلة في البول: طوارئ.</li>
   <li>بعد عملية أو كسر أو إصابة جديدة: لا تبدأ إلا بإذن طبيبك.</li>
   <li>هذي تمارين تثقيفية عامة، مو علاج ولا بديل عن تقييمك الشخصي.</li></ul>
   <label class="sgc"><input type="checkbox" id="sgok"> ${c.g?'تم تقييمي من طبيب أو معالج، وما عندي أي علامة من فوق':'قريت التعليمات، وما عندي أي علامة من فوق'}</label>
   ${helper?`<label class="sgc"><input type="checkbox" id="sghelp"> معي شخص يساعدني، وجنبي كرسي ثابت أو جدار</label>`:''}
   <div class="sgb"><button class="btn pri" id="sggo" disabled>ابدأ التمارين</button><a class="btn" href="#/c/${c.id}">رجوع</a></div></div>`;
   const cb=$('#sgok'),go=$('#sggo'),hp=$('#sghelp');const upd=()=>{go.disabled=!(cb.checked&&(!hp||hp.checked))};cb.onchange=upd;if(hp)hp.onchange=upd;go.onclick=()=>{try{sessionStorage.setItem(gk,'1')}catch(_){}player(cid,i)};return}}
 if(P)P.stop();
 main.innerHTML=`<div class="pl"><div class="ptop"><a class="back" href="#/c/${c.id}">→ ${esc(c.n)}</a><span class="pn">تمرين ${num(i+1)} من ${num(c.x.length)}</span></div>
 <h1 class="pt">${esc(e.n)}</h1>
 <div class="stage"><div id="fig"></div><div class="cam" id="cam" hidden><video id="vid" playsinline muted></video><canvas id="cv"></canvas><div class="ring" id="ring"><b id="pct">٠٪</b><small>نحو الهدف</small></div><div class="ptsb"><b id="pts">٠</b><small>نقطة</small></div></div></div>
 <div class="cue" id="cue">جاهز؟</div>
 <div class="cnt"><div><b id="rep">٠</b><small id="repl">من ${num(e.r)}</small></div><div><b id="set">١</b><small>مجموعة من ${num(e.s)}</small></div><div><b id="tm">-</b><small>ثانية</small></div></div>
 <div class="bar"><i id="pb"></i></div>
 <div class="ctl"><button id="prev" title="السابق">⏮</button><button id="play" class="big">▶ ابدأ</button><button id="next" title="التالي">⏭</button></div>
 <div class="opt"><button id="vo">${vlab()}</button><button id="cb">📷 الكاميرا تعدّ معك</button></div>
 ${T3[e.id]?`<p class="cn b3d">🧍 شوف الحركة بمجسّم ثلاثي الأبعاد تدوّره وتبطّئه، مع الأخطاء الشائعة: <a href="https://cihataykas.github.io/talktofit-3d-exercises/#${T3[e.id]}/male" target="_blank" rel="noopener">رجل</a> · <a href="https://cihataykas.github.io/talktofit-3d-exercises/#${T3[e.id]}/female" target="_blank" rel="noopener">امرأة</a> <small>(بالإنجليزي، مكتبة TalktoFit المفتوحة)</small></p>`:''}
 <p id="camnote" class="cn">📺 تقدر تفتح الصفحة على التلفزيون أو اللابتوب وتتمرن قدامه، والكاميرا تعد معك.</p>
 <details class="steps" open><summary>الخطوات</summary><ol>${e.st.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>${e.tip?`<p class="tip">💡 ${esc(e.tip)}</p>`:''}${e.side==='each'?'<p class="tip">↔️ سوّ الجهة الثانية بعد ما تخلص.</p>':''}</details></div>`;
 const g=prepFig($('#fig'),e,false);
 if(VDM[e.id]){const f=$('#fig');f.classList.add('hasph');f.insertAdjacentHTML('afterbegin',`<div class="phw"><video id="exv" src="${VDM[e.id]}" ${PH.has(e.id+'-A')?`poster="${phURL(e.id+'-A')}"`:''} muted loop playsinline autoplay preload="auto"></video></div>`)}
 else if(PH.has(e.id+'-A')){const f=$('#fig');f.classList.add('hasph');f.insertAdjacentHTML('afterbegin',`<div class="phw"><img class="phA" src="${phURL(e.id+'-A')}" alt="${esc(e.n)}">${PH.has(e.id+'-B')?`<img class="phB" id="phB" src="${phURL(e.id+'-B')}" alt="">`:''}</div>`)}
 const d0=g.draw;g.draw=t=>{d0(t);const b=document.getElementById('phB');if(b)b.style.opacity=t};
 P=makeRun(c,i,e,g);
 $('#play').onclick=()=>P.toggle();$('#prev').onclick=()=>{location.hash=`#/p/${c.id}/${Math.max(0,i-1)}`};$('#next').onclick=()=>P.next();
 $('#vo').onclick=()=>{V.on=!V.on;$('#vo').textContent=vlab();if(!V.on)try{speechSynthesis.cancel()}catch(x){}};
 $('#cb').onclick=()=>Cam.toggle(e,P);if(new URLSearchParams(location.search).get('cam')==='1'&&e.cam)setTimeout(()=>Cam.toggle(e,P),300);
 setTimeout(()=>{const b=$('#vo');if(b)b.textContent=vlab()},1500);
 window.scrollTo(0,0)}
function makeRun(c,i,e,g){
 let pts=0,run=false,raf=0,phase='idle',t0=0,rep=0,set=1,side=1,camCount=false,doneEx=false;const sides=e.side==='each'?2:1;
 const T=(e.t||2)*1000,H=(e.m==='hold'?e.h:(e.h||1))*1000,REST=e.m==='hold'?4000:15000;
 const ui={cue:$('#cue'),rep:$('#rep'),set:$('#set'),tm:$('#tm'),pb:$('#pb'),play:$('#play')};
 const cue=(t,s)=>{ui.cue.textContent=t;if(s!==false)say(s||t)};
 const setUI=()=>{ui.rep.textContent=num(rep);ui.set.textContent=num(set);const tot=e.r*e.s*sides,done=((side-1)*e.s+(set-1))*e.r+rep;ui.pb.style.width=Math.min(100,100*done/tot)+'%'};
 function go(ph){phase=ph;t0=performance.now();
  if(ph==='count'){cue('جاهز؟ ثلاثة، اثنين، واحد',e.side==='each'&&side===2?'الجهة الثانية. ثلاثة، اثنين، واحد':'جاهز؟ ثلاثة، اثنين، واحد')}
  else if(ph==='up'){if(e.m==='time')cue(e.up);else cue(e.up,rep===0||e.m==='hold'||rep%3===0?e.up:'')}
  else if(ph==='hold'){if(e.m==='hold')cue('اثبت… '+num(Math.round(H/1000)),'اثبت')}
  else if(ph==='down'){if(e.dn)cue(e.dn,rep===0||e.m==='hold'||rep%3===0?e.dn:'')}
  else if(ph==='rest'){cue('ارتاح شوي… المجموعة الجاية بعد شوي','ارتاح')}
  else if(ph==='done'){cue('أحسنت! خلصت هالتمرين','أحسنت، خلصت هالتمرين');beep(660,.2);doneEx=true;ui.play.textContent='التمرين الجاي ▶'}}
 function repDone(){rep++;beep(rep>=e.r?990:880);if(e.m!=='time'&&e.r>1)say(AR[rep]||num(rep),1);setUI();
  if(rep>=e.r){rep=0;if(set<e.s){set++;setUI();go('rest');return}if(side<sides){side++;set=1;setUI();cue('بدّل الجهة');setTimeout(()=>run&&go('count'),1800);phase='wait';return}go('done');return}
  go('up')}
 function tick(now){if(!run)return;const dt=now-t0;let t=0;
  if(phase==='count'){ui.tm.textContent=num(Math.max(0,3-Math.floor(dt/1000)));if(dt>3000)go('up')}
  else if(phase==='up'){t=Math.min(1,dt/T);g.draw(ease(t));if(dt>=T){if(e.m==='time'){go('down')}else go('hold')}}
  else if(phase==='hold'){g.draw(1);const left=Math.ceil((H-dt)/1000);ui.tm.textContent=num(Math.max(0,left));if(e.m==='hold'&&left<=3&&left>0&&!tick['s'+left+rep+set]){tick['s'+left+rep+set]=1;say(AR[left],1)}if(dt>=H)go('down')}
  else if(phase==='down'){t=Math.min(1,dt/T);g.draw(1-ease(t));if(dt>=T){if(e.m==='time'){const el=(now-tick.start)/1000;ui.tm.textContent=num(Math.max(0,Math.round(e.h-el)));ui.pb.style.width=Math.min(100,100*el/e.h)+'%';if(el>=e.h){rep=e.r-1;repDone()}else go('up')}else if(camCount){go('waitcam')}else go('pause')}}
  else if(phase==='pause'){g.draw(0);if(dt>400)repDone()}
  else if(phase==='rest'){g.draw(0);const left=Math.ceil((REST-dt)/1000);ui.tm.textContent=num(Math.max(0,left));if(dt>=REST)go('count')}
  else if(phase==='waitcam'){g.draw(0);if(dt<60)ui.cue.textContent='دورك… سوّ الحركة والكاميرا تعد'}
  raf=requestAnimationFrame(tick)}
 const api={
  toggle(){if(doneEx)return api.next();run=!run;ui.play.textContent=run?'⏸ وقّف':'▶ كمّل';if(run){if(AC&&AC.state==='suspended')AC.resume();if(phase==='idle'){tick.start=performance.now();go('count')}else t0=performance.now()-0;raf=requestAnimationFrame(tick)}else{cancelAnimationFrame(raf);try{speechSynthesis.cancel()}catch(x){}}},
  next(){api.stop();if(i+1<c.x.length)location.hash=`#/p/${c.id}/${i+1}`;else{main.querySelector('.pl').insertAdjacentHTML('beforeend',`<div class="fin">🌿 خلصت برنامج «${esc(c.n)}» لليوم. كرره كل يوم أو حسب ما يقول طبيبك، وسجل كيف حسيت.<a class="go" href="#/c/${c.id}">رجوع للحالة</a></div>`);say('ما شاء الله، خلصت برنامج اليوم')}},
  stop(){run=false;cancelAnimationFrame(raf);try{speechSynthesis.cancel()}catch(x){}Cam.off()},
  camRep(){if(!run){api.toggle()}if(phase==='count')return;pts+=10;const pe=$('#pts');if(pe){pe.textContent=num(pts);pe.parentNode.classList.remove('pop');void pe.offsetWidth;pe.parentNode.classList.add('pop')}repDone()},
  setCam(v){camCount=v;$('#repl').textContent=v?'الكاميرا تعد':'من '+num(e.r)}
 };setUI();return api}
// ---------- camera ----------
const TV='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
const POSE_M='https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';
const FACE_M='https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';
const ang=(a,b,c)=>{const v1=[a.x-b.x,a.y-b.y],v2=[c.x-b.x,c.y-b.y];const d=Math.hypot(...v1)*Math.hypot(...v2)||1;return Math.acos(Math.max(-1,Math.min(1,(v1[0]*v2[0]+v1[1]*v2[1])/d)))*180/Math.PI};
const vis=p=>p&&(p.visibility==null||p.visibility>.5);
const M={
 armUp:L=>Math.max(vis(L[13])?ang(L[23],L[11],L[13]):0,vis(L[14])?ang(L[24],L[12],L[14]):0),
 elbow:L=>Math.min(vis(L[15])?ang(L[11],L[13],L[15]):180,vis(L[16])?ang(L[12],L[14],L[16]):180),
 knee:L=>Math.min(vis(L[27])?ang(L[23],L[25],L[27]):180,vis(L[28])?ang(L[24],L[26],L[28]):180),
 kneeExt:L=>Math.max(vis(L[27])?ang(L[23],L[25],L[27]):0,vis(L[28])?ang(L[24],L[26],L[28]):0),
 hipFlex:L=>Math.min(vis(L[25])?ang(L[11],L[23],L[25]):180,vis(L[26])?ang(L[12],L[24],L[26]):180),
 hipAng:L=>Math.min(ang(L[11],L[23],L[25]),ang(L[12],L[24],L[26])),
 neckTurn:L=>{const m=(L[7].x+L[8].x)/2,w=Math.abs(L[7].x-L[8].x)||.01;return Math.abs(L[0].x-m)/w},
 neckTilt:L=>Math.abs(Math.atan2(L[8].y-L[7].y,L[8].x-L[7].x)*180/Math.PI)%180>90?180-Math.abs(Math.atan2(L[8].y-L[7].y,L[8].x-L[7].x)*180/Math.PI):Math.abs(Math.atan2(L[8].y-L[7].y,L[8].x-L[7].x)*180/Math.PI),
 trunkLean:L=>{const s={x:(L[11].x+L[12].x)/2,y:(L[11].y+L[12].y)/2},h={x:(L[23].x+L[24].x)/2,y:(L[23].y+L[24].y)/2};return Math.abs(Math.atan2(s.x-h.x,h.y-s.y)*180/Math.PI)},
 ankle:L=>Math.min(vis(L[31])?ang(L[25],L[27],L[31]):180,vis(L[32])?ang(L[26],L[28],L[32]):180)
};
const FB={brow:b=>Math.max(b.browInnerUp||0,((b.browOuterUpLeft||0)+(b.browOuterUpRight||0))/2),eyes:b=>((b.eyeBlinkLeft||0)+(b.eyeBlinkRight||0))/2,smile:b=>((b.mouthSmileLeft||0)+(b.mouthSmileRight||0))/2,pucker:b=>b.mouthPucker||0,puff:b=>b.cheekPuff||0,sneer:b=>((b.noseSneerLeft||0)+(b.noseSneerRight||0))/2,jawOpen:b=>b.jawOpen||0};
const SYM={brow:['browOuterUpLeft','browOuterUpRight'],eyes:['eyeBlinkLeft','eyeBlinkRight'],smile:['mouthSmileLeft','mouthSmileRight'],sneer:['noseSneerLeft','noseSneerRight']};
const Cam={on:false,stream:null,det:null,raf:0,e:null,run:null,state:0,
 async load(face){const m=await import(TV+'/vision_bundle.mjs');const fs=await m.FilesetResolver.forVisionTasks(TV+'/wasm');
  if(face){let path=FACE_M;try{const r=await fetch('models/face_landmarker.task',{method:'HEAD'});if(r.ok)path='models/face_landmarker.task'}catch(x){}
   return m.FaceLandmarker.createFromOptions(fs,{baseOptions:{modelAssetPath:path,delegate:'GPU'},runningMode:'VIDEO',numFaces:1,outputFaceBlendshapes:true})}
  return m.PoseLandmarker.createFromOptions(fs,{baseOptions:{modelAssetPath:POSE_M,delegate:'GPU'},runningMode:'VIDEO',numPoses:1})},
 async toggle(e,run){if(this.on){this.off();return}
  const note=$('#camnote');this.e=e;this.run=run;const face=e.b==='face';
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){note.textContent='الكاميرا ما تشتغل في هالمتصفح. افتح الصفحة من رابط فحص الجسم في المتصفح العادي.';return}
  note.textContent='نجهز الكاميرا والذكاء الاصطناعي… أول مرة تاخذ ثواني';
  try{this.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:640},height:{ideal:480}},audio:false})}catch(x){note.textContent='ما قدرنا نفتح الكاميرا. اسمح للمتصفح يستخدمها، أو كمّل بدونها.';return}
  const v=$('#vid');v.srcObject=this.stream;await v.play().catch(()=>{});$('#cam').hidden=false;$('.stage').classList.add('two');this.on=true;$('#cb').textContent='📷 سكّر الكاميرا';
  try{this.det=await this.load(face)}catch(x){note.textContent='الجهاز ما قدر يشغل التتبع، الكاميرا تشتغل كمراية بس.';this.det=null}
  const spec=e.cam;if(spec&&this.det){run.setCam(true);note.textContent=face?'خل وجهك في نص الشاشة. نقيس الجهتين ونعد لما توصل الهدف.':'ابعد عن الجوال لين يبان جسمك كامل. نعد التكرار لما توصل الهدف.'}else{run.setCam(false);note.textContent=this.det?'هالتمرين ما نعده بالكاميرا، استخدمها مثل المراية وتابع العداد.':note.textContent}
  this.state=0;this.loop()},
 off(){this.on=false;cancelAnimationFrame(this.raf);if(this.stream)this.stream.getTracks().forEach(t=>t.stop());this.stream=null;const c=$('#cam');if(c)c.hidden=true;const st=$('.stage');if(st)st.classList.remove('two');const b=$('#cb');if(b)b.textContent='📷 الكاميرا تعدّ معك';if(this.run)try{this.run.setCam(false)}catch(x){}},
 loop(){if(!this.on)return;const v=$('#vid'),cv=$('#cv');if(!v||!cv){this.off();return}
  if(this.det&&v.readyState>=2){const W=cv.width=v.videoWidth,H=cv.height=v.videoHeight;const x=cv.getContext('2d');x.clearRect(0,0,W,H);const ts=performance.now();
   try{if(this.e.b==='face'){const r=this.det.detectForVideo(v,ts);const lm=r.faceLandmarks&&r.faceLandmarks[0];const bs=r.faceBlendshapes&&r.faceBlendshapes[0];
     if(lm){x.fillStyle='#C8A96A';for(let i=0;i<lm.length;i+=6){x.fillRect(lm[i].x*W-1,lm[i].y*H-1,2,2)}}
     if(bs&&this.e.cam){const b={};bs.categories.forEach(c=>b[c.categoryName]=c.score);this.score(FB[this.e.cam.m](b),b)}}
    else{const r=this.det.detectForVideo(v,ts);const L=r.landmarks&&r.landmarks[0];if(L){const E=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28],[27,31],[28,32]];x.strokeStyle='#C8A96A';x.lineWidth=4;E.forEach(([a,b])=>{if(vis(L[a])&&vis(L[b])){x.beginPath();x.moveTo(L[a].x*W,L[a].y*H);x.lineTo(L[b].x*W,L[b].y*H);x.stroke()}});
     if(this.e.cam&&M[this.e.cam.m])this.score(M[this.e.cam.m](L))}}}catch(err){}}
  this.raf=requestAnimationFrame(()=>this.loop())},
 score(val,b){const s=this.e.cam,up=s.to>s.from;let p=up?(val-s.from)/(s.to-s.from):(s.from-val)/(s.from-s.to);p=Math.max(0,Math.min(1,p));
  const ring=$('#ring');if(ring){ring.style.setProperty('--p',p);$('#pct').textContent=num(Math.round(p*100))+'٪'}
  if(b&&SYM[s.m]){const [l,r]=SYM[s.m];const d=Math.abs((b[l]||0)-(b[r]||0));if(d>.25&&p>.4)$('#camnote').textContent='جهة أضعف من الثانية… ساعدها بإصبعك بلطف وخل الحركة متساوية'}
  if(this.state===0&&p>=1){this.state=1;beep(990)}else if(this.state===1&&p<=0.05){this.state=0;this.run.camRep()}}
};
// ---------- router ----------
function route(){if(ST)ST.stop();const h=location.hash.replace(/^#\/?/,'').split('/');if(P&&h[0]!=='p'){P.stop();P=null}
 if(h[0]==='rx'){if(h[1])rxPage(h.slice(1).join('/'));else rxBuild()}else if(h[0]==='r')region(h[1]);else if(h[0]==='c'&&h[1]==='rx'&&window.__RXC)rxPage(window.__RXC);else if(h[0]==='c')cond(h[1]);else if(h[0]==='p'){if(h[1]==='rx'&&!C.find(x=>x.id==='rx')){let sc=window.__RXC;try{sc=sc||sessionStorage.getItem('bc_rxc')}catch(e){}if(sc)rxLoad(sc)}player(h[1],h[2])}else home()}
window.addEventListener('hashchange',route);route();
window.__ex={search,C,I,norm};
})();
