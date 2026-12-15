/* ===== Pocket Fauna: diseño para compu (pantallas anchas) ===== */
(function(){try{const css=`@media (min-width:1000px){
 #app{max-width:none!important;width:min(1720px,98vw)!important;margin:0 auto!important;display:grid!important;grid-template-columns:236px minmax(0,1fr);grid-auto-rows:min-content;column-gap:14px;align-items:start;padding-top:8px!important}
 #app>header{grid-column:1;grid-row:1;display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:8px!important;height:auto!important;padding:22px 12px 12px!important;margin:6px 0 10px!important}
 #app>header .brand{flex-direction:row!important;display:flex!important;align-items:center;gap:8px;justify-content:center}
 #app>header .brand i{width:54px!important;height:54px!important}
 #app>header .avmini{align-self:center;width:64px!important;height:64px!important}
 #app>header .who{width:auto!important;text-align:center;min-width:0}
 #app>header .who *{max-width:100%}
 #app>header #dailyBtn,#app>header .coins{width:100%!important;justify-content:center;margin:0!important}
 #app>header .hbtn{position:absolute;top:8px;right:8px}
 #app>header{position:relative}
 #app>nav#tabs{grid-column:1;grid-row:2;display:flex!important;flex-direction:column!important;gap:8px!important;margin:0!important;height:auto!important}
 #app>nav#tabs>*{width:100%!important;min-height:46px;margin:0!important;justify-content:flex-start!important;padding-left:16px!important}
 #app>section{grid-column:2;grid-row:1 / span 40;margin:0!important;min-width:0}
 #view-corral .cbar{flex-wrap:nowrap!important}
 #view-corral.box3{background:none!important;border:0!important;box-shadow:none!important;padding:0!important}
 #view-corral.box3::before,#view-corral.box3::after{display:none!important}
 #view-corral .cbar{margin:0 0 12px!important}
 #app #view-corral #cvWrap{width:max-content!important;max-width:100%;margin:0 auto 14px!important;padding:0!important;border:12px solid #3a2414!important;border-radius:14px!important;background:linear-gradient(#4a2f1b,#3a2414)!important;box-shadow:0 0 0 2px #1b120b,inset 0 0 0 2px #6b4a2c,0 10px 30px #0009!important}
 #cv{border-radius:6px;box-shadow:0 0 0 3px #1b120b}
 #cvWrap .zbar{right:8px!important;top:8px!important}
 #cvWrap #wxChip{left:10px!important;top:10px!important}
}`;const st=document.createElement('style');st.id='pfdesk';st.textContent=css;document.head.appendChild(st);
const fit=()=>{try{fitCanvas()}catch(e){}};setTimeout(fit,50);setTimeout(fit,600);setTimeout(fit,2000);
try{const _st=setTab;setTab=function(){const r=_st.apply(this,arguments);setTimeout(fit,30);return r}}catch(e){}
}catch(e){console.warn('desk',e)}})();
