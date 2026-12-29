/* Remedy Body Check — «My plate» food analyzer: calories, macros, fibre, essential-amino-acid score and the limiting amino acid,
   natural food enzymes, and which foods help or block each other. Values per 100 g are rounded from USDA FoodData Central;
   amino-acid profiles are typical values per food group (mg per g protein) compared with the WHO/FAO/UNU 2007 adult pattern.
   Estimates for education, not a diet prescription. Halal list: no pork, no alcohol. */
(function(){'use strict';
var LG=window.__LANG||'ar',T=function(a,e,s){return LG==='en'?e:LG==='es'?s:a};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ld(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var AN='٠١٢٣٤٥٦٧٨٩',PC=LG==='ar'?'٪':'%';function nf(x,d){var s=(Math.round(x*Math.pow(10,d||0))/Math.pow(10,d||0)).toString();return LG==='ar'?s.replace(/\d/g,function(c){return AN[c]}).replace('.','٫'):s}
// amino-acid profile by group: His, Ile, Leu, Lys, SAA (Met+Cys), AAA (Phe+Tyr), Thr, Trp, Val  (mg per g protein)
var AA=['His','Ile','Leu','Lys','SAA','AAA','Thr','Trp','Val'];
var AAN={His:['هستيدين','Histidine','Histidina'],Ile:['أيزوليوسين','Isoleucine','Isoleucina'],Leu:['ليوسين','Leucine','Leucina'],Lys:['لايسين','Lysine','Lisina'],SAA:['ميثيونين وسيستين','Methionine + cysteine','Metionina + cisteína'],AAA:['فينيل ألانين وتيروسين','Phenylalanine + tyrosine','Fenilalanina + tirosina'],Thr:['ثريونين','Threonine','Treonina'],Trp:['تريبتوفان','Tryptophan','Triptófano'],Val:['فالين','Valine','Valina']};
var REF=[15,30,59,45,22,38,23,6,39];
var GP={meat:[32,46,80,88,38,75,44,11,50],egg:[24,54,86,70,57,93,48,16,68],dairy:[27,54,98,79,34,97,45,14,66],leg:[28,43,76,69,21,81,38,9,50],soy:[26,46,78,63,26,88,39,13,48],grain:[23,37,70,32,40,80,30,11,47],nut:[25,37,68,35,35,80,35,14,50],quin:[29,36,59,54,36,62,30,12,42],veg:[20,35,55,50,25,65,35,11,45]};
// id, icon, [ar,en,es], group, kcal, protein, carbs, fat, fibre (per 100 g), serving g, [serving label ar,en,es], tags
var F=[
['rice','🍚',['رز أبيض مطبوخ','White rice, cooked','Arroz blanco cocido'],'grain',130,2.7,28,0.3,0.4,158,['كوب','1 cup','1 taza'],[]],
['brice','🍚',['رز بني مطبوخ','Brown rice, cooked','Arroz integral cocido'],'grain',123,2.7,26,1,1.6,158,['كوب','1 cup','1 taza'],['mg']],
['pita','🫓',['خبز عربي','Pita bread','Pan árabe'],'grain',275,9.1,56,1.2,2.2,60,['رغيف','1 loaf','1 pieza'],[]],
['wbread','🍞',['خبز بر (قمح كامل)','Whole-wheat bread','Pan integral'],'grain',252,12.5,43,3.5,6,32,['شريحة','1 slice','1 rebanada'],['mg']],
['oats','🥣',['شوفان','Oats','Avena'],'grain',389,16.9,66,6.9,10.6,40,['نص كوب ناشف','½ cup dry','½ taza seca'],['mg','fe']],
['quinoa','🌾',['كينوا مطبوخة','Quinoa, cooked','Quinoa cocida'],'quin',120,4.4,21,1.9,2.8,185,['كوب','1 cup','1 taza'],['mg','fe']],
['tortilla','🌮',['تورتيا ذرة','Corn tortilla','Tortilla de maíz'],'grain',218,5.7,45,2.9,6.3,26,['حبة','1 piece','1 pieza'],['ca']],
['lentil','🥣',['عدس مطبوخ','Lentils, cooked','Lentejas cocidas'],'leg',116,9,20,0.4,7.9,198,['كوب','1 cup','1 taza'],['fe','fol','k']],
['chick','🫘',['حمص حب مطبوخ','Chickpeas, cooked','Garbanzos cocidos'],'leg',164,8.9,27,2.6,7.6,82,['نص كوب','½ cup','½ taza'],['fe','fol']],
['hummus','🥙',['حمص بطحينة','Hummus','Hummus'],'leg',166,7.9,14,9.6,6,60,['٤ ملاعق','4 tbsp','4 cdas'],['fe']],
['foul','🫘',['فول مدمس','Fava beans (ful)','Habas (ful)'],'leg',110,7.6,19.6,0.4,5.4,170,['كوب','1 cup','1 taza'],['fe','fol']],
['bbean','🫘',['فاصوليا سوداء','Black beans','Frijoles negros'],'leg',132,8.9,24,0.5,8.7,86,['نص كوب','½ cup','½ taza'],['fe','fol','mg']],
['tofu','🧊',['توفو','Tofu','Tofu'],'soy',144,17,2.8,8.7,2.3,100,['قطعة','1 piece','1 trozo'],['ca','fe']],
['chicken','🍗',['صدر دجاج مطبوخ','Chicken breast, cooked','Pechuga de pollo cocida'],'meat',165,31,0,3.6,0,120,['قطعة بحجم الكف','palm-size piece','pieza del tamaño de la palma'],['b12']],
['lamb','🍖',['لحم غنم مطبوخ','Lamb, cooked','Cordero cocido'],'meat',206,28,0,9.5,0,100,['قطعة','1 piece','1 trozo'],['fe','zn','b12']],
['beef','🥩',['لحم بقري قليل الدهن','Lean beef, cooked','Res magra cocida'],'meat',217,26,0,12,0,100,['قطعة','1 piece','1 trozo'],['fe','zn','b12']],
['salmon','🐟',['سلمون مطبوخ','Salmon, cooked','Salmón cocido'],'meat',206,22,0,12,0,120,['قطعة','1 fillet','1 filete'],['o3','d','b12']],
['hammour','🐟',['سمك أبيض (هامور)','White fish (grouper)','Pescado blanco (mero)'],'meat',118,25,0,1.3,0,120,['قطعة','1 fillet','1 filete'],['b12']],
['shrimp','🦐',['روبيان مطبوخ','Shrimp, cooked','Camarones cocidos'],'meat',99,24,0.2,0.3,0,100,['حصة','1 portion','1 porción'],['zn','b12']],
['tuna','🐟',['تونة معلبة بالماي','Tuna, canned in water','Atún en agua'],'meat',116,26,0,0.8,0,120,['علبة','1 can','1 lata'],['b12','d']],
['egg','🥚',['بيضة','Egg','Huevo'],'egg',143,12.6,0.7,9.5,0,50,['بيضة','1 egg','1 huevo'],['b12','d']],
['yogurt','🥛',['زبادي (روب)','Yogurt, plain','Yogur natural'],'dairy',61,3.5,4.7,3.3,0,245,['كوب','1 cup','1 taza'],['ca','cult']],
['greek','🥛',['زبادي يوناني قليل الدسم','Greek yogurt, low-fat','Yogur griego bajo en grasa'],'dairy',59,10.2,3.6,0.4,0,170,['علبة','1 tub','1 envase'],['ca','cult']],
['laban','🥛',['لبن (رايب)','Laban (buttermilk)','Laban (suero de leche)'],'dairy',40,3.3,4.8,0.9,0,245,['كوب','1 cup','1 taza'],['ca','cult']],
['milk','🥛',['حليب كامل','Whole milk','Leche entera'],'dairy',61,3.2,4.8,3.3,0,244,['كوب','1 cup','1 taza'],['ca','d']],
['feta','🧀',['جبن فيتا','Feta cheese','Queso feta'],'dairy',264,14,4.1,21,0,30,['قطعة صغيرة','small piece','trozo pequeño'],['ca']],
['dates','🌴',['تمر','Dates','Dátiles'],'veg',277,1.8,75,0.2,6.7,72,['٣ حبات','3 dates','3 dátiles'],['k','mg']],
['banana','🍌',['موز','Banana','Plátano'],'veg',89,1.1,23,0.3,2.6,118,['حبة','1 banana','1 plátano'],['k','enzA']],
['apple','🍎',['تفاح','Apple','Manzana'],'veg',52,0.3,14,0.2,2.4,182,['حبة','1 apple','1 manzana'],[]],
['orange','🍊',['برتقال','Orange','Naranja'],'veg',47,0.9,12,0.1,2.4,131,['حبة','1 orange','1 naranja'],['c']],
['kiwi','🥝',['كيوي','Kiwi','Kiwi'],'veg',61,1.1,15,0.5,3,69,['حبة','1 kiwi','1 kiwi'],['c','enzP']],
['pine','🍍',['أناناس طازج','Fresh pineapple','Piña fresca'],'veg',50,0.5,13,0.1,1.4,165,['كوب','1 cup','1 taza'],['c','enzP']],
['papaya','🍈',['بابايا طازجة','Fresh papaya','Papaya fresca'],'veg',43,0.5,11,0.3,1.7,145,['كوب','1 cup','1 taza'],['c','enzP','vA']],
['mango','🥭',['مانجو','Mango','Mango'],'veg',60,0.8,15,0.4,1.6,165,['كوب','1 cup','1 taza'],['c','vA','enzA']],
['straw','🍓',['فراولة','Strawberries','Fresas'],'veg',32,0.7,7.7,0.3,2,152,['كوب','1 cup','1 taza'],['c']],
['melon','🍉',['جح (بطيخ أحمر)','Watermelon','Sandía'],'veg',30,0.6,7.6,0.2,0.4,152,['كوب','1 cup','1 taza'],[]],
['pomeg','🔴',['رمان','Pomegranate','Granada'],'veg',83,1.7,19,1.2,4,87,['نص كوب حب','½ cup seeds','½ taza de granos'],['c']],
['avocado','🥑',['أفوكادو','Avocado','Aguacate'],'veg',160,2,8.5,14.7,6.7,100,['نص حبة','½ avocado','½ aguacate'],['k','fat','enzL']],
['oil','🫒',['زيت زيتون','Olive oil','Aceite de oliva'],'none',884,0,0,100,0,13.5,['ملعقة كبيرة','1 tbsp','1 cda'],['fat']],
['ghee','🧈',['سمن بلدي','Ghee','Ghee'],'none',900,0.3,0,99.5,0,5,['ملعقة صغيرة','1 tsp','1 cdta'],['fat']],
['almond','🌰',['لوز','Almonds','Almendras'],'nut',579,21,22,50,12.5,28,['حفنة','1 handful','1 puñado'],['mg','e','fat']],
['walnut','🌰',['جوز (عين الجمل)','Walnuts','Nueces'],'nut',654,15,14,65,6.7,28,['حفنة','1 handful','1 puñado'],['o3','fat']],
['tahini','🥄',['طحينة','Tahini','Tahini'],'nut',595,17,21,54,9.3,15,['ملعقة كبيرة','1 tbsp','1 cda'],['ca','fe','fat']],
['chia','⚪',['بذور الشيا','Chia seeds','Semillas de chía'],'nut',486,16.5,42,31,34,12,['ملعقة كبيرة','1 tbsp','1 cda'],['o3','ca','fat']],
['honey','🍯',['عسل','Honey','Miel'],'none',304,0.3,82,0,0.2,7,['ملعقة صغيرة','1 tsp','1 cdta'],['enzH']],
['cucumber','🥒',['خيار','Cucumber','Pepino'],'veg',15,0.7,3.6,0.1,0.5,150,['نص حبة كبيرة','½ large','½ grande'],[]],
['tomato','🍅',['طماطم','Tomato','Tomate'],'veg',18,0.9,3.9,0.2,1.2,123,['حبة','1 tomato','1 tomate'],['c','vA']],
['spinach','🥬',['سبانخ','Spinach','Espinaca'],'veg',23,2.9,3.6,0.4,2.2,60,['كوبين ورق','2 cups leaves','2 tazas de hojas'],['fe','fol','vA','mg']],
['broc','🥦',['بروكلي مطبوخ','Broccoli, cooked','Brócoli cocido'],'veg',35,2.4,7.2,0.4,3.3,156,['كوب','1 cup','1 taza'],['c','fol','vA']],
['carrot','🥕',['جزر','Carrot','Zanahoria'],'veg',41,0.9,10,0.2,2.8,61,['حبة','1 carrot','1 zanahoria'],['vA']],
['sweetp','🍠',['بطاطا حلوة مشوية','Sweet potato, baked','Camote al horno'],'veg',90,2,21,0.2,3.3,114,['حبة','1 potato','1 camote'],['vA','k']],
['potato','🥔',['بطاطس مسلوقة','Potato, boiled','Papa cocida'],'veg',87,1.9,20,0.1,1.8,173,['حبة','1 potato','1 papa'],['k']],
['salad','🥗',['سلطة خضرا','Green salad','Ensalada verde'],'veg',17,1.2,3.3,0.2,2,85,['صحن','1 bowl','1 plato'],['fol','vA']],
['nopal','🌵',['نوبال مطبوخ','Nopal, cooked','Nopal cocido'],'veg',15,1.4,3.3,0.1,2,149,['كوب','1 cup','1 taza'],['ca']],
['kimchi','🥬',['كيمتشي','Kimchi','Kimchi'],'veg',15,1.1,2.4,0.5,1.6,75,['نص كوب','½ cup','½ taza'],['cult']],
['tea','🍵',['شاي','Tea','Té'],'none',1,0,0.3,0,0,240,['كوب','1 cup','1 taza'],['tea']],
['coffee','☕',['قهوة','Coffee','Café'],'none',2,0.1,0,0,0,240,['كوب','1 cup','1 taza'],['tea']],
['sugar','🍬',['سكر','Sugar','Azúcar'],'none',387,0,100,0,0,4,['ملعقة صغيرة','1 tsp','1 cdta'],[]]
];
var FI={};F.forEach(function(f){FI[f[0]]=f});
var TAG={c:['فيتامين C','Vitamin C','Vitamina C'],fe:['حديد','Iron','Hierro'],ca:['كالسيوم','Calcium','Calcio'],mg:['مغنيسيوم','Magnesium','Magnesio'],k:['بوتاسيوم','Potassium','Potasio'],zn:['زنك','Zinc','Zinc'],b12:['فيتامين ب١٢','Vitamin B12','Vitamina B12'],d:['فيتامين د','Vitamin D','Vitamina D'],o3:['أوميغا ٣','Omega-3','Omega-3'],fol:['فولات','Folate','Folato'],vA:['فيتامين أ (بيتا كاروتين)','Vitamin A (beta-carotene)','Vitamina A (betacaroteno)'],e:['فيتامين E','Vitamin E','Vitamina E'],cult:['بكتيريا نافعة حية','Live friendly bacteria','Bacterias buenas vivas']};
var ENZ={enzP:['إنزيم يهضم البروتين (بروميلين في الأناناس، بابايين في البابايا، أكتينيدين في الكيوي)','A protein-digesting enzyme (bromelain in pineapple, papain in papaya, actinidin in kiwi)','Una enzima que digiere proteínas (bromelina en la piña, papaína en la papaya, actinidina en el kiwi)'],enzA:['إنزيم أميليز يهضم النشويات (في المانجو والموز)','Amylase that digests starch (in mango and banana)','Amilasa que digiere almidones (en mango y plátano)'],enzL:['إنزيم ليباز للدهون (في الأفوكادو)','Lipase for fats (in avocado)','Lipasa para las grasas (en el aguacate)'],enzH:['إنزيمات العسل الخام (دياستيز وإنفرتيز)','Raw honey enzymes (diastase and invertase)','Enzimas de la miel cruda (diastasa e invertasa)'],cult:['البكتيريا الحية في الزبادي واللبن والكيمتشي تساعد بهضم اللاكتوز','Live cultures in yogurt, laban and kimchi help digest lactose','Los cultivos vivos del yogur, laban y kimchi ayudan a digerir la lactosa']};
function tt(a){return T(a[0],a[1],a[2])}
function chip(k){var L={sci:['📚 علم','📚 Science','📚 Ciencia','#2f7a4f'],lim:['🔬 دليل محدود','🔬 Limited evidence','🔬 Evidencia limitada','#9a7b2f'],tr:['📜 تقليدي','📜 Traditional','📜 Tradicional','#7a5a9a']}[k];return '<span style="font-size:11px;border:1px solid '+L[3]+';color:'+L[3]+';border-radius:99px;padding:0 7px;white-space:nowrap">'+T(L[0],L[1],L[2])+'</span>'}
function has(P,fn){return P.some(function(p){return fn(FI[p.id])})}
function tagIn(t){return function(f){return f[11].indexOf(t)>=0}}
function analyze(P){var S={k:0,p:0,c:0,f:0,fb:0,aa:[0,0,0,0,0,0,0,0,0],tags:{},enz:{}};
 P.forEach(function(p){var f=FI[p.id];if(!f)return;var g=p.g/100;S.k+=f[4]*g;S.p+=f[5]*g;S.c+=f[6]*g;S.f+=f[7]*g;S.fb+=f[8]*g;var pr=f[5]*g,gp=GP[f[3]];if(gp&&pr>0)for(var i=0;i<9;i++)S.aa[i]+=gp[i]*pr;f[11].forEach(function(t){if(TAG[t])S.tags[t]=1;if(ENZ[t])S.enz[t]=1})});
 if(S.p>0){var r=S.aa.map(function(v,i){return v/S.p/REF[i]});var mi=0;r.forEach(function(v,i){if(v<r[mi])mi=i});S.score=Math.min(1,r[mi]);S.lim=AA[mi];S.leu=S.aa[2]/1000}
 return S}
function combos(P){var R=[];var iron=has(P,tagIn('fe')),vc=has(P,tagIn('c')),leg=has(P,function(f){return f[3]==='leg'}),grain=has(P,function(f){return f[3]==='grain'}),tea=has(P,tagIn('tea')),dairy=has(P,function(f){return f[3]==='dairy'}),fat=has(P,tagIn('fat'))||has(P,function(f){return f[7]>=9}),va=has(P,tagIn('vA')),dates=P.some(function(p){return p.id==='dates'}),cuc=P.some(function(p){return p.id==='cucumber'}),fish=has(P,function(f){return f[0]==='salmon'||f[0]==='hammour'||f[0]==='tuna'||f[0]==='shrimp'}),milk=P.some(function(p){return p.id==='milk'}),honey=P.some(function(p){return p.id==='honey'}),enzP=has(P,tagIn('enzP')),prot=has(P,function(f){return f[3]==='meat'||f[3]==='egg'});
 if(iron&&vc)R.push(['✅','sci',T('الحديد مع فيتامين C: فيتامين C يزيد امتصاص الحديد من العدس والسبانخ والبقول.','Iron with vitamin C: vitamin C boosts how much iron you absorb from lentils, spinach and beans.','Hierro con vitamina C: la vitamina C aumenta el hierro que absorbes de lentejas, espinaca y legumbres.')]);
 else if(iron&&!vc)R.push(['💡','sci',T('عندك أكل فيه حديد: أضف برتقال أو طماطم أو كيوي أو فلفل عشان يمتص أكثر.','Your plate has iron: add orange, tomato, kiwi or pepper so more of it is absorbed.','Tu plato tiene hierro: añade naranja, tomate, kiwi o pimiento para absorber más.')]);
 if(leg&&grain)R.push(['✅','sci',T('بقول مع حبوب (مثل عدس ورز، أو فول وخبز): يكمّلون بعض ويطلع بروتين كامل.','Beans with grains (lentils and rice, or ful and bread): they complete each other into a full protein.','Legumbres con cereales (lentejas y arroz, o ful y pan): se completan y dan proteína completa.')]);
 if(tea&&iron)R.push(['⚠️','sci',T('الشاي والقهوة مع وجبة فيها حديد ينقصون امتصاصه. اشربهم بعد الأكل بساعة.','Tea and coffee with an iron meal lower absorption. Drink them an hour after eating.','El té y el café con una comida rica en hierro reducen su absorción. Tómalos una hora después.')]);
 if(dairy&&iron)R.push(['⚠️','lim',T('الكالسيوم (الحليب والزبادي) ممكن ينقص امتصاص الحديد شوي. إذا عندك فقر دم، افصلهم.','Calcium (milk, yogurt) can slightly lower iron absorption. If you are anaemic, keep them apart.','El calcio (leche, yogur) puede reducir un poco la absorción de hierro. Si tienes anemia, sepáralos.')]);
 if(va&&fat)R.push(['✅','sci',T('الخضار الملونة مع شوي زيت أو دهون: الدهون تساعد امتصاص فيتامين أ والكاروتين.','Colourful vegetables with a little oil or fat: fat helps absorb vitamin A and carotenes.','Verduras de colores con un poco de aceite o grasa: la grasa ayuda a absorber la vitamina A y los carotenos.')]);
 else if(va&&!fat)R.push(['💡','sci',T('أضف ملعقة زيت زيتون أو أفوكادو للخضار الملونة عشان تمتص فيتامين أ.','Add a spoon of olive oil or avocado to the colourful vegetables so you absorb the vitamin A.','Añade una cucharada de aceite de oliva o aguacate a las verduras de colores para absorber la vitamina A.')]);
 if(enzP&&prot)R.push(['✅','lim',T('أناناس أو بابايا أو كيوي طازج بعد اللحم: فيها إنزيمات تهضم البروتين (الطبخ يخرّبها).','Fresh pineapple, papaya or kiwi after meat: they carry protein-digesting enzymes (cooking destroys them).','Piña, papaya o kiwi frescos tras la carne: llevan enzimas que digieren proteínas (la cocción las destruye).')]);
 if(dates&&cuc)R.push(['✅','tr',T('التمر مع الخيار: من السنة، كان النبي ﷺ ياكل الرطب بالقثاء (البخاري)، والطب العربي يشوفها موازنة بين الحار والبارد.','Dates with cucumber: from the Sunnah, the Prophet ﷺ ate fresh dates with cucumber (Bukhari); Arabic medicine sees it as balancing hot and cold.','Dátiles con pepino: de la Sunna, el Profeta ﷺ comía dátiles frescos con pepino (Bujari); la medicina árabe lo ve como equilibrio entre caliente y frío.')]);
 if(fish&&milk)R.push(['📜','tr',T('السمك مع الحليب: معتقد شعبي عند العرب والهنود إنهم ما يجتمعون، بس ما فيه دليل علمي على ضرر.','Fish with milk: a folk belief in Arab and Indian kitchens says avoid it, but there is no scientific evidence of harm.','Pescado con leche: una creencia popular árabe e india dice evitarlo, pero no hay evidencia científica de daño.')]);
 if(honey)R.push(['🚫','sci',T('العسل ممنوع للرضيع تحت سنة (خطر التسمم البوتشيليني).','No honey for babies under one year (risk of infant botulism).','Nada de miel para bebés menores de un año (riesgo de botulismo).')]);
 return R}
var KEY='bc_plate',DAY='bc_plate_day';
function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function render(el){var P=ld(KEY,[]);var Dy=ld(DAY,{d:today(),k:0,p:0,n:0});if(Dy.d!==today())Dy={d:today(),k:0,p:0,n:0};
 var h='<p class="note">'+T('ركّب صحنك وشوف: كم سعرة، وكم بروتين ودهون ونشويات، وهل البروتين كامل (الأحماض الأمينية)، والإنزيمات الطبيعية، ووش يمشي مع وش. أرقام تقريبية للتثقيف، مو حمية من طبيب.','Build your plate and see: calories, protein, fat and carbs, whether the protein is complete (amino acids), natural enzymes, and what goes well together. Approximate numbers for education, not a diet from a doctor.','Arma tu plato y mira: calorías, proteína, grasa y carbohidratos, si la proteína es completa (aminoácidos), enzimas naturales y qué combina bien. Cifras aproximadas para educación, no una dieta médica.')+'</p>';
 h+='<input type="search" class="fq" placeholder="'+T('دوّر أكلة: رز، دجاج، عدس...','Search a food: rice, chicken, lentils...','Busca un alimento: arroz, pollo, lentejas...')+'" style="width:100%;padding:10px 12px;border-radius:12px;border:1px solid #0002;font:inherit;margin:6px 0"><div class="fl row" style="flex-wrap:wrap;gap:6px;max-height:170px;overflow:auto"></div>';
 h+='<div class="fp"></div><div class="fo"></div>';el.innerHTML=h;
 var q=el.querySelector('.fq'),fl=el.querySelector('.fl'),fp=el.querySelector('.fp'),fo=el.querySelector('.fo');
 function lst(){var s=(q.value||'').trim().toLowerCase();fl.innerHTML=F.filter(function(f){return !s||f[2].join(' ').toLowerCase().indexOf(s)>=0}).map(function(f){return '<button type="button" class="pchip" data-fa="'+f[0]+'">'+f[1]+' '+esc(tt(f[2]))+'</button>'}).join('')}
 function draw(){sv(KEY,P);
  if(!P.length){fp.innerHTML='<p class="note" style="margin-top:8px">'+T('اضغط على الأكل اللي في صحنك.','Tap the foods on your plate.','Toca los alimentos de tu plato.')+'</p>';fo.innerHTML='';return}
  fp.innerHTML='<div class="wk" style="margin-top:8px"><b>🍽️ '+T('صحني','My plate','Mi plato')+'</b>'+P.map(function(p,i){var f=FI[p.id];var n=Math.round(p.g/f[9]*2)/2;return '<div style="display:flex;align-items:center;gap:6px;justify-content:space-between;margin-top:6px;flex-wrap:wrap"><span>'+f[1]+' '+esc(tt(f[2]))+'</span><span style="display:flex;align-items:center;gap:4px"><button type="button" class="pchip" data-fm="'+i+'" aria-label="-">−</button><span class="note" style="min-width:90px;text-align:center">'+nf(n,1)+' × '+esc(tt(f[10]))+'<br>'+nf(p.g)+' '+T('غ','g','g')+'</span><button type="button" class="pchip" data-fp="'+i+'" aria-label="+">+</button><button type="button" class="pchip" data-fx="'+i+'" aria-label="x">✕</button></span></div>'}).join('')+'<div class="row" style="margin-top:8px"><button type="button" class="pchip" data-fclear="1">🗑️ '+T('صحن جديد','New plate','Plato nuevo')+'</button></div></div>';
  var S=analyze(P),kc=S.p*4+S.c*4+S.f*9||1,pp=S.p*4/kc*100,pc=S.c*4/kc*100,pf=S.f*9/kc*100;
  var o='<div class="wk" style="margin-top:8px"><b style="font-size:18px">🔥 '+nf(S.k)+' '+T('سعرة','kcal','kcal')+'</b>';
  o+='<div style="display:flex;gap:14px;align-items:center;margin-top:8px;flex-wrap:wrap"><div style="width:96px;height:96px;border-radius:50%;background:conic-gradient(#c0563f 0 '+pp+'%,#d9a441 '+pp+'% '+(pp+pc)+'%,#5b8c5a '+(pp+pc)+'% 100%);display:grid;place-items:center"><div style="width:58px;height:58px;border-radius:50%;background:var(--card,#fff)"></div></div><div class="note" style="line-height:1.9">'
   +'<span style="color:#c0563f">●</span> '+T('بروتين','Protein','Proteína')+' '+nf(S.p)+' '+T('غ','g','g')+' ('+nf(pp)+PC+')<br><span style="color:#d9a441">●</span> '+T('نشويات','Carbs','Carbohidratos')+' '+nf(S.c)+' '+T('غ','g','g')+' ('+nf(pc)+PC+')<br><span style="color:#5b8c5a">●</span> '+T('دهون','Fat','Grasa')+' '+nf(S.f)+' '+T('غ','g','g')+' ('+nf(pf)+PC+')<br>🌾 '+T('ألياف','Fibre','Fibra')+' '+nf(S.fb,1)+' '+T('غ','g','g')+'</div></div>';
  if(S.c>45&&S.fb<5)o+='<span class="note" style="margin-top:6px">💡 '+T('النشويات كثيرة والألياف قليلة: كُل الخضار والبروتين أول، والنشويات آخر، عشان ما يرتفع السكر بسرعة.','Lots of carbs and little fibre: eat vegetables and protein first and starch last, so your sugar does not spike.','Muchos carbohidratos y poca fibra: come primero verdura y proteína y al final el almidón, para que no suba el azúcar.')+' '+chip('sci')+'</span>';
  o+='</div>';
  if(S.p>1){var sc=Math.round(S.score*100);o+='<div class="wk" style="margin-top:8px"><b style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px"><span>🧬 '+T('الأحماض الأمينية (جودة البروتين)','Amino acids (protein quality)','Aminoácidos (calidad de la proteína)')+'</span>'+chip('sci')+'</b>';
   o+='<div style="height:10px;border-radius:9px;background:#0001;margin:8px 0;overflow:hidden"><div style="height:100%;width:'+sc+'%;background:'+(sc>=100?'#2f7a4f':sc>=80?'#d9a441':'#c0563f')+'"></div></div>';
   o+='<span class="note">'+(sc>=100?T('بروتين كامل: صحنك فيه كل الأحماض الأمينية الأساسية التسعة بالنسبة اللي يحتاجها جسمك.','Complete protein: your plate has all nine essential amino acids in the ratio your body needs.','Proteína completa: tu plato tiene los nueve aminoácidos esenciales en la proporción que tu cuerpo necesita.'):T('نسبة الاكتمال ','Completeness ','Completitud ')+nf(sc)+PC+'. '+T('الحمض الناقص: ','The limiting amino acid: ','El aminoácido limitante: ')+'<b>'+esc(tt(AAN[S.lim]))+'</b>. '+(S.lim==='Lys'?T('أضف بقول (عدس، حمص، فول) أو بيض أو لبن.','Add beans (lentils, chickpeas, ful), egg or laban.','Añade legumbres (lentejas, garbanzos, ful), huevo o laban.'):S.lim==='SAA'?T('أضف حبوب (رز، خبز) أو بيض أو مكسرات.','Add grains (rice, bread), egg or nuts.','Añade cereales (arroz, pan), huevo o frutos secos.'):T('أضف بروتين حيواني أو صويا.','Add animal protein or soy.','Añade proteína animal o soja.')))+'</span>';
   o+='<span class="note">💪 '+T('الليوسين: ','Leucine: ','Leucina: ')+nf(S.leu,1)+' '+T('غ','g','g')+' — '+(S.leu>=2.5?T('يوصل للكمية اللي ربطتها الدراسات بتحفيز بناء العضل (حوالي ٢٫٥ غ)، والنتيجة تعتمد بعد على الحركة.','reaches the amount studies link with stimulating muscle building (about 2.5 g); results also depend on exercise.','alcanza la cantidad que los estudios asocian con estimular la síntesis muscular (unos 2,5 g); el resultado también depende del ejercicio.'):T('تحت ٢٫٥ غ، فبناء العضل أضعف. زيد البروتين شوي.','under 2.5 g, so muscle building is weaker. Add a bit more protein.','menos de 2,5 g, así que la construcción muscular es menor. Añade algo más de proteína.'))+'</span>';
   o+='<details style="margin-top:6px"><summary class="note">'+T('التفاصيل التسعة','The nine in detail','Los nueve en detalle')+'</summary>'+AA.map(function(a,i){var v=Math.min(150,Math.round(S.aa[i]/S.p/REF[i]*100));return '<div class="note" style="display:flex;gap:6px;align-items:center"><span style="min-width:150px">'+esc(tt(AAN[a]))+'</span><span style="flex:1;height:6px;background:#0001;border-radius:6px;overflow:hidden"><span style="display:block;height:100%;width:'+Math.min(100,v/1.5)+'%;background:'+(v>=100?'#2f7a4f':'#c0563f')+'"></span></span><span>'+nf(v)+'٪</span></div>'}).join('')+'</details></div>'}
  var tg=Object.keys(S.tags);if(tg.length)o+='<div class="wk" style="margin-top:8px"><b>🎁 '+T('وش ياخذ جسمك من هالصحن','What your body gets from this plate','Lo que tu cuerpo obtiene de este plato')+'</b><div class="row" style="flex-wrap:wrap;gap:6px;margin-top:6px">'+tg.map(function(t){return '<span class="pchip">'+esc(tt(TAG[t]))+'</span>'}).join('')+'</div></div>';
  var ez=Object.keys(S.enz);if(ez.length)o+='<div class="wk" style="margin-top:8px"><b style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px"><span>⚗️ '+T('إنزيمات طبيعية','Natural enzymes','Enzimas naturales')+'</span>'+chip('lim')+'</b>'+ez.map(function(t){return '<span class="note">• '+esc(tt(ENZ[t]))+'</span>'}).join('')+'<span class="note">'+T('الإنزيمات تنكسر بالحرارة، فكُل هالأكل طازج.','Enzymes break down with heat, so eat these foods fresh.','Las enzimas se rompen con el calor, así que come estos alimentos frescos.')+'</span></div>';
  var cb=combos(P);if(cb.length)o+='<div class="wk" style="margin-top:8px"><b>🔗 '+T('وش يمشي مع وش','What goes with what','Qué combina con qué')+'</b>'+cb.map(function(c){return '<div class="note" style="display:flex;gap:6px;justify-content:space-between;align-items:flex-start;margin-top:6px"><span>'+c[0]+' '+esc(c[2])+'</span>'+chip(c[1])+'</div>'}).join('')+'</div>';
  o+='<div class="wk" style="margin-top:8px"><b>📅 '+T('يومي','My day','Mi día')+'</b><span class="note">'+T('اليوم: ','Today: ','Hoy: ')+nf(Dy.k)+' '+T('سعرة','kcal','kcal')+' · '+nf(Dy.p)+' '+T('غ بروتين','g protein','g de proteína')+' · '+nf(Dy.n)+' '+T('وجبات','meals','comidas')+'</span><div class="row" style="margin-top:6px"><button type="button" class="pchip" data-fday="1">➕ '+T('أضف هالصحن ليومي','Add this plate to my day','Añadir este plato a mi día')+'</button><button type="button" class="pchip" data-fdayz="1">↺ '+T('صفّر اليوم','Reset the day','Reiniciar el día')+'</button></div><span class="note">'+T('السعرات اللي تحتاجها تختلف حسب جسمك ونشاطك؛ إذا عندك سكر أو كلى أو حمية خاصة، طبيبك يحدد لك.','The calories you need depend on your body and activity; with diabetes, kidney disease or a special diet, your doctor sets them.','Las calorías que necesitas dependen de tu cuerpo y actividad; con diabetes, enfermedad renal o dieta especial, tu médico las fija.')+'</span></div>';
  o+='<p class="note" style="margin-top:6px">'+T('المصدر: قاعدة بيانات وزارة الزراعة الأمريكية (USDA) للأرقام، ونمط منظمة الصحة العالمية للأحماض الأمينية. أرقام تقريبية.','Sources: USDA FoodData Central for the numbers, and the WHO pattern for amino acids. Approximate values.','Fuentes: USDA FoodData Central para las cifras y el patrón de la OMS para los aminoácidos. Valores aproximados.')+'</p>';
  fo.innerHTML=o}
 el.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!el.contains(b))return;var d=b.dataset;
  if(d.fa){var ex=P.filter(function(p){return p.id===d.fa})[0];if(ex)ex.g+=FI[d.fa][9];else P.push({id:d.fa,g:FI[d.fa][9]});draw()}
  else if(d.fp){var p=P[+d.fp];p.g+=FI[p.id][9]/2;draw()}
  else if(d.fm){var m=P[+d.fm];m.g-=FI[m.id][9]/2;if(m.g<=0.01)P.splice(+d.fm,1);draw()}
  else if(d.fx){P.splice(+d.fx,1);draw()}
  else if(d.fclear){P=[];draw()}
  else if(d.fday){var S=analyze(P);Dy.k+=S.k;Dy.p+=S.p;Dy.n+=1;sv(DAY,Dy);draw()}
  else if(d.fdayz){Dy={d:today(),k:0,p:0,n:0};sv(DAY,Dy);draw()}});
 q.oninput=lst;lst();draw()}
window.__plate={render:render,analyze:analyze,F:F};
// in the kitchen tab: an open card at the top
function mountKitchen(){var k=document.getElementById('kitchen');if(!k)return;if(k.querySelector('.plate-box'))return;var d=document.createElement('details');d.className='plate-box wk';d.open=true;d.style.margin='0 0 12px';d.innerHTML='<summary style="font-size:18px;font-weight:700;cursor:pointer">🍽️ '+T('محلل صحني','My plate analyzer','Analizador de mi plato')+'</summary><div class="pb"></div>';k.insertBefore(d,k.firstChild);render(d.querySelector('.pb'))}
function tryK(n){var k=document.getElementById('kitchen');if(k&&k.children.length){mountKitchen();new MutationObserver(function(){if(!k.querySelector('.plate-box'))mountKitchen()}).observe(k,{childList:true})}else if(n<80)setTimeout(function(){tryK(n+1)},250)}
function go(){var W=window.__W;if(W&&W.add){W.add({id:'plate',g:2,o:-0.8,ic:'🍽️',ev:['sci','lim'],t:T('محلل صحني','My plate analyzer','Analizador de mi plato'),s:T('السعرات والبروتين والأحماض الأمينية والإنزيمات ووش يمشي مع وش','Calories, protein, amino acids, enzymes and what goes with what','Calorías, proteína, aminoácidos, enzimas y qué combina con qué'),r:render})}else setTimeout(go,60)}
go();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){tryK(0)});else tryK(0);
})();
