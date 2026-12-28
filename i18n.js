/* Body Check languages: Arabic (original), English, Spanish.
   The page is written in Arabic; for English/Spanish this layer swaps the Arabic text on screen for the translation from i18n/<lang>.json,
   including text the page writes later (results, reports), and turns the page left-to-right. Choice is kept on the device. */
(function(){
  var Q=new URLSearchParams(location.search),saved=null;try{saved=localStorage.getItem('bc_lang')}catch(e){}
  var L=(Q.get('lang')||saved||'ar').toLowerCase();if(['ar','en','es'].indexOf(L)<0)L='ar';
  if(Q.get('lang')){try{localStorage.setItem('bc_lang',L)}catch(e){}}
  window.__LANG=L;var READY=true;
  /* English/Spanish: start loading the dictionary now and keep the page hidden until it is translated (no Arabic flash); never longer than 2.5 s */
  function LOADD(){var v=(window.__I18NV||'21'),a=fetch('i18n/'+L+'.json?v='+v).then(function(r){return r.json()});if(!window.__I18N_EX)return a;var b=fetch('i18n/ex-'+L+'.json?v='+v).then(function(r){return r.json()}).catch(function(){return {}});return Promise.all([a,b]).then(function(x){var o=x[0];for(var k in x[1])if(!(k in o))o[k]=x[1][k];return o})}
  var DICT=null,WAIT=null;if(L!=='ar'){DICT=LOADD();WAIT=document.createElement('style');WAIT.textContent='body{opacity:0!important}';(document.head||document.documentElement).appendChild(WAIT);setTimeout(reveal,2500)}
  function reveal(){if(WAIT&&WAIT.parentNode){var w=WAIT;requestAnimationFrame(function(){w.parentNode&&w.parentNode.removeChild(w)})}WAIT=null}/* set true once every string is translated, to show the switcher to everyone */
  var NAMES={ar:'العربية',en:'English',es:'Español'};
  function switcher(){if(document.getElementById('bclang'))return;var d=document.createElement('div');d.id='bclang';d.setAttribute('data-noi18n','1');
    d.style.cssText='position:fixed;bottom:10px;'+(L==='ar'?'left':'right')+':10px;z-index:9990;display:flex;gap:4px;background:rgba(15,35,29,.88);border:1px solid rgba(200,169,106,.55);border-radius:999px;padding:3px;font:600 13px system-ui,sans-serif';
    ['ar','en','es'].forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=k==='ar'?'ع':k.toUpperCase();b.title=NAMES[k];b.setAttribute('aria-label',NAMES[k]);
      b.style.cssText='min-width:40px;min-height:36px;border:0;border-radius:999px;cursor:pointer;'+(k===L?'background:#C8A96A;color:#13261f':'background:transparent;color:#FAF6EE');
      b.onclick=function(){try{localStorage.setItem('bc_lang',k)}catch(e){}var u=new URL(location.href);u.searchParams.set('lang',k);location.href=u.toString()};d.appendChild(b)});
    document.body.appendChild(d)}
  function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn)}
  /* keep the chosen language on links between our own pages */
  document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a||a.closest('#bclang'))return;try{var u=new URL(a.getAttribute('href'),location.href);if(u.origin!==location.origin||u.pathname.indexOf('/api/')===0)return;if(!/(^\/$|\.html$|^\/[a-z-]+$)/.test(u.pathname))return;if(u.searchParams.get('lang')===L)return;u.searchParams.set('lang',L);a.setAttribute('href',u.pathname+u.search+u.hash)}catch(x){}},true);
  if(L==='ar'){if(READY||Q.get('lang'))ready(switcher);return}
  document.documentElement.lang=L;document.documentElement.dir='ltr';
  var css=document.createElement('style');css.textContent='html[dir=ltr] body{direction:ltr;text-align:left}html[dir=ltr] [dir=rtl]{direction:ltr}html[dir=ltr] .tabs{direction:ltr}';document.head.appendChild(css);
  var IND=/[٠-٩]/g,toW=function(s){return s.replace(IND,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/،/g,',').replace(/؛/g,';').replace(/؟/g,'?').replace(/٪/g,'%').replace(/٫/g,'.')};
  var norm=function(s){return toW(s).replace(/\s+/g,' ').trim()};
  var M=null,RX=null,AR=/[\u0600-\u06FF]/;
  var MEMO=new Map();
  function tr(s){if(!s||!AR.test(s))return s;var mm=MEMO.get(s);if(mm!==undefined)return mm;var r=tr0(s);if(MEMO.size>8000)MEMO.clear();MEMO.set(s,r);return r}window.__tr=function(s){return L==='ar'?s:tr(s)};
  function tr0(s){var lead=s.match(/^\s*/)[0],tail=s.match(/\s*$/)[0],n=norm(s);if(!M)return s;var t=M[n];if(t!=null)return lead+t+tail;
    if(!RX)return s;n=n.replace(/(\d)\s*من\s*(\d)/g,'$1 '+(L==='es'?'de':'of')+' $2');
    /* a match that would cut into a word is skipped one letter at a time, so it never hides a shorter key that fits */
    var out='',pos=0,mt;RX.lastIndex=0;
    while((mt=RX.exec(n))){var m=mt[0],off=mt.index,b=n.charAt(off-1),a=n.charAt(off+m.length),v=M[m];
      if(!m.length){RX.lastIndex=off+1;continue}
      if((AR.test(m.charAt(0))&&AR.test(b))||(AR.test(m.charAt(m.length-1))&&AR.test(a))||v==null){RX.lastIndex=off+1;continue}
      out+=n.slice(pos,off)+v;pos=off+m.length;RX.lastIndex=pos}
    out+=n.slice(pos);return lead+toW(out)+tail}
  var ATTR=['placeholder','title','aria-label','alt'],SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,NOSCRIPT:1,CODE:1};
  var FIXED=new WeakSet();
  function fixDir(root){if(!root||root.nodeType!==1||FIXED.has(root))return;FIXED.add(root);var kids=root.querySelectorAll('*');if(kids.length>400)kids=[];var all=[root].concat(Array.prototype.slice.call(kids));for(var i=0;i<all.length;i++){var el=all[i];if(el.closest&&el.closest('[data-noi18n]'))continue;var cs=getComputedStyle(el);if(cs.textAlign==='right')el.style.textAlign='left';if(cs.direction==='rtl')el.style.direction='ltr'}}
  function walk(root){if(!root)return;if(root.nodeType===3){var p=root.parentNode;if(p&&!SKIP[p.nodeName]&&!(p.closest&&p.closest('[data-noi18n]'))){var v=root.nodeValue;if(AR.test(v)){var w=tr(v);if(w!==v&&guard(root))root.nodeValue=w}else if(/[٠-٩]/.test(v))root.nodeValue=toW(v)}return}
    if(root.nodeType!==1||SKIP[root.nodeName]||(root.hasAttribute&&root.hasAttribute('data-noi18n')))return;
    for(var i=0;i<ATTR.length;i++){var a=root.getAttribute(ATTR[i]);if(a&&AR.test(a))root.setAttribute(ATTR[i],tr(a))}
    if(root.nodeName==='INPUT'&&(root.type==='button'||root.type==='submit')&&AR.test(root.value))root.value=tr(root.value);
    if(root.nodeName==='OPTION'&&AR.test(root.textContent)){root.textContent=tr(root.textContent);return}
    var c=root.firstChild;while(c){var nx=c.nextSibling;walk(c);c=nx}}
  /* loop guard: if some script keeps rewriting the same text back to Arabic, stop fighting it after a few rounds instead of freezing the page */
  var HIT=new WeakMap();function guard(n){var now=Date.now(),h=HIT.get(n);if(!h||now-h.t>3000){HIT.set(n,{t:now,c:1});return true}h.c++;if(h.c===5){try{(window.__i18nLoop=window.__i18nLoop||[]).push(((n.parentNode&&n.parentNode.id)||(n.parentNode&&n.parentNode.className)||"")+": "+String(n.nodeValue).slice(0,60))}catch(e){}}return h.c<=4}
  var pend=new Set(),sched=false;function flush(){sched=false;var P=Array.from(pend);pend.clear();for(var i=0;i<P.length;i++){if(!P[i].isConnected)continue;walk(P[i]);if(P[i].nodeType===1)fixDir(P[i])}}
  function start(dict){M={};var keys=[];for(var k in dict){var n=norm(k);M[n]=dict[k];if(n.length>=3)keys.push(n)}
    keys.sort(function(a,b){return b.length-a.length});
    /* partial matches only on whole Arabic words, so a short key never eats letters inside a longer word */
    if(keys.length){var esc=keys.map(function(k){return k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('|');try{RX=new RegExp(esc,'g')}catch(e){RX=null}}
    document.title=tr(document.title);walk(document.body);fixDir(document.body);
    new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==='characterData')pend.add(m.target);else for(var j=0;j<m.addedNodes.length;j++)pend.add(m.addedNodes[j]);if(m.type==='attributes')pend.add(m.target)}
      if(!sched&&pend.size){sched=true;setTimeout(flush,0)}}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR});
    switcher()}
  ready(function(){(DICT||LOADD()).then(function(d){start(d);reveal()}).catch(function(){switcher();reveal()})});
})();
