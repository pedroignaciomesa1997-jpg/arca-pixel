/* Pocket Fauna · escala automática para pantallas grandes (4K, 1440p…)
   Agranda toda la interfaz con CSS zoom cuando la ventana es mucho más grande que el diseño base.
   innerWidth/innerHeight devuelven el tamaño "lógico" para que el resto del código calcule bien,
   y las unidades vh/vw de las hojas de estilo se compensan para que no se pasen de la pantalla. */
(()=>{
  const BW=1440,BH=880,MAX=3;
  const dW=Object.getOwnPropertyDescriptor(window,'innerWidth')||Object.getOwnPropertyDescriptor(Window.prototype,'innerWidth');
  const dH=Object.getOwnPropertyDescriptor(window,'innerHeight')||Object.getOwnPropertyDescriptor(Window.prototype,'innerHeight');
  if(!dW||!dW.get||!dH||!dH.get)return;
  const rW=()=>dW.get.call(window),rH=()=>dH.get.call(window);
  const fine=matchMedia('(pointer:fine)').matches;
  let Z=1;
  const calc=()=>{if(!fine)return 1;let z=Math.min(rW()/BW,rH()/BH);if(z<1.3)return 1;return Math.min(MAX,Math.floor(z*20)/20)};
  try{
    Object.defineProperty(window,'innerWidth',{configurable:true,get:()=>rW()/Z});
    Object.defineProperty(window,'innerHeight',{configurable:true,get:()=>rH()/Z});
  }catch(e){return}
  // vh / vw dentro de un elemento con zoom se multiplican por el zoom: los compensamos
  const RX=/(-?\d*\.?\d+)(d|s|l)?(vh|vw|vmin|vmax)\b/g;
  const fix=(v,z)=>v.replace(RX,(m,n,p,u)=>((+n)/z).toFixed(3).replace(/\.?0+$/,'')+(p||'')+u);
  const orig=new WeakMap();
  const walk=(rules,z)=>{for(const r of rules){
    if(r.cssRules&&r.cssRules.length&&!r.style)walk(r.cssRules,z);
    const st=r.style;if(!st)continue;
    let o=orig.get(r);
    if(!o){o=null;for(let i=0;i<st.length;i++){const k=st[i],v=st.getPropertyValue(k);if(/v[hw]|vmin|vmax/.test(v)&&RX.test(v)){RX.lastIndex=0;(o=o||[]).push([k,v,st.getPropertyPriority(k)])}RX.lastIndex=0}orig.set(r,o||0)}
    if(o)for(const [k,v,pr] of o)st.setProperty(k,z===1?v:fix(v,z),pr);
    if(r.cssRules&&r.cssRules.length&&r.style)walk(r.cssRules,z);
  }};
  const sheets=z=>{for(const s of document.styleSheets){try{walk(s.cssRules,z)}catch(e){}}};
  const apply=()=>{const z=calc();const ch=z!==Z;Z=z;
    document.documentElement.style.zoom=z===1?'':String(z);
    document.documentElement.classList.toggle('uiz',z>1);
    window.UIZ=z;sheets(z);
    if(ch)dispatchEvent(new Event('resize'))};
  window.UIZ=1;
  {const st=document.createElement('style');st.textContent='body{min-height:100vh}';document.head.appendChild(st)}
  let q=0;const later=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;sheets(Z)})};
  new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeName==='STYLE'||n.nodeName==='LINK'){later();return}}).observe(document.documentElement,{childList:true,subtree:true});
  let rz=0;window.addEventListener('resize',e=>{if(!e.isTrusted)return;clearTimeout(rz);rz=setTimeout(()=>{if(calc()!==Z)apply()},120)});
  apply();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>sheets(Z));
  window.addEventListener('load',()=>sheets(Z));
})();
