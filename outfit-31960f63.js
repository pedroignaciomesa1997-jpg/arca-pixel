/* ===== Pocket Fauna: personaje nuevo — ropero por pestañas, bonus de ropa, conjuntos y atuendos guardados ===== */
(function(){try{
if(typeof SHOPAV==='undefined'||typeof renderChar!=='function')return;
/* ---------- 50 prendas nuevas (dic 2026) ---------- */
const NEWITEMS={
 hair:[['mechon','Mechón de costado',1],['samurai','Rodete samurái',2],['hippie','Largo con raya al medio',0],['pixie','Pixie',0],['media','Media cola',1],['pompadour','Pompadour',2],['caracol','Rulos largos',2],['rastasaltas','Rastas atadas',2],
   ['oropelo','Pelo dorado',3,null,'gold'],['bicolor','Pelo bicolor',3,null,'bicolor'],['hielopelo','Pelo de hielo',4,null,'ice'],['nube','Pelo nube',4,null,'cloud']],
 tpat:[['musculosa','Musculosa blanca',0,7,'musculosa'],['polo','Chomba verde',1,3,'polo'],['jersey','Suéter navideño',2,0,'jersey'],['arcoirisr','Remera arcoíris',3,'#e85050','arcoiris']],
 pants:[['pazul','Pantalón azul',0,4,null],['pamarillo','Pantalón amarillo',1,2,null],['pturquesa','Pantalón turquesa',1,10,null],['capri','Capri',0,'#e8e0c8','capri'],['psastre','Pantalón de traje',1,'#5a5a66','sastre'],
   ['cargo','Cargo',1,'#7a7a5a','cargo'],['pana','Pana',1,'#8a5a3a','pana'],['pescoces','Escocés',2,'#c83a3a','escoces'],['jeanroto','Jean roto',2,'#5a8ad8','roto'],['pfloreado','Floreado',2,'#f2a0c8','flores'],
   ['pcuero','Cuero',2,'#2a2a2e','cuero'],['pleopardo','Leopardo',3,'#e0a848','leopardo'],['pneon','Neón',3,'#7aff5a','neon'],['pestrellas','Estrellado',3,'#2a2a6a','estrellas'],
   ['pdiamante','Diamante',4,'#8ae8ff','diamante'],['plava','Lava',4,'#ff4a1e','lava'],['pholo','Holográfico',4,'#c8a8f0','holo']],
 shoes:[['zgrises','Zapatillas grises',0,'#8a8a92',null],['zbeige','Zapatillas beige',0,'#d8c4a0',null],['sandalias','Sandalias',0,'#8a5a3a','sandalias'],['charol','Zapatos de charol',1,'#1e1e24','charol'],
   ['botines','Botines de fútbol',1,'#f2f2f2','botines'],['crocs','Crocs',1,'#3ad86a','crocs'],['botasnieve','Botas de nieve',1,'#e8e8f0','nieve'],['pantuflas','Pantuflas de conejo',2,'#f2f2f2','pantuflas'],
   ['borcegos','Borcegos',2,'#2a2a2e','borcegos'],['botasvaquero','Botas texanas',2,'#9a5a2a','texanas'],['zleopardo','Zapatillas leopardo',2,'#e0a848','leopardo'],['patines','Patines',3,'#e04848','patines'],
   ['zhielo','Zapatillas de hielo',3,'#bfe8ff','hielo'],['zneon','Zapatillas neón',3,'#7aff5a','neon'],['zalas','Zapatillas con alitas',4,'#f2f2f2','alas'],['zlava','Zapatillas de lava',4,'#ff4a1e','lava'],['zholo','Zapatillas holográficas',4,'#c8a8f0','holo']]};
const NEWIDS=new Set();
for(const c in NEWITEMS)for(const[id,n,r,col,pat]of NEWITEMS[c]){if(!(SHOPAV[c]||[]).some(i=>i.id===id)){const it={id,n,r};if(col!=null)it.col=col;if(pat)it.pat=pat;SHOPAV[c].push(it)}NEWIDS.add(c+':'+id)}
const NEWITEMS2={
 hair:[['emo','Emo',1],['rapadolineas','Rapado con líneas',2],['colabaja','Cola baja',0],['ondacorta','Ondulado corto',0],['chongo','Chongo bajo',1],['trenzacorona','Trenza corona',2],['larguisimo','Larguísimo',2],['erizo','Erizado',1],
   ['neonpelo','Pelo neón',3,null,'neon'],['sombra','Pelo sombra',3,null,'shadow'],['estrellaspelo','Pelo estrellado',4,null,'stars']],
 hat:[['gorraplana','Gorra plana',0,'#3a3a46'],['texano','Sombrero texano blanco',2],['turbante','Turbante',2,'#e8913a'],['aureolaarcoiris','Aureola arcoíris',4]],
 acc:[['lentesrosa','Lentes rosas',1],['antiparras','Antiparras',1],['colmillos','Colmillos de vampiro',2],['mascaratiki','Máscara tiki',3],['cadenaoro','Cadena de oro',3],['collarflores','Collar de flores',1],
   ['bandolera','Bandolera',0],['jetpack','Mochila cohete',4],['alashada','Alas de hada',3],['helado','Helado',0],['linterna','Linterna',1]],
 tpat:[['camisaazul','Camisa azul',0,4,'camisa'],['canguro','Buzo canguro violeta',1,5,'canguro'],['camperacuero','Campera de cuero',2,'#2a2a2e','campera'],['remeraneon','Remera neón',3,'#7aff5a','neon']],
 pants:[['pmostaza','Pantalón mostaza',0,'#c8a028',null],['plila','Pantalón lila',1,'#b8a0e8',null],['pcoral','Pantalón coral',1,'#f27a6a',null],['pchef','Pantalón de chef',1,'#3a3a46','chef'],['pmarinero','Pantalón marinero',1,'#2a4a8a','marinero'],
   ['ptie','Batik',2,'#9a6ae8','tiedye'],['pcamonieve','Camuflaje nieve',2,'#d8dce8','camonieve'],['pesqueleto','Esqueleto',3,'#1e1e24','huesos'],['pnube','Nubes',3,'#a8d8ff','nubes'],['paurora','Aurora',4,'#5ae8b0','aurora']],
 shoes:[['zmostaza','Zapatillas mostaza',0,'#c8a028',null],['zlila','Zapatillas lilas',1,'#b8a0e8',null],['zcoral','Zapatillas coral',1,'#f27a6a',null],['alpargatas','Alpargatas',0,'#e8dcc0','alpargatas'],['zmilitar','Borcegos militares',1,'#5a6a3a','militar'],
   ['botasaltas','Botas altas',2,'#5a2a2a','altas'],['pantuflasoso','Pantuflas de oso',2,'#8a5a3a','pantuflasoso'],['zestrella','Zapatillas estrella',3,'#f2c040','estrella'],['zcohete','Zapatillas cohete',4,'#c8ccd8','cohete'],['zaurora','Zapatillas aurora',4,'#5ae8b0','aurora']]};
for(const c in NEWITEMS2)for(const[id,n,r,col,pat]of NEWITEMS2[c]){if(!(SHOPAV[c]||[]).some(i=>i.id===id)){const it={id,n,r};if(col!=null)it.col=col;if(pat)it.pat=pat;SHOPAV[c].push(it)}NEWIDS.add(c+':'+id)}
window.PF_NEWIDS=NEWIDS;
/* ---------- estadísticas ---------- */
const ST={
 oro:{n:'Oro',ic:'🪙',u:'%',R:[[1,2],[1,3],[2,5],[4,8],[6,12]],cap:30,d:'más oro de tus animales felices'},
 suerte:{n:'Suerte',ic:'🍀',u:'',R:[[1,2],[1,3],[2,5],[4,8],[6,12]],cap:30,d:'más chances de animales y prendas raras en huevos, cajas y baúles'},
 regalo:{n:'Regalo diario',ic:'🎁',u:'',R:[[10,50],[30,120],[50,300],[150,500],[300,900]],cap:1500,d:'monedas extra en el regalo diario (base 250)'},
 acum:{n:'Acumulación',ic:'⏳',u:'',R:[[10,30],[20,60],[30,120],[60,180],[120,300]],cap:720,d:'tiempo extra que el corral junta oro sin que entres (base 24 h)'}};
const SK=['oro','suerte','regalo','acum'];
const CATS=[['hair','hair','Peinado'],['hat','hat','Sombrero'],['acc','acc','Accesorio'],['tpat','shirt','Remera'],['pants','pantsId','Pantalón'],['shoes','shoesId','Calzado']];
const COFF={hair:0,hat:1,acc:2,tpat:0,pants:3,shoes:2};
/* prendas con estadística elegida a mano (lo demás sale de forma fija según la prenda) */
const FIX={dorada:'oro',pdorado:'oro',zdoradas:'oro',corona:'oro',medalla:'oro',perlas:'oro',aros:'oro',diamante:'oro',zdiamante:'oro',
 flor:'suerte',coronaflores:'suerte',trebol:'suerte',aureola:'suerte',alas:'suerte',varita:'suerte',mago:'suerte',unicornio:'suerte',lentesestrella:'suerte',
 fiesta:'regalo',globo:'regalo',navidad:'regalo',reno:'regalo',monio:'regalo',
 mochila:'acum',reloj:'acum',casco:'acum',botas:'acum',safari:'acum',
 oropelo:'oro',pdiamante:'oro',zalas:'suerte',nube:'suerte',jersey:'regalo',pantuflas:'acum',botasnieve:'acum',zhielo:'suerte',plava:'oro',zlava:'oro',
 cadenaoro:'oro',jetpack:'acum',alashada:'suerte',aureolaarcoiris:'suerte',estrellaspelo:'suerte',helado:'regalo',collarflores:'regalo',linterna:'acum',zestrella:'suerte',zcohete:'acum'};
const hsh=s=>{let h=7;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))>>>0;return h};
/* cada prenda tiene un tipo de bonus fijo, pero el valor se sortea al conseguirla, dentro del rango de su rareza */
const statKind=(cat,it)=>FIX[it.id]||SK[(hsh(it.id)+COFF[cat])%4];
const statRange=(k,it)=>ST[k].R[Math.max(0,Math.min(4,it.r|0))];
let _svT=0;const saveSoon=()=>{clearTimeout(_svT);_svT=setTimeout(()=>{try{save()}catch(e){}},400)};
function isStarter(cat,it){return (cat==='hair'&&S.unl&&S.unl.hair&&S.unl.hair[0]===it.id)||(cat==='tpat'&&it.id==='lisa')}
 function itemStat(cat,it){if(!it||it.id==='none'||it.id==='base')return null;if(isStarter(cat,it))return null;
  const r0=Math.max(0,Math.min(4,it.r|0));const own=(S.unl[cat]||[]).includes(it.id);if(!own)return{k:'any',r:r0,range:true};
  S.istat=S.istat||{};const key=cat+':'+it.id;let r=S.istat[key];
  if(!r||!ST[r.k]){const k=SK[Math.floor(Math.random()*SK.length)],[lo,hi]=statRange(k,it);r={k,v:lo+Math.floor(Math.random()*(hi-lo+1))};S.istat[key]=r;saveSoon()}
  const [lo,hi]=statRange(r.k,it);return{k:r.k,v:r.v,lo,hi}}
const fmtMin=m=>{m=Math.round(m);const h=Math.floor(m/60),mm=m%60;return h?(h+' h'+(mm?' '+mm+' min':'')):mm+' min'};
const fmtV=(k,v)=>k==='acum'?fmtMin(v):Math.round(v)+ST[k].u;
const badge=(s)=>!s?'':s.k==='any'?`<span class="pfb pfb-any" title="Al conseguirla se sortea un bonus al azar (oro, suerte, regalo o tiempo). Cuanto más rara la prenda, más alto puede salir.">🎲 ${['común','poco común','rara','épica','legendaria'][s.r]}</span>`:s.range?`<span class="pfb pfb-${s.k}" title="Bonus al azar entre ${fmtV(s.k,s.lo)} y ${fmtV(s.k,s.hi)}">${s.k==='acum'?fmtMin(s.lo)+'–'+fmtMin(s.hi):s.lo+'–'+s.hi+ST[s.k].u} ${ST[s.k].ic}</span>`:`<span class="pfb pfb-${s.k}" title="Rango: ${fmtV(s.k,s.lo)} a ${fmtV(s.k,s.hi)}">+${fmtV(s.k,s.v)} ${ST[s.k].ic}</span>`;
/* ---------- conjuntos ---------- */
const SETS=[
 {id:'pirata',n:'Pirata',p:{hat:'pirata',acc:'parche',shirt:'rayasroja',pantsId:'pnegro',shoesId:'botas'},b:{suerte:6,oro:4}},
 {id:'explorador',n:'Explorador',p:{hat:'safari',acc:'mochila',shirt:'camuflaje',pantsId:'pcamo',shoesId:'botas'},b:{acum:240,oro:3}},
 {id:'granjero',n:'Granjero',p:{hat:'paja',acc:'panuelo',shirt:'lenadora',pantsId:'jean',shoesId:'botaslluvia'},b:{oro:6,acum:120}},
 {id:'elegante',n:'De gala',p:{hat:'galera',acc:'monoculo',shirt:'smoking',pantsId:'pnegro',shoesId:'znegras'},b:{regalo:300,oro:3}},
 {id:'hincha',n:'Hincha albiceleste',p:{hat:'vincha',acc:'bufanda',shirt:'albiceleste',pantsId:'pceleste',shoesId:'zblancas'},b:{regalo:250,suerte:3}},
 {id:'inter',n:'Nerazzurro',p:{acc:'bufanda',shirt:'nerazzurra',pantsId:'pnegro',shoesId:'znegras'},b:{regalo:250,suerte:3}},
 {id:'playa',n:'Día de playa',p:{hat:'piluso',acc:'lentes',shirt:'hawaiana',pantsId:'bermuda',shoesId:'ojotas'},b:{regalo:200,acum:120}},
 {id:'fiesta',n:'Fiesta',p:{hat:'fiesta',acc:'globo',shirt:'lunares',pantsId:'short',shoesId:'zluces'},b:{regalo:220,suerte:4}},
 {id:'gladiador',n:'Gladiador',p:{hat:'gladiador',acc:'escudo',shirt:'armadura',pantsId:'pgris',shoesId:'botas'},b:{oro:8,acum:180}},
 {id:'mago',n:'Hechicero',p:{hat:'mago',acc:'varita',shirt:'galaxia',pantsId:'pgalaxia',shoesId:'zgalaxia'},b:{suerte:12}},
 {id:'astro',n:'Astronauta',p:{hat:'astronauta',acc:'visor',shirt:'espacial',pantsId:'pplateado',shoesId:'zplateadas'},b:{oro:10,acum:180}},
 {id:'dorado',n:'Rey Midas',p:{hat:'corona',acc:'medalla',shirt:'dorada',pantsId:'pdorado',shoesId:'zdoradas'},b:{oro:15}},
 {id:'hielo',n:'Reino de hielo',p:{hat:'coronahielo',acc:'alas',shirt:'diamante',pantsId:'pplateado',shoesId:'zdiamante'},b:{suerte:10,oro:6}},
 {id:'vaquero',n:'Vaquero',p:{hat:'vaquero',acc:'panuelo',shirt:'lenadora',pantsId:'pcuero',shoesId:'botasvaquero'},b:{oro:6,regalo:150}},
 {id:'invierno',n:'Invierno',p:{hat:'pompon',acc:'bufanda',shirt:'jersey',pantsId:'pana',shoesId:'botasnieve'},b:{acum:180,regalo:150}},
 {id:'aurora',n:'Aurora boreal',p:{hat:'aureolaarcoiris',acc:'alashada',shirt:'holografica',pantsId:'paurora',shoesId:'zaurora'},b:{suerte:10,regalo:200}},
 {id:'vampiro',n:'Vampiro',p:{acc:'colmillos',shirt:'camperacuero',pantsId:'pcuero',shoesId:'borcegos'},b:{oro:5,acum:120}},
 {id:'fuego',n:'Señor del fuego',p:{hat:'coronafuego',acc:'alasdragon',shirt:'fuego',pantsId:'pfuego',shoesId:'zfuego'},b:{oro:12,suerte:6}}];
const F2C={hair:'hair',hat:'hat',acc:'acc',shirt:'tpat',pantsId:'pants',shoesId:'shoes'};
const itemBy=(cat,id)=>(SHOPAV[cat]||[]).find(i=>i.id===id);
/* las piezas que no existen en el juego se descartan para que ningún conjunto quede imposible */
SETS.forEach(st=>{for(const f in st.p)if(!itemBy(F2C[f],st.p[f]))delete st.p[f]});
const setHave=(st)=>Object.keys(st.p).filter(f=>(S.unl[F2C[f]]||[]).includes(st.p[f])).length;
const setOn=(st,av)=>Object.keys(st.p).length>=3&&Object.keys(st.p).every(f=>av[f]===st.p[f]);
const bTxt=b=>Object.keys(b).map(k=>`+${fmtV(k,b[k])} ${ST[k].ic}`).join(' ');
/* ---------- total de bonus ---------- */
let OBK='',OB=null;
function calc(){const av=S.av||{},bp=(typeof budPet==='function')?budPet():null,key=JSON.stringify([av,bp&&bp.id]);if(key===OBK&&OB)return OB;
 const t={oro:0,suerte:0,regalo:0,acum:0},parts=[];
 CATS.forEach(([cat,f,lbl])=>{const it=itemBy(cat,av[f]),s=itemStat(cat,it);if(s){t[s.k]+=s.v;parts.push({t:`${lbl}: ${it.n}`,k:s.k,v:s.v})}});
 const sets=SETS.filter(st=>setOn(st,av));sets.forEach(st=>{for(const k in st.b){t[k]+=st.b[k];parts.push({t:`Conjunto ${st.n}`,k,v:st.b[k]})}});
 /* remera, pantalón y calzado del mismo color */
 try{const c1=itemCol('tpat',itemBy('tpat',av.shirt),av),c2=itemCol('pants',itemBy('pants',av.pantsId),av),c3=itemCol('shoes',itemBy('shoes',av.shoesId),av);
  if(c1&&c1===c2&&c2===c3){t.oro+=2;t.suerte+=2;parts.push({t:'Todo combinado (mismo color)',k:'oro',v:2},{t:'Todo combinado (mismo color)',k:'suerte',v:2})}}catch(e){}
 if(bp&&AMAP[bp.id]){const v=[1,2,3,4,6][AMAP[bp.id].tier]||1;t.oro+=v;parts.push({t:`Mascota: ${bp.name||AMAP[bp.id].n}`,k:'oro',v})}
 for(const k of SK)t[k]=Math.min(ST[k].cap,t[k]);
 OBK=key;return OB={t,parts,sets}}
window.OUTFIT=()=>calc().t;
/* ---------- enganches con la economía ---------- */
try{const _db=window.decoBoost;window.decoBoost=c=>(_db?_db(c):0)+calc().t.oro/100}catch(e){}
try{const _rt=rollTier;rollTier=function(odds){const L=calc().t.suerte;if(!L||!Array.isArray(odds))return _rt(odds);return _rt(odds.map((o,i)=>o*(1+L/100*i*.6)))};window.rollTier=rollTier}catch(e){}
try{claimDaily=function(){if(!dailyAvail())return;const b=Math.round(calc().t.regalo),g=250+b;S.coins+=g;S.daily=new Date().toDateString();toast(`Regalo diario: +${g} ${coinImg(14)}${b?` <span style="color:#9be06e">(+${b} por tu ropa)</span>`:''}`);save();hud()};window.claimDaily=claimDaily}catch(e){}
try{effSec=function(since,sec){const CAP=CAP_S+calc().t.acum*60;if(since>=CAP)return 0;sec=Math.min(sec,CAP-since);const full=Math.max(0,Math.min(sec,FULL_S-since));return full+(sec-full)*LATE_F};window.effSec=effSec}catch(e){}
const refreshEco=()=>{OBK='';try{computeRegions()}catch(e){}try{hud()}catch(e){}};
/* el texto "se acumula hasta 24 h" muestra las horas reales */
try{const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{const m=calc().t.acum;if(m){const el=document.getElementById('rateTxt');if(el)el.innerHTML=el.innerHTML.replace(/se acumula hasta 24 h/,'se acumula hasta '+fmtMin(24*60+m))}}catch(e){}return r};window.hud=hud}catch(e){}
/* ---------- pantalla del personaje ---------- */
const css=`
#view-personaje .pfwrap{display:grid;grid-template-columns:280px minmax(0,1fr);gap:14px;align-items:start}
#view-personaje .pfleft{display:flex;flex-direction:column;gap:10px}
#view-personaje .pfstage canvas{width:100%;height:auto;image-rendering:pixelated;border-radius:10px;display:block;border:3px solid #1b120b;box-shadow:0 0 0 2px #6b4a2c}
#view-personaje .pfbox{background:linear-gradient(#4a2f1b,#3a2414);border-radius:10px;box-shadow:0 0 0 2px #1b120b,inset 0 0 0 2px #6b4a2c;padding:10px}
#view-personaje .pfbox h3{margin:0 0 6px;font-size:13px;color:#ffd257;letter-spacing:.5px}
#view-personaje .pfstat{display:grid;grid-template-columns:22px 1fr auto;gap:2px 6px;align-items:center;font-size:12px;margin:5px 0}
#view-personaje .pfstat .ic{font-size:16px;text-align:center}
#view-personaje .pfstat .bar{grid-column:2/4;height:7px;border-radius:4px;background:#1b120b;overflow:hidden}
#view-personaje .pfstat .bar i{display:block;height:100%;border-radius:4px}
#view-personaje .pfstat b{color:#fff}
#view-personaje .pfparts{font-size:11px;color:#d8c8a8;margin:6px 0 0;padding:0;list-style:none;max-height:120px;overflow:auto}
#view-personaje .pfparts li{display:flex;justify-content:space-between;gap:6px;border-top:1px dashed #6b4a2c55;padding:2px 0}
#view-personaje .pftabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;margin-bottom:8px;scrollbar-width:thin}
#view-personaje .pftabs button{flex:0 0 auto;padding:6px 11px;font-size:12px;white-space:nowrap;min-height:34px}
#view-personaje .pftabs button.on{background:linear-gradient(#5fb84a,#3f8a30)!important;color:#fff;border-color:#1b3a12!important}
#view-personaje .pftabs button small{opacity:.75;margin-left:4px}
#view-personaje .pfgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:7px}
#view-personaje .pfgrid .tcard{padding:6px 4px 8px;min-height:128px;display:flex;flex-direction:column;align-items:center;gap:3px}
#view-personaje .pfgrid .tcard img{width:72px;height:72px;margin:0 auto;image-rendering:pixelated}
#view-personaje .pfgrid .tcard.lock{opacity:.55;cursor:default}
#view-personaje .pfgrid .tcard.lock img{filter:grayscale(1) brightness(.45)}
#view-personaje .pfgrid .tcard .lk{position:absolute;top:4px;left:5px;font-size:12px}
#view-personaje .pfgrid .tcard .nm{font-size:11px;line-height:1.15}
#view-personaje .pfb{display:inline-block;font-size:10px;font-weight:800;padding:1px 5px;border-radius:6px;background:#1b120b;color:#ffd257;white-space:nowrap}.pfb-any{color:#e8d9b8}
#view-personaje .pfb-suerte{color:#8ae86a}#view-personaje .pfb-regalo{color:#ff9ad0}#view-personaje .pfb-acum{color:#8ad0ff}
#view-personaje .pfsets{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px}
#view-personaje .pfset{background:var(--panel2);border:3px solid var(--line);border-radius:10px;padding:8px;display:flex;gap:8px;align-items:center}
#view-personaje .pfset.on{border-color:#7cff8a;box-shadow:0 0 0 2px #2a6a1e}
#view-personaje .pfset img{width:84px;height:84px;flex:none;image-rendering:pixelated}
#view-personaje .pfset .pcs{display:flex;flex-wrap:wrap;gap:3px;margin:4px 0}
#view-personaje .pfset .pc{font-size:10px;padding:1px 5px;border-radius:5px;background:#1b120b;color:#aaa}
#view-personaje .pfset .pc.ok{color:#9be06e}
#view-personaje .pfset button{padding:4px 10px;font-size:12px;margin-top:3px}
#view-personaje .pfslots{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
#view-personaje .pfslot{background:var(--panel2);border:2px solid var(--line);border-radius:8px;padding:4px;text-align:center;font-size:10px}
#view-personaje .pfslot img{width:46px;height:46px;display:block;margin:0 auto}
#view-personaje .pfslot .rw{display:flex;gap:3px;margin-top:3px}
#view-personaje .pfslot .rw button{flex:1;padding:2px 0;font-size:10px;min-height:22px}
#view-personaje .pfnote{font-size:11px;color:var(--muted);margin:8px 0 0}
#view-personaje .pfbody .opt{margin:8px 0}
#view-personaje .pfcol{margin:0 0 10px;padding:8px;border-radius:8px;background:#1b120b55}
#view-personaje .pfcol .lbl{font-size:12px;margin-bottom:5px}
#view-personaje .pfcol .sw2{display:flex;flex-wrap:wrap;gap:6px}
#view-personaje .pfcol .sw2 button{width:30px;height:30px;min-height:0;padding:0;border-radius:7px;border:3px solid #1b120b}
#view-personaje .pfcol .sw2 button.on{outline:3px solid #ffd257;outline-offset:1px}
#pfMini{position:fixed;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));width:min(44vw,280px);z-index:60;opacity:0;pointer-events:none;transform:translateY(14px) scale(.96);transition:opacity .18s,transform .18s;cursor:pointer}
#pfMini.show{opacity:1;pointer-events:auto;transform:none}
#pfMini canvas{width:100%;height:auto;display:block;image-rendering:pixelated;border-radius:9px;border:3px solid #1b120b;box-shadow:0 0 0 2px #6b4a2c,0 6px 18px #000a}
#pfMini span{position:absolute;left:6px;top:5px;font-size:10px;font-weight:800;color:#fff;background:#1b120bcc;padding:1px 6px;border-radius:5px}
#view-personaje details.pfwhat{margin-top:6px}
#view-personaje details.pfwhat>summary{cursor:pointer;font-size:12px;color:#ffd257;font-weight:700}
@media(max-width:999px){#view-personaje .pftabs{flex-wrap:wrap;overflow:visible}#view-personaje .pftabs button{flex:1 0 auto;padding:6px 8px}}
#view-personaje .pfcount{font-size:12px;color:var(--muted);margin:0 0 6px}
@media(min-width:1000px){#view-personaje .pftabs{flex-wrap:wrap;overflow:visible}}
@media(min-width:1000px){#view-personaje .pfwrap{grid-template-columns:minmax(380px,1.35fr) minmax(250px,1fr) minmax(270px,1fr);grid-template-areas:"stage name stats" "stage slots stats" "baul baul stats" "right right right";gap:12px}
 #view-personaje .pfleft{display:contents}#view-personaje .pfstage{grid-area:stage;align-self:start}#view-personaje .pfname{grid-area:name}#view-personaje .pfsl{grid-area:slots}#view-personaje .pfbaul{grid-area:baul}#view-personaje .pfstats{grid-area:stats;align-self:stretch}#view-personaje .pfright{grid-area:right;min-width:0}
 #view-personaje .pfstats .pfparts{max-height:96px}#view-personaje .pfbaul .item{display:flex!important;flex-direction:row!important;align-items:center;justify-content:space-between;gap:12px}#view-personaje .pfbaul .item .top{flex:1;min-width:0}#view-personaje .pfbaul .item>button{width:auto;min-width:150px;flex:none}#view-personaje .pfgrid{grid-template-columns:repeat(auto-fill,minmax(112px,1fr))}}
@media(max-width:820px){#view-personaje .pfwrap{grid-template-columns:minmax(0,1fr);gap:10px}#view-personaje .pfleft{display:contents}#view-personaje .pfwrap>*,#view-personaje .pfleft>*{min-width:0}
 #view-personaje .pfstage{order:1;max-width:420px;width:100%;justify-self:center}#view-personaje .pfname{order:2}#view-personaje .pfright{order:3}#view-personaje .pfstats{order:4}#view-personaje .pfsl{order:5}#view-personaje .pfbaul{order:6}}
@media(max-width:480px){#view-personaje .pfgrid{grid-template-columns:repeat(auto-fill,minmax(88px,1fr))}#view-personaje .pfgrid .tcard img{width:62px;height:62px}}`;
const st=document.createElement('style');st.id='pfoutfit';st.textContent=css;document.head.appendChild(st);
/* vista previa recortada: para cabeza y accesorios se acerca a la parte de arriba */
const PCC=new Map();function prevC(av,mode){const k=mode+JSON.stringify(av);let u=PCC.get(k);if(u)return u;if(PCC.size>600)PCC.clear();
 try{const c=avatarCanvas(av),g=c.getContext('2d'),W=c.width,H=c.height,d=g.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>10){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  const BX={top:[24,0,84,60],shirt:[26,44,80,62],low:[34,84,64,48],feet:[38,110,56,22]}[mode];
  if(c.width===132&&BX){const[bx,by,bw,bh]=BX,S2=Math.max(bw,bh)+2,o=document.createElement('canvas');o.width=S2;o.height=S2;const og=o.getContext('2d');og.imageSmoothingEnabled=false;og.drawImage(c,bx,by,bw,bh,Math.round((S2-bw)/2),Math.round((S2-bh)/2),bw,bh);u=o.toDataURL()}
  else if(x1<x0){u=c.toDataURL()}else{let bw=x1-x0+1,bh=y1-y0+1;if(mode==='top'){bh=Math.max(10,Math.round(bh*.55))}else if(mode==='low'){const cut=Math.round(bh*.45);y0+=cut;bh-=cut}else if(mode==='feet'){const cut=Math.round(bh*.72);y0+=cut;bh-=cut;const cx=(x0+x1)/2;bw=Math.min(bw,Math.round(bh*2.2));x0=Math.round(cx-bw/2)}
   const S2=Math.max(bw,bh)+4,o=document.createElement('canvas');o.width=S2;o.height=S2;const og=o.getContext('2d');og.imageSmoothingEnabled=false;og.drawImage(c,x0,y0,bw,bh,Math.round((S2-bw)/2),Math.round((S2-bh)/2),bw,bh);u=o.toDataURL()}}catch(e){u=avPrev(av)}
 PCC.set(k,u);return u}
/* colores gratis de la prenda básica (remera lisa, pantalón y calzado comunes) */
const COLK={tpat:['top0','lisa',4,'Color de la remera lisa'],pants:['pants0','base',8,'Color del pantalón'],shoes:['shoes0','base',9,'Color del calzado']};
function colRow(cat,f){const K=COLK[cat];if(!K)return'';const[k,base,def,lbl]=K,av=S.av,on=av[f]===base,cur=av[k]??def;
 return `<div class="pfcol"><div class="lbl">${lbl} <span class="small muted">(gratis${on?'':', te pone la prenda básica'})</span></div><div class="sw2">${CLOTH.map((c,i)=>`<button class="${on&&cur===i?'on':''}" style="background:${c}" data-a="pfCol" data-c="${cat}" data-i="${i}" title="${lbl}"></button>`).join('')}</div></div>`}
const MODE={hair:'top',hat:'top',acc:'mid',tpat:'shirt',pants:'low',shoes:'feet'};
const RARS=()=>RAR;
function cardHtml(cat,f,it,own){const av=S.av,s=itemStat(cat,it),cur=own&&av[f]===it.id;const a=Object.assign({},av,{[f]:it.id});
 return `<button class="tcard ${cur?'cur':''} ${own?'':'lock'}" ${own?`data-a="avPick" data-k="${f}" data-v="${it.id}"`:''} title="${own?'':'Todavía no la tenés: sale del Baúl sorpresa'}">${own?'':'<span class="lk">🔒</span>'}<img src="${MODE[cat]==='mid'?avPrev(a):prevC(a,MODE[cat])}"><span class="nm">${esc(it.n)}</span>${badge(s)}<div class="rb" style="background:${RARS()[it.r]?RARS()[it.r].c:'#888'}"></div></button>`}
function tabBody(tab){const av=S.av;
 if(tab==='sets'){const L=SETS.filter(st=>Object.keys(st.p).length>=3);
  return `<p class="pfcount">Si te ponés todas las piezas de un conjunto, ganás un bonus extra. Las piezas salen del Baúl sorpresa.</p><div class="pfsets">${L.map(st=>{const ks=Object.keys(st.p),have=setHave(st),on=setOn(st,av),prev=Object.assign({},av,st.p);
   return `<div class="pfset ${on?'on':''}"><img src="${avPrev(prev)}"><div style="min-width:0"><b>${esc(st.n)}</b> ${on?'<span class="pfb pfb-suerte">ACTIVO</span>':''}<div class="small" style="color:#ffd257">${bTxt(st.b)}</div>
   <div class="pcs">${ks.map(f=>{const c=F2C[f],it=itemBy(c,st.p[f]),ok=(S.unl[c]||[]).includes(st.p[f]);return `<span class="pc ${ok?'ok':''}">${ok?'✓':'·'} ${esc(it?it.n:st.p[f])}</span>`}).join('')}</div>
   ${have===ks.length?(on?'':`<button class="grn" data-a="pfWearSet" data-s="${st.id}">Ponérmelo</button>`):`<span class="small muted">Tenés ${have} de ${ks.length}</span>`}</div></div>`}).join('')}</div>`}
 if(tab==='pet'){const bp=budPet(),seen=new Set(),L=[];(S.pets||[]).forEach(p=>{if(!AMAP[p.id])return;const k=p.id+'|'+p.c+'|'+p.fx;if(seen.has(k))return;seen.add(k);L.push(p)});L.sort((a,b)=>(AMAP[b.id].tier-AMAP[a.id].tier)||AMAP[a.id].n.localeCompare(AMAP[b.id].n,'es'));
  return `<p class="pfcount">Te sigue por el corral y aparece en tu tarjeta. Cuanto más rara, más oro: común +1%, poco común +2%, raro +3%, épico +4% y legendario +6% 🪙.</p><div class="pfgrid"><button class="tcard ${!bp?'cur':''}" data-a="budPick" data-u=""><span class="nm" style="margin-top:20px">Ninguna</span></button>${L.map(p=>{const A=AMAP[p.id],cur=bp&&bp.id===p.id&&bp.c===p.c&&bp.fx===p.fx;return `<button class="tcard ${cur?'cur':''}" data-a="budPick" data-u="${p.uid}"><img src="${petThumb(p)}"><span class="nm">${esc(A.n)}</span>${p.c!=null||p.fx!=null?`<div class="sub">${varName(A,p)}</div>`:''}<span class="pfb">+${[1,2,3,4,6][A.tier]||1}% 🪙</span><div class="rb" style="background:${RAR[A.tier]?RAR[A.tier].c:'#888'}"></div></button>`}).join('')}</div>`}
 if(tab==='body')return `<div class="pfbody">${bodyOpts(av,'avPick','avSet')}<div class="opt"><div class="lbl">Piel</div><div class="sw2">${SKINS.map((c,i)=>`<button class="${av.skin===i?'on':''}" style="background:${c}" data-a="avSet" data-k="skin" data-v="${i}"></button>`).join('')}</div></div>
  <div class="opt"><div class="lbl">Fondo de tu tarjeta</div><div class="pill" style="flex-wrap:wrap"><button class="${!S.cardBg?'cur':''}" data-a="pfBg" data-k="">Según tu mascota</button>${Object.keys(SCN).map(k=>`<button class="${S.cardBg===k?'cur':''}" data-a="pfBg" data-k="${k}">${esc(SCN[k])}</button>`).join('')}</div></div>
  <div class="opt"><div class="lbl">Color de pelo <span class="small muted">(gratis)</span></div><div class="sw2 hcpal">${HCOL.map((c,i)=>`<button class="${av.hc===i?'on':''}" style="background:${c}" data-a="hcPick" data-i="${i}"></button>`).join('')}</div></div></div>`;
 const C=CATS.find(c=>c[0]===tab);if(!C)return'';const[cat,f]=C;const none=cat==='hat'||cat==='acc';
 const items=SHOPAV[cat].filter(it=>it.id!=='none');const own=it=>it.id==='base'||(S.unl[cat]||[]).includes(it.id);
 const showLock=!!ui.pfLock;const L=items.filter(it=>own(it)||showLock).sort((a,b)=>(own(b)-own(a))||(b.r-a.r)||a.n.localeCompare(b.n,'es'));
 const nOwn=items.filter(own).length;
 return `${colRow(cat,f)}<p class="pfcount">Tenés ${nOwn} de ${items.length}. <button class="small" data-a="pfLock" style="padding:2px 8px;font-size:11px;min-height:0">${showLock?'Ocultar las que me faltan':'Ver las que me faltan'}</button></p>
 <div class="pfgrid">${none?`<button class="tcard ${av[f]==='none'?'cur':''}" data-a="avPick" data-k="${f}" data-v="none"><img src="${MODE[cat]==='mid'?avPrev(Object.assign({},av,{[f]:'none'})):prevC(Object.assign({},av,{[f]:'none'}),MODE[cat])}"><span class="nm">Nada</span></button>`:''}${L.map(it=>cardHtml(cat,f,it,own(it))).join('')}</div>`}
const TABS=[['pet','Mascota'],['hair','Peinado'],['hat','Sombrero'],['acc','Accesorio'],['tpat','Remera'],['pants','Pantalón'],['shoes','Calzado'],['body','Cuerpo y fondo'],['sets','Conjuntos']];
function statsHtml(){const O=calc();return `<div class="pfbox pfstats"><h3>TUS BONUS</h3>${SK.map(k=>{const v=O.t[k],c=ST[k].cap,col={oro:'#ffd257',suerte:'#8ae86a',regalo:'#ff9ad0',acum:'#8ad0ff'}[k];
  return `<div class="pfstat" title="${ST[k].d}"><span class="ic">${ST[k].ic}</span><span>${ST[k].n}</span><b>${v?'+'+fmtV(k,v):'—'}</b><span class="bar"><i style="width:${Math.min(100,v/c*100)}%;background:${col}"></i></span></div>`}).join('')}
  ${O.parts.length?`<ul class="pfparts">${O.parts.map(p=>`<li><span>${esc(p.t)}</span><span>+${fmtV(p.k,p.v)} ${ST[p.k].ic}</span></li>`).join('')}</ul>`:'<p class="pfnote">Cada prenda que conseguís sortea un bonus al azar: qué tipo y cuánto. Cuanto más rara, más alto puede salir. La ropa con la que arrancás no da bonus.</p>'}
  <details class="pfwhat"><summary>¿Qué es cada bonus?</summary><p class="pfnote">🪙 ${ST.oro.d} · 🍀 ${ST.suerte.d} · 🎁 ${ST.regalo.d} · ⏳ ${ST.acum.d}. Cada prenda que conseguís sortea al azar qué bonus da y cuánto (cuanto más rara, más alto puede salir), y todo se suma. La ropa con la que arrancás no da bonus. Topes: oro y suerte +30, regalo +1500 monedas, acumulación +12 h.</p></details></div>`}
function slotsHtml(){S.outfits=S.outfits||[null,null,null];return `<div class="pfbox pfsl"><h3>ATUENDOS GUARDADOS</h3><div class="pfslots">${[0,1,2].map(i=>{const o=S.outfits[i];return `<div class="pfslot">${o?`<img src="${avPrev(Object.assign({},S.av,o))}">`:'<div style="height:46px;line-height:46px;opacity:.5">vacío</div>'}<div class="rw">${o?`<button class="grn" data-a="pfUse" data-i="${i}">Usar</button>`:''}<button data-a="pfSave" data-i="${i}">${o?'Pisar':'Guardar'}</button></div></div>`}).join('')}</div></div>`}
renderChar=function(){const v=$('#view-personaje');if(!v)return;ui.pfTab=ui.pfTab||((S.unl.hat||[]).some(x=>x!=='none'&&x!=='base')?'hat':'hair');
 const all=Object.keys(SHOPAV).flatMap(c=>SHOPAV[c].filter(it=>it.id!=='none'&&it.id!=='base').map(it=>({c,it}))),own=all.filter(o=>(S.unl[o.c]||[]).includes(o.it.id)).length;
 const cnt=t=>{const C=CATS.find(c=>c[0]===t);if(!C)return t==='sets'?SETS.filter(st=>setOn(st,S.av)).length+'/'+SETS.length:'';const L=SHOPAV[C[0]].filter(it=>it.id!=='none'&&it.id!=='base');return L.filter(it=>(S.unl[C[0]]||[]).includes(it.id)).length+'/'+L.length};
 v.innerHTML=`<h2>Tu personaje</h2><div class="pfwrap"><div class="pfleft">
  <div class="pfstage"><canvas id="petCard" width="200" height="125"></canvas></div>
  <div class="pfbox pfname"><div class="small muted">Nombre</div><input type="text" id="nameIn" maxlength="16" value="${esc(S.name)}"><p class="small muted" style="margin:6px 0">Título: <b>${title()}</b></p><button data-a="avRandom" style="width:100%">Combinación al azar</button></div>
  ${statsHtml()}${slotsHtml()}
  <div class="pfbox pfbaul"><div class="item" style="background:none;border:0;padding:0"><div class="top"><img src="${bspr(BAUL)}"><div><b>Baúl sorpresa</b><div class="d">Una prenda que todavía no tengas. Ropero: ${own}/${all.length}.</div></div></div><button class="pri" data-a="openBaul" ${S.coins>=BAUL.price?'':'disabled'}>${fmt(BAUL.price)} ${coinImg(14)}</button></div></div>
 </div><div class="pfright pfbox"><div class="pftabs">${TABS.map(([k,n])=>`<button class="${ui.pfTab===k?'on':''}" data-a="pfTab" data-t="${k}">${n}${cnt(k)?`<small>${cnt(k)}</small>`:''}</button>`).join('')}</div><div id="pfBody">${tabBody(ui.pfTab)}</div></div></div>`;
 startCardAnim();const ni=$('#nameIn');if(ni)ni.addEventListener('change',e=>{S.name=(e.target.value||'Cuidador').slice(0,16);save();hud()})};
window.renderChar=renderChar;
/* fondo de la tarjeta elegido por el jugador */
try{const _ps=petScene;petScene=function(p){let mine=false;try{const b=budPet();mine=p===b||(p&&b&&p.uid===b.uid)||(!p&&!b)}catch(e){}if(mine&&S.cardBg&&typeof SCN!=='undefined'&&SCN[S.cardBg])return S.cardBg;return _ps(p)};window.petScene=petScene}catch(e){}
/* acciones propias de esta pantalla */
document.addEventListener('click',ev=>{const el=ev.target.closest&&ev.target.closest('[data-a]');if(!el)return;const a=el.dataset.a;
 if(a==='pfTab'){ev.stopPropagation();ui.pfTab=el.dataset.t;renderChar();return}
 if(a==='pfBg'){ev.stopPropagation();S.cardBg=el.dataset.k||null;save();renderChar();return}
 if(a==='pfCol'){ev.stopPropagation();const K=COLK[el.dataset.c];if(!K)return;const f=CATS.find(c=>c[0]===el.dataset.c)[1];S.av[K[0]]=+el.dataset.i;S.av[f]=K[1];refreshAvatar();save();refreshEco();renderChar();return}
 if(a==='pfLock'){ev.stopPropagation();ui.pfLock=!ui.pfLock;renderChar();return}
 if(a==='pfSave'){ev.stopPropagation();const i=+el.dataset.i;S.outfits=S.outfits||[null,null,null];const av=S.av;S.outfits[i]={hair:av.hair,hc:av.hc,hat:av.hat,acc:av.acc,shirt:av.shirt,pantsId:av.pantsId,shoesId:av.shoesId};save();toast('Atuendo guardado');renderChar();return}
 if(a==='pfUse'){ev.stopPropagation();const o=(S.outfits||[])[+el.dataset.i];if(!o)return;for(const f in o){const c=F2C[f];if(!c||f==='hc'||o[f]==='none'||o[f]==='base'||(S.unl[c]||[]).includes(o[f]))S.av[f]=o[f]}refreshAvatar();save();refreshEco();renderChar();return}
 if(a==='pfWearSet'){ev.stopPropagation();const st=SETS.find(x=>x.id===el.dataset.s);if(!st)return;for(const f in st.p)if((S.unl[F2C[f]]||[]).includes(st.p[f]))S.av[f]=st.p[f];refreshAvatar();save();refreshEco();renderChar();toast(`¡Conjunto ${esc(st.n)} activo! ${bTxt(st.b)}`);return}
 if(a==='avPick'||a==='avSet'||a==='budPick'||a==='avRandom'||a==='hcPick'||a==='wear')setTimeout(refreshEco,0)},true);
/* en el baúl, mostrar el bonus de la prenda que salió */
try{const _ob=openBaul;openBaul=function(){const before={};for(const c in S.unl)before[c]=(S.unl[c]||[]).slice();const r=_ob.apply(this,arguments);let got=null;for(const c of Object.keys(SHOPAV)){const n=(S.unl[c]||[]).find(id=>!(before[c]||[]).includes(id));if(n){got={c,it:itemBy(c,n)}}}
  if(got){let tries=0;const iv=setInterval(()=>{const m=document.querySelector('#mbox .reveal h2');if(m&&m.textContent.trim()===got.it.n){clearInterval(iv);const s=itemStat(got.c,got.it);if(s){const p=document.createElement('p');p.style.margin='4px 0';p.innerHTML=`<span style="display:inline-block;font-weight:800;padding:2px 8px;border-radius:6px;background:#1b120b;color:#ffd257">+${fmtV(s.k,s.v)} ${ST[s.k].ic} ${ST[s.k].n}</span>`;m.after(p)}}else if(++tries>40)clearInterval(iv)},100)}return r};window.openBaul=openBaul}catch(e){}
/* mini tarjeta que acompaña mientras bajás eligiendo ropa */
try{const mini=document.createElement('div');mini.id='pfMini';mini.innerHTML='<canvas width="200" height="125"></canvas><span>Así te queda</span>';document.body.appendChild(mini);
 const mc=mini.querySelector('canvas'),mg=mc.getContext('2d');let on=false;
 mini.addEventListener('click',()=>{const s=document.querySelector('#view-personaje .pfstage');s&&s.scrollIntoView({behavior:'smooth',block:'center'})});
 const need=()=>{const v=document.getElementById('view-personaje');if(!v||!v.offsetParent)return false;const s=v.querySelector('.pfstage');if(!s)return false;const r=s.getBoundingClientRect();if(!r.height)return false;
  const vis=Math.min(r.bottom,innerHeight)-Math.max(r.top,0);return vis<r.height*.5};
 const tick=()=>{let n=false;try{n=need()}catch(e){}if(n!==on){on=n;if(n){let b=10;try{const t=document.getElementById('tabs'),r=t&&t.getBoundingClientRect();if(r&&r.height&&r.top>innerHeight/2)b=innerHeight-r.top+8}catch(e){}mini.style.bottom=b+'px'}mini.classList.toggle('show',n)}
  if(on){const src=document.getElementById('petCard');if(src&&src.width){if(mc.width!==src.width||mc.height!==src.height){mc.width=src.width;mc.height=src.height}mg.imageSmoothingEnabled=false;mg.clearRect(0,0,mc.width,mc.height);mg.drawImage(src,0,0)}requestAnimationFrame(tick)}else setTimeout(tick,150)};
 tick()}catch(e){console.warn('pfMini',e)}
setTimeout(refreshEco,500);
setTimeout(()=>{try{if(S.created&&!S.pfIntro&&!document.querySelector('#modal.show')&&typeof openModal==='function'){S.pfIntro=1;save();
 openModal(`<div class="reveal"><h2>¡Tu ropa ahora da bonus!</h2><p class="small" style="text-align:left">Cada prenda que conseguís te da un bonus al azar (el tipo y el valor se sortean; cuanto más rara, más alto puede salir): 🪙 más oro, 🍀 más suerte en huevos y baúles, 🎁 monedas extra en el regalo diario o ⏳ más tiempo de oro acumulado. Todos se suman.</p><p class="small" style="text-align:left">Si juntás todas las piezas de un <b>conjunto</b> (pirata, astronauta, rey Midas y muchos más), ganás un bonus extra. También podés guardar hasta 3 atuendos y elegir el fondo de tu tarjeta.</p><button class="pri" data-a="close" onclick="setTimeout(()=>{try{setTab('personaje')}catch(e){}},50)">Ver mi personaje</button></div>`)}}catch(e){}},5000);
}catch(e){console.warn('outfit',e)}})();
