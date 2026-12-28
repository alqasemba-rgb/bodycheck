/* Remedy Body Check — «خريطتي الصحية» Remedy Health OS.
   Final on-device report: animated body map, organ panels with provenance labels, three views,
   confirmed-lab trends, timeline, 3 actions, private vault, share card. No server, no tracking,
   no overall health score. Wellness education, not diagnosis. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const JANE='https://dralqasem.janeapp.com',LU='https://www.drqba.com/therapies?t=learn/',HKEY='bc_os_hist',LKEY='bc_os_lang';
let LANG='ar';try{LANG=localStorage.getItem(LKEY)==='en'?'en':'ar'}catch(e){}
const SITEL=window.__LANG||'ar';if(SITEL==='en')LANG='en';else if(SITEL==='es')LANG='ar';
const T=(a,e)=>LANG==='en'?e:a;
const ld=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const fmt=v=>{if(v==null||isNaN(v))return '—';const a=Math.abs(v);return String(+(a>=100?v.toFixed(0):a>=10?v.toFixed(1):v.toFixed(2)))};

/* ---------- trust layer: shared provenance labels + automated-report badge ---------- */
const PROV={
 lab:['من ورقة المختبر · انت أكدته','From the lab sheet · you confirmed it'],
 labu:['رقم مختبر انت دخلته','Lab value you entered'],
 u:['انت دخلته','You entered'],
 ai:['تقدير الذكاء الاصطناعي','AI estimate'],
 tr:['نظرة تراثية','Traditional view'],
 nq:['ما نقدر نحكم','Can\u2019t judge']};
function prov(k,lang){const p=PROV[k]||PROV.u;return '<span class="hosp hosp-'+k+'">'+esc((lang||LANG)==='en'?p[1]:p[0])+'</span>'}
window.__prov=prov;
window.__autoBadge=lang=>'<span class="hosauto">'+esc((lang||LANG)==='en'?'Automated report \u2014 not reviewed by a doctor':'تقرير آلي \u2014 ما راجعه دكتور')+'</span>';

/* ---------- body regions ---------- */
const EV={'قوي':['قوي','Strong'],'متوسط':['متوسط','Moderate'],'ضعيف':['ضعيف','Limited']};
const RG=[
 {id:'brain',ar:'الدماغ والمزاج',en:'Brain & mood',x:150,y:50,em:'brain',labs:['cort','b12','hcy','o3i'],pain:['head_f','head_b'],
  med:['النوم والتوتر والسكر والحديد وب١٢ والغدة كلها تأثر على التركيز والمزاج. إذا الحزن أو القلق مستمر أكثر من أسبوعين، أو جتك أفكار تأذي فيها نفسك، كلّم طبيب أو مختص فوراً.','Sleep, stress, blood sugar, iron, B12 and thyroid all affect focus and mood. If low mood or anxiety lasts more than two weeks, or you have thoughts of harming yourself, talk to a doctor or mental-health professional right away.'],
  nat:[['نوم ٧ لـ ٩ ساعات بوقت ثابت','7\u20139 hours of sleep at a steady time','قوي'],['حركة ٣٠ دقيقة أغلب الأيام','30 minutes of movement most days','قوي'],['زفير طويل وتنفس بطيء ٥ دقايق','5 minutes of slow breathing with long exhales','متوسط'],['أوميغا ٣ من السمك الدهني','Omega-3 from oily fish','متوسط'],['أشواغاندا أو اللافندر للتوتر، بحذر ومو للحامل','Ashwagandha or lavender for stress, with care, not in pregnancy','ضعيف']],
  emo:['في الطب الصيني «الشِن» (الروح) يسكن القلب ويطلع في العقل. سؤال للتأمل: وش الفكرة اللي ترجع لها كل شوي؟','In Chinese medicine the shen (spirit) lives in the heart and shows in the mind. A question to reflect on: which thought keeps coming back?']},
 {id:'glands',ar:'الغدة والهرمونات',en:'Thyroid & hormones',x:150,y:110,em:'throat',labs:['tsh','ft4','ft3','tpo','tt','ftt','shbg','e2','dhea'],pain:['throat'],
  med:['الغدة الدرقية تنظم الطاقة والحرارة والوزن. التعب والبرد وتساقط الشعر لها أسباب كثيرة، وتحليل TSH وT4 هو اللي يفرّق. الهرمونات تتغير مع العمر والدورة والنوم.','The thyroid sets energy, temperature and weight. Fatigue, feeling cold or hair loss have many causes; TSH and free T4 tell them apart. Hormones change with age, cycle and sleep.'],
  nat:[['نوم كافي وتقليل التوتر','Enough sleep and less stress','قوي'],['تمارين قوة مرتين في الأسبوع','Strength training twice a week','متوسط'],['يود وسيلينيوم من الأكل (سمك، بيض). لا مكملات يود بدون طبيب','Iodine and selenium from food (fish, eggs). No iodine supplements without your doctor','متوسط']],
  emo:['الحلق ممر بين القلب والراس، والكلام المحبوس يقرأ عندهم كـ«ركود». سؤال للتأمل: هل فيه كلام شايله وما قلته؟','The throat links heart and head; unspoken words are read as stagnation. A question to reflect on: is there something you have not said?']},
 {id:'lungs',ar:'الرئة والتنفس',en:'Lungs & breathing',x:122,y:168,em:'lungs',labs:[],pain:['ribs'],tg:[18,19],
  med:['معدل التنفس وقت الراحة عادة بين ١٢ و٢٠ في الدقيقة. قراءة الكاميرا تقدير بس. ضيق النفس الجديد، أو مع ألم صدر، يحتاج طبيب أو طوارئ فوراً.','A resting breathing rate is usually 12\u201320 per minute. The camera reading is an estimate only. New shortness of breath, or with chest pain, needs a doctor or emergency care right away.'],
  nat:[['مشي يومي','Daily walking','قوي'],['تنفس من البطن مع زفير طويل','Belly breathing with long exhales','متوسط'],['بخار مع أعشاب عطرية للراحة، مو علاج','Aromatic herbal steam for comfort, not treatment','ضعيف']],
  emo:['في الطب الصيني الرئة مرتبطة بالحزن والتخلّي. سؤال للتأمل: وش الشي اللي محتاج تخليه يمشي؟','In Chinese medicine the lungs relate to grief and letting go. A question to reflect on: what do you need to let go of?']},
 {id:'heart',ar:'القلب والدهون',en:'Heart & lipids',x:166,y:196,em:'heart',labs:['ldl','hdl','tg','tc','crp','hcy'],pain:['chest'],tg:[2,3,6,18,19],
  med:['الضغط والكوليسترول الضار والسكر والتدخين أهم عوامل خطر القلب. ألم الصدر أو ضيق النفس المفاجئ: اتصل بـ 911 أو رقم الطوارئ في بلدك فوراً.','Blood pressure, LDL cholesterol, blood sugar and smoking are the main heart risk factors. Sudden chest pain or breathlessness: call 911 or your local emergency number now.'],
  nat:[['أكل متوسطي: خضار، زيت زيتون، سمك، مكسرات','Mediterranean eating: vegetables, olive oil, fish, nuts','قوي'],['١٥٠ دقيقة مشي سريع في الأسبوع','150 minutes of brisk walking a week','قوي'],['ترك التدخين','Stopping smoking','قوي'],['ألياف الشوفان والبقول','Oat and legume fibre','متوسط'],['الثوم','Garlic','ضعيف']],
  emo:['في الطب الصيني القلب مرتبط بالفرح والقرب من الناس. سؤال للتأمل: متى آخر مرة ضحكت من قلب مع أحد تحبه؟','In Chinese medicine the heart relates to joy and closeness. A question to reflect on: when did you last laugh freely with someone you love?']},
 {id:'liver',ar:'الكبد',en:'Liver',x:128,y:234,em:'liver',labs:['alt','ast'],pain:[],tg:[15,16],
  med:['إنزيمات الكبد (ALT وAST) ترتفع مع الكبد الدهني والأدوية والكحول والفيروسات، وحتى بعد تمرين قوي. الارتفاع يقراه الطبيب مع باقي الصورة.','Liver enzymes (ALT, AST) rise with fatty liver, medicines, alcohol, viruses and even hard exercise. A doctor reads a rise together with the full picture.'],
  nat:[['نزول ٥ لـ ١٠٪ من الوزن الزايد','Losing 5\u201310% of excess weight','قوي'],['تقليل السكريات والمشروبات المحلاة','Cutting sugar and sweet drinks','قوي'],['القهوة باعتدال','Coffee in moderation','متوسط'],['الكبد ما يحتاج «ديتوكس»، هو ينظّف نفسه. وقّف المكملات العشبية القوية إذا الإنزيمات عالية','The liver does not need a \u201cdetox\u201d; it cleans itself. Pause strong herbal supplements if enzymes are high','قوي']],
  emo:['الكبد في الطب الصيني مرتبط بالغضب والتخطيط. سؤال للتأمل: وش اللي يضايقك وما عبّرت عنه؟','In Chinese medicine the liver relates to anger and planning. A question to reflect on: what frustrates you that you have not expressed?']},
 {id:'kidneys',ar:'الكلى',en:'Kidneys',x:176,y:248,em:'kidneys',labs:['egfr','cr','ua','k','na'],pain:[],tg:[13,14],
  med:['eGFR يقيس كفاءة التصفية، وأقل من ٦٠ يحتاج متابعة طبيب. الكرياتينين يتأثر بالعضلات والبروتين والسوائل. البوتاسيوم أو الصوديوم البعيد جداً عن الطبيعي يحتاج طبيب بسرعة.','eGFR measures filtering; below 60 needs a doctor\u2019s follow-up. Creatinine is affected by muscle, protein and fluids. Potassium or sodium far from normal needs a doctor quickly.'],
  nat:[['ماء كافي، إلا إذا طبيبك قال تقلل','Enough water, unless your doctor says to limit it','قوي'],['ضبط الضغط والسكر','Keeping blood pressure and sugar in range','قوي'],['لا تكثر من المسكنات (NSAIDs) ولا المكملات بدون طبيب','Avoid frequent painkillers (NSAIDs) and supplements without your doctor','قوي']],
  emo:['الكلى في الطب الصيني مرتبطة بالخوف وطاقة الأساس. سؤال للتأمل: وش اللي يقلقك عن بكرة؟','In Chinese medicine the kidneys relate to fear and core energy. A question to reflect on: what worries you about tomorrow?']},
 {id:'gut',ar:'الهضم والسكر',en:'Digestion & sugar',x:150,y:284,em:'stomach',labs:['glu','hba1c','ins'],pain:['stomach','lowabd'],tg:[0,1,4,8,9,10,11,12,17],
  med:['السكر الصائم والسكر التراكمي يبيّنون إذا فيه ما قبل السكري. انتفاخ أو تغيّر في الإخراج مستمر، أو دم، أو نزول وزن بدون سبب، يحتاج طبيب.','Fasting glucose and HbA1c show whether there is prediabetes. Ongoing bloating or bowel change, blood, or unexplained weight loss needs a doctor.'],
  nat:[['مشي ١٠ دقايق بعد كل وجبة','A 10-minute walk after each meal','قوي'],['ألياف ٢٥ لـ ٣٠ غرام في اليوم','25\u201330 g of fibre a day','قوي'],['أكل مخمّر مثل الزبادي واللبن','Fermented foods like yoghurt and laban','متوسط'],['الزنجبيل للغثيان','Ginger for nausea','متوسط'],['الكركم','Turmeric','ضعيف']],
  emo:['في الطب الصيني الطحال والمعدة مرتبطين بكثرة التفكير. سؤال للتأمل: هل تاكل وانت مستعجل أو بالك مشغول؟','In Chinese medicine the spleen and stomach relate to overthinking. A question to reflect on: do you eat in a rush or while preoccupied?']},
 {id:'blood',ar:'الدم والطاقة',en:'Blood & energy',x:80,y:244,em:null,labs:['hb','hct','mcv','wbc','plt','ferritin','iron','tsat','tibc','folate','b12'],pain:[],tg:[3,5,7],
  med:['الحديد والهيموجلوبين وب١٢ والفوليك من أشهر أسباب التعب اللي ممكن تتصلّح. المكملات تكون بعد التحليل، لأن الحديد الزايد يضر.','Iron, haemoglobin, B12 and folate are common, fixable causes of fatigue. Supplements come after testing, because excess iron is harmful.'],
  nat:[['أكل غني بالحديد مع فيتامين سي (ليمون)','Iron-rich food with vitamin C (lemon)','قوي'],['الشاي والقهوة بعد الأكل بساعة','Tea and coffee an hour after meals','متوسط'],['ب١٢ من البيض واللحم والسمك، والنباتي يحتاج مكمل','B12 from eggs, meat and fish; vegans need a supplement','قوي']],
  emo:['في الطب الصيني «الدم» يغذّي الروح والنوم. سؤال للتأمل: هل تعطي نفسك وقت ترتاح فيه بدون إحساس بالذنب؟','In Chinese medicine \u201cblood\u201d nourishes spirit and sleep. A question to reflect on: do you let yourself rest without guilt?']},
 {id:'joints',ar:'المفاصل والعمود الفقري',en:'Joints & spine',x:126,y:470,em:'lowback',labs:['vitd','ca','mg','ua','esr','crp'],pain:['jaw','neck_b','shoulder','upback','midback','lowback','sacrum','arm','hand','hip','thigh','knee','leg','foot'],
  med:['أغلب آلام الظهر والرقبة تتحسن بالحركة والتمارين خلال أسابيع. ضعف في الرجل، أو تنميل في منطقة الجلوس، أو مشكلة في التبول مع ألم الظهر: طوارئ. فيتامين د والكالسيوم للعظام، وحمض اليوريك العالي مرتبط بالنقرس.','Most back and neck pain improves with movement and exercise over weeks. Leg weakness, numbness in the saddle area or bladder trouble with back pain is an emergency. Vitamin D and calcium matter for bone; high uric acid is linked to gout.'],
  nat:[['تمارين تقوية تدريجية','Progressive strengthening','قوي'],['المشي اليومي','Daily walking','قوي'],['حرارة أو ثلج للراحة','Heat or ice for comfort','متوسط'],['أوميغا ٣ والكركم للالتهاب','Omega-3 and turmeric for inflammation','ضعيف']],
  emo:['الطب الشعوري يربط الظهر بالحِمل والمسؤوليات. الألم حقيقي، وهذا سؤال للتأمل بس: وش الحِمل اللي تشيله لحالك؟','Mind-body traditions link the back with carrying burdens. The pain is real; this is only a question to reflect on: what are you carrying alone?']},
 {id:'skin',ar:'البشرة',en:'Skin',x:222,y:300,em:null,labs:[],pain:[],
  med:['البشرة تتأثر بالنوم والشمس والهرمونات والأكل. شامة تتغير في الشكل أو اللون أو الحجم، أو جرح ما يلتئم، يحتاج طبيب جلدية.','Skin reflects sleep, sun, hormones and diet. A mole that changes shape, colour or size, or a sore that does not heal, needs a dermatologist.'],
  nat:[['واقي شمس يومي','Daily sunscreen','قوي'],['ترطيب بعد الحمام','Moisturise after bathing','قوي'],['نوم كافي وماء','Enough sleep and water','متوسط'],['حمامات الأعشاب للراحة والريحة','Herbal baths for comfort and scent','ضعيف']],
  emo:['الجلد حدودنا مع العالم. سؤال للتأمل: هل تحس إن حدودك محترمة مع اللي حولك؟','Skin is our border with the world. A question to reflect on: do you feel your boundaries are respected?']}
];
const RGI={};RG.forEach(r=>RGI[r.id]=r);
const TG_EN=['Balanced tongue','Peeled coating','Red tongue','Purple tongue','Swollen tongue','Thin tongue','Red spots','Cracked tongue','Tooth marks','White coating','Yellow coating','Black coating','Slippery wet coating','Low kidney zone','Raised kidney zone','Low liver\u2013gallbladder zone','Raised liver\u2013gallbladder zone','Low spleen\u2013stomach zone','Raised heart\u2013lung zone','Low heart\u2013lung zone'];
const POST={forward_head:['الرأس متقدم للأمام','Forward head'],rounded:['الكتفين مدوّرين','Rounded shoulders'],sway:['الحوض متقدم','Sway posture'],hips_back:['الحوض متأخر','Hips back'],knee_hyper:['فرط تمدد الركبة','Knee hyperextension'],head_tilt:['ميلان الرأس','Head tilt'],shoulder:['الكتفين مو متساويين','Uneven shoulders'],pelvis:['الحوض مائل','Pelvic tilt'],valgus:['ركبة للداخل','Knees in'],varus:['ركبة للخارج','Knees out'],shift:['الجذع منحرف','Trunk shift']};
const PAINN={head_f:['الراس','Head'],head_b:['مؤخرة الراس','Back of head'],jaw:['الفك','Jaw'],throat:['الحلق','Throat'],neck_b:['الرقبة','Neck'],shoulder:['الكتف','Shoulder'],chest:['الصدر','Chest'],ribs:['الجنب','Side of chest'],stomach:['المعدة','Stomach'],lowabd:['أسفل البطن','Lower belly'],upback:['أعلى الظهر','Upper back'],midback:['وسط الظهر','Mid back'],lowback:['أسفل الظهر','Low back'],sacrum:['العجز','Sacrum'],arm:['الذراع','Arm'],hand:['اليد','Hand'],hip:['الورك','Hip'],thigh:['الفخذ','Thigh'],knee:['الركبة','Knee'],leg:['الساق','Leg'],foot:['القدم','Foot']};
const PROG={neck_b:['prog-neck-posture','الرقبة والوضعية','Neck & posture'],head_b:['prog-neck-posture','الرقبة والوضعية','Neck & posture'],jaw:['prog-jaw','برنامج الفك','Jaw program'],shoulder:['prog-shoulder','برنامج الكتف','Shoulder program'],upback:['prog-desk-reset','روتين المكتب','Desk reset'],midback:['prog-desk-reset','روتين المكتب','Desk reset'],lowback:['prog-low-back','برنامج أسفل الظهر','Low-back program'],sacrum:['prog-low-back','برنامج أسفل الظهر','Low-back program'],hip:['prog-hip','برنامج الورك','Hip program'],thigh:['prog-hip','برنامج الورك','Hip program'],knee:['prog-knee','برنامج الركبة','Knee program'],leg:['prog-sciatica','برنامج عرق النسا','Sciatica program'],foot:['prog-heel-foot','الكعب والقدم','Heel & foot'],arm:['prog-tennis-elbow','برنامج الكوع','Elbow program'],
 forward_head:['prog-neck-posture','الرقبة والوضعية','Neck & posture'],rounded:['prog-desk-reset','روتين المكتب','Desk reset'],sway:['prog-low-back','برنامج أسفل الظهر','Low-back program'],hips_back:['prog-low-back','برنامج أسفل الظهر','Low-back program'],pelvis:['prog-hip','برنامج الورك','Hip program'],valgus:['prog-knee','برنامج الركبة','Knee program'],knee_hyper:['prog-knee','برنامج الركبة','Knee program'],head_tilt:['prog-neck-posture','الرقبة والوضعية','Neck & posture'],shift:['prog-low-back','برنامج أسفل الظهر','Low-back program'],shoulder_p:['prog-shoulder','برنامج الكتف','Shoulder program']};
const MZ=id=>String(id||'').replace(/^مزاجك:\s*/,'');
const RED_TXT=['هالرقم يحتاج تقييم عاجل في الطوارئ اليوم، حتى لو ما عندك أي أعراض، وما يكفي موعد عادي. إذا معه ألم صدر أو ضيق نفس أو إغماء أو نزيف أو تشوش أو ضعف شديد، اتصل بـ 911 أو رقم الطوارئ في بلدك الحين. هالأداة ما تراقب نتايجك وما أحد يتابعها، فلا تنتظر أحد يتصل فيك.','This value needs medical review today. Note: this tool does not monitor your results and nobody follows them in real time, so do not wait for a call. Contact your doctor today, and if you have chest pain, breathlessness, fainting, bleeding, confusion or severe weakness, call 911 or your local emergency number now.'];
const ST={low:['منخفض','Low'],high:['مرتفع','High'],norm:['ضمن المرجع','In range'],na:['بدون مرجع','No range'],unit:['تأكد من الوحدة','Check unit']};

/* ---------- gather data (read-only from other modules) ---------- */
function labsData(){const o=ld('bc_labs');const LT=window.__labsTest;
 const R={has:false,ok:false,date:'',rows:[],crit:[]};if(!o||!Array.isArray(o.rows))return R;
 const rows=o.rows.filter(r=>r&&r.k&&r.v!=null&&r.v!==''&&!isNaN(r.v));if(!rows.length)return R;
 R.has=true;R.ok=o.ok===true;R.date=o.date||o.d||'';if(!R.ok)return R;
 try{if(LT&&LT.setSex)LT.setSex(o.sex||'')}catch(e){}
 rows.forEach(r=>{const m=LT&&LT.MK&&LT.MK[r.k];let s=null;try{if(LT&&m)s=LT.status(r.k,r)}catch(e){}
  const x={k:r.k,r,m,s,name:m?(LANG==='en'?m.en:m.n):r.k,unit:m?m.u:(r.u||''),v:s&&s.n&&s.n.ok?s.n.v:+r.v,file:r.o==='file'};
  R.rows.push(x);if(s&&s.crit)R.crit.push(x)});
 return R}
function gather(){const B=window.BCS||{};const D={labs:labsData(),B};
 D.tongue=B.tongue===null?'nq':(B.tongue&&Array.isArray(B.tongue.ks)?B.tongue.ks.map(Number):null);
 D.face=B.face===null?'nq':(B.face||null);
 D.post=Array.isArray(B.posture)?B.posture:null;  {const mo=ld('bc_motion');if(mo&&mo.t&&Date.now()-mo.t<60*864e5)D.mo=mo}
 D.pain=B.pain||null;D.vit=B.vitals===null?'nq':(B.vitals||null);
 const vh=ld('bc_vitals');if(!D.vit&&Array.isArray(vh)&&vh.length)D.vitLast=vh[vh.length-1];
 const mz=ld('bc_mizaj');D.mz=B.mizaj||(Array.isArray(mz)&&mz.length?mz[mz.length-1]:null);
 return D}
function regionData(r,D){const it=[];let crit=[];
 if(r.labs.length&&D.labs.ok)D.labs.rows.filter(x=>r.labs.includes(x.k)).forEach(x=>{it.push({t:'lab',x});if(x.s&&x.s.crit)crit.push(x)});
 if(r.tg&&Array.isArray(D.tongue)){const ks=D.tongue.filter(k=>r.tg.includes(k));if(ks.length)it.push({t:'tongue',ks})}
 if(r.tg&&D.tongue==='nq')it.push({t:'nq',what:T('صورة اللسان ما كانت واضحة','The tongue photo was not clear')});
 if(D.pain&&Array.isArray(D.pain.regs)){const rs=D.pain.regs.filter(p=>r.pain.includes(p));if(rs.length)it.push({t:'pain',rs,sev:D.pain.sev})}
 if(r.id==='joints'&&D.post&&D.post.length)it.push({t:'post',ks:D.post});  if(r.id==='joints'&&D.mo)it.push({t:'mo',o:D.mo});
 if(r.id==='brain'&&D.pain&&(D.pain.stress||D.pain.sleep))it.push({t:'mood',stress:D.pain.stress,sleep:D.pain.sleep});
 if(r.id==='heart'||r.id==='lungs'){const V=D.vit&&D.vit!=='nq'?D.vit:null;if(V&&(r.id==='heart'?V.hr:V.rr))it.push({t:'vit',v:V});else if(D.vit==='nq')it.push({t:'nq',what:T('تسجيل النبض ما كان واضح','The pulse recording was not clear')})}
 if(r.id==='skin'){if(D.face==='nq')it.push({t:'nq',what:T('صورة الوجه ما كانت واضحة','The face photo was not clear')});else if(D.face)it.push({t:'face',f:D.face})}
 const rf=D.pain&&Array.isArray(D.pain.rf)&&D.pain.rf.length&&(r.id==='joints'||r.id==='heart'||r.id==='brain');
 return {it,crit,rf}}

/* ---------- history (snapshots on this device) ---------- */
function hist(){const h=ld(HKEY);return Array.isArray(h)?h:[]}
function snapshot(D){const s={};
 if(D.labs.ok&&D.labs.rows.length){s.lab={date:D.labs.date,v:{}};D.labs.rows.forEach(x=>{if(isFinite(x.v))s.lab.v[x.k]=+(+x.v).toFixed(3)})}
 if(D.pain&&D.pain.sev!=null&&!isNaN(D.pain.sev))s.pain=+D.pain.sev;
 if(D.post)s.post=D.post.length;
 if(D.vit&&D.vit!=='nq'&&D.vit.hr)s.hr=D.vit.hr;
 if(Array.isArray(D.tongue))s.tg=D.tongue.length;
 if(D.mz&&D.mz.id)s.mz=MZ(D.mz.id);
 if(!Object.keys(s).length)return;
 const H=hist(),last=H.length?H[H.length-1]:null;const sig=JSON.stringify(s);
 if(last){const c=Object.assign({},last);delete c.t;if(JSON.stringify(c)===sig)return}
 s.t=Date.now();H.push(s);sv(HKEY,H.slice(-60))}
function series(k){const H=hist();const out=[];const seen={};
 if(k.startsWith('lab:')){const m=k.slice(4);H.forEach(s=>{if(s.lab&&s.lab.v&&s.lab.v[m]!=null){const d=s.lab.date||new Date(s.t).toISOString().slice(0,10);if(seen[d]!==undefined)out[seen[d]].v=s.lab.v[m];else{seen[d]=out.length;out.push({d,v:s.lab.v[m]})}}})}
 else if(k==='hr'){const vh=ld('bc_vitals');(Array.isArray(vh)?vh:[]).forEach(x=>{if(x&&x.hr)out.push({d:new Date(x.t||0).toISOString().slice(0,10),v:x.hr})})}
 else H.forEach(s=>{if(s[k]!=null)out.push({d:new Date(s.t).toISOString().slice(0,10),v:s[k]})});
 return out}
function spark(pts,lab){if(pts.length<2)return '';const W=220,H=46,P=6;const vs=pts.map(p=>p.v);let a=Math.min(...vs),b=Math.max(...vs);if(a===b){a-=1;b+=1}
 const X=i=>P+i*(W-2*P)/(pts.length-1),Y=v=>H-P-(v-a)*(H-2*P)/(b-a);const d=pts.map((p,i)=>(i?'L':'M')+X(i).toFixed(1)+','+Y(p.v).toFixed(1)).join('');
 return '<figure class="hosspark"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(lab)+'"><path d="'+d+'" fill="none" stroke="#C8A96A" stroke-width="2"/>'+pts.map((p,i)=>'<circle cx="'+X(i).toFixed(1)+'" cy="'+Y(p.v).toFixed(1)+'" r="2.6" fill="#C8A96A"/>').join('')+'</svg><figcaption>'+esc(lab)+': <bdi dir="ltr">'+pts.map(p=>esc(fmt(p.v))).join(' \u2192 ')+'</bdi> <span class="note"><bdi dir="ltr">('+esc(pts[0].d)+' \u2192 '+esc(pts[pts.length-1].d)+')</bdi></span></figcaption></figure>'}

/* ---------- three actions ---------- */
function actions(D){const A=[];const add=(id,ar,en,btn)=>{if(!A.some(a=>a.id===id))A.push({id,ar,en,btn})};
 const st=k=>{const x=D.labs.ok&&D.labs.rows.find(r=>r.k===k);return x&&x.s?x.s.st:null};const val=k=>{const x=D.labs.ok&&D.labs.rows.find(r=>r.k===k);return x?x.v:null};
 const rf=D.pain&&Array.isArray(D.pain.rf)&&D.pain.rf.length;
 if(D.labs.crit.length)add('doc','روح الطوارئ اليوم عن '+D.labs.crit.map(x=>x.m?x.m.n:x.k).join('، ')+'، حتى لو ما عندك أعراض. هالرقم ما يكفيه موعد عادي. وإذا عندك ألم صدر أو ضيق نفس أو إغماء اتصل برقم الطوارئ في بلدك الحين (911 في أمريكا).','Go to the emergency department today about '+D.labs.crit.map(x=>x.m?x.m.en:x.k).join(', ')+', even without symptoms. A routine appointment is not enough. If you have chest pain, shortness of breath or fainting, call 911 now.',null);else if(rf)add('doc','كلّم طبيبك اليوم عن علامات الخطر اللي اخترتها في الألم. وإذا عندك أعراض قوية اتصل بـ 911 أو رقم الطوارئ في بلدك.','Contact your doctor today about the warning signs you chose in the pain check. If symptoms are severe, call 911 or your local emergency number.',{h:JANE,ar:'احجز مع الدكتور',en:'Book with the doctor'});
 if(D.labs.crit.length||rf)return A;
 const soonL=D.labs.ok?D.labs.rows.filter(x=>x.s&&x.s.soon):[];if(soonL.length)add('soon','كلّم طبيبك خلال يوم أو يومين عن '+soonL.map(x=>x.m?x.m.n:x.k).join('، ')+'. مو طارئ لحاله، بس ما ينتظر.','Contact your doctor within a day or two about '+soonL.map(x=>x.m?x.m.en:x.k).join(', ')+'. Not an emergency by itself, but it should not wait.',{h:JANE,ar:'احجز مع الدكتور',en:'Book with the doctor'});
 const a1=val('hba1c'),g=val('glu');const sugar=(a1!=null&&a1>=5.7)||(g!=null&&g>=100);
 if(sugar)add('walk','امشِ ١٠ دقايق بعد كل وجبة رئيسية هالأسبوع.','Walk for 10 minutes after each main meal this week.');
 if(st('vitd')==='low')add('vitd','شمس على الذراعين ١٠ لـ ٢٠ دقيقة الصبح بدري أو العصر، واسأل طبيبك عن جرعة فيتامين د المناسبة لك.','Get 10\u201320 minutes of sun on your arms early morning or late afternoon, and ask your doctor about the right vitamin D dose.');
 if(['ferritin','hb','tsat','b12','folate'].some(k=>st(k)==='low'))add('iron','أكل غني بالحديد مع ليمون، والشاي والقهوة بعد الأكل بساعة. والمكملات بس بعد كلام طبيبك.','Eat iron-rich food with lemon and have tea or coffee an hour after meals. Supplements only after talking with your doctor.');
 if(st('ldl')==='high'||st('tg')==='high')add('med','بدّل وجبة وحدة في اليوم لأكل متوسطي: خضار وزيت زيتون وسمك أو بقول.','Swap one meal a day for Mediterranean food: vegetables, olive oil, fish or legumes.');
 const pk=[...(D.pain&&D.pain.regs||[]),...(D.post||[])].map(k=>PROG[k]).filter(Boolean);
 if(pk.length){const p=pk[0];add('prog','سوّ «'+p[1]+'» ١٠ دقايق، ٥ أيام هالأسبوع، وسجّل ألمك قبل وبعد.','Do the \u201c'+p[2]+'\u201d routine for 10 minutes, 5 days this week, and note your pain before and after.',{h:LU+p[0],ar:'افتح البرنامج',en:'Open the program'})}
 const V=D.vit&&D.vit!=='nq'?D.vit:null;
 if((D.pain&&(D.pain.stress==='yes'||D.pain.sleep==='broken'||D.pain.sleep==='little'))||(V&&V.hr>90))add('breath','قبل النوم: ٥ دقايق تنفس بطيء مع زفير أطول من الشهيق.','Before bed: 5 minutes of slow breathing with exhales longer than inhales.');
 const kid=st('egfr')==='low';
 if(D.mz&&!sugar&&!kid)add('soak','نقع قدم دافي (٣٦ لـ ٣٧ درجة) مرتين هالأسبوع قبل النوم بخلطة مزاجك.','A warm foot soak (36\u201337\u00b0C) twice this week before bed with your mizaj blend.',{go:'mizaj',ar:'خلطتك',en:'Your blend'});
 if(!A.length){add('t1','ابدأ بصورة لسانك في ضوء النهار.','Start with a daylight photo of your tongue.',{go:'tongue',ar:'صوّر لسانك',en:'Tongue photo'});add('t2','افحص قوامك بصورة أمامية وجانبية.','Check your posture with a front and side photo.',{go:'posture',ar:'افحص القوام',en:'Posture check'});add('t3','اكتشف مزاجك في أربع مدارس طب.','Discover your mizaj in four medical traditions.',{go:'mizaj',ar:'مزاجك',en:'Your mizaj'})}
 return A.slice(0,3)}

/* ---------- rendering ---------- */
let CUR=null,BUILT=false;
const SIL='M136,94 C136,106 133,113 126,117 L98,127 C82,133 74,145 72,160 L64,248 C61,278 57,308 55,330 C54,342 58,350 64,351 C70,351 73,343 74,332 L85,250 L93,196 L97,250 C97,270 93,290 95,310 L101,350 L105,440 C105,470 109,520 111,560 C111,580 108,593 118,597 C128,599 135,592 135,580 L139,470 L146,384 L150,372 L154,384 L161,470 L165,580 C165,592 172,599 182,597 C192,593 189,580 189,560 C191,520 195,470 195,440 L199,350 L205,310 C207,290 203,270 203,250 L207,196 L215,250 L226,332 C227,343 230,351 236,351 C242,350 246,342 245,330 C243,308 239,278 236,248 L228,160 C226,145 218,133 202,127 L174,117 C167,113 164,106 164,94 Z';
function bodySVG(has){const P={brain:[150,67],glands:[150,115],lungs:[132,141],heart:[158,156],liver:[135,180],kidneys:[174,209],gut:[150,222],blood:[213,209],joints:[132,376],skin:[234,279]};
 return '<svg class="hosbody hosholo" viewBox="0 0 300 537" role="group" aria-label="'+esc(T('خريطة الجسم','Body map'))+'"><defs><radialGradient id="hosmg" cx="50%" cy="50%" r="62%"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="hosm"><rect width="300" height="537" fill="url(#hosmg)"/></mask></defs>'+
 '<image href="body-holo2.webp" x="0" y="0" width="300" height="537" preserveAspectRatio="xMidYMid meet" mask="url(#hosm)"/>'+
 RG.map(r=>{const p=P[r.id]||[r.x,r.y];return '<g class="hoshot'+(has[r.id]?' has':'')+'" data-hos="'+r.id+'" tabindex="0" role="button" aria-label="'+esc(T(r.ar,r.en))+'"><circle class="ring" cx="'+p[0]+'" cy="'+p[1]+'" r="14"/><circle class="dot" cx="'+p[0]+'" cy="'+p[1]+'" r="4.5"/></g>'}).join('')+'</svg>'}
function evb(e){const x=EV[e]||EV['ضعيف'];return '<span class="hosev hosev-'+(e==='قوي'?'s':e==='متوسط'?'m':'w')+'">'+esc(T('دليل ','Evidence: ')+(LANG==='en'?x[1]:x[0]))+'</span>'}
function itemHTML(o){
 if(o.t==='lab'){const x=o.x,s=x.s;const ref=s&&s.ref&&(s.ref.lo!=null||s.ref.hi!=null)?(s.ref.lo!=null?fmt(s.ref.lo):'')+' \u2013 '+(s.ref.hi!=null?fmt(s.ref.hi):''):'';
  return '<div class="hosit"><div class="hosrow"><b>'+esc(x.name)+'</b><span class="hosval">'+esc(fmt(x.v))+' <small>'+esc(x.unit)+'</small></span></div><div class="hosmeta">'+(s?'<span class="hosst">'+esc(T(...(ST[s.st]||ST.na)))+'</span>':'')+(ref?' <span>'+esc(T('المرجع: ','Range: ')+ref)+'</span>':'')+(s&&s.band&&LANG!=='en'?' <span>· '+esc(s.band)+'</span>':'')+'</div>'+prov(x.file?'lab':'labu')+'</div>'}
 if(o.t==='tongue'){const TN=window.T_NAMES||null;return '<div class="hosit"><b>'+esc(T('من صورة لسانك','From your tongue photo'))+'</b><div class="hosmeta">'+o.ks.map(k=>esc(LANG==='en'?(TG_EN[k]||'#'+k):(TN&&TN[k]?TN[k][0]:TG_EN[k]))).join(T('، ',', '))+'</div>'+prov('ai')+' '+prov('tr')+'<div class="note">'+esc(T('ربط مناطق اللسان بالأعضاء من الطب الصيني التقليدي، وما يعني وجود مرض في العضو.','Tongue-zone links to organs come from traditional Chinese medicine and do not mean the organ is diseased.'))+'</div></div>'}
 if(o.t==='pain')return '<div class="hosit"><b>'+esc(T('ألم اخترته','Pain you marked'))+'</b><div class="hosmeta">'+o.rs.map(k=>esc(T(...(PAINN[k]||[k,k])))).join(T('، ',', '))+(o.sev!=null?' · '+esc(T('الشدة ','Severity ')+o.sev+'/10'):'')+'</div>'+prov('u')+'</div>';
 if(o.t==='mo'){const m=o.o,dt=new Date(m.t).toLocaleDateString(window.__LANG==='es'?'es':(LANG==='en'||window.__LANG==='en')?'en-US':'ar-EG');return '<div class="hosit"><b>'+esc(T('من فيديو الحركة','From your movement video'))+' · '+esc(dt)+'</b><div class="hosmeta">'+(m.keys&&m.keys.length?m.keys.map(k=>esc(T(...(POST[k]||[k,k])))).join(T('، ',', '))+'<br>':'')+(m.lines||[]).map(esc).join(' · ')+'</div>'+prov('ai')+' <a class="pchip" href="move.html">'+esc(T('سجّل فيديو جديد','Record a new video'))+'</a></div>'}
  if(o.t==='post')return '<div class="hosit"><b>'+esc(T('من صور القوام','From your posture photos'))+'</b><div class="hosmeta">'+o.ks.map(k=>esc(T(...(POST[k]||[k,k])))).join(T('، ',', '))+'</div>'+prov('ai')+'</div>';
 if(o.t==='mood'){const S={yes:['إيه','yes'],some:['أحياناً','sometimes'],no:['لا','no']},Z={good:['زين','good'],broken:['متقطع','broken'],little:['قليل','short']};return '<div class="hosit"><b>'+esc(T('التوتر والنوم','Stress & sleep'))+'</b><div class="hosmeta">'+(o.stress?esc(T('الألم يزيد مع التوتر: ','Pain rises with stress: ')+T(...(S[o.stress]||[o.stress,o.stress]))):'')+(o.sleep?' · '+esc(T('النوم: ','Sleep: ')+T(...(Z[o.sleep]||[o.sleep,o.sleep]))):'')+'</div>'+prov('u')+'</div>'}
 if(o.t==='vit'){const V=o.v;return '<div class="hosit"><b>'+esc(T('من الكاميرا','From the camera'))+'</b><div class="hosmeta">'+(V.hr?esc(T('النبض ','Pulse ')+V.hr+T(' بالدقيقة',' /min')):'')+(V.rr?' · '+esc(T('التنفس ','Breathing ')+V.rr+T(' بالدقيقة',' /min')):'')+'</div>'+prov('ai')+'<div class="note">'+esc(T('تقدير من الكاميرا، مو جهاز طبي.','A camera estimate, not a medical device.'))+'</div></div>'}
 if(o.t==='face'){const n=(o.f.flags||[]).length,s=(o.f.skin||[]).length;return '<div class="hosit"><b>'+esc(T('من صورة وجهك','From your face photo'))+'</b><div class="hosmeta">'+esc(T('ملاحظات ألوان مناطق الوجه: ','Face-zone colour notes: ')+n+T(' · ملاحظات البشرة: ',' · skin notes: ')+s)+'</div>'+prov('ai')+' '+prov('tr')+'</div>'}
 if(o.t==='nq')return '<div class="hosit"><b>'+esc(o.what)+'</b>'+prov('nq')+'<div class="note">'+esc(T('ما نعرض نتيجة من صورة أو تسجيل ضعيف. أعده في ضوء النهار.','We don\u2019t show results from a weak photo or recording. Try again in daylight.'))+'</div></div>';
 return ''}
function panelHTML(id,D){const r=RGI[id];const R=regionData(r,D);let h='<div class="hospanel" aria-live="polite"><div class="hosph"><h3>'+esc(T(r.ar,r.en))+'</h3>'+window.__autoBadge()+'</div>';
 if(R.crit.length||R.rf)h+='<div class="hosred"><b>\u26a0 '+esc(T('راجع طبيبك أو الطوارئ اليوم','See your doctor or emergency care today'))+'</b><span>'+(R.crit.length?esc(R.crit.map(x=>x.name+' = '+fmt(x.v)+' '+x.unit).join(T('، ',', ')))+'. ':esc(T('اخترت علامات خطر في فحص الألم. ','You chose warning signs in the pain check. ')))+esc(T(...RED_TXT))+'</span><a class="hosbtn" href="'+JANE+'" target="_blank" rel="noopener">'+esc(T('احجز مع الدكتور','Book with the doctor'))+'</a></div>';
 h+='<h4>'+esc(T('بياناتك هنا','Your data here'))+'</h4>';
 if(R.it.length)h+=R.it.map(itemHTML).join('');
 else h+='<div class="hosit"><span class="note">'+esc(T('ما عندنا بيانات لهالمنطقة للحين.','No data for this area yet.'))+'</span>'+(r.id==='joints'?' <a class="pchip" href="move.html">'+esc(T('حلّل حركتك بالفيديو','Analyse your movement on video'))+'</a> <button class="pchip" data-hosgo="posture">'+esc(T('صوّر قوامك','Posture photos'))+'</button>':'')+'</div>';
 if(r.labs.length){if(!D.labs.has)h+='<div class="hosit hoscta"><b>'+esc(T('✦ ارفع تحاليلك','✦ Add your labs'))+'</b><span class="note">'+esc(T('اختياري: يصير تقريرك أشمل. تنقرى داخل جوالك بس.','Optional: makes your report more complete. Read on your phone only.'))+'</span><button class="pchip" data-hosgo="labs">'+esc(T('تحاليلي','My labs'))+'</button></div>';
  else if(!D.labs.ok)h+='<div class="hosit hoscta"><b>'+esc(T('عندك تحاليل ما أكدتها للحين','You have labs you haven\u2019t confirmed yet'))+'</b><span class="note">'+esc(T('نعرض الأرقام بس بعد ما تراجع كل قيمة ووحدتها والتاريخ وتأكدها.','We only show values after you check each value, unit and date and confirm them.'))+'</span><button class="pchip" data-hosgo="labs">'+esc(T('أكّد تحاليلي','Confirm my labs'))+'</button></div>'}
 const sp=r.labs.map(k=>{const p=series('lab:'+k);if(p.length<2)return '';const x=D.labs.rows.find(z=>z.k===k);return spark(p,x?x.name:k)}).join('')+(r.id==='heart'?spark(series('hr'),T('النبض','Pulse')):'')+(r.id==='joints'?spark(series('pain'),T('شدة الألم','Pain severity'))+spark(series('post'),T('ملاحظات القوام','Posture notes')):'');
 if(sp)h+='<h4>'+esc(T('تغيّرك مع الوقت','Your change over time'))+'</h4>'+sp;
 h+='<h4>'+esc(T('ثلاث نظرات','Three views'))+'</h4><div class="hos3">'+
  '<div class="hosv"><div class="k">'+esc(T('النظرة الطبية','Medical view'))+'</div><p>'+esc(T(...r.med))+'</p></div>'+
  '<div class="hosv"><div class="k">'+esc(T('النظرة الطبيعية','Natural view'))+'</div><ul>'+r.nat.map(n=>'<li>'+esc(LANG==='en'?n[1]:n[0])+' '+evb(n[2])+'</li>').join('')+'</ul></div>'+
  '<div class="hosv"><div class="k">'+esc(T('النظرة الشعورية','Emotional view'))+'</div><p>'+esc(T(...r.emo))+'</p><div class="note">'+esc(T('للتأمل بس: المشاعر ما تسبب أمراض الأعضاء، وهالربط من الطب التقليدي.','For reflection only: emotions do not cause organ disease; this link comes from traditional medicine.'))+'</div></div></div>';
 const links=[];
 if(r.em)links.push('<button class="pchip" data-hosemo="'+r.em+'">'+esc(T('خريطة المشاعر لهالمنطقة','Emotion map for this area'))+'</button>');
 if(r.labs.length)links.push('<button class="pchip" data-hosgo="labs">'+esc(T('تحاليلي','My labs'))+'</button>');
 if(r.tg)links.push('<button class="pchip" data-hosgo="tongue">'+esc(T('صوّر لسانك','Tongue photo'))+'</button>');
 if(r.id==='joints'&&!D.mo)links.push('<a class="pchip" href="move.html">'+esc(T('حلّل حركتك بالفيديو','Analyse your movement on video'))+'</a>');if(r.id==='joints'){const seen=new Set();[...(D.pain&&D.pain.regs||[]),...(D.post||[])].map(k=>PROG[k]).filter(Boolean).forEach(p=>{if(seen.has(p[0]))return;seen.add(p[0]);links.push('<a class="pchip" target="_blank" rel="noopener" href="'+LU+p[0]+'">'+esc(T(p[1],p[2]))+'</a>')});
  if(!seen.size)links.push('<a class="pchip" target="_blank" rel="noopener" href="'+LU+'prog-arthritis">'+esc(T('حركة لطيفة للمفاصل','Gentle joint routine'))+'</a>','<button class="pchip" data-hosgo="posture">'+esc(T('افحص القوام','Posture check'))+'</button>')}
 if(r.id==='blood'||(r.id==='joints'&&D.labs.ok&&D.labs.rows.some(x=>x.k==='vitd'&&x.s&&x.s.st==='low')))links.push('<a class="pchip" target="_blank" rel="noopener" href="'+LU+'prog-bone-strength">'+esc(T('برنامج قوة العظام','Bone-strength program'))+'</a>');
 if(r.id==='skin')links.push('<button class="pchip" data-hosgo="face">'+esc(T('صوّر وجهك','Face photo'))+'</button>');
 if(r.id==='heart'||r.id==='lungs')links.push('<button class="pchip" data-hosgo="vitals">'+esc(T('النبض والتنفس','Pulse & breathing'))+'</button>');
 h+='<div class="row hoslinks">'+links.join('')+'<a class="pchip hosbook" href="'+JANE+'" target="_blank" rel="noopener">'+esc(T('احجز مراجعة مع الدكتور','Book a review with the doctor'))+'</a></div></div>';
 return h}
function timelineHTML(){const H=hist().slice(-12).reverse();if(!H.length)return '<div class="note">'+esc(T('يبدأ خطك الزمني أول ما تسوي أي فحص.','Your timeline starts with your first check.'))+'</div>';
 return '<ol class="hostl">'+H.map(s=>{const p=[];if(s.lab)p.push(T('تحاليل','Labs')+(s.lab.date?' ('+s.lab.date+')':'')+': '+Object.keys(s.lab.v).length+T(' رقم',' values'));if(s.mz)p.push(T('مزاج: ','Mizaj: ')+s.mz);if(s.tg!=null)p.push(T('علامات اللسان: ','Tongue signs: ')+s.tg);if(s.post!=null)p.push(T('ملاحظات القوام: ','Posture notes: ')+s.post);if(s.pain!=null)p.push(T('شدة الألم: ','Pain: ')+s.pain+'/10');if(s.hr)p.push(T('النبض: ','Pulse: ')+s.hr);
  return '<li><time>'+esc(new Date(s.t).toLocaleDateString(({en:'en-US',es:'es'})[window.__LANG]||'ar'))+'</time><span>'+esc(p.join(' · '))+'</span></li>'}).join('')+'</ol>'}
function render(){const sec=$('hos');if(!sec)return;const D=gather();snapshot(D);
 sec.setAttribute('dir',(LANG==='en'||SITEL!=='ar')?'ltr':'rtl');sec.setAttribute('lang',SITEL!=='ar'?SITEL:LANG);
 const has={};RG.forEach(r=>{has[r.id]=regionData(r,D).it.some(o=>o.t!=='nq')});const nHas=Object.values(has).filter(Boolean).length;
 const A=actions(D);const crit=D.labs.crit.length||(D.pain&&Array.isArray(D.pain.rf)&&D.pain.rf.length);
 let h='<div class="card hoshead" style="grid-column:1/-1"><div class="hostop"><div><div class="k">REMEDY HEALTH OS</div><h2>'+esc(T('خريطتي الصحية','My health map'))+'</h2></div>'+(SITEL==='ar'?'<button class="pchip hoslang" data-hoslang="1">'+(LANG==='en'?'عربي':'English')+'</button>':'')+'</div>'+
  '<p>'+esc(T('كل اللي سويته في الفحص في شاشة وحدة: اضغط على أي منطقة في الجسم وشوف بياناتك فيها، ومن وين جات، وثلاث نظرات لها. النقطة الخضراء تعني «عندنا معلومات هنا»، مو إن فيه مشكلة.','Everything from your checks on one screen: tap any area of the body to see your data, where it came from, and three views on it. Gold light means \u201cwe have information here\u201d, not that something is wrong.'))+'</p>'+
  '<div class="row">'+window.__autoBadge()+'<span class="hosnote">'+esc(T('محفوظ على جهازك بس · ما أحد يراقب النتايج بشكل مستمر · تثقيف للعافية، مو تشخيص','Stored on your device only \u00b7 nobody monitors results continuously \u00b7 wellness education, not diagnosis'))+'</span></div>'+
  '<div class="hoslegend">'+['lab','labu','u','ai','tr','nq'].map(k=>prov(k)).join('')+'</div>'+
  (crit?'<div class="hosred"><b>\u26a0 '+esc(T('فيه شي يحتاج طبيب اليوم','Something needs a doctor today'))+'</b><span>'+esc(T(...RED_TXT))+'</span></div>':'')+
  (D.mz&&D.mz.id?'<div class="hosmz"><span class="k">'+esc(T('مزاجك','Your mizaj'))+'</span> '+esc(MZ(D.mz.id))+' '+prov('tr')+'</div>':'')+'</div>';
 h+='<div class="card hosbodyc"><div class="hosbwrap">'+bodySVG(has)+'</div><div class="hoschips">'+RG.map(r=>'<button class="hoschip'+(has[r.id]?' has':'')+(CUR===r.id?' on':'')+'" data-hos="'+r.id+'">'+esc(T(r.ar,r.en))+'</button>').join('')+'</div><div class="note">'+esc(T('استكشفت ','You have explored ')+nHas+T(' من ',' of ')+RG.length+T(' مناطق',' areas'))+'</div></div>';
 h+='<div class="card" id="hospanel">'+(CUR?panelHTML(CUR,D):'<div class="hospanel"><h3>'+esc(T('اختر منطقة من الجسم','Choose an area of the body'))+'</h3><p class="note">'+esc(T('اضغط على أي نقطة ذهبية أو اسم منطقة.','Tap any gold point or area name.'))+'</p></div>')+'</div>';
 h+='<div class="card hosact" style="grid-column:1/-1"><h2>'+esc(T((A.length===3?'٣':A.length===2?'خطوتين':A.length===1?'خطوة':String(A.length))+(A.length>2?' خطوات':'')+' لك هالأسبوع','Your steps this week'))+'</h2><ol>'+A.map(a=>'<li><span>'+esc(T(a.ar,a.en))+'</span>'+(a.btn?(a.btn.h?'<a class="pchip" target="_blank" rel="noopener" href="'+esc(a.btn.h)+'">'+esc(T(a.btn.ar,a.btn.en))+'</a>':'<button class="pchip" data-hosgo="'+a.btn.go+'">'+esc(T(a.btn.ar,a.btn.en))+'</button>'):'')+'</li>').join('')+'</ol><p class="note">'+esc(T('خطوات بسيطة وآمنة لأغلب الناس. ما فيه «درجة صحة عامة»، لأن جمع نتايج غير أكيدة في رقم واحد يضلّل.','Simple steps that are safe for most people. There is no overall \u201chealth score\u201d, because one number built from uncertain results would mislead.'))+'</p></div>';
 h+='<div class="card"><h2>'+esc(T('خطك الزمني','Your timeline'))+'</h2>'+timelineHTML()+'</div>';
 h+='<div class="card hosvault"><h2>'+esc(T('خزنتك الخاصة','Your private vault'))+'</h2><p class="note" style="margin-top:0">'+esc(T('كل بياناتك في الفحص المجاني محفوظة على هالجهاز بس، وما تنرسل لأي سيرفر إلا إذا طلبت التقرير وشاركتها بنفسك. انت تقرر وش تسوي فيها.','In the free check all your data stays on this device and is not sent to any server, unless you order the report and choose to share it. You decide what to do with it.'))+'</p><div class="row"><button class="pchip" data-hosv="json">'+esc(T('صدّر ملف JSON','Export JSON'))+'</button><button class="pchip" data-hosv="print">'+esc(T('اطبع أو احفظ PDF','Print or save PDF'))+'</button><button class="pchip" data-hosv="share">'+esc(T('بطاقة خريطتي','My map card'))+'</button><button class="pchip hosdel" data-hosv="del">'+esc(T('امسح كل بياناتي','Delete all my data'))+'</button></div><div id="hosvout"></div>'+
  '<div class="row" style="margin-top:12px"><a class="hosbtn" href="'+JANE+'" target="_blank" rel="noopener">'+esc(T('احجز مراجعة مع الدكتور','Book a review with the doctor'))+'</a><button class="pchip" data-hoscircle="1">'+esc(T('قائمة انتظار Remedy Circle','Remedy Circle waitlist'))+'</button></div></div>';
 sec.innerHTML=h}

/* ---------- vault ---------- */
function myKeys(){const o=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('bc_')&&!k.startsWith('bc_mver_')&&k!=='bc_body_theme'&&k!==LKEY)o.push(k)}}catch(e){}return o}
function exportJSON(){const data={};myKeys().forEach(k=>{data[k]=ld(k)});const blob=new Blob([JSON.stringify({app:'Remedy Body Check',exported:new Date().toISOString(),note:'Stored on your device only. Wellness education, not diagnosis.',data},null,2)],{type:'application/json'});
 const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download='remedy-health-map.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
function printView(){const D=gather();let h='<div class="hospr"><h1>'+esc(T('خريطتي الصحية — Remedy','My health map \u2014 Remedy'))+'</h1><p>'+window.__autoBadge()+' '+esc(new Date().toLocaleDateString(({en:'en-US',es:'es'})[window.__LANG]||'ar'))+'</p><p>'+esc(T('تثقيف للعافية، مو تشخيص. ما أحد يراقب النتايج بشكل مستمر.','Wellness education, not diagnosis. Nobody monitors results continuously.'))+'</p>';
 if(D.mz&&D.mz.id)h+='<p><b>'+esc(T('مزاجك: ','Mizaj: '))+'</b>'+esc(MZ(D.mz.id))+'</p>';
 RG.forEach(r=>{const R=regionData(r,D);if(!R.it.length)return;h+='<h2>'+esc(T(r.ar,r.en))+'</h2>'+R.it.map(itemHTML).join('')});
 h+='<h2>'+esc(T('٣ خطوات لك هالأسبوع','3 steps this week'))+'</h2><ol>'+actions(D).map(a=>'<li>'+esc(T(a.ar,a.en))+'</li>').join('')+'</ol><p>Dr. Qasem Al Sawad \u00b7 Remedy Wellness \u00b7 drqba.com/check</p></div>';
 let p=$('hosprint');if(!p){p=document.createElement('div');p.id='hosprint';document.body.appendChild(p)}p.setAttribute('dir',(LANG==='en'||SITEL!=='ar')?'ltr':'rtl');p.innerHTML=h;
 document.body.classList.add('hosprinting');const off=()=>{document.body.classList.remove('hosprinting');removeEventListener('afterprint',off)};addEventListener('afterprint',off);try{window.print()}catch(e){}setTimeout(off,1500)}
function delAsk(){const o=$('hosvout');o.innerHTML='<div class="hosred"><b>'+esc(T('متأكد؟','Are you sure?'))+'</b><span>'+esc(T('هذا يمسح كل نتايجك وتحاليلك وخطك الزمني من هالجهاز، وما يرجع.','This erases all your results, labs and timeline from this device and cannot be undone.'))+'</span><div class="row"><button class="pchip hosdel" data-hosv="delyes">'+esc(T('امسح','Erase'))+'</button><button class="pchip" data-hosv="delno">'+esc(T('إلغاء','Cancel'))+'</button></div></div>'}
function delAll(){myKeys().forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});window.BCS={};CUR=null;const o=$('hosvout');render();const n=$('hosvout');if(n)n.innerHTML='<div class="hosit"><b>'+esc(T('انمسحت بياناتك من هالجهاز ✓','Your data was erased from this device \u2713'))+'</b><span class="note">'+esc(T('حدّث الصفحة عشان تبدأ من جديد.','Refresh the page to start fresh.'))+'</span></div>'}

/* ---------- share card (no lab values) ---------- */
async function shareCard(){try{await document.fonts.ready}catch(e){}const D=gather();const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#24403A');g.addColorStop(1,'#16291f');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.strokeStyle='#C8A96A';x.lineWidth=3;x.strokeRect(36,36,W-72,H-72);x.lineWidth=1;x.strokeRect(50,50,W-100,H-100);
 const en=LANG==='en';x.direction=en?'ltr':'rtl';x.textAlign='center';x.fillStyle='#C8A96A';x.font='600 30px "IBM Plex Sans Arabic",sans-serif';x.fillText(en?'REMEDY \u00b7 MY HEALTH MAP':'REMEDY \u00b7 خريطتي الصحية',W/2,125);
 x.save();x.translate(W/2-195,170);x.scale(1.3,1.3);const rg=x.createRadialGradient(150,250,10,150,250,230);rg.addColorStop(0,'rgba(200,169,106,.32)');rg.addColorStop(1,'rgba(200,169,106,0)');x.fillStyle=rg;x.fillRect(-300,-300,900,1200);
 x.fillStyle='#2f5a50';x.strokeStyle='rgba(200,169,106,.7)';x.lineWidth=1.4;x.beginPath();x.ellipse(150,56,33,39,0,0,Math.PI*2);x.fill();x.stroke();const p=new Path2D(SIL);x.fill(p);x.stroke(p);
 RG.forEach(r=>{const on=regionData(r,D).it.some(o=>o.t!=='nq');x.beginPath();x.arc(r.x,r.y,on?9:5,0,Math.PI*2);x.fillStyle=on?'#C8A96A':'rgba(227,217,194,.35)';if(on){x.shadowColor='#C8A96A';x.shadowBlur=18}x.fill();x.shadowBlur=0});x.restore();
 x.textAlign='center';x.direction=en?'ltr':'rtl';
 const nOn=RG.filter(r=>regionData(r,D).it.some(o=>o.t!=='nq')).length;
 if(D.mz&&D.mz.id){x.fillStyle='#fff';x.font='700 40px Amiri,serif';const s=MZ(D.mz.id);x.fillText(s.length>46?s.slice(0,45)+'\u2026':s,W/2,1045)}
 x.fillStyle='#e3d9c2';x.font='400 32px "IBM Plex Sans Arabic",sans-serif';x.fillText(en?('I explored '+nOn+' of '+RG.length+' areas of my body'):('استكشفت '+nOn+' من '+RG.length+' مناطق في جسمي'),W/2,1105);
 x.fillStyle='#C8A96A';x.font='600 34px "IBM Plex Sans Arabic",sans-serif';x.fillText(en?'Explore yours free: drqba.com/check':'اكتشف خريطتك مجاناً: drqba.com/check',W/2,H-150);
 x.fillStyle='#e3d9c2';x.font='italic 30px Amiri,serif';x.direction='ltr';x.fillText('Dr. Qasem Al Sawad \u00b7 Remedy Wellness',W/2,H-95);
 const blob=await new Promise(r=>cv.toBlob(r,'image/png'));const file=new File([blob],'remedy-health-map.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:T('خريطتي الصحية','My health map'),text:'https://www.drqba.com/check'});return}catch(e){if(e&&e.name==='AbortError')return}}
 const u=URL.createObjectURL(blob);$('hosvout').innerHTML='<img class="hoscard" alt="'+esc(T('بطاقة خريطتك','Your map card'))+'" src="'+u+'"><div class="row"><a class="pchip" download="remedy-health-map.png" href="'+u+'">'+esc(T('حمّل الصورة','Download image'))+'</a></div><div class="note">'+esc(T('البطاقة ما فيها أي رقم من تحاليلك.','The card shows none of your lab values.'))+'</div>'}

/* ---------- wiring ---------- */
function goTab(t){if(t==='labs'&&window.__labsOpen){window.__labsOpen();return}if(t==='mizaj'&&window.__mizajOpen){window.__mizajOpen(false);return}const b=document.querySelector('.tabs button[data-t="'+t+'"]');if(b){b.click();scrollTo({top:0,behavior:'smooth'})}}
function emo(k){if(window.__emoOpen)window.__emoOpen();else goTab('emomap');setTimeout(()=>{const b=document.querySelector('#emomap [data-emo-r="'+k+'"]');if(b)b.click()},220)}
function select(id){CUR=id;render();const p=$('hospanel');if(p&&matchMedia('(max-width:820px)').matches)p.scrollIntoView({behavior:'smooth',block:'start'})}
function open(){const b=$('hostab');if(b)b.click();else render();setTimeout(()=>{const s=$('hos');if(s)s.scrollIntoView({behavior:'smooth',block:'start'})},60)}
window.__hosOpen=open;
function css(){if($('hoscss'))return;const l=document.createElement('link');l.id='hoscss';l.rel='stylesheet';l.href='healthos.css?v=16';document.head.appendChild(l)}
function init(){css();const main=document.querySelector('main');const tabs=document.querySelector('.tabs');if(!main||!tabs)return;
 if(!$('hos')){const s=document.createElement('section');s.id='hos';const after=$('emomap')||$('labs')||main.lastElementChild;after.after(s)}
 if(!$('hostab')){const b=document.createElement('button');b.id='hostab';b.dataset.t='hos';b.textContent='خريطتي الصحية ✦';
  b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id==='hos'));render()};
  const w=tabs.querySelector('button[data-t="whole"]');tabs.insertBefore(b,w||null)}
 const hero=document.querySelector('.hero .in');if(hero&&!$('hosmini')){const d=document.createElement('div');d.className='hosmini';d.id='hosmini';d.innerHTML='<b>✦ جديد: خريطتي الصحية</b><span>كل فحوصاتك على جسم واحد، مع ٣ خطوات لك هالأسبوع.</span><button type="button" onclick="window.__hosOpen()">افتح خريطتي</button>';hero.insertBefore(d,tabs)}
 const wh=$('whole');if(wh&&!$('hoswhole')){const c=wh.querySelector('.card');if(c){const d=document.createElement('div');d.id='hoswhole';d.className='row';d.style.margin='6px 0';d.innerHTML=window.__autoBadge('ar')+'<button class="pchip" type="button" onclick="window.__hosOpen()">✦ شوف خريطتي الصحية</button>';const h2=c.querySelector('h2');(h2||c.firstChild)&&c.insertBefore(d,h2?h2.nextSibling:c.firstChild)}}
 const sec=$('hos');
 sec.addEventListener('click',e=>{const t=e.target.closest('[data-hos],[data-hosgo],[data-hosemo],[data-hosv],[data-hoslang],[data-hoscircle]');if(!t)return;
  if(t.dataset.hos){select(t.dataset.hos);return}
  if(t.dataset.hosgo){goTab(t.dataset.hosgo);return}
  if(t.dataset.hosemo){emo(t.dataset.hosemo);return}
  if(t.dataset.hoslang){LANG=LANG==='en'?'ar':'en';try{localStorage.setItem(LKEY,LANG)}catch(_){}render();return}
  if(t.dataset.hoscircle){if(window.__circleJoin)window.__circleJoin();else location.href='mailto:info@drqba.com?subject='+encodeURIComponent('Remedy Circle waitlist');return}
  const v=t.dataset.hosv;if(v==='json')exportJSON();else if(v==='print')printView();else if(v==='share')shareCard().catch(()=>{$('hosvout').innerHTML='<div class="note">'+esc(T('ما قدرنا نسوي البطاقة على هالمتصفح.','Could not make the card in this browser.'))+'</div>'});else if(v==='del')delAsk();else if(v==='delyes')delAll();else if(v==='delno')$('hosvout').innerHTML=''});
 sec.addEventListener('keydown',e=>{const g=e.target.closest&&e.target.closest('[data-hos]');if(g&&g.tagName!=='BUTTON'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();select(g.dataset.hos)}});
 addEventListener('bclabs',()=>{if(sec.classList.contains('on'))render()});
 if(/[?&]os=1/.test(location.search)){const m=location.search.match(/[?&]area=(\w+)/);if(m&&RGI[m[1]])CUR=m[1];setTimeout(open,150)}}
window.__hosTest={RG,gather,actions,regionData,series,render,prov,select:id=>{CUR=id;render()}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
