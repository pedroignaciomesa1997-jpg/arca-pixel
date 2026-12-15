/* ===== Terreno de afuera del corral: único para cada jugador (se genera una vez con su semilla)
   y el clima de la semana lo retoca (nieve, charcos, sequía, flores...) sin cambiar lo principal ===== */
(function(){try{
const _tb=window.TERBG;
const cur=()=>{try{return window.__forceWx||(window.wxVis?wxVis():(window.wxNow?wxNow():null))}catch(e){return null}};
const clamp=v=>v<0?0:v>255?255:v|0;
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const mul=(a,f)=>[a[0]*f,a[1]*f,a[2]*f];
function seed(){if(!S.wseed){S.wseed=1+Math.floor(Math.random()*2e9);try{save()}catch(e){}}return S.wseed}
/* generador aleatorio con semilla */
function rng(s){let a=s>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
/* tipos de suelo */
const G=1,F=2,D=3,RK=4,WA=5,SA=6,MU=7; // pasto, bosque, desierto, roca, agua, arena de orilla, barro/humedal
const BIOMES=[G,F,D,RK,MU];
/* ---------- plano del terreno de este jugador (no depende del clima) ---------- */
let PLAN=null,PK='';
function plan(BW,BH){const sd=seed(),key=sd+'|'+BW+'x'+BH;if(PK===key&&PLAN)return PLAN;PK=key;const r=rng(sd);
 /* cada jugador tiene su mezcla de biomas: uno dominante y uno o dos secundarios */
 const order=BIOMES.slice().sort(()=>r()-.5),w={};w[order[0]]=1;w[order[1]]=.55;if(r()<.6)w[order[2]]=.35;
 const so=Math.floor(r()*900),sc=14+r()*14;
 const T=new Uint8Array(BW*BH);
 for(let y=0;y<BH;y++)for(let x=0;x<BW;x++){let best=0,bv=-9;for(const b in w){const v=vnoise((x+so)/sc,(y+so*.7)/sc,600+ +b)*w[b]+.12*vnoise(x/5,y/5,650+ +b);if(v>bv){bv=v;best=+b}}T[y*BW+x]=best}
 /* ríos y lagos (en coordenadas fijas: si el terreno crece, no se mueven) */
 const water=new Uint8Array(BW*BH);const nR=r()<.65?1+(r()<.3?1:0):0;
 for(let k=0;k<nR;k++){const vert=r()<.5;const c=20+r()*110,wid=2.5+r()*2.5,f1=.02+r()*.05,f2=.07+r()*.08,p1=r()*7,p2=r()*7,a1=10+r()*16,a2=4;
  const L=vert?BH:BW,M=vert?BW:BH;
  for(let t=0;t<L;t++){const ctr=c+a1*Math.sin(t*f1+p1)+a2*Math.sin(t*f2+p2),ww=wid*(.8+.4*vnoise(t/12,k,660));
   for(let d=Math.floor(ctr-ww-3);d<=Math.ceil(ctr+ww+3);d++){if(d<0||d>=M)continue;const x=vert?d:t,y=vert?t:d,dist=Math.abs(d-ctr);
    if(dist<=ww)water[y*BW+x]=2;else if(dist<=ww+2&&water[y*BW+x]<1)water[y*BW+x]=1}}}
 if(r()<.4){const cx=20+r()*100,cy=30+r()*80,rx=6+r()*10,ry=4+r()*7;
  for(let y=0;y<BH;y++)for(let x=0;x<BW;x++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+.35*(vnoise(x/4,y/4,670)-.5);if(d<1)water[y*BW+x]=2;else if(d<1.45&&water[y*BW+x]<1)water[y*BW+x]=1}}
 for(let i=0;i<BW*BH;i++){if(water[i]===2)T[i]=WA;else if(water[i]===1)T[i]=T[i]===MU?MU:SA}
 /* colores base de cada bloque */
 const C=new Float32Array(BW*BH*3),deep=new Uint8Array(BW*BH);
 for(let y=0;y<BH;y++)for(let x=0;x<BW;x++){const i=y*BW+x,t=T[i],n=vnoise(x/3.5,y/3.5,680),q=rnd(x*7919+y*104729+sd%997);let c;
  if(t===G){c=mix([54,92,42],[76,122,56],n);if(q<.07)c=[92,140,64];else if(q>.97)c=[44,76,36]}
  else if(t===F){c=mix([36,60,32],[52,80,40],n);if(q<.08)c=[82,64,40];else if(q>.96)c=[62,96,48]}
  else if(t===D){c=mix([188,160,110],[214,188,136],n);if(Math.abs(vnoise(x/2.5,y/9,681)-.5)<.03)c=mul(c,.92);if(q<.04)c=[168,140,96]}
  else if(t===RK){c=mix([70,64,56],[98,90,78],n);if(Math.abs(vnoise(x/8,y/8,413)-.5)<.025)c=[50,45,40];else if(q<.06)c=[122,114,100]}
  else if(t===MU){c=mix([66,72,44],[86,92,56],n);if(q<.1)c=[96,112,62];else if(q>.95)c=[52,60,40]}
  else if(t===SA){c=mix([176,156,112],[198,178,130],n);if(q<.05)c=[150,132,96]}
  else{/* agua: más oscura en el centro */let nb=0;for(const[dx,dy]of[[-2,0],[2,0],[0,-2],[0,2]]){const j=(y+dy)*BW+(x+dx);if(x+dx<0||y+dy<0||x+dx>=BW||y+dy>=BH||T[j]===WA)nb++}deep[i]=nb===4?1:0;
   c=deep[i]?mix([34,74,122],[42,86,136],n):mix([52,104,150],[64,120,164],n);if(q<.06)c=[120,170,206]}
  C[i*3]=c[0];C[i*3+1]=c[1];C[i*3+2]=c[2]}
 /* objetos: comunes según el suelo y, muy de vez en cuando, algo raro de la tienda (decorativo, sin efecto) */
 const POOL={[G]:['arbusto','flores','piedra','dientedeleon','trebol','heno','arbustoflor','lavanda'],[F]:['arbol','pino','tronco','hongo','helecho','abedul','toco','arbusto'],
  [D]:['cactus','roca_sol','piedritas','cactus','acacia','piedra'],[RK]:['piedra','piedritas','roca_sol','toco','piedra'],[MU]:['helecho','hongo','tronco','sauce','arbustoflor'],[SA]:['piedritas','caracola','palmera','piedra'],[WA]:['nenufar','nenufar','algas']};
 const RARE={[G]:['estatua','gnomo','conejopiedra','columnarota','espadapiedra','buhopiedra','arcoruinas'],[F]:['totem','buhopiedra','gnomo','casapajaros','arbolluciernagas'],[D]:['moai','piramide','esfinge','obelisco','meteorito','anfora'],
  [RK]:['meteorito','apacheta','espadapiedra','columnarota','moai'],[MU]:['totem','estatuasirena','cofre_pirata'],[SA]:['cofre_pirata','ancla','botella','canoa','barco'],[WA]:['barco','canoa','estatuasirena']};
 const OBJ=[];const step=7,H=(cx,cy,k)=>rnd(cx*92821+cy*68917+k*7919+sd%100003);
 for(let cy=0;cy<BH;cy+=step)for(let cx=0;cx<BW;cx+=step){const x=cx+Math.floor(H(cx,cy,1)*step),y=cy+Math.floor(H(cx,cy,2)*step);if(x>=BW||y>=BH)continue;const t=T[y*BW+x],dens=t===F?.62:t===WA?.12:t===D?.3:.38,roll=H(cx,cy,3),pk=H(cx,cy,4);
  if(roll<.004){const L=RARE[t];if(L&&L.length)OBJ.push({x,y,id:L[Math.floor(pk*L.length)],t,rare:1})}
  else if(roll<dens){const L=POOL[t];OBJ.push({x,y,id:L[Math.floor(pk*L.length)],t})}}
 OBJ.sort((a,b)=>a.y-b.y);
 return PLAN={T,C,deep,OBJ,BW,BH}}
/* ---------- retoques del clima (sólo color y detalles; el plano no cambia) ---------- */
const FL=[[236,104,160],[250,214,80],[246,246,246],[168,120,236],[255,140,90],[120,190,255]];
function weather(P,w,x,y,c){const t=P.T[y*P.BW+x],q=rnd(x*131+y*977+7),land=t!==WA,green=t===G||t===F||t===MU;const nb=(dx,dy)=>{const X=x+dx,Y=y+dy;return X<0||Y<0||X>=P.BW||Y>=P.BH?t:P.T[Y*P.BW+X]};
 switch(w){
 case'sol':if(green)c=mix(c,[150,150,70],.35);else if(t===WA)c=mix(c,[90,150,190],.2);else c=mix(c,[230,200,140],.18);if(land&&q<.015)c=[255,236,170];break;
 case'sequia':if(green)c=mix(c,[150,128,70],.55);if(t===WA&&!P.deep[y*P.BW+x])c=[120,96,66];if((t===D||t===SA||t===RK||green)&&Math.abs(vnoise(x/5,y/5,504)-.5)<.03)c=mul(c,.62);break;
 case'lluvia':c=mul(c,.82);if(land&&t!==D&&vnoise(x/6,y/6,701)>.72){c=(vnoise(x/6,(y-1)/6,701)<=.72)?[60,52,46]:q<.06?[170,188,210]:[70,90,114]}if(t===WA&&q<.08)c=[150,180,210];break;
 case'tormenta':c=mul(c,.66);c=[c[0]*.9,c[1]*.96,c[2]*1.12];if(land&&t!==D&&vnoise(x/6,y/6,701)>.66){c=(vnoise(x/6,(y-1)/6,701)<=.66)?[34,32,34]:q<.04?[130,150,186]:[40,52,74]}break;
 case'nieve':if(t===WA){if(nb(-1,0)!==WA||nb(1,0)!==WA||nb(0,-1)!==WA||nb(0,1)!==WA)c=[200,222,238];else c=mix(c,[150,190,220],.35)}
  else{const n=.7*vnoise(x/6,y/6,502)+.3*rnd(x*31+y*17+5);if(n<.6){const s=vnoise(x/4,y/4,507);c=s<.4?[206,218,236]:s<.7?[228,236,247]:[245,248,253];if(q<.02)c=[255,255,255]}else if(n<.64)c=[188,198,214];else c=mix(c,[150,160,180],.3)}break;
 case'niebla':c=mix(c,[160,166,174],.45);break;
 case'viento':if(((x+y*2)%13<2)&&vnoise(x/9,y/9,508)>.45)c=mix(c,t===D||t===SA?[230,210,160]:[140,170,100],.4);break;
 case'flor':if(green){c=mix(c,[80,140,60],.25);if(q<.025)c=FL[Math.floor(rnd(x*3+y*5)*FL.length)]}break;
 case'arcoiris':if(green){c=mix(c,[90,150,70],.2);if(q<.03)c=[214,246,220]}if(t===WA&&q<.06)c=[214,236,255];break;
 case'luna':if(t===SA&&(nb(-1,0)===WA||nb(1,0)===WA||nb(0,-1)===WA||nb(0,1)===WA||nb(-2,0)===WA||nb(2,0)===WA))c=[58,92,130];if(t===WA&&q<.07)c=[214,232,255];break}
 return c}
const OVER={luna:['multiply','rgb(150,160,215)'],tormenta:['multiply','rgb(175,180,200)'],niebla:['source-over','rgba(190,196,204,.28)'],sol:['source-over','rgba(255,214,140,.07)'],lluvia:['multiply','rgb(205,212,222)']};
/* nieve sobre los objetos: los píxeles de arriba quedan blancos */
const SNOWC={};function snowy(id,sp){if(SNOWC[id])return SNOWC[id];const c=document.createElement('canvas');c.width=sp.width;c.height=sp.height;const g=c.getContext('2d');g.drawImage(sp,0,0);
 const im=g.getImageData(0,0,c.width,c.height),d=im.data,W=c.width;for(let y=1;y<c.height;y++)for(let x=0;x<W;x++){const k=(y*W+x)*4;if(d[k+3]>100&&d[k-W*4+3]<40){d[k]=d[k+1]=238;d[k+2]=248;if(y+1<c.height&&d[k+W*4+3]>100){const j=k+W*4;d[j]=d[j+1]=220;d[j+2]=236}}}g.putImageData(im,0,0);return SNOWC[id]=c}
/* ---------- dibujo ---------- */
window.TERBG=function(x){try{if(typeof S==='undefined'||!S||typeof vnoise!=='function')return _tb?_tb(x):false;
 const BW=Math.ceil(CW/U),BH=Math.ceil(CH/U),P=plan(BW,BH),w=cur();window.__gwx=w;
 const im=x.createImageData(CW,CH),Dd=im.data;
 for(let by=0;by<BH;by++)for(let bx=0;bx<BW;bx++){const i=by*BW+bx;let c=[P.C[i*3],P.C[i*3+1],P.C[i*3+2]];if(w)c=weather(P,w,bx,by,c);const r=clamp(c[0]),g=clamp(c[1]),b=clamp(c[2]);
  for(let v=0;v<U;v++){const Y=by*U+v;if(Y>=CH)break;for(let u=0;u<U;u++){const X=bx*U+u;if(X>=CW)break;const k=(Y*CW+X)*4;Dd[k]=r;Dd[k+1]=g;Dd[k+2]=b;Dd[k+3]=255}}}
 x.putImageData(im,0,0);
 /* objetos (no van sobre las casillas que ya son del corral, ni sobre la franja de árboles de arriba) */
 const owned=(X,Y)=>{const tx=Math.floor((X-ML)/TS),ty=Math.floor((Y-MT)/TS);return tx>=0&&ty>=0&&tx<S.W&&ty<S.H&&S.own[ty*S.W+tx]};
 for(const o of P.OBJ){const X=o.x*U+1,Y=o.y*U+2;if(Y<MT-14)continue;if(owned(X,Y)||owned(X-10,Y)||owned(X+10,Y)||owned(X,Y-20))continue;
  let sp;try{sp=dspr(o.id);sp=sp&&sp.c}catch(e){sp=null}if(!sp)continue;
  const big=/arbol|pino|abedul|sauce|acacia|palmera|totem|moai|piramide|esfinge|obelisco|barco|arcoruinas|columnarota/.test(o.id),m=big?1.25:.85,sw=34*m;
  if(o.t!==WA){x.fillStyle='rgba(10,8,20,.28)';x.beginPath();x.ellipse(X,Y,sw*.3,sw*.08,0,0,7);x.fill()}
  const img=w==='nieve'?snowy(o.id,sp):sp;x.imageSmoothingEnabled=false;x.drawImage(img,Math.round(X-sw/2),Math.round(Y-sw*.97),Math.round(sw),Math.round(sw))}
 const ov=w&&OVER[w];if(ov){x.save();x.globalCompositeOperation=ov[0];x.fillStyle=ov[1];x.fillRect(0,0,CW,CH);x.restore()}
 return true}catch(e){console.warn('terwx',e);return _tb?_tb(x):false}};
/* si cambia el clima (o se previsualiza otro), se vuelve a dibujar el suelo */
setInterval(()=>{try{const w=cur();if(w!==window.__gwx&&typeof buildGround==='function'&&typeof S!=='undefined'&&S&&S.ter)buildGround()}catch(e){}},1500);
try{if(typeof S!=='undefined'&&S&&S.ter&&typeof CW!=='undefined'&&CW)buildGround()}catch(e){}
}catch(e){console.warn('terwx init',e)}})();
