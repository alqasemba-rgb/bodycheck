/* Remedy Body Check — "Know your tests": what each lab test checks, who it helps, how to prepare, and how to order it
   through the clinic. Suggests tests from the goal the person picks and from conditions they opened. Education only:
   the doctor decides which tests fit, and reads the results with the person. Sources: MedlinePlus Lab Tests,
   lab company pages (TruDiagnostic, Diagnostic Solutions Laboratory). */
(function(){'use strict';
var LG=window.__LANG||'ar',T=function(a,e,s){return LG==='en'?e:LG==='es'?s:a};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function t3(a){return a?T(a[0],a[1],a[2]):''}
var BOOK='https://dralqasem.janeapp.com';
// sample: b=blood draw, f=finger-prick/home kit, s=stool, u=urine, sa=saliva, br=breath
var SMP={b:['سحب دم','Blood draw','Extracción de sangre'],f:['عيّنة بيت (وخزة إصبع)','Home kit (finger prick)','Kit en casa (pinchazo)'],s:['عيّنة براز بالبيت','Stool sample at home','Muestra de heces en casa'],u:['بول','Urine','Orina'],sa:['لعاب','Saliva','Saliva'],br:['اختبار نَفَس بالبيت','Breath test at home','Prueba de aliento en casa'],du:['بول مجفّف بالبيت','Dried urine at home','Orina seca en casa']};
var FAST=['صيام ٨–١٢ ساعة (موية بس)','Fast 8–12 hours (water only)','Ayuno de 8–12 horas (solo agua)'],NOPREP=['ما يحتاج صيام','No fasting needed','No requiere ayuno'];
var L=[
 {k:'crp',g:'inf',ic:'🔥',s:'b',n:['مؤشر الالتهاب (hs-CRP)','Inflammation marker (hs-CRP)','Marcador de inflamación (PCR-us)'],
  w:['يقيس الالتهاب الخفيف المزمن في الجسم كله، وهو من أهم مؤشرات خطر القلب. تحت ١ ممتاز، ١–٣ متوسط، فوق ٣ عالي.','Measures low-grade, whole-body inflammation; one of the key heart-risk markers. Under 1 is great, 1–3 average, over 3 high.','Mide la inflamación crónica leve de todo el cuerpo; clave para el riesgo cardiaco. Menos de 1 excelente, 1–3 medio, más de 3 alto.'],
  y:['التعب، آلام المفاصل، الوزن الزايد، السكر، أو تاريخ قلب في العائلة.','Fatigue, joint pain, extra weight, high sugar, or heart disease in the family.','Cansancio, dolor articular, sobrepeso, azúcar alto o cardiopatía familiar.'],p:NOPREP,
  x:['زكام أو تمرين قوي أو جرح قبلها بأيام يرفعه؛ سوّه وأنت بخير.','A cold, hard workout or injury in the days before raises it; test when you feel well.','Un resfriado, ejercicio intenso o lesión días antes lo suben; hazlo cuando estés bien.']},
 {k:'hba1c',g:'sug',ic:'🍬',s:'b',n:['السكر التراكمي (HbA1c)','Average sugar (HbA1c)','Azúcar promedio (HbA1c)'],
  w:['متوسط السكر لآخر ٣ شهور. ٥.٧–٦.٤ ما قبل السكري، ٦.٥ وفوق سكري.','Your average blood sugar over 3 months. 5.7–6.4 is prediabetes, 6.5+ is diabetes.','Tu azúcar promedio de 3 meses. 5,7–6,4 prediabetes, 6,5+ diabetes.'],
  y:['عطش، تعب بعد الأكل، وزن على البطن، أو سكري في العائلة.','Thirst, tiredness after meals, belly weight, or diabetes in the family.','Sed, cansancio tras comer, grasa abdominal o diabetes familiar.'],p:NOPREP},
 {k:'ins',g:'sug',ic:'⚖️',s:'b',n:['الإنسولين الصايم و HOMA-IR','Fasting insulin & HOMA-IR','Insulina en ayunas y HOMA-IR'],
  w:['يكشف مقاومة الإنسولين قبل ما يرتفع السكر بسنين. مع سكر الصيام نحسب HOMA-IR.','Shows insulin resistance years before sugar rises. With fasting glucose it gives HOMA-IR.','Detecta la resistencia a la insulina años antes de que suba el azúcar. Con la glucosa da el HOMA-IR.'],
  y:['صعوبة نزول الوزن، جوع للحلو، تكيّس المبايض، دهون الكبد.','Hard-to-lose weight, sugar cravings, PCOS, fatty liver.','Peso difícil de bajar, antojos de dulce, SOP, hígado graso.'],p:FAST},
 {k:'lipid',g:'heart',ic:'❤️',s:'b',n:['الدهون (الكوليسترول)','Lipid panel (cholesterol)','Perfil lipídico (colesterol)'],
  w:['LDL و HDL والدهون الثلاثية. نسبة الدهون الثلاثية إلى HDL تعطي فكرة عن مقاومة الإنسولين.','LDL, HDL and triglycerides. The triglyceride-to-HDL ratio hints at insulin resistance.','LDL, HDL y triglicéridos. La razón triglicéridos/HDL orienta sobre resistencia a la insulina.'],
  y:['كل بالغ كل كم سنة، وأكثر إذا فيه ضغط أو سكر أو قلب بالعائلة.','Every adult every few years, more often with blood pressure, sugar or family heart disease.','Todo adulto cada pocos años; más a menudo con presión, azúcar o cardiopatía familiar.'],p:FAST},
 {k:'apob',g:'heart',ic:'🫀',s:'b',n:['ApoB','ApoB','ApoB'],
  w:['يعدّ جزيئات الدهون اللي تدخل جدار الشريان؛ أدق من LDL لوحده.','Counts the fat particles that enter artery walls; more precise than LDL alone.','Cuenta las partículas de grasa que entran en la pared arterial; más preciso que el LDL solo.'],
  y:['إذا LDL طبيعي بس فيه سكر أو دهون ثلاثية عالية أو قلب بالعائلة.','If LDL looks normal but you have high sugar, high triglycerides or family heart disease.','Si el LDL es normal pero hay azúcar o triglicéridos altos o cardiopatía familiar.'],p:NOPREP},
 {k:'lpa',g:'heart',ic:'🧬',s:'b',n:['Lp(a) البروتين الدهني (أ)','Lipoprotein(a)','Lipoproteína(a)'],
  w:['دهن وراثي يرفع خطر الجلطات؛ يكفي تسويه مرة وحدة بالعمر.','An inherited fat particle that raises clot and heart risk; once in a lifetime is enough.','Partícula heredada que sube el riesgo de infarto; basta hacerla una vez en la vida.'],
  y:['جلطة أو قلب مبكر بالعائلة.','Early heart attack or stroke in the family.','Infarto o ictus temprano en la familia.'],p:NOPREP},
 {k:'hcy',g:'heart',ic:'🧪',s:'b',n:['الهوموسيستين','Homocysteine','Homocisteína'],
  w:['يرتفع إذا B12 أو الفولات أو B6 ناقصة، ويأثر على الأوعية والذاكرة.','Rises when B12, folate or B6 are low; affects vessels and memory.','Sube si faltan B12, folato o B6; afecta vasos y memoria.'],
  y:['ذاكرة ضعيفة، تنميل، نباتي، أو تغيّر جين MTHFR.','Memory slips, numbness, vegan diet, or MTHFR variant.','Olvidos, hormigueo, dieta vegana o variante MTHFR.'],p:FAST},
 {k:'thy',g:'hor',ic:'🦋',s:'b',n:['الغدة الكاملة (TSH, Free T4, Free T3, الأجسام المضادة)','Full thyroid (TSH, free T4, free T3, antibodies)','Tiroides completa (TSH, T4L, T3L, anticuerpos)'],
  w:['مو بس TSH: الهرمونات الحرة والأجسام المضادة (TPO) تكشف هاشيموتو مبكر.','Not just TSH: free hormones and antibodies (TPO) catch Hashimoto\'s early.','No solo TSH: hormonas libres y anticuerpos (TPO) detectan Hashimoto temprano.'],
  y:['تعب، برودة، تساقط شعر، وزن، إمساك، أو قلق وخفقان.','Fatigue, feeling cold, hair loss, weight change, constipation, or anxiety and palpitations.','Cansancio, frío, caída de pelo, peso, estreñimiento o ansiedad y palpitaciones.'],p:['الصبح، وأوقف البيوتين ٢–٣ أيام قبل','Morning; stop biotin 2–3 days before','Por la mañana; deja la biotina 2–3 días antes']},
 {k:'vitd',g:'nut',ic:'☀️',s:'b',n:['فيتامين D','Vitamin D (25-OH)','Vitamina D (25-OH)'],
  w:['مخزون فيتامين D؛ يأثر على العظم والمناعة والمزاج.','Your vitamin D store; affects bones, immunity and mood.','Tu reserva de vitamina D; afecta huesos, defensas y ánimo.'],
  y:['قلة شمس، آلام عظام، تعب، زكام متكرر.','Little sun, bone aches, fatigue, frequent colds.','Poco sol, dolor óseo, cansancio, resfriados frecuentes.'],p:NOPREP},
 {k:'b12',g:'nut',ic:'🔋',s:'b',n:['B12 والفولات (ومعها MMA)','B12 and folate (with MMA)','B12 y folato (con AMM)'],
  w:['B12 لحاله ممكن يطلع طبيعي وهو ناقص بالخلايا؛ MMA يكشف النقص الحقيقي.','B12 alone can look normal while cells are short; MMA shows a true deficiency.','La B12 sola puede verse normal con déficit celular; el AMM muestra el déficit real.'],
  y:['تنميل، تعب، نسيان، ميتفورمين أو حبوب حموضة، نباتي.','Numbness, fatigue, forgetfulness, metformin or acid pills, vegan diet.','Hormigueo, cansancio, olvidos, metformina o antiácidos, dieta vegana.'],p:NOPREP},
 {k:'iron',g:'nut',ic:'🩸',s:'b',n:['الحديد الكامل والفيريتين','Iron panel & ferritin','Perfil de hierro y ferritina'],
  w:['الفيريتين = مخزون الحديد. ناقص يسبب تعب وتساقط شعر حتى لو الهيموجلوبين طبيعي.','Ferritin is your iron store. Low ferritin causes fatigue and hair loss even with normal hemoglobin.','La ferritina es tu reserva de hierro. Baja da cansancio y caída de pelo aun con hemoglobina normal.'],
  y:['تعب، تساقط شعر، دورة غزيرة، رجول ما تهدى بالليل.','Fatigue, hair loss, heavy periods, restless legs at night.','Cansancio, caída de pelo, reglas abundantes, piernas inquietas.'],p:['الصبح، وبدون حبوب حديد ٢٤ ساعة','Morning, no iron pills for 24 h','Por la mañana, sin hierro 24 h']},
 {k:'mg',g:'nut',ic:'🧂',s:'b',n:['مغنيسيوم كريات الدم الحمراء (RBC Mg)','Red-cell magnesium (RBC Mg)','Magnesio eritrocitario'],
  w:['يقيس المغنيسيوم داخل الخلايا؛ تحليل الدم العادي يطلع طبيعي غالباً حتى مع النقص.','Measures magnesium inside cells; the routine serum test often looks normal despite a shortage.','Mide el magnesio dentro de las células; el análisis sérico suele salir normal aunque falte.'],
  y:['شد عضلي، صداع، نوم خفيف، خفقان.','Cramps, headaches, light sleep, palpitations.','Calambres, dolor de cabeza, sueño ligero, palpitaciones.'],p:NOPREP},
 {k:'o3i',g:'nut',ic:'🐟',s:'f',n:['مؤشر أوميغا ٣','Omega-3 index','Índice omega-3'],
  w:['نسبة أوميغا ٣ في جدار الخلايا؛ فوق ٨٪ أفضل للقلب والدماغ.','The share of omega-3 in cell membranes; above 8% is best for heart and brain.','El porcentaje de omega-3 en las membranas; más de 8% es lo mejor para corazón y cerebro.'],
  y:['إذا تاخذ زيت سمك وتبي تعرف هل يكفي.','If you take fish oil and want to know if it is enough.','Si tomas aceite de pescado y quieres saber si basta.'],p:NOPREP},
 {k:'cmp',g:'base',ic:'🧫',s:'b',n:['الكبد والكلى والأملاح (CMP)','Liver, kidney & salts (CMP)','Hígado, riñón y sales (CMP)'],
  w:['وظائف الكبد (ALT, AST) والكلى (الكرياتينين، eGFR) والأملاح والسكر.','Liver enzymes (ALT, AST), kidneys (creatinine, eGFR), salts and sugar.','Enzimas hepáticas (ALT, AST), riñón (creatinina, eGFR), sales y azúcar.'],
  y:['فحص أساسي سنوي، وقبل أي أعشاب قوية أو مكملات كثيرة.','A yearly baseline, and before strong herbs or many supplements.','Básico anual, y antes de hierbas fuertes o muchos suplementos.'],p:FAST},
 {k:'cbc',g:'base',ic:'🔬',s:'b',n:['صورة الدم الكاملة (CBC)','Complete blood count (CBC)','Hemograma completo'],
  w:['كريات الدم الحمراء والبيضاء والصفائح: فقر الدم، العدوى، المناعة.','Red and white cells and platelets: anemia, infection, immunity.','Glóbulos rojos, blancos y plaquetas: anemia, infección, defensas.'],
  y:['فحص أساسي سنوي.','A yearly baseline.','Básico anual.'],p:NOPREP},
 {k:'ggt',g:'base',ic:'🫁',s:'b',n:['GGT إنزيم الكبد','GGT liver enzyme','GGT enzima hepática'],
  w:['يرتفع مع دهون الكبد والضغط التأكسدي ومشاكل المرارة.','Rises with fatty liver, oxidative stress and bile-flow problems.','Sube con hígado graso, estrés oxidativo y problemas biliares.'],
  y:['دهون كبد، ثقل بعد الدهون، مرارة.','Fatty liver, heaviness after fatty meals, gallbladder issues.','Hígado graso, pesadez tras grasas, vesícula.'],p:FAST},
 {k:'ua',g:'inf',ic:'🦶',s:'b',n:['حمض اليوريك','Uric acid','Ácido úrico'],
  w:['عالي يسبب النقرس، ومرتبط بالضغط ودهون الكبد والفركتوز.','High levels cause gout and track with blood pressure, fatty liver and fructose.','Alto causa gota y se asocia a presión, hígado graso y fructosa.'],
  y:['ألم إبهام القدم أو المفاصل، لحوم حمراء كثيرة.','Big-toe or joint pain, lots of red meat.','Dolor del dedo gordo o articular, mucha carne roja.'],p:FAST},
 {k:'sex',g:'hor',ic:'⚡',s:'b',n:['الهرمونات (تستوستيرون، SHBG، إستراديول، بروجستيرون، DHEA-S)','Sex hormones (testosterone, SHBG, estradiol, progesterone, DHEA-S)','Hormonas (testosterona, SHBG, estradiol, progesterona, DHEA-S)'],
  w:['صورة الهرمونات للرجال والنساء.','A hormone picture for men and women.','Panorama hormonal para hombres y mujeres.'],
  y:['طاقة ورغبة قليلة، دورة غير منتظمة، سن اليأس، عضل يذوب.','Low energy or libido, irregular periods, menopause, losing muscle.','Poca energía o libido, reglas irregulares, menopausia, pérdida muscular.'],p:['الصبح قبل ١٠؛ للنساء يوم معيّن من الدورة حسب الطبيب','Before 10 am; for women, a set cycle day per the doctor','Antes de las 10; en mujeres, el día del ciclo que diga el médico']},
 {k:'dutch',g:'hor',ic:'🌙',s:'du',n:['هرمونات وكورتيزول اليوم كامل (DUTCH)','Day-long hormones & cortisol (DUTCH)','Hormonas y cortisol del día (DUTCH)'],
  w:['٤–٥ عيّنات بول بالبيت ترسم الكورتيزول على مدار اليوم وطريقة تكسير الهرمونات.','4–5 home urine samples map cortisol through the day and how hormones are broken down.','4–5 muestras de orina en casa trazan el cortisol del día y cómo se degradan las hormonas.'],
  y:['توتر، أرق، تعب الصبح، سن اليأس.','Stress, insomnia, morning fatigue, menopause.','Estrés, insomnio, cansancio matinal, menopausia.'],p:['حسب تعليمات الكيت','Per the kit instructions','Según las instrucciones del kit']},
 {k:'gimap',g:'gut',ic:'🦠',s:'s',n:['تحليل الأمعاء بالحمض النووي (GI-MAP)','Gut DNA stool test (GI-MAP)','Prueba de heces por ADN (GI-MAP)'],
  w:['يكشف البكتيريا والطفيليات والفطريات وجرثومة المعدة، ومؤشرات الالتهاب والهضم في الأمعاء، بتقنية qPCR.','Uses qPCR to detect bacteria, parasites, fungi and H. pylori, plus gut inflammation and digestion markers.','Con qPCR detecta bacterias, parásitos, hongos y H. pylori, y marcadores de inflamación y digestión.'],
  y:['انتفاخ، قولون، إسهال أو إمساك مزمن، أكزيما، تعب ما له سبب.','Bloating, IBS, chronic diarrhea or constipation, eczema, unexplained fatigue.','Hinchazón, colon irritable, diarrea o estreñimiento crónico, eccema, cansancio sin causa.'],p:['وقّف البروبيوتك والمضاد الحيوي حسب تعليمات الطبيب','Pause probiotics and antibiotics as the doctor directs','Pausa probióticos y antibióticos según indique el médico']},
 {k:'sibo',g:'gut',ic:'💨',s:'br',n:['اختبار نَفَس للبكتيريا الزايدة (SIBO)','SIBO breath test','Prueba de aliento SIBO'],
  w:['يقيس غازات الهيدروجين والميثان بعد شراب سكر؛ يكشف البكتيريا الزايدة في الأمعاء الدقيقة.','Measures hydrogen and methane after a sugar drink; detects bacterial overgrowth in the small intestine.','Mide hidrógeno y metano tras una bebida azucarada; detecta sobrecrecimiento bacteriano.'],
  y:['انتفاخ بعد الأكل مباشرة، غازات، قولون.','Bloating right after meals, gas, IBS.','Hinchazón justo tras comer, gases, colon irritable.'],p:['أكل خاص يوم قبل + صيام ١٢ ساعة','Special diet the day before + 12 h fast','Dieta especial el día antes + 12 h de ayuno']},
 {k:'oat',g:'gut',ic:'⚗️',s:'u',n:['الأحماض العضوية (OAT)','Organic acids (OAT)','Ácidos orgánicos (OAT)'],
  w:['بول الصبح يعطي صورة عن الطاقة في الخلايا، الفيتامينات، النواقل العصبية، والفطريات.','A morning urine sample gives a picture of cell energy, vitamins, neurotransmitters and yeast.','La orina matinal muestra energía celular, vitaminas, neurotransmisores y levaduras.'],
  y:['تعب مزمن، تشتت، فطريات متكررة.','Chronic fatigue, brain fog, recurring yeast.','Cansancio crónico, niebla mental, hongos recurrentes.'],p:['بول أول الصبح','First-morning urine','Primera orina de la mañana']},
 {k:'food',g:'gut',ic:'🥜',s:'b',n:['حساسية الأكل (IgE) وتحسّس الأكل (IgG)','Food allergy (IgE) & food sensitivity (IgG)','Alergia (IgE) y sensibilidad alimentaria (IgG)'],
  w:['IgE يكشف الحساسية الحقيقية. IgG مستخدم في الطب الوظيفي لكن الدليل عليه ضعيف، فنفسّره مع الطبيب وما نمنع أكل كثير بسببه بس.','IgE shows true allergy. IgG is used in functional medicine but its evidence is weak, so read it with the doctor and do not cut many foods on it alone.','IgE muestra alergia real. IgG se usa en medicina funcional pero su evidencia es débil; interprétalo con el médico y no elimines muchos alimentos solo por él.'],
  y:['طفح، حكة، انتفاخ مع أكلات معيّنة.','Rash, itching or bloating with certain foods.','Sarpullido, picor o hinchazón con ciertos alimentos.'],p:NOPREP},
 {k:'celiac',g:'gut',ic:'🌾',s:'b',n:['حساسية القمح (سيلياك tTG-IgA)','Celiac screen (tTG-IgA)','Celiaquía (tTG-IgA)'],
  w:['يكشف مرض السيلياك. لازم تكون تاكل قمح وقت التحليل.','Screens for celiac disease. You must be eating gluten at the time of the test.','Detecta la celiaquía. Debes estar comiendo gluten al hacerla.'],
  y:['انتفاخ وإسهال مع الخبز، فقر دم ما له سبب.','Bloating and diarrhea with bread, unexplained anemia.','Hinchazón y diarrea con pan, anemia sin causa.'],p:NOPREP},
 {k:'truage',g:'age',ic:'⏳',s:'f',n:['العمر البيولوجي (TruAge من TruDiagnostic)','Biological age (TruAge by TruDiagnostic)','Edad biológica (TruAge de TruDiagnostic)'],
  w:['يقرا «مثيلة» الحمض النووي ويطلع عمرك البيولوجي وسرعة تقدّمك بالعمر (DunedinPACE)، وأعمار أجهزة الجسم.','Reads DNA methylation to give your biological age, your pace of aging (DunedinPACE) and organ-system ages.','Lee la metilación del ADN y da tu edad biológica, tu ritmo de envejecimiento (DunedinPACE) y la edad de tus sistemas.'],
  y:['لمن يبي يتابع برنامج إطالة العمر (بيوريجيوليترات، ببتيدات) قبل وبعد ٦–١٢ شهر.','For anyone tracking a longevity program (bioregulators, peptides) before and after 6–12 months.','Para quien sigue un programa de longevidad (biorreguladores, péptidos) antes y después de 6–12 meses.'],p:['كيت بالبيت','Home kit','Kit en casa']},
 {k:'trudna',g:'age',ic:'🧬',s:'f',n:['تحليل الجينات (TruDNA)','Genetic report (TruDNA)','Informe genético (TruDNA)'],
  w:['يوضح وش ورثت (مثل MTHFR والاستجابة لبعض الأدوية) جنب التحليل الإبيجيني اللي يوضح وش يتغيّر الحين.','Shows what you inherited (like MTHFR or response to some medicines) next to the epigenetic test showing what is changing now.','Muestra lo heredado (como MTHFR o la respuesta a algunos fármacos) junto al epigenético que muestra lo que cambia ahora.'],
  y:['مرة وحدة بالعمر لتخطيط الأكل والمكملات.','Once in a lifetime, to plan food and supplements.','Una vez en la vida, para planificar dieta y suplementos.'],p:['كيت بالبيت','Home kit','Kit en casa']},
 {k:'telo',g:'age',ic:'🧵',s:'b',n:['طول التيلومير','Telomere length','Longitud de telómeros'],
  w:['أطراف الكروموسومات تقصر مع العمر والتوتر؛ استخدمها د. بيل لورنس في دراسات البيوريجيوليترات.','Chromosome end-caps shorten with age and stress; Dr. Bill Lawrence used them in his bioregulator studies.','Los extremos de los cromosomas se acortan con la edad y el estrés; el Dr. Bill Lawrence los usó en sus estudios de biorreguladores.'],
  y:['متابعة إطالة العمر على المدى الطويل (سنين مو شهور).','Long-term longevity tracking (years, not months).','Seguimiento de longevidad a largo plazo (años, no meses).'],p:NOPREP},
 {k:'metals',g:'tox',ic:'🪨',s:'b',n:['المعادن الثقيلة (رصاص، زئبق، زرنيخ)','Heavy metals (lead, mercury, arsenic)','Metales pesados (plomo, mercurio, arsénico)'],
  w:['يقيس التعرّض الحالي للمعادن الثقيلة.','Measures current exposure to heavy metals.','Mide la exposición actual a metales pesados.'],
  y:['سمك كثير (زئبق)، بيت قديم أو شغل فيه رصاص، كحل أو أعشاب مستوردة.','Lots of fish (mercury), old house or lead work, imported kohl or herbs.','Mucho pescado (mercurio), casa vieja o trabajo con plomo, kohl o hierbas importadas.'],p:NOPREP},
 {k:'psa',g:'hor',ic:'🛡️',s:'b',n:['PSA للبروستاتا','PSA (prostate)','PSA (próstata)'],
  w:['فحص للبروستاتا للرجال؛ القرار فيه مع الطبيب حسب العمر والعائلة.','A prostate screen for men; decide with the doctor by age and family history.','Cribado de próstata en hombres; se decide con el médico según edad y familia.'],
  y:['رجال ٥٠ وفوق، أو ٤٥ مع تاريخ عائلي.','Men 50+, or 45+ with family history.','Hombres 50+, o 45+ con antecedentes.'],p:['بدون جماع أو ركوب دراجة يومين قبل','No ejaculation or cycling for 2 days before','Sin eyacular ni bicicleta 2 días antes']}
];
var G={inf:['🔥','التهاب ومفاصل','Inflammation & joints','Inflamación y articulaciones'],sug:['🍬','السكر والوزن','Sugar & weight','Azúcar y peso'],heart:['❤️','القلب','Heart','Corazón'],hor:['⚡','الهرمونات والغدة','Hormones & thyroid','Hormonas y tiroides'],nut:['🔋','التعب والفيتامينات','Fatigue & vitamins','Cansancio y vitaminas'],base:['🧫','الأساسيات السنوية','Yearly basics','Básicos anuales'],gut:['🦠','الأمعاء والهضم','Gut & digestion','Intestino y digestión'],age:['⏳','العمر البيولوجي','Biological age','Edad biológica'],tox:['🪨','السموم','Toxins','Tóxicos']};
var GOALS=[['tired','😴','تعبان على طول','Always tired','Siempre cansado',['iron','vitd','b12','thy','mg','crp']],['gut','🫃','انتفاخ وقولون','Bloating & bowels','Hinchazón e intestino',['gimap','sibo','celiac','food','crp']],['sugar','🍬','الوزن والسكر','Weight & sugar','Peso y azúcar',['hba1c','ins','lipid','ggt','thy']],['heart','❤️','القلب والضغط','Heart & pressure','Corazón y presión',['lipid','apob','lpa','crp','hcy']],['joint','🦴','مفاصل وألم','Joints & pain','Articulaciones y dolor',['crp','ua','vitd','mg']],['hor','⚡','هرمونات ورغبة','Hormones & libido','Hormonas y libido',['sex','thy','dutch','vitd']],['sleep','🌙','نوم وتوتر','Sleep & stress','Sueño y estrés',['dutch','mg','iron','thy']],['age','⏳','إطالة العمر','Longevity','Longevidad',['truage','trudna','apob','lpa','hba1c','crp','o3i']]];
// condition region (from the condition library) -> helpful tests, used for "based on what you looked at"
var REG={joints:['crp','ua','vitd','mg'],heart:['lipid','apob','lpa','crp','hcy'],gut:['gimap','sibo','celiac','crp'],brain:['b12','vitd','mg','thy','hcy'],glands:['thy','sex','dutch','hba1c'],skin:['food','gimap','iron','vitd'],blood:['cbc','iron','b12','hcy'],liver:['cmp','ggt','ins','lipid'],kidneys:['cmp','ua','hba1c'],lungs:['cbc','vitd','crp']};
function by(k){for(var i=0;i<L.length;i++)if(L[i].k===k)return L[i]}
function card(x){return '<div class="item" style="margin-top:8px"><b>'+x.ic+' '+esc(t3(x.n))+'</b>'+
 '<span class="note">🔎 '+T('وش يكشف: ','What it shows: ','Qué muestra: ')+esc(t3(x.w))+'</span>'+
 '<span class="note">🙋 '+T('مفيد لـ: ','Helpful if: ','Útil si: ')+esc(t3(x.y))+'</span>'+
 '<span class="note">🧾 '+esc(t3(SMP[x.s]))+' · '+esc(t3(x.p))+'</span>'+(x.x?'<span class="note">⚠️ '+esc(t3(x.x))+'</span>':'')+'</div>'}
function list(ks){return ks.map(function(k){var x=by(k);return x?card(x):''}).join('')}
function suggested(){var s=[];try{var c=JSON.parse(localStorage.getItem('bc_cond_last')||'null');var D=window.__conds||[];D.forEach(function(d){if(d.i===c&&REG[d.r])s=REG[d.r]})}catch(e){}return s}
function render(el){
 var h='<p class="note">'+T('كل تحليل وش يكشف، لمين مفيد، وكيف تستعد له. الطبيب هو اللي يختار التحاليل المناسبة لك ويقرا النتيجة معك.','What each test shows, who it helps, and how to prepare. The doctor chooses the right tests for you and reads the results with you.','Qué muestra cada análisis, a quién ayuda y cómo prepararte. El médico elige los adecuados y revisa los resultados contigo.')+'</p>';
 h+='<b style="display:block;margin-top:6px">'+T('وش يضايقك؟ نقترح لك التحاليل:','What bothers you? We suggest tests:','¿Qué te molesta? Te sugerimos análisis:')+'</b><div class="row" style="flex-wrap:wrap;gap:6px;margin-top:6px">'+GOALS.map(function(g){return '<button type="button" class="pchip" data-lg="'+g[0]+'" style="min-height:44px">'+g[1]+' '+esc(T(g[2],g[3],g[4]))+'</button>'}).join('')+'</div><div id="lgo"></div>';
 var sg=suggested();if(sg.length)h+='<div class="wk" style="margin-top:10px"><b>🧭 '+T('حسب الحالة اللي فتحتها في مكتبة الحالات','Based on the condition you opened in the library','Según la condición que abriste en la biblioteca')+'</b>'+list(sg)+'</div>';
 h+='<details style="margin-top:10px"><summary style="cursor:pointer;font-weight:700">📚 '+T('كل التحاليل حسب الجهاز','All tests by system','Todos los análisis por sistema')+'</summary>'+Object.keys(G).map(function(g){var xs=L.filter(function(x){return x.g===g});return '<div class="wk" style="margin-top:8px"><b>'+G[g][0]+' '+esc(T(G[g][1],G[g][2],G[g][3]))+'</b>'+xs.map(card).join('')+'</div>'}).join('')+'</details>';
 h+='<a href="'+BOOK+'" target="_blank" rel="noopener" class="pchip" style="display:inline-flex;align-items:center;gap:8px;min-height:52px;margin-top:12px;padding:12px 20px;font-size:17px;font-weight:700;text-decoration:none;background:linear-gradient(90deg,#f3dfa8,#d4af6c);color:#13261f;border:0">🧪 '+T('اطلب تحاليلك مع الطبيب','Order your labs with the doctor','Pide tus análisis con el médico')+'</a>';
 h+='<p class="note" style="margin-top:8px;opacity:.8">'+T('سحب الدم في LabCorp أو Quest، والكيتات (الأمعاء، العمر البيولوجي) توصلك البيت. التحاليل للتثقيف والمتابعة، والتشخيص عند الطبيب.','Blood is drawn at LabCorp or Quest; home kits (gut, biological age) are shipped to you. Tests are for education and follow-up; diagnosis is with the doctor.','La sangre se extrae en LabCorp o Quest; los kits (intestino, edad biológica) llegan a casa. Son para educación y seguimiento; el diagnóstico lo hace el médico.')+'</p>';
 el.innerHTML=h;
 el.addEventListener('click',function(e){var b=e.target.closest('[data-lg]');if(!b)return;var g=GOALS.filter(function(x){return x[0]===b.dataset.lg})[0];el.querySelectorAll('[data-lg]').forEach(function(z){z.classList.toggle('on',z===b)});el.querySelector('#lgo').innerHTML='<div class="wk" style="margin-top:8px">'+list(g[5])+'</div>'})}
window.__labCard=function(k){var x=by(k);return x?card(x):''};window.__labGuideFor=function(region){return (REG[region]||[]).map(function(k){var x=by(k);return x?t3(x.n):''}).filter(Boolean)};
function go(){var W=window.__W;if(W&&W.add){W.add({id:'labguide',g:1,o:-1.5,ic:'🧪',ev:['sci'],t:T('اعرف تحاليلك: وش يكشف كل تحليل','Know your tests: what each one shows','Conoce tus análisis: qué muestra cada uno'),s:T('CRP، السكر، الغدة، الأمعاء، العمر البيولوجي... واقتراح حسب حالتك','CRP, sugar, thyroid, gut, biological age… with suggestions for you','PCR, azúcar, tiroides, intestino, edad biológica… con sugerencias para ti'),r:render});
  if(/[?&]labs=1/.test(location.search))setTimeout(function(){W.open('labguide')},700)}else setTimeout(go,60)}
go();
})();
