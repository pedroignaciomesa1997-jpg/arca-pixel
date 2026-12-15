/* ===== Terreno de afuera del corral según el clima de la semana ===== */
(function(){try{
const _tb=window.TERBG;if(typeof _tb!=='function')return;
const cur=()=>{try{return window.__forceWx||(window.wxVis?wxVis():(window.wxNow?wxNow():null))}catch(e){return null}};
const L=c=>.3*c[0]+.59*c[1]+.11*c[2];
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const mul=(a,f)=>[a[0]*f,a[1]*f,a[2]*f];
const R=(x,y,s)=>rnd(x*7919+y*104729+s);
const isP=(x,y,sc,sd,th)=>vnoise(x/sc,y/sc,sd)>th;
const edge=(x,y,sc,sd,th)=>!isP(x-1,y,sc,sd,th)||!isP(x+1,y,sc,sd,th)||!isP(x,y-1,sc,sd,th)||!isP(x,y+1,sc,sd,th);
const FL=[[236,104,160],[250,214,80],[246,246,246],[168,120,236],[255,140,90],[120,190,255]];
/* cada clima recibe el color del bloque (c), su brillo relativo (t, 0 oscuro a 1 claro) y la posición */
const FX={
 sol(c,t,x,y){if(t<.12)return[104,70,42];let o=mix(c,mul([206,170,112],.62+.5*t),.62);if(R(x,y,11)<.025)o=mix(o,[255,236,170],.5);return o},
 sequia(c,t,x,y){if(Math.abs(vnoise(x/5,y/5,504)-.5)<.035||Math.abs(vnoise(x/3,y/3,505)-.5)<.018)return[82,48,28];
  let o=mul([178,116,66],.72+.42*t);if(R(x,y,12)<.022)o=[196,170,92];else if(R(x,y,13)<.04)o=mul(o,.9);return o},
 lluvia(c,t,x,y){if(isP(x,y,7,501,.66)){if(!isP(x,y-1,7,501,.66))return[58,50,44];if(edge(x,y,7,501,.66))return[70,62,54];if(!isP(x,y-2,7,501,.66))return[150,168,190];return R(x,y,14)<.06?[176,194,214]:mix([64,82,104],[82,102,126],vnoise(x/3,y/3,506))}
  let o=mul(c,.74);o=[o[0]*.94,o[1]*.98,o[2]*1.06];if(t>.75)o=mix(o,[170,180,196],.25);return o},
 tormenta(c,t,x,y){if(isP(x,y,7,501,.6)){if(!isP(x,y-1,7,501,.6))return[34,32,34];if(edge(x,y,7,501,.6))return[44,42,44];if(!isP(x,y-2,7,501,.6))return[92,108,138];return R(x,y,15)<.04?[130,150,186]:[38,50,72]}
  let o=mul(c,.58);return[o[0]*.86,o[1]*.94,o[2]*1.18]},
 nieve(c,t,x,y){const n=.72*vnoise(x/6,y/6,502)+.28*R(x,y,16);if(t>.78&&vnoise(x/6,(y-1)/6,502)>.5)return c;
  if(n<.74){if(n>.7)return[188,198,214];const s=vnoise(x/4,y/4,507);let o=s<.4?[204,216,234]:s<.7?[226,234,246]:[244,248,253];if(R(x,y,17)<.02)o=[255,255,255];return o}
  return mix(mul(c,.8),[150,160,180],.3)},
 niebla(c,t,x,y){return mix(c,[158,164,172],.5)},
 viento(c,t,x,y){let o=mix(c,[178,152,112],.38);if(((x+y*2)%13===0||(x+y*2)%13===1)&&vnoise(x/9,y/9,508)>.45)o=mix(o,[214,192,150],.45);return o},
 flor(c,t,x,y){const m=vnoise(x/8,y/8,503);if(m>.5){if(edge(x,y,8,503,.5))return mix(c,[60,88,46],.6);let o=mul([70,112,56],.8+.42*t);const r=R(x,y,18);if(r<.05){o=FL[Math.floor(R(x,y,19)*FL.length)]}else if(r<.08)o=[110,160,76];return o}
  return mix(c,[96,104,72],.2)},
 arcoiris(c,t,x,y){const m=vnoise(x/8,y/8,509);if(m>.56){if(edge(x,y,8,509,.56))return mix(c,[70,116,58],.6);let o=mul([86,148,70],.8+.4*t);if(R(x,y,20)<.03)o=[214,246,220];else if(R(x,y,21)<.015)o=FL[Math.floor(R(x,y,22)*FL.length)];return o}
  return mix(c,[120,126,104],.15)},
 luna(c,t,x,y){const n=vnoise(x/8,y/8,510);if(n>.7){if(edge(x,y,8,510,.7))return[150,144,124];if(!isP(x,y-2,8,510,.7))return[86,118,160];return R(x,y,23)<.06?[214,232,255]:[38,66,104]}
  let o=mul(c,.7);o=[o[0]+4,o[1]+8,o[2]+26];if(n>.62)o=mix(o,[120,116,104],.35);return o}
};
function apply(x,w){const f=FX[w];if(!f)return;const im=x.getImageData(0,0,CW,CH),D=im.data,BW=Math.ceil(CW/U),BH=Math.ceil(CH/U);
 for(let by=0;by<BH;by++)for(let bx=0;bx<BW;bx++){const sx=Math.min(CW-1,bx*U+(U>>1)),sy=Math.min(CH-1,by*U+(U>>1)),j=(sy*CW+sx)*4,c=[D[j],D[j+1],D[j+2]];
  const t=Math.max(0,Math.min(1,(L(c)-40)/90)),o=f(c,t,bx,by);const r=Math.max(0,Math.min(255,o[0]))|0,g=Math.max(0,Math.min(255,o[1]))|0,b=Math.max(0,Math.min(255,o[2]))|0;
  for(let v=0;v<U;v++){const Y=by*U+v;if(Y>=CH)break;for(let u=0;u<U;u++){const X=bx*U+u;if(X>=CW)break;const k=(Y*CW+X)*4;D[k]=r;D[k+1]=g;D[k+2]=b}}}
 x.putImageData(im,0,0)}
window.TERBG=function(x){if(!_tb(x))return false;const w=cur();window.__gwx=w;try{if(w)apply(x,w)}catch(e){console.warn('terwx',e)}return true};
/* si cambia el clima (o se previsualiza otro), se vuelve a dibujar el suelo */
setInterval(()=>{try{const w=cur();if(w!==window.__gwx&&typeof buildGround==='function'&&typeof S!=='undefined'&&S&&S.ter)buildGround()}catch(e){}},1500);
try{if(typeof S!=='undefined'&&S&&S.ter&&typeof CW!=='undefined'&&CW)buildGround()}catch(e){}
}catch(e){console.warn('terwx init',e)}})();
