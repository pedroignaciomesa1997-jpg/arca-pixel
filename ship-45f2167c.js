/* ===== EL ARCA: el corral está sobre la cubierta de un barco (tablones, barandas, cabina y mar) ===== */
(function(){
window.SHIPBG=1;
const cl=v=>v<0?0:v>255?255:v|0,sh=(c,f)=>[c[0]*f,c[1]*f,c[2]*f],mx=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const PL=[[146,100,60],[138,94,56],[154,108,66],[130,88,53],[142,98,58]];
/* grilla de bloques: se pinta todo en un buffer y se vuelca de una */
function buf(){const BW=Math.ceil(CW/U),BH=Math.ceil(CH/U),C=new Float32Array(BW*BH*3),M=new Uint8Array(BW*BH);
  return{BW,BH,C,M,set(bx,by,c){if(bx<0||by<0||bx>=BW||by>=BH)return;const k=by*BW+bx;C[k*3]=c[0];C[k*3+1]=c[1];C[k*3+2]=c[2];M[k]=1},
    get(bx,by){bx=Math.max(0,Math.min(BW-1,bx));by=Math.max(0,Math.min(BH-1,by));const k=(by*BW+bx)*3;return[C[k],C[k+1],C[k+2]]},
    out(x,only){const im=x.getImageData(0,0,BW*U>CW?CW:BW*U,BH*U>CH?CH:BH*U),D=im.data,IW=im.width,IH=im.height;
      for(let by=0;by<BH;by++)for(let bx=0;bx<BW;bx++){const k=by*BW+bx;if(only&&!M[k])continue;const r=cl(C[k*3]),g=cl(C[k*3+1]),b=cl(C[k*3+2]);
        for(let v=0;v<U;v++){const yy=by*U+v;if(yy>=IH)break;for(let u=0;u<U;u++){const xx=bx*U+u;if(xx>=IW)break;const p=(yy*IW+xx)*4;D[p]=r;D[p+1]=g;D[p+2]=b;D[p+3]=255}}}
      x.putImageData(im,0,0)}}}
/* ---------- cubierta de tablones ---------- */
const PH=5;/* alto de cada tablón en bloques (incluye la junta) */
function deck(B){const{BW,BH}=B;
  for(let by=0;by<BH;by++){const row=Math.floor(by/PH),r=by-row*PH;
    /* juntas de este tablón: largos de 22 a 40 bloques, escalonados */
    for(let bx=0;bx<BW;bx++){let s=Math.floor(rnd(row*977+3)*30),seg=0,a=-s;while(true){const L=22+Math.floor(rnd(row*131+seg*17+5)*19);if(a+L>bx)break;a+=L;seg++}
      const L=22+Math.floor(rnd(row*131+seg*17+5)*19),pos=bx-a,id=row*53+seg;
      let c=PL[Math.floor(rnd(id*7+1)*PL.length)];
      const g=vnoise(bx/9+id*3.1,r*.8+id,131),w=Math.sin(bx*.17+g*6+id);
      if(w>.83)c=sh(c,.86);else if(w<-.9)c=mx(c,[196,150,98],.25);
      if(rnd(bx*7919+by*104729+11)<.035)c=sh(c,.9);
      const f=.9+.16*vnoise(bx/40,by/30,133);c=sh(c,f);
      /* desgaste: manchas más oscuras y algunas más claras (sal / sol) */
      const st=vnoise(bx/14,by/10,135);if(st<.2)c=sh(c,.9);else if(st>.84)c=mx(c,[188,160,120],.18);
      if(r===PH-1)c=[70,45,27];/* junta */
      else if(r===0)c=mx(c,[214,170,116],.22);
      else if(r===PH-2)c=sh(c,.86);
      if(pos===0&&r<PH-1)c=[78,51,31];/* corte entre tablones */
      else if(pos===1&&r<PH-1)c=mx(c,[214,170,116],.15);
      /* clavos a cada lado del corte */
      if((pos===2||pos===L-2)&&(r===1||r===PH-3))c=r===1?[64,58,56]:[58,52,50];
      /* nudo de la madera */
      if(rnd(id*29+3)<.25){const kx=Math.floor(rnd(id*31)*(L-8))+4;if(pos===kx&&r===2)c=[86,56,32];else if(Math.abs(pos-kx)===1&&r===2)c=sh(c,.82)}
      B.set(bx,by,c)}}}
/* ---------- carga sobre cubierta: cajones, barriles, sogas y fardos ---------- */
function crate(B,x,y){const W=9,H=8;for(let v=0;v<H;v++)for(let u=0;u<W;u++){let c=[176,128,76];const e=u===0||v===0||u===W-1||v===H-1;
  if(e)c=[96,62,34];else if(u===1||v===1||u===W-2||v===H-2)c=[150,104,58];else if(Math.abs((u-1)-(v-1)*(W-3)/(H-3))<1)c=[132,90,50];else if(v===Math.floor(H/2))c=[160,114,66];
  if(!e&&v===1)c=mx(c,[230,190,130],.35);if(!e&&(u===1||u===W-2)&&(v===1||v===H-2))c=[70,62,58];B.set(x+u,y+v,c)}
  for(let u=1;u<=W;u++)B.set(x+u,y+H,sh(B.get(x+u,y+H),.6));for(let v=1;v<H;v++)B.set(x+W,y+v,sh(B.get(x+W,y+v),.68))}
function barrel(B,x,y){const W=7,H=9;for(let v=0;v<H;v++)for(let u=0;u<W;u++){const inset=(v===0||v===H-1)?1:0;if(u<inset||u>=W-inset)continue;
  let c=u<=1?[120,76,40]:u>=W-2?[100,62,32]:[150,98,54];if(u===3)c=[166,112,64];if(v===1||v===H-2||v===4)c=v===4?[90,88,92]:[76,74,78];if((v===1||v===H-2||v===4)&&u===2)c=[140,138,144];
  if(v===0)c=[118,80,46];B.set(x+u,y+v,c)}
  B.set(x+3,y,[90,58,30]);for(let u=1;u<=W-1;u++)B.set(x+u,y+H,sh(B.get(x+u,y+H),.62));for(let v=2;v<H;v++)B.set(x+W,y+v,sh(B.get(x+W,y+v),.7))}
function rope(B,x,y){const R=[[5,2.6],[3.6,1.8],[2.2,1]];for(let v=-4;v<=4;v++)for(let u=-6;u<=6;u++){const d=Math.hypot(u/5.6,v/3);if(d>1)continue;
  const ring=Math.floor(Math.hypot(u/1.25,v*.82*1.25/1.0)*1.0);let c=(ring%2)?[176,146,96]:[206,176,122];if(v>1)c=sh(c,.82);if(d<.22)c=[96,70,44];B.set(x+u,y+v,c)}
  for(let u=-5;u<=6;u++)B.set(x+u,y+4,sh(B.get(x+u,y+4),.7));B.set(x+6,y+1,[176,146,96]);B.set(x+7,y+2,[206,176,122]);B.set(x+8,y+2,[176,146,96])}
function hay(B,x,y){const W=10,H=6;for(let v=0;v<H;v++)for(let u=0;u<W;u++){let c=rnd((x+u)*31+(y+v)*17)<.5?[222,186,92]:[200,162,72];if(v===0)c=[238,208,120];if(v===H-1)c=[164,128,52];
  if(u===2||u===W-3)c=[128,84,46];B.set(x+u,y+v,c)}for(let u=1;u<=W;u++)B.set(x+u,y+H,sh(B.get(x+u,y+H),.62));for(let v=1;v<H;v++)B.set(x+W,y+v,sh(B.get(x+W,y+v),.7))}
function sack(B,x,y){for(let v=0;v<7;v++)for(let u=0;u<7;u++){const d=Math.hypot((u-3)/3.4,(v-3.6)/3.4);if(d>1||(v===0&&(u<2||u>4)))continue;let c=[214,190,146];if(u<=1)c=[190,164,120];if(u>=5||v>=6)c=[164,138,98];if(v===1)c=[150,120,82];B.set(x+u,y+v,c)}
  for(let u=1;u<7;u++)B.set(x+u,y+7,sh(B.get(x+u,y+7),.62))}
function bucket(B,x,y){for(let v=0;v<5;v++)for(let u=0;u<5;u++){if(v>=3&&(u===0||u===4))continue;let c=v===0?(u===0||u===4?[110,74,42]:[60,110,150]):u<=1?[138,94,54]:[118,78,44];if(v===2&&v)c=[80,80,86];B.set(x+u,y+v,c)}for(let u=1;u<5;u++)B.set(x+u,y+5,sh(B.get(x+u,y+5),.62))}
function anchor(B,x,y){const P=[[3,0],[2,1],[4,1],[3,1],[3,2],[1,3],[2,3],[4,3],[5,3],[3,3],[3,4],[3,5],[3,6],[3,7],[0,6],[6,6],[0,7],[6,7],[1,8],[5,8],[2,8],[4,8],[3,8]];
  P.forEach(([u,v])=>{B.set(x+u+1,y+v+1,sh(B.get(x+u+1,y+v+1),.6))});P.forEach(([u,v])=>B.set(x+u,y+v,v<3?[120,122,130]:[92,94,102]));B.set(x+3,y+1,[60,60,66])}
const ITEMS=[[crate,10,9],[barrel,8,10],[rope,14,10],[hay,11,7],[sack,8,8],[bucket,6,6],[anchor,8,10]];
function cargo(B,TOP){if(!DECK||DECK.BW!==B.BW||DECK.BH!==B.BH)return;const L=Math.floor(ML/U),BOT=Math.floor((CH-MB)/U);
  const free=(x,y,w,h)=>{for(let v=y-2;v<y+h+2;v++)for(let u=x-2;u<x+w+2;u++){if(v<TOP+4||hullD(u,v,B.BW,B.BH)<L+2)return false;const k=(v*B.BW+u)*3;
      if(Math.abs(B.C[k]-cl(DECK.C[k]))+Math.abs(B.C[k+1]-cl(DECK.C[k+1]))+Math.abs(B.C[k+2]-cl(DECK.C[k+2]))>8)return false}return true};
  const G=13;for(let gy=Math.floor(TOP/G);gy*G<B.BH;gy++)for(let gx=0;gx*G<B.BW;gx++){const h=rnd(gx*7349+gy*1931+501);if(h>.3)continue;
    const x=gx*G+Math.floor(rnd(gx*17+gy*5)*4),y=gy*G+Math.floor(rnd(gx*5+gy*23)*4);let k=Math.floor(rnd(gx*331+gy*977+9)*ITEMS.length);if(ITEMS[k][0]===anchor&&rnd(gx+gy*3)<.6)k=0;
    const[f,w,hh]=ITEMS[k];if(!free(x,y,w+(k<2?7:0),hh+1))continue;
    if(f===rope)f(B,x+6,y+5);else f(B,x,y);
    if(k===0&&rnd(gx*3+gy)<.5)barrel(B,x+10,y+1);else if(k===1&&rnd(gx*5+gy)<.6)barrel(B,x+7,y+1);else if(k===4&&rnd(gx+gy*11)<.6)sack(B,x+5,y+2)}}
let DECK=null;
const SHIPTER=function(x){try{const B=buf();deck(B);DECK={C:B.C.slice(),BW:B.BW,BH:B.BH};B.out(x);return true}catch(e){console.warn(e);return false}};
/* el fondo de barco manda siempre: aunque otro código defina TERBG después, se usa este (así no aparece el fondo viejo al arrancar) */
try{Object.defineProperty(window,'TERBG',{configurable:true,get:()=>SHIPTER,set:()=>{}})}catch(e){window.TERBG=SHIPTER}
/* ---------- borda (baranda), cabina y proa: se pintan después del terreno ---------- */
const hullRR=(BW)=>Math.max(6,Math.min(Math.floor(MB/U)-2,Math.floor(BW/4)));
function hullD(bx,by,BW,BH){const RR=hullRR(BW),cy=BH-1-RR;if(by>cy){if(bx<RR)return RR-Math.hypot(bx-RR,by-cy);if(bx>BW-1-RR)return RR-Math.hypot(bx-(BW-1-RR),by-cy)}return Math.min(bx,BW-1-bx,BH-1-by)}
function wheel(B,cx,cy){/* timón en la popa */for(let v=-8;v<=8;v++)for(let u=-8;u<=8;u++){const d=Math.hypot(u,v);B.set(cx+u+2,cy+v+3,d<=7.5?sh(B.get(cx+u+2,cy+v+3),.985):B.get(cx+u+2,cy+v+3))}
  for(let v=-8;v<=8;v++)for(let u=-8;u<=8;u++){const d=Math.hypot(u,v),a=Math.atan2(v,u);let c=null;
    if(d>=4.6&&d<=6.2)c=v<0?[214,158,92]:[168,112,62];else if(d<1.6)c=[110,108,114];else if(d<4.6&&Math.abs(Math.sin(a*4))<.28)c=[170,118,66];
    else if(d>6.2&&d<=8&&Math.abs(Math.sin(a*4))<.22)c=[124,84,46];if(c)B.set(cx+u,cy+v,c)}
  for(let u=-3;u<=3;u++)B.set(cx+u,cy+9,[84,54,30])}
function rail(B){const{BW,BH}=B,L=Math.floor(ML/U),RR=hullRR(BW);
  const wood=(t)=>t===0?[226,182,124]:t===1?[190,140,86]:t===2?[160,112,64]:t===3?[128,86,48]:[84,54,30];
  /* casco visto desde arriba: costados rectos y popa redondeada (abajo) */
  const D=(bx,by)=>hullD(bx,by,BW,BH);
  const along=(bx,by)=>{const cy=BH-1-RR;if(by>cy&&(bx<RR||bx>BW-1-RR)){const a=Math.atan2(by-cy,bx<RR?bx-RR:bx-(BW-1-RR));return a*RR}return Math.min(bx,BW-1-bx)<=L?by:bx};
  for(let by=0;by<BH;by++)for(let bx=0;bx<BW;bx++){const d=D(bx,by);if(d>=L+1)continue;let c;
    if(d<0){/* mar */const w=Math.sin(bx*.45+by*.9)+vnoise(bx/5,by/3,141)*2;c=by<BH*.5?[45,127,168]:[38,112,152];c=sh(c,1-.18*(by/BH));if(w>2.1)c=mx(c,[220,240,250],.55);else if(w>1.7)c=mx(c,[220,240,250],.22);if(d>-1.4)c=mx(c,[230,244,250],.5);else if(d>-3.2&&vnoise(bx/2,by/2,143)>.45)c=mx(c,[230,244,250],.3)}
    else{const k=Math.floor(d),t=along(bx,by);
      if(k<2){c=k===0?[44,28,16]:[62,40,24];if(rnd(Math.floor(t)*13+k)<.15)c=sh(c,1.2)}
      else if(k<L-4){c=wood(Math.floor(k/2)%2?2:3);const tt=Math.floor(t+k*7);if(((tt%33)+33)%33===0)c=[70,44,26];if(k===2)c=mx(c,[40,26,16],.4);if(rnd(bx*31+by*7)<.05)c=sh(c,.88)}
      else if(k===L-4)c=wood(0);else if(k===L-3)c=wood(1);else if(k===L-2)c=wood(3);
      else if(k===L-1)c=sh(B.get(bx,by),.6);else c=sh(B.get(bx,by),.8)}
    B.set(bx,by,c)}
  /* puntales con remaches en los tramos rectos */
  const post=(bx,by,hor)=>{for(let a=0;a<5;a++)for(let k=2;k<L-3;k++){const x=hor?bx+a:(bx<BW/2?k:BW-1-k),y=hor?BH-1-k:by+a;B.set(x,y,a===0?wood(0):a===4?wood(4):wood(2))}};
  for(let by=10;by<BH-RR-6;by+=26){post(0,by,false);post(BW-1,by,false)}
  for(let bx=RR+4;bx<BW-RR-8;bx+=26)post(bx,0,true);
  /* salvavidas colgado en la borda */
  const lb=(cx,cy)=>{for(let v=-5;v<=5;v++)for(let u=-5;u<=5;u++){const d=Math.hypot(u,v);if(d>4.6||d<2.2)continue;const ang=Math.atan2(v,u);let c=(Math.floor((ang+Math.PI)/(Math.PI/2)+.5)%2)?[238,238,232]:[222,66,48];if(v>1)c=sh(c,.82);if(d>4.1)c=sh(c,.7);B.set(cx+u,cy+v,c)}};
  lb(Math.floor(L/2),Math.floor(BH*.42));if(BH>120)lb(BW-1-Math.floor(L/2),Math.floor(BH*.7))}
const FONT={A:['010','101','111','101','101'],R:['110','101','110','101','101'],C:['011','100','100','100','011']};
function cabin(B){const{BW}=B,TOP=Math.floor(MT/U)-11,roofH=8;
  for(let by=0;by<TOP;by++)for(let bx=0;bx<BW;bx++){let c;
    if(by<roofH){/* tejas de madera, más claras arriba */const row=by>>1,off=(row%2)*3,q=(bx+off)%6;c=by%2?[128,72,44]:[150,88,54];c=sh(c,1.1-.05*by);if(q===0)c=[74,42,26];else if(q===1)c=mx(c,[210,140,90],.25);
      if(rnd(bx*13+by*7)<.08)c=sh(c,.86);if(by===0)c=[196,150,96];if(by===1)c=[120,82,48];if(by===roofH-1)c=[66,38,24]}
    else if(by===roofH)c=[44,28,18];else if(by===roofH+1)c=[70,46,28];
    else{/* pared de tablas verticales */const p=Math.floor(bx/5),q=bx%5;c=PL[Math.floor(rnd(p*17+3)*PL.length)];c=mx(c,[120,80,46],.3);if(q===4)c=[74,48,28];else if(q===0)c=mx(c,[200,150,96],.2);
      if(rnd(bx*31+by*57)<.05)c=sh(c,.88);c=sh(c,1-.02*(by-roofH))}
    B.set(bx,by,c)}
  /* ventanas cuadradas con marco, cruz y luz cálida; macetas abajo; faroles entre ventanas */
  const L=Math.floor(ML/U),dxD=Math.round(BW/2)-6,n=Math.max(2,Math.round((BW-2*L)/30));
  for(let k=0;k<n;k++){const cx=Math.round(L+(k+.5)*(BW-2*L)/n);if(Math.abs(cx-(dxD+6))<14)continue;const x0=cx-4,y0=roofH+2,W=9,H=6;
    for(let v=0;v<H;v++)for(let u=0;u<W;u++){let c;if(u===0||v===0||u===W-1||v===H-1)c=[66,42,24];else if(u===4||v===2)c=[96,62,34];else{c=v<2?[255,222,140]:[240,180,90];if(u<4&&v<2)c=[255,240,190]}B.set(x0+u,y0+v,c)}
    /* contraventanas */for(let v=0;v<H;v++){B.set(x0-2,y0+v,v%2?[60,104,74]:[74,124,88]);B.set(x0-1,y0+v,[52,90,64]);B.set(x0+W,y0+v,[52,90,64]);B.set(x0+W+1,y0+v,v%2?[60,104,74]:[74,124,88])}
    /* maceta con flores */if(k%2===0){for(let u=-1;u<W+1;u++){B.set(x0+u,y0+H,[120,70,40]);B.set(x0+u,y0+H-1,u%2?[80,150,60]:[226,84,92])}}
    /* farol */if(k<n-1){const fx=Math.round(L+(k+1)*(BW-2*L)/n);if(Math.abs(fx-(dxD+6))>9){B.set(fx,roofH+2,[40,40,44]);for(let v=0;v<3;v++)for(let u=-1;u<=1;u++)B.set(fx+u,roofH+3+v,u===0&&v===1?[255,236,160]:[255,190,90]);B.set(fx,roofH+6,[40,40,44])}}}
  /* puerta doble en arco */
  for(let v=roofH+1;v<TOP;v++)for(let u=0;u<13;u++){const ar=v===roofH+1&&(u<2||u>10);if(ar)continue;let c=u===0||u===12||v===roofH+1||(v===roofH+2&&(u===1||u===11))?[56,34,20]:u===6?[64,40,24]:((u-1)%3===0?[96,60,34]:[132,88,50]);
    if((u===5||u===7)&&v===Math.round((roofH+TOP)/2)+1)c=[220,190,100];B.set(dxD+u,v,c)}
  /* cartel ARCA sobre el techo */
  const word='ARCA',sw=word.length*4+3,sx=Math.round(BW/2)-Math.floor(sw/2),sy=0;
  for(let v=0;v<8;v++)for(let u=-1;u<sw+1;u++){let c=(u===-1||u===sw||v===0||v===7)?[70,44,26]:[200,156,98];if(v===1&&u>=0&&u<sw)c=[226,186,126];B.set(sx+u,sy+v,c)}
  for(let i=0;i<word.length;i++){const F=FONT[word[i]];for(let v=0;v<5;v++)for(let u=0;u<3;u++)if(F[v][u]==='1')B.set(sx+2+i*4+u,sy+2+v,[72,40,22])}
  B.set(sx+1,sy+1,[90,88,92]);B.set(sx+sw-2,sy+1,[90,88,92]);
  /* base de la pared: viga gruesa y sombra sobre la cubierta */
  for(let bx=0;bx<BW;bx++){B.set(bx,TOP,[110,72,40]);B.set(bx,TOP+1,[70,44,26]);B.set(bx,TOP+2,sh(B.get(bx,TOP+2),.55));B.set(bx,TOP+3,sh(B.get(bx,TOP+3),.75));B.set(bx,TOP+4,sh(B.get(bx,TOP+4),.9))}
  return TOP}
/* mástil con banderín en una esquina, para que se lea que es un barco */
function mast(B){const{BW}=B,x0=Math.floor(ML/U)+2;for(let v=0;v<Math.floor(MT/U)-11;v++){B.set(x0,v,[96,62,34]);B.set(x0+1,v,[132,90,52]);B.set(x0+2,v,[84,54,30])}
  for(let v=1;v<7;v++)for(let u=3;u<3+Math.max(1,11-v*1.6);u++)B.set(x0+u,v,v<3?[232,82,58]:[204,60,44])}
window.SHIPRAIL=function(x){/* piedritas junto a los postes: en cubierta no van */try{if(typeof fpeb==='function'&&!fpeb._ship){fpeb=function(){};fpeb._ship=1}}catch(e){}try{const B=buf();
  /* tomar lo que ya está pintado (para sombrear encima) */
  const im=x.getImageData(0,0,CW,CH).data;for(let by=0;by<B.BH;by++)for(let bx=0;bx<B.BW;bx++){const xx=Math.min(CW-1,bx*U+1),yy=Math.min(CH-1,by*U+1),p=(yy*CW+xx)*4,k=by*B.BW+bx;B.C[k*3]=im[p];B.C[k*3+1]=im[p+1];B.C[k*3+2]=im[p+2]}
  const TOP=Math.floor(MT/U)-11;{const wy=B.BH-Math.floor(ML/U)-11,BOTW=Math.floor((CH-MB)/U);if(wy-8>BOTW+1&&(()=>{for(let v=wy-8;v<wy+10;v++)for(let u=-9;u<11;u++){const k=(v*B.BW+Math.round(B.BW/2)+u)*3;if(!DECK||Math.abs(B.C[k]-cl(DECK.C[k]))+Math.abs(B.C[k+1]-cl(DECK.C[k+1]))>8)return false}return true})())wheel(B,Math.round(B.BW/2),wy)}cargo(B,TOP);cabin(B);rail(B);B.out(x,true)}catch(e){console.warn(e)}};

/* el mar alrededor del barco, con olas que se mueven */
const st=document.createElement('style');st.textContent='@keyframes shipSea{from{background-position:0 0,0 0,0 0}to{background-position:46px 22px,-60px 30px,0 0}}#cvWrap,body.bld #cvWrap{background:radial-gradient(ellipse 14px 3px at 30% 40%,#ffffff40 60%,transparent 70%) 0 0/46px 22px,radial-gradient(ellipse 10px 2px at 70% 80%,#ffffff2e 60%,transparent 70%) 0 0/60px 30px,linear-gradient(#2d7fa8,#1e5b82)!important;animation:shipSea 6s linear infinite}';document.head.appendChild(st);

})();
