/* Health dashboard cards on top of "خريطتي الصحية" + two showcase cards on the front page
   (lab body map, brain & hormones). Deep links: ?labmap=1 and ?brain=1 */
(function(){
  function B(){return window.BCS||{}}
  function ld(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
  function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function open(tab){var g={tongue:'I',eye:'I',face:'I',posture:'I',vitals:'I',pain:'II',emomap:'II',brain:'II'}[tab]||'III';
    var p=document.querySelector('.portal[data-g="'+g+'"]');if(p)p.click();
    setTimeout(function(){var b=document.querySelector('.tabs button[data-t="'+tab+'"]');if(b)b.click();
      var sec=document.getElementById(tab);if(sec){var y=sec.getBoundingClientRect().top+scrollY-20;scrollTo({top:y,behavior:'smooth'})}},250);}
  window.__bcOpen=open;
  function cards(){var b=B(),L=[];
    var labs=b.labs,lr=[];try{lr=window.__labsResult?window.__labsResult():[]}catch(e){}
    var off=lr.filter(function(r){return r.st==='low'||r.st==='high'}).length;
    var vit=b.vitals||(function(){var v=ld('bc_vitals');return Array.isArray(v)&&v.length?v[v.length-1]:null})();
    var mz=b.mizaj||(function(){var m=ld('bc_mizaj');return Array.isArray(m)&&m.length?m[m.length-1]:null})();
    L.push({t:'tongue',n:'اللسان',g:'g1',done:!!(b.tongue&&b.tongue.ks),big:b.tongue&&b.tongue.ks?b.tongue.ks.length:'',u:'علامة',s:'صورة واحدة بضوء النهار'});
    L.push({t:'eye',n:'العين',g:'g2',done:!!b.eye,big:'',u:'',s:'صورة قريبة لكل عين'});
    L.push({t:'posture',n:'القوام',g:'g3',done:Array.isArray(b.posture),big:Array.isArray(b.posture)?b.posture.length:'',u:'ملاحظة',s:'صورة من قدام ومن الجنب'});
    L.push({t:'face',n:'الوجه',g:'g9',done:!!b.face,big:'',u:'',s:'صورة أمامية بضوء النهار'});
    L.push({t:'vitals',n:'النبض والتنفس',g:'g4',done:!!(vit&&vit.hr),big:vit&&vit.hr?Math.round(vit.hr):'',u:'نبضة/د',s:'فيديو وجهك ٤٠ ثانية'});
    L.push({t:'pain',n:'الألم',g:'g5',done:!!(b.pain&&(b.pain.none||(b.pain.regs&&b.pain.regs.length))),big:b.pain&&b.pain.regs&&b.pain.regs.length?b.pain.regs.length:'',u:'منطقة',s:b.pain&&b.pain.none?'ما عندك ألم الحين':'حدد مكان الألم وشدته'});
    L.push({t:'labs',n:'التحاليل',g:'g6',done:!!labs,big:lr.length?lr.length:'',u:lr.length?(lr.some(function(r){return r.crit})?'· فيه رقم عاجل':(off?'· '+off+' تحتاج انتباه':'كلها ضمن المرجع')):'',s:'ارفع ورقة التحاليل'});
    L.push({t:'mizaj',n:'مزاجك',g:'g7',done:!!(mz&&mz.id),big:'',u:'',s:'٤ مدارس طب في دقيقتين'});
    L.push({t:'brain',n:'الدماغ والهرمونات',g:'g8',done:false,info:true,big:'',u:'',s:'اكتشف وش يسوي كل هرمون'});
    /* count a section as done only when its result is really on the page, the same rule the report order uses */
    if(window.__bcDoneIds){var D=window.__bcDoneIds(),MP={tongue:'tr',eye:'er',face:'fr',posture:'pr',vitals:'vres',pain:'pres',labs:'lbres',mizaj:'mzres'};L.forEach(function(c){if(MP[c.t])c.done=!!D[MP[c.t]]})}
    return L;}
  var css='.hosholo .hoshot .dot{fill:#f6d98f;fill-opacity:1;stroke:#132823;stroke-width:1.5}.hosholo .hoshot .ring{fill:rgba(240,196,106,.10);stroke:#f0c46a;stroke-opacity:.8;stroke-width:1.4}.hosholo .hoshot.has .dot{fill:#7fd8b0}.hosholo .hoshot.has .ring{stroke:#7fd8b0}.hosbwrap{background:radial-gradient(circle at 50% 40%,#21443b,#0f1d1a)}.hdash{grid-column:1/-1;display:grid;gap:12px;margin:0 0 18px}.hdash h3{margin:0;font:700 24px Amiri,serif;color:#FAF6EE}.hdash h3 span{color:#C8A96A}'+
   '.hdrow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}'+
   '.hdc{position:relative;overflow:hidden;border-radius:16px!important;padding:16px!important;min-height:128px!important;display:grid!important;align-content:space-between;justify-items:start;gap:8px;color:#FAF6EE!important;cursor:pointer;border:1px solid rgba(255,255,255,.08)!important;text-align:right;font:inherit;font-weight:400!important;background:#1f3832;transition:transform .2s;box-shadow:0 10px 30px rgba(0,0,0,.25)}.hdc *{color:inherit}.hdc .n,.hdc .go{color:#FAF6EE!important}'+
   '.hdc:hover{transform:translateY(-2px)}'+
   '.hdc::after{content:"";position:absolute;inset:auto -30% -60% auto;width:140%;height:120%;background:radial-gradient(circle at 70% 30%,rgba(255,255,255,.16),transparent 55%);pointer-events:none}'+
   '.hdc.g1{background:linear-gradient(150deg,#7a2a46,#3d1a2a 70%)!important}.hdc.g2{background:linear-gradient(150deg,#2b5f6e,#173540 70%)!important}.hdc.g9{background:linear-gradient(150deg,#6e4b2b,#2e2114 70%)!important}.hdc.g3{background:linear-gradient(150deg,#8a5a2b,#3d2816 70%)!important}.hdc.g4{background:linear-gradient(150deg,#8e2f3a,#3b1519 70%)!important}'+
   '.hdc.g5{background:linear-gradient(150deg,#5b3d7a,#271a38 70%)!important}.hdc.g6{background:linear-gradient(150deg,#2f6b55,#163428 70%)!important}.hdc.g7{background:linear-gradient(150deg,#9c7a3c,#3f3118 70%)!important}.hdc.g8{background:linear-gradient(150deg,#34507e,#18243b 70%)!important}'+
   '.hdc .n{font:700 17px "IBM Plex Sans Arabic",sans-serif;padding-inline-end:34px}.hdc .s{font-size:13px;color:rgba(250,246,238,.75)}'+
   '.hdc .big{font:600 34px/1 "Bodoni Moda",serif;direction:ltr;text-align:right}.hdc .big small{font:500 12.5px "IBM Plex Sans Arabic",sans-serif;color:rgba(250,246,238,.8);margin-inline-start:6px;unicode-bidi:plaintext}'+
   '.hdc .st{position:absolute;top:14px;inset-inline-end:14px;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:13px;border:1.5px solid rgba(250,246,238,.5)}.hdc.done .st{background:#FAF6EE;color:#1d352f;border-color:#FAF6EE}'+
   '.hdc .go{font-size:13px;color:#FAF6EE;opacity:.9}.hdprog{height:6px;border-radius:6px;background:rgba(250,246,238,.12);overflow:hidden}.hdprog i{display:block;height:100%;background:linear-gradient(90deg,#C8A96A,#f3dca0);border-radius:6px}'+
   '.hdtop{display:flex;justify-content:space-between;align-items:end;gap:12px;flex-wrap:wrap}.hdtop .p{font-size:14px;color:#d9dfda}'+
   '@media(max-width:820px){.hdrow{grid-template-columns:repeat(2,minmax(0,1fr))}.hdc{min-height:118px;padding:14px}.hdc .big{font-size:28px}}'+
   /* showcase on the front */
   '.vshow{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:26px 0 6px}'+
   '.vsc{position:relative;overflow:hidden;border-radius:14px!important;border:1px solid rgba(200,169,106,.28)!important;min-height:220px!important;display:grid!important;grid-template-columns:1fr 44%;align-items:center;background:radial-gradient(ellipse at 20% 50%,#21443b,#132823 70%)!important;cursor:pointer;text-align:right;color:#FAF6EE!important;padding:0!important;font:inherit;font-weight:400!important;width:100%}.vsc h3,.vsc .tx{color:#FAF6EE!important}'+
   '.vsc .tx{padding:20px 22px;display:grid;gap:8px;z-index:1}.vsc .k{font:500 10.5px Manrope,sans-serif;letter-spacing:.26em;color:#C8A96A;direction:ltr;text-align:right}'+
   '.vsc h3{margin:0;font:700 26px/1.15 Amiri,serif}.vsc h3 span{color:#C8A96A}.vsc p{margin:0;font-size:14px;color:#d9dfda;line-height:1.7}'+
   '.vsc .b{justify-self:start;margin-top:4px;border:1px solid rgba(200,169,106,.6);border-radius:20px;padding:6px 14px;font-size:13.5px;color:#f3e3b8}'+
   '.vsc .im{height:100%;min-height:220px;background-size:cover;background-position:center;-webkit-mask-image:linear-gradient(270deg,#000 55%,transparent);mask-image:linear-gradient(270deg,#000 55%,transparent)}'+
   '.vsc.body .im{background-image:url(body-holo2.webp);background-size:auto 165%;background-position:50% 12%}.vsc.brain .im{background-image:url(brain-holo2.webp)}.vsc.kitch{grid-column:1/-1;min-height:150px!important;background:radial-gradient(ellipse at 80% 50%,#3a3320,#132823 70%)!important}.vsc.kitch .im{background:radial-gradient(circle at 60% 50%,rgba(200,169,106,.35),transparent 60%)}'+
   '.vsc .new{position:absolute;z-index:2;top:12px;left:12px;font-size:11.5px;background:#C8A96A;color:#1d352f;border-radius:20px;padding:2px 10px;font-weight:700}'+
   '.bmore{margin:40px 0 0;display:grid;gap:12px}.bmore h3{margin:0;font:700 24px Amiri,serif;color:#FAF6EE}'+'@media(max-width:820px){.vshow{grid-template-columns:1fr 1fr;gap:10px;margin:18px 0 4px}.vsc{min-height:150px!important;grid-template-columns:1fr}.vsc .im{position:absolute;inset:0;min-height:0;opacity:.45;-webkit-mask-image:linear-gradient(0deg,transparent,#000 70%);mask-image:linear-gradient(0deg,transparent,#000 70%)}.vsc .tx{padding:12px 12px 14px;align-self:end}.vsc h3{font-size:19px}.vsc p{display:none}.vsc .k{font-size:9px;letter-spacing:.18em}.vsc .b{font-size:12.5px;padding:4px 10px}}';
  function addCss(){if(!document.getElementById('hdcss')){var s=document.createElement('style');s.id='hdcss';s.textContent=css;document.head.appendChild(s);}}
  function dash(){var sec=document.getElementById('hos');if(!sec||!sec.children.length)return;addCss();
    var L=cards(),done=L.filter(function(c){return c.done}).length,tot=L.filter(function(c){return !c.info}).length;
    var h='<div class="hdtop"><h3>لوحتك <span>الصحية</span></h3><span class="p">خلصت '+done+' من '+tot+' فحوصات'+(ld('bc_motion')?' · ونتيجة حركة محفوظة':'')+'</span></div><div class="hdprog"><i style="width:'+Math.round(done/tot*100)+'%"></i></div><div class="hdrow">'+
      L.map(function(c){return '<button type="button" class="hdc '+c.g+(c.done?' done':'')+'" data-go="'+c.t+'"><span class="st">'+(c.done?'✓':(c.info?'✦':''))+'</span><span class="n">'+esc(c.n)+'</span>'+
        (c.done&&c.big!==''?'<span class="big">'+esc(c.big)+' <small>'+esc(c.u)+'</small></span>':'<span class="s">'+esc(c.s)+'</span>')+
        '<span class="go">'+(c.done?'شوف النتيجة ←':(c.info?'افتح ←':'ابدأ ←'))+'</span></button>'}).join('')+'</div>';
    var box=sec.querySelector('.hdash');
    if(!box){box=document.createElement('div');box.className='hdash';sec.insertBefore(box,sec.firstChild);}
    if(box.innerHTML!==h)box.innerHTML=h;
    box.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){open(b.getAttribute('data-go'))}});}
  function show(){var mini=document.querySelector('.bmini');if(!mini||document.querySelector('.vshow'))return!!mini;addCss();
    var d=document.createElement('div');d.className='vshow';
    d.innerHTML='<button type="button" class="vsc body" data-go="labs"><span class="new">جديد</span><div class="tx"><div class="k">LAB BODY MAP</div><h3>جسمك <span>من تحاليلك</span></h3><p>ارفع ورقة التحاليل، وتنور أعضاءك بأرقامك: الأخضر ضمن المرجع والذهبي يحتاج انتباه.</p><span class="b">افتح الخريطة ←</span></div><div class="im"></div></button>'+
      '<button type="button" class="vsc brain" data-go="brain"><span class="new">جديد</span><div class="tx"><div class="k">BRAIN & HORMONES</div><h3>دماغك <span>وهرموناتك</span></h3><p>وش يسوي كل جزء من الدماغ، ووش يصير إذا ارتفع الكورتيزول أو نقص السيروتونين.</p><span class="b">اكتشف دماغك ←</span></div><div class="im"></div></button>'+
      '<button type="button" class="vsc kitch" data-go="kitchen"><span class="new">جديد</span><div class="tx"><div class="k">KITCHEN PHARMACY</div><h3>صيدلية <span>المطبخ</span></h3><p>مو شرط تشتري فيتامينات: وين تلقى كل فيتامين ومعدن في الأكل، مع وصفات من المطبخ الصيني والكوري والعربي والطب النبوي.</p><span class="b">افتح الصيدلية ←</span></div><div class="im"></div></button>';
    mini.parentNode.insertBefore(d,mini);var mn=document.querySelector('main');if(mn){var wrap=document.createElement('div');wrap.className='bmore';wrap.innerHTML='<h3>اكتشف أكثر</h3>';mn.appendChild(wrap);wrap.appendChild(mini);setTimeout(function(){document.querySelectorAll('.bbtns').forEach(function(b){if(!wrap.contains(b)){var card=b.closest('.bmini>*')||b;if(!wrap.contains(card))wrap.appendChild(card)}})},1500);}
    d.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){open(b.getAttribute('data-go'))}});return true;}
  function go(){var n=0,t=setInterval(function(){var ok=show();dash();if((ok&&document.querySelector('.vshow'))||++n>40)clearInterval(t)},300);
    var hos=document.getElementById('hos');if(hos&&window.MutationObserver){new MutationObserver(function(){if(!hos.querySelector('.hdash'))dash();}).observe(hos,{childList:true});}
    addEventListener('bclabs',dash);document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.tabs button[data-t="hos"],#hosmini button'))setTimeout(dash,150)});
    var q=location.search;if(/[?&]brain=1/.test(q))setTimeout(function(){open('brain')},900);if(/[?&]labmap=1/.test(q))setTimeout(function(){open('labs')},900);if(/[?&]kitchen=1/.test(q))setTimeout(function(){open('kitchen')},900);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
/* pain red flags: warn the moment one is ticked, before any reading */
(function(){
  function upd(){var box=document.getElementById('prf');if(!box)return;var on=[].slice.call(box.querySelectorAll('input:checked')).map(function(i){var l=i.closest('label');return l?l.innerText.trim():''}).filter(Boolean);
    var w=document.getElementById('prfnow');if(!w){w=document.createElement('div');w.id='prfnow';box.parentNode.insertBefore(w,box.nextSibling);}
    w.innerHTML=on.length?'<div class="item flag" style="border-color:#c0392b;background:rgba(192,57,43,.12)"><b>⚠ هالعلامة تحتاج تقييم طبي عاجل، قبل أي قراءة</b><span class="note" style="color:inherit">اخترت: '+on.map(function(t){return t.replace(/[<>&]/g,'')}).join('، ')+'. إذا الحين عندك ألم أو ضغط في الصدر، ضيق نفس، ضعف أو تنميل مفاجئ في جهة، أو صعوبة في الكلام، اتصل بـ 911 أو رقم الطوارئ في بلدك الحين، ولا تكمل الفحص.</span></div>':'';}
  document.addEventListener('change',function(e){if(e.target&&e.target.closest&&e.target.closest('#prf')){upd();try{dispatchEvent(new Event('bclabs'))}catch(x){}}});
})();
/* emotional first steps card inside the emotions map */
(function(){
  var H='<div class="card emosteps" style="grid-column:1/-1"><div class="k" style="font-size:12px;letter-spacing:.12em;color:#C8A96A;font-weight:600">البُعد الشعوري</div><h2 style="margin:4px 0 6px">٥ خطوات لما يجيك شعور قوي</h2>'+
  '<ol style="margin:0;padding-inline-start:20px;line-height:1.9">'+
  '<li><b>سمّ شعورك بدقة.</b> بدل «متضايق» قل مثلاً «محبط من الشغل» أو «خايف إن الموضوع ما ينحل». التسمية الدقيقة تهدّي الشعور.</li>'+
  '<li><b>فرّق بين الإحساس والشعور.</b> الإحساس في الجسم: شد، حرارة، ثقل، خفقان. الشعور هو المعنى: خوف، حزن، غضب. لاحظ الاثنين، ووين مكانه في جسمك على الخريطة فوق.</li>'+
  '<li><b>وش اللي حرّكه؟</b> موقف، كلمة، فكرة، أو ذكرى. اكتبها بجملة وحدة.</li>'+
  '<li><b>وش دورك؟</b> وش الجزء اللي بيدك تسويه اليوم، ووش اللي مو بيدك وتقدر تتركه.</li>'+
  '<li><b>إسعاف أولي وقت الصدمة:</b> تنفّس بطيء والزفير أطول من الشهيق، حس بقدمينك على الأرض، سمّ ٥ أشياء تشوفها حولك، وكلّم أحد تثق فيه.</li></ol>'+
  '<p class="note" style="margin-top:8px">إذا الشعور قوي لدرجة يعطّل يومك أو تفكر تأذي نفسك، تواصل مع مختص أو اتصل بـ 988 (في أمريكا) أو رقم الطوارئ في بلدك.</p></div>';
  function add(){var s=document.getElementById('emomap');if(!s||!s.children.length||s.querySelector('.emosteps'))return;var d=document.createElement('div');d.innerHTML=H;s.appendChild(d.firstChild);}
  var n=0,t=setInterval(function(){add();if(++n>40)clearInterval(t)},500);
  document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.tabs button[data-t="emomap"]'))setTimeout(add,200)});
  var s=document.getElementById('emomap');if(s&&window.MutationObserver)new MutationObserver(function(){if(!s.querySelector('.emosteps'))add()}).observe(s,{childList:true});
})();
/* "no pain right now": lets people without pain continue to the whole picture */
(function(){
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#pnone');if(!b)return;
    var B=(window.BCS=window.BCS||{});B.pain={rf:[],keys:[],regs:[],feels:[],sev:0,dur:null,none:true,res:{}};
    document.querySelectorAll('#prf input').forEach(function(i){i.checked=false});var w=document.getElementById('prfnow');if(w)w.innerHTML='';
    var r=document.getElementById('pres');if(r){r.innerHTML='<div class="item"><b>تمام، سجّلنا إن ما عندك ألم الحين ✓</b><span class="note">تقدر تكمل «خريطة المشاعر» أو تروح لـ«الصورة الكاملة».</span><div class="row" style="margin-top:8px"><button type="button" class="pchip" onclick="window.__bcOpen&&__bcOpen(\'emomap\')">خريطة المشاعر</button><button type="button" class="pchip" onclick="window.__bcOpen&&__bcOpen(\'whole\')">الصورة الكاملة</button></div></div>';r.scrollIntoView({behavior:'smooth',block:'start'})}
    b.classList.add('on');});
})();
/* one safety gate for the whole page: an urgent lab value or a pain red flag pauses exercises and personal tips everywhere */
(function(){
  var GATED=['plan','mizaj','whole','reset','ready','kitchen'];
  function urgent(){var why=[];try{var r=window.__labsResult?window.__labsResult():[];r.filter(function(x){return x.crit}).forEach(function(x){why.push(x.n+' = '+x.v+' '+(x.u||''))})}catch(e){}
    var p=(window.BCS||{}).pain;var live=document.querySelectorAll('#prf input:checked').length;if((p&&Array.isArray(p.rf)&&p.rf.length)||live)why.push('علامة خطر اخترتها في الألم');return why}
  var css='.bcgate{grid-column:1/-1;border:1.5px solid #e06060;background:rgba(192,57,43,.14);border-radius:14px;padding:16px 18px;color:#FAF6EE}.bcgate b{display:block;font-size:18px;margin-bottom:6px;color:#ffb3b3}.bcgate p{margin:0;line-height:1.8}'+
   'section.bc-urgent>*:not(.bcgate){display:none!important}#bcbar{position:sticky;top:0;z-index:50;background:#7a1f1f;color:#fff;padding:10px 14px;font-size:14.5px;line-height:1.6;text-align:center}#bcbar a{color:#fff;text-decoration:underline}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var last='';
  function apply(){var why=urgent(),key=why.join('|');if(key===last)return;last=key;
    var bar=document.getElementById('bcbar');
    if(why.length){if(!bar){bar=document.createElement('div');bar.id='bcbar';document.body.insertBefore(bar,document.body.firstChild)}
      bar.innerHTML='⚠ عندك نتيجة عاجلة ('+why.map(function(t){return String(t).replace(/[<>&]/g,'')}).join('، ')+'). روح الطوارئ اليوم، واتصل برقم الطوارئ في بلدك (911 في أمريكا) إذا عندك ألم صدر أو ضيق نفس أو إغماء. وقّفنا التمارين والتوصيات لين يقيّمك الطبيب.';}
    else if(bar)bar.remove();
    GATED.forEach(function(id){var s=document.getElementById(id);if(!s)return;var g=s.querySelector(':scope>.bcgate');
      if(why.length){s.classList.add('bc-urgent');if(!g){g=document.createElement('div');g.className='bcgate';s.insertBefore(g,s.firstChild)}
        g.innerHTML='<b>⚠ وقّفنا هالقسم مؤقتاً</b><p>عندك نتيجة عاجلة: '+why.map(function(t){return String(t).replace(/[<>&]/g,'')}).join('، ')+'. التمارين والخطط والتوصيات الشخصية تنتظر لين يقيّمك الطبيب. روح الطوارئ اليوم، وإذا عندك ألم صدر أو ضيق نفس أو إغماء اتصل برقم الطوارئ في بلدك الحين (911 في أمريكا).</p>';}
      else{s.classList.remove('bc-urgent');if(g)g.remove()}});}
  setInterval(apply,1000);addEventListener('bclabs',apply);
})();
