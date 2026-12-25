/* ===== Pocket Fauna · Amigos (solo en la app, con cuenta): código, tarjeta, visitar y dejar nota ===== */
(function(){
const $q=s=>document.querySelector(s);
const st=document.createElement('style');st.textContent=`
#view-amigos .amcode{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:4px 0 10px;padding:10px;border-radius:10px;background:#2a1a0e88;border:2px solid #1b120b}
#view-amigos .amcode b.c{font:800 20px/1 ui-monospace,Menlo,Consolas,monospace;letter-spacing:2px;color:#ffd257;background:#1b120b;padding:6px 10px;border-radius:8px}
#view-amigos .amadd{display:flex;gap:6px;margin:0 0 12px}
#view-amigos .amadd input{flex:1;min-width:0;text-transform:uppercase;letter-spacing:1px}
#view-amigos .amgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}
#view-amigos .amf{border:2px solid #1b120b;border-radius:12px;padding:7px;background:#2a1a0e88;box-shadow:inset 0 0 0 2px #6b4a2c55}
#view-amigos .amf img.card{width:100%;aspect-ratio:200/125;display:block;border-radius:8px;image-rendering:pixelated;border:2px solid #1b120b;background:#1b120b}
#view-amigos .amf .nm{font-weight:800;font-size:15px;margin:6px 2px 6px;display:flex;align-items:center;gap:6px}
#view-amigos .amf .nm small{font-weight:500;color:var(--muted);font-size:11px;margin-left:auto}
#view-amigos .amf .rw{display:flex;gap:6px}
#view-amigos .amf .rw button{flex:1;min-height:34px}
#view-amigos .amf .rw button.q{flex:0 0 auto;padding:4px 9px;opacity:.75}
#view-amigos .amnotes{display:flex;flex-direction:column;gap:6px;margin:0 0 12px}
#view-amigos .amn{display:flex;gap:8px;align-items:flex-start;padding:8px 10px;border-radius:10px;background:#3a2a0e99;border:2px solid #1b120b}
#view-amigos .amn.new{border-color:#ffd257;box-shadow:0 0 0 1px #ffd25755}
#view-amigos .amn div{flex:1;min-width:0;font-size:13px;line-height:1.35;word-wrap:break-word}
#view-amigos .amn div small{display:block;color:var(--muted);font-size:11px;margin-top:2px}
#view-amigos .amn button{flex:none;min-height:0;padding:2px 8px;font-size:12px}
#view-amigos .amempty{padding:14px;text-align:center;color:var(--muted);font-size:13px;border:2px dashed #6b4a2c;border-radius:10px}
nav#tabs button[data-tab="amigos"]{position:relative}
nav#tabs button[data-tab="amigos"] .ambadge{position:absolute;top:2px;right:8px;min-width:16px;height:16px;padding:0 4px;border-radius:8px;background:#e8403a;color:#fff;font:800 10px/16px system-ui;text-align:center}
#visitBar{display:none}
body.visit #visitBar{display:flex;position:fixed;left:0;right:0;top:0;padding:calc(6px + env(safe-area-inset-top)) 8px 6px 12px;z-index:95;gap:6px;align-items:center;background:linear-gradient(#4e3119,#2b1a0d);border-bottom:3px solid #a8743e;box-shadow:0 6px 18px #000a}
body.visit #visitBar span{flex:1;min-width:0;font-weight:800;color:#ffd257;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
body.visit #visitBar button{flex:none}
body.visit header.box3{visibility:hidden}
body.visit #visitBar button{min-height:32px;padding:4px 10px;font-size:12.5px}
body.visit #view-corral>.cbar,body.visit #corralLists,body.visit #modeBox,body.visit header .coins,body.visit #dailyBtn,body.visit #inspector .row button,body.visit #inspector button[data-a]:not([data-a="desel"]),body.visit #mBuild,body.visit .uxset{display:none!important}
body.visit #inspector .uxfix,body.visit #inspector .uxok{display:none!important}
body.visit #view-corral{margin-top:-6px}
#visitList{display:none}
body.visit #visitList{order:99}
@media (min-width:1000px){body.visit #view-corral{margin-top:30px!important}}
body.visit #visitList{display:block;margin:10px 0 0;padding:10px;border-radius:12px;background:linear-gradient(#4a2f1b,#3a2414);box-shadow:0 0 0 2px #1b120b,inset 0 0 0 2px #6b4a2c}
#visitList h3{margin:0 0 8px;font-size:14px;color:#ffd257;display:flex;gap:6px;align-items:baseline}#visitList h3 small{color:#e8d2b0;font-weight:600;font-size:12px}
#visitList .vlg{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:6px}
#visitList .vla{position:relative;background:#2a1a0e;border-radius:9px;padding:4px 3px 6px;text-align:center;box-shadow:inset 0 0 0 1px #6b4a2c;cursor:pointer}
#visitList .vla img{width:100%;max-width:64px;aspect-ratio:1;object-fit:contain;image-rendering:pixelated;display:block;margin:0 auto}
#visitList .vla .n{font-size:11px;line-height:1.15;color:#f3e3c8;font-weight:700}#visitList .vla .s{font-size:10px;color:#d8b98a}
#visitList .vla .x{position:absolute;top:3px;right:4px;font-size:11px;font-weight:800;color:#ffd257}
#visitList .vla .rb{height:3px;border-radius:2px;margin:3px 6px 0}
#visitList .vle{font-size:12.5px;color:#e8d2b0}
@media (min-width:1280px){body.visit #view-corral>#visitList{grid-column:2;grid-row:2;align-self:stretch;max-height:var(--cvh,760px);overflow-y:auto;margin:0}}
`;document.head.appendChild(st);

let ME=null,CODE=null,FR=[],NOTES=[],CARDS={},busy=false,loaded=false,err='';
const tAgo=d=>{const s=(Date.now()-new Date(d).getTime())/1000;if(s<60)return'recién';if(s<3600)return'hace '+Math.floor(s/60)+' min';if(s<86400)return'hace '+Math.floor(s/3600)+' h';return'hace '+Math.floor(s/86400)+' d'};
const nameOf=f=>(f.data&&f.data.name)||f.nombre||'Amigo';

/* partida ajena pasada por el mismo arreglo que la propia al cargar */
function normalize(data){const key=typeof SAVE_KEY!=='undefined'?SAVE_KEY:null,ls=localStorage,orig=ls.getItem;const json=JSON.stringify(data);
 const mine=S;let out=null;try{ls.getItem=function(k){return k===key?json:orig.call(ls,k)};load();out=S}finally{ls.getItem=orig;S=mine}
 out.tut=9;out.created=1;return out}
function cardOf(f){if(CARDS[f.user_id])return CARDS[f.user_id];let url='';const mine=S,myA=AVC;
 try{S=normalize(f.data);refreshAvatar();const W=typeof CARD_W!=='undefined'?CARD_W:200,H=typeof CARD_H!=='undefined'?CARD_H:125,c=document.createElement('canvas');c.width=W;c.height=H;drawCardFrame(c.getContext('2d'),1.3);url=c.toDataURL()}
 catch(e){console.warn('amigos tarjeta',e)}finally{S=mine;AVC=myA;try{$('#avMini').src=AVC.url}catch(_){}}
 return CARDS[f.user_id]=url}

async function loadAll(){if(!window.SB||busy)return;busy=true;err='';
 try{if(!ME){const{data}=await SB.auth.getSession();ME=data&&data.session&&data.session.user.id}
  const c=await SB.rpc('mi_codigo');if(c.error)throw c.error;CODE=c.data;
  const a=await SB.from('amigos').select('a,b');if(a.error)throw a.error;
  const ids=[...new Set((a.data||[]).map(r=>r.a===ME?r.b:r.a))];
  if(ids.length){const p=await SB.from('partidas').select('user_id,nombre,data,updated_at').in('user_id',ids);if(p.error)throw p.error;FR=(p.data||[]).sort((x,y)=>nameOf(x).localeCompare(nameOf(y)))}else FR=[];
  const n=await SB.from('notas').select('id,de,texto,leida,creada').eq('para',ME).order('creada',{ascending:false}).limit(30);if(n.error)throw n.error;NOTES=n.data||[];
  loaded=true}catch(e){console.warn('amigos',e);err=(e&&e.message)||'error'}
 busy=false;badge();if(ui.tab==='amigos')render()}

function render(){const V=$q('#view-amigos');if(!V)return;
 if(!loaded){V.innerHTML=`<h2>Amigos</h2><div class="amempty">${err?'No se pudo conectar con tus amigos. Revisá la conexión y volvé a entrar.':'Cargando…'}</div>`;if(!busy&&!err)loadAll();return}
 const byId={};FR.forEach(f=>byId[f.user_id]=f);
 const notes=NOTES.length?`<h3>NOTAS QUE TE DEJARON</h3><div class="amnotes">${NOTES.map(n=>`<div class="amn ${n.leida?'':'new'}"><div><b>${esc(byId[n.de]?nameOf(byId[n.de]):'Alguien')}:</b> ${esc(n.texto)}<small>${tAgo(n.creada)}</small></div><button data-am="delnote" data-id="${n.id}" title="Borrar">✕</button></div>`).join('')}</div>`:'';
 V.innerHTML=`<h2>Amigos</h2>
  <div class="amcode"><span class="small">Tu código:</span><b class="c">${esc(CODE||'…')}</b><button class="small" data-am="copy">Copiar</button>${navigator.share?'<button class="small" data-am="share">Compartir</button>':''}</div>
  <div class="amadd"><input id="amIn" maxlength="10" placeholder="Código de tu amigo" autocomplete="off"><button class="grn" data-am="add">Agregar</button></div>
  ${notes}
  <h3>TUS AMIGOS${FR.length?` · ${FR.length}`:''}</h3>
  ${FR.length?`<div class="amgrid">${FR.map(f=>`<div class="amf"><img class="card" src="${cardOf(f)}" alt=""><div class="nm">${esc(nameOf(f))}</div><div class="rw"><button class="pri" data-am="visit" data-id="${f.user_id}">🏡 Visitar</button><button data-am="note" data-id="${f.user_id}">✉ Nota</button><button class="q" data-am="del" data-id="${f.user_id}" title="Quitar de amigos">✕</button></div></div>`).join('')}</div>`
   :'<div class="amempty">Todavía no tenés amigos. Pasale tu código a alguien o escribí el suyo arriba.</div>'}
  <p class="small muted" style="margin-top:10px">El día y la noche, los códigos de regalo y borrar partida están en <button class="small" data-uxs="open">⚙ Ajustes</button></p>`;
 if(NOTES.some(n=>!n.leida))setTimeout(markRead,2500)}

async function markRead(){const ids=NOTES.filter(n=>!n.leida).map(n=>n.id);if(!ids.length)return;try{await SB.from('notas').update({leida:true}).in('id',ids);NOTES.forEach(n=>n.leida=true);badge()}catch(_){}}
function badge(){const b=$q('nav#tabs button[data-tab="amigos"]');if(!b)return;const n=NOTES.filter(x=>!x.leida).length;let s=b.querySelector('.ambadge');if(!n){s&&s.remove();return}if(!s){s=document.createElement('span');s.className='ambadge';b.appendChild(s)}s.textContent=n}

function noteModal(id){const f=FR.find(x=>x.user_id===id);if(!f)return;
 openModal(`<div class="reveal"><h2>Nota para ${esc(nameOf(f))}</h2><p class="small muted">La va a ver en su pantalla de Amigos.</p><textarea id="amNote" maxlength="200" rows="4" style="width:100%;box-sizing:border-box;font:inherit;padding:8px;border-radius:8px" placeholder="¡Qué lindo tu corral!"></textarea><div class="small muted" id="amCnt" style="text-align:right">0/200</div><div class="row" style="justify-content:center;margin-top:6px"><button class="grn" data-am="send" data-id="${id}">Enviar</button></div></div>`);
 setTimeout(()=>{const t=$q('#amNote');if(t){t.focus();t.addEventListener('input',()=>{const c=$q('#amCnt');if(c)c.textContent=t.value.length+'/200'})}},50)}

/* ===== visitar: la partida del amigo se ve en tu corral, sin guardar nada ===== */
let MINE=null,VIS=null;
try{const _sv=save;save=function(){if(VIS)return;return _sv.apply(this,arguments)}}catch(e){}
const bar=document.createElement('div');bar.id='visitBar';document.body.appendChild(bar);
/* al costado (o abajo en el celu): los animales del corral del amigo */
const vlist=document.createElement('div');vlist.id='visitList';
function placeList(){try{const cl=document.getElementById('corralLists');if(cl&&vlist.parentNode!==cl.parentNode)cl.parentNode.insertBefore(vlist,cl.nextSibling)}catch(_){}}
function renderVisitList(){if(!VIS){vlist.innerHTML='';return}placeList();const g={};let n=0;
  (S.corral||[]).forEach(c=>{const A=typeof AMAP!=='undefined'&&AMAP[c.id];if(!A)return;const p=(S.pets||[]).find(q=>q.uid===c.uid)||{id:c.id};const k=c.id+'|'+(p.c??'')+'|'+(p.fx??'');
    (g[k]=g[k]||{p:{id:c.id,c:p.c,fx:p.fx},A,n:0,uid:c.uid}).n++;n++});
  const L=Object.values(g).sort((a,b)=>((b.A.tier||0)-(a.A.tier||0))||a.A.n.localeCompare(b.A.n));
  const th=x=>{try{return petThumb(x.p)}catch(_){return''}},vn=x=>{try{return (x.p.c!=null||x.p.fx!=null)&&typeof varName==='function'?varName(x.A,x.p):''}catch(_){return''}},rc=x=>{try{return RAR[x.A.tier]?RAR[x.A.tier].c:'#888'}catch(_){return'#888'}};
  vlist.innerHTML=`<h3>🐾 Animales de ${esc(VIS.name)} <small>${n} en el corral · ${L.length} ${L.length===1?'especie':'especies'}</small></h3>`+
    (L.length?`<div class="vlg">${L.map(x=>`<div class="vla" data-vu="${x.uid}" title="${esc(x.A.n)}">${x.n>1?`<span class="x">×${x.n}</span>`:''}<img src="${th(x)}" alt=""><div class="n">${esc(x.A.n)}</div>${vn(x)?`<div class="s">${esc(vn(x))}</div>`:''}<div class="rb" style="background:${rc(x)}"></div></div>`).join('')}</div>`:`<div class="vle">Todavía no tiene animales en el corral.</div>`)}
/* tocar uno en la lista lo elige en el corral (para ver su ficha y hacer una oferta) */
vlist.addEventListener('click',e=>{const t=e.target.closest('[data-vu]');if(!t||!VIS)return;const uid=+t.dataset.vu;try{ui.sel=uid;hud()}catch(_){}});
/* la pantalla del corral se acomoda al tamaño del corral del amigo (y al volver, al tuyo) */
function fitNow(){const go=()=>{try{fitCanvas()}catch(_){}try{window.dispatchEvent(new Event('resize'))}catch(_){}};requestAnimationFrame(()=>{go();setTimeout(go,120);setTimeout(go,500)})}
function reinit(){ents=[];ui.mode='ver';ui.sel=null;ui.placing=null;ui.tool=null;try{resizeWorld()}catch(_){}try{computeRegions()}catch(_){}try{syncEnts()}catch(_){}try{refreshAvatar()}catch(_){}try{hud()}catch(_){}}
function visit(id){const f=FR.find(x=>x.user_id===id);if(!f)return;if(!VIS){try{save()}catch(_){}MINE=S}
 VIS={id,name:nameOf(f)};S=normalize(f.data);document.body.classList.add('visit');try{UXFULL&&UXFULL(false)}catch(_){}
 bar.innerHTML=`<span>🏡 Corral de ${esc(VIS.name)}</span><button class="small" data-am="note" data-id="${id}">✉ Nota</button><button class="small grn" data-am="back">← Volver</button>`;
 setTab('corral');reinit();renderVisitList();fitNow();scrollTo(0,0)}
function back(){if(!VIS)return;S=MINE;MINE=null;VIS=null;document.body.classList.remove('visit');reinit();renderVisitList();setTab('amigos');fitNow()}
window.AMIGOS_TEST=(d,n)=>{if(!window.__PF_TEST)return;FR=[{user_id:'__t',nombre:n,data:d}];visit('__t')};window.AMIGOS_BACK=()=>{if(window.__PF_TEST)back()};window.AMIGOS_VISITING=()=>!!VIS;window.AMIGOS_VIS=()=>VIS;window.AMIGOS_MINE=()=>MINE;window.AMIGOS_FRIENDS=()=>FR;
/* durante la visita no se puede ir a otras pestañas: primero se vuelve al corral propio */
document.addEventListener('click',e=>{if(!VIS)return;const t=e.target.closest('[data-tab]');if(t&&t.dataset.tab!=='corral'){e.stopPropagation();e.preventDefault();const to=t.dataset.tab;back();if(to!=='amigos')setTab(to)}},true);

document.addEventListener('click',async e=>{const b=e.target.closest('[data-am]');if(!b)return;e.stopPropagation();const a=b.dataset.am,id=b.dataset.id;
 if(a==='copy'){try{await navigator.clipboard.writeText(CODE);toast('Código copiado')}catch(_){toast('Tu código: '+CODE)}}
 else if(a==='share'){try{await navigator.share({title:'Pocket Fauna',text:`¡Agregame en Pocket Fauna! Mi código de amigo es ${CODE}`})}catch(_){}}
 else if(a==='add'){const i=$q('#amIn'),c=(i&&i.value||'').trim().toUpperCase();if(!c){toast('Escribí el código de tu amigo');return}b.disabled=true;
  try{const r=await SB.rpc('agregar_amigo',{cod:c});if(r.error)throw r.error;const d=r.data||{};if(d.ok){toast(`¡Ahora sos amigo de ${esc(d.nombre||'tu amigo')}!`);CARDS={};await loadAll()}else toast(esc(d.error||'No se pudo agregar'))}catch(_){toast('No se pudo agregar. Probá de nuevo.')}b.disabled=false}
 else if(a==='del'){if(!b.dataset.ok){b.dataset.ok=1;b.textContent='¿Quitar?';setTimeout(()=>{b.dataset.ok='';b.textContent='✕'},3000);return}
  try{await SB.from('amigos').delete().or(`and(a.eq.${ME},b.eq.${id}),and(a.eq.${id},b.eq.${ME})`);FR=FR.filter(f=>f.user_id!==id);render()}catch(_){toast('No se pudo quitar')}}
 else if(a==='visit')visit(id);
 else if(a==='back')back();
 else if(a==='note')noteModal(id);
 else if(a==='send'){const t=$q('#amNote'),x=(t&&t.value||'').trim();if(!x){toast('Escribí algo');return}b.disabled=true;
  try{const r=await SB.from('notas').insert({de:ME,para:id,texto:x.slice(0,200)});if(r.error)throw r.error;closeModal();toast('¡Nota enviada!')}catch(_){toast('No se pudo enviar. Probá de nuevo.');b.disabled=false}}
 else if(a==='delnote'){try{await SB.from('notas').delete().eq('id',+id);NOTES=NOTES.filter(n=>n.id!==+id);render()}catch(_){}}
},true);

window.AMIGOS_INIT=function(){if(!window.SB)return;
 try{renderFriends=function(){render();if(loaded&&!busy&&Date.now()-(render._t||0)>60000){render._t=Date.now();loadAll()}}}catch(e){}
 render._t=Date.now();loadAll();setInterval(()=>{if(!VIS&&document.visibilityState==='visible')loadAll()},180000)};
if(window.SB)setTimeout(window.AMIGOS_INIT,0);
})();
