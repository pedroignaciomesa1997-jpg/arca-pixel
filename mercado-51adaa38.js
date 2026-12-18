/* ===== Pocket Fauna · Mercado de animales: venta entre amigos, subastas de 24 h y ofertas ===== */
(function(){
const $q=s=>document.querySelector(s);
const ON=()=>!!window.SB;
const st=document.createElement('style');st.textContent=`
#view-tienda .btabs{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:4px!important}
#view-tienda .btabs>button{min-width:0!important;padding:6px 2px!important;font-size:12px!important;grid-column:auto!important;width:auto!important}
#view-tienda .mkseg{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin:2px 0 10px}
#view-tienda .mkseg button{min-height:38px;font-weight:700;font-size:12.5px;line-height:1.1;position:relative}
#view-tienda .mkseg button.on{background:linear-gradient(#5fb84a,#3f8a30)!important;color:#fff;border-color:#1b3a12!important}
#view-tienda .mkseg button .mkb,nav#tabs button .mkb{position:absolute;top:2px;right:6px;min-width:16px;height:16px;padding:0 4px;border-radius:8px;background:#e8403a;color:#fff;font:800 10px/16px system-ui;text-align:center}
nav#tabs button[data-tab="tienda"]{position:relative}
#view-tienda .mkgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(155px,1fr));gap:8px}
#view-tienda .mkc{position:relative;border:2px solid #1b120b;border-radius:11px;padding:7px;background:#2a1a0e88;box-shadow:inset 0 0 0 2px #6b4a2c44;display:flex;flex-direction:column;gap:3px;border-bottom:5px solid var(--rc,#888)}
#view-tienda .mkc img.an{width:76px;height:76px;image-rendering:pixelated;align-self:center}
#view-tienda .mkc .nm{font-weight:800;font-size:13.5px;text-align:center;line-height:1.15}
#view-tienda .mkc .sp{font-size:11px;color:var(--muted);text-align:center}
#view-tienda .mkc .tg{display:flex;flex-wrap:wrap;gap:3px;justify-content:center}
#view-tienda .mkc .tg .rtag{font-size:9.5px!important;margin:0!important;padding:1px 5px!important}
#view-tienda .mkc .pr{font-weight:800;font-size:16px;color:#ffd257;text-align:center;display:flex;gap:4px;align-items:center;justify-content:center}
#view-tienda .mkc .pr img{width:15px;height:15px}
#view-tienda .mkc .pr s{font-size:11px;color:var(--muted);font-weight:500}
#view-tienda .mkc .tm{font-size:11.5px;text-align:center;color:#9be0ff;font-weight:700}
#view-tienda .mkc .tm.low{color:#ff8a7a}
#view-tienda .mkc .who{font-size:11px;text-align:center;color:var(--muted)}
#view-tienda .mkc button{min-height:32px;padding:3px 6px;font-size:12.5px}
#view-tienda .mkc .nw{position:absolute;top:5px;left:5px;background:#ffd257;color:#2a1a0e;font:800 9px/1 system-ui;padding:3px 5px;border-radius:5px}
#view-tienda .mkc .rw{display:flex;gap:5px}#view-tienda .mkc .rw button{flex:1}
#view-tienda .mkempty{padding:16px;text-align:center;color:var(--muted);font-size:13px;border:2px dashed #6b4a2c;border-radius:10px}
#view-tienda .mksell{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin:0 0 10px;padding:9px 10px;border-radius:10px;background:#3a2a0e99;border:2px solid #ffd257}
#view-tienda h3.mkh{margin:14px 0 6px}
.mkpick{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:6px;max-height:52vh;overflow:auto;padding:2px}
.mkpick .pk{border:2px solid #1b120b;border-radius:9px;padding:4px 2px;background:#2a1a0e88;text-align:center;cursor:pointer;border-bottom:4px solid var(--rc,#888);font-size:10.5px;line-height:1.15}
.mkpick .pk img{width:54px;height:54px;image-rendering:pixelated;display:block;margin:0 auto}
.mkpick .pk small{display:block;color:var(--muted);font-size:9.5px}
.mkform{text-align:left;display:flex;flex-direction:column;gap:8px;margin-top:6px}
.mkform label{font-size:12.5px;font-weight:700}
.mkform input[type=number]{width:100%;box-sizing:border-box;min-height:38px;font-size:16px}
.mkform .opt2{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.mkform .opt2 button{min-height:52px;font-size:12.5px;line-height:1.2;padding:4px}
.mkform .opt2 button.on{background:linear-gradient(#5fb84a,#3f8a30)!important;color:#fff;border-color:#1b3a12!important}
.mkform .opt2 button small{display:block;font-weight:500;opacity:.85;font-size:10.5px}
.mkform .hint{font-size:11.5px;color:var(--muted);line-height:1.3}
.mkform .chk{display:flex;gap:8px;align-items:center;font-size:13px;font-weight:600}
.mkform .chk input{width:20px;height:20px}
`;document.head.appendChild(st);

/* ---------- ayudas ---------- */
const ci=n=>{try{return coinImg(n||14)}catch(_){return'🪙'}};
const meS=()=>{try{if(window.AMIGOS_VISITING&&AMIGOS_VISITING())return AMIGOS_MINE()}catch(_){}return S};
const persistMine=()=>{try{if(window.AMIGOS_VISITING&&AMIGOS_VISITING()){localStorage.setItem(SAVE_KEY,JSON.stringify(AMIGOS_MINE()))}else save()}catch(_){}};
const snap=p=>({id:p.id,c:p.c==null?null:p.c,fx:p.fx==null?null:p.fx,name:p.name||null});
const refVal=a=>{try{return Math.max(10,Math.round(petPrice(a)))}catch(_){return 100}};
const imgOf=a=>{try{return spr(a.id,{c:a.c,fx:a.fx}).url}catch(_){return''}};
const anName=a=>a.name?esc(a.name):esc(AMAP[a.id]?AMAP[a.id].n:a.id);
const tags=a=>{const A=AMAP[a.id];if(!A)return'';let t=`<span class="rtag" style="background:${RAR[A.tier].c}">${RAR[A.tier].n}</span>`;try{t+=varTag(A,a)}catch(_){}return t};
const curPrice=m=>{if(m.tipo!=='subasta'||m.precio_min==null||m.precio_min>=m.precio)return m.precio;const k=Math.min(1,Math.max(0,(Date.now()-new Date(m.creada).getTime())/864e5));return Math.max(m.precio_min,Math.round(m.precio-(m.precio-m.precio_min)*k))};
const left=v=>{const s=Math.max(0,(new Date(v).getTime()-Date.now())/1000);if(s<=0)return'Terminó';const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=Math.floor(s%60);return h?`${h} h ${String(m).padStart(2,'0')} min`:`${m}:${String(x).padStart(2,'0')}`};
function addPetTo(T,a){const p={uid:T.uid++,id:a.id,c:a.c==null?null:a.c,fx:a.fx==null?null:a.fx,name:a.name||null};T.pets.push(p);T.owned[a.id]=(T.owned[a.id]||0)+1;if(!T.seen[a.id]){T.seen[a.id]=1;T.fresh=T.fresh||{};T.fresh[a.id]=1}return p}
function removePet(uid){const T=S,p=T.pets.find(q=>q.uid===uid);if(!p)return null;
 const inC=T.corral.some(c=>c.uid===uid);T.corral=T.corral.filter(c=>c.uid!==uid);T.pets=T.pets.filter(q=>q.uid!==uid);T.owned[p.id]=Math.max(0,(T.owned[p.id]||1)-1);if(!T.owned[p.id])delete T.owned[p.id];
 if(T.buddy===uid)T.buddy=null;try{delete T.prog[uid];if(T.gp)delete T.gp[uid]}catch(_){}if(ui.sel===uid)ui.sel=null;
 if(inC){try{ents=ents.filter(e=>e.uid!==uid);computeRegions();syncEnts()}catch(_){}}return p}
function restorePet(p){S.pets.push(p);S.owned[p.id]=(S.owned[p.id]||0)+1}
async function rpc(n,a){const r=await SB.rpc(n,a||{});if(r.error)throw r.error;return r.data}

/* ---------- estado ---------- */
let ME=null,MK={amigos:[],subastas:[],mias:[],ofRec:[],ofHechas:[]},loaded=false,busy=false,err='';
async function me(){if(ME)return ME;const{data}=await SB.auth.getSession();ME=data&&data.session&&data.session.user.id;return ME}
async function loadMk(){if(!ON()||busy)return;busy=true;err='';
 try{const uid=await me(),now=new Date().toISOString();
  const [a,b,c,d,e]=await Promise.all([
   SB.from('mercado').select('*').eq('estado','activa').eq('tipo','amigos').neq('vendedor',uid).order('creada',{ascending:false}).limit(100),
   SB.from('mercado').select('*').eq('estado','activa').eq('tipo','subasta').gt('vence',now).order('vence',{ascending:true}).limit(100),
   SB.from('mercado').select('*').eq('vendedor',uid).order('creada',{ascending:false}).limit(40),
   SB.from('ofertas').select('*').eq('para',uid).eq('estado','pendiente').gt('vence',now).order('creada',{ascending:false}),
   SB.from('ofertas').select('*').eq('de',uid).eq('estado','pendiente').gt('vence',now).order('creada',{ascending:false})]);
  [a,b,c,d,e].forEach(r=>{if(r.error)throw r.error});
  MK={amigos:a.data||[],subastas:(b.data||[]),mias:c.data||[],ofRec:d.data||[],ofHechas:e.data||[]};loaded=true}
 catch(x){console.warn('mercado',x);err=(x&&x.message)||'error'}
 busy=false;badge();if(ui.tab==='tienda'&&ui.stab==='mercado')renderMk()}

/* cobrar ventas, recuperar lo que no se vendió, recibir lo ofertado y los reembolsos (cada cosa una sola vez) */
async function claim(){if(!ON())return;try{
 const a=await rpc('reclamar_mercado'),b=await rpc('reclamar_ofertas');const T=meS();const msgs=[];
 (a.ventas||[]).forEach(v=>{T.coins+=v.precio_final||0;msgs.push(`Vendiste ${anName(v.animal)} a ${esc(v.comprador_nombre||'alguien')} por ${fmt(v.precio_final)} ${ci(12)}`)});
 (a.devueltos||[]).forEach(v=>{addPetTo(T,v.animal);msgs.push(`${anName(v.animal)} no se vendió y volvió a tus guardados`)});
 (b.animales||[]).forEach(v=>{addPetTo(T,v.animal);msgs.push(`¡Aceptaron tu oferta! ${anName(v.animal)} ya es tuyo`)});
 (b.reembolsos||[]).forEach(v=>{T.coins+=v.precio||0;msgs.push(`Tu oferta por ${anName(v.animal)} ${v.estado==='rechazada'?'fue rechazada':v.estado==='vencida'?'venció':'se canceló'}: te devolvimos ${fmt(v.precio)} ${ci(12)}`)});
 if(msgs.length){persistMine();try{hud()}catch(_){}msgs.slice(0,4).forEach((m,i)=>setTimeout(()=>toast(m),i*900));if(msgs.length>4)setTimeout(()=>toast(`Y ${msgs.length-4} novedades más en el Mercado`),3600)}
}catch(x){console.warn('mercado reclamar',x)}}

function badge(){const n=MK.ofRec.length,b=$q('nav#tabs button[data-tab="tienda"]');if(!b)return;let s=b.querySelector('.mkb');if(!n){s&&s.remove();return}if(!s){s=document.createElement('span');s.className='mkb';b.appendChild(s)}s.textContent=n}

/* ---------- pantalla ---------- */
const TABS=[['animales','Animales'],['objetos','Objetos'],['vallas','Vallas'],['ropa','Ropa'],['mercado','Mercado']];
function tabsHtml(){return TABS.map(([k,n])=>`<button class="${ui.stab===k?'cur':''}" data-a="stab" data-id="${k}">${n}</button>`).join('')}
function card(m,mode){const a=m.animal,A=AMAP[a.id];if(!A)return'';const pr=curPrice(m),drop=m.tipo==='subasta'&&m.precio_min!=null&&m.precio_min<m.precio;const T=meS(),poor=T.coins<pr;
 const tm=m.tipo==='subasta'?`<div class="tm ${new Date(m.vence)-Date.now()<3600e3?'low':''}" data-vence="${m.vence}">⏱ ${left(m.vence)}</div>`:'';
 let btn='';if(mode==='buy')btn=`<button class="grn" data-mk="buy" data-id="${m.id}" ${poor?'disabled':''}>${poor?'No te alcanza':'Comprar'}</button>`;
 else if(mode==='mine')btn=m.estado==='activa'?`<button data-mk="cancel" data-id="${m.id}">Sacar de la venta</button>`:`<div class="who">${m.estado==='vendida'?`Vendido a ${esc(m.comprador_nombre||'alguien')} · ${fmt(m.precio_final)}`:m.estado==='vencida'?'Terminó sin venderse':'Cancelado'}</div>`;
 return `<div class="mkc" style="--rc:${RAR[A.tier].c}">${!T.seen[a.id]&&mode==='buy'?'<span class="nw">¡NUEVO PARA TU ÁLBUM!</span>':''}<img class="an" src="${imgOf(a)}"><div class="nm">${anName(a)}</div>${a.name?`<div class="sp">${esc(A.n)}</div>`:''}<div class="tg">${tags(a)}</div>
  <div class="pr" ${m.tipo==='subasta'&&drop?`data-pr="${m.id}"`:''}>${fmt(pr)} ${ci(15)}${drop?` <s>de ${fmt(m.precio)}</s>`:''}</div>${drop?`<div class="who">baja hasta ${fmt(m.precio_min)}</div>`:''}${tm}
  ${mode==='buy'?`<div class="who">Vende ${esc(m.vendedor_nombre||'un jugador')}</div>`:mode==='mine'?`<div class="who">${m.tipo==='subasta'?'Subasta':'Mercado de amigos'}</div>`:''}${btn}</div>`}
function offerCard(o,mine){const a=o.animal,A=AMAP[a.id];if(!A)return'';
 return `<div class="mkc" style="--rc:${RAR[A.tier].c}"><img class="an" src="${imgOf(a)}"><div class="nm">${anName(a)}</div><div class="tg">${tags(a)}</div><div class="pr">${fmt(o.precio)} ${ci(15)}</div>
  <div class="who">${mine?`Para ${esc(nameOfUid(o.para))}`:`Ofrece ${esc(o.de_nombre||'un amigo')}`} · vence en ${left(o.vence)}</div>
  ${mine?`<button data-mk="ocancel" data-id="${o.id}">Retirar oferta</button>`:`<div class="rw"><button class="grn" data-mk="oacc" data-id="${o.id}">Aceptar</button><button data-mk="orej" data-id="${o.id}">Rechazar</button></div>`}</div>`}
const nameOfUid=u=>{try{const f=(AMIGOS_FRIENDS()||[]).find(x=>x.user_id===u);if(f)return(f.data&&f.data.name)||f.nombre}catch(_){}return'tu amigo'};
function subToday(){const d=new Date(Date.now()-3*36e5),day=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())+3*36e5;return MK.mias.filter(m=>m.tipo==='subasta'&&new Date(m.creada).getTime()>=day).length}

function renderMk(){const V=$q('#view-tienda');if(!V)return;ui.mtab=ui.mtab||'amigos';
 const head=`<h2>Tienda</h2><div class="btabs">${tabsHtml()}</div>`;
 if(!ON()){V.innerHTML=head+`<div class="mkempty">El Mercado funciona en la app de Pocket Fauna, donde cada jugador tiene su cuenta: ahí podés vender tus animales a tus amigos, poner subastas para todos los jugadores y hacer ofertas.</div>`;return}
 if(!loaded){V.innerHTML=head+`<div class="mkempty">${err?'No se pudo conectar con el Mercado. Revisá la conexión.':'Cargando el Mercado…'}</div>`;if(!busy&&!err)loadMk();return}
 const t=ui.mtab,nOf=MK.ofRec.length;
 const seg=`<div class="mkseg"><button data-mk="tab" data-id="amigos" class="${t==='amigos'?'on':''}">👥 De amigos</button><button data-mk="tab" data-id="subasta" class="${t==='subasta'?'on':''}">⏱ Subastas</button><button data-mk="tab" data-id="mio" class="${t==='mio'?'on':''}">🏷 Lo mío${nOf?`<span class="mkb">${nOf}</span>`:''}</button></div>`;
 let body='';
 if(t==='amigos')body=`<p class="small muted" style="margin:0 0 8px">Animales que tus amigos pusieron a la venta.</p>`+(MK.amigos.length?`<div class="mkgrid">${MK.amigos.map(m=>card(m,'buy')).join('')}</div>`:`<div class="mkempty">Tus amigos no tienen animales a la venta. Podés visitar sus corrales y hacerles una oferta por el que te guste.</div>`);
 else if(t==='subasta')body=`<p class="small muted" style="margin:0 0 8px">Subastas de todos los jugadores. Duran 24 h y en muchas el precio va bajando: si esperás, sale más barato… pero otro te lo puede ganar.</p>`+(MK.subastas.filter(m=>m.vendedor!==ME).length?`<div class="mkgrid">${MK.subastas.filter(m=>m.vendedor!==ME).map(m=>card(m,'buy')).join('')}</div>`:'<div class="mkempty">No hay subastas ahora. ¡Poné la tuya desde "Lo mío"!</div>');
 else{const act=MK.mias.filter(m=>m.estado==='activa'),hist=MK.mias.filter(m=>m.estado!=='activa').slice(0,8);
  body=`<div class="mksell"><div><b>Vendé tus animales</b><div class="small muted">A tus amigos o en subasta para todos. Te quedan ${Math.max(0,2-subToday())} de 2 subastas hoy.</div></div><button class="grn" data-mk="pick">+ Vender un animal</button></div>`
   +(MK.ofRec.length?`<h3 class="mkh">OFERTAS QUE TE HICIERON</h3><div class="mkgrid">${MK.ofRec.map(o=>offerCard(o,false)).join('')}</div>`:'')
   +`<h3 class="mkh">TUS PUBLICACIONES${act.length?` · ${act.length}`:''}</h3>`+(act.length?`<div class="mkgrid">${act.map(m=>card(m,'mine')).join('')}</div>`:'<div class="mkempty">No tenés animales a la venta.</div>')
   +(MK.ofHechas.length?`<h3 class="mkh">TUS OFERTAS ESPERANDO RESPUESTA</h3><p class="small muted" style="margin:0 0 6px">Las monedas quedan reservadas. Si no la aceptan en 48 h, vuelven solas.</p><div class="mkgrid">${MK.ofHechas.map(o=>offerCard(o,true)).join('')}</div>`:'')
   +(hist.length?`<h3 class="mkh">ÚLTIMOS MOVIMIENTOS</h3><div class="mkgrid">${hist.map(m=>card(m,'mine')).join('')}</div>`:'')}
 V.innerHTML=head+seg+body}

/* el reloj y el precio de las subastas se actualizan solos */
setInterval(()=>{if(ui.tab!=='tienda'||ui.stab!=='mercado')return;document.querySelectorAll('#view-tienda [data-vence]').forEach(e=>{e.textContent='⏱ '+left(e.dataset.vence);e.classList.toggle('low',new Date(e.dataset.vence)-Date.now()<3600e3)});
 document.querySelectorAll('#view-tienda [data-pr]').forEach(e=>{const m=MK.subastas.find(x=>String(x.id)===e.dataset.pr);if(m){const s=e.querySelector('s');e.firstChild.textContent=fmt(curPrice(m))+' '}})},1000);

/* ---------- vender ---------- */
function pickModal(){const T=S,inC=new Set(T.corral.map(c=>c.uid)),L=T.pets.slice().sort((a,b)=>AMAP[b.id].tier-AMAP[a.id].tier||AMAP[a.id].n.localeCompare(AMAP[b.id].n));
 if(!L.length){toast('No tenés animales para vender');return}
 openModal(`<div class="reveal"><h2>¿Qué animal querés vender?</h2><p class="small muted">Los que están en el corral salen de ahí mientras estén publicados.</p><div class="mkpick">${L.map(p=>{const A=AMAP[p.id];return `<div class="pk" data-mk="sell" data-id="${p.uid}" style="--rc:${RAR[A.tier].c}"><img src="${imgOf(p)}">${p.name?esc(p.name):esc(A.n)}<small>${inC.has(p.uid)?'En el corral':'Guardado'}${p.c!=null||p.fx!=null?' · ◆':''}</small></div>`}).join('')}</div></div>`)}
let SF=null;
function sellModal(uid){const p=S.pets.find(q=>q.uid===uid);if(!p)return;const A=AMAP[p.id],ref=refVal(p),left2=Math.max(0,2-subToday());
 SF=SF&&SF.uid===uid?SF:{uid,tipo:'amigos',precio:Math.round(ref*1.5),drop:true,min:ref};
 const f=SF;
 openModal(`<div class="reveal"><div class="halo" style="--rc:${RAR[A.tier].c}"><img src="${imgOf(p)}"></div><div class="rtag" style="background:${RAR[A.tier].c}">${RAR[A.tier].n.toUpperCase()}</div>${varTag(A,p)}<h2 style="margin:4px 0">${p.name?esc(p.name):esc(A.n)}</h2>
  <div class="mkform">
   <label>¿Dónde lo vendés?</label>
   <div class="opt2"><button data-mk="ft" data-id="amigos" class="${f.tipo==='amigos'?'on':''}">👥 Mercado de amigos<small>Precio fijo, hasta que lo saques</small></button><button data-mk="ft" data-id="subasta" class="${f.tipo==='subasta'?'on':''}" ${left2?'':'disabled'}>⏱ Subasta 24 h<small>${left2?`Para todos · te quedan ${left2} hoy`:'Ya usaste las 2 de hoy'}</small></button></div>
   <label for="mkP">${f.tipo==='subasta'?'Precio inicial (el más alto)':'Precio'}</label><input type="number" id="mkP" min="1" step="1" value="${f.precio}">
   ${f.tipo==='subasta'?`<label class="chk"><input type="checkbox" id="mkD" ${f.drop?'checked':''}> Que el precio vaya bajando durante las 24 h</label>
    ${f.drop?`<label for="mkM">Precio mínimo (al que llega al final)</label><input type="number" id="mkM" min="1" step="1" value="${f.min}">`:''}`:''}
   <div class="hint">Valor de referencia: <b>${fmt(ref)}</b> ${ci(11)}. ${f.tipo==='subasta'?'La ven todos los jugadores con el tiempo que le queda. Si nadie la compra en 24 h, el animal vuelve a tus guardados.':'La ven tus amigos. Podés sacarla cuando quieras y el animal vuelve.'} Mientras está publicado, el animal sale de tu ${S.corral.some(c=>c.uid===uid)?'corral':'colección'}. Cobrás cuando alguien lo compre.</div>
   <button class="grn" data-mk="publish" data-id="${uid}" style="min-height:42px">Publicar</button>
  </div></div>`);
 const P=$q('#mkP'),M=$q('#mkM'),D=$q('#mkD');P&&P.addEventListener('input',()=>{f.precio=Math.round(+P.value||0)});M&&M.addEventListener('input',()=>{f.min=Math.round(+M.value||0)});D&&D.addEventListener('change',()=>{f.drop=D.checked;sellModal(uid)})}
async function publish(uid,btn){const f=SF;if(!f||f.uid!==uid)return;const P=$q('#mkP'),M=$q('#mkM');f.precio=Math.round(+((P&&P.value)||f.precio));if(M)f.min=Math.round(+M.value);
 if(!(f.precio>=1)){toast('Poné un precio');return}if(f.tipo==='subasta'&&f.drop&&!(f.min>=1&&f.min<f.precio)){toast('El precio mínimo tiene que ser menor que el inicial');return}
 const p=S.pets.find(q=>q.uid===uid);if(!p)return;btn.disabled=true;const was=S.corral.find(c=>c.uid===uid);
 const pet=removePet(uid);save();
 try{const r=await rpc('publicar',{p_tipo:f.tipo,p_animal:snap(pet),p_precio:f.precio,p_precio_min:f.tipo==='subasta'&&f.drop?f.min:null,p_nombre:S.name});
  if(!r||!r.ok)throw new Error(r&&r.error||'No se pudo publicar');
  SF=null;closeModal();try{renderCorral();hud()}catch(_){}toast(`¡${anName(pet)} quedó publicado${f.tipo==='subasta'?' en subasta':''}!`);ui.stab='mercado';ui.mtab='mio';loaded=false;setTab('tienda');loadMk()}
 catch(x){restorePet(pet);if(was){S.corral.push(was);try{computeRegions();syncEnts();renderCorral()}catch(_){}}save();toast(esc(x.message||'No se pudo publicar'));btn.disabled=false}}

/* ---------- ofertas desde la visita ---------- */
function offerModal(uid){const V=window.AMIGOS_VIS&&AMIGOS_VIS();if(!V)return;const p=S.pets.find(q=>q.uid===uid);if(!p)return;const A=AMAP[p.id],ref=refVal(p),T=meS();
 openModal(`<div class="reveal"><div class="halo" style="--rc:${RAR[A.tier].c}"><img src="${imgOf(p)}"></div><h2 style="margin:4px 0">Oferta por ${p.name?esc(p.name):esc(A.n)}</h2>${varTag(A,p)}
  <div class="mkform"><label for="mkO">¿Cuánto le ofrecés a ${esc(V.name)}?</label><input type="number" id="mkO" min="1" step="1" value="${Math.min(T.coins,Math.round(ref*1.2))||ref}">
  <div class="hint">Tenés ${fmt(T.coins)} ${ci(11)}. Valor de referencia: ${fmt(ref)}. Las monedas quedan reservadas: si acepta, el animal te llega solo; si no responde en 48 h o la rechaza, te las devolvemos.</div>
  <button class="grn" data-mk="osend" data-id="${uid}" style="min-height:42px">Enviar oferta</button></div></div>`)}
async function sendOffer(uid,btn){const V=window.AMIGOS_VIS&&AMIGOS_VIS();if(!V)return;const p=S.pets.find(q=>q.uid===uid);if(!p)return;const T=meS(),v=Math.round(+(($q('#mkO')||{}).value||0));
 if(!(v>=1)){toast('Poné cuánto ofrecés');return}if(T.coins<v){toast('No te alcanzan las monedas');return}btn.disabled=true;
 try{const r=await rpc('ofertar',{p_para:V.id,p_pet_uid:uid,p_animal:snap(p),p_precio:v,p_nombre:T.name});if(!r||!r.ok)throw new Error(r&&r.error||'No se pudo enviar');
  T.coins-=v;persistMine();closeModal();toast(`Le ofreciste ${fmt(v)} ${ci(12)} a ${esc(V.name)}. Te avisamos cuando responda.`);loadMk()}
 catch(x){toast(esc(x.message||'No se pudo enviar'));btn.disabled=false}}

/* ---------- botones ---------- */
document.addEventListener('click',async e=>{const b=e.target.closest('[data-mk]');if(!b)return;e.stopPropagation();const a=b.dataset.mk,id=b.dataset.id;
 if(a==='tab'){ui.mtab=id;renderMk();return}
 if(a==='pick'){pickModal();return}
 if(a==='sell'){SF=null;sellModal(+id);return}
 if(a==='ft'){if(SF){SF.tipo=id;const P=$q('#mkP');if(P)SF.precio=Math.round(+P.value||SF.precio)}sellModal(SF.uid);return}
 if(a==='publish'){publish(+id,b);return}
 if(a==='offer'){offerModal(+id);return}
 if(a==='osend'){sendOffer(+id,b);return}
 if(!ON())return;
 if(a==='buy'){const m=[...MK.amigos,...MK.subastas].find(x=>String(x.id)===id);if(!m)return;const pr=curPrice(m);if(S.coins<pr){toast('No te alcanzan las monedas');return}b.disabled=true;
  try{const r=await rpc('comprar',{p_id:m.id,p_max:pr,p_nombre:S.name});if(!r||!r.ok)throw new Error(r&&r.error||'No se pudo comprar');
   S.coins-=r.precio;const p=addPetTo(S,r.animal);save();try{hud()}catch(_){}toast(`¡Compraste ${anName(r.animal)} por ${fmt(r.precio)} ${ci(12)}! Está en tus guardados.`);loadMk()}
  catch(x){toast(esc(x.message||'No se pudo comprar'));loadMk()}return}
 if(a==='cancel'){b.disabled=true;try{const r=await rpc('cancelar_venta',{p_id:+id});if(!r||!r.ok)throw new Error(r&&r.error||'No se pudo');addPetTo(S,r.animal);save();toast(`${anName(r.animal)} volvió a tus guardados`);loadMk()}catch(x){toast(esc(x.message||'No se pudo'));b.disabled=false}return}
 if(a==='oacc'||a==='orej'){const o=MK.ofRec.find(x=>String(x.id)===id);if(!o)return;const acc=a==='oacc',p=S.pets.find(q=>q.uid===o.pet_uid&&q.id===o.animal.id);
  if(acc&&!p){toast('Ya no tenés ese animal: la oferta se rechaza');}
  b.disabled=true;try{const r=await rpc('responder_oferta',{p_id:o.id,p_acepta:acc&&!!p});if(!r||!r.ok)throw new Error(r&&r.error||'No se pudo');
   if(acc&&p){removePet(p.uid);S.coins+=r.precio;save();try{hud();renderCorral()}catch(_){}toast(`Vendiste ${anName(o.animal)} por ${fmt(r.precio)} ${ci(12)}`)}else toast('Oferta rechazada');loadMk()}
  catch(x){toast(esc(x.message||'No se pudo'));loadMk()}return}
 if(a==='ocancel'){b.disabled=true;try{const r=await rpc('cancelar_oferta',{p_id:+id});if(!r||!r.ok)throw new Error(r&&r.error||'No se pudo');await claim();loadMk()}catch(x){toast(esc(x.message||'No se pudo'));b.disabled=false}return}
},true);

/* ---------- enganches con el resto del juego ---------- */
try{const _rs=renderShop;renderShop=function(){if(ui.stab==='mercado'){renderMk();if(loaded&&!busy&&Date.now()-(renderShop._t||0)>30000){renderShop._t=Date.now();claim().then(loadMk)}return}
 const r=_rs.apply(this,arguments);const t=$q('#view-tienda .btabs');if(t&&!t.querySelector('[data-id="mercado"]'))t.insertAdjacentHTML('beforeend',`<button data-a="stab" data-id="mercado">Mercado</button>`);return r}}catch(e){console.warn('mercado shop',e)}
/* botón Vender en la ficha de un animal guardado y en el detalle del corral; botón Ofertar al visitar */
try{const _sp=showPet;showPet=function(uid){const r=_sp.apply(this,arguments);try{if(ON()&&!(window.AMIGOS_VISITING&&AMIGOS_VISITING())){const row=document.querySelector('#mbox .reveal .row:last-child');row&&row.insertAdjacentHTML('beforeend',`<button data-mk="sell" data-id="${uid}">💰 Vender</button>`)}}catch(_){}return r}}catch(e){}
try{const _ri=renderInspector;renderInspector=function(){const r=_ri.apply(this,arguments);try{if(!ON()||ui.sel==null)return r;const el=$q('#inspector .insp>div');if(!el||el.querySelector('[data-mk]'))return r;
 const vis=window.AMIGOS_VISITING&&AMIGOS_VISITING(),c=S.corral.find(q=>q.uid===ui.sel);if(!c)return r;
 const btn=vis?`<button class="grn" data-mk="offer" data-id="${c.uid}">💰 Hacer una oferta</button>`:`<button data-mk="sell" data-id="${c.uid}">💰 Vender</button>`;
 if(vis){const t=el.querySelector('.row');(t||el).insertAdjacentHTML(t?'afterend':'afterbegin',`<div class="mkofr" style="margin:6px 0">${btn}</div>`);return r}const rows=el.querySelectorAll('.row');const last=rows[rows.length-1];if(last&&last.querySelector('button'))last.insertAdjacentHTML('beforeend',btn);else el.insertAdjacentHTML('beforeend',`<div class="row" style="margin-top:6px">${btn}</div>`)}catch(_){}return r}}catch(e){}

window.MERCADO_INIT=function(){if(!ON())return;claim().then(loadMk);setInterval(()=>{if(document.visibilityState==='visible'){claim().then(loadMk)}},120000)};
if(ON())setTimeout(window.MERCADO_INIT,1500);
})();
