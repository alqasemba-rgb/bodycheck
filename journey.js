/* Guided journey for Body Check: one check per screen with a big bottom bar (Step N of M, Listen, Next, Skip),
   a Quick or Complete choice, a "Wellness Portrait" at the end, a privacy-safe share card, and a "track my report" chip.
   Plain text in Arabic, English and Spanish; i18n.js leaves it alone (data-noi18n). No scores are invented. */
(function(){
  var L=window.__LANG||'ar';if(['ar','en','es'].indexOf(L)<0)L='ar';
  var DIR=L==='ar'?'rtl':'ltr';
  var SITE='drqba-bodycheck.pages.dev';
  var PAY='https://link.clover.com/urlshortener/pdLmWm';
  var STAT=(/pages\.dev$|^localhost$|^127\.0\.0\.1$/.test(location.hostname)?'':'https://drqba-bodycheck.pages.dev')+'/api/status';
  var S={
    ar:{rec:'⭐ ننصح تبدأ فيه',qTm:'⏱ حوالي ٣ دقايق',fTm:'⏱ حوالي ١٠ دقايق',lock:'🔒 صورك ما تطلع من جوالك',chT:'كيف تحب تسوي فحصك؟',chSub:'تقدر تتوقف أو تتخطى أي خطوة. صورك تتحلل على جوالك وما تنرفع.',fam:'تقدمك محفوظ على هالجوال. ولو تحب، خلّ أحد من أهلك يمسك الجوال ويساعدك.',
      qT:'الفحص السريع',qD:'اللسان، العين اليمنى، العين اليسرى، والوجه · ٤ صور في ٣ خطوات',cT:'الفحص الكامل',cD:'يضيف القوام والنبض والتنفس والألم والمشاعر',
      step:'الخطوة',back:'رجوع',of:'من',next:'التالي',done:'خلصت ✓ التالي',skip:'تخطَّ',listen:'اسمع الخطوة',exit:'إنهاء وشوف النتيجة',cam:'📷 صوّر الحين',camV:'▶ ابدأ قياس النبض · ٤٠ ثانية',eyeR:'📷 العين اليمنى',eyeL:'📷 العين اليسرى',eyeRh:'العين اليمنى',eyeLh:'العين اليسرى',
      steps:{tongue:['فحص اللسان','طلّع لسانك قدام ضوء النهار، وصوّره من قريب.'],eye:['فحص العينين','صوّر كل عين لحالها من قريب في ضوء النهار: اليمين أول، بعدين اليسار. نزّل الجفن السفلي شوي.'],
        face:['قراءة الوجه','صوّر وجهك من قدام، بدون نظارة، في ضوء طبيعي.'],posture:['القوام','خلّ أحد يصوّرك واقف من قدام ومن الجنب، من الراس لين الرجول.'],
        vitals:['النبض والتنفس','حط وجهك قدام الكاميرا واجلس ثابت ٤٠ ثانية.'],pain:['الألم والمشاعر','اختار مكان الألم إذا فيه، وجاوب على الأسئلة القصيرة.']},
      pT:'صورة عافيتك',pSub:'لحظة تفهم فيها جسمك أكثر.',pDone:'سوّيت',pSkipped:'ما سوّيت',pNone:'ما سوّيت أي فحص بعد. صوّر صورة وحدة على الأقل عشان تطلع صورة عافيتك.',noneGo:'سوّ فحص اللسان',home:'ارجع للصفحة الرئيسية',
      pNote:'هذي ملاحظات عافية تثقيفية من القراءات التقليدية، مو تشخيص.',pPage:'🌿 افتح صفحتي الصحية — نتيجتك كاملة',pSample:'👀 شوف مثال لصفحتك الصحية',pOrder:'خلّ د. قاسم يراجع نتايجك بنفسه — ٣٩$',pOrderSub:'تقرير مكتوب خلال ٣ أيام عمل، واسترجاع كامل لو تأخر.',
      share:'شارك مع أحد تحبه',shareT:'خصصت وقت لنفسي اليوم.',shareS:'اكتشف صورة عافيتك. مجاناً.',shareBrand:'REMEDY WELLNESS · BODY CHECK',shareDone:'انحفظت الصورة ✓',
      again:'ارجع للفحوصات',track:'تقريرك',resume:'كمّل الدفع الآمن',recheck:'تحقق من حالة الدفع',resumeN:'الدفع ما تأكد للحين. نتايجك عندنا. إذا سكّرت صفحة Clover، كمّل من هنا. لا تسوي طلب ثاني. وإذا دفعت خلاص، نأكده خلال ساعة.',st:{paid:'تأكد الدفع ✓ · مراجعة د. قاسم الخطوة الجاية · متوقع قبل {d}',new:'وصلت نتايجك · ننتظر تأكيد الدفع من Clover',processed:'تأكد الدفع · مراجعة د. قاسم الخطوة الجاية · متوقع قبل {d}',review:'الدكتور يراجع نتايجك',sent:'تقريرك وصل إيميلك ✓',unpaid:'بانتظار الدفع',unknown:'جاري التحقق'},
      voice:'ar-SA',urgT:'لا تنتظر التقرير',urg:'نتايجك فيها علامة تحتاج فحص طبي. روح للطبيب أو الطوارئ الحين (٩١١ في أمريكا، أو رقم الطوارئ في بلدك). بعد ما ينفحص وضعك تقدر ترجع لنا.',priv:'🔒 صورتك تتحلل في متصفحك وما تنرفع لأي مكان.',mb:'حوالي {n} ميغا أول تنزيل، وتنحفظ على جوالك إذا سمح المتصفح. الأفضل على الواي فاي.',fail:'جوالك ما قدر يكمّل تحليل الصورة. صورتك ما انرفعت. جرّب الصورة مرة ثانية، أو كمّل بدون صور.',stopL:'وقّف',brand:'جسمك يستحق لحظة من اهتمامك.'},
    en:{rec:'⭐ Best place to start',qTm:'⏱ About 3 minutes',fTm:'⏱ About 10 minutes',lock:'🔒 Your photos never leave your phone',chT:'How would you like to do your check?',chSub:'You can pause or skip any step. Your photos are analyzed on your phone and never uploaded.',fam:'Your progress stays on this phone. If you like, ask a family member to hold the phone and help.',
      qT:'Quick check',qD:'Tongue, right eye, left eye and face · 4 photos in 3 steps',cT:'Complete check',cD:'Adds posture, pulse & breathing, pain and feelings',
      step:'Step',back:'Back',of:'of',next:'Next',done:'Done ✓ Next',skip:'Skip',listen:'Listen to this step',exit:'Finish & see my portrait',cam:'📷 Take the photo',camV:'▶ Start pulse reading · 40 seconds',eyeR:'📷 Right eye',eyeL:'📷 Left eye',eyeRh:'Right eye',eyeLh:'Left eye',
      steps:{tongue:['Tongue check','Stick out your tongue in daylight and take a close photo.'],eye:['Eye check','Photograph each eye on its own, close up, in daylight: right eye first, then left. Pull the lower lid down slightly.'],
        face:['Face reading','Take a front photo of your face, without glasses, in natural light.'],posture:['Posture','Ask someone to photograph you standing, from the front and the side, head to feet.'],
        vitals:['Pulse & breathing','Keep your face in front of the camera and sit still for 40 seconds.'],pain:['Pain & feelings','Choose where it hurts, if anywhere, and answer a few short questions.']},
      pT:'Your Wellness Portrait',pSub:'A moment to understand yourself better.',pDone:'Done',pSkipped:'Not done',pNone:'No checks completed yet. Add one photo to create your Wellness Portrait.',noneGo:'Complete the tongue check',home:'Return home',
      pNote:'These are educational wellness observations from traditional readings, not a diagnosis.',pPage:'🌿 Open my health page — your full result',pSample:'👀 See a sample health page',pOrder:'Have Dr. Qasem review your results personally — $39',pOrderSub:'Written report within 3 business days, full refund if late.',
      share:'Share with someone you care about',shareT:'I made time for myself today.',shareS:'Discover your own wellness portrait. Free.',shareBrand:'REMEDY WELLNESS · BODY CHECK',shareDone:'Image saved ✓',
      again:'Back to the checks',track:'Your report',resume:'Resume secure payment',recheck:'Check payment status',resumeN:'Payment not confirmed yet. We have your results. If you closed Clover, resume below. Please don’t create another order. If you already paid, we confirm it within the hour.',st:{paid:'Payment confirmed ✓ · Dr. Qasem’s review is next · expected by {d}',new:'Results received · waiting for Clover to confirm payment',processed:'Payment confirmed · Dr. Qasem’s review is next · expected by {d}',review:"Doctor is reviewing your results",sent:'Your report was emailed ✓',unpaid:'Awaiting payment',unknown:'Checking'},
      voice:'en-US',urgT:'Please don’t wait for a report',urg:'Your answers include a sign that needs medical care. Please see a doctor or call emergency services now (911 in the US, or your local emergency number). You can come back to us once you’ve been seen.',priv:'🔒 Your photo is analyzed in this browser and is not uploaded.',mb:'About {n} MB on first download. Saved on this phone when browser storage allows. Wi‑Fi recommended.',fail:'This phone couldn’t finish the photo analysis. Your photo was not uploaded. Try the photo again, or continue without photos.',stopL:'Stop listening',brand:'Your body deserves a moment of your attention.'},
    es:{rec:'⭐ Ideal para empezar',qTm:'⏱ Unos 3 minutos',fTm:'⏱ Unos 10 minutos',lock:'🔒 Sus fotos no salen de su teléfono',chT:'¿Cómo quiere hacer su revisión?',chSub:'Puede pausar u omitir cualquier paso. Sus fotos se analizan en su teléfono y nunca se suben.',fam:'Su progreso se queda en este teléfono. Si quiere, pida a un familiar que sostenga el teléfono y le ayude.',
      qT:'Revisión rápida',qD:'Lengua, ojo derecho, ojo izquierdo y cara · 4 fotos en 3 pasos',cT:'Revisión completa',cD:'Añade postura, pulso y respiración, dolor y emociones',
      step:'Paso',back:'Atrás',of:'de',next:'Siguiente',done:'Listo ✓ Siguiente',skip:'Omitir',listen:'Escuchar este paso',exit:'Terminar y ver mi retrato',cam:'📷 Tomar la foto',camV:'▶ Iniciar lectura del pulso · 40 segundos',eyeR:'📷 Ojo derecho',eyeL:'📷 Ojo izquierdo',eyeRh:'Ojo derecho',eyeLh:'Ojo izquierdo',
      steps:{tongue:['Revisión de la lengua','Saque la lengua con luz de día y tome una foto de cerca.'],eye:['Revisión de los ojos','Fotografíe cada ojo por separado, de cerca, con luz de día: primero el derecho y luego el izquierdo. Baje un poco el párpado inferior.'],
        face:['Lectura del rostro','Tome una foto de frente de su cara, sin lentes, con luz natural.'],posture:['Postura','Pida a alguien que le fotografíe de pie, de frente y de lado, de la cabeza a los pies.'],
        vitals:['Pulso y respiración','Mantenga la cara frente a la cámara y quédese quieto 40 segundos.'],pain:['Dolor y emociones','Elija dónde le duele, si le duele, y conteste unas preguntas cortas.']},
      pT:'Su Retrato de Bienestar',pSub:'Un momento para conocerse mejor.',pDone:'Hecho',pSkipped:'No hecho',pNone:'Aún no ha completado ninguna revisión. Añada una foto para crear su Retrato de Bienestar.',noneGo:'Hacer la revisión de la lengua',home:'Volver al inicio',
      pNote:'Son observaciones educativas de bienestar basadas en lecturas tradicionales, no un diagnóstico.',pPage:'🌿 Abrir mi página de salud — su resultado completo',pSample:'👀 Ver una página de salud de ejemplo',pOrder:'Que el Dr. Qasem revise sus resultados personalmente — $39',pOrderSub:'Informe escrito en 3 días hábiles, reembolso total si se retrasa.',
      share:'Compártalo con alguien que quiere',shareT:'Hoy me di un momento para mí.',shareS:'Descubra su retrato de bienestar. Gratis.',shareBrand:'REMEDY WELLNESS · BODY CHECK',shareDone:'Imagen guardada ✓',
      again:'Volver a las revisiones',track:'Su informe',resume:'Reanudar el pago seguro',recheck:'Verificar el estado del pago',resumeN:'El pago aún no está confirmado. Tenemos sus resultados. Si cerró Clover, reanude abajo. No cree otro pedido. Si ya pagó, lo confirmamos en una hora.',st:{paid:'Pago confirmado ✓ · la revisión del Dr. Qasem es lo siguiente · prevista para el {d}',new:'Resultados recibidos · esperando que Clover confirme el pago',processed:'Pago confirmado · la revisión del Dr. Qasem es lo siguiente · prevista para el {d}',review:'El doctor está revisando sus resultados',sent:'Su informe fue enviado por email ✓',unpaid:'Pago pendiente',unknown:'Verificando'},
      voice:'es-US',urgT:'No espere un informe',urg:'Sus respuestas incluyen una señal que necesita atención médica. Vea a un médico o llame a emergencias ahora (911 en EE. UU. o el número de emergencias de su país). Puede volver con nosotros después de que lo atiendan.',priv:'🔒 Su foto se analiza en este navegador y no se sube.',mb:'Unos {n} MB en la primera descarga. Se guarda en este teléfono si el navegador lo permite. Se recomienda Wi‑Fi.',fail:'Este teléfono no pudo terminar el análisis de la foto. Su foto no se subió. Intente la foto otra vez o continúe sin fotos.',stopL:'Dejar de escuchar',brand:'Su cuerpo merece un momento de su atención.'}
  }[L];
  var PLANS={quick:['tongue','eye','face'],full:['tongue','eye','face','posture','vitals','pain']};
  var RES={tongue:'tr',eye:'er',face:'fr',posture:'pr',vitals:'vres',pain:'pres'};
  var INP={tongue:'tf',eye:'ef',face:'ff'};
  var MB={tongue:29,eye:24,face:26,posture:12,vitals:4};
  var J=null,EYE={side:'R',R:null,L:null,busy:false};
  function eyeBusy(){var el=document.getElementById('er');var t=(el&&el.innerText)||'';return /جاري التحليل|Analyzing|Analizando/.test(t)}
  function eyeTick(){if(!J||J.plan[J.i]!=='eye'||!EYE.busy||eyeBusy())return;var el=document.getElementById('er');if(!el||!hasResult('eye'))return;EYE.busy=false;
    var strip=function(h){var d=document.createElement('div');d.innerHTML=h;d.querySelectorAll('.ptrad').forEach(function(x){x.remove()});return d.innerHTML};if(EYE.side==='R'){EYE.R=strip(el.innerHTML);EYE.side='L'}else{EYE.L=strip(el.innerHTML);EYE.side='done';el.innerHTML='<h4 class="jeyeh">'+esc(S.eyeRh)+'</h4>'+EYE.R+'<h4 class="jeyeh">'+esc(S.eyeLh)+'</h4>'+EYE.L}}
  setInterval(eyeTick,700);/* {plan:[...], i:0, done:{}, skipped:{}} */
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  /* switch the visible section without the tab click, so the site does not pre-download every model for steps the person may skip;
     models download when the photo is chosen */
  function stopVitals(){var v=document.querySelector('section#vitals.on');var b=document.getElementById('vstop');if(v&&b&&!b.hidden&&!b.disabled)try{b.click()}catch(e){}}
  function tab(t){if(t!=='vitals')stopVitals();document.querySelectorAll('.tabs button[data-t]').forEach(function(x){x.classList.toggle('on',x.getAttribute('data-t')===t)});document.querySelectorAll('section').forEach(function(x){x.classList.toggle('on',x.id===t)});var el=document.getElementById(t);if(el)setTimeout(function(){var y=el.getBoundingClientRect().top+scrollY-12;scrollTo({top:Math.max(0,y),behavior:'smooth'})},90)}
  function hasResult(t){var el=document.getElementById(RES[t]);if(!el)return false;var txt=(el.innerText||'').trim();if(txt.length<20)return false;
    var items=el.querySelectorAll('.item');if(items.length&&[].every.call(items,function(i){return i.children.length===1&&i.firstElementChild.classList.contains('note')||(INP[t]&&(i.classList.contains('flag')||i.classList.contains('amber')))}))return false;return true}
  function speak(text){try{var s=window.speechSynthesis;if(!s)return;s.cancel();var u=new SpeechSynthesisUtterance(text);u.lang=S.voice;u.rate=.92;
      var v=(s.getVoices()||[]).filter(function(x){return x.lang&&x.lang.toLowerCase().indexOf(S.voice.slice(0,2))===0})[0];if(v)u.voice=v;s.speak(u)}catch(e){}}
  /* ---- dialogs (reuse premium.js dialog look) ---- */
  function dlg(id,html){var d=document.getElementById(id);if(d)d.remove();d=document.createElement('div');d.id=id;d.className='pdlg jdlg';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby',id+'-h');d.setAttribute('data-noi18n','1');d.dir=DIR;
    d.innerHTML='<div class="pbox"><button class="px" type="button" aria-label="×">×</button>'+html+'</div>';document.body.appendChild(d);var hh=d.querySelector('h2');if(hh)hh.id=id+'-h';inert(true);
    d.querySelector('.px').onclick=function(){close(d)};d.addEventListener('click',function(e){if(e.target===d)close(d)});document.body.style.overflow='hidden';setTimeout(function(){var b=d.querySelector('.jfocus')||d.querySelector('.px');b&&b.focus()},30);return d}
  function inert(on){[].forEach.call(document.body.children,function(c){if(c.classList&&(c.classList.contains('pdlg')||c.id==='jbar'))return;try{if(on)c.setAttribute('inert','');else c.removeAttribute('inert')}catch(e){}})}
  function close(d){d.remove();if(!document.querySelector('.pdlg:not([hidden])')){document.body.style.overflow='';inert(false)}}
  function chooser(){var d=dlg('jchoose','<h2>'+esc(S.chT)+'</h2><div class="pmeta">'+esc(S.chSub)+'</div>'+
      '<div class="jhero" aria-hidden="true"><span>👅</span><span>👁️</span><span>🙂</span><span>🧍</span><span>❤️</span></div>'+
      '<div class="jopts"><button class="jopt jrec jfocus" type="button" data-j="quick"><i class="jbadge">'+esc(S.rec)+'</i><span class="jic" aria-hidden="true">⚡</span><span class="jtx"><b>'+esc(S.qT)+'</b><span>'+esc(S.qD)+'</span><em class="jchips"><i>'+esc(S.qTm)+'</i><i>👅 👁️ 👁️ 🙂</i></em></span><span class="jgo" aria-hidden="true">›</span></button>'+
      '<button class="jopt" type="button" data-j="full"><span class="jic" aria-hidden="true">🌿</span><span class="jtx"><b>'+esc(S.cT)+'</b><span>'+esc(S.cD)+'</span><em class="jchips"><i>'+esc(S.fTm)+'</i><i>🧍 ❤️ 🫁 💭</i></em></span><span class="jgo" aria-hidden="true">›</span></button></div>'+
      '<p class="jlock">'+esc(S.lock)+'</p><p class="pmeta">'+esc(S.fam)+'</p><p class="jbrand">'+esc(S.brand)+'</p>');
    d.querySelectorAll('[data-j]').forEach(function(b){b.onclick=function(){close(d);start(b.getAttribute('data-j'))}})}
  /* ---- the bottom bar ---- */
  function bar(){var b=document.getElementById('jbar');if(b)return b;b=document.createElement('div');b.id='jbar';b.dir=DIR;b.setAttribute('data-noi18n','1');b.setAttribute('role','region');
    b.innerHTML='<div class="jtop"><button type="button" class="jexit" id="jprev">'+esc(S.back)+'</button><span class="jstep" id="jstep"></span><span class="jdots" id="jdots"></span><button type="button" class="jexit" id="jexit">'+esc(S.exit)+'</button></div>'+
      '<div class="jtitle" id="jtitle"></div><div class="jtip" id="jtip"></div><div class="jpriv" id="jpriv">'+esc(S.priv)+'</div>'+
      '<div class="jbtns"><button type="button" class="jb jcam" id="jcam">'+esc(S.cam)+'</button><button type="button" class="jb jlis" id="jlis" aria-label="'+esc(S.listen)+'"><span aria-hidden="true">🔊 </span><span class="jlt">'+esc(S.listen)+'</span></button></div>'+
      '<div class="jbtns"><button type="button" class="jb jskip" id="jskip">'+esc(S.skip)+'</button><button type="button" class="jb jnext" id="jnext">'+esc(S.next)+'</button></div>';
    document.body.appendChild(b);
    b.querySelector('#jnext').onclick=function(){if(hasResult(J.plan[J.i]))J.done[J.plan[J.i]]=1;step(J.i+1)};
    b.querySelector('#jskip').onclick=function(){J.skipped[J.plan[J.i]]=1;step(J.i+1)};
    b.querySelector('#jexit').onclick=function(){finish()};
    b.querySelector('#jprev').onclick=function(){if(J&&J.i>0)step(J.i-1)};
    b.querySelector('#jlis').onclick=function(){var bt=this;window.__jSpeak=true;try{if(window.speechSynthesis&&window.speechSynthesis.speaking){window.speechSynthesis.cancel();bt.querySelector('.jlt').textContent=S.listen;return}}catch(e){}var s=S.steps[J.plan[J.i]];speak(s[0]+'. '+s[1]);bt.querySelector('.jlt').textContent=S.stopL;var iv=setInterval(function(){try{if(!window.speechSynthesis.speaking){bt.querySelector('.jlt').textContent=S.listen;clearInterval(iv)}}catch(e){clearInterval(iv)}},500)};
    b.querySelector('#jcam').onclick=function(){var id=INP[J.plan[J.i]];var inp=id&&document.getElementById(id);if(J.plan[J.i]==='eye'&&EYE.side==='done'){EYE={side:'R',R:null,L:null,busy:false}}if(J.plan[J.i]==='eye')EYE.busy=true;if(inp){inp.value='';if(window.__coach&&window.__coach.open(J.plan[J.i],inp,EYE.side))return;inp.click();return}
      if(J.plan[J.i]==='vitals'){var v=document.getElementById('vcam');if(v){v.click();v.scrollIntoView({behavior:'smooth',block:'center'})}return}
      var sec=document.getElementById(J.plan[J.i]);sec&&sec.scrollIntoView({behavior:'smooth',block:'start'})};
    return b}
  function nn(n){return S.voice&&S.voice.indexOf('ar')===0?String(n).replace(/\d/g,function(c){return '٠١٢٣٤٥٦٧٨٩'[c]}):String(n)}
  function rejWhy(t){try{var el=document.getElementById(RES[t]);if(!el)return '';var f=el.querySelector('.item.flag,.item.amber');if(!f)return '';var x=(f.innerText||'').replace(/\s+/g,' ').trim();if(!x)return '';if(x.length>170)x=x.slice(0,167)+'…';
    var ar=S.voice&&S.voice.indexOf('ar')===0;return x+(ar?' · اضغط زر التصوير وصوّر مرة ثانية، أو تخطَّ الخطوة.':' · Tap the photo button to retake, or skip this step.')}catch(e){return ''}}
  function paint(){if(!J)return;var t=J.plan[J.i],s=S.steps[t],ok=hasResult(t);
    document.getElementById('jstep').textContent=S.step+' '+nn(J.i+1)+' '+S.of+' '+nn(J.plan.length);
    document.getElementById('jdots').innerHTML=J.plan.map(function(p,k){return '<i class="'+(k<J.i?'d':k===J.i?'c':'')+'"></i>'}).join('');
    document.getElementById('jtitle').textContent=s[0];document.getElementById('jtip').textContent=failed(t)?(rejWhy(t)||S.fail):s[1];
    var nx=document.getElementById('jnext');nx.textContent=ok?S.done:S.next;nx.classList.toggle('jok',ok);nx.disabled=!ok;nx.setAttribute('aria-disabled',String(!ok));
    document.getElementById('jprev').hidden=J.i===0;var cam=document.getElementById('jcam');cam.hidden=!(INP[t]||t==='vitals');cam.textContent=t==='eye'?(EYE.side==='L'?S.eyeL:EYE.side==='done'?'✓ '+S.eyeRh+' · '+S.eyeLh:S.eyeR):t==='vitals'?S.camV:S.cam;var pv=document.getElementById('jpriv');pv.hidden=!(INP[t]||t==='vitals'||t==='posture');var mb=MB[t];pv.textContent=S.priv+(mb&&!seen(t)?' '+S.mb.replace('{n}',L==='ar'?String(mb).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]}):mb):'');}
  function failed(t){if(!INP[t])return false;var el=document.getElementById(RES[t]);if(!el)return false;var its=el.querySelectorAll('.item');return its.length>0&&[].every.call(its,function(i){return i.classList.contains('flag')||i.classList.contains('amber')})}
  function seen(t){try{var k={tongue:'tongue',eye:'eye',face:'skin',posture:'pose',vitals:'face'}[t];return !!localStorage.getItem('bc_mdl_'+k)}catch(e){return false}}
  function start(plan){J={plan:PLANS[plan]||PLANS.quick,i:0,done:{},skipped:{},kind:plan};try{localStorage.setItem('bc_journey',plan)}catch(e){}
    document.documentElement.classList.add('jmode');bar();step(0)}
  function step(i){if(i>=J.plan.length){finish();return}J.i=i;tab(J.plan[i]);paint();try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}}
  setInterval(function(){if(J)paint()},1200);
  function finish(){stopVitals();var plan=J?J.plan:PLANS.full;if(J&&hasResult(J.plan[J.i]))J.done[J.plan[J.i]]=1;
    document.documentElement.classList.remove('jmode');var b=document.getElementById('jbar');if(b)b.remove();
    portrait(plan);J=null}
  function redFlag(){try{var bp=(window.BCS||{}).pain;if(bp&&(Array.isArray(bp.rf)?bp.rf.length>0:!!bp.rf))return true}catch(e){}
    try{if(window.__labsResult&&window.__labsResult().some(function(x){return x.crit}))return true}catch(e){}
    var re=/(الطوارئ|٩١١|911|emergenc|urgencias)/i;return ['pres','wres','vres','tr','er','fr','pr'].some(function(id){var el=document.getElementById(id);return el&&[].some.call(el.querySelectorAll('.item.flag'),function(i){return re.test(i.innerText||'')})})}
  window.__bcRedFlag=redFlag;
  function firstLines(t){var el=document.getElementById(RES[t]);if(!el)return '';var it=el.querySelector('.item b, .item, li, p');var s=((it&&it.innerText)||el.innerText||'').replace(/\s+/g,' ').trim();return s.length>150?s.slice(0,147)+'…':s}
  function portrait(plan){var all=['tongue','eye','face','posture','vitals','pain'];var any=false;
    var rows=all.filter(function(t){return plan.indexOf(t)>=0||hasResult(t)}).map(function(t){var ok=hasResult(t);if(ok)any=true;
      return '<li class="'+(ok?'jdone':'jskipd')+'"><b>'+esc(S.steps[t][0])+'</b><span class="jst">'+esc(ok?S.pDone:S.pSkipped)+'</span>'+(ok?'<div class="jobs">'+esc(firstLines(t))+'</div>':'')+'</li>'}).join('');
    var d=dlg('jportrait','<span class="ptag">REMEDY WELLNESS</span><h2>'+esc(S.pT)+'</h2><div class="pmeta">'+esc(S.pSub)+'</div>'+
      (any?'<ul class="jlist">'+rows+'</ul><p class="pnote">'+esc(S.pNote)+'</p>':'<p class="jnone">'+esc(S.pNone)+'</p><div class="prow"><button class="pa pri jfocus" type="button" id="jnonego">'+esc(S.noneGo)+'</button><button class="pa" type="button" id="jhome">'+esc(S.home)+'</button><button class="pa" type="button" id="jsample">'+esc(S.pSample)+'</button></div>')+
      (redFlag()?'<div class="pemerg jurg"><b>'+esc(S.urgT)+'</b><br>'+esc(S.urg)+'</div>':any?'<div class="prow"><button class="pa pri jfocus" type="button" id="jpage">'+esc(S.pPage)+'</button></div><div class="prow"><button class="pa" type="button" id="jorder">'+esc(S.pOrder)+'</button></div><div class="pmeta">'+esc(S.pOrderSub)+'</div>':'')+
      (any?'<div class="prow"><button class="pa" type="button" id="jshare">'+esc(S.share)+'</button><button class="pa" type="button" id="jback">'+esc(S.again)+'</button></div><div class="pmsg" id="jsmsg" role="status"></div>':''));
    var o=d.querySelector('#jorder');if(o)o.onclick=function(){close(d);if(window.__premium){window.__premium.show(window.__premium.order())}};
    var pg=d.querySelector('#jpage');if(pg)pg.onclick=function(){close(d);var f='';try{f=JSON.parse(localStorage.getItem('bc_sex')||'""')==='f'?'f.html':''}catch(e){}location.href='page/'+f};var sh=d.querySelector('#jshare');if(sh)sh.onclick=function(){shareCard()};
    var bk=d.querySelector('#jback');if(bk)bk.onclick=function(){close(d);var t=document.querySelector('.tabs');t&&t.scrollIntoView({behavior:'smooth'})};
    var ng=d.querySelector('#jnonego');if(ng)ng.onclick=function(){close(d);start('quick')};
    var smp=d.querySelector('#jsample');if(smp)smp.onclick=function(){close(d);location.href='page/'};var hm=d.querySelector('#jhome');if(hm)hm.onclick=function(){close(d);scrollTo({top:0,behavior:'smooth'})}}
  /* ---- privacy-safe share card: no photos, no findings, no health data ---- */
  function wrap(ctx,text,x,y,maxW,lh){var words=text.split(' '),line='',lines=[];words.forEach(function(w){var t=line?line+' '+w:w;if(ctx.measureText(t).width>maxW&&line){lines.push(line);line=w}else line=t});if(line)lines.push(line);
    lines.forEach(function(l,k){ctx.fillText(l,x,y+k*lh)});return y+lines.length*lh}
  function shareCard(){var W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
    var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0f2a2e');g.addColorStop(1,'#1d4a46');x.fillStyle=g;x.fillRect(0,0,W,H);
    x.strokeStyle='rgba(212,175,108,.55)';x.lineWidth=3;x.strokeRect(48,48,W-96,H-96);
    x.direction=DIR;x.textAlign='center';var cx=W/2,fam=L==='ar'?'"IBM Plex Sans Arabic","Geeza Pro","Noto Naskh Arabic",sans-serif':'Georgia,"Times New Roman",serif';
    x.fillStyle='#d4af6c';x.font='600 34px '+fam;x.fillText(S.shareBrand,cx,170);
    x.beginPath();x.arc(cx,420,120,0,Math.PI*2);x.strokeStyle='rgba(212,175,108,.8)';x.lineWidth=4;x.stroke();
    x.beginPath();x.arc(cx,420,78,0,Math.PI*2);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=2;x.stroke();
    x.fillStyle='#ffffff';x.font='700 70px '+fam;var y=wrap(x,S.shareT,cx,700,W-200,90);
    x.fillStyle='rgba(255,255,255,.82)';x.font='400 44px '+fam;y=wrap(x,S.shareS,cx,y+40,W-220,62);
    x.fillStyle='#d4af6c';x.font='600 40px '+fam;x.fillText(S.brand,cx,1110);
    x.fillStyle='rgba(255,255,255,.9)';x.font='600 38px Helvetica,Arial,sans-serif';x.direction='ltr';x.fillText(SITE,cx,1200);
    var msg=document.getElementById('jsmsg');
    c.toBlob(function(blob){if(!blob)return;var file=null;try{file=new File([blob],'body-check.png',{type:'image/png'})}catch(e){}
      var data={title:'Body Check',text:S.shareT+' '+S.shareS,url:'https://'+SITE+'/?lang='+L};
      if(file&&navigator.canShare&&navigator.canShare({files:[file]})){navigator.share(Object.assign({files:[file]},data)).catch(function(){})}
      else if(navigator.share){navigator.share(data).catch(function(){})}
      else{var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='body-check.png';document.body.appendChild(a);a.click();a.remove();if(msg){msg.textContent=S.shareDone;msg.className='pmsg pok'}}},'image/png')}
  /* ---- track my report ---- */
  function due(){var t=0;try{t=+localStorage.getItem('bc_order_at')||Date.now()}catch(e){t=Date.now()}var d=new Date(t),n=0;while(n<3){d.setDate(d.getDate()+1);var w=d.getDay();if(w!==0&&w!==6)n++}try{return d.toLocaleDateString(L==='ar'?'ar':L,{weekday:'long',month:'long',day:'numeric'})}catch(e){return d.toDateString()}}
  function track(){var key=null,order=null;try{key=localStorage.getItem('bc_order_key');order=localStorage.getItem('bc_order')}catch(e){}if(!key||!order)return;
    var chip=document.getElementById('jtrack');if(!chip){chip=document.createElement('button');chip.type='button';chip.id='jtrack';chip.dir=DIR;chip.setAttribute('data-noi18n','1');document.body.appendChild(chip);
      chip.onclick=function(){chip.classList.toggle('open');var rp=document.getElementById('jresume');if(rp)rp.classList.toggle('show',chip.classList.contains('open'))}}
    chip.innerHTML='<b>'+esc(S.track)+'</b> <span dir="ltr">'+esc(order)+'</span><span class="jtst">'+esc(S.st.unknown)+'</span>';
    fetch(STAT+'?key='+encodeURIComponent(key),{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){var st=(j&&j.status)||'unknown';var e=chip.querySelector('.jtst');if(e)e.textContent=(S.st[st]||S.st.unknown).replace('{d}',due());chip.setAttribute('data-st',st);var rp=document.getElementById('jresume');if(st==='new'||st==='unpaid'){if(!rp){rp=document.createElement('div');rp.id='jresume';rp.dir=DIR;rp.setAttribute('data-noi18n','1');rp.innerHTML='<p>'+esc(S.resumeN)+'</p><a class="pa pri" href="'+PAY+'" target="_blank" rel="noopener">'+esc(S.resume)+'</a><button type="button" class="pa" id="jrecheck">'+esc(S.recheck)+'</button>';document.body.appendChild(rp);rp.querySelector('#jrecheck').onclick=function(){track()};var ra=rp.querySelector('a.pri');ra.onclick=function(ev){if(!window.__payLink)return;ev.preventDefault();var w=null;try{w=window.open('about:blank','_blank')}catch(x){}var em='',nm='';try{em=localStorage.getItem('bc_order_email')||'';nm=localStorage.getItem('bc_order_name')||''}catch(x){}window.__payLink(key,em,nm).then(function(h){if(w&&!w.closed){try{w.location.href=h;return}catch(x){}}location.href=h})}}}else if(rp)rp.remove()}).catch(function(){})}
  window.addEventListener('bc-order',function(){setTimeout(track,400)});
  if(/[?&]paid=BC-/.test(location.search)){[1500,5000,12000,30000].forEach(function(t){setTimeout(track,t)});setTimeout(function(){var c=document.getElementById('jtrack');if(c&&!c.classList.contains('open'))c.click()},1600)}
  /* ---- hook the hero start button ---- */
  function hook(){var go=document.querySelector('header.hero .bgo');if(!go||go.getAttribute('data-j'))return !!go;go.setAttribute('data-j','1');
    go.addEventListener('click',function(e){e.preventDefault();e.stopImmediatePropagation();chooser()},true);return true}
  function boot(){var n=0;(function t(){if(!hook()&&++n<40)setTimeout(t,300)})();track();
    if(/[?&]start=(quick|full)\b/.test(location.search))setTimeout(function(){start(RegExp.$1)},900)}
  window.__jInert=inert;
  window.__journey={start:start,chooser:chooser,portrait:function(){portrait(PLANS.full)},share:shareCard};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
