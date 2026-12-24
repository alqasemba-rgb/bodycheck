/* Lab body map: your lab results light up the organs they belong to.
   Reads window.__labsResult() from labs.js; shows a labelled example until labs are entered. */
(function(){
  var S=[
    {id:'brain',n:'الدماغ والأعصاب',x:50,y:12.5,k:['b12','folate','o3i','hcy'],d:'فيتامين B12 والفوليك والأوميغا 3 تغذي الأعصاب والذاكرة والمزاج. الهوموسيستين العالي يتعب الأعصاب والشرايين مع الوقت.'},
    {id:'thyroid',n:'الغدة الدرقية',x:50,y:21.5,k:['tsh','ft4','ft3','tpo'],d:'الغدة الدرقية تضبط سرعة حرق الطاقة. لما تكسل تحس بتعب وبرد وزيادة وزن، ولما تنشط زيادة يجيك خفقان وتوتر ونزول وزن.'},
    {id:'heart',n:'القلب والشرايين',x:52.5,y:29,k:['ldl','hdl','tg','tc','tghdl','crp'],d:'الدهون في الدم وعلامة الالتهاب CRP تعطي صورة عن صحة الشرايين والقلب على المدى البعيد.'},
    {id:'blood',n:'الدم والحديد',x:72,y:45,k:['hb','hct','mcv','wbc','plt','ferritin','iron','tsat','tibc','esr'],d:'كريات الدم الحمراء تحمل الأكسجين، والحديد يصنعها، والبيضاء تحميك من الالتهابات. نقص الحديد من أشهر أسباب التعب.'},
    {id:'liver',n:'الكبد',x:45,y:33.5,k:['alt','ast'],d:'إنزيمات الكبد ترتفع لما الكبد يتضايق: دهون على الكبد، أدوية، كحول، أو التهاب.'},
    {id:'sugar',n:'السكر والبنكرياس',x:55,y:35,k:['glu','hba1c','ins','homa'],d:'البنكرياس يفرز الإنسولين اللي يدخّل السكر للخلايا. السكر التراكمي يعطي متوسط ٣ شهور، والإنسولين العالي علامة مبكرة لمقاومة الإنسولين.'},
    {id:'kidney',n:'الكلى والأملاح',x:58,y:39,k:['cr','egfr','ua','k','na'],d:'الكلى تصفي الدم وتضبط الأملاح والماء. الكرياتينين ومعدل الترشيح يقيسون قوة الفلترة.'},
    {id:'horm',n:'الهرمونات والطاقة',x:50,y:48.5,k:['cort','dhea','tt','ftt','e2','shbg'],d:'الكورتيزول هرمون التوتر، والتستوستيرون والإستروجين يأثرون على الطاقة والعضلات والمزاج والرغبة.'},
    {id:'bone',n:'العظام والمعادن',x:44,y:70,k:['vitd','ca','mg'],d:'فيتامين د والكالسيوم والمغنيسيوم للعظام والعضلات والنوم والمناعة. نقص فيتامين د منتشر جداً عندنا.'}
  ];
  var DEMO=[{k:'vitd',n:'فيتامين د',v:18,u:'ng/mL',st:'low'},{k:'ferritin',n:'مخزون الحديد (فيريتين)',v:22,u:'ng/mL',st:'norm'},{k:'hb',n:'الهيموغلوبين',v:13.9,u:'g/dL',st:'norm'},{k:'ldl',n:'الكوليسترول الضار LDL',v:142,u:'mg/dL',st:'high'},{k:'hdl',n:'الكوليسترول النافع HDL',v:48,u:'mg/dL',st:'norm'},{k:'tg',n:'الدهون الثلاثية',v:120,u:'mg/dL',st:'norm'},{k:'hba1c',n:'السكر التراكمي',v:5.8,u:'%',st:'high'},{k:'glu',n:'سكر صائم',v:96,u:'mg/dL',st:'norm'},{k:'tsh',n:'TSH الغدة الدرقية',v:2.1,u:'mIU/L',st:'norm'},{k:'alt',n:'إنزيم الكبد ALT',v:31,u:'U/L',st:'norm'},{k:'cr',n:'الكرياتينين',v:0.9,u:'mg/dL',st:'norm'},{k:'egfr',n:'معدل ترشيح الكلى',v:104,u:'mL/min',st:'norm'},{k:'b12',n:'فيتامين B12',v:410,u:'pg/mL',st:'norm'}];
  var STN={low:'منخفض',high:'مرتفع',norm:'ضمن المرجع',na:'بدون مرجع',unit:'راجع الوحدة'};
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function fmt(v){return typeof v==='number'?(Math.round(v*100)/100).toString():esc(v)}
  function data(){var r=[];try{r=window.__labsResult?window.__labsResult():[]}catch(e){}return r&&r.length?{rows:r,demo:false}:{rows:DEMO,demo:true}}
  function sysState(s,rows){var m=rows.filter(function(r){return s.k.indexOf(r.k)>=0});
    if(!m.length)return{st:'none',m:m};
    if(m.some(function(r){return r.crit}))return{st:'crit',m:m};
    if(m.some(function(r){return r.st==='low'||r.st==='high'}))return{st:'off',m:m};
    return{st:'ok',m:m};}
  var css='.lv{grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:22px;background:radial-gradient(ellipse at 30% 40%,#1f3d36,#132823 70%);border:1px solid rgba(200,169,106,.25);border-radius:14px;padding:22px;color:#FAF6EE;position:relative;overflow:hidden}'+
  '.lvstage{position:relative;aspect-ratio:900/1612;max-height:720px;margin:0 auto;width:100%;max-width:400px}'+
  '.lvstage img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;filter:saturate(.9) brightness(.95);-webkit-mask-image:linear-gradient(90deg,transparent,#000 20%,#000 80%,transparent),linear-gradient(transparent,#000 6%,#000 94%,transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent,#000 20%,#000 80%,transparent),linear-gradient(transparent,#000 6%,#000 94%,transparent);mask-composite:intersect}'+
  '.lvscan{position:absolute;left:8%;right:8%;height:18%;top:-18%;background:linear-gradient(transparent,rgba(160,230,210,.10),transparent);animation:lvscan 7s linear infinite;pointer-events:none}'+
  '@keyframes lvscan{to{top:100%}}'+
  '.lvhs{position:absolute;transform:translate(-50%,-50%);width:46px;height:46px;border:0;padding:0;background:none!important;cursor:pointer;min-height:0!important;border-radius:50%}'+
  '.lvhs::before{content:"";position:absolute;inset:-22px;border-radius:50%;background:radial-gradient(circle,var(--c) 0,transparent 65%);opacity:.38;mix-blend-mode:screen;animation:lvglow 3.2s ease-in-out infinite}'+
  '.lvhs::after{content:"";position:absolute;left:50%;top:50%;width:11px;height:11px;margin:-5.5px;border-radius:50%;background:var(--c);box-shadow:0 0 0 3px rgba(0,0,0,.25),0 0 14px var(--c)}'+
  '.lvhs i{position:absolute;left:50%;top:50%;width:11px;height:11px;margin:-5.5px;border-radius:50%;border:1.5px solid var(--c);animation:lvring 2.6s ease-out infinite}'+
  '.lvhs[data-st=ok]{--c:#7fd8b0}.lvhs[data-st=off]{--c:#f0b85a}.lvhs[data-st=crit]{--c:#ff6b6b}.lvhs[data-st=none]{--c:#8aa39b}'+
  '.lvhs[data-st=none]::before{opacity:.12}.lvhs[data-st=none] i{display:none}'+
  '.lvhs.on::after{box-shadow:0 0 0 3px rgba(250,246,238,.85),0 0 18px var(--c)}'+
  '@keyframes lvglow{50%{opacity:.6;transform:scale(1.12)}}@keyframes lvring{0%{transform:scale(1);opacity:.9}100%{transform:scale(3.4);opacity:0}}'+
  '.lvhs b{position:absolute;white-space:nowrap;font:600 12.5px "IBM Plex Sans Arabic",sans-serif;color:#FAF6EE;background:rgba(19,40,35,.82);border:1px solid rgba(200,169,106,.35);padding:2px 8px;border-radius:20px;top:50%;transform:translateY(-50%);pointer-events:none}'+
  '.lvhs[data-side=r] b{right:34px}.lvhs[data-side=l] b{left:34px}'+
  '.lvside{display:grid;align-content:start;gap:14px}'+
  '.lvk{font:500 11px Manrope,sans-serif;letter-spacing:.28em;color:#C8A96A;direction:ltr;text-align:right}'+
  '.lvh{font:700 30px/1.15 Amiri,serif;margin:0}.lvh span{color:#C8A96A}'+
  '.lvsum{display:flex;gap:8px;flex-wrap:wrap}.lvsum span{border:1px solid rgba(200,169,106,.3);border-radius:20px;padding:4px 12px;font-size:13.5px}.lvsum i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-inline-end:6px;vertical-align:middle}'+
  '.lvdemo{font-size:16px;line-height:1.6;color:#fbe9c0;background:rgba(200,169,106,.18);border:2px dashed rgba(240,184,90,.8);border-radius:12px;padding:10px 14px}.lvdemo b{color:#ffd27a}.lvwm{position:absolute;inset:0;display:grid;place-items:center;font:800 72px/1 sans-serif;color:rgba(255,255,255,.16);transform:rotate(-18deg);pointer-events:none;letter-spacing:.08em}.lv.demo .lvsum,.lv.demo .lvcard{opacity:.72}'+
  '.lvcard{background:rgba(255,255,255,.035);border:1px solid rgba(200,169,106,.22);border-radius:12px;padding:16px 18px}'+
  '.lvcard h3{margin:0 0 6px;font:700 22px Amiri,serif;display:flex;align-items:center;gap:10px}.lvcard h3 i{width:10px;height:10px;border-radius:50%;background:var(--c);box-shadow:0 0 10px var(--c)}'+
  '.lvcard p{margin:0 0 10px;color:#d9dfda;font-size:14.5px;line-height:1.8}'+
  '.lvrow{display:grid;grid-template-columns:1fr auto auto;gap:10px;align-items:center;padding:8px 0;border-top:1px solid rgba(250,246,238,.08);font-size:14.5px}'+
  '.lvrow em{font-style:normal;direction:ltr;color:#FAF6EE}.lvrow small{color:#9fb1aa}'+
  '.lvchip{font-size:12.5px;border-radius:20px;padding:2px 10px;background:rgba(127,216,176,.14);color:#9fe6c4}.lvchip.low,.lvchip.high{background:rgba(240,184,90,.16);color:#f3c97c}.lvchip.crit{background:rgba(255,107,107,.18);color:#ff9d9d}'+
  '.lvnone{color:#9fb1aa;font-size:14px}.lvfoot{font-size:12.5px;color:#9fb1aa}'+
  '.lvlist{display:flex;flex-wrap:wrap;gap:6px}.lvlist button{min-height:34px!important;padding:4px 12px!important;border-radius:20px!important;font-size:13px!important;background:transparent!important;border:1px solid rgba(250,246,238,.18)!important;color:#FAF6EE!important;font-weight:400!important}.lvlist button.on{border-color:#C8A96A!important;color:#e9dcb8!important}.lvlist button i{width:7px;height:7px;border-radius:50%;background:var(--c);display:inline-block}'+
  '@media(max-width:820px){.lv{grid-template-columns:1fr;padding:16px}.lvstage{max-width:340px}.lvhs b{display:none}.lvh{font-size:26px}}'+
  '@media (prefers-reduced-motion:reduce){.lvscan,.lvhs::before,.lvhs i{animation:none}}';
  var cur=null;
  function render(){
    var sec=document.getElementById('labs');if(!sec)return;
    var box=sec.querySelector('.lv');
    if(!box){if(!document.getElementById('lvcss')){var st=document.createElement('style');st.id='lvcss';st.textContent=css;document.head.appendChild(st);}
      box=document.createElement('div');box.className='lv';sec.insertBefore(box,sec.firstChild);}
    var D=data(),rows=D.rows,states={};if(window.__lvDemo!==D.demo){window.__lvDemo=D.demo;cur=null;}S.forEach(function(s){states[s.id]=sysState(s,rows)});
    var c={ok:0,off:0,crit:0,none:0};S.forEach(function(s){c[states[s.id].st]++});
    if(!cur){var first=S.filter(function(s){return states[s.id].st==='crit'||states[s.id].st==='off'})[0];cur=(first||S[2]).id;}
    var hs=S.map(function(s){return '<button type="button" class="lvhs'+(s.id===cur?' on':'')+'" data-s="'+s.id+'" data-st="'+states[s.id].st+'" data-side="'+(s.x<50?'r':'l')+'" style="left:'+s.x+'%;top:'+s.y+'%" aria-label="'+esc(s.n)+'"><i></i><b>'+esc(s.n)+'</b></button>'}).join('');
    var s=S.filter(function(x){return x.id===cur})[0],ss=states[cur];
    var col={ok:'#7fd8b0',off:'#f0b85a',crit:'#ff6b6b',none:'#8aa39b'};
    var list=ss.m.length?ss.m.map(function(r){var cl=r.crit?'crit':r.st;return '<div class="lvrow"><span>'+esc(r.n)+'</span><em>'+fmt(r.v)+' <small>'+esc(r.u||'')+'</small></em><span class="lvchip '+cl+'">'+(r.crit?'عاجل':(STN[r.st]||''))+'</span></div>'}).join(''):'<div class="lvnone">ما فيه تحاليل لهالجهاز في ورقتك.</div>';
    box.classList.toggle('demo',!!D.demo);box.innerHTML='<div class="lvstage"><img src="body-holo2.webp" alt="جسم الإنسان"><div class="lvscan"></div>'+hs+(D.demo?'<div class="lvwm">مثال</div>':'')+'</div>'+
      '<div class="lvside"><div class="lvk">LAB BODY MAP</div><h2 class="lvh">جسمك <span>من تحاليلك</span></h2>'+
      (D.demo?'<div class="lvdemo"><b>مثال توضيحي، مو نتايجك.</b> ارفع تحاليلك تحت، وتنور أعضاءك بأرقامك أنت.</div>':'')+
      '<div class="lvsum">'+(c.crit?'<span style="border-color:#ff6b6b;color:#ffb3b3"><i style="background:#ff6b6b"></i>عاجل '+c.crit+'</span>':'')+'<span><i style="background:#7fd8b0"></i>ضمن المرجع '+c.ok+'</span><span><i style="background:#f0b85a"></i>يحتاج انتباه '+c.off+'</span><span><i style="background:#8aa39b"></i>ما انفحص '+c.none+'</span></div>'+
      '<div class="lvcard" style="--c:'+col[ss.st]+'"><h3><i></i>'+esc(s.n)+'</h3><p>'+esc(s.d)+'</p>'+list+(ss.st==='ok'?'<div class="lvfoot" style="margin-top:8px">القيم المتوفرة ضمن المرجع. هذا ما يعني إن الجهاز كله سليم، يعني بس إن هالأرقام طبيعية.</div>':'')+(ss.st==='crit'?'<div class="lvfoot" style="margin-top:8px;color:#ffb3b3">فيه رقم خطير هنا: روح الطوارئ اليوم حتى لو ما عندك أعراض.</div>':'')+'</div>'+
      '<div class="lvlist">'+S.map(function(x){return '<button type="button" data-s="'+x.id+'" class="'+(x.id===cur?'on':'')+'" style="--c:'+col[states[x.id].st]+'"><i></i> '+esc(x.n)+'</button>'}).join('')+'</div>'+
      '<div class="lvfoot">قراءة توعوية للأرقام، مو تشخيص. طبيبك يفسر النتائج مع حالتك.</div></div>';
    box.querySelectorAll('[data-s]').forEach(function(b){b.addEventListener('click',function(){cur=b.getAttribute('data-s');render();})});
  }
  function go(){render();addEventListener('bclabs',render);var sec0=document.getElementById('labs');if(sec0&&window.MutationObserver){new MutationObserver(function(){if(!sec0.querySelector('.lv'))render();}).observe(sec0,{childList:true});}var n=0,t=setInterval(function(){var sec=document.getElementById('labs');if(sec&&!sec.querySelector('.lv'))render();if(++n>30)clearInterval(t)},500);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
