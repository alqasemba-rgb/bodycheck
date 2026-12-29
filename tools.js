/* One «tools» button on phones. The floating helpers (big text Aa+, step-by-step, the safety path bar and the language
   switch) used to sit on top of the content on small screens; on phones they now live in one tray behind a single
   52px button. Wide screens and the guided journey (html.jmode) keep the old layout. */
(function(){'use strict';
var IDS=['pathbar','bcstep','bcbig','bclang'];
var L=(window.__LANG||document.documentElement.lang||'ar').slice(0,2);
function T(a,e,s){return L==='en'?e:L==='es'?s:a}
var mq=window.matchMedia?window.matchMedia('(max-width:700px)'):{matches:false,addListener:function(){}};
var css='#bctools{position:fixed;bottom:calc(12px + env(safe-area-inset-bottom,0px));inset-inline-start:12px;z-index:9999;min-width:52px;min-height:52px;border-radius:26px;border:1px solid #c8a24a;background:#0d2a22;color:#f3e7c4;font:700 16px system-ui,sans-serif;padding:0 14px;box-shadow:0 4px 14px #0006;display:none;align-items:center;gap:6px;cursor:pointer}'+
 '#bctools .bdg{font-size:12px;background:#C8A96A;color:#13261f;border-radius:99px;padding:1px 7px}'+
 '#bctray{position:fixed;bottom:calc(74px + env(safe-area-inset-bottom,0px));inset-inline-start:12px;z-index:9999;display:none;flex-direction:column;gap:10px;align-items:stretch;background:#0d2a22;border:1px solid #c8a24a;border-radius:18px;padding:12px;box-shadow:0 10px 30px #0009;max-width:calc(100vw - 24px)}'+
 '#bctray.open{display:flex}'+
 '#bctray>#pathbar,#bctray>#bcstep,#bctray>#bcbig,#bctray>#bclang{position:static!important;transform:none!important;left:auto!important;right:auto!important;bottom:auto!important;top:auto!important;inset:auto!important;margin:0!important;box-shadow:none!important;min-height:44px}'+
 '#bctray>#bclang{justify-content:center}#bctray>#bclang button{min-width:44px;min-height:44px}'+
 '#bctray>#pathbar{flex-wrap:wrap;justify-content:center;max-width:none!important;width:auto!important}'+
 '#bctray .bth{color:#c8a24a;font:600 13px system-ui,sans-serif;margin:0 2px}'+
 'html.bctray-on #bctools{display:inline-flex}html.jmode #bctools,html.jmode #bctray{display:none!important}';
var st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);
var btn,tray;
function make(){if(btn)return;btn=document.createElement('button');btn.id='bctools';btn.type='button';btn.setAttribute('data-noi18n','1');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','bctray');
 btn.innerHTML='🧰 <span>'+T('أدوات','Tools','Herramientas')+'</span><span class="bdg" hidden></span>';
 tray=document.createElement('div');tray.id='bctray';tray.setAttribute('data-noi18n','1');tray.setAttribute('role','group');tray.setAttribute('aria-label',T('أدوات','Tools','Herramientas'));
 tray.innerHTML='<div class="bth">'+T('أدوات سريعة','Quick tools','Herramientas rápidas')+'</div>';
 document.body.appendChild(tray);document.body.appendChild(btn);new MutationObserver(badge).observe(tray,{childList:true,subtree:true,characterData:true});
 btn.addEventListener('click',function(){var o=!tray.classList.contains('open');tray.classList.toggle('open',o);btn.setAttribute('aria-expanded',o?'true':'false')});
 document.addEventListener('click',function(e){if(!tray.classList.contains('open'))return;if(e.target.closest('#bctray,#bctools'))return;tray.classList.remove('open');btn.setAttribute('aria-expanded','false')},true)}
function on(){return mq.matches&&!document.documentElement.classList.contains('jmode')}
function badge(){if(!btn)return;var p=document.getElementById('pathbar'),b=btn.querySelector('.bdg'),s=p&&p.querySelector('span');if(s&&s.textContent.trim()){b.textContent=s.textContent.trim();b.hidden=false}else b.hidden=true}
var busy=false;
function sync(){if(busy||!document.body)return;busy=true;try{
 if(on()){make();if(!document.documentElement.classList.contains('bctray-on'))document.documentElement.classList.add('bctray-on');IDS.forEach(function(id){var el=document.getElementById(id);if(el&&el.parentNode!==tray)tray.appendChild(el)});badge()}
 else if(tray){if(document.documentElement.classList.contains('bctray-on'))document.documentElement.classList.remove('bctray-on');if(tray.classList.contains('open'))tray.classList.remove('open');IDS.forEach(function(id){var el=document.getElementById(id);if(el&&el.parentNode===tray)document.body.appendChild(el)})}
}finally{busy=false}}
function start(){sync();new MutationObserver(function(){sync()}).observe(document.body,{childList:true,subtree:false});new MutationObserver(function(){sync()}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
 if(mq.addEventListener)mq.addEventListener('change',sync);else mq.addListener(sync)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
