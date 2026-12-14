/* ===== perspectiva: ver a través de lo que tapa, vallas que no cortan copas ===== */
(function(){try{
const OC=[],FADE={};let frame=0;
/* caja de cada animal (y del cuidador) */
const BBC={};
function entBox(e){let w=20,h=24;try{if(e.av){w=22;h=44}else{let b=BBC[e.id];if(!b){b=sprW(e.id,e.v,0,0).c.bb;BBC[e.id]=b}const m=e.m||1;w=(b.r-b.l+1)*m;h=(33-b.t)*m}}catch(_){}return{x:e.x,y:e.y,w,h}}
function decoGeo(i,d){const D=DMAP[d],m=D.m,X=tx0(i)+decoCX(d),Y=ty0(i)+TS-2,b=dspr(d).c.bb,dx=X-17*m;return{l:dx+b.l*m,r:dx+(b.r+1)*m,t:Y-33*m+b.t*m,b:Y,sy:ty0(i)+44}}
/* lo que está detrás de algo: animales, cuidador y objetos */
function collect(){OC.length=0;try{ents.forEach(e=>{if(e._hid)return;const B=entBox(e);if(B.h<6)return;OC.push({x:B.x,y:B.y,w:B.w,h:B.h,ent:1})});
  if(typeof BUD!=='undefined'&&BUD&&window.budPet&&budPet())OC.push({x:BUD.x,y:BUD.y,w:22,h:40,ent:1});
  for(let i=0;i<N();i++){const d=S.deco[i];if(!d||!DMAP[d]||!S.own[i]||S.ter[i]==='w')continue;const G=decoGeo(i,d);OC.push({x:(G.l+G.r)/2,y:G.b,w:G.r-G.l,h:G.b-G.t,deco:i})}}catch(_){}}
/* huecos (rangos x) de una valla horizontal en by: lo que queda justo detrás */
function holesFor(x0,x1,by){const H=[];OC.forEach(o=>{if(o.y>by-3||o.y<by-TS*1.35)return;const a=o.x-o.w/2-3,b=o.x+o.w/2+3;if(b<x0||a>x1)return;H.push([a,b])});
 if(!H.length)return H;H.sort((p,q)=>p[0]-q[0]);const M=[H[0].slice()];for(let k=1;k<H.length;k++){const L=M[M.length-1];if(H[k][0]<=L[1])L[1]=Math.max(L[1],H[k][1]);else M.push(H[k].slice())}return M}
const SEEA=.42;
function wrapFence(F){if(!F||F._pp)return;F._pp=1;const sh=F.segH,po=F.post;
 if(sh)F.segH=function(g,x0,x1,by){const M=g===cx?holesFor(x0,x1,by):[];if(!M.length)return sh.apply(this,arguments);const args=arguments;
  g.save();g.beginPath();g.rect(x0-60,by-200,x1-x0+120,260);M.forEach(([a,b])=>g.rect(a,by-200,b-a,260));g.clip('evenodd');sh.apply(this,args);g.restore();
  g.save();g.beginPath();M.forEach(([a,b])=>g.rect(a,by-200,b-a,260));g.clip();const ga=g.globalAlpha;g.globalAlpha=ga*SEEA;sh.apply(this,args);g.globalAlpha=ga;g.restore()};
 if(po)F.post=function(g,x,y,h){if(g===cx){const M=holesFor(x-6,x+6,y);if(M.some(([a,b])=>x+4>a&&x-4<b)){const ga=g.globalAlpha;g.globalAlpha=ga*SEEA;po.apply(this,arguments);g.globalAlpha=ga;return}}return po.apply(this,arguments)}}
function wrapAll(){try{Object.keys(FSD).forEach(k=>wrapFence(FSD[k]))}catch(_){}}
wrapAll();
/* objetos altos: se vuelven transparentes si hay un animal detrás */
function tallFade(i,d){const G=decoGeo(i,d);if(G.b-G.t<TS*1.25)return 1;let hid=false;
 for(const o of OC){if(!o.ent||o.y>=G.sy||o.y<G.t+12)continue;const a=o.x-o.w/2,b=o.x+o.w/2,ov=Math.min(b,G.r-4)-Math.max(a,G.l+4);if(ov<o.w*.35)continue;
  const top=o.y-o.h,vis=Math.min(o.y,G.b-8)-Math.max(top,G.t);if(vis>o.h*.35){hid=true;break}}
 const tg=hid?.5:1,cur=FADE[i]==null?1:FADE[i],nx=cur+(tg-cur)*.18;FADE[i]=Math.abs(nx-tg)<.01?tg:nx;return FADE[i]}
const _dd=drawDeco;
drawDeco=function(i,d){let a=1;try{if(S.own[i]&&S.ter[i]!=='w')a=tallFade(i,d)}catch(_){}
 /* las copas no se cortan contra las vallas: sólo se recorta la parte baja, a la altura de la valla */
 let cl=null;try{const D=DMAP[d],[L,R]=_fc(i,D);if(L>-1e4||R<1e4){const G=decoGeo(i,d);if(G.l<L||G.r>R)cl={L,R,top:G.b-44}}}catch(_){}
 if(a>=.999&&!cl)return _dd(i,d);
 cx.save();if(a<.999)cx.globalAlpha=a;
 if(cl){cx.beginPath();cx.rect(cl.L,-1e5,cl.R-cl.L,2e5);cx.rect(-1e5,-1e5,2e5,1e5+cl.top);cx.clip('nonzero');NOFC=1}
 try{_dd(i,d)}finally{NOFC=0;cx.restore()}};
let NOFC=0;const _fc=fenceClipX;
fenceClipX=function(i,D){if(NOFC)return[-1e5,1e5];return _fc(i,D)};
const _draw=draw;
draw=function(){if(frame++%2===0||!OC.length)collect();wrapAll();return _draw.apply(this,arguments)};
window.PERSP={OC,FADE};
}catch(e){console.warn('persp',e)}})();
