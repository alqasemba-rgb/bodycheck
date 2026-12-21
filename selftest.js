/* Body Check device self-test. Loads only with ?selftest in the address. Runs in the visitor's own browser (Safari on iPhone/iPad/Mac, Chrome, etc.),
   checks what the browser supports, opens every tab, checks the layout and runs a few engine checks, then shows a report on screen to screenshot.
   Nothing is uploaded anywhere. */
(function(){
  var ERR=[];window.addEventListener('error',function(e){ERR.push((e.message||'error')+' @'+String(e.filename||'').split('/').pop()+':'+(e.lineno||''))});
  window.addEventListener('unhandledrejection',function(e){ERR.push('promise: '+String(e.reason&&e.reason.message||e.reason).slice(0,120))});
  var T0=Date.now();
  function wasmSimd(){try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]))}catch(e){return false}}
  function webgl2(){try{return !!document.createElement('canvas').getContext('webgl2')}catch(e){return false}}
  function cssSup(q){try{return CSS.supports(q)}catch(e){return false}}
  function feat(){var F=[];function f(n,ok,need){F.push([n,!!ok,need])}
    f('WebAssembly (الذكاء الاصطناعي)',typeof WebAssembly==='object',1);f('WebAssembly SIMD (سرعة النماذج)',wasmSimd(),0);f('WebGL2',webgl2(),0);
    f('createImageBitmap (قراءة الصور)',typeof createImageBitmap==='function',1);f('OffscreenCanvas',typeof OffscreenCanvas==='function',0);
    f('الكاميرا (getUserMedia)',!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia),1);f('Service Worker (العمل بدون نت)','serviceWorker' in navigator,0);
    var ls=false;try{localStorage.setItem('__st','1');ls=localStorage.getItem('__st')==='1';localStorage.removeItem('__st')}catch(e){}f('الحفظ على الجهاز (localStorage)',ls,1);
    f('crypto.subtle',!!(window.crypto&&crypto.subtle),0);f('DecompressionStream',typeof DecompressionStream==='function',0);f('structuredClone',typeof structuredClone==='function',0);
    var lb=false;try{lb=new RegExp('(?<=a)b').test('ab')}catch(e){}f('RegExp lookbehind',lb,0);
    f('CSS :has()',cssSup('selector(:has(*))'),0);f('CSS 100dvh',cssSup('height:100dvh'),0);f('Intl عربي',(function(){try{return new Intl.NumberFormat('ar').format(5).length>0}catch(e){return false}})(),0);
    return F}
  function info(){var n=navigator;return {ua:n.userAgent,w:innerWidth,h:innerHeight,dpr:devicePixelRatio,cores:n.hardwareConcurrency||'?',mem:n.deviceMemory||'?',net:(n.connection&&n.connection.effectiveType)||'?',touch:('ontouchstart' in window)||n.maxTouchPoints>0}}
  var TABS=['tongue','eye','posture','face','vitals','pain','emomap','brain','prod','kitchen','mizaj','labs','whole','reset','plan','ready'];
  var NAME={tongue:'اللسان',eye:'العين',posture:'القوام',face:'الوجه',vitals:'النبض',pain:'الألم والمشاعر',emomap:'خريطة المشاعر',brain:'الدماغ',prod:'فحص المنتج',kitchen:'صيدلية المطبخ',mizaj:'المزاج',labs:'التحاليل',whole:'الصورة الكاملة',reset:'إعادة الضبط',plan:'برنامجي',ready:'الجاهزية'};
  function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
  async function tabs(){var R=[];var W=innerWidth;for(var i=0;i<TABS.length;i++){var t=TABS[i],b=document.querySelector('.tabs button[data-t="'+t+'"]'),e0=ERR.length;if(!b){R.push([t,'مفقود',0]);continue}
      try{b.click()}catch(e){ERR.push(t+': '+e.message)}await sleep(450);var sec=document.getElementById(t),over=document.documentElement.scrollWidth-W,wide=0,small=0;
      if(sec){var els=sec.querySelectorAll('*');for(var j=0;j<els.length&&j<4000;j++){var r=els[j].getBoundingClientRect();if(r.width&&r.right>W+2){var p=els[j].parentElement,clip=false;while(p&&p!==document.body){var o=getComputedStyle(p).overflowX;if(o==='auto'||o==='scroll'||o==='hidden'){clip=true;break}p=p.parentElement}if(!clip)wide++}}
        var bt=sec.querySelectorAll('button,input,select,summary,label');for(var k=0;k<bt.length;k++){var q=bt[k].getBoundingClientRect();if(q.width&&q.height&&(q.height<36||q.width<36))small++}}
      var txt=sec?sec.innerText.trim().length:0;R.push([t,(over>2||wide?'يطلع برا الشاشة':'')+(txt<20?' فاضي':'')+(ERR.length>e0?' خطأ':''),small])}
    var first=document.querySelector('.tabs button[data-t="tongue"]');if(first)first.click();return R}
  function engine(){var E=[];function e(n,fn){try{var ok=fn();E.push([n,ok===true,ok===true?'':String(ok)])}catch(x){E.push([n,false,x.message])}}
    e('التحاليل: قراءة سطر',function(){var L=window.__labsTest;if(!L)return 'غير محمّل';var r=L.parseText('Vitamin D 18 ng/mL\nFerritin 12 ng/mL');return (r&&r.length>=2)||('rows '+(r&&r.length))});
    e('التحاليل: رقم خطير يروح للطوارئ',function(){var L=window.__labsTest;if(!L)return 'غير محمّل';var s=L.status('k',{k:'k',v:2.5,u:'mmol/L',lo:null,hi:null});return !!s.crit||'crit=false'});
    e('المزاج: تصنيف',function(){var M=window.__QAH&&window.__QAH.mz;if(!M)return 'غير محمّل';var C=M.classify({H:4,W:-3});return C.un==='صفراوي'||C.un});
    e('الصورة الكاملة: نمط كامل يطلع',function(){var W=window.__whole;if(!W)return 'غير محمّل';var p=W.evalPat({T:{},E:{},F:{},S:{}})[0].p,o={T:{},E:{},F:{},S:{}};['T','E','F','S'].forEach(function(f){Object.keys(p[f]).forEach(function(k){o[f][k]={r:f==='S'?1:.7,n:k}})});var r=W.evalPat(o);return r.some(function(x){return x.shown&&x.p.id===p.id})});
    e('الصورة الكاملة: نمط ناقص ما يعطّل',function(){var W=window.__whole;if(!W)return 'غير محمّل';var ps=W.evalPat({T:{},E:{},F:{},S:{}}).map(function(r){return r.p});for(var i=0;i<ps.length;i++){var p=ps[i],o={T:{},E:{},F:{},S:{}},j=0;['T','E','F','S'].forEach(function(f){Object.keys(p[f]).forEach(function(k){if(j++%2===0)o[f][k]={r:f==='S'?1:.6,n:k}})});W.evalPat(o)}return true});
    e('الصورة الكاملة: بدون علامات = بدون نمط',function(){var W=window.__whole;if(!W)return 'غير محمّل';return W.evalPat({T:{},E:{},F:{},S:{}}).filter(function(r){return r.shown}).length===0});
    e('النبض: قياس إشارة اصطناعية',function(){var V=window.__vitalsAnalyse;if(!V)return 'غير محمّل';var fr=[],ph=0;for(var i=0;i<1200;i++){var t=i/30;ph+=2*Math.PI*1.2/30;var p=Math.sin(ph),r=.6*Math.sin(2*Math.PI*.25*t);fr.push({t:t,rgb:[165+.45*p+r,118+p+r,98+.2*p+r],mv:.3})}var a=V(fr);return Math.abs(a.hr-72)<=3||('hr '+Math.round(a.hr))});
    e('القوام: صورة أمامية',function(){var B=window.__BC;if(!B)return 'غير محمّل';var d={set strokeStyle(v){},set lineWidth(v){},beginPath:function(){},moveTo:function(){},lineTo:function(){},stroke:function(){}};var r=B.rules({nose:[240,92],leye:[253,80],reye:[227,80],lear:[270,85],rear:[210,85],lsh:[320,160],rsh:[160,160],lhip:[280,360],rhip:[200,360],lkn:[278,500],rkn:[202,500],lan:[275,640],ran:[205,640]},700,'front',d,2);return (r.ok&&r.F.length===0)||JSON.stringify(r.F||r.why)});
    return E}
  async function modelTest(btn,out){btn.disabled=true;out.textContent='ينزّل نموذج القوام (١١ ميغا) ويشغّله…';var t0=performance.now();
    try{var r=await fetch('models/pose.onnx');var b=new Uint8Array(await r.arrayBuffer());var t1=performance.now();if(!window.ort)throw new Error('ort غير محمّل');var s=await ort.InferenceSession.create(b);var t2=performance.now();
      out.textContent='✅ النموذج اشتغل: تنزيل '+Math.round((t1-t0)/100)/10+' ث، تشغيل '+Math.round((t2-t1)/100)/10+' ث'+(performance.memory?' · الذاكرة '+Math.round(performance.memory.usedJSHeapSize/1048576)+' ميغا':'');try{s.release&&s.release()}catch(e){}}
    catch(e){out.textContent='❌ النموذج ما اشتغل: '+e.message}btn.disabled=false}
  async function run(){await sleep(1800);var F=feat(),I=info(),R=await tabs(),E=engine(),dt=((Date.now()-T0)/1000).toFixed(1);
    var bad=F.filter(function(x){return x[2]&&!x[1]}).length+R.filter(function(x){return x[1]}).length+E.filter(function(x){return !x[1]}).length+(ERR.length?1:0);
    var ok='<span style="color:#7be3a8">✔</span>',no='<span style="color:#ff8a7a">✘</span>',wn='<span style="color:#f3c97c">!</span>';
    var h='<div style="font:600 20px \'IBM Plex Sans Arabic\',sans-serif;margin-bottom:6px">'+(bad?'⚠️ فيه '+bad+' ملاحظة':'✅ كل شي شغال')+' · فحص الجهاز</div>'+
      '<div style="font-size:12.5px;opacity:.85;direction:ltr;text-align:left">'+I.w+'×'+I.h+' @'+I.dpr+'x · cores '+I.cores+' · mem '+I.mem+'GB · net '+I.net+' · touch '+I.touch+' · '+dt+'s<br>'+I.ua.replace(/</g,'')+'</div>'+
      '<h4 style="margin:10px 0 4px">إمكانيات المتصفح</h4>'+F.map(function(x){return '<div>'+(x[1]?ok:(x[2]?no:wn))+' '+x[0]+'</div>'}).join('')+
      '<h4 style="margin:10px 0 4px">التبويبات</h4>'+R.map(function(x){return '<div>'+(x[1]?no:ok)+' '+NAME[x[0]]+(x[1]?' — '+x[1]:'')+(x[2]?' <span style="opacity:.7">('+x[2]+' زر صغير)</span>':'')+'</div>'}).join('')+
      '<h4 style="margin:10px 0 4px">فحص المحركات</h4>'+E.map(function(x){return '<div>'+(x[1]?ok:no)+' '+x[0]+(x[2]?' — '+x[2]:'')+'</div>'}).join('')+
      '<h4 style="margin:10px 0 4px">أخطاء برمجية</h4>'+(ERR.length?ERR.slice(0,6).map(function(x){return '<div style="direction:ltr;text-align:left;font-size:12px">'+no+' '+String(x).replace(/</g,'')+'</div>'}).join(''):'<div>'+ok+' ولا خطأ</div>')+
      '<div style="margin-top:10px"><button id="stModel" style="min-height:44px;padding:8px 14px;border-radius:10px;border:1px solid #C8A96A;background:#C8A96A;color:#13261f;font:600 15px inherit">اختبار تشغيل نموذج (١١ ميغا)</button> <span id="stModelOut" style="font-size:13px"></span></div>'+
      '<div style="font-size:12px;opacity:.75;margin-top:8px">صوّر هالشاشة وأرسلها. الفحص يصير على جهازك بس، وما ينرفع شي.</div>'+
      '<button id="stClose" style="position:absolute;top:8px;left:8px;min-width:44px;min-height:44px;border:0;background:transparent;color:#fff;font-size:22px">✕</button>';
    var d=document.createElement('div');d.id='selftest';d.setAttribute('dir','rtl');d.style.cssText='position:fixed;inset:10px;z-index:99999;overflow:auto;background:#0f231d;color:#FAF6EE;border:2px solid #C8A96A;border-radius:14px;padding:16px 16px 20px;font:15px/1.7 "IBM Plex Sans Arabic",system-ui,sans-serif;box-shadow:0 10px 40px #0009';d.innerHTML=h;document.body.appendChild(d);
    d.querySelector('#stClose').onclick=function(){d.remove()};d.querySelector('#stModel').onclick=function(){modelTest(this,d.querySelector('#stModelOut'))};scrollTo(0,0)}
  if(document.readyState==='complete')run();else window.addEventListener('load',run);
})();
