/* ===== Animaciones 2: caminar parejo y bajar/subir la cabeza a comer de a poco =====
   - Al caminar se colaba el cuadro de "parado" cada dos pasos (af0 = [1,0,3,0]) y el animal tironeaba entre caminar y quieto.
   - El parpadeo (af 4) cortaba el pastoreo un cuadro: la cabeza subía y bajaba de golpe.
   - Pasar de parado a pastar era un corte seco entre dos dibujos: ahora el cuello baja (y sube) de a poco en ~0,7 s,
     usando el cuello articulado del dibujo de parado, y recién abajo pasa al dibujo de comer. */
(function(){try{
if(window.ANIM2_OFF||typeof IMGSPR==='undefined'||typeof sprW!=='function'||typeof GXF!=='function'||typeof animalCanvas!=='function')return;
const TR=.7;
const isQ=id=>{const o=IMGSPR[id];return !!(o&&o.a&&o.a.t==='quad'&&!o.a.gait)};
const sdOf=id=>{let s=0;for(const ch of id)s=(s*31+ch.charCodeAt(0))%997;return s};
/* nivel 0..1 -> cuadro: parado, cuello bajando (100.x con el cuello articulado) */
const LV=8,tall=id=>{const a=IMGSPR[id].a;return (a.graze||0)>50};
/* nivel 0..1 -> cuadro:
   - la mayoria: parado, cuello articulado bajando (100.x) y al final una mezcla corta con el dibujo de comer (2000+k)
   - cuello muy largo (jirafa, camellos): mezcla directa entre parado y comiendo (3000+k), porque el cuello articulado queda horizontal */
const lvAf=(l,id)=>{if(l<.1)return 0;if(id&&tall(id))return 3000+Math.max(1,Math.min(LV-1,Math.round(l*LV)));
  if(l<.6)return 100+Math.min(1.75,Math.max(0,Math.round(((l/.6)*2.75-1)*4)/4));return 2000+Math.max(1,Math.min(LV-1,Math.round((l-.6)/.4*LV)))};

/* ---- los cuadros "100.x" se dibujan con el cuello articulado del dibujo de parado, no con el dibujo de comer ---- */
let NOGR=0;const GR=new Set();
function grAccessor(id){if(GR.has(id))return;GR.add(id);const a=IMGSPR[id]&&IMGSPR[id].a;if(!a||!a.gr)return;let v=a.gr;
  try{Object.defineProperty(a,'gr',{configurable:true,enumerable:true,get(){return NOGR?null:v},set(x){v=x}})}catch(_){}}
const _ac=animalCanvas;animalCanvas=function(A,full,v,fr,af){
  if(A&&af>100&&af<103&&af%1!==0&&IMGSPR[A.id]){grAccessor(A.id);NOGR++;try{return _ac.apply(this,arguments)}finally{NOGR--}}
  return _ac.apply(this,arguments)};

/* ---- capa de afuera de GXF ---- */
const _gx=GXF;window.GXF=GXF=function(e,t,af,inW,lift){
  const q=!e.av&&!inW&&isQ(e.id);
  if(q){if(af===4)af=0;                               // parpadeo: estos dibujos no lo usan y cortaba el pastoreo
    if(e.moving&&!e.sleep&&af===0)af=1}               // caminando: siempre cuadros de caminar
  const r=_gx(e,t,af,inW,lift);
  /* canguros, ualabis, jerbos, galagos: los cuadros del salto se dibujaban pegados al piso; en la parte estirada del salto ahora despegan */
  try{if(!e.av&&!inW&&e.moving&&r[0]>=40&&r[0]<52){const o=IMGSPR[e.id];if(o&&o.a&&o.a.gait==='jump'){const h=(r[0]-40)/12;
    if(h>=.5)r[1]+=Math.sin(Math.PI*Math.min(1,(h-.5)/.5))*(2.2+1.6*Math.min(4,e.m||2))}}}catch(_){}
  /* un nivel por animal que va de parado (0) a pastando (1) en ~0,7 s, pase lo que pase alrededor */
  try{if(q&&IMGSPR[e.id].a.graze){const g=r[0]>=100&&r[0]<=111?1:0,dt=e._gt!=null?Math.max(0,Math.min(.1,t-e._gt)):1;e._gt=t;
    let l=e._gl==null?g:e._gl;const sp=dt/TR*(g?1:(e.moving?2.5:1));l=g>l?Math.min(g,l+sp):Math.max(g,l-sp);e._gl=l;
    if(l<1&&(g||l>0)){const a=lvAf(l,e.id);if(a||!g)r[0]=a}}}catch(_){}
  return r};

/* ---- el pastoreo que arranca sprW solo (por especie) tambien baja de a poco ---- */
const _sw=sprW;
/* mezcla de dos cuadros ya listos (si no estan listos, el mas cercano) */
const BL={},BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function ready(id,v,fr,af){v=v||VN;const f=v.fx===2?(fr||0):0;try{return !!SPRW[id+'|'+v.c+'|'+v.fx+'|'+f+'|'+af]}catch(_){return false}}
function blend(id,v,fr,a0,a1,L){v=v||VN;const f2=v.fx===2?(fr||0):0,key=id+'|'+v.c+'|'+v.fx+'|'+f2+'|'+a0+'>'+a1+'|'+L;if(BL[key])return BL[key];
  const A=_sw(id,v,fr,a0),B=_sw(id,v,fr,a1);if(!ready(id,v,fr,a0)||!ready(id,v,fr,a1)||!A||!B||!A.c||!B.c)return L>=LV/2?(B||A):(A||B);
  const k0=L/LV,k=k0*k0*(3-2*k0);
  const mk=(a,b)=>{const W=Math.max(a.width,b.width),H=Math.max(a.height,b.height),c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
    const ox=(W-a.width)>>1,oy=H-a.height,px=(W-b.width)>>1,py=H-b.height;
    /* fundido de pixel art: cada pixel es de un dibujo o del otro segun una trama 4x4 (nada queda transparente a medias) */
    const ta=document.createElement('canvas');ta.width=W;ta.height=H;const ga=ta.getContext('2d');ga.drawImage(a,ox,oy);const da=ga.getImageData(0,0,W,H).data;
    ga.clearRect(0,0,W,H);ga.drawImage(b,px,py);const db=ga.getImageData(0,0,W,H).data;const out=g.createImageData(W,H),o=out.data;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,th=(BAY[(y&3)*4+(x&3)]+.5)/16,src=th<k?db:da;o[i]=src[i];o[i+1]=src[i+1];o[i+2]=src[i+2];o[i+3]=src[i+3]}
    g.putImageData(out,0,0);
    const ba=a.bb||{t:0,l:0,r:a.width-1},bb=b.bb||{t:0,l:0,r:b.width-1};
    c.bb={t:Math.min(ba.t+oy,bb.t+py),l:Math.min(ba.l+ox,bb.l+px),r:Math.max(ba.r+ox,bb.r+px)};return c};
  return BL[key]={c:mk(A.c,B.c),f:mk(A.f||A.c,B.f||B.c)}}
sprW=function(id,v,fr,af){
  if(af>=2000&&af<2000+LV)return blend(id,v,fr,101.75,103,af-2000);
  if(af>=3000&&af<3000+LV)return blend(id,v,fr,60,103,af-3000);
  if(!af){const o=IMGSPR[id];if(o&&o.a&&o.a.t==='quad'&&!o.a.gait&&o.a.graze&&window.GRZOK&&GRZOK(id)){
    const sd=sdOf(id),P=o.a.graze>=30?30:40,G=o.a.graze>=30?7:3.5,q=(performance.now()/1000+sd)%P;
    if(q<G){if(q<TR||q>G-TR){const a2=lvAf(q<TR?q/TR:(G-q)/TR,id);return a2?sprW(id,v,fr,a2):_sw(id,v,fr,60)}}}}
  return _sw(id,v,fr,af)};
window.sprW=sprW;
}catch(err){console.warn('anim2',err)}})();
/* ===== pinguinos en el agua: nadan acostados (panza abajo, cabeza adelante), no parados ===== */
(function(){try{if(window.ANIM2_OFF)return;const _sp=window.SWIMPZ;if(!_sp)return;
window.SWIMPZ=function(e,inW,PZ,m,sw){let z=_sp.apply(this,arguments);try{if(inW&&!e.av&&e.id&&e.id.indexOf('pinguino')===0){
  z=Object.assign({},z||PZ||{});const fr=(!!e.flip)!==(!!z.flip);/* mira a la derecha (el dibujo base mira a la izquierda) */
  const t=typeof time!=='undefined'?time:performance.now()/1000,ph=t*(e.moving?5:1.6)+(e.sd||0);
  z.r=(fr?-1:1)*(window.PING_R||1.25)+Math.sin(ph)*.06;z.lift=(z.lift||0)-(window.PING_L!=null?window.PING_L:2)*m;z.px=(z.px||0)}}catch(_){}return z};
}catch(err){console.warn('anim2 ping',err)}})();
/* ===== saltos segun el tamaño: elefantes, jirafas, hipopótamos, bisontes, alces o avestruces no saltan;
   caballos, vacas, ciervos u osos apenas despegan. Vale para la alegría, atrapar copos, el toque y los demás gestos con salto ===== */
(function(){try{if(window.ANIM2_OFF)return;let done=false;
function kOf(e){if(e.av)return 1;const A=(typeof AMAP!=='undefined'&&AMAP[e.id])||{},o=typeof IMGSPR!=='undefined'&&IMGSPR[e.id],g=o&&o.a&&o.a.gait;
  if(g==='jump'||g==='hop'||g==='frog'||(e.air||0)>.05)return 1;const t=A.t,m=A.m||1;
  if(m>=3||t==='elephant'||t==='longneck')return .08;
  if(m>=2&&['hoofed','bear','pig','wader'].includes(t))return .3;return 1}
function install(){if(done||typeof GXF!=='function'||typeof poseOf!=='function')return;done=true;
  const _g=GXF;window.GXF=GXF=function(e,t,af,inW,lift){const r=_g.apply(this,arguments);
    try{if(e._tapT&&r[1]>0){const k=kOf(e);if(k<1)r[1]*=k}}catch(_){}return r};   // el saltito al tocarlo
  const _p=poseOf;poseOf=function(e,m,sw){const z=_p.apply(this,arguments);      // gestos (alegría, copos, hipo...): se recalculan en cada cuadro
    try{if(z&&!e.av){const k=kOf(e);if(k<1&&(z.lift>0||z.r)){const n=Object.assign({},z);if(n.lift>0)n.lift*=k;if(n.r)n.r*=Math.max(.25,k);return n}}}catch(_){}return z};
  window.poseOf=poseOf}
if(document.readyState==='complete')setTimeout(install,0);else window.addEventListener('load',()=>setTimeout(install,0));setTimeout(install,4000);
}catch(err){console.warn('anim2 saltos',err)}})();
/* ===== pinguinos en la nieve: cada tanto se tiran de panza y se deslizan, levantando nieve ===== */
(function(){try{if(window.ANIM2_OFF)return;const _sp=window.SWIMPZ;if(!_sp)return;
const onSnow=e=>{try{const t=tileAt({x:e.x,y:e.y-3});return t>=0&&S.ter[t]==='n'}catch(_){return false}};
window.SWIMPZ=function(e,inW,PZ,m,sw){let z=_sp.apply(this,arguments);try{if(!inW&&!e.av&&e.id&&e.id.indexOf('pinguino')===0){
  const t=typeof time!=='undefined'?time:performance.now()/1000;
  /* al arrancar a caminar sobre nieve, 1 de cada 3 veces se tira de panza */
  if(e.moving&&!e._pgMv){e._pgMv=1;e._sld=onSnow(e)&&Math.random()<(window.PING_SLIDE||.35)?t:0}else if(!e.moving){e._pgMv=0}
  if(e._sld&&(!e.moving||!onSnow(e)))e._sld=0;
  const dx=e._pgX!=null?e.x-e._pgX:0;e._pgX=e.x;if(Math.abs(dx)>.05)e._pgD=dx>0?1:-1;
  if(e._sld){const k=Math.min(1,(t-e._sld)/.25),base=z||PZ||{};z=Object.assign({},base);
    /* que mire para donde se desliza (cabeza adelante, panza abajo) */if(e._pgD){const wantLeft=e._pgD<0;z.flip=wantLeft!==!!e.flip}const fr=(!!e.flip)!==(!!z.flip);
    z.r=(fr?-1:1)*1.4*k+Math.sin(t*9)*.02*k;z.lift=(z.lift||0)+2.3*(m||2)*k;z.sx=(z.sx||1);
    if(typeof AMB!=='undefined'&&Math.random()<.5){const bk=(e.flip?1:-1);AMB.push({k:'sm',x:e.x+bk*(4+Math.random()*6)*(m||2)*.5,y:e.y-1,vy:-6-Math.random()*8,t:0,life:.45+Math.random()*.25,col:'rgba(200,218,242,.9)'})}}}}catch(_){}return z};
}catch(err){console.warn('anim2 slide',err)}})();
/* ===== lo que te salió (huevos, baúles, regalos): los pixeles del animal se ven parejos =====
   El dibujo de 132 px se mostraba a 180 px con 'pixelated': 1,36 veces, así que unos pixeles quedaban de 1 y otros de 2
   y en los animales chicos la textura se veía rara (rayada, despareja). Ahora se agranda x4 exacto y el navegador lo achica
   suave a 180: todos los pixeles iguales, bordes limpios, mismo encuadre de siempre. */
(function(){try{if(window.ANIM2_OFF)return;
const CACHE=new Map();
/* EPX (Scale2x) sobre ImageData: duplica la definición suavizando diagonales sin inventar colores */
function epx(src,w,h){const o=new Uint8ClampedArray(w*h*16);const W2=w*2;const px=(x,y)=>(x<0||y<0||x>=w||y>=h)?-1:(y*w+x)*4;
  const eq=(i,j)=>{if(i<0||j<0)return i===j;return Math.abs(src[i]-src[j])+Math.abs(src[i+1]-src[j+1])+Math.abs(src[i+2]-src[j+2])+Math.abs(src[i+3]-src[j+3])<=24};
  const put=(x,y,i)=>{const q=(y*W2+x)*4;if(i<0){o[q+3]=0;return}o[q]=src[i];o[q+1]=src[i+1];o[q+2]=src[i+2];o[q+3]=src[i+3]};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const P=px(x,y),A=px(x,y-1),B=px(x+1,y),C=px(x-1,y),D=px(x,y+1);
    let q1=P,q2=P,q3=P,q4=P;
    if(eq(C,A)&&!eq(C,D)&&!eq(A,B))q1=A;if(eq(A,B)&&!eq(A,C)&&!eq(B,D))q2=B;if(eq(D,C)&&!eq(D,B)&&!eq(C,A))q3=C;if(eq(B,D)&&!eq(B,A)&&!eq(D,C))q4=D;
    put(2*x,2*y,q1);put(2*x+1,2*y,q2);put(2*x,2*y+1,q3);put(2*x+1,2*y+1,q4)}
  return o}
function bbox(c){const g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height).data;let l=1e9,t=1e9,r=-1,b=-1;
  for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>8){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y}return r<0?null:{l,t,w:r-l+1,h:b-t+1}}
/* dibujo grande en alta: parte del dibujo chico original (cada pixel una sola vez), lo agranda con EPX hasta pasar el tamaño
   final y el navegador lo achica suave. Mismo encuadre que el dibujo grande de siempre. */
function hdOf(url){try{let key=null;for(const k in SPR)if(SPR[k]._u===url){key=k;break}if(!key)return null;
  const [id,cs,fs]=key.split('|');if(!AMAP[id])return null;const num=x=>(x==='null'||x==='undefined'||x==='')?(x==='undefined'?undefined:null):+x;
  const v=Object.assign({},VN,{c:num(cs),fx:num(fs)});const big=SPR[key].c,nat=sprW(id,v,0,0).c;
  const B=bbox(big),N=bbox(nat);if(!B||!N)return null;const K=4,tw=B.w*K;if(N.w*1.5>B.w)return null;/* si casi no se agranda, no hace falta */
  let w=N.w,h=N.h,d=nat.getContext('2d').getImageData(N.l,N.t,w,h).data;
  for(let n=0;n<4&&w<tw;n++){d=epx(d,w,h);w*=2;h*=2}
  const m=document.createElement('canvas');m.width=w;m.height=h;m.getContext('2d').putImageData(new ImageData(d,w,h),0,0);
  const c=document.createElement('canvas');c.width=big.width*K;c.height=big.height*K;const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  /* achicar en dos pasos si hace falta, para que quede nítido y sin serrucho */
  let src=m;while(src.width>tw*2){const t=document.createElement('canvas');t.width=Math.round(src.width/2);t.height=Math.round(src.height/2);const tg=t.getContext('2d');tg.imageSmoothingQuality='high';tg.drawImage(src,0,0,t.width,t.height);src=t}
  g.drawImage(src,B.l*K,B.t*K,B.w*K,B.h*K);return c.toDataURL()}catch(_){return null}}
/* dibujos nuevos en alta (Gemini) para la imagen grande: hdp/<id>.webp, mismo lugar que este script */
const HDBASE=(()=>{try{const s=document.currentScript&&document.currentScript.src||'';return s?s.replace(/[^\/]*$/,'')+'hdp/':'hdp/'}catch(_){return 'hdp/'}})();
const U2K=new Map();let nK=-1;function keyOf(url){let k=U2K.get(url);if(k)return k;const ks=Object.keys(SPR);if(ks.length!==nK){nK=ks.length;for(const q of ks)if(SPR[q]._u)U2K.set(SPR[q]._u,q)}else for(const q of ks)if(SPR[q]._u&&!U2K.has(SPR[q]._u))U2K.set(SPR[q]._u,q);return U2K.get(url)||null}
function loadImg(src){return new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src=src})}
async function hdArt(url){if(window.HDART_OFF)return null;const key=keyOf(url);if(!key)return null;const [id,cs,fs]=key.split('|');const H=window.HDP||{};if(!H[id])return null;
  const im=await loadImg(HDBASE+id+'.webp?v='+H[id]);if(!im)return null;
  const num=x=>(x==='null'||x==='undefined'||x==='')?null:+x;const c0=num(cs),f0=num(fs);
  /* el dibujo con su color y su efecto, igual que el chico */
  const a=document.createElement('canvas');a.width=im.width;a.height=im.height;const ag=a.getContext('2d');ag.drawImage(im,0,0);
  try{if((c0!=null||f0!=null)&&typeof window.VARCOL==='function')window.VARCOL(AMAP[id],{c:c0,fx:f0},a,0,null)}catch(_){}
  const big=SPR[key].c,B=bbox(big);if(!B)return null;const K=4;
  /* los chicos se ven más grandes que antes (ahora tienen detalle), sin pasarse del círculo */
  const r=im.height/im.width;let tw=Math.min(118,Math.max(B.w,86));let th=tw*r;if(th>104){th=104;tw=th/r}
  const cx=B.l+B.w/2,by=B.t+B.h;const c=document.createElement('canvas');c.width=big.width*K;c.height=big.height*K;const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  g.drawImage(a,(cx-tw/2)*K,(by-th)*K,tw*K,th*K);return c.toDataURL()}
function nice(url){if(CACHE.has(url))return Promise.resolve(CACHE.get(url));
  return hdArt(url).catch(()=>null).then(hd=>{if(hd){CACHE.set(url,hd);return hd}return nice0(url)})}
function nice0(url){const h=window.HDPORT_OFF?null:hdOf(url);if(h){CACHE.set(url,h);return Promise.resolve(h)}
  return new Promise(res=>{const im=new Image();im.onload=()=>{try{
    const K=4,c=document.createElement('canvas');c.width=im.width*K;c.height=im.height*K;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im,0,0,c.width,c.height);
    const u=c.toDataURL();CACHE.set(url,u);res(u)}catch(_){res(url)}};im.onerror=()=>res(url);im.src=url})}
function fix(root){(root||document).querySelectorAll('#mbox .halo img:not([data-nice])').forEach(img=>{img.dataset.nice='1';const u=img.getAttribute('src');if(!u||u.indexOf('data:image')!==0)return;
  nice(u).then(n=>{if(n!==u){img.src=n;img.style.imageRendering='auto'}})})}
/* el resto de las imágenes de animales (álbum, lista del corral, cartel de ubicar): si hay dibujo en alta, se usa */
const HDC=new Map(),HDOUT=new Set();
function fixAll(){if(window.HDART_OFF)return;const H=window.HDP;if(!H)return;document.querySelectorAll('img').forEach(img=>{if(img.closest('#mbox .halo'))return;const u=img.getAttribute('src');if(!u||u.indexOf('data:image/png')!==0||HDOUT.has(u)||img.dataset.hd===u.slice(-40))return;img.dataset.hd=u.slice(-40);
  if(HDC.has(u)){const h=HDC.get(u);if(h){img.src=h;img.style.imageRendering='auto'}return}
  hdFit(u,(()=>{if(img.classList.contains('unk'))return null;const cd=img.closest('[data-id]');if(cd)return cd.dataset.id;const pu=img.closest('[data-u]');if(pu&&typeof S!=='undefined'&&S.pets){const p=S.pets.find(q=>String(q.uid)===pu.dataset.u);if(p)return {id:p.id,c:p.c,fx:p.fx}}return null})()).catch(()=>null).then(h=>{HDC.set(u,h||null);if(h){HDOUT.add(h);if(img.getAttribute('src')===u){img.src=h;img.style.imageRendering='auto'}}})})}

/* cualquier imagen de un animal (de cualquier tamaño): el dibujo en alta ocupa el mismo lugar que el dibujo chico */
async function hdFit(url,hint){const H=window.HDP||{};let id=null,c0=null,f0=null;const key=keyOf(url);
  if(key){const p=key.split('|');id=p[0];const num=x=>(x==='null'||x==='undefined'||x==='')?null:+x;c0=num(p[1]);f0=num(p[2])}else{const h=hint&&typeof hint==='object'?hint:null;if(h){id=h.id;c0=h.c==null?null:h.c;f0=h.fx==null?null:h.fx}else id=(typeof U2I!=='undefined'&&U2I.get(url))||hint||null}
  if(!id||!H[id])return null;const [im,sm]=await Promise.all([loadImg(HDBASE+id+'.webp?v='+H[id]),loadImg(url)]);if(!im||!sm)return null;
  const s=document.createElement('canvas');s.width=sm.width;s.height=sm.height;s.getContext('2d').drawImage(sm,0,0);const B=bbox(s);if(!B)return null;
  const a=document.createElement('canvas');a.width=im.width;a.height=im.height;a.getContext('2d').drawImage(im,0,0);
  try{if((c0!=null||f0!=null)&&typeof window.VARCOL==='function')window.VARCOL(AMAP[id],{c:c0,fx:f0},a,0,null)}catch(_){}
  const K=Math.max(1,Math.ceil(240/sm.width)),r=im.height/im.width;let tw=B.w,th=tw*r;if(th>B.h*1.4){th=B.h*1.4;tw=th/r}
  const c=document.createElement('canvas');c.width=sm.width*K;c.height=sm.height*K;const g=c.getContext('2d');g.imageSmoothingQuality='high';
  g.drawImage(a,(B.l+B.w/2-tw/2)*K,(B.t+B.h-th)*K,tw*K,th*K);return c.toDataURL()}
window.__hdFit=hdFit;window.__keyOf=keyOf;let fq=0;const mo=new MutationObserver(()=>{fix();if(!fq){fq=1;setTimeout(()=>{fq=0;try{fixAll()}catch(_){}},120)}});
const go=()=>{if(document.body)mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});else setTimeout(go,500)};go();
}catch(err){console.warn('anim2 reveal',err)}})();
