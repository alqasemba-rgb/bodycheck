/* Premium layer for Body Check: who reviews (doctor card), the $39 doctor-reviewed report offer,
   a sample report, the order steps (Clover payment link), and an "explore more" fold for the promo cards.
   Text is written here in Arabic, English and Spanish and shown for the page language, so i18n.js leaves it alone (data-noi18n). */
(function(){
  var L=window.__LANG||'ar';if(['ar','en','es'].indexOf(L)<0)L='ar';
  var DIR=L==='ar'?'rtl':'ltr';
  if(document.documentElement.classList.contains('brand')&&!document.getElementById('pcss')){var c=document.createElement('link');c.id='pcss';c.rel='stylesheet';c.href='premium.css?v=5';document.head.appendChild(c)}
  var PAY='https://link.clover.com/urlshortener/pdLmWm';
  var MAIL='info@drqba.com';
  var PHOTO='dr-qasem.webp';
  var T={
    ar:{
      lede:'لسانك، وعينك، ووجهك، وقوامك، ونبضك، ومشاعرك… تقراها لك المدرسة الصينية والكورية والعربية. صورك تتحلل على جوالك وما تنرفع لأي مكان.',
      emerg:'للحالات الطارئة: إذا عندك ألم في الصدر، أو ضيق تنفس شديد، أو إغماء، أو علامات جلطة، اتصل بالطوارئ (٩١١ أو رقم الطوارئ في بلدك) فوراً. هذا الفحص مو للحالات الطارئة.',
      fPriv:'الخصوصية',fTerms:'الشروط',fRef:'الاسترجاع',fCont:'تواصل',
      pT:'الخصوصية والشروط',
      pPriv:['الفحص المجاني يصير كله على جهازك: صورك وإجاباتك ما تنرفع لنا ولا لأي سيرفر.','إذا طلبت التقرير المدفوع، أنت اللي تختار ترسل لنا ملف نتايجك بالإيميل، ونستخدمه بس عشان نكتب تقريرك.','الدفع يتم عن طريق Clover، وإحنا ما نشوف بيانات بطاقتك.','تقدر تطلب حذف ملفك وتقريرك في أي وقت بإيميل إلى info@drqba.com.'],
      pTerms:['Body Check إرشاد عافية تثقيفي مبني على مدارس الطب التقليدي وملاحظات القوام. مو تشخيص ولا علاج، وما يغني عن زيارة طبيبك.','القراءات التقليدية (اللسان والعين والمزاج) تُعرض كما وردت في مصادرها، وما هي قياسات طبية.','الخدمة للبالغين ١٨ سنة وفوق.'],
      pRef:['سعر التقرير ٣٩ دولار أمريكي.','يبدأ وقت التسليم من وصول ملف نتايجك وإيصال الدفع، ويوصلك التقرير خلال ٣ أيام عمل.','إذا ما وصلك التقرير خلال ٧ أيام عمل، نرجع لك المبلغ كامل على نفس البطاقة. اطلبه بإيميل إلى info@drqba.com.'],
      pCont:['Remedy Wellness · 1820 Clear Lake Ave، ميلبيتاس، كاليفورنيا','الإيميل: info@drqba.com'],
      go:'ابدأ فحصك المجاني',sample:'شوف نموذج التقرير',
      docName:'د. قاسم الصواد',docCred:'حاصل على دكتوراه في الكايروبراكتك',docRole:'يجمع بين العافية الوظيفية والشمولية · عضو معهد علوم الببتيدات',docPlace:'Remedy Wellness · ميلبيتاس، كاليفورنيا',
      ok:'مراجعة شخصية',oTitle:'تقرير عافية يراجعه الدكتور',oPrice:'$39',
      oText:'د. قاسم يقرا نتايج فحصك بنفسه ويكتب لك تقرير وخطة عملية للأكل والحركة والنوم. إرشاد عافية تثقيفي، مو تشخيص.',
      oList:['يراجعه الدكتور شخصياً','يوصلك خلال ٣ أيام عمل','استرجاع كامل لو ما وصل خلال ٧ أيام عمل'],oBtn:'اطلب تقريرك',
      explore:'استكشف أكثر: التحاليل، الدماغ، صيدلية المطبخ',
      ordT:'اطلب تقريرك المكتوب',ordSub:'أربع خطوات بسيطة. الدفع آمن عبر Clover.',
      s1:'سوّ الفحص المجاني',s1d:'كل ما زادت الأقسام اللي تسويها (اللسان، العين، القوام، النبض، المشاعر) صار التقرير أشمل.',s1b:'ابدأ الفحص',
      s2:'ادفع ٣٩ دولار',s2d:'تنفتح صفحة دفع Clover الآمنة. يظهر الدفع في كشف حسابك باسم عيادتنا: UNLTD CHIRO (Unlimited Chiropractic).',s2b:'ادفع ٣٩$ عبر Clover',
      s3:'أرسل لنا ملف نتايجك',s3d:'افتح «التقرير الكامل» واحفظه PDF، وأرسله مع إيصال الدفع إلى '+MAIL+'. لا ترسل صور ولا ملفات تحاليل؛ ملف النتايج يكفي.',s3b:'افتح التقرير الكامل',s3m:'أرسل بالإيميل',
      s4:'يوصلك تقريرك',s4d:'تقرير مكتوب وخطة لأربعة أسابيع على إيميلك خلال ٣ أيام عمل.',
      fine:'إذا ما وصلك التقرير خلال ٧ أيام عمل نرجع لك المبلغ كامل. هذا إرشاد عافية تثقيفي يعتمد على مدارس الطب التقليدي، مو تشخيص ولا علاج، وما يغني عن زيارة طبيبك. إذا شفنا في نتايجك شي يحتاج طبيب، نقولك بوضوح.',
      mailSubj:'Body Check — طلب تقرير يراجعه الدكتور',mailBody:'السلام عليكم،\nمرفق ملف نتايجي (PDF) وإيصال الدفع.\nالاسم:\nرقم الإيصال:\n',
      smT:'نموذج تقرير',smTag:'نموذج · بيانات شخص افتراضي',smMeta:'هذا شكل التقرير اللي يوصلك. الأرقام والملاحظات هنا تجريبية.',
      h1:'الخلاصة',p1:'نمط عام: تعب آخر النهار، شد في الرقبة والكتفين، وهضم ثقيل بعد الأكل. النمط ظهر في أكثر من مصدر: اللسان والقوام والأسئلة.',
      h2:'وش لاحظنا',l2:['اللسان: طبقة بيضاء خفيفة وأطراف عليها آثار أسنان. في الطب الصيني التقليدي تُقرأ كإشارة لبطء الهضم والرطوبة.','القوام: الرأس متقدم للأمام شوي والكتف اليمين أعلى من اليسار.','النبض: نبض الراحة ٧٨، ضمن الطبيعي.','المشاعر: ضغط شغل مستمر، والتوتر يتجمع في الرقبة.'],
      h3:'خطتك لأربعة أسابيع',l3:['الأكل: فطور دافي (شوربة أو شوفان بالزنجبيل)، وتقليل البارد والسكر بالليل.','الحركة: تمرين سحب الذقن للخلف ١٠ مرات، ٣ مرات باليوم، ومشي ٢٠ دقيقة بعد الغدا.','النوم: آخر شاشة قبل النوم بساعة، ونفس موعد النوم كل يوم.','بعد أسبوعين: أعد الفحص وقارن.'],
      h4:'متى تراجع طبيب',p4:'إذا صار ألم الرقبة ينزل للذراع، أو فيه خدر أو ضعف، أو تعب ما يتحسن، راجع طبيبك.',
      sig:'د. قاسم الصواد',sigSub:'دكتوراه في الكايروبراكتك · Remedy Wellness، ميلبيتاس',
      smFine:'إرشاد عافية تثقيفي مبني على مدارس الطب التقليدي (الصيني والكوري والعربي) وعلى ملاحظات القوام، مو تشخيص ولا علاج.',
      smBtn:'اطلب تقريرك — ٣٩$',close:'إغلاق'
    },
    en:{
      lede:'Your tongue, eye, face, posture, pulse and emotions… read for you by the Chinese, Korean and Arabic schools. Your photos are analysed on your phone and never uploaded.',
      emerg:'Emergencies: if you have chest pain, severe shortness of breath, fainting or signs of a stroke, call 911 (or your local emergency number) now. This check is not for emergencies.',
      fPriv:'Privacy',fTerms:'Terms',fRef:'Refunds',fCont:'Contact',
      pT:'Privacy & terms',
      pPriv:['The free check runs entirely on your device: your photos and answers are not uploaded to us or to any server.','If you order the paid report, you choose to email us your results file, and we use it only to write your report.','Payment is handled by Clover; we never see your card details.','You can ask us to delete your file and report at any time by emailing info@drqba.com.'],
      pTerms:['Body Check is educational wellness guidance based on traditional medicine schools and posture observations. It is not a diagnosis or treatment and does not replace seeing your doctor.','Traditional readings (tongue, eye, temperament) are presented as their sources describe them; they are not medical measurements.','For adults 18 and over.'],
      pRef:['The report costs $39 USD.','Delivery time starts when your results file and payment receipt arrive; your report arrives within 3 business days.','If your report has not arrived within 7 business days, we refund you in full to the same card. Ask by emailing info@drqba.com.'],
      pCont:['Remedy Wellness · 1820 Clear Lake Ave, Milpitas, California','Email: info@drqba.com'],
      go:'Start my free check',sample:'See a sample report',
      docName:'Dr. Qasem Al Sawad',docCred:'Holder of a Doctorate of Chiropractic (D.C.)',docRole:'Integrating functional and holistic wellness · Peptide Science Institute member',docPlace:'Remedy Wellness · Milpitas, California',
      ok:'Personal review',oTitle:'Doctor-reviewed wellness report',oPrice:'$39',
      oText:'Dr. Qasem reads your check results himself and writes you a report with a practical food, movement and sleep plan. Educational wellness guidance, not a diagnosis.',
      oList:['Reviewed by the doctor personally','Delivered within 3 business days','Full refund if not delivered in 7 business days'],oBtn:'Order my report',
      explore:'Explore more: labs, brain, kitchen pharmacy',
      ordT:'Order your written report',ordSub:'Four simple steps. Secure payment through Clover.',
      s1:'Do the free check',s1d:'The more sections you complete (tongue, eye, posture, pulse, emotions), the fuller your report.',s1b:'Start the check',
      s2:'Pay $39',s2d:'Clover’s secure payment page opens. The charge shows on your statement under our clinic’s name: UNLTD CHIRO (Unlimited Chiropractic).',s2b:'Pay $39 with Clover',
      s3:'Send us your results file',s3d:'Open “Full report”, save it as PDF and email it with your payment receipt to '+MAIL+'. Please don’t send photos or lab files — the results file is enough.',s3b:'Open full report',s3m:'Send by email',
      s4:'Receive your report',s4d:'A written report and a four-week plan in your inbox within 3 business days.',
      fine:'If your report hasn’t arrived within 7 business days, we refund you in full. This is educational wellness guidance drawn from traditional medicine schools — not a diagnosis or treatment, and not a substitute for seeing your doctor. If we see anything in your results that needs a physician, we’ll tell you clearly.',
      mailSubj:'Body Check — doctor-reviewed report order',mailBody:'Hello,\nAttached are my results (PDF) and my payment receipt.\nName:\nReceipt number:\n',
      smT:'Sample report',smTag:'Sample · fictional person',smMeta:'This is what your report looks like. The numbers and notes here are made up.',
      h1:'Summary',p1:'Overall pattern: afternoon fatigue, tight neck and shoulders, and heavy digestion after meals. The pattern showed up in more than one source: tongue, posture and questionnaire.',
      h2:'What we noticed',l2:['Tongue: a thin white coating with scalloped edges. Traditional Chinese medicine reads this as a sign of sluggish digestion and dampness.','Posture: head slightly forward, right shoulder higher than the left.','Pulse: resting pulse 78, within the normal range.','Emotions: ongoing work stress, with tension collecting in the neck.'],
      h3:'Your four-week plan',l3:['Food: a warm breakfast (soup or oats with ginger), and less cold food and sugar at night.','Movement: chin tucks, 10 reps 3 times a day, plus a 20-minute walk after lunch.','Sleep: last screen an hour before bed, and the same bedtime every day.','After two weeks: repeat the check and compare.'],
      h4:'When to see a doctor',p4:'If neck pain spreads into the arm, or there’s numbness, weakness, or fatigue that doesn’t improve, see your doctor.',
      sig:'Dr. Qasem Al Sawad',sigSub:'Doctorate of Chiropractic · Remedy Wellness, Milpitas',
      smFine:'Educational wellness guidance based on traditional medicine schools (Chinese, Korean and Arabic) and posture observations — not a diagnosis or treatment.',
      smBtn:'Order my report — $39',close:'Close'
    },
    es:{
      lede:'Tu lengua, tu ojo, tu rostro, tu postura, tu pulso y tus emociones… leídos por las escuelas china, coreana y árabe. Tus fotos se analizan en tu teléfono y nunca se suben.',
      emerg:'Emergencias: si tienes dolor de pecho, falta de aire intensa, desmayo o signos de un derrame cerebral, llama al 911 (o al número de emergencias de tu país) ahora. Este chequeo no es para emergencias.',
      fPriv:'Privacidad',fTerms:'Términos',fRef:'Reembolsos',fCont:'Contacto',
      pT:'Privacidad y términos',
      pPriv:['El chequeo gratis se hace por completo en tu dispositivo: tus fotos y respuestas no se suben a nosotros ni a ningún servidor.','Si pides el informe de pago, tú decides enviarnos por correo tu archivo de resultados, y solo lo usamos para escribir tu informe.','El pago lo gestiona Clover; nunca vemos los datos de tu tarjeta.','Puedes pedir que borremos tu archivo e informe en cualquier momento escribiendo a info@drqba.com.'],
      pTerms:['Body Check es orientación educativa de bienestar basada en escuelas de medicina tradicional y observaciones de la postura. No es un diagnóstico ni un tratamiento y no sustituye la visita a tu médico.','Las lecturas tradicionales (lengua, ojo, temperamento) se presentan como las describen sus fuentes; no son mediciones médicas.','Para adultos de 18 años o más.'],
      pRef:['El informe cuesta $39 USD.','El plazo de entrega empieza cuando llegan tu archivo de resultados y el recibo de pago; tu informe llega en 3 días hábiles.','Si tu informe no ha llegado en 7 días hábiles, te devolvemos el importe completo a la misma tarjeta. Pídelo escribiendo a info@drqba.com.'],
      pCont:['Remedy Wellness · 1820 Clear Lake Ave, Milpitas, California','Correo: info@drqba.com'],
      go:'Empezar mi chequeo gratis',sample:'Ver un informe de muestra',
      docName:'Dr. Qasem Al Sawad',docCred:'Titular de un Doctorado en Quiropráctica (D.C.)',docRole:'Integra el bienestar funcional y holístico · Miembro del Peptide Science Institute',docPlace:'Remedy Wellness · Milpitas, California',
      ok:'Revisión personal',oTitle:'Informe de bienestar revisado por el doctor',oPrice:'$39',
      oText:'El Dr. Qasem lee personalmente los resultados de tu chequeo y te escribe un informe con un plan práctico de alimentación, movimiento y sueño. Orientación educativa de bienestar, no un diagnóstico.',
      oList:['Revisado por el doctor en persona','Entrega en 3 días hábiles','Reembolso total si no llega en 7 días hábiles'],oBtn:'Pedir mi informe',
      explore:'Explorar más: análisis, cerebro, farmacia de cocina',
      ordT:'Pide tu informe escrito',ordSub:'Cuatro pasos sencillos. Pago seguro con Clover.',
      s1:'Haz el chequeo gratis',s1d:'Cuantas más secciones completes (lengua, ojo, postura, pulso, emociones), más completo será tu informe.',s1b:'Empezar el chequeo',
      s2:'Paga $39',s2d:'Se abre la página de pago segura de Clover. El cargo aparece en tu estado de cuenta con el nombre de nuestra clínica: UNLTD CHIRO (Unlimited Chiropractic).',s2b:'Pagar $39 con Clover',
      s3:'Envíanos tu archivo de resultados',s3d:'Abre «Informe completo», guárdalo en PDF y envíalo con tu recibo de pago a '+MAIL+'. No envíes fotos ni archivos de laboratorio: el archivo de resultados es suficiente.',s3b:'Abrir informe completo',s3m:'Enviar por correo',
      s4:'Recibe tu informe',s4d:'Un informe escrito y un plan de cuatro semanas en tu correo en 3 días hábiles.',
      fine:'Si tu informe no llega en 7 días hábiles, te devolvemos el importe completo. Es orientación educativa de bienestar basada en escuelas de medicina tradicional: no es un diagnóstico ni un tratamiento, y no sustituye la visita a tu médico. Si vemos algo en tus resultados que necesite un médico, te lo diremos claramente.',
      mailSubj:'Body Check — pedido de informe revisado por el doctor',mailBody:'Hola:\nAdjunto mis resultados (PDF) y el recibo de pago.\nNombre:\nNúmero de recibo:\n',
      smT:'Informe de muestra',smTag:'Muestra · persona ficticia',smMeta:'Así se ve tu informe. Los números y notas de aquí son inventados.',
      h1:'Resumen',p1:'Patrón general: cansancio por la tarde, tensión en cuello y hombros y digestión pesada después de comer. El patrón apareció en más de una fuente: lengua, postura y cuestionario.',
      h2:'Lo que observamos',l2:['Lengua: una capa blanca fina con bordes dentados. La medicina china tradicional lo lee como señal de digestión lenta y humedad.','Postura: cabeza ligeramente adelantada, hombro derecho más alto que el izquierdo.','Pulso: pulso en reposo de 78, dentro de lo normal.','Emociones: estrés laboral constante, con la tensión acumulada en el cuello.'],
      h3:'Tu plan de cuatro semanas',l3:['Comida: un desayuno caliente (sopa o avena con jengibre) y menos comida fría y azúcar por la noche.','Movimiento: retracción de barbilla, 10 repeticiones 3 veces al día, y caminar 20 minutos después del almuerzo.','Sueño: última pantalla una hora antes de dormir y la misma hora de acostarte cada día.','A las dos semanas: repite el chequeo y compara.'],
      h4:'Cuándo ver a un médico',p4:'Si el dolor de cuello baja al brazo, o hay entumecimiento, debilidad o un cansancio que no mejora, consulta a tu médico.',
      sig:'Dr. Qasem Al Sawad',sigSub:'Doctorado en Quiropráctica · Remedy Wellness, Milpitas',
      smFine:'Orientación educativa de bienestar basada en escuelas de medicina tradicional (china, coreana y árabe) y en observaciones de la postura: no es un diagnóstico ni un tratamiento.',
      smBtn:'Pedir mi informe — $39',close:'Cerrar'
    }
  }[L];
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function av(){return '<span class="pav"><img src="'+PHOTO+'" alt="'+esc(T.docName)+'" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.textContent=\'QA\'"></span>'}
  function tab(t){var b=document.querySelector('.tabs button[data-t="'+t+'"]');if(b)b.click();var el=document.getElementById(t)||document.querySelector('.tabs');if(el)setTimeout(function(){el.scrollIntoView({behavior:'smooth',block:'start'})},80)}
  function li(a){return a.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')}
  var lastFocus=null;
  function dlg(id,html){var d=document.getElementById(id);if(d)return d;d=document.createElement('div');d.id=id;d.className='pdlg';d.hidden=true;d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('data-noi18n','1');d.dir=DIR;
    d.innerHTML='<div class="pbox"><button class="px" type="button" aria-label="'+esc(T.close)+'">×</button>'+html+'</div>';document.body.appendChild(d);
    d.querySelector('.px').onclick=function(){hide(d)};d.addEventListener('click',function(e){if(e.target===d)hide(d)});return d}
  function show(d){lastFocus=document.activeElement;d.hidden=false;document.body.style.overflow='hidden';var b=d.querySelector('.px');if(b)b.focus()}
  function hide(d){d.hidden=true;document.body.style.overflow='';if(lastFocus&&lastFocus.focus)try{lastFocus.focus()}catch(e){}}
  document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var o=document.querySelector('.pdlg:not([hidden])');if(o)hide(o)});
  function sample(){return dlg('psample',
    '<span class="ptag">'+esc(T.smTag)+'</span><h2>'+esc(T.smT)+'</h2><div class="pmeta">'+esc(T.smMeta)+'</div>'+
    '<h3>'+esc(T.h1)+'</h3><p>'+esc(T.p1)+'</p><h3>'+esc(T.h2)+'</h3><ul>'+li(T.l2)+'</ul><h3>'+esc(T.h3)+'</h3><ol>'+li(T.l3)+'</ol>'+
    '<h3>'+esc(T.h4)+'</h3><p>'+esc(T.p4)+'</p><div class="psig">'+av()+'<div><b>'+esc(T.sig)+'</b><div class="pmeta">'+esc(T.sigSub)+'</div></div></div>'+
    '<div class="prow"><button class="pa pri" type="button" data-p="order">'+esc(T.smBtn)+'</button></div><div class="pfoot">'+esc(T.smFine)+'</div><div class="pemerg">'+esc(T.emerg)+'</div>')}
  function order(){var mail='mailto:'+MAIL+'?subject='+encodeURIComponent(T.mailSubj)+'&body='+encodeURIComponent(T.mailBody);
    return dlg('porder','<h2>'+esc(T.ordT)+'</h2><div class="pmeta">'+esc(T.ordSub)+'</div><ol class="psteps">'+
    '<li><b>'+esc(T.s1)+'</b>'+esc(T.s1d)+'<div class="prow"><button class="pa" type="button" data-p="start">'+esc(T.s1b)+'</button></div></li>'+
    '<li><b>'+esc(T.s2)+'</b>'+esc(T.s2d)+'<div class="prow"><a class="pa pri" href="'+PAY+'" target="_blank" rel="noopener">'+esc(T.s2b)+'</a></div></li>'+
    '<li><b>'+esc(T.s3)+'</b>'+esc(T.s3d)+'<div class="prow"><button class="pa" type="button" data-p="full">'+esc(T.s3b)+'</button><a class="pa" href="'+mail+'">'+esc(T.s3m)+'</a></div></li>'+
    '<li><b>'+esc(T.s4)+'</b>'+esc(T.s4d)+'</li></ol><div class="pfoot">'+esc(T.fine)+'</div><div class="pemerg">'+esc(T.emerg)+'</div>')}
  function policy(){function sec(h,a,id){return '<h3 id="'+id+'">'+esc(h)+'</h3><ul>'+li(a)+'</ul>'}
    return dlg('ppolicy','<h2>'+esc(T.pT)+'</h2>'+sec(T.fPriv,T.pPriv,'pp-priv')+sec(T.fTerms,T.pTerms,'pp-terms')+sec(T.fRef,T.pRef,'pp-ref')+sec(T.fCont,T.pCont,'pp-cont')+'<div class="pemerg">'+esc(T.emerg)+'</div>')}
  function footer(){if(document.getElementById('pfooter'))return;var f=document.createElement('footer');f.id='pfooter';f.setAttribute('data-noi18n','1');f.dir=DIR;
    f.innerHTML=[['priv',T.fPriv],['terms',T.fTerms],['ref',T.fRef],['cont',T.fCont]].map(function(x){return '<button type="button" data-p="pol" data-s="pp-'+x[0]+'">'+esc(x[1])+'</button>'}).join('<span>·</span>')+'<p>'+esc(T.emerg)+'</p>';
    document.body.appendChild(f)}
  setInterval(function(){try{document.documentElement.classList.toggle('pcal',typeof CAL!=='undefined'&&!!CAL||!!document.querySelector('.calb.on'))}catch(e){}},700);
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-p]');if(!b)return;var k=b.getAttribute('data-p');
    var open=document.querySelector('.pdlg:not([hidden])');
    if(k==='order'){if(open)hide(open);show(order())}
    else if(k==='sample'){if(open)hide(open);show(sample())}
    else if(k==='start'){if(open)hide(open);tab('tongue')}
    else if(k==='pol'){if(open)hide(open);var d=policy();show(d);var t=document.getElementById(b.getAttribute('data-s'));if(t)setTimeout(function(){t.scrollIntoView({block:'start'})},60)}
    else if(k==='full'){if(open)hide(open);tab('whole');setTimeout(function(){var f=document.getElementById('bookbtn');if(f)f.click()},500)}});
  function build(){
    var hero=document.querySelector('header.hero');if(!hero)return false;
    var bt=hero.querySelector('.btext');if(!bt)return false;
    var ld=bt.querySelector('.blede');if(ld&&ld.getAttribute('data-p-l')!==L){ld.textContent=T.lede;ld.setAttribute('data-noi18n','1');ld.setAttribute('data-p-l',L)}
    footer();
    if(!bt.querySelector('.poffer')){
      var go=bt.querySelector('.bgo'),gh=bt.querySelector('.bghost');
      if(go){go.textContent=T.go;go.setAttribute('data-noi18n','1')}
      if(gh){gh.textContent=T.sample;gh.setAttribute('data-noi18n','1');gh.onclick=function(ev){ev.preventDefault();show(sample())}}
      var w=document.createElement('div');w.setAttribute('data-noi18n','1');w.dir=DIR;w.style.display='grid';w.style.gap='14px';
      w.innerHTML='<div class="pdoc">'+av()+'<div><b>'+esc(T.docName)+'</b><small class="pcred">'+esc(T.docCred)+'</small><small>'+esc(T.docRole)+'</small><small>'+esc(T.docPlace)+'</small></div></div>'+'<div class="poffer"><div class="pk">'+esc(T.ok)+'</div><div class="pt"><b>'+esc(T.oTitle)+'</b><span>'+esc(T.oPrice)+'</span></div><p>'+esc(T.oText)+'</p><ul>'+li(T.oList)+'</ul><button class="pbtn" type="button" data-p="order">'+esc(T.oBtn)+'</button></div>';

      var note=bt.querySelector('.bnote');bt.insertBefore(w,note?note.nextSibling:null);
    }
    var mini=document.querySelector('.vshow');/* the three showcase cards hosdash.js puts in the hero */
    if(mini&&!mini.closest('.pexp')){var d=document.createElement('details');d.className='pexp';d.innerHTML='<summary data-noi18n="1">'+esc(T.explore)+'</summary>';mini.parentNode.insertBefore(d,mini);d.appendChild(mini)}
    var lang=document.getElementById('bclang'),bar=document.querySelector('.bbar');
    if(lang&&bar&&lang.parentNode!==bar){var bk=bar.querySelector('.bk');bar.insertBefore(lang,bk||null)}
    return !!(mini&&mini.closest('.pexp')&&bt.querySelector('.poffer')&&lang&&lang.parentNode===bar);
  }
  function go(){var n=0;(function tick(){var done=false;try{done=build()}catch(e){}if(++n<40&&!done)setTimeout(tick,300);else if(done)setTimeout(build,2500)})()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
  if(/[?&]order\b/.test(location.search))setTimeout(function(){show(order())},1200);
})();
