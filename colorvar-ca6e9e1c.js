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
function coatMap(P){const n=P.length/5;if(!n)return null;const K=Math.min(6,Math.max(2,Math.round(n/40)));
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
 window.VARCOL_DBG={K,M:[...M],cnt:[...cnt],coat:[...coat]};return W}
function recolor(c,ci){const C=COLS[ci];if(!C)return;const g=c.getContext('2d'),im=g.getImageData(0,0,c.width,c.height),d=im.data;
 /* puntos del cuerpo (sin el contorno oscuro) */
 const idx=[],P=[];for(let i=0;i<d.length;i+=4){if(d[i+3]<40)continue;const[h,s,l]=hsl(d[i],d[i+1],d[i+2]);if(l<.085)continue;const Cr=(Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2]))/255;idx.push(i);P.push(h,s,l,Cr,0)}
 const n=idx.length;if(!n)return;const W=coatMap(P);
 /* promedio del pelaje */
 let wl=0,ws=0,sx=0,sy=0,sl=0,ss=0;for(let i=0;i<n;i++){const w=W[i];wl+=w;sl+=P[i*5+2]*w;ss+=P[i*5+1]*w;const a=P[i*5]*Math.PI/180,cr=P[i*5+3];sx+=Math.cos(a)*cr*w;sy+=Math.sin(a)*cr*w;ws+=cr*w}
 if(wl<1)return;const Lc=sl/wl,Sc=ss/wl,Hc=Math.atan2(sy,sx)*180/Math.PI,chromC=ws/wl;
 const[th,ts,tl]=hsl(...hex(C[1])),mode=C[2]||'n',albino=ci===0;
 /* animales multicolores (ningún color domina y hay mucho color): cambio de paleta, todos los tonos giran juntos */
 let chromN=0;for(let i=0;i<n;i++)if(P[i*5+3]>.12&&P[i*5+2]>.12&&P[i*5+2]<.9)chromN++;
 const multi=mode==='n'&&wl/n<.42&&chromN/n>.45;
 if(multi){let bx=0,by=0;for(let i=0;i<n;i++){const cr=P[i*5+3];if(cr<.12)continue;const a=P[i*5]*Math.PI/180;bx+=Math.cos(a)*cr;by+=Math.sin(a)*cr}
  const H0=Math.atan2(by,bx)*180/Math.PI,dH=hd(th,H0);
  for(let i=0;i<n;i++){const p=idx[i],h=P[i*5],s=P[i*5+1],l=P[i*5+2],cr=P[i*5+3];if(cr<.1||l>.9)continue;
   /* los tonos se comprimen un poco hacia el nuevo color (más unidad), pero conservan sus diferencias */
   const nh=th+hd(h+dH,th)*.15,ns=(ts<.14?ts*.9:cl(s*.4+ts*.55,.15,.78))*(1-.6*Math.pow(Math.abs(2*l-1),3)),nl=cl(l+(tl-.5)*.15,.08,.92);mix(p,nh,ns,nl,.88*Math.min(1,(cr-.1)/.15+.3))}
  g.putImageData(im,0,0);return}
 /* ¿el cambio del pelaje se va a notar? si el color elegido es casi igual al pelaje, no */
 const tgtL0=Lc+(tl-Lc)*(Lc<.32?.8:.58),chDiff=ts<.14?0:Math.min(1,ts*1.1)*(Math.abs(hd(th,Hc))/180*(chromC>.08?1:.3)+(chromC<.08?.6:0)),weak=mode==="n"&&Math.abs(tgtL0-Lc)<.17&&chDiff<.22;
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
/* efectos mágicos: igual que antes (sin volver a pintar el color) */
function fxPass(A,V,c,fr,s){const g=c.getContext('2d'),im=g.getImageData(0,0,c.width,c.height),d=im.data;const top=c.height-s.h-16;const hx=n=>('0'+n.toString(16)).slice(-2);const cache={};
 const pal=(k,x,y)=>cache[k+'|'+x+'|'+y];const vp=varPal(A,V,pal,fr||0);
 for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const r=d[i],gg=d[i+1],b=d[i+2];const mx=Math.max(r,gg,b),mn=Math.min(r,gg,b),l=(mx+mn)/510;if(l<.1)continue;
  const k=l<.26?'c':'a';const p=i/4,x=p%c.width,y=Math.round((((p/c.width)|0)-top)*32/Math.max(20,s.h+16));const hexc='#'+hx(r)+hx(gg)+hx(b);cache[k+'|'+x+'|'+y]=hexc;const o=vp(k,x,y);delete cache[k+'|'+x+'|'+y];
  if(!o||o===hexc)continue;const nn=parseInt(o.slice(1),16);d[i]=nn>>16;d[i+1]=(nn>>8)&255;d[i+2]=nn&255}
 g.putImageData(im,0,0)}
window.VARCOL=function(A,v,c,fr,s){if(window.VARCOL_OLD)return false;if(v.c!=null)recolor(c,v.c);if(v.fx!=null)fxPass(A,{c:v.c,fx:v.fx,nc:1},c,fr,s);return true};
window.VARCOL_RECOLOR=recolor;
}catch(err){console.warn('colorvar',err)}})();
