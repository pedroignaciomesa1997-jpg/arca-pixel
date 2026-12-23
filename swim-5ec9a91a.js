/* ===== NADO REALISTA: el cuerpo de los animales sumergidos se ondula segun su tipo =====
   ballenas y delfines: onda vertical lenta que crece hacia la cola
   peces y tiburones: coletazo (la aleta de la cola se abre y se cierra) y una onda suave
   rayas y mantas: las alas suben y bajan con una onda de adelante hacia atras
   medusas: latido (se contraen rapido, se relajan lento) y los tentaculos siguen con retraso
   pulpos y sepias: impulso a chorro y tentaculos que ondean
   tortugas: brazada (el cuerpo cabecea y sube un poco en cada brazada)
   caballitos de mar: flotan erguidos con un aleteo suave */
(function(){try{
if(typeof drawSub!=='function')return;
const _old=drawSub;
const BODY=document.createElement('canvas'),BG=BODY.getContext('2d');
const BB=new WeakMap();
/* caja real del dibujo (en pixeles del canvas del sprite) */
function bbox(sp){let b=BB.get(sp);if(b)return b;const W=sp.width,H=sp.height,d=sp.getContext('2d').getImageData(0,0,W,H).data;let l=W,r=-1,t=H,bo=-1;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>20){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>bo)bo=y}
 if(r<0){l=0;r=W-1;t=0;bo=H-1}b={l,r,t,b:bo};BB.set(sp,b);return b}
/* tipo de nado de cada especie */
const KC={};
function kind(id){if(KC[id])return KC[id];const A=AMAP[id]||{};
 /* dibujos nuevos (Gemini): el tipo sale de su forma de nadar */
 try{const o=window.IMGSPR&&IMGSPR[id],g=o&&o.a&&o.a.gait;if(g){let k=null;
  if(g==='aq')k=id==='morena'?'eel':id==='ajolote'?'newt':(id==='manati'||id==='dugongo')?'sirenian':'cet';
  else if(g==='fish')k=A.t==='cetacean'?'shark':id==='pezluna'?'sunfish':'fish';
  else if(g==='paddle')k='turtle';else if(g==='ray')k='rayside';else if(g==='jelly')k='jelly';else if(g==='octo')k='octo';else if(g==='upright')k='horse';else if(g==='crab')k='crab';
  if(k)return KC[id]=k}}catch(_){}
let P={};try{P=gParse(GSPEC[id]||'x')}catch(_){}const t=A.t,pl=P.plan;let k='fish';
 if(t==='cetacean')k=(pl==='f')?'shark':'cet';else if(t==='fish')k=pl==='sh'?'horse':'fish';else if(t==='ray')k='ray';else if(t==='jelly')k='jelly';else if(t==='octo')k='octo';
 else if(t==='turtle')k='turtle';else if(t==='snake')k='eel';else if(t==='crab')k='crab';else if(t==='lizard')k='newt';
 if(id==='pezluna')k='sunfish';if(id==='manati'||id==='dugongo')k='sirenian';return KC[id]=k}
/* parametros por tipo: frecuencia (Hz) quieto/nadando y amplitud */
const PR={cet:{f0:.3,f1:.75,a:.11},sirenian:{f0:.25,f1:.55,a:.08},shark:{f0:.7,f1:1.5,a:.035},fish:{f0:1.1,f1:2.6,a:.03},sunfish:{f0:.5,f1:.9,a:.02},
 eel:{f0:.6,f1:1.3,a:.1},newt:{f0:.5,f1:1.2,a:.05},ray:{f0:.35,f1:.6,a:.16},rayside:{f0:.3,f1:.55,a:.3},jelly:{f0:.45,f1:.6,a:.2},octo:{f0:.35,f1:.6,a:.14},turtle:{f0:.3,f1:.55,a:.05},horse:{f0:.8,f1:1.2,a:.04}};
/* entidad dueña de cada llamada (drawSub recibe la semilla e.sd como fase) */
let MAP=null,MT=-1;function ent(ph){if(window.SWIM_TEST&&SWIM_TEST.has(ph))return SWIM_TEST.get(ph);if(MT!==time){MT=time;MAP=new Map();try{for(const e of ents)if(e.sd!=null)MAP.set(e.sd,e)}catch(_){}}return MAP.get(ph)}
/* fase acumulada por animal: cambia de velocidad sin saltos */
function phase(e,k,mv){const p=PR[k],now=time;if(e._swT==null){e._swT=now;e._swP=(e.sd||0)%6.28;e._swF=p.f0}const dt=Math.max(0,Math.min(.1,now-e._swT));e._swT=now;
 const tf=mv?p.f1:p.f0;e._swF+=(tf-e._swF)*Math.min(1,dt*2.5);e._swA=(e._swA==null?(mv?1:.55):e._swA)+((mv?1:.55)-(e._swA==null?.55:e._swA))*Math.min(1,dt*2);e._swP+=dt*e._swF*Math.PI*2;return e._swP}
/* ===== cola de ballenas y sirenios: cuerpo casi rigido, pedunculo que se curva y aleta caudal rigida que pivota en su union =====
   la onda viaja de la cabeza a la cola; la aleta va adelantada (cambia de angulo en mitad del golpe y queda plana en los extremos) */
const PF=new WeakMap();
function prof(sp){let P=PF.get(sp);if(P)return P;const W=sp.width,H=sp.height,d=sp.getContext('2d').getImageData(0,0,W,H).data,t=new Int16Array(W).fill(-1),b=new Int16Array(W).fill(-1);
 for(let x=0;x<W;x++)for(let y=0;y<H;y++)if(d[(y*W+x)*4+3]>40){if(t[x]<0)t[x]=y;b[x]=y}
 P={t,b,uf:null};PF.set(sp,P);return P}
function cola(sp,w,h,e,k,head,ph,S,bl,br,bt,bb,bw,bh,st){
 const P=prof(sp),cen=x=>{const sx=Math.max(0,Math.min(sp.width-1,Math.round(x*S)));return P.t[sx]<0?(bt+bb)/2:(P.t[sx]+P.b[sx]+1)/2/S};
 const uOf=x=>head>0?(br-x)/bw:(x-bl)/bw,xOf=u=>head>0?br-u*bw:bl+u*bw;
 /* union de la aleta: la columna mas angosta del tramo final (el pedunculo) */
 if(P.uf==null||P.hd!==head){let best=1e9,bu=.82;for(let u=.66;u<=.93;u+=.01){const sx=Math.round(xOf(u)*S);if(sx<0||sx>=sp.width||P.t[sx]<0)continue;const hh=P.b[sx]-P.t[sx];if(hh<best-.5){best=hh;bu=u}}P.uf=Math.max(.72,Math.min(.9,bu));P.hd=head}
 const uf=P.uf,sir=k==='sirenian',mvA=e._swA||1,Amp=bh*(sir?.17:.21)*mvA,kk=sir?1.8:2.3;
 const env=u=>u<.45?.08*u/.45:.08+.92*Math.pow(Math.min(1,(u-.45)/(uf-.45)),2.1);
 const heave=-Amp*.1*Math.sin(ph);
 const dy=u=>Amp*env(u)*Math.sin(ph-kk*u)+heave;
 const slope=u=>{const d1=dy(Math.min(uf,u+.02)),d0=dy(Math.max(0,u-.02));return Math.atan((d1-d0)/(.04*bw)*-head)};
 /* aleta: rigida, gira sobre la union con el angulo del pedunculo mas un adelanto */
 const xj=xOf(uf),cj=cen(xj),aj=slope(uf),lead=(sir?.22:.42)*mvA*Math.cos(ph-kk*uf)*head;
 BG.save();BG.translate(xj,cj+dy(uf));BG.rotate(aj+lead);
 if(head>0)BG.drawImage(sp,0,0,Math.ceil(xj*S),sp.height,-xj,-cj,xj+.5,h);
 else BG.drawImage(sp,Math.floor(xj*S),0,sp.width-Math.floor(xj*S),sp.height,0,-cj,w-xj,h);
 BG.restore();
 /* cuerpo: columnas que siguen la columna vertebral, cada una inclinada segun la curva */
 const x0=head>0?Math.floor(xj):Math.floor(bl)-st,x1=head>0?Math.ceil(br)+st:Math.ceil(xj);
 for(let x=x0;x<x1;x+=st){const u=Math.max(0,Math.min(uf,uOf(x+st/2)));if(uOf(x+st/2)<-.05){BG.drawImage(sp,x*S,0,st*S,sp.height,x,0,st,h);continue}
  const c=cen(x+st/2),a=slope(u);BG.save();BG.translate(x+st/2,c+dy(u));BG.rotate(a);BG.drawImage(sp,x*S,0,st*S,sp.height,-st/2-.5,-c,st+1,h);BG.restore()}}
/* dibuja el sprite deformado en BODY (w x h) */
function deform(sp,w,h,e,k,fl){if(BODY.width!==w||BODY.height!==h){BODY.width=w;BODY.height=h}else BG.clearRect(0,0,w,h);BG.imageSmoothingEnabled=false;
 const S=sp.width/w,b=bbox(sp),bl=b.l/S,br=(b.r+1)/S,bt=b.t/S,bb=(b.b+1)/S,bw=br-bl,bh=bb-bt,p=PR[k],mv=!!e.moving,ph=phase(e,k,mv),A=p.a*(e._swA||1);
 const head=fl?-1:1; /* +1: mira a la derecha */
 const col=(x0,x1,dx,dy,dw)=>{BG.drawImage(sp,x0*S,0,(x1-x0)*S,sp.height,Math.round(x0+dx),Math.round(dy),Math.max(1,Math.round(dw!=null?dw:(x1-x0))),h)};
 const row=(y0,y1,dx,sx)=>{const cxm=(bl+br)/2,ww=w*sx;BG.drawImage(sp,0,y0*S,sp.width,(y1-y0)*S,Math.round(cxm-(cxm)*sx+dx),Math.round(y0),Math.round(ww),Math.max(1,Math.round(y1-y0)))};
 const st=Math.max(2,Math.round(w/34));
 if(k==='cet'||k==='sirenian'||k==='eel'||k==='newt'||k==='sunfish'){
  if((k==='cet'||k==='sirenian')&&!window.COLA_OLD){cola(sp,w,h,e,k,head,ph,S,bl,br,bt,bb,bw,bh,st);return}
  /* onda vertical de cabeza a cola: u=0 cabeza, u=1 cola */
  const amp=A*bh*(k==='eel'?1.3:1.0),kk=k==='eel'?6.5:3.2,ex=k==='eel'?1.1:2.2;
  for(let x=0;x<w;x+=st){const u=head>0?(br-x)/bw:(x-bl)/bw;if(u<-.05||u>1.05){col(x,x+st,0,0);continue}const uu=Math.max(0,Math.min(1,u));
   const env=Math.pow(uu,ex)+.08*uu,dy=amp*env*Math.sin(ph-kk*uu)-amp*.08*Math.sin(ph);col(x,x+st,0,dy)}
  return}
 if(k==='fish'||k==='shark'){
  /* coletazo: la cola se abre y se cierra (escorzo) y el cuerpo ondula poquito */
  const tail0=k==='shark'?.62:.68,sw=Math.cos(ph),amp=A*bh*(k==='shark'?1.4:1.1),kk=4;
  const tx=head>0?bl+bw*(1-tail0):br-bw*(1-tail0); /* donde empieza la cola */
  const sc=.62+.38*Math.abs(sw); /* ancho de la cola: 1 de costado, .62 cuando mira hacia la camara */
  for(let x=0;x<w;x+=st){const u=head>0?(br-x)/bw:(x-bl)/bw,uu=Math.max(0,Math.min(1,u));const dy=amp*Math.pow(uu,1.8)*Math.sin(ph-kk*uu)+amp*.6*Math.pow(uu,3)*sw;
   if(uu>tail0){/* columnas de la cola comprimidas hacia la union */const nx=tx+(x-tx)*sc,nw=st*sc;col(x,x+st,nx-x,dy,nw+.6)}else col(x,x+st,0,dy)}
  return}
 if(k==='ray'){
  /* vista desde arriba: las puntas de las alas suben y bajan; la onda viaja de adelante hacia atras */
  const cxm=(bl+br)/2,half=bw/2,amp=A*bh*1.1;
  for(let x=0;x<w;x+=st){const d=Math.max(0,Math.min(1,Math.abs(x+st/2-cxm)/half)),fl=Math.sin(ph-d*1.2),dy=amp*d*d*fl,sx=1-.18*d*d*(.5+.5*fl);
   const nx=cxm+(x-cxm)*sx;col(x,x+st,nx-x,dy,st*sx+.6)}
  return}
 if(k==='rayside'){
  /* manta vista de costado: las alas (lo que esta arriba de la linea del cuerpo) suben y bajan como un aleteo lento */
  const y0=bt+bh*.62,fl2=Math.sin(ph),sc=1+A*fl2,yy=[];
  for(let y=0;y<h;y+=st){const ny=y<y0?y0+(y-y0)*sc:y+(y>bt+bh*.8?-A*bh*.15*fl2:0);
   const u=head>0?(br-0)/bw:0;BG.drawImage(sp,0,y*S,sp.width,st*S,0,Math.round(ny),w,Math.max(1,Math.round(st*(y<y0?Math.abs(sc):1))+1))}
  return}
 if(k==='jelly'||k==='octo'){
  /* latido: se contrae rapido y se relaja lento; la parte de abajo sigue con retraso y ondea */
  const q=(ph/(Math.PI*2))%1,pulse=q<.28?Math.sin(q/.28*Math.PI/2):Math.cos((q-.28)/.72*Math.PI/2),sq=A*pulse;
  const split=bt+bh*(k==='jelly'?.45:.5);
  for(let y=0;y<h;y+=st){const v=Math.max(0,Math.min(1,(y-bt)/bh));let sx,dx;
   if(y<split){sx=1-sq*1.1*(1-v*.5);dx=0}else{const lag=(y-split)/Math.max(1,bb-split);sx=1-sq*.6*Math.max(0,1-lag*1.5)+.1*sq*lag;dx=Math.sin(ph*1.0-lag*3.4)*lag*bw*(k==='jelly'?.08:.1)}
   const yy=y+(y<split?sq*bh*.18*(1-v):-sq*bh*.12*Math.min(1,(y-split)/(bh*.4)));row(y,y+st,dx,sx);void yy}
  /* empuje: sube un poco en cada contraccion */
  e._swLift=sq*bh*.35;return}
 if(k==='turtle'||k==='horse'){
  /* cabeceo suave con la brazada (tortuga) o balanceo erguido (caballito) */
  const r=(k==='turtle'?.07:.06)*Math.sin(ph)*(e._swA||1),cxm=(bl+br)/2,cym=(bt+bb)/2;BG.save();BG.translate(cxm,cym);BG.rotate(r*head);BG.translate(-cxm,-cym);BG.drawImage(sp,0,0,w,h);BG.restore();
  e._swLift=Math.max(0,Math.sin(ph))*bh*(k==='turtle'?.06:.08);return}
 BG.drawImage(sp,0,0,w,h)}
const T1=document.createElement('canvas'),TG=T1.getContext('2d');
/* reflejos de luz del sol que ondulan sobre el cuerpo (causticas) */
const CA=document.createElement('canvas');CA.width=CA.height=96;(function(){const g=CA.getContext('2d'),d=g.createImageData(96,96);for(let y=0;y<96;y++)for(let x=0;x<96;x++){const a=x/96*Math.PI*2,b=y/96*Math.PI*2;
 const v=Math.abs(Math.sin(a*3+Math.sin(b*2)*1.6)+Math.sin(b*3+Math.sin(a*2)*1.6)+Math.sin((a+b)*2)*.6);const L=v<.18?1:v<.32?.4:0;const o=(y*96+x)*4;d.data[o]=210;d.data[o+1]=245;d.data[o+2]=255;d.data[o+3]=Math.round(L*255)}g.putImageData(d,0,0)})();
function caustic(w,h,m,ph){BG.save();BG.globalCompositeOperation='source-atop';BG.globalAlpha=.3;const sc=Math.max(1,Math.round(m/3)),T=96*sc,ox=((time*9+ph*13)%T),oy=((time*5+ph*7)%T);BG.imageSmoothingEnabled=false;
 for(let y=-oy;y<h;y+=T)for(let x=-ox;x<w;x+=T)BG.drawImage(CA,x,y,T,T);BG.restore()}
const SIDE=new Set(['cet','sirenian','shark','fish','eel','newt','sunfish','turtle','rayside']);
/* giro: al cambiar de direccion el cuerpo se angosta, se da vuelta y se vuelve a ensanchar (en vez del salto de imagen) */
const TURN={rayside:.6,cet:.7,sirenian:.8,shark:.5,fish:.32,eel:.45,newt:.4,sunfish:.6,turtle:.6};
function orient(e,k){if(e._fS==null)e._fS=!!e.flip;if(!!e.flip!==e._fS&&!e._tn&&SIDE.has(k)){e._tn={t0:time,from:e._fS}}e._fS=!!e.flip;
 if(e._tn){const u=(time-e._tn.t0)/(TURN[k]||.4);if(u>=1){e._tn=null}else{const ez=u<.5?2*u*u:1-2*(1-u)*(1-u);return {fl:ez<.5?e._tn.from:!e._tn.from,sx:Math.max(.22,Math.abs(Math.cos(ez*Math.PI))),turning:1}}}
 return {fl:!!e.flip,sx:1,turning:0}}
/* cabeceo: el cuerpo se inclina hacia donde sube o baja */
function pitch(e,k){if(!SIDE.has(k))return 0;let want=0;const t=e.tgt;if(e.moving&&t){const dx=t.x-e.x,dy=t.y-e.y,ad=Math.abs(dx)+1;want=Math.max(-.32,Math.min(.32,Math.atan2(dy,ad)*.55))}
 if(k==='turtle')want*=.4;if(k==='cet'||k==='sirenian')want*=.8;const dt=Math.max(0,Math.min(.1,time-(e._piT||time)));e._piT=time;e._pi=(e._pi||0)+(want-(e._pi||0))*Math.min(1,dt*2.2);return e._pi}
drawSub=function(sp,X,Y,m,ph,sy){if(window.SWIM_OFF)return _old(sp,X,Y,m,ph,sy);let e=null;try{e=ent(ph)}catch(_){}if(!e||!sp||!sp.width)return _old(sp,X,Y,m,ph,sy);const k=kind(e.id);if(k==='crab')return _old(sp,X,Y,m,ph,sy);
 const w=34*m,h=34*m;e._swLift=0;const O=orient(e,k);
 try{const fr=e.v&&e.v.fx===2?Math.floor(time*5)%6:0,S0=sprW(e.id,e.v||VN,fr,0);sp=O.fl?S0.f:S0.c}catch(_){}
 try{deform(sp,w,h,e,k,O.fl)}catch(err){return _old(sp,X,Y,m,ph,sy)}
 try{caustic(w,h,m,e.sd||0)}catch(_){}
 const lift=Math.round(e._swLift||0),pa=pitch(e,k),head=O.fl?-1:1;
 /* burbujitas cuando arranca o acelera */
 try{if(e.moving&&e._lgT0!=null&&time-e._lgT0<.5&&Math.random()<.25&&typeof AMB!=='undefined'){const bb=bbox(sp),S=sp.width/w,tx=X-17*m+(head>0?bb.l/S:(bb.r+1)/S),ty=Y-33*m+((bb.t+bb.b)/2)/S;AMB.push({k:'bu',x:tx,y:ty,vy:-10-Math.random()*8,t:0,life:.8+Math.random()*.4})}}catch(_){}
 if(Math.abs(pa)<.004&&O.sx===1){return _old(BODY,X,Y-lift,m,ph,1)}
 if(T1.width!==w||T1.height!==h){T1.width=w;T1.height=h}else TG.clearRect(0,0,w,h);TG.imageSmoothingEnabled=false;
 if(pa||O.sx!==1){const b=bbox(BODY===null?sp:sp),S=sp.width/w,cxm=((b.l+b.r)/2)/S,cym=((b.t+b.b)/2)/S;TG.save();TG.translate(cxm,cym);TG.rotate(pa*head);TG.scale(O.sx,1);TG.translate(-cxm,-cym);TG.drawImage(BODY,0,0);TG.restore()}
 else TG.drawImage(BODY,0,0);
 return _old(T1,X,Y-lift,m,ph,1)};
window.drawSub=drawSub;window.SWIMKIND=kind;
/* velocidad con fisica: arrancan y frenan suave, los peces nadan a impulsos (coletazo y planeo), las medusas avanzan con cada latido */
try{const _sm=spMul;spMul=function(e){let r=_sm(e);try{if(e&&!e.av&&e.mov!=='a'&&!window.SWIM_OFF&&!((e.air||0)>.05)&&!(e.tgt&&e.tgt.fl)){const tg=e.tgt;if(tg!==e._lgTg){e._lgTg=tg;e._lgT0=time}const age=time-(e._lgT0==null?time:e._lgT0);let f=Math.min(1,.3+.7*Math.min(1,age/.35));if(tg){const d=Math.hypot(tg.x-e.x,tg.y-e.y);f*=Math.max(.35,Math.min(1,d/16))}if(e._tn)f*=.5;r*=f}
  if(e&&!e.av&&e.mov==='a'&&!window.SWIM_OFF){const k=kind(e.id);if(k==='crab')return r;const tg=e.tgt;if(tg!==e._lgTg){e._lgTg=tg;e._lgT0=time}
  const age=time-(e._lgT0==null?time:e._lgT0),acc=(k==='cet'||k==='sirenian'||k==='turtle')?1.4:k==='shark'?.9:.6;let f=Math.min(1,.15+.85*Math.min(1,age/acc));
  if(tg){const d=Math.hypot(tg.x-e.x,tg.y-e.y),br=(k==='cet'||k==='sirenian')?60:34;f*=Math.max(.25,Math.min(1,d/br))}
  if(k==='fish'||k==='shark'||k==='sunfish'){const q=Math.sin(e._swP||0);f*=k==='shark'?.8+.4*Math.max(0,q):.55+.9*Math.max(0,q)}
  else if(k==='jelly'||k==='octo'){const q=((e._swP||0)/(Math.PI*2))%1;f*=q<.3?1.9:.45}
  else if(k==='ray'){f*=.85+.3*Math.max(0,-Math.sin(e._swP||0))}
  if(e._tn)f*=.35;r*=f}}catch(_){}return r};window.spMul=spMul}catch(_){}

/* ===== punto 3: los que nadan en la superficie (patos, cisnes, nutrias, carpinchos, focas, pinguinos) =====
   se mecen con cada brazada, giran en curva y dejan una estela en V detras */
try{
const SURF_T={cet:0};
function surfOn(e,inW){return !e.av&&inW&&e.mov==='s'&&!e._cwT&&!(typeof CROCW!=='undefined'&&CROCW.has(e.id))}
function sphase(e,mv,bird){const now=time;if(e._spT==null){e._spT=now;e._spP=(e.sd||0)%6.28;e._spF=.5}const dt=Math.max(0,Math.min(.1,now-e._spT));e._spT=now;const tf=mv?(bird?1.9:1.3):.45;e._spF+=(tf-e._spF)*Math.min(1,dt*3);e._spP+=dt*e._spF*Math.PI*2;return e._spP}
/* en tierra: solo el giro en curva (el resto de las poses del juego quedan igual) */
function landPZ(e,inW,PZ){if(e.av||inW||(e.air||0)>.05||e.sleep||e._bz||e._cwT)return undefined;const O=orient(e,'land');if(O.sx===1&&O.fl===!!e.flip)return undefined;
 const z=Object.assign({},PZ||{});z.sx=(z.sx||1)*O.sx;if(O.fl!==!!e.flip)z.flip=!z.flip;return z}
window.SWIMPZ=function(e,inW,PZ,m,sw){try{if(window.SWIM_OFF)return undefined;if(!surfOn(e,inW))return landPZ(e,inW,PZ);const A=AMAP[e.id]||{},bird=['bird','wader','swan','duck'].includes(A.t)||(A.t||'').includes('bird');
 if(A.t==='wader'&&!e.moving)return undefined;
 const mv=!!e.moving,ph=sphase(e,mv,bird),O=orient(e,'surf'),dir=O.fl?-1:1;
 /* cabeceo y balanceo con cada brazada; los pajaros empujan con las patas: el cuerpo se adelanta y vuelve */
 const lift=Math.sin(ph)*m*(mv?.55:.3),r=(Math.sin(ph*.5+1)*.03+(mv?dir*(bird?.025:.04)*(.6+.4*Math.sin(ph)):0)),px=mv&&bird?dir*Math.max(0,Math.sin(ph))*m*.6:0;
 const z=Object.assign({},PZ||{});z.r=(z.r||0)+r;z.lift=(z.lift||0)+lift;z.px=(z.px||0)+px;z.sx=(z.sx||1)*O.sx;if(O.fl!==!!e.flip)z.flip=!z.flip;return z}catch(_){return undefined}};
TURN.surf=.45;SIDE.add('surf');TURN.land=.26;SIDE.add('land');
/* estela: puntos que deja la popa y se abren en V con el tiempo */
const WK=[];let wkT=0;
const _st=step;step=function(dt){_st(dt);try{if(window.SWIM_OFF)return;wkT+=dt;const emit=wkT>.11;if(emit)wkT=0;
 for(const e of ents){if(e.av||!e.moving||e.mov!=='s')continue;let inW=false;try{inW=isWP(Math.floor((e.x-ML)/U),Math.floor((e.y-3-MT)/U))}catch(_){}if(!surfOn(e,inW))continue;
  if(emit){const sp=sprW(e.id,e.v||VN,0,0).c,bb=sp.bb||{l:8,r:26},hw=(bb.r-bb.l)*e.m*.5,dir=e.flip?-1:1;WK.push({x:e.x-dir*hw*.75,y:e.y-1,dir,m:e.m,t:0,life:1.5});
}}
 for(let i=WK.length-1;i>=0;i--){const w=WK[i];w.t+=dt;if(w.t>w.life)WK.splice(i,1)}
 if(WK.length>400)WK.splice(0,WK.length-400)}catch(_){}};window.step=step;
const _fp=window.FPDRAW;window.FPDRAW=function(){try{_fp&&_fp()}catch(_){}try{if(window.SWIM_OFF)return;for(const w of WK){const q=w.t/w.life,a=(1-q)*(1-q)*.85,sp=(3+q*20)*(.6+w.m*.2),L=3+q*7;cx.globalAlpha=a;cx.strokeStyle='#e6f7ff';cx.lineWidth=2;
  cx.beginPath();cx.moveTo(w.x-w.dir*q*3,w.y-sp*.45);cx.lineTo(w.x-w.dir*(q*3+L),w.y-sp*.45-1);cx.moveTo(w.x-w.dir*q*3,w.y+sp*.3);cx.lineTo(w.x-w.dir*(q*3+L),w.y+sp*.3+1);cx.stroke()}cx.globalAlpha=1}catch(_){cx.globalAlpha=1}};
}catch(err){console.warn('swim surf',err)}
}catch(err){console.warn('swim',err)}})();
