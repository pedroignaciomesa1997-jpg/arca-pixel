/* ===== PERSONAJE NUEVO: capas dibujadas con Gemini (cuerpo, cabeza con peinado, barbas, sombreros y accesorios) ===== */
(function(){try{if(typeof AVGEM==='undefined')return;const _ac=avatarCanvas;
const hx=c=>{c=String(c||'#888888').replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');return[parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)]};
const dec=o=>{if(o._d)return o._d;const L=o.L,C=o.C;let ci=0;const v=new Array(L.length);for(let i=0;i<L.length;i++){const l=L[i];if(l==='.')continue;if(l==='f'){v[i]=hx(C.substr(ci,6));ci+=6}else{v[i]=parseInt(C.substr(ci,2),16);ci+=2}}return o._d={L,v}};
const ref=(o,l)=>{const R=o._ref||(o._ref={});if(R[l])return R[l];let s=0,n=0;const d=dec(o);for(let i=0;i<d.L.length;i++)if(d.L[i]===l&&(l!=='h'||d.v[i]>=70)){s+=d.v[i];n++}return R[l]=n?s/n*(l==='h'?1.06:1):200};
const shade=(c,r)=>r<=1?c.map(v=>v*r):c.map(v=>v+(255-v)*Math.min(1,(r-1)*.9));
const objC={};function objCanvas(o,tint){const key=(o._id||'')+'|'+tint;if(objC[key])return objC[key];const p=o.p.split(',');const cv=document.createElement('canvas');cv.width=o.w;cv.height=o.h;const g=cv.getContext('2d'),im=g.createImageData(o.w,o.h);const tc=tint?hx(tint):null;
  for(let i=0;i<p.length;i++){const q=p[i];if(!q)continue;let c;if(q[0]==='g'){const v=parseInt(q.slice(1),16);c=tc?shade(tc,v/175):[60,190,60]}else c=hx(q);im.data[i*4]=c[0];im.data[i*4+1]=c[1];im.data[i*4+2]=c[2];im.data[i*4+3]=255}
  g.putImageData(im,0,0);return objC[key]=cv}
for(const c of['hat','acc'])for(const k in AVGEM[c])AVGEM[c][k]._id=c+k;
/* como va cada sombrero: [ancho relativo a la cara, tipo, posicion vertical] */
const HP={};const set=(ids,v)=>ids.split(' ').forEach(i=>HP[i]=v);
set('visera',[1.15,'cap',.4,.78]);set('gorra gorraroja gorraverde gorro pompon boina boinaroja casco casco_bici bombero gladiador piluso pescador safari rana',[1.22,'cap',.36,.62]);
set('casco_bici',[1.22,'cap',.5,.62]);set('galera copamorada',[1.0,'cap',.3]);set('bruja',[1.5,'cap',.33]);set('mago',[1.25,'cap',.32]);set('chef',[1.05,'cap',.32]);set('navidad',[1.2,'cap',.34]);set('bombin',[1.12,'cap',.3]);
set('vaquero',[1.75,'cap',.33]);set('paja',[1.85,'cap',.33]);set('mexicano',[2.1,'cap',.35]);set('pirata',[1.5,'cap',.32]);set('fiesta',[.62,'top',.02]);
set('gatito oso zorro conejo diablo antenas vincha',[1.25,'band',.56]);set('reno',[1.6,'band',.5]);set('unicornio',[1.1,'band',.56]);set('bandana',[1.2,'cap',.36]);set('vikingo',[1.3,'cap',.3]);set('gladiador',[1.3,'cap',.32]);
set('tiara corona coronahielo coronafuego',[.95,'crown',0]);set('coronaflores',[1.15,'crown',0,.5]);set('flor',[.8,'side',.18]);set('aureola',[1.0,'halo',-.08]);
set('auriculares gamer',[1.5,'around',.42]);set('astronauta',[1.75,'helmet',.47]);
/* accesorios: [ancho, ancla, posicion] */
const AP={};const sa=(ids,v)=>ids.split(' ').forEach(i=>AP[i]=v);
sa('lentes anteojos lentesredondos aviador lentes3d lentescorazon lentesestrella visor',[1.05,'eye',0]);sa('antifaz',[1.1,'eye',0]);sa('parche',[1.0,'eye',0]);sa('monoculo',[.5,'eyeR',0]);
sa('barbijo',[.82,'mouth',0]);sa('nariz',[.2,'nose',0]);sa('pecas',[.72,'cheek',0]);sa('lunar',[.11,'cheekR',0]);sa('curita',[.34,'cheekR',0]);sa('aros',[.3,'ears',0]);
sa('collar',[.55,'neck',0]);sa('perlas',[.72,'neck',0]);sa('medalla',[.42,'neck',0]);sa('corbata',[.26,'neck',0]);sa('monio',[.52,'neck',0]);sa('bufanda',[.95,'neck',0]);sa('panuelo',[.7,'neck',0]);
sa('capa',[1.5,'back',0]);sa('mochila',[1.0,'pack',0]);sa('alas alasmurcielago alasmariposa alasdragon',[2.6,'wings',0]);
sa('espada',[.36,'handR',0]);sa('varita',[.46,'handR',0]);sa('paraguas',[.3,'handR',0]);sa('globo',[.5,'handR',0]);sa('escudo',[.72,'handL',0]);sa('guitarra',[.62,'guitar',0]);
const HA={gorraroja:'gorra',gorraverde:'gorra',boinaroja:'boina',copamorada:'galera'};const hatO=k=>AVGEM.hat[k]||AVGEM.hat[HA[k]];
const FACEH=new Set(['barba','bigote','bigoterizado','candado','barbalarga']);
function draw(av){
  const B=AVGEM.body[av.gen==='m'&&AVGEM.body.m?'m':'h'],A=B.anc,BD=dec(B.b);
  const sh=avItem('tpat',av.shirt)||{id:'lisa',pat:'lisa'},tpat=sh.pat||'lisa';
  const s=hx(SKINS[av.skin]),t=itemCol('tpat',sh,av)||CLOTH[4];
  const PI=avItem('pants',av.pantsId)||{id:'base'},SI=avItem('shoes',av.shoesId)||{id:'base'},PC=itemCol('pants',PI,av)||'#5a6a3a',SC=itemCol('shoes',SI,av)||'#e8403a';
  const HI=avItem('hair',av.hair),HC=HCOL[av.hc]||'#5a3825';
  const H=AVGEM.hair[av.hair]||AVGEM.hair.corto||AVGEM.hair.pelado,HD=dec(H),BALD=AVGEM.hair.pelado,F=BALD.f;
  const fw=F.r-F.l+1,fh=F.b-F.t+1,fcx=(F.l+F.r+1)/2;
  const rS=ref(B.b,'s'),rW=ref(B.b,'g'),rN=ref(B.b,'n'),rH=ref(H,'h')||170;
  const px=new Array(72*72).fill(null),kind=new Array(72*72).fill('');
  const sw=A.sr-A.sl+1,shh=Math.max(1,A.sb-A.st+1),pw=A.pr-A.pl+1,ph=Math.max(1,A.pb-A.pt+1);
  const tcol=(x,y)=>{const gx=3+Math.floor((x-A.sl)/sw*10),gy=8+Math.min(3,Math.floor((y-A.st)/shh*4));let c;
    if(TPAL[tpat])c=TPAL[tpat](t,gx,gy);else c=tpat==='dorada'?(gy%2?'#f2c040':'#ffd860'):tpat==='cuadros'?((gx%2===gy%2)?dk(t,.24):t):(tpat==='rayas'&&gy%2===1)?dk(t,.3):t;
    const ov=TP_OV[tpat];if(ov&&ov[gy]){const k=ov[gy][gx];if(k&&k!=='.'){const m={y:'#ffd84a',F:'#f07ab0',W:'#f2ead8',V:'#3a3a46',p:PC,Y:'#ffd84a'};if(m[k])c=m[k]}}return c};
  // cuerpo
  for(let i=0;i<5184;i++){const l=BD.L[i];if(l==='.')continue;const x=i%72,y=(i/72)|0,v=BD.v[i];let c;
    if(l==='s')c=shade(s,v/rS);
    else if(l==='g'){if(y>=A.pt){const gx=4+Math.floor((x-A.pl)/pw*8);const b=SI.pat==='rainbow'?RAINB[(gx+y)%6]:SPAT[SI.pat]?SPAT[SI.pat](SC,gx,15,SKINS[av.skin]):SC;c=shade(hx(b),v/rW)}else c=shade(hx(tcol(x,y)),v/rW)}
    else if(l==='n'){const gx=5+Math.floor((x-A.pl)/pw*6),gy=12+Math.min(2,Math.floor((y-A.pt)/ph*3));
      if((PI.pat==='short'&&gy>=13)||(PI.pat==='bermuda'&&gy>=14))c=shade(s,(v/rN)*.9);else{const b=PI.pat==='camo'?camo(gx,gy,PC):PPAT[PI.pat]?PPAT[PI.pat](PC,gx,gy):PC;c=shade(hx(b),v/rN)}}
    else if(l==='f')c=v;else continue;px[i]=c;kind[i]='b'}
  // sombrero: donde va y que pelo tapa
  let hat=null;const hp=av.hat&&av.hat!=='none'&&hatO(av.hat)?(HP[av.hat]||HP[HA[av.hat]]||[1.35,'cap',.28]):null;
  // contorno real de la cabeza con este peinado (para que el sombrero se adapte)
  let hTop=F.t;const hRow=y=>{let l=99,r=-1;for(let x=0;x<72;x++){const q=HD.L[y*72+x];if(q==='h'||q==='s'||q==='f'){if(x<l)l=x;if(x>r)r=x}}return r<0?null:[l,r]};
  for(let y=0;y<72;y++){if(hRow(y)){hTop=y;break}}
  const hW=y=>{const r=hRow(Math.max(0,Math.min(71,Math.round(y))));return r?r[1]-r[0]+1:fw},hC=y=>{const r=hRow(Math.max(0,Math.min(71,Math.round(y))));return r?(r[0]+r[1]+1)/2:fcx};
  if(hp){const o=hatO(av.hat),ty=hp[1];let brim,w,cx=fcx;
    if(ty==='cap'){brim=F.t+fh*hp[2];w=Math.max(fw*hp[0],hW(brim-1)*1.06*Math.max(1,hp[0]/1.25))}
    else if(ty==='helmet'){brim=F.t+fh*hp[2];w=Math.max(fw*hp[0],hW(F.t+fh*.4)*1.3)}
    else if(ty==='around'){brim=F.t+fh*hp[2];w=Math.max(fw*hp[0],hW(brim)*1.12)}
    else if(ty==='band'){brim=F.t+fh*hp[2];w=Math.max(fw*hp[0],hW(F.t+fh*.25)*1.04*hp[0]/1.25)}
    else if(ty==='halo'){brim=hTop-1;w=fw*hp[0]}
    else if(ty==='crown'){w=Math.max(fw*hp[0],hW(hTop+4)*.95*hp[0]);cx=hC(hTop+4)}
    else{brim=F.t+fh*hp[2];w=fw*hp[0]}
    w=Math.max(4,Math.round(w));let h=Math.max(2,Math.round(o.h*w/o.w*(hp[3]||1)));let x0=Math.round(cx-w/2),y0;
    if(ty==='around'||ty==='helmet')y0=Math.round(brim-h/2);
    else if(ty==='side'){const r=hRow(Math.round(hTop+3))||[F.l,F.r];x0=Math.round(r[1]-w*.55);y0=Math.round(hTop+2-h*.6)}
    else if(ty==='top'){y0=Math.round(hTop-h+3)}
    else if(ty==='halo'){y0=Math.round(hTop-h*.8)}
    else if(ty==='crown'){y0=Math.round(hTop+(hp[3]?h*.55:3)-h)}
    else y0=Math.round(brim-h);
    // si no entra arriba, lo achato un poco (nunca queda cortado)
    if(y0<0){const bot=y0+h;h=Math.max(3,bot);y0=bot-h}
    hat={o,w,h,x0,y0,type:ty}}
  // cabeza con peinado
  const hcol=(x,y)=>HI&&HI.pat&&HPAT[HI.pat]?HPAT[HI.pat](HC,(x>>2),(y>>2)):HC;
  for(let i=0;i<5184;i++){const l=HD.L[i];if(l==='.')continue;const x=i%72,y=(i/72)|0,v=HD.v[i];let c;
    if(hat&&(hat.type==='cap'||hat.type==='helmet')&&l==='h'&&y<hat.y0+hat.h-1&&x>=hat.x0-1&&x<=hat.x0+hat.w)continue;
    if(l==='s')c=shade(s,v/rS);else if(l==='h')c=v<70?shade(hx(hcol(x,y)),.38):shade(hx(hcol(x,y)),Math.pow(v/rH,1.05));else if(l==='f')c=v;else if(l==='g')c=shade(hx(t),v/rW);else continue;
    px[i]=c;kind[i]=l==='h'?'h':'H'}
  // pestañas para la chica: una rayita en la punta de afuera de cada ojo (sin salirse de la cara)
  if(av.gen==='m'){const ey=(H.f&&H.f.ey)||F.ey,cx0=Math.round(fcx);const dark=i=>{const c=px[i];return c&&HD.L[i]==='f'&&(c[0]+c[1]+c[2])<330};
   for(const side of[-1,1]){let ex=-1;for(let d=1;d<fw/2-2;d++){const x=cx0+side*d;let hit=false;for(const yy of[ey-1,ey,ey+1])if(dark(yy*72+x))hit=true;if(hit)ex=x}
    if(ex>=0){const a=(ey-1)*72+ex+side,b=(ey-2)*72+ex+side;if(kind[a]==='H')px[a]=[34,22,28];if(kind[b]==='H'&&HD.L[b]==='s')px[b]=[34,22,28]}}}
  // pieles oscuras: los ojos se perdian; brillito claro en cada pupila para que se lean
  {const sc=hx(SKINS[av.skin]||'#d9a066'),lum=sc[0]*.3+sc[1]*.59+sc[2]*.11;
   if(lum<120){const ey=(H.f&&H.f.ey)||F.ey,cx0=Math.round(fcx);
    for(const side of[-1,1]){let best=-1,bv=1e9;for(let d=2;d<fw/2-1;d++){const x=cx0+side*d;for(const yy of[ey-1,ey,ey+1]){const i=yy*72+x,c=px[i];if(c&&kind[i]==='H'&&HD.L[i]==='f'){const v=c[0]+c[1]+c[2];if(v<bv){bv=v;best=i}}}}
     if(best>=0){px[best]=[238,232,226];const o=best+72;if(px[o]&&kind[o]==='H'&&HD.L[o]==='f')px[o]=[20,12,14]}}}}
  if(av.acc==='pecas'){const sc=shade(s,.55);const cy=Math.round(F.ey+3);for(const side of[-1,1]){const cx=Math.round(fcx+side*fw*.27);for(const[dx,dy]of[[-1,0],[1,0],[0,1],[side*2,-1],[-side,-1],[side,1]]){const i=(cy+dy)*72+cx+dx;if(px[i]&&kind[i]==='H'&&HD.L[i]==='s')px[i]=sc}}}
  // barbas y bigotes (color del pelo)
  if(FACEH.has(av.acc)&&AVGEM.face[av.acc]){const FO=AVGEM.face[av.acc],FD=dec(FO),ff=FO.f||F;const dx=Math.round(fcx-(ff.l+ff.r+1)/2),dy=Math.round(F.t-ff.t),rF=(()=>{let a=0,n=0;for(let i=0;i<5184;i++)if(FD.L[i]==='h'&&FD.v[i]>=70){a+=FD.v[i];n++}return n?a/n*1.08:170})();
    for(let i=0;i<5184;i++){if(FD.L[i]!=='h')continue;const x=i%72+dx,y=((i/72)|0)+dy;if(x<0||y<0||x>71||y>71)continue;const v=FD.v[i];px[y*72+x]=v<70?shade(hx(HC),.38):shade(hx(HC),v/rF);kind[y*72+x]='h'}}
  const cv=document.createElement('canvas');cv.width=cv.height=72;const g=cv.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=false;
  // accesorios de atras (capa, alas, mochila)
  const ap=av.acc&&AVGEM.acc[av.acc]?(AP[av.acc]||[.6,'neck',0]):null;const neckY=A.neck,bcx=(A.sl+A.sr+1)/2;
  const putObj=(o,w,x0,y0,tint)=>{const h=Math.max(1,Math.round(o.h*w/o.w));g.drawImage(objCanvas(o,tint),Math.round(x0),Math.round(y0),w,h);return h};
  const accDraw=(front)=>{if(!ap)return;const o=AVGEM.acc[av.acc],typ=ap[1];const back=typ==='back'||typ==='wings'||typ==='pack';
    if(typ==='pack'&&front){// tiras de la mochila por delante
      const oc=objCanvas(o,null),sc=oc.getContext('2d').getImageData(Math.round(o.w*.5),Math.round(o.h*.45),1,1).data,col=`rgb(${sc[0]*.8|0},${sc[1]*.8|0},${sc[2]*.8|0})`;g.fillStyle=col;
      for(const xx of[A.sl+Math.round(sw*.22),A.sr-Math.round(sw*.22)]){g.fillRect(xx,neckY,1,Math.round(shh*.8))}return}
    if(typ==='ears'&&front){const oc=objCanvas(o,null),hw=oc.width/2,ww=Math.max(3,Math.round(fw*ap[0])),hh=Math.max(3,Math.round(oc.height*ww/hw)),yy=Math.round(F.t+fh*.62);
      g.drawImage(oc,0,0,hw,oc.height,F.l-Math.round(ww*.6),yy,ww,hh);g.drawImage(oc,hw,0,hw,oc.height,F.r+1-Math.round(ww*.4),yy,ww,hh);return}
    if(typ==='ears')return;
    if(typ==='guitar'&&front){const oc=objCanvas(o,null),ww=Math.max(4,Math.round(sw*ap[0])),hh=Math.round(oc.height*ww/oc.width);g.save();g.translate(bcx,A.st+shh*.75);g.rotate(-.75);g.drawImage(oc,-ww/2,-hh*.62,ww,hh);g.restore();return}
    if(typ==='guitar')return;
    if(back===front)return;
    let w=Math.max(3,Math.round((typ==='wings'||typ==='back'||typ==='pack'||typ==='neck'||typ==='front'||typ==='handL'||typ==='handR'?sw:fw)*ap[0])),h=Math.max(1,Math.round(o.h*w/o.w)),x=fcx-w/2,y;
    if(typ==='eye')y=F.ey-h/2;else if(typ==='eyeR'){x=fcx+fw*.04;y=F.ey-h*.62}else if(typ==='mouth')y=F.t+fh*.8-h/2;else if(typ==='nose')y=F.t+fh*.7-h/2;else if(typ==='cheek')y=F.t+fh*.72-h/2;
    else if(typ==='cheekR'){x=fcx+fw*.26-w/2;y=F.ey+3.5-h/2}else if(typ==='ear')y=F.t+fh*.72-h/2;else if(typ==='neck'){x=bcx-w/2;y=neckY-1}else if(typ==='front'){x=bcx-w/2;y=A.st+shh*.2}
    else if(typ==='back'){x=bcx-w/2;y=neckY}else if(typ==='pack'){x=A.sr-w*.5;y=neckY+1}else if(typ==='wings'){x=bcx-w/2;y=neckY-h*.45}else if(typ==='handR'){x=A.sr-w*.2;y=A.pt-h*.85}else if(typ==='handL'){x=A.sl-w*.75;y=A.st+shh*.3}
    putObj(o,w,x,y,null)};
  accDraw(false);
  const im=g.createImageData(72,72);for(let i=0;i<5184;i++){const c=px[i];if(!c)continue;im.data[i*4]=c[0];im.data[i*4+1]=c[1];im.data[i*4+2]=c[2];im.data[i*4+3]=255}
  const tmp=document.createElement('canvas');tmp.width=tmp.height=72;tmp.getContext('2d').putImageData(im,0,0);g.drawImage(tmp,0,0);
  if(hat){const hi=avItem('hat',av.hat)||{};const tint=av.hat==='gatito'?HC:(colOf(hi.col)||'#3c8de0');const oc=objCanvas(hat.o,tint);
    if(hat.type==='around'){// auriculares: cada almohadilla en su oreja, la vincha estirada arriba
      const ow=oc.width,cw=Math.round(ow*.36),cwD=Math.max(3,Math.round(hat.w*.3)),gl=Math.round(F.l-cwD*.55),gr=Math.round(F.r+1-cwD*.45);
      g.drawImage(oc,0,0,cw,oc.height,gl,Math.round(hat.y0),cwD,hat.h);g.drawImage(oc,ow-cw,0,cw,oc.height,gr,Math.round(hat.y0),cwD,hat.h);
      g.drawImage(oc,cw,0,ow-2*cw,oc.height*.4,gl+cwD,Math.round(hat.y0),Math.max(1,gr-gl-cwD),Math.round(hat.h*.4))}
    else g.drawImage(oc,Math.round(hat.x0),Math.round(hat.y0),hat.w,hat.h)}
  accDraw(true);
  // contorno oscuro y caja
  const d=g.getImageData(0,0,72,72),D=d.data,O=new Uint8ClampedArray(D);let T=72,Lb=72,R=0;
  for(let y=0;y<72;y++)for(let x=0;x<72;x++){const i=(y*72+x)*4;if(D[i+3]>100){if(y<T)T=y;if(x<Lb)Lb=x;if(x>R)R=x;continue}
    let nc=null;for(const[dx,dy]of[[0,1],[-1,0],[1,0],[0,-1]]){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>71||yy>71)continue;const j=(yy*72+xx)*4;if(D[j+3]>100){nc=[D[j],D[j+1],D[j+2]];break}}
    if(nc){O[i]=nc[0]*.22+10;O[i+1]=nc[1]*.2+8;O[i+2]=nc[2]*.22+14;O[i+3]=255}}
  for(let i=0;i<D.length;i+=4)if(D[i+3]>0&&D[i+3]<=100)O[i+3]=0;
  g.putImageData(new ImageData(O,72,72),0,0);
  // alto y ancho del cuerpo
  // parpadeo: misma figura con los ojos cerrados (si nada tapa los ojos)
  let bl=null;if(!(ap&&(ap[1]==='eye'||ap[1]==='eyeR'))&&!(hat&&hat.type==='helmet')){const ey=F.ey,pts=[];
    for(let y=ey-3;y<=ey+2;y++)for(let x=F.l+1;x<F.r;x++){const i=y*72+x;if(kind[i]==='H'&&HD.L[i]==='f')pts.push([x,y])}
    if(pts.length>=2){bl=document.createElement('canvas');bl.width=bl.height=72;const gb=bl.getContext('2d');gb.drawImage(cv,0,0);const bd=gb.getImageData(0,0,72,72),B2=bd.data,D0=g.getImageData(0,0,72,72).data;
      const sk=shade(s,.97),ln=shade(s,.45);let maxY=0;pts.forEach(p=>{if(p[1]>maxY)maxY=p[1]});
      for(const[x,y]of pts){const q=(y*72+x)*4,c=px[y*72+x];if(!c||Math.abs(D0[q]-c[0])>6||Math.abs(D0[q+1]-c[1])>6)continue;const lc=y===maxY-1?ln:sk;B2[q]=lc[0];B2[q+1]=lc[1];B2[q+2]=lc[2]}
      gb.putImageData(bd,0,0)}}
  const wl=Math.max(-2,Math.min(2,av.anc|0)),hl=Math.max(-2,Math.min(2,av.alt|0));
  const stretch=src=>{if(!(wl||hl))return src;const c2=document.createElement('canvas');c2.width=c2.height=72;const g2=c2.getContext('2d');g2.imageSmoothingEnabled=false;
    const nk=A.neck;g2.drawImage(src,0,0,72,nk,0,-Math.max(0,hl)*3+Math.max(0,-hl)*3,72,nk);
    const f=1+wl*.1,bw=Math.round(72*f),bh=72-nk+hl*3;g2.drawImage(src,0,nk,72,72-nk,Math.round(36-36*f),nk-Math.max(0,hl)*3+Math.max(0,-hl)*3,bw,bh);return c2};
  const out=stretch(cv);if(bl){out.blink=stretch(bl)}
  let t2=72,l2=72,r2=0;{const dd=out.getContext('2d').getImageData(0,0,72,72).data;for(let y=0;y<72;y++)for(let x=0;x<72;x++)if(dd[(y*72+x)*4+3]>0){if(y<t2)t2=y;if(x<l2)l2=x;if(x>r2)r2=x}}
  out.bb={t:t2,l:l2,r:r2};if(out.blink)out.blink.bb=out.bb;return out}
const ready=av=>(AVGEM.hair[av.hair])&&(!av.hat||av.hat==='none'||hatO(av.hat))&&(!av.acc||av.acc==='none'||av.acc==='pecas'||AVGEM.acc[av.acc]||(FACEH.has(av.acc)&&AVGEM.face[av.acc]));
avatarCanvas=function(av){try{return ready(av)?draw(av):_ac(av)}catch(e){console.warn('avgem',e);return _ac(av)}};
try{if(typeof refreshAvatar==='function'&&typeof S!=='undefined'&&S&&S.av)setTimeout(()=>{try{refreshAvatar()}catch(_){}},50)}catch(_){}
try{setTimeout(()=>{try{if(typeof CRE!=='undefined'&&CRE&&document.getElementById('modal').classList.contains('show'))renderCreate();if(typeof renderActive==='function')renderActive()}catch(_){}},80)}catch(_){}
}catch(err){console.warn('avgem init',err)}})();

/* ===== el personaje camina: piernas que se alternan y un saltito del cuerpo ===== */
(function(){let src=null,FR=null;
function build(c){const W=c.width,H=c.height,d=c.getContext('2d').getImageData(0,0,W,H).data,op=(x,y)=>d[(y*W+x)*4+3]>0;
  let cx=0,n=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(op(x,y)){cx+=x;n++}cx=Math.round(cx/Math.max(1,n));
  let bot=0;for(let y=H-1;y>=0&&!bot;y--)for(let x=0;x<W;x++)if(op(x,y)){bot=y;break}
  // entrepierna: subiendo desde los pies, mientras haya hueco en el centro
  let cy=bot;for(let y=bot;y>bot-30;y--){if(op(cx,y)||op(cx-1,y)){cy=y+1;break}}
  if(bot-cy<4)cy=bot-Math.round((bot-cy)/2)-6;
  const mk=(dl,dr,bob)=>{const f=document.createElement('canvas');f.width=W;f.height=H;const g=f.getContext('2d');g.imageSmoothingEnabled=false;
    g.drawImage(c,0,0,W,cy,0,bob,W,cy);
    g.drawImage(c,0,cy,cx,H-cy,0,cy+dl,cx,H-cy);g.drawImage(c,cx,cy,W-cx,H-cy,cx,cy+dr,W-cx,H-cy);
    // relleno del hueco que deja el saltito
    if(bob<0)g.drawImage(c,0,cy-1,W,1,0,cy-1+bob+1,W,1);
    f.bb=c.bb;return f};
  const fr=[mk(0,0,0),mk(-2,0,-1),mk(0,0,0),mk(0,-2,-1)];
  const R=fr.map(f=>({c:f,f:flipCanvas(f)}));if(c.blink){R.blink={c:c.blink,f:flipCanvas(c.blink)}}return R}
window.AVWALK=function(e){try{if(!AVC)return null;if(src!==AVC.c){src=AVC.c;FR=build(AVC.c)}
  const k=e.moving?Math.floor((e.ph||0)*.5)%4:0;let F=FR[k];if(!e.moving&&FR.blink){const t=performance.now()%3700;if(t<140||(t>420&&t<540&&((performance.now()/3700|0)%3===0)))F=FR.blink}return e.flip?F.f:F.c}catch(_){return e.flip?AVC.f:AVC.c}};
})();
