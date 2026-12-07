/* sprites desde laminas WebP (las carga boot.js antes del juego); 'd' se arma al primer uso, igual que antes */
(function(){const L=window.__SHEETS||[];
 const cut=(r)=>{const[k,x,y]=r.at,S=L[k];if(!S)return '';const w=r.w,h=r.h,u=new Uint8Array(w*h*4);
  for(let j=0;j<h;j++){const o=((y+j)*S.w+x)*4;u.set(S.d.subarray(o,o+w*4),j*w*4)}
  let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,Math.min(u.length,i+8192)));return btoa(s)};
 const walk=o=>{if(!o||typeof o!=='object')return;if(Array.isArray(o)){o.forEach(walk);return}
  if(Array.isArray(o.at)&&o.w&&o.h){const r=o;let c=null;Object.defineProperty(o,'d',{get(){return c||(c=cut(r))},configurable:true,enumerable:true})}
  for(const k in o)if(k!=='d'&&k!=='at')walk(o[k])};
 walk(window.IMGSPR)})();
