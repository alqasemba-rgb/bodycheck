/* Remedy Body Check — «تحاليلي»: optional lab upload / manual entry, read on-device only.
   Libraries are vendored in ./lib (pdf.js 4.10.38 Apache-2.0, tesseract.js 5.1.1 Apache-2.0). */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const AD=s=>String(s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/٫/g,'.').replace(/٬/g,',');
const fmt=v=>{if(v==null||isNaN(v))return '—';const a=Math.abs(v);return String(+(a>=100?v.toFixed(0):a>=10?v.toFixed(1):v.toFixed(2)))};
const JANE='https://dralqasem.janeapp.com';
const KEY='bc_labs';

/* ---------- units ---------- */
function normU(u){if(!u)return '';u=String(u).toLowerCase().replace(/\s+/g,'').replace(/[µμ]/g,'u').replace(/mcg/g,'ug');
 u=u.replace(/^x?10[\^*e]?3\/u?l$/,'k/ul').replace(/^x?10[\^*e]?9\/l$/,'k/ul').replace(/^thou(sand)?s?\/ul$/,'k/ul').replace(/^×10³\/ul$/,'k/ul').replace('×10³/ul','k/ul');
 u=u.replace(/^cells/,'').replace(/^\/cmm3?$/,'/mm3').replace(/^\/mm$/,'/mm3');if(u==='miu/l'||u==='mu/l'||u==='mlu/l'||u==='uu/ml')u='uiu/ml';if(u==='mm/h'||u==='mm/1hr'||u==='mm/hour')u='mm/hr';if(u==='ml/min/1.73m²')u='ml/min/1.73m2';return u}
/* factor converts FROM that unit TO the marker's default unit (u) */
const M=[
 {k:'hba1c',n:'السكر التراكمي',en:'HbA1c',u:'%',units:{'%':1,'mmol/mol':v=>v/10.929+2.15},ref:[4,5.6],opt:[4.5,5.3],soon:{hi:10},
  re:[/hb\s*a\s*[1il]\s*c|h(a)?emoglobin\s*a\s*[1il]\s*c|glyc(at|osyl)ated\s*h|\ba[1il]c\b/i,/السكر التراكمي|سكر تراكمي|الهيموجلوبين السكري|الهيموغلوبين السكري/]},
 {k:'vitd',n:'فيتامين د',en:'Vitamin D (25-OH)',u:'ng/mL',units:{'ng/ml':1,'nmol/l':0.4,'ug/l':1},ref:[30,100],opt:[40,60],soon:{hi:150},
  re:[/vitamin\s*d|25[-\s]*(oh|hydroxy)|calcidiol/i,/فيتامين\s*(د|دال)|فيتامين\s*d/i]},
 {k:'b12',n:'فيتامين ب١٢',en:'Vitamin B12',u:'pg/mL',units:{'pg/ml':1,'pmol/l':1.355,'ng/l':1},ref:[200,900],opt:[500,900],
  re:[/vitamin\s*b\s*-?\s*12|\bb\s*-?12\b|cobalamin/i,/فيتامين\s*ب\s*12|ب\s*12/]},
 {k:'folate',n:'حمض الفوليك',en:'Folate',u:'ng/mL',units:{'ng/ml':1,'nmol/l':1/2.266,'ug/l':1},ref:[3,20],opt:[10,25],
  re:[/folate|folic/i,/حمض الفوليك|الفولات|فولات/]},
 {k:'ferritin',n:'الفيريتين (مخزون الحديد)',en:'Ferritin',u:'ng/mL',units:{'ng/ml':1,'ug/l':1,'pmol/l':1/2.247},ref:[30,300],sex:{f:[15,150],m:[30,400]},opt:[50,150],crit:{hi:1000},
  re:[/ferritin/i,/فيريتين|فيرتين|مخزون الحديد/]},
 {k:'tsat',n:'نسبة تشبع الحديد',en:'Iron saturation',u:'%',units:{'%':1},ref:[20,50],opt:[25,45],
  re:[/(iron|transferrin)\s*(%\s*)?sat|%\s*saturation|saturation|\btsat\b/i,/نسبة تشبع|تشبع الحديد|تشبع الترانسفيرين/]},
 {k:'tibc',n:'سعة ربط الحديد',en:'TIBC',u:'µg/dL',units:{'ug/dl':1,'umol/l':5.585},ref:[250,450],
  re:[/\btibc\b|total\s*iron\s*binding|iron\s*binding\s*cap/i,/سعة ربط الحديد|السعة الكلية لربط الحديد/]},
 {k:'iron',n:'الحديد',en:'Iron',u:'µg/dL',units:{'ug/dl':1,'umol/l':5.585},ref:[60,170],
  re:[/\biron\b|\bfe\b/i,/الحديد|حديد المصل/]},
 {k:'hct',n:'الهيماتوكريت',en:'Hematocrit',u:'%',units:{'%':1,'l/l':100},ref:[36,50],sex:{f:[36,46],m:[40,52]},
  re:[/h(a)?ematocrit|\bhct\b|\bpcv\b/i,/الهيماتوكريت|هيماتوكريت|حجم الخلايا المضغوطة/]},
 {k:'mcv',n:'حجم الكرية (MCV)',en:'MCV',u:'fL',units:{'fl':1},ref:[80,100],
  re:[/\bmcv\b|mean\s*corpuscular\s*volume|mean\s*cell\s*volume/i,/متوسط حجم الكرية/]},
 {k:'hb',n:'الهيموجلوبين',en:'Hemoglobin',u:'g/dL',units:{'g/dl':1,'g/l':0.1,'mmol/l':1.611},ref:[12,17.5],sex:{f:[12,15.5],m:[13.5,17.5]},crit:{lo:7},soon:{lo:9,hi:20},
  re:[/h(a)?emoglobin|\bhgb\b|\bhb\b/i,/الهيموجلوبين|الهيموغلوبين|خضاب الدم|هيموجلوبين/]},
 {k:'wbc',n:'كريات الدم البيضاء',en:'WBC',u:'×10³/µL',units:{'k/ul':1,'/ul':0.001,'/mm3':0.001,'cells/ul':0.001},ref:[4,11],crit:{lo:2,hi:30},
  re:[/\bwbc\b|white\s*blood|leu(k|c)ocyte|total\s*leu/i,/كريات الدم البيضاء|خلايا الدم البيضاء|الكريات البيض/]},
 {k:'plt',n:'الصفائح الدموية',en:'Platelets',u:'×10³/µL',units:{'k/ul':1,'/ul':0.001,'/mm3':0.001},ref:[150,400],crit:{lo:20},soon:{lo:50,hi:1000},
  re:[/platelet|\bplt\b|thrombocyte/i,/الصفائح|صفائح الدم/]},
 {k:'ins',n:'الأنسولين (صائم)',en:'Fasting insulin',u:'µIU/mL',units:{'uiu/ml':1,'pmol/l':1/6},ref:[2,20],opt:[2,8],
  re:[/insulin/i,/الأنسولين|الانسولين|انسولين/]},
 {k:'glu',n:'السكر الصائم',en:'Fasting glucose',u:'mg/dL',units:{'mg/dl':1,'mmol/l':18},ref:[70,99],opt:[75,90],crit:{lo:54,hi:400},soon:{hi:250},
  re:[/glucose|blood\s*sugar|\bfbs\b|\bfbg\b|\bfpg\b/i,/سكر صائم|السكر الصائم|سكر الصيام|الجلوكوز|الغلوكوز|سكر الدم|جلوكوز/]},
 {k:'ldl',n:'الكوليسترول الضار LDL',en:'LDL',u:'mg/dL',units:{'mg/dl':1,'mmol/l':38.67},ref:[null,99],opt:[null,99],soon:{hi:190},lip:1,
  re:[/(?<![a-z])ldl/i,/الكوليسترول الضار|الكولسترول الضار|البروتين الدهني منخفض الكثافة/]},
 {k:'hdl',n:'الكوليسترول النافع HDL',en:'HDL',u:'mg/dL',units:{'mg/dl':1,'mmol/l':38.67},ref:[40,null],sex:{f:[50,null],m:[40,null]},opt:[60,null],lip:1,
  re:[/(?<!non[-\s]?)\bhdl/i,/الكوليسترول النافع|الكولسترول النافع|الكوليسترول الجيد|البروتين الدهني عالي الكثافة/]},
 {k:'tg',n:'الدهون الثلاثية',en:'Triglycerides',u:'mg/dL',units:{'mg/dl':1,'mmol/l':88.57},ref:[null,149],opt:[null,100],soon:{hi:500},lip:1,
  re:[/triglyc|\btrig\b|\btg\b/i,/الدهون الثلاثية|الشحوم الثلاثية|الدهون الثلاثيه/]},
 {k:'tc',n:'الكوليسترول الكلي',en:'Total cholesterol',u:'mg/dL',units:{'mg/dl':1,'mmol/l':38.67},ref:[null,199],opt:[150,200],lip:1,
  re:[/cholesterol|\bchol\b/i,/الكوليسترول|الكولسترول/]},
 {k:'crp',n:'مؤشر الالتهاب (hs-CRP)',en:'hs-CRP',u:'mg/L',units:{'mg/l':1,'mg/dl':10,'nmol/l':0.105},ref:[null,3],opt:[null,1],soon:{hi:50},
  re:[/\b(hs[-\s]?)?crp\b|c[-\s]?reactive/i,/البروتين التفاعلي|بروتين سي التفاعلي|البروتين المتفاعل/]},
 {k:'esr',n:'سرعة الترسيب (ESR)',en:'ESR',u:'mm/hr',units:{'mm/hr':1},ref:[0,20],soon:{hi:100},
  re:[/\besr\b|sed(imentation)?\s*rate/i,/سرعة الترسيب|سرعة ترسيب|الترسيب/]},
 {k:'tpo',n:'أجسام مضادة للغدة (TPO)',en:'TPO antibodies',u:'IU/mL',units:{'iu/ml':1,'kiu/l':1,'u/ml':1},ref:[null,35],
  re:[/\btpo\b|thyroid\s*peroxidase|anti[-\s]?tpo|microsomal/i,/أضداد الغدة|الأجسام المضادة للغدة|بيروكسيداز/]},
 {k:'ft4',n:'هرمون الغدة T4 الحر',en:'Free T4',u:'ng/dL',units:{'ng/dl':1,'pmol/l':1/12.87},ref:[0.8,1.8],
  re:[/free\s*t\s*4|\bft\s*4\b|t\s*4\s*,?\s*free|free\s*thyrox/i,/الثايروكسين الحر|ثايروكسين حر|t4\s*الحر/i]},
 {k:'ft3',n:'هرمون الغدة T3 الحر',en:'Free T3',u:'pg/mL',units:{'pg/ml':1,'pmol/l':1/1.536},ref:[2.3,4.2],
  re:[/free\s*t\s*3|\bft\s*3\b|t\s*3\s*,?\s*free|free\s*triiodo/i,/t3\s*الحر|ترايودوثيرونين الحر/i]},
 {k:'tsh',n:'هرمون الغدة الدرقية TSH',en:'TSH',u:'mIU/L',units:{'uiu/ml':1},ref:[0.4,4.5],opt:[0.5,2.5],soon:{lo:0.1,hi:10},
  re:[/\btsh\b|thyroid\s*stimulat|thyrotropin/i,/الهرمون المنبه للغدة|المنبه للدرقية/]},
 {k:'mg',n:'المغنيسيوم',en:'Magnesium',u:'mg/dL',units:{'mg/dl':1,'mmol/l':2.431,'meq/l':1.215},ref:[1.7,2.4],opt:[2.0,2.4],crit:{lo:1.0},
  re:[/magnesium/i,/المغنيسيوم|المغنيزيوم|مغنيسيوم/]},
 {k:'ca',n:'الكالسيوم',en:'Calcium',u:'mg/dL',units:{'mg/dl':1,'mmol/l':4.008},ref:[8.5,10.2],crit:{lo:6.5,hi:13},soon:{lo:7.5,hi:11.5},
  re:[/\bcalcium\b/i,/الكالسيوم|كالسيوم/]},
 {k:'k',n:'البوتاسيوم',en:'Potassium',u:'mmol/L',units:{'mmol/l':1,'meq/l':1},ref:[3.5,5.1],crit:{lo:3.0,hi:6.0},
  re:[/potassium/i,/البوتاسيوم|بوتاسيوم/]},
 {k:'na',n:'الصوديوم',en:'Sodium',u:'mmol/L',units:{'mmol/l':1,'meq/l':1},ref:[135,145],crit:{lo:120,hi:160},soon:{lo:130,hi:150},
  re:[/sodium/i,/الصوديوم|صوديوم/]},
 {k:'alt',n:'إنزيم الكبد ALT',en:'ALT',u:'U/L',units:{'u/l':1,'iu/l':1},ref:[7,40],opt:[null,25],
  re:[/\balt\b|alanine|\bsgpt\b|\bgpt\b/i,/الانزيم الناقل للأمين/]},
 {k:'ast',n:'إنزيم الكبد AST',en:'AST',u:'U/L',units:{'u/l':1,'iu/l':1},ref:[10,40],opt:[null,25],
  re:[/\bast\b|aspartate|\bsgot\b|\bgot\b/i,/إنزيم AST/]},
 {k:'egfr',n:'كفاءة الكلى (eGFR)',en:'eGFR',u:'mL/min/1.73m²',units:{'ml/min/1.73m2':1,'ml/min':1},ref:[90,null],crit:{lo:15},soon:{lo:30},
  re:[/\be\s*gfr|\bgfr\b|glomerular/i,/معدل الترشيح|الترشيح الكبيبي|كفاءة الكلى/]},
 {k:'cr',n:'الكرياتينين',en:'Creatinine',u:'mg/dL',units:{'mg/dl':1,'umol/l':1/88.4},ref:[0.6,1.3],sex:{f:[0.5,1.1],m:[0.7,1.3]},
  re:[/creatinine(?!\s*(clear|kinase|,?\s*urine))/i,/الكرياتينين|كرياتينين/]},
 {k:'ua',n:'حمض اليوريك',en:'Uric acid',u:'mg/dL',units:{'mg/dl':1,'umol/l':1/59.48,'mmol/l':16.81},ref:[3.5,7.2],sex:{f:[2.6,6.0],m:[3.5,7.2]},opt:[3,6],
  re:[/uric\s*acid|\burate\b/i,/حمض اليوريك|حامض اليوريك|اليوريك/]},
 {k:'hcy',n:'الهوموسيستين',en:'Homocysteine',u:'µmol/L',units:{'umol/l':1},ref:[5,15],opt:[5,9],
  re:[/homocyst/i,/الهوموسيستين|هوموسيستين/]},
 {k:'shbg',n:'SHBG',en:'SHBG',u:'nmol/L',units:{'nmol/l':1},ref:null,sex:{f:[18,144],m:[10,57]},
  re:[/\bshbg\b|sex\s*hormone\s*binding/i,/الغلوبيولين الرابط/]},
 {k:'ftt',n:'التستوستيرون الحر',en:'Free testosterone',u:'pg/mL',units:{'pg/ml':1,'pmol/l':1/3.467,'ng/dl':10},ref:null,sex:{m:[47,244],f:[0.2,5]},
  re:[/free\s*testost|testosterone\s*,?\s*free/i,/التستوستيرون الحر/]},
 {k:'tt',n:'التستوستيرون الكلي',en:'Total testosterone',u:'ng/dL',units:{'ng/dl':1,'nmol/l':28.84,'ng/ml':100},ref:null,sex:{m:[264,916],f:[15,70]},
  re:[/testosterone/i,/التستوستيرون|تستوستيرون/]},
 {k:'e2',n:'الإستراديول',en:'Estradiol',u:'pg/mL',units:{'pg/ml':1,'pmol/l':1/3.671},ref:null,sex:{m:[10,40]},
  re:[/estradiol|oestradiol|\be2\b/i,/الاستراديول|الإستراديول|استراديول/]},
 {k:'dhea',n:'DHEA-S',en:'DHEA-S',u:'µg/dL',units:{'ug/dl':1,'umol/l':36.81},ref:null,
  re:[/dhea[-\s]?s|dehydroepiandrosterone/i,/دي إتش إي إيه/]},
 {k:'cort',n:'الكورتيزول (الصبح)',en:'Cortisol (AM)',u:'µg/dL',units:{'ug/dl':1,'nmol/l':1/27.59},ref:[6,23],
  re:[/cortisol/i,/الكورتيزول|كورتيزول/]},
 {k:'o3i',n:'مؤشر أوميغا ٣',en:'Omega-3 index',u:'%',units:{'%':1},ref:[4,null],opt:[8,12],
  re:[/omega[-\s]?3\s*index/i,/مؤشر أوميغا/]},
];
const MK={};M.forEach(m=>MK[m.k]=m);
const COMMON=['vitd','b12','ferritin','hb','hba1c','glu','tsh','ldl','hdl','tg','crp','mg'];

/* ---------- knowledge ---------- */
const SUPP='المكملات ما الغرض منها تشخيص أو علاج أو منع أي مرض. اسأل طبيبك أو الصيدلي قبلها، خصوصاً إذا تاخذ أدوية. لا توقف ولا تغيّر أي دواء موصوف لك بدون طبيبك.';
const K={
 vitd:{low:{m:'قيمة فيتامين د المدخلة أقل من النطاق المرجعي، وتفسيرها مع طبيبك. فيتامين د يأثر على العظام والعضلات والمناعة، ونقصه شايع جداً في الخليج لأن أغلب الوقت داخل البيت ومغطّين من الشمس.',n:[['شمس على الذراعين والساقين ١٠ لـ ٢٠ دقيقة، الصبح بدري أو العصر في الصيف','متوسط'],['أسماك دهنية (سلمون، سردين) وصفار البيض','متوسط'],['مكمل فيتامين د٣ بجرعة يحددها طبيبك حسب رقمك، مع وجبة فيها دهون','قوي'],['فيتامين ك٢ مع د٣ للجرعات العالية','ضعيف']],e:'نقص الشمس في الطب التقليدي يقابل «البرودة» وقلة الحيوية. اسأل نفسك: متى آخر مرة قعدت في الشمس وانت مرتاح؟'},
  high:{m:'فيتامين د عالي، غالباً من جرعات مكمل كبيرة. الارتفاع الشديد يرفع الكالسيوم ويتعب الكلى.',n:[['وقّف المكمل وكلّم طبيبك عن الجرعة','قوي']]}},
 b12:{low:{m:'قيمة ب١٢ المدخلة أقل من النطاق المرجعي، وتفسيرها مع طبيبك. نقصه ممكن يسبب تعب وتنميل وضعف تركيز، ويكثر مع النباتيين وكبار السن ومن ياخذ الميتفورمين أو أدوية الحموضة لفترة طويلة.',n:[['لحوم، سمك، بيض، ألبان','قوي'],['مكمل ب١٢ بجرعة من طبيبك','قوي'],['الإبر للحالات الشديدة أو ضعف الامتصاص، بعد فحص ووصفة','قوي']],e:'التعب والتنميل يخلونك تحس إنك «مو حاضر». خذ لحظة: وين تحس إنك منسحب من حياتك هالفترة؟'},
  high:{m:'ب١٢ عالي غالباً من المكملات أو الإبر. إذا ما تاخذ مكملات، ناقشه مع طبيبك.',n:[['خفّف المكمل وناقش الرقم مع طبيبك','متوسط']]}},
 folate:{low:{m:'قيمة حمض الفوليك المدخلة أقل من النطاق المرجعي، وتفسيرها مع طبيبك. الفوليك مهم للدم والأعصاب، وضروري جداً قبل الحمل وخلاله.',n:[['ورقيات خضراء، عدس، حمص، أفوكادو','قوي'],['مكمل فولات بإشراف طبيبك، خصوصاً لمن تخطط للحمل','قوي']]},high:{m:'غالباً من المكملات، وما يقلق عادة.',n:[]}},
 ferritin:{low:{m:'مخزون الحديد (الفيريتين) المدخل أقل من النطاق المرجعي، وتفسيره مع طبيبك. نقصه ممكن يسبب تعب وتساقط شعر وبرودة أطراف ونهجة، حتى لو الهيموجلوبين طبيعي. وعند النساء يكثر مع الدورة الغزيرة.',n:[['لحم أحمر، كبدة، عدس، سبانخ، مع ليمون أو فلفل (فيتامين ج يزيد الامتصاص)','قوي'],['لا تشرب الشاي أو القهوة مع الأكل، خلّها بعده بساعة','متوسط'],['مكمل حديد بس بجرعة وطريقة يحددها طبيبك بعد ما يعرف السبب','قوي'],['دبس التمر والرمان كإضافة لطيفة','ضعيف']],e:'نقص الحديد يحسس الإنسان إنه «فاضي البطارية». وش اللي ياخذ من طاقتك أكثر من اللازم؟'},
  high:{m:'الفيريتين عالي. يرتفع مع الالتهاب أو الكبد الدهني أو تخزين الحديد الزايد، ويحتاج طبيب يقراه مع نسبة التشبع.',n:[['لا تاخذ مكملات حديد','قوي'],['خفّف اللحوم الحمراء والسكر وراجع طبيبك','متوسط']]}},
 tsat:{low:{m:'نسبة تشبع الحديد منخفضة، وهذا يدعم وجود نقص حديد.',n:[['أكل غني بالحديد مع فيتامين ج','قوي']]},high:{m:'التشبع عالي. مع فيريتين عالي يحتاج طبيب يستبعد زيادة الحديد الوراثية.',n:[['لا مكملات حديد، وراجع طبيبك','قوي']]}},
 tibc:{low:{m:'سعة الربط منخفضة، تشوف مع الالتهاب المزمن أو نقص البروتين.',n:[]},high:{m:'سعة الربط عالية، وهذا يميل لنقص الحديد.',n:[['أكل غني بالحديد مع فيتامين ج','قوي']]}},
 iron:{low:{m:'الحديد في الدم منخفض. يتغير خلال اليوم، فالأهم الفيريتين ونسبة التشبع.',n:[['أكل غني بالحديد مع فيتامين ج','قوي']]},high:{m:'الحديد عالي. يقرا مع الفيريتين والتشبع.',n:[['لا مكملات حديد بدون طبيب','قوي']]}},
 hb:{low:{m:'الهيموجلوبين منخفض (فقر دم). أسبابه كثيرة: نقص حديد أو ب١٢ أو فولات، أو نزيف، أو أمراض مزمنة. لازم طبيب يحدد السبب.',n:[['أكل غني بالحديد والبروتين','قوي'],['علاج السبب حسب طبيبك','قوي']],e:'الدم في الطب العربي والصيني هو «الحياة والدفء». وش اللي يخليك تحس إنك تعطي أكثر مما تاخذ؟'},
  high:{m:'الهيموجلوبين عالي. يصير مع الجفاف أو التدخين أو العيش في المرتفعات، ونادراً مع أمراض الدم.',n:[['اشرب ماء كفاية','متوسط'],['إذا تدخن، هذا وقت التوقف','قوي']]}},
 hct:{low:{m:'الهيماتوكريت منخفض، ويمشي مع فقر الدم.',n:[]},high:{m:'الهيماتوكريت عالي، غالباً جفاف أو تدخين.',n:[['اشرب ماء كفاية','متوسط']]}},
 mcv:{low:{m:'كريات الدم صغيرة، ويكثر مع نقص الحديد أو أنيميا البحر المتوسط (الثلاسيميا)، وهي شايعة في الخليج.',n:[['لا تاخذ حديد قبل ما يتأكد طبيبك إنه نقص حديد مو ثلاسيميا','قوي']]},high:{m:'كريات الدم كبيرة، ويكثر مع نقص ب١٢ أو الفولات أو بعض الأدوية.',n:[['افحص ب١٢ والفولات','قوي']]}},
 wbc:{low:{m:'كريات الدم البيضاء منخفضة. قد تكون طبيعية عند بعض الناس، وقد تكون من فيروس أو أدوية. أعد الفحص مع طبيبك.',n:[['نوم كافي وأكل متوازن','متوسط']]},high:{m:'كريات الدم البيضاء عالية، غالباً التهاب أو عدوى أو توتر قوي أو كورتيزون.',n:[['راجع طبيبك إذا معاها حرارة أو تعب','قوي']]}},
 plt:{low:{m:'الصفائح منخفضة. انتبه للكدمات والنزيف، وراجع طبيبك.',n:[['لا تاخذ أسبرين أو مكملات تميّع الدم (أوميغا ٣ عالية، جنكو) بدون طبيب','متوسط']]},high:{m:'الصفائح عالية، غالباً مع التهاب أو نقص حديد، ونادراً سبب في نخاع العظم.',n:[['راجع طبيبك','قوي']]}},
 hba1c:{high:{m:'السكر التراكمي فوق الطبيعي. من ٥٫٧ إلى ٦٫٤٪ يعني «ما قبل السكري»، و٦٫٥٪ وفوق سكري حسب التعريف الطبي إذا تأكد بفحص ثاني.',n:[['مشي ١٠ دقايق بعد كل وجبة','قوي'],['قلّل الرز الأبيض والخبز الأبيض والعصيرات والحلويات، وابدأ الوجبة بالخضار والبروتين','قوي'],['نوم ٧ ساعات وتقليل التوتر','متوسط'],['القرفة والحلبة: إضافة لطيفة ومو بديل للعلاج','ضعيف'],['ناقش مع طبيبك إذا تحتاج علاج أو مكمل، وتداخله مع أدويتك','متوسط'],['أي دواء للسكر يقرره طبيبك بعد الفحص','قوي']],e:'بعض المدارس تربط السكر بـ«حلاوة الحياة». سؤال للتأمل: متى تشتهي الحلو، ووش اللي يصير قبلها؟'},
  low:{m:'السكر التراكمي منخفض، وهذا نادر. ناقشه مع طبيبك، خصوصاً إذا عندك فقر دم.',n:[]}},
 glu:{high:{m:'السكر الصائم عالي. من ١٠٠ إلى ١٢٥ «ما قبل السكري»، و١٢٦ وفوق سكري إذا تكرر. تأكد إنك كنت صايم ٨ ساعات.',n:[['مشي بعد الأكل وتقليل النشويات البيضاء','قوي'],['عشاء خفيف وبدري','متوسط'],['الخل قبل الأكل','ضعيف']]},low:{m:'السكر منخفض. إذا تحس برجفة أو عرق أو دوخة، كل شي حلو وراجع طبيبك.',n:[['وجبات منتظمة فيها بروتين','متوسط']]}},
 ins:{high:{m:'الأنسولين الصائم عالي، وهذا من أوائل علامات «مقاومة الأنسولين» قبل ما يرتفع السكر.',n:[['رياضة مقاومة (أوزان) مرتين لثلاث في الأسبوع','قوي'],['تقليل السكريات والنشويات البيضاء','قوي'],['المغنيسيوم إذا ناقص','ضعيف']]},low:{m:'الأنسولين منخفض. إذا معاه سكر عالي يحتاج طبيب.',n:[]}},
 ldl:{high:{m:'الكوليسترول الضار عالي. الخطر يعتمد على عمرك والضغط والتدخين والسكر والتاريخ العائلي، فطبيبك يحسب خطرك الكامل.',n:[['ألياف: شوفان، بقوليات، خضار','قوي'],['زيت زيتون ومكسرات، وتقليل الدهون المشبعة والمقلي','قوي'],['رياضة ١٥٠ دقيقة في الأسبوع','قوي'],['ستيرولات نباتية أو أرز الخميرة الحمراء: فيه دليل، بس لازم طبيب لأنه يتداخل مع أدوية','متوسط'],['الأدوية (الستاتين وغيرها): قرار مع طبيبك','قوي']]},low:{m:'الضار منخفض، وهذا عادة زين.',n:[]}},
 hdl:{low:{m:'الكوليسترول النافع منخفض. يرتبط بقلة الحركة ومقاومة الأنسولين والتدخين.',n:[['رياضة منتظمة، خصوصاً المشي السريع والتمارين المتقطعة','قوي'],['زيت زيتون وسمك ومكسرات','متوسط'],['ترك التدخين','قوي']]},high:{m:'النافع عالي، وهذا غالباً زين.',n:[]}},
 tg:{high:{m:'الدهون الثلاثية عالية. ترتبط بالسكريات والنشويات ومقاومة الأنسولين. فوق ٥٠٠ تحتاج طبيب بسرعة لأنها ترفع خطر التهاب البنكرياس.',n:[['قلّل السكر والعصيرات والحلويات والخبز الأبيض','قوي'],['أوميغا ٣ من السمك، والمكمل بجرعة عالية بإشراف طبيب','قوي'],['رياضة ومشي بعد الأكل','قوي']]},low:{m:'الدهون الثلاثية منخفضة، وهذا عادة زين.',n:[]}},
 tc:{high:{m:'الكوليسترول الكلي عالي. اقراه مع الضار والنافع، لأن الكلي لحاله ما يكفي.',n:[['نفس خطة الضار: ألياف وزيت زيتون ورياضة','قوي']]},low:{m:'الكلي منخفض.',n:[]}},
 crp:{high:{m:'مؤشر الالتهاب عالي. فوق ٣ يرفع خطر القلب على المدى الطويل، وفوق ١٠ غالباً التهاب أو عدوى حادة، فأعد الفحص بعد ما تتعافى.',n:[['أكل متوسطي: خضار، زيت زيتون، سمك، توت','قوي'],['نزول الوزن إذا زايد، ونوم كافي','قوي'],['أوميغا ٣','متوسط'],['الكركم مع الفلفل الأسود','متوسط'],['الزنجبيل','ضعيف']],e:'بعض مدارس الطب الشعوري تربط الالتهاب برمز «النار». سؤال للتأمل: هل فيه شي يضغطك هالفترة وما لقيت له متنفّس؟'}},
 esr:{high:{m:'سرعة الترسيب عالية. علامة عامة للالتهاب، وتزيد مع العمر والحمل وفقر الدم. فوق ١٠٠ تحتاج طبيب.',n:[['خطة مضادة للالتهاب','متوسط']]}},
 tsh:{high:{m:'هرمون TSH عالي، وهذا غالباً يعني إن الغدة الدرقية «كسلانة» (قصور). يسبب تعب وبرودة وإمساك وزيادة وزن وجفاف جلد. يقرا مع T4 الحر والأجسام المضادة.',n:[['لا تاخذ مكملات يود أو أعشاب بحرية بدون طبيب، خصوصاً مع هاشيموتو','قوي'],['السيلينيوم مع الأجسام المضادة العالية','متوسط'],['علاج الغدة (ليفوثيروكسين) قرار طبيبك','قوي']],e:'بعض مدارس الطب الشعوري تربط الغدة الدرقية بالحنجرة والتعبير. سؤال للتأمل: هل تقدر تعبّر عن احتياجاتك بارتياح؟'},
  low:{m:'هرمون TSH منخفض، وهذا قد يعني غدة نشيطة زيادة (فرط) أو جرعة دواء عالية. يسبب خفقان ورجفة ونقص وزن وتوتر. راجع طبيبك.',n:[['قلّل الكافيين لين تراجع طبيبك','متوسط']]}},
 ft4:{low:{m:'T4 الحر منخفض، ويدعم وجود قصور في الغدة.',n:[]},high:{m:'T4 الحر عالي، ويدعم فرط نشاط الغدة.',n:[]}},
 ft3:{low:{m:'T3 الحر منخفض. ينخفض مع القصور، أو مع الريجيم القاسي والمرض والتوتر.',n:[['لا تسوي ريجيم قاسي','متوسط']]},high:{m:'T3 الحر عالي، ويدعم فرط نشاط الغدة.',n:[]}},
 tpo:{high:{m:'الأجسام المضادة للغدة عالية، وهذي علامة مناعة ذاتية على الغدة (هاشيموتو). كثير من الناس يكون TSH عندهم طبيعي سنين، فالمتابعة مهمة.',n:[['أكل فيه سيلينيوم مثل السمك والبيض، وأي مكمل بكلام طبيبك','متوسط'],['فيتامين د إذا ناقص','ضعيف'],['تجربة بدون جلوتين بس إذا عندك حساسية أو سيلياك','ضعيف']],e:'بعض المدارس تربط المناعة الذاتية بالضغط المزمن. سؤال للتأمل: هل تعطي نفسك وقت راحة كافي؟'}},
 mg:{low:{m:'المغنيسيوم منخفض. يسبب شد عضلي وتعب وأرق وخفقان. ورقم الدم يتأخر ينزل، فحتى الرقم الطبيعي المنخفض يستاهل انتباه.',n:[['مكسرات، بذور القرع، سبانخ، شوكولاتة داكنة، بقوليات','قوي'],['مكمل مغنيسيوم بس إذا طبيبك شافه مناسب (بحذر مع أمراض الكلى)','متوسط'],['حمام ملح إبسوم: مريح، بس امتصاص المغنيسيوم من الجلد ما ثبت','ضعيف']]},high:{m:'المغنيسيوم عالي، غالباً من المكملات أو المليّنات أو ضعف الكلى. خفّف المكمل وراجع طبيبك.',n:[]}},
 ca:{low:{m:'الكالسيوم منخفض. يقرا مع الألبومين وفيتامين د. إذا معه تنميل حول الفم أو شد في الأصابع راجع طبيبك بسرعة.',n:[['ألبان، سردين بعظمه، لوز، ورقيات','قوي'],['فيتامين د إذا ناقص','قوي']]},high:{m:'الكالسيوم عالي. يحتاج طبيب يشوف الغدة جار الدرقية وفيتامين د.',n:[['وقّف مكملات الكالسيوم ود لين تراجع طبيبك','متوسط']]}},
 k:{low:{m:'البوتاسيوم منخفض. يسبب ضعف وشد وخفقان. لو أقل من ٣ راجع طبيبك اليوم.',n:[['موز، تمر، أفوكادو، بطاطس','قوي']]},high:{m:'البوتاسيوم عالي، ولو فوق ٦ خطر على القلب. أحياناً تكون نتيجة غلط من سحب العينة، بس لازم تتأكد اليوم.',n:[]}},
 na:{low:{m:'الصوديوم منخفض. له أسباب كثيرة (أدوية، ماء زايد، هرمونات). أقل من ١٢٥ يحتاج طوارئ.',n:[]},high:{m:'الصوديوم عالي، غالباً جفاف. فوق ١٥٥ يحتاج طوارئ.',n:[['اشرب ماء','متوسط']]}},
 alt:{high:{m:'إنزيم الكبد ALT عالي. أشهر سبب الكبد الدهني، وأيضاً الأدوية والمكملات والفيروسات. أكثر من ٣ أضعاف الحد الأعلى يحتاج طبيب بسرعة.',n:[['نزول ٥ لـ ١٠٪ من الوزن يحسّن الكبد الدهني','قوي'],['قلّل السكر والعصيرات والمقلي','قوي'],['القهوة السادة','متوسط'],['وقّف المكملات العشبية القوية لين تراجع طبيبك','متوسط']],e:'الطب الصيني يربط الكبد بانسياب الطاقة والضغط النفسي. سؤال للتأمل: كيف تتعامل مع الضغط هالأيام؟'}},
 ast:{high:{m:'إنزيم AST عالي. يرتفع مع الكبد، وأيضاً بعد رياضة قوية لأنه موجود في العضلات.',n:[['أعد الفحص بعد ٣ أيام بدون رياضة قوية','متوسط']]}},
 egfr:{low:{m:'كفاءة الكلى أقل من الطبيعي. بين ٦٠ و٨٩ قد تكون طبيعية مع العمر، وأقل من ٦٠ لمدة ٣ شهور يعني مرض كلى مزمن. أقل من ٤٥ يحتاج طبيب قريباً.',n:[['اشرب ماء كفاية','متوسط'],['انتبه من المسكنات مثل الإيبوبروفين','قوي'],['لا تاخذ أعشاب أو مكملات (خصوصاً المغنيسيوم والبوتاسيوم) بدون طبيب','قوي']]}},
 cr:{high:{m:'الكرياتينين عالي. يرتفع مع ضعف الكلى، وأيضاً مع العضلات الكبيرة أو مكمل الكرياتين أو الجفاف.',n:[['اشرب ماء','متوسط'],['قول لطبيبك إذا تاخذ كرياتين','متوسط']]},low:{m:'الكرياتينين منخفض، غالباً من قلة الكتلة العضلية.',n:[['تمارين قوة وبروتين كافي','متوسط']]}},
 ua:{high:{m:'حمض اليوريك عالي. يرفع خطر النقرس (ألم مفاجئ في إصبع القدم الكبير أو المفاصل) وحصى الكلى، ويرتبط بالسكريات والفركتوز واللحوم الحمراء.',n:[['قلّل المشروبات الغازية والعصيرات واللحوم الحمراء والمأكولات البحرية','قوي'],['اشرب ماء كثير','متوسط'],['الكرز','متوسط'],['فيتامين ج','ضعيف']]}},
 hcy:{high:{m:'الهوموسيستين عالي. يرتبط بنقص ب١٢ أو الفولات أو ب٦، ويرفع خطر القلب.',n:[['ورقيات وبقوليات','قوي'],['ب١٢ والفولات بإشراف طبيبك','متوسط']]}},
 tt:{low:{m:'التستوستيرون منخفض. يسبب تعب وقلة رغبة وضعف عضلات. أعد الفحص الصبح قبل ١٠، ويقرا مع SHBG والتستوستيرون الحر.',n:[['نوم ٧ لـ ٨ ساعات، ونزول الوزن الزايد','قوي'],['تمارين قوة','متوسط'],['الزنك وفيتامين د إذا ناقصين','ضعيف'],['علاج الهرمونات: بس بعد فحص طبيب مرخّص ووصفته','قوي']]},high:{m:'التستوستيرون عالي. عند النساء يقرا مع تكيس المبايض، وعند الرجال غالباً من علاج هرموني.',n:[['راجع طبيبك','قوي']]}},
 ftt:{low:{m:'التستوستيرون الحر منخفض.',n:[]},high:{m:'التستوستيرون الحر عالي.',n:[]}},
 shbg:{low:{m:'SHBG منخفض، ويرتبط بمقاومة الأنسولين.',n:[['نفس خطة السكر: حركة وتقليل السكريات','متوسط']]},high:{m:'SHBG عالي، ويقلل الهرمون الحر.',n:[]}},
 e2:{low:{m:'الإستراديول منخفض. عند النساء يختلف حسب يوم الدورة والعمر.',n:[]},high:{m:'الإستراديول عالي. يختلف حسب الدورة، وعند الرجال يقرا مع الوزن والتستوستيرون.',n:[]}},
 dhea:{low:{m:'DHEA-S منخفض. ينخفض مع العمر.',n:[]},high:{m:'DHEA-S عالي.',n:[]}},
 cort:{low:{m:'الكورتيزول الصبح منخفض. إذا معه دوخة شديدة أو ضغط منخفض أو نزول وزن، راجع طبيبك بسرعة.',n:[]},high:{m:'الكورتيزول الصبح عالي. يرتفع مع التوتر وقلة النوم وأدوية الكورتيزون، وتشخيص زيادته ما يكون من فحص واحد.',n:[['روتين نوم ثابت','قوي'],['تنفس بطيء وزفير طويل ١٠ دقايق يومياً','متوسط'],['أشواغاندا: مو للحامل ولا مع أمراض الغدة بدون طبيب','متوسط']],e:'الكورتيزول هرمون «الإنذار». اسأل نفسك: وش اللي يخليك دايماً على أهبة الاستعداد؟'}},
 o3i:{low:{m:'مؤشر أوميغا ٣ منخفض.',n:[['سمك دهني مرتين في الأسبوع','قوي'],['مكمل أوميغا ٣ (بحذر مع مميعات الدم)','متوسط']]}},
};

/* ---------- state ---------- */
let ROWS=[];let SEX='';let FAST=true;let RESULT=null;let DATE='';let OK=false;
const uid=()=>Math.random().toString(36).slice(2,9);
function save(){try{if(!ROWS.length){localStorage.removeItem(KEY);return}localStorage.setItem(KEY,JSON.stringify({d:new Date().toLocaleDateString(({en:'en-US',es:'es'})[window.__LANG]||'ar'),sex:SEX,fast:FAST,date:DATE,ok:OK,rows:ROWS}))}catch(e){}}
function load(){try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&Array.isArray(o.rows)){ROWS=o.rows;SEX=o.sex||'';FAST=o.fast!==false;DATE=o.date||'';OK=!!o.ok;return o}}catch(e){}return null}

/* ---------- parsing ---------- */
const UNIT_RE=/(x\s*10\s*[\^*e]\s*[39]\s*\/\s*[uµμ]?l|10\s*[\^*]\s*[39]\s*\/\s*[uµμ]?l|k\/[uµμ]l|thou(?:sand)?s?\s*\/\s*[uµμ]l|ml\/min\/1\.73\s*m(?:2|²)?|ml\/min|mmol\/mol|[uµμ]i?u\/ml|m[iu]u\/l|kiu\/l|iu\/ml|iu\/l|u\/ml|u\/l|mm\/h(?:r|our)?|ng\/ml|ng\/dl|ng\/l|pg\/ml|nmol\/l|pmol\/l|[uµμ]mol\/l|mmol\/l|meq\/l|mg\/dl|mg\/l|[uµμ]g\/dl|mcg\/dl|[uµμ]g\/l|g\/dl|g\/l|l\/l|\bfl\b|cells\s*\/\s*(?:[uµμ]l|c?mm3?)|\/\s*c?mm3?\b|\/\s*[uµμ]l\b|%)/i;
const RANGE_RE=/(\d+(?:[.,]\d+)?)\s*(?:-|–|—|to|الى|إلى|~)\s*(\d+(?:[.,]\d+)?)/i;
const LT_RE=/(?:^|[\s(\[])([<≤]|less than|up to|أقل من)\s*(\d+(?:[.,]\d+)?)/i;
const GT_RE=/(?:^|[\s(\[])(>\s*or\s*=|[>≥]|greater than|more than|أكثر من)\s*(\d+(?:[.,]\d+)?)/i;
const num=s=>{s=String(s);if(/^\d{1,3}(,\d{3})+$/.test(s))return parseFloat(s.replace(/,/g,''));return parseFloat(s.replace(',','.'))};
function matchMarker(line){for(const m of M){for(const r of m.re){const x=r.exec(line);if(!x)continue;
   if(m.lip&&/ratio|نسبة|non[-\s]?hdl|vldl/i.test(line))return null;
   if(m.k==='ca'&&/ioni[sz]ed|متأين/i.test(line))return null;
   if(m.k==='glu'&&/urine|بول/i.test(line))return null;
   if((m.k==='hb'||m.k==='hct')&&/a\s*[1il]\s*c\b|تراكمي|glycat/i.test(line))continue;
   if(m.k==='iron'&&/binding|sat|ferritin|تشبع|ربط/i.test(line))continue;
   if(m.k==='egfr'&&/creatinine\s*clear/i.test(line))continue;
   if(m.k==='b12'&&/vitamin\s*d/i.test(line))continue;
   return {m,end:x.index+x[0].length,start:x.index}}}return null}
function inferUnit(m,v){if(m.k==='plt'&&v>2000)return '/uL';if(m.k==='wbc'&&v>300)return '/uL';if(m.k==='glu'&&v<35)return 'mmol/L';if(m.k==='hb'&&v>30)return 'g/L';if(['tc','ldl','hdl'].includes(m.k)&&v<20)return 'mmol/L';if(m.k==='tg'&&v<15)return 'mmol/L';if(m.k==='hba1c'&&v>20)return 'mmol/mol';if(m.k==='cr'&&v>20)return 'µmol/L';if(m.k==='ua'&&v>20)return 'µmol/L';if(m.k==='ca'&&v<4)return 'mmol/L';if(m.k==='vitd'&&v>160)return 'nmol/L';return ''}
function unitFactor(m,u){if(!u)return null;const nu=normU(u);if(nu===normU(m.u))return 1;for(const k in m.units){if(normU(k)===nu)return m.units[k]}return null}
function parseLine(raw){const line=AD(raw).replace(/\s+/g,' ').replace(/(\d):(\d)/g,'$1.$2').trim();if(line.length<3)return null;
 const mm=matchMarker(line);if(!mm)return null;const m=mm.m;
 let rest=line.slice(mm.end);
 if(m.k==='o3i')rest=rest.replace(/^[\s\-–]*3(?![\d.,])/,' ');
 rest=rest.replace(/^[\s,:;()\-–]*((total|serum|plasma|level|fasting|direct|calc(ulated)?|ia|lc\/ms(\/ms)?|25[-\s]*(oh|hydroxy)|d\s*3|d2|hs|high\s*sensitivity)[\s,:;()\-–]*)+/gi,' ');
 let lo=null,hi=null,txt=rest;
 const R=RANGE_RE.exec(rest);
 const vals=[...rest.matchAll(/\d+(?:[.,]\d+)?/g)];
 if(R&&vals.length>=3){lo=num(R[1]);hi=num(R[2]);txt=rest.slice(0,R.index)+' '+rest.slice(R.index+R[0].length)}
 else{const a=LT_RE.exec(rest),b=GT_RE.exec(rest);
   if(a&&vals.length>=2&&a.index>0){hi=num(a[2]);txt=rest.slice(0,a.index)+' '+rest.slice(a.index+a[0].length)}
   else if(b&&vals.length>=2&&b.index>0){lo=num(b[2]);txt=rest.slice(0,b.index)+' '+rest.slice(b.index+b[0].length)}}
 const nums=[...txt.matchAll(/([<>≤≥]?)\s*(\d+(?:[.,]\d+)?)/g)].filter(x=>{const i=x.index+x[0].length-x[2].length;const before=txt.slice(Math.max(0,i-1),i);return !/[a-z\/^\-]/i.test(before)||/^\s*$/.test(txt.slice(x.index,i))&&x[1]});
 if(!nums.length)return null;
 let pick=nums[0];if(nums.length>1&&/^0\d$/.test(pick[2]))pick=nums[1];
 const v=num(pick[2]);if(isNaN(v))return null;
 const um=UNIT_RE.exec(rest);let u=um?um[0].replace(/\s+/g,''):'';
 let inf=false;if(!u){u=inferUnit(m,v);inf=!!u}
 const row={id:uid(),k:m.k,v,u:u||m.u,lo,hi,src:raw.trim().slice(0,90),inf};
 if(lo!=null&&hi!=null&&lo>=hi){row.lo=row.hi=null;row.rf=1}
 else if(lo!=null||hi!=null){const n=norm(row);let R=m.ref;if(m.sex){const a=Object.values(m.sex);R=[Math.min(...a.map(x=>x[0]==null?Infinity:x[0])),Math.max(...a.map(x=>x[1]==null?-Infinity:x[1]))];if(!isFinite(R[0]))R[0]=null;if(!isFinite(R[1]))R[1]=null}
  if(n.ok&&R&&R[0]!=null&&R[1]!=null){const L=n.lo!=null?n.lo:-Infinity,H=n.hi!=null?n.hi:Infinity;const ov=Math.min(H,R[1])-Math.max(L,R[0]);if(ov<0.3*(R[1]-R[0])){row.lo=row.hi=null;row.rf=1}}}
 return row}
function parseText(t){const out=[],seen=new Set();AD(t).split(/\r?\n/).forEach(l=>{const r=parseLine(l);if(r&&!seen.has(r.k)){seen.add(r.k);out.push(r)}});return out}

/* ---------- interpretation ---------- */
function norm(r){const m=MK[r.k];let v=r.v,lo=r.lo,hi=r.hi;const f=unitFactor(m,r.u);if(f==null)return {v,lo,hi,ok:false};
 const c=x=>x==null?null:(typeof f==='function'?f(x):x*f);return {v:c(v),lo:c(lo),hi:c(hi),ok:true}}
function refFor(m,n){let src='lab',lo=n.lo,hi=n.hi;
 if(lo==null&&hi==null){src='std';let R=m.ref;if(m.sex&&SEX&&m.sex[SEX])R=m.sex[SEX];if(R){lo=R[0];hi=R[1]}}
 return {lo,hi,src}}
function status(m,r){const n=norm(r);if(!n.ok)return {st:'unit',n,ref:{},crit:false};const ref=refFor(m,n);const v=n.v;let st='norm';
 if(ref.lo==null&&ref.hi==null)st='na';else{if(ref.lo!=null&&v<ref.lo)st='low';if(ref.hi!=null&&v>ref.hi)st='high'}
 let crit=false,soon=false;const c=m.crit||{};if(c.lo!=null&&v<c.lo)crit=true;if(c.hi!=null&&v>c.hi)crit=true;
 const so=m.soon||{};if(so.lo!=null&&v<so.lo)soon=true;if(so.hi!=null&&v>so.hi)soon=true;
 if(m.k==='alt'||m.k==='ast'){const up=ref.hi||40;if(v>10*up)crit=true;else if(v>3*up)soon=true}
 if(crit)soon=false;
 let opt=null;if(m.opt){const[a,b]=m.opt;opt=((a==null||v>=a)&&(b==null||v<=b))?'in':'out'}
 let band='';
 if(m.k==='hba1c')band=v>=6.5?'في نطاق السكري حسب المرجع (ما يكفي لحاله للتشخيص، يحتاج تأكيد من طبيب)':v>=5.7?'ما قبل السكري':'';
 if(m.k==='glu'&&FAST)band=v>=126?'في نطاق السكري حسب المرجع (يحتاج إعادة وتأكيد من طبيب)':v>=100?'ما قبل السكري':'';
 if(m.k==='glu'&&!FAST){if(st==='high'&&v<200)st='norm';band='السكر بعد الأكل يختلف، والأفضل تعيده وانت صايم'}
 if(m.k==='vitd')band=v<12?'أقل بكثير من النطاق المرجعي':v<20?'أقل من النطاق المرجعي':v<30?'تحت المستوى المستحسن في بعض المراجع':'';
 if(m.k==='crp')band=v>10?'التهاب حاد محتمل، أعد الفحص بعد التعافي':v>3?'مرتفع، وقد يرتبط بخطر قلب أعلى إذا تكرر':v>=1?'متوسط':'';
 if(m.k==='egfr')band=v<15?'ضعف شديد':v<30?'ضعف كبير':v<45?'ضعف متوسط إلى كبير':v<60?'ضعف متوسط':v<90?'نقص بسيط (يعتمد على العمر)':'';
 if(m.k==='ldl'&&v>=190)band='عالي جداً، ويحتاج تقييم طبي';
 return {st,crit,soon,opt,ref,n,band}}
function getN(k){const r=ROWS.find(x=>x.k===k&&x.v!=null&&!isNaN(x.v));if(!r)return null;const n=norm(r);return n.ok?n.v:null}
function derived(){const d=[];const g=getN('glu'),i=getN('ins'),tg=getN('tg'),hd=getN('hdl');
 if(g!=null&&i!=null&&FAST){const h=g*i/405;d.push({k:'homa',n:'مؤشر مقاومة الأنسولين (HOMA-IR)',v:h,st:h>2.5?'high':'norm',txt:h>2.5?'فوق ٢٫٥ يدل على مقاومة أنسولين. الحركة بعد الأكل وتقليل النشويات البيضاء وتمارين القوة أقوى شي.':h>1.5?'بين ١٫٥ و٢٫٥: بداية مقاومة بسيطة حسب الطب الوظيفي.':'أقل من ١٫٥: حساسية أنسولين ممتازة.',opt:'أقل من ١٫٥ (وظيفي)'})}
 if(tg!=null&&hd!=null&&hd>0){const q=tg/hd;d.push({k:'tghdl',n:'نسبة الدهون الثلاثية للنافع (TG/HDL)',v:q,st:q>3.5?'high':'norm',txt:q>3.5?'فوق ٣٫٥ ترتبط بمقاومة الأنسولين.':q>2?'بين ٢ و٣٫٥: انتبه للسكريات والحركة.':'أقل من ٢: ممتاز.',opt:'أقل من ٢ (وظيفي)'})}
 return d}

/* ---------- signals for Mizaj / bath / conditions ---------- */
function flags(){const s=k=>{const r=ROWS.find(x=>x.k===k&&x.v!=null&&!isNaN(x.v));return r?status(MK[k],r).st:null};const F={};
 F.lowVD=s('vitd')==='low';F.lowFe=s('ferritin')==='low'||s('hb')==='low'||s('tsat')==='low';
 F.inflam=s('crp')==='high'||s('esr')==='high';const a=getN('hba1c'),g=getN('glu');F.dm=(a!=null&&a>=6.5)||(g!=null&&FAST&&g>=126);F.pre=!F.dm&&((a!=null&&a>=5.7)||(g!=null&&FAST&&g>=100)||derived().some(d=>d.k==='homa'&&d.st==='high'));
 F.hypoT=s('tsh')==='high'||s('ft4')==='low';F.hyperT=s('tsh')==='low';F.tpo=s('tpo')==='high';F.ua=s('ua')==='high';F.tg=s('tg')==='high';F.lowB12=s('b12')==='low'||s('folate')==='low';F.cortHi=s('cort')==='high';F.lowMg=s('mg')==='low';
 const e=getN('egfr');F.kidney=e!=null&&e<60;F.liver=s('alt')==='high';return F}
function sig(F){const add={},why=[];const A=o=>{for(const k in o)add[k]=(add[k]||0)+o[k]};
 if(F.lowVD){A({H:-1,yang:1});why.push('فيتامين د عندك ناقص، ونقص الشمس في الطب التقليدي يقابل البرودة')}
 if(F.lowFe){A({qi:2,H:-1,wind:1});why.push('تحاليل الحديد أو الدم عندك منخفضة، وهذا عندهم نقص طاقة ودم')}
 if(F.inflam){A({H:1,dh:1});why.push('مؤشر الالتهاب عندك عالي، وهذا في الطب التقليدي حرارة')}
 if(F.dm||F.pre){A({damp:2,phl:1,W:1});why.push('السكر أو الأنسولين عندك فوق المثالي، وهذا عندهم رطوبة وبلغم')}
 if(F.tg&&!(F.dm||F.pre)){A({damp:1,phl:1});why.push('الدهون الثلاثية عندك عالية، وهذا عندهم رطوبة')}
 if(F.hypoT){A({yang:2,H:-2,phl:1});why.push('تحليل الغدة يميل للقصور، وهذا في الطب التقليدي برودة ونقص دفء')}
 if(F.hyperT){A({H:2,yin:1,bile:1});why.push('تحليل الغدة يميل للنشاط الزايد، وهذا عندهم حرارة ونقص رطوبة')}
 if(F.ua){A({dh:1});why.push('حمض اليوريك عالي، وهذا عندهم رطوبة وحرارة')}
 if(F.cortHi){A({stag:1,wind:1});why.push('الكورتيزول الصبح عالي، وهذا مرتبط بالتوتر')}
 if(F.lowB12)A({qi:1,wind:1});
 return {add,why}}
function publish(){const B=(window.BCS=window.BCS||{});const has=ROWS.some(r=>r.v!=null&&!isNaN(r.v));
 if(has){const F=flags();B.labs={n:ROWS.filter(r=>r.v!=null&&!isNaN(r.v)).length,F,sig:sig(F),sex:SEX}}else delete B.labs;
 renderCTAs();try{window.dispatchEvent(new Event('bclabs'))}catch(e){}}

/* ---------- hooks for other modules ---------- */
window.__labsBadge=()=>window.BCS&&window.BCS.labs?'<span class="lbbadge">تقريرك أشمل وأقرب لك ✦ مع تحاليلك</span>':'';
window.__labsMzHTML=()=>{const L=window.BCS&&window.BCS.labs;if(!L)return '<div class="item lbcta"><b>✦ خلّ تقريرك أشمل بتحاليلك</b><span class="note">اختياري: ارفع تحاليلك عشان يصير تقريرك أكثر اكتمالاً، ونضيف ملاحظات أمان لحمامك. نوع مزاجك ما يتغيّر من التحاليل. تنقرى داخل جوالك بس.</span><div class="row" style="margin-top:6px"><button class="pchip" onclick="window.__labsOpen()">أضف تحاليلي</button></div></div>';
 const F=L.F,o=[];
 if(F.lowVD)o.push('فيتامين د أقل من النطاق المرجعي: يناسبك دفا أكثر، وشمس ١٠ لـ ٢٠ دقيقة على الذراعين الصبح بدري أو العصر. وكلّم طبيبك عن جرعة د٣.');
 if(F.lowFe)o.push('الحديد أو الدم منخفض: لا صيام طويل ولا «ديتوكس» قاسي. خلّ الحمام دافي ومريح مو حار، وأكل غني بالحديد مع ليمون، والشاي بعد الأكل بساعة.');
 if(F.inflam)o.push('الالتهاب عالي: خطة أكل متوسطي (خضار، زيت زيتون، سمك)، والكركم والزنجبيل إضافة لطيفة. والحمام فاتر مو حار.');
 if(F.dm||F.pre)o.push('السكر فوق المثالي، فانتبه في نقع القدم: قيس حرارة الماء بميزان أو بكوعك (٣٦ لـ ٣٧ درجة بس)، ولا تنقع إذا فيه تنميل أو جرح أو قرحة، ونشّف بين الأصابع وافحص رجولك كل يوم. ومشي ١٠ دقايق بعد كل وجبة.');
 if(F.hypoT)o.push('الغدة تميل للقصور: نوعك يحتاج دفء، أكل مطبوخ دافي وحركة يومية هادية. ولا تاخذ يود أو أعشاب بحرية بدون طبيبك.');
 if(F.hyperT)o.push('الغدة تميل للنشاط الزايد: حمام فاتر قصير، وقلّل الكافيين، وراجع طبيبك.');
 if(F.kidney)o.push('كفاءة الكلى أقل من الطبيعي: لا تشرب أعشاب ولا مكملات (خصوصاً المغنيسيوم والبوتاسيوم) بدون طبيبك، وتجنّب حمامات ملح إبسوم الطويلة أو المتكررة إلا بموافقة طبيبك.');
 if(F.liver)o.push('إنزيم الكبد عالي: وقّف المكملات العشبية القوية لين يشوف طبيبك التحاليل.');
 if(F.lowMg)o.push('المغنيسيوم منخفض: ركّز على الأكل الغني فيه. حمام الملح مريح، بس ما يعوّض النقص.');
 if(F.cortHi)o.push('الكورتيزول عالي: الحمام قبل النوم بساعة مع زفير طويل ٥ دقايق أهم شي لك.');
 return '<div class="item lbmz"><b>ملاحظات أمان من تحاليلك ✦</b><span class="lbsrc2">المصدر: أرقام مختبر انت أكدتها · نوع مزاجك ما تغيّر</span>'+(o.length?'<ul>'+o.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'<span class="note">ما فيه ملاحظات أمان من تحاليلك على حمامك، فالخطة مثل ما هي.</span>')+'<div class="row" style="margin-top:6px"><button class="pchip" onclick="window.__labsOpen()">شوف تحاليلي بالتفصيل</button></div></div>'};
const CONDLAB={arth:['vitd','crp','esr','ua','tsh'],knee:['vitd','crp','ua','hba1c'],heel:['hba1c','ua','vitd'],carpal:['tsh','hba1c','b12','glu'],elbow:['hba1c','vitd'],frozen:['hba1c','tsh'],shoulder:['hba1c','vitd'],neck:['vitd','mg','b12'],whiplash:['vitd','mg'],tension:['mg','ferritin','vitd'],lowback:['vitd','b12','crp'],sciatica:['b12','vitd','hba1c'],hip:['vitd','ua'],achilles:['ua','hba1c'],fibro:['vitd','tsh','ferritin','b12','mg','crp'],jaw:['vitd','mg'],osteo:['vitd','ca','tsh','egfr']};
const CONDWHY={carpal:'النفق الرسغي يزيد مع قصور الغدة والسكري ونقص ب١٢.',frozen:'الكتف المتجمد أكثر شيوعاً بوضوح مع السكري وأمراض الغدة.',heel:'السكري وحمض اليوريك العالي لهم علاقة بألم القدم.',arth:'حمض اليوريك يفرّق النقرس عن الخشونة، ومؤشرات الالتهاب تساعد تفرّق الروماتيزم.',fibro:'الغدة والحديد وفيتامين د وب١٢ لازم ينفحصون، لأنهم يسوون نفس التعب والألم.',osteo:'فيتامين د والكالسيوم والغدة والكلى أساس متابعة العظام.',sciatica:'نقص ب١٢ والسكري يسوون تنميل يشبه عرق النسا.',achilles:'حمض اليوريك والسكر يأثرون على الأوتار.',knee:'حمض اليوريك وعلامات الالتهاب قد تساعد الطبيب مع الفحص في التفريق بين النقرس والروماتيزم والخشونة، وما تفرّق لحالها.',neck:'نقص فيتامين د والمغنيسيوم وب١٢ يزيد الشد والتعب.',tension:'نقص المغنيسيوم والحديد يرتبط بالصداع والشد.',lowback:'نقص فيتامين د وب١٢ يرتبط بألم العضلات والتنميل.',hip:'فيتامين د للعضلات والعظام، وحمض اليوريك للمفاصل.',elbow:'الأوتار تتأثر بالسكر.',shoulder:'أوتار الكتف تتأثر بالسكر.',jaw:'المغنيسيوم وفيتامين د لهم علاقة بشد العضلات.',whiplash:'فيتامين د والمغنيسيوم يساعدون التعافي العضلي.'};
window.__labsCondHTML=(cs)=>{if(!cs||!cs.length)return '';const L=window.BCS&&window.BCS.labs;let any=false;
 let o='<div class="item lbcond"><b>تحاليلك وحالتك ✦</b>';
 cs.forEach(c=>{const ks=CONDLAB[c];if(!ks)return;any=true;const have=[],miss=[];ks.forEach(k=>{const r=ROWS.find(x=>x.k===k&&x.v!=null&&!isNaN(x.v));if(r&&L){const s=status(MK[k],r);have.push('<span class="lbt lb-'+s.st+'">'+esc(MK[k].n)+': '+esc(fmt(s.n.v))+' '+esc(MK[k].u)+' · '+esc(STN[s.st])+'</span>')}else miss.push(MK[k].n)});
  const nm=(window.BCC&&window.BCC[c])?window.BCC[c].n:c;
  o+='<div style="margin-top:6px"><span class="note"><b style="display:inline">'+esc(nm)+':</b> '+esc(CONDWHY[c]||'')+'</span>'+(have.length?'<div class="lbts">'+have.join('')+'</div>':'')+(miss.length?'<span class="note" style="display:block">تحاليل تفيد حالتك'+(have.length?' وما رفعتها':'')+': '+esc(miss.join('، '))+'.</span>':'')+'</div>'});
 if(!any)return '';
 o+=L?'':'<div class="row" style="margin-top:6px"><button class="pchip" onclick="window.__labsOpen()">✦ أضف تحاليلك عشان يصير تقريرك أشمل (اختياري)</button></div>';
 return o+'</div>'};
window.__labsResult=()=>(RESULT||[]).map(x=>({k:x.m.k,n:x.m.n,en:x.m.en,u:x.m.u,v:x.s.n.v,st:x.s.st,crit:!!x.s.crit,soon:!!x.s.soon})); window.__labsSummary=()=>{if(!RESULT||!RESULT.length||!window.BCS||!window.BCS.labs)return '';const L=['','تحاليلي (قراءة توعوية'+(DATE?'، تاريخ التحليل '+DATE:'')+'، أرقام أكدها المستخدم):'];
 RESULT.forEach(x=>L.push('- '+x.m.en+' / '+x.m.n+': '+fmt(x.s.n.v)+' '+x.m.u+' → '+STN[x.s.st]+(x.s.crit?' [عاجل]':'')));derived().forEach(d=>L.push('- '+d.n+': '+fmt(d.v)));return L.join('\n')};

/* ---------- UI ---------- */
const STN={low:'منخفض',high:'مرتفع',norm:'طبيعي',na:'بدون مرجع',unit:'تأكد من الوحدة'};
const PRETTY={'ng/ml':'ng/mL','nmol/l':'nmol/L','ug/l':'µg/L','pg/ml':'pg/mL','pmol/l':'pmol/L','ng/l':'ng/L','ug/dl':'µg/dL','umol/l':'µmol/L','g/dl':'g/dL','g/l':'g/L','mmol/l':'mmol/L','k/ul':'×10³/µL','/ul':'/µL','/mm3':'/mm³','cells/ul':'cells/µL','uiu/ml':'µIU/mL','mg/dl':'mg/dL','mmol/mol':'mmol/mol','mg/l':'mg/L','mm/hr':'mm/hr','iu/ml':'IU/mL','kiu/l':'kIU/L','u/ml':'U/mL','meq/l':'mEq/L','u/l':'U/L','iu/l':'IU/L','ml/min/1.73m2':'mL/min/1.73m²','ml/min':'mL/min','ng/dl':'ng/dL','l/l':'L/L','fl':'fL','%':'%'};
function optUnits(m,cur){const seen=new Set();let h='';const add=u=>{const nu=normU(u);if(seen.has(nu))return;seen.add(nu);h+='<option value="'+esc(u)+'"'+(nu===normU(cur)?' selected':'')+'>'+esc(u)+'</option>'};add(m.u);Object.keys(m.units).forEach(u=>add(PRETTY[u]||u));if(cur&&!seen.has(normU(cur)))h+='<option selected value="'+esc(cur)+'">'+esc(cur)+'</option>';return h}
function tableHTML(){if(!ROWS.length)return '<div class="note">ما فيه قيم للحين. ارفع ملف أو اختر «أدخل بيدي».</div>';
 return '<div class="lbtw"><table class="lbt2"><thead><tr><th>التحليل</th><th>القيمة</th><th>وحدة القياس</th><th>المرجع في ورقتك (اختياري)</th><th></th></tr></thead><tbody>'+ROWS.map(r=>{const m=MK[r.k];return '<tr data-id="'+r.id+'"><td><b>'+esc(m.n)+'</b><div class="note" dir="ltr" style="text-align:right">'+esc(m.en)+'</div>'+(r.o==='file'?'<div class="lbtag lbtag-ai">قراءة آلية (تقدير) · تأكد منها</div>':'<div class="lbtag">انت دخلته</div>')+(r.src?'<div class="lbsrc" dir="auto" title="'+esc(r.src)+'">«'+esc(r.src)+'»</div>':'')+'</td><td><input class="lbv" inputmode="decimal" value="'+(r.v==null||isNaN(r.v)?'':esc(r.v))+'" placeholder="—" aria-label="القيمة"></td><td><select class="lbu" aria-label="وحدة القياس">'+optUnits(m,r.u)+'</select>'+(r.inf?'<div class="note">وحدة متوقعة، تأكد</div>':'')+'</td><td class="lbrg">'+(r.rf?'<div class="note">المرجع ما انقرى زين، اكتبه من ورقتك أو خلّه فاضي</div>':'')+'<input class="lblo" inputmode="decimal" value="'+(r.lo==null?'':esc(r.lo))+'" placeholder="من" aria-label="المرجع من"> – <input class="lbhi" inputmode="decimal" value="'+(r.hi==null?'':esc(r.hi))+'" placeholder="إلى" aria-label="المرجع إلى"></td><td><button class="lbx" title="احذف" aria-label="احذف">×</button></td></tr>'}).join('')+'</tbody></table></div>'}
function addSelHTML(){const have=new Set(ROWS.map(r=>r.k));return '<option value="">+ أضف تحليل</option>'+M.filter(m=>!have.has(m.k)).map(m=>'<option value="'+m.k+'">'+esc(m.n)+' · '+esc(m.en)+'</option>').join('')}
function renderTable(){$('lbtable').innerHTML=tableHTML();$('lbadd').innerHTML=addSelHTML();$('lbconfirm').hidden=!ROWS.length;$('lbclear').hidden=!ROWS.length}
function readTable(){document.querySelectorAll('#lbtable tr[data-id]').forEach(tr=>{const r=ROWS.find(x=>x.id===tr.dataset.id);if(!r)return;const g=s=>{const v=AD(tr.querySelector(s).value).trim().replace(',','.').replace(/[<>≤≥\s]/g,'');return v===''?null:parseFloat(v)};const nv=g('.lbv');if(r.o==='file'&&r.pv!=null&&nv!==r.pv)r.o='manual';r.v=nv;r.u=tr.querySelector('.lbu').value;r.lo=g('.lblo');r.hi=g('.lbhi');r.inf=false;r.rf=0})}
function barHTML(m,s){const v=s.n.v,lo=s.ref.lo,hi=s.ref.hi;if(lo==null&&hi==null)return '';
 const a=lo!=null?lo:Math.max(0,hi*0.4),b=hi!=null?hi:lo*2.2;const span=(b-a)||1;const min=Math.max(0,a-span*0.6),max=b+span*0.6;const P=x=>Math.max(0,Math.min(100,(x-min)/(max-min)*100));
 let h='<div class="lbbar" aria-hidden="true"><i class="lbn" style="right:'+P(a).toFixed(1)+'%;width:'+(P(b)-P(a)).toFixed(1)+'%"></i>';
 if(m.opt){const oa=m.opt[0]!=null?m.opt[0]:min,ob=m.opt[1]!=null?m.opt[1]:max;h+='<i class="lbo" style="right:'+P(oa).toFixed(1)+'%;width:'+Math.max(1,P(ob)-P(oa)).toFixed(1)+'%"></i>'}
 return h+'<b class="lbdot lb-'+s.st+'" style="right:calc('+P(v).toFixed(1)+'% - 7px)"></b></div><div class="lblg"><span><i class="lbn"></i>الطبيعي'+(s.ref.src==='lab'?' (ورقتك)':' (تقريبي)')+'</span>'+(m.opt?'<span><i class="lbo"></i>المثالي (وظيفي)</span>':'')+'</div>'}
const EVC={'قوي':'s','متوسط':'m','ضعيف':'w','متضارب':'x'};
function cardHTML(x){const {m,s}=x;const kn=K[m.k]||{};const side=s.st==='low'?kn.low:s.st==='high'?kn.high:null;const open=s.st==='low'||s.st==='high'||s.crit;
 const refT=(s.ref.lo!=null||s.ref.hi!=null)?((s.ref.lo!=null&&s.ref.hi!=null)?fmt(s.ref.lo)+' – '+fmt(s.ref.hi):s.ref.lo!=null?'أكثر من '+fmt(s.ref.lo):'أقل من '+fmt(s.ref.hi))+' '+m.u+(s.ref.src==='lab'?' (من ورقتك)':' (تقريبي للكبار)'):'ما فيه مرجع عام لهالتحليل (يعتمد على العمر والجنس أو يوم الدورة). استخدم المرجع المكتوب في ورقتك.';
 const optT=m.opt?(((m.opt[0]!=null&&m.opt[1]!=null)?fmt(m.opt[0])+' – '+fmt(m.opt[1]):m.opt[0]!=null?'أكثر من '+fmt(m.opt[0]):'أقل من '+fmt(m.opt[1]))+' '+m.u):'';
 let h='<details class="lbc lb-'+s.st+(s.crit?' lbcrit':'')+'"'+(open?' open':'')+'><summary><span class="lbnm">'+esc(m.n)+' <small dir="ltr">'+esc(m.en)+'</small></span><span class="lbval" dir="ltr">'+esc(fmt(s.n.v))+' <small>'+esc(m.u)+'</small></span><span class="lbst lb-'+s.st+'">'+(s.crit?'⚠ ':'')+esc(STN[s.st])+'</span></summary><div class="lbb"><div class="lbtag">'+(x.r.o==='file'?'📄 رقم مقاس في المختبر · قرأناه آلياً من ملفك وانت أكدته':'✍️ رقم مختبر انت دخلته')+(DATE?' · '+esc(DATE):'')+'</div>'+barHTML(m,s);
 h+='<div class="lb3"><div class="lbp"><div class="lbpt"><i>١</i>النظرة الطبية <span class="lbtag">'+(s.ref.src==='lab'?'مرجع مختبرك':'مرجع عام تقريبي')+'</span></div><p>'+(s.band?'<b style="display:inline">'+esc(s.band)+'.</b> ':'')+esc(side&&side.m?side.m:(s.st==='norm'?'ضمن المرجع.':s.st==='na'?'قارن الرقم بمرجع مختبرك.':''))+'</p><div class="note">المرجع: '+esc(refT)+'</div></div>';
 if(s.crit)return h+'<div class="lbp"><p><b style="display:inline">رقم عاجل:</b> روح الطوارئ اليوم. أي نصايح أكل أو مكملات تنتظر لين يقيّمك الطبيب.</p></div></div></div></details>';
 h+='<div class="lbp"><div class="lbpt"><i>٢</i>النظرة الوظيفية والطبيعية <span class="lbtag">تقدير وظيفي</span></div>'+(optT?'<p class="note" style="margin:0 0 6px">نطاق مستخدم في بعض مراجع الطب الوظيفي (مو نطاق المختبر الرسمي): <b style="display:inline">'+esc(optT)+'</b>'+(s.opt==='in'?((s.st==='high'||s.st==='low')?' · انت على حدّه':' · انت فيه ✓'):s.opt==='out'?' · انت برّاه':'')+'. هذي نظرة وظيفية، مو تشخيص.</p>':'')+(side&&side.n&&side.n.length?'<ul class="c3e">'+side.n.map(([t,e])=>'<li><span class="ev ev-'+(EVC[e]||'w')+'">دليل '+esc(e)+'</span> '+esc(t)+'</li>').join('')+'</ul><p class="note">'+esc(SUPP)+' الإبر والحقن والهرمونات بس بعد فحص ممارس مرخّص ووصفته.</p>':'<p class="note">'+(s.st==='norm'?'استمر على اللي تسويه.':'ناقش الرقم مع طبيبك.')+'</p>')+'</div>';
 if(side&&side.e)h+='<div class="lbp"><div class="lbpt"><i>٣</i>النظرة الشعورية <span class="lbtag">نظرة تقليدية وتأملية</span></div><p>'+esc(side.e)+'</p><p class="note">للتأمل، مو سبب ولا تشخيص.</p></div>';
 return h+'</div></div></details>'}
function interpret(){readTable();ROWS=ROWS.filter(r=>r.v!=null&&!isNaN(r.v));const BAD=ROWS.filter(r=>{const m=MK[r.k];if(!m)return false;const v=+r.v;if(!(v>0))return true;const hi=(m.crit&&m.crit.hi)||(m.ref&&m.ref[1])||(m.opt&&m.opt[1])||(m.sex?Math.max.apply(null,Object.values(m.sex).map(x=>(x&&x[1])||0)):0);if(hi&&v>hi*100)return true;const CAP={hdl:250,egfr:200};if(CAP[m.k]){const n=norm(r);if((n.ok?n.v:v)>CAP[m.k])return true}return false});if(BAD.length){renderTable();$('lbres').innerHTML='<div class="item amber"><b>فيه رقم غير منطقي</b><span class="note">'+BAD.map(r=>esc(MK[r.k].n)+' = '+esc(r.v)).join('، ')+'. القيمة صفر أو سالبة أو كبيرة بشكل مستحيل. صحّح الرقم أو الوحدة من ورقة المختبر، وبعدين اضغط «اقرأ تحاليلي».</span></div>';return}FAST=!$('lbnofast').checked;DATE=($('lbdate')&&$('lbdate').value)||DATE;OK=!!($('lbok')&&$('lbok').checked);
 if(!DATE||!OK){renderTable();$('lbres').innerHTML='<div class="item amber"><b>أكّد أول</b><span class="note">ما نعرض أي قراءة قبل ما تكتب تاريخ التحليل وتأشّر إنك راجعت كل قيمة ووحدتها. القراءة الآلية ممكن تغلط.</span></div>';(DATE?$('lbok'):$('lbdate')).focus();return}
 const L=ROWS.map(r=>({m:MK[r.k],r,s:status(MK[r.k],r)}));const ord={high:1,low:1,unit:2,na:3,norm:4};L.sort((a,b)=>(a.s.crit?0:ord[a.s.st])-(b.s.crit?0:ord[b.s.st]));RESULT=L;
 save();publish();renderTable();
 if(!L.length){$('lbres').innerHTML='<div class="item"><span class="note">دخّل قيمة وحدة على الأقل.</span></div>';return}
 const crit=L.filter(x=>x.s.crit);const ab=L.filter(x=>x.s.st==='low'||x.s.st==='high');const un=L.filter(x=>x.s.st==='unit');
 let h='<div class="lbsum"><div class="k">REMEDY · تحاليلي</div><h3>'+L.length+' تحليل · '+(ab.length?ab.length+' تحتاج انتباه':'كلها ضمن المرجع')+'</h3><span class="lbbadge">تقريرك أشمل وأقرب لك ✦</span> <span class="lbdate">تاريخ التحليل: '+esc(DATE||'—')+'</span></div>';
 if(crit.length)h+='<div class="lbred"><b>⚠ رقم خطير: روح الطوارئ اليوم</b><span>'+crit.map(x=>esc(x.m.n)+' = '+esc(fmt(x.s.n.v))+' '+esc(x.m.u)).join('، ')+'. هالرقم يحتاج تقييم عاجل في الطوارئ اليوم، حتى لو ما عندك أي أعراض، وما يكفي موعد عادي. إذا معه ألم صدر أو ضيق نفس أو خفقان أو إغماء أو ضعف شديد، اتصل برقم الطوارئ في بلدك الحين (911 في أمريكا). هالأداة ما تراقب نتايجك وما أحد يتابعها، فلا تنتظر أحد يتصل فيك.</span></div>';
 const soon=L.filter(x=>x.s.soon);if(soon.length)h+='<div class="item amber"><b>كلّم طبيبك خلال يوم أو يومين</b><span class="note">'+soon.map(x=>esc(x.m.n)+' = '+esc(fmt(x.s.n.v))+' '+esc(x.m.u)).join('، ')+'. هالرقم مو طارئ لحاله، بس ما ينتظر للموعد السنوي. إذا معه أعراض قوية روح الطوارئ.</span></div>';
 if(un.length)h+='<div class="item"><b>تأكد من الوحدة</b><span class="note">ما عرفنا نحوّل وحدة: '+un.map(x=>esc(x.m.n)).join('، ')+'. عدّلها في الجدول فوق.</span></div>';
 h+=L.filter(x=>x.s.st!=='unit').map(cardHTML).join('');
 const D=derived();if(D.length)h+='<div class="item"><b>حسبناها لك</b><div class="lbtag">🧮 محسوب من أرقامك، تقدير</div>'+D.map(d=>'<div style="margin-top:6px"><span class="lbst lb-'+d.st+'" style="float:left">'+esc(fmt(d.v))+'</span><b style="display:inline">'+esc(d.n)+'</b><div class="note">'+esc(d.txt)+' المثالي: '+esc(d.opt)+'.</div></div>').join('')+'</div>';
 const MZ=window.BCS&&window.BCS.mizaj;h+='<div class="item"><b>وين تطلع تحاليلك؟</b><span class="note">في «مزاجك وحمامك» كملاحظات أمان (نوع مزاجك ما يتغيّر)، وفي «حالتك من ثلاث نظرات»، وفي «التقرير الكامل». '+(MZ?'أعد «اكشف مزاجك وحمامك» عشان تطلع الملاحظات.':'')+'</span><div class="row" style="margin-top:6px"><button class="pchip" data-goto="mizaj">مزاجك وحمامك</button><button class="pchip" data-goto="pain">حالتي من ثلاث نظرات</button></div></div>';
 h+='<div class="item"><b>أرسلها لدكتور قاسم بأمان</b><span class="note">لا ترسل التحاليل بالإيميل. احجز موعد أو استشارة، وارفع ملفك في نموذج الحجز الآمن في Jane.</span><div class="row" style="margin-top:6px"><a class="mzbtn" style="text-decoration:none;display:inline-flex;align-items:center" href="'+JANE+'" target="_blank" rel="noopener">أرسلها لدكتور قاسم بأمان</a></div></div>';
 h+='<p class="note">هذي قراءة توعوية للتثقيف، مو تشخيص ولا وصفة. المراجع العامة تقريبية، ومرجع مختبرك هو الأساس. ناقش نتايجك مع طبيبك، ولا توقف أو تغيّر أي دواء بدونه.</p>';
 $('lbres').innerHTML=h}

/* ---------- file reading (on device) ---------- */
let pdfjs=null;
const LIB=p=>new URL('lib/'+p,location.href).href;
function prog(t,p){const e=$('lbprog');e.hidden=!t;e.querySelector('span').textContent=t||'';e.querySelector('i').style.width=Math.round((p||0)*100)+'%'}
async function loadPdf(){if(pdfjs)return pdfjs;pdfjs=await import(LIB('pdf.min.mjs'));pdfjs.GlobalWorkerOptions.workerSrc=LIB('pdf.worker.min.mjs');return pdfjs}
function loadScript(src){return new Promise((ok,no)=>{if(window.Tesseract)return ok();const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('ما قدرنا نحمّل قارئ الصور'));document.head.appendChild(s)})}
async function ocr(img,lang){await loadScript(LIB('tesseract.min.js'));
 const w=await window.Tesseract.createWorker(lang,1,{workerPath:LIB('worker.min.js'),corePath:new URL('lib/',location.href).href,langPath:new URL('lib/lang',location.href).href,gzip:true,
  logger:m=>{if(m.status==='recognizing text')prog('نقرأ الصورة داخل جوالك…',0.3+m.progress*0.7);else if(m.status)prog('نجهّز القارئ (أول مرة تاخذ ثواني)…',(m.progress||0)*0.3)}});
 try{const r=await w.recognize(img);return r.data.text||''}finally{await w.terminate()}}
async function prep(file){let bmp;try{bmp=await createImageBitmap(file)}catch(e){const u=URL.createObjectURL(file);bmp=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u})}
 const W=bmp.width,H=bmp.height;const sc=Math.min(2.5,Math.max(1,2000/Math.max(W,H)));const c=document.createElement('canvas');c.width=Math.round(W*sc);c.height=Math.round(H*sc);const x=c.getContext('2d');x.filter='grayscale(1) contrast(1.3)';x.drawImage(bmp,0,0,c.width,c.height);return c}
async function pdfText(file){const pj=await loadPdf();const doc=await pj.getDocument({data:await file.arrayBuffer()}).promise;let all='';const pages=[];
 for(let p=1;p<=Math.min(doc.numPages,12);p++){prog('نقرأ الصفحة '+p+' من '+doc.numPages+'…',p/doc.numPages);const pg=await doc.getPage(p);const tc=await pg.getTextContent();
  const lines={};tc.items.forEach(it=>{if(!it.str||!it.str.trim())return;const y=Math.round(it.transform[5]/4)*4;(lines[y]=lines[y]||[]).push([it.transform[4],it.str])});
  Object.keys(lines).map(Number).sort((a,b)=>b-a).forEach(y=>{all+=lines[y].sort((a,b)=>a[0]-b[0]).map(z=>z[1]).join(' ')+'\n'});pages.push(pg)}
 return {text:all,pages}}
async function handleFile(file){if(!file)return;$('lbmsg').innerHTML='';readTable();try{
 let found=[];
 if(file.type==='application/pdf'||/\.pdf$/i.test(file.name)){const r=await pdfText(file);found=parseText(r.text);
  if(r.text.replace(/\s/g,'').length<40||!found.length){let t2='';for(let i=0;i<Math.min(r.pages.length,4);i++){const pg=r.pages[i];const vp=pg.getViewport({scale:2.2});const c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;t2+=await ocr(c,'eng')+'\n'}found=parseText(t2)}}
 else if(/^image\//.test(file.type)||/\.(jpe?g|png|webp|heic|heif)$/i.test(file.name)){const c=await prep(file);const t=await ocr(c,'eng');found=parseText(t);
  if(found.length<2){prog('نجرب القراءة بالعربي…',0.3);const t2=await ocr(c,'ara+eng');const f2=parseText(t2);if(f2.length>found.length)found=f2}}
 else{$('lbmsg').innerHTML='<div class="item"><span class="note">ارفع PDF أو صورة.</span></div>';return}
 prog('',0);$('lbok').checked=false;
 found.forEach(f=>{f.o='file';f.pv=f.v;const ex=ROWS.find(r=>r.k===f.k);if(ex)Object.assign(ex,f,{id:ex.id});else ROWS.push(f)});renderTable();
 $('lbmsg').innerHTML=found.length?'<div class="item lbok"><b>لقينا '+found.length+' تحليل في ملفك ✓</b><span class="note">راجع الأرقام والوحدات في الجدول تحت، لأن القراءة الآلية ممكن تغلط، وبعدين اضغط «اقرأ تحاليلي».</span></div>':'<div class="item"><b>ما قدرنا نطلع الأرقام من هالملف</b><span class="note">جرّب صورة أوضح ومستقيمة وبإضاءة زينة، أو دخّل القيم بيدك.</span></div>';
 const t=$('lbtable');t&&t.scrollIntoView({behavior:'smooth',block:'center'});
 }catch(e){prog('',0);$('lbmsg').innerHTML='<div class="item"><b>صار خطأ في القراءة</b><span class="note">جرّب ملف ثاني أو دخّل القيم بيدك. ('+esc(e&&e.message||e)+')</span></div>'}}

/* ---------- CTAs in other tabs ---------- */
function renderCTAs(){const L=window.BCS&&window.BCS.labs;
 const c=$('mzlabcta');if(c)c.innerHTML=L?'<div class="item lbmz"><b>✦ تحاليلك محفوظة على جهازك</b><span class="note">نوع مزاجك يطلع من أسئلتك وصورك بس. التحاليل تضيف ملاحظات أمان لحمامك ونقع القدم، وتطلع في تقريرك الكامل.</span></div>':'<div class="item lbcta"><b>✦ خلّ تقريرك أشمل بتحاليلك</b><span class="note">اختياري: ارفع تحاليلك عشان يصير تقريرك أكثر اكتمالاً. تنقرى داخل جوالك بس.</span><div class="row" style="margin-top:6px"><button class="pchip" onclick="window.__labsOpen()">أضف تحاليلي</button></div></div>';
 const p=$('plabcta');if(p)p.innerHTML=L?'<span class="note">✦ تحاليلك داخلة في تقريرك.</span> <button class="pchip" onclick="window.__labsOpen()">تحاليلي</button>':'<button class="pchip lbg" onclick="window.__labsOpen()">✦ خلّ تقريرك أشمل: أضف تحاليلك (اختياري)</button>'}
window.__labsOpen=()=>{const b=document.querySelector('.tabs button[data-t="labs"]');if(b){b.click();scrollTo({top:0,behavior:'smooth'})}};

/* ---------- styles ---------- */
function css(){if($('lbcss'))return;const s=document.createElement('style');s.id='lbcss';s.textContent=`
.lbhero{border-radius:16px;padding:18px;background:linear-gradient(135deg,#24403A,#16291f);color:#f6efe0;border:1px solid #C8A96A66}
.lbhero .k{color:#C8A96A;font-size:12px;letter-spacing:.14em;font-weight:700}.lbhero h2{font:700 1.7rem Amiri,serif;margin:6px 0;color:#fff}.lbhero p{margin:0;color:#e3d9c2}
.lbpriv{display:inline-flex;gap:6px;align-items:center;margin-top:10px;padding:4px 12px;border-radius:99px;background:#C8A96A22;border:1px solid #C8A96A88;color:#f6efe0;font-size:13.5px}
.lbup{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin-top:12px}
.lbup label,.lbup button{display:flex;flex-direction:column;align-items:flex-start;gap:2px;border:1px dashed #C8A96A;border-radius:14px;padding:14px;background:transparent;color:var(--ink);cursor:pointer;font-weight:600;min-height:72px;text-align:start}
.lbup small{font-weight:400;color:var(--mut)}
#lbprog{margin-top:10px}#lbprog .bar{height:8px}#lbprog i{background:#C8A96A;transition:width .2s}
.lbtw{overflow-x:auto;margin-top:8px}.lbt2{width:100%;border-collapse:collapse;font-size:14px}.lbt2 th{font-size:12.5px;color:var(--mut);text-align:start;padding:4px;font-weight:600}.lbt2 td{border-top:1px solid var(--line);padding:6px 4px;vertical-align:top}
.lbt2 input,.lbt2 select{width:100%;min-width:64px;border:1px solid var(--line);border-radius:8px;padding:6px;background:var(--bg);color:var(--ink);min-height:38px}.lbrg{white-space:nowrap}.lbrg input{width:66px;display:inline-block}
.lbx{background:transparent;color:var(--mut);border:1px solid var(--line);min-height:34px;padding:2px 10px}.lbsrc{font-size:11.5px;color:var(--mut);max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lbsum{border-radius:14px;padding:14px;background:linear-gradient(135deg,#24403A,#16291f);color:#f6efe0;border:1px solid #C8A96A}.lbsum .k{color:#C8A96A;font-size:12px;letter-spacing:.12em;font-weight:700}.lbsum h3{font:700 1.5rem Amiri,serif;margin:4px 0;color:#fff}
.lbbadge{display:inline-block;font-size:12.5px;font-weight:700;padding:3px 10px;border-radius:99px;background:#C8A96A;color:#24403A;margin:4px 0}
.lbred{border:2px solid #c0392b;background:#c0392b14;border-radius:12px;padding:10px 12px}.lbred b{display:block;color:#c0392b;font-size:1.05rem}
.lbc{border:1px solid var(--line);border-radius:12px;overflow:hidden}.lbc summary{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 12px;cursor:pointer;list-style:none}.lbc summary::-webkit-details-marker{display:none}
.lbc.lb-low,.lbc.lb-high{border-color:#C8A96A}.lbc.lbcrit{border-color:#c0392b;border-width:2px}
.lbnm{flex:1 1 180px;font-weight:700}.lbnm small{font-weight:400;color:var(--mut)}.lbval{font:700 1.15rem system-ui}.lbval small{font-weight:400;font-size:.75rem;color:var(--mut)}
.lbst{font-size:12.5px;font-weight:700;padding:2px 10px;border-radius:99px}.lbst.lb-norm{background:#0e7c6620;color:#0e7c66}.lbst.lb-low{background:#2f6db522;color:#2f6db5}.lbst.lb-high{background:#d2553f22;color:#d2553f}.lbst.lb-na,.lbst.lb-unit{background:#8d99a326;color:var(--mut)}
.lbb{padding:0 12px 12px}.lbbar{position:relative;height:12px;border-radius:6px;background:var(--line);margin:8px 0 4px}.lbbar i{position:absolute;top:0;bottom:0;border-radius:6px}.lbbar .lbn{background:#0e7c6655}.lbbar .lbo{background:#C8A96A;top:3px;bottom:3px}
.lbdot{position:absolute;top:-3px;width:14px;height:18px;border-radius:5px;border:2px solid #fff;box-shadow:0 1px 4px #0006}.lbdot.lb-norm{background:#0e7c66}.lbdot.lb-low{background:#2f6db5}.lbdot.lb-high{background:#d2553f}.lbdot.lb-na{background:#8d99a3}
.lblg{display:flex;gap:12px;font-size:12px;color:var(--mut)}.lblg i{display:inline-block;width:12px;height:8px;border-radius:3px;margin-inline-end:4px}.lblg .lbn{background:#0e7c6655}.lblg .lbo{background:#C8A96A}
.lb3{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;margin-top:8px}.lbp{border:1px solid var(--line);border-radius:10px;padding:8px 10px}.lbp p{margin:4px 0}.lbpt{font-weight:700;display:flex;gap:6px;align-items:center}.lbpt i{font-style:normal;display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#24403A;color:#C8A96A;font-size:12px}
.lbts{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0}.lbt{font-size:12.5px;padding:2px 9px;border-radius:99px;border:1px solid var(--line)}.lbt.lb-low{border-color:#2f6db5;color:#2f6db5}.lbt.lb-high{border-color:#d2553f;color:#d2553f}.lbt.lb-norm{border-color:#0e7c66;color:#0e7c66}
.lbcta,.lbcond,.lbmz{border-color:#C8A96A!important;background:linear-gradient(135deg,#C8A96A14,transparent)}.lbmz ul{margin:6px 0;padding-inline-start:18px}
.pchip.lbg{border-color:#C8A96A;color:var(--ink);background:#C8A96A22;font-weight:600}
.lbok{border-color:#0e7c66!important}
.lbconf{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:12px;padding:10px;border:1px dashed #C8A96A;border-radius:12px}.lbconf input[type=date]{border:1px solid var(--line);border-radius:8px;padding:6px;background:var(--bg);color:var(--ink);min-height:38px}
.lbtag{display:inline-block;font-size:11.5px;font-weight:600;color:var(--mut);border:1px solid var(--line);border-radius:99px;padding:1px 8px;margin:2px 0}.lbtag-ai{color:#8a6d33;border-color:#C8A96A}.lbsrc2{display:block;font-size:12px;color:var(--mut)}.lbdate{font-size:12.5px;color:#e3d9c2}
.lbhb{display:inline-flex;margin-top:8px;margin-inline-start:6px;background:transparent;color:#C8A96A;border:1px solid #C8A96A;justify-self:start;width:auto}
#plabcta{margin-top:10px}
`;document.head.appendChild(s)}

/* ---------- section ---------- */
function build(){const sec=$('labs');if(!sec)return;
 sec.innerHTML=`<div class="card" style="grid-column:1/-1">
<div class="lbhero"><div class="k">REMEDY · تحاليلي · اختياري</div><h2>خلّ تقريرك أشمل وأقرب لك</h2><p>اختياري: ارفع تحاليلك عشان يصير تقريرك أكثر اكتمالاً. ارفع الورقة (PDF أو صورة، عربي أو إنجليزي، من أمريكا أو الخليج) أو دخّل الأرقام بيدك. نشرح كل رقم من ثلاث نظرات، ونضيف ملاحظات أمان لحمامك وحالتك.</p><div class="lbpriv">🔒 تحاليلك تنقرى داخل جوالك وما تنرسل لأي مكان</div></div>
<div class="lbup"><label>📄 ارفع ورقة التحاليل<small>PDF أو صورة واضحة</small><input type="file" id="lbfile" accept="application/pdf,image/*" hidden></label><label>📷 صوّر الورقة<small>بالكاميرا، مستقيمة وبإضاءة زينة</small><input type="file" id="lbcam" accept="image/*" capture="environment" hidden></label><button type="button" id="lbmanual">✍️ أدخل بيدي<small>أهم ١٢ تحليل جاهزة، وتقدر تزيد</small></button></div>
<div id="lbprog" hidden><span class="note"></span><div class="bar"><i></i></div></div>
<div id="lbmsg" style="margin-top:8px"></div>
<div class="pq" style="margin-top:12px">قبل القراءة</div>
<div class="row" id="lbsex"><span class="note">الجنس (يغيّر بعض المراجع):</span><button type="button" class="pchip" data-s="m">رجل</button><button type="button" class="pchip" data-s="f">امرأة</button></div>
<label class="mzchk" style="margin-top:6px"><input type="checkbox" id="lbnofast"> <span>ما كنت صايم وقت التحليل</span></label>
<div id="lbtable" style="margin-top:8px"></div>
<div class="row" style="margin-top:8px"><select id="lbadd" aria-label="أضف تحليل" style="max-width:340px;border:1px solid var(--line);border-radius:10px;padding:8px;background:var(--bg);color:var(--ink)"></select></div>
<div class="lbconf"><label>تاريخ التحليل (من الورقة) <input type="date" id="lbdate"></label><label class="mzchk"><input type="checkbox" id="lbok"> <span>راجعت كل قيمة ووحدتها والتاريخ، وهي مطابقة لورقتي</span></label></div><div class="row" style="margin-top:12px"><button type="button" id="lbconfirm" class="mzbtn" hidden>اقرأ تحاليلي</button><button type="button" class="pchip" id="lbclear" hidden>احذف تحاليلي (ومن الخط الزمني)</button><a class="pchip" style="display:inline-flex;align-items:center;text-decoration:none" href="${JANE}" target="_blank" rel="noopener">ما عندك تحاليل؟ اطلبها عن طريق العيادة</a></div>
<p class="note">قراءة توعوية، مو تشخيص. ناقش نتايجك مع طبيبك.</p>
</div>
<div class="card" style="grid-column:1/-1"><h2>قراءة تحاليلك</h2><div class="res" id="lbres"><div class="item"><span class="note">ارفع ملفك أو دخّل القيم، وراجعها، واضغط «اقرأ تحاليلي».</span></div></div></div>`;
 $('lbfile').onchange=e=>{handleFile(e.target.files[0]);e.target.value=''};$('lbcam').onchange=e=>{handleFile(e.target.files[0]);e.target.value=''};
 $('lbmanual').onclick=()=>{readTable();COMMON.forEach(k=>{if(!ROWS.find(r=>r.k===k))ROWS.push({id:uid(),k,v:null,u:MK[k].u,lo:null,hi:null,o:'manual'})});renderTable();const f=document.querySelector('#lbtable .lbv');f&&f.focus()};
 $('lbadd').onchange=e=>{const k=e.target.value;if(!k)return;readTable();ROWS.push({id:uid(),k,v:null,u:MK[k].u,lo:null,hi:null,o:'manual'});renderTable()};
 $('lbtable').addEventListener('click',e=>{const b=e.target.closest('.lbx');if(!b)return;readTable();const id=b.closest('tr').dataset.id;ROWS=ROWS.filter(r=>r.id!==id);renderTable()});
 $('lbsex').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;SEX=SEX===b.dataset.s?'':b.dataset.s;$('lbsex').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.s===SEX))});
 $('lbconfirm').onclick=interpret;
 $('lbtable').addEventListener('input',()=>{$('lbok').checked=false});$('lbtable').addEventListener('change',()=>{$('lbok').checked=false});
 $('lbclear').onclick=()=>{ROWS=[];RESULT=null;DATE='';OK=false;$('lbdate').value='';$('lbok').checked=false;try{localStorage.removeItem(KEY)}catch(e){};try{const H=JSON.parse(localStorage.getItem('bc_os_hist')||'[]');if(Array.isArray(H)){const N=H.map(e=>{const c=Object.assign({},e);delete c.lab;return c}).filter(e=>Object.keys(e).some(k=>k!=='t'));localStorage.setItem('bc_os_hist',JSON.stringify(N))}}catch(e){}publish();renderTable();$('lbmsg').innerHTML='<div class="note">انحذفت تحاليلك من هالجهاز.</div>';$('lbres').innerHTML='<div class="item"><span class="note">ارفع ملفك أو دخّل القيم، وراجعها، واضغط «اقرأ تحاليلي».</span></div>'};
 sec.addEventListener('click',e=>{const t=e.target.closest('[data-goto]');if(!t)return;const b=document.querySelector('.tabs button[data-t="'+t.dataset.goto+'"]');if(b){b.click();scrollTo({top:0,behavior:'smooth'})}});
 const o=load();if(o&&ROWS.length){$('lbsex').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.s===SEX));$('lbnofast').checked=!FAST;$('lbdate').value=DATE;$('lbok').checked=OK;renderTable();if(OK&&DATE)interpret();$('lbmsg').innerHTML='<div class="note">هذي تحاليلك المحفوظة على هالجهاز ('+esc(o.d)+'). تقدر تحذفها بزر «احذف تحاليلي».</div>'}else{renderTable();publish()}}

function init(){css();build();
 const hero=document.querySelector('.hero .in');if(hero&&!$('lbhero')){const b=document.createElement('button');b.id='lbhero';b.className='lbhb';b.textContent='✦ تقرير أشمل: ارفع تحاليلك (اختياري)';b.onclick=window.__labsOpen;const t=hero.querySelector('.tabs');hero.insertBefore(b,t)}
 const wr=$('wgo')&&$('wgo').parentElement;if(wr){const b=document.createElement('button');b.className='pchip';b.textContent='تحاليلي';b.onclick=window.__labsOpen;wr.appendChild(b)}
 renderCTAs();
 if(/[?&]labs=1/.test(location.search))setTimeout(window.__labsOpen,60)}
window.__labsTest={parseText,parseLine,status:(k,r)=>status(MK[k],r),norm,MK,setSex:s=>SEX=s};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
