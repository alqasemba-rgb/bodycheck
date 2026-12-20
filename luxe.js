/* Remedy Body Check — luxury app shell (presentation layer only).
   Drives the existing tabs/sections; never re-implements models, gates or red-flag wording. */
(()=>{'use strict';
if(window.__lx)return;
const $=id=>document.getElementById(id);
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let LANG=LS.get('bc_lx_lang','ar')==='en'?'en':'ar';
const T=(ar,en)=>LANG==='en'?en:ar;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const AD='٠١٢٣٤٥٦٧٨٩';const num=n=>LANG==='ar'?String(n).replace(/\d/g,d=>AD[d]):String(n);
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const JANE='https://dralqasem.janeapp.com',LEARN='https://www.drqba.com/therapies?t=learn/exercises-by-condition';

/* ---------- icons: one outline set, 24px, 1.5 stroke ---------- */
const P={
 home:'<path d="M3.5 10.5 12 3.5l8.5 7V20a1 1 0 0 1-1 1H15v-6H9v6H4.5a1 1 0 0 1-1-1z"/>',
 scan:'<path d="M4 8.5V5a1 1 0 0 1 1-1h3.5M15.5 4H19a1 1 0 0 1 1 1v3.5M20 15.5V19a1 1 0 0 1-1 1h-3.5M8.5 20H5a1 1 0 0 1-1-1v-3.5"/><circle cx="12" cy="12" r="3.5"/>',
 health:'<path d="M12 20s-7.5-4.5-7.5-10.2A4.1 4.1 0 0 1 12 7.4a4.1 4.1 0 0 1 7.5 2.4C19.5 15.5 12 20 12 20z"/><path d="M8 12h2l1-2 2 4 1-2h2"/>',
 explore:'<circle cx="12" cy="12" r="8.5"/><path d="m15.2 8.8-2 4.4-4.4 2 2-4.4z"/>',
 sliders:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
 back:'<path class="" d="M14.5 5.5 8 12l6.5 6.5"/>',
 chev:'<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
 tongue:'<path d="M4.5 9.5c2 2.6 4.6 3.6 7.5 3.6s5.5-1 7.5-3.6"/><path d="M8.8 12.6c-.2 3.6 1.2 6.4 3.2 6.4s3.4-2.8 3.2-6.4M12 13v3"/>',
 eye:'<path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.6"/>',
 face:'<circle cx="12" cy="12" r="8.5"/><path d="M9 10.2h.01M15 10.2h.01M9 14.8c1.7 1.3 4.3 1.3 6 0"/>',
 posture:'<circle cx="12" cy="4.6" r="1.6"/><path d="M12 7.5v7.5M8 10.5h8M12 15l-2.8 5M12 15l2.8 5"/>',
 pulse:'<path d="M3 12.5h4l2-5.5 3 11 2.2-5.5H21"/>',
 pain:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/>',
 feel:'<path d="M12 19.5s-6.5-4-6.5-8.6A3.5 3.5 0 0 1 12 9a3.5 3.5 0 0 1 6.5 1.9c0 4.6-6.5 8.6-6.5 8.6z"/><path d="M12 3.5v2M7 5l1 1.6M17 5l-1 1.6"/>',
 map:'<circle cx="12" cy="12" r="8.5"/><rect x="6.8" y="6.8" width="10.4" height="10.4" rx=".5"/><path d="M12 8.2v6M8.4 10.6h7.2M12 14.2l-2 3M12 14.2l2 3"/>',
 labs:'<path d="M9 3.5h6M10 3.5v6L5.6 17.6a2 2 0 0 0 1.8 2.9h9.2a2 2 0 0 0 1.8-2.9L14 9.5v-6M7.6 14.5h8.8"/>',
 whole:'<path d="M12 3.5 20.5 9.7l-3.2 9.8H6.7L3.5 9.7z"/><circle cx="12" cy="12.5" r="2"/>',
 plan:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16M8.5 14.5l2 2 4-4"/>',
 ready:'<path d="M9 3.5h6v3H9z"/><path d="M8 5H6a1 1 0 0 0-1 1v13.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2M9 13.5l2 2 4-4"/>',
 reset:'<path d="M4.5 12a7.5 7.5 0 0 1 13-5.1M19.5 12a7.5 7.5 0 0 1-13 5.1M17.5 3.5v3.6h-3.6M6.5 20.5v-3.6h3.6"/>',
 mizaj:'<path d="M12 3.5s6 6 6 10.6a6 6 0 0 1-12 0C6 9.5 12 3.5 12 3.5z"/><path d="M12 20v-6.5l-2.5-2.5M12 15.5l2.5-2.5"/>',
 emo:'<path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6 6l2.1 2.1M15.9 15.9 18 18M18 6l-2.1 2.1M8.1 15.9 6 18"/><circle cx="12" cy="12" r="2.2"/>',
 prod:'<path d="M4.5 6v12M7.5 6v12M10.5 6v12M14 6v12M16.5 6v12M19.5 6v12"/>',
 ring:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/>',
 layers:'<path d="m12 3.5-8.5 4.8L12 13l8.5-4.7z"/><path d="m3.5 12.6 8.5 4.8 8.5-4.8"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
 globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5s1.2-6.1 3.6-8.5z"/>',
 doctor:'<path d="M6 3.5v4.8a4 4 0 0 0 8 0V3.5M10 12.3v2.2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="10.5" r="1.8"/>',
 alert:'<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4M12 16.8h.01"/>',
 camera:'<path d="M4 8h3l1.8-2.6h6.4L17 8h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
 image:'<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="m3.5 16 5-5 4 4 3-3 5 5"/><circle cx="15.5" cy="9" r="1.4"/>',
 moon:'<path d="M19.5 14.5A7.8 7.8 0 1 1 9.5 4.5a6.2 6.2 0 0 0 10 10z"/>',
 sun:'<circle cx="12" cy="12" r="3.8"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>',
 joints:'<path d="M9 3.5v6.8l3 2.7 3-2.7V3.5M10 13.2 9 20.5M14 13.2l1 7.3"/>',
 gut:'<path d="M8.5 3.5c0 3 7.5 2 7.5 5.6S8 11 8 14.8s7 3 8 5.7"/>',
 calm:'<path d="M3.5 9.5c2.8-2.8 5.7 2.8 8.5 0s5.7 2.8 8.5 0M3.5 15c2.8-2.8 5.7 2.8 8.5 0s5.7 2.8 8.5 0"/>',
 skin:'<path d="M12 3.8s5.3 5.8 5.3 9.8a5.3 5.3 0 0 1-10.6 0c0-4 5.3-9.8 5.3-9.8z"/><path d="M14.6 14a2.6 2.6 0 0 1-2.6 2.6"/>',
 print:'<path d="M7 9V3.5h10V9M7 17H5a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2M7 14h10v6.5H7z"/>',
 share:'<path d="M12 3.5v11M7.5 8 12 3.5 16.5 8M5 13.5V19a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5.5"/>',
 download:'<path d="M12 3.5v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>',
 trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
 close:'<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
 check:'<path d="m5 12.5 4.5 4.5 9.5-10"/>',
 vial:'<path d="M10 3.5h4M10.6 3.5v13a1.4 1.4 0 0 0 2.8 0v-13M10.6 11h2.8"/>'};
const ic=(n,cls)=>'<svg class="lxi'+(cls?' '+cls:'')+'" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+(P[n]||'')+'</svg>';

/* ---------- the Vitruvian emblem (original line art; pose after Leonardo, 1490, public domain) ---------- */
const CX=210,CY=210,R=96;
const PTS={eye:[204.5,156.5],tongue:[210,166.5],face:[217.5,160],posture:[230,182],pulse:[136,183.5],feel:[203,196],pain:[198.5,266],labs:[306,317]};
const SLOT={eye:['l',150],pulse:['l',205],feel:['l',260],pain:['l',315],face:['r',150],tongue:['r',205],posture:['r',260],labs:['r',315]};
const PTNAME={eye:['العين','Eye'],tongue:['اللسان','Tongue'],face:['الوجه','Face'],posture:['القوام','Posture'],pulse:['النبض','Pulse'],feel:['المشاعر','Feelings'],pain:['الألم','Pain'],labs:['التحاليل','Labs']};
const PTSTEP={eye:'eye',tongue:'tongue',face:'face',posture:'posture',pulse:'vitals',feel:'pain',pain:'pain',labs:null};
function ringPath(){let d='';const f=v=>v.toFixed(1);for(let i=0;i<16;i++){const a=i*Math.PI/8,c=Math.cos(a),n=Math.sin(a);
 const p=(r,o)=>f(CX+r*c-o*n)+','+f(CY+r*n+o*c);d+='M'+p(106.5,0)+'Q'+p(112,3.2)+' '+p(117.5,0)+'Q'+p(112,-3.2)+' '+p(106.5,0)}
 for(let i=0;i<48;i++){if(i%3===0)continue;const a=i*Math.PI/24;d+='M'+f(CX+104*Math.cos(a))+','+f(CY+104*Math.sin(a))+'L'+f(CX+101.5*Math.cos(a))+','+f(CY+101.5*Math.sin(a))}return d}
let RINGD=null;
/* o: {ring,pts,leads,lit:{id:1},on:'id',busy:'id',intro,cls,label} */
function fig(o){o=o||{};RINGD=RINGD||ringPath();const G='#B0925F';
 const A=(d,c)=>'<path class="ln dr'+(c?' '+c:'')+'" pathLength="1" stroke="'+G+'" stroke-width="1.15" fill="none" stroke-linecap="round" stroke-linejoin="round" d="'+d+'"/>';
 let s='<svg class="lxv'+(o.intro?' lx-intro':'')+(o.cls?' '+o.cls:'')+'" viewBox="'+(o.crop?'0 80 420 260':'0 0 420 420')+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+esc(o.label||T('رسمة الإنسان داخل الدائرة والمربع','A human figure inside a circle and a square'))+'">';
 if(o.ring!==false){s+='<g class="ringwrap"><g class="ring"><circle class="ln geo fine" pathLength="1" cx="'+CX+'" cy="'+CY+'" r="104" stroke="'+G+'" stroke-width=".75" fill="none"/><circle class="ln geo fine" pathLength="1" cx="'+CX+'" cy="'+CY+'" r="120.5" stroke="'+G+'" stroke-width=".75" fill="none"/><path class="ln geo fine" pathLength="1" d="'+RINGD+'" stroke="'+G+'" stroke-width=".75" fill="none"/>';
  for(let i=0;i<16;i++){const a=(i+.5)*Math.PI/8;s+='<circle cx="'+(CX+112*Math.cos(a)).toFixed(1)+'" cy="'+(CY+112*Math.sin(a)).toFixed(1)+'" r=".9" fill="'+G+'" opacity=".7"/>'}
  s+='</g></g>'}
 s+='<g class="geom"><circle class="ln dr geo cs" pathLength="1" cx="'+CX+'" cy="'+CY+'" r="'+R+'" stroke="'+G+'" stroke-width="1.15" fill="none"/><rect class="ln dr geo cs" pathLength="1" x="131" y="148" width="158" height="158" stroke="'+G+'" stroke-width="1.15" fill="none"/></g>';
 s+='<g class="body">'+
  '<ellipse class="ln dr" pathLength="1" cx="210" cy="159" rx="8.6" ry="10.6" stroke="'+G+'" stroke-width="1.15" fill="none"/>'+
  A('M206.4 169.2 206 174.2M213.6 169.2 214 174.2')+
  A('M206 174.2C200 177 193 178 188.5 181C184.5 184 184.5 190 186.5 197C189 205 194 211 196 216.5C195 222 193.5 226 195.5 230L210 233L224.5 230C226.5 226 225 222 224 216.5C226 211 231 205 233.5 197C235.5 190 235.5 184 231.5 181C227 178 220 177 214 174.2')+
  A('M190 181 136 181M187 190 136 186M230 181 284 181M233 190 284 186')+
  '<ellipse class="ln dr" pathLength="1" cx="132" cy="183.5" rx="4" ry="3" stroke="'+G+'" stroke-width="1.15" fill="none"/><ellipse class="ln dr" pathLength="1" cx="288" cy="183.5" rx="4" ry="3" stroke="'+G+'" stroke-width="1.15" fill="none"/>'+
  A('M197 230Q196.5 266 201 303M209 234Q206 266 207 303M199 305.2 208.5 305.2M223 230Q223.5 266 219 303M211 234Q214 266 213 303M211.5 305.2 221 305.2')+
  '<g class="ln2">'+A('M190 181 135.5 153M187 189 137.5 159.5M230 181 284.5 153M233 189 282.5 159.5')+
  '<ellipse class="ln dr" pathLength="1" cx="132" cy="155" rx="4" ry="3" transform="rotate(-27 132 155)" stroke="'+G+'" stroke-width="1.15" fill="none"/><ellipse class="ln dr" pathLength="1" cx="288" cy="155" rx="4" ry="3" transform="rotate(27 288 155)" stroke="'+G+'" stroke-width="1.15" fill="none"/>'+
  A('M197 230Q178 258 163.5 289.5M207 236.5Q186 263 170.5 293M158.5 291 168 296.5M223 230Q242 258 256.5 289.5M213 236.5Q234 263 249.5 293M261.5 291 252 296.5')+'</g>'+
  A('M210 210.5h.01','navel')+
  '</g>';
 if(o.pts!==false){
  if(o.leads){s+='<g class="leads">';for(const k in PTS){const [side,y]=SLOT[k];const x0=side==='l'?92:328;const [px,py]=PTS[k];s+='<path class="lead'+(o.on===k?' on':'')+'" data-lead="'+k+'" d="M'+x0+' '+y+'L'+px+' '+py+'" stroke="#B0925F" stroke-width=".8" fill="none"/>'}s+='</g>'}
  s+='<g class="pts">';let i=0;for(const k in PTS){const [px,py]=PTS[k];const st=(o.lit&&o.lit[k]?' done':'')+(o.on===k?' on':'')+(o.busy===k?' busy':'');
   s+='<g class="pt'+st+(k==='eye'||k==='tongue'||k==='face'?' sm':'')+'" data-pt="'+k+'" style="--i:'+(i++)+'">'+(k==='labs'?'<path d="M303 306.5h6M303.8 306.5v15a2.2 2.2 0 0 0 4.4 0v-15M303.8 314h4.4" fill="none" stroke="#B0925F" stroke-width="1" stroke-linecap="round"/>':'')+'<circle class="h" cx="'+px+'" cy="'+py+'" r="5.2" fill="none" stroke="#E5CF9F" stroke-width="1"/><circle class="c" cx="'+px+'" cy="'+py+'" r="2.1" fill="#E5CF9F"/></g>'}
  s+='</g>'}
 return s+'</svg>'}
/* ---------- «شجرة الجذور»: original Socotra dragon's-blood tree, roots mirroring the canopy ---------- */
function treeSVG(o){o=o||{};const G=o.c||'#B0925F';const f=v=>v.toFixed(1);let br='',rt='',cn='',ring='';
 const CX=100,CY=100;
 // canopy: dichotomous branching, tips meeting the underside of the umbrella
 const tips=[];for(let i=0;i<16;i++){const x=30+i*140/15;tips.push([x,63-4*Math.cos((x-100)/70*1.2)])}
 const lvl=[[[100,88]]];for(let L=1;L<=4;L++){const n=Math.pow(2,L),row=[];for(let i=0;i<n;i++){if(L===4){row.push(tips[i]);continue}const g=Math.pow(2,4-L);const xs=tips.slice(i*g,(i+1)*g).map(t=>t[0]);const mx=xs.reduce((p,q)=>p+q,0)/xs.length;row.push([100+(mx-100)*(L/4.2),88-L*6.2])}lvl.push(row)}
 for(let L=1;L<=4;L++)lvl[L].forEach((c,i)=>{const p=lvl[L-1][i>>1];br+='M'+f(p[0])+' '+f(p[1])+'Q'+f(p[0]+(c[0]-p[0])*.42)+' '+f(p[1]-(p[1]-c[1])*.66)+' '+f(c[0])+' '+f(c[1])});
 br+='M96.2 112C97.2 103 97.6 95 98.4 88.5M103.8 112C102.8 103 102.4 95 101.6 88.5';
 // umbrella canopy
 cn+='M22 60C26 34 62 17 100 17C138 17 174 34 178 60';
 for(let x=178;x>22;x-=7.8){const nx=Math.max(22,x-7.8);cn+=(x===178?'M178 60':'')+'Q'+f((x+nx)/2)+' 64.8 '+f(nx)+' 60'}
 cn+='M36 49C46 33 71 25 100 25C129 25 154 33 164 49M54 40C64 33 82 30 100 30C118 30 136 33 146 40';
 // roots: four main roots, each splitting into four; neighbours cross like a simple knot on the way to the rim
 const M=[[72,132],[91,137],[109,137],[128,132]];
 M.forEach(([mx,my],i)=>{rt+='M100 112C'+f(100+(mx-100)*.1)+' 121 '+f(mx+(100-mx)*.35)+' '+f(my-10)+' '+f(mx)+' '+f(my);
  for(let j=0;j<4;j++){const t=i*4+j;const th=(140-t*100/15)*Math.PI/180;const tx=CX+88*Math.cos(th),ty=CY+88*Math.sin(th);const w=(t%2?1:-1)*7;
   rt+='M'+f(mx)+' '+f(my)+'C'+f(mx+w)+' '+f(my+14)+' '+f(tx-w*1.4)+' '+f(ty-16)+' '+f(tx)+' '+f(ty)}});
 rt+='M40 112.5Q100 110 160 112.5';
 // double ring with a fine repeating motif
 ring+='<circle cx="100" cy="100" r="91" fill="none" stroke="'+G+'" stroke-width=".7"/><circle cx="100" cy="100" r="97" fill="none" stroke="'+G+'" stroke-width=".7"/>';
 let mo='';for(let i=0;i<36;i++){const a=i*Math.PI/18,c=Math.cos(a),s=Math.sin(a);const p=(r,t)=>f(CX+r*c-t*s)+' '+f(CY+r*s+t*c);mo+='M'+p(92.5,0)+'L'+p(94,1.3)+'L'+p(95.5,0)+'L'+p(94,-1.3)+'Z'}
 ring+='<path d="'+mo+'" fill="'+G+'" opacity=".8"/>';
 const st='fill="none" stroke="'+G+'" stroke-linecap="round" stroke-linejoin="round"';
 return '<svg class="lxt'+(o.cls?' '+o.cls:'')+'" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+ring+'<path class="tc" '+st+' stroke-width="1" d="'+cn+'"/><path class="tb" '+st+' stroke-width=".9" d="'+br+'"/><path class="tr" pathLength="1" '+st+' stroke-width=".9" d="'+rt+'"/></svg>'}
function emblemSmall(){return fig({pts:false,label:'Remedy'})}

function seal(o){o=o||{};return '<div class="lx-seal'+(o.draw?' draw':'')+'" role="note">'+treeSVG({c:'#24403A',cls:'sm'})+'<p class="a">'+esc(T('نشتغل على الجذر، مو بس على العَرَض.','We work at the root, not just the symptom.'))+'</p><p class="b">'+esc(T('نغذّي الجذور… والجسم يزهر.','Nourish the roots, and the body flourishes.'))+'</p></div>'}
const ptab=h=>'<table class="lx-ptab" role="presentation"><tfoot><tr><td><div class="lx-pfoot">'+seal()+'</div></td></tr></tfoot><tbody><tr><td>'+h+'</td></tr></tbody></table>';
/* ---------- state ---------- */
const STEPS=['goal','tongue','eye','face','posture','vitals','pain'];
const W={
 goal:{n:1},
 tongue:{n:2,sub:1,of:3,cap:'tf',cam:'user',pt:['tongue'],k:'tongue',c:'tr',ti:['خلّنا نشوف لسانك','Let’s see your tongue'],ins:['اختر مكان فيه إضاءة حلوة، وإحنا نرشدك. مدّ لسانك كامل والجوال قريب، بدون فلاش.','Find soft daylight and we’ll guide you. Stick your tongue fully out, phone close, no flash.'],btn:['صوّر لسانك','Photograph your tongue']},
 eye:{n:2,sub:2,of:3,cap:'ef',cam:'user',opt:1,pt:['eye'],k:'eye',c:'er',ti:['بياض عينك','The white of your eye'],ins:['اختياري: صورة قريبة للعين من قدّام بضوء النهار. نقرأ منها اللون بس، وقراءة أمراض العين تبقى عند الطبيب.','Optional: a close, front-on daylight photo. We only read the colour; eye-disease reading stays with your doctor.'],btn:['صوّر عينك','Photograph your eye']},
 face:{n:2,sub:3,of:3,cap:'ff',cam:'user',pt:['face'],k:'face',c:'fr',ti:['وجهك بضوء النهار','Your face in daylight'],ins:['قدّام الشباك، بدون مكياج ولا فلتر، والشعر بعيد عن الجبهة. وتحت الصورة أسئلة قصيرة عن مزاجك.','By a window, no make-up or filter, hair off the forehead. A few short mizaj questions follow below.'],btn:['صوّر وجهك','Photograph your face']},
 posture:{n:3,sub:1,of:2,opt:1,pt:['posture'],k:'posture',c:'pr',ti:['وقفتك','Your posture'],ins:['صورة من قدّام وصورة من الجنب، الجسم كامل من الرأس للقدم. خلّ أحد يصوّرك أو سند الجوال على مستوى الخصر.','One photo from the front and one from the side, head to toe. Ask someone to help, or prop the phone at waist height.']},
 vitals:{n:3,sub:2,of:2,opt:1,pt:['pulse'],k:'vitals',c:'vres',ti:['نبضك وتنفسك','Pulse & breathing'],ins:['اجلس قدّام شباك، سند الجوال، وخلّ وجهك ثابت ٤٠ ثانية بدون كلام.','Sit by a window, rest the phone, and keep your face still for 40 seconds without talking.']},
 pain:{n:4,pt:['pain','feel'],k:'pain',c:'pres',ti:['ألمك ومشاعرك','Pain & feelings'],ins:['اضغط على مكان الألم إذا فيه، وجاوب الأسئلة القصيرة. كل شي اختياري، وأول سؤال عن علامات الخطر مهم.','Tap where it hurts, if anywhere, and answer the short questions. Everything is optional, but the first safety question matters.']}};
const GOALS=[['sleep','النوم','Sleep','moon'],['energy','الطاقة','Energy','sun'],['joints','المفاصل والألم','Joints & pain','joints'],['move','الحركة والقوام','Movement & posture','posture'],['digest','الهضم','Digestion','gut'],['stress','التوتر والراحة','Stress & calm','calm'],['skin','البشرة','Skin','skin'],['general','فحص عام','A general check','scan']];
const ORDER={sleep:['vitals','pain','tongue','face','posture','labs','mizaj','eye'],energy:['vitals','tongue','labs','face','pain','posture','mizaj','eye'],joints:['pain','posture','tongue','face','vitals','labs','mizaj','eye'],move:['posture','pain','vitals','tongue','face','mizaj','labs','eye'],digest:['tongue','face','pain','labs','vitals','posture','mizaj','eye'],stress:['pain','vitals','tongue','face','mizaj','posture','labs','eye'],skin:['face','tongue','labs','vitals','pain','posture','mizaj','eye'],general:['tongue','face','posture','vitals','pain','labs','mizaj','eye']};
const TT={tongue:['لسانك','Your tongue','tongue','صورة اللسان وعلاماته'],eye:['عينك','Your eye','eye','لون بياض العين'],posture:['وقفتك','Your posture','posture','صورة من قدّام ومن الجنب'],face:['وجهك','Your face','face','قراءة الوجه وأسئلة المزاج'],vitals:['نبضك وتنفسك','Pulse & breathing','pulse','من كاميرا الجوال، ٤٠ ثانية'],pain:['ألمك ومشاعرك','Pain & feelings','pain','خريطة الجسم وأسئلة قصيرة'],emomap:['خريطة المشاعر','Emotion map','emo','وين يسكن الشعور في جسمك'],prod:['فحص المنتج','Product check','prod','مكونات الأكل والمستحضرات'],mizaj:['مزاجك وحمامك','Mizaj & bath','mizaj','أربع مدارس، وخلطة حمام لك'],labs:['تحاليلي','My labs','labs','اختياري، يخلي تقريرك أشمل'],hos:['خريطتي الصحية','My health map','map','كل فحوصاتك على جسم واحد'],whole:['الصورة الكاملة','The full picture','whole','وين تتلاقى المصادر'],reset:['تمارين إعادة الضبط','Reset exercises','reset','تمارين قصيرة بعد الفحص'],plan:['برنامجي','My program','plan','عاداتك للـ٢١ يوم'],ready:['الجاهزية','Readiness','ready','أسئلة الاستعداد للبرامج']};
const TT_EN_SUB={tongue:'Photo and signs',eye:'The colour of the white of the eye',posture:'Front and side photos',face:'Face reading and mizaj questions',vitals:'From the phone camera, 40 seconds',pain:'Body map and short questions',emomap:'Where a feeling lives in your body',prod:'Ingredients in food and cosmetics',mizaj:'Four traditions, and a bath blend for you',labs:'Optional, makes your report fuller',hos:'All your checks on one body',whole:'Where the sources meet',reset:'Short exercises after the check',plan:'Your 21-day habits',ready:'Programme readiness questions'};
const HUBOF={tongue:'check',eye:'check',posture:'check',face:'check',vitals:'check',pain:'check',hos:'health',labs:'health',whole:'health',plan:'health',reset:'health',ready:'health',mizaj:'explore',emomap:'explore',prod:'explore'};
let SILENT=false,NAVS=0,ROUTE=null,CUR_STEP=null;
const tabBtn=t=>document.querySelector('.tabs button[data-t="'+t+'"]');
const onSec=()=>{const s=document.querySelector('main section.on');return s?s.id:null};
function openTab(t){const b=tabBtn(t);if(!b)return false;if(onSec()!==t||t==='whole'||t==='hos'){SILENT=true;try{b.click()}finally{SILENT=false}}return true}
function stopRunning(){if(['vitals','prod','reset','plan'].includes(onSec()))openTab('ready')}
const B=()=>window.BCS||{};
function hosD(){try{return window.__hosTest?window.__hosTest.gather():null}catch(e){return null}}
function doneMap(){const b=B(),d={};if(b.tongue)d.tongue=1;if(b.eye)d.eye=1;if(b.face)d.face=1;if(Array.isArray(b.posture))d.posture=1;if(b.vitals)d.vitals=1;if(b.pain)d.pain=1;
 const D=hosD();if(D&&D.labs&&D.labs.ok)d.labs=1;return d}
function litPts(){const d=doneMap(),l={};if(d.tongue)l.tongue=1;if(d.eye)l.eye=1;if(d.face)l.face=1;if(d.posture)l.posture=1;if(d.vitals)l.pulse=1;if(d.pain){l.pain=1;l.feel=1}if(d.labs)l.labs=1;return l}
const stepDone=s=>{const b=B();if(s==='posture')return Array.isArray(b.posture);return !!(W[s]&&W[s].k&&b[W[s].k])};

/* ---------- shell DOM ---------- */
let top,status,vHome,vHub,vRes,toolHead,wiz,foot,nav,sheet,scrim;
function build(){
 document.body.classList.add('lx');
 const hero=document.querySelector('header.hero');
 top=document.createElement('header');top.className='lx-top';top.innerHTML='<div class="in"><div class="s"><button class="lx-ib" id="lx-back" type="button" hidden>'+ic('back','flip')+'<span class="lx-sr">'+esc(T('رجوع','Back'))+'</span></button>'+
  '<button class="lx-brand" id="lx-brand" type="button" aria-label="Remedy — '+esc(T('الرئيسية','Home'))+'">'+emblemSmall()+'<span class="t"><b>REMEDY</b><small>WELLNESS</small></span></button></div>'+
  '<div class="e"><button class="lx-ib" id="lx-lang" type="button"></button><button class="lx-ib" id="lx-ts" type="button"><span class="aa">أ+</span></button><button class="lx-ib" id="lx-set" type="button" aria-haspopup="dialog">'+ic('sliders')+'<span class="lx-sr"></span></button></div></div>';
 status=document.createElement('div');status.className='lx-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 vHome=document.createElement('div');vHome.className='lx-view';vHome.id='lx-home';
 vHub=document.createElement('div');vHub.className='lx-view narrow';vHub.id='lx-hub';vHub.hidden=true;
 vRes=document.createElement('div');vRes.className='lx-view narrow';vRes.id='lx-res';vRes.hidden=true;
 toolHead=document.createElement('div');toolHead.className='lx-toolhead';toolHead.hidden=true;
 wiz=document.createElement('div');wiz.id='lx-wiz';wiz.hidden=true;
 const anchor=hero||document.querySelector('main');
 [top,status,vHome,vHub,vRes,toolHead,wiz].forEach(n=>anchor.parentNode.insertBefore(n,anchor));
 foot=document.createElement('div');foot.className='lx-foot';foot.hidden=true;
 nav=document.createElement('nav');nav.className='lx-nav';nav.setAttribute('aria-label',T('التنقل الرئيسي','Main'));
 scrim=document.createElement('div');scrim.className='lx-scrim';scrim.hidden=true;
 sheet=document.createElement('div');sheet.className='lx-sheet';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');sheet.hidden=true;sheet.tabIndex=-1;
 const wm=document.createElement('div');wm.className='lx-wm';wm.setAttribute('aria-hidden','true');wm.innerHTML=treeSVG({c:'#24403A'});document.body.prepend(wm);
 const tf=document.createElement('div');tf.className='lx-toolfoot';tf.id='lx-toolfoot';const mn=document.querySelector('main');if(mn)mn.after(tf);
 document.body.append(foot,nav,scrim,sheet);
 // keep the original disclaimer, notes and clinic switch; only move them
 if(hero){const disc=hero.querySelector('.card');if(disc)disc.id=disc.id||'lx-disc-card'}
 foldNotes();
 $('lx-back').onclick=goBack;$('lx-brand').onclick=()=>go('#/');
 $('lx-lang').onclick=()=>setLang(LANG==='en'?'ar':'en');
 $('lx-ts').onclick=()=>{const v=LS.get('bc_lx_ts','100');setTS(v==='100'?'115':v==='115'?'130':'100')};
 $('lx-set').onclick=openSheet;
 addEventListener('scroll',()=>top.classList.toggle('sc',scrollY>4),{passive:true});
 document.addEventListener('visibilitychange',()=>document.documentElement.classList.toggle('lx-paused',document.hidden));
 document.addEventListener('play',e=>{if(e.target&&e.target.tagName==='VIDEO')document.body.classList.add('lx-cam')},true);
 ['pause','ended','emptied'].forEach(ev=>document.addEventListener(ev,e=>{if(e.target&&e.target.tagName==='VIDEO')setTimeout(()=>{if(![...document.querySelectorAll('video')].some(v=>!v.paused&&!v.ended))document.body.classList.remove('lx-cam')},50)},true));
}
function foldNotes(){
 [['tongue'],['eye'],['posture'],['face']].forEach(([id])=>{const s=$(id);if(!s)return;const c=s.querySelectorAll(':scope>.card')[1];if(!c)return;const p=c.lastElementChild;if(p&&p.tagName==='P'&&p.classList.contains('note')&&!p.closest('.lx-more')){const d=document.createElement('details');d.className='lx-more';d.innerHTML='<summary>'+esc(T('عن هالفحص وحدوده','About this check and its limits'))+'</summary>';p.before(d);d.append(p)}});
 const pr=$('pres');if(pr){const p=pr.nextElementSibling;if(p&&p.tagName==='P'&&p.classList.contains('note')){const d=document.createElement('details');d.className='lx-more';d.innerHTML='<summary>'+esc(T('عن هالقسم','About this section'))+'</summary>';p.before(d);d.append(p)}}}

/* ---------- chrome text ---------- */
function chrome(){
 document.documentElement.dataset.lxlang=LANG;
 [top,vHome,vHub,vRes,wiz,toolHead,foot,nav,sheet,status].forEach(n=>{if(!n)return;n.dir=LANG==='en'?'ltr':'rtl';n.lang=LANG;n.classList.toggle('lx-en',LANG==='en')});
 $('lx-lang').textContent=LANG==='en'?'ع':'EN';$('lx-lang').setAttribute('aria-label',T('English','العربية'));
 $('lx-ts').setAttribute('aria-label',T('حجم الخط','Text size'));$('lx-ts').querySelector('.aa').textContent=T('أ+','A+');
 $('lx-set').querySelector('.lx-sr').textContent=T('الإعدادات','Settings');
 $('lx-back').querySelector('.lx-sr').textContent=T('رجوع','Back');
 nav.innerHTML='<div class="in">'+[['#/','home',T('الرئيسية','Home'),'home'],['#/check','scan',T('فحصي','My check'),'check'],['#/health','health',T('صحتي','My health'),'health'],['#/explore','explore',T('اكتشف','Explore'),'explore']].map(([h,i,l,k])=>'<a href="'+h+'" data-nav="'+k+'">'+ic(i)+'<span>'+esc(l)+'</span></a>').join('')+'</div>';
 const tf=$('lx-toolfoot');if(tf){tf.innerHTML=seal();tf.dir=LANG==='en'?'ltr':'rtl';tf.classList.toggle('lx-en',LANG==='en')}
 markNav()}
function markNav(){const r=ROUTE||{};let k='home';if(r.v==='hub')k=r.a;else if(r.v==='tool')k=HUBOF[r.a]||'health';else if(r.v==='res')k='health';else if(r.v==='wiz')k='check';
 nav.querySelectorAll('a').forEach(a=>{if(a.dataset.nav===k)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
function setLang(l){LANG=l;LS.set('bc_lx_lang',l);try{localStorage.setItem('bc_os_lang',l)}catch(e){}chrome();render(true);if(!sheet.hidden)fillSheet()}
function setTS(v){LS.set('bc_lx_ts',v);document.documentElement.dataset.lxts=v;if(!sheet.hidden)fillSheet()}

/* ---------- routing ---------- */
function parse(){const h=(location.hash||'').replace(/^#\/?/,'');const p=h.split('/').filter(Boolean);
 if(!p.length)return{v:'home'};if(p[0]==='check'||p[0]==='health'||p[0]==='explore')return{v:'hub',a:p[0]};
 if(p[0]==='res')return{v:'res'};if(p[0]==='go'&&W[p[1]])return{v:'wiz',a:p[1]};if(p[0]==='t'&&p[1])return{v:'tool',a:p[1],x:p[2]};return{v:'home'}}
function go(h){if(location.hash===h){render();return}NAVS++;location.hash=h}
function goBack(){const r=ROUTE||{};if(NAVS>0&&history.length>1){NAVS--;history.back();return}
 if(r.v==='wiz'){const i=STEPS.indexOf(r.a);go(i>0?'#/go/'+STEPS[i-1]:'#/');return}
 if(r.v==='tool'){go('#/'+(HUBOF[r.a]||'health'));return}if(r.v==='res'){go('#/health');return}go('#/')}
function render(keep){const r=parse();const prev=ROUTE;ROUTE=r;const bd=document.body;
 ['lx-v-home','lx-v-hub','lx-v-res','lx-v-tool','lx-v-wiz','lx-w-cap','lx-nomain'].forEach(c=>bd.classList.remove(c));bd.classList.add('lx-v-'+r.v);
 vHome.hidden=r.v!=='home';vHub.hidden=r.v!=='hub';vRes.hidden=r.v!=='res';toolHead.hidden=r.v!=='tool';wiz.hidden=r.v!=='wiz';foot.hidden=r.v!=='wiz';
 $('lx-back').hidden=r.v==='home';
 if(r.v!=='tool'&&r.v!=='wiz')stopRunning();
 if(r.v==='home')renderHome();else if(r.v==='hub')renderHub(r.a);else if(r.v==='res')renderRes();
 else if(r.v==='tool'){if(!openTab(r.a)&&r.a!=='hos'){go('#/');return}renderToolHead(r.a);if(r.x){setTimeout(()=>{const e=$(r.x);if(e)e.scrollIntoView({behavior:RM.matches?'auto':'smooth',block:'start'})},120)}}
 else if(r.v==='wiz')renderWiz(r.a);
 markNav();statusMirror();
 if(!keep&&!(r.v==='tool'&&r.x)&&!(prev&&prev.v===r.v&&prev.a===r.a))scrollTo({top:0,behavior:'auto'})}
addEventListener('hashchange',()=>render());

/* ---------- home ---------- */
function greet(){const h=new Date().getHours();return h<12?T('صباح الخير','Good morning'):T('مساء الخير','Good evening')}
function figPanel(o){o=o||{};const lit=litPts();let h='<div class="lx-fig">'+fig({leads:true,lit,intro:o.intro,on:o.on,crop:1})+'';
 for(const k in SLOT){const [side,y]=SLOT[k];h+='<button type="button" class="lx-pt '+side+'" data-pt="'+k+'" style="top:'+((y-80)/260*100).toFixed(2)+'%">'+(side==='l'?'<span>'+esc(T(PTNAME[k][0],PTNAME[k][1]))+'</span><i></i>':'<i></i><span>'+esc(T(PTNAME[k][0],PTNAME[k][1]))+'</span>')+'</button>'}
 return h+'</div>'}
function renderHome(){
 const seen=LS.get('bc_lx_seen',0);const intro=!seen&&!RM.matches;
 const prog=LS.get('bc_lx_prog',null);
 let resume='';if(prog&&prog.s&&prog.s!=='res'&&prog.s!=='goal'&&W[prog.s])resume='<button class="lx-resume" type="button" data-go="#/go/'+prog.s+'">'+ic('clock')+'<span style="flex:1"><b>'+esc(T('كمّل من وين وقفت','Continue where you left off'))+'</b><span>'+esc(T('الخطوة ','Step ')+num(W[prog.s].n)+T(' من ٥ · ',' of 5 · ')+T(W[prog.s].ti[0],W[prog.s].ti[1]))+'</span></span>'+ic('chev','flip')+'</button>';
 else if(prog&&prog.s==='res'&&Object.keys(doneMap()).length)resume='<button class="lx-resume" type="button" data-go="#/res">'+ic('health')+'<span style="flex:1"><b>'+esc(T('شوف عافيتك اليوم','See your wellness today'))+'</b><span>'+esc(T('ملاحظاتك وخطوتك الجاية','Your notes and next step'))+'</span></span>'+ic('chev','flip')+'</button>';
 vHome.innerHTML=
 '<div class="lx-label" role="region" aria-labelledby="lx-h">'+
  '<div class="lx-band"><span>Remedy</span><span>Body Check</span></div>'+
  figPanel({intro})+
  '<div class="lx-labtext"><p class="lx-kick">'+esc(T('من كل الجهات','Every angle.'))+'</p>'+
  '<h1 class="lx-h1" id="lx-h">'+(LANG==='en'?'One <em>calm</em> check.':'نفحصك كامل، <em>بهدوء</em>.')+'</h1>'+
  '<p>'+esc(greet())+T('، خذ لحظة لنفسك. نقرأ لسانك ووجهك وقوامك ونبضك على جوالك، وبعدها خطوة وحدة واضحة.',' — take a moment for yourself. We read your tongue, face, posture and pulse on your phone, then give you one clear next step.')+'</p></div>'+
  '<div class="lx-band b"><span>Dr. Qasem Al Sawad</span><span>Remedy Wellness</span></div>'+
 '</div>'+
 '<div class="lx-home-cta"><button class="lx-btn" type="button" data-go="#/go/goal">'+esc(T('ابدأ فحصي المجاني','Start my free check'))+'</button>'+
 '<p class="lx-meta">'+esc(T('حوالي ٤ دقايق · صورك تبقى على جوالك','About 4 minutes · your photos stay on your phone'))+'</p>'+resume+
 '<p class="lx-orlabel">'+esc(T('أو اختر هدفك','or choose a goal'))+'</p><div class="lx-chips" role="group">'+GOALS.filter(g=>g[0]!=='move'&&g[0]!=='general').map(g=>'<button class="lx-chip" type="button" data-goal="'+g[0]+'">'+esc(T(g[1],g[2]))+'</button>').join('')+'</div></div>'+
 '<ol class="lx-steps">'+[['01',T('صوّر','Photograph'),T('صور قريبة للسان والوجه والقوام، بضوء النهار.','Close daylight photos of your tongue, face and posture.')],['02',T('نقرأ لك بهدوء','We read, calmly'),T('نماذج ذكية تشتغل على جوالك، والصور ما تطلع منه.','Smart models run on your phone; photos never leave it.')],['03',T('خطوتك الجاية','Your next step'),T('ملاحظات هادية، وخطوة عملية وحدة تبدأ فيها.','Calm notes, and one practical step to begin with.')]].map(s=>'<li class="lx-step"><span class="n">'+s[0]+'</span><b>'+esc(s[1])+'</b><span>'+esc(s[2])+'</span></li>').join('')+'</ol>'+
 '<div class="lx-homegrid"><ul class="lx-trust"><li>'+ic('lock')+esc(T('كل شي يتحلل على جوالك، بدون حساب','Everything is analysed on your phone, no account'))+'</li><li>'+ic('globe')+esc(T('عربي و English','Arabic and English'))+'</li><li>'+ic('doctor')+esc(T('مراجعة الدكتور اختيارية، وقت ما تحب','Doctor review is optional, whenever you like'))+'</li></ul>'+
 '<div><div class="lx-links"><button class="lx-link" type="button" data-go="#/health">'+esc(T('صحتي','My health'))+'</button><button class="lx-link" type="button" data-go="#/explore">'+esc(T('اكتشف الطقوس والأدوات','Explore rituals and tools'))+'</button></div>'+
 '<div class="lx-circle"><b>Remedy Circle</b><span>'+esc(T('متابعة شهرية مع الدكتور، قريباً.','Monthly follow-up with the doctor, soon.'))+'</span><button class="lx-link" type="button" data-circle="1">'+esc(T('كن من أول المنضمين','Be on the list'))+'</button></div></div></div>'+
 '<div class="lx-disc"><span>'+esc(T('إرشاد للعافية، ما يغني عن الطبيب أو الطوارئ.','Wellness guidance only; it does not replace a doctor or emergency care.'))+'</span> <details id="lx-discd"><summary>'+esc(T('اعرف أكثر','Learn more'))+'</summary></details></div>'+
 seal()+'<p class="lx-sign">Dr. Qasem Al Sawad · Remedy Wellness</p>';
 const dc=$('lx-disc-card'),dd=$('lx-discd');if(dc&&dd){dd.append(dc);const dn=$('devnote');if(dn){dn.classList.add('note');dd.append(dn)}}
 if(intro)setTimeout(()=>LS.set('bc_lx_seen',1),3800)}

/* ---------- hubs ---------- */
const row=(h,icon,ti,sub,extra)=>'<button class="lx-row'+(extra&&extra.feat?' feat':'')+'" type="button" '+h+'><span class="ico">'+ic(icon)+'</span><span><b>'+esc(ti)+(extra&&extra.done?'<i class="lx-done" aria-label="'+esc(T('تم','done'))+'"></i>':'')+'</b><span>'+esc(sub)+'</span></span>'+ic('chev','flip chev')+'</button>';
const sub=t=>LANG==='en'?TT_EN_SUB[t]:TT[t][3];
function renderHub(a){const d=doneMap();let h='';
 if(a==='check'){const prog=LS.get('bc_lx_prog',null);const cont=prog&&prog.s&&W[prog.s]&&prog.s!=='goal';
  h='<div class="lx-hubhead"><p class="lx-kick">'+esc(T('فحصي','My check'))+'</p><h1 class="lx-h1">'+esc(T('خمس خطوات هادية','Five calm steps'))+'</h1><p class="lx-lead">'+esc(T('فحص كامل يرشدك خطوة بخطوة، أو افحص جزء وحده وقت ما تحب.','A full check that guides you step by step, or check one part whenever you like.'))+'</p></div>'+
  '<div class="lx-rows">'+row('data-go="#/go/'+(cont?prog.s:'goal')+'"','scan',cont?T('كمّل فحصك','Continue your check'):T('ابدأ الفحص الكامل','Start the full check'),cont?T('الخطوة ','Step ')+num(W[prog.s].n)+T(' من ٥',' of 5'):T('حوالي ٤ دقايق','About 4 minutes'),{feat:1})+'</div>'+
  '<p class="lx-sect">'+esc(T('افحص جزء وحده','Check one part'))+'</p><div class="lx-rows">'+['tongue','eye','face','posture','vitals','pain'].map(t=>row('data-go="#/t/'+t+'"',TT[t][2],T(TT[t][0],TT[t][1]),sub(t),{done:d[t]})).join('')+'</div>'}
 else if(a==='health'){h='<div class="lx-hubhead"><p class="lx-kick">'+esc(T('صحتي','My health'))+'</p><h1 class="lx-h1">'+esc(T('كل نتايجك في مكان واحد','All your results, in one place'))+'</h1><p class="lx-lead">'+esc(T('محفوظة على جوالك بس، وتقدر تمسحها وقت ما تبي.','Saved only on your phone, and yours to erase any time.'))+'</p></div>'+
  '<div class="lx-rows">'+row('data-go="#/res"','health',T('عافيتك اليوم','Your wellness today'),T('ثلاث ملاحظات وخطوة وحدة','Three notes and one step'),{feat:1})+row('data-go="#/t/hos"','map',T(TT.hos[0],TT.hos[1]),sub('hos'))+row('data-go="#/t/labs"','labs',T(TT.labs[0],TT.labs[1]),sub('labs'),{done:d.labs})+'</div>'+
  '<p class="lx-sect">'+esc(T('برنامجك','Your programme'))+'</p><div class="lx-rows">'+row('data-go="#/t/plan"','plan',T(TT.plan[0],TT.plan[1]),sub('plan'))+row('data-go="#/t/reset"','reset',T(TT.reset[0],TT.reset[1]),sub('reset'))+row('data-go="#/t/whole"','whole',T(TT.whole[0],TT.whole[1]),sub('whole'))+row('data-go="#/t/whole/wvis"','clock',T('زياراتك السابقة','Your past visits'),T('اللي حفظته على هالجهاز','Saved on this device'))+row('data-go="#/t/ready"','ready',T(TT.ready[0],TT.ready[1]),sub('ready'))+'</div>'}
 else {h='<div class="lx-hubhead"><p class="lx-kick">'+esc(T('اكتشف','Explore'))+'</p><h1 class="lx-h1">'+esc(T('طقوس وأدوات','Rituals and tools'))+'</h1><p class="lx-lead">'+esc(T('من مدارس الطب القديمة، بلغة اليوم وبصدق عن الدليل.','From the old schools of medicine, in today’s language and honest about the evidence.'))+'</p></div>'+
  '<div class="lx-rows">'+row('data-go="#/t/mizaj"','mizaj',T(TT.mizaj[0],TT.mizaj[1]),sub('mizaj'),{feat:1})+row('data-go="#/t/emomap"','emo',T(TT.emomap[0],TT.emomap[1]),sub('emomap'))+row('data-go="#/t/pain/pcond"','layers',T('حالتك من ثلاث نظرات','Your condition, three views'),T('طبية وطبيعية وشعورية','Medical, natural and emotional'))+row('data-go="#/t/prod"','prod',T(TT.prod[0],TT.prod[1]),sub('prod'))+row('data-href="'+LEARN+'"','posture',T('برامج التمارين','Exercise programmes'),T('على drqba.com','On drqba.com'))+row('data-circle="1"','ring','Remedy Circle',T('كن من أول المنضمين، بدون دفع','Join the list, no payment'))+'</div>'}
 vHub.innerHTML=h+seal()}

/* ---------- tool header ---------- */
function renderToolHead(t){if(t==='hos')setTimeout(()=>{const b=document.querySelector('#hos [data-hoslang]');if(!b)return;const showsEn=/English/i.test(b.textContent);if((LANG==='en')===showsEn)b.click()},60);const m=TT[t];toolHead.innerHTML=m?'<h1>'+esc(T(m[0],m[1]))+'</h1><p>'+esc(sub(t))+'</p>':''}

/* ---------- guided check ---------- */
function progBar(n,sb,of){let h='<div class="lx-prog" aria-hidden="true">';for(let i=1;i<=5;i++){h+='<i class="'+(i<n?'on':i===n?(of?'part':'on'):'')+'"'+(i===n&&of?' style="--p:'+Math.round(sb/of*100)+'%"':'')+'></i>'}return h+'</div>'}
function companion(s){const m=W[s]||{};return fig({ring:true,lit:litPts(),on:m.pt&&m.pt[0],busy:BUSY&&m.pt&&m.pt[0]===BUSY?BUSY:null,label:T('رسمة الإنسان، والنقطة الحالية مضيئة','The figure, current point lit')})}
let BUSY=null,BUSY_K=null,BUSY_REF=null,BUSY_T=0;
function renderWiz(s){CUR_STEP=s;const m=W[s];const bd=document.body;LS.set('bc_lx_prog',{s,t:Date.now()});
 if(s==='goal'){bd.classList.add('lx-nomain');const g=LS.get('bc_lx_goal','');
  wiz.innerHTML=progBar(1)+'<p class="lx-stepno">'+esc(T('الخطوة ١ من ٥','Step 1 of 5'))+'</p><h1 class="lx-h2">'+esc(T('وش تحب تحسّن اليوم؟','What would you like to improve today?'))+'</h1><p class="lx-lead" style="margin:0">'+esc(T('نرتّب ملاحظاتك على حسب هدفك. تقدر تغيّره بعدين.','We’ll order your notes around your goal. You can change it later.'))+'</p>'+
  '<div class="lx-goals" role="radiogroup" aria-label="'+esc(T('هدفك','Your goal'))+'">'+GOALS.map(o=>'<button type="button" class="lx-opt" role="radio" aria-checked="'+(g===o[0])+'" data-setgoal="'+o[0]+'"><span class="ico">'+ic(o[3])+'</span>'+esc(T(o[1],o[2]))+'<span class="dot"></span></button>').join('')+'</div>'+
  '<div class="lx-safety">'+ic('alert')+'<span>'+esc(T('قبل نبدأ: إذا عندك ألم صدر أو ضيق نفس، أو اصفرار جديد في العين أو الجلد، أو أي عرض شديد أو مفاجئ، كلّم الطوارئ أو طبيبك الحين.','Before we start: if you have chest pain or shortness of breath, new yellowing of the eyes or skin, or any severe or sudden symptom, call emergency services or your doctor now.'))+'</span></div>';
  footer(s);return}
 openTab(s);if(m.cap)bd.classList.add('lx-w-cap');
 const done=stepDone(s);
 const nq=m.k&&B()[m.k]===null;let capH='';if(m.cap)capH=(nq?'<p class="lx-safety" style="margin:0 0 12px">'+ic('camera')+'<span>'+esc(T('الإضاءة تحتاج تعديل بسيط، خلّنا نعيد الصورة.','The light needs a small adjustment — let’s retake the photo.'))+'</span></p>':'')+(done?'<div class="lx-cap"><button class="lx-link" type="button" data-cap="'+m.cap+'" data-cam="'+m.cam+'">'+ic('camera')+esc(T('أعد الصورة','Retake the photo'))+'</button></div>':'<div class="lx-cap"><button class="lx-btn" type="button" data-cap="'+m.cap+'" data-cam="'+m.cam+'">'+ic('camera')+esc(T(m.btn[0],m.btn[1]))+'</button><button class="lx-link" type="button" data-cap="'+m.cap+'">'+ic('image')+esc(T('أو اختر صورة من جوالك','or choose a photo from your phone'))+'</button></div>');
 const n=m.n;wiz.innerHTML=progBar(n,m.sub,m.of)+'<p class="lx-stepno">'+esc(T('الخطوة '+num(n)+' من ٥'+(n>1?'، أمورك تمام.':''),'Step '+n+' of 5'+(n>1?' — you’re doing well.':'')))+'</p>'+
  '<h1 class="lx-h2">'+esc(T(m.ti[0],m.ti[1]))+(m.opt?' <span class="lx-small">'+esc(T('(اختياري)','(optional)'))+'</span>':'')+'</h1>'+
  '<div class="lx-wizgrid"><div class="ill">'+companion(s)+'</div><p>'+esc(T(m.ins[0],m.ins[1]))+'</p></div>'+capH;
 footer(s)}
function footer(s){const i=STEPS.indexOf(s),m=W[s];const done=s==='goal'||stepDone(s);const last=s==='pain';
 const showNext=s==='goal'||done||!m.cap||last;
 foot.innerHTML='<div class="in"><button class="lx-link" type="button" data-wback="1">'+ic('back','flip')+esc(T('رجوع','Back'))+'</button>'+
  (s!=='goal'&&!done?'<button class="lx-link" type="button" data-wnext="skip">'+esc(T('تخطي الحين','Skip for now'))+'</button>':'')+
  (showNext?'<button class="lx-btn" type="button" data-wnext="next">'+esc(s==='goal'?T('يلا نبدأ','Let’s begin'):last?T('شوف نتيجتي','See my results'):T('التالي','Next'))+'</button>':'<span style="flex:1"></span>')+'</div>'}
function wizNext(){const s=CUR_STEP;const i=STEPS.indexOf(s);
 if(s==='pain'){const b=B();if(!b.pain&&document.querySelector('#pain .cg .pchip.on,#psell>*,#prf input:checked')){const g=$('pgo');if(g)g.click()}LS.set('bc_lx_prog',{s:'res',t:Date.now()});go('#/res');return}
 go('#/go/'+STEPS[i+1])}
function cap(id,camOn){const i=$(id);if(!i)return;if(camOn&&camOn!=='undefined')i.setAttribute('capture',camOn);else i.removeAttribute('capture');i.click();setTimeout(()=>i.removeAttribute('capture'),1500)}

/* analysing state + step-complete moment */
const CAPS={tf:'tongue',ef:'eye',ff:'face',pf:'posture',ps:'posture'};
addEventListener('change',e=>{const t=e.target;if(!t||!CAPS[t.id]||!t.files||!t.files.length)return;const s=CAPS[t.id];const m=W[s];BUSY=m.pt[0];BUSY_K=m.k;BUSY_REF=B()[m.k];BUSY_T=Date.now();
 const sec=$(s);const v=sec&&sec.querySelector('.view');if(v&&!RM.matches){v.style.position='relative';const old=v.querySelector('.lx-scan');if(old)old.remove();const sc=document.createElement('div');sc.className='lx-scan';v.append(sc);setTimeout(()=>sc.remove(),2400)}
 if(ROUTE&&ROUTE.v==='wiz'&&CUR_STEP===s){const il=wiz.querySelector('.ill');if(il)il.innerHTML=companion(s)}
 statusMirror()},true);
let DONE_PREV=null,LASTNQ=false;
function watchDone(){const d=doneMap();
 if(BUSY_K){const v=B()[BUSY_K];if(v!==BUSY_REF||Date.now()-BUSY_T>30000){BUSY=null;BUSY_K=null;if(ROUTE&&ROUTE.v==='wiz'&&CUR_STEP!=='goal'){const il=wiz.querySelector('.ill');if(il)il.innerHTML=companion(CUR_STEP)}statusMirror()}}if(DONE_PREV){for(const k in d){if(!DONE_PREV[k]){BUSY=null;celebrate(k)}}}
 if(DONE_PREV&&ROUTE&&ROUTE.v==='wiz'&&CUR_STEP!=='goal'){const was=!!DONE_PREV[CUR_STEP],now=!!d[CUR_STEP];const k=W[CUR_STEP]&&W[CUR_STEP].k;const nq=k?B()[k]===null:false;if(was!==now||nq!==LASTNQ){LASTNQ=nq;renderWiz(CUR_STEP)}}
 DONE_PREV=d;LS.set('bc_lx_done',d)}
function celebrate(k){try{navigator.vibrate&&navigator.vibrate(10)}catch(e){}
 const pt={tongue:'tongue',eye:'eye',face:'face',posture:'posture',vitals:'pulse',pain:'pain',labs:'labs'}[k];
 setTimeout(()=>{document.querySelectorAll('.lxv .pt[data-pt="'+pt+'"]').forEach(g=>{g.classList.add('done','pop');setTimeout(()=>g.classList.remove('pop'),1300)})},60);
 statusMirror()}

/* model download line, in patient words */
function statusMirror(){const l=$('load');const r=ROUTE||{};let t='';
 if(BUSY&&(r.v==='wiz'||r.v==='tool'))t=T('نقرأ لك بهدوء…','Reading, calmly…');
 if(l&&(r.v==='wiz'||r.v==='tool')){const s=l.textContent||'';if(/تنزيل/.test(s)){const m=s.match(/(\d+)\s*٪/);t=T('نجهّز الفحص على جوالك، مرة وحدة بس','Preparing the check on your phone, one time only')+(m?' · '+num(m[1])+(LANG==='ar'?'٪':'%'):'')}else if(/ما قدرنا|خطأ|error/i.test(s))t=s}
 status.innerHTML=t?'<i></i><span>'+esc(t)+'</span>':''}

/* ---------- results ---------- */
const SRC={tongue:{c:'tr',t:['لسانك','Your tongue'],p:'ai',tab:'tongue',ic:'tongue'},face:{c:'fr',t:['وجهك','Your face'],p:'ai',tab:'face',ic:'face'},posture:{c:'pr',t:['وقفتك','Your posture'],p:'ai',tab:'posture',ic:'posture'},vitals:{c:'vres',t:['نبضك وتنفسك','Pulse & breathing'],p:'ai',tab:'vitals',ic:'pulse'},pain:{c:'pres',t:['ألمك ومشاعرك','Pain & feelings'],p:'u',tab:'pain',ic:'feel'},eye:{c:'er',t:['عينك','Your eye'],p:'ai',tab:'eye',ic:'eye'}};
const prov=k=>{try{return window.__prov?window.__prov(k,LANG):''}catch(e){return ''}};
const pickItem=c=>c?[...c.querySelectorAll(':scope>.item')].find(it=>{const b=it.querySelector('b');if(!b||it.classList.contains('sh_hold'))return false;const bt=b.textContent.trim();if(it.classList.contains('flag')&&!/^المزاج/.test(bt))return false;return !/جاري|للطبيب فقط|اضغط «|ابدأ القياس/.test(it.textContent)&&!/^(جاوب|اضغط|ارفع|صوّر|اختار|سوّ|قبل)/.test(bt)}):null;
function limitsOf(tab){const s=$(tab);const n=s&&s.querySelector('.lx-more .note');return n?n.textContent.trim():''}
function obsFor(k,D){const b=B();
 if(k==='labs'){if(!(D&&D.labs&&D.labs.ok))return null;const n=(D.labs.rows||[]).length;return{k,ic:'labs',title:T('تحاليلك المؤكدة','Your confirmed labs'),line:T('أكّدت '+num(n)+' رقم من تحاليلك. كل رقم له قراءة طبية وطبيعية وشعورية.','You confirmed '+n+' lab values. Each one has a medical, natural and emotional reading.'),why:prov('lab'),tab:'labs',kick:T('تحاليلك','Your labs')}}
 if(k==='mizaj'){const mz=D&&D.mz;if(!mz||!mz.id)return null;const nm=String(mz.id).replace(/^مزاجك:\s*/,'');return{k,ic:'mizaj',title:nm,line:T('هذا مزاجك في الطب العربي والمدارس القديمة. انعكاس تراثي، مو قياس طبي.','Your mizaj in the classical traditions — a traditional reflection, not a medical measurement.'),why:prov('tr'),tab:'mizaj',kick:T('مزاجك','Your mizaj')}}
 const S=SRC[k];if(!S)return null;if(b[k]===undefined||(k==='posture'&&!Array.isArray(b.posture)))return null;
 if(b[k]===null)return{k,ic:S.ic,title:T('ما نقدر نحكم من هالصورة','We can’t judge from this one'),line:T('الإضاءة تحتاج تعديل بسيط، خلّنا نعيد الصورة.','The light needs a small adjustment — let’s retake it.'),why:prov('nq'),tab:S.tab,retake:1,kick:T(S.t[0],S.t[1])};
 const it=pickItem($(S.c));if(!it)return null;let bt=it.querySelector('b').textContent.trim();const full=it.textContent.trim();let rest=full.slice(full.indexOf(bt)+bt.length).trim();
 if(/^[0-9٠-٩]+\s*[.)]/.test(bt))bt=T('ملاحظات '+S.t[0],'Notes on '+S.t[1].toLowerCase().replace(/^your /,'your '));
 return{k,ic:S.ic,title:bt,line:rest,why:prov(S.p),clone:it.innerHTML,lim:limitsOf(S.tab),tab:S.tab,kick:T(S.t[0],S.t[1])}}
function collectFlags(){const out=[],seen=new Set();
 ['tr','er','pr','fr','vres','pres'].forEach(id=>{const c=$(id);if(!c)return;c.querySelectorAll('.item.flag').forEach(it=>{if(it.classList.contains('sh_hold'))return;const bt=(it.querySelector('b')||{}).textContent||'';if(!/اتصل بالإسعاف|راجع الطبيب أو الطوارئ|طبيب عيون|ما نقترح تمارين/.test(bt))return;const key=it.textContent.trim().slice(0,90);if(!seen.has(key)){seen.add(key);out.push(it.innerHTML)}})});
 document.querySelectorAll('#labs .lbred').forEach(it=>{const key=it.textContent.trim().slice(0,90);if(!seen.has(key)){seen.add(key);out.push(it.innerHTML)}});return out}
function dateLine(){try{return new Intl.DateTimeFormat(LANG==='ar'?'ar-u-nu-arab-ca-gregory':'en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date())}catch(e){return new Date().toDateString()}}
function renderRes(){try{window.__whole&&window.__whole.run()}catch(e){}
 const D=hosD();let A=[];try{A=window.__hosTest&&D?(window.__hosTest.actions?window.__hosTest.actions(D):[]):[]}catch(e){A=[]}
 const goal=LS.get('bc_lx_goal','general')||'general';const order=ORDER[goal]||ORDER.general;
 const obs=[];for(const k of order){if(obs.length>=3)break;const o=obsFor(k,D);if(o)obs.push(o)}
 const flags=collectFlags();const lit=litPts();
 let h='<p class="lx-date">'+esc(dateLine())+'</p><h1 class="lx-h1">'+esc(T('عافيتك اليوم','Your wellness today'))+'</h1>';
 if(!obs.length&&!flags.length){vRes.innerHTML=h+'<div class="lx-empty"><div class="ill">'+fig({ring:true,lit})+'</div><p class="lx-lead" style="margin:0 auto 18px">'+esc(T('ما فيه شي هنا للحين. ضيفه وقت ما تكون جاهز.','Nothing here yet. Add it whenever you’re ready.'))+'</p><button class="lx-btn" type="button" data-go="#/go/goal">'+esc(T('ابدأ فحصي المجاني','Start my free check'))+'</button><p class="lx-meta">'+esc(T('النتايج تبقى لين تسكّر الصفحة، وملخصك ينحفظ في «خريطتي الصحية».','Results stay until you close the page; your summary is kept in “My health map”.'))+'</p></div>'+seal();return}
 h+='<p class="lx-lead" style="margin-bottom:6px">'+esc(T('هذا اللي لاحظناه اليوم، وخطوتك الجاية بهدوء.','Here’s what stood out today, and your next gentle step.'))+'</p>'+(window.__autoBadge?window.__autoBadge(LANG):'');
 h+='<div class="lx-label" style="padding:26px 0 16px;margin-top:16px"><div class="lx-band"><span>Remedy</span><span>Body Check</span></div><div class="lx-fig" style="max-width:440px">'+fig({leads:false,lit,crop:1})+'</div><p class="lx-litcap">'+esc(T('اكتملت '+num(Object.keys(lit).length)+' من ٨ نقاط','You completed '+Object.keys(lit).length+' of 8 points'))+'</p></div>';
 if(flags.length)h+='<div class="lx-alert" role="alert"><h3>'+ic('alert')+esc(T('قبل أي شي','Before anything else'))+'</h3>'+flags.slice(0,4).map(f=>'<div class="item flag">'+f+'</div>').join('')+'</div>';
 h+='<div class="lx-obs">'+obs.map((o,i)=>'<article class="lx-ob" style="--i:'+i+'"><p class="k">'+ic(o.ic)+esc(o.kick)+'</p><h3>'+esc(o.title)+'</h3>'+(o.line?'<p>'+esc(o.line)+'</p>':'')+
  '<details><summary>'+esc(T('ليش أشوف هذا؟','Why am I seeing this?'))+'</summary><div class="why"><div>'+o.why+'</div>'+(o.clone?'<div class="item">'+o.clone+'</div>':'')+(o.lim?'<div>'+esc(o.lim)+'</div>':'')+
  '<div><button class="lx-link" type="button" data-go="#/t/'+o.tab+'">'+esc(o.retake?T('أعد الصورة','Retake the photo'):T('افتح التفاصيل','Open the details'))+'</button></div></div></details></article>').join('')+'</div>';
 const a=A&&A[0];if(a){let bt='';if(a.btn){if(a.btn.h)bt='<a class="lx-link" href="'+esc(a.btn.h)+'" target="_blank" rel="noopener">'+esc(T(a.btn.ar,a.btn.en))+'</a>';else if(a.btn.go)bt='<button class="lx-link" type="button" data-go="#/t/'+esc(a.btn.go)+'">'+esc(T(a.btn.ar,a.btn.en))+'</button>'}
  h+='<div class="lx-next"><span class="lx-eyebrow">'+esc(T('خطوتك الجاية','Your next step'))+'</span><h3>'+esc(T(a.ar,a.en))+'</h3><button class="lx-btn" type="button" data-go="#/t/hos">'+esc(T('شوف خطتي','See my plan'))+'</button>'+(bt?'<div style="text-align:center;margin-top:6px">'+bt+'</div>':'')+'</div>'}
 else h+='<button class="lx-btn" type="button" data-go="#/t/hos" style="margin:18px 0">'+esc(T('شوف خطتي','See my plan'))+'</button>';
 h+=seal({draw:!RM.matches});
 // details
 const rows=['tongue','eye','face','posture','vitals','pain'].filter(t=>doneMap()[t]).map(t=>row('data-go="#/t/'+t+'"',TT[t][2],T(TT[t][0],TT[t][1]),sub(t),{done:1})).join('');
 const wres=$('wres');const pats=wres?[...wres.querySelectorAll(':scope>.item')].filter(it=>it.querySelector('b')):[];
 let labsTxt='';try{labsTxt=window.__labsSummary?window.__labsSummary():''}catch(e){}
 h+='<div class="lx-accs"><details class="lx-acc"><summary>'+esc(T('كل التفاصيل','All the details'))+'</summary><div class="body">'+(rows||'<p class="lx-small">'+esc(T('ما فيه شي هنا للحين. ضيفه وقت ما تكون جاهز.','Nothing here yet. Add it whenever you’re ready.'))+'</p>')+'</div></details>'+
  '<details class="lx-acc"><summary>'+esc(T('النظرة التراثية','The traditional view'))+'</summary><div class="body">'+(pats.length?pats.slice(0,4).map(p=>'<div class="item">'+p.innerHTML+'</div>').join(''):'<p class="lx-small">'+esc(T('تطلع هنا الأنماط اللي يتفق عليها مصدرين أو أكثر.','Patterns that two or more sources agree on appear here.'))+'</p>')+row('data-go="#/t/whole"','whole',T(TT.whole[0],TT.whole[1]),sub('whole'))+row('data-go="#/t/mizaj"','mizaj',T(TT.mizaj[0],TT.mizaj[1]),sub('mizaj'))+'</div></details>'+
  '<details class="lx-acc"><summary>'+esc(T('تحاليلك','Your labs'))+'</summary><div class="body">'+(labsTxt?'<p class="lx-small" style="white-space:pre-line">'+esc(labsTxt.trim())+'</p>':'<p class="lx-small">'+esc(T('اختياري: ارفع تحاليلك عشان يصير تقريرك أشمل.','Optional: add your labs to make your report fuller.'))+'</p>')+row('data-go="#/t/labs"','labs',T(TT.labs[0],TT.labs[1]),sub('labs'))+'</div></details></div>';
 h+='<div class="lx-acts"><button class="lx-link" type="button" data-act="print">'+ic('print')+esc(T('احفظ أو اطبع','Save or print'))+'</button><button class="lx-link" type="button" data-act="share">'+ic('share')+esc(T('بطاقة للمشاركة','Share card'))+'</button><a class="lx-link" href="'+JANE+'" target="_blank" rel="noopener">'+ic('doctor')+esc(T('احجز مع الدكتور','Book with the doctor'))+'</a><button class="lx-link" type="button" data-circle="1">'+ic('ring')+'Remedy Circle</button></div>'+
  '<p class="lx-meta" style="text-align:start">'+esc(T('إرشاد للعافية، ما يغني عن الطبيب أو الطوارئ.','Wellness guidance only; it does not replace a doctor or emergency care.'))+'</p><p class="lx-meta" id="lx-shareout" role="status"></p>';
 vRes.innerHTML=ptab(h);LS.set('bc_lx_prog',{s:'res',t:Date.now()})}

/* ---------- share card: the emblem as a premium label (never lab values) ---------- */
async function shareCard(){const out=$('lx-shareout');const W0=1080,H0=1350;const c=document.createElement('canvas');c.width=W0;c.height=H0;const x=c.getContext('2d');
 const g=x.createRadialGradient(W0/2,H0*.34,40,W0/2,H0*.42,H0*.85);g.addColorStop(0,'#2B4B43');g.addColorStop(.45,'#24403A');g.addColorStop(1,'#18302B');x.fillStyle=g;x.fillRect(0,0,W0,H0);
 x.globalAlpha=.035;x.strokeStyle='#fff';for(let i=-H0;i<W0;i+=9){x.beginPath();x.moveTo(i,0);x.lineTo(i+H0,H0);x.stroke()}x.globalAlpha=1;
 const band=y=>{const lg=x.createLinearGradient(70,0,W0-70,0);[['#8d8f8c',0],['#d8d6cf',.18],['#B0925F',.38],['#efe3c4',.5],['#B0925F',.62],['#d8d6cf',.82],['#8d8f8c',1]].forEach(([cc,o])=>lg.addColorStop(o,cc));x.fillStyle=lg;x.fillRect(70,y,W0-140,3)};
 band(78);band(H0-96);
 try{await Promise.all(['600 64px "Noto Naskh Arabic"','500 30px "IBM Plex Sans Arabic"','italic 500 54px "Cormorant Garamond"','600 22px Manrope'].map(f=>document.fonts.load(f)))}catch(e){}
 x.fillStyle='#cfc5ad';x.font='600 22px Manrope';try{x.letterSpacing='10px'}catch(e){}x.textAlign='left';x.fillText('REMEDY',80,128);x.textAlign='right';x.fillText('BODY CHECK',W0-80,128);
 try{const ti=new Image();ti.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(treeSVG({c:'#E5CF9F'}));await ti.decode();x.globalAlpha=.07;x.drawImage(ti,W0/2-560,120,1120,1120);x.globalAlpha=1}catch(e){x.globalAlpha=1}
 const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(fig({leads:false,lit:litPts()}));await img.decode();x.drawImage(img,W0/2-380,150,760,760);
 try{x.letterSpacing='0px'}catch(e){}x.textAlign='center';x.direction='rtl';
 const D=hosD();const mz=D&&D.mz&&D.mz.id?String(D.mz.id).replace(/^مزاجك:\s*/,''):'';const n=Object.keys(litPts()).length;
 x.fillStyle='#fff';x.font=LANG==='en'?'italic 500 64px "Cormorant Garamond"':'600 64px "Noto Naskh Arabic"';x.fillText(T('من كل الجهات','Every angle.'),W0/2,1000);
 x.fillStyle='#E5CF9F';x.font='500 34px "IBM Plex Sans Arabic"';x.fillText(mz?T('مزاجي: ','My mizaj: ')+mz:T('استكشفت '+num(n)+' من ٨ نقاط','I explored '+n+' of 8 points'),W0/2,1068);
 x.fillStyle='#d6ddd8';x.font='400 28px "IBM Plex Sans Arabic"';x.fillText(T('فحص هادي للعافية، على جوالي','A calm wellness check, on my phone'),W0/2,1122);
 x.direction='ltr';x.fillStyle='#cfc5ad';x.font='600 22px Manrope';try{x.letterSpacing='6px'}catch(e){}x.fillText('DRQBA.COM/CHECK',W0/2,H0-50);
 const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob){if(out)out.textContent=T('ما قدرنا نسوي البطاقة على هالمتصفح.','Could not make the card in this browser.');return}
 const file=new File([blob],'remedy-check.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'Remedy'});return}catch(e){}}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='remedy-check.png';document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);if(out)out.textContent=T('نزّلنا البطاقة على جهازك ✓','The card was saved to your device ✓')}

/* ---------- settings sheet ---------- */
let lastFocus=null;
function fillSheet(){const ts=LS.get('bc_lx_ts','100');
 sheet.innerHTML='<div class="grab"></div><div class="hd"><h2 id="lx-sh">'+esc(T('الإعدادات','Settings'))+'</h2><button class="lx-ib" type="button" data-close="1">'+ic('close')+'<span class="lx-sr">'+esc(T('إغلاق','Close'))+'</span></button></div>'+
 '<div class="lx-set"><b>'+esc(T('اللغة','Language'))+'</b><div class="lx-seg two"><button type="button" data-lang="ar" aria-pressed="'+(LANG==='ar')+'">عربي</button><button type="button" data-lang="en" aria-pressed="'+(LANG==='en')+'">English</button></div><p style="margin-top:8px">'+esc(T('بعض الأدوات الداخلية بالعربي بس.','Some inner tools are in Arabic only.'))+'</p></div>'+
 '<div class="lx-set"><b>'+esc(T('حجم الخط','Text size'))+'</b><div class="lx-seg">'+[['100','أ'],['115','أ+'],['130','أ++']].map(([v,l])=>'<button type="button" data-ts="'+v+'" aria-pressed="'+(ts===v)+'" style="font-size:'+(v==='100'?15:v==='115'?17:19)+'px">'+l+'</button>').join('')+'</div></div>'+
 '<div class="lx-set"><b>'+esc(T('خصوصيتك','Your privacy'))+'</b><p>'+esc(T('الصور والنتايج تتحلل وتنحفظ على هالجهاز بس. ما فيه حساب، وما يطلع شي إلا إذا أنت ضغطت إرسال أو مشاركة.','Photos and results are analysed and saved on this device only. No account, and nothing leaves unless you press send or share.'))+'</p></div>'+
 '<div class="lx-set"><b>'+esc(T('بياناتك','Your data'))+'</b><div><button class="lx-link" type="button" data-act="export">'+ic('download')+esc(T('نزّل نسخة من بياناتك','Download a copy of your data'))+'</button></div><div id="lx-del"><button class="lx-link lx-danger" type="button" data-act="delask">'+ic('trash')+esc(T('امسح كل بياناتي','Erase all my data'))+'</button></div></div>'+
 '<div class="lx-set" id="lx-clinic"></div>'+
 '<p class="lx-sign" style="margin-top:10px">Remedy Wellness · Milpitas, California</p>';
 sheet.setAttribute('aria-labelledby','lx-sh');
 const dm=$('docmrow');const cl=$('lx-clinic');if(dm&&!dm.hidden&&cl){cl.innerHTML='<b>'+esc(T('العيادة','Clinic'))+'</b>';cl.append(dm)}else if(cl)cl.remove()}
function openSheet(){lastFocus=document.activeElement;fillSheet();scrim.hidden=false;sheet.hidden=false;requestAnimationFrame(()=>{scrim.classList.add('on');sheet.classList.add('on');const b=sheet.querySelector('[data-close]');b&&b.focus()})}
function closeSheet(){const dm=$('docmrow');if(dm&&sheet.contains(dm)){const h=document.querySelector('header.hero .in');h&&h.append(dm)}scrim.classList.remove('on');sheet.classList.remove('on');setTimeout(()=>{scrim.hidden=true;sheet.hidden=true},RM.matches?0:280);lastFocus&&lastFocus.focus&&lastFocus.focus()}
function hosAct(v){try{window.__hosTest&&window.__hosTest.render&&window.__hosTest.render()}catch(e){}const b=document.querySelector('#hos [data-hosv="'+v+'"]');if(b){b.click();return true}return false}

/* ---------- one delegated click handler ---------- */
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-go],[data-goal],[data-setgoal],[data-pt],[data-cap],[data-wnext],[data-wback],[data-act],[data-circle],[data-href],[data-close],[data-lang],[data-ts]');if(!t)return;
 if(!(t.closest('.lx-view,.lx-top,#lx-wiz,.lx-foot,.lx-nav,.lx-sheet,.lx-toolhead')))return;
 if(t.dataset.go){e.preventDefault();go(t.dataset.go);return}
 if(t.dataset.goal){LS.set('bc_lx_goal',t.dataset.goal);go('#/go/goal');return}
 if(t.dataset.setgoal){LS.set('bc_lx_goal',t.dataset.setgoal);wiz.querySelectorAll('[data-setgoal]').forEach(b=>b.setAttribute('aria-checked',String(b===t)));return}
 if(t.dataset.pt&&t.classList.contains('lx-pt')){const k=t.dataset.pt;if(k==='labs'){go('#/t/labs');return}go('#/go/'+PTSTEP[k]);return}
 if(t.dataset.cap){cap(t.dataset.cap,t.dataset.cam);return}
 if(t.dataset.wnext){wizNext();return}
 if(t.dataset.wback){goBack();return}
 if(t.dataset.circle){if(window.__circleJoin)window.__circleJoin();else location.href='mailto:info@drqba.com?subject='+encodeURIComponent('Remedy Circle waitlist');return}
 if(t.dataset.href){window.open(t.dataset.href,'_blank','noopener');return}
 if(t.dataset.close){closeSheet();return}
 if(t.dataset.lang){setLang(t.dataset.lang);return}
 if(t.dataset.ts){setTS(t.dataset.ts);return}
 const a=t.dataset.act;
 if(a==='print'){document.querySelectorAll('#lx-res details').forEach(d=>d.open=true);window.print();return}
 if(a==='share'){shareCard().catch(()=>{const o=$('lx-shareout');if(o)o.textContent=T('ما قدرنا نسوي البطاقة على هالمتصفح.','Could not make the card in this browser.')});return}
 if(a==='export'){hosAct('json');return}
 if(a==='delask'){$('lx-del').innerHTML='<p>'+esc(T('متأكد؟ هذا يمسح كل شي محفوظ على هالجهاز، وما يرجع.','Are you sure? This erases everything saved on this device, and it can’t be undone.'))+'</p><div style="display:flex;gap:10px"><button class="lx-btn" type="button" data-act="delyes" style="background:var(--lx-alert);border-color:var(--lx-alert);min-height:52px">'+esc(T('إيه، امسح','Yes, erase'))+'</button><button class="lx-btn ghost" type="button" data-act="delno" style="min-height:52px">'+esc(T('لا','No'))+'</button></div>';return}
 if(a==='delno'){fillSheet();return}
 if(a==='delyes'){hosAct('del');const y=document.querySelector('#hos [data-hosv="delyes"]');if(y)y.click();['bc_lx_prog','bc_lx_done','bc_lx_goal'].forEach(k=>{try{localStorage.removeItem(k)}catch(_){}});$('lx-del').innerHTML='<p>'+esc(T('انمسحت بياناتك من هالجهاز ✓','Your data was erased from this device ✓'))+'</p>';return}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden)closeSheet();if(e.key==='Tab'&&!sheet.hidden){const f=[...sheet.querySelectorAll('button,a,input,[tabindex]:not([tabindex="-1"])')].filter(x=>x.offsetParent);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
document.addEventListener('click',e=>{if(e.target===scrim)closeSheet()});
/* hovering a label lights its point and line */
document.addEventListener('pointerover',e=>{const b=e.target.closest&&e.target.closest('.lx-pt');document.querySelectorAll('.lx-fig .pt.hl,.lx-fig .lead.hl').forEach(n=>n.classList.remove('hl'));if(b){const f=b.closest('.lx-fig');f.querySelectorAll('[data-pt="'+b.dataset.pt+'"],[data-lead="'+b.dataset.pt+'"]').forEach(n=>n.classList.add('hl'))}});

/* ---------- start ---------- */
function init(){if(window.__lx)return;window.__lx={go,render,fig,shareCard,openTab};
 document.documentElement.dataset.lxts=LS.get('bc_lx_ts','100');
 build();chrome();
 // any existing code that opens a tab (deep links, inner buttons, __labsOpen, __hosOpen…) becomes a tool view
 const tabs=document.querySelector('.tabs');if(tabs)tabs.addEventListener('click',e=>{if(SILENT)return;const b=e.target.closest('button[data-t]');if(!b)return;const t=b.dataset.t;const r=ROUTE||{};if(r.v==='wiz'&&r.a===t)return;if(!(r.v==='tool'&&r.a===t))go('#/t/'+t)});
 const deep=/[?&](labs|emotions|circle|os|mizaj|bath)=1/.test(location.search);
 render();
 if(deep&&!location.hash)setTimeout(()=>{const s=onSec();if(s&&!(ROUTE&&ROUTE.v==='tool'))go('#/t/'+s)},700);
 // results / step-complete watcher (cheap; also catches labs confirmed later)
 setInterval(watchDone,700);watchDone();
 const l=$('load');if(l)new MutationObserver(statusMirror).observe(l,{childList:true,characterData:true,subtree:true});
 addEventListener('bclabs',()=>{if(ROUTE&&ROUTE.v==='res')renderRes()});
 addEventListener('beforeprint',()=>{const hp=$('hosprint');if(hp&&document.body.classList.contains('hosprinting')&&!hp.querySelector('.lx-ptab')){hp.innerHTML=ptab(hp.innerHTML)+'<div class="lx-wmprint" aria-hidden="true">'+treeSVG({c:'#24403A'})+'</div>'}});
 document.documentElement.classList.add('lx-ready')}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(init,0));else setTimeout(init,0);
})();
