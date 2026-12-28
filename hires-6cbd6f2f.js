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
const OK=af=>af===0||af===1||af===3||af===4||(af>=40&&af<72);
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
const _sw=sprW;sprW=function(id,v,fr,af){const r=_sw(id,v,fr,af);try{if(window.HDGAME_OFF||K<2)return r;const H=window.HDP;if(!H||!H[id])return r;want(id);v=v||VN;af=af||0;
  if(!IMG[id]||!OK(af)||v.fx===2||!r||!r.c||!r.c.bb)return r;
  const key=id+'|'+v.c+'|'+v.fx+'|'+af;let q=FR.get(key);if(!q){const o0=base(id,v,_sw(id,v,0,0).c);if(!o0)return r;const c=frame(o0,af);q={c,f:flip(c)};FR.set(key,q)}return q}catch(_){return r}};
window.sprW=sprW;
setInterval(()=>{try{if(typeof S!=='undefined'&&S&&S.corral)for(const c of S.corral)want(c.id)}catch(_){}},1500);
}catch(err){console.warn('hires',err)}})();
