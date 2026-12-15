/* ===== Pocket Fauna: diseño para compu (pantallas anchas) ===== */
(function(){try{const css=`@media (min-width:1000px){
 :root{--dg:12px;--dr:12px}
 #app{max-width:none!important;width:min(1760px,calc(100vw - 24px))!important;margin:0 auto!important;display:grid!important;grid-template-columns:232px minmax(0,1fr);grid-auto-rows:min-content;column-gap:var(--dg);align-items:start;padding:12px 0 0!important}
 #app>header{grid-column:1;grid-row:1;position:relative;display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:8px!important;height:auto!important;padding:22px 12px 12px!important;margin:0 0 var(--dg)!important;border-radius:var(--dr)!important}
 #app>header .brand{flex-direction:row!important;display:flex!important;align-items:center;gap:8px;justify-content:center}
 #app>header .brand i{width:54px!important;height:54px!important}
 #app>header .avmini{align-self:center;width:64px!important;height:64px!important}
 #app>header .who{width:auto!important;text-align:center;min-width:0}
 #app>header .who *{max-width:100%}
 #app>header #dailyBtn,#app>header .coins{width:100%!important;justify-content:center;margin:0!important}
 #app>header .hbtn{position:absolute;top:8px;right:8px}
 #app>nav#tabs{grid-column:1;grid-row:2;display:flex!important;flex-direction:column!important;gap:8px!important;margin:0!important;height:auto!important;padding:10px!important;border-radius:var(--dr)!important;background:linear-gradient(#4a2f1b,#3a2414)!important;box-shadow:0 0 0 2px #1b120b,inset 0 0 0 2px #6b4a2c,0 10px 24px #0007!important}
 #app>nav#tabs>*{width:100%!important;min-height:44px;margin:0!important;justify-content:flex-start!important;padding-left:14px!important}
 #app>section{grid-column:2;grid-row:1 / span 40;margin:0!important;min-width:0}
 /* corral: barra arriba, mapa al centro, listas a la derecha */
 #view-corral.box3{background:none!important;border:0!important;box-shadow:none!important;padding:0!important}
 #view-corral.box3::before,#view-corral.box3::after{display:none!important}
 #view-corral .cbar{flex-wrap:nowrap!important;margin:0 0 var(--dg)!important;border-radius:var(--dr)!important;min-height:58px;align-items:center}
 #app #view-corral #cvWrap{width:max-content!important;max-width:100%;margin:0 auto var(--dg)!important;padding:0!important;border:12px solid #3a2414!important;border-radius:14px!important;background:#3a2414!important;box-shadow:0 0 0 2px #1b120b,inset 0 0 0 2px #6b4a2c,0 10px 30px #0009!important}
 #cv{border-radius:4px}
 #cvWrap .zbar{right:8px!important;top:8px!important}
 #cvWrap #wxChip{left:10px!important;top:10px!important}
}
@media (min-width:1280px){
 #view-corral:not([style*="none"]){display:grid!important;grid-template-columns:minmax(0,1fr) 300px;column-gap:var(--dg);align-items:start}
 #view-corral>.cbar{grid-column:1 / -1;grid-row:1}
 #app #view-corral #cvWrap{grid-column:1;grid-row:2;margin:0 auto!important;justify-self:center}
 #view-corral>#corralLists{grid-column:2;grid-row:2;align-self:stretch;max-height:var(--cvh,760px);overflow-y:auto;overflow-x:hidden;padding:10px;border-radius:var(--dr);background:linear-gradient(#4a2f1b,#3a2414);box-shadow:0 0 0 2px #1b120b,inset 0 0 0 2px #6b4a2c,0 10px 24px #0007;scrollbar-width:thin;scrollbar-color:#8a603c #2a1a0e}
 #view-corral>#corralLists>*{grid-column:auto!important}
 #corralLists .ddwrap{display:flex!important;flex-direction:column!important;gap:10px!important;margin:0!important}
 #corralLists .ddwrap>*{width:auto!important;margin:0!important}
 #corralLists details.dd{margin:0!important}
 #corralLists details.dd>summary{display:flex!important;flex-wrap:wrap!important;align-items:baseline;gap:2px 8px}
 #corralLists .ddv{width:100%;text-align:left!important;font-size:12px!important}
 #corralLists .mtg{grid-template-columns:repeat(auto-fill,minmax(64px,1fr))!important}
}`;const st=document.createElement('style');st.id='pfdesk';st.textContent=css;document.head.appendChild(st);
const sync=()=>{try{window.DESK_RW=innerWidth>=1280?312:0;fitCanvas()}catch(e){}try{const w=document.getElementById('cvWrap');if(w)document.documentElement.style.setProperty('--cvh',w.offsetHeight+'px')}catch(e){}};
window.DESK_RW=innerWidth>=1280?312:0;addEventListener('resize',()=>setTimeout(sync,30));setTimeout(sync,50);setTimeout(sync,600);setTimeout(sync,2000);
try{const _fc=fitCanvas;fitCanvas=function(){const r=_fc.apply(this,arguments);try{const w=document.getElementById('cvWrap');if(w)document.documentElement.style.setProperty('--cvh',w.offsetHeight+'px')}catch(e){}return r}}catch(e){}
try{const _st=setTab;setTab=function(){const r=_st.apply(this,arguments);setTimeout(sync,30);return r}}catch(e){}
}catch(e){console.warn('desk',e)}})();
