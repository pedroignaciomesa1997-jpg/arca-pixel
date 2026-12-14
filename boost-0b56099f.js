/* ===== BOOSTERS DE DECORACIONES: cada objeto decorativo potencia algo distinto en su sector ===== */
(function(){try{
const FEL=/gato|puma|yaguarete|^leon$|leonafr|guepardo|lince|tigre(?!.*tiburon)|ocelote|leopardo|serval|caracal|margay|jaguarundi|pantera|irbis|manul|onza|kodkod|colocolo|geoffroy/;
const isFel=A=>A.t==='canid'&&FEL.test(A.id)&&!/tiburon/.test(A.id);
const hr=()=>new Date().getHours(),mo=()=>new Date().getMonth(),wd=()=>new Date().getDay();
const pv=c=>{try{return petOf(c.uid)}catch(e){return null}};
const ter=c=>S.ter[c.t];
/* tipos de booster: n = a quién potencia, f = si aplica (1) o en qué medida (0 a 1) */
const T={
 r0:{n:'animales Comunes',f:A=>A.tier===0},r1:{n:'animales Poco comunes',f:A=>A.tier===1},r2:{n:'animales Raros',f:A=>A.tier===2},r3:{n:'Épicos y Legendarios',f:A=>A.tier>=3},
 aves:{n:'aves',f:A=>['bird','wader','swan'].includes(A.t)},rept:{n:'reptiles',f:A=>['lizard','snake','turtle'].includes(A.t)},anfi:{n:'ranas e insectos',f:A=>['frog','beetle','flier'].includes(A.t)},
 prim:{n:'primates',f:A=>A.t==='primate'},roed:{n:'roedores',f:A=>A.t==='rodent'},cani:{n:'perros, lobos y zorros',f:A=>A.t==='canid'&&!isFel(A)},felin:{n:'felinos',f:A=>isFel(A)},
 oso:{n:'osos',f:A=>A.t==='bear'},ungu:{n:'vacas, ciervos, caballos y cerdos',f:A=>['hoofed','pig'].includes(A.t)},gigant:{n:'gigantes (elefantes, jirafas, canguros)',f:A=>['elephant','longneck','roo'].includes(A.t)},
 peces:{n:'peces y rayas',f:A=>['fish','ray'].includes(A.t)},ceta:{n:'ballenas, delfines y tiburones',f:A=>A.t==='cetacean'},inver:{n:'pulpos, cangrejos y medusas',f:A=>['octo','crab','jelly'].includes(A.t)},
 sa:{n:'animales de Sudamérica',f:A=>A.cont&&A.cont.has('sa')},na:{n:'animales de Norteamérica',f:A=>A.cont&&A.cont.has('na')},eu:{n:'animales de Europa',f:A=>A.cont&&A.cont.has('eu')},af:{n:'animales de África',f:A=>A.cont&&A.cont.has('af')},
 as:{n:'animales de Asia',f:A=>A.cont&&A.cont.has('as')},oc:{n:'animales de Oceanía',f:A=>A.cont&&A.cont.has('oc')},po:{n:'animales de los polos',f:A=>A.cont&&A.cont.has('po')},mar:{n:'animales del océano',f:A=>A.cont&&A.cont.has('mar')},
 chicos:{n:'animales chicos',f:A=>(A.m||1)<=1},grandes:{n:'animales grandes',f:A=>(A.m||1)>=3},
 fly:{n:'animales voladores',f:A=>{try{return animOf(A.id)==='fly'}catch(e){return false}}},semi:{n:'animales de agua y tierra',f:A=>A.mov==='s'},
 pred:{n:'depredadores',f:A=>!!A.pred},herb:{n:'herbívoros',f:A=>!A.pred},
 prod:{n:'productores',f:A=>A.inc==='producto'},acum:{n:'acumuladores',f:A=>A.inc==='mimos'},manada:{n:'animales de manada',f:A=>A.inc==='manada'},
 magic:{n:'animales Exóticos y Mágicos',f:(A,c)=>{const p=pv(c);return !!p&&(p.c!=null||p.fx!=null)}},named:{n:'animales con nombre',f:(A,c)=>{const p=pv(c);return !!(p&&p.name)}},
 agua:{n:'animales parados en agua',f:(A,c)=>ter(c)==='w'},arena:{n:'animales parados en arena',f:(A,c)=>ter(c)==='a'},roca:{n:'animales parados en roca',f:(A,c)=>ter(c)==='r'},pasto:{n:'animales parados en pasto',f:(A,c)=>ter(c)==='p'},
 noche:{n:'todos, de noche (20 a 7 h)',f:()=>{const h=hr();return h>=20||h<7}},dia:{n:'todos, de día (8 a 19 h)',f:()=>{const h=hr();return h>=8&&h<20}},finde:{n:'todos, los sábados y domingos',f:()=>wd()===0||wd()===6},
 verano:{n:'todos, en verano (dic a feb)',f:()=>[11,0,1].includes(mo())},otono:{n:'todos, en otoño (mar a may)',f:()=>[2,3,4].includes(mo())},invierno:{n:'todos, en invierno (jun a ago)',f:()=>[5,6,7].includes(mo())},primavera:{n:'todos, en primavera (sep a nov)',f:()=>[8,9,10].includes(mo())},
 few:{n:'todos, si en el sector hay 3 animales o menos',f:(A,c,X)=>X.n<=3},pair:{n:'animales con pareja (otro de su misma especie)',f:(A,c,X)=>(X.sp[c.id]||0)>=2},
 spp:{n:'todos, más cuantas más especies distintas haya (máx. con 6)',f:(A,c,X)=>Math.min(1,X.ns/6),part:1},cnt:{n:'todos, más cuantos más animales haya (máx. con 8)',f:(A,c,X)=>Math.min(1,X.n/8),part:1},
 allok:{n:'todos, si todos los del sector están cómodos',f:(A,c,X)=>X.all}};
const SH={noche:'De noche',dia:'De día',finde:'Fin de semana',verano:'Verano',otono:'Otoño',invierno:'Invierno',primavera:'Primavera',few:'Sector chico',pair:'Parejas',spp:'Variedad',cnt:'Muchos animales',allok:'Todos cómodos',r0:'Comunes',r1:'Poco comunes',r2:'Raros',r3:'Épicos+',magic:'Exóticos',named:'Con nombre',agua:'En agua',arena:'En arena',roca:'En roca',pasto:'En pasto',gigant:'Gigantes',ungu:'Ganado',cani:'Cánidos',ceta:'Cetáceos',inver:'Invertebrados',anfi:'Ranas e insectos',sa:'Sudamérica',na:'Norteamérica',eu:'Europa',af:'África',as:'Asia',oc:'Oceanía',po:'Polos',mar:'Océano',semi:'Anfibios',fly:'Voladores'};
const VAL=[.06,.08,.10,.13,.16],DB_MAX=.3;
const MAP={nenufar:'anfi',hongo:'roed',banco:'pair',farol:'noche',velas:'noche',postedeluz:'noche',antorcha:'rept',farolpapel:'as',linternapiedra:'as',guirnalda:'allok',hongoluz:'anfi',cristalluz:'magic',luciernagas:'anfi',
 molino:'prod',granero:'prod',fogata:'invierno',espantapajaros:'herb',calabaza:'otono',muneco:'po',faro:'mar',cofre_pirata:'peces',fuente:'cnt',estatua:'felin',cerezo:'primavera',sauce:'semi',arceotonal:'otono',
 jacaranda:'primavera',flamboyan:'verano',arbolluciernagas:'noche',arbolcristal:'r3',arboldorado:'r3',barco:'ceta',totem:'na',estatuadorada:'r3',cristal:'magic',huevodorado:'aves',
 maceta:'r0',regadera:'pasto',carretilla:'ungu',cartel:'named',toco:'roed',girasoles:'verano',tulipanes:'primavera',lavanda:'herb',helecho:'anfi',lena:'invierno',barril:'r0',cajonfruta:'prim',buzon:'named',
 apacheta:'sa',gnomo:'chicos',casapajaros:'aves',banopajaros:'fly',mesapicnic:'finde',sombrilla:'arena',carpa:'finde',canoa:'semi',molinete:'dia',carreta:'ungu',columpio:'prim',farolaceite:'acum',veleta:'fly',hamaca:'few',
 arcorosas:'pair',puentecito:'agua',relojsol:'dia',telescopio:'noche',campana:'manada',calabazaluz:'otono',arbolnavidad:'allok',bonsai:'as',glicina:'primavera',molinoagua:'agua',globo:'fly',carrusel:'spp',pagoda:'as',
 arcoiris:'r1',faroluna:'noche',buhopiedra:'aves',portalestelar:'magic',ancla:'peces',timon:'mar',botella:'mar',anfora:'eu',columnarota:'eu',brasero:'invierno',estandarte:'manada',escudo:'grandes',pilamonedas:'acum',
 cajafuerte:'acum',canon:'pred',armadura:'pred',obelisco:'af',lamparamagica:'r2',arpa:'few',globoterra:'spp',relojarena:'arena',gong:'as',jaula:'aves',caliz:'r1',tambor:'af',columnajonica:'eu',mascara:'oc',urna:'r1',
 farolpirata:'peces',trono:'felin',esfinge:'af',moai:'oc',estatuadragon:'rept',caldero:'magic',espadapiedra:'eu',orbe:'r2',tesoroabierto:'cnt',estatuasirena:'ceta',arcoruinas:'few',meteorito:'gigant',piramide:'af',
 candelabro:'r2',estatuafenix:'r3',coronagigante:'r3',montanaoro:'cnt',templodorado:'spp',astrolabio:'noche',estatuaunicornio:'magic',espejo:'pair',piedritas:'roca',caracola:'inver',trebol:'r0',dientedeleon:'pasto',
 bellotas:'roed',pinas:'na',cesta:'prim',balde:'agua',banquito:'few',rosal:'primavera',seto:'herb',arbustoflor:'anfi',abedul:'eu',olivo:'dia',casaperro:'cani',parrilla:'finde',huerta:'prod',cajaarena:'arena',tobogan:'chicos',
 subibaja:'pair',conejopiedra:'chicos',bancotronco:'oso',farolsolar:'dia',comederoaves:'aves',mariquita:'anfi',trebol4:'r0',globitos:'finde',farolchino:'as',kiosco:'allok',casaarbol:'prim',hadas:'magic',noria:'spp',
 cascada:'agua',invernadero:'rept',arbolvida:'cnt',castillohadas:'named',perla:'inver',joyero:'acum',bolsamonedas:'acum',mapa:'sa',barrilpolvora:'pred',catapulta:'grandes',relojpie:'manada',pedestaljoya:'r2',
 estatualoro:'sa',tintero:'named',jarrondinastia:'as',balanza:'allok',antorchaazul:'noche',gargola:'pred',armaduraoro:'r3',fosil:'rept',barcopirata:'mar',temploazteca:'na',volcan:'roca',torremago:'magic',
 castillo:'grandes',dragondormido:'r3',farolflotante:'agua',boyaluz:'peces',nenufarluz:'semi',coralluz:'inver',almejaperla:'inver',faroislote:'ceta'};
window.DBT=T;window.DBMAP=MAP;
try{KINDN.boost='Booster'}catch(e){}
for(const id in MAP){const D=DMAP[id],B=T[MAP[id]];if(!D||!B)continue;if(D.k==='hab'||D.k==='fun')continue;
  const v=VAL[Math.max(0,Math.min(4,D.r||0))],pc=Math.round(v*100);D.bt=MAP[id];D.bv=v;D.k='boost';
  const lit=/ilumina|luz|brilla|titila/i.test(D.d||'');const tx=B.n.startsWith('todos')?`para todo su sector${B.n.slice(5)}`:`para ${B.n} de su sector`;D.d=`Booster: +${pc}% de ingresos ${tx}.${lit?' Además se ilumina de noche.':''}`;
  const sh=(SH[MAP[id]]||B.n.replace(/^animales /,''));D.bs=`+${pc}% ${sh}`}
/* cuánto suma para un animal: por tipo se toma el mejor objeto del sector (no se apilan iguales), tope total +30% */
let CK='',CV=new Map(),CR=null;
window.decoBoost=function(c){try{const r=regOf(c);if(!r||!r.dc)return 0;const A=AMAP[c.id];if(!A)return 0;
  const k=Math.floor(Date.now()/3000)+'|'+S.corral.length;if(k!==CK||REG!==CR){CK=k;CR=REG;CV=new Map()}const key=r.id+'|'+c.uid;if(CV.has(key))return CV.get(key);
  let X=r._dbx;if(!X||X.k!==k||X.reg!==REG){const ok=r.an.filter(o=>HAP[o.uid]&&HAP[o.uid].ok),sp={};ok.forEach(o=>sp[o.id]=(sp[o.id]||0)+1);X=r._dbx={k,reg:REG,n:ok.length,sp,ns:Object.keys(sp).length,all:r.an.length>0&&ok.length===r.an.length}}
  const best={};for(const d in r.dc){const D=DMAP[d];if(!D||!D.bt)continue;if((best[D.bt]||0)>=D.bv)continue;const B=T[D.bt];const m=+B.f(A,c,X)||0;if(m>0)best[D.bt]=Math.max(best[D.bt]||0,D.bv*m)}
  let s=0;for(const q in best)s+=best[q];s=Math.min(DB_MAX,s);CV.set(key,s);return s}catch(e){return 0}};
/* lista de boosters activos de un animal (para mostrar en su ficha) */
window.decoBoostList=function(c){try{decoBoost(c);const r=regOf(c);if(!r||!r.dc)return[];const A=AMAP[c.id],X=r._dbx||{n:0,sp:{},ns:0,all:false},o=[];
  for(const d in r.dc){const D=DMAP[d];if(!D||!D.bt)continue;const m=+T[D.bt].f(A,c,X)||0;if(m>0)o.push({d,n:D.n,v:D.bv*m})}return o}catch(e){return[]}};
}catch(e){console.warn('boost',e)}})();
