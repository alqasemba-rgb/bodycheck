// Remedy brand theme: on for everyone; ?theme=off turns it off on this device, ?theme=brand turns it back on
(function(){
  var q=new URLSearchParams(location.search),on=true;
  try{
    if(q.get('theme')==='off')localStorage.setItem('bc_brand','0');
    if(q.get('theme')==='brand')localStorage.removeItem('bc_brand');
    on=localStorage.getItem('bc_brand')!=='0';
  }catch(e){on=q.get('theme')!=='off';}
  if(!on)return;
  var H=document.documentElement;H.classList.add('brand');H.setAttribute('data-theme','dark');
  var l=document.createElement('link');l.rel='stylesheet';l.href='brand.css?v=35';document.head.appendChild(l);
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
    var sc=window.RemedyTreeOption?window.RemedyTreeOption('M',VIT,P):'';
    return '<div class="arch"><i class="velvet"></i><div class="scene">'+sc+'</div><i class="band"><span>REMEDY · BODY CHECK</span></i></div>'+
      '<div class="acap"><em>Restore · Rebuild · Renew</em><small>REMEDY WELLNESS</small></div>';
  }
  function mandala(){
    var s='<svg viewBox="-200 -200 400 400"><g class="spin">';
    s+='<circle r="196" class="m1"/><circle r="188" class="m2"/><circle r="150" class="m2"/><circle r="142" class="m3"/><circle r="104" class="m2"/>';
    for(var k=0;k<16;k++){var a=k*22.5;
      s+='<path class="pt" transform="rotate('+a+')" d="M0,-150 C26,-158 30,-176 0,-188 C-30,-176 -26,-158 0,-150Z"/>';
      s+='<path class="pt2" transform="rotate('+(a+11.25)+')" d="M0,-142 C16,-128 18,-114 0,-104 C-18,-114 -16,-128 0,-142Z"/>';
      s+='<circle class="dt" transform="rotate('+(a+11.25)+')" cx="0" cy="-169" r="2.4"/>';}
    for(var d=0;d<64;d++){s+='<circle class="dt2" transform="rotate('+(d*5.625)+')" cx="0" cy="-192" r="1"/>';}
    return s+'</g></svg>';
  }
  function marble(cv){
    if(!cv||cv.dataset.done)return;cv.dataset.done=1;
    var im=new Image();im.onload=function(){
      var W=1000,Hh=994,c=cv.getContext('2d');
      // 1) blue-white marble texture
      var seed=11;function R(){seed=(seed*9301+49297)%233280;return seed/233280;}
      c.fillStyle='#24346f';c.fillRect(0,0,W,Hh);
      var cols=['#16225a','#2c3f8f','#4a66b8','#7f9fd6','#b9cde8','#eef4f8','#ffffff','#5b78c4'];
      c.filter='blur(5px)';
      for(var i=0;i<900;i++){c.globalAlpha=0.25+R()*0.6;c.fillStyle=cols[(R()*cols.length)|0];
        c.beginPath();c.ellipse(R()*W,R()*Hh,4+R()*26,2+R()*12,R()*3.14,0,6.283);c.fill();}
      c.filter='none';c.globalAlpha=1;
      // 2) clean speckles: keep only real line pixels (needs CORS; falls back silently)
      var b=document.createElement('canvas');b.width=W;b.height=Hh;var bc=b.getContext('2d');bc.drawImage(im,0,0,W,Hh);
      try{var d=bc.getImageData(0,0,W,Hh),p=d.data,N=W*Hh,m=new Uint8Array(N),seen=new Uint8Array(N),st=new Int32Array(N),comp=new Int32Array(N);
        for(var k=0;k<N;k++)m[k]=p[k*4+3]>55?1:0;
        for(var s0=0;s0<N;s0++){if(!m[s0]||seen[s0])continue;var sp=0,cn=0;st[sp++]=s0;seen[s0]=1;
          while(sp){var q=st[--sp];comp[cn++]=q;var x=q%W,y=(q-x)/W;
            for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){var xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=Hh)continue;var r=yy*W+xx;if(m[r]&&!seen[r]){seen[r]=1;st[sp++]=r;}}}
          if(cn<22)for(var z=0;z<cn;z++)m[comp[z]]=0;}
        for(k=0;k<N;k++)p[k*4+3]=m[k]?255:0;bc.putImageData(d,0,0);}catch(e){}
      // 3) keep the marble only on the (thickened) lines
      c.globalCompositeOperation='destination-in';
      var t=document.createElement('canvas');t.width=W;t.height=Hh;var tc=t.getContext('2d');
      [[0,0],[1.6,0],[-1.6,0],[0,1.6],[0,-1.6],[1.1,1.1],[-1.1,-1.1],[1.1,-1.1],[-1.1,1.1]].forEach(function(o){tc.drawImage(b,o[0],o[1]);});
      tc.globalCompositeOperation='source-in';tc.fillStyle='#000';tc.fillRect(0,0,W,Hh);
      c.drawImage(t,0,0);
      // 4) crisp silver highlight on top
      c.globalCompositeOperation='source-over';c.globalAlpha=.55;c.filter='grayscale(1) brightness(3.4)';
      c.drawImage(b,0,0);c.filter='none';c.globalAlpha=1;
    };
    im.crossOrigin='anonymous';
    im.src=VIT;
  }
  function conste(){ // constellation ring like the homepage: dashed orbit, nodes and faint links
    var o='<g class="cr"><circle r="186" class="c1"/><circle r="168" class="c2"/><circle r="132" class="c2"/>',n=[];
    for(var k=0;k<14;k++){var a=k*2*Math.PI/14+(k%2?.12:0),r=k%3?168:186;n.push([Math.cos(a)*r,Math.sin(a)*r]);}
    n.forEach(function(p,i){var q=n[(i+3)%n.length];o+='<line x1="'+p[0].toFixed(1)+'" y1="'+p[1].toFixed(1)+'" x2="'+q[0].toFixed(1)+'" y2="'+q[1].toFixed(1)+'"/>';});
    n.forEach(function(p,i){o+='<circle class="nd" cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(i%4?2.2:4.2)+'"/>';});
    return o+'</g>';
  }
  function band(){return '<div class="fband"><div class="seal"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" class="o"/><circle cx="50" cy="50" r="41" class="i"/>'+
    leaves()+'<text x="50" y="61">R</text></svg></div></div>';}
  function leaves(){var o='';for(var k=0;k<8;k++){var A=150+k*15,B=30-k*15,a=A*Math.PI/180,b=B*Math.PI/180;
      o+=leaf(50+31*Math.cos(a),50-31*Math.sin(a),-A)+leaf(50+31*Math.cos(b),50-31*Math.sin(b),-B);}return o;}
  function leaf(x,y,r){return '<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="2.4" ry="5.2" transform="rotate('+r.toFixed(0)+' '+x.toFixed(1)+' '+y.toFixed(1)+')"/>';}
  var GROUPS=[['I','افحص',['tongue','eye','face','posture','vitals']],['II','اشعر',['pain','emomap','brain']],['III','اعرف',['hos','whole','labs','kitchen','mizaj','plan','reset','ready','prod']]];
  function build(){
    var hero=document.querySelector('header.hero');if(!hero)return;
    if(!document.querySelector('.bbar')){
      var bar=document.createElement('div');bar.className='bbar';
      bar.innerHTML='<a href="https://www.drqba.com/" target="_top"><img src="'+LOGO+'" alt="Remedy Wellness"><span class="wm">REMEDY<small>العافية · ميلبيتاس</small></span></a><a class="bk" href="https://dralqasem.janeapp.com/" target="_blank" rel="noopener">احجز</a>';
      hero.parentNode.insertBefore(bar,hero);
    }
    var inn=hero.querySelector('.in'),h1=hero.querySelector('h1'),tabs=hero.querySelector('.tabs');
    if(!inn||!h1||!tabs)return;
    if(!hero.querySelector('.bgrid')){
      var g=document.createElement('div');g.className='bgrid';
      g.innerHTML='<div class="bart" aria-hidden="true"><div class="bwm"><i class="wring"></i><div class="wdisc"><i class="wtop"></i><i class="wmid"></i><div class="wroot"><i class="rbase"></i><i class="rflow"></i></div></div><div class="wfx"><div class="halo"></div><div class="tg1"><div class="tg2"><div class="tg3"><i></i></div></div></div><div class="drops"></div></div></div><div class="bman"><div class="cwrap"><svg class="cring" viewBox="-200 -200 400 400">'+conste()+'</svg></div><i class="mfig"></i></div></div><div class="btext"><div class="bkick">REMEDY WELLNESS · BODY CHECK</div><h1 class="bh">فحص الجسم<span>من كل الجهات.</span></h1>'+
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
/* hide the figure's ring where it overlaps the tree */
(function(){
  function fit(){
    var m=document.querySelector('.bman'),t=document.querySelector('.bwm');
    if(!m||!t){return false}
    var a=m.getBoundingClientRect(),b=t.getBoundingClientRect();
    var x=b.left+b.width/2-a.left,y=b.top+b.height/2-a.top,r=b.width/2*.9;
    m.style.setProperty('--tx',x.toFixed(0)+'px');m.style.setProperty('--ty',y.toFixed(0)+'px');m.style.setProperty('--tr',r.toFixed(0)+'px');
    m.classList.add('cut');return true;
  }
  var n=0,iv=setInterval(function(){fit();if(++n>40)clearInterval(iv)},250);
  addEventListener('resize',fit);addEventListener('load',fit);
})();
/* ruby drops falling like rain from the crown */
(function(){
  var k=0,iv=setInterval(function(){
    var d=document.querySelector('.bwm .drops');
    if(!d){if(++k>40)clearInterval(iv);return}
    clearInterval(iv);if(d.children.length)return;
    var h='';for(var i=0;i<9;i++){
      var x=22+Math.random()*56,y=32+Math.random()*16,du=(7+Math.random()*4).toFixed(2),de=(-Math.random()*11).toFixed(2),f=(22+Math.random()*30).toFixed(0),s=(.6+Math.random()*.35).toFixed(2);
      h+='<b style="left:'+x.toFixed(1)+'%;top:'+y.toFixed(1)+'%;--d:'+du+'s;--l:'+de+'s;--f:'+f+'px;--s:'+s+'"></b>';
    }
    d.innerHTML=h;
  },250);
})();
/* layout trial: ?lay=a (both shifted toward centre) or ?lay=b (tree centred, figure in the corner) */
(function(){var m=/[?&]lay=([ab])/.exec(location.search);document.documentElement.classList.add('lay-'+(m?m[1]:'b'));})();
/* seal trial: ?seal=a (mini tree medallion) or ?seal=b (the logo figure inside the knot ring) */
(function(){var m=/[?&]seal=([abcd])/.exec(location.search);document.documentElement.classList.add('seal-'+(m?m[1]:'d'));})();
/* three portals: افحص / اشعر / اعرف. Each opens its own row of tabs */
(function(){
  var P=[['I','افحص','لسانك، عينك، وجهك، قوامك، نبضك'],['II','اشعر','الألم، المشاعر، الدماغ والهرمونات'],['III','اعرف','خريطتك، تحاليلك، صيدلية المطبخ، مزاجك']];
  function setup(){
    var tabs=document.querySelector('html.brand .hero .tabs');if(!tabs||!tabs.querySelector('.tg'))return false;
    if(!tabs.querySelector('.portals')){
      var d=document.createElement('div');d.className='portals';
      d.innerHTML=P.map(function(p){return '<button type="button" class="portal" data-g="'+p[0]+'"><em>'+p[0]+'</em><b>'+p[1]+'</b><small>'+p[2]+'</small></button>';}).join('');
      tabs.insertBefore(d,tabs.firstChild);
      d.querySelectorAll('.portal').forEach(function(b){b.addEventListener('click',function(){
        var g=b.dataset.g;tabs.dataset.open=g;var first=tabs.querySelector('.tg[data-g="'+g+'"] button');
        if(first&&!tabs.querySelector('.tg[data-g="'+g+'"] button.on'))first.click();});});
    }
    return true;
  }
  function sync(){var tabs=document.querySelector('html.brand .hero .tabs');if(!tabs)return;
    var on=tabs.querySelector('.tg button.on'),g=on&&on.closest('.tg');var k=g?g.dataset.g:'I';
    if(tabs.dataset.open!==k)tabs.dataset.open=k;
    tabs.querySelectorAll('.portal').forEach(function(b){b.classList.toggle('on',b.dataset.g===k);});}
  var n=0,iv=setInterval(function(){if(setup()||++n>40){clearInterval(iv);sync();setInterval(sync,400);}},250);
})();
