/* Brain & hormones map: tap a brain area to see what it does; tap a hormone to see where it is made
   and what tends to happen when it runs high or low. Educational, not diagnostic. */
(function(){
  var R=[
    {id:'front',n:'الفص الجبهي',x:17.3,y:35.7,f:'التخطيط والقرار والتركيز وضبط النفس، ومقدمته تتحكم في الشخصية. في آخره شريط الحركة الإرادية.',w:'لما يتعب: تشتت، تسويف، اندفاع، صعوبة في القرار والتنظيم.',h:['dopa','cort'],ln:'القشرة الأمامية تحب «التحكم». كل ما زاد إحساسك بالسيطرة ارتفع الدوبامين، عشان كذا ممكن ندمن التحكم نفسه: تخطيط زايد، تحقق متكرر، وتصفح الجوال.'},
    {id:'pari',n:'الفص الجداري',x:69.2,y:22.6,f:'يستقبل اللمس والألم والحرارة، ويحدد مكان جسمك في المكان.',w:'لما يتعب: تنميل أو إحساس غريب، صعوبة في تقدير المسافات والاتجاهات.',h:[]},
    {id:'temp',n:'الفص الصدغي',x:38.5,y:59.5,f:'السمع والذاكرة وفهم الكلام. في داخله الحُصين للذاكرة واللوزة للخوف.',w:'لما يتعب: نسيان، صعوبة في فهم الكلام أو تذكر الأسماء.',h:['sero'],ln:'بعد الاستسلام يبني الدماغ «نماذج جديدة للعالم» بالمرونة العصبية، والحُصين مع القشرة الأمامية يعيدون كتابة القصة اللي نعيشها.'},
    {id:'occ',n:'الفص القفوي',x:86.5,y:46.4,f:'مركز الرؤية: يحوّل اللي تشوفه العين لصورة مفهومة.',w:'لما يتعب: مشاكل بصرية مع إن العين نفسها سليمة.',h:[]},
    {id:'limb',n:'الجهاز الحوفي (المشاعر)',x:53.8,y:44.0,f:'اللوزة والحُصين وتحت المهاد: مركز الخوف والذاكرة العاطفية والدوافع. يشغّل إنذار «الكر أو الفر».',w:'لما يشتغل زيادة: قلق، توتر دائم، ردة فعل أكبر من الموقف.',h:['adr','oxy','dopa'],ln:'في الأزمة اللوزة تطلق الإنذار، وأول ردة فعل هي «الدفاع»: نقاوم ونحاول نتحكم أكثر، وهذا يتعبنا أكثر.'},
    {id:'hypo',n:'تحت المهاد والغدة النخامية',x:32.7,y:66.7,f:'«المايسترو»: يضبط الحرارة والجوع والعطش والنوم، ويأمر الغدد كلها: الدرقية والكظرية والجنسية.',w:'لما يختل: الهرمونات كلها تتأثر، فتطلع أعراض في أماكن بعيدة.',h:['cort','thy','gh','sex','oxy']},
    {id:'pine',n:'الغدة الصنوبرية',x:69.2,y:51.2,f:'تفرز الميلاتونين لما يظلم، وتقول للجسم إن وقت النوم جا.',w:'لما يختل: صعوبة في النوم، والساعة البيولوجية تضيع، خصوصاً مع الشاشات بالليل.',h:['mel']},
    {id:'nacc',n:'مركز المكافأة (النواة المتكئة)',x:31,y:50,f:'محطة الدوبامين: تقول لك «هذا يستاهل، سوّه مرة ثانية» مع الأكل والإنجاز والجوال والمكافآت.',w:'مع الإفراط (حلويات، جوال، مخدرات): الدماغ يعدّل نفسه، فتحتاج أكثر عشان تحس بنفس المتعة، وتحس بفراغ وقلق بدونها.',h:['dopa','endo'],ln:'الدماغ ميزان بين اللذة والألم. كل لذة سريعة يقابلها ثقل على جهة الألم بعدها. حلّها: صيام عن الشي اللي أدمنته فترة (تقترح تقريباً شهر) عشان يرجع الميزان.'},
    {id:'pag',n:'المادة الرمادية حول القناة (PAG)',x:53,y:71,f:'في الدماغ المتوسط: تتحكم بالألم وتطلق مسكّنات الجسم الطبيعية، وتختار ردة الفعل وقت الخطر: هجوم، هروب، أو تجمّد وسكون.',w:'مع التهديد المستمر: ألم مزمن، تجمّد، وإحساس بالعجز.',h:['endo','sero'],ln:'هذي المنطقة تشتغل لحظة «الاستسلام»، لما الإنسان يوقف المقاومة. تربطها بالهدوء الغريب اللي يوصفه بعض الناس في أصعب اللحظات وحتى قرب الموت. هذي فرضية، والأبحاث عليها قليلة.'},
    {id:'cere',n:'المخيخ',x:67.3,y:70.2,f:'التوازن وتنسيق الحركة ودقتها، وتعلّم المهارات الحركية.',w:'لما يتعب: دوخة، عدم اتزان، حركة غير دقيقة.',h:[]},
    {id:'stem',n:'جذع الدماغ',x:57.7,y:86.9,f:'التنفس ونبض القلب والضغط والنوم واليقظة. منه يطلع العصب الحائر، وفيه مصنع السيروتونين.',w:'لما يتوتر: نفس سطحي، نبض سريع، هضم بطيء ونوم خفيف.',h:['sero'],ln:'السيروتونين مرتبط بالرضا والسكينة اللي تجي بعد الاستسلام، مو بالحماس والسعي مثل الدوبامين.'}
  ];
  var H=[
    {id:'cort',n:'الكورتيزول',t:'هرمون التوتر',r:'hypo',m:'الغدة الكظرية فوق الكلى، بأمر من تحت المهاد والنخامية.',hi:'أرق، قلق، دهون حول البطن، سكر أعلى، مناعة أضعف، شد في الرقبة والكتوف.',lo:'تعب شديد خصوصاً الصبح، دوخة، ضغط منخفض، رغبة في الملح.',lab:'cort',note:'تحليل الكورتيزول له توقيت ودواعي، ويفسّره الطبيب. رقم واحد ما يقيس توترك.'},
    {id:'adr',n:'الأدرينالين',t:'هرمون الإنذار',r:'limb',m:'الغدة الكظرية، لما اللوزة تحس بخطر.',hi:'خفقان، تعرق، يدين باردة، نفس سريع، صعوبة في الهدوء.',lo:'نادر يكون منخفض عند الأصحاء.'},
    {id:'dopa',n:'الدوبامين',t:'ناقل عصبي يساهم في الدافع والتركيز والحركة',r:'front',m:'الدماغ المتوسط، ويوصل للفص الجبهي.',hi:'اندفاع، أفكار متسارعة، صعوبة في النوم.',lo:'قلة حماس، تسويف، صعوبة تركيز، رغبة في السكر والجوال.'},
    {id:'sero',n:'السيروتونين',t:'ناقل عصبي يساهم في تنظيم المزاج والنوم والهضم',r:'stem',m:'جذع الدماغ، وأغلبه يتصنع في الأمعاء.',hi:'غالباً من الأدوية: تعرق، رعشة، إسهال. إذا شديد يحتاج طوارئ.',lo:'مزاج حزين، قلق، أرق، رغبة في الحلويات، إمساك.'},
    {id:'endo',n:'الإندورفين (مسكّنات الجسم)',t:'مسكّن الألم الطبيعي',r:'pag',m:'الدماغ المتوسط والغدة النخامية، مع الألم والرياضة والضحك.',hi:'راحة ونشوة، مثل «نشوة الجري».',lo:'حساسية أكثر للألم ومزاج أقل. يرتفع مع الرياضة والضحك والقرب من الناس.'},
    {id:'mel',n:'الميلاتونين',t:'هرمون النوم',r:'pine',m:'الغدة الصنوبرية، لما يظلم.',hi:'نعاس وثقل في الصبح.',lo:'صعوبة في النوم، استيقاظ بالليل. الشاشات والضوء الأبيض بالليل يقللونه.'},
    {id:'oxy',n:'الأوكسيتوسين',t:'هرمون المحبة والأمان',r:'hypo',m:'تحت المهاد، ويطلع من النخامية.',hi:'ما له أعراض مزعجة معروفة.',lo:'إحساس بالوحدة، صعوبة في الثقة والقرب. يرتفع مع الحضن واللمس والضحك مع الناس.'},
    {id:'thy',n:'هرمون الغدة الدرقية',t:'هرمون الحرق والطاقة',r:'hypo',m:'الغدة الدرقية في الرقبة، بأمر TSH من النخامية.',hi:'خفقان، قلق، نزول وزن، حرارة، رعشة.',lo:'تعب، برد، زيادة وزن، إمساك، تساقط شعر، تشوش.',lab:'tsh'},
    {id:'gh',n:'هرمون النمو',t:'هرمون الترميم',r:'hypo',m:'الغدة النخامية، وأغلبه يطلع في النوم العميق.',hi:'عند الكبار نادر، ويحتاج طبيب.',lo:'ضعف عضلات، بطء في التعافي، دهون أكثر. قلة النوم العميق تقلله.'},
    {id:'sex',n:'التستوستيرون والإستروجين',t:'هرمونات الطاقة والرغبة',r:'hypo',m:'الخصيتين أو المبايض، بأمر من النخامية.',hi:'حب شباب، عصبية، وعند النساء اضطراب الدورة.',lo:'تعب، رغبة أقل، مزاج متقلب، ضعف عضلات، وعند النساء هبّات حرارة.',lab:'tt'}
  ];
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var css='.bm{display:grid;gap:18px;background:radial-gradient(ellipse at 40% 30%,#1f3d36,#132823 70%);border:1px solid rgba(200,169,106,.25);border-radius:14px;padding:22px;color:#FAF6EE;grid-column:1/-1}'+
  '.bmk{font:500 11px Manrope,sans-serif;letter-spacing:.28em;color:#C8A96A;direction:ltr;text-align:right}.bmh{font:700 30px/1.15 Amiri,serif;margin:0}.bmh span{color:#C8A96A}.bmsub{color:#d9dfda;font-size:14.5px;margin:0}'+
  '.bmgrid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:20px;align-items:start}'+
  '.bmstage{position:relative;aspect-ratio:1100/969;width:100%}.bmstage img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;-webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(transparent,#000 10%,#000 90%,transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(transparent,#000 10%,#000 90%,transparent);mask-composite:intersect}'+
  '.bmhs{position:absolute;transform:translate(-50%,-50%);width:40px;height:40px;border:0;padding:0;background:none!important;min-height:0!important;cursor:pointer;border-radius:50%;--c:#e9dcb8}'+
  '.bmhs::after{content:"";position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px;border-radius:50%;background:var(--c);box-shadow:0 0 0 3px rgba(0,0,0,.25),0 0 12px var(--c)}'+
  '.bmhs i{position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px;border-radius:50%;border:1.5px solid var(--c);animation:bmring 2.8s ease-out infinite}'+
  '.bmhs::before{content:"";position:absolute;inset:-26px;border-radius:50%;background:radial-gradient(circle,rgba(240,200,120,.55),transparent 65%);opacity:0;transition:opacity .3s;mix-blend-mode:screen}'+
  '.bmhs.on{--c:#f0c46a}.bmhs.on::before,.bmhs.lit::before{opacity:1}.bmhs.lit{--c:#f0c46a}'+
  '@keyframes bmring{0%{transform:scale(1);opacity:.9}100%{transform:scale(3.2);opacity:0}}'+
  '.bmhs b{position:absolute;white-space:nowrap;font:600 12px "IBM Plex Sans Arabic",sans-serif;color:#FAF6EE;background:rgba(19,40,35,.84);border:1px solid rgba(200,169,106,.35);padding:2px 8px;border-radius:20px;bottom:30px;left:50%;transform:translateX(-50%);pointer-events:none;opacity:.92}'+
  '.bmcard{background:rgba(255,255,255,.035);border:1px solid rgba(200,169,106,.22);border-radius:12px;padding:16px 18px}.bmcard h3{margin:0 0 4px;font:700 22px Amiri,serif}.bmcard .t{color:#C8A96A;font-size:13.5px;margin-bottom:8px}'+
  '.bmcard p{margin:0 0 10px;color:#d9dfda;font-size:14.5px;line-height:1.8}.bmcard .w{color:#f3c97c}'+
  '.bmrow{display:grid;grid-template-columns:auto 1fr;gap:10px;padding:8px 0;border-top:1px solid rgba(250,246,238,.08);font-size:14.5px;line-height:1.75}.bmrow b{color:#C8A96A;white-space:nowrap}'+
  '.bmchips{display:flex;flex-wrap:wrap;gap:6px}.bmchips button{min-height:34px!important;padding:4px 12px!important;border-radius:20px!important;font-size:13px!important;background:transparent!important;border:1px solid rgba(250,246,238,.18)!important;color:#FAF6EE!important;font-weight:400!important}.bmchips button.on{border-color:#C8A96A!important;color:#e9dcb8!important;background:rgba(200,169,106,.1)!important}'+
  '.bmlab{display:inline-block;margin-top:4px;font-size:13px;color:#9fe6c4;cursor:pointer;text-decoration:underline}.bmfoot{font-size:12.5px;color:#9fb1aa}'+
  '@media(max-width:820px){.bm{padding:16px}.bmgrid{grid-template-columns:1fr}.bmhs b{display:none}.bmhs.on b{display:block}.bmh{font-size:26px}}'+
  '@media (prefers-reduced-motion:reduce){.bmhs i{animation:none}}';
  var SG=[['🌪️','الأزمة','limb','شي ينكسر: فقد، مرض، صدمة. اللوزة تطلق الإنذار.'],['🛡️','الدفاع','front','نقاوم ونحاول نتحكم أكثر: نخطط، نتحقق، نلوم.'],['🌑','اليأس','nacc','المحاولات ما تنفع، والميزان يميل لجهة الألم: فراغ وتعب.'],['🕊️','الاستسلام','pag','نوقف المقاومة ونقبل اللي ما نقدر نغيّره، ونسوي بس «الخطوة الصحيحة الجاية».'],['🌱','السكينة والتحوّل','temp','الدماغ يبني نماذج جديدة للعالم، ونرجع أقوى وأقرب للناس.']];
  var mode='r',cur='limb';
  function region(id){return R.filter(function(r){return r.id===id})[0]}
  function horm(id){return H.filter(function(h){return h.id===id})[0]}
  function labVal(k){try{var r=(window.__labsResult?window.__labsResult():[]).filter(function(x){return x.k===k})[0];return r}catch(e){return null}}
  function render(){
    var sec=document.getElementById('brain');if(!sec)return;
    if(!document.getElementById('bmcss')){var st=document.createElement('style');st.id='bmcss';st.textContent=css;document.head.appendChild(st);}
    var lit=mode==='h'?[horm(cur).r]:[cur];
    var hs=R.map(function(r){return '<button type="button" class="bmhs'+(mode==='r'&&r.id===cur?' on':'')+(mode==='h'&&lit.indexOf(r.id)>=0?' lit':'')+'" data-r="'+r.id+'" style="left:'+r.x+'%;top:'+r.y+'%" aria-label="'+esc(r.n)+'"><i></i><b>'+esc(r.n)+'</b></button>'}).join('');
    var card;
    if(mode==='r'){var r=region(cur);
      card='<div class="bmcard"><h3>'+esc(r.n)+'</h3><p>'+esc(r.f)+'</p><p class="w">'+esc(r.w)+'</p>'+(r.ln?'<div class="bmrow"><b>عدسة د. ليمبكي</b><span>'+esc(r.ln)+'</span></div>':'')+(r.h.length?'<div class="t">هرمونات ونواقل مرتبطة فيه:</div><div class="bmchips">'+r.h.map(function(id){return '<button type="button" data-h="'+id+'">'+esc(horm(id).n)+'</button>'}).join('')+'</div>':'')+'</div>';}
    else{var h=horm(cur),rg=region(h.r),lv=h.lab?labVal(h.lab):null;
      card='<div class="bmcard"><h3>'+esc(h.n)+'</h3><div class="t">'+esc(h.t)+'</div><p>'+esc(h.m)+'</p>'+
        (/^(sero|dopa)$/.test(h.id)?'<div class="bmrow"><b>أعراض عامة غير نوعية</b><span>'+esc(h.lo)+'</span></div><div class="bmrow"><b>تنبيه</b><span>هالأعراض لها أسباب كثيرة، وما تثبت نقص '+esc(h.n)+'. وهو ما ينقاس بتحليل دم عادي.</span></div>':'<div class="bmrow"><b>قد يرتبط ارتفاعه بـ</b><span>'+esc(h.hi)+'</span></div><div class="bmrow"><b>قد يرتبط نقصه بـ</b><span>'+esc(h.lo)+'</span></div>')+
        '<div class="bmrow"><b>المنطقة المرتبطة في الدماغ</b><span>'+esc(rg.n)+'</span></div>'+(h.note?'<div class="bmrow"><b>ملاحظة</b><span>'+esc(h.note)+'</span></div>':'')+
        (h.lab?(lv?'<div class="bmrow"><b>تحليلك</b><span>'+esc(lv.n)+': '+esc(lv.v)+' '+esc(lv.u||'')+'</span></div>':'<span class="bmlab" data-lab="1">ينقاس في التحاليل. ارفع تحاليلك وشوف رقمك</span>'):'')+'</div>';}
    sec.innerHTML='<div class="bm"><div><div class="bmk">BRAIN & HORMONES</div><h2 class="bmh">دماغك <span>وهرموناتك</span></h2><p class="bmsub">اضغط على أي منطقة في الدماغ تعرف وش تسوي، أو اختار هرمون تشوف وين يتصنع ووش ممكن يرتبط بارتفاعه أو نقصه.</p></div>'+
      '<div class="bmgrid"><div class="bmstage"><img src="brain-holo2.webp" alt="الدماغ">'+hs+'</div><div style="display:grid;gap:14px">'+card+
      '<div><div class="bmk" style="text-align:right;margin-bottom:8px">الهرمونات</div><div class="bmchips">'+H.map(function(h){return '<button type="button" data-h="'+h.id+'" class="'+(mode==='h'&&h.id===cur?'on':'')+'">'+esc(h.n)+'</button>'}).join('')+'</div></div>'+
      '<div class="bmcard"><h3>رحلة الاستسلام</h3><div class="t">حسب د. آنا ليمبكي (طبيبة نفسية في ستانفورد) في كتابها «الاستسلام الجذري» ٢٠٢٦. اضغط مرحلة تشوف منطقتها في الدماغ.</div>'+SG.map(function(g,i){return '<div class="bmrow" data-r="'+g[2]+'" style="cursor:pointer"><b>'+g[0]+' '+(i+1)+'. '+esc(g[1])+'</b><span>'+esc(g[3])+'</span></div>'}).join('')+'<div class="bmrow"><b>🧭 أدوات عملية</b><span>صيام عن الشي اللي أدمنته فترة عشان يرجع ميزان الدوبامين، وسوِّ الخطوة الصحيحة الجاية بس بدل ما تحاول تتحكم بكل شي، والدعاء والتسليم (عندنا: «وأفوّض أمري إلى الله»)، والقرب من الناس.</span></div></div>'+'<div class="bmfoot">معلومات توعوية عامة، مو تشخيص. هذي ارتباطات محتملة، والأعراض لها أسباب كثيرة وما تثبت نقص أو زيادة أي هرمون. أغلب النواقل العصبية مثل الدوبامين والسيروتونين ما تنقاس بتحليل دم عادي، وطبيبك هو اللي يربط الأعراض بحالتك.</div></div></div></div>';
    sec.querySelectorAll('[data-r]').forEach(function(b){b.addEventListener('click',function(){mode='r';cur=b.getAttribute('data-r');render();})});
    sec.querySelectorAll('[data-h]').forEach(function(b){b.addEventListener('click',function(){mode='h';cur=b.getAttribute('data-h');render();})});
    var lb=sec.querySelector('[data-lab]');if(lb)lb.addEventListener('click',function(){var t=document.querySelector('.tabs button[data-t="labs"]');if(t)t.click();scrollTo({top:0,behavior:'smooth'})});
  }
  function go(){render();addEventListener('bclabs',render);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
