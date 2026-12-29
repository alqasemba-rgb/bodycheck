/* Remedy Body Check — after a lab reading: what each school says about the markers out of range, and the 3-month plan. Education, not diagnosis. */
(function(){'use strict';
var LG=window.__LANG||'ar',T=function(a,e,s){return LG==='en'?e:LG==='es'?s:a};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
// marker -> [direction that matters ('high'|'low'|'both'), condition id]
var MAP={hba1c:['high','prediabetes'],glu:['high','prediabetes'],ins:['high','prediabetes'],homa:['high','prediabetes'],
 ldl:['high','cholesterol'],tc:['high','cholesterol'],tg:['high','cholesterol'],tghdl:['high','cholesterol'],hdl:['low','cholesterol'],
 tsh:['both','thyroid'],ft4:['both','thyroid'],ft3:['both','thyroid'],tpo:['high','thyroid'],
 alt:['high','fattyliver'],ast:['high','fattyliver'],
 ferritin:['low','anemia'],hb:['low','anemia'],iron:['low','anemia'],tsat:['low','anemia'],
 vitd:['low','fatigue'],b12:['low','neuropathy'],folate:['low','anemia'],hcy:['high','memory'],
 cort:['high','anxiety'],tt:['low','ed'],ftt:['low','ed'],e2:['both','menopause'],
 crp:['high','fatigue'],esr:['high','fatigue'],ua:['high','knee']};
function box(){var R=(window.__labsResult&&window.__labsResult())||[];var C=window.__conds||[];if(!R.length)return '';
 var seen={},rows=[];
 R.forEach(function(x){var m=MAP[x.k];if(!m)return;if(x.st!=='high'&&x.st!=='low')return;if(m[0]!=='both'&&m[0]!==x.st)return;var c=C.filter(function(y){return y.i===m[1]})[0];if(!c)return;
  rows.push({x:x,c:c});seen[c.i]=c});
 var crit=R.some(function(x){return x.crit});
 var h='<div class="item" id="labsch" style="margin-top:10px;border-color:var(--gold,#b08d57)"><b>🌿 '+T('وش تقول المدارس عن نتائجك','What the schools say about your results','Lo que dicen las escuelas sobre tus resultados')+'</b>';
 if(crit)return h+'<span class="note" style="color:#b0442f">🚑 '+T('عندك رقم يحتاج طوارئ اليوم. روح الطوارئ أول. المدارس والخطط الطبيعية مخفية لين يقيّمك الطبيب.','You have a result that needs emergency care today. Go to emergency care first. Schools and natural plans are hidden until a doctor has assessed you.','Tienes un resultado que necesita urgencias hoy. Ve a urgencias primero. Las escuelas y los planes naturales quedan ocultos hasta que te valore un médico.')+'</span></div>';
 if(!rows.length){h+='<span class="note">'+T('ما فيه أرقام برا النطاق نربطها بمكتبة الحالات. تقدر تفتح المكتبة وتختار أي حالة.','No out-of-range results to link to the condition library. You can open the library and pick any condition.','No hay resultados fuera de rango para enlazar con la biblioteca. Puedes abrirla y elegir cualquier condición.')+'</span>'}
 else{h+='<span class="note">'+T('كل رقم برا النطاق مربوط بالحالة: الطب الحديث أول، وبعده أوغولوف وميديكال ميديوم والصيني والمكسيكي وخافينسون.','Each out-of-range result links to its condition: modern medicine first, then Ogulov, Medical Medium, Chinese, Mexican and Khavinson.','Cada resultado fuera de rango enlaza con su condición: primero la medicina moderna y luego Ogulov, Medical Medium, china, mexicana y Jávinson.')+'</span>';
  h+=rows.map(function(r){var nm=LG==='ar'?r.x.n:(r.x.en||r.x.n);var c=r.c;return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:6px;flex-wrap:wrap"><span>'+(r.x.st==='high'?'⬆️':'⬇️')+' '+esc(nm)+'</span><a href="#" class="pchip" data-cond="'+c.i+'" style="text-decoration:none">'+c.c+' '+esc(T(c.n[0],c.n[1],c.n[2]))+'</a></div>'+(c.k?'<span class="note">🧬 '+esc(T('حسب خافينسون: «'+c.k+'». الجرعة يحددها طبيبك.','According to Khavinson: «'+c.k+'». Your doctor sets the dose.','Según Jávinson: «'+c.k+'». Tu médico decide la dosis.'))+'</span>':'')}).join('')}
 h+='<span class="note" style="margin-top:8px">📅 '+T('الخطوة الجاية: ابدأ «خطتي مع دوائي» أو خطة طبيعية لمدة ٢ إلى ٣ شهور، وبعدين عيد نفس التحاليل وقارن. طبيبك هو اللي يقرر أي تغيير في الدواء.','Next step: start «My plan with my medicine» or a natural plan for 2 to 3 months, then repeat the same tests and compare. Your doctor decides any change to medicine.','Siguiente paso: empieza «Mi plan con mi medicación» o un plan natural de 2 a 3 meses, luego repite los mismos análisis y compara. Tu médico decide cualquier cambio de medicación.')+'</span>';
 h+='<div class="row" style="margin-top:6px"><a href="#" class="pchip" data-wmod="medplan" style="text-decoration:none">💊 '+T('خطتي مع دوائي','My plan with my medicine','Mi plan con mi medicación')+'</a><a href="#" class="pchip" data-wmod="conds" style="text-decoration:none">📚 '+T('مكتبة الحالات','Condition library','Biblioteca de condiciones')+'</a></div></div>';
 return h}
function paint(){var r=document.getElementById('lbres');if(!r)return;var old=document.getElementById('labsch');var h=box();if(!h){if(old)old.remove();return}
 if(old){if(old.outerHTML===h)return;old.remove()}r.insertAdjacentHTML('beforeend',h)}
function hook(){var r=document.getElementById('lbres');if(!r||!window.__labsResult){return setTimeout(hook,300)}
 var busy=false;new MutationObserver(function(){if(busy)return;busy=true;setTimeout(function(){paint();busy=false},60)}).observe(r,{childList:true});paint()}
window.__labschHTML=box;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hook);else hook();
})();
