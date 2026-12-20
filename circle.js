/* Remedy Body Check — «Remedy Circle» waitlist card. No tracking, no payment, no lab values. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MAIL='info@drqba.com',SUBJ='Remedy Circle waitlist';
function interests(){const o=[];
 try{const h=document.querySelector('#mzres .mzsum h3');if(h){const t=[...h.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();if(t)o.push('مزاجي: '+t)}}catch(e){}
 try{const c=[...document.querySelectorAll('#pcond .pchip.on:not([data-v="none"])')].map(b=>b.textContent.trim()).filter(Boolean);if(c.length)o.push('حالاتي: '+c.join('، '))}catch(e){}
 return o}
function body(){const I=interests();return ['السلام عليكم، حاب أكون من أول المنضمين لـ Remedy Circle.','','الاسم: ','الدولة: ','الجوال / واتساب: ','',
 'اهتماماتي'+(I.length?' (من نتيجتي في Body Check):':':'),...(I.length?I.map(x=>'- '+x):['- ']),'',
 'أوافق على التواصل معي بخصوص Remedy Circle.','','(Be on our list for the future)'].join('\n')}
function join(){location.href='mailto:'+MAIL+'?subject='+encodeURIComponent(SUBJ)+'&body='+encodeURIComponent(body())}
window.__circleJoin=join;
const FEAT=[['📅','متابعة أسبوعية'],['🔔','تذكير بالتمارين والحمام والمكملات'],['🧪','خطة تتعدل على حسب تحاليلك ونومك وساعتك (Apple Watch / Oura / Whoop — قريباً)'],['🩺','مراجعة شهرية مع Dr. Qasem Al Sawad']];
window.__circleHTML=(compact)=>'<div class="rcc'+(compact?' rcc-s':'')+'"><div class="rck">REMEDY CIRCLE · قريباً</div><h3>كن من أول المنضمين لـ Remedy Circle</h3><div class="rcen" dir="ltr">Be on our list for the future</div>'+
 (compact?'<p>متابعة أسبوعية وتذكير وخطة تتعدل على حسب تحاليلك ونومك وساعتك، ومراجعة شهرية مع Dr. Qasem Al Sawad.</p>':'<ul>'+FEAT.map(([i,t])=>'<li><span aria-hidden="true">'+i+'</span>'+esc(t)+'</li>').join('')+'</ul>')+
 '<div class="rcrow"><button type="button" class="rcbtn" data-circle="1">انضم لقائمة الانتظار</button><span class="rclim">الأماكن محدودة</span></div><p class="rcnote">ما فيه دفع الحين. بنتواصل معك أول ما نفتح. الزر يفتح إيميل جاهز لـ '+MAIL+'، تكمّل بياناتك وترسله انت، وما نرسل أي نتيجة أو تحليل.</p></div>';
function css(){if($('rccss'))return;const s=document.createElement('style');s.id='rccss';s.textContent=`
.rcc{border-radius:16px;padding:16px 18px;background:radial-gradient(120% 140% at 100% 0,#2f5249 0,#24403A 45%,#16291f 100%);color:#f6efe0;border:1px solid #C8A96A;box-shadow:0 0 0 1px #C8A96A22 inset}
.rcc .rck{color:#C8A96A;font-size:11.5px;letter-spacing:.16em;font-weight:700}.rcc h3{font:700 1.45rem Amiri,serif;margin:4px 0 0;color:#fff}.rcen{font:italic 600 .95rem 'Bodoni Moda',serif;color:#C8A96A;margin-bottom:8px;text-align:right}
.rcc ul{list-style:none;margin:6px 0 10px;padding:0;display:grid;gap:6px}.rcc li{display:flex;gap:8px;align-items:flex-start}.rcc p{margin:4px 0;color:#e8dfcb}
.rcrow{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:6px}.rcbtn{background:#C8A96A;color:#24403A;border:0;border-radius:99px;padding:10px 18px;font-weight:800;cursor:pointer;min-height:44px}
.rclim{font-size:12.5px;border:1px solid #C8A96A88;border-radius:99px;padding:3px 10px;color:#C8A96A}.rcnote{font-size:12.5px;color:#cfc6b0!important}
.rcc-s{padding:12px 14px}.rcc-s h3{font-size:1.15rem}
.hero .rcmini{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:10px 0 4px;padding:8px 12px;border-radius:12px;border:1px solid #C8A96A88;background:#C8A96A14;font-size:14px}
.hero .rcmini b{color:#C8A96A}.hero .rcmini button{background:#C8A96A;color:#24403A;border:0;border-radius:99px;padding:6px 12px;font-weight:700;cursor:pointer;min-height:36px;width:auto}`;document.head.appendChild(s)}
function open(){const b=document.querySelector('.tabs button[data-t="whole"]');if(b)b.click();setTimeout(()=>{const c=$('circlecard');c&&c.scrollIntoView({behavior:'smooth',block:'center'})},80)}
window.__circleOpen=open;
function init(){css();
 document.addEventListener('click',e=>{const t=e.target.closest('[data-circle]');if(t){e.preventDefault();join()}});
 const w=$('whole');if(w&&!$('circlecard')){const d=document.createElement('div');d.className='card';d.id='circlecard';d.style.gridColumn='1/-1';d.innerHTML=window.__circleHTML(0);w.appendChild(d)}
 const hero=document.querySelector('.hero .in');if(hero&&!$('rcmini')){const d=document.createElement('div');d.className='rcmini';d.id='rcmini';d.innerHTML='<b>✦ Remedy Circle</b><span>متابعة أسبوعية ومراجعة شهرية مع Dr. Qasem Al Sawad. قريباً، والأماكن محدودة.</span><button type="button" onclick="window.__circleOpen()">انضم لقائمة الانتظار</button>';hero.insertBefore(d,hero.querySelector('.tabs'))}
 if(/[?&]circle=1/.test(location.search))setTimeout(open,120)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
