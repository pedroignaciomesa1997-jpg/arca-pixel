/* ===== Pocket Fauna · animaciones de respuesta (sin animales ajenos) =====
   - Objeto que ponés o que adoptás al comprar: aparece con un rebote suave y un poquito de polvo.
   - Terreno que pintás o casilla que comprás: destello suave que barre la casilla (y chispitas doradas al comprar).
   - Recolectar y cobrar a un animal: las monedas vuelan hasta tu contador, que late al recibirlas. */
(function(){try{
if(typeof S==='undefined'||typeof applyTool!=='function')return;
const now=()=>performance.now()/1000;
const POP={},TPOP={};
const pushA=o=>{try{if(typeof AMB!=='undefined')AMB.push(o)}catch(e){}};

/* ---------- detectar qué cambió al construir ---------- */
try{const _ap=applyTool;applyTool=function(t){const d0=S.deco.slice(),t0=S.ter.slice(),o0=S.own.slice();const r=_ap.apply(this,arguments);
  try{const n=Math.min(S.deco.length,d0.length),T=now();
   if(S.deco.length!==d0.length)return r;/* la grilla creció: no comparamos */
   for(let i=0;i<n;i++){
    const nd=S.deco[i];if(nd!==d0[i]&&nd&&typeof DMAP!=='undefined'&&DMAP[nd]){POP[i]=T;const D=DMAP[nd],bx=tx0(i)+decoCX(nd),by=ty0(i)+TS-2,w=Math.min(60,14*D.m);
      for(let k=0;k<7;k++)pushA({k:'sm',x:bx+(Math.random()-.5)*w,y:by-2+Math.random()*3,vy:-6-Math.random()*8,t:Math.random()*.08,life:.5+Math.random()*.25,col:S.ter[i]==='n'?'rgba(240,246,255,.7)':S.ter[i]==='a'?'rgba(230,206,150,.6)':'rgba(214,196,150,.55)'})}
    if(o0[i]!==S.own[i]&&S.own[i]){TPOP[i]={t:T,k:'buy'};for(let k=0;k<14;k++)pushA({k:'sp',x:tx0(i)+6+Math.random()*36,y:ty0(i)+6+Math.random()*36,t:Math.random()*.35,life:.8,col:Math.random()<.5?'#ffe27a':'#fff6d0'})}
    else if(t0[i]!==S.ter[i])TPOP[i]={t:T,k:'ter'}}}catch(e){}
  return r}}catch(e){console.warn('juice ap',e)}

/* ---------- rebote del objeto nuevo ---------- */
try{const _dd=drawDeco;drawDeco=function(i,d){const T0=POP[i];if(T0==null)return _dd.apply(this,arguments);const q=(now()-T0)/.5;if(q>=1){delete POP[i];return _dd.apply(this,arguments)}
  const e=1-Math.pow(1-Math.min(1,q/.6),3),s=q<.6?.55+.6*e:1.15-.15*Math.sin(Math.PI/2*Math.min(1,(q-.6)/.4)),sq=q<.6?1:1+.06*Math.sin((q-.6)/.4*Math.PI);
  const bx=tx0(i)+decoCX(d),by=ty0(i)+TS-2;cx.save();cx.translate(bx,by);cx.scale(s*sq,s/sq);cx.translate(-bx,-by);try{return _dd.apply(this,arguments)}finally{cx.restore()}}}catch(e){console.warn('juice dd',e)}

/* ---------- destello en la casilla pintada o comprada ---------- */
const _tf=window.TERFX;window.TERFX=function(g,tt,dtt){try{_tf&&_tf(g,tt,dtt)}catch(e){}
 try{const T=now();for(const k in TPOP){const P=TPOP[k],i=+k,q=(T-P.t)/(P.k==='buy'?.9:.55);if(q>=1||i>=S.ter.length){delete TPOP[k];continue}
  const X=tx0(i),Y=ty0(i);g.save();g.beginPath();g.rect(X,Y,TS,TS);g.clip();
  g.fillStyle=P.k==='buy'?`rgba(255,236,150,${.32*(1-q)})`:`rgba(255,255,255,${.22*(1-q)})`;g.fillRect(X,Y,TS,TS);
  const sy=Y-12+q*(TS+24);const gr=g.createLinearGradient(0,sy-10,0,sy+10);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,`rgba(255,255,255,${.35*(1-q*.6)})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(X,sy-10,TS,20);
  g.restore()}}catch(e){}};

/* ---------- monedas que vuelan al contador ---------- */
let CSS=false;function css(){if(CSS)return;CSS=true;const st=document.createElement('style');st.textContent=
 '.flyc{position:fixed;left:0;top:0;width:18px;height:18px;z-index:9999;pointer-events:none;image-rendering:auto;will-change:transform,opacity;filter:drop-shadow(0 1px 1px #0008)}'+
 '#hCoins.bump{animation:hcb .32s ease-out}@keyframes hcb{0%{transform:scale(1)}40%{transform:scale(1.28);color:#fff3a8}100%{transform:scale(1)}}';document.head.appendChild(st)}
function flyCoins(pts){try{css();const tg=document.getElementById('hCoins');if(!tg||!cv)return;const TR=tg.getBoundingClientRect();if(!TR.width)return;const CR=cv.getBoundingClientRect();if(!CR.width)return;
  const Z=window.UIZ||1,tx=(TR.left+TR.width/2)/Z,ty=(TR.top+TR.height/2)/Z,src=typeof COIN!=='undefined'?COIN:null;if(!src)return;
  pts.slice(0,14).forEach((p,k)=>{const sx=(CR.left+p.x/CW*CR.width)/Z,sy=(CR.top+p.y/CH*CR.height)/Z;if(sy<-40||sy>innerHeight+40)return;
   const el=document.createElement('img');el.src=src;el.className='flyc';document.body.appendChild(el);const d=.55+Math.random()*.25,dl=k*55,mx=(sx+tx)/2+(Math.random()-.5)*120,my=Math.min(sy,ty)-60-Math.random()*60;
   const kf=[{transform:`translate(${sx-9}px,${sy-9}px) scale(.6)`,opacity:0},{transform:`translate(${sx-9}px,${sy-24}px) scale(1.1)`,opacity:1,offset:.18},{transform:`translate(${mx-9}px,${my-9}px) scale(1)`,opacity:1,offset:.55},{transform:`translate(${tx-9}px,${ty-9}px) scale(.7)`,opacity:.9}];
   const an=el.animate(kf,{duration:d*1000,delay:dl,easing:'cubic-bezier(.45,.05,.55,.95)',fill:'both'});
   an.onfinish=()=>{el.remove();tg.classList.remove('bump');void tg.offsetWidth;tg.classList.add('bump')}})}catch(e){}}
try{const _co=collect;collect=function(){const g=Math.floor(S.pending);const pts=[];if(g>0){try{ents.filter(e=>!e.av&&!e._hid).forEach(e=>pts.push({x:e.x,y:e.y-e.m*20}))}catch(e){}pts.sort(()=>Math.random()-.5);if(!pts.length)for(let k=0;k<6;k++)pts.push({x:ML+Math.random()*S.W*TS,y:MT+Math.random()*S.H*TS})}
  const r=_co.apply(this,arguments);if(g>0&&pts.length)flyCoins(pts.slice(0,Math.min(14,3+Math.floor(g/40))));return r}}catch(e){console.warn('juice co',e)}
try{const _cw=clickWorld;clickWorld=function(p){const c0=S.coins;const r=_cw.apply(this,arguments);try{if(S.coins>c0){const n=Math.min(8,2+Math.floor((S.coins-c0)/25));const pts=[];for(let k=0;k<n;k++)pts.push({x:p.x+(Math.random()-.5)*20,y:p.y-10});flyCoins(pts)}}catch(e){}return r}}catch(e){console.warn('juice cw',e)}

/* ---------- animal elegido: anillo dorado que late a sus pies (en vez del recuadro) ---------- */
window.SELFX=function(e,sp,X,Y,m){try{const t=now(),bb=sp.bb,cxm=X-17*m+(bb.l+bb.r+1)/2*m,w=(bb.r-bb.l+1)*m,rx=Math.min(70,w*.46+5),ry=Math.max(4,rx*.3),p=.5+.5*Math.sin(t*4.2);
 cx.save();cx.lineWidth=3;cx.strokeStyle='rgba(40,26,4,.35)';cx.beginPath();cx.ellipse(cxm,Y,rx+p*2,ry+p,0,0,7);cx.stroke();
 cx.lineWidth=2;cx.strokeStyle=`rgba(255,216,74,${.6+.35*p})`;cx.beginPath();cx.ellipse(cxm,Y-1,rx+p*2,ry+p,0,0,7);cx.stroke();
 for(let k=0;k<3;k++){const a=t*1.6+k*2.094;cx.fillStyle='rgba(255,246,190,.9)';cx.fillRect(Math.round(cxm+Math.cos(a)*(rx+p*2))-1,Math.round(Y-1+Math.sin(a)*(ry+p))-1,2,2)}
 cx.restore()}catch(_){}};

/* ---------- animal que ubicás: cae suave, rebota al tocar el piso y levanta un poquito de polvo ---------- */
const PLOP=new Map();
try{const _pa=placeAt;placeAt=function(t){const r=_pa.apply(this,arguments);try{const uid=ui.sel;const e=ents.find(q=>q.uid===uid);if(e&&!e.av&&e.mov!=='a')PLOP.set(e,now())}catch(_){}return r}}catch(e){console.warn('juice pa',e)}
function plopPose(e){const t0=PLOP.get(e);if(t0==null)return null;const q=(now()-t0)/.75;if(q>=1){PLOP.delete(e);return null}
  const m=e.m||1;let lift=0,sx=1,sy=1;
  if(q<.42){const f=q/.42;lift=(1-f*f)*38*m;sy=1+.07*f;sx=1-.04*f;e._plD=0}
  else{const f=(q-.42)/.58,d=Math.exp(-f*5)*Math.cos(f*11);sx=1+.16*d;sy=1-.18*d;if(!e._plD){e._plD=1;for(let k=0;k<8;k++)pushA({k:'sm',x:e.x+(Math.random()-.5)*16*m,y:e.y-1,vy:-5-Math.random()*7,t:0,life:.5+Math.random()*.3,col:'rgba(214,196,150,.55)'})}}
  return{lift,sx,sy}}
try{const _gx=window.GXF;if(typeof _gx==='function'){const W=function(e,t,af,inW,lift){const r=_gx.apply(this,arguments);try{const P=plopPose(e);if(P)e._pz=P}catch(_){}return r};window.GXF=W;try{GXF=W}catch(_){}}}catch(e){console.warn('juice gxf',e)}
window.JUICE={POP,TPOP,flyCoins};
}catch(e){console.warn('juice',e)}})();
