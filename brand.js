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
  var l=document.createElement('link');l.rel='stylesheet';l.href='brand.css?v=3';document.head.appendChild(l);
  var M='https://static.wixstatic.com/media/';
  var LOGO=M+'6bf906_14ecab5869234d8b9082075b1640982c~mv2.png/v1/fit/w_300,h_300,q_90,enc_auto/remedy.png';
  var VIT=M+'6bf906_d553ccbd0c3640c38433e9d8e03586f7~mv2.png/v1/fit/w_1000,h_1000,q_85,enc_auto/vitruvian.png';
  function go2(t,target){var b=document.querySelector('.tabs button[data-t="'+t+'"]');if(b)b.click();var el=document.getElementById(target||t)||document.querySelector('.tabs');if(el)setTimeout(function(){el.scrollIntoView({behavior:'smooth',block:'start'});},80);}
  // points on the real Vitruvian figure (image px, 1000x994) -> label position
  var P=[
    {t:'eye',  n:'العين',   x:472,y:226,lx:238,ly:150},
    {t:'face', n:'الوجه',   x:522,y:242,lx:770,ly:150},
    {t:'tongue',n:'اللسان', x:494,y:268,lx:238,ly:262},
    {t:'emomap',n:'المشاعر',x:508,y:372,lx:790,ly:300},
    {t:'vitals',n:'النبض',  x:150,y:332,lx:150,ly:428},
    {t:'posture',n:'القوام',x:494,y:470,lx:236,ly:540},
    {t:'pain', n:'الألم',   x:540,y:727,lx:780,ly:700}
  ];
  function visual(){
    var s='<svg class="vpts" viewBox="0 0 1000 994" aria-label="نقاط الفحص">';
    P.forEach(function(p,i){
      s+='<g class="vp" data-go="'+p.t+'" tabindex="0" role="button" aria-label="'+p.n+'" style="--d:'+(i*0.35)+'s">'+
         '<line x1="'+p.x+'" y1="'+p.y+'" x2="'+p.lx+'" y2="'+p.ly+'"/>'+
         '<circle class="ring" cx="'+p.x+'" cy="'+p.y+'" r="10"/><circle class="dot" cx="'+p.x+'" cy="'+p.y+'" r="8"/>'+
         '<rect x="'+(p.lx-62)+'" y="'+(p.ly-24)+'" width="124" height="48" rx="24"/>'+
         '<text x="'+p.lx+'" y="'+(p.ly+10)+'">'+p.n+'</text></g>';
    });
    s+='<g class="vp vlab" data-go="labs" tabindex="0" role="button" aria-label="التحاليل"><rect x="700" y="860" width="190" height="52" rx="26"/><text x="795" y="895">✦ التحاليل</text></g>';
    s+='</svg>';
    return '<div class="arch"><svg class="orb" viewBox="0 0 600 600" preserveAspectRatio="none"><ellipse cx="300" cy="300" rx="292" ry="110"/><ellipse cx="300" cy="300" rx="262" ry="92"/><ellipse cx="300" cy="300" rx="232" ry="74"/></svg>'+
      '<i class="glow"></i><i class="bar b1"></i><i class="bar b2"></i><i class="bar b3"></i>'+
      '<div class="vfig"><img src="'+VIT+'" alt="Remedy Wellness — Vitruvian figure">'+s+'</div></div>'+
      '<div class="acap"><em>Restore · Rebuild · Renew</em><small>REMEDY WELLNESS</small></div>';
  }
  function band(){return '<div class="fband"><div class="seal"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" class="o"/><circle cx="50" cy="50" r="41" class="i"/>'+
    leaves()+'<text x="50" y="61">R</text></svg></div></div>';}
  function leaves(){var o='';for(var k=0;k<7;k++){var a=(200+k*17)*Math.PI/180,b=(340-k*17)*Math.PI/180;
      o+=leaf(50+30*Math.cos(a),50-30*Math.sin(a),-(200+k*17)+90)+leaf(50+30*Math.cos(b),50-30*Math.sin(b),-(340-k*17)+90);}return o;}
  function leaf(x,y,r){return '<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="2.4" ry="5.2" transform="rotate('+r.toFixed(0)+' '+x.toFixed(1)+' '+y.toFixed(1)+')"/>';}
  var GROUPS=[['I','افحص',['tongue','eye','face','posture','vitals']],['II','اشعر',['pain','emomap']],['III','اعرف',['hos','whole','labs','mizaj','plan','reset','ready','prod']]];
  function build(){
    var hero=document.querySelector('header.hero');if(!hero)return;
    if(!document.querySelector('.bbar')){
      var bar=document.createElement('div');bar.className='bbar';
      bar.innerHTML='<a href="https://www.drqba.com/" target="_top"><img src="'+LOGO+'" alt="Remedy Wellness"><span class="wm">REMEDY<small>العافية · ميلبيتاس</small></span></a><a class="bk" href="https://dralqasem.janeapp.com/" target="_blank" rel="noopener">BOOK</a>';
      hero.parentNode.insertBefore(bar,hero);
    }
    var inn=hero.querySelector('.in'),h1=hero.querySelector('h1'),tabs=hero.querySelector('.tabs');
    if(!inn||!h1||!tabs)return;
    if(!hero.querySelector('.bgrid')){
      var g=document.createElement('div');g.className='bgrid';
      g.innerHTML='<div class="btext"><div class="bkick">REMEDY WELLNESS · BODY CHECK</div><h1 class="bh">فحص الجسم<span>من كل الجهات.</span></h1>'+
        '<p class="blede">لسانك، وعينك، ووجهك، وقوامك، ونبضك، ومشاعرك… تقراها لك المدرسة الصينية والكورية والعربية، على جوالك وبخصوصية كاملة.</p>'+
        '<div class="bcta"><button class="bgo">ابدأ بلسانك</button><button class="bghost">خريطتي الصحية</button></div>'+
        '<div class="bnote">صورك ما تطلع من جوالك · فحص استرشادي، مو تشخيص</div></div><div class="bvis">'+visual()+'</div>';
      inn.insertBefore(g,inn.firstChild);
      h1.classList.add('bhide');var p0=hero.querySelector('.in>p');if(p0)p0.classList.add('bhide');
      g.querySelector('.bgo').onclick=function(){go2('tongue');};
      g.querySelector('.bghost').onclick=function(){go2('hos','hos');};
      g.querySelectorAll('.vp').forEach(function(e){var f=function(){go2(e.getAttribute('data-go'));};e.addEventListener('click',f);e.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();f();}});});
      var bd=document.createElement('div');bd.innerHTML=band();inn.insertBefore(bd.firstChild,g.nextSibling);
    }
    var mini=hero.querySelector('.bmini');
    if(!mini){mini=document.createElement('div');mini.className='bmini';inn.insertBefore(mini,tabs);}
    var bb=mini.querySelector('.bbtns');if(!bb){bb=document.createElement('div');bb.className='bbtns';bb.innerHTML='<b>✦ تقرير أشمل</b>';mini.insertBefore(bb,mini.firstChild);}
    ['.lbhb','#mzhero'].forEach(function(s){var e=hero.querySelector(s);if(e&&e.parentNode!==bb)bb.appendChild(e);});
    ['.hosmini','.emomini','.rcmini'].forEach(function(s){var e=hero.querySelector(s);if(e&&e.parentNode!==mini)mini.appendChild(e);});
    if(!tabs.querySelector('.tg')){
      GROUPS.forEach(function(G){var d=document.createElement('div');d.className='tg';d.dataset.g=G[0];d.innerHTML='<span class="tgl"><em>'+G[0]+'</em>'+G[1]+'</span><span class="tgb"></span>';tabs.appendChild(d);});
    }
    GROUPS.forEach(function(G){var box=tabs.querySelector('.tg[data-g="'+G[0]+'"] .tgb');
      G[2].forEach(function(t){var b=tabs.querySelector('button[data-t="'+t+'"]');if(b&&b.parentNode!==box)box.appendChild(b);});});
    var last=tabs.querySelector('.tg[data-g="III"] .tgb');
    Array.prototype.slice.call(tabs.children).forEach(function(c){if(c.tagName==='BUTTON')last.appendChild(c);});
  }
  function go(){build();var n=0,t=setInterval(function(){build();if(++n>25)clearInterval(t);},300);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
