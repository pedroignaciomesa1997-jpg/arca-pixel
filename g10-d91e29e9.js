/* fondo fuera del corral: terreno pedregoso sin explorar (tierra gris, grietas, piedras, rocas y matas secas) */
(function(){const P=[[66,60,52],[74,67,57],[83,75,63],[92,83,69]];
window.TERBG=function(x){try{const BW=Math.ceil(CW/U),BH=Math.ceil(CH/U),C=new Float32Array(BW*BH*3);
 const set=(bx,by,c)=>{if(bx<0||by<0||bx>=BW||by>=BH)return;const k=(by*BW+bx)*3;C[k]=c[0];C[k+1]=c[1];C[k+2]=c[2]};
 const getc=(bx,by)=>{const k=(by*BW+bx)*3;return[C[k],C[k+1],C[k+2]]};
 for(let by=0;by<BH;by++)for(let bx=0;bx<BW;bx++){const n=.55*vnoise(bx/9,by/9,411)+.3*vnoise(bx/3.4,by/3.4,412)+.15*rnd(bx*7919+by*104729+5);
  let c=P[n<.4?0:n<.53?1:n<.68?2:3];const cr=Math.abs(vnoise(bx/8,by/8,413)-.5)<.022||Math.abs(vnoise(bx/5,by/5,415)-.5)<.012;
  if(cr)c=[47,42,37];else if(rnd(bx*31+by*57+3)<.05)c=[c[0]*.86,c[1]*.86,c[2]*.86];else if(rnd(bx*13+by*71+9)<.03)c=[c[0]*1.12,c[1]*1.1,c[2]*1.06];
  const f=.84+.2*vnoise(bx/38,by/38,414);set(bx,by,[c[0]*f,c[1]*f,c[2]*f*.98])}
 /* piedras chicas, rocas grandes y matas secas */
 for(let cy=0;cy<BH;cy+=5)for(let cxx=0;cxx<BW;cxx+=5){const r=rnd(cxx*7349+cy*1931+17),px=cxx+Math.floor(rnd(cxx*3+cy*11)*4),py=cy+Math.floor(rnd(cxx*5+cy*7)*4);
  if(r<.05){/* roca grande redondeada */const rw=2+Math.floor(rnd(px*9+py)*3),rh=1+Math.floor(rnd(px+py*9)*2);
   for(let v=-rh-1;v<=rh+1;v++)for(let u=-rw-1;u<=rw+1;u++){const d=(u*u)/((rw+.6)*(rw+.6))+(v*v)/((rh+.6)*(rh+.6));if(d>1)continue;
    let c=v<=-rh+0?[150,143,128]:v>=rh?[84,78,69]:[118,111,99];if(u<=-rw+0&&v<rh)c=[136,129,116];if(d>.72)c=[64,58,51];if(rnd(px*u+py*v+u*7)<.12)c=[c[0]*.9,c[1]*.9,c[2]*.9];set(px+u,py+v,c)}
   for(let u=-rw;u<=rw+1;u++){const b=getc(Math.min(BW-1,Math.max(0,px+u)),Math.min(BH-1,py+rh+2));set(px+u,py+rh+2,[b[0]*.68,b[1]*.68,b[2]*.68])}}
  else if(r<.33){/* piedrita */const big=rnd(px*17+py*3)<.4,c=rnd(px+py*13)<.5?[128,121,108]:[110,104,93];set(px,py,c);if(big){set(px+1,py,[c[0]*.9,c[1]*.9,c[2]*.9]);set(px,py-1,[c[0]*1.15,c[1]*1.15,c[2]*1.12])}
   const b=getc(px,Math.min(BH-1,py+1));set(px,py+1,[b[0]*.7,b[1]*.7,b[2]*.7])}
  else if(r>.94){/* mata seca */const c1=[112,104,62],c2=[134,124,74];set(px,py,c1);set(px-1,py,c2);set(px+1,py-1,c1);set(px,py-1,c2)}}
 const im=x.createImageData(CW,CH),D=im.data;
 for(let by=0;by<BH;by++)for(let bx=0;bx<BW;bx++){const k=(by*BW+bx)*3,r=C[k],g=C[k+1],b=C[k+2];
  for(let v=0;v<U;v++){const Y=by*U+v;if(Y>=CH)break;for(let u=0;u<U;u++){const X=bx*U+u;if(X>=CW)break;const j=(Y*CW+X)*4;D[j]=r;D[j+1]=g;D[j+2]=b;D[j+3]=255}}}
 x.putImageData(im,0,0);return true}catch(e){return false}};
try{if(typeof S!=='undefined'&&S&&S.ter&&typeof CW!=='undefined'&&CW)buildGround()}catch(e){}})();
