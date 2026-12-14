/* descompresion perezosa de sprites: paleta + indices con corridas de transparente; 'd' se arma al primer uso */
(function(){const dec=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
 const un=z=>{const k=z.indexOf('|'),pal=dec(z.slice(0,k)),ix=dec(z.slice(k+1));const out=[];let j=0;const parts=[];let buf=new Uint8Array(65536),bl=0;
  const flush=()=>{let s='';for(let i=0;i<bl;i+=8192)s+=String.fromCharCode.apply(null,buf.subarray(i,Math.min(bl,i+8192)));parts.push(s);bl=0};
  const px=c=>{if(bl+4>buf.length)flush();const p=c*4;buf[bl++]=pal[p];buf[bl++]=pal[p+1];buf[bl++]=pal[p+2];buf[bl++]=pal[p+3]};
  for(let i=0;i<ix.length;i++){const c=ix[i];if(c===0){const n=ix[++i];for(let q=0;q<n;q++)px(0)}else px(c)}flush();return btoa(parts.join(''))};
 const walk=o=>{if(!o||typeof o!=='object')return;if(Array.isArray(o)){o.forEach(walk);return}
  if(typeof o.z==='string'){const z=o.z;let c=null;Object.defineProperty(o,'d',{get(){return c||(c=un(z))},configurable:true,enumerable:true})}
  for(const k in o)if(k!=='d'&&k!=='z')walk(o[k])};
 walk(window.IMGSPR)})();
