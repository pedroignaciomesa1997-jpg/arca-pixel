/* ===== Corral en alta resolución =====
   El corral se dibujaba con un punto por unidad del mundo (una liebre ocupa ~30 puntos) y el navegador lo agrandaba.
   Ahora el lienzo tiene K veces más puntos (K = lo que el celu realmente muestra, hasta 2 o 3) y todo se dibuja con esa escala:
   el pixel art se ve igual de nítido, y los animales chicos que tienen dibujo nuevo en alta (window.HDP) se dibujan con ese
   dibujo, suavizado, con mucho más detalle. Como el dibujo en alta es uno solo, al caminar se balancea y da saltitos, y
   quieto respira; para dormir, nadar, volar y comer sigue el dibujo pixel.
   Apagar: window.HIRES_OFF=1 (todo) o window.HDGAME_OFF=1 (solo los dibujos en alta en el corral). */
(function(){try{if(window.HIRES_OFF)return;
let K=1;
function wantK(){const r=cv.getBoundingClientRect(),css=(r.width||CW)/CW,dpr=window.devicePixelRatio||1;
  let k=Math.ceil(css*dpr-.15);k=Math.max(1,Math.min(window.HIRES_MAX||3,k));
  while(k>1&&CW*CH*k*k>4.2e6)k--;return k}
function apply(){const k=wantK();if(k===K&&cv.width===CW*K&&cv.height===CH*K)return;K=k;cv.width=CW*K;cv.height=CH*K;window.HIRES_K=K}
const _rw=resizeWorld;resizeWorld=function(){const r=_rw.apply(this,arguments);apply();return r};window.resizeWorld=resizeWorld;
const _fit=fitCanvas;fitCanvas=function(){const r=_fit.apply(this,arguments);apply();return r};window.fitCanvas=fitCanvas;
window.removeEventListener('resize',_fit);window.addEventListener('resize',fitCanvas);
const _dr=draw;draw=function(){if(cv.width!==CW*K||cv.height!==CH*K)apply();cx.setTransform(K,0,0,K,0,0);return _dr.apply(this,arguments)};window.draw=draw;
/* los dibujos en alta se dibujan suavizados (el resto, pixel nítido) */
const P=CanvasRenderingContext2D.prototype.drawImage;
cx.drawImage=function(im){if(im&&im._hd){const s=this.imageSmoothingEnabled,q=this.imageSmoothingQuality;this.imageSmoothingEnabled=true;this.imageSmoothingQuality='high';
  try{return P.apply(this,arguments)}finally{this.imageSmoothingEnabled=s;this.imageSmoothingQuality=q}}return P.apply(this,arguments)};
setTimeout(apply,300);

/* ----- animales chicos con su dibujo en alta dentro del corral ----- */
if(window.HDGAME_OFF)return;
const BASE=(()=>{try{const s=document.currentScript&&document.currentScript.src||'';return s?s.replace(/[^\/]*$/,'')+'hdp/':'hdp/'}catch(_){return 'hdp/'}})();
const IMG={},WANT=new Set();
function want(id){const H=window.HDP||{};if(!H[id]||IMG[id]||WANT.has(id))return;WANT.add(id);const im=new Image();im.onload=()=>{IMG[id]=im};im.src=BASE+id+'.webp?v='+H[id]}
const OK=af=>af===0||af===1||af===3||af===4||af===5||af===9||(af>=40&&af<72)||(af>=80&&af<112);
const CACHE=new Map(),FR=new Map();
function abox(c){const g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height).data;let l=1e9,t=1e9,r=-1,b=-1;
  for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>20){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y}return r<0?null:{l,t,r,b}}
function base(id,v,orig){const k=id+'|'+v.c+'|'+v.fx;if(CACHE.has(k))return CACHE.get(k);const im=IMG[id];const B=abox(orig);if(!B)return null;
  /* el dibujo con su color y efecto, a la resolución del cuadro (sin agrandar de más) */
  const bw=B.r-B.l+1,bh=B.b-B.t+1,r=im.height/im.width;let w=bw*1.02,h=w*r;if(h>bh*1.3){h=bh*1.3;w=h/r}
  const S2=Math.min(1,(w*3)/im.width);const a=document.createElement('canvas');a.width=Math.round(im.width*S2);a.height=Math.round(im.height*S2);
  const ag=a.getContext('2d');ag.imageSmoothingQuality='high';ag.drawImage(im,0,0,a.width,a.height);
  try{if((v.c!=null||v.fx!=null)&&typeof window.VARCOL==='function')window.VARCOL(AMAP[id],{c:v.c,fx:v.fx},a,0,null)}catch(_){}
  const o={a,x:(B.l+B.r+1)/2-w/2,y:B.b+1-h,w,h,W:orig.width,H:orig.height,bb:orig.bb};CACHE.set(k,o);return o}
function frame(o,af){let rot=0,sy=1,dy=0;
  if(af===1)rot=-.06;else if(af===3)rot=.06;else if(af>=40&&af<52){const p=(af-40)/12*Math.PI*2;rot=Math.sin(p)*.06;dy=-Math.abs(Math.sin(p))*o.h*.04}
  else if(af>=60&&af<72)sy=1+Math.sin((af-60)/12*Math.PI*2)*.02;
  const c=document.createElement('canvas');c.width=o.W;c.height=o.H;const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  const fx=o.x+o.w/2,fy=o.y+o.h;g.translate(fx,fy+dy);g.rotate(rot);g.scale(1,sy);g.drawImage(o.a,-o.w/2,-o.h,o.w,o.h);c.bb=o.bb;c._hd=1;return c}
function flip(c){const f=document.createElement('canvas');f.width=c.width;f.height=c.height;const g=f.getContext('2d');g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0);f.bb=c.bb;f._hd=1;return f}
/* ----- caminar y respirar con el esqueleto del juego aplicado al dibujo en alta -----
   El juego anima a los cuadrúpedos con un esqueleto (patas con rodilla, cola, cabeza). Se arma una copia del dibujo en alta
   a 3 veces el tamaño del pixel art, con las mismas medidas del esqueleto agrandadas, y se le pasa el mismo motor (QUADF):
   así el dibujo en alta mueve las patas al caminar en vez de deslizarse quieto. Los cuadros se arman de a poco, sin trabar el juego. */
const SK=new Map(),SKQ=[],SKOFF=()=>window.HDSKEL_OFF;
const NOSK=new Set(['pm','sl','gr','sit','yw','hw','st','sc','sw','fs','fu','fd','fm','f2','disp','lk','pz','fl','fk1','fk2','_q','_bp','_fa','_fb']);
function skOK(id){const o=IMGSPR[id],a=o&&o.a;if(!a||!o.d)return false;if(a.t==='bird2')return typeof BIRDP==='function'&&!a.pg;
  return !!(a.t==='quad'&&!a.sit&&(!a.gait||a.gait==='hop'||a.gait==='slither'||(a.liz&&!a.gait))&&typeof QUADF==='function')}
/* el caminar de las aves (BIRDF del juego) mueve las patas y la cabeza de a 1 o 3 píxeles: acá se calcula igual a la escala del
   pixel art y se multiplica por 3, para que el dibujo en alta haga el mismo movimiento */
function HBIRDF(s,cf,mode,ph,NP,Z){const w=s.w,h=s.h,P=s.p,PAD=14,W=w+PAD*2,H=h+PAD*2,out=new ImageData(W,H),O=out.data;
 const Q=BIRDP(s,cf),ly=cf.ly,gy=Q.gy,L=Q.LF||(Q.LF=(()=>{const A=Q.L.slice?Q.L.slice():Array.from(Q.L);const lg=c=>c==='B'||c==='b';for(let y=gy-1;y>ly;y--)for(let x=0;x<w;x++){const q=A[y*w+x];if(!lg(q))continue;let c=null;for(const d of [0,-1,1]){const xx=x+d;if(xx<0||xx>=w)continue;const r=A[(y+1)*w+xx];if(lg(r)){c=r;break}}if(c&&c!==q)A[y*w+x]=c}return A})()),u=ph/NP,TAU=2*Math.PI,LL=Math.max(1,gy-ly);
 const ls=LL/Z,hs=h/Z,ws=w/Z;let lg={B:[0,0],b:[0,0]},hdx=0,hdy=0,bdy=0,dim=1,tdy=0,shk=0,legs=true;
 if(mode==='walk'){const A=(cf.wd?1:cf.nf?Math.max(3,ls*.3):Math.max(1,Math.min(ls>hs*.3?Math.max(3,ls*.16):3,ls*.3+ws*.015)))*Z,sn=Math.sin(TAU*u),cs=Math.cos(TAU*u);
  lg.B=[A*sn,(!cf.wd?Math.max(0,cs)*-1.3*Z:0)];lg.b=[-A*sn,(!cf.wd?Math.max(0,-cs)*-1.3*Z:0)];
  bdy=-Z*(1-Math.min(1,Math.abs(sn)*1.6));if(cf.wd)shk=.08*sn;else hdx=Z*Math.max(0,Math.sin(TAU*u*2+.6))*1.1}
 else if(mode==='idle'){const q=ph,k=Z;hdy=(q===5||q===6)?k:q===3?Math.max(2,h*.06/Z)*k:q===7?k:0;hdx=(q===2||q===3)?k:q===7?-Math.max(2,w*.05/Z)*k:0;tdy=(q===1||q===4)?-k:0}
 const put=(X,Y,i,d)=>{if(X<0||Y<0||X>=W||Y>=H||Y>gy+PAD)return;const j=(Y*W+X)*4;O[j]=P[i]*d;O[j+1]=P[i+1]*d;O[j+2]=P[i+2]*d;O[j+3]=255};
 const draw=(lab,d)=>{const lb=lab==='h'?'H':lab==='t'?'T':lab;
  for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const x=X-PAD,y=Y-PAD;let sx=x,sy=y;
   if(lb==='B'||lb==='b'){const t0=Math.max(0,Math.min(1,(y-ly)/LL)),t=LL>h*.3?t0*t0:t0;sx=Math.round(x-lg[lb][0]*t);sy=Math.round(y-lg[lb][1]*t-bdy*(1-t))}
   else{sy=Math.round(y-bdy);if(shk)sx=Math.round(x+(gy-y)*shk);if(lab==='H'){sx=Math.round(sx-hdx);sy=Math.round(sy-hdy)}if(lab==='T')sy=Math.round(sy-tdy)}
   if(sx<0||sy<0||sx>=w||sy>=h)continue;{const q=L[sy*w+sx];if(q!==lb&&!(lb==='C'&&(q==='B'||q==='b')&&sy-ly<LL*.18))continue}put(X,Y,(sy*w+sx)*4,d)}};
 if(legs)draw('b',.8*dim);draw('T',dim);draw('C',dim);if(hdx||hdy)draw('h',dim);if(legs)draw('B',dim);draw('H',dim);return out}
function skModeB(af){if(af>=40&&af<48)return['walk',af-40];if(af>=60&&af<68)return['idle',af-60];return null}
function skMode(af){if(af>=40&&af<52)return['walk',af-40];if(af===1)return['walk',0];if(af===3)return['walk',6];if(af>=60&&af<72)return['idle',af-60];if(af===0||af===4)return['idle',0];return null}
function skPrep(id,v,o){const k=id+'|'+v.c+'|'+v.fx;let P=SK.get(k);if(P)return P;P={st:0,fr:{},id};SK.set(k,P);
  try{const O=IMGSPR[id],a=O.a,b=atob(O.d),p=new Uint8ClampedArray(b.length);for(let i=0;i<b.length;i++)p[i]=b.charCodeAt(i);
   const w=O.w,h=O.h,sp={w,h,p};let l=1e9,t=1e9,r=-1,bt=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(p[(y*w+x)*4+3]){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>bt)bt=y}
   const Z=3,W=w*Z,H=h*Z,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.imageSmoothingQuality='high';
   const im=o.a,bw=(r-l+1)*Z,bh=(bt-t+1)*Z;let dw=bw,dh=dw*im.height/im.width;if(dh>bh*1.25){dh=bh*1.25;dw=dh*im.width/im.height}
   g.drawImage(im,l*Z+(bw-dw)/2,(bt+1)*Z-dh,dw,dh);const d=g.getImageData(0,0,W,H).data;for(let i=3;i<d.length;i+=4)d[i]=d[i]>110?255:0;
   const cf={};for(const q in a)if(!NOSK.has(q))cf[q]=a[q];const S=x=>x==null?x:Math.round(x*Z);
   if(a.t==='bird2'){delete cf.ly;delete cf._bp;cf.hx=S(a.hx);const hs={w:W,h:H,p:d};const BQ=BIRDP(hs,cf);if(!BQ){P.st=-1;return P}
    const a2={};for(const q in a)if(q!=='_bp')a2[q]=a[q];const ref=BIRDF(sp,a2,'idle',0,8),bx=abI(ref),bo=abox(o.ref);if(!bx||!bo){P.st=-1;return P}
    const f=(bo.r-bo.l+1)/(bx.r-bx.l+1);Object.assign(P,{hs,cf,Z,f,ox:bo.l-bx.l*f,oy:(bo.b+1)-(bx.b+1)*f,W:o.W,H:o.H,bb:o.bb,bird:1,st:1});return P}
   cf.ly=S(a.ly);if(a.back)cf.back=[S(a.back[0]),S(a.back[1])];if(a.front)cf.front=[S(a.front[0]),S(a.front[1])];
   if(a.head)cf.head={x0:S(a.head.x0),y1:S(a.head.y1),px:S(a.head.px),py:S(a.head.py)};if(a.tail)cf.tail={x1:S(a.tail.x1),px:S(a.tail.px),py:S(a.tail.py)};
   const hs={w:W,h:H,p:d};const Q=QPREP(hs,cf);if(!Q||!Q.legs||!(Q.legs.F||Q.legs.f)||!(Q.legs.B||Q.legs.b)){P.st=-1;return P}
   /* dónde cae el cuadro del motor dentro del cuadro del juego: se compara el cuadro quieto del motor con el del juego */
   const a2={};for(const q in a)if(q!=='_q')a2[q]=a[q];const ref=QUADF(sp,a2,'idle',0,12),bx=abI(ref),bo=abox(o.ref);if(!bx||!bo){P.st=-1;return P}
   const f=(bo.r-bo.l+1)/(bx.r-bx.l+1);P.hs=hs;P.cf=cf;P.Z=Z;P.f=f;P.ox=bo.l-bx.l*f;P.oy=(bo.b+1)-(bx.b+1)*f;P.W=o.W;P.H=o.H;P.bb=o.bb;P.st=1}catch(e){P.st=-1}
  return P}
function abI(im){const d=im.data,W=im.width,H=im.height;let l=1e9,t=1e9,r=-1,b=-1;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>20){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y}return r<0?null:{l,t,r,b}}
function skFrame(P,mode,ph){const im=P.bird?HBIRDF(P.hs,P.cf,mode,ph,8,P.Z):QUADF(P.hs,P.cf,mode,ph,12),t=document.createElement('canvas');t.width=im.width;t.height=im.height;t.getContext('2d').putImageData(im,0,0);
  /* píxel del motor en alta X -> píxel del motor chico (X-14)/3+14 -> cuadro del juego ox + f·(...) ; el cuadro final es 3/f veces el del juego */
  let mm=1;try{const A=AMAP[P.id];mm=A.m*((typeof VSC!=='undefined'&&VSC[P.id])||1)*((typeof SZF!=='undefined'&&SZF[P.id])||1)}catch(_){}
  /* el cuadro se dibuja en 34·m unidades del mundo y el lienzo tiene hasta 3 puntos por unidad: no hace falta más resolución que eso */
  const M=Math.min(P.Z/P.f,34*mm*3.2/P.W),c=document.createElement('canvas');c.width=Math.round(P.W*M);c.height=Math.round(P.H*M);const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  const s=M*P.f/P.Z;g.setTransform(s,0,0,s,M*(P.ox+P.f*14)-s*14,M*(P.oy+P.f*14)-s*14);g.drawImage(t,0,0);c.bb=P.bb;c._hd=1;return c}
function skWork(){const t0=performance.now();while(SKQ.length&&performance.now()-t0<10){const [P,key,mode,ph]=SKQ.shift();if(P.fr[key])continue;try{const c=skFrame(P,mode,ph);let fc=null;P.fr[key]={c,get f(){return fc||(fc=flip(c))}}}catch(_){P.fr[key]=0}}if(SKQ.length)setTimeout(skWork,30)}
function skGet(id,v,af,o){if(SKOFF()||!skOK(id))return null;const bird=IMGSPR[id].a.t==='bird2',m=bird?skModeB(af):skMode(af);if(!m)return null;const P=skPrep(id,v,o);if(P.st!==1)return null;const key=m[0]+m[1];const q=P.fr[key];if(q)return q;if(q===0)return null;
  if(!P.qd){P.qd=1;const n=P.bird?8:12;for(let i=0;i<n;i++){SKQ.push([P,'walk'+i,'walk',i]);SKQ.push([P,'idle'+i,'idle',i])}setTimeout(skWork,0)}return null}
/* ----- dormido en alta: dibujo propio de Gemini (acurrucado, ojos cerrados) en el lugar del dibujo pixel de dormir, respirando ----- */
const SBASE=BASE.replace(/hdp\/$/,'hds/'),SIMG={},SWANT=new Set(),SLC=new Map();
/* en los artifacts no entran más archivos sueltos: ahí los dibujos vienen todos juntos en un archivo (HDS_PACK) que se carga la primera vez */
let PACKING=0;function packLoad(){if(PACKING||!window.HDS_PACK)return;PACKING=1;const sc=document.createElement('script');sc.src=BASE.replace(/hdp\/$/,'')+window.HDS_PACK.replace(/^.*\//,'');document.head.appendChild(sc)}
function swant(id){const H=window.HDS||{};if(!H[id]||SIMG[id]||SWANT.has(id))return;let src;if(window.HDS_PACK){if(!window.HDSD){packLoad();return}src=window.HDSD[id];if(!src)return}else src=SBASE+id+'.webp?v='+H[id];
  SWANT.add(id);const im=new Image();im.onload=()=>{SIMG[id]=im};im.src=src}
function slGet(id,v,af,r){const H=window.HDS;if(!H||!H[id])return null;swant(id);const im=SIMG[id];if(!im)return null;
  const sleep=af===5||(af>=80&&af<92);if(!sleep&&af!==9)return null;const ph=af>=80?af-80:0;
  const key=id+'|'+v.c+'|'+v.fx;let B=SLC.get(key);
  if(!B){const ref=_sw(id,v,0,80).c,bx=abox(ref);if(!bx)return null;
   let mm=1;try{const A=AMAP[id];mm=A.m*((typeof VSC!=='undefined'&&VSC[id])||1)*((typeof SZF!=='undefined'&&SZF[id])||1)}catch(_){}
   const M=Math.min(4,34*mm*3.2/ref.width),bw=bx.r-bx.l+1,bh=bx.b-bx.t+1;let w=bw*1.04,h=w*im.height/im.width;if(h>bh*1.35){h=bh*1.35;w=h*im.width/im.height}
   const a=document.createElement('canvas');a.width=Math.max(1,Math.round(w*M));a.height=Math.max(1,Math.round(h*M));const ag=a.getContext('2d');ag.imageSmoothingQuality='high';ag.drawImage(im,0,0,a.width,a.height);
   try{if((v.c!=null||v.fx!=null)&&typeof window.VARCOL==='function')window.VARCOL(AMAP[id],{c:v.c,fx:v.fx},a,0,null)}catch(_){}
   B={a,M,x:(bx.l+bx.r+1)/2-w/2,y:bx.b+1-h,w,h,W:ref.width,H:ref.height,bb:ref.bb,fr:{}};SLC.set(key,B)}
  const fk=(sleep?'s':'l')+ph;let q=B.fr[fk];if(q)return q;
  const c=document.createElement('canvas');c.width=Math.round(B.W*B.M);c.height=Math.round(B.H*B.M);const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  const br=sleep?Math.sin(ph/12*Math.PI*2):0,sy=1+.018*br,sx=1-.006*br;g.translate((B.x+B.w/2)*B.M,(B.y+B.h)*B.M);g.scale(sx,sy);
  if(sleep)g.filter='brightness(0.9)';g.drawImage(B.a,-B.w*B.M/2,-B.h*B.M,B.w*B.M,B.h*B.M);c.bb=B.bb;c._hd=1;
  let fc=null;q=B.fr[fk]={c,get f(){return fc||(fc=flip(c))}};return q}
/* ----- comiendo en alta: dibujo propio de Gemini (cabeza al pasto / hocico al suelo) que mastica ----- */
const GBASE=BASE.replace(/hdp\/$/,'hdg/'),GIMG={},GWANT=new Set(),GRC=new Map();
let GPACKING=0;function gpackLoad(){if(GPACKING||!window.HDG_PACK)return;GPACKING=1;const sc=document.createElement('script');sc.src=BASE.replace(/hdp\/$/,'')+window.HDG_PACK.replace(/^.*\//,'');document.head.appendChild(sc)}
function gwant(id){const H=window.HDG||{};if(!H[id]||GIMG[id]||GWANT.has(id))return;let src;if(window.HDG_PACK){if(!window.HDGD){gpackLoad();return}src=window.HDGD[id];if(!src)return}else src=GBASE+id+'.webp?v='+H[id];
  GWANT.add(id);const im=new Image();im.onload=()=>{GIMG[id]=im};im.src=src}
function grGet(id,v,af){const H=window.HDG;if(!H||!H[id])return null;gwant(id);const im=GIMG[id];if(!im)return null;
  const key=id+'|'+v.c+'|'+v.fx;let B=GRC.get(key);
  if(!B){const ref=_sw(id,v,0,105).c,bx=abox(ref);if(!bx)return null;
   let mm=1;try{const A=AMAP[id];mm=A.m*((typeof VSC!=='undefined'&&VSC[id])||1)*((typeof SZF!=='undefined'&&SZF[id])||1)}catch(_){}
   const M=Math.min(4,34*mm*3.2/ref.width),bw=bx.r-bx.l+1,bh=bx.b-bx.t+1;let w=bw*1.02,h=w*im.height/im.width;if(h>bh*1.35){h=bh*1.35;w=h*im.width/im.height}
   const a=document.createElement('canvas');a.width=Math.max(1,Math.round(w*M));a.height=Math.max(1,Math.round(h*M));const ag=a.getContext('2d');ag.imageSmoothingQuality='high';ag.drawImage(im,0,0,a.width,a.height);
   try{if((v.c!=null||v.fx!=null)&&typeof window.VARCOL==='function')window.VARCOL(AMAP[id],{c:v.c,fx:v.fx},a,0,null)}catch(_){}
   B={a,M,x:(bx.l+bx.r+1)/2-w/2,y:bx.b+1-h,w,h,W:ref.width,H:ref.height,bb:ref.bb,fr:{}};GRC.set(key,B)}
  const ph=Math.max(0,Math.min(11,Math.round(af-100)));let q=B.fr[ph];if(q)return q;
  const c=document.createElement('canvas');c.width=Math.round(B.W*B.M);c.height=Math.round(B.H*B.M);const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  const u=ph/12,T=2*Math.PI,ch=Math.abs(Math.sin(2*T*u))*1.1*B.M,tw=Math.sin(T*u)*1.2*B.M,X=B.x*B.M,Y=B.y*B.M,A=B.a,aw=A.width,ah=A.height;
  /* cuerpo quieto; la cabeza (abajo a la derecha) mastica y la cola (izquierda) se mueve */
  const hx=Math.round(aw*.64),hy=Math.round(ah*.42),tx=Math.round(aw*.16);
  g.drawImage(A,tx,0,aw-tx,ah,X+tx,Y,aw-tx,ah);g.drawImage(A,0,0,tx,ah,X+tw*.4,Y+tw*.3,tx,ah);
  if(ch>.2)g.drawImage(A,hx,hy,aw-hx,ah-hy,X+hx,Y+hy+ch*.6,aw-hx,ah-hy);
  c.bb=B.bb;c._hd=1;let fc=null;q=B.fr[ph]={c,get f(){return fc||(fc=flip(c))}};return q}
const _sw=sprW;sprW=function(id,v,fr,af){const r=_sw(id,v,fr,af);try{if(window.HDGAME_OFF||K<2)return r;const H=window.HDP;if(!H||!H[id])return r;want(id);v=v||VN;af=af||0;
  if(!IMG[id]||!OK(af)||v.fx===2||!r||!r.c||!r.c.bb)return r;
  /* el juego convierte "camina" y "quieto" en un ciclo de 12 cuadros (o en comer): se averigua qué cuadro eligió */
  if(af<=5){const o=IMGSPR[id];if(o&&o.a&&(o.a.t==='quad'||o.a.t==='bird2')&&typeof SPRW!=='undefined'){const pre=id+'|'+v.c+'|'+v.fx+'|0|';let f=-1;
    for(const b of [40,60,80,100])for(let i=0;i<12&&f<0;i++)if(SPRW[pre+(b+i)]===r)f=b+i;
    if(o.a.t==='bird2'){if(f<0)for(const x of [52,56,58])if(SPRW[pre+x]===r)return r;if(f>=48&&f<60||f>=68)return r}
    if(f>=100){const gq=grGet(id,v,f);return gq||r}if(f>=0)af=f}}
  if(af>=100&&af<112){if(window.HDG&&window.HDG[id]){if(af<102){const ob=base(id,v,_sw(id,v,0,60).c);if(ob){ob.ref=ob.ref||_sw(id,v,0,60).c;const sk=skGet(id,v,60,ob);if(sk)return sk}}else{const gq=grGet(id,v,af);if(gq)return gq}}return r}
  if(af===5||af===9||(af>=80&&af<92)){const sq=slGet(id,v,af,r);return sq||r}
  const o0b=base(id,v,_sw(id,v,0,60).c);if(o0b){o0b.ref=o0b.ref||_sw(id,v,0,60).c;const sk=skGet(id,v,af,o0b);if(sk)return sk}
  const key=id+'|'+v.c+'|'+v.fx+'|'+af;let q=FR.get(key);if(!q){const o0=base(id,v,_sw(id,v,0,60).c);if(!o0)return r;const c=frame(o0,af);q={c,f:flip(c)};FR.set(key,q)}return q}catch(_){return r}};
window.sprW=sprW;
setInterval(()=>{try{if(typeof S!=='undefined'&&S&&S.corral)for(const c of S.corral){want(c.id);swant(c.id);gwant(c.id)}}catch(_){}},1500);
}catch(err){console.warn('hires',err)}})();
