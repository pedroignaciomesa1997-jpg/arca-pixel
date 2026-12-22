/* ===== Pocket Fauna · EXTERIOR: lo que hay afuera del corral =====
   Cada jugador tiene su propio exterior al azar (con su semilla), pero coherente: biomas que se mezclan,
   ríos, lagunas, árboles, piedras y, muy de vez en cuando, algún objeto raro de la tienda.
   Usa las mismas texturas y los mismos objetos (mismo tamaño) que adentro del corral.
   Lo de afuera no da ningún efecto. Cuando comprás una casilla, la "adoptás" tal cual:
   su terreno y su objeto pasan a ser tuyos (si el objeto ocupa 2 casillas, va a tu inventario). */
(function(){try{
if(typeof S==='undefined'||typeof buildGround!=='function')return;
window.EXTON=1;

/* ---------- semilla, desplazamiento del mapa y objetos ya adoptados ---------- */
const seed=()=>{if(!S.wseed){S.wseed=1+Math.floor(Math.random()*2e9);try{save()}catch(e){}}return S.wseed};
const exo=()=>{if(!S.exo||typeof S.exo.x!=='number')S.exo={x:0,y:0};return S.exo};
const taken=()=>S.exTk||(S.exTk={});
function rng(s){let a=s>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
/* si el corral crece hacia la izquierda o hacia arriba, el exterior no se mueve */
try{const _gg=growGrid;growGrid=function(aL,aT){const o=exo();o.x+=aL||0;o.y+=aT||0;return _gg.apply(this,arguments)}}catch(e){console.warn('ext grow',e)}

/* ---------- plan de biomas de este jugador ---------- */
const BIOS=['pradera','bosque','desierto','montana','polar','humedal'];
let BP=null,BPK=-1;
function plan(){const sd=seed();if(BP&&BPK===sd)return BP;BPK=sd;const r=rng(sd^0x5bd1e995);
 const order=BIOS.slice().sort(()=>r()-.5),w={};w[order[0]]=1;w[order[1]]=.72;if(r()<.5)w[order[2]]=.5;
 if(!w.pradera&&!w.bosque)w[r()<.5?'pradera':'bosque']=.8;
 const off={};Object.keys(w).forEach((b,k)=>off[b]=[r()*400,r()*400,740+k]);
 const rivers=[];const nR=(r()<.75?1:0)+(r()<.2?1:0);
 for(let k=0;k<nR;k++)rivers.push({vert:r()<.5,c:-3+r()*16,a1:1.5+r()*3.5,f1:.09+r()*.12,p1:r()*7,a2:.6+r()*1.2,f2:.3+r()*.25,p2:r()*7,w:.42+r()*.3});
 BP={w,off,sc:4.5+r()*4,rivers};CT.clear();CD.clear();return BP}

/* ---------- terreno de cada casilla del mundo (coordenadas fijas) ---------- */
const CT=new Map(),CD=new Map();
function riverD(P,x,y){let best=99;for(const R of P.rivers){const t=R.vert?y:x,v=R.vert?x:y,ctr=R.c+R.a1*Math.sin(t*R.f1+R.p1)+R.a2*Math.sin(t*R.f2+R.p2);best=Math.min(best,Math.abs(v-ctr)-R.w)}return best}
function extT(x,y){const k=x+','+y;let o=CT.get(k);if(o)return o;const P=plan();
 let bio='pradera',bv=-9;for(const b in P.w){const f=P.off[b],v=vnoise((x+f[0])/P.sc,(y+f[1])/P.sc,f[2])*P.w[b]+.08*vnoise(x/1.7,y/1.7,f[2]+30);if(v>bv){bv=v;bio=b}}
 const n2=vnoise(x/2.6,y/2.6,731),n3=vnoise(x/3.4,y/3.4,733);let t='p';
 if(bio==='pradera')t=n2>.76?'t':'p';
 else if(bio==='bosque')t=n2>.82?'t':'p';
 else if(bio==='desierto')t=n3>.7?'r':'a';
 else if(bio==='montana')t=n3>.6?'n':n2<.18?'p':'r';
 else if(bio==='polar')t=n2>.74?'r':'n';
 else if(bio==='humedal')t=vnoise(x/2.2,y/2.2,735)>.63?'w':'p';
 const rd=riverD(P,x,y);
 if(rd<0)t='w';else if(rd<.75&&(bio==='desierto'||bio==='pradera'||bio==='humedal')&&n2>.35)t='a';
 o={t,b:bio};CT.set(k,o);return o}

/* ---------- objetos: comunes según el bioma y, muy de vez en cuando, algo raro de la tienda ---------- */
const POOL={pradera:['arbusto','flores','piedra','dientedeleon','trebol','heno','arbustoflor','lavanda','tulipanes','girasoles','arbol','rosal','arbusto','flores'],
 bosque:['arbol','pino','abedul','tronco','hongo','helecho','toco','arbusto','arbol','pino','bellotas','pinas','arbol','pino'],
 desierto:['cactus','roca_sol','piedritas','cactus','acacia','piedra','palmera','cactus'],
 montana:['piedra','piedritas','roca_sol','pino','apacheta','toco','pino'],
 polar:['pino','piedra','piedritas','lena','abedul','pino'],
 humedal:['helecho','hongo','tronco','sauce','arbustoflor','toco','helecho']};
const WPOOL=['nenufar','nenufar','algas','nenufar'];
const DENS={pradera:.22,bosque:.36,desierto:.16,montana:.2,polar:.14,humedal:.24};
const RW={1:60,2:26,3:10,4:4};
const fpOK=d=>{const D=DMAP[d];if(!D)return 0;const f=fpOf(d);return f.h===1&&f.w<=2?f.w:0};
const okOn=(d,t)=>{const D=DMAP[d];if(!D)return false;if(t==='w')return D.pl==='water'||D.pl==='any';if(D.pl==='water')return false;return D.pl==='any'||dTer(D).includes(t)};
let RARE=null;function rares(t){if(!RARE)RARE={};if(RARE[t])return RARE[t];const L=[];Object.values(DMAP).forEach(D=>{if((D.r|0)<1||!fpOK(D.id)||!okOn(D.id,t))return;L.push([D.id,RW[Math.min(4,D.r|0)]||1])});return RARE[t]=L}
function cand(x,y){const k=x+','+y;if(CD.has(k))return CD.get(k);const T=extT(x,y),h=rnd(x*92821+y*68917+seed()%100003),h2=rnd(x*331+y*977+seed()%7919),h3=rnd(x*7349+y*1931+seed()%6151);let d=null;
 if(h<.032){const L=rares(T.t);if(L.length){let s=0;L.forEach(a=>s+=a[1]);let q=h2*s;for(const a of L){q-=a[1];if(q<=0){d=a[0];break}}}}
 else if(T.t==='w'){if(h<.1)d=WPOOL[Math.floor(h2*WPOOL.length)]}
 else if(h<DENS[T.b]+.032){const L=POOL[T.b];for(let j=0;j<4&&!d;j++){const c=L[Math.floor(((h2+j*.37)%1)*L.length)];if(okOn(c,T.t))d=c}}
 if(d&&!fpOK(d))d=null;
 if(d&&fpOK(d)===2){const R=extT(x+1,y);if(!okOn(d,R.t))d=null}
 if(d&&!okOn(d,T.t))d=null;
 const o=d?{d,w:fpOK(d)}:null;CD.set(k,o);return o}
/* objeto anclado en (x,y); si la casilla de la izquierda ocupa 2, esta queda libre */
function extD(x,y){const L=cand(x-1,y);if(L&&L.w===2)return null;const c=cand(x,y);if(!c)return null;return c}

/* ---------- de casilla de la grilla a casilla del mundo ---------- */
const own=(gx,gy)=>gx>=0&&gy>=0&&gx<S.W&&gy<S.H&&!!S.own[gy*S.W+gx];
const W2=(gx,gy)=>{const o=exo();return[gx-o.x,gy-o.y]};
const isTaken=(wx,wy)=>!!taken()[wx+','+wy];

/* ---------- suelo de afuera: mismas texturas que adentro, con bordes orgánicos ---------- */
const TPRI={p:5,t:5,n:4,a:3,c:2,r:1};
let BG=null,BGK='';
function bgKey(){const o=exo();return [seed(),o.x,o.y,S.W,S.H,CW,CH].join('|')}
function buildBG(){const key=bgKey();if(BG&&BGK===key)return BG;BGK=key;plan();
 const BW=Math.ceil(CW/U),BH=Math.ceil(CH/U),o=exo(),ox0=Math.round(ML/U),oy0=Math.round(MT/U);
 const T=new Array(BW*BH);
 for(let v=0;v<BH;v++)for(let u=0;u<BW;u++){const bx=u-ox0-o.x*16,by=v-oy0-o.y*16;/* bloque en coordenadas del mundo */
   const dx=Math.round((vnoise(bx/22,by/22,301)-.5)*22+(vnoise(bx/7,by/7,302)-.5)*7),dy=Math.round((vnoise(bx/22,by/22,303)-.5)*22+(vnoise(bx/7,by/7,304)-.5)*7);
   const tx=Math.floor((bx+dx)/16),ty=Math.floor((by+dy)/16);T[v*BW+u]=extT(tx,ty).t}
 const c=document.createElement('canvas');c.width=CW;c.height=CH;const g=c.getContext('2d');
 const at=(u,v)=>(u<0||v<0||u>=BW||v>=BH)?null:T[v*BW+u];
 const land=(u,v)=>{const q=at(u,v);return q!==null&&q!=='w'};
 for(let v=0;v<BH;v++)for(let u=0;u<BW;u++){const t=T[v*BW+u],wx=u-ox0-o.x*16,wy=v-oy0-o.y*16;let col;
   if(t==='w'){col=terPix('w',TER.w.c,wx,wy);let dl=9;for(let r=1;r<=6&&dl===9;r++){if(land(u+r,v)||land(u-r,v)||land(u,v+r)||land(u,v-r)||land(u+r,v+r)||land(u-r,v-r))dl=r}
     let wall=0;for(let k=1;k<=4;k++)if(land(u,v-k)){wall=k;break}
     col=mix(col,'#123a7a',Math.max(0,Math.min(1,(dl-2)/8))*.55);if(dl<3)col=mix(col,'#5cc8dc',.45*(1-dl/3));
     if(wall===1||wall===2){const lc=TER[at(u,v-wall)].c[0];col=wall===1?mix(dk(lc,.38),'#5a3e26',.45):mix(dk(lc,.55),'#3a2818',.5)}
     else if(wall===3)col=mix(col,'#06122e',.4);else if(dl===1&&rnd(wx*31+wy*17)<.5)col=mix(col,'#e8f8ff',.5)}
   else{col=terPix(t,TER[t].c,wx,wy);const pt=TPRI[t]||0;let hi=0,lo=0;
     for(const[a,b]of[[0,-1],[1,0],[-1,0],[0,1]]){const q=at(u+a,v+b);if(q===null||q==='w'||q===t)continue;const pq=TPRI[q]||0;if(pt>pq||(pt===pq&&t>q))hi=1;else lo=1}
     if(hi)col=lt(col,t==='p'||t==='t'?.1:.14);else if(lo)col=dk(col,.17);
     if(at(u,v+1)==='w')col=lt(col,.12);else if(at(u+1,v)==='w'||at(u-1,v)==='w'||at(u,v-1)==='w')col=dk(col,.24)}
   g.fillStyle=col;g.fillRect(u*U,v*U,U,U)}
 return BG=c}
const _tb=window.TERBG;
window.TERBG=function(x){try{x.drawImage(buildBG(),0,0);return true}catch(e){console.warn('ext bg',e);return _tb?_tb(x):false}};

/* ---------- objetos de afuera, mismo tamaño que adentro ---------- */
try{wildDeco=function(){return null}}catch(e){}
function drawExtDeco(TX,TY,t,d,ph){const D=DMAP[d];if(!D)return;const m=D.m,X=TX+decoCX(d),Y=TY+TS-2;
 if(t==='w'){const sp=dspr(d).c,sz=Math.round(34*m),dx=Math.round(X-17*m);
   if(FLOAT.has(d)){const bob=Math.round(Math.sin(time*1.6+ph)*m*.8),w=(sp.bb.r-sp.bb.l)*m;cx.strokeStyle='rgba(225,245,255,.5)';cx.lineWidth=2;cx.beginPath();cx.ellipse(X,Y-6+bob,w*.5+6,5+m,0,0,7);cx.stroke();
     cx.save();cx.beginPath();cx.rect(TX-TS,TY-TS*3,TS*3,TS*3+TS-8+bob);cx.clip();cx.drawImage(sp,dx,Math.round(Y-33*m)+bob,sz,sz);cx.restore()}
   else{cx.save();cx.globalAlpha=.5;cx.drawImage(sp,dx,Math.round(Y-33*m),sz,sz);cx.restore()}return}
 const sp=terSpr(d,t),sz=Math.round(34*m),dx=Math.round(X-17*m),dyy=Math.round(Y-33*m),pk=sz/34,by=Math.min(Y+2,Math.round(dyy+sp.base*pk)),fw=Math.max(8,(sp.fr-sp.fl)*pk),fcx=dx+(sp.fl+sp.fr)/2*pk;
 if(D.r>=3){const gr=cx.createRadialGradient(X,Y-10*m,2,X,Y-10*m,18*m);gr.addColorStop(0,D.r>=4?'rgba(255,220,110,.3)':'rgba(200,170,255,.24)');gr.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=gr;cx.fillRect(X-18*m,Y-28*m,36*m,36*m)}
 try{const sil=silSpr(sp,d+'|'+t+'|m',t==='n'?'#5a6aa8':t==='a'?'#7a5a34':'#2a2050');const L=window.SUNSH?SUNSH():{c:-.5,d:.36,a:1};cx.save();cx.globalCompositeOperation='multiply';cx.globalAlpha=(t==='n'?.5:t==='a'?.55:.62)*L.a;cx.translate(0,by);cx.transform(1,0,L.c,L.d,0,0);cx.drawImage(sil,dx,dyy-by,sz,sz);cx.restore()}catch(e){}
 if(SWAY.has(d))drawSway(sp,dx,dyy,sz,(m>=3?1.6:1)*m*.7,ph);else cx.drawImage(sp,dx,dyy,sz,sz);
 try{if((t==='p'&&!PLANTD.has(d))||t==='r')groundSkirt(t,fcx,by,fw,m,Math.round(ph*100))}catch(e){}}
/* nada de afuera puede verse adentro ni tocar la valla: cada objeto necesita un margen libre alrededor del corral
   (una casilla a los costados y abajo, y arriba tantas como mida de alto) */
const tallBlock=(c,gx,gy)=>{const D=DMAP[c.d];if(!D)return true;const h=c.w&&D.pl==='water'?1:Math.max(1,Math.ceil(34*D.m/TS));
 for(let yy=gy-h;yy<=gy+1;yy++)for(let xx=gx-1;xx<=gx+c.w;xx++)if(own(xx,yy))return true;return false};
let EXTV=[];/* casillas de afuera visibles en este cuadro (para la vida del ambiente) */
const nearOwn=(gx,gy)=>{for(let y=gy-1;y<=gy+1;y++)for(let x=gx-1;x<=gx+1;x++)if(own(x,y))return true;return false};
function tufts(list,gx,gy,wx,wy){const TX=ML+gx*TS,TY=MT+gy*TS,i=(wx*7349+wy*1931)>>>0;
 for(let k=0;k<2;k++){if(rnd(i*31+k*7)<.8)continue;const X=TX+6+Math.floor(rnd(i*17+k)*36),Y=TY+12+Math.floor(rnd(i*13+k*5)*32),ph=rnd(i+k)*6;
  list.push({y:Y,dr:()=>{const sw=Math.round(Math.sin(time*1.6+ph+X*.05)*1.5);cx.fillStyle='#24561f';cx.fillRect(X-4,Y-9,3,9);cx.fillRect(X+4,Y-8,3,8);cx.fillStyle='#3d7f30';cx.fillRect(X+sw,Y-13,3,13);cx.fillRect(X-4+sw,Y-10,3,2);cx.fillStyle='#5e9e44';cx.fillRect(X+sw,Y-13,3,3);cx.fillRect(X+4+sw,Y-9,3,2)}})}}
window.EXTLIST=function(list){const g0=Math.floor(-ML/TS)-1,g1=Math.ceil((CW-ML)/TS)+1,h0=Math.floor(-MT/TS)-1,h1=Math.ceil((CH-MT)/TS)+2;EXTV=[];
 for(let gy=h0;gy<=h1;gy++)for(let gx=g0;gx<=g1;gx++){if(own(gx,gy))continue;const[wx,wy]=W2(gx,gy);const T=extT(wx,wy),vis=gx>=g0+1&&gx<=g1-1&&gy>=h0+1&&gy<=h1-1;
   const c=extD(wx,wy),show=c&&!isTaken(wx,wy)&&!(c.w===2&&own(gx+1,gy))&&!tallBlock(c,gx,gy);
   if(vis)EXTV.push({gx,gy,t:T.t,d:show?c.d:null,near:nearOwn(gx,gy)});
   if(!show&&T.t==='p'&&!nearOwn(gx,gy)&&!(extD(wx-1,wy)&&extD(wx-1,wy).w===2))tufts(list,gx,gy,wx,wy);
   if(!c||isTaken(wx,wy))continue;
   if(c.w===2&&own(gx+1,gy))continue;
   if(tallBlock(c,gx,gy))continue;
   const TX=ML+gx*TS,TY=MT+gy*TS,t=extT(wx,wy).t,Y=TY+(t==='w'&&!FLOAT.has(c.d)?TS-12:44);if(TY+TS<-20||TY-TS*3>CH)continue;
   list.push({y:Y,dr:()=>drawExtDeco(TX,TY,t,c.d,wx*1.7+wy*.9)})}};

/* ---------- comprar una casilla: adoptás lo que hay ---------- */
window.EXTTER=t=>{const gx=t%S.W,gy=(t/S.W)|0,[wx,wy]=W2(gx,gy);return extT(wx,wy).t};
window.EXTADOPT=function(t){const gx=t%S.W,gy=(t/S.W)|0,[wx,wy]=W2(gx,gy);const T=extT(wx,wy);S.ter[t]=T.t;S.deco[t]='';
 /* objeto que ocupa esta casilla: el de acá o uno de 2 casillas que viene de la izquierda */
 let ax=wx,c=null;const L=extD(wx-1,wy);if(L&&L.w===2){c=L;ax=wx-1}else c=extD(wx,wy);
 if(!c||isTaken(ax,wy))return;taken()[ax+','+wy]=1;
 if(c.w===1){S.deco[t]=c.d}
 else{S.decoInv=S.decoInv||{};S.decoInv[c.d]=(S.decoInv[c.d]||0)+1;
   try{toast(`${DMAP[c.d].n} ocupa 2 casillas: lo guardé en tu inventario para que lo ubiques donde quieras.`)}catch(e){}}
 const D=DMAP[c.d];if(D&&(D.r|0)>=2&&c.w===1){try{toast(`¡Encontraste ${D.n} en esta casilla! Ahora es tuyo.`)}catch(e){}}};

/* ---------- vida del ambiente afuera (sin animales): hojas que caen, ondas en el agua, brillo de lo raro, copitos sobre la nieve ---------- */
const LEAFC={arbol:['#5a9a3a','#86b84a','#3e7a2a'],abedul:['#b8c84a','#e2d060','#8aa83a'],sauce:['#86b03a','#b0d060'],acacia:['#7a9a3a','#a8b85a'],olivo:['#8aa070','#b0c090'],palmera:['#6a9a3a','#8ab84a']};
try{const _amb=ambient;ambient=function(dt){_amb.apply(this,arguments);try{if(!EXTV.length||typeof AMB==='undefined')return;let wnd=1;try{const w=window.wxVis?wxVis():null;if(w==='viento')wnd=2.2}catch(e){}
  for(const v of EXTV){const X=ML+v.gx*TS,Y=MT+v.gy*TS;
   if(v.d){const F=(typeof TREEFX!=='undefined')&&TREEFX[v.d],LC=LEAFC[v.d];
     if((F&&F.k==='lf')||LC){const r=(F?F.r*.5:.07)*wnd;if(Math.random()<dt*r){const C=F?F.c:LC,m=DMAP[v.d].m,top=Y+46-34*m;AMB.push({k:'lf',x:X+24+(Math.random()-.5)*20*m,y:top+12+Math.random()*30,vy:12+Math.random()*10,vx:(wnd>1?14:0)+(Math.random()-.5)*6,ph:Math.random()*6,t:0,life:2.6+Math.random()*1.4,col:C[Math.floor(Math.random()*C.length)],c2:C[0]})}}
     const D=DMAP[v.d];if(D&&D.r>=3&&Math.random()<dt*.9){const m=D.m;AMB.push({k:'sp',x:X+24+(Math.random()-.5)*20*m,y:Y+44-Math.random()*28*m,t:0,life:.9,col:D.r>=4?'#ffe27a':'#e0d0ff'})}}
   if(v.t==='w'&&!v.near&&Math.random()<dt*.05)AMB.push({k:'rip',x:X+10+Math.random()*28,y:Y+14+Math.random()*26,r0:2,t:0,life:1.4});
   else if(v.t==='n'&&Math.random()<dt*.25)AMB.push({k:'sn',x:X+Math.random()*48,y:Y-20,vy:14+Math.random()*8,t:0,life:2.2})}}catch(e){}}}catch(e){console.warn('ext amb',e)}

/* ---------- bordes orgánicos entre terrenos también en las casillas pegadas a la valla ----------
   (antes, si el punto corrido caía afuera del corral, el borde quedaba en línea recta) */
try{const _wt=wTer;wTer=function(wx,wy){const W=S.W*16,H=S.H*16;if(wx<0||wy<0||wx>=W||wy>=H)return null;const r=_wt(wx,wy);if(r!==null||!WOX||WOW!==W)return r;
 const k=wy*W+wx,ox=WOX[k],oy=WOY[k];
 const at=(sx,sy)=>{const gx=sx>>4,gy=sy>>4;if(sx<0||sy<0||gx>=S.W||gy>=S.H)return undefined;const q=gy*S.W+gx;if(!S.own[q])return undefined;const o=S.ter[q];return o==='w'?null:o};
 let v=at(wx+ox,wy+oy);if(v!==undefined)return v;v=at(wx+ox,wy);if(v!==undefined)return v;v=at(wx,wy+oy);if(v!==undefined)return v;return null}}catch(e){console.warn('ext wter',e)}

try{buildGround()}catch(e){}
}catch(e){console.warn('exterior',e)}})();
