// Remedy brand theme (preview): turn on with ?theme=brand, off with ?theme=off
(function(){
  var q=new URLSearchParams(location.search),on=false;
  try{
    if(q.get('theme')==='brand')localStorage.setItem('bc_brand','1');
    if(q.get('theme')==='off')localStorage.removeItem('bc_brand');
    on=localStorage.getItem('bc_brand')==='1';
  }catch(e){on=q.get('theme')==='brand';}
  if(!on)return;
  var H=document.documentElement;H.classList.add('brand');H.setAttribute('data-theme','dark');
  var l=document.createElement('link');l.rel='stylesheet';l.href='brand.css?v=2';document.head.appendChild(l);
  var LOGO='https://static.wixstatic.com/media/6bf906_14ecab5869234d8b9082075b1640982c~mv2.png/v1/fit/w_300,h_300,q_90,enc_auto/remedy.png';
  function build(){
    var hero=document.querySelector('header.hero');if(!hero)return;
    if(!document.querySelector('.bbar')){
      var bar=document.createElement('div');bar.className='bbar';
      bar.innerHTML='<a href="https://www.drqba.com/" target="_top"><img src="'+LOGO+'" alt="Remedy Wellness"><span class="wm">REMEDY<small>العافية · ميلبيتاس</small></span></a><a class="bk" href="https://dralqasem.janeapp.com/" target="_blank" rel="noopener">BOOK</a>';
      hero.parentNode.insertBefore(bar,hero);
    }
    var inn=hero.querySelector('.in'),h1=hero.querySelector('h1');
    if(h1&&!h1.dataset.b){h1.dataset.b=1;h1.innerHTML='فحص الجسم <span class="g">بالذكاء الاصطناعي</span>';
      var k=document.createElement('div');k.className='bkick';k.textContent='REMEDY WELLNESS · BODY CHECK';h1.parentNode.insertBefore(k,h1);}
    var tabs=hero.querySelector('.tabs');if(!inn||!tabs)return;
    var g=hero.querySelector('.bmini');
    if(!g){g=document.createElement('div');g.className='bmini';inn.insertBefore(g,tabs);}
    var bb=g.querySelector('.bbtns');if(!bb){bb=document.createElement('div');bb.className='bbtns';g.insertBefore(bb,g.firstChild);}
    ['.lbhb','#mzhero'].forEach(function(s){var e=hero.querySelector(s);if(e&&e.parentNode!==bb)bb.appendChild(e);});
    ['.hosmini','.emomini','.rcmini'].forEach(function(s){var e=hero.querySelector(s);if(e&&e.parentNode!==g)g.appendChild(e);});
  }
  function go(){build();var n=0,t=setInterval(function(){build();if(++n>20)clearInterval(t);},300);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
