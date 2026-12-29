// Animated exercise figure (SVG). Pose = parameter set; frames are interpolated between pose A and B.
// Angles in degrees. Direction angle phi is measured from straight down, positive toward +x (forward in side view, outward in front view).
(function(){
const NS='http://www.w3.org/2000/svg';
const L={tr1:44,tr2:42,neck:16,hr:17,ua:46,fa:40,hand:15,th:56,sh:54,ft:22,shw:27,hpw:15};
const rad=d=>d*Math.PI/180, V=p=>[Math.sin(rad(p)),Math.cos(rad(p))];
const add=(a,v,l)=>[a[0]+v[0]*l,a[1]+v[1]*l];
const BASE={view:'side',T1:0,T2:0,N:0,NL:0,tuck:0,hr:0,rot:0,sh:0,R:0,
 aL:0,aR:0,eL:0,eR:0,wL:0,wR:0,gL:0,gR:0,lL:0,lR:0,kL:0,kR:0,dL:0,dR:0,toe:0,belly:0};
// Base positions
const POS={
 stand:{},
 standF:{view:'front',aL:6,aR:6},
 sit:{lL:90,lR:90,kL:90,kR:90,prop:'chair',legAbs:1},
 sitF:{view:'front',prop:'chairF',sitF:1},
 supine:{T1:-90,aL:8,aR:8,prop:'mat'},
 hook:{T1:-90,aL:8,aR:8,lL:45,lR:45,kL:95,kR:95,prop:'mat'},
 prone:{T1:90,prop:'mat'},
 quad:{T1:90,aL:90,aR:90,lL:90,lR:90,kL:90,kR:90,prop:'mat'},
 sideL:{view:'front',R:-90,prop:'mat'},
 bedProne:{T1:90,aL:30,aR:30,eL:60,eR:60,prop:'bed'},
 wall:{prop:'wall'},
 kneel:{lL:-10,kL:100,lR:90,kR:90,prop:'mat'},
 table:{T1:40,lL:40,lR:40,aL:70,eL:20,prop:'table'},
 face:{view:'face'}
};
function pose(base,ov){return Object.assign({},BASE,POS[base]||{},ov||{})}
function lerp(a,b,t){const o={};for(const k in a){o[k]=(typeof a[k]==='number'&&typeof b[k]==='number')?a[k]+(b[k]-a[k])*t:(t<.5?a[k]:b[k])}for(const k in b)if(!(k in o))o[k]=b[k];return o}
// Forward kinematics -> named points relative to pelvis at (0,0)
function fk(p){
 const P={},side=p.view!=='front';P.pel=[0,0];
 const up1=V(180-p.T1),up2=V(180-p.T1-p.T2);
 P.mid=add(P.pel,up1,L.tr1);P.chest=add(P.mid,up2,L.tr2);
 const tc=p.T1+p.T2;
 if(side){
  const nd=V(180-tc-p.N);P.neck=add(P.chest,nd,L.neck);
  const fwd=V(90-tc);P.head=add(add(P.neck,nd,L.hr*.85),fwd,-p.tuck);P.fwd=V(90-tc-p.N);
  P.shL=add(P.chest,up2,-6+p.sh);P.shR=P.shL;
  P.hpL=P.pel;P.hpR=P.pel;
  for(const s of ['L','R']){
   const a=-tc+p['a'+s];P['el'+s]=add(P['sh'+s],V(a),L.ua);const f=a+p['e'+s];P['wr'+s]=add(P['el'+s],V(f),L.fa);P['hd'+s]=add(P['wr'+s],V(f+p['w'+s]),L.hand*(1-.45*p['g'+s]));
   const l=(p.legAbs?0:-p.T1)+p['l'+s];P['kn'+s]=add(P['hp'+s],V(l),L.th);const k=l-p['k'+s];P['an'+s]=add(P['kn'+s],V(k),L.sh);const fa=k+90+p['d'+s];P['to'+s]=add(P['an'+s],V(fa),L.ft*(1-.25*p.toe));P['he'+s]=add(P['an'+s],V(fa),-6);
  }
 }else{
  const perp=V(90-tc),perpP=V(90-p.T1);const nd=V(180-tc-p.NL);P.neck=add(P.chest,nd,L.neck);P.head=add(P.neck,nd,L.hr*.85);P.fwd=[0,0];
  const w=L.shw*Math.cos(rad(p.rot));
  P.shR=add(add(P.chest,perp,w),up2,-6+p.sh);P.shL=add(add(P.chest,perp,-w),up2,-6+p.sh);
  P.hpR=add(P.pel,perpP,L.hpw);P.hpL=add(P.pel,perpP,-L.hpw);
  for(const [s,g] of [['L',-1],['R',1]]){
   const a=-tc+g*p['a'+s];P['el'+s]=add(P['sh'+s],V(a),L.ua);const f=-tc+g*(p['a'+s]+p['e'+s]);P['wr'+s]=add(P['el'+s],V(f),L.fa);P['hd'+s]=add(P['wr'+s],V(f+g*p['w'+s]),L.hand*(1-.45*p['g'+s]));
   const l=-p.T1+g*p['l'+s];P['kn'+s]=add(P['hp'+s],V(l),L.th*(p.sitF?.45:1));const k=l-g*p['k'+s];P['an'+s]=add(P['kn'+s],V(k),L.sh);P['to'+s]=add(P['an'+s],V(k+g*70),L.ft*.6);P['he'+s]=P['an'+s];
  }
 }
 if(p.R){const c=Math.cos(rad(p.R)),s=Math.sin(rad(p.R));for(const k in P){if(k==='fwd'){const[x,y]=P[k];P[k]=[x*c-y*s,x*s+y*c];continue}const[x,y]=P[k];P[k]=[x*c-y*s,x*s+y*c]}}
 return P;
}
const FLOOR=330;
function place(P,anchor,fix,lift){ // translate so anchor point lands at fix, or ground the lowest point
 let dx=0,dy=0;
 if(anchor&&fix){dx=fix[0]-P[anchor][0];dy=fix[1]-P[anchor][1]}
 else{let my=-1e9,mnx=1e9,mxx=-1e9;for(const k in P){if(k==='fwd')continue;const[x,y]=P[k];if(y>my)my=y;if(x<mnx)mnx=x;if(x>mxx)mxx=x}
  dy=FLOOR-my;dx=200-(mnx+mxx)/2}
 dy-=(lift||0);
 for(const k in P){if(k==='fwd')continue;P[k]=[P[k][0]+dx,P[k][1]+dy]}return P;
}
function el(t,a,par){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(par)par.appendChild(e);return e}
function Figure(host,opts){
 opts=opts||{};this.svg=el('svg',{viewBox:'0 0 400 360',class:'fig',role:'img'});host.appendChild(this.svg);
 const d=el('defs',{},this.svg);const g=el('linearGradient',{id:'fgB'+(Figure.n=(Figure.n||0)+1),gradientUnits:'userSpaceOnUse',x1:0,y1:40,x2:0,y2:340},d);el('stop',{offset:0,'stop-color':'#E9DCC2'},g);el('stop',{offset:1,'stop-color':'#C8A96A'},g);
 this.gid='fgB'+Figure.n;this.fid='gl'+Figure.n;const gl=el('filter',{id:this.fid,x:'-50%',y:'-50%',width:'200%',height:'200%'},d);el('feGaussianBlur',{stdDeviation:5},gl);
 this.props=el('g',{},this.svg);this.body=el('g',{},this.svg);this.face=null;this.small=!!opts.small;
}
Figure.prototype.drawProps=function(p,P){
 const g=this.props;g.innerHTML='';const c='#ffffff22',s='#ffffff40';
 el('line',{x1:20,y1:FLOOR+1,x2:380,y2:FLOOR+1,stroke:s,'stroke-width':2},g);
 if(p.prop==='mat'||p.prop==='bed'&&0)el('rect',{x:40,y:FLOOR-4,width:320,height:6,rx:3,fill:'#0e7c6655'},g);
 if(p.prop==='chair'){const x=P.pel[0],y=P.pel[1]+10;el('path',{d:`M${x-34} ${y}H${x+26}M${x-30} ${y}V${FLOOR}M${x+22} ${y}V${FLOOR}M${x-34} ${y}V${y-70}`,stroke:s,'stroke-width':5,fill:'none','stroke-linecap':'round'},g)}
 if(p.prop==='chairF'){const x=P.pel[0],y=P.pel[1]+10;el('rect',{x:x-36,y:y,width:72,height:8,rx:3,fill:c},g);el('path',{d:`M${x-30} ${y+8}V${FLOOR}M${x+30} ${y+8}V${FLOOR}`,stroke:s,'stroke-width':5},g)}
 if(p.prop==='wall'){el('rect',{x:p.wallX||300,y:40,width:12,height:FLOOR-40,fill:c,stroke:s},g)}
 if(p.prop==='wallB'){el('rect',{x:p.wallX||120,y:40,width:12,height:FLOOR-40,fill:c,stroke:s},g)}
 if(p.prop==='bed'){const ex=P.chest[0]+4;el('rect',{x:ex-230,y:P.pel[1]+14,width:230,height:22,rx:6,fill:'#0e7c6666',stroke:s},g);el('path',{d:`M${ex-220} ${P.pel[1]+36}V${FLOOR}M${ex-12} ${P.pel[1]+36}V${FLOOR}`,stroke:s,'stroke-width':6},g)}
 if(p.prop==='table'){const x=P.hdL?P.wrL[0]:260,y=P.wrL[1]+4;el('rect',{x:x-50,y:y,width:110,height:8,rx:3,fill:c},g);el('path',{d:`M${x-40} ${y+8}V${FLOOR}M${x+50} ${y+8}V${FLOOR}`,stroke:s,'stroke-width':5},g)}
 if(p.prop==='step'){const top=Math.max(P.toR[1],P.anR[1]);let h=FLOOR-top-4;if(h<8)h=26;el('rect',{x:P.toR[0]-16,y:FLOOR-h,width:86,height:h,rx:3,fill:c,stroke:s},g)}
 if(p.prop==='ball'){el('circle',{cx:P.toR[0]-6,cy:FLOOR-6,r:6,fill:'#d2553f'},g)}
 if(p.prop==='band'){el('path',{d:`M${P.wrR[0]} ${P.wrR[1]}L${p.bandX||330} ${P.wrR[1]}`,stroke:'#d2553f','stroke-width':2.5,'stroke-dasharray':'5 4'},g);el('rect',{x:(p.bandX||330),y:P.wrR[1]-40,width:8,height:80,fill:c},g)}
 if(p.prop==='stick'){const a=P.wrL,b=[P.wrL[0]+(P.wrR[0]-P.wrL[0])*1+0.01,P.wrL[1]];el('line',{x1:P.wrL[0]-14,y1:P.wrL[1],x2:P.wrL[0]+14,y2:P.wrL[1],stroke:'#C8A96A','stroke-width':4},g)}
};
Figure.prototype.reset=function(){this.ref=null;this.lift0=0};
Figure.prototype.render=function(p,anchor,fix){
 if(p.view==='face')return this.renderFace(p);
 if(this.face){this.face.remove();this.face=null}
 const P=place(fk(p),anchor,fix,anchor?(p.__lift||0)-(this.lift0||0):(p.__lift||0));this.last=P;if(!this.ref){this.ref=JSON.parse(JSON.stringify(P));this.lift0=p.__lift||0}this.drawProps(p,this.ref);
 const b=this.body;b.innerHTML='';const side=p.view!=='front';const W=this.small?13:15;
 const seg=(a,c,w,col,op,no)=>{if(!no&&w>4)el('line',{x1:a[0],y1:a[1],x2:c[0],y2:c[1],stroke:'#6f5a35','stroke-width':w+3,'stroke-linecap':'round',opacity:op==null?1:op},b);return el('line',{x1:a[0],y1:a[1],x2:c[0],y2:c[1],stroke:col,'stroke-width':w,'stroke-linecap':'round',opacity:op==null?1:op},b)};
 const far=side?'L':'L',near=side?'R':'R',farCol='#9C845A',col=`url(#${this.gid})`,fo=side?.75:1;
 const hl=p.hl||'';const glow=(a,c,w)=>{const e=seg(a,c,w+12,'#3ee0b4',.55,1);e.setAttribute('filter',`url(#${this.fid})`)};
 // highlight muscles
 const H={thigh:[['hpR','knR'],['hpL','knL']],calf:[['knR','anR'],['knL','anL']],arm:[['shR','elR'],['shL','elL']],forearm:[['elR','wrR'],['elL','wrL']],back:[['pel','mid'],['mid','chest']],low:[['pel','mid']],upper:[['mid','chest']],neck:[['chest','neck']],belly:[['pel','mid']],glute:[['pel','hpR']],shoulder:[['chest','shR'],['chest','shL']],foot:[['anR','toR'],['anL','toL']]};
 (H[hl]||[]).forEach(([a,c])=>{if(P[a]&&P[c])glow(P[a],P[c],W)});
 // ---- human-shaped body: tapered limbs, shaped torso, real head ----
 const OUT='#6f5a35';
 const nrm=(a,c)=>{const dx=c[0]-a[0],dy=c[1]-a[1],l=Math.hypot(dx,dy)||1;return [-dy/l,dx/l]};
 const cap=(a,c,w1,w2,f,o)=>{const n=nrm(a,c),h1=w1/2,h2=w2/2,op=o==null?1:o;
  el('path',{d:`M${a[0]+n[0]*h1} ${a[1]+n[1]*h1}L${c[0]+n[0]*h2} ${c[1]+n[1]*h2}L${c[0]-n[0]*h2} ${c[1]-n[1]*h2}L${a[0]-n[0]*h1} ${a[1]-n[1]*h1}Z`,fill:f,opacity:op},b);
  el('circle',{cx:a[0],cy:a[1],r:h1,fill:f,opacity:op},b);el('circle',{cx:c[0],cy:c[1],r:h2,fill:f,opacity:op},b)};
 const part=(a,c,w1,w2,f,o)=>{if(!a||!c)return;cap(a,c,w1+3,w2+3,OUT,o==null?1:o);cap(a,c,w1,w2,f,o)};
 const limb=(s,c,o)=>{part(P['hp'+s],P['kn'+s],W+8,W+1,c,o);part(P['kn'+s],P['an'+s],W+1,W-5,c,o);part(P['he'+s]||P['an'+s],P['to'+s],W-5,W-8,c,o)};
 const arm=(s,c,o)=>{part(P['sh'+s],P['el'+s],W+1,W-3,c,o);part(P['el'+s],P['wr'+s],W-3,W-6,c,o);part(P['wr'+s],P['hd'+s],W-5,W-8,c,o)};
 if(side){limb('L',farCol,fo);arm('L',farCol,fo)}else{limb('L',col);limb('R',col)}
 // torso
 if(side){
  const n1=nrm(P.pel,P.mid),n2=nrm(P.mid,P.chest),bl=(p.belly||0)*7;
  const q=[[P.pel[0]+n1[0]*(15+bl*.4),P.pel[1]+n1[1]*(15+bl*.4)],[P.mid[0]+n2[0]*(14+bl),P.mid[1]+n2[1]*(14+bl)],[P.chest[0]+n2[0]*18,P.chest[1]+n2[1]*18],[P.chest[0]-n2[0]*16,P.chest[1]-n2[1]*16],[P.mid[0]-n2[0]*14,P.mid[1]-n2[1]*14],[P.pel[0]-n1[0]*18,P.pel[1]-n1[1]*18]];
  const d='M'+q.map(x=>x[0]+' '+x[1]).join('L')+'Z';el('path',{d,fill:OUT,stroke:OUT,'stroke-width':9,'stroke-linejoin':'round'},b);el('path',{d,fill:col,stroke:col,'stroke-width':6,'stroke-linejoin':'round'},b);
 }else{
  const perp=nrm(P.mid,P.chest).map(v=>-v),ww=L.shw*.8;const wR=[P.mid[0]+perp[0]*ww,P.mid[1]+perp[1]*ww],wL=[P.mid[0]-perp[0]*ww,P.mid[1]-perp[1]*ww];
  const hR=[P.hpR[0]+perp[0]*8,P.hpR[1]+perp[1]*8],hL=[P.hpL[0]-perp[0]*8,P.hpL[1]-perp[1]*8];
  const d=`M${P.shL[0]} ${P.shL[1]}L${P.shR[0]} ${P.shR[1]}Q${P.shR[0]-perp[0]*2} ${(P.shR[1]+wR[1])/2} ${wR[0]} ${wR[1]}L${hR[0]} ${hR[1]}L${hL[0]} ${hL[1]}L${wL[0]} ${wL[1]}Q${P.shL[0]+perp[0]*2} ${(P.shL[1]+wL[1])/2} ${P.shL[0]} ${P.shL[1]}Z`;
  el('path',{d,fill:OUT,stroke:OUT,'stroke-width':W+3,'stroke-linejoin':'round'},b);el('path',{d,fill:col,stroke:col,'stroke-width':W,'stroke-linejoin':'round'},b);
  el('path',{d:`M${(P.chest[0]+P.mid[0])/2} ${(P.chest[1]+P.mid[1])/2+8}v1`,stroke:'#9C845A','stroke-width':3,'stroke-linecap':'round'},b);
 }
 part(P.chest,P.neck,W-1,W-3,col);
 // head
 const HX=P.head[0],HY=P.head[1],rx=L.hr*.95,ry=L.hr*1.12,ink='#24403A',hair='#3b2f22';
 if(side){
  const f=P.fwd,up=[f[1],-f[0]];
  el('ellipse',{cx:HX-f[0]*2,cy:HY-2,rx:rx+2.5,ry:ry+2,fill:OUT},b);el('ellipse',{cx:HX-f[0]*2,cy:HY-2,rx:rx+1,ry:ry+.5,fill:hair},b);el('ellipse',{cx:HX+f[0]*2,cy:HY+1.5,rx:rx-1,ry:ry-1.5,fill:col},b);
  el('ellipse',{cx:HX-f[0]*2,cy:HY+1,rx:2.8,ry:4.2,fill:'#b99a63'},b);
  el('circle',{cx:HX+f[0]*9,cy:HY+f[1]*9-3,r:2.2,fill:ink},b);
  el('path',{d:`M${HX+f[0]*rx} ${HY-2}l${f[0]*4} 5l${-f[0]*4} 1`,stroke:OUT,'stroke-width':1.6,fill:col,'stroke-linejoin':'round'},b);
  el('path',{d:`M${HX+f[0]*(rx-5)} ${HY+9}l${f[0]*4} 0`,stroke:ink,'stroke-width':1.6,'stroke-linecap':'round'},b);
 }else{
  const ang=rad((p.hr||0)*70),X=a0=>HX+rx*Math.sin(rad(a0)+ang),Z=a0=>Math.cos(rad(a0)+ang);
  const ear=(g,front)=>{const z=Z(90*g);if((z>=0)===front&&z>-.55)el('ellipse',{cx:X(90*g)-g*1.5*Math.cos(ang),cy:HY+1,rx:3.2*Math.max(.35,Math.abs(Math.sin(rad(90*g)+ang)))+.6*(1-Math.abs(Math.sin(rad(90*g)+ang)))*4,ry:6,fill:'#b99a63',stroke:OUT,'stroke-width':1},b)};
  ear(-1,false);ear(1,false);
  el('ellipse',{cx:HX,cy:HY-2,rx:rx+2.5,ry:ry+2.5,fill:OUT},b);el('ellipse',{cx:HX,cy:HY-2,rx:rx+1,ry:ry+1,fill:hair},b);el('ellipse',{cx:HX+Math.sin(ang)*1.5,cy:HY+2.5,rx:rx-1,ry:ry-2.5,fill:col},b);
  for(const a0 of [-28,28]){if(Z(a0)>.15){const w=2.2*Math.max(.4,Z(a0));el('ellipse',{cx:X(a0)*1+0,cy:HY-2,rx:w,ry:2.3,fill:ink},b)}}
  const nx=X(0),ns=Math.sin(ang);el('path',{d:`M${nx} ${HY-1}L${nx+ns*5} ${HY+6}L${nx-ns*1} ${HY+7}`,stroke:OUT,'stroke-width':1.6,fill:'none','stroke-linejoin':'round'},b);
  const mx=X(0),mw=5*Math.max(.35,Math.cos(ang));el('path',{d:`M${mx-mw} ${HY+11}q${mw} 2.5 ${mw*2} 0`,stroke:ink,'stroke-width':1.6,fill:'none'},b);
  ear(-1,true);ear(1,true);
  if(Math.abs(p.hr||0)>.02||p.rotHint){const tx=HX,ty=HY-ry-18;el('circle',{cx:tx,cy:ty,r:9,fill:'#fff',stroke:'#0e7c66','stroke-width':1.5,opacity:.95},b);const va=[Math.sin(ang),Math.cos(ang)];el('path',{d:`M${tx+va[0]*13} ${ty+va[1]*13}L${tx+va[1]*4} ${ty-va[0]*4}L${tx-va[1]*4} ${ty+va[0]*4}Z`,fill:'#0e7c66'},b);el('circle',{cx:tx,cy:ty,r:3,fill:'#0e7c66'},b)}
 }
 if(side){limb('R',col);arm('R',col)}else{arm('L',col);arm('R',col)}
 if(hl==='pelvis'){const e=el('circle',{cx:P.pel[0],cy:P.pel[1],r:14,fill:'#3ee0b4',opacity:.6},b)}
 return P;
};
// Face for facial-nerve and jaw exercises
Figure.prototype.renderFace=function(p){
 this.props.innerHTML='';this.body.innerHTML='';const b=this.body;const c='#E9DCC2',ink='#24403A';
 const cx=200,cy=175,jaw=p.jaw||0,sm=p.smile||0,smL=p.smileL==null?sm:p.smileL,smR=p.smileR==null?sm:p.smileR,br=p.brow||0,ey=p.eyes||0,pk=p.pucker||0,pf=p.puff||0,sn=p.sneer||0,jx=p.jx||0,fr=p.frown||0;
 el('ellipse',{cx,cy:cy+jaw*10,rx:92+pf*6,ry:118+jaw*12,fill:c},b);
 // cheeks
 if(pf>0.05){el('ellipse',{cx:cx-58,cy:cy+40,rx:22*pf+4,ry:18*pf+3,fill:'#e7a98f',opacity:.6},b);el('ellipse',{cx:cx+58,cy:cy+40,rx:22*pf+4,ry:18*pf+3,fill:'#e7a98f',opacity:.6},b)}
 // brows
 const by=cy-52-br*14+fr*6;el('path',{d:`M${cx-62} ${by+6+fr*4}Q${cx-40} ${by-8} ${cx-16} ${by+2+fr*8}`,stroke:ink,'stroke-width':6,fill:'none','stroke-linecap':'round'},b);
 el('path',{d:`M${cx+16} ${by+2+fr*8}Q${cx+40} ${by-8} ${cx+62} ${by+6+fr*4}`,stroke:ink,'stroke-width':6,fill:'none','stroke-linecap':'round'},b);
 // eyes
 for(const sx of [-1,1]){const ex=cx+sx*38,eyv=cy-25;const h=Math.max(1.2,11*(1-ey));el('ellipse',{cx:ex,cy:eyv,rx:15,ry:h,fill:'#fff',stroke:ink,'stroke-width':2},b);if(ey<.8)el('circle',{cx:ex,cy:eyv,r:Math.min(6,h),fill:ink},b)}
 // nose
 el('path',{d:`M${cx} ${cy-14}L${cx-10} ${cy+26-sn*5}Q${cx} ${cy+32-sn*6} ${cx+10} ${cy+26-sn*5}`,stroke:ink,'stroke-width':3,fill:'none','stroke-linejoin':'round'},b);
 if(sn>.1){el('path',{d:`M${cx-16} ${cy+10}l6 6M${cx+16} ${cy+10}l-6 6`,stroke:ink,'stroke-width':2,opacity:sn},b)}
 // mouth
 const my=cy+62+jaw*20,mw=(40-pk*22),lx=cx-mw+jx*14,rx=cx+mw+jx*14,ly=my-smL*14,ry=my-smR*14;const open=jaw*34;
 if(open>2){el('path',{d:`M${lx} ${ly}Q${cx+jx*14} ${my+open*1.4+sm*6} ${rx} ${ry}Q${cx+jx*14} ${my-4} ${lx} ${ly}Z`,fill:'#6b2a2a',stroke:ink,'stroke-width':3},b);el('path',{d:`M${lx+8} ${ly+3}Q${cx+jx*14} ${my+4} ${rx-8} ${ry+3}`,stroke:'#fff','stroke-width':5,fill:'none',opacity:Math.max(smL,smR)>.3?1:0},b)}
 else{el('path',{d:`M${lx} ${ly}Q${cx+jx*14} ${my+12*(smL+smR)/2+2} ${rx} ${ry}`,stroke:ink,'stroke-width':pk>.3?7:4,fill:'none','stroke-linecap':'round'},b)}
 if(p.tongue){el('circle',{cx:cx,cy:cy+48,r:4,fill:'#d2553f'},b)}
 // ears
 el('ellipse',{cx:cx-95,cy:cy-5,rx:10,ry:22,fill:c},b);el('ellipse',{cx:cx+95,cy:cy-5,rx:10,ry:22,fill:c},b);
 if(p.hl==='nerve'){el('path',{d:`M${cx-92} ${cy+4}C${cx-70} ${cy-20} ${cx-60} ${cy-50} ${cx-40} ${cy-60}M${cx-92} ${cy+4}C${cx-70} ${cy+10} ${cx-55} ${cy+20} ${cx-40} ${cy+50}M${cx-92} ${cy+4}C${cx-75} ${cy+30} ${cx-60} ${cy+60} ${cx-35} ${cy+90}`,stroke:'#ffd75e','stroke-width':3,fill:'none',opacity:.85},b)}
 return null;
};
window.ExFig={Figure,pose,lerp,fk,POS};
})();
