/* ===== PERSONAJE v3: muñeco por capas (cuerpo + ropa dibujados con Gemini, cada prenda se adapta al cuerpo) ===== */
(function(){try{
if(typeof PDOLL==='undefined')return;
const _ac=avatarCanvas;
const SZ=132,OX=41,OY=18,CW=50,CH=114,WY=34; // lienzo de salida 132x132; el cuerpo (50x114) va en (41,18)
const hx=c=>{c=String(c||'#888888').replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');return[parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)]};
const lum=(r,g,b)=>.299*r+.587*g+.114*b;
const shade=(c,f)=>f<=1?[c[0]*f,c[1]*f,c[2]*f]:c.map(v=>v+(255-v)*Math.min(1,(f-1)*.9));
const med=a=>{if(!a.length)return 150;a.sort((x,y)=>x-y);return a[a.length>>1]};
/* ---------- carga de imágenes ---------- */
const IMG={};let pend=0,READY=false;
function pix(url,cb){const im=new Image();pend++;im.onload=()=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);cb({w:im.width,h:im.height,d:g.getImageData(0,0,im.width,im.height).data});if(--pend===0)done()};im.onerror=()=>{if(--pend===0)done()};im.src=url}
const BODY={};
for(const n in PDOLL.B){const[u,ox,oy]=PDOLL.B[n];pix(u,o=>{const d=new Uint8ClampedArray(CW*CH*4);for(let y=0;y<o.h;y++)for(let x=0;x<o.w;x++){const X=x+ox,Y=y+oy;if(X<0||Y<0||X>=CW||Y>=CH)continue;const s=(y*o.w+x)*4,t=(Y*CW+X)*4;for(let k=0;k<4;k++)d[t+k]=o.d[s+k]}
  const skin=new Uint8Array(CW*CH),L=[];for(let i=0;i<CW*CH;i++){const r=d[i*4],g=d[i*4+1],b=d[i*4+2];if(!d[i*4+3])continue;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);if(r>=g&&g>=b-4&&r-b>=28&&(mx-mn)/Math.max(1,mx)>.14){skin[i]=1;const l=lum(r,g,b);if(l>110)L.push(l)}}
  const uw=new Uint8Array(CW*CH);for(let i=0;i<CW*CH;i++){if(!d[i*4+3]||skin[i])continue;const r=d[i*4],g=d[i*4+1],b=d[i*4+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b),Y=(i/CW)|0;if(Y>=30&&Y<=84&&((mx-mn<30&&lum(r,g,b)>95)||lum(r,g,b)>170))uw[i]=1}
  const runs=[];for(let y=0;y<CH;y++){const R=[];let x=0;while(x<CW){if(d[(y*CW+x)*4+3]){const s=x;while(x<CW&&d[(y*CW+x)*4+3])x++;R.push([s,x-1])}else x++}runs.push(R)}
  BODY[n]={d,skin,uw,Lr:med(L),runs}})}
const ITEM={};
for(const k in PDOLL.I){const[u,x,y]=PDOLL.I[k];pix(u,o=>{ITEM[k]={w:o.w,h:o.h,d:o.d,x,y}})}
/* ---------- deformación de prendas: de cuerpo base (hombre normal) a cualquier cuerpo ---------- */
const MAPS={};
function rowMaps(n){if(MAPS[n])return MAPS[n];const A=BODY.mn.runs,B=BODY[n].runs,M=[];let last=null;
  for(let y=0;y<CH;y++){let rs=A[y],rt=B[y],m=null;if(rs.length&&rt.length){if(rs.length!==rt.length){rs=[[rs[0][0],rs[rs.length-1][1]]];rt=[[rt[0][0],rt[rt.length-1][1]]]}
      const xs=[],xt=[];for(let i=0;i<rs.length;i++){xs.push(rs[i][0]-.5,rs[i][1]+.5);xt.push(rt[i][0]-.5,rt[i][1]+.5)}m={xs,xt}}
    if(!m)m=last;last=m||last;M.push(m)}
  return MAPS[n]=M}
function inv(m,x){if(!m)return x;const{xs,xt}=m,n=xt.length;if(x<=xt[0])return x+(xs[0]-xt[0]);if(x>=xt[n-1])return x+(xs[n-1]-xt[n-1]);for(let i=1;i<n;i++)if(x<=xt[i]){const t=(x-xt[i-1])/Math.max(.001,xt[i]-xt[i-1]);return xs[i-1]+t*(xs[i]-xs[i-1])}return x}
/* ---------- qué dibujo usa cada prenda ---------- */
const GOLD='#f2c040';
const colOf=v=>v==null?null:typeof v==='number'?CLOTH[v]:v==='gold'?GOLD:v;
const TINT={'h:GATITO':'all','h:gorro':'all','h:casco':'sat','t:PLAIN':'all','t:RAYAS':'sat','t:CUADROS':'sat','h:GORRA':'all','h:BOINA':'all','h:GALERA':'sat','p:PLAIN':'all','p:JEAN':'all','s:PLAIN':'sat'};
const HAIRFIX=new Set(['arcoiris','fuegopelo','galaxiapelo','oropelo','bicolor','hielopelo','nube','neonpelo','sombra','estrellaspelo']);
const TP={lisa:'t:PLAIN',rayas:'t:RAYAS',rayasroja:'t:RAYAS',cuadros:'t:CUADROS',escocesaazul:'t:CUADROS'};
const HT={gorra:'h:GORRA',gorraroja:'h:GORRA',gorraverde:'h:GORRA',boina:'h:BOINA',boinaroja:'h:BOINA',galera:'h:GALERA',copamorada:'h:GALERA',gatito:'h:GATITO'};
/* mientras falte el dibujo propio, se usa uno parecido (cuando exista el real, se usa ese) */
const HT_ALT={zorro:'h:GATITO',rana:'h:gorro',bombero:'h:casco',tiara:'h:corona',coronahielo:'h:corona',gorraplana:'h:GORRA',texano:'h:vaquero',turbante:'h:gorro',aureolaarcoiris:'h:aureola'};
const HR_ALT={ondas:'largo',mullet:'raya',rodete:'colaalta',coletas:'trenzas',trenzalarga:'trenzas',anime:'pinchos',rulos:'melena',
 mechon:'flequillo',samurai:'colaalta',hippie:'largo',pixie:'corto',media:'colita',pompadour:'tupe',caracol:'melena',rastasaltas:'rastas',oropelo:'largo',bicolor:'raya',hielopelo:'melena',nube:'afro',
 emo:'flequillo',rapadolineas:'pelado',colabaja:'colita',ondacorta:'corto',chongo:'colaalta',trenzacorona:'trenzas',larguisimo:'melena',erizo:'puntas',neonpelo:'pinchos',sombra:'largo',estrellaspelo:'galaxiapelo'};
const HR_COL={oropelo:'#f2c040',bicolor:'#e8e8ee',hielopelo:'#a8e0ff',nube:'#ffb8dc',neonpelo:'#7aff5a',sombra:'#3a2a5a'};
function layerFor(cat,id,av){
  if(cat==='tpat'){const it=avItem('tpat',id)||{id:'lisa',pat:'lisa'};let k=TP[it.id]||('t:'+it.id),c=null;
    if(it.pat==='lisa'){k='t:PLAIN';c=it.id==='lisa'?CLOTH[av.top0??4]:colOf(it.col)}else if(TP[it.id])c=colOf(it.col);
    if(!ITEM[k]){k='t:PLAIN';c=colOf(it.col)||CLOTH[av.top0??4]}return[k,c]}
  if(cat==='pants'){const it=avItem('pants',id)||{id:'base'};let k='p:'+it.id,c=null;
    if(it.id==='base'){k='p:PLAIN';c=CLOTH[av.pants0??8]}else if(it.id==='jean')k='p:JEAN';else if(it.id==='pjeanclaro'){k='p:JEAN';c='#8ab4e0'}else if(!ITEM[k]){k='p:PLAIN';c=colOf(it.col)||CLOTH[8]}return[k,c]}
  if(cat==='shoes'){const it=avItem('shoes',id)||{id:'base'};let k='s:'+it.id,c=null;
    if(it.id==='base'){k='s:PLAIN';c=CLOTH[av.shoes0??9]}else if(!ITEM[k]){k='s:PLAIN';c=colOf(it.col)||CLOTH[9]}return[k,c]}
  if(cat==='hat'){if(!id||id==='none')return null;const it=avItem('hat',id)||{};let k=HT[id]||('h:'+id);if(!ITEM[k]&&HT_ALT[id])k=HT_ALT[id];return ITEM[k]?[k,TINT[k]?it.col||null:null]:null}
  if(cat==='acc'){if(!id||id==='none')return null;const k='a:'+id;return ITEM[k]?[k,null]:null}
  if(cat==='hair'){let k='hr:'+id,alt=false;if(!ITEM[k]&&HR_ALT[id]){k='hr:'+HR_ALT[id];alt=true}if(!ITEM[k])return null;if(HR_COL[id])return[k,alt?HR_COL[id]:null];return[k,HAIRFIX.has(id)?null:(HCOL[av.hc]||'#5a3825')]}
  return null}
const BACK=new Set(['capa','alas','alasmurcielago','alasmariposa','alasdragon']);
const NECK=new Set(['collar','bufanda','corbata','monio','panuelo','perlas','medalla']);
const HAND=new Set(['espada','escudo','paraguas','globo','guitarra','varita','mochila']);
const NOCLIP=new Set(['flor','gatito','oso','zorro','conejo','reno','diablo','antenas','unicornio','vincha','tiara','aureola','corona','coronaflores','coronahielo','coronafuego','auriculares','gamer','fiesta']);
/* ---------- referencia de luz de cada prenda (para teñir) ---------- */
const LREF={};function lref(k,mode){const key=k+mode;if(LREF[key])return LREF[key];const o=ITEM[k],L=[];for(let i=0;i<o.w*o.h;i++){const r=o.d[i*4],g=o.d[i*4+1],b=o.d[i*4+2];if(!o.d[i*4+3])continue;if(mode==='sat'&&!isSat(r,g,b))continue;const l=lum(r,g,b);if(l>45)L.push(l)}return LREF[key]=med(L)}
const isSat=(r,g,b)=>{const mx=Math.max(r,g,b),mn=Math.min(r,g,b);return mx>45&&(mx-mn)/mx>.28};
/* ---------- armado ---------- */
function bodyKey(av){const f=av.gen==='m',a=av.anc|0;return(f?'f':'m')+(a<0?(f?'5':'f'):a>0?'r':'n')}
function draw(av){
  const bn=BODY[bodyKey(av)]?bodyKey(av):'mn',B=BODY[bn],M=bn==='mn'?null:rowMaps(bn);
  const out=new Uint8ClampedArray(SZ*SZ*4);
  const GM=new Uint8Array(SZ*SZ);let GMON=0;
  const put=(X,Y,r,g,b)=>{X+=OX;Y+=OY;if(X<0||Y<0||X>=SZ||Y>=SZ)return;const q=(Y*SZ+X)*4;out[q]=r;out[q+1]=g;out[q+2]=b;out[q+3]=255;GM[Y*SZ+X]=GMON};
  const get=(X,Y)=>{X+=OX;Y+=OY;if(X<0||Y<0||X>=SZ||Y>=SZ)return 0;return out[(Y*SZ+X)*4+3]};
  function layer(spec,opt){if(!spec)return null;const[k,tc]=spec,o=ITEM[k];if(!o)return null;const mode=TINT[k]||(k.startsWith('hr:')?'all':null),T=tc&&mode?hx(tc):null,Lr=T?lref(k,mode):0;
    const pts=[];
    for(let j=0;j<o.h;j++){const Y=o.y+j;const m=(M&&Y>=WY)?M[Math.max(0,Math.min(CH-1,Y))]:null;
      let x0=o.x-6,x1=o.x+o.w+6;if(!m){x0=o.x;x1=o.x+o.w-1}
      for(let X=x0;X<=x1;X++){const sx=m?Math.round(inv(m,X)):X,i=sx-o.x;if(i<0||i>=o.w)continue;const s=(j*o.w+i)*4;if(!o.d[s+3])continue;
        let r=o.d[s],g=o.d[s+1],b=o.d[s+2];
        if(T&&(mode==='all'||isSat(r,g,b))){const c=shade(T,Math.min(k.startsWith('hr:')?1.8:1.45,lum(r,g,b)/Lr));r=c[0];g=c[1];b=c[2]}
        pts.push(X,Y,r,g,b)}}
    return pts}
  const paint=(pts,clip)=>{if(!pts)return;for(let i=0;i<pts.length;i+=5){if(clip&&clip(pts[i],pts[i+1]))continue;put(pts[i],pts[i+1],pts[i+2],pts[i+3],pts[i+4])}};
  const acc=av.acc&&av.acc!=='none'?av.acc:null,accL=layer(layerFor('acc',acc,av));
  // 1) lo que va atrás del cuerpo
  if(acc&&BACK.has(acc))paint(accL);
  // 2) cuerpo con color de piel
  const S=hx(SKINS[av.skin]||SKINS[1]);
  for(let i=0;i<CW*CH;i++){const q=i*4;if(!B.d[q+3])continue;let r=B.d[q],g=B.d[q+1],b=B.d[q+2];if(B.skin[i]){const c=shade(S,lum(r,g,b)/B.Lr);r=c[0];g=c[1];b=c[2]}put(i%CW,(i/CW)|0,r,g,b)}
  // 3) ropa
  GMON=1;paint(layer(layerFor('shoes',av.shoesId,av)));
  paint(layer(layerFor('pants',av.pantsId,av)));
  paint(layer(layerFor('tpat',av.shirt,av)));
  GMON=0;
  // huecos de 1px entre partes de la prenda (entrepierna, bordes) y pixeles sueltos por la deformación
  for(let pass=0;pass<3;pass++){const fix=[];for(let Y=OY+34;Y<OY+104;Y++)for(let X=OX;X<OX+CW;X++){const o=Y*SZ+X;if(GM[o]||!out[o*4+3])continue;
      const R=GM[o+1]===1||GM[o+2]===1||GM[o+3]===1;if((GM[o-1]===1&&R)||(GM[o-SZ]===1&&GM[o+SZ]===1))fix.push(o,GM[o-1]===1?o-1:o-SZ)}
    for(let k=0;k<fix.length;k+=2){const a=fix[k]*4,b=fix[k+1]*4;out[a]=out[b];out[a+1]=out[b+1];out[a+2]=out[b+2];GM[fix[k]]=1}}
  {const bodyAt=(X,Y)=>{X-=OX;Y-=OY;return X>=0&&Y>=0&&X<CW&&Y<CH&&B.d[(Y*CW+X)*4+3]};const kill=[];
   for(let Y=OY+34;Y<SZ-1;Y++)for(let X=1;X<SZ-1;X++){const o=Y*SZ+X;if(GM[o]!==1||bodyAt(X,Y))continue;let n=0;for(const dd of[-1,1,-SZ,SZ])if(out[(o+dd)*4+3])n++;if(n<=1)kill.push(o)}
   for(const o of kill){out[o*4+3]=0;GM[o]=0}}
  // tapar restos de la ropa interior base que asoman entre la prenda y el brazo
  for(let pass=0;pass<3;pass++){const fix=[];for(let i=0;i<CW*CH;i++){if(!B.uw[i])continue;const X=i%CW+OX,Y=((i/CW)|0)+OY,o=Y*SZ+X;if(GM[o])continue;
      for(const dd of[-1,1,-SZ,SZ]){if(GM[o+dd]===1){fix.push(o,o+dd);break}}}
    for(let k=0;k<fix.length;k+=2){const a=fix[k]*4,b=fix[k+1]*4;out[a]=out[b];out[a+1]=out[b+1];out[a+2]=out[b+2];GM[fix[k]]=1}}
  if(acc&&NECK.has(acc))paint(accL);
  // 4) pelo (recortado debajo del sombrero)
  const hatS=layerFor('hat',av.hat,av),hatL=layer(hatS);let clip=null;
  if(hatL&&!NOCLIP.has(av.hat)){const hb={};for(let i=0;i<hatL.length;i+=5){const X=hatL[i],Y=hatL[i+1];if(hb[X]==null||Y>hb[X])hb[X]=Y}clip=(X,Y)=>hb[X]!=null&&Y<hb[X]}
  paint(layer(layerFor('hair',av.hair,av)),clip);
  // 5) cara, sombrero, manos
  if(acc&&!BACK.has(acc)&&!NECK.has(acc)&&!HAND.has(acc))paint(accL);
  paint(hatL);
  if(acc&&HAND.has(acc))paint(accL);
  // altura: estira o acorta las piernas
  let fin=out;const al=Math.max(-2,Math.min(2,av.alt|0));
  if(al){fin=new Uint8ClampedArray(SZ*SZ*4);const k0=OY+80,k1=OY+100,dy=al*2;// filas de piernas
    for(let Y=0;Y<SZ;Y++){let sy;const ty=Y;
      // destino: arriba de k0 se corre dy hacia arriba; piernas se estiran
      if(ty<k0-dy)sy=ty+dy;else if(ty<k1)sy=Math.round(k0+(ty-(k0-dy))*(k1-k0)/(k1-(k0-dy)));else sy=ty;
      if(sy<0||sy>=SZ)continue;fin.set(out.subarray(sy*SZ*4,(sy+1)*SZ*4),Y*SZ*4)}}
  const cv=document.createElement('canvas');cv.width=cv.height=SZ;const g=cv.getContext('2d');const id=g.createImageData(SZ,SZ);id.data.set(fin);g.putImageData(id,0,0);
  let t=SZ,l=SZ,r=0;for(let y=0;y<SZ;y++)for(let x=0;x<SZ;x++)if(fin[(y*SZ+x)*4+3]){if(y<t)t=y;if(x<l)l=x;if(x>r)r=x}
  cv.bb={t,l,r};
  // versión chica (72) para el corral
  const lo=document.createElement('canvas');lo.width=lo.height=72;const lg=lo.getContext('2d');lg.imageSmoothingEnabled=true;lg.imageSmoothingQuality='high';lg.drawImage(cv,0,0,72,72);
  const ld=lg.getImageData(0,0,72,72);for(let i=3;i<ld.data.length;i+=4){if(ld.data[i]>=110){const a=ld.data[i]/255;ld.data[i-3]=Math.min(255,ld.data[i-3]/a);ld.data[i-2]=Math.min(255,ld.data[i-2]/a);ld.data[i-1]=Math.min(255,ld.data[i-1]/a);ld.data[i]=255}else ld.data[i]=0}lg.putImageData(ld,0,0);
  let t2=72,l2=72,r2=0;for(let y=0;y<72;y++)for(let x=0;x<72;x++)if(ld.data[(y*72+x)*4+3]){if(y<t2)t2=y;if(x<l2)l2=x;if(x>r2)r2=x}lo.bb={t:t2,l:l2,r:r2};
  cv.lo=lo;return cv}
/* ¿todas las prendas puestas tienen dibujo nuevo? si falta alguna, se usa el dibujo anterior completo */
function covered(av){
  if(!layerFor('hair',av.hair,av))return false;
  if(av.hat&&av.hat!=='none'&&!layerFor('hat',av.hat,av))return false;
  if(av.acc&&av.acc!=='none'&&!ITEM['a:'+av.acc]&&!(window.PF_NEWIDS&&PF_NEWIDS.has('acc:'+av.acc)))return false;
  return true}
window.PDOLL_COVERED=av=>covered(av);
window.PDOLL_DRAW=draw;
function done(){READY=!!(BODY.mn&&ITEM['t:PLAIN']);if(!READY)return;
  const NEW=window.PF_NEWIDS||new Set();
  const oldSafe=av=>{const a=Object.assign({},av);if(NEW.has('hair:'+a.hair))a.hair=HR_ALT[a.hair]||'corto';if(NEW.has('tpat:'+a.shirt))a.shirt='lisa';if(NEW.has('pants:'+a.pantsId))a.pantsId='base';if(NEW.has('shoes:'+a.shoesId))a.shoesId='base';if(NEW.has('hat:'+a.hat))a.hat='none';if(NEW.has('acc:'+a.acc))a.acc='none';
    for(const[k,alt]of[['hair','corto']])if(HR_ALT[a[k]]&&!['ondas','mullet','rodete','coletas','trenzalarga','anime','rulos'].includes(a[k])&&NEW.has('hair:'+a[k]))a[k]=alt;return a};
  avatarCanvas=function(av){try{return covered(av)?draw(av):_ac(oldSafe(av))}catch(e){console.warn('pdoll',e);try{return _ac(oldSafe(av))}catch(_){return _ac(av)}}};
  refreshAvatar=function(){const hi=avatarCanvas(S.av),c=hi.lo||hi;AVC={c,f:flipCanvas(c),url:hi.toDataURL(),hi};const m=document.getElementById('avMini');if(m)m.src=AVC.url};
  try{const src=drawCardFrame.toString();if(src.includes('g.drawImage(AVC.c,')){drawCardFrame=(0,eval)('('+src.replace('g.drawImage(AVC.c,','g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";g.drawImage(AVC.hi||AVC.c,')+')')}}catch(e){console.warn('pdoll card',e)}
  try{if(typeof PREVC!=='undefined')PREVC.clear()}catch(_){}
  try{if(typeof S!=='undefined'&&S&&S.av)refreshAvatar()}catch(_){}
  try{if(typeof ui!=='undefined'&&ui.tab==='personaje'&&typeof renderChar==='function')renderChar()}catch(_){}
  try{if(typeof CRE!=='undefined'&&CRE&&document.getElementById('modal').classList.contains('show'))renderCreate()}catch(_){}}
}catch(err){console.warn('pdoll init',err)}})();
