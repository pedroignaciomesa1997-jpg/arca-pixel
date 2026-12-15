/* ===== CLIMA DE LA SEMANA: cada semana (lunes a domingo) toca un clima al azar, igual para todos ===== */
(function(){try{
const DAY=864e5;
const hsh=n=>{n=(n^61)^(n>>>16);n=n+(n<<3)|0;n=n^(n>>>4);n=Math.imul(n,0x27d4eb2d);n=n^(n>>>15);return (n>>>0)/4294967296};
const weekNo=t=>{const d=new Date(t);return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY+3)/7)};
const weekStart=t=>{const d=new Date(t);d.setHours(0,0,0,0);const wd=(d.getDay()+6)%7;return d.getTime()-wd*DAY};
const isNight=()=>{const h=new Date().getHours();return h>=20||h<7};
const NOCT=/buho|lechuza|murcielago|vampiro|zorrovolador|zarigueya|mapache|tejon|erizo|loris|ayeaye|kiwi|tarsero|ocelote|leopardo|zorro|lobo|coati|armadillo|chotacabras|kinkajou|puercoespin|hiena|lince|gato|suricata|jerbo|marmota|tapir|okapi|aguara/;
const LOBUHO=/lobo|buho|lechuza|aguara/;
const K=A=>({rept:['lizard','snake','turtle'].includes(A.t),bug:['frog','beetle','flier'].includes(A.t),wbird:['wader','swan'].includes(A.t),bird:['bird','wader','swan'].includes(A.t),
 fly:(()=>{try{return animOf(A.id)==='fly'}catch(e){return false}})(),polar:A.bio==='polar',aqua:A.mov==='a'||A.mov==='s',big:(A.m||1)>=3,small:(A.m||1)<=1,noct:NOCT.test(A.id),pick:/picaflor|colibri|mariposa|abeja/.test(A.id)});
const onT=(c,t)=>S.ter[c.t]===t;
const has=(r,L)=>{if(!r||!r.dc)return false;for(const d of L)if(r.dc[d])return true;return false};
const LIT=r=>{if(!r||!r.dc)return false;for(const d in r.dc)if(typeof LIGHTS!=='undefined'&&LIGHTS[d])return true;return false};
const MAGIC=r=>{if(!r||!r.dc)return false;for(const d in r.dc){const D=DMAP[d];if(D&&D.bt==='magic')return true}return false};
/* los climas: e(A,c,r,k) devuelve el % (positivo o negativo) para ese animal */
const WX={
 sol:{n:'Ola de calor',ic:'☀️',w:1,d:'+15% reptiles y animales de desierto y sabana. −10% polares (Sombrilla, Fuente o Cascada en su sector los protegen).',
  e:(A,c,r,k)=>(k.rept||A.bio==='desierto'||A.bio==='pradera')?.15:(k.polar?(has(r,['sombrilla','fuente','cascada'])?0:-.10):0)},
 lluvia:{n:'Lluvia',ic:'🌧️',w:1,d:'+15% ranas, insectos, aves acuáticas y animales de humedal. +5% herbívoros. −5% los que están en arena (Glorieta, Carpa o Casa del árbol los cubren).',
  e:(A,c,r,k)=>(k.bug||k.wbird||A.bio==='humedal')?.15:(!A.pred?.05:0)+(onT(c,'a')&&!has(r,['kiosco','carpa','casaarbol'])?-.05:0)},
 tormenta:{n:'Tormenta eléctrica',ic:'⛈️',w:1,d:'+15% animales grandes y acuáticos (no les importa nada). −10% animales chicos (Cueva o Granero en su sector los protegen). Los rayos dejan chispas: tocalas para ganar oro.',
  e:(A,c,r,k)=>(k.big||A.mov==='a')?.15:(k.small&&!has(r,['cueva','granero'])?-.10:0)},
 nieve:{n:'Nevada',ic:'❄️',w:1,d:'+15% polares y animales de montaña. −5% animales de bosque y selva (Fogata, Brasero o Pila de leña los calientan).',
  e:(A,c,r,k)=>(k.polar||A.bio==='montana')?.15:(A.bio==='bosque'&&!has(r,['fogata','brasero','lena'])?-.05:0)},
 niebla:{n:'Niebla',ic:'🌫️',w:1,d:'+15% nocturnos y depredadores (cazan escondidos). −5% el resto, salvo en sectores con alguna luz.',
  e:(A,c,r,k)=>(k.noct||A.pred)?.15:(LIT(r)?0:-.05)},
 viento:{n:'Viento fuerte',ic:'🌬️',w:1,d:'+15% aves y voladores. −10% productores. Molino, Molinete, Veleta o Molino de agua giran a full: +10% a todo su sector.',
  e:(A,c,r,k)=>((k.bird||k.fly)?.15:0)+(A.inc==='producto'?-.10:0)+(has(r,['molino','molinete','veleta','molinoagua'])?.10:0)},
 flor:{n:'Primavera en flor',ic:'🌸',w:1,d:'+15% insectos, picaflores y herbívoros. Flores y árboles en flor dan +5% a todo su sector.',
  e:(A,c,r,k)=>((k.bug||k.pick||!A.pred)?.15:0)+(has(r,['flores','cerezo','jacaranda','glicina','rosal','tulipanes','girasoles','arbustoflor','maceta','arcorosas','lavanda','flamboyan'])?.05:0)},
 luna:{n:'Luna llena y marea alta',ic:'🌕',w:1,d:'La luna llena sube la marea: +15% acuáticos y animales de agua y tierra todo el día. De noche (20 a 7 h) +20% nocturnos, lobos y búhos, y +8% en sectores con decoración mágica. Barco hundido, Faro o Ancla: +8% a su sector. −5% los terrestres parados en arena.',
  e:(A,c,r,k)=>(k.aqua?.15:(onT(c,'a')?-.05:0))+(has(r,['barco','faro','ancla','faroislote'])?.08:0)+(isNight()?((k.noct||LOBUHO.test(A.id))?.20:0)+(MAGIC(r)?.08:0):0)},
 sequia:{n:'Sequía',ic:'🏜️',w:1,d:'+10% animales de desierto y reptiles. −5% el resto (Bebedero, Fuente o Pozo de los deseos en su sector lo evitan).',
  e:(A,c,r,k)=>(A.bio==='desierto'||k.rept)?.10:(has(r,['bebedero','fuente','pozo'])?0:-.05)},
 arcoiris:{n:'Arcoíris',ic:'🌈',w:.35,d:'¡Semana de suerte! +10% a todos los animales y cada tanto caen monedas del cielo: tocalas.',
  e:()=>.10}};
const KEYS=Object.keys(WX);
function raw(wk){let t=0;KEYS.forEach(k=>t+=WX[k].w);let x=hsh(wk*7919+13)*t;for(const k of KEYS){x-=WX[k].w;if(x<=0)return k}return KEYS[0]}
function pick(wk){const a=raw(wk),p=raw(wk-1);if(a!==p)return a;const L=KEYS.filter(k=>k!==a&&k!=='arcoiris');return L[Math.floor(hsh(wk*31+7)*L.length)]}
const WXS={prev:null,until:0};
window.wxNow=()=>pick(weekNo(Date.now()));window.wxVis=()=>{try{return vis()}catch(e){return wxNow()}};
window.wxNext=()=>pick(weekNo(Date.now())+1);
window.WX=WX;
const vis=()=>WXS.prev&&Date.now()<WXS.until?WXS.prev:wxNow();
/* efecto en la producción (se suma en bonusOf) */
let CK='',CV=new Map(),CR=null;
window.wxBoost=function(c){try{const A=AMAP[c.id];if(!A)return 0;const k=wxNow(),r=regOf(c);const key=Math.floor(Date.now()/5000);if(key!==CK||REG!==CR){CK=key;CR=REG;CV=new Map()}
  if(CV.has(c.uid))return CV.get(c.uid);const v=WX[k].e(A,c,r,K(A))||0;CV.set(c.uid,v);return v}catch(e){return 0}};
window.wxName=()=>WX[wxNow()].n;

/* ---------- animación del clima, sobre el corral ---------- */
let P=[],FL=[],SPL=[],SPK=[],last=0,flash=0,bolt=null,nextBolt=0,drops=[],nextDrop=0,SNOWC=null,SNOWK='',CRACKC=null,CRACKK='',CLIP=null,CLIPK='',TW=null,nextTW=0,SWAYT=0;
const R=Math.random;
function seedP(k){P=[];FL=[];SPL=[];SPK=[];WXS.k=k;TW=null;nextTW=time+2}
/* zona del corral (casillas propias) para recortar la animación */
function clipPath(){const key=S.own.join('')+'|'+S.W+'|'+CW;if(key===CLIPK&&CLIP)return CLIP;CLIPK=key;const p=new Path2D();for(let i=0;i<N();i++)if(S.own[i])p.rect(tx0(i)-1,ty0(i)-1,TS+2,TS+2);CLIP=p;return p}
function box(){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<N();i++)if(S.own[i]){const X=tx0(i),Y=ty0(i);x0=Math.min(x0,X);y0=Math.min(y0,Y);x1=Math.max(x1,X+TS);y1=Math.max(y1,Y+TS)}return x0>x1?{x0:0,y0:0,x1:CW,y1:CH}:{x0,y0,x1,y1}}
function rndTile(f){for(let n=0;n<30;n++){const i=Math.floor(R()*N());if(S.own[i]&&(!f||f(i)))return i}return -1}
const isW=i=>S.ter[i]==='w';
/* terreno real de cada bloquecito (los bordes del terreno no siguen la cuadrícula) */
const BK=p=>Math.floor((p)/U);
function terB(wx,wy){try{if(isWP(wx,wy))return'w';const gx=wx>>4,gy=wy>>4;if(gx<0||gy<0||gx>=S.W||gy>=S.H)return null;const t=S.ter[gy*S.W+gx],lt=t==='w'?landAt(wx,wy):t;return wTer(wx,wy)||lt}catch(e){return null}}
const terAtPx=(x,y)=>terB(BK(x-ML),BK(y-MT));
const ownB=(wx,wy)=>{const gx=wx>>4,gy=wy>>4;return gx>=0&&gy>=0&&gx<S.W&&gy<S.H&&!!S.own[gy*S.W+gx]};
/* dibuja algo solo sobre el agua real (con la orilla redondeada) */
let WTMP=null;function onWater(g,fn){if(typeof WMC==='undefined'||!WMC){fn(g);return}const c=WTMP||(WTMP=document.createElement('canvas'));if(c.width!==CW||c.height!==CH){c.width=CW;c.height=CH}const q=c.getContext('2d');q.globalCompositeOperation='source-over';q.clearRect(0,0,CW,CH);fn(q);q.globalCompositeOperation='destination-in';q.drawImage(WMC,0,0);q.globalCompositeOperation='source-over';g.drawImage(c,0,0)}
let SHK='',SHL=[];function shoreBlocks(){const key=S.ter.join('')+'|'+S.own.join('');if(key===SHK)return SHL;SHK=key;SHL=[];try{for(let wy=0;wy<WMH;wy++)for(let wx=0;wx<WMW;wx++){if(!WM[wy*WMW+wx]||!ownB(wx,wy))continue;const d=WD2[wy*WMW+wx];if(d<4.5)SHL.push([wx,wy,d])}}catch(e){}return SHL}
function spawn(k,B){const W=B.x1-B.x0,H=B.y1-B.y0,rx=()=>B.x0+R()*W,ry=()=>B.y0+R()*H;
 if(k==='lluvia'||k==='tormenta'){const n=k==='tormenta'?230:150;while(P.length<n)P.push({x:rx(),y:ry(),l:22+R()*16,v:620+R()*300})}
 else if(k==='nieve'){while(P.length<150)P.push({x:rx(),y:ry(),s:R()<.3?6:3,v:24+R()*34,ph:R()*6,a:.7+R()*.3})}
 else if(k==='viento'){while(P.length<60)P.push({x:rx(),y:ry(),v:180+R()*160,ph:R()*6,c:['#7cc65a','#e2a23a','#c8642a','#a8d070','#d8c060'][Math.floor(R()*5)],kind:R()<.35?'line':'leaf',len:50+R()*90})}
 else if(k==='flor'){while(P.length<34)P.push({x:rx(),y:ry(),v:14+R()*14,ph:R()*6,sp:1.2+R()*2,kind:R()<.3?'pol':'pet',c:[['#ffd0e2','#f39ac0'],['#ffffff','#f4d8e6'],['#ffb6d0','#e0709a']][Math.floor(R()*3)],bc:['#ffd84a','#8ac8ff','#ff9a4a','#f07ab0'][Math.floor(R()*4)]})}
 else if(k==='luna'){while(P.length<60)P.push({x:rx(),y:ry(),ph:R()*6,vx:(R()-.5)*14,vy:(R()-.5)*10,b:R()<.4})}
 else if(k==='sol'){let tr=0;while(P.length<80&&tr++<400){const i=rndTile(q=>!isW(q));const hx0=i>=0?tx0(i)+R()*TS:rx(),hy0=i>=0?ty0(i)+TS*(.5+R()*.5):ry();if(i>=0&&terAtPx(hx0,hy0)==='w')continue;P.push({i,x:hx0,y0:hy0,u:R(),v:.35+R()*.3,ph:R()*6,l:18+R()*22})}}
 else if(k==='sequia'){while(P.length<55)P.push({x:rx(),y:ry(),v:20+R()*30,ph:R()*6})}
 else if(k==='niebla'){while(P.length<10)P.push({x:rx()-W*.2,y:ry(),rx:160+R()*180,ry:60+R()*60,v:8+R()*10,a:.30+R()*.18})}
 else if(k==='arcoiris'){while(P.length<40)P.push({x:rx(),y:ry(),ph:R()*6,s:1+R()*2})}}
function shoreTiles(){const L=[];for(let i=0;i<N();i++){if(!S.own[i]||S.ter[i]!=='w')continue;const x=i%S.W,y=(i/S.W)|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=S.W||Y>=S.H)continue;const q=Y*S.W+X;if(S.own[q]&&S.ter[q]!=='w')L.push([i,a,b])}}return L}
function snowCover(){const pr=(WXS.prev&&Date.now()<WXS.until)?.42:Math.min(.6,.2+(Date.now()-weekStart(Date.now()))/(7*DAY)*.4),key=S.ter.join('')+S.own.join('')+'|'+Math.round(pr*20)+'|'+CW+'x'+CH;if(key===SNOWK&&SNOWC)return SNOWC;SNOWK=key;
 const c=SNOWC||document.createElement('canvas');c.width=CW;c.height=CH;const g=c.getContext('2d');g.clearRect(0,0,CW,CH);
 for(let i=0;i<N();i++){if(!S.own[i])continue;const X=tx0(i),Y=ty0(i),gx=i%S.W,gy=(i/S.W)|0;for(let by=0;by<16;by++)for(let bx=0;bx<16;bx++){if(terB(gx*16+bx,gy*16+by)==='w')continue;const h=hsh(i*977+by*31+bx*7),wx=X/3+bx,wy=Y/3+by,n=vnoise(wx/9,wy/9,771)*.75+vnoise(wx/3,wy/3,772)*.25;if(n+(h-.5)*.08<pr*.95){const ed=n>pr*.95-.06;g.fillStyle=ed?'#d6e2f0':(h>.9?'#ffffff':(h<.1?'#e4edf7':'#f2f7fc'));g.fillRect(X+bx*3,Y+by*3,3,3)}}}
 SNOWC=c;return c}
function cracks(){const key=S.ter.join('')+S.own.join('')+CW+'x'+CH;if(key===CRACKK&&CRACKC)return CRACKC;CRACKK=key;const c=CRACKC||document.createElement('canvas');c.width=CW;c.height=CH;const g=c.getContext('2d');g.clearRect(0,0,CW,CH);
 const dry=t=>t==='p'||t==='a';
 for(let i=0;i<N();i++){if(!S.own[i])continue;const X=tx0(i),Y=ty0(i),gx=i%S.W,gy=(i/S.W)|0;g.fillStyle='rgba(210,175,90,.30)';
  for(let by=0;by<16;by++)for(let bx=0;bx<16;bx++)if(dry(terB(gx*16+bx,gy*16+by)))g.fillRect(X+bx*U,Y+by*U,U,U);
  if(!dry(S.ter[i]))continue;for(let k=0;k<3;k++){let x=X+6+hsh(i*13+k)*(TS-12),y=Y+6+hsh(i*29+k)*(TS-12);g.fillStyle='rgba(90,60,30,.45)';for(let s=0;s<7;s++){const px=Math.round((x-ML)/U),py=Math.round((y-MT)/U);if(dry(terB(px,py)))g.fillRect(ML+px*U,MT+py*U,U,U);const a=hsh(i*7+k*11+s)*6.28;x+=Math.cos(a)*4;y+=Math.sin(a)*4}}}
 CRACKC=c;return c}
/* florcitas que brotan del pasto */
const FLC=[['#ffd84a','#c88a10'],['#ffffff','#d0c0a0'],['#f07ab0','#a03060'],['#8ac8ff','#3060a0'],['#ff7a4a','#b03a10'],['#c890ff','#7040b0']];
function drawFlower(g,x,y,sc,c){const s=Math.max(1,Math.round(4.5*sc));g.fillStyle='#3a8a2a';g.fillRect(x-1,y-s*3,2,s*3);g.fillStyle='#5ab040';g.fillRect(x+1,y-s*2,s,2);
 g.fillStyle=c[0];g.fillRect(x-s,y-s*4,s,s);g.fillRect(x+1,y-s*4,s,s);g.fillRect(x-s/2|0,y-s*5,s,s);g.fillRect(x-s/2|0,y-s*3,s,s);g.fillStyle=c[1];g.fillRect(x-s/2|0,y-s*4,s,s)}
/* rodador del desierto (tumbleweed): sprite pixel de ramitas secas, dibujado una vez */
let TWS=null;
const TWP=["#a7784c", "#d7ac72", "#be905d", "#90633f", "#d1a368", "#895c3a", "#ecc78d", "#e0b87d", "#f0ce95", "#9a6f46", "#a97f59"],TWR="............................h.......hhh.............................|....................................................................|..................................hh................................|..................h......bb...eiighhhe........bb....................|..................b.....bk.eeiiickkkkiiicc.....kb...................|.................h...cbhhieiikkkk....ekhgibeea..b...................|................h..eegccbiibk.....bb..kkkkhggbkkbb..................|..........h.....hehgkkehgkkbbebb....aaik..eacibbab......b...........|..........b....ehgkk.bgbab..aaaaebbbbkkia....kk.bbkk.....b..........|.........h....egkk..cic...aka...cjabiiaaik...bbbbabbc....b..........|.........e...hhk...ege...ke...biigggbbaeaihbhbaaahaaebbc..b.........|............hbe..hhbikebbakb..gchheccceecchecc.aacba..ceh.b.........|........h..ebhh..kaggaaaaaccghhcbckeeebecabbka.eeagk..bec...........|........h.chc...beaiccakeaiibajgcak...bjjaehha...aik...ab..b........|........hkgk..bbajgija..eiekc..icajaa..ba.ccgga...kgc...bb.b........|........hkhkebeja.gejahihj.aj.ga....aaabbbbcagbjc.kkhek.kbab........|........hejbkajj.aibjgbekjjeegbeebbbbjeibjjaaabbjeeabbcjjbab........|........heba..acjcgcibbbbbekga....aaeiibba....ab.ajkhhh.jbba..g.....|....h..egaj...ecajeibaajk...ga..ecehibaggicak.ab...jkehj.jba..g.....|....h..cia..bccj.aiea.e....biajahggbjaacaehgi..bk...ccha.jbb....b...|....h.cgca.ccka.egea.k....agaaeghcaa..hcjjacbggba...cchjjjkbk...h...|....h.cgacheckc.hhkeb....baijbhhcb....eba.kcbchbb...cch.jajca...h...|......bgjbaccb..iekba....jkiaghea.....chc.ckeacchb..cch.jkjkk...h...|.....eibabkj...agaebj.caaaeibijaa.....ahh.ckeejjjge.cch.jkjkbk..b...|.....bgjcbjj...egjabjaajk.agiaeeghe..jacha..eje.hk.bbbb..kj.bke.....|.....agjcbae..ciejjbeja...bic...gbbeeaj.hj..b.aabk.ahek..kj.bbk.....|b...cibjcbj.ecbicj.bej...cieajajj...eee.hajkb..abk..heek.kj.eaa.....|h...cga.jbj.bbgcc.jbaeeeebgkaa....k.jjeeh.heb..acj.hcchcjkjjej......|bb..ch..jbbahigjccajbk..aieej......aaj.ahceck..acjhkachhdc.jej......|.b..ch.jacbjhhejija.bk..biaej......ea..jhbkjaa.jeikd..ahaa.jea...k..|.b..ahjj.abegea.cjgbbkkcgcaea......ea.kbbc...j.jgbkj..ahhkjdea...k..|.egbahaj.jbhgea.cbckbebhga.eab.....k..cchc...abbbkea..jchkdckj...k..|.bbechaj.ccigek.chjcebggba.eca.....k.egahk...jcgccek..jjhaacdj...b..|..ghhhca..jihcjjicj.jbgbaccbbj..hebbeb.jij...jhhj.ek..jjbaeddk..c...|..ecbhjj..cgkaaikkj..ggek..jchhbheaj.a.jgj..ebjej.ea..beaek.kk..c...|....ahjj..cibhib.kkj.ibca.k..jckkak..aabidcck.eej.gebcddkbd.ak..k...|....aehaj.cihebd.kbj.gbccc...jj.hkk...jibba..jejjedejddcdbkfaek.....|.....khijjcihekd.cbjjibcjc..aejacck...cgea..ajbbbafbajaf.kedkaa.....|.e...kjbbjjiccajj.ckjibcjj.acj.ajh....cij.ccejekaffecaaf.fefaf......|.e...aedhbjjecdejjcedihcjjjea..caaja.ciejeecabaddadekjj..fedaf......|.....aedcgejecdkeddecbbecjja...c..jaccgdekk..badaaeackj.dfekf.......|..h...ccjebebcajccdkkcbec.ak...cbekkchbfkj..bbjdd.eacb.edjeaf.......|......aedaehhecfjcajaaeec.akkkkkebbcehcjac.hcedfk.cccb.fccejk...c...|....b.jeadkehbkfdkejdaebbdaajjjd...cikfaa.ckekdd..aejfff.eef....c...|.....eeeadddcebcdfkeeakcbcfff.....cikkff..ckcff..feadfj.feed..e.....|......ceefddfabc..ddffkehccfad..begkkdd..decjf..dekf...ffed..a......|.......deadd..abaceffddaeeffdfabbbefed..ffcck.affef....faefaa.......|........fekddb.kbjdeeeekdekccbbbjfdaafdddecaafffeef.kfffeaaa........|.........daedffbkbffd.kffbcffffffdaafkkfkekkccfaej.ffffkaf..........|..........fa..ffaefddfffffhkfccffdafaaffecdffffecfff..kkf...........|......c....fa..ffaedf.kdjfccfdccaaafffaakfffffeeaff.kjad............|........h...kkb.fjccfc.edfjcafjjaadaakacjjfffaecdf.eajj...h.........|.......bb...kdk.jfacdj.bddfkcdddjjfckckcjjfdaccjkk.dakk...e.........|.........ak.kdaacffakaaaakffcccffffffaefcffaecaf..fadb...k..........|...........aaaffaaaafaajfjaffceedfffeeffffcckffffaaffjkaa...........|................ffaaaffjafffffkaajffafffakcafaaaaff.................|..................fffffffaaaafffakaffccaaadffffff...................|.........................fffaaafffffaaafff..........................|...........................fffffffffffff............................";
function twSprite(){if(TWS)return TWS;const R=TWR.split('|'),c=document.createElement('canvas');c.width=R[0].length;c.height=R.length;const g=c.getContext('2d');R.forEach((r,y)=>{for(let x=0;x<r.length;x++){const k=r.charCodeAt(x)-97;if(k>=0&&k<TWP.length){g.fillStyle=TWP[k];g.fillRect(x,y,1,1)}}});TWS=c;return c}
let TWD=[];
/* elige una fila con un tramo largo de tierra (no rueda sobre el agua) */
function twRun(){let best=null;for(let y=0;y<S.H;y++){let x=0;while(x<S.W){while(x<S.W&&!(S.own[y*S.W+x]&&S.ter[y*S.W+x]!=='w'))x++;const a=x;while(x<S.W&&S.own[y*S.W+x]&&S.ter[y*S.W+x]!=='w')x++;const L=x-a;if(L>=3){const sc=L+R()*3;if(!best||sc>best.sc)best={sc,y,a,b:x}}}}
 if(!best)return null;const yy=MT+best.y*TS+TS*(.45+R()*.3);return{x:ML+best.a*TS+8,xe:ML+best.b*TS-20,y:yy,v:85+R()*40,r:16+R()*6,rot:0,h:0,vy:-150,fa:-1}}
function drawTW(g,x,y,r,rot){const sp=twSprite(),sz=Math.round(r*2.6);g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.translate(Math.round(x),Math.round(y));g.rotate(rot);g.drawImage(sp,-sz/2,-sz/2*sp.height/sp.width,sz,sz*sp.height/sp.width);g.restore()}
/* efectos sobre el suelo (debajo de los animales y objetos) */
const _tf=window.TERFX;window.TERFX=function(g,tt,dtt){try{_tf&&_tf(g,tt,dtt)}catch(e){}try{const k=vis(),now=performance.now()/1000;
 if(k==='lluvia'||k==='tormenta'){for(let i=0;i<N();i++){if(!S.own[i]||isW(i)||hsh(i*53+1)>.14)continue;const X=tx0(i)+TS/2+(hsh(i*3)-.5)*14,Y=ty0(i)+TS*.62;{const q=terAtPx(X,Y),q1=terAtPx(X-18,Y),q2=terAtPx(X+18,Y);if(q==='w'||q1==='w'||q2==='w'||q==='r')continue}g.fillStyle='rgba(140,170,210,.42)';g.beginPath();g.ellipse(X,Y,22,7,0,0,7);g.fill();g.fillStyle='rgba(220,235,255,.25)';g.fillRect(X-12,Y-3,9,3)}}
 else if(k==='nieve'){g.globalAlpha=.9;g.drawImage(snowCover(),0,0);g.globalAlpha=1}
 else if(k==='sequia'){g.drawImage(cracks(),0,0)}
 else if(k==='luna'){/* espuma que sigue la orilla real y sube y baja con la marea */const tide=(Math.sin(now*1.6)+1)/2;
  shoreBlocks().forEach(([wx,wy,d])=>{const lim=1.3+tide*2.4+Math.sin(now*2.3+wx*.31+wy*.27)*.5;if(d-1>lim)return;const a=Math.max(0,1-(d-1)/(lim+.01))*(.6+.3*Math.sin(now*3+wx*.7+wy*.5));if(a<=.05)return;g.fillStyle=`rgba(240,250,255,${a})`;g.fillRect(ML+wx*U,MT+wy*U,U,U)});
  onWater(g,q=>{for(let i=0;i<N();i++){if(!S.own[i])continue;const X=tx0(i),Y=ty0(i);for(let j=0;j<2;j++){const yy=Y+((now*10+j*24+hsh(i)*48)%TS);q.fillStyle='rgba(225,242,255,.30)';q.fillRect(X+4+((j*17+i*5)%20),Math.round(yy),18,3)}}})}
 else if(k==='viento'){onWater(g,q=>{for(let i=0;i<N();i++){if(!S.own[i])continue;const X=tx0(i),Y=ty0(i);for(let j=0;j<3;j++){const xx=X+((now*38+j*16+hsh(i*5)*48)%(TS+16))-8;q.fillStyle='rgba(230,245,255,.28)';q.fillRect(Math.round(xx)-8,Y+6+j*14+Math.round(Math.sin(now*3+j+i)*2),12,3)}}})}
 else if(k==='flor'){FL=FL.filter(f=>now-f.t0<f.life);let tries=0;while(FL.length<40&&tries++<120){const i=rndTile(q=>S.ter[q]==='p'&&!S.deco[q]);if(i<0)break;const fx0=tx0(i)+6+R()*(TS-12),fy0=ty0(i)+10+R()*(TS-12);if(terAtPx(fx0,fy0)!=='p'||terAtPx(fx0,fy0-6)!=='p')continue;FL.push({x:fx0,y:fy0,t0:now-R()*4,life:7+R()*6,c:FLC[Math.floor(R()*FLC.length)]})}
  FL.forEach(f=>{const u=now-f.t0,gr=Math.min(1,u/1.2),fd=Math.min(1,(f.life-u)/1.5);if(fd<=0)return;g.globalAlpha=fd;drawFlower(g,Math.round(f.x),Math.round(f.y),gr*(1+.06*Math.sin(u*3)),f.c);g.globalAlpha=1})}
}catch(e){}};
function dropGold(){let s=0;try{S.corral.forEach(c=>s+=corGph(c))}catch(e){}return Math.max(5,Math.round(s/20))}
function addDrop(kind,x,y){if(drops.length>=3)return;const i=rndTile(q=>!isW(q));const tx=x!=null?x:(i>=0?tx0(i)+TS/2:CW/2),ty=y!=null?y:(i>=0?ty0(i)+TS/2:CH/2);drops.push({kind,x:tx,y:ty,t0:time,y0:kind==='coin'?ty-160:ty,life:30,val:dropGold()})}
/* árboles que se mecen con el viento */
const TREES=d=>{const D=DMAP[d];return D&&((D.g&&(D.g.includes('arbol')||D.g.includes('arbusto')||D.g.includes('bambu')))||/arbol|pino|palmera|sauce|cerezo|bambu|girasol|helecho/.test(d))};
function sway(){if(!window.DRX)return;for(let i=0;i<N();i++){const d=S.deco[i];if(!d||!TREES(d))continue;const R0=DRX[i]=DRX[i]||{};if(R0.vx!=null)continue;if(R0.sk==null||time-R0.sk>R0.skd*.95){R0.sk=time;R0.ska=1.6+R()*1.2;R0.skd=1.4+R()*.8}}}
function drawWx(){const k=vis();if(k!==WXS.k)seedP(k);const now=performance.now()/1000,dt=Math.min(.05,now-(last||now));last=now;const g=cx,B={x0:0,y0:0,x1:CW,y1:CH},W=CW,H=CH;
 const night=(()=>{try{return darkLevel()>.3}catch(e){return false}})();
 g.save();
 if(k==='lluvia'||k==='tormenta'){spawn(k,B);const T=k==='tormenta';g.fillStyle=T?'rgba(20,26,48,.30)':'rgba(60,78,110,.16)';g.fillRect(B.x0,B.y0,W,H);
  const sl=T?.35:.22;g.strokeStyle=T?'rgba(215,228,250,.62)':'rgba(200,220,250,.55)';g.lineWidth=T?3.2:2.6;g.lineCap='round';g.beginPath();
  P.forEach(p=>{p.y+=p.v*dt;p.x+=p.v*sl*dt;if(p.y>B.y1||p.x>B.x1+40){p.y=B.y0-20-R()*60;p.x=B.x0+R()*W*1.2-W*.2}g.moveTo(p.x,p.y);g.lineTo(p.x-p.l*sl,p.y-p.l)});g.stroke();
  // salpicaduras en todo el piso del corral (en el agua, ondas)
  const nS=Math.round((T?70:45)*dt*60/10);for(let n=0;n<nS;n++){if(R()<.45){SPL.push({x:R()*CW,y:R()*CH,t:0,w:false});continue}const i=rndTile();if(i>=0){const sx0=tx0(i)+R()*TS,sy0=ty0(i)+R()*TS;SPL.push({x:sx0,y:sy0,t:0,w:terAtPx(sx0,sy0)==='w'})}}
  SPL=SPL.filter(s=>(s.t+=dt)<(s.w?.6:.3));SPL.forEach(s=>{const q=s.t/(s.w?.6:.3),a=1-q;if(s.w){g.strokeStyle=`rgba(220,238,255,${.7*a})`;g.lineWidth=2;g.beginPath();g.ellipse(s.x,s.y,3+q*14,1.5+q*5,0,0,7);g.stroke()}
   else{g.fillStyle=`rgba(225,238,255,${.85*a})`;g.fillRect(s.x-1,s.y-2,3,3);g.fillRect(s.x-5-q*8,s.y-4-q*9,3,3);g.fillRect(s.x+3+q*8,s.y-4-q*9,3,3);if(q<.5){g.fillRect(s.x-1,s.y-6-q*12,3,3)}g.strokeStyle=`rgba(225,238,255,${.6*a})`;g.lineWidth=1.5;g.beginPath();g.ellipse(s.x,s.y,3+q*9,1+q*3,0,Math.PI,0);g.stroke()}});
  if(T){if(time>nextBolt){nextBolt=time+5+R()*9;const x0=B.x0+W*(.15+R()*.7),pts=[[x0,B.y0-40]];let x=x0,y=B.y0-40;const ty=B.y0+R()*H*.85;while(y<ty){y+=12+R()*18;x+=(R()-.5)*26;pts.push([x,y])}bolt={pts,t:now};flash=1;setTimeout(()=>{flash=.7},140);addDrop('spark',x,y)}
   if(bolt&&now-bolt.t<.28){g.strokeStyle='rgba(170,200,255,.6)';g.lineWidth=8;g.beginPath();bolt.pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.strokeStyle='rgba(255,255,240,.95)';g.lineWidth=3;g.stroke()}
   if(flash>0){g.fillStyle=`rgba(235,240,255,${flash*.55})`;g.fillRect(B.x0,B.y0,W,H);flash=Math.max(0,flash-dt*3.2)}}}
 else if(k==='nieve'){spawn(k,B);g.fillStyle='rgba(205,222,255,.12)';g.fillRect(B.x0,B.y0,W,H);
  P.forEach(p=>{p.y+=p.v*dt;p.ph+=dt;p.x+=Math.sin(p.ph*1.3)*14*dt+6*dt;if(p.y>B.y1){p.y=B.y0-6;p.x=B.x0+R()*W}if(p.x>B.x1)p.x=B.x0;g.fillStyle=`rgba(255,255,255,${p.a})`;g.fillRect(Math.round(p.x),Math.round(p.y),p.s,p.s);if(p.s===6){g.fillStyle=`rgba(255,255,255,${p.a*.6})`;g.fillRect(Math.round(p.x)-3,Math.round(p.y)+1,12,3);g.fillRect(Math.round(p.x)+1,Math.round(p.y)-3,3,12)}});
  // destellos de hielo (pocos), como en las películas
  if(SPK.length<10&&R()<dt*5){const i=rndTile(q=>!isW(q));if(i>=0)SPK.push({x:tx0(i)+R()*TS,y:ty0(i)+R()*TS,t:0,d:.9+R()*.6,s:5+R()*6})}
  SPK=SPK.filter(s=>(s.t+=dt)<s.d);SPK.forEach(s=>{const q=s.t/s.d,a=Math.sin(q*Math.PI),r=s.s*a;g.save();g.translate(s.x,s.y);g.rotate(q*.8);g.fillStyle=`rgba(230,248,255,${a})`;g.beginPath();g.moveTo(0,-r*1.6);g.lineTo(r*.22,-r*.22);g.lineTo(r*1.6,0);g.lineTo(r*.22,r*.22);g.lineTo(0,r*1.6);g.lineTo(-r*.22,r*.22);g.lineTo(-r*1.6,0);g.lineTo(-r*.22,-r*.22);g.closePath();g.fill();
   const gl=g.createRadialGradient(0,0,0,0,0,r*1.8);gl.addColorStop(0,`rgba(190,235,255,${.5*a})`);gl.addColorStop(1,'rgba(190,235,255,0)');g.fillStyle=gl;g.fillRect(-r*2,-r*2,r*4,r*4);g.restore()})}
 else if(k==='niebla'){spawn(k,B);g.fillStyle='rgba(225,230,238,.24)';g.fillRect(B.x0,B.y0,W,H);
  P.forEach(p=>{p.x+=p.v*dt;if(p.x-p.rx>B.x1){p.x=B.x0-p.rx;p.y=B.y0+R()*H}const gr=g.createRadialGradient(p.x,p.y,0,p.x,p.y,p.rx);gr.addColorStop(0,`rgba(236,240,246,${p.a})`);gr.addColorStop(1,'rgba(236,240,246,0)');g.fillStyle=gr;g.save();g.translate(p.x,p.y);g.scale(1,p.ry/p.rx);g.translate(-p.x,-p.y);g.beginPath();g.arc(p.x,p.y,p.rx,0,7);g.fill();g.restore()});
  try{for(let i=0;i<N();i++){const d=S.deco[i];if(!d||!LIGHTS[d])continue;const X=tx0(i)+TS/2,Y=ty0(i)+TS/2;const gr=g.createRadialGradient(X,Y,0,X,Y,70);gr.addColorStop(0,'rgba(255,240,200,.14)');gr.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=gr;g.fillRect(X-70,Y-70,140,140)}}catch(e){}}
 else if(k==='viento'){spawn(k,B);sway();for(let j=0;j<2;j++){const xx=B.x0+((now*90+j*W*.6)%(W+600))-300;g.fillStyle='rgba(20,30,40,.08)';g.beginPath();g.ellipse(xx,B.y0+H*(.3+j*.4),220,70,0,0,7);g.fill()}
  P.forEach(p=>{p.x+=p.v*dt;p.ph+=dt*4;p.y+=Math.sin(p.ph)*20*dt;if(p.x>B.x1+80){p.x=B.x0-80;p.y=B.y0+R()*H}
   if(p.kind==='line'){g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=3;g.beginPath();g.moveTo(p.x,p.y);g.quadraticCurveTo(p.x-p.len*.5,p.y+Math.sin(p.ph)*6,p.x-p.len,p.y);g.stroke()}
   else{g.save();g.translate(Math.round(p.x),Math.round(p.y));g.rotate(p.ph);g.fillStyle=p.c;g.fillRect(-6,-3,12,6);g.fillRect(-3,-6,6,3);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-6,3,12,3);g.restore()}})}
 else if(k==='flor'){spawn(k,B);g.fillStyle='rgba(255,200,230,.06)';g.fillRect(B.x0,B.y0,W,H);
  P.forEach(p=>{p.ph+=dt;if(p.kind==='bf'){p.x+=Math.cos(p.ph*.7)*30*dt+10*dt;p.y+=Math.sin(p.ph*1.1)*22*dt;if(p.x>B.x1+10)p.x=B.x0-10;if(p.y<B.y0||p.y>B.y1)p.y=B.y0+R()*H;const f=Math.sin(p.ph*14)>0;g.fillStyle=p.bc;g.fillRect(Math.round(p.x)-(f?9:5),Math.round(p.y)-6,f?7:4,9);g.fillRect(Math.round(p.x)+2,Math.round(p.y)-6,f?7:4,9);g.fillStyle='#2a1a10';g.fillRect(Math.round(p.x)-1,Math.round(p.y)-6,3,11)}
   else if(p.kind==='pol'){p.y-=4*dt;p.x+=Math.sin(p.ph)*8*dt;if(p.y<B.y0)p.y=B.y1;g.fillStyle=`rgba(255,226,110,${.5+.4*Math.sin(p.ph*3)})`;g.fillRect(Math.round(p.x),Math.round(p.y),3,3)}
   else{p.y+=p.v*dt;p.x+=(Math.sin(p.ph*1.5)*18+10)*dt;if(p.y>B.y1){p.y=B.y0-6;p.x=B.x0+R()*W}
    // pétalo: gota ovalada que gira y se da vuelta en el aire
    const fl=Math.cos(p.ph*p.sp),w=Math.max(.25,Math.abs(fl));g.save();g.translate(p.x,p.y);g.rotate(Math.sin(p.ph*1.2)*1.2+p.ph*.3);g.scale(w,1);
    g.fillStyle=fl>0?p.c[0]:p.c[1];g.globalAlpha=.85;g.beginPath();g.moveTo(0,-5);g.quadraticCurveTo(4.5,-1.5,0,4.5);g.quadraticCurveTo(-4.5,-1.5,0,-5);g.fill();g.globalAlpha=1;g.restore()}})}
 else if(k==='luna'){spawn(k,B);if(night){g.fillStyle='rgba(120,150,255,.08)';g.fillRect(B.x0,B.y0,W,H)}
  P.forEach(p=>{p.ph+=dt;if(p.b){p.y-=(10+Math.sin(p.ph)*3)*dt;if(p.y<B.y0)p.y=B.y1;const t=Math.floor((p.y-MT)/TS)*S.W+Math.floor((p.x-ML)/TS);if(t>=0&&t<N()&&isW(t)){g.strokeStyle='rgba(230,245,255,.7)';g.lineWidth=2;g.beginPath();g.arc(p.x,p.y,4+Math.sin(p.ph),0,7);g.stroke()}return}
   p.x+=p.vx*dt+Math.sin(p.ph)*6*dt;p.y+=p.vy*dt+Math.cos(p.ph*.8)*5*dt;if(p.x<B.x0)p.x=B.x1;if(p.x>B.x1)p.x=B.x0;if(p.y<B.y0)p.y=B.y1;if(p.y>B.y1)p.y=B.y0;const a=Math.max(0,Math.sin(p.ph*2.2))*(night?1:.4);if(a<.05)return;const gl=g.createRadialGradient(p.x,p.y,0,p.x,p.y,14);gl.addColorStop(0,`rgba(200,255,120,${.55*a})`);gl.addColorStop(1,'rgba(200,255,120,0)');g.fillStyle=gl;g.fillRect(p.x-14,p.y-14,28,28);g.fillStyle=`rgba(240,255,190,${a})`;g.fillRect(Math.round(p.x)-1,Math.round(p.y)-1,4,4)})}
 else if(k==='sol'){spawn(k,B);g.fillStyle='rgba(255,190,90,.10)';g.fillRect(B.x0,B.y0,W,H);g.save();g.globalCompositeOperation='lighter';
  for(let j=0;j<5;j++){const x=B.x0+((j*W/4.5)+now*8)%(W+300)-150,a=.05+.03*Math.sin(now*.7+j);g.fillStyle=`rgba(255,230,150,${a})`;g.beginPath();g.moveTo(x,B.y0);g.lineTo(x+60,B.y0);g.lineTo(x+60-H*.45,B.y1);g.lineTo(x-H*.45-40,B.y1);g.closePath();g.fill()}g.restore();
  // el calor sube desde el suelo: líneas onduladas que nacen en el piso, suben y se desvanecen
  P.forEach(p=>{p.u+=p.v*dt;if(p.u>1){const i=rndTile(q=>!isW(q));p.u=0;if(i>=0){const hx=tx0(i)+R()*TS,hy=ty0(i)+TS*(.5+R()*.5);if(terAtPx(hx,hy)!=='w'){p.x=hx;p.y0=hy}}}const a=Math.sin(p.u*Math.PI)*.7,yb=p.y0-p.u*46;p.ph+=dt*3;
   g.fillStyle=`rgba(255,240,200,${a*.5})`;g.fillRect(Math.round(p.x)-4,Math.round(p.y0)-1,9,2);
   g.strokeStyle=`rgba(255,248,225,${a})`;g.lineWidth=3.5;g.beginPath();for(let s=0;s<p.l;s+=3){const yy=yb-s,xx=p.x+Math.sin(p.ph+s*.28)*(2+s*.08);s?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()})}
 else if(k==='sequia'){spawn(k,B);g.fillStyle='rgba(225,170,80,.10)';g.fillRect(B.x0,B.y0,W,H);
  P.forEach((p,i)=>{p.ph+=dt*(i<18?5:1);if(i<18){const cxd=B.x0+hsh(Math.floor(now/14)*7+3)*W,cyd=B.y0+hsh(Math.floor(now/14)*13+5)*H,rr=6+i*1.6;g.fillStyle=`rgba(200,160,100,${.45-.015*i})`;g.fillRect(Math.round(cxd+Math.cos(p.ph+i)*rr*1.4),Math.round(cyd-i*3.5+Math.sin(p.ph+i)*rr*.45),6,5)}
   else{p.x+=p.v*dt;p.y+=Math.sin(p.ph)*6*dt;if(p.x>B.x1){p.x=B.x0;p.y=B.y0+R()*H}g.fillStyle='rgba(210,175,120,.5)';g.fillRect(Math.round(p.x),Math.round(p.y),4,3)}});
  // de vez en cuando pasa rodando un arbusto seco
  if(!TW&&time>nextTW){TW=twRun();nextTW=time+14+R()*14}
  if(TW){TW.x+=TW.v*dt;TW.vy=(TW.vy||0)+520*dt;TW.h=(TW.h||0)-TW.vy*dt;if(TW.h<=0){TW.h=0;if(TW.vy>60){for(let q=0;q<5;q++)TWD.push({x:TW.x+(R()-.5)*TW.r,y:TW.y+TW.r*.8,vx:-20-R()*30,vy:-10-R()*15,t:0})}TW.vy=-(110+R()*120)}TW.v+=(Math.sin(time*1.3)*8)*dt;TW.rot+=TW.v*dt/TW.r;
   TWD=TWD.filter(d=>(d.t+=dt)<.9);TWD.forEach(d=>{d.x+=d.vx*dt;d.y+=d.vy*dt;d.vy+=10*dt;const a=1-d.t/.9;g.fillStyle=`rgba(205,175,125,${.45*a})`;const s2=Math.round(4+d.t*8);g.fillRect(Math.round(d.x)-s2/2,Math.round(d.y)-s2/2,s2,s2)});
   const sc=1-Math.min(.5,TW.h/120);g.fillStyle=`rgba(60,40,20,${.28*sc})`;g.beginPath();g.ellipse(TW.x,TW.y+TW.r*.95,TW.r*.95*sc,TW.r*.25*sc,0,0,7);g.fill();TW.fi=Math.min(1,(TW.fi||0)+dt*3);g.globalAlpha=Math.max(0,Math.min(TW.fi,1-Math.max(0,TW.fa||0)));drawTW(g,TW.x,TW.y-TW.h,TW.r,TW.rot);g.globalAlpha=1;
   if(TW.x>TW.xe)TW.fa=Math.max(0,TW.fa||0)+dt*2.5;if((TW.fa||0)>=1)TW=null}}
 else if(k==='arcoiris'){spawn(k,B);const cxr=(B.x0+B.x1)/2,cyr=B.y1-H*.05,R0=Math.max(W,H)*.62,cols=['255,90,90','255,170,70','255,235,110','120,220,120','110,170,255','130,120,230','190,130,230'];
  g.save();g.globalCompositeOperation='screen';const al=.10+.03*Math.sin(now*.8);cols.forEach((c,i)=>{for(let s=0;s<3;s++){g.strokeStyle=`rgba(${c},${al*(s===1?1:.5)})`;g.lineWidth=8;g.beginPath();g.arc(cxr,cyr,R0-i*12-(s-1)*5,Math.PI*1.1,Math.PI*1.9);g.stroke()}});g.restore();
  P.forEach(p=>{p.ph+=dt*2;const a=Math.max(0,Math.sin(p.ph));g.fillStyle=`rgba(255,255,230,${a*.8})`;const x=Math.round(p.x),y=Math.round(p.y);g.fillRect(x-1,y-p.s*3,3,p.s*6+3);g.fillRect(x-p.s*3,y-1,p.s*6+3,3)})}
 g.restore();
 // la luna, arriba del corral
 if(k==='luna'){const mx=B.x1-36,my=B.y0+40,glow=night?1:.5;const gr=g.createRadialGradient(mx,my,10,mx,my,90);gr.addColorStop(0,`rgba(220,230,255,${.35*glow})`);gr.addColorStop(1,'rgba(220,230,255,0)');g.fillStyle=gr;g.fillRect(mx-90,my-90,180,180);
  g.fillStyle=`rgba(245,243,225,${.6+.4*glow})`;g.beginPath();g.arc(mx,my,30,0,7);g.fill();g.fillStyle=`rgba(200,200,185,${.5*glow+.2})`;[[-9,-7,7],[8,5,5],[-3,12,4],[12,-11,4]].forEach(([a,b,r])=>{g.beginPath();g.arc(mx+a,my+b,r,0,7);g.fill()})}
 // monedas y chispas para tocar
 if(k==='arcoiris'&&!(WXS.prev&&Date.now()<WXS.until)&&time>nextDrop){nextDrop=time+25+R()*25;addDrop('coin')}
 drops=drops.filter(d=>time-d.t0<d.life);drops.forEach(d=>{const u=time-d.t0;let y=d.y;if(d.kind==='coin'){const f=Math.min(1,u/1.2);y=d.y0+(d.y-d.y0)*(1-Math.pow(1-f,3));if(f>=1)y=d.y-Math.abs(Math.sin(u*3))*3}
  const fade=Math.min(1,(d.life-u)/3);g.globalAlpha=fade;if(d.kind==='coin'){try{g.drawImage(COINC,Math.round(d.x)-11,Math.round(y)-11,22,22)}catch(e){g.fillStyle='#ffd84a';g.beginPath();g.arc(d.x,y,8,0,7);g.fill()}
   g.fillStyle=`rgba(255,240,150,${.4+.3*Math.sin(u*6)})`;g.fillRect(Math.round(d.x)+8,Math.round(y)-12,2,2)}
  else{const s=1+.2*Math.sin(u*12);g.fillStyle='rgba(255,240,120,.35)';g.beginPath();g.arc(d.x,y,12*s,0,7);g.fill();g.strokeStyle='#fff6a0';g.lineWidth=2;g.beginPath();for(let j=0;j<5;j++){const a=j*1.256+u*2;g.moveTo(d.x,y);g.lineTo(d.x+Math.cos(a)*9*s,y+Math.sin(a)*9*s)}g.stroke();g.fillStyle='#ffffff';g.fillRect(Math.round(d.x)-2,Math.round(y)-2,4,4)}
  g.globalAlpha=1;d.dy=y})}
try{const _d=draw;draw=function(){_d.apply(this,arguments);try{drawWx()}catch(e){}}}catch(e){console.warn('wx draw',e)}
/* tocar monedas/chispas */
try{const _cw=clickWorld;clickWorld=function(p){if(ui.mode!=='build'&&!ui.placing){const i=drops.findIndex(d=>Math.hypot(p.x-d.x,p.y-(d.dy||d.y))<22);if(i>=0){const d=drops[i];drops.splice(i,1);S.coins+=d.val;try{parts.push({k:'coin',x:d.x,y:d.dy||d.y,t:0,vy:-40})}catch(e){}try{toast(`${d.kind==='coin'?'¡Moneda del arcoíris!':'¡Chispa de tormenta!'} +${fmt(d.val)} monedas`)}catch(e){}try{hud();save()}catch(e){}return}}return _cw.apply(this,arguments)}}catch(e){console.warn('wx click',e)}

/* ---------- cartel del clima en el corral ---------- */
const st=document.createElement('style');st.textContent=`#wxChip{position:absolute;left:6px;top:6px;z-index:6;display:flex;align-items:center;gap:5px;padding:3px 9px 3px 6px;border-radius:14px;background:rgba(20,14,8,.78);border:2px solid #c9a56a;color:#ffe9b0;font:700 12px system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 0 #0006}#wxChip b{font-size:15px;line-height:1}#wxChip.prev{border-color:#7fd6ff}
.wxl{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:6px;margin-top:8px}.wxl button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 4px;font-size:11px}.wxl button b{font-size:20px}.wxcur{background:#26323e;border:2px solid #c9a56a;border-radius:10px;padding:8px 10px;margin:6px 0}`;document.head.appendChild(st);
function chip(){const w=document.getElementById('cvWrap');if(!w)return;let c=document.getElementById('wxChip');if(!c){c=document.createElement('div');c.id='wxChip';c.onclick=ev=>{ev.stopPropagation();openWx()};w.appendChild(c)}
 const k=vis(),pv=WXS.prev&&Date.now()<WXS.until;const html=`<b>${WX[k].ic}</b>${pv?'Vista previa: ':''}${WX[k].n}`;if(c.innerHTML!==html)c.innerHTML=html;c.classList.toggle('prev',!!pv);if(getComputedStyle(w).position==='static')w.style.position='relative'}
setInterval(chip,1000);
function left(){const end=weekStart(Date.now())+7*DAY,ms=end-Date.now(),d=Math.floor(ms/DAY),h=Math.floor(ms%DAY/36e5);return d>0?`${d} día${d>1?'s':''} y ${h} h`:`${h} h`}
window.openWx=function(){const k=wxNow(),W=WX[k],sun=new Date().getDay()===0;
 const list=KEYS.map(q=>`<button data-wxp="${q}" class="${q===k?'pri':''}"><b>${WX[q].ic}</b>${WX[q].n}</button>`).join('');
 openModal(`<button class="x" data-a="close">✕</button><h2 style="margin:0 0 4px">Clima de la semana</h2>
  <div class="wxcur"><div style="font-size:18px;font-weight:800">${W.ic} ${W.n}</div><div class="small" style="margin-top:4px">${W.d}</div><div class="small muted" style="margin-top:6px">Cambia en ${left()} (cada lunes, igual para todos los jugadores).</div></div>
  <div class="small"><b>La semana que viene:</b> ${sun?`${WX[wxNext()].ic} ${WX[wxNext()].n}`:'se conoce el domingo'}</div>
  <p class="small muted" style="margin:10px 0 0">Mirá cómo se ve cada clima (solo la animación, 30 segundos):</p><div class="wxl">${list}</div>`);
 setTimeout(()=>{document.querySelectorAll('[data-wxp]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();WXS.prev=b.dataset.wxp;WXS.until=Date.now()+30000;try{closeModal()}catch(e){}})},30)};
}catch(e){console.warn('clima',e)}})();
