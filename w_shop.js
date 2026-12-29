/* Remedy Body Check — the clinic shop inside the app. Opens the Remedy Wellness store (drqba.com/shop) in an in-app
   browser sheet, so people can buy their vitamins and supplements without leaving the app. Physical products are
   paid on the store's own checkout. Prescription items there still need a consultation first, as the store says. */
(function(){'use strict';
var LG=window.__LANG||'ar',T=function(a,e,s){return LG==='en'?e:LG==='es'?s:a};
var SHOP='https://www.drqba.com/shop';
function render(el){
 el.innerHTML='<p class="note">'+T('فيتاميناتك ومكملاتك من متجر عيادة Remedy Wellness: نفس المنتجات اللي يستخدمها الأطباء عندنا، توصيل أو استلام من العيادة في ميلبيتاس.','Your vitamins and supplements from the Remedy Wellness clinic store: the same products our doctors use, shipped or picked up at the clinic in Milpitas.','Tus vitaminas y suplementos de la tienda de la clínica Remedy Wellness: los mismos productos que usan nuestros médicos, con envío o recogida en Milpitas.')+'</p>'+
 '<a href="'+SHOP+'" target="_blank" rel="noopener" class="pchip" style="display:inline-flex;align-items:center;gap:8px;min-height:52px;padding:12px 20px;font-size:17px;font-weight:700;text-decoration:none;background:linear-gradient(90deg,#f3dfa8,#d4af6c);color:#13261f;border:0">🛒 '+T('اشترِ فيتاميناتك هنا','Buy your vitamins here','Compra tus vitaminas aquí')+'</a>'+
 '<p class="note" style="margin-top:8px">'+T('اختيار المكمل يعتمد على حالتك وأدويتك؛ إذا تاخذ أدوية أو حامل، اسأل الطبيب قبل. للجرعة كلّم الطبيب.','The right supplement depends on your situation and medicines; if you take medicines or are pregnant, ask the doctor first. For dosing, talk to the doctor.','El suplemento adecuado depende de tu situación y medicamentos; si tomas medicinas o estás embarazada, pregunta antes al médico. Para la dosis, habla con el médico.')+'</p>'}
function go(){var W=window.__W;if(W&&W.add){W.add({id:'shop',g:1,o:-2,ic:'🛒',ev:['you'],t:T('متجر العيادة: فيتاميناتك ومكملاتك','Clinic shop: your vitamins and supplements','Tienda de la clínica: tus vitaminas y suplementos'),s:T('اشترِ من داخل التطبيق، توصيل أو استلام','Buy without leaving the app, shipped or picked up','Compra sin salir de la app, con envío o recogida'),r:render});
  if(/[?&]shop=1/.test(location.search))setTimeout(function(){W.open('shop')},700)}else setTimeout(go,60)}
go();
})();
