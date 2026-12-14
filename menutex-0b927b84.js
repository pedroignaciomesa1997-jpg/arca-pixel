/* ===== texturas del menú: madera, pintura, oro y bronce dibujados en pixel art ===== */
(function(){try{
const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
function rng(s){return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}
/* ruido suave que se repite (para que la textura no tenga cortes) */
function pnoise(W,H,gx,gy,r){const G=[];for(let j=0;j<gy;j++){G.push([]);for(let i=0;i<gx;i++)G[j].push(r())}
 const sm=t=>t*t*(3-2*t);return(x,y)=>{const fx=(((x/W*gx)%gx)+gx)%gx,fy=(((y/H*gy)%gy)+gy)%gy,i=Math.floor(fx),j=Math.floor(fy),u=sm(fx-i),v=sm(fy-j);
  const a=G[j%gy][i%gx],b=G[j%gy][(i+1)%gx],c=G[(j+1)%gy][i%gx],d=G[(j+1)%gy][(i+1)%gx];return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}}
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
/* madera en tablas: vetas, nudos, juntas y clavitos */
function wood(o){const W=o.w,H=o.h,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),im=g.createImageData(W,H),D=im.data,r=rng(o.seed||7);
 const P=o.pal.map(hx),n1=pnoise(W,H,4,H/2|0,r),n2=pnoise(W,H,12,H,r),n3=pnoise(W,H,2,4,r),pk=o.ph||16,rows=Math.round(H/pk);
 const tint=[],joint=[],knots=[];for(let k=0;k<rows;k++){tint.push((r()-.5)*.4);joint.push(r()<(o.joints==null?.5:o.joints)?Math.floor(r()*W):-99);if(o.knots&&r()<o.knots)knots.push([Math.floor(r()*W),k*pk+3+Math.floor(r()*(pk-6)),1.5+r()*1.5])}
 const sh=(i,t)=>{const k=Math.max(0,Math.min(P.length-1.001,i+t));const a=Math.floor(k);return mix(P[a],P[Math.min(P.length-1,a+1)],k-a)};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const row=Math.floor(y/pk),yy=y%pk;
  /* vetas largas que se doblan alrededor de los nudos */
  let dy=0;for(const[kx,ky,kr]of knots){let ddx=x-kx;if(ddx>W/2)ddx-=W;if(ddx<-W/2)ddx+=W;const d=Math.hypot(ddx/1.8,y-ky);if(d<kr*4)dy+=(y>ky?1:-1)*(kr*4-d)*.35}
  let v=n1(x,y+dy*1.5)*.55+n2(x,y+dy)*.3+n3(x,y)*.15;v=(Math.sin((v*7+y*.9+dy*.5))*.5+.5)*.6+v*.4;
  let lv=.9+v*2.6+tint[row];
  for(const[kx,ky,kr]of knots){let ddx=x-kx;if(ddx>W/2)ddx-=W;if(ddx<-W/2)ddx+=W;const d=Math.hypot(ddx/1.5,y-ky);if(d<kr){lv=d<kr*.5?.5:1+((d*2)%1>.5?.5:0)}}
  /* juntas entre tablas */
  if(yy===0)lv=o.seam==null?0:o.seam;else if(yy===1)lv=Math.min(P.length-1,lv+1.1);else if(yy===pk-1)lv=Math.max(0,lv-.9);
  const jx=joint[row];if(jx>=0&&Math.abs(x-jx)<1&&yy>0)lv=.3;if(x===(jx+1)%W&&yy>0)lv=Math.min(P.length-1,lv+.8);
  let col=sh(0,Math.round(lv*2)/2);
  const i=(y*W+x)*4;D[i]=col[0];D[i+1]=col[1];D[i+2]=col[2];D[i+3]=255}
 g.putImageData(im,0,0);
 /* clavitos en las puntas de las tablas */
 if(o.nails)for(let k=0;k<rows;k++){const jx=joint[k];if(jx<0)continue;for(const ox of[-4,4]){const x=(jx+ox+W)%W,y=k*pk+Math.floor(pk/2);g.fillStyle=o.nail[0];g.fillRect(x-1,y-1,3,3);g.fillStyle=o.nail[1];g.fillRect(x-1,y-1,1,1)}}
 return c}
/* pintura gastada sobre madera (botones verdes, dorados, rojos) */
function paint(o){const c=wood({w:o.w,h:o.h,ph:o.h,pal:o.under,seed:o.seed,joints:0,seam:2});const g=c.getContext('2d'),W=c.width,H=c.height,r=rng((o.seed||3)+11),n=pnoise(W,H,6,3,r),n2=pnoise(W,H,20,8,r);
 const im=g.getImageData(0,0,W,H),D=im.data,P=o.pal.map(hx);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,worn=n(x,y)*.7+n2(x,y)*.3;if(worn<o.worn)continue;
  const grain=(D[i]+D[i+1]+D[i+2])/3/255,l=Math.max(0,Math.min(P.length-1.001,(grain-.25)*P.length*1.4+n2(x,y)*.8)),a=Math.floor(l),col=mix(P[a],P[Math.min(P.length-1,a+1)],l-a);
  D[i]=col[0];D[i+1]=col[1];D[i+2]=col[2]}
 g.putImageData(im,0,0);return c}
/* metal (bronce o latón) con brillo cepillado */
function metal(o){const W=o.w,H=o.h,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),im=g.createImageData(W,H),D=im.data,r=rng(o.seed||5),n=pnoise(W,H,16,H,r),P=o.pal.map(hx);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=n(x,y)*.5+Math.sin(x*.9+n(x,y)*4)*.15+.35,l=Math.max(0,Math.min(P.length-1.001,v*P.length)),a=Math.floor(l),col=mix(P[a],P[Math.min(P.length-1,a+1)],Math.round((l-a)*2)/2);const i=(y*W+x)*4;D[i]=col[0];D[i+1]=col[1];D[i+2]=col[2];D[i+3]=255}
 g.putImageData(im,0,0);return c}
const U=c=>c.toDataURL();
/* tablas del panel grande, del encabezado y del fondo de las fichas */
const T={
 panel:U(wood({w:160,h:96,ph:16,seed:21,knots:.35,joints:.45,nails:1,nail:['#2a1a0e','#d8b080'],pal:['#2e1b0c','#4e3119','#5c3b20','#684427','#744d2e','#835a38']})),
 head:U(wood({w:160,h:48,ph:12,seed:33,knots:.3,joints:.4,nails:1,nail:['#1e1208','#c8a070'],pal:['#22140a','#3a2410','#463018','#52381e','#5e4126','#6c4c2e']})),
 card:U(wood({w:96,h:96,ph:12,seed:44,knots:.15,joints:.3,pal:['#2e1b0c','#4a321c','#553a22','#604228','#6b4b30','#795638']})),
 btn:U(wood({w:96,h:24,ph:24,seed:55,knots:0,joints:0,seam:2,pal:['#5a3a1a','#74502a','#7e5830','#886036','#94693e','#a07446']})),
 grn:U(paint({w:96,h:24,seed:66,worn:.1,under:['#3a2410','#6a4422','#80562e','#94663a','#a87848','#bc8a58'],pal:['#2f6a24','#3f8a2e','#4f9a3a','#64b048','#7cc65a','#9be06e']})),
 gold:U(paint({w:96,h:24,seed:77,worn:.08,under:['#3a2410','#6a4422','#80562e','#94663a','#a87848','#bc8a58'],pal:['#a8701e','#c88a28','#e0a43a','#f0be4a','#ffd96a','#fff0a8']})),
 red:U(paint({w:96,h:24,seed:88,worn:.1,under:['#3a2410','#6a4422','#80562e','#94663a','#a87848','#bc8a58'],pal:['#6a1e18','#8a2a22','#a83a32','#c84a3e','#e06a58','#f08a78']})),
 brass:U(metal({w:64,h:32,seed:99,pal:['#5a3a14','#8a5e22','#b8862e','#d8a83e','#f0c85a','#fff0a0']})),
 dark:U(wood({w:96,h:64,ph:16,seed:12,knots:.2,joints:.3,pal:['#140c06','#24160b','#2e1c0e','#382212','#422a18','#4c321e']}))};
window.MENUTEX=T;
const css=`
/* ---------- texturas del menú (pixel art) ---------- */
.box3{background-image:radial-gradient(circle at 9px 9px,#2a1a0e 0 2.5px,#c8a070 2.6px 3.2px,transparent 3.3px),radial-gradient(circle at calc(100% - 9px) 9px,#2a1a0e 0 2.5px,#c8a070 2.6px 3.2px,transparent 3.3px),radial-gradient(circle at 9px calc(100% - 9px),#2a1a0e 0 2.5px,#c8a070 2.6px 3.2px,transparent 3.3px),radial-gradient(circle at calc(100% - 9px) calc(100% - 9px),#2a1a0e 0 2.5px,#c8a070 2.6px 3.2px,transparent 3.3px),linear-gradient(#ffffff0c,#0000 30%,#0000 75%,#0000002a),url(${T.panel})!important;background-size:auto,auto,auto,auto,auto,320px 192px!important;image-rendering:pixelated}
header.box3{background-image:radial-gradient(circle at 9px 9px,#1a0f06 0 2.5px,#c8a070 2.6px 3.2px,transparent 3.3px),radial-gradient(circle at calc(100% - 9px) 9px,#1a0f06 0 2.5px,#c8a070 2.6px 3.2px,transparent 3.3px),radial-gradient(circle at 9px calc(100% - 9px),#1a0f06 0 2.5px,#c8a070 2.6px 3.2px,transparent 3.3px),radial-gradient(circle at calc(100% - 9px) calc(100% - 9px),#1a0f06 0 2.5px,#c8a070 2.6px 3.2px,transparent 3.3px),linear-gradient(#ffffff10,#0000 35%,#00000030),url(${T.head})!important;background-size:auto,auto,auto,auto,auto,320px 96px!important}
#app .card,#app .item,#app .tcard,#app .chip,#app .insp,#app .banner,#modal .item,#modal .card{background-image:linear-gradient(#ffffff10,#0000 25%,#0000 70%,#00000033),url(${T.card})!important;background-size:auto,192px 192px!important;image-rendering:pixelated}
#app .card:hover,#app .tcard:hover,#app .chip:hover,#app .item:hover{background-image:linear-gradient(#ffffff22,#ffffff08 40%,#00000022),url(${T.card})!important;background-size:auto,192px 192px!important}
button:not([style*="background"]){background-image:linear-gradient(#ffffff26,#ffffff00 38%,#00000000 62%,#00000040),url(${T.btn});background-size:auto,192px 48px;background-position:center;image-rendering:pixelated}
button.pri,nav button.sel.pri{background-image:linear-gradient(#ffffff40,#ffffff00 40%,#00000000 60%,#00000030),url(${T.gold})!important;background-size:auto,192px 48px!important}
button.grn,.pill button.cur,.btabs button.cur,.seg button.cur{background-image:linear-gradient(#ffffff38,#ffffff00 40%,#00000000 60%,#00000035),url(${T.grn})!important;background-size:auto,192px 48px!important}
button.red{background-image:linear-gradient(#ffffff30,#ffffff00 40%,#00000000 60%,#00000040),url(${T.red})!important;background-size:auto,192px 48px!important}
@media (min-width:641px){nav#tabs button{background-image:linear-gradient(#ffffff2a,#ffffff00 38%,#00000000 60%,#00000045),url(${T.btn});background-size:auto,192px 48px}
 nav#tabs button.sel{background-image:linear-gradient(#ffffff40,#ffffff00 40%,#00000000 60%,#00000030),url(${T.grn});background-size:auto,192px 48px}}
.coins{background-image:linear-gradient(#ffffff14,#0000 50%,#00000040),url(${T.dark})!important;background-size:auto,128px 128px!important}
.bar{background-image:url(${T.dark})!important;background-size:64px 64px!important}
.zbar button{background-image:linear-gradient(#ffffff1a,#0000 50%,#00000040),url(${T.dark})!important;background-size:auto,96px 96px!important}
#app details.dd{background-image:linear-gradient(#ffffff10,#0000 25%,#0000 70%,#00000033),url(${T.card})!important;background-size:auto,192px 192px!important}
@media (max-width:640px){nav#tabs{background-image:linear-gradient(#ffffff12,#0000 30%,#00000055),url(${T.head})!important;background-size:auto,320px 96px!important}}
#cvWrap{box-shadow:inset 0 0 0 3px #8a603c,inset 0 0 18px #0008}
.mbox{background-image:linear-gradient(#ffffff0c,#0000 30%,#0000 75%,#0000002a),url(${T.panel})!important;background-size:auto,320px 192px!important}
`;
const st=document.createElement('style');st.id='menutex';st.textContent=css;document.head.appendChild(st);
}catch(e){console.warn('menutex',e)}})();
