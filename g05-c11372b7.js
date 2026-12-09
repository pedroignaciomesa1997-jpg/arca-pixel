/* esqueleto 2D por partes para cuadrupedos */
/* esqueleto 2D por partes para cuadrupedos — v2
   patas en 2 segmentos (muslo + pierna) con rodilla, marcha de 4 tiempos,
   cola con onda (segundo orden), cabeza que acompaña, respiracion en idle */
function QPREP(s,cf){if(cf._q)return cf._q;const w=s.w,h=s.h,ly=cf.ly,pm=cf.pm||'';const legH=h-ly;const A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&s.p[(y*w+x)*4+3]>0;
 const lum=(x,y)=>{const i=(y*w+x)*4;return s.p[i]*.3+s.p[i+1]*.59+s.p[i+2]*.11};
 const lab=(x,y)=>{if(pm){const q=pm[y*w+x];if(q&&q!=='.')return q}
  const inR=(x,r)=>x>=r[0]&&x<r[1];if(y>=ly-3&&inR(x,cf.front))return'F';if(y>=ly-3&&inR(x,cf.back))return'B';
  if(cf.head&&x>=cf.head.x0&&y<cf.head.y1)return'H';if(cf.tail&&x<cf.tail.x1)return'T';return'C'};
 const L=new Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let q=A(x,y)?lab(x,y):'.';if('FfBb'.indexOf(q)>=0)q='C';L[y*w+x]=q}
 let gy=0;for(let y=h-1;y>=0&&!gy;y--)for(let x=0;x<w;x++)if(A(x,y)){gy=y;break}
 const isT=(x,y)=>pm&&pm[y*w+x]==='T';
 const runs=(y,a,b)=>{const r=[];for(let x=Math.max(0,a);x<=Math.min(w-1,b);x++)if(A(x,y)&&!isT(x,y)){if(r.length&&r[r.length-1][1]===x-1)r[r.length-1][1]=x;else r.push([x,x])}return r};
 const legs={};const ytop=ly-2;
 const track=(grp,rng)=>{const a0=rng[0]-4,b0=rng[1]+4;
  // pies: segmentos en la banda del suelo que suben de forma continua (no puntas de cola)
  let feet=[];for(let y=gy;y>=gy-3&&!feet.length;y--){feet=runs(y,a0,b0).filter(r=>{const c=(r[0]+r[1])>>1;if(c<rng[0]-2||c>rng[1]+1)return false;let n=0,t=0;for(let yy=ly+2;yy<gy;yy++){t++;let hit=false;for(let d=-3;d<=3;d++)if(A(c+d,yy)){hit=true;break}if(hit)n++}return t&&n/t>.7})}
  if(!feet.length){const kk=[grp,grp.toLowerCase()];for(let y=ly-3;y<h;y++)for(let x=0;x<w;x++){const q=pm?pm[y*w+x]:'';if(kk.indexOf(q)>=0)L[y*w+x]=q}
   for(const k of kk){let sx=0,n=0,sxk=0,nk=0,ymax=0;const kneeY=Math.round(ly+legH*.5);for(let y=ytop;y<h;y++)for(let x=0;x<w;x++)if(L[y*w+x]===k){if(y<=ytop+2){sx+=x;n++}if(Math.abs(y-kneeY)<=1){sxk+=x;nk++}if(y>ymax)ymax=y}if(n||nk)legs[k]={hx:n?sx/n:sxk/nk,hy:ytop,kx:nk?sxk/nk:(n?sx/n:0),ky:kneeY,foot:ymax}}
   return}
  // si hay un solo pie, buscar dos piernas mas arriba (hasta la rodilla)
  let starts=feet.map(r=>({y:gy,a:r[0],b:r[1]}));
  if(starts.length===1){for(let y=gy-1;y>ly+legH*.4;y--){const rr=runs(y,starts[0].a-6,starts[0].b+6);if(rr.length>=2){starts=rr.slice(0,2).map(r=>({y,a:r[0],b:r[1]}));break}}}
  starts=starts.slice(-2);
  const T=starts.map(st=>({a:st.a,b:st.b,y0:st.y,px:[],wmax:Math.max(3,st.b-st.a+1)}));
  // pixeles bajo el punto de inicio (si empezamos arriba del suelo) se asignan por cercania
  for(let y=gy;y>=ytop;y--){const rr=runs(y,a0-6,b0+6);
   const sp=T.map(t=>{if(y>t.y0)return null;const ov=rr.filter(r=>r[1]>=t.a-1&&r[0]<=t.b+1);if(!ov.length)return null;
     let a=Math.min(...ov.map(r=>r[0])),b=Math.max(...ov.map(r=>r[1]));const lim=Math.round(t.wmax*1.5)+2;const c=(t.a+t.b)/2;
     a=Math.max(a,Math.round(c-lim/2),t.a-1);b=Math.min(b,Math.round(c+lim/2),t.b+1);return[a,b]});
   if(sp.length===2&&sp[0]&&sp[1]&&sp[0][1]>=sp[1][0]-0&&sp[1][1]>=sp[0][0]){ // se tocan: partir
     const c0=(T[0].a+T[0].b)/2,c1=(T[1].a+T[1].b)/2;const m=Math.round((c0+c1)/2);
     if(c0<c1){sp[0][1]=Math.min(sp[0][1],m);sp[1][0]=Math.max(sp[1][0],m+1)}else{sp[1][1]=Math.min(sp[1][1],m);sp[0][0]=Math.max(sp[0][0],m+1)}}
   sp.forEach((p,k)=>{if(!p||p[0]>p[1])return;const t=T[k];t.a=p[0];t.b=p[1];t.wmax=Math.max(t.wmax,Math.min(p[1]-p[0]+1,t.wmax+1));for(let x=p[0];x<=p[1];x++)if(A(x,y))t.px.push([x,y])})}
  // completar debajo del arranque (pie compartido) por cercania de columna
  if(starts[0].y<gy){for(let y=gy;y>starts[0].y;y--)for(const r of runs(y,a0-6,b0+6))for(let x=r[0];x<=r[1];x++){let bi=0,bd=1e9;T.forEach((t,k)=>{const d=Math.abs(x-(t.px.length?t.px[0][0]:x));if(d<bd){bd=d;bi=k}});T[bi].px.push([x,y])}}
  // cerca = la mas clara; lejos = la mas oscura
  const ml=T.map(t=>t.px.reduce((s,[x,y])=>s+lum(x,y),0)/Math.max(1,t.px.length));
  let order=[0,1];if(T.length===2&&ml[0]<ml[1])order=[1,0];
  const keys=[grp,grp.toLowerCase()];
  order.slice(0,T.length).forEach((ti,n)=>{const t=T[ti],k=keys[n];for(const [x,y] of t.px)L[y*w+x]=k});
  for(const k of keys){let sx=0,n=0,sxk=0,nk=0,ymax=0;const kneeY=Math.round(ly+legH*.5);
   for(let y=ytop;y<h;y++)for(let x=0;x<w;x++)if(L[y*w+x]===k){if(y<=ytop+2){sx+=x;n++}if(Math.abs(y-kneeY)<=1){sxk+=x;nk++}if(y>ymax)ymax=y}
   if(!n&&!nk)continue;const hx=n?sx/n:sxk/nk,kx=nk?sxk/nk:hx;legs[k]={hx,hy:ytop,kx,ky:kneeY,foot:ymax}}};
 track('F',cf.front);track('B',cf.back);
 // huerfanos bajo la panza: asignar a la pata mas cercana de la misma fila (o a la cola)
 let legL=w;for(let i=0;i<w*h;i++)if((L[i]==='B'||L[i]==='b')&&(i%w)<legL)legL=i%w;
 if(cf.tail){let ch=true;while(ch){ch=false;for(let y=ly+3;y<h;y++)for(let x=0;x<legL-1;x++){if(L[y*w+x]!=='C')continue;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<w&&yy<h&&L[yy*w+xx]==='T'){L[y*w+x]='T';ch=true;break}}}}}
 for(let y=ly+3;y<h;y++)for(let x=0;x<w;x++){if(L[y*w+x]!=='C')continue;let best=null,bd=6;
  for(let dx=1;dx<12&&!best;dx++)for(const xx of [x-dx,x+dx]){if(xx<0||xx>=w)continue;const q=L[y*w+xx];if('FfBb'.indexOf(q)>=0){best=q;bd=dx;break}}
  if(best)L[y*w+x]=best;else if(cf.tail&&x<((legs.B||legs.b||{hx:0}).hx))L[y*w+x]='T';else L[y*w+x]='.'}

 // cada pata: quedarse solo con su componente conexa mas grande (fuera polvo/pixeles sueltos)
 for(const k of ['F','f','B','b']){const seen=new Uint8Array(w*h);let best=null;
  for(let i=0;i<w*h;i++){if(L[i]!==k||seen[i])continue;const comp=[i];seen[i]=1;for(let q=0;q<comp.length;q++){const p=comp[q],x=p%w,y=(p/w)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=w||yy>=h)continue;const j=yy*w+xx;if(!seen[j]&&L[j]===k){seen[j]=1;comp.push(j)}}}
   if(!best||comp.length>best.length){if(best)for(const p of best)L[p]=p/w<ly+3?'C':'?';best=comp}else for(const p of comp)L[p]=p/w<ly+3?'C':'?'}}
 { let ch=true;while(ch){ch=false;for(let i=0;i<w*h;i++){if(L[i]!=='?')continue;const x=i%w,y=(i/w)|0;const cnt={};for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=w||yy>=h)continue;const q=L[yy*w+xx];if('FfBbT'.indexOf(q)>=0)cnt[q]=(cnt[q]||0)+1}let bq=null;for(const q in cnt)if(!bq||cnt[q]>cnt[bq])bq=q;if(bq){L[i]=bq;ch=true}}}
  for(let i=0;i<w*h;i++)if(L[i]==='?')L[i]='.'}
 // pata lejana incompleta (no llega al cuerpo o al suelo, o es un fragmento): se une a la cercana y se usa la lejana sintetica
 for(const [U,l] of [['F','f'],['B','b']]){if(!legs[U]||!legs[l])continue;const st={};
  for(const k of [U,l]){let n=0,t=1e9,b=0;for(let i=0;i<w*h;i++)if(L[i]===k){n++;const y=(i/w)|0;if(y<t)t=y;if(y>b)b=y}st[k]={n,t,b}}
  const pb=Math.max(st[U].b,st[l].b);const bad=k=>{const o=st[k===U?l:U].n;return (st[k].t>ly+legH*.35&&st[k].n<.6*o)||st[k].b<pb-3||st[k].n<.3*o};
  if(bad(U)||bad(l)){const drop=(bad(U)&&!bad(l))?U:l,keep=drop===U?l:U;
   for(let i=0;i<w*h;i++){if(L[i]===drop)L[i]=((i/w)|0)<ly+3?'C':'.';else if(L[i]===keep)L[i]=U}
   if(keep!==U)legs[U]=legs[l];delete legs[l]}}
 // par de patas fundido en una sola mancha ancha: partir por columna (la mitad mas oscura = lejana)
 const wid=k=>{const yk=Math.round(ly+legH*.8);let a=1e9,b=-1;for(let y=yk-1;y<=yk+1;y++)for(let x=0;x<w;x++)if(L[y*w+x]===k){if(x<a)a=x;if(x>b)b=x}return b<0?0:b-a+1};
 for(const [U,l,O] of [['F','f','B'],['B','b','F']]){if(!legs[U]||legs[l])continue;const wu=wid(U),wo=wid(O)||wid(O.toLowerCase());
  if(!(wu>=6&&wo&&wu>1.35*wo))continue;const P=[];for(let i=0;i<w*h;i++)if(L[i]===U){const y=(i/w)|0;if(y>=ly-1)P.push([i%w,y])}
  const xs=P.map(p=>p[0]);const x0=Math.min(...xs),x1=Math.max(...xs);let best=null;
  for(let sx=x0+2;sx<=x1-2;sx++){let a=0,na=0,b=0,nb=0,ya=0,yb=0;for(const [x,y] of P){if(x<sx){a+=lum(x,y);na++;if(y>ya)ya=y}else{b+=lum(x,y);nb++;if(y>yb)yb=y}}if(Math.abs(ya-yb)>3||na<8||nb<8||Math.min(na,nb)<.3*(na+nb))continue;const sc=Math.abs(a/na-b/nb)*Math.sqrt(Math.min(na,nb))-Math.abs(na-nb)*.15;if(!best||sc>best.sc)best={sx,sc,dl:Math.abs(a/na-b/nb),dark:a/na<b/nb?'L':'R'}}
  // primero: buscar el contorno oscuro que separa las dos patas (camino de minima luz fila por fila)
  const path={};let prev=null,pl=0,pn=0,al=0,an=0,rows=0,okr=0;
  for(let y=gy;y>=ly+2;y--){let ra=1e9,rb=-1;for(let x=0;x<w;x++)if(L[y*w+x]===U){if(x<ra)ra=x;if(x>rb)rb=x}if(rb<0)continue;rows++;
   for(let x=ra;x<=rb;x++)if(L[y*w+x]===U){al+=lum(x,y);an++}
   if(rb-ra+1<5)continue;let bx=-1,bv=1e9;for(let x=ra+2;x<=rb-2;x++){if(prev!=null&&Math.abs(x-prev)>1)continue;if(L[y*w+x]!==U)continue;const v=lum(x,y);if(v<bv){bv=v;bx=x}}
   if(bx<0)continue;path[y]=bx;prev=bx;pl+=bv;pn++;okr++}
  const vr=pn&&an?(pl/pn)/(al/an):1;
  
  if(U==='F'&&pn&&vr<.72&&okr>=rows*.5){const pv=y=>{if(path[y]!=null)return path[y];for(let d=1;d<h;d++){if(path[y+d]!=null)return path[y+d];if(path[y-d]!=null)return path[y-d]}return 0};
   let sa=0,na=0,sb=0,nb=0;for(const [x,y] of P){if(y<ly+2)continue;if(x<pv(y)){sa+=lum(x,y);na++}else if(x>pv(y)){sb+=lum(x,y);nb++}}
   if(na>=8&&nb>=8&&Math.min(na,nb)>=.33*(na+nb)){const darkL=sa/na<sb/nb;for(const [x,y] of P){if(y<ly+2)continue;const p=pv(y);const left=x<p||(x===p&&darkL);if(darkL===left)L[y*w+x]=l}
    legs[l]={hx:legs[U].hx,hy:legs[U].hy,kx:legs[U].kx,ky:legs[U].ky,foot:0};continue}}
  if(!best||best.dl<10)continue;for(const [x,y] of P){const left=x<best.sx;if((best.dark==='L')===left)L[y*w+x]=l}
  legs[l]={hx:legs[U].hx,hy:legs[U].hy,kx:legs[U].kx,ky:legs[U].ky,foot:0}}
 for(const k of ['F','f','B','b']){if(!legs[k])continue;let sx=0,n=0,sxk=0,nk=0,ymax=0;const g=legs[k];for(let y=ytop;y<h;y++)for(let x=0;x<w;x++)if(L[y*w+x]===k){if(y<=ytop+2){sx+=x;n++}if(Math.abs(y-g.ky)<=1){sxk+=x;nk++}if(y>ymax)ymax=y}if(n)g.hx=sx/n;if(nk)g.kx=sxk/nk;g.foot=ymax}
 let tlen=1;if(cf.tail){for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(L[y*w+x]==='T')tlen=Math.max(tlen,Math.hypot(x-cf.tail.px,y-cf.tail.py))}
 const bb={};for(let y=0;y<h;y++)for(let x=0;x<w;x++){const q=L[y*w+x];if(q==='.')continue;const b=bb[q]||(bb[q]=[x,y,x,y]);if(x<b[0])b[0]=x;if(y<b[1])b[1]=y;if(x>b[2])b[2]=x;if(y>b[3])b[3]=y}
 return cf._q={L,legs,legH,tlen,gy,bb}}

function QUADF(s,cf,mode,ph,NPH){let neckA=0;NPH=NPH||12;const w=s.w,h=s.h,P=s.p,PAD=14,W=w+PAD*2,H=h+PAD*2,out=new ImageData(W,H),O=out.data;
 // dibujos extra (caparazon cerrado al dormir, segundo cuadro de brazada, sentado en reposo)
 const XIMG=(X,fn)=>{if(!X._p){const b=atob(X.d);X._p=new Uint8ClampedArray(b.length);for(let i=0;i<b.length;i++)X._p[i]=b.charCodeAt(i)}
  // el dibujo extra se apoya en el mismo piso y se centra sobre el sprite base, para que no flote ni salte de lugar
  const ET=Math.max(0,X.h-h-PAD+3),w2=X.w,h2=X.h,P2=X._p,W2=w+PAD*2,H2=h+PAD*2+ET,o2=new ImageData(W2,H2),D=o2.data,offx=Math.round((w-w2)/2),offy=h-h2+ET;o2._et=ET;
  for(let Y=0;Y<H2;Y++)for(let X2=0;X2<W2;X2++){const q=fn?fn(X2-PAD-offx,Y-PAD-offy,w2,h2):[X2-PAD-offx,Y-PAD-offy,1];if(!q)continue;const sx=Math.round(q[0]),sy=Math.round(q[1]);if(sx<0||sy<0||sx>=w2||sy>=h2)continue;
   const i=(sy*w2+sx)*4;if(!P2[i+3])continue;const j=(Y*W2+X2)*4,d=q[2]||1;D[j]=P2[i]*d;D[j+1]=P2[i+1]*d;D[j+2]=P2[i+2]*d;D[j+3]=P2[i+3]}return o2};
 if(mode==='gx'){const G=cf.yw||cf.hw||cf.st||cf.sc;if(G){const u=(ph%NPH)/NPH,br=Math.sin(2*Math.PI*u),sc=!!cf.sc&&!cf.yw&&!cf.hw&&!cf.st;
   // gesto en reposo: bostezo, aullido, pararse en dos patas o rascarse la oreja
   return XIMG(G,(x,y,w2,h2)=>[x+(sc&&y>h2*.45&&x<w2*.55?Math.round(br*1.5):0),y+(y<h2*.45?(cf.hw?-Math.abs(br)*.6:br*.4):0),1])}}
 if((mode==='sleep'||mode==='lie'||mode==='lieroar')&&cf.sl){const u=(ph%NPH)/NPH,br=Math.sin(2*Math.PI*u)*.5;const dm=mode==='sleep'?.88:1;return XIMG(cf.sl,(x,y,w2,h2)=>[x,y+(y<h2*.5?br:0),dm])}
 if((mode==='sleep'||mode==='lie')&&cf.sit&&!cf.sl){const u=(ph%NPH)/NPH,br=Math.sin(2*Math.PI*u)*.5;
  // primate dormido sentado: cabeza caida hacia el pecho y respiracion lenta
  return XIMG(cf.sit,(x,y,w2,h2)=>{const top=y<h2*.4;return [x+(top?1:0),y-(top?Math.max(1,h2*.06):0)+(y<h2*.75?br*(1-y/h2):0),.85]})}
 if(mode==='idle'&&cf.sit){const u=(ph%NPH)/NPH,q=ph%NPH;
  // sentado: respira, mira a los costados y cada tanto se rasca (sacudida corta de la parte de arriba)
  const br=Math.sin(2*Math.PI*u)*.6,look=(q>=4&&q<=6)?1:(q>=9&&q<=10)?-1:0,scr=(q===7||q===8)?(q===7?1:-1):0;
  return XIMG(cf.sit,(x,y,w2,h2)=>{const top=y<h2*.42;return [x-(top?look:0)-(y<h2*.7&&y>h2*.3?scr*.7:0),y+(y<h2*.75?br*(1-y/h2):0)]})}
 if(cf.gait==='paddle'&&mode==='sleep'){const u=(ph%NPH)/NPH;return XIMG({w,h,_p:P},(x,y)=>[x,y-Math.sin(2*Math.PI*u)*.6,.86])}
 if(window.SWIMCFG&&(cf.gait==='aq'||cf.gait==='fish'||(cf.gait==='paddle'&&window.TURTF)||(cf.gait==='seal'&&mode==='swim'))&&!(cf.gait==='aq'&&(cf.spout||cf.leap)&&mode==='idle'&&(ph%NPH)>=5)){const o=SWIMCFG(cf.gait,mode,s.id||'');if(o){const src=(cf.gait==='seal'&&cf.sw)?cf.sw:(s._src||(s._src={w,h,_p:P,d:''}));const u=(ph%NPH)/NPH;return XIMG(src,SWIMMAP(src,o,u))}}
 if(cf.fu&&cf.fd&&cf.fm&&(mode==='walk'||mode==='idle'||mode==='swim')&&cf.gait==='paddle'){
  // tortuga marina (dibujos HD): brazada lenta aletas arriba -> aletas abajo; el cuerpo sube al bajar las aletas
  const u=(ph%NPH)/NPH,sp=mode==='idle'?.5:1,q=Math.floor(u*2*sp)%2,F=q?cf.fd:cf.fu,bob=(q?-1:0)+Math.sin(2*Math.PI*u)*.4,sh=Math.min(PAD-2,cf.fb||0);
  return XIMG(F,(x,y)=>[x,y-sh-bob])}
 if(cf.f2&&(mode==='walk'||mode==='idle'||mode==='swim')&&cf.gait==='paddle'){
  // tortuga marina: alterna brazada arriba/abajo con un leve sube y baja del cuerpo
  const u=(ph%NPH)/NPH,sp=mode==='idle'?.5:1,k=Math.floor(u*4*sp)%2,bob=Math.sin(2*Math.PI*u)*1.2;
  return XIMG(k?cf.f2:{w:w,h:h,d:null,_p:P},(x,y)=>[x,y-bob])}
 if(cf.disp&&mode==='idle'&&(ph%NPH)>=6&&(ph%NPH)<=9){const u=(ph%NPH)/NPH,sw=Math.sin(2*Math.PI*u*2)*.8;
  // exhibicion (capucha de cobra, cascabel en alto, etc.): leve balanceo de la parte alta
  return XIMG(cf.disp,(x,y,w2,h2)=>[x-(y<h2*.6?sw*(1-y/(h2*.6)):0),y])}
 if(cf.gait==='biped'&&(mode==='walk'||(mode==='idle'&&!cf.sit))){
  // bipedo (gibon): pasitos con sube y baja, balanceo lateral y brazos que se mecen (parte alta)
  const u=(ph%NPH)/NPH,TAU=2*Math.PI,mv=mode==='walk'?1:.25,bob=Math.abs(Math.sin(TAU*u))*Math.max(1,h*.05)*mv,ang=Math.sin(TAU*u)*5*mv*Math.PI/180,ca=Math.cos(ang),sa=Math.sin(ang);
  return XIMG({w,h,_p:P},(x,y,w2,h2)=>{const cx=w2/2,cy=h2-1,dx=x-cx,dy=y+bob-cy;let sx=cx+ca*dx+sa*dy,sy=cy-sa*dx+ca*dy;if(y<h2*.35)sx+=Math.sin(TAU*u+1)*1.2*mv;return [sx,sy]})}
 if(cf.gait==='shuffle'&&mode==='walk'){
  // caminata sin esqueleto (para dibujos de patas finas): cuerpo que sube y baja, y la franja de las patas se desliza alternando adelante/atras
  const u=(ph%NPH)/NPH,TAU=2*Math.PI,bob=Math.abs(Math.sin(TAU*u))*Math.max(1,h*.05),y0=h*(cf.legy||.62);
  return XIMG({w,h,_p:P},(x,y,w2,h2)=>{let sx=x;if(y>y0){const f=(y-y0)/(h2-y0),half=x>w2*.55?1:-1;sx=x-half*Math.sin(TAU*u)*f*Math.max(1.5,w2*.05)}return [sx,y+(y<=y0?bob:bob*(1-(y-y0)/(h2-y0)))]})}
 if(cf.gait==='slither'&&mode!=='sleep'){
  // serpiente: una onda viaja de la cabeza a la cola; la cabeza se mantiene casi quieta y en reposo saca la lengua (leve cabeceo)
  const u=(ph%NPH)/NPH,TAU=2*Math.PI,mv=mode==='walk'?1:.35,A=Math.max(1,Math.min(h*.35,w*.035))*mv;
  return XIMG({w,h,_p:P},(x,y,w2,h2)=>{const t=1-x/w2,env=Math.min(1,t*3)*(.6+.4*t);const dx=mode==='walk'?Math.sin(TAU*u*2-t*TAU*1.6)*.6:0;
   return [x+dx,y-A*Math.sin(TAU*u-t*TAU*1.8)*env+(mode!=='walk'&&t<.18?Math.max(0,Math.sin(TAU*u*2))*.8:0)]})}
 if(cf.gait==='fish'){
  // pez: la cola barre de lado a lado (en vista lateral se ve como cola que se achica y se estira), aletas que vibran y leve sube-baja
  const u=(ph%NPH)/NPH,TAU=2*Math.PI,sp=mode==='walk'?2:1,k=Math.sin(TAU*u*sp),bob=Math.sin(TAU*u)*(mode==='sleep'?.3:.7);
  return XIMG({w,h,_p:P},(x,y,w2,h2)=>{const t=1-x/w2;let sx=x;const x0=.38*w2;if(x<x0){const sc=1-.22*(.5+.5*k);sx=x0-(x0-x)/sc;if(sx<0)return null}
   const fin=(y<h2*.25||y>h2*.75)&&t>.2&&t<.6?Math.sin(TAU*u*3+t*6)*.5:0;return [sx,y-bob+fin+(t>.7?k*.6*(t-.7)/.3:0),mode==='sleep'?.88:1]})}
 if(cf.gait==='upright'){
  // caballito de mar / dragon de mar: flota vertical, se mece y la aleta dorsal vibra
  const u=(ph%NPH)/NPH,TAU=2*Math.PI;return XIMG({w,h,_p:P},(x,y,w2,h2)=>[x+Math.sin(TAU*u+y/h2*2)*.6*(y/h2),y-Math.sin(TAU*u)*1.2])}
 if(cf.gait==='ray'&&cf.fu&&cf.fm&&cf.fd&&mode!=='sleep'){
  // raya con dibujos de aleteo (arriba / medio / abajo) y cuadros intermedios estirando el ala desde su base:
  // el ala sube, se aplana, baja por debajo de la panza y vuelve; el cuerpo sube un poco cuando el ala empuja hacia abajo
  const u=(ph%NPH)/NPH,f=Math.cos(2*Math.PI*u),L=cf.fhy||Math.round(cf.fm.h*.5),bob=-f*.7;
  if(f>.45){const s=.5+.5*(f-.45)/.55;return XIMG(cf.fu,(x,y)=>{y-=bob;if(y<L){const sy=L-(L-y)/s;return sy<0?null:[x,sy]}return [x,y]})}
  if(f<-.45){const s=.5+.5*(-f-.45)/.55;return XIMG(cf.fd,(x,y)=>{y-=bob;if(y>L){const sy=L+(y-L)/s;return [x,sy]}return [x,y]})}
  return XIMG(cf.fm,(x,y)=>[x,y-bob])}
 if(cf.gait==='ray'){
  // raya/manta: las aletas-ala (todo lo que esta por arriba del cuerpo) suben y bajan como un aleteo lento; el cuerpo ondula apenas
  const u=(ph%NPH)/NPH,TAU=2*Math.PI,sp=mode==='walk'?1:.5,k=Math.sin(TAU*u*(mode==='walk'?1.5:1)),y0=h*(cf.ry||.62);
  // aleteo real: el ala gira sobre su base, pasa por el horizonte y baja por delante del cuerpo
  const fr=mode==='sleep'?.0:(mode==='walk'?1:.55),f=mode==='sleep'?.85:(.12+.88*Math.cos(TAU*u*(mode==='walk'?1:.7)))*fr+(1-fr)*.8,bob=Math.sin(TAU*u)*.8*(f<0?-1:1),dm=mode==='sleep'?.88:1;
  const yp=y0-h*.1,A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&P[(y*w+x)*4+3]>0;
  return XIMG({w,h,_p:P},(x,y0b)=>{const y=y0b+bob;
   if(f>=0){if(y<yp){const sy=yp-(yp-y)/Math.max(.08,f);if(sy<0)return null;return [x,sy,dm]}return [x,y,dm]}
   // ala abajo: se dibuja reflejada debajo de la base, por delante del cuerpo y un poco mas oscura (panza del ala)
   if(y>=yp){const sy=Math.round(yp-(y-yp)/Math.max(.08,-f));if(sy>=0&&sy<yp&&A(x,sy))return [x,sy,dm*(y-yp<1.5?.55:.8)];return A(x,Math.round(y))?[x,y,dm]:null}
   return null})}
 if(cf.gait==='jelly'){
  // medusa: la campana se contrae (se angosta y se alarga), impulsa hacia arriba y los tentaculos ondulan con retraso
  const u=(ph%NPH)/NPH,TAU=2*Math.PI,c=Math.max(0,Math.sin(TAU*u)),y0=h*(cf.ry||.45),cx=w/2,lift=-c*Math.max(1,h*.06);
  return XIMG({w,h,_p:P},(x,y,w2,h2)=>{if(y<y0){const sx=cx+(x-cx)/(1-.16*c);return [sx,y+lift*.0+(y0-y)*.0+(-c*1.2)]}
   const d=(y-y0)/(h2-y0);return [x+Math.sin(TAU*u-d*3)*d*2.2,y-c*1.2+Math.sin(TAU*u-1)*d]})}
 if(cf.gait==='octo'){
  // pulpo: los brazos se mueven en ondas independientes y el manto respira
  const u=(ph%NPH)/NPH,TAU=2*Math.PI,y0=h*.42,br=Math.sin(TAU*u);
  return XIMG({w,h,_p:P},(x,y,w2,h2)=>{if(y<y0){const cx=w2*.35;return [cx+(x-cx)/(1+.04*br),y+br*.5]}
   const d=(y-y0)/(h2-y0);return [x+Math.sin(TAU*u*(mode==='walk'?2:1)-d*4+x*.15)*d*2,y+Math.sin(TAU*u+x*.2)*d*1.2]})}
 if(cf.gait==='crab'){
  // cangrejo: patas que se levantan en grupos alternos (correteo de costado) y pinzas que se abren y cierran
  const u=(ph%NPH)/NPH,TAU=2*Math.PI,mv=mode==='walk'?1:.3,y0=h*.6,sh=mode==='walk'?Math.round(Math.sin(TAU*u*2)*1):0;
  return XIMG({w,h,_p:P},(x,y,w2,h2)=>{if(y>y0){const grp=Math.floor(x/Math.max(2,w2/8))%2,lift=Math.max(0,Math.sin(TAU*u*2+grp*Math.PI))*2*mv;return [x-sh,y+lift*((y-y0)/(h2-y0))]}
   if(y<h2*.32){const cl=Math.sin(TAU*u*(mode==='walk'?2:1))*1.2*(mode==='sleep'?0:1);return [x-sh,y+cl]}return [x-sh,y+Math.sin(TAU*u)*.4,mode==='sleep'?.88:1]})}
 if(cf.gait==='aq'&&cf.spout&&mode==='idle'&&(ph%NPH)>=5&&(ph%NPH)<=9){
  // ballena: sale a respirar y larga el soplo (chorro de gotas blancas y celestes sobre el espiraculo)
  const q=(ph%NPH)-5,im=XIMG({w,h,_p:P},(x,y)=>[x,y+(q<3?-1:0)]),D=im.data,W2=im.width;
  const sx=PAD+Math.round(w*(cf.spx||.78)),top=PAD+Math.round(h*.08),Hs=[4,9,14,17,12][q],spread=[1,1,2,3,5][q];
  const put=(X,Y,r,g,b,a)=>{if(X<0||Y<0||X>=W2||Y>=im.height)return;const j=(Y*W2+X)*4;D[j]=r;D[j+1]=g;D[j+2]=b;D[j+3]=a};
  for(let k=0;k<Hs;k++){const y=top-k,wd=Math.round(spread*k/Hs);for(let dx=-wd;dx<=wd;dx++){if(((k*7+dx*3+q)%4)===0)continue;const lt=k>Hs-3;put(sx+dx+(k>Hs*.7?(dx>0?1:-1):0),y,lt?255:220,lt?255:240,255,q===4?150:225)}}
  return im}
 if(cf.gait==='aq'&&cf.leap&&mode==='idle'&&(ph%NPH)>=8){
  // delfin: salta del agua en un arco corto, primero nariz arriba y despues nariz abajo
  const q=(ph%NPH)-8,ang=[-22,-8,8,22][q]*Math.PI/180,lift=[1,2,2,1][q],ca=Math.cos(ang),sa=Math.sin(ang),cx=w/2,cy=h/2;
  return XIMG({w,h,_p:P},(x,y)=>{const dx=x-cx,dy=y-cy+lift;return [cx+ca*dx+sa*dy,cy-sa*dx+ca*dy]})}
 if(cf.gait==='aq'){
  // nadador acuatico: ondulacion que crece hacia la cola, leve cabeceo y sube y baja del cuerpo
  const u=(ph%NPH)/NPH,TAU=2*Math.PI,sp=mode==='walk'?1:.6,A=Math.max(1,h*(cf.aqa||.12))*sp,bob=Math.sin(TAU*u)*.8;
  return XIMG({w,h,_p:P},(x,y,w2,h2)=>{const t=1-x/w2,e=Math.pow(t,1.7);return [x+(t>.75?Math.sin(TAU*u*2)*e*1.2:0),y-A*Math.sin(TAU*u*(mode==='walk'?2:1)-t*Math.PI*1.3)*e-bob,mode==='sleep'?.88:1]})}
 if(cf.gait==='frog'&&cf.sw&&mode!=='sleep'){
  // rana: en tierra se agacha, salta estirada en arco (dibujo estirado) y aterriza aplastandose; quieta respira con la garganta y parpadea
  const u=(ph%NPH)/NPH,TAU=2*Math.PI;
  if(mode==='walk'){if(u<.2){const k=Math.sin(Math.PI*u/.2)*.12;return XIMG({w,h,_p:P},(x,y,w2,h2)=>[x,(h2-1)-((h2-1)-y)/(1-k)])}
   if(u<.75){const t=(u-.2)/.55,arc=Math.sin(Math.PI*t)*h*.55,ang=(-14+28*t)*Math.PI/180,ca=Math.cos(ang),sa=Math.sin(ang);
    return XIMG(cf.sw,(x,y,w2,h2)=>{const cx=w2*.55,cy=h2/2,dx=x-cx,dy=y-cy+arc;return [cx+ca*dx+sa*dy,cy-sa*dx+ca*dy]})}
   const k=Math.sin(Math.PI*(u-.75)/.25)*.15;return XIMG({w,h,_p:P},(x,y,w2,h2)=>[x,(h2-1)-((h2-1)-y)/(1-k),1])}
  if(mode==='swim'&&cf.fk1&&cf.fk2){// brazada de rana (dibujos propios): recoge las patas, patea estirandolas hacia atras, se desliza y vuelve a recogerlas
   const q=u,kick=q>=.18&&q<.62,F=kick?cf.fk2:cf.fk1,sh=kick?Math.round(Math.max(0,1-(q-.18)/.2)*1.5):(q>=.62?-Math.round(Math.min(1,(q-.62)/.2)):0),bob=Math.sin(TAU*u)*.5;
   return XIMG(F,(x,y)=>[x-sh,y-bob])}
  if(mode==='swim'){const k=Math.sin(TAU*u);// patada: las patas traseras se encogen y se estiran
   return XIMG(cf.sw,(x,y,w2,h2)=>{const t=1-x/w2;const sx=t>.45?x+(t-.45)*w2*.35*Math.max(0,k):x;return [sx,y-Math.sin(TAU*u)*.6]})}
  const q=ph%NPH,thr=(q%3===1)?1:0;return XIMG({w,h,_p:P},(x,y,w2,h2)=>{const cx=w2*.75,cy=h2*.72;const inT=Math.abs(x-cx)<w2*.13&&y>cy-2&&y<cy+3;return [x,inT?y-thr*.8:y+(y<h2*.5?Math.sin(TAU*u)*.35:0)]})}
 if(mode==='swim'&&cf.sw){
  // nado con dibujo propio: cuerpo estirado; una onda recorre el cuerpo hacia la cola y las aletas/cola empujan arriba y abajo
  const S2=cf.sw;if(!S2._p){const b=atob(S2.d);S2._p=new Uint8ClampedArray(b.length);for(let i=0;i<b.length;i++)S2._p[i]=b.charCodeAt(i)}
  const w2=S2.w,h2=S2.h,P2=S2._p,W2=w2+PAD*2,H2=h2+PAD*2,o2=new ImageData(W2,H2),D=o2.data,u=(ph%NPH)/NPH,TAU=2*Math.PI,Am=Math.max(cf.swa?.6:1.5,h2*(cf.swa||.16));
  for(let X=0;X<W2;X++){const x=X-PAD;if(x<0||x>=w2)continue;const t=x/w2,off=Am*Math.sin(TAU*u-t*Math.PI*1.4)*Math.pow(1-t,1.6)+.6*Math.sin(TAU*u)*(t);
   for(let Y=0;Y<H2;Y++){const sy=Math.round(Y-PAD-off);if(sy<0||sy>=h2)continue;const i=(sy*w2+x)*4;if(!P2[i+3])continue;const j=(Y*W2+X)*4;D[j]=P2[i];D[j+1]=P2[i+1];D[j+2]=P2[i+2];D[j+3]=P2[i+3]}}
  return o2}
 if(cf.gait==='seal'){
  // pinnipedo: avanza arqueando el cuerpo como oruga (galope de foca); idle levanta la cabeza; duerme con la cabeza apoyada
  const u=(ph%NPH)/NPH,TAU=2*Math.PI;let dim=1;const off=new Float32Array(w);
  if(mode==='walk'){const s1=Math.max(0,Math.sin(TAU*u)),Am=Math.max(2,h*.16);
   for(let x=0;x<w;x++){const t=x/w;off[x]=-Am*s1*Math.pow(Math.sin(Math.PI*Math.min(1,t*1.15)),1.5)-(t>.7?(t-.7)/.3*Am*.5*Math.max(0,Math.sin(TAU*u+1.2)):0)}}
  else if(mode==='sleep'){dim=.9}
  else if(mode==='swim'){// nado: cuerpo estirado y ondulando como un pez; las aletas traseras empujan arriba y abajo
   const Am=Math.max(1.5,h*.13);for(let x=0;x<w;x++){const t=x/w;off[x]=Am*Math.sin(TAU*u-t*Math.PI*1.6)*Math.pow(1-t,1.4)+(t>.6?(t-.6)/.4*h*.12:0)}}
  else{const q=ph%NPH,lift=(q>=3&&q<=6)?-Math.max(1,Math.round(h*.06)):0,br=Math.sin(TAU*u)*.6;
   for(let x=0;x<w;x++){const t=x/w;off[x]=(t>.65?lift*(t-.65)/.35:0)+br*Math.sin(Math.PI*t)}}
  const lyS=mode==='sleep'?cf.ly:1e9;
  const kS=x=>mode==='sleep'?1-.3*Math.max(0,Math.min(1,(x/w-.5)/.5)):1;
  for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const x=X-PAD;if(x<0||x>=w)continue;let sy=Math.round(Y-PAD-off[x]);if(mode==='sleep'){const k=kS(x);sy=Math.round((h-1)-((h-1)-(Y-PAD))/k)}
   if(sy<0||sy>=h)continue;
   const i=(sy*w+x)*4;if(!P[i+3])continue;const j=(Y*W+X)*4;O[j]=P[i]*dim;O[j+1]=P[i+1]*dim;O[j+2]=P[i+2]*dim;O[j+3]=P[i+3]}
  return out}
 if(cf.gait==='jump'&&mode==='walk'){
  // salto de canguro: cuerpo rigido; agacharse, impulso en arco con inclinacion hacia adelante, aterrizar y amortiguar
  const u=(ph%NPH)/NPH,air=u<.55?Math.sin(Math.PI*u/.55):0,Hh=Math.max(3,Math.min(13,h*.3));
  const crouch=u>=.55?Math.sin(Math.PI*(u-.55)/.45)*.08:0;
  const ang=(-9*air+ (u>=.55?4*Math.sin(Math.PI*(u-.55)/.45):0))*Math.PI/180,dy=-Hh*air;
  const px=w*.42,py=h-1,ca=Math.cos(ang),sa=Math.sin(ang);
  for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){let x=X-PAD-px,y=Y-PAD-dy-py;
   y=y/(1-crouch);const sx=Math.round(px+ca*x+sa*y),sy=Math.round(py-sa*x+ca*y);
   if(sx<0||sy<0||sx>=w||sy>=h)continue;const i=(sy*w+sx)*4;if(!P[i+3])continue;const j=(Y*W+X)*4;O[j]=P[i];O[j+1]=P[i+1];O[j+2]=P[i+2];O[j+3]=P[i+3]}
  return out}
 const Q=QPREP(s,cf),L=Q.L,ly=cf.ly,hd=cf.head,tl=cf.tail,legH=Q.legH,R=Math.PI/180;
 const sF=!!Q.legs.f,sB=!!Q.legs.b;
 const u=ph/NPH,TAU=2*Math.PI;
 // amplitud segun proporcion de pata (patas largas -> paso mas corto en grados)
 const A=(cf.amp&&cf.amp!==20?cf.amp:26)*R*(legH/h>.45?.8:(legH/h<.3&&legH<=12)?1.3:1);
 const leg={F:[0,0],f:[0,0],B:[0,0],b:[0,0]};let bodyDy=0,bodyDx=0,headA=0,tailA=0,tailW=0,tailPh=0,breathe=0,dim=1,legSY=1;
 const gait=(p)=>{p=((p%1)+1)%1;const st=.62;
  if(p<st){const q=p/st;return [-A*(1-2*q),0]}            // apoyo: pata barre de adelante hacia atras
  const q=(p-st)/(1-st);const e=.5-.5*Math.cos(Math.PI*q);
  return [-A*(-1+2*e),Math.sin(Math.PI*q)*55*R]};          // vuelo: vuelve adelante y dobla la rodilla
 if(mode==='walk'&&cf.gait==='hop'){
  // salto de conejo/liebre: empuja con las de atras juntas, vuela, aterriza con las de adelante y las de atras llegan por delante
  const air=u<.5?Math.sin(Math.PI*u/.5):0,Hh=Math.max(2,legH*.5);
  bodyDy=-Math.round(Hh*air);const hb=A*1.25*Math.cos(TAU*u),fr=A*1.1*Math.cos(TAU*(u+.15));
  leg.B=[hb,38*R*Math.max(0,Math.sin(TAU*u))];leg.b=[hb*.92,38*R*Math.max(0,Math.sin(TAU*u-.3))];
  leg.F=[fr,20*R*air];leg.f=[fr*.9,20*R*air];
  headA=-4*R*air+2*R*Math.sin(TAU*u);tailA=-10*R*air;tailW=4*R;tailPh=TAU*u}
 else if(mode==='walk'){
  // marcha lateral de 4 tiempos: TI, DI, TD, DD
  leg.B=gait(u);leg.F=gait(u+.25);leg.b=gait(u+.5);leg.f=gait(u+.75);
  bodyDy=-Math.round(.9*(1-Math.cos(2*TAU*u))/2+.1);
  headA=3.2*R*Math.sin(2*TAU*u+1.1);
  tailA=4*R*Math.sin(TAU*u);tailW=6*R;tailPh=TAU*u;
  // reptiles: trote diagonal (pata delantera con la trasera opuesta), cola que serpentea y cabeza que acompaña
  if(cf.liz){leg.B=gait(u);leg.f=gait(u+.04);leg.F=gait(u+.5);leg.b=gait(u+.54);bodyDy=0;tailW=(cf.lizw||7)*R;tailA=2*R*Math.sin(2*TAU*u);tailPh=2*TAU*u;headA=4*R*Math.sin(2*TAU*u+.5)}}
 else if(mode==='idle'){
  breathe=Math.sin(TAU*u);
  headA=(2.2*Math.sin(TAU*u)+(u>.55&&u<.85?-3:0))*R;
  tailA=4*R*Math.sin(TAU*u+.7);tailW=5*R;tailPh=TAU*u;
  if(cf.wag){tailA=(-6+cf.wag*Math.sin(3*TAU*u))*R;tailW=7*R;tailPh=3*TAU*u}
  const sh=Math.sin(TAU*u)*2*R;leg.B=[sh*.4,0];leg.b=[sh*.4,0];leg.F=[-sh*.3,0];leg.f=[-sh*.3,0];
  // reptiles: "flexiones" de exhibicion (suben el pecho dos veces) y cabeceo
  if(cf.liz){const q=ph%NPH;bodyDy=(q===4||q===6)?-1:0;headA=(q===4||q===6?-6:1.5*Math.sin(TAU*u))*R;tailA=0;tailW=3*R}}
 else if(mode==='lie'||mode==='sleep'||mode==='lieroar'){const drop=Math.round(legH*(cf.drop||.55));bodyDy=drop;
  // patas plegadas: la cadera baja con el cuerpo y el pie queda en el suelo
  legSY=Math.max(.2,(legH+3-drop)/(legH+3));leg.F=[-4*R,70*R];leg.f=[-4*R,70*R];leg.B=[6*R,-40*R];leg.b=[6*R,-40*R];
  // los reptiles dejan la cola larga apoyada en el suelo en vez de levantarla
  tailA=cf.liz?2*R:-12*R;if(mode==='sleep'){headA=(cf.sleepHead!=null?cf.sleepHead:14)*R;dim=.9;breathe=Math.sin(TAU*u)*.8}
  if(mode==='lieroar')headA=-16*R}
 else if(mode==='roar'){headA=-16*R}
 if(mode==='graze'&&cf.gr){// dibujo propio comiendo pasto: la cabeza mastica y la cola se mueve
   const u=(ph%NPH)/NPH,ch=Math.round(Math.abs(Math.sin(2*TAU*u))*1.2),tw=Math.round(Math.sin(TAU*u)*1.4);
   return XIMG(cf.gr,(x,y,w2,h2)=>[x+(x<w2*.14&&y<h2*.55?tw:0),y+(x>w2*.66&&y>h2*.55?ch:0),1])}
 else if(mode==='graze'){// cabeza al pasto, mastica
  const g=cf.graze!=null?cf.graze:42,am=ph<3?(ph+1)/4:1;breathe=Math.sin(TAU*u)*.6;neckA=g*R*am;headA=(8*am+(ph>=3?3*Math.sin(2*TAU*u):0))*R;tailA=5*R*Math.sin(TAU*u);tailW=5*R;tailPh=TAU*u;
  leg.F=[-3*R,0];leg.f=[-3*R,0]}
 const cosA=(a)=>Math.cos(-a),sinA=(a)=>Math.sin(-a);
 const NK={x:(Q.legs.F?Q.legs.F.hx:hd.x0-4),y:ly};NK.L=Math.max(4,hd.px-NK.x);{let yy=0;const cx=Math.round(Q.legs.B?Q.legs.B.hx:NK.x-6);while(yy<h&&!(P[(yy*w+cx)*4+3]&&L[yy*w+cx]==='C'))yy++;NK.top=yy-2}
 let TT=null;const TINT={F:[1.6,.5,.5],f:[1.4,1,.3],B:[.5,.6,1.8],b:[.4,1.4,1.4]};
 const GY=PAD+(Q.gy||h-1);
 const put=(X,Y,i,d)=>{if(Y>GY)return;const j=(Y*W+X)*4;const t=(typeof QDBG!=='undefined'&&QDBG&&TT)?TINT[TT]:[1,1,1];O[j]=Math.min(255,P[i]*d*t[0]+(t[0]!==1?40:0));O[j+1]=Math.min(255,P[i+1]*d*t[1]+(t[1]!==1?40:0));O[j+2]=Math.min(255,P[i+2]*d*t[2]+(t[2]!==1?40:0));O[j+3]=255};
 const fwd=(g,th,kn,sx,sy)=>{let x=sx,y=sy;if(kn&&sy>=g.ky){const c=Math.cos(kn),sn=Math.sin(kn),ax=x-g.kx,ay=y-g.ky;x=ax*c-ay*sn+g.kx;y=ax*sn+ay*c+g.ky}
  if(legSY!==1)y=g.hy+(y-g.hy)*legSY;const c=Math.cos(th),sn=Math.sin(th),rx=x-g.hx,ry=y-g.hy;return[rx*c-ry*sn+g.hx,rx*sn+ry*c+g.hy]};
 const tryLeg=(gk,srcLab,g,x,y,X,Y,d)=>{const [th,kn]=leg[gk];
  let rx=x-g.hx,ry=y-g.hy;let c=cosA(th),sn=sinA(th);let qx=rx*c-ry*sn+g.hx,qy=rx*sn+ry*c+g.hy;
  if(legSY!==1)qy=g.hy+(qy-g.hy)/legSY;
  const ok=(a,b)=>{if(a<0||b<0||a>=w||b>=h||L[b*w+a]!==srcLab)return false;const f=fwd(g,th,kn,a,b);return Math.abs(f[0]-x)<=1.2&&Math.abs(f[1]-y)<=1.2};
  if(kn&&qy>g.ky-3){const ax=qx-g.kx,ay=qy-g.ky;c=cosA(kn);sn=sinA(kn);const lx=Math.round(ax*c-ay*sn+g.kx),lyy=Math.round(ax*sn+ay*c+g.ky);
   if(lyy>=g.ky&&ok(lx,lyy)){put(X,Y,(lyy*w+lx)*4,d);return}}
  const sx=Math.round(qx),sy=Math.round(qy);
  if((!kn||sy<g.ky+2)&&ok(sx,sy))put(X,Y,(sy*w+sx)*4,d)};
 // capas de atras hacia adelante
 const layers=[];
 layers.push(sF?['leg','f','f',.84]:['leg','f','F',.7]);
 layers.push(sB?['leg','b','b',.84]:['leg','b','B',.7]);
 layers.push(['T']);layers.push(['C']);layers.push(['H']);
 layers.push(['leg','F','F',1]);layers.push(['leg','B','B',1]);
 for(const Ly of layers){
  if(Ly[0]==='leg'){const [_,k,src,dk]=Ly;const g=Q.legs[src];if(!g)continue;TT=k;const dx=0;const ldy=(legSY<1||(cf.gait==='hop'&&mode==='walk'))?bodyDy:0;
   const b=Q.bb[src];if(!b)continue;let rr=0;for(const [cx,cy] of [[b[0],b[1]],[b[2],b[1]],[b[0],b[3]],[b[2],b[3]]])rr=Math.max(rr,Math.hypot(cx-g.hx,cy-g.hy));rr+=3;
   const x0=Math.max(0,Math.floor(g.hx-rr+PAD+dx)),x1=Math.min(W-1,Math.ceil(g.hx+rr+PAD+dx)),y0=Math.max(0,Math.floor(g.hy-4+PAD+ldy)),y1=Math.min(H-1,Math.ceil(g.hy+rr+PAD+ldy));
   for(let Y=y0;Y<=y1;Y++)for(let X=x0;X<=x1;X++)tryLeg(k,src,g,X-PAD-dx,Y-PAD-ldy,X,Y,dk*dim);
   continue}
  TT=null;const pk=Ly[0];let ang=0,px=0,py=0;if(pk==='H'){ang=headA;px=hd.px;py=hd.py}else if(pk==='T'){ang=tailA;px=tl.px;py=tl.py}
  const b=Q.bb[pk];if(!b&&pk!=='C')continue;let X0=0,X1=W-1,Y0=0,Y1=H-1;
  if(b&&!(neckA&&(pk==='C'||pk==='H'))){let rr=0;for(const [cx,cy] of [[b[0],b[1]],[b[2],b[1]],[b[0],b[3]],[b[2],b[3]]])rr=Math.max(rr,Math.hypot(cx-px,cy-py));
   if(pk==='C'){X0=Math.max(0,b[0]+PAD-3);X1=Math.min(W-1,b[2]+PAD+3);Y0=Math.max(0,b[1]+PAD+bodyDy-3);Y1=Math.min(H-1,b[3]+PAD+bodyDy+6)}
   else{X0=Math.max(0,Math.floor(px-rr+PAD-2));X1=Math.min(W-1,Math.ceil(px+rr+PAD+2));Y0=Math.max(0,Math.floor(py-rr+PAD+bodyDy-2));Y1=Math.min(H-1,Math.ceil(py+rr+PAD+bodyDy+2))}}
  for(let Y=Y0;Y<=Y1;Y++)for(let X=X0;X<=X1;X++){let x=X-PAD-bodyDx,y=Y-PAD-bodyDy;
   let a=ang;if(pk==='T'&&tailW){const d=Math.hypot(x-px,y-py)/Q.tlen;a=ang+tailW*d*d*Math.sin(tailPh-d*2.2)}
   if(neckA&&(pk==='C'||pk==='H')){const nx=NK.x,ny=NK.y;if(x>nx||pk==='H'){const t=pk==='H'?1:Math.min(1,(x-nx)/NK.L),an=-neckA*t*t*(3-2*t),cc=Math.cos(an),ss=Math.sin(an),rx0=x-nx,ry0=y-ny;x=rx0*cc-ry0*ss+nx;y=rx0*ss+ry0*cc+ny}}
   let rx=x-px,ry=y-py;const c=cosA(a),sn=sinA(a);let ux=rx*c-ry*sn+px,uy=rx*sn+ry*c+py;
   if(pk==='C'&&breathe){const cy=ly-legH*.1;if(uy<ly&&uy>2)uy=cy+(uy-cy)*(1-breathe*.025)}
   const sx=Math.round(ux),sy=Math.round(uy);if(sx<0||sy<0||sx>=w||sy>=h)continue;const i=(sy*w+sx)*4;if(!P[i+3])continue;
   let pp=L[sy*w+sx];if(neckA&&cf.graze<50&&pk==='C'&&pp==='C'&&sy<NK.top&&sx<=NK.x+2)continue;
   if(pp!==pk){if(pk!=='C')continue;const near=(pp==='H'&&(sx<hd.x0+5||sy>hd.y1-5))||(pp==='T'&&sx>tl.x1-5)||('BbFf'.indexOf(pp)>=0&&sy<=ly+2);if(!near)continue}
   put(X,Y,i,dim)}}
 return out}




function BIRDP(s,cf){if(cf._bp)return cf._bp;const w=s.w,h=s.h,P=s.p,A=i=>P[i*4+3]>0;
 {let yb=h-1;const rowA=y=>{for(let x=Math.round(w*.3);x<w;x++)if(A(y*w+x))return true;return false};while(yb>0&&!rowA(yb))yb--;
  let fa=w,fb=-1;for(const x0 of [Math.round(w*.42),0]){for(let y=yb;y>=yb-2;y--)for(let x=x0;x<w;x++)if(A(y*w+x)){if(x<fa)fa=x;if(x>fb)fb=x}if(fb>=0)break}
  const pad=Math.round(w*.08),a=Math.max(0,fa-1),b=Math.min(w-1,fb+pad),win=b-a+1;cf._fa=a;cf._fb=b;let y=yb;
  for(;y>0;y--){let n=0;for(let x=a;x<=b;x++)if(A(y*w+x))n++;if(n>win*.8)break}cf.ly=Math.max(Math.min(y,yb-1),yb-Math.max(2,Math.round(h*(cf.lc||.22))));
  if(!cf.lc){const x3=Math.round(w*.3),W2=[];for(let yy=0;yy<h;yy++){let n=0;for(let x=x3;x<w;x++)if(A(yy*w+x))n++;W2.push(n)}
   let mx=0,mn=1e9,my=-1;const top=Math.round(h*.5);for(let yy=yb-2;yy>=top;yy--){if(W2[yy]>mx)mx=W2[yy]}
   for(let yy=yb-2;yy>=Math.round(yb-h*.4);yy--){if(W2[yy]<mn){mn=W2[yy];my=yy}}
   if(my>0&&mn<.6*mx){let yy=my;while(yy>top&&W2[yy]<mn*1.6)yy--;cf.ly=Math.min(yy,yb-2)}}}
 const ly=cf.ly;const L=new Array(w*h).fill('.');
 for(let i=0;i<w*h;i++)if(A(i)){const x=i%w;L[i]=((i/w)|0)>ly?(x>=cf._fa?'G':'T'):'C'}
 // pies: tramos en las filas de abajo
 let gy=h-1;while(gy>0){let any=false;for(let x=0;x<w;x++)if(A(gy*w+x))any=true;if(any)break;gy--}
 const feet=[];for(let y=gy;y>=Math.max(ly+1,gy-2)&&feet.length<2;y--){let x=0;const rs=[];while(x<w){if(L[y*w+x]==='G'){let a=x;while(x<w&&L[y*w+x]==='G')x++;rs.push((a+x-1)/2)}else x++}if(rs.length>=2){feet.push(rs[0],rs[rs.length-1]);break}if(rs.length===1&&!feet.length)feet.push(rs[0])}
 let c0=feet[0]!=null?feet[0]:w/2,c1=feet[1]!=null?feet[1]:c0;if(Math.abs(c1-c0)<2){c0-=1.5;c1+=1.5}
 const lo=Math.min(c0,c1),hi=Math.max(c0,c1);
 {const seen=new Uint8Array(w*h),comps=[];for(let i=0;i<w*h;i++){if(seen[i]||L[i]!=='G')continue;const st=[i],cm=[];seen[i]=1;while(st.length){const p=st.pop();cm.push(p);const x=p%w,y=(p/w)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=w||yy>=h)continue;const q=yy*w+xx;if(!seen[q]&&L[q]==='G'){seen[q]=1;st.push(q)}}}comps.push(cm)}
  comps.sort((a,b)=>b.length-a.length);const big=comps.filter(c=>c.length>=Math.max(6,comps[0].length*.25));
  if(big.length>=2){const cx=c=>c.reduce((s,p)=>s+p%w,0)/c.length;const [c1,c2]=big.slice(0,2).sort((a,b)=>cx(a)-cx(b));for(const p of c1)L[p]='b';for(const p of c2)L[p]='B';
   for(const c of comps)if(c!==c1&&c!==c2){const x=cx(c);for(const p of c)L[p]=Math.abs(x-cx(c1))<Math.abs(x-cx(c2))?'b':'B'}}
  else for(let i=0;i<w*h;i++)if(L[i]==='G'){const x=i%w;L[i]=Math.abs(x-lo)<=Math.abs(x-hi)?'b':'B'}}
 {let nB=0,nb=0;for(let i=0;i<w*h;i++){if(L[i]==='B')nB++;else if(L[i]==='b')nb++}
  const topOf=k=>{for(let i=0;i<w*h;i++)if(L[i]===k)return (i/w)|0;return h};const smK=nB<nb?'B':'b';
  if(nB&&nb&&(Math.min(nB,nb)<.35*Math.max(nB,nb)||topOf(smK)>ly+(gy-ly)*.4)){const big=nB>nb?'B':'b',sm=big==='B'?'b':'B';for(let i=0;i<w*h;i++)if(L[i]===sm)L[i]=big}}
 // trozos chicos sueltos de una pata (dedos) toman la etiqueta de su vecino mayoritario
 {const seen=new Uint8Array(w*h);for(let i=0;i<w*h;i++){if(seen[i]||(L[i]!=='B'&&L[i]!=='b'))continue;const k=L[i],st=[i],cm=[];seen[i]=1;
  while(st.length){const p=st.pop();cm.push(p);const x=p%w,y=(p/w)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=w||yy>=h)continue;const q=yy*w+xx;if(!seen[q]&&L[q]===k){seen[q]=1;st.push(q)}}}
  if(cm.length<8){const o=k==='B'?'b':'B';let n=0;for(const p of cm){const x=p%w,y=(p/w)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<w&&yy<h&&L[yy*w+xx]===o)n++}}if(n)for(const p of cm)L[p]=o}}}
 // cabeza: a la derecha de hx y arriba de la mitad del cuerpo
 const hy=Math.round(ly*.62);for(let i=0;i<w*h;i++)if(L[i]==='C'&&(i%w)>=cf.hx&&((i/w)|0)<=hy)L[i]='H';
 const tx=Math.round(w*.22);for(let i=0;i<w*h;i++)if(L[i]==='C'&&(i%w)<tx&&((i/w)|0)<=ly)L[i]='T';
 return cf._bp={L,lo,hi,gy}}
function BIRDF(s,cf,mode,ph,NP){const w=s.w,h=s.h,P=s.p,PAD=14,W=w+PAD*2,H=h+PAD*2,out=new ImageData(W,H),O=out.data;
 const Q=BIRDP(s,cf),ly=cf.ly,gy=Q.gy,L=Q.LF||(Q.LF=(()=>{const A=Q.L.slice?Q.L.slice():Array.from(Q.L);const lg=c=>c==='B'||c==='b';for(let y=gy-1;y>ly;y--)for(let x=0;x<w;x++){const q=A[y*w+x];if(!lg(q))continue;let c=null;for(const d of [0,-1,1]){const xx=x+d;if(xx<0||xx>=w)continue;const r=A[(y+1)*w+xx];if(lg(r)){c=r;break}}if(c&&c!==q)A[y*w+x]=c}return A})()),u=ph/NP,TAU=2*Math.PI,LL=Math.max(1,gy-ly);
 let lg={B:[0,0],b:[0,0]},hdx=0,hdy=0,bdy=0,dim=1,tdy=0,shk=0,legs=true;
 if(mode==='walk'){const A=cf.wd?1:cf.nf?Math.max(3,Math.round(LL*.3)):Math.max(1,Math.round(Math.min(LL>h*.3?Math.max(3,LL*.16):3,LL*.3+w*.015))),sn=Math.sin(TAU*u),cs=Math.cos(TAU*u);
  lg.B=[Math.round(A*sn),(!cf.wd&&cs>.3)?-1:0];lg.b=[-Math.round(A*sn),(!cf.wd&&cs<-.3)?-1:0];
  bdy=Math.abs(sn)<.5?-1:0;if(cf.wd)shk=.08*sn;else hdx=(ph%4===1||ph%4===2)?1:0}
 else if(mode==='idle'){hdy=(ph===5||ph===6)?1:ph===3?Math.max(2,Math.round(h*.06)):ph===7?1:0;hdx=(ph===2||ph===3)?1:ph===7?-Math.max(2,Math.round(w*.05)):0;tdy=(ph===1||ph===4)?-1:0}
 else if(mode==='sleep'&&LL>h*.3&&!cf.nf){dim=.9;hdy=1;hdx=-1;tdy=1}
 else if(mode==='sleep'){dim=.9;legs=false;bdy=Math.min(Math.round(h*.3),Math.max(LL-1,Math.round(h*.12)));hdy=1;tdy=1}
 const put=(X,Y,i,d)=>{if(X<0||Y<0||X>=W||Y>=H||Y>gy+PAD)return;const j=(Y*W+X)*4;O[j]=P[i]*d;O[j+1]=P[i+1]*d;O[j+2]=P[i+2]*d;O[j+3]=255};
 const draw=(lab,d)=>{const lb=lab==='h'?'H':lab==='t'?'T':lab;
  for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const x=X-PAD,y=Y-PAD;let sx=x,sy=y;
   if(lb==='B'||lb==='b'){const t0=Math.max(0,Math.min(1,(y-ly)/LL)),t=LL>h*.3?t0*t0:t0;sx=Math.round(x-lg[lb][0]*t);sy=Math.round(y-lg[lb][1]*t-bdy*(1-t))}
   else{sy=y-bdy;if(shk)sx=Math.round(x+(gy-y)*shk);if(lab==='H'){sx-=hdx;sy-=hdy}if(lab==='T'){sy-=tdy;if(mode==='sleep'&&!cf.nf)sy+=bdy}}
   if(sx<0||sy<0||sx>=w||sy>=h)continue;{const q=L[sy*w+sx];if(q!==lb&&!(lb==='C'&&(q==='B'||q==='b')&&sy-ly<LL*.18))continue}put(X,Y,(sy*w+sx)*4,d)}};
 if(legs&&!(typeof oneLeg!=='undefined'&&oneLeg))draw('b',.8*dim);draw('T',dim);draw('C',dim);if(hdx||hdy)draw('h',dim);if(legs)draw('B',dim);draw('H',dim);
 if(!legs){const Y=gy+PAD;for(let X=0;X<W;X++){const j=(Y*W+X)*4;if(O[j+3]){O[j]*=.3;O[j+1]*=.3;O[j+2]*=.3}}}return out}

(function(){if(typeof animalCanvas!=='function')return;const B={},FC={};
function base(id){if(B[id])return B[id];const o=IMGSPR[id];const b=atob(o.d);const a=new Uint8ClampedArray(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return B[id]={id,w:o.w,h:o.h,p:a,a:o.a||{}}}
const PAD=14;
window.FRAMEX=(id,af)=>frame(id,af);function frame(id,af){const k=id+'|'+af;if(FC[k])return FC[k];const s=base(id),w=s.w,h=s.h,cf=s.a,P=s.p;
 if(af===999){const c=document.createElement('canvas');c.width=w+PAD*2;c.height=h+PAD*2;c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(P),w,h),PAD,PAD);return FC[k]={c,dy:0}}
 if(cf.t==='bird2'){const toC=(im)=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').putImageData(im,0,0);return c};
  if(af===56||af===58){const f=cf.fl[af===58?3:0]||cf.fl[0];if(!f._p){const b=atob(f.d);f._p=new Uint8ClampedArray(b.length);for(let i=0;i<b.length;i++)f._p[i]=b.charCodeAt(i)}return FC[k]={c:toC(new ImageData(new Uint8ClampedArray(f._p),f.w,f.h)),dy:0,ox:f.ox,oy:f.oy}}
  if(af===6||af===7||af===52){const f=cf.fl[af===6?0:af===7?1:(cf.fl[2]?2:0)];if(!f._p){const b=atob(f.d);f._p=new Uint8ClampedArray(b.length);for(let i=0;i<b.length;i++)f._p[i]=b.charCodeAt(i)}
   const im=new ImageData(new Uint8ClampedArray(f._p),f.w,f.h);return FC[k]={c:toC(im),dy:af===6?1:af===7?-1:0,ox:f.ox,oy:f.oy}}
  // dibujos extra de aves: mirar de frente (búhos), deslizarse de panza y nadar (pingüinos)
  const XB=(f,dy,dim)=>{if(!f._p){const b=atob(f.d);f._p=new Uint8ClampedArray(b.length);for(let i=0;i<b.length;i++)f._p[i]=b.charCodeAt(i)}const im=new ImageData(new Uint8ClampedArray(f._p),f.w,f.h);if(dim){const D=im.data;for(let i=0;i<D.length;i+=4){D[i]*=dim;D[i+1]*=dim;D[i+2]*=dim}}return FC[k]={c:toC(im),dy:dy,ox:f.ox,oy:f.oy}};
  if(af>=140&&af<152&&cf.lk)return XB(cf.lk,0);
  if(af>=152&&af<164&&cf.pz)return XB(cf.pz,Math.round(Math.sin((af-152)/12*2*Math.PI)*.6));
  if(af>=120&&af<132&&cf.fu&&cf.fd){const q=af-120,dn=Math.floor(q/3)%2===1;return XB(dn?cf.fd:cf.fu,dn?-1:0)}
  if(af>=120&&af<132&&cf.sw&&window.SWIMMAP){try{const f=cf.sw;if(!f._p){const b=atob(f.d);f._p=new Uint8ClampedArray(b.length);for(let i=0;i<b.length;i++)f._p[i]=b.charCodeAt(i)}const fn=SWIMMAP(f,SWIMCFG('peng','swim',id),(af-120)/12),im=new ImageData(f.w,f.h),D=im.data;for(let y=0;y<f.h;y++)for(let x=0;x<f.w;x++){const q=fn(x,y);if(!q)continue;const i=(q[1]*f.w+q[0])*4,j=(y*f.w+x)*4;D[j]=f._p[i];D[j+1]=f._p[i+1];D[j+2]=f._p[i+2];D[j+3]=f._p[i+3]}return FC[k]={c:toC(im),dy:0,ox:f.ox,oy:f.oy}}catch(_e){}}
  if(af>=120&&af<132&&cf.sw)return XB(cf.sw,Math.round(Math.sin((af-120)/12*2*Math.PI)*1.2));
  let mode='idle',ph=0;if(af>=40&&af<48){mode='walk';ph=af-40}else if(af>=60&&af<68){mode='idle';ph=af-60}else if(af===1||af===3){mode='walk';ph=af===3?4:0}else if(af===5||af===9||af===11)mode='sleep';
  if(mode==='sleep'&&cf.sl){const f=cf.sl;if(!f._p){const b=atob(f.d);f._p=new Uint8ClampedArray(b.length);for(let i=0;i<b.length;i++)f._p[i]=b.charCodeAt(i)}
   // durmiendo parada en una pata, con el tono apagado del sueño
   const im=new ImageData(new Uint8ClampedArray(f._p),f.w,f.h),D=im.data;
   for(let i=0;i<D.length;i+=4){D[i]*=.9;D[i+1]*=.9;D[i+2]*=.9}return FC[k]={c:toC(im),dy:0,ox:f.ox,oy:f.oy}}
  return FC[k]={c:toC(BIRDF(s,cf,mode,ph,8)),dy:0}}
 if(cf.t==='quad'){let mode='idle',ph=0;let NP=12;if(af>=40&&af<52){mode='walk';ph=af-40}else if(af>=60&&af<72){mode='idle';ph=af-60}else if(af>=80&&af<92){mode='sleep';ph=af-80}else if(af>=100&&af<112){mode='graze';ph=af-100}else if(af>=120&&af<132){mode='swim';ph=af-120}else if(af>=140&&af<152){mode='gx';ph=af-140}else if(af===1||af===3||af===6||af===7||af===8){mode='walk';ph=af===3?6:0}else if(af===5)mode='sleep';else if(af===9)mode=(cf.sl||cf.liz||cf.sit)?'lie':'idle';else if(af===10)mode='roar';else if(af===11)mode=cf.sit?'lie':(cf.sl||cf.liz)?'lieroar':'roar';
  const im=QUADF(s,cf,mode,ph,NP);
  /* al bajar la cabeza a comer pueden quedar puntas de cuernos sueltas: se borran los pedacitos despegados */
  if(mode==='graze'){const W=im.width,H=im.height,D=im.data,seen=new Uint8Array(W*H),comps=[];for(let i=0;i<W*H;i++){if(seen[i]||D[i*4+3]<10)continue;const st=[i],m=[];seen[i]=1;while(st.length){const q=st.pop();m.push(q);const x=q%W,y=(q/W)|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=H)continue;const k=yy*W+xx;if(!seen[k]&&D[k*4+3]>=10){seen[k]=1;st.push(k)}}}comps.push(m)}
   comps.sort((a,b)=>b.length-a.length);for(let j=1;j<comps.length;j++)if(comps[j].length<25)comps[j].forEach(q=>D[q*4+3]=0)}
  const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').putImageData(im,0,0);return FC[k]=im._et?{c,dy:0,oy:-PAD-im._et}:{c,dy:0}}
 const W=w+PAD*2,H=h+PAD*2,out=new ImageData(W,H),O=out.data;let dim=1,lift=0;
 const get=(x,y)=>{x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=w||y>=h)return -1;return (y*w+x)*4};
 const walkF=(af===1)?1:(af===3)?-1:0, flyF=(af===6)?1:(af===7)?-1:0;
 const lie=(af===5||af===9||af===11), roar=(af===10||af===11);if(af===5)dim=.88;
 for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){let x=X-PAD,y=Y-PAD,sx=x,sy=y;
  if(cf.t==='quad'){const ly=cf.ly,legH=h-ly;
   if(lie){const drop=Math.round(legH*.62);if(y<ly+drop)sy=y-drop;else sy=ly+(y-ly-drop)/.38;if(x>=cf.hx&&y-drop<cf.hy&&roar)sy+=2}
   else{ if(y>ly&&walkF){const t=(y-ly)/legH;sx=x-(x<cf.sp?1:-1)*walkF*cf.amp*t}
     if(x<cf.tx&&walkF&&y<=ly+2){sy=y-walkF*Math.round((cf.tx-x)/cf.tx*2)}
     if(x>=cf.hx&&y<cf.hy){if(roar)sy=y+3;else if(walkF===1)sy=y-1}
     if(cf.neck&&y<cf.hy*1.8&&x>=cf.hx-10&&walkF){sx=sx-walkF*Math.round((1-y/(cf.hy*1.8))*2)}
   }}
  else if(cf.t==='bird'){const cx=w/2,bw=w*cf.bw,d=Math.abs(x-cx);let A=flyF?cf.amp*flyF:(walkF?3*walkF:-3);
   if(d>bw&&y<h*cf.wy){const k=(d-bw)/(w/2-bw);sy=y+A*k*k}}
  else if(cf.t==='fish'){const ph=walkF||(af===8?1:0);if(ph){const t=1-x/w;sy=y-Math.round(cf.amp*ph*Math.sin(t*Math.PI*1.2)*t)}}
  else if(cf.t==='snake'){const ph=walkF?(walkF>0?0:Math.PI):(af===8?Math.PI/2:-1);if(ph>=0)sx=x-Math.round(cf.amp*Math.sin(y/h*Math.PI*4+ph))}
  else if(cf.t==='bug'){const cx=w/2;let sc=1;if(flyF===1||walkF===1)sc=.42;else if(flyF===-1||walkF===-1)sc=.8;sx=cx+(x-cx)/sc;if(sc<1)lift=-2}
  const i=get(sx,sy);if(i<0||P[i+3]===0)continue;const j=(Y*W+X)*4;O[j]=P[i]*dim;O[j+1]=P[i+1]*dim;O[j+2]=P[i+2]*dim;O[j+3]=P[i+3]}
 const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').putImageData(out,0,0);
 const bob=(cf.t==='quad'&&walkF)?-1:0;return FC[k]={c,dy:bob+lift}}
const _sw=sprW;const QQ=[];const QS=new Set();const LASTOK={};
const skey=(id,v,fr,af)=>{v=v||VN;fr=v.fx===2?(fr||0):0;return id+'|'+v.c+'|'+v.fx+'|'+fr+'|'+(af||0)};
/* pastan solos cada tanto (los que tienen el dibujo de pastar parecido al de parado) */
const GRZX=new Set(['cabra','alpaca','cabramontes','llama','bantengo','ponyshetland','tapir','hipopigmeo','yak']);window.GRZX=GRZX;window.GRZOK=id=>!!(GRZ[id]&&!GRZX.has(id));
const GRZ={"bisonte": 42, "bisonteeuropeo": 42, "bueyalmizclero": 42, "bufalo": 42, "yak": 42, "yaksalvaje": 42, "alce": 42, "burro": 42, "caballo": 42, "cabra": 42, "cebra": 42, "ciervo": 42, "ciervopantanos": 42, "dromedario": 55, "gacela": 42, "grevy": 42, "huemul": 42, "nu": 42, "okapi": 42, "pudu": 42, "reno": 42, "vaca": 42, "bongo": 42, "corzuela": 42, "impala": 42, "kudu": 42, "venadopampas": 42, "addax": 42, "alpaca": 50, "antilopesable": 42, "argali": 42, "berrendo": 42, "borregocimarron": 42, "cabramontes": 42, "cabranieves": 42, "camellobactriano": 55, "cebramontana": 42, "corzo": 42, "gamo": 42, "gerenuk": 50, "guanaco": 50, "ibice": 42, "llama": 50, "muflon": 42, "rebeco": 42, "saiga": 42, "springbok": 42, "taruca": 42, "vicuna": 50, "almizclero": 42, "arrui": 42, "asnosalvaje": 42, "bantengo": 42, "bezoar": 42, "bharal": 42, "bufaloasiatico": 42, "cabraangora": 42, "camellosalvaje": 55, "cebu": 42, "chiru": 42, "ciervoagua": 42, "ciervothorold": 42, "dikdik": 42, "gaceladama": 42, "gaceladorcas": 42, "gaur": 42, "goral": 42, "hirola": 42, "ibicenubia": 42, "kouprey": 42, "markhor": 42, "muntiaco": 42, "onagro": 42, "orix": 42, "orixcimitarra": 42, "percheron": 42, "ponyshetland": 42, "przewalski": 42, "puku": 42, "serau": 42, "sika": 42, "takin": 42, "tarhimalaya": 42, "urial": 42, "vacahighland": 42, "watusi": 42, "eland": 42, "gacelagrant": 42, "nunegro": 42, "sitatunga": 42, "topi": 42, "oveja": 42, "ovejajacob": 42, "rinoblanco": 42, "rinoindio": 42, "rinojava": 42, "rinonegro": 42, "rinosumatra": 42, "saola": 42, "tapir": 42, "tapirmalayo": 42, "tapirmontana": 42, "hipopotamo": 42, "hipopigmeo": 42, "jirafa": 80, "cerdo": 22, "jabali": 22, "facoquero": 22, "pecari": 22, "cerdovietnamita": 22, "cerdopigmeo": 22, "hormiguero": 22, "tamandua": 22, "cerdohormiguero": 22};sprW=function(id,v,fr,af){const o=IMGSPR[id];if(o&&o.a&&o.a.t==='bird2'){const t=performance.now()/1000;if(af===1||af===3)af=40+Math.floor(t*9)%8;else if(!af){af=60+Math.floor(t*2.2)%8;if(o.a.fl[3]&&(t+id.length*1.7)%14<4.5)af=58;else if(o.a.nf&&(t+id.length*1.3)%16<2.6)af=56}
  else if(o.a.nf&&(af===6||af===7))af=40+Math.floor(t*12)%8;else if(o.a.pg){af=60+Math.floor(t*2.2)%8;if(af===62||af===63)af=56}else if(af===6||af===7){const sd=(id.length*0.37)%1;let q=(t+sd*7)%4.2;
   // planeo: las rapaces y aves grandes mantienen las alas extendidas un rato
   if(o.a.gl&&q>2.4)af=52;else{const big=o.w>=50,fp=big?8:13;af=[6,52,7,52][Math.floor(t*fp)%4]}}}if(o&&o.a&&o.a.t==='quad'){const t=performance.now()/1000;let base=-1,nf=12;
 let fps=o._fps;if(!fps){const lh=o.h-o.a.ly,A=(o.a.amp&&o.a.amp!==20?o.a.amp:26)*Math.PI/180*(lh/o.h>.45?.8:(lh/o.h<.3&&lh<=12)?1.3:1),Am=AMAP[id],me=Math.max(2,Am?Am.m:2)*((typeof VSC!=='undefined'&&VSC[id])||1);
  const stride=2*lh*Math.sin(A)*.62*34*me/132,speed=12+5*me;const need=12*speed/Math.max(1,stride);fps=o._fps=Math.max(8,Math.min(20,need));o._smul=Math.max(.55,Math.min(1,fps/need));if(o.a.gait==='aq'){/* ballenas y delfines: un coletazo completo arriba-abajo, lento en los grandes */fps=o._fps=12/Math.min(3.4,.75+.15*me);o._smul=1}}
 if(o.a.graze==null)o.a.graze=GRZ[id]||(o.a.gr?42:0);
 if(af===1||af===3){base=40;af=40+Math.floor(t*fps)%12}else if(!af){base=60;af=60+Math.floor(t*3)%12;
  // gestos del reposo (mirar, rascarse, capucha, salto en el lugar) solo de vez en cuando; el resto del tiempo respira tranquilo
  if(o.a.sit||o.a.disp||o.a.leap){let sd2=0;for(const ch of id)sd2=(sd2*31+ch.charCodeAt(0))%997;const per=18+sd2%11,q=(t+sd2)%per;
   if(o.a.leap||q>=4)af=60+[0,1,2,3,2,1][Math.floor(t*2)%6];else af=60+Math.floor(q*3)%12}if(o.a.spout){let sd=0;for(const ch of id)sd=(sd*31+ch.charCodeAt(0))%997;const q=(t+sd)%26;af=q<4?64+Math.min(7,Math.floor(q*2)):60+Math.floor(t*3)%4}
  if(o.a.graze&&GRZ[id]&&!GRZX.has(id)){let sd=0;for(const ch of id)sd=(sd*31+ch.charCodeAt(0))%997;const P=o.a.graze>=30?30:40,G=o.a.graze>=30?7:3.5,q=(t+sd)%P;
   if(q<G){base=100;if(q<.6)af=100+Math.floor(q*5);else if(q>G-.6)af=100+Math.min(2,Math.floor((G-q)*5));else af=103+Math.floor(q*3)%9}}}else if(af===5){base=80;af=80+Math.floor(t*1.5)%12}else if(af>=140&&af<152){base=140}else if(af>=100&&af<112&&o.a.graze){base=100}
 if(base>=0&&!SPRW[skey(id,v,fr,af)]){const k=skey(id,v,fr,af);if(!QS.has(k)){QS.add(k);QQ.push([id,v,fr,af])}
  for(let d=1;d<12;d++){const a2=base+((af-base-d+12)%12);if(SPRW[skey(id,v,fr,a2)])return SPRW[skey(id,v,fr,a2)]}
  if(SPRW[skey(id,v,fr,0)])return SPRW[skey(id,v,fr,0)]}}
 // nunca dibujar en el momento un cuadro nuevo: se encola y mientras tanto se muestra el último que ya estaba listo (o el dibujo base, que es instantáneo)
 if(o){const k=skey(id,v,fr,af),lk=id+'|'+((v||VN).c)+'|'+((v||VN).fx)+'|'+(fr||0);
  if(SPRW[k])return LASTOK[lk]=SPRW[k];
  if(!QS.has(k)){QS.add(k);QQ.push([id,v,fr,af])}
  if(LASTOK[lk])return LASTOK[lk];return LASTOK[lk]=_sw(id,v,fr,999)}
 return _sw(id,v,fr,af)};
setInterval(()=>{const t0=performance.now();while(QQ.length&&performance.now()-t0<6){const [id,v,fr,af]=QQ.shift();QS.delete(skey(id,v,fr,af));try{_sw(id,v,fr,af)}catch(e){}}},40);
const _ac=animalCanvas;
animalCanvas=function(A,full,v,fr,af){if(!A||!IMGSPR[A.id])return _ac.apply(this,arguments);af=af||0;const F=frame(A.id,af),s=base(A.id),N=132;
 const c=document.createElement('canvas');c.width=N;c.height=N;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
 if(full){const k=Math.max(1,Math.min(3.2,118/s.w,108/s.h));const dw=F.c.width*k,dh=F.c.height*k;const ox=F.ox!=null?F.ox:-PAD,oy=F.oy!=null?F.oy:-PAD;const x=Math.round((N-s.w*k)/2+ox*k),y=Math.round(N-s.h*k-4+(oy+F.dy)*k);g.drawImage(F.c,x,y,dw,dh);
  const bx=Math.round((N-s.w*k)/2);c.bb={t:Math.round(N-4-s.h*k),l:bx,r:Math.round(bx+s.w*k-1)};if(v&&(v.c!=null||v.fx!=null)){try{IMGRECOLOR(A,v,c,fr,{w:Math.round(s.w*k),h:Math.round(s.h*k)})}catch(e){}}return fitBB(c)}
 const x=Math.round((N-s.w)/2)+(F.ox!=null?F.ox:-PAD),y=N-s.h+(F.oy!=null?F.oy:-PAD)+F.dy;g.drawImage(F.c,x,y);
 const bx=Math.round((N-s.w)/2);c.bb={t:N-s.h,l:bx,r:bx+s.w-1};
 if(v&&(v.c!=null||v.fx!=null)){try{IMGRECOLOR(A,v,c,fr,s)}catch(e){}}
 return fitBB(c)};
function IMGRECOLOR(A,v,c,fr,s){const g=c.getContext('2d'),im=g.getImageData(0,0,c.width,c.height),d=im.data;const top=c.height-s.h-16;
 const hx=n=>('0'+n.toString(16)).slice(-2);const cache={};
 const pal=(k,x,y)=>cache[k+'|'+x+'|'+y];
 const vp=varPal(A,v,pal,fr||0);
 for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const r=d[i],gg=d[i+1],b=d[i+2];const mx=Math.max(r,gg,b),mn=Math.min(r,gg,b),l=(mx+mn)/510;
  if(l<.1)continue; // contorno
  const k=l<.26?'c':'a';const p=i/4,x=p%c.width,y=Math.round((((p/c.width)|0)-top)*32/Math.max(20,s.h+16));
  const hexc='#'+hx(r)+hx(gg)+hx(b);cache[k+'|'+x+'|'+y]=hexc;const o=vp(k,x,y);delete cache[k+'|'+x+'|'+y];
  if(!o||o===hexc)continue;const n=parseInt(o.slice(1),16);d[i]=n>>16;d[i+1]=(n>>8)&255;d[i+2]=n&255}
 g.putImageData(im,0,0)}
try{for(const k in SPR)delete SPR[k];for(const k in SPRW)delete SPRW[k]}catch(e){}
 // las miniaturas (listas del corral, guardados, ficha) se habían armado con el dibujo viejo al cargar la partida: se borran y se vuelven a dibujar
 try{PTHC.clear()}catch(e){}try{for(const k in SIL)delete SIL[k]}catch(e){}
 setTimeout(()=>{try{if(typeof ui!=='undefined'){if(ui.tab==='corral'&&typeof renderCorral==='function')renderCorral();else if(ui.tab==='album'&&typeof renderAlbum==='function')renderAlbum()}}catch(e){}try{if(typeof renderInspector==='function')renderInspector()}catch(e){}},300);})();
try{const _sm=spMul;spMul=function(e){let r=_sm(e);try{if(!e.av){const o=IMGSPR[e.id];if(o&&o.a&&o.a.t==='quad'){if(o._smul==null)sprW(e.id,VN,0,1);r*=o._smul||1}}}catch(_){}return r}}catch(_){}

/* ===== VIDA EXTRA: transiciones de sueño, gestos en reposo, polvo al caminar y saltito al tocar ===== */
window.GXF=function(e,t,af,inW,lift){const o=IMGSPR[e.id];if(!o||!o.a)return [af,lift];const a=o.a;if(e.sd==null)e.sd=Math.random()*1000;
 // saltito de alegría cuando el jugador lo toca
 if(e._tapT){const d=performance.now()/1000-e._tapT;if(d<.5&&!e.sleep)lift+=Math.sin(Math.PI*d/.5)*4*(e.m||1);else if(d>=.5)e._tapT=0}
 // marca cuándo se durmió y cuándo se despertó
 const sl=!!e.sleep;if(e._ps!==sl){if(e._ps!=null){if(sl)e._slT=t;else e._wkT=t}e._ps=sl}
 // saltos en el agua: durante el arco el animal avanza siempre hacia donde mira, y el delfín gira nariz arriba al subir y nariz abajo al caer
 if(e.mov==='a'&&typeof gParse==='function'){const P=e._P||(e._P=gParse(GSPEC[e.id]||'x')),JF=typeof JUMPF!=='undefined'&&JUMPF.has(e.id);
  if((P.plan==='c'&&(e.m||1)<=2)||JF){const per=JF?20+(e.sd%9):12+(e.sd%7),tt=(t+e.sd)%per;
   if(tt<=2.1){const dir=e.flip?-1:1,dt=e._jt!=null?Math.min(.05,Math.max(0,t-e._jt)):0;e._jt=t;
    if(!e._jd)e._jd=dir;const nx=e.x+e._jd*dt*(14+8*(e.m||1));
    try{if(isWP(Math.floor((nx+e._jd*12-ML)/U),Math.floor((e.y-3-MT)/U)))e.x=nx}catch(_){}
    e.flip=e._jd<0;e.wait=Math.max(e.wait||0,.12);
    if(a.leap)return [68+Math.min(3,Math.floor(tt/2.1*4)),lift];return [af,lift]}
   e._jt=null;e._jd=0}}
 const q4=a.t==='quad'&&!a.gait&&!inW;
 if(q4){
  // al dormirse primero se echa, y al despertarse se incorpora de a poco
  if(sl&&e._slT&&t-e._slT<.7)return [9,lift];
  if(!sl&&e._wkT&&t-e._wkT<.55)return [9,lift];
  const G=a.yw||a.hw||a.st||a.sc;
  if(!sl&&!e.moving&&G&&af===0){
   // el felino bosteza apenas se despierta
   if(a.yw&&e._wkT&&t-e._wkT<2.6)return [140+Math.floor((t-e._wkT)*5)%12,lift];
   const per=(a.hw?60:a.st?45:36)+(e.sd%17),dur=a.hw?3.6:a.st?3.2:a.sc?2.4:2.2,q=(t+e.sd)%per;
   if(q<dur)return [140+Math.floor(q*5)%12,lift]}
  // polvito detrás de las patas al caminar
  if(e.moving&&lift<1&&typeof AMB!=='undefined'&&Math.random()<.035+.025*(e.m||1)){const bk=e.flip?1:-1;AMB.push({k:'sm',x:e.x+bk*(5+4*(e.m||1))+(Math.random()-.5)*6,y:e.y-1,vy:-4-Math.random()*3,t:0,life:.5,col:'rgba(200,182,140,.30)'})}}
 if(a.t==='bird2'&&!sl&&!inW){
  // el búho gira la cabeza y mira de frente un rato
  if(a.lk&&!e.moving&&af===0){const q=(t+e.sd)%(20+e.sd%9);if(q<3.2)return [140+Math.floor(q*4)%12,lift]}
  // el pingüino se tira de panza y se desliza
  if(a.pz&&e.moving){const q=(t+e.sd)%(18+e.sd%7);if(q<3.4)return [152+Math.floor(t*6)%12,0]}}
 return [af,lift]};

/* ===== Las poses viejas giraban el dibujo entero (por eso los animales "se inclinaban en diagonal" al comer, rugir o pararse).
   Con los dibujos nuevos esas acciones ya están animadas cuadro a cuadro: se sacan los giros y desplazamientos del sprite completo. ===== */
try{const _po=poseOf;poseOf=function(e,m,sw){const P=_po(e,m,sw);if(!P)return P;const o=IMGSPR[e.id];if(!o||!o.a)return P;
 const Q={};for(const k in P)if(k!=='r'&&k!=='px'&&k!=='py')Q[k]=P[k];
 if(Q.sx)Q.sx=1+(Q.sx-1)*.4;if(Q.sy)Q.sy=1+(Q.sy-1)*.4;
 return Object.keys(Q).length?Q:null}}catch(_){}

/* ===== INTERACCIÓN CON EL AMBIENTE: los animales usan las decoraciones y el terreno ===== */
(function(){try{
const ROLE={arbol:'rub',pino:'rub',piedra:'rub',tronco:'rub',acacia:'shade',palmera:'shade',cerezo:'shade',sauce:'shade',arceotonal:'shade',jacaranda:'shade',flamboyan:'shade',arbolluciernagas:'shade',arbolcristal:'shade',arboldorado:'shade',
 roca_sol:'sun',cueva:'cave',hielo:'ice',bebedero:'drink',fuente:'drink',comedero:'eat',heno:'eat',frutal:'eat',bambu:'eat',eucalipto:'eat',arbusto:'eat',calabaza:'eat',
 flores:'sniff',hongo:'sniff',hongoluz:'sniff',colmena:'sniff',pelota:'ball',nido:'nest',fogata:'warm',banco:'rest',coral:'swim',algas:'swim',nenufar:'swim',barco:'swim',cofre_pirata:'swim'};
const PERCH=new Set(['arbol','pino','acacia','palmera','cerezo','sauce','arceotonal','jacaranda','flamboyan','frutal','tronco','espantapajaros','banco','estatua','estatuadorada','totem','molino','granero','faro','farol','postedeluz','piedra','roca_sol','pozo','fuente']);
const TREEL={arbol:['#4f9e3e','#7cc65a'],pino:['#2e6a3a','#4a8a4a'],frutal:['#4f9e3e','#e0303a'],cerezo:['#f7b8d0','#ffd8e8'],arceotonal:['#e2621a','#f29a2a'],jacaranda:['#aa8ae6','#d0bcff'],flamboyan:['#e8403a','#ff7a4a'],sauce:['#7ab84a','#a8d070'],acacia:['#6a9a3a','#8ab85a'],palmera:['#4a9a3a','#7ac05a'],eucalipto:['#6a9a7a','#9ac0a0'],bambu:['#6ab04a','#a0d06a'],arbusto:['#4f9e3e','#7cc65a']};
const DRX={};window.DRX=DRX;
const rnd=a=>a[Math.floor(Math.random()*a.length)];
function kind(e){const A=AMAP[e.id];if(!A)return{};const b=behOf(e.id),t=A.t,P=e._P||(e._P=gParse(GSPEC[e.id]||'x'));
 const rept=['cr','l','cu','s','t','tt'].includes(P.plan)||t==='snake'||t==='turtle'||t==='lizard';
 const bird=t==='bird'||t==='wader'||t==='swan',fly=animOf(e.id)==='fly',carn=b.includes('pounce')||b.includes('roar')||BIGC.has(e.id)||t==='snake'||CROCW.has(e.id);
 const mam=['hoofed','longneck','elephant','pig','canid','bear','rodent','primate','roo'].includes(t);
 return{A,b,t,rept,bird,fly,carn,mam,land:A.mov!=='a',aqua:A.mov!=='l',big:(e.m||1)>=3}}
function okFor(e,K,role,d){if(/vampiro|murcielago|zorrovolador/.test(e.id))return role==='rest'||role==='shade';
 switch(role){
  case 'rub':return K.mam&&K.land&&!['rodent','primate'].includes(K.t)||(K.bird&&K.fly&&PERCH.has(d));
  case 'shade':return (K.mam&&K.land)||(K.bird&&K.fly);
  case 'sun':return K.rept&&K.land||K.mam&&!K.big;
  case 'cave':return K.mam&&K.land&&!K.big||K.rept&&K.land;
  case 'ice':return K.land&&(/pinguino|oso.?polar|foca|morsa|zorroartico|zorro_artico|lobomarino/.test(e.id)||(K.bird&&!K.fly));
  case 'drink':return K.land&&(K.mam||K.bird);
  case 'eat':return K.land&&!K.carn&&!/komodo|varano|monstruo|gila|tegu|lobo|zorro|perro|coati|mapache|hiena/.test(e.id)&&(K.mam||K.bird||K.t==='turtle'||/iguana|chuckwalla/.test(e.id));
  case 'sniff':return K.land&&(K.mam||(K.bird&&!K.fly)||K.t==='turtle');
  case 'ball':return K.mam&&K.land&&(K.t==='canid'||K.t==='primate'||K.t==='bear'||K.t==='pig'||K.t==='elephant'||K.t==='rodent');
  case 'nest':return K.bird;
  case 'warm':return K.land&&(K.mam||K.bird);
  case 'rest':return K.land&&(K.mam&&!K.big||K.bird);
  case 'swim':return K.aqua;
 }return false}
/* busca algo que hacer cerca: decoraciones del mismo sector o la orilla del agua */
function choose(e){const K=kind(e);if(!K.A)return null;const gx=e.tile%S.W,gy=(e.tile/S.W)|0,opts=[];
 for(let q=0;q<N();q++){const d=S.deco[q];if(!d||RID[q]!==RID[e.tile])continue;const dist=Math.abs(q%S.W-gx)+Math.abs(((q/S.W)|0)-gy);if(dist>7)continue;
  if(K.t==='bird'&&K.fly&&PERCH.has(d)&&(e.m||1)<=2&&!ents.some(o=>o!==e&&((o.act&&o.act.q===q)||(o.tgt&&o.tgt.ia&&o.tgt.ia.q===q)))&&!/cisne|pato|ganso|gallina|gallo|pavo|avestruz|nandu|emu|pinguino|emperador|flamenco|garza|cigue|tucan_x/.test(e.id)){opts.push({q,role:'perch',d,w:3});continue}
  const role=ROLE[d];if(!role||!okFor(e,K,role,d))continue;
  if(['sun','cave','nest','ball','rest'].includes(role)&&ents.some(o=>o!==e&&((o.act&&o.act.q===q)||(o.tgt&&o.tgt.ia&&o.tgt.ia.q===q))))continue;
  if(role==='swim'?!canWalk(e,q):false)continue;
  if(role!=='swim'&&role!=='perch'){let ok=false;for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const x=q%S.W+a,y=((q/S.W)|0)+b;if(x<0||y<0||x>=S.W||y>=S.H)continue;const t=y*S.W+x;if(canWalk(e,t)){ok=true;break}}if(!ok)continue}
  opts.push({q,role,d,w:role==='eat'||role==='drink'?2:1})}
 // tomar agua en la orilla
 if(K.land&&(K.mam||K.bird)&&Math.random()<.5){for(let n=0;n<12;n++){const q=Math.floor(Math.random()*N());if(S.ter[q]==='w'||RID[q]!==RID[e.tile]||!canWalk(e,q))continue;
   const x=q%S.W,y=(q/S.W)|0;for(const[a,b]of[[1,0],[-1,0],[0,1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=S.W||Y>=S.H)continue;if(S.ter[Y*S.W+X]==='w'){opts.push({q,role:'shore',dx:a,dy:b,w:2});n=99;break}}}}
 if(!opts.length)return null;let tw=0;opts.forEach(o=>tw+=o.w);let r=Math.random()*tw;for(const o of opts){r-=o.w;if(r<=0)return o}return opts[0]}
function target(e,o){const q=o.q,cx0=tx0(q)+TS/2,by=ty0(q)+TS-4;let x,y,t=q;
 if(o.role==='shore'){x=cx0+o.dx*(TS/2-4);y=by+(o.dy>0?2:-6)}
 else if(o.role==='perch'||o.role==='sun'||o.role==='nest'||o.role==='swim'){x=cx0+(o.role==='swim'?(Math.random()<.5?-1:1)*(12+e.m*3):0);y=by+1}
 else if(o.role==='cave'){x=cx0;y=by+2}
 else{const side=Math.random()<.5?-1:1;x=cx0+side*(12+(e.m||1)*5);y=by+(o.role==='shade'?-6:0);
  const X=q%S.W+side,Y=(q/S.W)|0;if(X>=0&&X<S.W&&!canWalk(e,q)&&canWalk(e,Y*S.W+X))t=Y*S.W+X}
 if(o.role!=='perch'){try{[x,y]=clampPos(e,t,x,y)}catch(_){}}
 return{t,x,y,ia:o}}
function decoTop(i,d){try{const D=DMAP[d],sp=dspr(d).c;return Math.max(4,(33-sp.bb.t)*D.m)}catch(_){return 30}}
function shake(i,amp,dur){DRX[i]=DRX[i]||{};DRX[i].sk=time;DRX[i].ska=amp;DRX[i].skd=dur}
function leaves(i,d,n){const C=TREEL[d];if(!C)return;const top=decoTop(i,d);for(let k=0;k<n;k++)AMB.push({k:'lf',x:tx0(i)+decoCX(d)+(Math.random()-.5)*30*DMAP[d].m*.5,y:ty0(i)+TS-2-top*(.45+Math.random()*.45),vy:12+Math.random()*10,vx:(Math.random()-.5)*10,ph:Math.random()*6,t:0,life:2+Math.random()*1.5,col:C[0],c2:C[1]})}
const DUR={rub:[4,6],shade:[16,30],sun:[16,30],cave:[8,16],ice:[5,8],drink:[6,10],shore:[6,10],eat:[8,13],sniff:[3,5],ball:[3,4],nest:[8,16],warm:[10,18],rest:[8,14],swim:[4,8],perch:[8,18]};
function start(e,o){const R=DUR[o.role]||[3,5],dur=R[0]+Math.random()*(R[1]-R[0]);e.act={...o,t0:time,end:time+dur,x0:e.x};e.wait=dur+.2;
 const cx0=tx0(o.q)+TS/2;if(o.role==='shore')e.flip=o.dx<0;else if(o.role!=='perch'&&o.role!=='sun'&&o.role!=='nest'&&o.role!=='cave')e.flip=e.x>cx0;
 if(o.role==='perch'){e.act.h=decoTop(o.q,o.d)*(/arbol|pino|cerezo|sauce|arce|jacaranda|flamboyan|frutal|acacia|palmera/.test(o.d)?.78:.96);e.air=0}
 if(o.role==='cave'){for(let k=0;k<6;k++)AMB.push({k:'sm',x:e.x+(Math.random()-.5)*16,y:e.y-3,vy:-5,t:0,life:.6,col:'rgba(150,130,110,.35)'})}
 if(o.role==='ball')kick(e,o)}
function kick(e,o){const R=DRX[o.q]=DRX[o.q]||{bx:0,by:0,vx:0,vy:0,rot:0};const dir=e.flip?-1:1;R.vx=dir*(50+Math.random()*40);R.vy=(Math.random()-.5)*30;R.hop=time;R.vz=55+Math.random()*30;R.z=R.z||0;parts.push({k:'heart',x:e.x,y:e.y-e.m*20,t:0,vy:-16})}
function finish(e){const a=e.act;e.act=null;e._hid=0;
 if(a.role==='cave'){for(let k=0;k<6;k++)AMB.push({k:'sm',x:e.x+(Math.random()-.5)*16,y:e.y-3,vy:-5,t:0,life:.6,col:'rgba(150,130,110,.35)'})}
 if(a.role==='perch'){e._pdown={t:time,h:a.h};let best=null;for(let n=0;n<10&&!best;n++){const q=Math.floor(Math.random()*N());if(canWalk(e,q)&&S.ter[q]!=='w')best=q}
  if(best!=null){e.tgt={t:best,x:tx0(best)+TS/2+(Math.random()-.5)*20,y:ty0(best)+TS-8,fl:true};e.wait=0}}}
/* cada cuadro: elegir, llegar y hacer la acción */
const _st=step;step=function(dt){const pre=new Map();try{ents.forEach(e=>{if(e.av)return;pre.set(e,e.tgt&&e.tgt.ia?e.tgt:null);
  if(!e.act&&!e.tgt&&!e.sleep&&(e.wait||0)<=0&&!e.moving){e._iaN=(e._iaN||0)+1;if(Math.random()<.22&&(e._iaT||0)<time){const o=choose(e);e._iaT=time+14+Math.random()*16;if(o){const T=target(e,o);if(o.role==='perch'||lineOK(e,T.x,T.y)){e.tgt=T;if(o.role==='perch')T.fl=true}}}}})}catch(_){}
 _st(dt);
 try{ents.forEach(e=>{if(e.av)return;const was=pre.get(e);if(was&&!e.tgt&&!e.act&&!e.moving&&Math.hypot(e.x-was.x,e.y-was.y)<3){start(e,was.ia)}
  const a=e.act;if(!a)return;if(e.sleep||e.tgt){e.act=null;e._hid=0;return}
  const u=time-a.t0;if(time>=a.end){finish(e);return}e.wait=Math.max(e.wait||0,.3);
  switch(a.role){
   case 'rub':e.x=a.x0+Math.sin(u*6)*1;if(Math.random()<dt*2.5)shake(a.q,1,0.5);if(Math.random()<dt*1.2)leaves(a.q,a.d,1);if(Math.random()<dt*1.5)AMB.push({k:'fe',x:e.x+(Math.random()-.5)*10,y:e.y-e.m*10,vx:(Math.random()-.5)*12,vy:-6,t:0,life:1.2,col:'rgba(220,200,170,.8)'});break;
   case 'eat':if(Math.random()<dt*2)shake(a.q,.6,.35);if(Math.random()<dt*3)AMB.push({k:'gb',x:e.x+(e.flip?-1:1)*(6+e.m*5),y:e.y-4,vx:(Math.random()-.5)*20,vy:-40,t:0,life:.4,col:a.d==='heno'?'#e8c860':a.d==='frutal'?'#e0303a':'#6ab04a'});if(a.d==='frutal'&&Math.random()<dt*.6)leaves(a.q,a.d,1);break;
   case 'drink':case 'shore':if(Math.random()<dt*1.6){const hx=e.x+(e.flip?-1:1)*(8+e.m*6);AMB.push({k:'rip',x:hx,y:e.y+(a.role==='shore'&&a.dy>0?6:-2),r0:1,t:0,life:1});AMB.push({k:'dr',x:hx,y:e.y-6,vx:(Math.random()-.5)*14,vy:-30,t:0,life:.35})}break;
   case 'sniff':if(Math.random()<dt*.7&&AMB.filter(x=>x.k==='bf').length<8)AMB.push({k:'bf',x:tx0(a.q)+TS/2,y:ty0(a.q)+TS-14,vx:(Math.random()-.5)*30,vy:-20,t:0,life:4+Math.random()*3,col:rnd(['#ffd84a','#ffffff','#f07ab0','#8ac8ff','#ff9a4a'])});if(Math.random()<dt*1.2)shake(a.q,.5,.3);break;
   case 'ball':{const R=DRX[a.q];if(R&&Math.hypot(R.vx,R.vy)<6&&u>1.2&&Math.random()<dt*2){const bx=tx0(a.q)+TS/2+R.bx;e.flip=bx<e.x;if(Math.abs(bx-e.x)>14+e.m*4)e.x+=Math.sign(bx-e.x)*Math.min(30*dt*3,Math.abs(bx-e.x));else kick(e,a)}e.x=Math.max(tx0(a.q)-TS*.4,Math.min(tx0(a.q)+TS*1.4,e.x));break}
   case 'sun':if(Math.random()<dt*.8)AMB.push({k:'sp',x:e.x+(Math.random()-.5)*18*e.m*.5,y:e.y-6-Math.random()*10*e.m,t:0,life:.6,col:'rgba(255,230,140,.9)'});break;
   case 'warm':if(Math.random()<dt*.4)parts.push({k:'heart',x:e.x,y:e.y-e.m*20,t:0,vy:-14});break;
   case 'swim':if(Math.random()<dt*2)AMB.push({k:'bu',x:e.x+(Math.random()-.5)*16,y:e.y-2,vy:-10,t:0,life:1.2});if(a.d==='nenufar'&&Math.random()<dt)shake(a.q,.8,.4);break;
   case 'cave':e._hid=u>.8&&u<a.end-a.t0-.8?1:0;break;
   case 'ice':e.x=a.x0+Math.sin(u*1.4)*14;e.flip=Math.cos(u*1.4)<0;if(Math.random()<dt*3)AMB.push({k:'sn',x:e.x,y:e.y-3,vy:-4,t:0,life:.5});break;
   case 'perch':if(u<.3)shake(a.q,1.2,.5);if(Math.random()<dt*.15)leaves(a.q,a.d,1);break;
  }
  })}catch(_){}
 // la pelota rueda y frena
 for(const k in DRX){const R=DRX[k];if(R.vx==null)continue;R.bx+=R.vx*dt;R.by+=R.vy*dt;R.rot+=R.vx*dt/14;const air=(R.z||0)>0.5;R.vx*=Math.pow(air?.8:.3,dt);R.vy*=Math.pow(air?.8:.3,dt);if(R.vz!=null){R.vz-=320*dt;R.z=(R.z||0)+R.vz*dt;if(R.z<=0){R.z=0;if(R.vz<-30){R.vz=-R.vz*.45;}else R.vz=0}}
  if(Math.abs(R.bx)>TS*.55){R.bx=Math.sign(R.bx)*TS*.55;R.vx*=-.5}if(Math.abs(R.by)>TS*.18){R.by=Math.sign(R.by)*TS*.18;R.vy*=-.5}}};
/* las decoraciones reaccionan: se sacuden, la pelota rueda */
const _dd=drawDeco;drawDeco=function(i,d){const R=DRX[i];if(!R)return _dd(i,d);const X=tx0(i)+decoCX(d),Y=ty0(i)+TS-2;cx.save();
 if(R.vx!=null){const hop=R.hop?Math.max(0,1-(time-R.hop)/.35):0;{const z=R.vz!=null?(R.z||0):Math.sin(hop*Math.PI)*5;if(z>0.5){const r0=17*(DMAP[d].m||2)*.5;cx.fillStyle=`rgba(10,8,30,${.25*Math.max(.3,1-z/40)})`;cx.beginPath();cx.ellipse(X+R.bx,Y+R.by-1,r0*.7*Math.max(.5,1-z/60),r0*.18,0,0,7);cx.fill()}cx.translate(Math.round(R.bx),Math.round(R.by-z))}const r=17*(DMAP[d].m||2)*.5;cx.translate(X,Y-r*.6);cx.rotate(R.rot);cx.translate(-X,-(Y-r*.6))}
 if(R.sk!=null){const q=(time-R.sk)/R.skd;if(q<1){const s=Math.sin(q*Math.PI*4)*(1-q)*.06*R.ska;cx.translate(X,Y);cx.transform(1,0,-s,1,0,0);cx.translate(-X,-Y)}}
 const r=_dd(i,d);cx.restore();return r};
/* poses durante la acción */
const _gx=GXF;window.GXF=GXF=function(e,t,af,inW,lift){const a=e.act;if(!a)return _gx(e,t,af,inW,lift);const o=IMGSPR[e.id],A=o&&o.a||{};const u=t-a.t0;
 if(a.role==='perch'){const k=Math.min(1,u/.35);return [0,lift+a.h*k]}
 if(['drink','shore','eat','sniff'].includes(a.role)){if(A.graze){const G=a.end-a.t0;if(u<.6)return [100+Math.floor(u*5),lift];if(u>G-.6)return [100+Math.min(2,Math.floor((G-u)*5)),lift];return [103+Math.floor(u*2)%9,lift]}
  if(A.t==='bird2'&&A.bs)return [af,lift];return _gx(e,t,af,inW,lift)}
 if(['shade','sun','warm','rest','nest'].includes(a.role)){if(A.t==='quad'&&(A.sit||A.sl))return [9,lift];return [af===0?0:af,lift]}
 if(a.role==='rub'&&A.sc){const q=u%2.4;return [140+Math.floor(q*5)%12,lift]}
 return _gx(e,t,af,inW,lift)};
/* el pajarito que se baja de un árbol sigue volando desde arriba */
const _gx2=GXF;window.GXF=GXF=function(e,t,af,inW,lift){const r=_gx2(e,t,af,inW,lift);if(e._pdown){const q=(t-e._pdown.t)/.6;if(q>=1)e._pdown=null;else r[1]+=e._pdown.h*(1-q)}return r};
}catch(err){console.warn('interacciones',err)}})();

/* ===== DECORACIONES NUEVAS (dibujadas en Gemini y pasadas a pixel art) ===== */
(function(){try{if(typeof DECOIMG==='undefined')return;const _dc=decoCanvas;
 decoCanvas=function(id){const D=DECOIMG[id];if(!D)return _dc(id);
  const a=document.createElement('canvas');a.width=D.w;a.height=D.h;const bin=atob(D.d),u=new Uint8ClampedArray(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);a.getContext('2d').putImageData(new ImageData(u,D.w,D.h),0,0);
  const c=document.createElement('canvas');c.width=c.height=D.W;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(a,D.x,D.y,D.w*2,D.h*2);
  c.bb={t:D.y,l:D.x,r:D.x+D.w*2};return fitBB(c)};
 try{for(const k in DSPR)delete DSPR[k]}catch(_){}try{for(const k in TERC)delete TERC[k]}catch(_){}try{for(const k in DAN)delete DAN[k]}catch(_){}
}catch(err){console.warn('decoimg',err)}})();

/* ===== HUELLAS en arena, nieve y barro: se van borrando solas ===== */
(function(){try{const FP=[];window.FP=FP;
 const _st=step;step=function(dt){_st(dt);try{for(const e of ents){if(e.av||!e.moving||e.air>0.2)continue;const t=S.ter[e.tile];if(t!=='a'&&t!=='n'&&t!=='c')continue;
   const A=AMAP[e.id];if(!A||A.mov==='a')continue;e._fpd=(e._fpd||0)+dt;const per=.22+.05*(e.m||1);if(e._fpd<per)continue;e._fpd=0;e._fps=!e._fps;
   const big=(e.m||1);FP.push({x:e.x+(e.flip?-1:1)*(e._fps?2:-2)*big,y:e.y-1+(e._fps?1.2:-1.2)*Math.min(big,2),t:time,s:Math.min(2.4,.7+.45*big),k:t});if(FP.length>260)FP.splice(0,FP.length-260)}
   for(let i=FP.length-1;i>=0;i--)if(time-FP[i].t>9)FP.splice(i,1)}catch(_){}};
 window.FPDRAW=function(){for(const f of FP){const a=1-(time-f.t)/9;if(a<=0)continue;cx.globalAlpha=a*(f.k==='n'?.38:.3);cx.fillStyle=f.k==='n'?'#7e93ad':f.k==='a'?'#8a6a3a':'#3e2c1c';
   const r=f.s;cx.fillRect(Math.round(f.x-r),Math.round(f.y-r*.5),Math.max(1,Math.round(r*2)),Math.max(1,Math.round(r)))}cx.globalAlpha=1};
}catch(err){console.warn('huellas',err)}})();

/* ===== SOMBRAS DE NUBES que cruzan despacio el corral ===== */
(function(){try{const _da=drawAmb;const CL=[];for(let i=0;i<4;i++)CL.push({o:Math.random(),y:Math.random(),r:.8+Math.random()*.7,v:.6+Math.random()*.5,s:Math.random()*99});
 drawAmb=function(){const r=_da.apply(this,arguments);try{if(window.NOCLOUD)return r;const X0=tx0(0),Y0=ty0(0),W=S.W*TS,H=S.H*TS;cx.save();
  for(const c of CL){const span=W+TS*10,x=X0-TS*5+((c.o*span+time*TS*.18*c.v)%span),y=Y0+c.y*H,R=TS*3.2*c.r;
   for(let k=0;k<3;k++){const ox=Math.sin(c.s+k*2.1)*R*.7,oy=Math.cos(c.s+k*1.3)*R*.25,rr=R*(.75+.25*Math.sin(c.s+k));
    const g=cx.createRadialGradient(x+ox,y+oy,rr*.2,x+ox,y+oy,rr);g.addColorStop(0,'rgba(20,30,60,.12)');g.addColorStop(1,'rgba(20,30,60,0)');cx.fillStyle=g;
    cx.beginPath();cx.ellipse(x+ox,y+oy,rr*1.5,rr*.8,0,0,7);cx.fill()}}
  cx.restore()}catch(_){}return r};
}catch(err){console.warn('nubes',err)}})();

/* ===== RITMO TRANQUILO: cada animal come a su tiempo y no se va caminando en medio de un bocado ===== */
(function(){try{
const gw=e=>{const o=IMGSPR[e.id],A=o&&o.a;if(!A||!A.graze||A.t!=='quad')return -1;if(e.sd==null)e.sd=Math.random()*1000;const P=A.graze>=30?28:36,G=A.graze>=30?9:5,q=(time+e.sd*7)%P;return q<G?q/G*G:-1};
const _g=GXF;window.GXF=GXF=function(e,t,af,inW,lift){const r=_g(e,t,af,inW,lift);if(e.av||e.act||e.moving||e.sleep||inW||lift||r[0]!==0)return r;
  const o=IMGSPR[e.id],A=o&&o.a;if(!A||!A.graze)return r;const G=A.graze>=30?9:5,q=gw(e);if(q<0)return r;
  if(q<.8)return [100+Math.min(2,Math.floor(q/.8*3)),r[1]];if(q>G-.8)return [100+Math.min(2,Math.floor((G-q)/.8*3)),r[1]];return [103+Math.floor(q*2)%9,r[1]]};
const _s=step;step=function(dt){try{ents.forEach(e=>{if(e.av||e.moving||e.tgt||e.sleep)return;if(gw(e)>=0)e.wait=Math.max(e.wait||0,.3)})}catch(_){}return _s(dt)};
}catch(err){console.warn('ritmo',err)}})();

/* ===== DECORACIONES BAJO EL AGUA: enteras, con su base apoyada en el fondo ===== */
(function(){try{const TC={};
function tinted(sp,d){if(TC[d])return TC[d];const c=document.createElement('canvas');c.width=sp.width;c.height=sp.height;const g=c.getContext('2d');g.drawImage(sp,0,0);g.globalCompositeOperation='source-atop';
  const gr=g.createLinearGradient(0,0,0,c.height);gr.addColorStop(0,'rgba(40,120,200,.18)');gr.addColorStop(1,'rgba(20,70,150,.38)');g.fillStyle=gr;g.fillRect(0,0,c.width,c.height);return TC[d]=c}
window.UWDECO=function(sp,d,i,X,Y,TX,TY,sz,m){const ss=Math.round(sz*.82),k=ss/34,bb=sp.bb||{l:4,r:30,t:4},bw=Math.max(8,(bb.r-bb.l)*k),dy=Math.round(Y-ss*.97),bot=Math.round(dy+33*k);
  // fondo: arena removida y sombra donde se apoya
  cx.fillStyle='rgba(200,180,120,.22)';cx.beginPath();cx.ellipse(X,bot-1,bw*.62,3+m,0,0,7);cx.fill();
  cx.fillStyle='rgba(6,28,58,.38)';cx.beginPath();cx.ellipse(X,bot-1,bw*.44,2+m*.6,0,0,7);cx.fill();
  const tc=tinted(sp,d);
  if(SWAY.has(d)){const n=8,h=tc.height/n;for(let q=0;q<n;q++){const off=Math.round(Math.sin(time*1.1+i)*1.8*m*Math.pow(1-(q+1)/n,1.4));cx.drawImage(tc,0,q*h,tc.width,h,Math.round(X-ss/2)+off,dy+q*h*ss/tc.height,ss,h*ss/tc.height+.5)}}
  else cx.drawImage(tc,Math.round(X-ss/2),dy,ss,ss);
  // reflejo de luz que pasa por arriba
  const lx=((time*10+i*13)%(bw+16))-8;cx.fillStyle='rgba(210,240,255,.25)';cx.fillRect(Math.round(X-bw/2+lx),dy+Math.round((33-bb.t)*k*.15)+Math.round(bb.t*k),3,2)};
}catch(err){console.warn('uw',err)}})();

/* ===== NADO Y ALETEO: aletas, aletas-pala y colas que se mueven de verdad (arriba y abajo donde corresponde) ===== */
(function(){try{
const dec=X=>{if(!X._p){const b=atob(X.d);X._p=new Uint8ClampedArray(b.length);for(let i=0;i<b.length;i++)X._p[i]=b.charCodeAt(i)}return X._p};
// analiza el dibujo: contorno de arriba/abajo, linea "nucleo" del cuerpo y las aletas que sobresalen
function anal(X,o){const key='_an'+(o.key||'');if(X[key])return X[key];const P=dec(X),w=X.w,h=X.h,A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&P[(y*w+x)*4+3]>40;
 const top=new Int16Array(w).fill(-1),bot=new Int16Array(w).fill(-1);for(let x=0;x<w;x++){for(let y=0;y<h;y++)if(A(x,y)){if(top[x]<0)top[x]=y;bot[x]=y}}
 const r=Math.max(3,Math.round(w*(o.win||.13))),med=(arr,x)=>{const v=[];for(let k=x-r;k<=x+r;k++)if(k>=0&&k<w&&arr[k]>=0)v.push(arr[k]);if(!v.length)return -1;v.sort((a,b)=>a-b);return v[v.length>>1]};
 const ct=new Int16Array(w),cb=new Int16Array(w);for(let x=0;x<w;x++){ct[x]=med(top,x);cb[x]=med(bot,x)}
 const M=new Uint8Array(w*h),comps=[];
 const want=(x,y)=>{if(!A(x,y))return false;const t=1-x/w;for(const f of o.fins||[]){if(t<f.t0||t>f.t1)continue;if(f.side==='below'&&cb[x]>=0&&y>cb[x]+(f.gap||1))return true;if(f.side==='above'&&ct[x]>=0&&y<ct[x]-(f.gap||1))return true}return false};
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(M[y*w+x]||!want(x,y))continue;const q=[[x,y]],pix=[];M[y*w+x]=255;
  while(q.length){const[a,b]=q.pop();pix.push([a,b]);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=a+dx,ny=b+dy;if(nx<0||ny<0||nx>=w||ny>=h||M[ny*w+nx])continue;if(!want(nx,ny))continue;M[ny*w+nx]=255;q.push([nx,ny])}}
  if(pix.length<(o.minPix||5)){for(const[a,b]of pix)M[b*w+a]=0;continue}
  const id=comps.length+1;for(const[a,b]of pix)M[b*w+a]=id;
  // punto de union al cuerpo: los pixeles de la aleta pegados a la linea del cuerpo
  const xs=pix.map(p=>p[0]),cx=xs.reduce((s,v)=>s+v,0)/xs.length,t=1-cx/w,f=(o.fins||[]).find(f=>t>=f.t0&&t<=f.t1)||{};
  let px=0,py=0,n=0;for(const[a,b]of pix){const edge=f.side==='below'?b<=cb[a]+3:b>=ct[a]-3;if(edge){px+=a;py+=(f.side==='below'?cb[a]:ct[a]);n++}}
  if(!n){px=cx;py=f.side==='below'?Math.min(...pix.map(p=>p[1])):Math.max(...pix.map(p=>p[1]));n=1}
  comps.push({id,px:px/n,py:py/n,f,n:pix.length,x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...pix.map(p=>p[1])),y1:Math.max(...pix.map(p=>p[1]))})}
 return X[key]={w,h,A,M,comps,ct,cb}}
// funcion de mapeo inverso (destino -> origen) para un cuadro del ciclo u (0..1)
window.SWIMMAP=function(X,o,u){const an=anal(X,o),{w,h,A,M,comps}=an,TAU=2*Math.PI;
 const off=x=>{const t=1-x/w;let v=0;if(o.wave){const W=o.wave;v=W.A*h*Math.sin(TAU*u*(W.f||1)-t*(W.k||2))*Math.pow(t,W.p||2)}if(o.bob)v+=o.bob*Math.sin(TAU*u);return v};
 const x0=o.fishTail?o.fishTail*w:0,sc=o.fishTail?1-.24*(.5+.5*Math.sin(TAU*u*(o.tf||1))):1;
 const rot=comps.map(c=>{const f=c.f,th=(f.amp||20)*Math.PI/180*Math.sin(TAU*u*(f.fr||1)+(f.ph||0));return{c,cs:Math.cos(-th),sn:Math.sin(-th),dy:off(c.px)}});
 return (x,y)=>{
  for(const R of rot){const c=R.c,ax=x-c.px,ay=y-(c.py+R.dy),rx=c.px+R.cs*ax-R.sn*ay,ry=c.py+R.sn*ax+R.cs*ay,ix=Math.round(rx),iy=Math.round(ry);
   if(ix>=c.x0-1&&ix<=c.x1+1&&iy>=c.y0-1&&iy<=c.y1+1&&ix>=0&&iy>=0&&ix<w&&iy<h&&M[iy*w+ix]===c.id)return [ix,iy,o.dim||1]}
  let sx=x;if(x0&&x<x0){sx=x0-(x0-x)/sc;if(sx<0)return null}
  const sy=y-off(sx),ix=Math.round(sx),iy=Math.round(sy);if(!A(ix,iy))return null;if(M[iy*w+ix])return null;return [ix,iy,o.dim||1]}};
// configuracion por tipo de nadador
window.SWIMCFG=function(gait,mode,id){const sleep=mode==='sleep',mv=mode==='walk'||mode==='swim'?1:.55;if(sleep)return null;
 if(gait==='aq'){// ballenas, delfines, marsopas, manaties: aleta caudal arriba y abajo, aletas pectorales que remiegan
  const small=/kril|sepia|calamar|ajolote|morena/.test(id);if(small)return null;
  return {key:'aq',wave:{A:.25*mv,k:1.7,p:2.6,f:1},bob:.7*mv,fins:[{side:'below',t0:.12,t1:.62,amp:16*mv,ph:-.6,gap:1}],win:.16}}
 if(gait==='fish'){// peces y tiburones: cola de lado a lado (se ve como se achica), aletas pectorales y pelvicas que aletean
  return {key:'fi',fishTail:.36,tf:mv>.9?2:1,bob:.5,wave:{A:.04*mv,k:1.6,p:1.5},fins:[{side:'below',t0:.12,t1:.75,amp:18*mv,fr:mv>.9?2:1,ph:0,gap:1}],win:.14}}
 if(gait==='paddle'){// tortugas marinas: brazadas grandes con las aletas delanteras (arriba-abajo) y patas traseras que acompañan
  return {key:'tu',bob:1*mv,fins:[{side:'above',t0:0,t1:.6,amp:30*mv,ph:0,gap:1,fr:1},{side:'below',t0:0,t1:.6,amp:26*mv,ph:Math.PI,gap:1},{side:'below',t0:.6,t1:1,amp:14*mv,ph:.8,gap:1},{side:'above',t0:.6,t1:1,amp:14*mv,ph:.8+Math.PI,gap:1}],win:.2}}
 if(gait==='seal'){// focas y lobos marinos nadando: aletas traseras arriba-abajo y delanteras que reman
  return {key:'se',wave:{A:.16,k:2,p:1.8},bob:.5,fins:[{side:'below',t0:.1,t1:.55,amp:22,ph:-.5,gap:1}],win:.16}}
 if(gait==='peng'){// pingüino nadando: "vuela" bajo el agua con las aletas
  return {key:'pg',wave:{A:.06,k:1.5,p:1.6},bob:.8,fins:[{side:'above',t0:.15,t1:.75,amp:28,fr:1,gap:0},{side:'below',t0:.15,t1:.75,amp:28,fr:1,ph:Math.PI,gap:0}],win:.2,minPix:4}}
 return null};
}catch(err){console.warn('nado',err)}})();

/* ===== VIENTO Y FISICA DE LAS PLANTAS: ondulacion suave fila por fila, rafagas que cruzan el corral, plantas que se corren al pasar un animal ===== */
(function(){try{
['flores','girasoles','tulipanes','lavanda','helecho','rosal','arbustoflor','abedul','olivo','glicina','bonsai','dientedeleon','trebol','trebol4','huerta','arbolvida','arbolnavidad','farolchino','globitos','globo','seto','cactus','hongo','hongoluz'].forEach(d=>{if(typeof DMAP!=='undefined'&&DMAP[d])SWAY.add(d)});
const STIFF={seto:.25,cactus:.12,hongo:.2,hongoluz:.2,bonsai:.35,arbolnavidad:.6,arbolvida:.7,pino:.75};
const BOB=new Set(['globo','globitos']);
// viento: brisa suave + rafagas que cruzan el corral de izquierda a derecha cada tanto
let G={x:-9999,t0:-99,dur:1,amp:0};
window.WIND=function(x){const t=time;if(t-G.t0>G.dur+6+Math.random()*0){if(Math.random()<.004){G={x:0,t0:t,dur:(CW+400)/170,amp:.8+Math.random()*.7}}}
 const gx=-200+(t-G.t0)*170,gd=(x-gx)/140,gust=(t-G.t0<G.dur)?G.amp*Math.exp(-gd*gd):0;
 return .45*Math.sin(t*.9+x*.004)+.2*Math.sin(t*2.1+x*.011)+gust};
const PUSH={};
// piezas que se mueven (columpio, hamaca, campana, gong, molinete, veleta, estandarte, luces del carrusel)
const PT={},PTC={},ROT={};let PTT=0;
let PTOK=false;const ptInit=()=>{if(PTOK||typeof DECOIMG==='undefined'||typeof DMAP==='undefined')return;PTOK=true;for(const d in DECOIMG){const p=DECOIMG[d].pt;if(p&&DMAP[d]){PT[d]=p;SWAY.add(d)}}};ptInit();setTimeout(ptInit,1500);setTimeout(ptInit,5000);
const ptCan=d=>{if(PTC[d])return PTC[d];const p=PT[d],b=atob(p.d),u=new Uint8ClampedArray(b.length);for(let q=0;q<b.length;q++)u[q]=b.charCodeAt(q);const c=document.createElement('canvas');c.width=p.w;c.height=p.h;c.getContext('2d').putImageData(new ImageData(u,p.w,p.h),0,0);return PTC[d]=c};
function drawPart(sp,d,i,dx,dy,sz,ph){const D=DECOIMG[d],p=PT[d],c=ptCan(d),k=sz/sp.width,s=2*k;
 cx.drawImage(sp,dx,dy,sz,sz);
 const ax=dx+(D.x+2*p.px)*k,ay=dy+(D.y+2*p.py)*k,ox=dx+(D.x+2*p.x)*k,oy=dy+(D.y+2*p.y)*k,w=p.w*s,hh=p.h*s,wd=WIND(dx+sz/2),t=time;
 cx.save();cx.imageSmoothingEnabled=false;
 if(p.k==='pend'||p.k==='ham'||p.k==='bell'||p.k==='bell2'){
  let a;
  if(p.k==='pend')a=Math.sin(t*2.1+ph)*(.1+Math.min(.12,Math.abs(wd)*.08))+wd*.04;
  else if(p.k==='ham')a=Math.sin(t*1.3+ph)*.045+wd*.02;
  else{const g=Math.max(0,Math.abs(wd)-.55);a=Math.sin(t*(p.k==='bell'?3.4:2.4)+ph)*(.03+g*.22)}
  cx.translate(ax,ay);cx.rotate(a);cx.drawImage(c,ox-ax,oy-ay,w,hh)}
 else if(p.k==='spin'){const now=t;if(!ROT[i])ROT[i]={a:ph,t:now};const R=ROT[i],dt=Math.min(.1,Math.max(0,now-R.t));R.t=now;R.a+=dt*(1.6+Math.abs(wd)*7);
  cx.translate(ax,ay);cx.rotate(R.a);cx.drawImage(c,ox-ax,oy-ay,w,hh)}
 else if(p.k==='vane'){const th=Math.sin(t*.22+ph)*1.05+wd*.45;let sx=Math.cos(th);if(Math.abs(sx)<.2)sx=sx<0?-.2:.2;
  cx.translate(ax,0);cx.scale(sx,1);cx.drawImage(c,ox-ax,oy,w,hh)}
 else if(p.k==='flag'){const rows=p.h;for(let r=0;r<rows;r++){const f=r/rows,off=(Math.sin(t*2.6+ph-r*.35)*1.3+wd*1.2)*f*s;
   cx.drawImage(c,0,r,p.w,1,ox+off,oy+r*s,w,s+.5)}}
 else if(p.k==='lights'){const on=Math.floor(t*2.5+ph)%2;cx.globalCompositeOperation='lighter';
  cx.globalAlpha=.35+.25*Math.sin(t*5+ph);cx.drawImage(c,ox,oy,w,hh);
  if(on){cx.globalAlpha=.25;cx.drawImage(c,ox,oy,w,hh)}}
 cx.restore()}
drawSway=function(sp,dx,dy,sz,amp,ph){const i=Math.round(ph/1.7),d=(typeof S!=='undefined'&&S.deco)?S.deco[i]:'',st=STIFF[d]!=null?STIFF[d]:1,H=sp.height,k=sz/H,bx=dx+sz/2,base=dy+sz;
 if(PT[d]){drawPart(sp,d,i,dx,dy,sz,ph);return}
 if(BOB.has(d)){const by=Math.sin(time*1.3+ph)*2.2,sx=WIND(bx)*1.5;cx.save();cx.translate(bx+sx,base);cx.rotate(WIND(bx)*.04);cx.drawImage(sp,-sz/2,-sz+by,sz,sz);cx.restore();return}
 // animales que pasan rozando: la planta se corre para el otro lado y vuelve de a poco
 let p=PUSH[i]||0,want=0;if(typeof ents!=='undefined'&&sz<=110){for(const e of ents){if(e.av)continue;const ddx=bx-e.x,ddy=base-e.y;if(Math.abs(ddy)<14&&Math.abs(ddx)<sz*.35+6){want+=Math.sign(ddx||1)*(1-Math.abs(ddx)/(sz*.35+6))*3}}}
 p+=(want-p)*Math.min(1,.12);PUSH[i]=p;
 const w=WIND(bx)*amp*1.15*st,gz=Math.abs(WIND(bx))>1;
 if(gz&&Math.random()<.004*amp&&typeof leaves==='function')try{leaves(i,d,1)}catch(_){}
 // fila por fila (1 pixel del dibujo): la base queda fija y la copa se mueve mas, con un temblor fino de hojas
 const bb=sp.bb||{t:0},top=Math.max(0,Math.floor((bb.t||0)/34*H)),span=Math.max(1,H-top);
 for(let r=top;r<H;r++){const f=Math.pow(1-(r-top)/span,1.5),fl=Math.sin(time*3.2+ph+r*.35)*.35*amp*st*f;
  const off=(w+p)*f+fl;cx.drawImage(sp,0,r,sp.width,1,dx+off,dy+r*k,sz,k+.6)}};
}catch(err){console.warn('viento',err)}})();

/* ===== SOMBRAS: el sol real (o la luna) decide hacia donde y cuan larga cae la sombra de animales y decoraciones ===== */
(function(){try{
const rad=Math.PI/180;
function sunPos(d){const[lat,lon]=GEO;const jd=d.getTime()/864e5+2440587.5,n=jd-2451545,L=(280.46+.9856474*n)%360,g=(357.528+.9856003*n)%360*rad,lam=(L+1.915*Math.sin(g)+.02*Math.sin(2*g))*rad,eps=23.439*rad;
 const dec=Math.asin(Math.sin(eps)*Math.sin(lam)),ra=Math.atan2(Math.cos(eps)*Math.sin(lam),Math.cos(lam)),gmst=(280.46061837+360.98564736629*n)%360,ha=((gmst+lon)*rad-ra);
 const el=Math.asin(Math.sin(lat*rad)*Math.sin(dec)+Math.cos(lat*rad)*Math.cos(dec)*Math.cos(ha));
 const az=Math.atan2(Math.sin(ha),Math.cos(ha)*Math.sin(lat*rad)-Math.tan(dec)*Math.cos(lat*rad)); // desde el sur, positivo hacia el oeste
 return{el:el/rad,az}}
let C=null,T=-99;
window.SUNSH=function(){const now=typeof time!=='undefined'?time:0;if(C&&now-T<4&&now>=T)return C;T=now;
 const dn=typeof S!=='undefined'&&S?S.dayNight:0;
 if(dn===2){C={c:-.22,d:.3,a:.38};return C}
 if(dn!==1){C={c:-.55,d:.38,a:1};return C}
 let p;try{p=sunPos(new Date())}catch(_){p={el:40,az:.8}}
 const el=Math.max(-20,p.el),Ls=1/Math.tan(Math.max(4,el)*rad),Lc=Math.min(2.4,Math.max(.35,Ls)),sx=Math.sin(p.az);
 const day={c:-sx*Math.min(1.25,.42*Lc+.1),d:Math.min(.55,Math.max(.22,.16+.14*Lc)),a:1};
 const k=Math.min(1,Math.max(0,(el+3)/9)); // 1 = de dia, 0 = de noche (luna suave)
 C={c:day.c*k+(-.22)*(1-k),d:day.d*k+.3*(1-k),a:k+.38*(1-k)};return C};
const SIL=new WeakMap();
function silOf(sp){let c=SIL.get(sp);if(c)return c;c=document.createElement('canvas');c.width=sp.width;c.height=sp.height;const g=c.getContext('2d');g.drawImage(sp,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#2a2050';g.fillRect(0,0,c.width,c.height);SIL.set(sp,c);return c}
window.ASHAD=function(e,sp,X,Y,m,sw,lift,sink){const L=SUNSH(),lf=Math.min(1,Math.max(0,lift||0)/(30*m)),AK=e.av?sp.width/66:1,sm=cx.imageSmoothingEnabled;
 // sombra proyectada: la silueta del animal tirada sobre el piso
 if(L.a>.04&&!(e.sleep&&0)){cx.save();cx.imageSmoothingEnabled=false;cx.globalCompositeOperation='multiply';cx.globalAlpha=.62*L.a*(1-lf*.8);cx.translate(0,Y-1);cx.transform(1,0,L.c,L.d,0,0);
  cx.drawImage(silOf(sp),X-17*m*AK,-33*m*AK+(sink||0)+1,34*m*AK,34*m*AK);cx.restore()}
 // sombra de contacto: oscura y nitida justo debajo de las patas
 const rx=Math.max(4,sw*m*.4*AK*(1-lf*.45)),ry=Math.max(1.6,(1.1+m*.8)*(1-lf*.3));
 cx.fillStyle=`rgba(20,12,34,${.24*(1-lf*.5)})`;cx.beginPath();cx.ellipse(Math.round(X),Math.round(Y-1),Math.round(rx),ry,0,0,7);cx.fill();
 cx.fillStyle=`rgba(20,12,34,${.26*(1-lf*.6)})`;cx.beginPath();cx.ellipse(Math.round(X),Math.round(Y-1),Math.round(rx*.62),Math.max(1,ry*.6),0,0,7);cx.fill();
 cx.imageSmoothingEnabled=sm};
}catch(err){console.warn('sombras',err)}})();

/* ===== ORILLAS: agua poco profunda turquesa cerca de la costa, espuma en el borde y arena mojada del lado de tierra ===== */
(function(){try{if(typeof buildGround!=='function')return;const _bg=buildGround;
buildGround=function(){_bg.apply(this,arguments);try{shore()}catch(e){console.warn('orillas',e)}};
function shore(){if(typeof groundC==='undefined'||!groundC||typeof WM==='undefined'||!WM)return;
 const W=WMW,H=WMH,N=W*H,D=new Int16Array(N).fill(99),L=new Int16Array(N).fill(99),q=[],q2=[];
 // distancia (en celdas) del agua a la tierra mas cercana, y de la tierra al agua
 for(let i=0;i<N;i++){const x=i%W,y=(i/W)|0;if(!WM[i])continue;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=H)continue;const j=yy*W+xx;if(!WM[j]){if(D[i]>1){D[i]=1;q.push(i)}if(L[j]>1){L[j]=1;q2.push(j)}}}}
 const grow=(Q,A,isW,max)=>{for(let h=0;h<Q.length;h++){const i=Q[h],x=i%W,y=(i/W)|0;if(A[i]>=max)continue;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=H)continue;const j=yy*W+xx;if(!!WM[j]!==isW)continue;if(A[j]>A[i]+1){A[j]=A[i]+1;Q.push(j)}}}};
 grow(q,D,true,9);grow(q2,L,false,4);
 const g=groundC.getContext('2d');g.save();
 for(let i=0;i<N;i++){const x=ML+(i%W)*U,y=MT+((i/W)|0)*U,n=rnd(i*13+7);
  if(WM[i]){const d=D[i];if(d>8)continue;
   // poco profundo: mas claro y turquesa, con un borde irregular
   const a=Math.max(0,.22*(1-(d-1+n*1.3)/8));if(a>0){g.fillStyle=`rgba(110,215,225,${a})`;g.fillRect(x,y,U,U)}
   }
  else{const d=L[i];if(d>3)continue;
   // tierra mojada junto al agua
   g.fillStyle=`rgba(70,45,25,${d===1?.32:d===2?.2+.06*n:.1})`;g.fillRect(x,y,U,U)}}
 g.restore()}
}catch(err){console.warn('orillas',err)}})();

/* ===== CETACEOS FUERA DEL AGUA =====
   Cada tanto, quietos, hacen algo que en la vida real se ve desde la superficie:
   - salto (breach): sale casi vertical, gira y cae de espalda con un chapuzon enorme.
   - espiar (spyhop): asoma la cabeza vertical y mira alrededor.
   - coletazo: se sumerge de cabeza levantando la aleta caudal y la golpea contra el agua. */
window.CETB={jorobada:['breach','breach','fluke','spy'],francaaustral:['breach','fluke','spy','fluke'],ballenafrancanorte:['breach','fluke','fluke'],francapacifico:['breach','fluke','fluke'],
 cachalote:['breach','fluke','fluke'],orca:['breach','spy','spy'],falsaorca:['breach'],minke:['breach'],ballenagris:['spy','fluke','breach'],ballenaboreal:['fluke','spy'],
 ballenaazul:['fluke'],ballenaazulantartica:['fluke'],rorcual:['fluke'],rorcualsei:['fluke'],beluga:['spy'],narval:['spy'],calderon:['spy','breach'],zifioarnoux:['fluke']};
const CETD={breach:3.4,spy:5,fluke:3.8};
const _gx4=GXF;window.GXF=GXF=function(e,t,af,inW,lift){const r=_gx4(e,t,af,inW,lift);e._bz=null;
 const L=!e.av&&e.mov==='a'&&CETB[e.id];if(!L||e.sleep){e._bh=null;return r}
 if(e.sd==null)e.sd=Math.random()*1000;
 if(!e._bh){if(e._bhN==null)e._bhN=t+6+(e.sd%22);if(t<e._bhN||e.moving||e.act)return r;e._bh={k:L[Math.floor(Math.random()*L.length)],t0:t}}
 const B=e._bh;if(t<B.t0)B.t0=t;const q=(t-B.t0)/CETD[B.k];if(q>=1){e._bh=null;e._bhN=t+28+Math.random()*40;return r}
 e.wait=Math.max(e.wait||0,.3);e.tgt=null;
 const m=e.m||1,Lw=Math.min(30*m,260),dir=e.flip?-1:1,D=Math.PI/180,ez=p=>1-(1-p)*(1-p),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 const once=(k,f)=>{if(!B[k]){B[k]=1;try{f()}catch(_){}}};let ang=0,lf=0,px=0;
 if(B.k==='breach'){
  /* sube casi vertical desde abajo (sale ~2/3 del cuerpo), gira en el aire y cae de espalda */
  if(q<.34){const p=ez(q/.34);ang=78;lf=-Lw*.55+Lw*.68*p;if(lf>-Lw*.45)once('a',()=>jumpSplash(e.x,e.y-2,Lw*.5,m,1.3))}
  else if(q<.46){const p=(q-.34)/.12;ang=78+24*p;lf=Lw*.13+Lw*.02*Math.sin(Math.PI*p)}
  else if(q<.72){const p=(q-.46)/.26;ang=102+48*p;lf=Lw*.13-Lw*.75*p*p;if(lf<-Lw*.12)once('b',()=>{jumpSplash(e.x-dir*Lw*.12,e.y-2,Lw*1.2,m,2.4);jumpSplash(e.x+dir*Lw*.18,e.y-2,Lw*.7,m,1.4);for(let i=0;i<4;i++)AMB.push({k:'rip',x:e.x,y:e.y-2,r0:Lw*(.2+i*.14),t:-i*.2,life:1.6})})}
  else{ang=150;lf=-Lw*.8}
  px=-dir*Lw*.04}
 else if(B.k==='spy'){
  /* asoma la cabeza vertical, mira a los costados y se vuelve a hundir derecho */
  const mid=q>.2&&q<.8,up=q<.2?ez(q/.2):1,dn=q>.8?ez((q-.8)/.2):0,sw=mid?Math.sin((t-B.t0)*1.6)*4:0;
  ang=84+sw;lf=-Lw*.62+Lw*.47*up-Lw*.5*dn+(mid?Math.sin((t-B.t0)*2.2)*m*.6:0);px=dir*Lw*.1;
  if(q>.08)once('a',()=>jumpSplash(e.x+dir*Lw*.1,e.y-2,Lw*.35,m,.8));if(q>.84)once('b',()=>jumpSplash(e.x+dir*Lw*.1,e.y-2,Lw*.3,m,.6))}
 else if(B.k==='fluke'){
  /* arquea el lomo, se sumerge de cabeza levantando la cola y la golpea contra el agua */
  let a2=0;if(q<.3){const p=ez(q/.3);a2=72*p;lf=-Lw*.05-Lw*.2*p}else if(q<.58){a2=72+Math.sin((t-B.t0)*2)*5;lf=-Lw*.25}
  else if(q<.66){const p=(q-.58)/.08;a2=72-40*p;lf=-Lw*.25-Lw*.05*p;if(p>.85)once('b',()=>{jumpSplash(e.x-dir*Lw*.22,e.y-2,Lw*.9,m,1.9);AMB.push({k:'rip',x:e.x-dir*Lw*.22,y:e.y-2,r0:Lw*.4,t:0,life:1.4})})}
  else{const p=(q-.66)/.34;a2=32+40*ez(Math.min(1,p*2));lf=-Lw*.3-Lw*.5*ez(p)}
  if(q>.05)once('a',()=>jumpSplash(e.x,e.y-2,Lw*.4,m,.7));
  ang=-a2;px=-dir*Lw*.08}
 e._bz={r:-dir*ang*D,lift:lf,px,bz:1,wx:px};return r};

/* ===== AVES QUE PICOTEAN EL SUELO: gallinas, palomas, patos y gansos en tierra, ñandúes... =====
   Quietas, cada tanto bajan el cuerpo y dan 2 a 4 picotazos rápidos (se inclinan desde las patas). */
window.PECK=(function(){const s={};
 'gallina bankiva gallinaguinea gallinaseda gallopradera codorniz faisan faisandorado monal urogallo lagopodo pavo pavoocelado pavoreal paloma palomacoronada palomaantartica ganga hornero tero avefria chorlitejo vuelvepiedras kakapo takahe kiwi canario escribano cardenalcomun pinzonmanglar chova abubilla calaoterrestre correcaminos secretario gallareta'.split(' ').forEach(k=>s[k]=30);
 'pato patocriollo ganso gansoemperador gansoindio gansoross ansarchico ansarnival barnacla cauquen nene chaja'.split(' ').forEach(k=>s[k]=24);
 'avestruz nandu suri emu casuario avutarda avutardakori hubara'.split(' ').forEach(k=>s[k]=14);
 return s})();
const _gx5=GXF;window.GXF=GXF=function(e,t,af,inW,lift){const r=_gx5(e,t,af,inW,lift);e._pz=null;
 const A=PECK[e.id];if(!A||e.av||e.moving||e.sleep||e.act||inW||(r&&r[1]>.5)||(r&&r[0]!==0&&r[0]<60))return r;
 if(e.sd==null)e.sd=Math.random()*1000;
 const per=5+(e.sd%5),q=(t+e.sd)%per,n=2+Math.floor(e.sd%3),pk=.34;if(q>n*pk+.25)return r;
 let a=0;if(q<.12)a=q/.12*.35;else{const u=q-.12,k=Math.floor(u/pk),v=(u%pk)/pk;if(k>=n){const w=Math.min(1,(u-n*pk)/.13);a=.35*(1-w)}else a=v<.28?.35+.65*(v/.28):v<.42?1:.35+.65*(1-(v-.42)/.58)}
 const dir=e.flip?-1:1;e._pz={r:dir*A*a*Math.PI/180,px:dir*2*(e.m||1)*a};
 if(a>.97&&!e._pk){e._pk=1;if(typeof AMB!=='undefined'&&Math.random()<.5)AMB.push({k:'sm',x:e.x+dir*(6+4*(e.m||1)),y:e.y-1,vy:-3,t:0,life:.35,col:'rgba(200,182,140,.35)'})}else if(a<.9)e._pk=0;
 return r};

/* ===== PASTAR SIN SALTOS: al bajar y subir la cabeza el cuerpo acompaña un poquito, así el cambio de dibujo no se ve de golpe ===== */
const _gx6=GXF;window.GXF=GXF=function(e,t,af,inW,lift){const r=_gx6(e,t,af,inW,lift);
 if(e.av||e._pz||e._bz||!r||r[0]!==0||e.moving||e.sleep||inW||!window.GRZOK||!GRZOK(e.id))return r;
 const o=IMGSPR[e.id];if(!o||!o.a||!o.a.graze)return r;let sd=0;for(const ch of e.id)sd=(sd*31+ch.charCodeAt(0))%997;
 const P=o.a.graze>=30?30:40,G=o.a.graze>=30?7:3.5,T=performance.now()/1000,q=(T+sd)%P,dir=e.flip?-1:1;let a=0;
 if(q>P-.32)a=9*((q-(P-.32))/.32);else if(q<.3)a=6*(1-q/.3);else if(q>G-.28&&q<G)a=-5*((q-(G-.28))/.28);else if(q>=G&&q<G+.3)a=7*(1-(q-G)/.3);
 if(a)e._pz={r:dir*a*Math.PI/180};return r};
