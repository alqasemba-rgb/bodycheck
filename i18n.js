/* Body Check languages: Arabic (original), English, Spanish.
   The page is written in Arabic; for English/Spanish this layer swaps the Arabic text on screen for the translation from i18n/<lang>.json,
   including text the page writes later (results, reports), and turns the page left-to-right. Choice is kept on the device. */
(function(){
  var Q=new URLSearchParams(location.search),saved=null;try{saved=localStorage.getItem('bc_lang')}catch(e){}
  var L=(Q.get('lang')||saved||'ar').toLowerCase();if(['ar','en','es'].indexOf(L)<0)L='ar';
  if(Q.get('lang')){try{localStorage.setItem('bc_lang',L)}catch(e){}}
  window.__LANG=L;var READY=true;
  /* English/Spanish: start loading the dictionary now and keep the page hidden until it is translated (no Arabic flash); never longer than 2.5 s */
  var DICT=null,WAIT=null;if(L!=='ar'){DICT=fetch('i18n/'+L+'.json?v='+(window.__I18NV||'3')).then(function(r){return r.json()});WAIT=document.createElement('style');WAIT.textContent='body{opacity:0!important}';(document.head||document.documentElement).appendChild(WAIT);setTimeout(reveal,2500)}
  function reveal(){if(WAIT&&WAIT.parentNode){var w=WAIT;requestAnimationFrame(function(){w.parentNode&&w.parentNode.removeChild(w)})}WAIT=null}/* set true once every string is translated, to show the switcher to everyone */
  var NAMES={ar:'العربية',en:'English',es:'Español'};
  function switcher(){if(document.getElementById('bclang'))return;var d=document.createElement('div');d.id='bclang';d.setAttribute('data-noi18n','1');
    d.style.cssText='position:fixed;bottom:10px;'+(L==='ar'?'left':'right')+':10px;z-index:9990;display:flex;gap:4px;background:rgba(15,35,29,.88);border:1px solid rgba(200,169,106,.55);border-radius:999px;padding:3px;font:600 13px system-ui,sans-serif';
    ['ar','en','es'].forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=k==='ar'?'ع':k.toUpperCase();b.title=NAMES[k];b.setAttribute('aria-label',NAMES[k]);
      b.style.cssText='min-width:40px;min-height:36px;border:0;border-radius:999px;cursor:pointer;'+(k===L?'background:#C8A96A;color:#13261f':'background:transparent;color:#FAF6EE');
      b.onclick=function(){try{localStorage.setItem('bc_lang',k)}catch(e){}var u=new URL(location.href);u.searchParams.set('lang',k);location.href=u.toString()};d.appendChild(b)});
    document.body.appendChild(d)}
  function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn)}
  if(L==='ar'){if(READY||Q.get('lang'))ready(switcher);return}
  document.documentElement.lang=L;document.documentElement.dir='ltr';
  var css=document.createElement('style');css.textContent='html[dir=ltr] body{direction:ltr;text-align:left}html[dir=ltr] [dir=rtl]{direction:ltr}html[dir=ltr] .tabs{direction:ltr}';document.head.appendChild(css);
  var IND=/[٠-٩]/g,toW=function(s){return s.replace(IND,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/،/g,',').replace(/؛/g,';').replace(/؟/g,'?').replace(/٪/g,'%').replace(/٫/g,'.')};
  var norm=function(s){return toW(s).replace(/\s+/g,' ').trim()};
  var M=null,RX=null,AR=/[\u0600-\u06FF]/;
  function tr(s){if(!s||!AR.test(s))return s;var lead=s.match(/^\s*/)[0],tail=s.match(/\s*$/)[0],n=norm(s);var t=M[n];if(t!=null)return lead+t+tail;
    if(!RX)return s;n=n.replace(/(\d)\s*من\s*(\d)/g,'$1 '+(L==='es'?'de':'of')+' $2');
    var out=n.replace(RX,function(m,off,str){var b=str.charAt(off-1),a=str.charAt(off+m.length);
      if((AR.test(m.charAt(0))&&AR.test(b))||(AR.test(m.charAt(m.length-1))&&AR.test(a)))return m;var v=M[m];return v==null?m:v});return lead+toW(out)+tail}
  var ATTR=['placeholder','title','aria-label','alt'],SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,NOSCRIPT:1,CODE:1};
  function fixDir(root){if(!root||root.nodeType!==1)return;var all=[root].concat(Array.prototype.slice.call(root.querySelectorAll('*')));for(var i=0;i<all.length;i++){var el=all[i];if(el.closest&&el.closest('[data-noi18n]'))continue;var cs=getComputedStyle(el);if(cs.textAlign==='right')el.style.textAlign='left';if(cs.direction==='rtl')el.style.direction='ltr'}}
  function walk(root){if(!root)return;if(root.nodeType===3){var p=root.parentNode;if(p&&!SKIP[p.nodeName]&&!(p.closest&&p.closest('[data-noi18n]'))){var v=root.nodeValue;if(AR.test(v)){var w=tr(v);if(w!==v)root.nodeValue=w}else if(/[٠-٩]/.test(v))root.nodeValue=toW(v)}return}
    if(root.nodeType!==1||SKIP[root.nodeName]||(root.hasAttribute&&root.hasAttribute('data-noi18n')))return;
    for(var i=0;i<ATTR.length;i++){var a=root.getAttribute(ATTR[i]);if(a&&AR.test(a))root.setAttribute(ATTR[i],tr(a))}
    if(root.nodeName==='INPUT'&&(root.type==='button'||root.type==='submit')&&AR.test(root.value))root.value=tr(root.value);
    if(root.nodeName==='OPTION'&&AR.test(root.textContent)){root.textContent=tr(root.textContent);return}
    var c=root.firstChild;while(c){var nx=c.nextSibling;walk(c);c=nx}}
  var pend=[],sched=false;function flush(){sched=false;var P=pend;pend=[];for(var i=0;i<P.length;i++){walk(P[i]);if(P[i].nodeType===1)fixDir(P[i])}}
  function start(dict){M={};var keys=[];for(var k in dict){var n=norm(k);M[n]=dict[k];if(n.length>=4||(n.length>=3&&/\s/.test(n)))keys.push(n)}
    keys.sort(function(a,b){return b.length-a.length});
    /* partial matches only on whole Arabic words, so a short key never eats letters inside a longer word */
    if(keys.length){var esc=keys.map(function(k){return k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('|');try{RX=new RegExp(esc,'g')}catch(e){RX=null}}
    document.title=tr(document.title);walk(document.body);fixDir(document.body);
    new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==='characterData')pend.push(m.target);else for(var j=0;j<m.addedNodes.length;j++)pend.push(m.addedNodes[j]);if(m.type==='attributes')pend.push(m.target)}
      if(!sched&&pend.length){sched=true;(window.queueMicrotask||setTimeout)(flush)}}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR});
    switcher()}
  ready(function(){(DICT||fetch('i18n/'+L+'.json?v='+(window.__I18NV||'3')).then(function(r){return r.json()})).then(function(d){start(d);reveal()}).catch(function(){switcher();reveal()})});
})();
