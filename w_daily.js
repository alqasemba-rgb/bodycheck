/* Remedy Body Check — «My day» (يومي): a 20-second daily check-in (energy, sleep, digestion, mood, pain), a streak,
   a 14-day chart, and a daily reminder the person adds to their own calendar (.ics), since a web page cannot send
   notifications by itself. Everything stays on the device. Deep link: ?daily=1 */
(function(){'use strict';
var LG=window.__LANG||'ar',T=function(a,e,s){return LG==='en'?e:LG==='es'?s:a};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ld(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var AN='٠١٢٣٤٥٦٧٨٩';function nf(x){var s=String(x);return LG==='ar'?s.replace(/\d/g,function(c){return AN[c]}):s}
var KEY='bc_daily';
// id, label, colour, higher-is-better
var Q=[['e',T('الطاقة','Energy','Energía'),'#d4af6c',1],['s',T('النوم','Sleep','Sueño'),'#7fb7e0',1],['d',T('الهضم','Digestion','Digestión'),'#6fcf97',1],['m',T('المزاج','Mood','Ánimo'),'#e59bd0',1],['p',T('الألم','Pain','Dolor'),'#ef8a6b',0]];
var FACE=['😣','🙁','😐','🙂','😄'],PFACE=['😌','🙂','😐','😣','😫'];
function dk(d){d=d||new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function streak(D){var n=0,d=new Date();if(!D[dk(d)])d.setDate(d.getDate()-1);while(D[dk(d)]){n++;d.setDate(d.getDate()-1)}return n}
function chart(D){var W=320,H=140,P=22,days=[],d=new Date();d.setDate(d.getDate()-13);for(var i=0;i<14;i++){days.push(dk(d));d.setDate(d.getDate()+1)}
 var x=function(i){return P+i*(W-2*P)/13},y=function(v){return H-P-(v-1)*(H-2*P)/4};
 var g='<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="'+esc(T('آخر ١٤ يوم','Last 14 days','Últimos 14 días'))+'" style="display:block;max-width:520px">';
 for(var v=1;v<=5;v++)g+='<line x1="'+P+'" x2="'+(W-P)+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="rgba(255,255,255,.08)"/>';
 Q.forEach(function(q){var pts=[];days.forEach(function(k,i){var r=D[k];if(r&&r[q[0]]){var val=q[3]?r[q[0]]:6-r[q[0]];pts.push([x(i),y(val)])}});
  if(pts.length>1)g+='<polyline fill="none" stroke="'+q[2]+'" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" points="'+pts.map(function(p){return p.join(',')}).join(' ')+'"/>';
  pts.forEach(function(p){g+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.8" fill="'+q[2]+'"/>'})});
 days.forEach(function(k,i){if(i%3===0||i===13)g+='<text x="'+x(i)+'" y="'+(H-4)+'" font-size="9" fill="rgba(244,236,216,.6)" text-anchor="middle">'+nf(+k.slice(8))+'</text>'});
 g+='</svg><div style="display:flex;gap:10px;flex-wrap:wrap;font-size:12.5px;margin-top:4px">'+Q.map(function(q){return '<span><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:'+q[2]+';margin-inline-end:4px"></i>'+esc(q[1])+(q[3]?'':' '+T('(فوق = أخف)','(up = less)','(arriba = menos)'))+'</span>'}).join('')+'</div>';return g}
function ics(){var t=ld('bc_daily_time','20:00').split(':'),now=new Date(),s=new Date(now.getFullYear(),now.getMonth(),now.getDate(),+t[0],+t[1]);if(s<now)s.setDate(s.getDate()+1);
 var f=function(d){return d.getFullYear()+('0'+(d.getMonth()+1)).slice(-2)+('0'+d.getDate()).slice(-2)+'T'+('0'+d.getHours()).slice(-2)+('0'+d.getMinutes()).slice(-2)+'00'};
 var e=new Date(s.getTime()+5*60000),url=location.origin+location.pathname+'?daily=1';
 var body=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Remedy Wellness//Body Check//EN','BEGIN:VEVENT','UID:bc-daily-'+Date.now()+'@drqba.com','DTSTAMP:'+f(new Date()),'DTSTART:'+f(s),'DTEND:'+f(e),'RRULE:FREQ=DAILY','SUMMARY:'+T('🌿 بادي تشيك: كيف يومك؟','🌿 Body Check: how was your day?','🌿 Body Check: ¿qué tal tu día?'),'DESCRIPTION:'+T('٢٠ ثانية: سجّل طاقتك ونومك وهضمك.','20 seconds: log your energy, sleep and digestion.','20 segundos: registra tu energía, sueño y digestión.')+' '+url,'URL:'+url,'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:Body Check','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
 var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:'text/calendar'}));a.download='body-check-daily.ics';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500)}
function render(el){var D=ld(KEY,{}),k=dk(),R=D[k]||{},st=streak(D),n=Object.keys(D).length;
 var h='<p class="note">'+T('٢٠ ثانية كل يوم: قيّم يومك من ١ إلى ٥، وشوف كيف تتغيّر الأمور مع الوقت. محفوظ على جهازك بس.','20 seconds a day: rate your day from 1 to 5 and see how things change over time. Saved on your device only.','20 segundos al día: valora tu día del 1 al 5 y mira cómo cambia con el tiempo. Guardado solo en tu dispositivo.')+'</p>';
 h+='<div class="wk" style="display:flex;align-items:center;gap:12px;margin:8px 0"><span style="font-size:34px">🔥</span><span><b style="font-size:22px">'+nf(st)+'</b> '+T('يوم ورا بعض','days in a row','días seguidos')+'<br><small class="note">'+T('مجموع الأيام: ','Total days: ','Total de días: ')+nf(n)+(st>=7?' · '+T('ممتاز، أسبوع كامل!','Great, a full week!','¡Genial, una semana entera!'):'')+'</small></span></div>';
 h+='<div class="wk"><b>'+T('يومي اليوم','My day today','Mi día hoy')+'</b>'+Q.map(function(q){var F=q[3]?FACE:PFACE;return '<div style="margin-top:8px"><span class="note">'+esc(q[1])+(q[3]?'':' '+T('(١ ما فيه، ٥ قوي)','(1 none, 5 strong)','(1 nada, 5 fuerte)'))+'</span><div style="display:flex;gap:6px;margin-top:4px">'+[1,2,3,4,5].map(function(v){var on=R[q[0]]===v;return '<button type="button" class="pchip" data-dq="'+q[0]+'" data-dv="'+v+'" aria-pressed="'+on+'" aria-label="'+esc(q[1])+' '+v+'" style="min-width:48px;min-height:48px;font-size:22px;'+(on?'background:'+q[2]+';border-color:'+q[2]+';':'')+'">'+F[v-1]+'</button>'}).join('')+'</div></div>'}).join('')+'</div>';
 h+='<div class="wk" style="margin-top:8px"><b>📈 '+T('آخر ١٤ يوم','Last 14 days','Últimos 14 días')+'</b>'+(n>1?chart(D):'<p class="note">'+T('الرسم يطلع بعد يومين من التسجيل.','The chart appears after two days of logging.','El gráfico aparece tras dos días de registro.')+'</p>')+'</div>';
 h+='<div class="wk" style="margin-top:8px"><b>⏰ '+T('ذكّرني كل يوم','Remind me every day','Recuérdame cada día')+'</b><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:6px"><input type="time" class="dtime" value="'+esc(ld('bc_daily_time','20:00'))+'" style="min-height:44px;font-size:16px"><button type="button" class="pchip dcal" style="min-height:44px">📅 '+T('أضف التذكير لتقويمي','Add the reminder to my calendar','Añadir el recordatorio a mi calendario')+'</button></div><span class="note">'+T('ينضاف موعد يومي في تقويم جوالك، وإذا ضغطته يفتح لك هالصفحة.','A daily event is added to your phone calendar; tapping it opens this page.','Se añade un evento diario en el calendario de tu teléfono; al tocarlo abre esta página.')+'</span></div>';
 el.innerHTML=h;
 el.onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.dq){var D2=ld(KEY,{}),r=D2[k]||{};r[b.dataset.dq]=+b.dataset.dv;D2[k]=r;sv(KEY,D2);render(el)}else if(b.classList.contains('dcal')){sv('bc_daily_time',el.querySelector('.dtime').value||'20:00');ics()}}}
window.__daily={render:render};
function go(){var W=window.__W;if(W&&W.add){W.add({id:'daily',g:1,o:0,ic:'🔥',ev:['you'],t:T('يومي: ٢٠ ثانية كل يوم','My day: 20 seconds a day','Mi día: 20 segundos al día'),s:T('طاقة ونوم وهضم ومزاج، سلسلة أيامك، ورسم آخر أسبوعين، وتذكير يومي','Energy, sleep, digestion and mood, your streak, a two-week chart and a daily reminder','Energía, sueño, digestión y ánimo, tu racha, un gráfico de dos semanas y un recordatorio diario'),r:render});
  if(/[?&]daily=1/.test(location.search))setTimeout(function(){W.open('daily')},700)}else setTimeout(go,60)}
go();
})();
