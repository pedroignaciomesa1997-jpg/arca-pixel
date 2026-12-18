/* ===== Pocket Fauna · mejoras de uso y comodidad ===== */
(function(){
const $q=s=>document.querySelector(s);
const MOB=()=>innerWidth<=640;
const st=document.createElement('style');
st.textContent=`
/* --- corral: mapa en pantalla completa --- */
.zbar button.zfs{font-size:17px}
body.cvfull #cvWrap{position:fixed!important;left:0;right:0;top:0;bottom:0;z-index:80;margin:0!important;border-radius:0!important;border-width:0!important;box-shadow:none!important;background:#1b120b!important;overflow:hidden!important;height:auto!important}
body.cvfull{overflow:hidden}
body.cvfull #toasts{z-index:90}
#cvClose{display:none}
body.cvfull #cvClose{display:block;position:fixed;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom));font-size:14px;padding:9px 22px!important;z-index:85;padding:7px 14px;border-radius:10px;font-weight:800;background:#3a2414ee;color:#ffd257;border:2px solid #1b120b;box-shadow:0 2px 0 #0008}
body.cvfull .zbar{top:calc(8px + env(safe-area-inset-top))!important}
/* --- corral: fichas --- */
.uxchips{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}
.uxchips button{min-height:30px;padding:4px 10px;font-size:12px;border-radius:16px}
.uxchips button.on{background:linear-gradient(#5fb84a,#3f8a30)!important;color:#fff;border-color:#1b3a12!important}
.uxchips button b{margin-left:3px}
.mtg[data-f="bad"] .mt:not(.bad),.mtg[data-f="ok"] .mt.bad{display:none!important}
.mt.bad .mgo.need{background:#b8322a!important;color:#fff!important;font-size:8.5px!important;letter-spacing:-.1px;white-space:nowrap;max-width:96%;overflow:hidden;text-overflow:ellipsis;padding:0 3px!important;border-radius:4px}
.uxlegend{margin:6px 0 0;font-size:11.5px;line-height:1.35}
.uxlegend i{display:inline-block;width:10px;height:10px;border-radius:2px;vertical-align:-1px;margin:0 3px 0 0}
/* --- ajustes --- */
.hbtn.uxset{font-size:15px}
@media(min-width:1000px){header .hbtn.uxset{transform:translateX(-36px)}}
.uxsets h3{margin:12px 0 6px;font-size:13px;color:#ffd257;letter-spacing:.5px}
.uxsets .row{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.uxsets p{margin:4px 0}
/* --- creación: muñeco siempre a la vista --- */
.mbox .reveal>.stage.uxsticky{position:sticky;top:-12px;z-index:3;box-shadow:0 0 0 8px #4a2f1b,0 10px 14px 6px #0009;max-width:none!important}
@media(max-width:640px){.mbox .reveal>.stage.uxsticky{height:150px!important}.mbox .reveal>.stage.uxsticky img{width:124px!important;height:124px!important}}
/* --- álbum --- */
#view-album .uxah{display:flex;gap:8px;align-items:center;margin:0 0 8px}
#view-album .uxah .bar{flex:1;max-width:none}
#view-album .uxtools{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}
#view-album .uxtools input{flex:1 1 160px;min-width:0;min-height:34px}
#view-album .uxtools select{min-height:34px}
#view-album .uxrar{display:flex;gap:5px;flex-wrap:wrap;margin:0 0 10px}
#view-album .uxrar button{min-height:28px;padding:3px 9px;font-size:11.5px;border-radius:14px}
#view-album .uxrar button.on{outline:2px solid #ffd257;outline-offset:1px}
#view-album details.uxg{margin:0 0 8px;border:2px solid #1b120b;border-radius:10px;background:#2a1a0e66}
#view-album details.uxg>summary{display:flex;align-items:center;gap:8px;padding:8px 10px;cursor:pointer;list-style:none;font-weight:700}
#view-album details.uxg>summary::-webkit-details-marker{display:none}
#view-album details.uxg>summary::before{content:"▸";color:#ffd257;width:10px}
#view-album details.uxg[open]>summary::before{content:"▾"}
#view-album details.uxg>summary img{width:22px;height:22px;image-rendering:pixelated}
#view-album details.uxg>summary .n{margin-left:auto;font-size:12px;color:var(--muted);font-weight:600}
#view-album details.uxg>summary .bar{width:60px;flex:none}
#view-album details.uxg>.grid{padding:0 8px 8px}
#view-album .card .uxhint{display:flex;gap:2px;justify-content:center;margin-top:1px}
#app #view-album .card .uxhint img,#view-album .card .uxhint img{width:14px!important;height:14px!important;max-width:14px!important;aspect-ratio:auto!important;image-rendering:pixelated;opacity:.85;margin:0!important}
#view-album .uxempty{padding:14px;text-align:center}
#uxTop{position:fixed;right:12px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:60;width:42px;height:42px;padding:0;border-radius:50%;font-size:18px;font-weight:800;opacity:0;pointer-events:none;transition:opacity .2s}
#uxTop.show{opacity:1;pointer-events:auto}
@media(min-width:641px){#uxTop{bottom:20px}}
/* --- barra de arriba en celu: que se entienda el contador --- */
@media(max-width:640px){header .lvl small:first-child{display:inline!important;font-size:9.5px;opacity:.8}}
`;
document.head.appendChild(st);

/* ================= CORRAL ================= */
const needLbl=w=>{if(!w)return'Incómodo';
 if(w.startsWith('ter_')){const k=w.slice(4);try{return 'Falta '+(k==='w'?'agua':TER[k].n.toLowerCase())}catch(e){return 'Falta terreno'}}
 if(w.startsWith('v_')){try{return 'Falta '+VEGN[w.slice(2)].toLowerCase()}catch(e){return 'Falta planta'}}
 if(w==='conv_presa')return 'Con miedo';if(w==='conv_caza')return 'Cazador';return 'Incómodo'};
function fixCorralList(){const L=$q('#corralLists');if(!L)return;const D=L.querySelector('details.dd');if(!D||D.dataset.ux)return;D.dataset.ux=1;
 const G=D.querySelector('.mtg');if(!G)return;const T=[...G.querySelectorAll('.mt')];
 let nb=0;T.forEach(t=>{t.querySelector('.mtb')?.remove();if(t.classList.contains('bad')){nb++;const h=HAP[+t.dataset.uid],g=t.querySelector('.mgo');if(g){g.textContent=needLbl(h&&h.why);g.classList.add('need');g.classList.remove('z')}}});
 T.filter(t=>t.classList.contains('bad')).forEach(t=>G.appendChild(t));T.filter(t=>!t.classList.contains('bad')).forEach(t=>G.appendChild(t));
 const sm=D.querySelector('.ddv b[style*="ff7a6a"]');if(sm)sm.textContent=nb+(nb===1?' necesita algo':' necesitan algo');
 const p=D.querySelector('.ddb>p.small');if(p&&T.length)p.outerHTML=`<p class="uxlegend muted"><i style="background:#b8322a"></i>En rojo: le falta algo y no da oro. Tocalo para ver qué necesita y dónde está en el corral.</p>`;
 if(T.length>=6&&nb){ui.clF=ui.clF||'all';if(ui.clF==='bad'&&!nb)ui.clF='all';G.dataset.f=ui.clF;
  const ch=document.createElement('div');ch.className='uxchips';
  const B=(k,t,n)=>`<button data-uxf="${k}" class="${ui.clF===k?'on':''}">${t}<b>${n}</b></button>`;
  ch.innerHTML=B('all','Todos',T.length)+B('bad','Necesitan algo',nb)+B('ok','Felices',T.length-nb);G.before(ch)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-uxf]');if(!b)return;e.stopPropagation();ui.clF=b.dataset.uxf;const G=b.closest('.ddb').querySelector('.mtg');if(G)G.dataset.f=ui.clF;b.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))},true);

/* lista cerrada de entrada en el celu cuando ya hay muchos animales: lo primero es el mapa */
try{if(ui.clC==null&&MOB()&&S.corral&&S.corral.length>12)ui.clC=false}catch(e){}

/* pantalla completa del mapa (celu y tablet) */
function fsFit(){const W=$q('#cvWrap');if(!W||!document.body.classList.contains('cvfull'))return;try{fitCanvas()}catch(e){}
 const k=Math.min(2,Math.max(1,(W.clientHeight-4)/cv.offsetHeight));try{ZOOMFIT(k)}catch(e){}}
function setFull(on){document.body.classList.toggle('cvfull',on);if(on){try{if(ui.mode==='build'){ui.mode='ver';renderCorral()}}catch(e){}setTimeout(fsFit,30)}
 else{try{fitCanvas();ZOOMRESET&&ZOOMRESET()}catch(e){}setTimeout(()=>{try{fitCanvas()}catch(e){}},30)}}
window.UXFULL=setFull;
const cb=document.createElement('button');cb.id='cvClose';cb.textContent='✕ Salir';cb.onclick=()=>setFull(false);document.body.appendChild(cb);
addEventListener('resize',()=>{if(document.body.classList.contains('cvfull'))fsFit()});
const addFs=()=>{const Z=$q('#cvWrap .zbar');if(!Z||Z.querySelector('.zfs'))return;const b=document.createElement('button');b.className='zfs';b.title='Pantalla completa';b.textContent='⛶';
 b.onclick=ev=>{ev.stopPropagation();setFull(!document.body.classList.contains('cvfull'))};Z.appendChild(b)};
const fsVis=()=>{const b=$q('#cvWrap .zfs');if(b)b.style.display=(innerWidth<1000&&!document.body.classList.contains('bld'))||document.body.classList.contains('cvfull')?'':'none'};
setInterval(()=>{addFs();fsVis();if(document.body.classList.contains('cvfull')&&(ui.tab!=='corral'||document.body.classList.contains('bld')))setFull(false)},500);

try{const _rc=renderCorral;renderCorral=function(){try{if(ui.clC==null&&MOB()&&S.corral&&S.corral.length>12)ui.clC=false}catch(e){}const r=_rc.apply(this,arguments);try{fixCorralList()}catch(e){console.warn('ux corral',e)}return r}}catch(e){}

/* ================= AJUSTES ================= */
function openSettings(){const on=!!window.SB,dn=S.dayNight??1;
 openModal(`<div class="uxsets"><h2>⚙ Ajustes</h2>
  <h3>TU PARTIDA</h3><p class="small">${on?'Se guarda sola en tu cuenta, en internet. Podés seguir jugando desde otro celular o la compu entrando con la misma cuenta.':'Se guarda sola en este navegador.'}</p>
  ${on?'<p class="small muted" id="uxMail"></p><div class="row"><button class="small" data-uxs="logout">Cerrar sesión</button></div>':''}
  <h3>DÍA Y NOCHE</h3><p class="small muted">Con la hora real, de noche se prenden las luces y cada animal duerme o se despierta según su especie.</p>
  <div class="row">${[[1,'Hora real'],[0,'Siempre de día'],[2,'Siempre de noche']].map(([v,t])=>`<button class="${dn===v?'pri':''} small" data-a="setDN" data-id="${v}">${t}</button>`).join('')}</div>
  <h3>CANJEAR CÓDIGO</h3><div class="row"><input type="text" id="codeIn" placeholder="Código" style="max-width:200px"><button data-a="redeem" class="small">Canjear</button></div>
  <h3>AYUDA</h3><div class="row"><button class="small" data-a="guide" data-id="0">Ver la guía del juego</button></div>
  <h3>BORRAR PARTIDA</h3><p class="small muted">Empezás de cero y perdés todo lo que tenés. No se puede deshacer.</p><div class="row"><button class="red small" data-a="reset">Borrar partida</button></div>
 </div>`);
 if(on)try{SB.auth.getSession().then(({data})=>{const m=$q('#uxMail');if(m&&data&&data.session)m.textContent='Cuenta: '+(data.session.user.email||'')})}catch(e){}}
window.UXSETTINGS=openSettings;
document.addEventListener('click',e=>{const t=e.target.closest('[data-uxs],[data-a="setDN"],[data-a="reset"]');if(!t)return;
 if(t.dataset.uxs==='open'){e.stopPropagation();openSettings();return}
 if(t.dataset.uxs==='logout'){e.stopPropagation();if(!t.dataset.ok){t.dataset.ok=1;t.textContent='¿Seguro? Tocá de nuevo';return}try{SB.auth.signOut().finally(()=>location.reload())}catch(_){location.reload()}return}
 if(t.closest('.uxsets')){if(t.dataset.a==='setDN')setTimeout(()=>{if($q('#modal.show .uxsets'))openSettings()},0);
  if(t.dataset.a==='reset'&&t.dataset.ok)setTimeout(()=>{try{closeModal()}catch(_){}},0)}},true);
const addGear=()=>{const h=$q('header .hbtn[data-a="guide"]');if(!h||$q('header .uxset'))return;const b=document.createElement('button');b.className='hbtn uxset';b.dataset.uxs='open';b.title='Ajustes';b.textContent='⚙';h.after(b)};
addGear();setTimeout(addGear,1500);

try{renderFriends=function(){$q('#view-amigos').innerHTML=`<h2>Amigos <span class="rtag" style="background:#ffb330;font-size:11px">PRÓXIMAMENTE</span></h2>
   <p>Muy pronto vas a poder:</p><ul class="road"><li>Agregar amigos con un código</li><li>Visitar sus corrales y dejar un ❤</li><li>Intercambiar animales repetidos</li><li>Rankings de colección y eventos por temporada</li></ul>
   <p class="small muted">El día y la noche, los códigos y borrar partida están en <button class="small" data-uxs="open">⚙ Ajustes</button></p>`}}catch(e){}

/* ================= CREACIÓN DEL PERSONAJE ================= */
const patchCre=()=>{try{const b=$q('#mbox .reveal');if(b&&b.querySelector('[data-a="creDone"]')){const p=b.querySelector('p.small.muted');if(p&&/una sola vez/.test(p.textContent))p.textContent='Después lo podés cambiar cuando quieras en Personaje.';
  const sg=b.querySelector(':scope>.stage');sg&&sg.classList.add('uxsticky')}}catch(e){}};
try{const _cr=renderCreate;renderCreate=function(){const r=_cr.apply(this,arguments);patchCre();return r}}catch(e){}
patchCre();setTimeout(patchCre,300);

/* ================= ÁLBUM ================= */
ui.alb=ui.alb||{q:'',g:'bio',r:-1,miss:false,open:{}};
const CONT={af:'África',as:'Asia',eu:'Europa',na:'América del Norte',sa:'América del Sur',oc:'Oceanía',an:'Antártida',oc2:'Océanos'};
function albGroups(list){const A=ui.alb;const G={};
 list.forEach(a=>{let k,n,ic='';
  if(A.g==='bio'){k=a.bio;n=BIO[a.bio]?BIO[a.bio].n:a.bio;try{ic=bioIconUrl(a.bio)}catch(e){}}
  else if(A.g==='rar'){k='r'+a.tier;n=RAR[a.tier].n}
  else{const c=[...(a.cont||'')][0]||'?';k='c'+c;n=(typeof CONTN!=='undefined'&&CONTN[c])||CONT[c]||c}
  (G[k]=G[k]||{k,n,ic,L:[]}).L.push(a)});
 let out=Object.values(G);if(A.g==='rar')out.sort((x,y)=>x.k.localeCompare(y.k));return out}
function albCard(a){const s=S.seen[a.id],o=S.owned[a.id]||0;let hint='';
 if(!s){try{hint=`<div class="uxhint">${[...new Set(allowT(a))].map(t=>`<img src="${iconUrl('w_ter_'+t)}">`).join('')}</div>`}catch(e){}}
 return `<div class="card" data-a="ficha" data-id="${a.id}" data-q="${esc((s?a.n:'')+' '+(BIO[a.bio]?BIO[a.bio].n:'')+' '+RAR[a.tier].n).toLowerCase()}">${s&&S.fresh[a.id]?'<span class="new">NUEVO</span>':''}${o?`<span class="cnt">×${o}</span>`:''}<img loading="lazy" src="${s?spr(a.id).url:sil(a.id)}"><div class="nm">${s?esc(a.n):'???'}</div>${hint}<div class="rk" style="background:${RAR[a.tier].c}"></div></div>`}
function renderAlbumUX(){const V=$q('#view-album');if(!V)return;const A=ui.alb,seen=nSeen(),tot=ANIMALS.length;
 let list=ANIMALS.filter(a=>(A.r<0||a.tier===A.r)&&(!A.miss||!S.seen[a.id]));
 const nNew=ANIMALS.filter(a=>S.seen[a.id]&&S.fresh[a.id]).length;
 const per=RAR.map((R,i)=>({R,i,all:ANIMALS.filter(a=>a.tier===i).length,got:ANIMALS.filter(a=>a.tier===i&&S.seen[a.id]).length}));
 const groups=albGroups(list);
 V.innerHTML=`<h2>Álbum de especies</h2>
  <div class="uxah"><b>${seen}/${tot}</b><div class="bar"><i style="width:${100*seen/tot}%"></i></div>${nNew?`<span class="small" style="color:#ffd257">${nNew} nuevo${nNew>1?'s':''}</span>`:''}</div>
  <div class="uxtools"><input type="search" id="uxAq" placeholder="Buscar especie, bioma…" value="${esc(A.q)}" autocomplete="off">
   <select id="uxAg"><option value="bio" ${A.g==='bio'?'selected':''}>Por bioma</option><option value="rar" ${A.g==='rar'?'selected':''}>Por rareza</option><option value="cont" ${A.g==='cont'?'selected':''}>Por continente</option></select>
   <button class="small ${A.miss?'pri':''}" data-uxa="miss">${A.miss?'✓ ':''}Solo las que me faltan</button></div>
  <div class="uxrar"><button data-uxa="r" data-v="-1" class="${A.r<0?'on':''}">Todas</button>${per.map(p=>`<button data-uxa="r" data-v="${p.i}" class="${A.r===p.i?'on':''}" style="color:${p.R.c}">${p.R.n} ${p.got}/${p.all}</button>`).join('')}</div>
  <div id="uxAlist">${groups.map(g=>{const got=g.L.filter(a=>S.seen[a.id]).length,allG=ANIMALS.filter(a=>A.g==='bio'?a.bio===g.k:A.g==='rar'?'r'+a.tier===g.k:('c'+([...(a.cont||'')][0]||'?'))===g.k),gt=allG.filter(a=>S.seen[a.id]).length;
   const op=A.q||A.open[A.g+g.k]||groups.length===1;
   return `<details class="uxg" data-k="${A.g+g.k}" ${op?'open':''}><summary>${g.ic?`<img src="${g.ic}">`:''}<span>${esc(g.n)}</span><span class="n">${gt}/${allG.length}</span><span class="bar"><i style="width:${allG.length?100*gt/allG.length:0}%"></i></span></summary><div class="grid">${op?g.L.map(albCard).join(''):''}</div></details>`}).join('')||'<div class="uxempty muted">No hay especies con ese filtro.</div>'}</div>
  <p class="small muted" style="margin-top:8px">Las que todavía no descubriste muestran en qué terreno viven. Tocá cualquiera para ver su ficha.</p>`;
 if(A.q)albFilter()}
function albFilter(){const q=(ui.alb.q||'').trim().toLowerCase();const L=$q('#uxAlist');if(!L)return;
 L.querySelectorAll('details.uxg').forEach(d=>{let n=0;d.querySelectorAll('.card').forEach(c=>{const ok=!q||c.dataset.q.includes(q);c.style.display=ok?'':'none';if(ok)n++});d.style.display=n?'':'none';if(q&&n)d.open=true});let e=L.querySelector('.uxnores');const any=[...L.querySelectorAll('details.uxg')].some(d=>d.style.display!=='none');if(!any&&q){if(!e){e=document.createElement('div');e.className='uxempty muted uxnores';L.appendChild(e)}e.textContent='Ninguna especie que ya descubriste coincide con “'+q+'”. Las que te faltan aparecen como ??? hasta que las consigas.'}else if(e)e.remove()}
document.addEventListener('toggle',e=>{const d=e.target;if(!d.classList||!d.classList.contains('uxg'))return;ui.alb.open[d.dataset.k]=d.open;
 if(d.open){const G=d.querySelector('.grid');if(G&&!G.children.length){const A=ui.alb;const g=albGroups(ANIMALS.filter(a=>(A.r<0||a.tier===A.r)&&(!A.miss||!S.seen[a.id]))).find(x=>A.g+x.k===d.dataset.k);if(g){G.innerHTML=g.L.map(albCard).join('');albFilter()}}}},true);
document.addEventListener('input',e=>{if(e.target.id!=='uxAq')return;const v=e.target.value;const was=!!ui.alb.q;ui.alb.q=v;
 if(v&&!was){const p=e.target.selectionStart;renderAlbumUX();const i=$q('#uxAq');if(i){i.focus();try{i.setSelectionRange(p,p)}catch(_){}}}else albFilter()});
document.addEventListener('change',e=>{if(e.target.id==='uxAg'){ui.alb.g=e.target.value;renderAlbumUX()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-uxa]');if(!b)return;e.stopPropagation();const A=ui.alb;
 if(b.dataset.uxa==='miss')A.miss=!A.miss;else if(b.dataset.uxa==='r')A.r=+b.dataset.v;renderAlbumUX()},true);
try{renderAlbum=renderAlbumUX}catch(e){}


/* ================= QUÉ LE FALTA Y CÓMO ARREGLARLO ================= */
const st2=document.createElement('style');st2.textContent=`
.uxfix{margin:6px 0 8px;padding:8px 9px;border-radius:9px;background:#5a1d16cc;border:2px solid #b8322a;box-shadow:inset 0 0 0 1px #ff8a7a33}
.uxfix>b{display:block;color:#ffd2c8;font-size:13px;margin-bottom:4px}
.uxfix .fx{display:flex;flex-wrap:wrap;gap:5px 8px;align-items:center;justify-content:space-between;padding:5px 0;border-top:1px dashed #ff8a7a44}
.uxfix .fx>span:first-child{flex:1 1 170px}.uxfix .fx>span:last-child{display:flex;gap:5px;margin-left:auto}
.uxfix .fx:first-of-type{border-top:0}
.uxfix .fx span{font-size:12.5px;line-height:1.3;color:#fff}
.uxfix .fx button{flex:none;min-height:30px;padding:4px 10px;font-size:12px;white-space:nowrap}
.uxok{margin:6px 0 8px;padding:6px 9px;border-radius:9px;background:#1f4a1acc;border:2px solid #4fa83a;font-size:12.5px;color:#dfffd2}
.uxwant{border:3px solid #ffd257;border-radius:10px;padding:8px;margin:0 0 12px;background:#3a2a0e99}
.uxwant h3{margin:0 0 4px!important}
.uxwant .wl{display:flex;flex-direction:column;gap:6px;margin-top:6px}
.uxwant .wi{display:flex;align-items:center;gap:8px;background:#2a1a0e99;border:2px solid #1b120b;border-radius:9px;padding:6px 8px}
.uxwant .wi img{width:38px;height:38px;image-rendering:pixelated;flex:none}
.uxwant .wi div{flex:1;min-width:0;font-size:12px;line-height:1.3}
.uxwant .wi div b{font-size:13px}
.uxwant .wi button{flex:none;min-height:32px;padding:4px 10px}
`;document.head.appendChild(st2);
const yL=t=>{const L=t.split(', ').filter(Boolean);if(L.length>3)return L.slice(0,3).join(', ')+' y '+(L.length-3)+' más';return t.replace(/, ([^,]*)$/,' y $1')};
const vegItems=g=>DECOS.filter(d=>d.g&&d.g.includes(g));
const vegInv=g=>vegItems(g).reduce((a,d)=>a+(S.decoInv[d.id]||0),0);
function fixRows(c,h){const A=AMAP[c.id],out=[];const B=(t,lbl,attr)=>`<button class="small" ${attr}>${lbl}</button>`;
 const bBuild=B(0,'Construir','data-a="mode" data-m="build"'),bMove=B(0,'Mover',`data-a="move" data-uid="${c.uid}"`);
 h.R.filter(x=>!x.ok).forEach(x=>{const k=x.k;
  if(k.startsWith('ter_')){const tn=k.slice(4)==='w'?'agua':TER[k.slice(4)].n.toLowerCase();
   if(x.have==null)out.push([`Está fuera de su terreno. Llevalo a ${A.mov==='a'?'agua':terNames(allowT(A))}.`,bMove]);
   else out.push([`Necesita más ${tn}: faltan <b>${x.need-x.have}</b> casilla${x.need-x.have===1?'':'s'} en su zona.`,bBuild])}
  else if(k.startsWith('v_')){const g=k.slice(2),n=vegInv(g);
   out.push(n?[`Le falta <b>${esc(VEGN[g])}</b>. Tenés ${n} guardado${n>1?'s':''}: ponelo en su terreno.`,bBuild]:[`Le falta <b>${esc(VEGN[g])}</b> en su terreno.`,B(0,'Comprar',`data-uxgo="shop" data-g="${g}"`)])}
  else if(k==='conv_presa'){const nm=yL((x.t.split(':')[1]||'').split(' lo caz')[0].trim());out.push([`Tiene miedo de <b>${esc(nm||'un cazador')}</b>, que ${nm.includes(' y ')?'comparten':'comparte'} su territorio. Separalos con una valla o mové a uno.`,bBuild+' '+bMove])}
  else if(k==='conv_caza'){const nm=yL(x.t.replace('Quiere cazar a ','').split(':')[0].trim());out.push([`Quiere cazar a <b>${esc(nm)}</b>, que ${nm.includes(' y ')?'comparten':'comparte'} su territorio. Separalos con una valla o mové a uno.`,bBuild+' '+bMove])}});
 return out}
try{const _ri=renderInspector;renderInspector=function(){const r=_ri.apply(this,arguments);try{
 const c=S.corral.find(q=>q.uid===ui.sel),el=$q('#inspector .insp>div');if(!c||!el||el.querySelector('.uxfix,.uxok'))return r;const h=HAP[c.uid];if(!h)return r;
 const box=document.createElement('div');
 if(h.ok){box.className='uxok';box.textContent='● Está feliz y genera oro.'}
 else{const rows=fixRows(c,h);box.className='uxfix';box.innerHTML='<b>Para que esté feliz:</b>'+rows.map(([t,b])=>`<div class="fx"><span>${t}</span><span>${b}</span></div>`).join('')}
 const row=el.querySelector('.row');row?row.after(box):el.prepend(box)}catch(e){console.warn('ux insp',e)}return r}}catch(e){}
document.addEventListener('click',e=>{const b=e.target.closest('[data-uxgo]');if(!b)return;e.stopPropagation();
 if(b.dataset.uxgo==='shop'){ui.stab='objetos';ui.uxWantG=b.dataset.g||null;setTab('tienda');setTimeout(()=>{const w=$q('#view-tienda .uxwant');if(w)scrollTo({top:Math.max(0,w.getBoundingClientRect().top+scrollY-80),behavior:'smooth'})},60)}},true);
/* tienda: lo que te piden tus animales */
function wantHtml(){const G={};S.corral.forEach(c=>{const h=HAP[c.uid];if(!h||h.ok)return;h.R.forEach(x=>{if(!x.ok&&x.k.startsWith('v_')){const g=x.k.slice(2);(G[g]=G[g]||new Set()).add(AMAP[c.id].n)}})});
 const gs=Object.keys(G).sort((a,b)=>(b===ui.uxWantG)-(a===ui.uxWantG)||G[b].size-G[a].size);if(!gs.length)return'';
 const rows=gs.map(g=>{const n=G[g].size,names=[...G[g]].slice(0,3).join(', ')+(G[g].size>3?'…':''),inv=vegInv(g),D=vegItems(g).filter(d=>d.price>0).sort((a,b)=>a.price-b.price)[0];
  const img=D?dspr(D.id).url:(vegItems(g)[0]?dspr(vegItems(g)[0].id).url:'');
  return `<div class="wi"><img src="${img}"><div><b>${esc(VEGN[g])}</b><br>Lo pide${n>1?'n':''} ${n} animal${n>1?'es':''}: ${esc(names)}${inv?`<br><span style="color:#9be06e">Tenés ${inv} guardado${inv>1?'s':''}: ponelo desde Construir</span>`:''}</div>${D?`<button data-a="buyDeco" data-id="${D.id}" ${S.coins<D.price?'disabled':''}>${fmt(D.price)} ${coinImg(14)}</button>`:''}</div>`}).join('');
 return `<div class="uxwant"><h3>LO QUE TE PIDEN TUS ANIMALES</h3><div class="small muted">Comprás acá y después lo ponés en su terreno desde Construir.</div><div class="wl">${rows}</div></div>`}
try{const _rs=renderShop;renderShop=function(){const r=_rs.apply(this,arguments);try{if(ui.stab==='objetos'){const w=wantHtml();if(w){const t=$q('#view-tienda .btabs');t&&t.insertAdjacentHTML('afterend',w)}}}catch(e){console.warn('ux shop',e)}return r}}catch(e){}


/* ================= CONSTRUIR: pestañas claras y comprar desde ahí ================= */
const st3=document.createElement('style');st3.textContent=`
#toolRow .uxbt{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin:6px 0 6px}
#toolRow .uxbt button{min-height:36px;padding:4px 2px;font-size:12.5px;font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;line-height:1.05}
#toolRow .uxbt button i{font-style:normal;font-size:15px}
#toolRow .uxbt button.on{background:linear-gradient(#5fb84a,#3f8a30)!important;color:#fff;border-color:#1b3a12!important}
#toolRow .uxbt button b{font-size:10px;font-weight:700;opacity:.85}
#toolRow .uxsec{font-size:11px;font-weight:800;letter-spacing:.4px;color:#ffd257;margin:6px 2px 3px;display:flex;gap:6px;align-items:baseline}
#toolRow .uxsec span{font-weight:500;letter-spacing:0;color:var(--muted);font-size:10.5px}
#toolRow .uxsec:first-child{margin-top:2px}
#toolRow .tcard.uxwantc{outline:2px solid #ffd257;outline-offset:-2px}
#toolRow .tcard .uxpr{color:#ffd257;font-weight:700;white-space:nowrap}
html body #toolRow .tcard .sub .uxpr img,html body.bld #toolRow .tcard .sub .uxpr img,html body #toolRow .bmsg img{width:11px!important;height:11px!important;min-width:0!important;display:inline-block!important;vertical-align:-1px;margin:0!important;background:none!important}
#toolRow .tcard.poor .uxpr{color:#ff8a7a}
#toolRow .uxnote{font-size:11.5px;color:var(--muted);margin:5px 2px 0;line-height:1.3}
#toolRow .bmsg{min-height:2.4em}
@media(max-width:640px){body.bld #modeBox{max-height:52vh!important}#toolRow .tgrid{margin-top:0!important}}
@media(min-width:1000px){
 body.bld #view-corral>#corralLists{display:none!important}
 body.bld #view-corral>#modeBox{grid-column:2!important;grid-row:2!important;align-self:start;max-height:var(--cvh,760px);overflow-y:auto;overflow-x:hidden;margin:0!important;padding:8px;border-radius:12px;background:linear-gradient(#4a2f1b,#3a2414);box-shadow:0 0 0 2px #1b120b,inset 0 0 0 2px #6b4a2c,0 10px 24px #0007;scrollbar-width:thin}
 body.bld #modeBox .banner.bpan{margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important}
 body.bld #toolRow .tgrid{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(78px,1fr))!important;overflow:visible!important;gap:6px}
 body.bld #toolRow .uxbt{grid-template-columns:repeat(2,1fr)}
 body.bld #toolRow .bbar{flex-wrap:wrap}
 body.bld #toolRow .bmsg{flex:1 1 100%;font-size:12.5px}
}
`;document.head.appendChild(st3);
const coinI=n=>{try{return coinImg(n||11)}catch(_){return'🪙'}};
const wantMap=()=>{const G={};try{S.corral.forEach(c=>{const h=HAP[c.uid];if(!h||h.ok)return;h.R.forEach(x=>{if(!x.ok&&x.k.startsWith('v_')){const g=x.k.slice(2);G[g]=(G[g]||0)+1}})})}catch(_){}return G};
function uxRenderTools(){if(ui.mode!=='build')return;const el=$q('#toolRow');if(!el)return;
 const t=ui.tool;let tab=ui.btab||'ter';
 if(t){if(TER[t])tab='ter';else if(t.startsWith('fence:'))tab='val';else if(t==='pick'||t.startsWith('d:'))tab='obj';else if(t==='buy')tab='amp'}
 if(!['ter','val','obj','amp'].includes(tab))tab='ter';ui.btab=tab;
 const fu=S.fenUnl||[1],full=(S.bought||0)>=TILE_MAX,inv=DECOS.filter(d=>S.decoInv[d.id]>0),W=wantMap();
 const nInv=inv.reduce((a,d)=>a+S.decoInv[d.id],0);
 const tabs=[['ter','🟩','Terreno'],['val','🚧','Vallas'],['obj','🌳','Objetos'],['amp','➕','Ampliar']].map(([k,ic,n])=>`<button data-a="btab" data-id="${k}" class="${tab===k?'on':''}"><i>${ic}</i>${n}${k==='obj'&&nInv?`<b>${nInv} guardados</b>`:k==='amp'&&!full?`<b>${fmt(tileCost())} c/u</b>`:''}</button>`).join('');
 /* mensaje de lo que estás haciendo */
 let msg='';
 if(!t)msg=tab==='ter'?'Elegí un terreno y pintá tocando o arrastrando sobre el corral. Es gratis.':tab==='val'?'Elegí una valla y arrastrá por la línea entre casillas. Pasar por una valla que ya está la saca.':tab==='obj'?'Elegí un objeto y tocá dónde ponerlo. Si no tenés, se compra solo al ponerlo.':full?'Llegaste al máximo de terreno.':'Elegí <b>Ampliar</b> y tocá las casillas <b>+</b> pegadas al corral.';
 else if(t==='buy')msg=`<b>Ampliar</b>: tocá las casillas <b>+</b> pegadas al corral · ${fmt(tileCost())} ${coinI()} la próxima`;
 else if(TER[t])msg=`<b>${TER[t].n}</b>: tocá o arrastrá sobre el corral para pintar. Gratis.`;
 else if(t.startsWith('fence:'))msg=`<b>${FST[+t.slice(6)].n}</b>: arrastrá por la línea entre casillas. Si ya hay valla, la saca.`;
 else if(t==='pick')msg='<b>Guardar</b>: tocá un objeto del corral para devolverlo a tus guardados.';
 else if(t.startsWith('d:')){const D=DMAP[t.slice(2)];if(D){const n=S.decoInv[D.id]||0;msg=`<b>${esc(D.n)}</b> · va en ${dTerTxt(D)} · ${n?`tenés ${n}`:D.price?`se compra al ponerlo: <b>${fmt(D.price)}</b> ${coinI()} c/u`:'no te quedan'}`}}
 const sec=(a,b)=>`<div class="uxsec">${a}${b?`<span>${b}</span>`:''}</div>`;
 let body='';
 if(tab==='ter'){body=`<div class="tgrid bstrip">${Object.keys(TER).filter(k=>k!=='t').map(k=>tcard(k,terrThumb(k),TER[k].n,k==='c'?'Camino':'Gratis')).join('')}</div>`}
 else if(tab==='val'){const own=fu.slice().sort((a,b)=>FST[a].r-FST[b].r||FST[a].price-FST[b].price);
  const canBox=S.coins>=FENCEBOX.price,more=fu.length<FST.length-1;
  body=sec('TUS VALLAS','tocá una y arrastrá')+`<div class="tgrid bstrip">${own.map(k=>tcard('fence:'+k,fthumb(k),FST[k].n,'Pone y saca')).join('')}${more?`<div class="tcard ${canBox?'':'off poor'}" data-a="openFenceBox" title="Abre un cofre con una valla nueva al azar"><img src="${fthumb(own[own.length-1])}" style="filter:brightness(.55)"><div>Cofre de vallas</div><div class="sub uxpr">${fmt(FENCEBOX.price)} ${coinI()}</div></div>`:''}</div>`
   +sec('VALLA DEL BORDE','la que rodea todo tu corral')+`<div class="tgrid bstrip">${fu.slice().sort((a,b)=>FST[a].price-FST[b].price).map(k=>`<div class="tcard ${(S.border||1)===k?'cur':''}" data-a="setBorder" data-id="${k}"><img src="${fthumb(k)}"><div>${FST[k].n}</div><div class="sub">${(S.border||1)===k?'En uso':'Usar'}</div></div>`).join('')}</div>`}
 else if(tab==='obj'){const buyL=DECOS.filter(d=>d.price>0&&!(typeof LBUY!=='undefined'&&LBUY[d.id]&&false)).sort((a,b)=>{const wa=a.g&&a.g.some(g=>W[g])?1:0,wb=b.g&&b.g.some(g=>W[g])?1:0;return wb-wa||a.price-b.price});
  const wantN=d=>d.g?d.g.reduce((a,g)=>a+(W[g]||0),0):0;
  const card=(D,shop)=>{const n=S.decoInv[D.id]||0,wn=wantN(D),poor=shop&&!n&&S.coins<D.price;let h=tcard('d:'+D.id,dspr(D.id).url,esc(D.n),shop?`<span class="uxpr">${fmt(D.price)} ${coinI()}</span>`:(D.bs||KINDN[D.k])+fpTxt(D.id),{ct:n||null,rc:RAR[D.r].c,title:D.d+' · Va en '+dTerTxt(D)+(wn?` · Lo piden ${wn} animales`:'')});
   if(wn)h=h.replace('class="tcard ','class="tcard uxwantc ');if(poor)h=h.replace('class="tcard ','class="tcard poor ');return h};
  const wl=buyL.filter(d=>wantN(d));
  body=(wl.length?sec('LO QUE PIDEN TUS ANIMALES','se compra al ponerlo')+`<div class="tgrid bstrip">${wl.map(D=>card(D,true)).join('')}</div>`:'')
   +sec('TUS OBJETOS',inv.length?'':'todavía no tenés guardados')+`<div class="tgrid bstrip">${tcard('pick',PT,'Guardar','Sacar del corral')}${inv.map(D=>card(D,false)).join('')}<div class="tcard" data-a="openItemBox" data-id="misterio" title="Un objeto al azar de todos los que existen"><img src="${PT}" style="filter:hue-rotate(220deg) saturate(1.6)"><div>Caja misteriosa</div><div class="sub uxpr">200 ${coinI()}</div></div></div>`
   +sec('COMPRAR','tocá uno y ponelo: se paga al ponerlo')+`<div class="tgrid bstrip">${buyL.filter(d=>!wantN(d)).map(D=>card(D,true)).join('')}</div>`}
 else{body=full?`<p class="uxnote">Llegaste al máximo de terreno (${TILE_MAX} casillas compradas).</p>`:`<div class="tgrid bstrip">${tcard('buy',terrThumb('p'),'Ampliar',`${fmt(tileCost())} c/u`)}</div><p class="uxnote">Tocá <b>Ampliar</b> y después las casillas con <b>+</b> pegadas a tu corral. También podés tocar dos veces una casilla <b>+</b> sin elegir nada. Cada casilla nueva cuesta un poco más que la anterior.</p>`}
 const old=[...el.querySelectorAll('.tgrid')].map(g=>g.scrollLeft);
 el.innerHTML=`<div class="bbar sbar"><div class="bmsg">${msg}</div><button class="small undoB" data-a="undo" title="Deshacer lo último" ${(window.UNDO||[]).length?'':'disabled'}>↶</button><button class="grn small" data-a="mode" data-m="ver">✓ Listo</button></div><div class="uxbt">${tabs}</div>${body}`;
 if(ui._uxLastTab===tab)el.querySelectorAll('.tgrid').forEach((g,k)=>{if(old[k])g.scrollLeft=old[k]});ui._uxLastTab=tab;
 try{tutHighlight()}catch(_){}try{setTimeout(()=>bldFit(false),0)}catch(_){}}
try{renderTools=uxRenderTools}catch(e){console.warn('ux tools',e)}
/* al cambiar de pestaña se suelta la herramienta para que no queden cosas elegidas de otra pestaña */
document.addEventListener('click',e=>{const b=e.target.closest('#toolRow [data-a="btab"]');if(b&&b.dataset.id!==ui.btab)ui.tool=null},true);
/* poner un objeto que no tenés: se compra solo en ese momento */
try{const _ap=applyTool;applyTool=function(t){const tool=ui.tool;let bought=null;
 if(tool&&tool.startsWith('d:')&&ui.mode==='build'){const D=DMAP[tool.slice(2)];if(D&&D.price>0&&!(S.decoInv[D.id]>0)){
  if(S.coins<D.price){try{noMoney()}catch(_){hint&&hint('No te alcanzan las monedas.')}return}
  try{if(typeof owned==='function'&&!owned(t))return _ap.apply(this,arguments)}catch(_){}
  S.coins-=D.price;S.decoInv[D.id]=1;bought=D;try{markFound&&markFound()}catch(_){}}}
 const before=bought?S.deco[t]:null,r=_ap.apply(this,arguments);
 if(bought){if(S.deco[t]===before&&S.decoInv[bought.id]===1){S.decoInv[bought.id]=0;S.coins+=bought.price}else{try{hudLite()}catch(_){}}
  if(!ui.tool)ui.tool='d:'+bought.id;try{save()}catch(_){}renderTools()}
 else if(tool&&tool.startsWith('d:')&&!ui.tool){const D=DMAP[tool.slice(2)];if(D&&D.price>0){ui.tool=tool;renderTools()}}
 return r}}catch(e){console.warn('ux apply',e)}

/* botón para volver arriba en pantallas largas */
const up=document.createElement('button');up.id='uxTop';up.textContent='↑';up.title='Volver arriba';up.onclick=()=>scrollTo({top:0,behavior:'smooth'});document.body.appendChild(up);
let upOn=false;const upChk=()=>{const on=scrollY>900&&(ui.tab==='album'||ui.tab==='corral')&&!document.body.classList.contains('cvfull')&&!document.body.classList.contains('bld');if(on!==upOn){upOn=on;up.classList.toggle('show',on)}};
addEventListener('scroll',upChk,{passive:true});setInterval(upChk,800);

/* si ya se dibujó algo antes de cargar este archivo, redibujar con las mejoras */
setTimeout(()=>{try{if(ui.tab==='corral')renderCorral();else if(ui.tab==='album')renderAlbumUX();else if(ui.tab==='amigos')renderFriends()}catch(e){}},50);
})();
