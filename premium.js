/* Premium layer for Body Check: who reviews (doctor card), the $39 doctor-reviewed report offer,
   a sample report, the order steps (Clover payment link), and an "explore more" fold for the promo cards.
   Text is written here in Arabic, English and Spanish and shown for the page language, so i18n.js leaves it alone (data-noi18n). */
(function(){
  var L=window.__LANG||'ar';if(['ar','en','es'].indexOf(L)<0)L='ar';
  var DIR=L==='ar'?'rtl':'ltr';
  if(document.documentElement.classList.contains('brand')&&!document.getElementById('pcss')){var c=document.createElement('link');c.id='pcss';c.rel='stylesheet';c.href='premium.css?v=29';document.head.appendChild(c)}
  var PAY='https://link.clover.com/urlshortener/pdLmWm';
  var MAIL='info@drqba.com';
  var API=(/pages\.dev$|^localhost$|^127\.0\.0\.1$/.test(location.hostname)?'':'https://drqba-bodycheck.pages.dev')+'/api/submit';
  var PUBKEY='MIIBojANBgkqhkiG9w0BAQEFAAOCAY8AMIIBigKCAYEAwTq8UcpS1ThErjoQGprDRYUe5iekbJ6LzRaMtE6HjqVA1Pey0/80dK6TP43ZSyn5/0srJPg2cSxlvpOctxYYv/+AL+3J5ZoprxzyQupFJ2TWDQ+OeDyXqixmuBVtDIYj9eU7lpKlsd51PeE6wa+jEAhOk+yZX4rNa9lDJbewgrQiHh5Vuc4RuInHBhsDgxLV0cu5memxgPq7dMnSJR742+Kn1tpJXhfM8Euxdy1srX6F9eMg7B90Hx8cEkjUy/JKgaqqZmuTd+gblAAtuzzWBvBGGIL3mbh3PcIE5zVweUvtJ39ovIlVUvDWnSo/qF2P+zz9BU9o+my+5AnwQMKw1VTGCRyl9sknWnLJ5l4K2sb5x8+pdHd+wLBN7F001EGAUmma3wBTDFN8PZX/PJTVShZwMx9g24vna7qSrvFkd5ySqdQIwU2QGdhzmU2y1FPAes6XbGexG6H5+8SyNklf1/vE7U+kcbFh8kiY3CN54TE+k51nL1cgDNQDMlc/cipnAgMBAAE=';
  var PHOTO='dr-qasem.webp';
  var T={
    ar:{
      doneT:'خلّصت %n من ٨ أقسام في الفحص المجاني.',doneMore:'تقدر تطلب الحين، بس كل ما زادت الأقسام (خصوصاً صور اللسان والعين والوجه) صار تقريرك أشمل.',doneAll:'ممتاز، تقريرك بيكون شامل.',doneNone:'ما خلّصت ولا قسم للحين. سوّ قسم واحد على الأقل من الفحص المجاني أول.',polL:'الخصوصية والشروط',
      lede:'فحص عافية خاص، خطوة بسيطة بكل مرة. ابدأ بلسانك وعيونك ووجهك، وزد القوام والنبض والمشاعر إذا تبي. تقراها لك المدارس الصينية والكورية والعربية. مجاني · بدون حساب · صورك تبقى على جوالك.',
      emerg:'للحالات الطارئة: إذا عندك ألم في الصدر، أو ضيق تنفس شديد، أو إغماء، أو علامات جلطة، اتصل بالطوارئ (٩١١ أو رقم الطوارئ في بلدك) فوراً. هذا الفحص مو للحالات الطارئة.',
      fPriv:'الخصوصية',fTerms:'الشروط',fRef:'الاسترجاع',fCont:'تواصل',
      pT:'الخصوصية والشروط',wipe:'احذف بياناتي المحفوظة على هذا الجهاز',valT:'كيف نختبر',valL:['قارنا نسخة النماذج الخفيفة (fp16) بالنسخة الأصلية على ٣٦٥ صورة اختبار داخلية: نفس الملاحظات في ٩٨–١٠٠٪ حسب الفحص. هذا يقيس تطابق نسختين من النموذج، مو دقة تشخيصية.','الفحص إرشاد عافية تثقيفي، والقراءات التقليدية تعرض أنماط وما تقيس وظيفة الأعضاء.'],wipe2:'اضغط مرة ثانية للتأكيد',wiped:'انحذفت ✓',
      pPriv:['الفحص المجاني يصير كله على جهازك: صورك وإجاباتك ما تنرفع لنا ولا لأي سيرفر.','نتايج اللسان والعين والوجه والقوام والنبض تنحفظ على جهازك ٦٠ يوم عشان ما تضيع لو سكّرت الصفحة، والصور نفسها ما تنحفظ أبداً. لو الجهاز مشترك، امسحها بزر «امسحها» أو «احذف بياناتي».','إذا طلبت التقرير المدفوع، أنت اللي تختار ترسل لنا نتايجك (بدون صور)، وتتشفّر على جهازك قبل الإرسال، ونستخدمها بس عشان نكتب تقريرك وتنحفظ في ملفك عندنا.','الدفع يتم عن طريق Clover، وإحنا ما نشوف بيانات بطاقتك.','زر «احذف بياناتي» تحت يمسح اللي محفوظ على جهازك بس. أما النتايج اللي أرسلتها لنا، فتقدر تطلب حذفها في أي وقت بإيميل إلى info@drqba.com، إلا السجلات اللي يلزمنا القانون نحتفظ فيها كعيادة.'],
      pTerms:['Body Check إرشاد عافية تثقيفي مبني على مدارس الطب التقليدي وملاحظات القوام. مو تشخيص ولا علاج، وما يغني عن زيارة طبيبك.','القراءات التقليدية (اللسان والعين والمزاج) تُعرض كما وردت في مصادرها، وما هي قياسات طبية.','الخدمة للبالغين ١٨ سنة وفوق.'],
      pRef:['سعر التقرير ٣٩ دولار أمريكي.','يبدأ وقت التسليم من وصول نتايجك والدفع، ويوصلك التقرير خلال ٣ أيام عمل.','إذا ما وصلك التقرير خلال ٧ أيام عمل، نرجع لك المبلغ كامل على نفس البطاقة. اطلبه بإيميل إلى info@drqba.com.'],
      pCont:['Remedy Wellness · 1820 Clear Lake Ave، ميلبيتاس، كاليفورنيا','الإيميل: info@drqba.com'],
      sx:'أرسل نتايجك للدكتور',sxd:'نتايجك تتشفّر على جهازك قبل ما تطلع، وما يقدر يفتحها إلا فريق الدكتور. الصور ما تنرسل.',
      fLoc:'وين ساكن الحين؟',fLocO:['كاليفورنيا','ولاية أمريكية ثانية','دول الخليج','دولة ثانية'],fAdult:'عمري ١٨ أو أكثر، وفاهم إن هذا تقرير عافية تثقيفي يراجعه الدكتور، مو تشخيص ولا علاج ولا بديل عن طبيبك.',fNeed2:'اختار وين ساكن، وأكّد الخانة تحت عشان نكمل.',fName:'الاسم',fEmail:'الإيميل (يوصلك عليه التقرير)',fPhone:'الجوال أو واتساب (اختياري)',fConsent:'بالضغط على الزر، توافق إننا نستلم نتايجك (بدون صور) عشان نكتب تقريرك. بعدها تنفتح صفحة الدفع الآمنة من Clover، ويظهر الدفع باسم عيادتنا UNLTD CHIRO. طلبك ينحفظ قبل ما تنفتح صفحة الدفع، فلو انقطع شي ما يضيع.',fSend:'أرسل نتايجي وكمّل للدفع · ٣٩$',fSending:'جاري الإرسال…',
      fNeed:'اكتب اسمك وإيميلك.',fEmpty:'ما لقينا نتايج. سوّ قسم واحد على الأقل من الفحص المجاني أول.',fRate:'أرسلت طلبات كثيرة من نفس الجهاز. جرّب بعد ساعة أو راسلنا على info@drqba.com',fErr:'ما قدرنا نرسل الحين. جرّب بعد شوي أو راسلنا على '+'info@drqba.com',fOk:'وصلت نتايجك ✓ كمّل الدفع في الصفحة اللي انفتحت. رقم طلبك:',
      s3p:'ادفع ٣٩ دولار',s3pd:'تنفتح صفحة دفع Clover الآمنة. اكتب نفس اسمك عشان نربط الدفع بطلبك. يظهر الدفع في كشف حسابك باسم عيادتنا: UNLTD CHIRO (Unlimited Chiropractic).',s3pb:'ادفع ٣٩$ عبر Clover',
      go:'ابدأ فحصك المجاني',sample:'شوف نموذج التقرير',qMap:'خريطتي الصحية',qEx:'تماريني',
      docName:'د. قاسم آل سواد',docCred:'حاصل على دكتوراه في الكايروبراكتك',docRole:'يجمع بين العافية الوظيفية والشمولية · عضو معهد علوم الببتيدات',docPlace:'Remedy Wellness · ميلبيتاس، كاليفورنيا',
      ok:'مراجعة شخصية',oTitle:'تقرير عافية يراجعه الدكتور',oPrice:'$39',
      oText:'د. قاسم يراجع نتايجك بنفسه ويعتمد تقريرك المكتوب، مع إرشادات عملية للأكل والحركة والنوم. إرشاد عافية تثقيفي، مو تشخيص.',
      oList:['يراجعه الدكتور شخصياً','خلال ٣ أيام عمل من وصول نتايجك والدفع','استرجاع كامل لو ما وصل خلال ٧ أيام عمل'],oBtn:'اطلب تقريرك',
      explore:'استكشف أكثر: التحاليل، الدماغ، صيدلية المطبخ',
      ordT:'اطلب تقريرك المكتوب',ordSub:'ثلاث خطوات قصيرة: تخلص فحصك المجاني، ترسل نتايجك وتدفع بأمان عن طريق Clover، ويوصلك تقريرك.',
      s1:'سوّ الفحص المجاني',s1d:'كل ما زادت الأقسام اللي تسويها (اللسان، العين، القوام، النبض، المشاعر) صار التقرير أشمل.',s1b:'ابدأ الفحص',
      s2:'ادفع ٣٩ دولار',s2d:'تنفتح صفحة دفع Clover الآمنة. يظهر الدفع في كشف حسابك باسم عيادتنا: UNLTD CHIRO (Unlimited Chiropractic).',s2b:'ادفع ٣٩$ عبر Clover',
      s3:'أرسل لنا ملف نتايجك',s3d:'افتح «التقرير الكامل» واحفظه PDF، وأرسله مع إيصال الدفع إلى '+MAIL+'. لا ترسل صور ولا ملفات تحاليل؛ ملف النتايج يكفي.',s3b:'افتح التقرير الكامل',s3m:'أرسل بالإيميل',
      s4:'يوصلك تقريرك',s4d:'تقرير مكتوب وخطة لأربعة أسابيع على إيميلك خلال ٣ أيام عمل من وصول نتايجك والدفع.',
      fine:'إذا ما وصلك التقرير خلال ٧ أيام عمل نرجع لك المبلغ كامل. هذا إرشاد عافية تثقيفي يعتمد على مدارس الطب التقليدي، مو تشخيص ولا علاج، وما يغني عن زيارة طبيبك. إذا شفنا في نتايجك شي يحتاج طبيب، نقولك بوضوح.',
      mailSubj:'Body Check — طلب تقرير يراجعه الدكتور',mailBody:'السلام عليكم،\nمرفق ملف نتايجي (PDF) وإيصال الدفع.\nالاسم:\nرقم الإيصال:\n',
      more:'أدوات عافية أكثر',less:'أقل',busy:'فيه فحص لسه يتحلل. انتظر لين يخلص وبعدها أرسل.',urgT:'لا تنتظر التقرير',urg:'نتايجك فيها علامة تحتاج فحص طبي. روح للطبيب أو الطوارئ الحين (٩١١ في أمريكا، أو رقم الطوارئ في بلدك). بعد ما ينفحص وضعك، راسلنا على info@drqba.com ونكمّل معك.',tradL:'قراءة تقليدية — الأعضاء المذكورة هنا حسب المدارس التقليدية، وهالقراءة ما تقيس وظيفة أي عضو. مو تشخيص.',smT:'نموذج تقرير',smPdf:'حمّل نموذج التقرير الكامل (PDF)',smTag:'نموذج · بيانات شخص افتراضي',smMeta:'هذا شكل التقرير اللي يوصلك. الأرقام والملاحظات هنا تجريبية.',
      h1:'الخلاصة',p1:'نمط عام: تعب آخر النهار، شد في الرقبة والكتفين، وهضم ثقيل بعد الأكل. النمط ظهر في أكثر من مصدر: اللسان والقوام والأسئلة.',
      h2:'وش لاحظنا',l2:['اللسان: طبقة بيضاء خفيفة وأطراف عليها آثار أسنان. في الطب الصيني التقليدي تُقرأ كإشارة لبطء الهضم والرطوبة.','القوام: الرأس متقدم للأمام شوي والكتف اليمين أعلى من اليسار.','النبض: نبض الراحة ٧٨، ضمن الطبيعي.','المشاعر: ضغط شغل مستمر، والتوتر يتجمع في الرقبة.'],
      h3:'خطتك لأربعة أسابيع',l3:['الأكل: فطور دافي (شوربة أو شوفان بالزنجبيل)، وتقليل البارد والسكر بالليل.','الحركة: تمرين سحب الذقن للخلف ١٠ مرات، ٣ مرات باليوم، ومشي ٢٠ دقيقة بعد الغدا.','النوم: آخر شاشة قبل النوم بساعة، ونفس موعد النوم كل يوم.','بعد أسبوعين: أعد الفحص وقارن.'],
      h4:'متى تراجع طبيب',p4:'إذا صار ألم الرقبة ينزل للذراع، أو فيه خدر أو ضعف، أو تعب ما يتحسن، راجع طبيبك.',
      sig:'د. قاسم آل سواد',sigSub:'دكتوراه في الكايروبراكتك · Remedy Wellness، ميلبيتاس',
      smFine:'إرشاد عافية تثقيفي مبني على مدارس الطب التقليدي (الصيني والكوري والعربي) وعلى ملاحظات القوام، مو تشخيص ولا علاج.',
      smBtn:'اطلب تقريرك — ٣٩$',close:'إغلاق'
    },
    en:{
      doneT:'You finished %n of 8 sections of the free check.',doneMore:'You can order now, but the more sections you do (especially the tongue, eye and face photos), the fuller your report.',doneAll:'Great, your report will be complete.',doneNone:'You haven’t finished any section yet. Please do at least one section of the free check first.',polL:'Privacy & terms',
      lede:'A private wellness check, one simple step at a time. Start with your tongue, eyes and face; add posture, pulse and feelings only if you want. Read through the Chinese, Korean and Arabic traditions. Free · No account · Photos stay on your phone.',
      emerg:'Emergencies: if you have chest pain, severe shortness of breath, fainting or signs of a stroke, call 911 (or your local emergency number) now. This check is not for emergencies.',
      fPriv:'Privacy',fTerms:'Terms',fRef:'Refunds',fCont:'Contact',
      pT:'Privacy & terms',wipe:'Delete my data saved on this phone',valT:'How we test',valL:['Model-version comparison: the lighter FP16 models produced the same findings as the original FP32 models on 98–100% of 365 internal test images, depending on the check. This measures agreement between model versions — not diagnostic accuracy.','Body Check is educational wellness guidance; traditional readings describe patterns and do not measure organ function.'],wipe2:'Tap again to confirm',wiped:'Deleted ✓',
      pPriv:['The free check runs entirely on your device: your photos and answers are not uploaded to us or to any server.','Your tongue, eye, face, posture and pulse results are kept on your device for 60 days so they are not lost if you close the page; the photos themselves are never stored. On a shared device, clear them with the delete button or «Delete my data».','If you order the paid report, you choose to send us your results (no photos). They are encrypted on your device before sending, used only to write your report, and kept in your clinic file.','Payment is handled by Clover; we never see your card details.','The “Delete my data” button below clears only what is saved on this phone. To delete results you sent us, email info@drqba.com at any time — except clinic records we are required by law to keep.'],
      pTerms:['Body Check is educational wellness guidance based on traditional medicine schools and posture observations. It is not a diagnosis or treatment and does not replace seeing your doctor.','Traditional readings (tongue, eye, temperament) are presented as their sources describe them; they are not medical measurements.','For adults 18 and over.'],
      pRef:['The report costs $39 USD.','Delivery time starts when your results and payment arrive; your report arrives within 3 business days.','If your report has not arrived within 7 business days, we refund you in full to the same card. Ask by emailing info@drqba.com.'],
      pCont:['Remedy Wellness · 1820 Clear Lake Ave, Milpitas, California','Email: info@drqba.com'],
      sx:'Send your results to the doctor',sxd:'Your results are encrypted on your device before they leave it, and only the doctor’s team can open them. Photos are not sent.',
      fLoc:'Where do you live now?',fLocO:['California','Another US state','Gulf countries','Another country'],fAdult:'I am 18 or older and I understand this is an educational wellness report reviewed by the doctor, not a diagnosis, treatment or a substitute for my own doctor.',fNeed2:'Please choose where you live and tick the box below to continue.',fName:'Name',fEmail:'Email (your report goes here)',fPhone:'Mobile or WhatsApp (optional)',fConsent:'By tapping the button you agree that we receive your results (no photos) to write your report. Clover’s secure payment page then opens; the charge shows under our clinic’s name, UNLTD CHIRO. Your order is saved before Clover opens, so nothing is lost if you’re interrupted.',fSend:'Send results & continue to payment · $39',fSending:'Sending…',
      fNeed:'Please enter your name and email.',fEmpty:'We couldn’t find any results. Please complete at least one section of the free check first.',fRate:'Too many requests from this device. Please try again in an hour or write to info@drqba.com',fErr:'We couldn’t send right now. Please try again shortly or write to info@drqba.com',fOk:'Your results arrived ✓ Finish paying in the page that opened. Your order number:',
      s3p:'Pay $39',s3pd:'Clover’s secure payment page opens. Use the same name so we can match your payment to your order. The charge shows on your statement under our clinic’s name: UNLTD CHIRO (Unlimited Chiropractic).',s3pb:'Pay $39 with Clover',
      go:'Start my free check',sample:'See a sample report',qMap:'My health map',qEx:'My exercises',
      docName:'Dr. Qasem Al Sawad',docCred:'Holder of a Doctorate of Chiropractic (D.C.)',docRole:'Integrating functional and holistic wellness · Peptide Science Institute member',docPlace:'Remedy Wellness · Milpitas, California',
      ok:'Personal review',oTitle:'Doctor-reviewed wellness report',oPrice:'$39',
      oText:'Dr. Qasem personally reviews your results and approves your written wellness report, with practical food, movement and sleep guidance. Educational wellness guidance, not a diagnosis.',
      oList:['Reviewed by the doctor personally','Within 3 business days after your results and payment are received','Full refund if not delivered in 7 business days'],oBtn:'Order my report',
      explore:'Explore more: labs, brain, kitchen pharmacy',
      ordT:'Order your written report',ordSub:'Three short steps: complete your free check, send your results and pay securely on Clover, then receive your report.',
      s1:'Do the free check',s1d:'The more sections you complete (tongue, eye, posture, pulse, emotions), the fuller your report.',s1b:'Start the check',
      s2:'Pay $39',s2d:'Clover’s secure payment page opens. The charge shows on your statement under our clinic’s name: UNLTD CHIRO (Unlimited Chiropractic).',s2b:'Pay $39 with Clover',
      s3:'Send us your results file',s3d:'Open “Full report”, save it as PDF and email it with your payment receipt to '+MAIL+'. Please don’t send photos or lab files — the results file is enough.',s3b:'Open full report',s3m:'Send by email',
      s4:'Receive your report',s4d:'A written report and a four-week plan in your inbox within 3 business days after your results and payment are received.',
      fine:'If your report hasn’t arrived within 7 business days, we refund you in full. This is educational wellness guidance drawn from traditional medicine schools — not a diagnosis or treatment, and not a substitute for seeing your doctor. If we see anything in your results that needs a physician, we’ll tell you clearly.',
      mailSubj:'Body Check — doctor-reviewed report order',mailBody:'Hello,\nAttached are my results (PDF) and my payment receipt.\nName:\nReceipt number:\n',
      more:'More wellness tools',less:'Fewer',busy:'One check is still being analyzed. Please wait for it to finish, then send.',urgT:'Please don’t wait for a report',urg:'Your answers include a sign that needs medical care. Please see a doctor or call emergency services now (911 in the US, or your local emergency number). Once you’ve been seen, email info@drqba.com and we’ll continue with you.',tradL:'Traditional interpretation — organs mentioned here follow traditional schools; this reading does not measure how any organ works. Not a diagnosis.',smT:'Sample report',smPdf:'Download the full sample report (PDF)',smTag:'Sample · fictional person',smMeta:'This is what your report looks like. The numbers and notes here are made up.',
      h1:'Summary',p1:'Overall pattern: afternoon fatigue, tight neck and shoulders, and heavy digestion after meals. The pattern showed up in more than one source: tongue, posture and questionnaire.',
      h2:'What we noticed',l2:['Tongue: a thin white coating with scalloped edges. Traditional Chinese medicine reads this as a sign of sluggish digestion and dampness.','Posture: head slightly forward, right shoulder higher than the left.','Pulse: resting pulse 78, within the normal range.','Emotions: ongoing work stress, with tension collecting in the neck.'],
      h3:'Your four-week plan',l3:['Food: a warm breakfast (soup or oats with ginger), and less cold food and sugar at night.','Movement: chin tucks, 10 reps 3 times a day, plus a 20-minute walk after lunch.','Sleep: last screen an hour before bed, and the same bedtime every day.','After two weeks: repeat the check and compare.'],
      h4:'When to see a doctor',p4:'If neck pain spreads into the arm, or there’s numbness, weakness, or fatigue that doesn’t improve, see your doctor.',
      sig:'Dr. Qasem Al Sawad',sigSub:'Doctorate of Chiropractic · Remedy Wellness, Milpitas',
      smFine:'Educational wellness guidance based on traditional medicine schools (Chinese, Korean and Arabic) and posture observations — not a diagnosis or treatment.',
      smBtn:'Order my report — $39',close:'Close'
    },
    es:{
      doneT:'Terminaste %n de 8 secciones de la revisión gratuita.',doneMore:'Puedes pedirlo ya, pero cuantas más secciones hagas (sobre todo las fotos de lengua, ojos y cara), más completo será tu informe.',doneAll:'Excelente, tu informe será completo.',doneNone:'Aún no terminaste ninguna sección. Haz al menos una sección de la revisión gratuita primero.',polL:'Privacidad y términos',
      lede:'Una revisión de bienestar privada, un paso sencillo a la vez. Empiece con su lengua, sus ojos y su cara; añada postura, pulso y emociones solo si quiere. Leídos según las tradiciones china, coreana y árabe. Gratis · Sin cuenta · Sus fotos se quedan en su teléfono.',
      emerg:'Emergencias: si tienes dolor de pecho, falta de aire intensa, desmayo o signos de un derrame cerebral, llama al 911 (o al número de emergencias de tu país) ahora. Este chequeo no es para emergencias.',
      fPriv:'Privacidad',fTerms:'Términos',fRef:'Reembolsos',fCont:'Contacto',
      pT:'Privacidad y términos',wipe:'Borrar mis datos guardados en este teléfono',valT:'Cómo lo probamos',valL:['Comparación de versiones del modelo: los modelos FP16 más ligeros dieron los mismos hallazgos que los FP32 originales en el 98–100% de 365 imágenes de prueba internas, según la revisión. Esto mide la coincidencia entre versiones del modelo, no la precisión diagnóstica.','Body Check es orientación educativa de bienestar; las lecturas tradicionales describen patrones y no miden la función de los órganos.'],wipe2:'Toque otra vez para confirmar',wiped:'Borrado ✓',
      pPriv:['El chequeo gratis se hace por completo en tu dispositivo: tus fotos y respuestas no se suben a nosotros ni a ningún servidor.','Tus resultados de lengua, ojo, cara, postura y pulso se guardan en tu dispositivo 60 días para que no se pierdan si cierras la página; las fotos nunca se guardan. En un dispositivo compartido, bórralos con el botón de borrar o «Borrar mis datos».','Si pides el informe de pago, tú decides enviarnos tus resultados (sin fotos). Se cifran en tu dispositivo antes de enviarse, solo se usan para escribir tu informe y se guardan en tu expediente de la clínica.','El pago lo gestiona Clover; nunca vemos los datos de tu tarjeta.','El botón “Borrar mis datos” solo borra lo guardado en este teléfono. Para borrar los resultados que nos envió, escriba a info@drqba.com en cualquier momento, salvo los registros clínicos que la ley nos obliga a conservar.'],
      pTerms:['Body Check es orientación educativa de bienestar basada en escuelas de medicina tradicional y observaciones de la postura. No es un diagnóstico ni un tratamiento y no sustituye la visita a tu médico.','Las lecturas tradicionales (lengua, ojo, temperamento) se presentan como las describen sus fuentes; no son mediciones médicas.','Para adultos de 18 años o más.'],
      pRef:['El informe cuesta $39 USD.','El plazo de entrega empieza cuando llegan tus resultados y el pago; tu informe llega en 3 días hábiles.','Si tu informe no ha llegado en 7 días hábiles, te devolvemos el importe completo a la misma tarjeta. Pídelo escribiendo a info@drqba.com.'],
      pCont:['Remedy Wellness · 1820 Clear Lake Ave, Milpitas, California','Correo: info@drqba.com'],
      sx:'Envía tus resultados al doctor',sxd:'Tus resultados se cifran en tu dispositivo antes de salir y solo el equipo del doctor puede abrirlos. Las fotos no se envían.',
      fLoc:'¿Dónde vives ahora?',fLocO:['California','Otro estado de EE. UU.','Países del Golfo','Otro país'],fAdult:'Tengo 18 años o más y entiendo que es un informe educativo de bienestar revisado por el doctor, no un diagnóstico, tratamiento ni sustituto de mi médico.',fNeed2:'Elige dónde vives y marca la casilla para continuar.',fName:'Nombre',fEmail:'Correo (aquí llega tu informe)',fPhone:'Móvil o WhatsApp (opcional)',fConsent:'Al tocar el botón aceptas que recibamos tus resultados (sin fotos) para escribir tu informe. Después se abre la página de pago segura de Clover; el cargo aparece con el nombre de nuestra clínica, UNLTD CHIRO. Tu pedido se guarda antes de abrir Clover, así que no se pierde nada si se interrumpe.',fSend:'Enviar resultados y continuar al pago · $39',fSending:'Enviando…',
      fNeed:'Escribe tu nombre y tu correo.',fEmpty:'No encontramos resultados. Completa primero al menos una sección del chequeo gratis.',fRate:'Demasiadas solicitudes desde este dispositivo. Intente de nuevo en una hora o escriba a info@drqba.com',fErr:'No pudimos enviar ahora. Inténtalo en un momento o escribe a info@drqba.com',fOk:'Tus resultados llegaron ✓ Termina el pago en la página que se abrió. Tu número de pedido:',
      s3p:'Paga $39',s3pd:'Se abre la página de pago segura de Clover. Usa el mismo nombre para que podamos unir tu pago a tu pedido. El cargo aparece en tu estado de cuenta con el nombre de nuestra clínica: UNLTD CHIRO (Unlimited Chiropractic).',s3pb:'Pagar $39 con Clover',
      go:'Empezar mi chequeo gratis',sample:'Ver un informe de muestra',qMap:'Mi mapa de salud',qEx:'Mis ejercicios',
      docName:'Dr. Qasem Al Sawad',docCred:'Titular de un Doctorado en Quiropráctica (D.C.)',docRole:'Integra el bienestar funcional y holístico · Miembro del Peptide Science Institute',docPlace:'Remedy Wellness · Milpitas, California',
      ok:'Revisión personal',oTitle:'Informe de bienestar revisado por el doctor',oPrice:'$39',
      oText:'El Dr. Qasem revisa personalmente sus resultados y aprueba su informe escrito de bienestar, con orientación práctica sobre alimentación, movimiento y sueño. Orientación educativa, no un diagnóstico.',
      oList:['Revisado por el doctor en persona','En 3 días hábiles después de recibir sus resultados y el pago','Reembolso total si no llega en 7 días hábiles'],oBtn:'Pedir mi informe',
      explore:'Explorar más: análisis, cerebro, farmacia de cocina',
      ordT:'Pide tu informe escrito',ordSub:'Tres pasos cortos: complete su chequeo gratis, envíe sus resultados y pague de forma segura con Clover, y reciba su informe.',
      s1:'Haz el chequeo gratis',s1d:'Cuantas más secciones completes (lengua, ojo, postura, pulso, emociones), más completo será tu informe.',s1b:'Empezar el chequeo',
      s2:'Paga $39',s2d:'Se abre la página de pago segura de Clover. El cargo aparece en tu estado de cuenta con el nombre de nuestra clínica: UNLTD CHIRO (Unlimited Chiropractic).',s2b:'Pagar $39 con Clover',
      s3:'Envíanos tu archivo de resultados',s3d:'Abre «Informe completo», guárdalo en PDF y envíalo con tu recibo de pago a '+MAIL+'. No envíes fotos ni archivos de laboratorio: el archivo de resultados es suficiente.',s3b:'Abrir informe completo',s3m:'Enviar por correo',
      s4:'Recibe tu informe',s4d:'Un informe escrito y un plan de cuatro semanas en su correo en 3 días hábiles después de recibir sus resultados y el pago.',
      fine:'Si tu informe no llega en 7 días hábiles, te devolvemos el importe completo. Es orientación educativa de bienestar basada en escuelas de medicina tradicional: no es un diagnóstico ni un tratamiento, y no sustituye la visita a tu médico. Si vemos algo en tus resultados que necesite un médico, te lo diremos claramente.',
      mailSubj:'Body Check — pedido de informe revisado por el doctor',mailBody:'Hola:\nAdjunto mis resultados (PDF) y el recibo de pago.\nNombre:\nNúmero de recibo:\n',
      more:'Más herramientas de bienestar',less:'Menos',busy:'Un chequeo todavía se está analizando. Espere a que termine y luego envíe.',urgT:'No espere un informe',urg:'Sus respuestas incluyen una señal que necesita atención médica. Vea a un médico o llame a emergencias ahora (911 en EE. UU. o el número de emergencias de su país). Después de que lo atiendan, escriba a info@drqba.com y seguimos con usted.',tradL:'Interpretación tradicional — los órganos mencionados siguen escuelas tradicionales; esta lectura no mide la función de ningún órgano. No es un diagnóstico.',smT:'Informe de muestra',smPdf:'Descargar el informe de muestra completo (PDF)',smTag:'Muestra · persona ficticia',smMeta:'Así se ve tu informe. Los números y notas de aquí son inventados.',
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
  window.__bcDoneIds=function(){var o={};try{collect().forEach(function(x){o[x.id]=1})}catch(e){}return o};
  function doneBox(){var b=document.getElementById('pdone');if(!b)return;var M=['tr','er','fr','pr','vres','pres','lbres','mzres'],ids={};try{collect().forEach(function(x){ids[x.id]=1})}catch(e){}var n=M.filter(function(k){return ids[k]}).length;var nn=L==='ar'?String(n).replace(/\d/g,function(c){return '٠١٢٣٤٥٦٧٨٩'[c]}):String(n);b.innerHTML='<b>'+esc(T.doneT.replace('%n',nn))+'</b> '+esc(n===0?T.doneNone:(n>=6?T.doneAll:T.doneMore));b.className='pdone'+(n===0?' pdz':'')}
  function show(d){lastFocus=document.activeElement;if(d.id==='porder'){var rf0=window.__bcRedFlag&&window.__bcRedFlag(),pd=document.getElementById('pdone');if(rf0){if(pd){pd.hidden=true;pd.innerHTML=''}}else{if(pd)pd.hidden=false;doneBox()}}d.hidden=false;document.body.style.overflow='hidden';var b=d.querySelector('.px');if(b)b.focus()}
  function hide(d){d.hidden=true;document.body.style.overflow='';if(lastFocus&&lastFocus.focus)try{lastFocus.focus()}catch(e){}}
  document.addEventListener('keydown',function(e){var o=document.querySelector('.pdlg:not([hidden])');if(!o)return;
    if(e.key==='Escape'){if(o.classList.contains('jdlg')){o.remove();document.body.style.overflow='';try{window.__jInert&&window.__jInert(false)}catch(x){}}else hide(o);return}
    if(e.key!=='Tab')return;var f=[].filter.call(o.querySelectorAll('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])'),function(x){return !x.disabled&&x.offsetParent!==null});if(!f.length)return;
    var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}else if(!o.contains(document.activeElement)){e.preventDefault();a.focus()}});
  function sample(){return dlg('psample',
    '<span class="ptag">'+esc(T.smTag)+'</span><h2>'+esc(T.smT)+'</h2><div class="pmeta">'+esc(T.smMeta)+'</div>'+
    '<h3>'+esc(T.h1)+'</h3><p>'+esc(T.p1)+'</p><h3>'+esc(T.h2)+'</h3><ul>'+li(T.l2)+'</ul><h3>'+esc(T.h3)+'</h3><ol>'+li(T.l3)+'</ol>'+
    '<h3>'+esc(T.h4)+'</h3><p>'+esc(T.p4)+'</p><div class="psig">'+av()+'<div><b>'+esc(T.sig)+'</b><div class="pmeta">'+esc(T.sigSub)+'</div></div></div>'+
    '<div class="prow"><a class="pa" href="sample/BodyCheck-Sample-Report-'+L+'.pdf" target="_blank" rel="noopener" download>'+esc(T.smPdf)+'</a></div><div class="prow"><button class="pa pri" type="button" data-p="order">'+esc(T.smBtn)+'</button></div><div class="pfoot">'+esc(T.smFine)+'</div><div class="pemerg">'+esc(T.emerg)+'</div>')}
  function order(){
    return dlg('porder','<h2>'+esc(T.ordT)+'</h2><div class="pmeta">'+esc(T.ordSub)+' <button type="button" class="plink" data-p="sample">'+esc(T.sample)+'</button></div><div class="pdone" id="pdone"></div><ol class="psteps">'+
    '<li><b>'+esc(T.s1)+'</b>'+esc(T.s1d)+'<div class="prow"><button class="pa" type="button" data-p="start">'+esc(T.s1b)+'</button></div></li>'+
    '<li><b>'+esc(T.sx)+'</b>'+esc(T.sxd)+'<form class="pform" id="pform" novalidate>'+
      '<label>'+esc(T.fName)+'<input name="name" autocomplete="name" required maxlength="80"></label>'+
      '<label>'+esc(T.fEmail)+'<input name="email" type="email" autocomplete="email" required maxlength="120" dir="ltr"></label>'+
      '<label>'+esc(T.fPhone)+'<input name="phone" type="tel" autocomplete="tel" maxlength="30" dir="ltr"></label>'+
      '<label>'+esc(T.fLoc)+'<select name="loc" required><option value="">—</option>'+T.fLocO.map(function(o,k){return '<option value="'+['ca','us','gulf','other'][k]+'">'+esc(o)+'</option>'}).join('')+'</select></label>'+'<label class="pchk"><input type="checkbox" name="adult" required> <span>'+esc(T.fAdult)+'</span></label>'+'<p class="pnote">'+esc(T.fConsent)+' <button type="button" class="plink" data-p="pol" data-s="pp-priv">'+esc(T.polL)+'</button></p>'+
      '<div class="prow"><button class="pa pri" type="submit" id="psend">'+esc(T.fSend)+'</button></div><div class="pmsg" id="pmsg" role="status"></div></form></li>'+
    '<li id="ppay" hidden><b>'+esc(T.s3p)+'</b>'+esc(T.s3pd)+'<div class="prow"><a class="pa pri" id="ppaybtn" href="'+PAY+'" target="_blank" rel="noopener">'+esc(T.s3pb)+'</a></div></li>'+
    '<li><b>'+esc(T.s4)+'</b>'+esc(T.s4d)+'</li></ol><div class="pfoot">'+esc(T.fine)+'</div><div class="pemerg">'+esc(T.emerg)+'</div>')}
  var SECS=['wres','wtemp','pres','mzres','lbres','emres','pr','tr','slres','toothres','biteres','er','fr','vres'];
  function clean(html){var d=document.createElement('div');d.innerHTML=html;d.querySelectorAll('img,canvas,video,audio,script,style,iframe,input,button').forEach(function(x){x.remove()});
    d.querySelectorAll('*').forEach(function(el){[].slice.call(el.attributes).forEach(function(a){if(/^on/i.test(a.name)||/^data:/i.test(a.value)||a.name==='style'&&a.value.length>300)el.removeAttribute(a.name)})});return d.innerHTML}
  function collect(){var out=[];SECS.forEach(function(id){var el=document.getElementById(id);if(!el)return;var t=(el.innerText||'').trim();if(t.length<8)return;if(id==='pr'&&el.dataset.complete!=='1')return;if(/^(tr|er|fr|pr|vres)$/.test(id)&&(el.getAttribute('aria-busy')==='true'||/(جاري|Analyzing|Analizando)/.test(t)&&t.length<300))return;
      var items=el.querySelectorAll('.item');if(items.length&&[].every.call(items,function(i){return i.children.length===1&&i.firstElementChild.classList.contains('note')}))return;
      if(/^(tr|er|fr|pr|vres)$/.test(id)&&items.length&&[].every.call(items,function(i){return i.classList.contains('flag')||i.classList.contains('amber')}))return;
      if(/^(tr|er|fr|pr|vres)$/.test(id)&&/(ما قدرنا|غير واضحة|ما تنفع|ارفع صورة ثانية|القراءة غير موثوقة|couldn.t|not clear|unreliable)/i.test(t)&&t.length<400)return;
      out.push({id:id,text:t.slice(0,20000),html:clean(el.innerHTML).slice(0,60000)})});return out}
  function b64(buf){var a=new Uint8Array(buf),s='';for(var i=0;i<a.length;i+=0x8000)s+=String.fromCharCode.apply(null,a.subarray(i,i+0x8000));return btoa(s)}
  async function seal(obj){var raw=Uint8Array.from(atob(PUBKEY),function(c){return c.charCodeAt(0)});
    var pk=await crypto.subtle.importKey('spki',raw,{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt']);
    var k=await crypto.subtle.generateKey({name:'AES-GCM',length:256},true,['encrypt']),iv=crypto.getRandomValues(new Uint8Array(12));
    var ct=await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},k,new TextEncoder().encode(JSON.stringify(obj)));
    var ek=await crypto.subtle.encrypt({name:'RSA-OAEP'},pk,await crypto.subtle.exportKey('raw',k));
    return {v:1,ek:b64(ek),iv:b64(iv),ct:b64(ct),lang:L}}
  /* one Clover payment page per order (instant confirmation); falls back to the fixed link until Clover keys are set */
  async function payLink(key,email,name){if(!key)return PAY;try{var ac=new AbortController();var tm=setTimeout(function(){ac.abort()},6000);var r=await fetch(API.replace(/submit$/,'checkout'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:key,email:email||'',name:name||''}),signal:ac.signal});clearTimeout(tm);var j=await r.json();if(j&&j.href&&/^https:\/\/[a-z0-9.-]*clover\.com\//i.test(j.href))return j.href}catch(e){}return PAY}
  window.__payLink=payLink;
  async function send(form,win){var msg=document.getElementById('pmsg'),btn=document.getElementById('psend');var bail=function(){try{win&&win.close()}catch(e){}};
    var name=form.name.value.trim(),email=form.email.value.trim(),phone=form.phone.value.trim();
    if(!name||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){bail();msg.textContent=T.fNeed;msg.className='pmsg perr';return}
    if(window.__bcRedFlag&&window.__bcRedFlag()){bail();msg.textContent=T.urg;msg.className='pmsg perr';return}if(['tr','er','fr','pr','vres'].some(function(i){var e=document.getElementById(i);return e&&(e.getAttribute('aria-busy')==='true'||/جاري|Analyzing|Analizando/.test(e.innerText||''))})){bail();msg.textContent=T.busy;msg.className='pmsg perr';return}
    if(!form.loc.value||!form.adult.checked){bail();msg.textContent=T.fNeed2;msg.className='pmsg perr';return}
    var secs=collect();if(!secs.length){bail();msg.textContent=T.fEmpty;msg.className='pmsg perr';return}
    btn.disabled=true;btn.textContent=T.fSending;msg.textContent='';msg.className='pmsg';
    try{var body=await seal({name:name,email:email,phone:phone,lang:L,consent:true,loc:form.loc.value,adult:true,ack:'educational-wellness-not-diagnosis',at:new Date().toISOString(),ua:navigator.userAgent.slice(0,160),sections:secs});
      var r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});var j=await r.json().catch(function(){return{}});
      if(!r.ok||!j.ok)throw new Error(r.status===429?'rate':(j.error||r.status));
      try{localStorage.setItem('bc_order',j.order);if(j.key)localStorage.setItem('bc_order_key',j.key);localStorage.setItem('bc_order_email',email);localStorage.setItem('bc_order_name',name);localStorage.setItem('bc_order_at',String(Date.now()))}catch(e){}try{window.dispatchEvent(new Event('bc-order'))}catch(e){}
      msg.innerHTML=esc(T.fOk)+' <b dir="ltr">'+esc(j.order)+'</b>';msg.className='pmsg pok';form.querySelectorAll('input').forEach(function(i){i.disabled=true});btn.hidden=true;
      var href=await payLink(j.key,email,name);var pb=document.getElementById('ppaybtn');if(pb)pb.href=href;var pay=document.getElementById('ppay');if(win&&!win.closed){try{win.location.href=href}catch(e){win=null}}if(!win||win.closed){if(pay){pay.hidden=false;pay.scrollIntoView({behavior:'smooth',block:'center'})}}else if(pay)pay.hidden=false;
    }catch(e){bail();msg.textContent=(e&&e.message==='rate'&&T.fRate)?T.fRate:T.fErr;msg.className='pmsg perr';btn.disabled=false;btn.textContent=T.fSend}}
  document.addEventListener('submit',function(e){if(e.target&&e.target.id==='pform'){e.preventDefault();var f=e.target,ok=f.name.value.trim()&&/@/.test(f.email.value);var w=null;if(ok){try{w=window.open('about:blank','_blank')}catch(x){}}send(f,w)}});
  function policy(){function sec(h,a,id){return '<h3 id="'+id+'">'+esc(h)+'</h3><ul>'+li(a)+'</ul>'}
    return dlg('ppolicy','<h2>'+esc(T.pT)+'</h2>'+sec(T.fPriv,T.pPriv,'pp-priv')+'<div class="prow"><button class="pa" type="button" id="pwipe">'+esc(T.wipe)+'</button></div>'+sec(T.fTerms,T.pTerms,'pp-terms')+sec(T.fRef,T.pRef,'pp-ref')+sec(T.fCont,T.pCont,'pp-cont')+sec(T.valT,T.valL,'pp-val')+'<div class="pemerg">'+esc(T.emerg)+'</div>')}
  function footer(){if(document.getElementById('pfooter'))return;var f=document.createElement('footer');f.id='pfooter';f.setAttribute('data-noi18n','1');f.dir=DIR;
    f.innerHTML=[['priv',T.fPriv],['terms',T.fTerms],['ref',T.fRef],['cont',T.fCont]].map(function(x){return '<button type="button" data-p="pol" data-s="pp-'+x[0]+'">'+esc(x[1])+'</button>'}).join('<span>·</span>')+'<p>'+esc(T.emerg)+'</p>';
    document.body.appendChild(f)}
  setInterval(function(){try{document.documentElement.classList.toggle('pcal',typeof CAL!=='undefined'&&!!CAL||!!document.querySelector('.calb.on'))}catch(e){}},700);
  document.addEventListener('click',function(e){var w=e.target.closest&&e.target.closest('#pwipe');if(!w)return;
    if(!w.getAttribute('data-arm')){w.setAttribute('data-arm','1');w.textContent=T.wipe2;return}
    try{Object.keys(localStorage).filter(function(k){return /^(bc_|bcs|qa_)/i.test(k)}).forEach(function(k){localStorage.removeItem(k)});sessionStorage.clear()}catch(x){}
    try{if(window.caches)caches.keys().then(function(ks){ks.forEach(function(k){if(/^bc-(data|user)/.test(k))caches.delete(k)})})}catch(x){}
    w.textContent=T.wiped;w.disabled=true;setTimeout(function(){location.reload()},900)});
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-p]');if(!b)return;var k=b.getAttribute('data-p');
    var open=document.querySelector('.pdlg:not([hidden])');
    if(k==='order'){if(open)hide(open);var od=order();var rf=window.__bcRedFlag&&window.__bcRedFlag(),ub=od.querySelector('.purg');
      if(rf&&!ub){ub=document.createElement('div');ub.className='pemerg purg';ub.innerHTML='<b>'+esc(T.urgT)+'</b><br>'+esc(T.urg);var h2=od.querySelector('h2');h2.parentNode.insertBefore(ub,h2.nextSibling);od.querySelector('.psteps').hidden=true}
      else if(!rf&&ub){ub.remove();od.querySelector('.psteps').hidden=false}
      show(od)}
    else if(k==='sample'){if(open)hide(open);show(sample())}
    else if(k==='start'){if(open)hide(open);tab('tongue')}
    else if(k==='pol'){if(open)hide(open);var d=policy();show(d);var t=document.getElementById(b.getAttribute('data-s'));if(t)setTimeout(function(){t.scrollIntoView({block:'start'})},60)}
    else if(k==='full'){if(open)hide(open);tab('whole');setTimeout(function(){var f=document.getElementById('bookbtn');if(f)f.click()},500)}});


  (function a11y(){try{if(localStorage.getItem('bc_big')==='1')document.documentElement.classList.add('bigtext')}catch(e){}
    var b=document.createElement('button');b.id='bcbig';b.type='button';b.textContent='Aa+';b.setAttribute('aria-pressed',document.documentElement.classList.contains('bigtext')?'true':'false');
    b.setAttribute('aria-label',L==='ar'?'تكبير الخط':(L==='es'?'Letra más grande':'Larger text'));b.title=b.getAttribute('aria-label');
    b.onclick=function(){var on=document.documentElement.classList.toggle('bigtext');b.setAttribute('aria-pressed',on?'true':'false');try{localStorage.setItem('bc_big',on?'1':'0')}catch(e){}if(on)offer();else{var o=document.getElementById('bcsimple');if(o)o.remove()}};
    function offer(){var go=document.querySelector('header.hero .bgo');if(!go||document.documentElement.classList.contains('jmode')||document.getElementById('bcsimple'))return;
      var t={ar:['تبي نمشي معك خطوة بخطوة؟','كل خطوة بشاشة لحالها، وتقدر تسمعها بصوت.','إي، ابدأ معي','لا، شكراً'],en:['Want us to guide you step by step?','One step per screen, and you can listen to each one.','Yes, guide me','No, thanks'],es:['¿Quieres que te guiemos paso a paso?','Un paso por pantalla, y puedes escuchar cada uno.','Sí, guíame','No, gracias']}[L];
      var d=document.createElement('div');d.id='bcsimple';d.setAttribute('role','dialog');d.setAttribute('aria-label',t[0]);d.setAttribute('data-noi18n','1');d.dir=DIR;
      d.innerHTML='<b>'+esc(t[0])+'</b><p>'+esc(t[1])+'</p><div><button type="button" class="y">'+esc(t[2])+'</button><button type="button" class="n">'+esc(t[3])+'</button></div>';
      d.querySelector('.y').onclick=function(){d.remove();go.click()};d.querySelector('.n').onclick=function(){d.remove()};document.body.appendChild(d);d.querySelector('.y').focus()}
    var st=document.createElement('button');st.id='bcstep';st.type='button';st.textContent=L==='ar'?'👣 خطوة بخطوة':(L==='es'?'👣 Paso a paso':'👣 Step by step');st.setAttribute('data-noi18n','1');
    st.onclick=function(){var go=document.querySelector('header.hero .bgo');if(go)go.click()};
    function addB(){if(!document.body)return;if(!document.getElementById('bcbig'))document.body.appendChild(b);if(!document.getElementById('bcstep')&&document.querySelector('header.hero .bgo'))document.body.appendChild(st)}
    setTimeout(addB,1500);if(document.body)addB();else document.addEventListener('DOMContentLoaded',addB);
    function fixUp(){[].forEach.call(document.querySelectorAll('input[type=file]'),function(inp){var l=inp.closest('label');if(!l||l.getAttribute('role'))return;l.setAttribute('role','button');l.tabIndex=0;
      l.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();inp.click()}})})}
    function live(){['tr','er','fr','pr','vres','lbres','rd_out','wres','pres','mzres','emres','pd_pres'].forEach(function(id){var e=document.getElementById(id);if(!e||e.__lv)return;e.__lv=1;e.setAttribute('aria-live','polite');var upd=function(){var b=/جاري|Analyzing|Analizando/.test(e.innerText||'')&&(e.innerText||'').length<300;if(b)e.setAttribute('aria-busy','true');else e.removeAttribute('aria-busy');srcNote(id,e);var ps=document.getElementById('psend');if(ps){var any=!!document.querySelector('[aria-busy="true"]');ps.disabled=any;ps.title=any?T.busy:''}};new MutationObserver(upd).observe(e,{childList:true,subtree:true,characterData:true});upd()})}
    var SRC={
      ar:{h:'كيف طلعت هالنتيجة؟',tr:'نموذج ذكاء اصطناعي على جوالك قرا صورة وحدة للسان، وقارن اللون والطبقة بأنماط الطب الصيني التقليدي. الثقة تقديرية: تتأثر بالإضاءة والكاميرا والأكل والشرب قبل التصوير.',er:'نموذج على جوالك قرا صورة العين، والتفسير من تراث قراءة القزحية التقليدي. ما فيه دليل علمي كافي إن القزحية تشخّص أمراض.',fr:'نموذج على جوالك قرا ملامح الوجه ولون البشرة من صورة وحدة. الثقة تقديرية: تتأثر بالإضاءة والمكياج وزاوية الكاميرا.',pr:'نموذج تتبع نقاط الجسم على جوالك قاس الزوايا من الصورة. القياسات تقريبية (ممكن تختلف ٢ لـ ٣ درجات بين صورة وثانية).',vres:'النبض انحسب من تغيّر لون الوجه في فيديو الكاميرا. قراءة تقريبية، مو بديل لجهاز قياس طبي.',e:'هذي قراءة عافية للتثقيف، مو تشخيص.'},
      en:{h:'How was this result made?',tr:'An AI model on your phone read one tongue photo and compared colour and coating with traditional Chinese medicine patterns. Confidence is approximate: light, camera, food and drink before the photo all affect it.',er:'A model on your phone read the eye photo; the interpretation comes from the traditional practice of iris reading. There is not enough scientific evidence that the iris can diagnose disease.',fr:'A model on your phone read facial features and skin colour from one photo. Confidence is approximate: light, make-up and camera angle affect it.',pr:'A body-landmark model on your phone measured angles from the photo. Measurements are approximate (they can differ by 2 to 3 degrees between photos).',vres:'Pulse was estimated from tiny colour changes in your face on camera. It is approximate and does not replace a medical device.',e:'This is an educational wellness reading, not a diagnosis.'},
      es:{h:'¿Cómo se obtuvo este resultado?',tr:'Un modelo de IA en tu teléfono leyó una foto de la lengua y comparó color y saburra con patrones de la medicina china tradicional. La confianza es aproximada: la luz, la cámara y lo que comiste o bebiste antes influyen.',er:'Un modelo en tu teléfono leyó la foto del ojo; la interpretación viene de la práctica tradicional de lectura del iris. No hay suficiente evidencia científica de que el iris diagnostique enfermedades.',fr:'Un modelo en tu teléfono leyó los rasgos del rostro y el color de la piel en una foto. La confianza es aproximada: la luz, el maquillaje y el ángulo influyen.',pr:'Un modelo de puntos del cuerpo en tu teléfono midió ángulos en la foto. Las medidas son aproximadas (pueden variar 2 a 3 grados entre fotos).',vres:'El pulso se estimó con pequeños cambios de color del rostro en la cámara. Es aproximado y no reemplaza un aparato médico.',e:'Es una lectura educativa de bienestar, no un diagnóstico.'}}[L];
    function srcNote(id,e){if(!SRC[id]||e.querySelector('.bcsrc'))return;var t=(e.innerText||'').trim();if(t.length<30||e.getAttribute('aria-busy')==='true')return;var it=e.querySelectorAll('.item');if(it.length&&[].every.call(it,function(i){return i.classList.contains('flag')||i.classList.contains('amber')}))return;
      var d=document.createElement('details');d.className='bcsrc';d.setAttribute('data-noi18n','1');d.innerHTML='<summary>ⓘ '+esc(SRC.h)+'</summary><p>'+esc(SRC[id])+' '+esc(SRC.e)+'</p>';e.appendChild(d)}
    var _fx=fixUp;fixUp=function(){_fx();live()};
    if(document.readyState!=='loading')fixUp();else document.addEventListener('DOMContentLoaded',fixUp);setTimeout(fixUp,2500);setInterval(fixUp,4000)})();
  (function rfWatch(){var last=null;function tick(){var rf=false;try{rf=!!(window.__bcRedFlag&&window.__bcRedFlag())}catch(e){}
    if(rf===last)return;last=rf;document.documentElement.classList.toggle('bcrf',rf);try{if(rf)localStorage.setItem('bc_rf',String(Date.now()));else localStorage.removeItem('bc_rf')}catch(e){}
    var b=document.getElementById('bcrfbar');if(rf&&!b){b=document.createElement('div');b.id='bcrfbar';b.setAttribute('role','alert');b.setAttribute('data-noi18n','1');b.dir=DIR;b.innerHTML='<b>'+esc(T.urgT)+'</b> '+esc(T.urg);document.body.insertBefore(b,document.body.firstChild)}else if(!rf&&b)b.remove()}
    tick();setInterval(tick,1500)})();
  function build(){
    var hero=document.querySelector('header.hero');if(!hero)return false;
    var bt=hero.querySelector('.btext');if(!bt)return false;
    var ld=bt.querySelector('.blede');if(ld&&ld.getAttribute('data-p-l')!==L){ld.textContent=T.lede;ld.setAttribute('data-noi18n','1');ld.setAttribute('data-p-l',L)}
    footer();
    if(!bt.querySelector('.poffer')){
      var go=bt.querySelector('.bgo'),gh=bt.querySelector('.bghost');
      if(go){go.textContent=T.go;go.setAttribute('data-noi18n','1')}
      if(gh){gh.style.display='none';var qk=document.createElement('div');qk.className='pquick';qk.setAttribute('data-noi18n','1');qk.dir=DIR;
        qk.innerHTML='<button type="button" class="pq" id="pqmap">🗺️ '+esc(T.qMap)+'</button><a class="pq" href="./exercises.html'+(L!=='ar'?'?lang='+L:'')+'">🏃 '+esc(T.qEx)+'</a><button type="button" class="pq" id="pqmine">✨ '+esc(L==='en'?'My space':L==='es'?'Mi espacio':'عالمي')+'</button>';
        gh.parentNode.insertBefore(qk,gh.nextSibling);qk.querySelector('#pqmap').onclick=function(){if(window.__hosOpen)window.__hosOpen()};qk.querySelector('#pqmine').onclick=function(){tab('mine');setTimeout(function(){var m=document.getElementById('mine');if(m)m.scrollIntoView({behavior:'smooth',block:'start'})},200)}}
      var w=document.createElement('div');w.setAttribute('data-noi18n','1');w.dir=DIR;w.style.display='grid';w.style.gap='14px';
      w.innerHTML='<div class="pdoc">'+av()+'<div><b>'+esc(T.docName)+'</b><small class="pcred">'+esc(T.docCred)+'</small><small>'+esc(T.docRole)+'</small><small>'+esc(T.docPlace)+'</small></div></div>'+'<div class="poffer"><div class="pk">'+esc(T.ok)+'</div><div class="pt"><b>'+esc(T.oTitle)+'</b><span>'+esc(T.oPrice)+'</span></div><p>'+esc(T.oText)+'</p><ul>'+li(T.oList)+'</ul><button class="pbtn" type="button" data-p="order">'+esc(T.oBtn)+'</button><button type="button" class="plink" data-p="sample" style="display:block;margin:8px auto 0">'+esc(T.sample)+'</button></div>';

      var note=bt.querySelector('.bnote');bt.insertBefore(w,note?note.nextSibling:null);
    }
    var mini=document.querySelector('.vshow');/* the three showcase cards hosdash.js puts in the hero */
    if(mini&&!mini.closest('.pexp')){var d=document.createElement('details');d.className='pexp';d.innerHTML='<summary data-noi18n="1">'+esc(T.explore)+'</summary>';mini.parentNode.insertBefore(d,mini);d.appendChild(mini)}
    var lang=document.getElementById('bclang'),bar=document.querySelector('.bbar');
    if(lang&&bar&&lang.parentNode!==bar){var bk=bar.querySelector('.bk');bar.insertBefore(lang,bk||null)}
    return !!(mini&&mini.closest('.pexp')&&bt.querySelector('.poffer')&&lang&&lang.parentNode===bar);
  }
  function go(){var n=0;(function tick(){var done=false;try{done=build()}catch(e){}if(done||document.querySelector('header.hero .poffer'))document.documentElement.classList.add('pready');if(++n<40&&!done)setTimeout(tick,120);else if(done)setTimeout(build,2500)})()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
  function tradLabels(){['tr','er','fr'].forEach(function(id){var el=document.getElementById(id);if(!el)return;var t=(el.innerText||'').trim();if(t.length<20||el.querySelector('.ptrad'))return;
      var items=el.querySelectorAll('.item');if(items.length&&[].every.call(items,function(i){return i.children.length===1&&i.firstElementChild.classList.contains('note')||i.classList.contains('amber')||i.classList.contains('flag')}))return;
      var d=document.createElement('div');d.className='ptrad';d.setAttribute('data-noi18n','1');d.dir=DIR;d.textContent=T.tradL;el.insertBefore(d,el.firstChild)})}
  setInterval(tradLabels,1500);
  window.__premium={show:show,hide:hide,order:order,sample:sample,collect:collect};
  if(/[?&]order\b/.test(location.search))setTimeout(function(){show(order())},1200);
})();
