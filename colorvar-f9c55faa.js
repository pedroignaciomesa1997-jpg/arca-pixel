/* ===== COLORES EXÓTICOS CON CRITERIO =====
   Antes: el color raro pisaba el tono de TODO el animal (ojos, pico, cuernos, panza, rayas), y se perdía qué animal era.
   Ahora:
   - se detecta el pelaje/plumaje principal del dibujo (agrupando sus colores) y solo ese cambia;
   - las marcas (rayas, manchas, panza, máscara) y los detalles (ojos, pico, cuernos, patas) se respetan;
   - se conserva el sombreado y el contraste interno del pelaje;
   - los colores naturales se comportan como en la realidad: albino (todo pálido, ojos rosados),
     leucístico (pálido con ojos oscuros), melánico (oscuro, con el dibujo del pelaje apenas insinuado);
   - los colores fantasía tienen la saturación controlada (nunca flúor) y se apagan en las luces y sombras extremas. */
(function(){try{
const cl=(v,a,b)=>v<a?a:v>b?b:v;
function hsl(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0;const l=(mx+mn)/2;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]}
function rgb(h,s,l){h=((h%360)+360)%360;const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;let r=0,g=0,b=0;if(h<60){r=c;g=x}else if(h<120){r=x;g=c}else if(h<180){g=c;b=x}else if(h<240){g=x;b=c}else if(h<300){r=x;b=c}else{r=c;b=x}return[(r+m)*255,(g+m)*255,(b+m)*255]}
const hd=(a,b)=>{let d=a-b;while(d>180)d-=360;while(d<-180)d+=360;return d};
const hex=c=>{const n=parseInt(c.slice(1),16);return[n>>16,(n>>8)&255,n&255]};
/* agrupa los colores del dibujo y devuelve, para cada punto, cuánto pertenece al pelaje principal */
function coatMap(P,MD){const n=P.length/5;if(!n)return null;if(MD)return coatW(P,MD);const K=Math.min(6,Math.max(2,Math.round(n/40)));
 /* rasgos: tono*croma (2 ejes) y luz */
 const F=new Float32Array(n*3);for(let i=0;i<n;i++){const h=P[i*5],C=P[i*5+3],l=P[i*5+2];F[i*3]=Math.cos(h*Math.PI/180)*C*1.6;F[i*3+1]=Math.sin(h*Math.PI/180)*C*1.6;F[i*3+2]=l}
 /* arranque por cuantiles de luz (determinista) */
 const ord=[...Array(n).keys()].sort((a,b)=>F[a*3+2]-F[b*3+2]);const M=new Float32Array(K*3);for(let k=0;k<K;k++){const j=ord[Math.floor((k+.5)/K*n)];M[k*3]=F[j*3];M[k*3+1]=F[j*3+1];M[k*3+2]=F[j*3+2]}
 const A=new Uint8Array(n),cnt=new Float32Array(K);
 for(let it=0;it<12;it++){const S=new Float32Array(K*3);cnt.fill(0);
  for(let i=0;i<n;i++){let bk=0,bd=1e9;for(let k=0;k<K;k++){const a=F[i*3]-M[k*3],b=F[i*3+1]-M[k*3+1],c=F[i*3+2]-M[k*3+2],d=a*a+b*b+c*c;if(d<bd){bd=d;bk=k}}A[i]=bk;cnt[bk]++;S[bk*3]+=F[i*3];S[bk*3+1]+=F[i*3+1];S[bk*3+2]+=F[i*3+2]}
  for(let k=0;k<K;k++)if(cnt[k]){M[k*3]=S[k*3]/cnt[k];M[k*3+1]=S[k*3+1]/cnt[k];M[k*3+2]=S[k*3+2]/cnt[k]}}
 /* se juntan los grupos casi iguales (el mismo color partido por el sombreado) y se elige el conjunto más grande */
 const grp=[...Array(K).keys()],fnd=k=>grp[k]===k?k:(grp[k]=fnd(grp[k]));
 for(let a=0;a<K;a++)for(let b=a+1;b<K;b++){if(!cnt[a]||!cnt[b])continue;const da=Math.hypot(M[a*3]-M[b*3],M[a*3+1]-M[b*3+1],(M[a*3+2]-M[b*3+2])*1.4);if(da<.16)grp[fnd(a)]=fnd(b)}
 const gs={};for(let k=0;k<K;k++)gs[fnd(k)]=(gs[fnd(k)]||0)+cnt[k];
 let bg=null;for(const r in gs)if(bg==null||gs[r]>gs[bg])bg=+r;
 let big=-1;for(let k=0;k<K;k++)if(fnd(k)===bg&&(big<0||cnt[k]>cnt[big]))big=k;
 const chr=k=>Math.hypot(M[k*3],M[k*3+1]),coat=new Uint8Array(K);for(let k=0;k<K;k++)if(fnd(k)===bg)coat[k]=1;
 for(let pass=0;pass<3;pass++)for(let k=0;k<K;k++){if(coat[k]||!cnt[k])continue;const dc=Math.hypot(M[k*3]-M[big*3],M[k*3+1]-M[big*3+1]),dl=Math.abs(M[k*3+2]-M[big*3+2]);
  if(chr(big)>.1){/* pelaje con color: mismo tono, otra luz (sin llegar al blanco o al negro); se compara con cualquier parte del pelaje */
   for(let rep=0;rep<2;rep++)for(let j=0;j<K;j++){if(!coat[j]||coat[k])continue;const ang=Math.abs(hd(Math.atan2(M[k*3+1],M[k*3])*180/Math.PI,Math.atan2(M[j*3+1],M[j*3])*180/Math.PI)),dj=Math.abs(M[k*3+2]-M[j*3+2]);
    if(chr(k)>.06&&ang<28&&dj<.3&&M[k*3+2]>.16&&M[k*3+2]<.9)coat[k]=1}}
  else if(chr(k)<.1){/* pelaje gris/negro/blanco: suma los grises vecinos del mismo lado (oscuro o claro) */const Lb=M[big*3+2];for(let j=0;j<K;j++){if(!coat[j]||coat[k])continue;const dj=Math.abs(M[k*3+2]-M[j*3+2]);if(dj<.2&&(Lb<.5?M[k*3+2]<.5:M[k*3+2]>.45))coat[k]=1}}}
 /* pertenencia suave (para que los bordes entre pelaje y marcas no queden serruchados) */
 const W=new Float32Array(n),tau=.012;
 for(let i=0;i<n;i++){let num=0,den=0;for(let k=0;k<K;k++){if(!cnt[k])continue;const a=F[i*3]-M[k*3],b=F[i*3+1]-M[k*3+1],c=F[i*3+2]-M[k*3+2],e=Math.exp(-(a*a+b*b+c*c)/tau);den+=e;if(coat[k])num+=e}W[i]=den>0?num/den:(coat[A[i]]?1:0)}
 window.VARCOL_DBG={K,M:[...M],cnt:[...cnt],coat:[...coat]};W._model={K,M,cnt,coat};return W}
/* pertenencia al pelaje usando un modelo ya calculado (mismos grupos de color para todos los cuadros del animal) */
function coatW(P,md){const n=P.length/5,{K,M,cnt,coat}=md,W=new Float32Array(n),tau=.012;
 for(let i=0;i<n;i++){const h=P[i*5],C=P[i*5+3],l=P[i*5+2],f0=Math.cos(h*Math.PI/180)*C*1.6,f1=Math.sin(h*Math.PI/180)*C*1.6;let num=0,den=0,bk=0,bd=1e9;
  for(let k=0;k<K;k++){if(!cnt[k])continue;const a=f0-M[k*3],b=f1-M[k*3+1],c=l-M[k*3+2],d=a*a+b*b+c*c,e=Math.exp(-d/tau);den+=e;if(coat[k])num+=e;if(d<bd){bd=d;bk=k}}
  W[i]=den>1e-12?num/den:(coat[bk]?1:0)}
 W._model=md;return W}
/* Antes cada cuadro se analizaba por separado: el pelaje detectado cambiaba de un cuadro a otro (el color titilaba al caminar)
   y los dibujos aparte (parado en dos patas, dormido) quedaban de otro color. Ahora el análisis se hace una vez por animal,
   color y tipo de dibujo (pixel o en alta) y se reusa en todos los cuadros. */
const CMOD={};
function recolor(c,ci,key){const C=COLS[ci];if(!C)return;const CK=key?CMOD[key]:null;const g=c.getContext('2d'),im=g.getImageData(0,0,c.width,c.height),d=im.data;
 /* puntos del cuerpo (sin el contorno oscuro) */
 const idx=[],P=[];for(let i=0;i<d.length;i+=4){if(d[i+3]<40)continue;const[h,s,l]=hsl(d[i],d[i+1],d[i+2]);if(l<.085)continue;const Cr=(Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2]))/255;idx.push(i);P.push(h,s,l,Cr,0)}
 const n=idx.length;if(!n)return;const W=coatMap(P,CK&&CK.md);
 /* promedio del pelaje */
 let wl=0,ws=0,sx=0,sy=0,sl=0,ss=0;for(let i=0;i<n;i++){const w=W[i];wl+=w;sl+=P[i*5+2]*w;ss+=P[i*5+1]*w;const a=P[i*5]*Math.PI/180,cr=P[i*5+3];sx+=Math.cos(a)*cr*w;sy+=Math.sin(a)*cr*w;ws+=cr*w}
 if(wl<1&&!CK)return;let Lc=sl/wl,Sc=ss/wl,Hc=Math.atan2(sy,sx)*180/Math.PI,chromC=ws/wl;if(CK){({Lc,Sc,Hc,chromC}=CK)}
 const[th,ts,tl]=hsl(...hex(C[1])),mode=C[2]||'n',albino=ci===0;
 /* animales multicolores (ningún color domina y hay mucho color): cambio de paleta, todos los tonos giran juntos */
 let chromN=0;for(let i=0;i<n;i++)if(P[i*5+3]>.12&&P[i*5+2]>.12&&P[i*5+2]<.9)chromN++;
 const multi=CK?CK.multi:(mode==='n'&&wl/n<.42&&chromN/n>.45);
 if(multi){let bx=0,by=0;for(let i=0;i<n;i++){const cr=P[i*5+3];if(cr<.12)continue;const a=P[i*5]*Math.PI/180;bx+=Math.cos(a)*cr;by+=Math.sin(a)*cr}
  const H0=CK&&CK.H0!=null?CK.H0:Math.atan2(by,bx)*180/Math.PI,dH=hd(th,H0);if(key&&!CK)CMOD[key]={md:W._model,Lc,Sc,Hc,chromC,multi,H0};
  for(let i=0;i<n;i++){const p=idx[i],h=P[i*5],s=P[i*5+1],l=P[i*5+2],cr=P[i*5+3];if(cr<.1||l>.9)continue;
   /* los tonos se comprimen un poco hacia el nuevo color (más unidad), pero conservan sus diferencias */
   const nh=th+hd(h+dH,th)*.15,ns=(ts<.14?ts*.9:cl(s*.4+ts*.55,.15,.78))*(1-.6*Math.pow(Math.abs(2*l-1),3)),nl=cl(l+(tl-.5)*.15,.08,.92);mix(p,nh,ns,nl,.88*Math.min(1,(cr-.1)/.15+.3))}
  g.putImageData(im,0,0);return}
 /* ¿el cambio del pelaje se va a notar? si el color elegido es casi igual al pelaje, no */
 const tgtL0=Lc+(tl-Lc)*(Lc<.32?.8:.58),chDiff=ts<.14?0:Math.min(1,ts*1.1)*(Math.abs(hd(th,Hc))/180*(chromC>.08?1:.3)+(chromC<.08?.6:0)),weak=CK?CK.weak:(mode==="n"&&Math.abs(tgtL0-Lc)<.17&&chDiff<.22);if(key&&!CK)CMOD[key]={md:W._model,Lc,Sc,Hc,chromC,multi,weak};
 for(let i=0;i<n;i++){const p=idx[i],w=W[i],h=P[i*5],s=P[i*5+1],l=P[i*5+2],cr=P[i*5+3];let nh,ns,nl,a;
  if(mode==='w'){
   if(w>.02){nh=albino?32:40;ns=albino?.1:.12;nl=cl(.85+(l-Lc)*.45,.6,.96);a=w*.95;mix(p,nh,ns,nl,a)}
   const o=1-w;if(o>.02){/* marcas: el pigmento se aclara (en el albino desaparece casi del todo) */
    if(l<.24&&cr<.35&&spot(p)){/* ojos, nariz (puntos oscuros chicos): rosados en el albino, oscuros en el leucístico; nunca el borde */if(albino&&l<.2&&!edge(p))mixRGB(p,[196,104,118],o*.45)}
    else if(cr>.32&&Math.abs(hd(h,Hc))>40&&(h<65||h>340)){/* pico, patas, cresta (tonos cálidos): se aclaran apenas */const q=hsl(d[p],d[p+1],d[p+2]);mix(p,q[0],q[1]*.75,Math.min(.9,q[2]+.06),o*.6)}
    else{nl=cl(.8+(l-.5)*.25,.62,.95);mix(p,albino?32:40,.08,nl,o*(albino?.78:.62))}}
   continue}
  if(mode==='k'){
   if(w>.02){nl=cl(.075+l*.3,.07,.34);ns=Math.min(.3,s*.35);mix(p,cr>.05?h:Hc,ns,nl,w*.96)}
   const o=1-w;if(o>.02&&l>.45&&cr<.45){/* panza y manchas claras: se oscurecen menos, el dibujo se insinúa (más si el animal ya era oscuro, para que se note) */mix(p,h,s*.2,cl(.18+l*.28,.18,.46),o*(Lc<.3?.85:.65))}
   continue}
  /* colores comunes y fantasía */
  if(weak&&w<.98&&l>.45&&cr<.45){/* el pelaje casi no cambia (color oscuro sobre animal oscuro): se tiñen las zonas claras para que se note */
   const o=1-w;mix(p,th,ts<.14?ts:Math.min(.6,ts*.9+.1),cl(.22+l*.38,.22,.62),o*.7)}
  if(w<.02)continue;
  let w2=w;if(Lc<.35&&l>Lc+.15&&edge(p))w2*=.25;if(l<.3&&border(p))w2=0;/* el contorno exterior oscuro nunca se tiñe *//* borde entre zona clara y contorno: no se tiñe (evita el filo de color) */
  const tgtL=Lc+(tl-Lc)*(Lc<.32?.8:.58);nl=cl(tgtL+(l-Lc)*1.0,.09,.94);
  nh=ts<.14?th:th+(cr>.05&&chromC>.05?hd(h,Hc)*.3:0);
  ns=ts<.14?ts*.9:cl(ts*.8+(s-Sc)*.25,.12,.78);ns*=1-.65*Math.pow(Math.abs(2*nl-1),3);
  mix(p,nh,ns,nl,w2*.9)}
 function spot(p){/* ¿es un punto oscuro chico (ojo, nariz) o una zona oscura grande (patas, crin, manchas)? */const Wd=c.width*4;let dk=0,tot=0;for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const q=p+dy*Wd+dx*4;if(q<0||q>=d.length||d[q+3]<40)continue;tot++;const mx=Math.max(d[q],d[q+1],d[q+2]),mn=Math.min(d[q],d[q+1],d[q+2]),L=(mx+mn)/510;if(L<.26)dk++}return tot>0&&dk/tot<.3}
 function border(p){const Wd=c.width*4;for(const q of[p-4,p+4,p-Wd,p+Wd]){if(q<0||q>=d.length||d[q+3]<40)return true}return false}
 function edge(p){const Wd=c.width*4;for(const q of[p-4,p+4,p-Wd,p+Wd,p-8,p+8,p-2*Wd,p+2*Wd]){if(q<0||q>=d.length||d[q+3]<40)return true;const mx=Math.max(d[q],d[q+1],d[q+2]),mn=Math.min(d[q],d[q+1],d[q+2]);if((mx+mn)/510<.085)return true}return false}
 function mix(p,h,s,l,a){const r=rgb(h,s,l);d[p]+=(r[0]-d[p])*a;d[p+1]+=(r[1]-d[p+1])*a;d[p+2]+=(r[2]-d[p+2])*a}
 function mixRGB(p,r,a){d[p]+=(r[0]-d[p])*a;d[p+1]+=(r[1]-d[p+1])*a;d[p+2]+=(r[2]-d[p+2])*a}
 g.putImageData(im,0,0)}
/* ===== efectos mágicos: el cuerpo se transforma según la luz de cada punto (como un material o una luz), sin rayas ni tonos planos ===== */
const RAMP={
 4:[[0,'#2a0a06'],[.22,'#7a1a0c'],[.42,'#c8401a'],[.62,'#f08a2a'],[.82,'#ffd060'],[1,'#fff4c0']],
 5:[[0,'#143562'],[.3,'#2f6fae'],[.55,'#7ec0ea'],[.8,'#d4f0ff'],[1,'#ffffff']],
 6:[[0,'#0e1630'],[.4,'#28488a'],[.7,'#6a9ae0'],[1,'#e0f0ff']],
 7:[[0,'#0a0620'],[.3,'#221048'],[.55,'#42268a'],[.8,'#7e52cc'],[1,'#d4b8ff']],
 8:[[0,'#3a2206'],[.22,'#7a4a10'],[.42,'#bf8a20'],[.62,'#efc040'],[.82,'#ffe68a'],[1,'#fffbe2']],
 3:[[0,'#1a2550'],[.22,'#33508f'],[.48,'#7aa6dc'],[.74,'#c6e4fb'],[1,'#f4fbff']],
 9:[[0,'#050209'],[.45,'#160a28'],[.75,'#341a58'],[1,'#6a3aa0']]};
const gA=ty=>{const f=cl((ty-.55)/.45,0,1);return .95-.62*f*f*(3-2*f)};
const RC={};function ramp(k,v){let R=RC[k];if(!R)R=RC[k]=RAMP[k].map(([p,c])=>[p,hex(c)]);v=cl(v,0,1);for(let i=1;i<R.length;i++)if(v<=R[i][0]){const a=R[i-1],b=R[i],f=(v-a[0])/(b[0]-a[0]||1);return[a[1][0]+(b[1][0]-a[1][0])*f,a[1][1]+(b[1][1]-a[1][1])*f,a[1][2]+(b[1][2]-a[1][2])*f]}return R[R.length-1][1]}
const hh2=(x,y,k)=>{let h=(x*374761393+y*668265263+k*2246822519)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296};
function fxBody(c,fx,frame){const g=c.getContext('2d'),W=c.width,Hh=c.height,im=g.getImageData(0,0,W,Hh),d=im.data;
 const op=(x,y)=>{if(x<0||y<0||x>=W||y>=Hh)return false;const q=(y*W+x)*4;if(d[q+3]<40)return false;const mx=Math.max(d[q],d[q+1],d[q+2]),mn=Math.min(d[q],d[q+1],d[q+2]);return (mx+mn)/510>=.085};
 let top=Hh,bot=0,na=0,sx0=0,sy0=0;for(let y=0;y<Hh;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>=40){if(y<top)top=y;if(y>bot)bot=y;na++;sx0+=x;sy0+=y}
 /* los dibujos (tornasol, arcoíris, nebulosa, estrellas) van pegados al cuerpo y a su tamaño, no a la grilla del lienzo:
    así no "titilan" cuando el animal se mueve y quedan iguales en los dibujos aparte (parado en dos patas, etc.) */
 const U=Math.max(.35,Math.sqrt(na)/70),CX=na?sx0/na:W/2,CY=na?sy0/na:Hh/2,bx=x=>(x-CX)/U+200,by=y=>(y-CY)/U+200;
 const HH=Math.max(1,bot-top),k=Math.max(1,Math.round(W/132*2));
 const out=new Uint8ClampedArray(d);
 for(let y=0;y<Hh;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(d[i+3]<40)continue;const r=d[i],gg=d[i+1],b=d[i+2];const[h,s,l]=hsl(r,gg,b);if(l<.085){if(fx===3){const ty0=(y-top)/HH;out[i]=26;out[i+1]=38;out[i+2]=84;out[i+3]=d[i+3]*gA(ty0)}continue}
  const ty=(y-top)/HH,topE=!op(x,y-k)||!op(x,y-2*k);/* borde de arriba (lomo, cabeza) */
  let R=r,G=gg,B=b,a=1;
  switch(fx){
   case 0:{/* Brillante: colores más vivos, tornasol pastel suave y brillo en el lomo */const ns=Math.min(1,s*1.12+.04),nl=Math.min(.95,l*1.04+(topE?.2:0));const[r2,g2,b2]=rgb(h,ns,nl);const ih=((bx(x)*4+by(y)*3)%360+360)%360,[r3,g3,b3]=rgb(ih,.7,cl(nl*.9+.12,.3,.92));R=r2*.8+r3*.2;G=g2*.8+g3*.2;B=b2*.8+b3*.2;break}
   case 1:{/* Radiante: luz cálida que cae desde arriba */const lit=(1-ty);const nl=Math.min(.96,l+.13*lit+(topE?.12:0));const[r2,g2,b2]=rgb(h,s*.9,nl);const f=.12+.22*lit;R=r2+(255-r2)*f*.5;G=g2+(242-g2)*f*.5;B=b2+(190-b2)*f*.5;break}
   case 2:{/* Psicodélico: arcoíris que recorre el cuerpo, con sus luces y sombras */const nh=((bx(x)*5+by(y)*2.5)%360+360)%360;const[r2,g2,b2]=rgb(nh,.72,cl(.16+l*.72,.12,.9));R=r2*.82+r*.18;G=g2*.82+gg*.18;B=b2*.82+b*.18;break}
   case 3:{/* Fantasma: conserva el dibujo (ojos, sombras) en azules fríos; translúcido, se desvanece hacia las patas */const v=cl((l-.5)*1.15+.56+(topE?.12:0),0,1);const q=ramp(3,v);R=q[0]*.92+r*.08;G=q[1]*.92+gg*.08;B=q[2]*.92+b*.08;a=gA(ty);break}
   case 4:{/* Ígneo: brasa; abajo más encendido */const v=l*.9+.08+(ty>.7?(ty-.7)*.35:0);const q=ramp(4,v);R=q[0]*.62+r*.38;G=q[1]*.62+gg*.38;B=q[2]*.62+b*.38;break}
   case 5:{/* Escarcha: hielo, escarcha blanca en el lomo */const q=ramp(5,l*.95+.05);R=q[0]*.64+r*.36;G=q[1]*.64+gg*.36;B=q[2]*.64+b*.36;if(topE){R+=(255-R)*.7;G+=(255-G)*.7;B+=(255-B)*.7}break}
   case 6:{/* Eléctrico: tinte acero azulado, sin perder el dibujo */const q=ramp(6,l);R=q[0]*.32+r*.68;G=q[1]*.32+gg*.68;B=q[2]*.32+b*.68;if(topE){R+=(220-R)*.35;G+=(240-G)*.35;B+=(255-B)*.35}break}
   case 7:{/* Galáctico: cielo nocturno con relieve, nebulosa y estrellas */const q=ramp(7,cl(l*.85+.05,0,1));const nb=.5+.5*Math.sin(bx(x)/7+Math.cos(by(y)/6)*1.4);R=q[0]+(nb*40);G=q[1]*.9;B=q[2]+(1-nb)*25;R=R*.9+r*.1;G=G*.9+gg*.1;B=B*.9+b*.1;
     const st=hh2(Math.floor(bx(x)/2),Math.floor(by(y)/2),7);if(st<.03){const tw=st<.012?255:200;R=tw;G=tw;B=255}break}
   case 8:{/* Midas: oro macizo con contraste y reflejos */const v=cl((l-.5)*1.3+.55,0,1);const q=ramp(8,v+(topE?.18:0));R=q[0]*.94+r*.06;G=q[1]*.94+gg*.06;B=q[2]*.94+b*.06;break}
   case 9:{/* Sombra: violeta oscuro, con el dibujo insinuado */const q=ramp(9,l*.75);R=q[0]*.9+r*.1;G=q[1]*.9+gg*.1;B=q[2]*.9+b*.1;break}
  }
  out[i]=cl(R,0,255);out[i+1]=cl(G,0,255);out[i+2]=cl(B,0,255);if(a!==1)out[i+3]=d[i+3]*a}
 im.data.set(out);g.putImageData(im,0,0)}
/* efectos mágicos (versión anterior, por si se quiere comparar con FXBODY_OLD) */
function fxPass(A,V,c,fr,s){const g=c.getContext('2d'),im=g.getImageData(0,0,c.width,c.height),d=im.data;const top=c.height-s.h-16;const hx=n=>('0'+n.toString(16)).slice(-2);const cache={};
 const pal=(k,x,y)=>cache[k+'|'+x+'|'+y];const vp=varPal(A,V,pal,fr||0);
 for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const r=d[i],gg=d[i+1],b=d[i+2];const mx=Math.max(r,gg,b),mn=Math.min(r,gg,b),l=(mx+mn)/510;if(l<.1)continue;
  const k=l<.26?'c':'a';const p=i/4,x=p%c.width,y=Math.round((((p/c.width)|0)-top)*32/Math.max(20,s.h+16));const hexc='#'+hx(r)+hx(gg)+hx(b);cache[k+'|'+x+'|'+y]=hexc;const o=vp(k,x,y);delete cache[k+'|'+x+'|'+y];
  if(!o||o===hexc)continue;const nn=parseInt(o.slice(1),16);d[i]=nn>>16;d[i+1]=(nn>>8)&255;d[i+2]=nn&255}
 g.putImageData(im,0,0)}
function ckey(A,ci,c){const id=A&&A.id;if(!id||window.VARCOL_NOCACHE)return null;const o=(window.IMGSPR||{})[id];const hd=o&&o.w&&c.width>o.w*2.2+40;const k=id+'|'+ci+'|'+(hd?'h':'p');
 if(!hd&&!CMOD[k]&&o&&o.d){try{const b=atob(o.d),t=document.createElement('canvas');t.width=o.w;t.height=o.h;const g=t.getContext('2d'),im=g.createImageData(o.w,o.h);for(let i=0;i<b.length&&i<im.data.length;i++)im.data[i]=b.charCodeAt(i);g.putImageData(im,0,0);recolor(t,ci,k)}catch(_){}}
 return k}
window.VARCOL=function(A,v,c,fr,s){if(window.VARCOL_OLD)return false;if(v.c!=null)recolor(c,v.c,ckey(A,v.c,c));if(v.fx!=null){if(window.FXBODY_OLD)fxPass(A,{c:v.c,fx:v.fx,nc:1},c,fr,s);else fxBody(c,v.fx,fr||0)}return true};
window.VARCOL_RECOLOR=recolor;
}catch(err){console.warn('colorvar',err)}})();
