
/* ===== celular: plegar los textos explicativos largos en "Más info" ===== */
(function(){try{const MQ=matchMedia('(max-width:640px)'),OPEN=new Set();
 function fold(root){if(!MQ.matches||!root)return;const ps=[...root.querySelectorAll('p.small')].filter(p=>!p.closest('details,.item,.mbox,#rateTxt'));
  const groups=[];ps.forEach(p=>{const g=groups[groups.length-1];if(g&&g[g.length-1].nextElementSibling===p)g.push(p);else groups.push([p])});
  groups.forEach(g=>{const txt=g.map(p=>p.textContent).join(' ');if(txt.length<90)return;const key=txt.slice(0,40),d=document.createElement('details');d.className='minfo';if(OPEN.has(key))d.open=true;
   d.innerHTML='<summary>Más info</summary>';g[0].before(d);g.forEach(p=>d.appendChild(p));d.addEventListener('toggle',()=>{d.open?OPEN.add(key):OPEN.delete(key)})})}
 const T=document.getElementById('view-tienda');if(!T)return;let busy=0;
 new MutationObserver(()=>{if(busy)return;busy=1;try{fold(T)}finally{busy=0}}).observe(T,{childList:true});
}catch(e){console.warn('minfo',e)}})();

