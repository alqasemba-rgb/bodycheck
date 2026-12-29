/* Live camera coach for Body Check.
   Opens the front camera inside the page, draws a guide frame, and tells the person in large words what to fix
   ("more light", "hold still", "come closer") before the photo is taken. When the picture looks good for a moment
   it counts 3-2-1 and takes the photo itself, then hands it to the same file input the site already uses.
   Nothing leaves the phone. If the camera can't open, it falls back to the phone's own camera.
   window.__coach.open(kind, input, side) -> true if the coach opened, false to use the native picker. */
(function(){
  var L=window.__LANG||'ar';if(['ar','en','es'].indexOf(L)<0)L='ar';
  var T={
    ar:{t:{tongue:'طلّع لسانك كامل داخل الإطار',face:'خلّ وجهك داخل الإطار',eyeR:'قرّب عينك اليمنى داخل الدائرة',eyeL:'قرّب عينك اليسرى داخل الدائرة'},
      start:'جاري فتح الكاميرا…',dark:'تبي ضوء أكثر — قرّب من الشباك',glare:'فيه لمعة قوية — ابعد عن الضوء المباشر',move:'ثبّت الجوال شوي',blur:'الصورة مو واضحة — ثبّت الجوال',far:'قرّب شوي',near:'بعّد شوي',center:'خلّ وجهك في النص',
      ok:'ممتاز، ثبّت…',n:'نصوّر بعد {n}',shot:'📷 صوّر الحين',x:'إلغاء',flip:'🔄 بدّل الكاميرا',nat:'كاميرا الجوال',auto:'نصوّر لحالنا لما تكون الصورة واضحة',fail:'ما قدرنا نفتح الكاميرا هنا. اضغط الزر تحت وتنفتح كاميرا جوالك. (في الآيفون: الإعدادات ‹ Safari ‹ الكاميرا ‹ سماح)',manual:'أو اضغط الزر الأصفر وصوّر بنفسك',stopc:'وقفنا العد. اضغط الزر الأصفر لما تكون جاهز',priv:'🔒 الصورة تبقى على جوالك',voice:'ar-SA'},
    en:{t:{tongue:'Stick your whole tongue out inside the frame',face:'Keep your face inside the frame',eyeR:'Bring your right eye close, inside the circle',eyeL:'Bring your left eye close, inside the circle'},
      start:'Opening the camera…',dark:'More light please — move closer to a window',glare:'Too much glare — step away from direct light',move:'Hold the phone a little steadier',blur:'Not sharp yet — hold the phone still',far:'Come a little closer',near:'Move back a little',center:'Center your face',
      ok:'Great, hold still…',n:'Taking the photo in {n}',shot:'📷 Take the photo now',x:'Cancel',flip:'🔄 Switch camera',nat:'Phone camera',auto:'We take the photo for you when it looks clear',fail:"We couldn't open the camera here. Tap the button below to use your phone's camera. (iPhone: Settings › Safari › Camera › Allow)",manual:'Or tap the yellow button to take it yourself',stopc:'Countdown stopped. Tap the yellow button when you are ready',priv:'🔒 The photo stays on your phone',voice:'en-US'},
    es:{t:{tongue:'Saque toda la lengua dentro del marco',face:'Mantenga la cara dentro del marco',eyeR:'Acerque el ojo derecho dentro del círculo',eyeL:'Acerque el ojo izquierdo dentro del círculo'},
      start:'Abriendo la cámara…',dark:'Necesita más luz — acérquese a una ventana',glare:'Hay mucho brillo — aléjese de la luz directa',move:'Sostenga el teléfono más firme',blur:'Aún no está nítida — no mueva el teléfono',far:'Acérquese un poco',near:'Aléjese un poco',center:'Centre la cara',
      ok:'Muy bien, no se mueva…',n:'Tomamos la foto en {n}',shot:'📷 Tomar la foto ahora',x:'Cancelar',flip:'🔄 Cambiar cámara',nat:'Cámara del teléfono',auto:'Tomamos la foto solos cuando se vea clara',fail:'No pudimos abrir la cámara aquí. Toque el botón de abajo para usar la cámara del teléfono. (iPhone: Ajustes › Safari › Cámara › Permitir)',manual:'O toque el botón amarillo y tómela usted',stopc:'Cuenta detenida. Toque el botón amarillo cuando esté listo',priv:'🔒 La foto se queda en su teléfono',voice:'es-US'}
  }[L];
  var DIR=L==='ar'?'rtl':'ltr';
  var css='#bccoach{position:fixed;inset:0;z-index:2147483000;background:#000;display:flex;flex-direction:column;color:#fff;font-family:inherit}'+
    '#bccoach .cv{position:relative;flex:1;overflow:hidden}#bccoach video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}#bccoach video.mir{transform:scaleX(-1)}'+
    '#bccoach .cg{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);border:4px solid rgba(255,255,255,.85);box-shadow:0 0 0 9999px rgba(0,0,0,.38);transition:border-color .2s}'+
    '#bccoach .cg.face{width:64vmin;height:84vmin;border-radius:50%}#bccoach .cg.tongue{width:72vmin;height:62vmin;border-radius:42%}#bccoach .cg.eye{width:62vmin;height:62vmin;border-radius:50%}'+
    '#bccoach .cg.good{border-color:#3ddc84}#bccoach .cg.bad{border-color:#ffb020}'+
    '#bccoach .ct{position:absolute;top:0;left:0;right:0;padding:14px 16px 10px;text-align:center;font-size:1.25rem;font-weight:700;background:linear-gradient(#000c,#0000);text-shadow:0 1px 3px #000}'+
    '#bccoach .ch{position:absolute;left:12px;right:12px;bottom:14px;text-align:center;font-size:1.6rem;font-weight:800;line-height:1.3;padding:12px 14px;border-radius:16px;background:rgba(0,0,0,.62);text-shadow:0 1px 3px #000}'+
    '#bccoach .ch.good{background:rgba(20,120,60,.85)}#bccoach .cnum{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);font-size:22vmin;font-weight:800;text-shadow:0 2px 12px #000;pointer-events:none}'+
    '#bccoach .cb{padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#111;display:flex;flex-direction:column;gap:8px}'+
    '#bccoach .cbig{min-height:60px;font-size:1.3rem;font-weight:800;border:0;border-radius:16px;background:#f2c14e;color:#111;cursor:pointer}'+
    '#bccoach .crow{display:flex;gap:8px}#bccoach .crow button{flex:1;min-height:48px;font-size:1rem;border-radius:14px;border:1px solid #555;background:#222;color:#fff;cursor:pointer}'+
    '#bccoach .cs{font-size:.85rem;opacity:.8;text-align:center}';
  var st=null,raf=0,timer=0,el=null,cur=null,facing='user',prev=null,goodSince=0,count=0,countT=0,counting=false,openAt=0,pauseUntil=0,lastSaid='',lastSaidAt=0,fd=null;
  function $(s){return el&&el.querySelector(s)}
  function addCss(){if(document.getElementById('bccoachcss'))return;var s=document.createElement('style');s.id='bccoachcss';s.textContent=css;document.head.appendChild(s)}
  function say(t){if(!window.__jSpeak)return;var now=Date.now();if(t===lastSaid&&now-lastSaidAt<6000)return;if(now-lastSaidAt<2200)return;lastSaid=t;lastSaidAt=now;
    try{var s=window.speechSynthesis;if(!s)return;s.cancel();var u=new SpeechSynthesisUtterance(t.replace(/[🔒📷🔄—]/g,' '));u.lang=T.voice;u.rate=.95;s.speak(u)}catch(e){}}
  function hint(t,good){var h=$('.ch');if(!h)return;if(h.textContent!==t)h.textContent=t;h.classList.toggle('good',!!good);var g=$('.cg');if(g){g.classList.toggle('good',!!good);g.classList.toggle('bad',!good)}say(t)}
  function stopCam(){cancelAnimationFrame(raf);clearTimeout(countT);counting=false;clearInterval(timer);timer=0;if(st){st.getTracks().forEach(function(t){try{t.stop()}catch(e){}})}st=null}
  function close(){stopCam();count=0;counting=false;try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}if(el){el.remove();el=null}document.documentElement.style.overflow='';if(cur&&cur.opener)try{cur.opener.focus()}catch(e){}cur=null}
  function native(){var inp=cur&&cur.inp;close();if(inp){inp.value='';inp.click()}}
  /* measure the area inside the guide: light, glare, sharpness, movement */
  var sc=document.createElement('canvas'),sx=sc.getContext('2d',{willReadFrequently:true});
  function measure(v){var vw=v.videoWidth,vh=v.videoHeight;if(!vw||!vh)return null;var W=128,H=Math.round(W*.9);sc.width=W;sc.height=H;
    var side=Math.min(vw,vh)*(cur.kind==='face'?.62:.6),cx=vw/2,cy=vh*.46;sx.drawImage(v,cx-side/2,cy-side*.45,side,side*.9,0,0,W,H);
    var d=sx.getImageData(0,0,W,H).data,n=W*H,g=new Float32Array(n),sum=0,clip=0,dark=0;
    for(var i=0,j=0;i<n;i++,j+=4){var y=.299*d[j]+.587*d[j+1]+.114*d[j+2];g[i]=y;sum+=y;if(y>248)clip++;if(y<35)dark++}
    var lap=0,lm=0,c=0;for(var yy=1;yy<H-1;yy++)for(var x=1;x<W-1;x++){var k=yy*W+x,l=4*g[k]-g[k-1]-g[k+1]-g[k-W]-g[k+W];lap+=l*l;lm+=l;c++}
    lm/=c;var lv=lap/c-lm*lm,mv=0;if(prev&&prev.length===n){for(i=0;i<n;i+=3)mv+=Math.abs(g[i]-prev[i]);mv/=n/3}prev=g;
    return{mean:sum/n,clip:clip/n,dark:dark/n,lap:lv,move:mv}}
  function faceCheck(v){if(cur.kind!=='face'||!fd)return Promise.resolve(null);return fd.detect(v).then(function(f){if(!f||!f.length)return{none:1};var b=f[0].boundingBox,w=b.width/v.videoWidth,cx=(b.x+b.width/2)/v.videoWidth;return{w:w,off:Math.abs(cx-.5)}}).catch(function(){fd=null;return null})}
  var busy=false;
  function tick(){var v=$('video');if(!v||busy||counting)return;var m=measure(v);if(!m)return;busy=true;
    faceCheck(v).then(function(f){busy=false;if(!el||counting)return;var bad=null;
      if(m.mean<70||m.dark>.35)bad=T.dark;else if(m.clip>.12||m.mean>232)bad=T.glare;else if(m.move>9)bad=T.move;else if(m.lap<10)bad=T.blur;
      else if(f&&!f.none){if(f.w<.28)bad=T.far;else if(f.w>.8)bad=T.near;else if(f.off>.18)bad=T.center}
      if(bad){goodSince=0;hint(Date.now()-openAt>15000?bad+' — '+T.manual:bad,false);return}
      if(Date.now()<pauseUntil){hint(T.stopc,true);return}
      if(!goodSince)goodSince=Date.now();hint(T.ok,true);if(Date.now()-goodSince>1100)countdown()})}
  function countdown(){counting=true;count=3;var num=$('.cnum');var step=function(){if(!el)return;if(count<=0){num.textContent='';shoot();return}var ds=L==='ar'?'٠١٢٣٤٥٦٧٨٩'[count]:String(count);num.textContent=ds;hint(T.n.replace('{n}',ds),true);count--;countT=setTimeout(step,750)};step()}
  function shoot(){var v=$('video');if(!v||!v.videoWidth){native();return}clearTimeout(countT);var c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);
    var inp=cur.inp;c.toBlob(function(b){if(!b){native();return}var ok=false;try{var f=new File([b],'bodycheck-'+cur.kind+'.jpg',{type:'image/jpeg',lastModified:Date.now()});var dt=new DataTransfer();dt.items.add(f);inp.files=dt.files;ok=inp.files&&inp.files.length===1}catch(e){ok=false}
      close();if(!ok){inp.value='';inp.click();return}inp.dispatchEvent(new Event('change',{bubbles:true}))},'image/jpeg',.93)}
  function startCam(){stopCam();prev=null;goodSince=0;openAt=Date.now();hint(T.start,false);var v=$('video');v.classList.toggle('mir',facing==='user');
    var want={video:{facingMode:facing,width:{ideal:1920},height:{ideal:1080}},audio:false};
    return navigator.mediaDevices.getUserMedia(want).catch(function(){return navigator.mediaDevices.getUserMedia({video:{facingMode:facing},audio:false})}).then(function(s){if(!el){s.getTracks().forEach(function(t){t.stop()});return}st=s;v.srcObject=s;v.muted=true;v.setAttribute('playsinline','');return v.play().catch(function(){})}).then(function(){if(el&&st)timer=setInterval(tick,260)})}
  function failed(){stopCam();var h=$('.ch');var fm=T.fail;if(window.Capacitor){var lg=(document.documentElement.lang||'ar').slice(0,2);fm=fm.replace(/[(（][^()]*[)）]\s*$/,({ar:'(الإعدادات › Body Check › الكاميرا › تشغيل)',en:'(Settings › Body Check › Camera › On)',es:'(Ajustes › Body Check › Cámara › Activar)'})[lg]||'')}var sn=$('.crow [data-c=nat]');if(sn)sn.style.display='none';if(h){h.textContent=fm;h.classList.remove('good')}var b=$('[data-c=shot]');if(b){b.textContent='📷 '+T.nat;b.setAttribute('data-c','nat');b.focus()}var f=$('[data-c=flip]');if(f)f.hidden=true;say(T.fail)}
  function open(kind,inp,side){
    if(!inp||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.isSecureContext||/[?&]nocoach/.test(location.search))return false;
    try{new DataTransfer()}catch(e){return false}
    if(el)close();addCss();facing='user';cur={kind:kind,inp:inp,opener:document.activeElement};
    if(kind==='face'&&'FaceDetector' in window){try{fd=new window.FaceDetector({fastMode:true,maxDetectedFaces:1})}catch(e){fd=null}}else fd=null;
    var key=kind==='eye'?(side==='L'?'eyeL':'eyeR'):kind;
    el=document.createElement('div');el.id='bccoach';el.dir=DIR;el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',T.t[key]||'');el.setAttribute('data-noi18n','');
    el.innerHTML='<div class="cv"><video playsinline muted autoplay></video><div class="cg '+(kind==='eye'?'eye':kind)+'"></div><div class="ct"></div><div class="cnum" aria-hidden="true"></div><div class="ch" role="status" aria-live="polite"></div></div>'+
      '<div class="cb"><button type="button" class="cbig" data-c="shot"></button><div class="crow"><button type="button" data-c="flip"></button><button type="button" data-c="nat"></button><button type="button" data-c="x"></button></div><div class="cs"></div></div>';
    $('.ct').textContent=T.t[key]||'';$('[data-c=shot]').textContent=T.shot;$('[data-c=flip]').textContent=T.flip;$('[data-c=nat]').textContent=T.nat;$('[data-c=x]').textContent=T.x;$('.cs').textContent=T.auto+' · '+T.priv;
    el.addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(!b)return;var c=b.getAttribute('data-c');
      if(c==='shot'){clearTimeout(countT);counting=true;shoot()}else if(c==='x')close();else if(c==='nat')native();else if(c==='flip'){clearTimeout(countT);count=0;counting=false;$('.cnum').textContent='';facing=facing==='user'?'environment':'user';startCam().catch(function(){failed()})}});
    el.querySelector('.cv').addEventListener('click',function(){if(counting&&count>0){clearTimeout(countT);counting=false;count=0;$('.cnum').textContent='';goodSince=0;pauseUntil=Date.now()+6000;hint(T.stopc,true)}});
    el.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();close()}});
    document.body.appendChild(el);document.documentElement.style.overflow='hidden';setTimeout(function(){var b=$('[data-c=shot]');b&&b.focus()},50);
    startCam().catch(function(){failed()});
    return true}
  window.__coach={open:open,close:close};
})();
