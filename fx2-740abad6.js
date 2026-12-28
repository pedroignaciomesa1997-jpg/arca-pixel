/* ===== Pocket Fauna · efectos Mágicos nuevos =====
   Los 10 efectos se dibujan siguiendo la forma real de cada animal (contorno, silueta y bordes),
   con capas detrás y delante del cuerpo y partículas propias. Reemplaza fxGlow / fxAnim / fxTick.
   0 Brillante · 1 Radiante · 2 Psicodélico · 3 Fantasma · 4 Ígneo · 5 Escarcha · 6 Eléctrico · 7 Galáctico · 8 Midas · 9 Sombra */
(function(){try{
if(typeof fxAnim!=='function'||typeof sprProf!=='function')return;
const TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v;
const H=(a,b)=>{let h=(a*374761393+b*668265263)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296};

/* ---------- máscaras por dibujo: silueta blanca y contorno (afuera del cuerpo) ---------- */
const MK=new WeakMap();
function mk(sp){let o=MK.get(sp);if(o)return o;const W=sp.width,Hh=sp.height,k=Math.max(1,Math.round(W/34));
 const sil=document.createElement('canvas');sil.width=W;sil.height=Hh;let g=sil.getContext('2d');g.drawImage(sp,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#fff';g.fillRect(0,0,W,Hh);
 const out=document.createElement('canvas');out.width=W;out.height=Hh;g=out.getContext('2d');
 for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,1],[-1,1],[1,-1]])g.drawImage(sil,dx*k,dy*k);
 g.globalCompositeOperation='destination-out';g.drawImage(sil,0,0);
 const P=sprProf(sp);const top=[];for(let u=0;u<34;u++)if(P.top[u]>=0)top.push([u,P.top[u]]);
 const body=[];for(let u=0;u<34;u++)if(P.top[u]>=0)for(let v=P.top[u];v<=P.bot[u];v+=2)body.push([u,v]);
 o={sil,out,W,H:Hh,edge:P.edge,top,body,bot:P.bot};MK.set(sp,o);return o}

/* lienzo temporal reutilizable */
const TMP=[];function tmp(i,W,Hh){let c=TMP[i];if(!c){c=TMP[i]=document.createElement('canvas')}if(c.width!==W||c.height!==Hh){c.width=W;c.height=Hh}const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,W,Hh);return[c,g]}
/* pinta la máscara (silueta o contorno) con un color o degradé y la pone en el lienzo */
function paintMask(g,mask,X0,Y0,m,fill,alpha,op){const[c,q]=tmp(0,mask.width,mask.height);q.drawImage(mask,0,0);q.globalCompositeOperation='source-in';if(typeof fill==='function')fill(q,mask.width,mask.height);else{q.fillStyle=fill;q.fillRect(0,0,mask.width,mask.height)}
 g.save();g.globalAlpha=alpha;if(op)g.globalCompositeOperation=op;g.imageSmoothingEnabled=false;g.drawImage(c,X0,Y0,34*m,34*m);g.restore()}
/* contorno engrosado (glow nítido): el contorno dibujado varias veces corrido */
function rim(g,o,X0,Y0,m,col,alpha,spread,op){/* halo suave que sigue la forma (solo la sombra difusa del contorno) y un filo muy tenue */
 const[c,q]=tmp(1,o.out.width,o.out.height);q.drawImage(o.out,0,0);q.globalCompositeOperation='source-in';if(typeof col==='function')col(q,c.width,c.height);else{q.fillStyle=col;q.fillRect(0,0,c.width,c.height)}
 g.save();g.globalCompositeOperation=op||'lighter';g.imageSmoothingEnabled=false;const OFF=4000;
 g.shadowColor=typeof col==='string'?col:'rgba(255,255,255,.95)';g.shadowBlur=(3+3*(spread||1))*Math.min(1.6,Math.max(.8,m*.6));g.shadowOffsetX=OFF;g.globalAlpha=alpha;
 g.globalAlpha=alpha*.7;g.drawImage(c,X0-OFF,Y0,34*m,34*m);g.shadowBlur=0;g.shadowOffsetX=0;
 g.globalAlpha=alpha*.3;g.drawImage(c,X0,Y0,34*m,34*m);g.restore()}
const px=(X0,m,u)=>X0+(u+.5)*m,py=(Y0,m,v)=>Y0+(v+.5)*m;
function star4(g,x,y,r,col,a){g.globalAlpha=a;g.fillStyle=col;const w=Math.max(1,r*.28);g.fillRect(x-r,y-w/2,2*r,w);g.fillRect(x-w/2,y-r,w,2*r);const d=r*.45;g.fillRect(x-d/2,y-d/2,d,d);g.globalAlpha=1}
function flake(g,x,y,r,a,rot){g.save();g.globalAlpha=a;g.strokeStyle='#eaf8ff';g.lineWidth=Math.max(1,r*.22);g.translate(x,y);g.rotate(rot);for(let k=0;k<3;k++){g.rotate(Math.PI/3);g.beginPath();g.moveTo(-r,0);g.lineTo(r,0);g.moveTo(r*.55,0);g.lineTo(r*.8,r*.22);g.moveTo(r*.55,0);g.lineTo(r*.8,-r*.22);g.moveTo(-r*.55,0);g.lineTo(-r*.8,r*.22);g.moveTo(-r*.55,0);g.lineTo(-r*.8,-r*.22);g.stroke()}g.restore()}

/* ---------- estado por animal (posición, historial y partículas) ---------- */
const ST=new Map();/* clave: e.ph */
function st(ph){let s=ST.get(ph);if(!s){s={P:[],hist:[],lt:0,arcs:[],nz:0};ST.set(ph,s)}return s}
function step(s,t){const dt=clamp(t-(s.lt||t),0,.05);s.lt=t;return dt}
function addP(s,o){if(s.P.length<70)s.P.push(o)}

/* ---------- partículas (se generan en fxTick, se dibujan delante en fxAnim) ---------- */
fxTick=function(e,sp,m){try{const fx=e.v.fx,s=st(e.ph);s.e=e;s.sp=sp;s.m=m;s.seen=time;
  s.hist.unshift([e.x,e.y,e.flip]);if(s.hist.length>14)s.hist.length=14;
  const bb=sp.bb,w=(bb.r-bb.l)*m,h=(33-bb.t)*m,R=Math.random,rx=()=>e.x+(R()-.5)*w*.9,ry=()=>e.y-3-R()*h*.85;
  switch(fx){
   case 0:if(R()<.07)addP(s,{k:'st',x:rx(),y:ry(),t:0,l:.7+R()*.5,c:['#ffffff','#ffe9a8','#ffc6f2','#c6f4ff'][R()*4|0],r:(1.2+R()*1.6)*m*.5});break;
   case 1:if(R()<.12)addP(s,{k:'mote',x:e.x+(R()-.5)*w*1.2,y:e.y-R()*h*.5,vy:-(10+R()*14),t:0,l:1.4+R()*.8,c:R()<.5?'#fff6c8':'#ffd86a'});break;
   case 2:if(e.moving&&R()<.5)addP(s,{k:'rb',x:e.x+(R()-.5)*w*.4,y:e.y-h*(.25+R()*.4),t:0,l:.9,h:(time*160+R()*60)%360});else if(R()<.04)addP(s,{k:'st',x:rx(),y:ry(),t:0,l:.6,c:`hsl(${(time*120)%360|0},100%,75%)`,r:1.2*m*.5});break;
   case 3:if(R()<.18)addP(s,{k:'wisp',x:e.x+(R()-.5)*w*.8,y:e.y-1-R()*4,vx:(R()-.5)*6,vy:-(4+R()*6),t:0,l:1.6+R()*.8,r:(3+R()*4)*m*.5});break;
   case 4:if(R()<.55)addP(s,{k:'emb',x:rx(),y:e.y-h*(.3+R()*.6),vx:(R()-.5)*10,vy:-(28+R()*30),t:0,l:.6+R()*.5});if(R()<.08)addP(s,{k:'smk',x:e.x+(R()-.5)*w*.5,y:e.y-h-4,vy:-14,t:0,l:1.4,r:3*m*.5});break;
   case 5:if(R()<.07)addP(s,{k:'fl',x:e.x+(R()-.5)*w*1.3,y:e.y-h-6-R()*10,vx:(R()-.5)*5,vy:9+R()*7,t:0,l:2.2,rot:R()*6,r:(1.6+R()*1.2)*m*.5});if(R()<.05)addP(s,{k:'st',x:rx(),y:ry(),t:0,l:.5,c:'#e8fbff',r:1.1*m*.5});if(R()<.06)addP(s,{k:'mist',x:e.x+(R()-.5)*w,y:e.y-2,vx:(R()-.5)*8,vy:-2,t:0,l:1.6,r:(4+R()*3)*m*.5});break;
   case 6:if(R()<.04)addP(s,{k:'spk',x:rx(),y:ry(),vx:(R()-.5)*60,vy:-20-R()*40,t:0,l:.35});break;
   case 7:if(R()<.06)addP(s,{k:'st',x:e.x+(R()-.5)*w*1.5,y:e.y-R()*h*1.3,t:0,l:1.1,c:['#ffffff','#d8c0ff','#a8e4ff','#ffc8f4'][R()*4|0],r:1.2*m*.5});break;
   case 8:if(R()<.12)addP(s,{k:'dust',x:rx(),y:ry(),vx:(R()-.5)*4,vy:8+R()*10,t:0,l:1+R()*.6});if(R()<.035)addP(s,{k:'st',x:rx(),y:ry(),t:0,l:.55,c:'#fff2b0',r:1.6*m*.5});break;
   case 9:if(R()<.3)addP(s,{k:'shd',x:e.x+(R()-.5)*w*.9,y:e.y-2-R()*h*.6,vx:(R()-.5)*5,vy:-(8+R()*10),t:0,l:1.3+R()*.6,r:(2.5+R()*3)*m*.5});break}
 }catch(_){}};
function drawParts(g,s,t){const dt=step(s,t);g.save();
 s.P=s.P.filter(p=>(p.t+=dt)<p.l);
 for(const p of s.P){const q=p.t/p.l,a=q<.15?q/.15:1-(q-.15)/.85;p.x+=(p.vx||0)*dt;p.y+=(p.vy||0)*dt;
  switch(p.k){
   case'st':{const r=p.r*(.4+1.2*Math.sin(Math.PI*q));star4(g,p.x,p.y,r,p.c,.95*Math.sin(Math.PI*q));break}
   case'mote':{g.globalCompositeOperation='lighter';const r=1.4+Math.sin(q*TAU*2)*.4;const gr=g.createRadialGradient(p.x,p.y,0,p.x,p.y,r*3);gr.addColorStop(0,`rgba(255,240,180,${.7*a})`);gr.addColorStop(1,'rgba(255,220,120,0)');g.fillStyle=gr;g.fillRect(p.x-r*3,p.y-r*3,r*6,r*6);g.fillStyle=p.c;g.globalAlpha=a;g.fillRect(p.x-1,p.y-1,2,2);g.globalAlpha=1;g.globalCompositeOperation='source-over';break}
   case'rb':{g.globalAlpha=.8*(1-q);g.fillStyle=`hsl(${p.h|0},100%,65%)`;const r=3*(1-q)+1;g.fillRect(p.x-r/2,p.y-r/2,r,r);g.globalAlpha=1;break}
   case'wisp':{p.r*=1+dt*.6;g.globalAlpha=.22*a;g.fillStyle='#dceeff';g.beginPath();g.ellipse(p.x+Math.sin(p.t*3)*2,p.y,p.r,p.r*.6,0,0,TAU);g.fill();g.globalAlpha=1;break}
   case'emb':{p.vx+=Math.sin(p.t*14+p.x)*40*dt;g.globalCompositeOperation='lighter';const c=q<.3?'#fff4b0':q<.6?'#ffb030':'#e84a1a';g.globalAlpha=1-q;g.fillStyle=c;const r=q<.5?2:1.5;g.fillRect(p.x-r/2,p.y-r/2,r,r);g.globalAlpha=(1-q)*.35;g.fillRect(p.x-r*1.5,p.y-r*1.5,r*3,r*3);g.globalAlpha=1;g.globalCompositeOperation='source-over';break}
   case'smk':{p.r*=1+dt*.9;g.globalAlpha=.16*a;g.fillStyle='#5a4a48';g.beginPath();g.arc(p.x+Math.sin(p.t*2)*3,p.y,p.r,0,TAU);g.fill();g.globalAlpha=1;break}
   case'fl':{p.rot+=dt*1.5;p.x+=Math.sin(p.t*2+p.rot)*6*dt;flake(g,p.x,p.y,p.r,.9*a,p.rot);break}
   case'mist':{p.r*=1+dt*.5;g.globalAlpha=.2*a;g.fillStyle='#dff6ff';g.beginPath();g.ellipse(p.x,p.y,p.r*1.6,p.r*.55,0,0,TAU);g.fill();g.globalAlpha=1;break}
   case'spk':{p.vy+=160*dt;g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,250,170,${1-q})`;g.lineWidth=1.5;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.03,p.y-p.vy*.03);g.stroke();g.globalCompositeOperation='source-over';break}
   case'dust':{g.globalAlpha=(1-q)*.9;g.fillStyle=(p.t*8|0)%2?'#ffe070':'#fff6c0';g.fillRect(p.x,p.y,1.5,1.5);g.globalAlpha=1;break}
   case'shd':{p.r*=1+dt*.7;p.vx+=Math.sin(p.t*3+p.y)*10*dt;g.globalAlpha=.32*a;g.fillStyle=q<.4?'#2a0f3e':'#140a1e';g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill();g.globalAlpha=.25*a;g.fillStyle='#6a2aa8';g.beginPath();g.arc(p.x-p.r*.3,p.y-p.r*.3,p.r*.45,0,TAU);g.fill();g.globalAlpha=1;break}}}
 g.restore()}

/* ---------- capas DETRÁS del cuerpo (fxGlow se llama antes de dibujar el animal) ---------- */
fxGlow=function(g,fx,t,ph){try{const s=ST.get(ph);if(!s||!s.e||!s.sp)return null;const e=s.e,sp=s.sp,m=s.m,bb=sp.bb,cxm=e.x+((bb.l+bb.r)/2-17)*m,top=e.y-(33-bb.t)*m,w=(bb.r-bb.l)*m,h=(33-bb.t)*m,cym=e.y-h*.5;
  g.save();
  if(fx===1){/* rayos de sol que giran despacio detrás */g.globalCompositeOperation='lighter';const R0=Math.max(w,h)*.75+8;
   const gr=g.createRadialGradient(cxm,cym,2,cxm,cym,R0);gr.addColorStop(0,'rgba(255,236,160,.2)');gr.addColorStop(1,'rgba(255,220,120,0)');g.fillStyle=gr;g.fillRect(cxm-R0,cym-R0,R0*2,R0*2);
   g.translate(cxm,cym);g.rotate(t*.25+ph);for(let k=0;k<10;k++){g.rotate(TAU/10);const L=R0*(.85+.2*Math.sin(t*2+k*1.7));const rg=g.createLinearGradient(0,0,L,0);rg.addColorStop(0,'rgba(255,240,170,.16)');rg.addColorStop(1,'rgba(255,230,140,0)');g.fillStyle=rg;g.beginPath();g.moveTo(0,-1.5);g.lineTo(L,-5);g.lineTo(L,5);g.lineTo(0,1.5);g.fill()}}
  else if(fx===3){/* ecos fantasma que siguen al animal */const o=mk(sp);for(const[k,al]of[[5,.16],[10,.08]]){const hh=s.hist[k];if(!hh)continue;const dx=hh[0]-e.x,dy=hh[1]-e.y;if(Math.hypot(dx,dy)<1)continue;paintMask(g,o.sil,e.x-17*m+dx,e.y-33*m+dy,m,(q,w,h)=>{const gr=q.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(191,226,255,1)');gr.addColorStop(.6,'rgba(191,226,255,.6)');gr.addColorStop(1,'rgba(191,226,255,0)');q.fillStyle=gr;q.fillRect(0,0,w,h)},al*.8)}}
  else if(fx===4){/* brasa: resplandor cálido en el piso */const gr=g.createRadialGradient(cxm,e.y-2,1,cxm,e.y-2,w*.8+6);gr.addColorStop(0,`rgba(255,120,30,${.28+.1*Math.sin(t*9+ph)})`);gr.addColorStop(1,'rgba(255,80,20,0)');g.fillStyle=gr;g.beginPath();g.ellipse(cxm,e.y-2,w*.8+6,(w*.8+6)*.32,0,0,TAU);g.fill()}
  else if(fx===5){/* escarcha en el piso */g.fillStyle='rgba(225,245,255,.35)';g.beginPath();g.ellipse(cxm,e.y-1,w*.55+4,(w*.55+4)*.28,0,0,TAU);g.fill();for(let k=0;k<6;k++){const a=k/6*TAU+ph,r=w*.45+3;star4(g,cxm+Math.cos(a)*r,e.y-1+Math.sin(a)*r*.28,1.6,'#ffffff',.5+.4*Math.sin(t*3+k))}}
  else if(fx===7){/* nebulosa detrás */g.globalCompositeOperation='lighter';const R0=Math.max(w,h)*.7+6,hu=265+35*Math.sin(t*.7+ph);const gr=g.createRadialGradient(cxm,cym,2,cxm,cym,R0);gr.addColorStop(0,`hsla(${hu},90%,60%,.22)`);gr.addColorStop(.6,`hsla(${hu+50},90%,55%,.12)`);gr.addColorStop(1,'hsla(200,90%,50%,0)');g.fillStyle=gr;g.beginPath();g.ellipse(cxm,cym,R0,R0*.75,Math.sin(t*.4)*.3,0,TAU);g.fill()}
  else if(fx===8){/* brillo dorado suave */g.globalCompositeOperation='lighter';const R0=Math.max(w,h)*.6+6;const gr=g.createRadialGradient(cxm,cym,2,cxm,cym,R0);gr.addColorStop(0,`rgba(255,214,90,${.18+.08*Math.sin(t*2.4+ph)})`);gr.addColorStop(1,'rgba(255,200,60,0)');g.fillStyle=gr;g.fillRect(cxm-R0,cym-R0,R0*2,R0*2)}
  else if(fx===9){/* charco de sombra y ecos oscuros */const gr=g.createRadialGradient(cxm,e.y-1,1,cxm,e.y-1,w*.75+8);gr.addColorStop(0,'rgba(30,8,50,.55)');gr.addColorStop(1,'rgba(30,8,50,0)');g.fillStyle=gr;g.beginPath();g.ellipse(cxm,e.y-1,w*.75+8,(w*.75+8)*.3,0,0,TAU);g.fill();
   const o=mk(sp),hh=s.hist[7];if(hh&&Math.hypot(hh[0]-e.x,hh[1]-e.y)>1)paintMask(g,o.sil,hh[0]-17*m,hh[1]-33*m,m,'#2a0f3e',.22)}
  else if(fx===6){/* chispazo al piso de vez en cuando */const q=(t*.7+ph)%3;if(q<.12){g.globalCompositeOperation='lighter';g.fillStyle=`rgba(160,200,255,${.35*(1-q/.12)})`;g.beginPath();g.ellipse(cxm,e.y-1,w*.7+8,(w*.7+8)*.3,0,0,TAU);g.fill()}}
  g.restore()}catch(_){try{g.restore()}catch(__){}}return null};

/* ---------- capas DELANTE del cuerpo ---------- */
fxAnim=function(g,sp,fx,X0,Y0,m,t,ph){try{const o=mk(sp),s=st(ph),bb=sp.bb,W=34*m;
 const cxm=X0+(bb.l+bb.r+1)/2*m,cym=Y0+(bb.t+33)/2*m,bw=(bb.r-bb.l+1)*m,bh=(33-bb.t)*m;
 g.save();g.imageSmoothingEnabled=false;
 switch(fx){
 case 0:{/* Brillante: contorno de colores pastel que se va pasando y un reflejo que cruza */
  const hu=(t*70+ph*40)%360;rim(g,o,X0,Y0,m,(q,w,h)=>{const gr=q.createLinearGradient(0,0,w,h);gr.addColorStop(0,`hsl(${hu},100%,82%)`);gr.addColorStop(.5,`hsl(${(hu+120)%360},100%,82%)`);gr.addColorStop(1,`hsl(${(hu+240)%360},100%,82%)`);q.fillStyle=gr;q.fillRect(0,0,w,h)},.75,2);
  sweep(g,o,X0,Y0,m,t*.45+ph*.1,'rgba(255,255,255,.75)',.55,.22);break}
 case 1:{/* Radiante: borde de luz cálida que late */const p=.5+.5*Math.sin(t*3+ph);rim(g,o,X0,Y0,m,'#ffe9a0',.45+.25*p,1);paintMask(g,o.sil,X0,Y0,m,(q,w,h)=>{const gr=q.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,246,200,.55)');gr.addColorStop(.6,'rgba(255,220,120,0)');q.fillStyle=gr;q.fillRect(0,0,w,h)},.3+.12*p,'lighter');break}
 case 2:{/* Psicodélico: ondas de colores que recorren el cuerpo y contorno arcoíris */
  const sh=(t*60+ph*30)%360;paintMask(g,o.sil,X0,Y0,m,(q,w,h)=>{const off=(t*.6)%1;const gr=q.createLinearGradient(-w+off*2*w,0,off*2*w,h);for(let k=0;k<=6;k++)gr.addColorStop(k/6,`hsl(${(sh+k*60)%360},100%,60%)`);q.fillStyle=gr;q.fillRect(0,0,w,h)},.2,'source-over');
  rim(g,o,X0,Y0,m,`hsl(${(sh+180)%360},100%,70%)`,.6,1);break}
 case 3:{/* Fantasma: el cuerpo ya viene translúcido y con su dibujo; acá solo un brillo frío que respira y un reflejo que sube */
  const fl=.5+.5*Math.sin(t*2.2+ph)+(Math.random()<.02?.35:0);
  rim(g,o,X0,Y0,m,'#9fd8ff',.3+.14*fl,1.5,'source-over');rim(g,o,X0,Y0,m,'#e6f7ff',.25+.15*fl,1,'lighter');
  paintMask(g,o.sil,X0,Y0,m,(q,w,h)=>{const yy=h*(1.1-((t*.35+ph*.2)%1.4));const gr=q.createLinearGradient(0,yy-h*.18,0,yy+h*.18);gr.addColorStop(0,'rgba(200,235,255,0)');gr.addColorStop(.5,'rgba(220,245,255,.9)');gr.addColorStop(1,'rgba(200,235,255,0)');q.fillStyle=gr;q.fillRect(0,0,w,h);q.globalCompositeOperation='destination-in';const fd=q.createLinearGradient(0,0,0,h);fd.addColorStop(0,'rgba(0,0,0,1)');fd.addColorStop(.7,'rgba(0,0,0,.5)');fd.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=fd;q.fillRect(0,0,w,h)},.22,'lighter');break}
 case 4:{/* Ígneo: llamas que nacen del lomo, brasas y borde naranja */
  rim(g,o,X0,Y0,m,`rgb(255,${120+((Math.random()*50)|0)},40)`,.7,2);
  fire(g,s,o,sp,X0,Y0,m,t,ph);
  g.globalCompositeOperation='source-over';
  paintMask(g,o.sil,X0,Y0,m,(q,w,h)=>{const gr=q.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,200,80,.5)');gr.addColorStop(.5,'rgba(255,120,30,0)');q.fillStyle=gr;q.fillRect(0,0,w,h)},.16+.1*Math.sin(t*11+ph),'lighter');break}
 case 5:{/* Escarcha: borde helado, cristales en el lomo y brillos */
  rim(g,o,X0,Y0,m,'#bff0ff',.7,2);
  paintMask(g,o.sil,X0,Y0,m,(q,w,h)=>{const gr=q.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(230,250,255,.9)');gr.addColorStop(.45,'rgba(180,230,255,0)');q.fillStyle=gr;q.fillRect(0,0,w,h)},.22,'source-over');
  const T=o.top;for(let i=1;i<T.length;i+=4){const[u,v]=T[i];if(H(u,v+7)<.35)continue;const x=px(X0,m,u),y=py(Y0,m,v),L=(1.8+H(u,v)*2.6)*m*.6,a=-Math.PI/2+(H(v,u)-.5)*.9;
   g.fillStyle='rgba(235,252,255,.95)';g.beginPath();g.moveTo(x-m*.45,y+m*.2);g.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L);g.lineTo(x+m*.45,y+m*.2);g.fill();g.fillStyle='rgba(150,215,255,.8)';g.fillRect(x-m*.2,y-L*.3,Math.max(1,m*.3),L*.3)}
  sweep(g,o,X0,Y0,m,t*.3+ph*.1,'rgba(240,252,255,.9)',.45,.14);break}
 case 6:{/* Eléctrico: rayos que saltan sobre el cuerpo y borde que chisporrotea */
  const fl=Math.random();rim(g,o,X0,Y0,m,fl<.5?'#9ac8ff':'#fff48a',.45+fl*.45,2);
  if(t-s.nz>.09){s.nz=t;const E=o.edge;if(E.length>4){s.arcs=s.arcs.filter(a=>t-a.t<.16);const n=Math.random()<.6?1:2;for(let k=0;k<n;k++){const a=E[Math.random()*E.length|0],b=E[Math.random()*E.length|0];if(!a||!b)continue;const pts=[[a[0],a[1]]],seg=5;for(let j=1;j<seg;j++){const f=j/seg;pts.push([a[0]+(b[0]-a[0])*f+(Math.random()-.5)*5,a[1]+(b[1]-a[1])*f+(Math.random()-.5)*5])}pts.push([b[0],b[1]]);s.arcs.push({pts,t})}}}
  g.globalCompositeOperation='lighter';for(const A of s.arcs){const q=(t-A.t)/.16;if(q>1)continue;g.beginPath();A.pts.forEach(([u,v],j)=>j?g.lineTo(px(X0,m,u),py(Y0,m,v)):g.moveTo(px(X0,m,u),py(Y0,m,v)));g.strokeStyle=`rgba(120,170,255,${.55*(1-q)})`;g.lineWidth=Math.max(2,m*1.2);g.stroke();g.strokeStyle=`rgba(255,255,230,${1-q})`;g.lineWidth=Math.max(1,m*.45);g.stroke()}
  g.globalCompositeOperation='source-over';break}
 case 7:{/* Galáctico: el cuerpo es un cielo con estrellas, nebulosa y planetitas que orbitan */
  paintMask(g,o.sil,X0,Y0,m,(q,w,h)=>{const hu=265+35*Math.sin(t*.7+ph);const gr=q.createLinearGradient(0,0,w,h);gr.addColorStop(0,`hsl(${hu},70%,22%)`);gr.addColorStop(.5,`hsl(${hu+40},70%,30%)`);gr.addColorStop(1,`hsl(${hu-40},70%,24%)`);q.fillStyle=gr;q.fillRect(0,0,w,h);
   const k=w/34;for(let i=0;i<26;i++){const sx=((H(i,3)*34+t*.8*(.3+H(i,5)))%34)*k,sy=H(i,7)*34*k,tw=.5+.5*Math.sin(t*(2+H(i,9)*4)+i);q.fillStyle=`rgba(255,255,255,${.35+.65*tw})`;q.fillRect(sx,sy,Math.max(1,k*(H(i,11)<.2?1.4:.8)),Math.max(1,k*(H(i,11)<.2?1.4:.8)))}},.2,'source-over');
  rim(g,o,X0,Y0,m,`hsl(${280+40*Math.sin(t+ph)|0},100%,78%)`,.8,2);
  const rx=bw*.62+5*m*.5,ry=rx*.34,cols=['#ffd84a','#8ad8ff','#ff9af0'];g.globalCompositeOperation='lighter';
  for(let k=0;k<3;k++){const a=t*(1.1+k*.35)+k*2.1+ph,x=cxm+Math.cos(a)*rx*(1-k*.15),y=cym+Math.sin(a)*ry*(1-k*.15)-k*m;for(let j=1;j<6;j++){const b=a-j*.1;g.fillStyle=`rgba(255,255,255,${.22-j*.035})`;g.fillRect(cxm+Math.cos(b)*rx*(1-k*.15)-m*.4,cym+Math.sin(b)*ry*(1-k*.15)-k*m-m*.4,m*.8,m*.8)}
   g.globalAlpha=Math.sin(a)<0?.4:1;g.fillStyle=cols[k];g.beginPath();g.arc(x,y,m*.9,0,TAU);g.fill();g.globalAlpha=1}
  g.globalCompositeOperation='source-over';break}
 case 8:{/* Midas: borde de oro y un reflejo dorado que recorre el cuerpo */
  rim(g,o,X0,Y0,m,'#ffe070',.6,2);
  paintMask(g,o.sil,X0,Y0,m,(q,w,h)=>{const gr=q.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,240,170,.45)');gr.addColorStop(1,'rgba(200,140,20,.0)');q.fillStyle=gr;q.fillRect(0,0,w,h)},.3,'lighter');
  sweep(g,o,X0,Y0,m,t*.5+ph*.1,'rgba(255,250,210,.95)',.7,.18);break}
 case 9:{/* Sombra: cuerpo oscurecido, borde violeta que late y ojos que brillan de noche */
  const p=.5+.5*Math.sin(t*2.4+ph);paintMask(g,o.sil,X0,Y0,m,(q,w,h)=>{const gr=q.createLinearGradient(0,h,0,0);gr.addColorStop(0,'rgba(20,6,34,.85)');gr.addColorStop(1,'rgba(60,20,100,.35)');q.fillStyle=gr;q.fillRect(0,0,w,h)},.14,'source-over');
  rim(g,o,X0,Y0,m,'#8a3ad8',.55+.35*p,2);break}}
 drawParts(g,s,t);
 g.restore()}catch(err){try{g.restore()}catch(_){}}};


/* ===== fuego pixelado (Ígneo): simulación de calor punto por punto que nace en todo el lomo, sube, se enfría y titila =====
   cada celda mide lo mismo que un punto del dibujo, así el fuego tiene el mismo pixel art que el animal */
const FPAL=[[.07,0,0,0,0],[.17,70,10,6,150],[.3,150,26,10,215],[.45,215,62,16,255],[.6,245,122,30,255],[.75,255,178,58,255],[.9,255,226,120,255],[9,255,248,214,255]];
function fire(g,s,o,sp,X0,Y0,m,t,ph){const R=Math.max(2,Math.min(3,Math.round(sp.width/34/1.4))),UP=15,GW=34*R,GH=(34+UP)*R;
 let F=s.fire;if(!F||F.GW!==GW||F.sp!==sp){const cv=document.createElement('canvas');cv.width=GW;cv.height=GH;const cx2=cv.getContext('2d');F=s.fire={GW,GH,R,sp,heat:new Float32Array(GW*GH),cv,cx2,img:cx2.createImageData(GW,GH),acc:0,lt:t,vx:0,seed:(ph*997)|0}}
 const dt=Math.max(0,Math.min(.2,t-F.lt));F.lt=t;F.acc+=dt;
 /* viento: las llamas se corren para atrás cuando camina, y se mecen un poco */
 const hs=s.hist;if(hs&&hs[2]){const vx=(hs[0][0]-hs[2][0]);F.vx+=(vx-F.vx)*.3}
 const T=o.top,NT=T.length,H=F.heat,rnd=()=>{F.seed=(F.seed*1664525+1013904223)|0;return((F.seed>>>8)&65535)/65536};
 let steps=0;while(F.acc>1/30&&steps<3){F.acc-=1/30;steps++;
  const bias=Math.max(-.8,Math.min(.8,-F.vx*.22+.16*Math.sin(t*1.7+ph)));
  /* sube y se enfría: cada celda toma el calor de la de abajo, corrida un poco al costado */
  const dec=.25/R;
  for(let y=0;y<GH-1;y++){const row=y*GW,below=(y+1)*GW;for(let x=0;x<GW;x++){const src=H[below+x];if(src<=0){continue}const r=rnd();const nx=Math.min(GW-1,Math.max(0,x+Math.round(r*2-1+bias*.6)));H[row+nx]=Math.max(0,src-r*dec*(1.6-src*.6))}}
  /* nace en el lomo: más alto en el centro, con huecos que se mueven (lenguas separadas) */
  for(let i=0;i<NT;i++){const[u,v]=T[i];const env=Math.pow(Math.sin(Math.PI*(i+.5)/NT),.95);const gap=.5+.5*Math.sin(t*5.3+u*.9+ph)*Math.sin(t*2.1+u*.37);
   for(let rx=0;rx<R;rx++){const x=u*R+rx;for(let ry=0;ry<=R;ry++){const y=(v+UP)*R+ry;if(y<0||y>=GH)continue;const hv=(.32+.68*env)*(.55+.45*gap)*(.8+.2*rnd());const k=y*GW+x;if(hv>H[k])H[k]=hv}}}
  /* el fuego no se queda dentro del cuerpo: se apaga por debajo del lomo */
  for(let i=0;i<NT;i++){const[u,v]=T[i];for(let rx=0;rx<R;rx++){const x=u*R+rx;for(let y=(v+UP+1)*R+1;y<GH;y++)H[y*GW+x]=0}}}
 /* pinta: cada nivel de calor es un color de la paleta (sin difuminar) */
 const D=F.img.data;for(let i=0,j=0;i<H.length;i++,j+=4){const h=H[i];let p=0;while(h>=FPAL[p+1][0])p++;const c=FPAL[p];D[j]=c[1];D[j+1]=c[2];D[j+2]=c[3];D[j+3]=c[4]}
 F.cx2.putImageData(F.img,0,0);
 g.save();g.imageSmoothingEnabled=false;
 /* resplandor suave detrás de las llamas */g.globalCompositeOperation='lighter';g.globalAlpha=.22;g.drawImage(F.cv,X0-m*.5,Y0-UP*m-m*.5,34*m+m,(34+UP)*m+m);
 g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(F.cv,X0,Y0-UP*m,34*m,(34+UP)*m);g.restore()}
/* reflejo diagonal que cruza el cuerpo cada tanto (enmascarado a la silueta) */
function sweep(g,o,X0,Y0,m,ph,col,alpha,width){const c=ph%1.6;if(c>1)return;paintMask(g,o.sil,X0,Y0,m,(q,w,h)=>{const x=-w*.6+c*w*2.2;const gr=q.createLinearGradient(x-w*width,0,x+w*width,h*.35);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,col);gr.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=gr;q.fillRect(0,0,w,h)},alpha,'lighter')}

/* limpieza de estados de animales que ya no están */
setInterval(()=>{try{for(const[k,s]of ST)if(time-(s.seen||0)>5)ST.delete(k)}catch(_){}},4000);
window.FX2=1;
}catch(e){console.warn('fx2',e)}})();
