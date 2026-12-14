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

