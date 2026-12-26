/* Remedy Body Check — «خريطة المشاعر والجسم». Hand-drawn 2.5D SVG body (original artwork, no third-party models).
   Reflection, not cause or diagnosis. Content written in our own words. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const U='https://www.drqba.com/therapies?t=learn/';
const A=(h,t)=>'<a href="'+h+'" target="_blank" rel="noopener">'+esc(t)+'</a>';

/* ---------- regions ---------- */
const R={
 brain:{n:'الراس والعقل',tcm:'في الطب الصيني «الشِن» (الروح) يسكن القلب ويطلع في العقل، وكثرة التفكير تتعب الطحال.',t:['التفكير الزايد والتحكم','الحمل الذهني وكثرة القرارات','صعوبة إنك «تطفي» راسك'],q:['وش الفكرة اللي ترجع لها كل شوي؟','لو كتبت كل اللي في راسك على ورقة، وش أول ثلاث أشياء؟'],p:'«التنهيدة المزدوجة»: شهيق من الأنف، وشهيقة صغيرة ثانية فوقها، وبعدين زفير طويل من الفم. كررها ٥ مرات، وبعدين دقيقة تنفس عادي وعيونك مسكّرة.',pr:['prog-neck-posture','صداع التوتر والرقبة']},
 throat:{n:'الحلق',tcm:'الحلق ممر بين القلب والراس، وفي الطب الصيني الكلام المحبوس يقرأ كـ«ركود» في هالمنطقة.',t:['الكلام اللي ما انقال','التعبير عن احتياجك','«غصّة» الحزن'],q:['وش الكلام اللي حابسه، ولمين؟','متى آخر مرة قلت «لا» وانت مرتاح؟'],p:'همهمة: خذ نفس، وطلّع الزفير بصوت «مممم» طويل وحس بالاهتزاز في حلقك وصدرك. ١٠ مرات. الهمهمة والزفير الطويل يهدّون الجهاز العصبي.',pr:null},
 neck:{n:'الرقبة والكتوف والفك',tcm:'الكتوف والرقبة يمر فيها مسار المرارة، وهو مرتبط بالكبد والقرارات والضغط.',t:['شيل المسؤوليات','التحكم و«لازم أكون قوي»','عضّ الفك وكتم الزعل'],q:['وش الأشياء اللي شايلها على كتوفك وما هي لك؟','لو نزّلت شي واحد بس هالأسبوع، وش بيكون؟'],p:'نزّل كتوفك بعيد عن أذونك، وافتح فمك شوي وخلّ لسانك يرتاح تحت. لف راسك يمين ويسار ببطء مع زفير طويل، ٥ مرات كل جهة. وبعدين ارفع الكتوف وأنت تشهق وأسقطها مع الزفير ٥ مرات.',pr:['prog-neck-posture','الرقبة والوضعية']},
 heart:{n:'القلب',tcm:'القلب في الطب الصيني «الإمبراطور» وبيت الفرح، والفرح الزايد أو الصدمة تشتت طاقته.',t:['الفرح والتواصل','الحب والفقد','الأمان مع الناس'],q:['مين الشخص اللي تحس بالأمان وانت معاه؟','وش الشي اللي يفرحك بهدوء، مو بحماس؟'],p:'حط يدك على قلبك، وتنفس ٥ ثواني شهيق و٥ ثواني زفير لمدة دقيقتين. وخلال الزفير تذكّر لحظة حسيت فيها بالامتنان.',pr:null},
 lungs:{n:'الرئتين والصدر',tcm:'الرئة في الطب الصيني مرتبطة بالحزن وبالقدرة على «الترك»، وتتحكم في النفَس والحدود.',t:['الحزن والفقد','الترك والتخلي','ضيق الصدر'],q:['وش الشي اللي لازم تودّعه وما ودّعته؟','وين تحس الحزن في جسمك بالضبط؟'],p:'تنفس الزفير الطويل: شهيق ٤ ثواني، وزفير ٦ لـ ٨ ثواني من فم شبه مسكّر. دقيقتين. وإذا جات الدموع خلّها، هي جزء من الترك.',pr:['prog-upper-back','أعلى الظهر']},
 liver:{n:'الكبد (الجنب اليمين)',tcm:'الكبد في الطب الصيني «الجنرال» اللي يخطط، وتربط هالمدرسة الغضب أو الإحباط المكتوم بمفهوم «ركود» طاقته.',t:['الغضب والإحباط','الخطط اللي تعطّلت','الحاجة للحركة والتنفيس'],q:['وش اللي معطّلك وتحس إنه مو بيدك؟','كيف تطلّع غضبك عادة؟ للداخل ولا للخارج؟'],p:'نفّض جسمك دقيقة كاملة (يدين، كتوف، رجول)، وبعدين ٥ أنفاس زفيرها طويل بصوت «شششش». الحركة والصوت يحركون الطاقة الراكدة.',pr:['prog-desk-reset','روتين المكتب']},
 stomach:{n:'المعدة والطحال',tcm:'الطحال والمعدة عنصر «الأرض»، وكثرة التفكير والهم تضعف الهضم في الطب الصيني.',t:['القلق والتفكير الزايد','«هضم» المواقف','الاهتمام بالناس على حساب نفسك'],q:['وش الموقف اللي ما قدرت «تهضمه» للحين؟','متى آخر مرة اهتميت بنفسك مثل ما تهتم بغيرك؟'],p:'حط يدك على بطنك، وخلّ بطنك يرتفع مع الشهيق وينزل مع الزفير. دقيقتين. وكُل الوجبة الجاية وانت قاعد وبدون جوال.',pr:null},
 kidneys:{n:'الكلى',tcm:'الكلى في الطب الصيني عنصر «الماء»، مخزن الطاقة الأساسية، ومرتبطة بالخوف. والغدة الكظرية اللي تفرز الأدرينالين فوقها بالضبط.',t:['الخوف والأمان','التعب العميق والاستنزاف','الثقة بالمستقبل'],q:['وش الشي اللي تخاف منه هالفترة؟','وش اللي يعطيك إحساس بالأمان؟'],p:'افرك يدينك لين تدفى، وحطها على أسفل ظهرك فوق الكلى. تنفس ببطء دقيقتين وتخيّل الدفا ينتشر.',pr:['prog-low-back','أسفل الظهر']},
 gut:{n:'الأمعاء',tcm:'الأمعاء في الطب الصيني تفرز «النقي من غير النقي»، يعني تقرر وش تاخذ ووش تترك.',t:['«إحساس البطن» والحدس','القلق والتوتر','الأمان'],q:['وش يقول لك إحساسك الداخلي وما تسمعه؟','متى تحس ببطنك يتعقد؟ قبل وش بالضبط؟'],p:'تنفس بطني ٦ أنفاس في الدقيقة لمدة دقيقتين، وبعدها مشي ١٠ دقايق بعد الأكل لو تقدر.',pr:null},
 lowback:{n:'أسفل الظهر',tcm:'أسفل الظهر «بيت الكلى» في الطب الصيني، ويتأثر بالخوف والتعب.',t:['الدعم والسند','الأمان المادي','شيل أكثر من طاقتك'],q:['مين يسندك لما تتعب؟','هل تطلب المساعدة، ولا دايماً انت اللي تشيل؟'],p:'نام على ظهرك، وضم ركبك لصدرك وهزّ نفسك يمين ويسار بهدوء دقيقة، وبعدين دقيقة تنفس والركب مثنية والرجول على الأرض.',pr:['prog-low-back','أسفل الظهر']},
 knees:{n:'الركب',tcm:'الركب مرتبطة بالكلى والكبد في الطب الصيني (العظام والأوتار).',t:['المرونة والتأقلم','الخوف من التقدم لقدام','العناد والكبرياء'],q:['وين تحس إنك «متصلّب» في حياتك؟','وش الخطوة اللي خايف تاخذها؟'],p:'قف وثني ركبك شوي وفردها مع النفس، ٢٠ مرة ببطء، وبعدين هزّ رجولك نص دقيقة.',pr:['prog-knee','برنامج الركبة']},
};
const ORDER=['brain','throat','neck','heart','lungs','liver','stomach','kidneys','gut','lowback','knees'];

/* ---------- feelings ---------- */
const F={
 worry:{n:'قلق وتفكير زايد',r:['stomach','gut','brain','neck'],tcm:'الطب الصيني التقليدي يربط كثرة التفكير والهم بالطحال والمعدة، وكثير ناس يحسون معاها بثقل في البطن أو تغيّر في الشهية.',sci:'في دراسة «خرائط الجسم للمشاعر» (Nummenmaa وزملاؤه، PNAS 2014)، أكثر من ٧٠٠ شخص لوّنوا على رسمة وين «يحسون» كل شعور، يعني إحساس يوصفونه بأنفسهم مو قياس للأعضاء، والقلق انوصف أكثر شي في الصدر. ومحور «الأمعاء والدماغ» يفسر ليش التوتر يغيّر الهضم: الجهاز العصبي يبطّئ المعدة وقت الخطر.'},
 anger:{n:'غضب',r:['liver','neck','heart','brain'],tcm:'الغضب في الطب الصيني يرتبط بالكبد، وتربط المدرسة التقليدية الغضب المكتوم بمفهوم «الركود»، وتوصفه بـ: شد في الجنب والرقبة، وصداع في الأطراف.',sci:'في نفس الدراسة، الناس وصفوا الغضب كإحساس قوي في الراس والصدر واليدين. وجسدياً يرتفع الأدرينالين والضغط، وتشتد عضلات الفك والكتوف تلقائياً.'},
 sadness:{n:'حزن',r:['lungs','heart','throat'],tcm:'الحزن والفقد في الطب الصيني مرتبطين بالرئة: نفَس قصير، وصدر ثقيل، وصوت ضعيف.',sci:'في دراسة خرائط الجسم (وصف ذاتي)، الناس وصفوا الحزن كإحساس أقل في الذراعين والرجلين، ومركّز في الصدر. و«الغصّة» إحساس حقيقي من شد عضلات الحلق.',gentle:1},
 fear:{n:'خوف',r:['kidneys','lowback','gut','heart'],tcm:'الطب الصيني التقليدي يربط الخوف بالكلى، ويعتبرها مخزن الطاقة الأساسية.',sci:'الخوف يشغّل الغدة الكظرية فوق الكلى (الأدرينالين والكورتيزول)، والدم يروح للعضلات، والقلب يسرع، والبطن يتعقد. وفي دراسة خرائط الجسم، الناس وصفوا إحساس الخوف أكثر شي في الصدر.',gentle:1},
 stress:{n:'توتر',r:['neck','brain','stomach','lowback'],tcm:'التوتر في الطب الصيني يقرأ غالباً كـ«ركود طاقة الكبد» ويطلع في الكتوف والرقبة والجنب.',sci:'التوتر يرفع الكورتيزول ويشد العضلات «الحارسة»: الرقبة والكتوف والفك وأسفل الظهر. ولو طوّل، يأثر على النوم والهضم والمناعة.'},
 joy:{n:'فرح زايد وحماس',r:['heart','brain','lungs'],tcm:'الفرح بيت القلب في الطب الصيني، بس الحماس الزايد «يشتت» الروح: صعوبة نوم وتركيز.',sci:'في دراسة خرائط الجسم، الناس وصفوا السعادة كإحساس منتشر في الجسم كله تقريباً. والحماس الزايد يرفع النبض ويخلّي النوم صعب.'},
 pressure:{n:'ضغط ومسؤوليات',r:['neck','lowback','liver','kidneys'],tcm:'شيل الحمل الطويل في الطب الصيني يتعب الكبد (التخطيط) والكلى (المخزون)، ويطلع في الكتوف وأسفل الظهر.',sci:'الضغط المزمن يخلّي عضلات الكتوف وأسفل الظهر مشدودة طول الوقت، والكورتيزول العالي لفترة طويلة يتعب الجسم.'},
 lonely:{n:'وحدة',r:['heart','lungs','throat'],tcm:'الوحدة في الطب الصيني تمس القلب (التواصل) والرئة (الحزن).',sci:'دراسات الدماغ لقت إن «ألم الرفض» الاجتماعي يشغّل بعض المناطق اللي يشغلها الألم الجسدي، فإحساس الوحدة ممكن يكون «ثقيل» فعلاً في الصدر.',gentle:1},
};
const FEELMAP={anxiety:'worry',worry:'worry',anger:'anger',sadness:'sadness',fear:'fear',stress:'stress',joy:'joy',lonely:'lonely'};
const PAINMAP={head_f:'brain',head_b:'brain',jaw:'neck',throat:'throat',neck_b:'neck',shoulder:'neck',upback:'neck',chest:'heart',ribs:'liver',stomach:'stomach',midback:'stomach',lowabd:'gut',lowback:'lowback',sacrum:'lowback',hip:'lowback',knee:'knees'};
const CONDMAP={neck:'neck',tension:'neck',whiplash:'neck',jaw:'neck',shoulder:'neck',frozen:'neck',lowback:'lowback',sciatica:'lowback',hip:'lowback',knee:'knees',arth:'knees',osteo:'knees',fibro:'neck'};

/* ---------- SVG body (original drawing) ---------- */
function smooth(pts,closed){let d='M'+pts[0].join(',');const n=pts.length;for(let i=0;i<n-(closed?0:1);i++){const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n];
 const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];d+='C'+c1.map(v=>v.toFixed(1))+' '+c2.map(v=>v.toFixed(1))+' '+p2.join(',')}return d+(closed?'Z':'')}
function bodyPath(){const R0=[[131,80],[134,96],[152,104],[172,110],[184,122],[189,160],[195,210],[201,258],[205,280],[209,298],[203,312],[195,303],[191,284],[182,238],[175,192],[167,152],[160,144],[160,176],[155,222],[164,262],[167,320],[161,380],[158,402],[156,452],[151,488],[165,500],[160,508],[129,508],[130,480],[132,424],[129,382],[126,332],[121,292]];
 const L=R0.slice().reverse().map(([x,y])=>[240-x,y]).slice(1);return smooth(R0.concat(L.slice(0,-1)),true)}
function svg(id){return `<svg class="emosvg" id="${id}" viewBox="0 0 240 520" role="img" aria-label="رسمة جسم شفافة توضح مناطق المشاعر">
<defs><filter id="${id}g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<radialGradient id="${id}r" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#C8A96A" stop-opacity=".16"/><stop offset="1" stop-color="#C8A96A" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="120" cy="260" rx="118" ry="250" fill="url(#${id}r)"/>
<g class="emosway"><g class="emobody">
<path class="emosil" d="${bodyPath()}" filter="url(#${id}g)"/>
<ellipse class="emosil" cx="120" cy="50" rx="27" ry="32" filter="url(#${id}g)"/>
<g class="emobone"><path d="M120 84V286"/><path d="M98 104Q120 98 142 104M98 104L86 112M142 104L154 112"/>
${[124,138,152,166,180].map((y,i)=>`<path d="M120 ${y}Q${96-i*0} ${y+4} ${94+i*2} ${y+16}M120 ${y}Q144 ${y+4} ${146-i*2} ${y+16}"/>`).join('')}
<path d="M98 262Q120 252 142 262Q146 282 120 292Q94 282 98 262Z"/><path d="M178 124L190 206L203 282M62 124L50 206L37 282"/><path d="M106 292L101 398L99 486M134 292L139 398L141 486"/></g>
<path class="emoflow" d="M120 20V300"/>
<g class="emoorg">
<g data-r="brain"><path d="M100 46Q100 24 120 24Q140 24 140 46Q140 64 120 64Q100 64 100 46Z"/><path class="emod" d="M120 26V62M106 36Q113 42 108 50M134 36Q127 42 132 50"/></g>
<g data-r="throat"><rect x="114" y="80" width="12" height="20" rx="6"/></g>
<g data-r="neck"><path d="M90 108Q104 98 116 104M150 108Q136 98 124 104"/><ellipse cx="100" cy="108" rx="15" ry="6"/><ellipse cx="140" cy="108" rx="15" ry="6"/><path d="M106 70Q120 80 134 70" class="emod"/></g>
<g data-r="lungs"><path d="M114 124Q96 124 92 150Q90 176 112 176Q116 150 114 124Z"/><path d="M126 124Q144 124 148 150Q150 176 128 176Q124 150 126 124Z"/></g>
<g data-r="heart"><path d="M124 156C124 150 132 148 134 154C136 148 144 150 143 157C142 164 134 168 133 172C131 168 124 164 124 156Z"/></g>
<g data-r="liver"><path d="M92 186Q104 180 124 186Q122 200 108 204Q94 204 92 186Z"/></g>
<g data-r="stomach"><path d="M128 186Q146 182 148 196Q146 210 132 208Q124 200 128 186Z"/></g>
<g data-r="kidneys"><ellipse cx="105" cy="222" rx="6" ry="10" class="emoback"/><ellipse cx="135" cy="222" rx="6" ry="10" class="emoback"/></g>
<g data-r="gut"><path d="M98 236Q120 228 142 236Q148 252 140 262Q120 270 100 262Q92 252 98 236Z"/><path class="emod" d="M104 244Q112 238 120 246Q128 254 136 246M104 254Q114 250 120 256Q128 260 136 254"/></g>
<g data-r="lowback"><rect x="98" y="270" width="44" height="12" rx="6" class="emoback"/></g>
<g data-r="knees"><circle cx="99" cy="400" r="9"/><circle cx="141" cy="400" r="9"/></g>
</g></g></g>
<g class="emohit">${ORDER.map(k=>{const b={brain:[96,20,48,48],throat:[108,76,24,28],neck:[82,96,76,22],lungs:[88,120,30,58],heart:[120,144,28,32],liver:[88,178,38,30],stomach:[124,178,28,34],kidneys:[96,210,48,22],gut:[90,232,60,36],lowback:[94,268,52,18],knees:[86,388,68,26]}[k];
 if(k==='lungs')return `<rect data-r="lungs" tabindex="0" role="button" aria-label="الرئتين والصدر" x="88" y="120" width="30" height="58"/><rect data-r="lungs" x="122" y="120" width="30" height="34"/>`;
 return `<rect data-r="${k}" tabindex="0" role="button" aria-label="${esc(R[k].n)}" x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}"><title>${esc(R[k].n)}</title></rect>`}).join('')}</g>
</svg>`}

/* ---------- state + rendering ---------- */
let MODE='feel',LAST=null,TIMERS=[];
function clear(svgEl){TIMERS.forEach(clearTimeout);TIMERS=[];svgEl.querySelectorAll('.emoorg [data-r]').forEach(g=>g.classList.remove('on','pre'))}
function light(keys,stagger){const s=$('emosvg');if(!s)return;clear(s);keys.forEach((k,i)=>{const go=()=>{const g=s.querySelector('.emoorg [data-r="'+k+'"]');g&&g.classList.add('on')};stagger&&!RM()?TIMERS.push(setTimeout(go,i*650)):go()})}
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
function progLink(pr){return pr?A(U+pr[0],pr[1]):''}
const LINKS=()=>A(U+'emotional-remedies','تمارين الاسترخاء والتأمل')+' · '+A(U+'story-your-body-tells','قصة جسمك')+' · <button type="button" class="pchip emoln" data-emo-go="mizaj">مزاجك وحمامك</button><button type="button" class="pchip emoln" data-emo-go="bath">حمام يهدّي</button>';
const GENTLE='<p class="emogentle">إذا الشعور ثقيل ومطوّل ويأثر على نومك أو شغلك أو علاقاتك، كلّم مختص نفسي أو شخص تثق فيه. طلب المساعدة قوة، مو ضعف.</p>';
const HON='<p class="note">هالخريطة للتأمل: تجمع النظرة التقليدية (الطب الصيني) مع أبحاث تسأل الناس وين يحسون مشاعرهم. المشاعر ما «تسبب» أمراض الأعضاء، والخريطة ما تقول إن شعورك سبب ألمك، ومو تشخيص. أي ألم أو عرض مستمر يحتاج فحص طبي.</p>';
function feelHTML(k){const f=F[k];let h='<div class="item emohead"><b>'+esc(f.n)+'</b><div class="emo2"><div><div class="emot">النظرة التقليدية (الطب الصيني)</div><p>'+esc(f.tcm)+'</p></div><div><div class="emot">العلم (إحساس يوصفه الناس + فسيولوجيا التوتر)</div><p>'+esc(f.sci)+'</p></div></div></div>';
 h+=f.r.map((r,i)=>'<div class="item emoc" style="animation-delay:'+(i*0.65)+'s"><b><span class="emonum">'+(i+1)+'</span>'+esc(R[r].n)+'</b><span class="note">'+esc(R[r].t.join(' · '))+'</span><div class="emox"><b>اسأل نفسك:</b> '+esc(R[r].q[0])+'</div><button type="button" class="pchip emoln" data-emo-r="'+r+'">افتح المنطقة</button></div>').join('');
 return h+(f.gentle?GENTLE:'')+'<div class="item"><span class="note">'+LINKS()+'</span></div>'+HON}
function regionHTML(k){const r=R[k];const fe=Object.keys(F).filter(f=>F[f].r.includes(k)).map(f=>F[f].n);
 return '<div class="item emohead"><b>'+esc(r.n)+'</b><span class="note">'+esc(r.tcm)+'</span>'+(fe.length?'<div class="emotags">'+fe.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>':'')+'</div>'+
 '<div class="item"><b>مواضيع شعورية</b><ul>'+r.t.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+
 '<div class="item"><b>اسأل نفسك</b><ul>'+r.q.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+
 '<div class="item emop"><b>تمرين دقيقتين</b><span>'+esc(r.p)+'</span><div class="row" style="margin-top:6px"><button type="button" class="pchip" data-emo-timer="120">ابدأ مؤقت دقيقتين</button><span class="emotimer" aria-live="polite"></span></div></div>'+
 '<div class="item"><span class="note">'+(r.pr?'برنامج البيت: '+progLink(r.pr)+' · ':'')+LINKS()+'</span></div>'+HON}
function snapshot(){const el=$('emres');if(!el||!LAST)return;const s=$('emosvg');let pic='';
 if(s){const c=s.cloneNode(true);c.removeAttribute('id');c.querySelectorAll('.emohit,.emoflow').forEach(x=>x.remove());c.setAttribute('width','150');c.setAttribute('height','325');c.setAttribute('style','display:block;margin:0 auto;background:#24403A;border-radius:12px');
  c.querySelectorAll('.emosil').forEach(x=>{x.setAttribute('fill','none');x.setAttribute('stroke','#C8A96A');x.setAttribute('stroke-width','1.6');x.removeAttribute('filter')});
  c.querySelectorAll('.emobone path').forEach(x=>{x.setAttribute('fill','none');x.setAttribute('stroke','#C8A96A');x.setAttribute('stroke-opacity','.25')});
  c.querySelectorAll('.emoorg [data-r]').forEach(g=>{const on=g.classList.contains('on')||LAST.keys.includes(g.dataset.r);g.querySelectorAll('path,ellipse,rect,circle').forEach(x=>{x.setAttribute('fill',on?'#C8A96A':'none');x.setAttribute('fill-opacity',on?'.7':'0');x.setAttribute('stroke','#C8A96A');x.setAttribute('stroke-opacity',on?'1':'.35')})});pic=c.outerHTML}
 el.innerHTML='<div class="item"><b>'+esc(LAST.title)+'</b><span>'+esc(LAST.text)+'</span></div><div class="emosnap">'+pic+'</div><p class="note">للتأمل، مو سبب ولا تشخيص.</p>'}
function showFeel(k){MODE='feel';light(F[k].r,true);$('emoout').innerHTML=feelHTML(k);document.querySelectorAll('#emofeel button').forEach(b=>b.classList.toggle('on',b.dataset.f===k));
 LAST={keys:F[k].r,title:'استكشفت معلومات عن شعور: '+F[k].n+' (تصفّح للمعرفة، مو تسجيل إنه عندك)',text:'المناطق: '+F[k].r.map(r=>R[r].n).join('، ')+'. '+F[k].tcm};snapshot()}
function showRegion(k){light([k],false);$('emoout').innerHTML=regionHTML(k);document.querySelectorAll('#emofeel button').forEach(b=>b.classList.remove('on'));
 LAST={keys:[k],title:'استكشفت منطقة: '+R[k].n+' (تصفّح للمعرفة)',text:'مواضيع: '+R[k].t.join('، ')+'. سؤال: '+R[k].q[0]};snapshot()}
function story(){const B=window.BCS||{};const ks=new Set(),why=[];
 const P=B.pain;if(P&&P.regs)P.regs.forEach(x=>{const r=PAINMAP[String(x).replace(/_(l|r)$/,'')];if(r){ks.add(r)}});if(ks.size)why.push('الأماكن اللي لوّنتها في خريطة الألم');
 const cs=[...document.querySelectorAll('#pcond .pchip.on')].map(b=>b.dataset.v).filter(v=>v&&v!=='none');const before=ks.size;cs.forEach(c=>{CONDMAP[c]&&ks.add(CONDMAP[c])});if(ks.size>before||cs.some(c=>CONDMAP[c]))why.push('حالاتك اللي اخترتها');
 const fe=(P&&P.feels||[]).map(f=>FEELMAP[f]).filter(Boolean);return {keys:[...ks],why,feels:[...new Set(fe)]}}
function renderStory(){const st=story(),el=$('emostory');if(!el)return st;
 if(!st.keys.length&&!st.feels.length){el.innerHTML='';return st}
 el.innerHTML='<div class="item emostory"><b>✦ جسمك يمكن يحكي قصة</b><span>'+(st.keys.length?'نوّرنا أول: '+esc(st.keys.map(k=>R[k].n).join('، '))+' (من '+esc(st.why.join(' و'))+'). اضغط على أي منطقة تشوف أسئلة للتأمل.':'')+(st.feels.length?(st.keys.length?'<br>':'')+'المشاعر اللي اخترتها: '+st.feels.map(f=>'<button type="button" class="pchip" data-f2="'+f+'">'+esc(F[f].n)+'</button>').join(''):'')+'</span></div>';return st}
let timerT=null;
function css(){if($('emocss'))return;const s=document.createElement('style');s.id='emocss';s.textContent=`
.emowrap{display:grid;grid-template-columns:minmax(220px,380px) 1fr;gap:16px;align-items:start}@media(max-width:760px){.emowrap{grid-template-columns:1fr}}
.emostage{position:sticky;top:8px;border-radius:18px;background:radial-gradient(120% 90% at 50% 30%,#2d4e46 0,#24403A 45%,#14251f 100%);border:1px solid #C8A96A55;padding:10px;overflow:hidden}
.emosvg{display:block;width:100%;max-height:72vh;margin:0 auto}
.emosil{fill:#C8A96A0d;stroke:#C8A96A;stroke-width:1.5}
.emobone path{fill:none;stroke:#C8A96A;stroke-opacity:.22;stroke-width:1;stroke-linecap:round}
.emoflow{fill:none;stroke:#f0dcae;stroke-width:1.4;stroke-dasharray:3 30;stroke-opacity:.55;animation:emoflow 6s linear infinite}
.emoorg [data-r] path,.emoorg [data-r] ellipse,.emoorg [data-r] rect,.emoorg [data-r] circle{fill:#C8A96A;fill-opacity:.08;stroke:#C8A96A;stroke-opacity:.45;stroke-width:1;transition:fill-opacity .6s,stroke-opacity .6s}
.emoorg .emod{fill:none!important;stroke-opacity:.35}.emoorg .emoback{stroke-dasharray:2 2}
.emoorg [data-r].on path,.emoorg [data-r].on ellipse,.emoorg [data-r].on rect,.emoorg [data-r].on circle{fill:#f2d58c;fill-opacity:.62;stroke:#fff3cf;stroke-opacity:1}
.emoorg [data-r].on{filter:drop-shadow(0 0 6px #f2d58c) drop-shadow(0 0 12px #C8A96A);animation:emopulse 2.4s ease-in-out infinite}
.emoorg [data-r].on .emod{fill:none!important}
.emohit rect{fill:transparent;cursor:pointer;outline:none}.emohit rect:focus-visible{stroke:#fff;stroke-dasharray:3 2}
.emosway{transform-box:view-box;transform-origin:50% 50%;animation:emosway 16s ease-in-out infinite}
.emobody{transform-box:view-box;transform-origin:50% 32%;animation:emobreath 5.5s ease-in-out infinite}
.emoorg [data-r="lungs"]{transform-box:fill-box;transform-origin:50% 60%;animation:emolung 5.5s ease-in-out infinite}
@keyframes emobreath{0%,100%{transform:scale(1)}50%{transform:scale(1.012,1.018)}}
@keyframes emosway{0%,100%{transform:rotate(-.8deg) scaleX(.985)}50%{transform:rotate(.8deg) scaleX(1)}}
@keyframes emolung{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
@keyframes emopulse{0%,100%{opacity:.78}50%{opacity:1}}
@keyframes emoflow{to{stroke-dashoffset:-330}}
@keyframes emoin{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.emoc{animation:emoin .5s both}
@media (prefers-reduced-motion: reduce){.emosway,.emobody,.emoorg [data-r],.emoflow,.emoc{animation:none!important}}
.emohd{border-radius:16px;padding:16px;background:linear-gradient(135deg,#24403A,#16291f);color:#f6efe0;border:1px solid #C8A96A66;margin-bottom:12px}.emohd .k{color:#C8A96A;font-size:12px;letter-spacing:.14em;font-weight:700}.emohd h2{font:700 1.7rem Amiri,serif;margin:6px 0;color:#fff}.emohd p{margin:0;color:#e3d9c2}
.emomode{display:flex;gap:6px;margin:8px 0}.emomode button{flex:1}
.emohead{border-color:#C8A96A!important;background:linear-gradient(135deg,#C8A96A14,transparent)}.emo2{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin-top:6px}.emo2 p{margin:2px 0}.emot{font-weight:700;color:#8a6d33}
.emonum{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#24403A;color:#C8A96A;font-size:12px;margin-inline-end:6px}
.emox{margin-top:4px}.emotags{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.emotags span{font-size:12.5px;border:1px solid #C8A96A;border-radius:99px;padding:2px 9px}
.emogentle{border-inline-start:3px solid #C8A96A;padding:6px 10px;background:#C8A96A12;border-radius:8px}
.emop{border-color:#0e7c66!important}.emotimer{font:700 1.1rem system-ui;color:#0e7c66}
.emostory{border-color:#C8A96A!important;background:#C8A96A14}
.emosnap svg{max-width:150px}
.pchip.emoln{min-height:30px;padding:2px 10px;font-size:13px;margin:2px}
.hero .emomini{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:6px 0 4px;padding:8px 12px;border-radius:12px;border:1px solid #C8A96A88;background:#24403A33;font-size:14px}.hero .emomini b{color:#C8A96A}.hero .emomini button{background:transparent;color:#C8A96A;border:1px solid #C8A96A;border-radius:99px;padding:6px 12px;font-weight:700;cursor:pointer;min-height:36px;width:auto}`;document.head.appendChild(s)}
function build(){const sec=$('emomap');if(!sec||sec.dataset.b)return;sec.dataset.b=1;
 sec.innerHTML=`<div class="card" style="grid-column:1/-1"><div class="emohd"><div class="k">REMEDY · خريطة المشاعر والجسم</div><h2>وين تحس بمشاعرك في جسمك؟</h2><p>اختر شعور وشوف المناطق اللي يوصفها الناس، أو اضغط على منطقة في الجسم تشوف أسئلة للتأمل عنها. نجمع بين الطب الصيني وأبحاث الإحساس الجسدي، للتأمل مو للتشخيص.</p></div>
<div class="emowrap"><div class="emostage">${svg('emosvg')}</div>
<div><div id="emostory"></div>
<div class="emomode" role="tablist"><button type="button" class="pchip on" data-mode="feel">اختر شعور</button><button type="button" class="pchip" data-mode="region">اضغط على منطقة</button></div>
<div class="row" id="emofeel">${Object.keys(F).map(k=>'<button type="button" class="pchip" data-f="'+k+'">'+esc(F[k].n)+'</button>').join('')}</div>
<div class="row" id="emoreg" hidden>${ORDER.map(k=>'<button type="button" class="pchip" data-emo-r="'+k+'">'+esc(R[k].n)+'</button>').join('')}</div>
<div class="res" id="emoout" style="margin-top:10px"><div class="item"><span class="note">اختر شعور من فوق، أو اضغط على أي منطقة في الرسمة.</span></div></div></div></div></div>
<div class="card" style="grid-column:1/-1"><h2>ملخص خريطتك</h2><div class="res" id="emres"><div class="item"><span class="note">اختر شعور أو منطقة عشان يطلع ملخصك هنا وفي «التقرير الكامل».</span></div></div></div>`;
 const seenR=new Set();sec.querySelectorAll('.emohit [data-r]').forEach(g=>{if(seenR.has(g.dataset.r)){g.setAttribute('aria-hidden','true');return}seenR.add(g.dataset.r);const r=R[g.dataset.r];g.setAttribute('tabindex','0');g.setAttribute('role','button');g.setAttribute('aria-label',(r&&r.n)||g.dataset.r);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showRegion(g.dataset.r)}})});
 sec.addEventListener('click',e=>{const t=e.target;let b;
  if(b=t.closest('[data-mode]')){const m=b.dataset.mode;sec.querySelectorAll('[data-mode]').forEach(x=>x.classList.toggle('on',x===b));$('emofeel').hidden=m!=='feel';$('emoreg').hidden=m!=='region';return}
  if(b=t.closest('[data-f]')){showFeel(b.dataset.f);return}
  if(b=t.closest('[data-f2]')){showFeel(b.dataset.f2);return}
  if(b=t.closest('[data-emo-r]')){showRegion(b.dataset.emoR);if(b.closest('.emohit')===null)$('emosvg').scrollIntoView({behavior:'smooth',block:'nearest'});return}
  if(b=t.closest('.emohit [data-r]')){showRegion(b.dataset.r);return}
  if(b=t.closest('[data-emo-go]')){if(window.__mizajOpen)window.__mizajOpen(b.dataset.emoGo==='bath');return}
  if(b=t.closest('[data-emo-timer]')){const sp=b.parentElement.querySelector('.emotimer');clearInterval(timerT);let n=+b.dataset.emoTimer;const tick=()=>{sp.textContent=Math.floor(n/60)+':'+String(n%60).padStart(2,'0');if(n--<=0){clearInterval(timerT);sp.textContent='خلصت ✓ كيف تحس الحين؟'}};tick();timerT=setInterval(tick,1000);return}});
 sec.addEventListener('keydown',e=>{const r=e.target.closest&&e.target.closest('.emohit [data-r]');if(r&&(e.key==='Enter'||e.key===' ')){e.preventDefault();showRegion(r.dataset.r)}})}
function open(feel){const b=document.querySelector('.tabs button[data-t="emomap"]');if(b)b.click();build();const st=renderStory();
 if(feel&&F[feel])showFeel(feel);else if(st.keys.length)light(st.keys,true);scrollTo({top:0,behavior:'smooth'})}
window.__emoOpen=open;
function init(){css();build();
 const tb=document.querySelector('.tabs button[data-t="emomap"]');if(tb)tb.addEventListener('click',()=>{const st=renderStory();if(!LAST&&st.keys.length)light(st.keys,true)});
 const hero=document.querySelector('.hero .in');if(hero&&!$('emomini')){const d=document.createElement('div');d.className='emomini';d.id='emomini';d.innerHTML='<b>✦ جديد: خريطة المشاعر والجسم</b><span>استكشف كيف ممكن ترتبط المشاعر بالإحساس في الجسم.</span><button type="button" onclick="window.__emoOpen()">شوف خريطة المشاعر</button>';hero.insertBefore(d,hero.querySelector('.tabs'))}
 if(/[?&]emotions=1/.test(location.search)){const m=location.search.match(/[?&]feel=(\w+)/);setTimeout(()=>open(m&&m[1]),120)}}
window.__emoTest={F,R,story};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
