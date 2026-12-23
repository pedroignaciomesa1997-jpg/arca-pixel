/* ===== INTERFAZ NUEVA: íconos y escenarios dibujados con Gemini, siluetas nuevas, tarjetas con fondo ===== */
(function(){try{
const U=window.UIIMG||{},IMG={};let ready=false;
const cvOf=k=>{const im=IMG[k];if(!im)return null;const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im,0,0);return c};
const hx=h=>{h=h.replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]};
/* -- siluetas del álbum con el dibujo nuevo -- */
const SL={};
const SLC={};function silSrc(id){if(!SLC[id]){sil(id)}return SLC[id]}
window.sil=function(id){if(SL[id])return SL[id];try{const s=spr(id).c,W=s.width,H=s.height,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(s,0,0);
  const d=g.getImageData(0,0,W,H),D=d.data,O=new Uint8ClampedArray(D.length);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(D[i+3]>90){O[i]=20;O[i+1]=17;O[i+2]=30;O[i+3]=255;continue}
    let e=false;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+a,yy=y+b;if(xx>=0&&yy>=0&&xx<W&&yy<H&&D[((yy*W+xx)*4)+3]>90){e=true;break}}
    if(e){O[i]=92;O[i+1]=80;O[i+2]=128;O[i+3]=255}}
  g.putImageData(new ImageData(O,W,H),0,0);SLC[id]=c;return SL[id]=c.toDataURL()}catch(e){return ''}};
/* -- tinte de un ícono: lo verde puro toma el color, lo blanco toma un tono suave -- */
function tint(c,colA,colB){const W=c.width,H=c.height,o=document.createElement('canvas');o.width=W;o.height=H;const g=o.getContext('2d');g.drawImage(c,0,0);const d=g.getImageData(0,0,W,H),D=d.data;
  const A=colA?hx(colA):null,B=colB?hx(colB):null;
  for(let i=0;i<D.length;i+=4){if(!D[i+3])continue;const r=D[i],gg=D[i+1],b=D[i+2];
    const green=gg>r+40&&gg>b+40;
    if(green&&B){const v=gg/185;for(let k=0;k<3;k++)D[i+k]=Math.min(255,B[k]*v)}
    else if(A&&r>150&&gg>150&&b>140&&Math.max(r,gg,b)-Math.min(r,gg,b)<40){const v=(r+gg+b)/3/235;for(let k=0;k<3;k++)D[i+k]=Math.min(255,A[k]*v*1.04+18)}}
  g.putImageData(d,0,0);return o}
/* -- cajas, huevos y cofres -- */
const _box=window.boxCanvas;
function boxNew(B){
  if(B.spr==='egg'&&IMG.ui_egg){const c=tint(cvOf('ui_egg'),B.col&&B.col.a,B.col&&B.col.b);return c}
  if(B.spr==='crate'&&IMG.ui_crate)return cvOf('ui_crate');
  if(B.spr==='chest'&&IMG.ui_chest)return cvOf('ui_chest');
  if(B.spr==='fbox'&&IMG.ui_fbox)return cvOf('ui_fbox');
  if(B.spr==='mystery'&&IMG.ui_mystery)return tint(cvOf('ui_mystery'),null,(B.col&&B.col.a)||'#7a4ad8');
  return _box(B)}
/* -- íconos de recursos -- */
const RES={huevo:'ui_huevito',leche:'ui_leche',lana:'ui_lana',miel:'ui_miel',mimos:'ui_t_amigos',bolsa:'ui_bag',plumas:'ui_plumas',trufa:'ui_trufa',regalo:'ui_gift',regalo4:'ui_gift'};
const _icon=window.icon;
function iconNew(k){if(RES[k]&&IMG[RES[k]])return cvOf(RES[k]);
  if(String(k).startsWith('w_ter_')&&window.TEXDATA){const t=k.slice(6),nm={p:'pasto',w:'agua',a:'arena',n:'nieve',r:'roca',t:'tierra',c:'camino',h:'pradera'}[t]||t;const src=TEXDATA[nm];if(src&&TXI[nm]&&TXI[nm].complete){const c=document.createElement('canvas');c.width=c.height=24;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(TXI[nm],0,0,48,48,0,0,24,24);return c}}
  return _icon(k)}
const TXI={};if(window.TEXDATA)for(const k in TEXDATA){const im=new Image();im.src=TEXDATA[k];TXI[k]=im}
/* -- escenarios (tarjeta de la mascota y escenario del personaje) -- */
const SCK={granja:'sc_granja',sa:'sc_sa',na:'sc_na',eu:'sc_eu',af:'sc_af',as:'sc_as',oc:'sc_oc',po:'sc_po',mar:'sc_mar'};
const _scene=window.sceneBG;
function sceneNew(g,k,t){const im=IMG[SCK[k]];if(!im)return _scene(g,k,t);
  const W=CARD_W,H=CARD_H,s=Math.max(W/im.width,H/im.height),w=im.width*s,h=im.height*s;g.imageSmoothingEnabled=false;g.drawImage(im,Math.round((W-w)/2),Math.round(H-h),Math.round(w),Math.round(h));
  // un poco de vida: nubes/aves que pasan y destellos
  if(k==='mar'){for(let i=0;i<6;i++){const x=(i*37+t*8)%W,y=H-((t*14+i*29)%H);g.fillStyle='rgba(220,240,255,.55)';g.fillRect(Math.round(x),Math.round(y),2,2)}}
  else if(false&&k!=='po'){for(let i=0;i<2;i++){const bx=((t*12+i*90)%(W+40))-20,by=14+i*9+Math.sin(t*2.6+i)*2;g.fillStyle='#1b120b';g.fillRect(Math.round(bx),Math.round(by),2,1);g.fillRect(Math.round(bx)+2,Math.round(by)-1,2,1);g.fillRect(Math.round(bx)+4,Math.round(by),2,1)}}
  else{for(let i=0;i<10;i++){const x=(i*23+Math.sin(t+i)*6)%W,y=(t*10+i*31)%H;g.fillStyle='rgba(255,255,255,.8)';g.fillRect(Math.round(x),Math.round(y),1,1)}}}
window.sceneOf=k=>IMG[SCK[k]]||null;
/* -- dibujo recortado y agrandado para que los animales chicos no queden perdidos -- */
const FIT={};function fitUrl(src,key){if(FIT[key])return FIT[key];const W=src.width,H=src.height,d=src.getContext('2d').getImageData(0,0,W,H).data;let t=H,b=-1,l=W,r=-1;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>20){if(y<t)t=y;if(y>b)b=y;if(x<l)l=x;if(x>r)r=x}
  if(b<0)return null;const w=r-l+1,h=b-t+1,Z=88;let s=Math.min(76/w,64/h);s=s>=1?Math.floor(s):s;s=Math.min(s,4);
  const c=document.createElement('canvas');c.width=c.height=Z;const g=c.getContext('2d');g.imageSmoothingEnabled=false;const dw=Math.round(w*s),dh=Math.round(h*s);
  g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(Z/2,Z-9,Math.max(8,dw*.38),3,0,0,7);g.fill();
  g.drawImage(src,l,t,w,h,Math.round((Z-dw)/2),Z-9-dh+2,dw,dh);return FIT[key]=c.toDataURL()}
/* -- qué paisaje le toca a cada especie -- */
const BIOSC={selva:'sa',desierto:'af',pradera:'af',polar:'po',mar:'mar',costa:'mar',montana:'na',bosque:'eu',humedal:'sa',granja:'granja'};
function sceneFor(id){const A=AMAP[id];if(!A)return'granja';if(A.mov==='a')return'mar';const b=A.bio0||A.bio;if(b==='polar')return'po';if(b==='granja')return'granja';
  const c=A.cont||new Set();const L=['sa','af','as','oc','na','eu'].filter(k=>c.has(k));if(L.length===1)return L[0];
  if(L.length>=2&&L.length<=3){const m=BIOSC[b];if(m&&L.includes(m))return m;return L[0]}return BIOSC[b]||'granja'}
/* -- tarjetas del álbum: fondo del lugar donde vive y marco del color de rareza -- */
const SCU={};function sceneUrl(k){if(SCU[k])return SCU[k];const im=IMG[SCK[k]];if(!im)return null;const c=document.createElement('canvas');c.width=60;c.height=60;const g=c.getContext('2d');g.imageSmoothingEnabled=false;const s=60/im.height;g.drawImage(im,Math.round((60-im.width*s)/2),0,Math.round(im.width*s),60);return SCU[k]=c.toDataURL()}
function decorate(root){if(!ready)return;root.querySelectorAll('.card[data-a=ficha]:not([data-dec])').forEach(cd=>{cd.dataset.dec=1;const id=cd.dataset.id,A=AMAP[id];if(!A)return;
  const rk=cd.querySelector('.rk'),col=rk?rk.style.background:'';const seen=S.seen&&S.seen[id];
  const img=cd.querySelector('img');if(img){try{if(seen){const f=fitUrl(spr(id).c,'s'+id);if(f)img.src=f}else{const f=fitUrl(silSrc(id),'k'+id);if(f)img.src=f}}catch(e){}const u=seen?sceneUrl(sceneFor(id)):null;img.classList.add('scn');if(u){img.style.backgroundImage=`url(${u})`;img.style.backgroundSize='cover'}else img.classList.add('unk')}
  if(col&&seen){cd.style.setProperty('--rc',col);cd.classList.add('rkc')}})}
/* -- de qué animal es cada dibujo (para ponerle su paisaje detrás) -- */
const U2I=new Map();try{const _spr=spr;spr=function(id,v){const r=_spr(id,v);try{if(r._u)U2I.set(r._u,id);else{const d=Object.getOwnPropertyDescriptor(r,'url');if(d&&d.get&&!r._w){r._w=1;Object.defineProperty(r,'url',{get(){const u=d.get.call(r);U2I.set(u,id);return u}})}}}catch(e){}return r}}catch(e){}
function bigScene(k,W,H){const im=IMG[SCK[k]];if(!im)return null;const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.imageSmoothingEnabled=false;const s=Math.max(W/im.width,H/im.height);g.drawImage(im,Math.round((W-im.width*s)/2),Math.round(H-im.height*s),Math.round(im.width*s),Math.round(im.height*s));return c.toDataURL()}
const BSC={};function sceneUrlBig(k){return BSC[k]||(BSC[k]=bigScene(k,111,111))}
function decorate2(root){
  root.querySelectorAll('.reveal .halo:not([data-dec])').forEach(h=>{const im=h.querySelector('img');if(!im)return;const id=U2I.get(im.src);if(!id||!AMAP[id])return;h.dataset.dec=1;const u=sceneUrlBig(sceneFor(id));if(u){h.classList.add('hsc');h.style.setProperty('--sc',`url(${u})`)}});
  const ins=root.querySelector('#inspector .insp img:not([data-dec])');if(ins){const id=U2I.get(ins.src);if(id&&AMAP[id]){ins.dataset.dec=1;const u=sceneUrl(sceneFor(id));if(u){ins.classList.add('scn');ins.style.backgroundImage=`url(${u})`;ins.style.backgroundSize='cover'}}}}
/* -- botones y pestañas con dibujos -- */
function tabIcons(){const css=[];const map={corral:'ui_t_corral',tienda:'ui_t_tienda',album:'ui_t_album',personaje:'ui_t_personaje',amigos:'ui_t_amigos'};
  for(const t in map)if(U[map[t]])css.push(`nav#tabs button[data-tab=${t}]::before{background-image:url(${U[map[t]]})!important;width:26px!important;height:26px!important;background-size:contain!important}`);
  if(U.ui_logo)css.push(`.brand i{background-image:url(${U.ui_logo})!important;width:46px!important;height:38px!important}`);
  if(U.ui_hammer)css.push(`#mBuild::before{content:"";display:inline-block;width:20px;height:20px;vertical-align:-5px;margin-right:5px;background:url(${U.ui_hammer}) center/contain no-repeat;image-rendering:pixelated}`);
  if(U.ui_binoc)css.push(`#mVer::before{content:"";display:inline-block;width:20px;height:20px;vertical-align:-5px;margin-right:5px;background:url(${U.ui_binoc}) center/contain no-repeat;image-rendering:pixelated}`);
  if(U.ui_bag)css.push(`#collectBtn::before{content:"";display:inline-block;width:22px;height:22px;vertical-align:-6px;margin-right:6px;background:url(${U.ui_bag}) center/contain no-repeat;image-rendering:pixelated}`);
  if(U.ui_gift)css.push(`#dailyBtn::before{content:"";display:inline-block;width:22px;height:22px;vertical-align:-6px;margin-right:6px;background:url(${U.ui_gift}) center/contain no-repeat;image-rendering:pixelated}#dailyBtn::after{content:none!important}`);
  const st=document.createElement('style');st.textContent=css.join('\n');document.head.appendChild(st)}
function apply(){ready=true;
  try{boxCanvas=boxNew}catch(e){}try{icon=iconNew}catch(e){}try{sceneBG=sceneNew}catch(e){}
  try{for(const k in BSPR)delete BSPR[k]}catch(e){}try{for(const k in ICV)delete ICV[k];for(const k in ICU)delete ICU[k];for(const k in WIC)delete WIC[k]}catch(e){}
  try{if(IMG.ui_coin){const c=cvOf('ui_coin');COINC=c;COIN=c.toDataURL();const ci=document.getElementById('coinIco');if(ci)ci.src=COIN}}catch(e){}
  tabIcons();
  try{renderActive()}catch(e){}
  const mo=new MutationObserver(()=>{decorate(document.body);decorate2(document.body)});mo.observe(document.getElementById('app'),{childList:true,subtree:true});mo.observe(document.getElementById('modal'),{childList:true,subtree:true});decorate(document.body)}
const keys=Object.keys(U);let n=keys.length;if(!n){apply();return}
keys.forEach(k=>{const im=new Image();im.onload=im.onerror=()=>{if(im.width)IMG[k]=im;if(--n===0)apply()};im.src=U[k]});
}catch(err){console.warn('ui',err)}})();

/* ===== GLOBOS SOBRE LOS ANIMALES: avisos, monedas y regalos ===== */
(function(){try{
const RR=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const UI={};const uim=k=>{if(UI[k]!==undefined)return UI[k];const src=(window.UIIMG||{})[k];if(!src)return UI[k]=null;const im=new Image();im.src=src;UI[k]=im;return im};
const TXN={p:'pasto',t:'tierra',a:'arena',n:'nieve',r:'roca',w:'agua',c:'camino',h:'pradera'},TXC={};
function terIc(t){if(TXC[t]!==undefined)return TXC[t];const nm=TXN[t]||t,src=window.TEXDATA&&TEXDATA[nm];if(!src)return TXC[t]=null;const im=new Image();im.src=src;return TXC[t]=im}
let SCARED=null;function scared(){if(SCARED)return SCARED;const c=document.createElement('canvas');c.width=c.height=26;const g=c.getContext('2d');
 const gr=g.createRadialGradient(10,9,2,13,13,11);gr.addColorStop(0,'#fff4b0');gr.addColorStop(1,'#f0b830');g.beginPath();g.arc(13,13,10.5,0,7);g.fillStyle=gr;g.fill();g.lineWidth=1.5;g.strokeStyle='#5a3a10';g.stroke();
 g.fillStyle='#fff';g.beginPath();g.ellipse(9,11,3,3.6,0,0,7);g.ellipse(17,11,3,3.6,0,0,7);g.fill();g.strokeStyle='#5a3a10';g.lineWidth=1;g.stroke();
 g.fillStyle='#2a1a08';g.beginPath();g.arc(9,11.5,1.4,0,7);g.arc(17,11.5,1.4,0,7);g.fill();
 g.fillStyle='#5a2010';g.beginPath();g.ellipse(13,18.5,2.6,3,0,0,7);g.fill();
 g.fillStyle='#7ac8ff';g.beginPath();g.moveTo(22,4);g.quadraticCurveTo(25,9,22,10);g.quadraticCurveTo(19,9,22,4);g.fill();g.strokeStyle='#1a4a8a';g.lineWidth=.8;g.stroke();
 g.strokeStyle='#5a3a10';g.lineWidth=1.2;g.beginPath();g.moveTo(6,6.5);g.lineTo(10,7.5);g.moveTo(20,6.5);g.lineTo(16,7.5);g.stroke();return SCARED=c}
function warn(X,Y,ic){const I=ic==='w_conv_presa'?scared():wIcon(ic),t=time,bob=Math.round(Math.sin(t*2.2+X*.05)*1.5),R=15,cx0=Math.round(X),cy0=Math.round(Y-R-7+bob);
  // sombra
  cx.fillStyle='rgba(10,8,30,.25)';cx.beginPath();cx.ellipse(cx0+1,cy0+R+9,7,2,0,0,7);cx.fill();
  // globo redondo con colita
  cx.beginPath();cx.arc(cx0,cy0,R,0,7);cx.moveTo(cx0-5,cy0+R-2);cx.lineTo(cx0,cy0+R+6);cx.lineTo(cx0+5,cy0+R-2);
  cx.fillStyle='#2a1a12';cx.lineWidth=4;cx.strokeStyle='#2a1a12';cx.stroke();
  const gr=cx.createLinearGradient(0,cy0-R,0,cy0+R);gr.addColorStop(0,'#fffaf0');gr.addColorStop(1,'#f3e2c4');cx.fillStyle=gr;cx.fill();
  // brillito
  cx.fillStyle='rgba(255,255,255,.8)';cx.beginPath();cx.ellipse(cx0-6,cy0-8,4,2,-.5,0,7);cx.fill();
  const sm=cx.imageSmoothingEnabled;const ti=String(ic).startsWith('w_ter_')?terIc(ic.slice(6)):null;
  if(ti&&ti.complete&&ti.width){cx.save();cx.beginPath();cx.arc(cx0,cy0,10,0,7);cx.clip();cx.imageSmoothingEnabled=false;cx.drawImage(ti,40,40,60,60,cx0-10,cy0-10,20,20);cx.restore();cx.beginPath();cx.arc(cx0,cy0,10,0,7);cx.lineWidth=1.5;cx.strokeStyle='#2a1a12';cx.stroke();cx.fillStyle='rgba(255,255,255,.35)';cx.beginPath();cx.ellipse(cx0-4,cy0-5,3,1.5,-.5,0,7);cx.fill()}
  else{cx.imageSmoothingEnabled=true;cx.drawImage(I,cx0-11,cy0-11,22,22)}cx.imageSmoothingEnabled=sm;
  // insignia roja con "!" que late
  const p=1+.12*Math.sin(t*5),bx=cx0+R-3,by=cy0-R+3,br=6*p;
  cx.beginPath();cx.arc(bx,by,br+1.5,0,7);cx.fillStyle='#2a1a12';cx.fill();cx.beginPath();cx.arc(bx,by,br,0,7);const rg=cx.createRadialGradient(bx-2,by-2,1,bx,by,br);rg.addColorStop(0,'#ff8a7a');rg.addColorStop(1,'#d42a2a');cx.fillStyle=rg;cx.fill();
  cx.fillStyle='#fff';cx.fillRect(Math.round(bx)-1,Math.round(by)-4,2,5);cx.fillRect(Math.round(bx)-1,Math.round(by)+2,2,2)}
function reward(X,Y,ic){const k=ic==='bolsa'?'ui_bag':'ui_gift',im=uim(k),t=time,leg=ic==='regalo4';
  const bob=Math.sin(t*2.6+X*.07)*2.5,S0=ic==='bolsa'?24:26,w=S0,h=S0,x=Math.round(X-w/2),y=Math.round(Y-h-6+bob);
  // halo de luz
  const gl=.5+.5*Math.sin(t*3+X);const hg=cx.createRadialGradient(X,y+h/2,2,X,y+h/2,w*.95);
  hg.addColorStop(0,leg?`rgba(255,210,255,${.55+.25*gl})`:`rgba(255,236,150,${.5+.25*gl})`);hg.addColorStop(1,'rgba(255,236,150,0)');cx.fillStyle=hg;cx.beginPath();cx.arc(X,y+h/2,w*.95,0,7);cx.fill();
  cx.fillStyle='rgba(10,8,30,.25)';cx.beginPath();cx.ellipse(X,Y-2,8,2.2,0,0,7);cx.fill();
  if(im&&im.complete&&im.width){const sm=cx.imageSmoothingEnabled;cx.imageSmoothingEnabled=false;cx.drawImage(im,x,y,w,h);cx.imageSmoothingEnabled=sm}
  else{const I=icon(ic);cx.drawImage(I,x,y,w,h)}
  // destellos
  for(let k2=0;k2<(leg?4:2);k2++){const a=(t*1.6+k2*1.7)%3;if(a>1)continue;const s=Math.sin(a*Math.PI),ang=k2*2.1+X,px=X+Math.cos(ang)*w*.62,py=y+h/2+Math.sin(ang)*h*.55;
    cx.fillStyle=leg?`rgba(255,200,255,${s})`:`rgba(255,255,220,${s})`;cx.fillRect(Math.round(px)-1,Math.round(py),3,1);cx.fillRect(Math.round(px),Math.round(py)-1,1,3)}}
const _b=bubble;bubble=function(X,Y,ic){try{if(String(ic).startsWith('w_')){if(typeof S!=='undefined'&&S&&S._mq)return;return warn(X,Y,ic)}if(ic==='bolsa'||ic==='regalo'||ic==='regalo4')return reward(X,Y,ic)}catch(e){}return _b(X,Y,ic)};
}catch(err){console.warn('globos',err)}})();
