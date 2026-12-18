/* ===== Pocket Fauna · vida en el corral: agua, arbustos, pasto y polvo ===== */
(function(){
const OFF=()=>window.LIFE_OFF;
const tileOf=(x,y)=>{const gx=Math.floor((x-ML)/TS),gy=Math.floor((y-MT)/TS);if(gx<0||gy<0||gx>=S.W||gy>=S.H)return -1;return gy*S.W+gx};
const wet=(x,y)=>{try{return isWP(Math.floor((x-ML)/U),Math.floor((y-MT)/U))}catch(_){return false}};
const ease=t=>t<.5?2*t*t:1-2*(1-t)*(1-t);

/* ---------- 1. lo que queda bajo el agua: cuerpo azulado que ondula, y reflejo de las zancudas ---------- */
const TINT=new WeakMap();
function tinted(sp){let c=TINT.get(sp);if(c)return c;c=document.createElement('canvas');c.width=sp.width;c.height=sp.height;const g=c.getContext('2d');
 g.drawImage(sp,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(30,100,165,.5)';g.fillRect(0,0,c.width,c.height);TINT.set(sp,c);return c}
window.UWGHOST=function(e,sp,X,Y,m,cut,sink,bob,br,wade){if(OFF()||!sp||!sp.width)return;
 const wl=Y-cut,W=34*m,H=34*m-br,dx=X-17*m,dy=Y-33*m-bob+br+sink,ky=sp.height/H,kx=sp.width/W,t=time,ph=e.ph||0;
 cx.save();cx.imageSmoothingEnabled=false;
 if(wade){/* reflejo invertido del cuerpo, temblando con el agua */
  const src=sp,top=Math.max(dy,dy+(sp.bb?sp.bb.t*m:0)),hAbove=wl-top;if(hAbove<=2){cx.restore();return}
  const L=Math.min(hAbove,26*m);
  for(let r=0;r<L;r+=2){const syScr=wl-r-2,sy=(syScr-dy)*ky;if(sy<0)break;const a=.5*(1-r/L);if(a<=.02)continue;
   const off=Math.sin(t*3.2+r*.45+ph)*(.6+r*.05)*m*.5;cx.globalAlpha=a;cx.drawImage(src,0,sy,sp.width,2*ky,dx+off,wl+r,W,2)}
  cx.globalAlpha=1;cx.restore();return}
 /* nadando: la parte sumergida se ve azulada, más tenue cuanto más hondo y con ondulación */
 const bottom=dy+H;if(bottom<=wl+1){cx.restore();return}
 const tc=tinted(sp),L=Math.min(bottom-wl,22*m+10);
 for(let r=0;r<L;r+=2){const y=wl+r,sy=(y-dy)*ky;if(sy>=sp.height)break;const a=.78*(1-r/(L+4));
  const off=Math.sin(t*2.6+r*.33+ph)*(.5+r*.045)*m*.45;cx.globalAlpha=a;cx.drawImage(tc,0,sy,sp.width,2*ky,dx+off,y,W,2)}
 cx.globalAlpha=1;cx.restore()};

/* ---------- 2. arbustos, flores y árboles que se mueven cuando pasa un animal ---------- */
const SWAYG={arbusto:1,flores:.9,bambu:.7,helecho:1,arbol:.35,eucalipto:.35};
const swayK=d=>{const D=DMAP[d];if(!D||!D.g)return 0;let k=0;D.g.forEach(g=>{if(SWAYG[g])k=Math.max(k,SWAYG[g])});return k};
const RUS={},LEAF=[];let lastT=-1;window.LIFE_DBG={RUS,LEAF};
const LEAFC=['#3d7f30','#5e9e44','#7ec85e','#2f6a27'];
function rustleStep(){if(time===lastT)return;const dt=lastT<0?0:Math.min(.1,Math.max(0,time-lastT));lastT=time;
 for(const k in RUS){RUS[k].v*=Math.pow(.18,dt);if(RUS[k].v<.02)delete RUS[k]}
 for(const L of LEAF){L.t+=dt;L.vy+=26*dt;L.vy=Math.min(L.vy,22);L.x+=(L.vx+Math.sin(L.t*5+L.s)*12)*dt;L.y+=L.vy*dt}
 for(let q=LEAF.length-1;q>=0;q--)if(LEAF[q].t>LEAF[q].life)LEAF.splice(q,1);
 if(OFF())return;
 for(const e of ents){if(!e.moving||e.mov==='a'||(e.air||0)>.3)continue;const ti=tileOf(e.x,e.y-4);if(ti<0)continue;const gx=ti%S.W,gy=(ti/S.W)|0;
  for(let yy=gy-1;yy<=gy+1;yy++)for(let xx=gx-1;xx<=gx+1;xx++){if(xx<0||yy<0||xx>=S.W||yy>=S.H)continue;const i=yy*S.W+xx,d=S.deco[i];if(!d||S.ter[i]==='w')continue;const k=swayK(d);if(!k)continue;
   let B;try{B=decoBox(i,d)}catch(_){continue}const hw=(e.m||2)*5;
   if(e.x+hw<B.l||e.x-hw>B.r||e.y<B.b-TS*.55||e.y>B.b+10)continue;
   const R=RUS[i]||(RUS[i]={v:0,dir:1,lt:-9}),was=R.v;R.v=Math.min(1,R.v+dt*4+.06);R.dir=e.x<(B.l+B.r)/2?1:-1;
   if(was<.35&&R.v>=.35&&time-R.lt>1.2&&k>=.7){R.lt=time;const n=2+Math.floor(Math.random()*3);for(let q=0;q<n;q++)LEAF.push({x:B.l+Math.random()*(B.r-B.l),y:B.t+(B.b-B.t)*(.2+Math.random()*.5),vx:R.dir*(8+Math.random()*14),vy:-14-Math.random()*10,t:0,life:1.3+Math.random()*.7,s:Math.random()*6,c:LEAFC[q%4],i})}}}}
try{const _dd=drawDeco;drawDeco=function(i,d){rustleStep();const R=RUS[i];
 if(!R||OFF()||S.ter[i]==='w'){const r=_dd.apply(this,arguments);drawLeaves(i);return r}
 const k=swayK(d),X=tx0(i)+decoCX(d),Y=ty0(i)+TS-2,a=Math.sin(time*9+i)*R.v*.16*k+R.dir*R.v*.07*k;
 cx.save();cx.translate(X,Y);cx.transform(1,0,a,1,0,0);cx.translate(-X,-Y);const r=_dd.apply(this,arguments);cx.restore();drawLeaves(i);return r}}catch(e){console.warn('life deco',e)}
function drawLeaves(i){if(!LEAF.length)return;for(const L of LEAF){if(L.i!==i)continue;const a=Math.min(1,(L.life-L.t)/.4);cx.globalAlpha=a;cx.fillStyle=L.c;const s=Math.sin(L.t*9+L.s)>0;cx.fillRect(Math.round(L.x),Math.round(L.y),s?3:2,s?2:3)}cx.globalAlpha=1}

/* ---------- 3. pasto a los pies, y polvo o nieve al caminar ---------- */
const GRC=['#2b5e25','#356b2b','#447f36'];
window.ENTPOST=function(e,sp,X,Y,m,inW,sub,lift){if(OFF()||e.mov==='a'||sub||inW)return;
 const ti=tileOf(X,Y-2);if(ti<0)return;const ter=S.ter[ti];const sw=sp&&sp.bb?(sp.bb.r-sp.bb.l):16;
 /* pasto: matitas delante de las patas que se doblan al pisar */
 if(ter==='p'&&lift<1.5&&!S.deco[ti]&&!wet(X,Y-2)){const n=Math.max(3,Math.round(sw*m/7)),w=sw*m*.62,mv=e.moving?1:0;
  for(let k=0;k<n;k++){const sd=(e.uid||0)*7+k*13,fx=X-w/2+(k+.5)*w/n+(rnd(sd)-.5)*4,h=Math.round((3+rnd(sd+3)*3.5)*Math.min(1.4,.6+m*.25));
   const st=mv?Math.max(0,Math.sin((e.ph||0)*.5+k*1.7)):0,bend=(e.flip?1:-1)*st*2+Math.sin(time*1.7+fx*.05)*.6,hh=Math.max(1,Math.round(h*(1-st*.55)));
   cx.globalAlpha=.85;cx.fillStyle=GRC[k%3];const bw=k%2?1:2;for(let r=0;r<hh;r++){const ox=Math.round(bend*r/hh);cx.fillRect(Math.round(fx)+ox,Y+1-r,r>hh-2?1:bw,1)}cx.globalAlpha=1}}
 /* nieve al pisar (todos) y polvo en arena o tierra (los que no son cuadrúpedos: esos ya levantan polvo) */
 const q4=typeof IMGSPR!=='undefined'&&IMGSPR[e.id]&&IMGSPR[e.id].a&&IMGSPR[e.id].a.t==='quad';
 if(e.moving&&lift<1&&(ter==='n'||(!q4&&(ter==='a'||ter==='t')))){const stp=Math.floor((e.ph||0)*.5);if(e._stp!==stp){e._stp=stp;
  const big=(e.m||2)>=3,p=ter==='n'?.55:big?.5:.22;if(Math.random()<p){const col=ter==='n'?'rgba(250,252,255,.75)':ter==='a'?'rgba(236,214,160,.55)':'rgba(170,128,86,.5)';
   const back=e.flip?1:-1,n=big?2:1;for(let q=0;q<n;q++)AMB.push({k:'sm',x:X+back*sw*m*(.15+Math.random()*.25),y:Y-1,vy:-4-Math.random()*4,t:0,life:.45+Math.random()*.25,col})}}}
};

})();
