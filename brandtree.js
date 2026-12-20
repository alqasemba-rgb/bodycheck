// Remedy "Tree of the Body" scene: velvet green, rotating arabesque ring,
// canopy above the Vitruvian square, interlaced roots below. Exposes window.RemedyTree(VIT, points) -> svg string
(function(){
  var seed=7;function R(){seed=(seed*9301+49297)%233280;return seed/233280;}
  function f(n){return n.toFixed(1);}
  // ---------- canopy (mirrored so it stays ordered) ----------
  function branch(out,x,y,ang,len,w,depth,side){
    var x2=x+Math.cos(ang)*len,y2=y+Math.sin(ang)*len;
    var bend=(R()-.5)*len*.25*side;
    var cx=(x+x2)/2+Math.cos(ang+Math.PI/2)*bend,cy=(y+y2)/2+Math.sin(ang+Math.PI/2)*bend;
    out.b.push({d:'M'+f(x)+' '+f(y)+' Q'+f(cx)+' '+f(cy)+' '+f(x2)+' '+f(y2),w:w});
    if(depth<=0||len<10){leafCluster(out,x2,y2,ang);return;}
    var spread=.30+R()*.10;
    branch(out,x2,y2,ang-spread,len*(.80+R()*.05),w*.70,depth-1,side);
    branch(out,x2,y2,ang+spread,len*(.78+R()*.05),w*.66,depth-1,side);
    if(depth>3&&R()>.55)branch(out,x2,y2,ang+(R()-.5)*.2,len*.55,w*.5,depth-2,side);
    if(depth<=4)leafCluster(out,x2,y2,ang);
  }
  function leafCluster(out,x,y,ang){
    var n=3+((R()*3)|0);
    for(var i=0;i<n;i++){var a=ang+(R()-.5)*2.6,r=5+R()*12;
      out.l.push({x:x+Math.cos(a)*r,y:y+Math.sin(a)*r,rot:a*57.3+90,s:.75+R()*.6});}
  }
  // ---------- roots: flowing ribbons that cross each other (knot-like) ----------
  function roots(){
    var o='',cx=500,top=720,ribs=[],fine=[];
    for(var k=0;k<4;k++){
      [-1,1].forEach(function(sd){
        var x0=cx+sd*(8+k*12),y0=top,
            xo=cx+sd*(110+k*68),yo=790+k*22,
            xi=cx-sd*(30+k*34),yi=880+k*18,
            xe=cx-sd*(150+k*40),ye=840+k*26;
        ribs.push('M'+f(x0)+' '+f(y0)+' C'+f(x0)+' '+f(y0+40)+' '+f(xo-sd*40)+' '+f(yo-30)+' '+f(xo)+' '+f(yo)+
          ' C'+f(xo+sd*40)+' '+f(yo+34)+' '+f(xi+sd*60)+' '+f(yi+30)+' '+f(xi)+' '+f(yi)+
          ' C'+f(xi-sd*50)+' '+f(yi-24)+' '+f(xe+sd*30)+' '+f(ye+40)+' '+f(xe)+' '+f(ye));
      });
    }
    for(var i=0;i<34;i++){var ang=Math.PI*(.28+R()*.44),r0=330+R()*70,sx=cx+Math.cos(ang)*r0,sy=500+Math.sin(ang)*r0,
      ex=cx+Math.cos(ang)*(r0+30+R()*40),ey=500+Math.sin(ang)*(r0+30+R()*40);
      fine.push('M'+f(sx)+' '+f(sy)+' Q'+f((sx+ex)/2+(R()-.5)*30)+' '+f((sy+ey)/2+(R()-.5)*30)+' '+f(ex)+' '+f(ey));}
    fine.forEach(function(d){o+='<path class="rl" d="'+d+'"/>';});
    // draw each ribbon fully (outer gold then inner velvet) one after another, so later ones pass over earlier ones = woven look
    ribs.forEach(function(d){o+='<path class="rb" d="'+d+'"/><path class="ri" d="'+d+'"/>';});
    return o;
  }
  // ---------- arabesque ring ----------
  function star8(x,y,r){
    var s1='',s2='';
    for(var k=0;k<4;k++){var a=k*Math.PI/2,b=a+Math.PI/4;
      s1+=(k?'L':'M')+f(x+r*Math.cos(a))+' '+f(y+r*Math.sin(a));
      s2+=(k?'L':'M')+f(x+r*Math.cos(b))+' '+f(y+r*Math.sin(b));}
    return '<path class="st" d="'+s1+'Z'+s2+'Z"/>';
  }
  function ring(){
    var o='<g class="spin">',R1=478,R2=452,N=24;
    o+='<circle class="rg1" r="'+(R1+14)+'"/><circle class="rg2" r="'+(R1+6)+'"/><circle class="rg2" r="'+(R2-8)+'"/><circle class="rg1" r="'+(R2-16)+'"/>';
    for(var k=0;k<N;k++){
      var a=k*2*Math.PI/N,a2=(k+.5)*2*Math.PI/N,rm=(R1+R2)/2;
      o+=star8(Math.cos(a)*rm,Math.sin(a)*rm,11);
      // interlaced lens between stars (two crossing arcs)
      var x1=Math.cos(a)*rm,y1=Math.sin(a)*rm,a3=(k+1)*2*Math.PI/N,x3=Math.cos(a3)*rm,y3=Math.sin(a3)*rm;
      var mxo=Math.cos(a2)*(R1+4),myo=Math.sin(a2)*(R1+4),mxi=Math.cos(a2)*(R2-4),myi=Math.sin(a2)*(R2-4);
      o+='<path class="ar" d="M'+f(x1)+' '+f(y1)+' Q'+f(mxo)+' '+f(myo)+' '+f(x3)+' '+f(y3)+'"/>';
      o+='<path class="ar" d="M'+f(x1)+' '+f(y1)+' Q'+f(mxi)+' '+f(myi)+' '+f(x3)+' '+f(y3)+'"/>';
      o+='<circle class="dt" cx="'+f(Math.cos(a2)*rm)+'" cy="'+f(Math.sin(a2)*rm)+'" r="2.6"/>';
    }
    for(var d=0;d<96;d++){var b=d*2*Math.PI/96;o+='<circle class="dt2" cx="'+f(Math.cos(b)*(R2-24))+'" cy="'+f(Math.sin(b)*(R2-24))+'" r="1.3"/>';}
    return o+'</g>';
  }
  function canopySVG(){seed=7;var out={b:[],l:[]};
    [-1.35,-1.0,-.62,-.25,.25,.62,1.0,1.35].forEach(function(o){var ang=-Math.PI/2+o,L=(Math.abs(o)>1.1?62:Math.abs(o)>.8?72:80);
      branch(out,500+o*38,336+Math.abs(o)*6,ang,L,7.5-Math.abs(o)*1.6,6,o<0?1:-1);});
    var c='';out.b.forEach(function(s){c+='<path class="br" style="stroke-width:'+f(Math.max(.8,s.w))+'" d="'+s.d+'"/>';});
    out.l.forEach(function(l){c+='<ellipse class="lf" cx="'+f(l.x)+'" cy="'+f(l.y)+'" rx="'+f(2.8*l.s)+'" ry="'+f(7*l.s)+'" transform="rotate('+f(l.rot)+' '+f(l.x)+' '+f(l.y)+')"/>';});
    return c;}
  function trunkSVG(){ // braided trunk from roots (y720) up to the crown (y336)
    var o='',strands=4;
    for(var s=0;s<strands;s++){var d='',ph=s*Math.PI/2;
      for(var y=722;y>=336;y-=6){var t=(722-y)/386,w=34-14*Math.sin(t*Math.PI)*0+(-12*t),x=500+Math.sin(t*Math.PI*3+ph)*w;
        d+=(y===722?'M':'L')+f(x)+' '+f(y);}
      o+='<path class="rb" d="'+d+'"/><path class="ri" d="'+d+'"/>';}
    return o;}
  function pointsSVG(P,ox,oy,sc){var pts='';
    P.forEach(function(p,i){var x=ox+p.x*sc,y=oy+p.y*sc;
      pts+='<g class="vp" data-go="'+p.t+'" tabindex="0" role="button" aria-label="'+p.n+'" style="--d:'+(i*.35)+'s"><title>'+p.n+'</title>'+
        '<circle class="hit" cx="'+f(x)+'" cy="'+f(y)+'" r="22"/><circle class="ring" cx="'+f(x)+'" cy="'+f(y)+'" r="6"/><circle class="dot" cx="'+f(x)+'" cy="'+f(y)+'" r="5"/></g>';});
    return pts;}
  var DEFS='<defs><clipPath id="tclip"><circle cx="500" cy="500" r="430"/></clipPath>'+
    '<clipPath id="aclip" clip-rule="evenodd"><path clip-rule="evenodd" d="M70 500a430 430 0 1 0 860 0a430 430 0 1 0-860 0Z M292 318H708V722H292Z"/></clipPath>'+
    '<radialGradient id="tglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f3dfa8" stop-opacity=".16"/><stop offset="1" stop-color="#f3dfa8" stop-opacity="0"/></radialGradient></defs>';
  window.RemedyTreeOption=function(mode,VIT,P){
    var man='<image class="man" href="'+VIT+'" x="250" y="230" width="500" height="497"/>';
    if(mode==='M'){ // the man alone inside the turning arabesque ring (medallion)
      return '<svg class="tree" viewBox="0 0 1000 1000">'+DEFS+'<circle cx="500" cy="500" r="498" fill="#17302a"/><g transform="translate(500 500)">'+ring()+'</g><circle cx="500" cy="500" r="430" fill="url(#tglow)"/>'+man+pointsSVG(P,250,230,.5)+'</svg>';}
    if(mode==='A'){ // tree around the man: crown above the square, roots below
      return '<svg class="tree" viewBox="0 0 1000 1000">'+DEFS+'<g transform="translate(500 500)">'+ring()+'</g><circle cx="500" cy="500" r="430" fill="url(#tglow)"/>'+
        '<g clip-path="url(#aclip)"><g transform="translate(500 330) scale(1.18) translate(-500 -330)">'+canopySVG()+'</g>'+roots()+'</g>'+man+pointsSVG(P,250,230,.5)+'</svg>';}
    if(mode==='B'){ // tree medallion on top, the man in the turning ring directly below
      return '<svg class="tree" viewBox="0 0 1000 1250">'+DEFS+
        '<g transform="translate(500 300) scale(.56) translate(-500 -528)"><g clip-path="url(#tclip)">'+canopySVG()+trunkSVG()+roots()+'</g><circle cx="500" cy="500" r="440" class="rg1" style="fill:none"/><circle cx="500" cy="500" r="452" class="rg2" style="fill:none"/></g>'+
        '<line class="ground" x1="500" y1="560" x2="500" y2="600"/>'+
        '<g transform="translate(500 890) scale(.62) translate(-500 -500)"><g transform="translate(500 500)">'+ring()+'</g><circle cx="500" cy="500" r="430" fill="url(#tglow)"/>'+man+pointsSVG(P,250,230,.5)+'</g></svg>';}
    // C: big tree, the man in a small turning medallion in the corner
    return '<svg class="tree" viewBox="0 0 1000 1250">'+DEFS+
      '<g transform="translate(560 520) scale(1.02) translate(-500 -528)">'+canopySVG()+trunkSVG()+roots()+'</g>'+
      '<g transform="translate(250 1000) scale(.42) translate(-500 -500)"><circle cx="500" cy="500" r="500" fill="#18302a"/><g transform="translate(500 500)">'+ring()+'</g><circle cx="500" cy="500" r="430" fill="url(#tglow)"/>'+man+pointsSVG(P,250,230,.5)+'</g></svg>';
  };
  window.RemedyTree=function(VIT,P){
    seed=7;var out={b:[],l:[]};
    // canopy: five main limbs rising from the top of the square (the man is the trunk)
    var base=[];
    [-1.35,-1.0,-.62,-.25,.25,.62,1.0,1.35].forEach(function(o,i){
      var ang=-Math.PI/2+o,L=(Math.abs(o)>1.1?62:Math.abs(o)>.8?72:80);
      base.push([500+o*38,336+Math.abs(o)*6,ang,L,7.5-Math.abs(o)*1.6,o<0?1:-1]);});
    base.forEach(function(b){branch(out,b[0],b[1],b[2],b[3],b[4],6,b[5]);});
    var can='';
    out.b.forEach(function(s){can+='<path class="br" style="stroke-width:'+f(Math.max(.8,s.w))+'" d="'+s.d+'"/>';});
    out.l.forEach(function(l){can+='<ellipse class="lf" cx="'+f(l.x)+'" cy="'+f(l.y)+'" rx="'+f(2.8*l.s)+'" ry="'+f(7*l.s)+'" transform="rotate('+f(l.rot)+' '+f(l.x)+' '+f(l.y)+')"/>';});
    var pts='';
    P.forEach(function(p,i){var x=250+p.x*.5,y=230+p.y*.5;
      pts+='<g class="vp" data-go="'+p.t+'" tabindex="0" role="button" aria-label="'+p.n+'" style="--d:'+(i*.35)+'s"><title>'+p.n+'</title>'+
        '<circle class="hit" cx="'+f(x)+'" cy="'+f(y)+'" r="22"/><circle class="ring" cx="'+f(x)+'" cy="'+f(y)+'" r="6"/><circle class="dot" cx="'+f(x)+'" cy="'+f(y)+'" r="5"/>'+
        '<g class="tip"><rect x="'+f(x-58)+'" y="'+f(y-58)+'" width="116" height="40" rx="20"/><text x="'+f(x)+'" y="'+f(y-31)+'">'+p.n+'</text></g></g>';});
    return '<svg class="tree" viewBox="0 0 1000 1000" aria-label="Remedy — tree of the body">'+
      '<defs><clipPath id="tclip"><circle cx="500" cy="500" r="430"/></clipPath><clipPath id="cclip"><rect x="0" y="0" width="1000" height="352"/></clipPath>'+
      '<radialGradient id="tglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f3dfa8" stop-opacity=".16"/><stop offset="1" stop-color="#f3dfa8" stop-opacity="0"/></radialGradient></defs>'+
      '<g transform="translate(500 500)">'+ring()+'</g>'+
      '<circle cx="500" cy="500" r="430" fill="url(#tglow)"/>'+
      '<g clip-path="url(#tclip)"><g clip-path="url(#cclip)"><g class="canopy">'+can+'</g></g><g class="roots">'+roots()+'</g></g>'+
      '<line class="ground" x1="300" y1="719" x2="700" y2="719"/>'+
      '<image class="man" href="'+VIT+'" x="250" y="230" width="500" height="497"/>'+
      pts+'</svg>';
  };
})();
