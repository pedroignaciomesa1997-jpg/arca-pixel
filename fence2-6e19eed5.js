/* ===== VALLAS 2: definicion, textura, sombras proyectadas y apoyo en el terreno =====
   - madera con veta a lo largo, nudos y clavos; contorno limpio sin manchas
   - sombra proyectada real (silueta de la valla sobre el piso, hacia abajo a la derecha), en una sola capa
     para que no se oscurezca doble donde se cruzan postes y travesanos
   - cada poste se apoya en el terreno que tiene abajo: pasto, monticulo de arena o nieve, piedritas, tierra
   - en la nieve los postes y travesanos llevan nieve encima
   Solo cambia el dibujo: no toca reglas, precios ni datos. */
(()=>{if(typeof FSD==='undefined'||!FSD[1]||!FSD[1]._raw)return;
const SX=.55,SY=.36,SHA=.3;
const C2=new Map(),REGP=new Map();let dirty=true,frame=0,SHC=null,lastSig='',BB=null;
const OFF=window.FENCE2_OFF;if(OFF)return;
/* ---------- materiales ---------- */
let BSEED=0;
const fmat0=fmat;
fmat=function(M,x,y,a,b,L){
  if(M.t==='wood'){const c=M._c||(M._c=FH(M.c));let f=1;const sd=BSEED+(M.sd||0)*17;
    const n=vnoise(b/15+sd*.37,a*2.2,71),gl=Math.sin((a*2.6+n*1.3+sd*.13)*6.283);
    if(gl>.78)f*=.84;else if(gl>.55)f*=.93;else if(gl<-.7)f*=1.06;
    f*=.95+vnoise(a*5+sd,b/28,72)*.1;f*=.985+rnd(x*7+y*13)*.03;
    const kc=Math.floor((b+sd*5)/34);if(rnd(kc*31+sd*7)<.32){const kb=kc*34+17-sd*5+(rnd(kc*13+sd)-.5)*8,ka=.3+rnd(kc*17+sd)*.4,d=Math.hypot((b-kb)/2.4,(a-ka)*7);if(d<1)f*=.6;else if(d<1.9)f*=.86}
    if(b<1)f*=.9;return[c,f*(L||1)]}
  return fmat0(M,x,y,a,b,L)};
const fbar0=fbar;
fbar=function(g,x,y,w,h,M,v,round){BSEED=(Math.round(x)*13+Math.round(y)*7+Math.round(w)*3+Math.round(h))%97;fbar0(g,x,y,w,h,M,v,round);
  /* clavos en travesanos de madera/pintura, cerca de cada punta (los postes tapan la punta misma) */
  if(!v&&(M.t==='wood'||M.t==='paint'||M.t==='log')&&h>=4&&w>=26){const yy=Math.round(y+h/2-1);for(const xx of[Math.round(x)+7,Math.round(x+w)-8]){g.fillStyle='rgba(34,24,20,.85)';g.fillRect(xx,yy,1,1);g.fillStyle='rgba(255,240,210,.45)';g.fillRect(xx,yy-1,1,1)}}};
/* las sombras viejas (franjas planas) se reemplazan por la capa proyectada */
fshadow=function(){};fpshadow=function(){};
/* ---------- terreno ---------- */
function ter1(x,y){const t=tileAt({x,y});if(t<0||!S.own[t])return null;return S.ter[t]==='w'?null:(S.ter[t]||'p')}
/* el cerco de afuera esta parado en el borde: toma el terreno de la casilla de adentro mas cercana */
function terAt(x,y){return ter1(x,y)||ter1(x,y-14)||ter1(x,y+12)||ter1(x-14,y)||ter1(x+14,y)||(ter1(x,y)===null&&tileAt({x,y})>=0&&S.ter[tileAt({x,y})]==='w'?'w':'o')}
let GD=null,GDK='';
function sampleCol(g,x,y){try{const bg=g&&g!==cx&&g.canvas&&g.canvas.width===CW&&g.canvas.height===CH,src=bg?g:(groundC&&groundC.getContext('2d'));if(!src)return null;
  const key=(bg?'b':'g')+GVER+'|'+CW+'x'+CH;if(key!==GDK){GD=src.getImageData(0,0,CW,CH).data;GDK=key}/* una sola lectura del piso por armado */
  const pts=[[-7,3],[7,4],[0,6],[-4,8],[5,9]],cs=[];
  for(const[dx,dy]of pts){const px=Math.round(x+dx),py=Math.round(y+dy);if(px<0||py<0||px>=CW||py>=CH)continue;const j=(py*CW+px)*4;if(GD[j+3]>200)cs.push([GD[j],GD[j+1],GD[j+2]])}
  if(!cs.length)return null;cs.sort((a,b)=>(a[0]+a[1]+a[2])-(b[0]+b[1]+b[2]));return cs[cs.length>>1]}catch(_){return null}}
/* que hay de verdad en el piso delante del pie (sirve en los bordes entre terrenos, donde la casilla dice una cosa y se ve otra) */
function cls(c,fb){if(!c)return fb;const[r,g,b]=c,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(r+g+b)/3;
  if(l>178&&mx-mn<46)return'n';if(g>r+6&&g>b+6)return'p';if(r>140&&r>b+45&&g>b+20)return'a';return fb==='n'||fb==='p'||fb==='a'?'r':(fb||'o')}
const FALL={p:[70,130,52],a:[222,186,124],n:[226,236,246],r:[118,116,112],c:[128,98,70],o:[120,112,100]};
const sh=(c,f)=>`rgb(${FCL(c[0]*f)},${FCL(c[1]*f)},${FCL(c[2]*f)})`;
/* apoyo del poste (o de un pie de muro) en el terreno; se dibuja delante de la base */
const SNP=[[246,250,255],[226,236,248],[196,212,232]];
function contact(g,x,by,w,ter,col,sd){x=Math.round(x);by=Math.round(by);const c=col||FALL[ter]||FALL.o;
  if(ter==='p'){/* matitas de pasto que tapan el pie */const B=[[-w/2-1,5],[-w/2+1,7],[-w/2+3,4],[w/2-3,5],[w/2-1,6],[w/2+1,4],[0,3]];
    B.forEach(([dx,hh],i)=>{if(rnd(sd*7+i*13)<.2)return;const X=Math.round(x+dx),H=hh+Math.floor(rnd(sd+i)*3),lean=rnd(sd*3+i)<.5?-1:1;
      for(let k=0;k<H;k++){const xx=X+(k>H*.6?lean:0);g.fillStyle=sh(c,k===H-1?1.9:k>H*.5?1.55:k>1?1.25:.9);g.fillRect(xx,by-k+1,1,1)}
      g.fillStyle=sh(c,.6);g.fillRect(X+(lean>0?-1:1),by+1,1,1)})}
  else if(ter==='n'||ter==='a'){/* nieve o arena que se junta contra el pie: baja, despareja y del mismo color que el piso, sin borde oscuro */
    const sn=ter==='n',R=w/2+(sn?2:2),H=sn?2:2,base=sn?[Math.max(c[0],228),Math.max(c[1],234),Math.max(c[2],244)]:c;
    for(let xx=-Math.ceil(R);xx<=R;xx++){const t=Math.abs(xx)/R;if(t>1)continue;const top=-Math.round(H*(1-t*t)*(.75+.5*vnoise(xx/2+sd,1,63)));
      for(let yy=top;yy<=0;yy++){const f=yy===top?(sn?1.08:1.1):yy===0?.97:1.01;let col2=[base[0]*f,base[1]*f,base[2]*f];
        if(sn&&yy===top)col2=[Math.max(col2[0],236),Math.max(col2[1],242),Math.max(col2[2],250)];g.fillStyle=sh(col2,1);g.fillRect(x+xx,by+yy,1,1)}}}
  else{/* piedra, tierra o afuera: piedritas sueltas y un poco de tierra removida */
    for(let xx=-w/2-1;xx<=w/2+1;xx++){if(rnd(sd*5+xx*3)<.45)continue;g.fillStyle=sh(c,.8);g.fillRect(Math.round(x+xx),by+1,1,1)}
    for(let i=0;i<3;i++){if(rnd(sd*11+i*5)<.25)continue;const X=Math.round(x+(i-1)*(w/2+3)+(rnd(sd+i*3)-.5)*3),s=1+Math.floor(rnd(sd*5+i)*2),pc=[c[0]*1.3+24,c[1]*1.3+22,c[2]*1.3+20];
    g.fillStyle='rgba(14,10,18,.45)';g.fillRect(X,by+2,s+1,1);g.fillStyle=sh(pc,.82);g.fillRect(X,by,s+1,2);g.fillStyle=sh(pc,1.08);g.fillRect(X,by,s,1)}}}
/* ---------- procesado: contorno limpio, luz de bordes y nieve encima ---------- */
function proc(c,ex){const w=c.width,h=c.height,x=c.getContext('2d'),im=x.getImageData(0,0,w,h),d=im.data,A=new Uint8Array(w*h);
  for(let i=0;i<w*h;i++)A[i]=d[i*4+3]>=150?1:0;
  const sol=(px,py)=>{if(px<ex.x0||px>=ex.x1||py<ex.y0||py>=ex.y1)return 2;if(px<0||py<0||px>=w||py>=h)return 0;return A[py*w+px]};
  if(ex.snow){/* nieve sobre cada superficie de arriba */const S2=[];for(let px=0;px<w;px++)for(let py=1;py<h-1;py++){const i=py*w+px;if(!A[i]||A[i-w])continue;
      if(ex.snowMaxY!=null&&py>ex.snowMaxY)continue;if(ex.snowRows&&!ex.snowRows.some(([u,v])=>py>=u&&py<=v))continue;const L=px>0&&A[i-1]&&!A[i-1-w],R=px<w-1&&A[i+1]&&!A[i+1-w];S2.push([px,py,(L||R)?2:1])}
    for(const[px,py,n]of S2){for(let k=1;k<=n;k++){const j=((py-k)*w+px)*4;if(py-k<0)break;const t=k===n;d[j]=t?246:226;d[j+1]=t?250:236;d[j+2]=255;d[j+3]=255;A[(py-k)*w+px]=1}
      const j=(py*w+px)*4;d[j]=d[j]*.45+214*.55;d[j+1]=d[j+1]*.45+226*.55;d[j+2]=d[j+2]*.45+240*.55}}
  const o=new Uint8ClampedArray(d);
  for(let py=0;py<h;py++)for(let px=0;px<w;px++){const i=py*w+px,j=i*4;
    if(A[i]){let m=1;const up=sol(px,py-1),dn=sol(px,py+1),lf=sol(px-1,py),rt=sol(px+1,py);
      if(up===0)m*=1.14;else if(up===1&&sol(px,py-2)===0)m*=1.05;if(dn===0)m*=.82;if(lf===0)m*=1.05;if(rt===0)m*=.88;
      o[j]=d[j]*m;o[j+1]=d[j+1]*m;o[j+2]=d[j+2]*m;o[j+3]=255}
    else if(px>=ex.x0&&px<ex.x1&&py>=ex.y0&&py<ex.y1){/* contorno: tono oscuro del vecino, casi opaco */let n=-1;
      if(sol(px,py-1)===1)n=i-w;else if(sol(px-1,py)===1)n=i-1;else if(sol(px+1,py)===1)n=i+1;else if(sol(px,py+1)===1)n=i+w;
      if(n>=0){const q=n*4,a=d[j+3]/255,oa=.86,na=oa+a*(1-oa),r=d[q]*.22+18,gg=d[q+1]*.2+14,b=d[q+2]*.24+24;
        o[j]=(r*oa+d[j]*a*(1-oa))/na;o[j+1]=(gg*oa+d[j+1]*a*(1-oa))/na;o[j+2]=(b*oa+d[j+2]*a*(1-oa))/na;o[j+3]=na*255}}}
  im.data.set(o);x.putImageData(im,0,0)}
function sprite(key,bx,by,w,h,ex,fn){let c=C2.get(key);if(c)return c;if(C2.size>2500)C2.clear();
  c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);const o=c.getContext('2d');o.translate(-bx,-by);fn(o);
  ex.bx=bx;ex.by=by;proc(c,ex);if(ex.after)ex.after(o);if(ex.post)ex.post(o);C2.set(key,c);return c}
/* ---------- registro para la capa de sombras ---------- */
const isThumb=g=>!g||!g.canvas||(g.canvas.width<240&&g.canvas.height<240);
const isGround=g=>g&&g.canvas&&g!==cx&&g.canvas.width===CW&&g.canvas.height===CH;
function reg(g,key,e){if(isThumb(g))return;const gr=isGround(g);if(!gr&&g!==cx)return;e.t=frame;e.gv=gr?GVER:null;const o=REGP.get(key);if(!o){REGP.set(key,e);dirty=true}else{o.t=frame;if(gr)o.gv=GVER}}
function buildShadows(){if(!SHC||SHC.width!==CW||SHC.height!==CH){SHC=document.createElement('canvas');SHC.width=CW;SHC.height=CH}
  const s=SHC.getContext('2d');s.setTransform(1,0,0,1,0,0);s.globalCompositeOperation='source-over';s.clearRect(0,0,CW,CH);
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const bb=(a,b,c,d)=>{x0=Math.min(x0,a);y0=Math.min(y0,b);x1=Math.max(x1,c);y1=Math.max(y1,d)};
  REGP.forEach(e=>{if(e.wt)return;if(e.k==='i'){bb(e.x0,e.base-4,e.x0+e.c.width+80,e.base+(e.base-e.y0)*SY+6);const hh=Math.max(0,Math.round(e.base-e.y0));if(!hh)return;
      s.setTransform(1,0,-SX,-SY,SX*e.base,e.base*(1+SY));s.drawImage(e.c,0,0,e.c.width,hh,e.x0,e.y0,e.c.width,hh)}
    else if(e.k==='v'){/* valla norte-sur: su vista de costado proyectada sobre el piso */bb(e.x-4,e.ya-4,e.x+70,e.ya+e.c.width+40);const hh=Math.max(0,Math.round(e.base-e.y0));
      s.setTransform(0,1,-SX,-SY,e.x+SX*e.base,e.ya+SY*e.base);s.drawImage(e.c,0,0,e.c.width,hh,e.u0,e.y0,e.c.width,hh)}});
  s.setTransform(1,0,0,1,0,0);s.globalCompositeOperation='source-in';s.fillStyle='#0c0a1e';s.fillRect(0,0,CW,CH);s.globalCompositeOperation='source-over';
  /* borde apenas suave: que la sombra no se lea como una grieta o un corte del terreno */
  try{const T=document.createElement('canvas');T.width=CW;T.height=CH;T.getContext('2d').drawImage(SHC,0,0);s.clearRect(0,0,CW,CH);s.filter='blur(0.8px)';s.drawImage(T,0,0);s.filter='none'}catch(_){}
  BB=x1<x0?null:[Math.max(0,Math.floor(x0)),Math.max(0,Math.floor(y0)),Math.min(CW,Math.ceil(x1)),Math.min(CH,Math.ceil(y1))];if(BB&&(BB[2]<=BB[0]||BB[3]<=BB[1]))BB=null}
function drawShadowLayer(){frame++;
  let ch=dirty;REGP.forEach((e,k)=>{if(e.gv!=null?e.gv!==GVER:e.t<frame-3){REGP.delete(k);ch=true}});
  const sig=CW+'x'+CH;if(sig!==lastSig){lastSig=sig;ch=true}
  if(ch){dirty=false;buildShadows()}
  if(SHC&&BB){const a=cx.globalAlpha;cx.globalAlpha=SHA;const[l,t,r,b]=BB;cx.drawImage(SHC,l,t,r-l,b-t,l,t,r-l,b-t);cx.globalAlpha=a}}
const fel0=fenceEdgeList;
fenceEdgeList=function(list){list.push({y:-1e9,dr:drawShadowLayer});return fel0.apply(this,arguments)};
/* un poste de punta de una valla de adentro que cae casi encima de un poste del cerco de afuera no se dibuja (quedaban dos caras de poste encimadas) */
let BPK='',BPL=[],INBP=0;const bp0=borderPosts;borderPosts=function(){INBP++;try{return bp0.apply(this,arguments)}finally{INBP--}};
function nearBorderPost(x,y){try{const key=GVER+'|'+(S.border||1)+'|'+CW;if(key!==BPK){BPK=key;BPL=[];const E=borderEdges(),wd=FSD[S.border||1]&&FSD[S.border||1].wide;
    for(const[L,R,by]of E.t.concat(E.b)){const step=wd?48:24,n=Math.max(1,Math.round((R-L)/step));for(let q=0;q<=n;q++)BPL.push([L+(R-L)*q/n,by])}}
  return BPL.some(([px,py])=>Math.abs(px-x)<=5&&Math.abs(py-y)<=12)}catch(_){return false}}
function nearBorderLine(x,y){try{const E=borderEdges();return E.t.concat(E.b).some(([L,R,by])=>x>=L-2&&x<=R+2&&Math.abs(by-y)<=12)}catch(_){return false}}
/* ---------- piezas nuevas para cada estilo ---------- */
FSD.forEach((F,k)=>{if(!F||!F._raw)return;const P=F._raw.P,H=F._raw.H,V=F._raw.V,wide=!!F.wide,hedgeP=/fhedge\(g,x-8/.test(String(P));
  F.post=function(g,x,by,h){if(g===cx&&h===28&&!INBP&&nearBorderPost(x,by))return;const th=isThumb(g),wt=!th&&FWAT(x,by-2);if(wt)by+=FSINK-2;const col=th||wt?null:sampleCol(g,x,by),ck=col?col.join(','):'',ter=th?'':cls(col,terAt(x,by-3)),snow=ter==='n';
    const bx=Math.floor(x)-28,b0=Math.floor(by-h)-40,W=56,Hh=h+54,key=`p${k}|${x}|${by}|${h}|${ter}|${wt?1:0}|${ck}`;
    const c=sprite(key,bx,b0,W,Hh,{x0:hedgeP?Math.ceil(x-8)-bx:0,x1:hedgeP?Math.floor(x+8)-bx:W,y0:0,y1:Hh,snow,snowMaxY:Math.round(by-b0)-6,
      after:th||wt?null:o=>contact(o,x,by,10,ter,col,Math.round(x*3+by)),post:wt?o=>fSink(o,x-28,x+28,by-FSINK,by):null},
      o=>{if(!th&&!wt){o.fillStyle='rgba(12,10,30,.15)';o.beginPath();o.ellipse(x+1,by,6,2,0,0,7);o.fill()}P(o,x,by,h)});
    reg(g,key,{k:'i',c,x0:bx,y0:b0,base:by,wt});g.drawImage(c,bx,b0)};
  F.segH=function(g,x0,x1,by){if(x1<=x0)return;const th=isThumb(g),wt=!th&&FWAT((x0+x1)/2,by-2);if(wt)by+=FSINK-2;
    const col=th||wt?null:sampleCol(g,(x0+x1)/2,by),ck=col?col.join(','):'',ter=th?'':cls(col,terAt((x0+x1)/2,by-3)),snow=ter==='n';
    const bx=Math.floor(x0)-6,b0=Math.floor(by)-76,W=Math.ceil(x1)-bx+6,Hh=92,key=`h${k}|${x0}|${x1}|${by}|${ter}|${wt?1:0}|${ck}`;
    const c=sprite(key,bx,b0,W,Hh,{x0:Math.ceil(x0)-bx,x1:Math.floor(x1)-bx,y0:0,y1:Hh,snow,snowMaxY:Math.round(by-b0)-3,
      after:th||wt?null:o=>{/* lo que toca el piso a lo largo (muros, setos, listones) tambien se apoya */const yb=Math.round(by)-1-b0,cv=o.canvas,d=o.getImageData(0,yb,cv.width,1).data;let run=0;
        for(let px=0;px<cv.width;px++){const s=d[px*4+3]>150;if(s)run++;if((!s||px===cv.width-1)&&run){const xm=bx+px-run/2;if(run>=3)for(let q=0;q<run;q+=12)contact(o,bx+px-run+q+Math.min(6,run/2),by,Math.min(8,run),ter,col,Math.round(xm*5+q));run=0}}},
      post:wt?o=>fSink(o,x0-8,x1+8,by-FSINK,by):null},o=>H(o,x0,x1,by));
    reg(g,key,{k:'i',c,x0:bx,y0:b0,base:by,wt});g.drawImage(c,bx,b0)};
  F.segV=function(g,x,y0,y1){if(y1<=y0)return;const th=isThumb(g),h=wide?20:24,ya=y0+22,yb=y1+6,b=y1+4,st=48;
    /* postes intermedios solo en los bordes de casilla y nunca pegados a los postes de las puntas (esos se dibujan aparte) */
    const bases=[];for(let yy=Math.ceil((ya-MT)/st)*st+MT;yy<=yb;yy+=st)if(yy-ya>12&&yb-yy>12)bases.push(yy);
    const ter=th?'':cls(sampleCol(g,x,(ya+yb)/2-6),terAt(x,(y0+y1)/2)),snow=ter==='n';
    const dry=bases.filter(yy=>th||!FWAT(x,yy-2)),cols=dry.map(yy=>th?null:sampleCol(g,x,yy)),ck=cols.map(c=>c?c[1]:'').join(',');
    const bx=Math.floor(x)-28,b0=Math.floor(y0)-44,W=56,Hh=Math.ceil(b)-b0+14,key=`V${k}|${x}|${y0}|${y1}|${ter}|${ck}`;
    const c=sprite(key,bx,b0,W,Hh,{x0:0,x1:W,y0:0,y1:Hh,snow,snowRows:dry.map(yy=>[yy-h-12-b0,yy-h+3-b0]),/* en la vertical la nieve va solo arriba de los postes; el travesano lleva su franjita */
      after:th?null:o=>dry.forEach((yy,i)=>contact(o,x,yy,10,cls(cols[i],terAt(x,yy-3)),cols[i],Math.round(x+yy*3)))},
      o=>{const tc=document.createElement('canvas');tc.width=W;tc.height=Hh;const t=tc.getContext('2d');t.translate(-bx,-b0);if(wide)V(t,x,y0,b-2);else V(t,x,y0+4,b-8);
        const im=t.getImageData(0,0,W,Hh),d=im.data,ym=Math.min(Hh-1,Math.max(0,Math.round((y0+b)/2-b0)));let L=-1,R=-1;for(let px=0;px<W;px++)if(d[(ym*W+px)*4+3]>150){if(L<0)L=px;R=px}
        const w0=R-L+1,narrow=!wide&&L>=0&&w0>=7,nw=narrow?Math.max(4,Math.round(w0*.62)):w0,hl=Math.ceil(nw/2),hr=nw-hl,cx0=narrow?Math.round(x)-bx-Math.floor(nw/2):L;
        /* el poste de la punta de arriba (que se dibuja antes) queda delante del travesano */
        const hasP=y=>{const m=(((y-MT)%TS)+TS)%TS;return Math.abs(m-TS/2)>6};/* a mitad de casilla no hay poste */
        const u0=!wide&&hasP(ya)?ya-h-8-b0:-9,u1=!wide&&hasP(ya)?ya+1-b0:-9,out=t.createImageData(W,Hh),q=out.data;
        const u2=!wide&&hasP(yb)?yb-(nearBorderPost(x,yb)?37:29)-b0:1e9;/* abajo termina dentro del poste de la punta, que siempre lo tapa */
        let u3=-1,u4=1e9;if(wide&&!th){/* muros y setos: no pasan por delante del cerco de afuera */if(nearBorderLine(x,ya))u3=ya-3-b0;if(nearBorderLine(x,yb))u4=yb-26-b0}
        for(let py=0;py<Hh;py++){if(py>=u0&&py<=u1||py>u2||py<u3||py>u4)continue;
          if(L<0||!narrow){for(let px=0;px<W;px++){const j=(py*W+px)*4;for(let c=0;c<4;c++)q[j+c]=d[j+c]}continue}
          for(let i=0;i<hl;i++){const sj=(py*W+L+i)*4,dj=(py*W+cx0+i)*4;for(let c=0;c<4;c++)q[dj+c]=d[sj+c]}
          for(let i=0;i<hr;i++){const sj=(py*W+R-hr+1+i)*4,dj=(py*W+cx0+hl+i)*4;for(let c=0;c<4;c++)q[dj+c]=d[sj+c]}
          for(let px=0;px<W;px++)if(px<L||px>R){const j=(py*W+px)*4;if(d[j+3]&&!q[j+3])for(let c=0;c<4;c++)q[j+c]=d[j+c]}}
        t.putImageData(out,0,0);o.drawImage(tc,bx,b0);
        if(snow){/* nieve sobre la cara de arriba del travesano */for(let yy=Math.round(Math.max(y0+(wide?2:6),ya+2));yy<b-(wide?3:9);yy++){const e=vnoise(yy/4,x,61)>.6?1:0;o.fillStyle=yy%5===0?'#d6e2ef':'#eef4fb';o.fillRect(Math.round(x)-(e?1:0),yy,1+e,1)}}
        dry.forEach(yy=>{if(!th){o.fillStyle='rgba(12,10,30,.15)';o.beginPath();o.ellipse(x+1,yy,6,2,0,0,7);o.fill()}P(o,x,yy,h)})});
    g.drawImage(c,bx,b0);
    if(!th){/* sombra: la valla vista de costado (travesanos de punta a punta y postes intermedios), proyectada */const L=Math.max(8,Math.round(yb-y0)),vk='s'+k+'|'+L+'|'+dry.map(yy=>yy-y0).join(',');let sc=C2.get(vk);
      if(!sc){sc=document.createElement('canvas');sc.width=L+40;sc.height=80;const q=sc.getContext('2d');q.globalAlpha=.5;H(q,20+22,20+L,60);q.globalAlpha=1;dry.forEach(yy=>P(q,20+(yy-y0),60,h));C2.set(vk,sc)}
      reg(g,key,{k:'v',c:sc,x,ya:y0,u0:-20,y0:0,base:60,wt:false})}
    bases.forEach(yy=>{if(!th&&FWAT(x,yy-2)){F.post(g,x,yy,h);fRipple(g,x,x,yy-2,yy*.1)}})};
});
/* miniaturas de la tienda y del cofre: se vuelven a dibujar con lo nuevo */
try{for(const o of[FTHB,FTH2])for(const k in o)delete o[k]}catch(_){}
try{FXC.clear()}catch(_){}
try{if(typeof buildGround==='function'&&groundC)buildGround()}catch(_){}
})();
