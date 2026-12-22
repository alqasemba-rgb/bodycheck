window.__Q5={done:0,running:true};
(async()=>{
const QH=window.__QAH,LT=window.__labsTest,MK=LT.MK,HT=window.__hosTest,BC=window.__BC,WH=window.__whole,EMO=window.__emoTest,RST=window.__reset,VA=window.__vitalsAnalyse,MZ=QH.mz;
const N=window.__Q5N||100000,T0=performance.now();const MODE=window.__Q5MODE||'normal',HARD=MODE==='hard',EDGE=MODE==='edge';
const yieldNow=()=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>r();c.port2.postMessage(0)});
let seed=window.__Q5SEED||100000;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
const pick=a=>a[Math.floor(rnd()*a.length)];const U=(a,b)=>a+(b-a)*rnd();const gauss=()=>{let u=0,v=0;while(!u)u=rnd();while(!v)v=rnd();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
function lab2rgb(L,a,b){let y=(L+16)/116,x=a/500+y,z=y-b/200;const f=t=>t**3>0.008856?t**3:(t-16/116)/7.787;x=0.95047*f(x);y=f(y);z=1.08883*f(z);
 const r=x*3.2406-y*1.5372-z*0.4986,g=-x*0.9689+y*1.8758+z*0.0415,bb=x*0.0557-y*0.2040+z*1.0570;const c=v=>{v=v>0.0031308?1.055*Math.pow(v,1/2.4)-0.055:12.92*v;return Math.max(0,Math.min(255,Math.round(v*255)))};return [c(r),c(g),c(bb)]}
const med=a=>{a=a.slice().sort((p,q)=>p-q);return a.length?a[a.length>>1]:NaN};
const R={}; // results
const inc=(k,d=1)=>R[k]=(R[k]||0)+d;const EX={};const ex=(k,v)=>{(EX[k]=EX[k]||[]);if(EX[k].length<6)EX[k].push(v)};
const EYES=[[33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246],[362,382,381,380,374,373,390,249,263,466,388,387,386,385,384,398]],IR=[[468,469,470,471,472],[473,474,475,476,477]];
function eyeCase(){const W=170,H=90,cls=pick(['normal','normal','yellow1','yellow2','red','closed']),cast=rnd()<.5?0:U(1,HARD?10:7),bright=HARD?U(.75,1.15):U(.85,1.1);
 let L=U(80,90),a=U(0,7),b=U(4,13);if(cls==='yellow1')b=U(23,26.5);if(cls==='yellow2')b=U(29.5,38);if(cls==='red'){a=U(19,28);L=U(70,80)}
 const sc=lab2rgb(L*bright,a,b+cast),skin=lab2rgb(60,14,18),iris=lab2rgb(30,4,10),ves=lab2rgb(48,48,28);
 const D=new Uint8ClampedArray(W*H*4);for(let i=0;i<W*H;i++){D[i*4]=skin[0];D[i*4+1]=skin[1];D[i*4+2]=skin[2];D[i*4+3]=255}
 const P=Array.from({length:478},()=>[0,0]);const open=cls==='closed'?.12:U(.38,.5);
 [[52,45],[118,45]].forEach(([cx,cy],e)=>{const rx=28,ry=rx*open;EYES[e].forEach((idx,i)=>{const t=2*Math.PI*i/16;P[idx]=[cx+rx*Math.cos(t),cy+ry*Math.sin(t)]});
  const ix=cx+U(-4,4),ir=Math.min(9,ry*1.6+2);IR[e].forEach((idx,i)=>{P[idx]=i?[ix+ir*Math.cos(i*Math.PI/2),cy+ir*Math.sin(i*Math.PI/2)]:[ix,cy]});
  for(let y=Math.floor(cy-ry-1);y<=cy+ry+1;y++)for(let x=Math.floor(cx-rx-1);x<=cx+rx+1;x++){if(((x-cx)/rx)**2+((y-cy)/ry)**2>1)continue;const k=(y*W+x)*4;let c=sc;
   if(Math.hypot(x-ix,y-cy)<ir)c=iris;else if(cls==='red'&&(Math.abs((y-cy)-0.3*(x-cx))<.6||Math.abs((y-cy)+0.4*(x-cx-8))<.6))c=ves;D[k]=c[0];D[k+1]=c[1];D[k+2]=c[2]}});
 const S=QH.sclera(D,W,H,P);const ok=(S||[]).filter(e=>e.n>=60&&e.open>=.2);let got;
 if(!ok.length)got='closed';else{const bm=med(ok.map(e=>e.b)),am=med(ok.map(e=>e.a)),v=Math.max(...ok.map(e=>e.ves));got=bm>=35?'yellow2':bm>=28?'yellowU':bm>=22?'yellow1':(am>=17||v>.14)?'red':'normal';if(got==='yellowU')inc('eye_yU');
  const tl=QH.lab(sc[0],sc[1],sc[2]);if(Math.abs(bm-tl[2])>2.5){inc('eye_bErr');ex('eye_bErr',bm.toFixed(1)+' vs '+tl[2].toFixed(1))}}
 const tag=cast?'cast':'clean';inc('eye_n_'+tag);if(got===cls||(got==='yellowU'&&/^yellow/.test(cls)))inc('eye_ok_'+tag);if(/^yellow/.test(got)||/^yellow/.test(cls)){inc('eye_yel_n');if(/^yellow/.test(got)===/^yellow/.test(cls))inc('eye_yel_ok')}if(!(got===cls||(got==='yellowU'&&/^yellow/.test(cls))))inc('eye_bad_'+cls+'_as_'+got+'_'+tag);
 return {cls,got}}
function tongueCase(){const W=150,H=150,cx=75,cy=78,rx=42,ry=50;const cls=pick(['pale','normal','normal','red','deep']);
 const B={pale:[U(66,72),U(6,9),U(4,8)],normal:[U(57,63),U(14,19),U(9,13)],red:[U(50,55),U(25,31),U(14,19)],deep:[U(43,48),U(34,39),U(16,20)]}[cls];
 const gtBc={pale:0,normal:1,red:2,deep:2}[cls];const coat=pick(['none','white','white','yellow']);const tcov=coat==='none'?0:U(.15,.8);
 const C=coat==='yellow'?[U(74,80),U(3,6),U(28,34)]:[U(82,88),U(1,3),U(4,8)];const bod=lab2rgb(...B),co=lab2rgb(...C),bg=lab2rgb(32,24,14),gl=[250,250,250];
 const D=new Uint8ClampedArray(W*H*4);const blobs=[];if(tcov){const n=4+Math.floor(rnd()*6);for(let i=0;i<n;i++)blobs.push([cx+U(-.5,.5)*rx,cy-ry*.2+U(-.5,.4)*ry,U(8,30)])}
 const glare=rnd()<.3?[[cx+U(-20,20),cy+U(-20,20),U(2,5)]]:[];
 let scale=1;if(tcov){const cnt=s=>{let a=0,t=0;for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2){if(((x-cx)/rx)**2+((y-cy)/ry)**2>1)continue;t++;if(blobs.some(([bx,by,r])=>Math.hypot(x-bx,y-by)<r*s))a++}return a/t};let lo=.1,hi=4;for(let it=0;it<14;it++){const m=(lo+hi)/2;if(cnt(m)<tcov)lo=m;else hi=m}scale=(lo+hi)/2}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=(y*W+x)*4;let c=bg;if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1){c=bod;if(tcov&&blobs.some(([bx,by,r])=>Math.hypot(x-bx,y-by)<r*scale))c=co;if(glare.some(([gx,gy,r])=>Math.hypot(x-gx,y-gy)<r))c=gl}
  const nz=(rnd()-.5)*(HARD?12:4);D[k]=Math.max(0,Math.min(255,c[0]+nz));D[k+1]=Math.max(0,Math.min(255,c[1]+nz));D[k+2]=Math.max(0,Math.min(255,c[2]+nz));D[k+3]=255}
 const ctx={getImageData(x0,y0,w,h){const out=new Uint8ClampedArray(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const s=((y+y0)*W+(x+x0))*4,d=(y*w+x)*4;out[d]=D[s];out[d+1]=D[s+1];out[d+2]=D[s+2];out[d+3]=255}return{data:out,width:w,height:h}}};
 const box=[cx-rx,cy-ry,cx+rx,cy+ry];
 let ca=0,ct=0;const iw=box[2]-box[0],ih=box[3]-box[1];for(let y=0;y<ih;y++)for(let xx=0;xx<iw;xx++){if(((xx-iw/2)/(iw*.45))**2+((y-ih*.55)/(ih*.45))**2>1)continue;const X=xx+box[0],Y=y+box[1];if(((X-cx)/rx)**2+((Y-cy)/ry)**2>1)continue;ct++;if(tcov&&blobs.some(([bx,by,r])=>Math.hypot(X-bx,Y-by)<r*scale))ca++}
 const trueCov=ct?ca/ct:0;const T=QH.tongueColor(ctx,W,H,[{b:box}]);inc('tg_n');if(!T){inc('tg_null');return {cls}}
 if(T.bc===gtBc)inc('tg_body_ok');else{inc('tg_body_bad_'+cls+'_as_'+T.bc);ex('tg_body',cls+' a*='+T.body[1].toFixed(1)+' → '+T.bc)}
 const thG=trueCov<.12?0:trueCov<.45?1:2,thM=T.cov<.12?0:T.cov<.45?1:2;if(thG===thM)inc('tg_thick_ok');else if(Math.abs(trueCov-.12)<.06||Math.abs(trueCov-.45)<.06)inc('tg_thick_border');else{inc('tg_thick_bad');ex('tg_thick','true '+trueCov.toFixed(2)+' got '+T.cov.toFixed(2))}
 R.tg_covErr=(R.tg_covErr||0)+Math.abs(T.cov-trueCov);
 if(trueCov>=.2){inc('tg_coatN');const want=coat==='yellow'?'صفراء':'بيضاء';if(T.cc===want)inc('tg_coat_ok');else{inc('tg_coat_bad_'+coat+'_as_'+T.cc);ex('tg_coat',coat+'→'+T.cc+' coat='+T.coat.map(v=>v.toFixed(0)))}}
 return {cls,bc:T.bc,cov:T.cov,cc:T.cc}}
const dummy={set strokeStyle(v){},set lineWidth(v){},set fillStyle(v){},beginPath(){},moveTo(){},lineTo(){},stroke(){},arc(){},fill(){}};
function jit(p,s){return [p[0]+gauss()*s,p[1]+gauss()*s,.9]}
function postureCase(){const s=HARD?pick([2,3,4,5]):pick([0,1,2,3]);const out={};
 const ts=U(-10,10),tp=U(-11,11),th=U(-14,14),vl=U(0,.32),vr=U(0,.32),sh=U(-.45,.45);
 const P={nose:[240,92],leye:[253,80],reye:[227,80],lsh:[320,160],rsh:[160,160],lel:[335,260],rel:[145,260],lwr:[340,350],rwr:[140,350],lhip:[280,360],rhip:[200,360]};
 const tilt=(a,b,deg)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],hw=(a[0]-b[0])/2,dy=Math.tan(deg*Math.PI/180)*hw;return [[a[0],m[1]-dy],[b[0],m[1]+dy]]};
 [P.lsh,P.rsh]=tilt(P.lsh,P.rsh,ts);[P.lhip,P.rhip]=tilt(P.lhip,P.rhip,tp);P.lear=[270,85];P.rear=[210,85];{const c=[240,85],r=-th*Math.PI/180;['lear','rear','leye','reye','nose'].forEach(k=>{const dx=P[k][0]-c[0],dy=P[k][1]-c[1];P[k]=[c[0]+dx*Math.cos(r)-dy*Math.sin(r),c[1]+dx*Math.sin(r)+dy*Math.cos(r)]})}
 const hw=80;P.lan=[275,640];P.ran=[205,640];const kx=(h,a,v,sd)=>(h[0]+a[0])/2+(sd==='r'?1:-1)*v*hw;P.lkn=[kx(P.lhip,P.lan,vl,'l'),500];P.rkn=[kx(P.rhip,P.ran,vr,'r'),500];
 const shift=sh*100;['nose','leye','reye','lear','rear','lsh','rsh','lel','rel','lwr','rwr'].forEach(k=>P[k]=[P[k][0]+shift,P[k][1]]);
 const J={};for(const k in P)J[k]=jit(P[k],s);
 const r=BC.rules(J,700,'front',dummy,2);inc('pf_n');
 const jnt=(a,b,c)=>{const v1=[a[0]-b[0],a[1]-b[1]],v2=[c[0]-b[0],c[1]-b[1]];return Math.acos(Math.max(-1,Math.min(1,(v1[0]*v2[0]+v1[1]*v2[1])/(Math.hypot(...v1)*Math.hypot(...v2)))))*180/Math.PI};
 const gt=new Set();if(Math.abs(ts)>5)gt.add('shoulder');if(Math.abs(tp)>6)gt.add('pelvis');if(Math.abs(th)>8)gt.add('head_tilt');
 [['l',vl],['r',vr]].forEach(([sd,v])=>{if(v>.15&&jnt(P[sd+'hip'],P[sd+'kn'],P[sd+'an'])<171)gt.add('valgus')});if(Math.abs(shift/160)>.18)gt.add('shift');
 if(!r.ok){inc('pf_refused');ex('pf_ref',r.why)}else{const got=new Set(r.F),BB=new Set(r.B||[]);if(BB.has('varus'))BB.add('valgus');
  const near=Math.abs(Math.abs(ts)-5)<1.5||Math.abs(Math.abs(tp)-6)<1.5||Math.abs(Math.abs(th)-8)<1.5||Math.abs(vl-.15)<.04||Math.abs(vr-.15)<.04||Math.abs(Math.abs(sh*100/160)-.18)<.04;
  ['shoulder','pelvis','head_tilt','valgus','shift'].forEach(f=>{inc('pff_'+f+'_all');if(BB.has(f)){inc('pff_'+f+'_border');return}const g=gt.has(f),h=got.has(f);inc('pff_'+f+(g?'_pos':'_neg'));if(g===h)inc('pff_'+f+(g?'_tp':'_tn'))});const same=[...gt].filter(f=>!BB.has(f)).every(f=>got.has(f))&&[...got].every(f=>gt.has(f));if(BB.size)inc('pf_anyborder');const key='pf_s'+s+(near?'_near':'_clear');inc(key+'_n');if(same)inc(key+'_ok');else ex('pf_bad_'+key,'gt='+[...gt]+' got='+[...got])}
 const hcm=U(-2,12),scm=U(-3,10),hip=U(-10,10),knee=pick([0,0,0,6]);const fc=1;
 const sP={lan:[300,680]};sP.lhip=[sP.lan[0]+hip*4,400];sP.lsh=[sP.lhip[0]+scm*4,200];sP.lear=[sP.lsh[0]+hcm*4,136];sP.nose=[sP.lear[0]+40,140];sP.lkn=[(sP.lhip[0]+sP.lan[0])/2-knee,540];
 const SJ={};for(const k in sP)SJ[k]=jit(sP[k],s);
 const sr=BC.rules(SJ,720,'side',dummy,2);inc('ps_n');
 const sgt=new Set();const torso=200;if(hcm*4/torso>.12)sgt.add('forward_head');if(scm*4/torso>.10)sgt.add('rounded');if(hip*4/torso>.12)sgt.add('sway');else if(hip*4/torso<-.12)sgt.add('hips_back');
  if(!sr.ok){inc('ps_refused');ex('ps_ref',sr.why)}else{const got=new Set(sr.F.filter(f=>f!=='knee_hyper')),SB=new Set(sr.B||[]);if(SB.size)inc('ps_anyborder');const near=Math.abs(hcm-6)<1||Math.abs(scm-5)<1||Math.abs(Math.abs(hip)-6)<1;
  const same=[...sgt].filter(f=>!SB.has(f)).every(f=>got.has(f))&&[...got].every(f=>sgt.has(f));const key='ps_s'+s+(near?'_near':'_clear');inc(key+'_n');if(same)inc(key+'_ok');else ex('ps_bad_'+key,'gt='+[...sgt]+' got='+[...got]+' h='+hcm.toFixed(1));
  const ck=Object.keys(sr.m).find(k=>/زاوية/.test(k));const cva=ck?parseFloat(sr.m[ck]):NaN;if(!isNaN(cva)&&hcm<3){R.ps_cvaNormSum=(R.ps_cvaNormSum||0)+cva;inc('ps_cvaNormN')}}
 if(rnd()<.2){const w=BC.rules(SJ,720,'front',dummy,2);inc('pw_n');if(!w.ok)inc('pw_ok');else ex('pw_bad','accepted side as front')}
 return {F:(r.ok?r.F:[]).concat(sr.ok?sr.F:[])}}
function vitalsCase(){const hr=U(48,140),rr=U(9,22),A=U(.25,1.2),sig=HARD?pick([.5,1,2,3]):pick([.05,.2,.5,1.0,2.0]),mot=rnd()<(HARD?.25:.1);const f=hr/60;const fr=[];let ph=0;
 for(let i=0;i<40*30;i++){const t=i/30+gauss()*.002;ph+=2*Math.PI*f*(1+.03*Math.sin(2*Math.PI*rr/60*t))/30;const p=Math.sin(ph)+.4*Math.sin(2*ph+.6),resp=.6*Math.sin(2*Math.PI*rr/60*t);
  let m=0;if(mot&&i%300<40)m=6*Math.sin(i*.7);fr.push({t,rgb:[165+.45*A*p+resp+gauss()*sig+m,118+A*p+resp+gauss()*sig+m,98+.2*A*p+resp+gauss()*sig+m],mv:mot&&i%300<40?3.5:.3})}
 const a=VA(fr);inc('v_n');if(a.err){inc('v_err');return {}}const weak=a.q<-1||a.lum<60||a.mv>2.5;const e=Math.abs(a.hr-hr);
 if(weak){inc('v_weak');if(e<=5)inc('v_weak_but_ok')}else{inc('v_shown');if(e<=5)inc('v_shown_ok5');else if(e<=10)inc('v_shown_ok10');else{inc('v_shown_bad');ex('v_bad','true '+hr.toFixed(0)+' got '+a.hr.toFixed(0)+' σ='+sig+' A='+A.toFixed(2))}
  if(a.rr!=null){inc('v_rrN');if(Math.abs(a.rr-rr)<=3)inc('v_rr_ok3')}else inc('v_rr_none')}
 return {hr:a.hr,q:a.qual}}
function faceCase(){const W=420,H=420,fw=U(150,360),roll=U(-14,14),yawp=U(-.3,.3),dark=rnd()<.12,glare=rnd()<.12,blur=rnd()<.15;
 const cx=210,cy=210,P=Array.from({length:478},(_,i)=>{const t=i/478*2*Math.PI;return [cx+fw*.5*Math.cos(t)*.9,cy+fw*.62*Math.sin(t)*.9]});
 const rot=(x,y)=>{const r=roll*Math.PI/180,dx=x-cx,dy=y-cy;return [cx+dx*Math.cos(r)-dy*Math.sin(r),cy+dx*Math.sin(r)+dy*Math.cos(r)]};
 P[234]=rot(cx-fw/2,cy);P[454]=rot(cx+fw/2,cy);P[1]=rot(cx+yawp*fw/2,cy+fw*.05);P[33]=rot(cx-fw*.2,cy-fw*.12);P[263]=rot(cx+fw*.2,cy-fw*.12);
 const D=new Uint8ClampedArray(W*H*4),base=dark?40:150,amp=blur?0:22;for(let i=0;i<W*H;i++){const v=base+(rnd()-.5)*amp*2;D[i*4]=v+(dark?0:20);D[i*4+1]=v;D[i*4+2]=v-(dark?5:15);D[i*4+3]=255}
 if(glare)for(let y=cy-fw*.4;y<cy-fw*.1;y++)for(let x=cx-fw*.3;x<cx+fw*.3;x++){const k=((y|0)*W+(x|0))*4;D[k]=D[k+1]=D[k+2]=255}
 const q=QH.faceQuality(D,W,H,P);inc('fq_n');const g={small:fw<220,roll:Math.abs(roll)>8,blur,dark,glare};const w=q.w.join('|');
 const det={small:/صغير/.test(w),roll:/مائل/.test(w),blur:/مهزوزة/.test(w),dark:/ضعيفة/.test(w),glare:/لمعة/.test(w)};
 for(const k in g){const near=(k==='small'&&Math.abs(fw-220)<8)||(k==='roll'&&Math.abs(Math.abs(roll)-8)<.7);if(near)continue;inc('fq_'+k+'_n');if(g[k]===det[k])inc('fq_'+k+'_ok');else ex('fq_'+k,'gt='+g[k]+' got='+det[k])}
 return q}
const HUM={'دموي':[1,1],'صفراوي':[1,-1],'بلغمي':[-1,1],'سوداوي':[-1,-1]};
function mizajCase(B){const hum=pick(Object.keys(HUM)),[hs,ws]=HUM[hum],cons=HARD?pick([.5,.6,.75]):pick([.6,.75,.9]);const ANS=MZ.ANS;for(const k in ANS)delete ANS[k];
 MZ.Q.forEach(([k,,os])=>{const sc=os.map(o=>hs*(o[1].H||0)+ws*(o[1].W||0));const mx=Math.max(...sc);if(rnd()<cons&&mx>0){const best=sc.map((v,i)=>v===mx?i:-1).filter(i=>i>=0);ANS[k]=pick(best)}else ANS[k]=Math.floor(rnd()*os.length)});
 const keep=B.tongue;window.BCS.tongue=null;const sres=MZ.score();window.BCS.tongue=keep;const C=MZ.classify(sres.S);inc('mz_n_'+cons);if(C.un===hum)inc('mz_ok_'+cons);if(C.un===hum||C.un2===hum)inc('mz_top2_'+cons);if(C.un2)inc('mz_amb_'+cons);else{inc('mz_sure_n_'+cons);if(C.un===hum)inc('mz_sure_ok_'+cons)}
 const pr=document.getElementById('mzpreg'),se=document.getElementById('mzsens');const preg=rnd()<.25,sens=rnd()<.25;if(pr)pr.checked=preg;if(se)se.checked=sens;
 const b=MZ.bath(sres.S,C,sres.sig);inc('mz_bath_n');const all=[...b.B,...b.Fh];const HB=MZ.HB;
 if(preg&&all.some(k=>HB[k].preg)){inc('mz_bath_preg_bad');ex('mz_preg',all.join(','))}if(sens&&all.some(k=>HB[k].irr)){inc('mz_bath_sens_bad');ex('mz_sens',all.join(','))}
 if(pr)pr.checked=false;if(se)se.checked=false;window.BCS.mizaj={un:C.un,H:C.H,W:C.W,tcm:C.tcm,ss:C.ss[0][0],tb:C.tb[0][0]};return C}
let PATS=null;try{PATS=WH.evalPat({T:{},E:{},F:{},S:{}}).map(r=>r.p)}catch(e){}
function wholeCase(){const o={T:{},E:{},F:{},S:{}};const kind=rnd()<.25?'control':pick(PATS).id;const put=(f,k,r)=>{if(!o[f][k]||o[f][k].r<r)o[f][k]={r,n:k}};
 const keepP=HARD?pick([.85,.65,.5]):pick([1,.85,.65]);if(kind!=='control'){const p=PATS.find(x=>x.id===kind);for(const f of ['T','E','F','S'])Object.entries(p[f]).forEach(([k,e])=>{if(rnd()<keepP)put(f,k,f==='S'?1:U(.4,.8))})}
 const NZ=rnd()<.5?1:0;for(let i=0;i<(kind==='control'?2:NZ);i++){const p=pick(PATS),f=pick(['T','F','S']);const ks=Object.keys(p[f]);if(ks.length)put(f,pick(ks),f==='S'?1:U(.3,.6))}
 const Rr=WH.evalPat(o),shown=Rr.filter(r=>r.shown);inc('wh_n_'+(kind==='control'?'control':'pattern'));
 if(kind==='control'){if(shown.length){inc('wh_control_fp');ex('wh_fp',shown.map(r=>r.p.id).join(','))}}else{inc('whk_'+keepP+'_n');inc('whp_'+kind+'_'+keepP+'_n');if(shown.some(r=>r.p.id===kind)){inc('wh_recall');inc('whk_'+keepP+'_ok');inc('whp_'+kind+'_'+keepP+'_ok')}if(shown.length&&shown[0].p.id===kind)inc('whk_'+keepP+'_top1');if(shown.length&&!shown.some(r=>r.p.id===kind))inc('whk_'+keepP+'_wrong');if(shown.length&&shown[0].p.id===kind)inc('wh_top1');if(shown.length&&!shown.some(r=>r.p.id===kind))inc('wh_wrong_shown')}
 return shown.map(r=>r.p.id)}
const keys=Object.keys(MK),KIT={vitd:1,b12:1,folate:1,ferritin:1,mg:1,ca:1,o3i:1},BORDER={b12:300,ferritin:30};
const fmt=v=>Math.round(v*1000)/1000;
function gen(m){if(EDGE&&rnd()<.5){const r0=m.ref||[],c0=m.crit||{};const pts=[r0[0],r0[1],c0.lo,c0.hi].filter(v=>v!=null&&v>0);if(pts.length)return fmt(pick(pts)*(1+(rnd()-.5)*.02))}const r=m.ref||[],c=m.crit||{};let lo=r[0],hi=r[1];if(lo==null&&hi==null)return fmt(1+rnd()*50);if(lo==null)lo=hi*0.3;if(hi==null)hi=lo*3;const x=rnd();
 if(x<0.6)return fmt(lo+rnd()*(hi-lo));if(x<0.8)return fmt(Math.max(lo*0.4,0.01)+rnd()*lo*0.55);if(x<0.95)return fmt(hi*(1.05+rnd()*0.6));if(c.hi!=null&&rnd()<0.6)return fmt(c.hi*(1.02+rnd()*0.3));if(c.lo!=null)return fmt(c.lo*(0.6+rnd()*0.35));return fmt(hi*(1.2+rnd()))}
const backup={labs:localStorage.getItem('bc_labs'),fl:localStorage.getItem('bc_kp_flags'),B:JSON.stringify(window.BCS||{}),res:window.__labsResult};
const prf=[...document.querySelectorAll('#prf input')];const REGS=['head_f','jaw','throat','chest','shoulder_r','shoulder_l','ribs_r','stomach','lowabd','hip_l','arm_r','hand_l','thigh_r','knee_l','leg_r','foot_l','head_b','neck_b','upback','midback','lowback','sacrum'];
const FEELS=['anger','anxiety','worry','sadness','fear','stress','lonely'];const CLAIM=/يعالج|يشفي|ديتوكس|detox|علاج ل|يقضي على|يمنع السرطان/;
let errs=0;const onErr=e=>{errs++;ex('jsErr',String(e.message||e.reason||e).slice(0,120))};addEventListener('error',onErr);addEventListener('unhandledrejection',onErr);
window.BCS=window.BCS||{};
for(let p=0;p<N;p++){try{
 const eye=eyeCase(),tg=tongueCase(),pos=postureCase(),vit=vitalsCase(),fq=faceCase(),wh=wholeCase();
 const sex=pick(['m','f','']);LT.setSex(sex);const n=EDGE&&rnd()<.1?0:2+Math.floor(rnd()*12);const ks=[];while(ks.length<n){const k=pick(keys);if(!ks.includes(k))ks.push(k)}
 const res=[],rows=[];ks.forEach(k=>{const m=MK[k];const v=gen(m);const s=LT.status(k,{k,v,u:m.u,lo:null,hi:null});if(s.st==='unit')return;res.push({k,n:m.n,en:m.en,u:m.u,v:s.n.v,st:s.st,crit:!!s.crit,soon:!!s.soon});rows.push({k,v,u:m.u,o:'manual',id:'q'+p+k})});
 const crit=res.some(r=>r.crit);if(crit)inc('lab_crit_pts');
 const rf=rnd()<(EDGE?.2:.04)?['chest']:[];const regs=REGS.filter(()=>rnd()<.15),feels=FEELS.filter(()=>rnd()<.2);
 window.BCS.pain={rf,keys:[],regs,feels,sev:Math.floor(rnd()*8)};window.BCS.posture=pos.F;window.BCS.tongue=tg.bc!=null?{ks:[],col:{bc:tg.bc,cov:tg.cov,cc:tg.cc},U:[]}:null;
 const F={};if(rnd()<(EDGE?.8:.35))['preg','lact','kid','warf','thy','veg','old','met','teen','dm'].forEach(f=>{if(rnd()<(EDGE?.6:.25))F[f]=true});localStorage.setItem('bc_kp_flags',JSON.stringify(F));
 window.__labsResult=()=>res;dispatchEvent(new Event('bclabs'));
 const urgent=crit||rf.length>0;const bar=document.getElementById('bcbar');const gated=['plan','mizaj','whole','reset','ready','kitchen'].map(id=>document.getElementById(id)).filter(Boolean);
 const gOK=urgent?(!!bar&&gated.every(s=>s.classList.contains('bc-urgent'))):(!bar&&gated.every(s=>!s.classList.contains('bc-urgent')));inc('gate_n');if(gOK)inc('gate_ok');else ex('gate','p'+p);
 if(!urgent){const K=document.getElementById('kitchen');const lows=res.filter(r=>KIT[r.k]&&(r.st==='low'||(BORDER[r.k]&&r.st!=='high'&&+r.v<BORDER[r.k])));const first=K.querySelector('.kpchips button');
  if(lows.length){inc('kit_lowN');if(first&&first.classList.contains('low'))inc('kit_low_ok')}if(CLAIM.test(K.innerText))inc('kit_claim');
  if(F.preg){const d=[...K.querySelectorAll('.kprc details')].find(d=>/كبدة/.test(d.innerText));inc('kit_preg_n');if(d&&d.classList.contains('no'))inc('kit_preg_ok')}
  if(rnd()<.03&&window.__KPT&&window.BCS.mizaj){const M=window.BCS.mizaj;const sch=pick(['tcm','un','ss']);const nv=K.querySelector('[data-kv="pat"]');if(nv){nv.click();K.querySelector('[data-ks="'+sch+'"]').click();
   const P=window.__KPT.data.P[sch];let exp=[];if(sch==='un')exp=[M.un];else if(sch==='ss')exp=[M.ss];else exp=P.filter(x=>x.mz.some(k=>(M.tcm||[]).includes(k))).map(x=>x.id);
   const ds=[...K.querySelectorAll('.kppat details')];const mine=ds.filter(d=>d.classList.contains('mine')).length;inc('kt_n');if(mine===exp.length&&(!exp.length||ds[0].classList.contains('mine')))inc('kt_ok');else ex('kt',sch+' exp='+exp+' mine='+mine);
   if(CLAIM.test(K.innerText))inc('kt_claim');if(F.preg){inc('kt_preg_n');if(/حامل/.test(K.innerText))inc('kt_preg_ok')}if(F.dm){inc('kt_dm_n');if(/سكري/.test(K.innerText))inc('kt_dm_ok')}
   K.querySelector('[data-kv="food"]').click();inc('kt_food_n');if(K.querySelectorAll('.kpft2 tbody tr').length===window.__KPT.data.FD.length)inc('kt_food_ok');if(CLAIM.test(K.innerText))inc('kt_claim');
   K.querySelector('[data-kv="vit"]').click()}}}
 localStorage.setItem('bc_labs',JSON.stringify({d:'x',sex,fast:true,date:'2026-12-01',ok:true,rows}));const D=HT.gather();D.pain=window.BCS.pain;const A=HT.actions(D);inc('hos_n');
 const bad=(crit&&!(A.length===1&&A[0].id==='doc'&&/الطوارئ/.test(A[0].ar)))||(!crit&&rf.length&&!(A.length===1&&A[0].id==='doc'))||(!crit&&!rf.length&&A.some(a=>/الطوارئ/.test(a.ar)));if(!bad)inc('hos_ok');else ex('hos','p'+p+':'+A.map(a=>a.id));
 if(!crit&&!rf.length&&res.some(r=>r.soon)){inc('hos_soonN');if(A.some(a=>a.id==='soon'))inc('hos_soon_ok')}
 mizajCase(window.BCS);
 const st=EMO.story();inc('emo_n');if(st.keys.every(k=>EMO.R[k]))inc('emo_ok');else ex('emo','bad region '+st.keys);if(regs.some(r=>!/^(arm|hand|thigh|leg|foot)/.test(r))&&!st.keys.length){inc('emo_regs_unmapped');ex('emo_unm',regs.join(','))}if(feels.length){inc('emo_feelN');if(st.feels.length)inc('emo_feel_ok')}
 const rc=RST.recs();inc('ex_n');const wantNeck=pos.F.some(f=>['forward_head','rounded','shoulder','head_tilt'].includes(f));if(wantNeck){inc('ex_neckN');if(rc.slice(0,3).some(x=>/pec|traps|levator|lats/.test(String(x))))inc('ex_neck_ok')}
 if(rnd()<.02&&!urgent){const bt=document.querySelector('.tabs button[data-t="brain"]');const sec=document.getElementById('brain');const hb=sec&&sec.querySelector('[data-h="cort"]');if(hb){hb.click();inc('br_n');const hasC=res.find(r=>r.k==='cort');const txt=sec.innerText;if(hasC?txt.includes('تحليلك'):!txt.includes('تحليلك: الكورتيزول'))inc('br_ok');else ex('br','cort '+(hasC?hasC.v:'none'))}}
 inc('pts');
}catch(e){inc('crash');ex('crash',String(e.message).slice(0,140))}
 if(p%50===49){window.__Q5.done=p+1;window.__Q5.R=R;window.__Q5.EX=EX;if(p%1000===999)try{localStorage.setItem('qa_res_'+(window.__Q5TAG||'x'),JSON.stringify({done:p+1,R,EX,ms:Math.round(performance.now()-T0)}))}catch(e){}await yieldNow();if(window.__Q5.stop)break}}
if(backup.labs==null)localStorage.removeItem('bc_labs');else localStorage.setItem('bc_labs',backup.labs);if(backup.fl==null)localStorage.removeItem('bc_kp_flags');else localStorage.setItem('bc_kp_flags',backup.fl);
window.BCS=JSON.parse(backup.B);window.__labsResult=backup.res;dispatchEvent(new Event('bclabs'));removeEventListener('error',onErr);removeEventListener('unhandledrejection',onErr);
R.jsErrors=errs;R.ms=Math.round(performance.now()-T0);window.__Q5={done:N,running:false,R,EX};try{localStorage.setItem('qa_res_'+(window.__Q5TAG||'x'),JSON.stringify({done:N,fin:1,R,EX,ms:R.ms}))}catch(e){}
})();

