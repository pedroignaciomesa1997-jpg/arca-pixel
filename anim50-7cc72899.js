/* sin animalitos ajenos en decoraciones/terreno/clima (pedido de Pedro) */
/* ===== 50 animaciones nuevas: 25 de animales y 25 de objetos ===== */
(function(){try{
const R=Math.random,PI=Math.PI;
const hs=(a)=>{let h=0;for(const c of String(a))h=(h*31+c.charCodeAt(0))%100003;return h};
const rn=(k)=>{const x=Math.sin(k*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let FX=[],lastT=0,POST=[];
const nightLv=()=>{try{return nightLevel()}catch(e){return 0}};
const hour=()=>{try{return gameHour()}catch(e){return 12}};
const wx=()=>{try{return window.wxNow?(window.WXPREV&&window.WXPREV()||wxNow()):''}catch(e){return ''}};
function shake(i,amp,dur){try{const D=window.DRX;if(!D)return;D[i]=D[i]||{};D[i].sk=time;D[i].ska=amp;D[i].skd=dur}catch(e){}}

/* ---------- partículas propias (se dibujan arriba de todo) ---------- */
function fx(o){if(FX.length<500)FX.push(Object.assign({t:0,vx:0,vy:0,g:0},o))}
const NOTEC=['#ffe66a','#8ad8ff','#ff9ad0','#b8ff8a','#ffb86a'];
function drawHeart(g,x,y,s,c){g.fillStyle=c||'#ff4a7a';const p=[[1,0],[2,0],[4,0],[5,0],[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[1,3],[2,3],[3,3],[4,3],[5,3],[2,4],[3,4],[4,4],[3,5]];p.forEach(([a,b])=>g.fillRect(Math.round(x+(a-3)*s),Math.round(y+(b-3)*s),Math.ceil(s),Math.ceil(s)));g.fillStyle='rgba(255,255,255,.8)';g.fillRect(Math.round(x-2*s),Math.round(y-2*s),Math.ceil(s),Math.ceil(s))}
function drawNote(g,x,y,c,two){g.fillStyle='#2a1a30';g.fillRect(x-1,y-1,6,5);g.fillRect(x+3,y-11,3,12);g.fillStyle=c;g.fillRect(x,y,4,3);g.fillRect(x+4,y-10,1,11);g.fillRect(x+4,y-10,5,2);if(two){g.fillStyle='#2a1a30';g.fillRect(x+7,y-4,6,5);g.fillStyle=c;g.fillRect(x+8,y-3,4,3);g.fillRect(x+12,y-10,1,8)}}
function drawStar(g,x,y,r,c){g.fillStyle=c;g.beginPath();for(let k=0;k<8;k++){const a=k*PI/4,rr=k%2?r*.35:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.closePath();g.fill()}
function drawBird(){}function _old_drawBird(g,x,y,f,c,flap){x=Math.round(x);y=Math.round(y);const d=f?-1:1,B=c||'#7a5238',D=c?'#14141c':'#4a3020',L=c?'#3a3a48':'#c89a70';const px=(a,b,w,h,col)=>{g.fillStyle=col;g.fillRect(x+(d>0?a:-a-w),y+b,w,h)};
 px(-5,-3,9,5,D);px(-4,-4,8,6,B);px(-7,-3,3,2,D);px(-8,-4,2,2,B);px(2,-7,5,5,D);px(2,-6,4,4,B);px(6,-5,3,2,'#e8a030');px(4,-5,1,1,'#fff');px(4,-5,1,1,'#111');px(-3,0,6,2,L);
 if(flap){const up=Math.floor(time*14+x)%2;px(-3,up?-9:-1,6,up?5:4,D);px(-2,up?-8:0,4,up?3:2,B)}else{px(-3,-3,6,3,D);px(-2,-3,4,2,B)}px(-1,2,1,2,'#c88a30');px(1,2,1,2,'#c88a30')}
function drawBf(){}function _old_drawBf(g,x,y,c,open){x=Math.round(x);y=Math.round(y);g.fillStyle='#2a1e1a';g.fillRect(x-1,y-3,2,7);g.fillStyle=c;if(open){g.fillRect(x-6,y-4,5,4);g.fillRect(x+1,y-4,5,4);g.fillRect(x-5,y,4,3);g.fillRect(x+1,y,4,3);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x-5,y-3,2,2);g.fillRect(x+3,y-3,2,2)}else{g.fillRect(x-3,y-5,2,7);g.fillRect(x+1,y-5,2,7)}}
function drawBee(){}function _old_drawBee(g,x,y){x=Math.round(x);y=Math.round(y);g.fillStyle='#1a1410';g.fillRect(x-3,y-2,6,4);g.fillStyle='#ffd23a';g.fillRect(x-2,y-2,2,4);g.fillRect(x+1,y-2,1,4);g.fillStyle=Math.floor(time*30)%2?'rgba(255,255,255,.85)':'rgba(220,240,255,.5)';g.fillRect(x-2,y-5,2,3);g.fillRect(x+1,y-5,2,3)}
function drawFly(g,x,y){x=Math.round(x);y=Math.round(y);g.fillStyle='#1a1a22';g.fillRect(x-1,y-1,3,2);g.fillStyle=Math.floor(time*40)%2?'rgba(230,240,255,.8)':'rgba(230,240,255,.3)';g.fillRect(x-2,y-3,2,2);g.fillRect(x+1,y-3,2,2)}
function drawCoin(g,x,y,s){const w=Math.max(1,Math.abs(Math.cos(s))*6);g.fillStyle='#8a5a10';g.fillRect(Math.round(x-w/2)-1,Math.round(y)-4,Math.round(w)+2,9);g.fillStyle='#ffd84a';g.fillRect(Math.round(x-w/2),Math.round(y)-3,Math.round(w),7);g.fillStyle='#fff6b0';g.fillRect(Math.round(x-w/2),Math.round(y)-3,Math.max(1,Math.round(w/3)),3)}
const DREAM=['hueso','pez','hoja','fruta','corazon','estrella','zanahoria'];
function dreamIcon(g,x,y,k){x=Math.round(x);y=Math.round(y);
 if(k==='hueso'){g.fillStyle='#f4ecd8';g.fillRect(x-6,y-1,12,3);g.fillRect(x-8,y-3,3,3);g.fillRect(x-8,y+1,3,3);g.fillRect(x+5,y-3,3,3);g.fillRect(x+5,y+1,3,3)}
 else if(k==='pez'){g.fillStyle='#6ab8ff';g.fillRect(x-5,y-2,8,5);g.fillRect(x+3,y-3,3,2);g.fillRect(x+3,y+2,3,2);g.fillStyle='#111';g.fillRect(x-3,y-1,1,1)}
 else if(k==='hoja'){g.fillStyle='#5ab040';g.fillRect(x-4,y-1,8,3);g.fillRect(x-2,y-3,5,7);g.fillStyle='#3a8030';g.fillRect(x-4,y,8,1)}
 else if(k==='fruta'){g.fillStyle='#e8303a';g.fillRect(x-4,y-3,8,7);g.fillRect(x-3,y-4,6,9);g.fillStyle='#5ab040';g.fillRect(x,y-7,2,3);g.fillStyle='rgba(255,255,255,.7)';g.fillRect(x-2,y-2,2,2)}
 else if(k==='corazon')drawHeart(g,x,y+1,1.4);
 else if(k==='estrella')drawStar(g,x,y,6,'#ffe066');
 else{g.fillStyle='#ff8a2a';g.fillRect(x-2,y-3,4,8);g.fillRect(x-1,y+5,2,2);g.fillStyle='#5ab040';g.fillRect(x-2,y-6,1,3);g.fillRect(x+1,y-6,1,3)}}
function stepFX(dt){FX=FX.filter(p=>{p.t+=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.sw)p.x+=Math.sin(p.t*p.sw+p.ph)*p.swa*dt;return p.t<p.life})}
function drawFX(g){FX.forEach(p=>{if(p.t<0||p.k==='fruit')return;const q=p.t/p.life,a=Math.min(1,p.t*5,(p.life-p.t)*2.5);g.globalAlpha=Math.max(0,a);const sc=p.sc&&p.sc!==1;if(sc){g.save();g.translate(p.x,p.y);g.scale(p.sc,p.sc)}const x=sc?0:p.x,y=sc?0:p.y;
 switch(p.k){
  case'heart':drawHeart(g,x,y,p.s||1.4,p.c);break;
  case'note':drawNote(g,Math.round(x),Math.round(y),p.c,p.two);break;
  case'dirt':g.fillStyle=p.c||'#7a5a34';g.fillRect(Math.round(x),Math.round(y),3,3);break;
  case'sweat':g.fillStyle='#bfe8ff';g.fillRect(Math.round(x),Math.round(y),2,3);g.fillRect(Math.round(x)-1,Math.round(y)+1,4,2);break;
  case'puff':g.fillStyle=p.c||'rgba(240,248,255,.7)';g.beginPath();g.arc(x,y,2+q*(p.r||6),0,7);g.fill();break;
  case'snow':g.fillStyle='#fff';g.fillRect(Math.round(x),Math.round(y),p.s||2,p.s||2);break;
  case'petal':{g.save();g.translate(x,y);g.rotate(p.t*p.rs);g.scale(Math.max(.3,Math.abs(Math.cos(p.t*p.fs))),1);g.fillStyle=p.c;g.beginPath();g.moveTo(0,-4);g.quadraticCurveTo(3,0,0,4);g.quadraticCurveTo(-3,0,0,-4);g.fill();g.restore();break}
  case'leaf':{g.save();g.translate(x,y);g.rotate(Math.sin(p.t*3+p.ph)*.9);g.fillStyle=p.c;g.fillRect(-3,-2,6,4);g.fillRect(-1,-3,2,6);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(-3,0,6,1);g.restore();break}
  case'star':drawStar(g,x,y,(p.s||4)*(1-q*.5),p.c||'#fff6b0');break;
  case'coin':drawCoin(g,x,y,p.t*10);break;
  case'confetti':g.fillStyle=p.c;g.fillRect(Math.round(x),Math.round(y),p.t*20%2<1?4:2,p.t*20%2<1?2:4);break;
  case'feather':g.fillStyle=p.c||'#222';g.fillRect(Math.round(x),Math.round(y),4,2);g.fillRect(Math.round(x)+1,Math.round(y)-1,2,1);break;
  case'bird':break;
  case'ring':g.strokeStyle=p.c||'rgba(255,250,220,.8)';g.lineWidth=2;g.globalAlpha*=1-q;g.beginPath();g.arc(x,y,4+q*(p.r||18),p.a0==null?0:p.a0,p.a1==null?7:p.a1);g.stroke();break;
  case'txt':g.font='bold 11px ui-monospace,monospace';g.textAlign='center';g.fillStyle='#1a1424';g.fillText(p.s,x+1,y+1);g.fillStyle=p.c||'#fff';g.fillText(p.s,x,y);g.textAlign='left';break;
  case'bub':g.strokeStyle='rgba(170,255,120,.9)';g.lineWidth=1.5;const r=2+q*4;g.beginPath();g.arc(x,y,r,0,7);g.stroke();if(q>.85){g.fillStyle='rgba(200,255,150,.9)';for(let k=0;k<4;k++)g.fillRect(x+Math.cos(k*1.57)*(r+2),y+Math.sin(k*1.57)*(r+2),2,2)}break;
  case'smoke':g.fillStyle=`rgba(${p.c||'200,200,210'},${.5*(1-q)})`;g.beginPath();g.arc(x,y,3+q*(p.r||10),0,7);g.fill();break;
  case'zz':g.font=`bold ${9+Math.round(q*5)}px ui-monospace,monospace`;g.fillStyle='#e8f0ff';g.textAlign='center';g.fillText('z',x,y);g.textAlign='left';break;
  case'bat':break;case'_bat':{const o=Math.floor(p.t*14)%2;g.fillStyle='#1a1424';g.fillRect(Math.round(x)-2,Math.round(y)-1,4,3);g.fillRect(Math.round(x)-7,Math.round(y)-(o?3:0),5,2);g.fillRect(Math.round(x)+2,Math.round(y)-(o?3:0),5,2);break}
  case'spore':{if(p.glow){g.save();g.globalCompositeOperation='lighter';g.fillStyle=p.c+'55';g.beginPath();g.arc(x,y,4,0,7);g.fill();g.restore()}g.fillStyle=p.c;g.fillRect(Math.round(x),Math.round(y),2,2);break}
  case'ember':{g.fillStyle=q<.4?'#fff0a0':q<.75?'#ff9a2a':'#c8401e';g.fillRect(Math.round(x),Math.round(y),2,2);break}
  case'letterX':{const w=10,h=7;g.save();g.translate(x,y);g.rotate(Math.sin(p.t*4)*.25);g.fillStyle='#fffaf0';g.fillRect(-w/2,-h/2,w,h);g.strokeStyle='#b8a888';g.lineWidth=1;g.strokeRect(-w/2+.5,-h/2+.5,w-1,h-1);g.beginPath();g.moveTo(-w/2,-h/2);g.lineTo(0,1);g.lineTo(w/2,-h/2);g.stroke();g.fillStyle='#e8303a';g.fillRect(-1,0,2,2);g.restore();break}
 }if(sc)g.restore()});g.globalAlpha=1}

/* ---------- datos de cada animal ---------- */
const BB={};function bbOf(e){let b=BB[e.id];if(b)return b;try{b=sprW(e.id,e.v,0,0).c.bb}catch(_){b={l:6,r:28,t:8}}return BB[e.id]=b}
function head(e){const b=bbOf(e),m=e.m||1,dir=e.flip?-1:1;return{x:e.x+dir*(b.r-17)*m*.75,y:e.y-33*m+b.t*m+4*m,top:e.y-33*m+b.t*m,w:(b.r-b.l)*m,dir}}
const T=id=>(AMAP[id]||{}).t;
const SET={
 tail:/^(perro|ovejero|gato|zorro(?!volador)|gatoandino|gatopajonal|gatomontes|gatoarena)/,
 roll:/^(perro|ovejero|osopardo|osonegro|osopolar|osoanteojos|panda|osomalayo|osobezudo|osonegroasiatico|cerdo|jabali|chancho)/,
 dance:/^(cacatua|periquito|guacamayo|loroviroso|lemur|titi|tamarino|monoarana|chimpance|bonobo|macaco)/,
 chest:/^(gorila)/,flip:/^(lemur|titi|tamarino|monoarana|sifaka|gibon|macaco|rhesus)/,
 dig:/^(cerdo|jabali|chancho|pecari|gallina|perro|ovejero|tejon|wombat|codorniz|faisan)/,
 cluck:/^(gallina|gallopradera|pavo$|gallinaguinea|gallinaseda)/,
 howl:/^(lobo(?!marino|fino|galapagos)|loborojo|loboetiope|loboartico|coyote|perro|ovejero|chacal|dingo)/,
 strut:/^(pavoreal|pavo|pavoocelado|faisandorado|faisan)/,
 frog:/^(rana|sapo|escuerzo)/,box:/^(canguro|cangurogris|ualabi)/,knead:/^(gato)/,
 rub:/^(osopardo|osonegro|osoanteojos|osomalayo|osobezudo|osonegroasiatico|panda|koala)/
};
const has=(k,id)=>SET[k].test(id);
const MAM=['hoofed','longneck','elephant','pig','canid','bear','rodent','primate','roo'];
function landOK(e){const A=AMAP[e.id];return A&&A.mov!=='a'&&S.ter[e.tile]!=='w'}
function treeNear(e){try{const x=e.tile%S.W,y=(e.tile/S.W)|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=S.W||Y>=S.H)continue;const d=S.deco[Y*S.W+X];if(d&&DMAP[d]&&/arbol/.test(DMAP[d].g||''))return true}}catch(_){}return false}
/* qué animaciones puede hacer cada animal ahora */
function options(e){const A=AMAP[e.id];if(!A)return[];const id=e.id,t=A.t,L=[],w=wx(),ter=S.ter[e.tile],mam=MAM.includes(t),nl=nightLv();
 if(!landOK(e))return L;
 if(has('tail',id))L.push(['tail',3]);
 if(has('roll',id))L.push(['roll',2]);
 if(mam&&t!=='elephant')L.push(['sneeze',1]);
 if((t==='rodent'||t==='roo')&&(A.m||1)<=1)L.push(['hiccup',1]);
 if(HAP[e.uid]&&HAP[e.uid].ok)L.push(['joy',1.5]);
 if(has('dance',id))L.push(['dance',3]);
 if(has('chest',id))L.push(['chest',4]);
 if(has('flip',id))L.push(['flip',2]);
 if(has('dig',id)&&ter!=='r'&&ter!=='c')L.push(['dig',2.5]);
 if(has('cluck',id)){const h=hour();L.push(['cluck',h>=5.5&&h<10?6:1.2])}
 if(has('howl',id)&&nl>.5)L.push(['howl',5]);
 if(has('strut',id))L.push(['strut',3.5]);
 if(ter==='n'&&A.bio!=='polar'&&A.bio!=='montana'&&(mam||t==='bird'))L.push(['shiver',6]);
 if(mam&&((ter==='a'&&A.bio!=='desierto'&&A.bio!=='costa')||w==='sol'))L.push(['pant',ter==='a'?5:3]);
 if(['hoofed','longneck','elephant','pig'].includes(t)||/^(bisonte|bufalo|yak)/.test(id))L.push(['flies',2]);
 if(w==='nieve'&&(mam||t==='bird'))L.push(['snowcatch',4]);
 if((w==='lluvia'||w==='tormenta')&&(mam||t==='bird')&&ter!=='r')L.push(['puddle',4]);
 if(has('frog',id)||t==='frog')L.push(['frogfly',5]);
 if(t==='turtle'&&!/^(tatu|peludo|pichiciego|tatubolita)/.test(id))L.push(['hide',4]);
 if(has('box',id))L.push(['box',4]);
 if(t==='elephant')L.push(['dust',4]);
 if(has('knead',id))L.push(['knead',3]);
 if(has('rub',id)&&treeNear(e))L.push(['rub',6]);
 return L}
const DUR={tail:2.4,roll:2.6,sneeze:1.3,hiccup:1.6,joy:1,dance:3.2,chest:1.8,flip:1,dig:2.4,cluck:1.6,howl:2.6,strut:3,shiver:2.6,pant:3,flies:3.2,snowcatch:1.3,puddle:1.6,frogfly:2.2,hide:4.5,box:2,dust:2.4,knead:2.8,rub:3};
function busy(e){return e.sleep||e.moving||e._lz||e._ro||e._pz||e._bz||e._cwT||e.socT>time||(e.drip>0)}
function startAct(e){if(busy(e))return;const L=options(e);if(!L.length)return;let tot=0;L.forEach(o=>tot+=o[1]);let x=R()*tot,k=L[0][0];for(const o of L){x-=o[1];if(x<=0){k=o[0];break}}
 e._a5={k,t0:time,d:DUR[k],fly:k==='frogfly'?{a:R()*6}:null};e._a5e={}}
/* pose de cada animación (rotación, escala, saltos) + sus partículas */
function poseAct(e,m,sw){const a=e._a5,p=(time-a.t0)/a.d,dir=e.flip?-1:1,H=head(e),ev=e._a5e,once=(k)=>{if(ev[k])return false;ev[k]=1;return true},ease=Math.min(1,Math.min(p,1-p)*6);
 switch(a.k){
 case'tail':{const s=Math.floor(p*10);return{flip:s%2===1,r:Math.sin(p*PI*10)*.12,lift:Math.abs(Math.sin(p*PI*10))*2*m}}
 case'roll':{const r=Math.sin(PI*p)*PI*.95;if(R()<.12)fx({k:'dirt',x:e.x+(R()-.5)*sw*m*.5,y:e.y-2,vy:-25,vx:(R()-.5)*30,g:90,life:.5,c:'rgba(120,160,70,.9)'});return{r:dir*r,lift:Math.sin(PI*p)*6*m,sy:1-.1*Math.sin(PI*p)}}
 case'sneeze':{if(p<.6){const k=p/.6;return{r:-dir*.25*k,sy:1+.06*k}}if(once('s')){for(let q=0;q<7;q++)fx({k:'puff',x:H.x+dir*4,y:H.y,vx:dir*(40+R()*50),vy:(R()-.5)*30,life:.5,r:4,c:'rgba(235,245,255,.75)'});fx({k:'txt',s:'¡achís!',x:H.x,y:H.top-6,vy:-18,life:1.1})}const k=(p-.6)/.4;return{r:dir*.3*(1-k),jx:dir*2*m*(1-k)}}
 case'hiccup':{const s=(p*3)%1;if(s<.15&&once('h'+Math.floor(p*3)))fx({k:'txt',s:'hip',x:H.x,y:H.top-4,vy:-16,life:.8,c:'#ffe0a0'});return{lift:s<.25?Math.sin(PI*s/.25)*5*m:0}}
 case'joy':{const s=(p*2)%1;if(once('j'))fx({k:'heart',x:H.x,y:H.top-8,vy:-22,life:1.2,s:1.4});return{lift:Math.sin(PI*s)*8*m,sy:1+.08*Math.sin(PI*s),sx:1-.05*Math.sin(PI*s)}}
 case'dance':{if(Math.floor(time*2.5)!==ev.n){ev.n=Math.floor(time*2.5);fx({k:'note',sc:Math.max(1,(e.m||1)*.7),x:H.x+(R()-.5)*14,y:H.top-4,vy:-20,vx:(R()-.5)*10,sw:5,swa:12,ph:R()*6,life:1.4,c:NOTEC[Math.floor(R()*5)],two:R()<.4})}const b=Math.sin(time*PI*5);return{r:b*.16,jx:b*2*m,lift:Math.abs(Math.cos(time*PI*5))*3*m,flip:Math.floor(p*4)%2===1}}
 case'chest':{const b=Math.abs(Math.sin(time*26));if(b>.97&&R()<.5)fx({k:'ring',x:e.x+dir*sw*m*.15,y:H.y+6*m,life:.4,r:12*m,c:'rgba(255,230,180,.7)'});if(once('c'))fx({k:'txt',s:'¡pum pum!',x:H.x,y:H.top-6,vy:-14,life:1.4});return{r:-dir*.18*ease,sy:1+.05*ease,jx:Math.sin(time*52)*1.2*m*ease}}
 case'flip':{if(p>.92&&once('f'))for(let q=0;q<4;q++)fx({k:'dirt',x:e.x+(R()-.5)*14,y:e.y-1,vx:(R()-.5)*40,vy:-30,g:120,life:.4,c:'rgba(200,180,130,.8)'});return{r:-dir*p*2*PI,lift:Math.sin(PI*p)*16*m}}
 case'dig':{const tc=S.ter[e.tile]==='a'?'#d8b870':S.ter[e.tile]==='n'?'#f0f6ff':'#6a4a2a';if(R()<.4)fx({k:'dirt',x:e.x+dir*sw*m*.3,y:e.y-3,vx:-dir*(30+R()*60),vy:-40-R()*40,g:220,life:.6,c:tc});return{r:dir*.3*ease,px:dir*sw*m*.15*ease,jy:-Math.abs(Math.sin(time*24))*1.3*m*ease}}
 case'cluck':{if(p>.3&&once('k')){const h=hour();fx({k:'txt',s:h>=5.5&&h<10&&/^gall/.test(e.id)?'¡kikirikí!':/^pavo$/.test(e.id)?'¡glu glu!':'¡coc coc!',x:H.x,y:H.top-6,vy:-14,life:1.5,c:'#fff2b0'});for(let q=0;q<2;q++)fx({k:'ring',x:H.x,y:H.y,life:.7,r:16,a0:dir>0?-.7:PI-.7,a1:dir>0?.7:PI+.7,t:-q*.18})}return{r:-dir*.4*ease,sy:1+.12*ease,px:-dir*sw*m*.1*ease}}
 case'howl':{if(p>.25&&once('o')){fx({k:'txt',s:'auuuu',x:H.x,y:H.top-8,vy:-10,vx:dir*4,life:2,c:'#d8e4ff'});for(let q=0;q<3;q++)fx({k:'ring',x:H.x,y:H.top,life:1,r:22,a0:-PI*.85,a1:-PI*.15,t:-q*.3,c:'rgba(210,225,255,.7)'})}return{r:-dir*.55*ease,px:-dir*sw*m*.3*ease,sy:1+.05*ease}}
 case'strut':{if(R()<.08)fx({k:'star',x:e.x+(R()-.5)*sw*m,y:H.top+R()*12*m,vy:-8,life:.6,s:3,c:/pavoreal|ocelado/.test(e.id)?'#7af0e0':'#fff6b0'});return{sx:1+.14*ease,sy:1+.1*ease,r:Math.sin(time*6)*.05*ease,jy:-Math.abs(Math.sin(time*6))*m*ease}}
 case'shiver':{if(R()<.07)fx({k:'puff',x:H.x+dir*4,y:H.y,vx:dir*10,vy:-6,life:.9,r:7,c:'rgba(240,248,255,.6)'});return{jx:Math.sin(time*80)*.9*m,sx:.97,sy:.97}}
 case'pant':{if(R()<.05)fx({k:'sweat',x:H.x-dir*3+(R()-.5)*6,y:H.top+2,vy:20,g:60,life:.6});return{jy:-Math.abs(Math.sin(time*18))*.7*m,r:dir*.05}}
 case'flies':{if(!ev.fl){ev.fl=[0,1,2].map(q=>({a:R()*6,s:3+R()*3,r:6+R()*6}))}ev.fl.forEach(f=>{f.a+=f.s/60});const jerk=Math.sin(time*7)>.92;return{r:jerk?-dir*.12:0,jx:jerk?Math.sin(time*60)*m:0}}
 case'snowcatch':{if(once('n'))for(let q=0;q<5;q++)fx({k:'snow',x:H.x+(R()-.5)*10,y:H.top-20-R()*10,vy:14,life:.9,s:3});return{r:-dir*.5*Math.sin(PI*p),lift:Math.sin(PI*p)*10*m}}
 case'puddle':{if(p>.85&&once('p')){for(let q=0;q<12;q++){const an=-PI/2+(R()-.5)*2.4,v=50+R()*60;fx({k:'dirt',x:e.x,y:e.y-2,vx:Math.cos(an)*v,vy:Math.sin(an)*v,g:260,life:.5,c:'rgba(200,225,255,.95)'})}fx({k:'ring',x:e.x,y:e.y-1,life:.6,r:20,c:'rgba(220,240,255,.8)'})}return{lift:Math.sin(PI*Math.min(1,p/.85))*12*m,sy:p>.85?.8:1,sx:p>.85?1.15:1}}
 case'frogfly':{const f=a.fly;if(p<.65){f.a+=.12}const fx0=H.x+dir*20+Math.cos(f.a)*8,fy0=H.top-8+Math.sin(f.a*1.7)*5;ev.fp=[fx0,fy0];if(p>=.65&&p<.75){ev.tg=[H.x,H.y,fx0,fy0]}else ev.tg=null;if(p>=.75)ev.fp=null;if(p>.75&&once('g'))fx({k:'txt',s:'¡ñam!',x:H.x,y:H.top-4,vy:-14,life:1,c:'#c8ff9a'});return{r:-dir*.25*(p>.5&&p<.85?1:0),sx:p>.75&&p<.85?1.08:1,sy:p>.75&&p<.85?1.08:1}}
 case'hide':{const k=Math.min(1,Math.min(p/.15,(1-p)/.15));if(p>.15&&p<.85&&Math.floor(p*20)%7===0&&R()<.1)fx({k:'txt',s:'…',x:e.x,y:H.top,vy:-8,life:.8});return{sy:1-.4*k,sx:1+.06*k,lift:-2*m*k}}
 case'box':{const s=Math.sin(time*18);if(s>.95&&R()<.4)fx({k:'ring',x:e.x+dir*sw*m*.55,y:H.y+4*m,life:.25,r:6,c:'rgba(255,255,255,.8)'});return{jx:dir*Math.max(0,s)*3*m,r:-dir*.12+(s*.05),lift:Math.abs(Math.sin(time*9))*2*m}}
 case'dust':{if(p>.2&&p<.8&&R()<.45){const tc=S.ter[e.tile]==='a'?'215,185,130':'150,115,75';fx({k:'smoke',x:H.x+dir*4,y:H.y,vx:-dir*(20+R()*40),vy:-50-R()*30,g:60,life:.9,r:8,c:tc})}return{r:-dir*.2*ease,sy:1+.04*ease}}
 case'knead':{const s=Math.floor(time*6)%2;if(once('kn'))fx({k:'heart',x:H.x,y:H.top-6,vy:-14,life:1.4,s:1.1,c:'#ff9ac0'});return{jy:-s*m*.8,r:dir*(s?.04:-.02),sy:.94}}
 case'rub':{if(once('r')){try{const x=e.tile%S.W,y=(e.tile/S.W)|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const i=(y+dy)*S.W+x+dx,d=S.deco[i];if(d&&DMAP[d]&&/arbol/.test(DMAP[d].g||'')){shake(i,2.5,a.d);ev.ti=i}}}catch(_){}}
   if(ev.ti!=null&&R()<.08){const X=tx0(ev.ti)+TS/2,Y=ty0(ev.ti);fx({k:'leaf',x:X+(R()-.5)*40,y:Y-20-R()*30,vy:22,vx:(R()-.5)*10,sw:2,swa:20,ph:R()*6,life:2,c:['#5aa040','#8ac050','#c8a040'][Math.floor(R()*3)]})}
   return{r:Math.sin(time*7)*.12,jy:-Math.abs(Math.sin(time*7))*2*m,flip:!e.flip}}
 }return null}
const _pose=poseOf;
poseOf=function(e,m,sw){const r=_pose(e,m,sw);
 try{if(e.av)return r;
  if(e.moving||e.sleep||e._lz||e._ro||!AMAP[e.id]){e._a5=null;return r}
  if(e._a5){if(time-e._a5.t0>e._a5.d){e._a5=null;e._a5n=time+8+R()*22}else if(!r)return poseAct(e,m,sw)}
  if(r)return r;
  if(e._a5n==null)e._a5n=time+3+R()*20;
  if(time>e._a5n){e._a5n=time+10+R()*25;startAct(e);if(e._a5)return poseAct(e,m,sw)}
 }catch(_){}return r};
try{const _bc=bigCat;bigCat=function(e,t){if(e._a5||e.sleep){e._ro=0;if(e._nr==null||e._nr<t+6)e._nr=t+6+R()*10}
 const was=e._ro;_bc(e,t);
 if(e._ro&&!was&&(e._lz||nightLv()>.6&&!(typeof NOCT!=='undefined'&&NOCT.has(e.id)))){e._ro=0;e._nr=t+15+R()*25}}}catch(_){}
window.ANIM50_ACT=(e,k)=>{e._a5={k,t0:time,d:DUR[k],fly:k==='frogfly'?{a:0}:null};e._a5e={}};

/* ---------- encima de los animales: moscas, lengua, sueños, corazones de pareja ---------- */
let loveT=0;
function entFX(g){
 ents.forEach(e=>{if(e.av||e._hid)return;const a=e._a5;
  if(a&&a.k==='flies'&&e._a5e.fl){const H=head(e);e._a5e.fl.forEach(f=>P(g,H.x+Math.cos(f.a)*f.r*(e.m||1)*.7,H.top+4+Math.sin(f.a*1.3)*f.r*.5*(e.m||1)*.7,Math.max(1.2,(e.m||1)*.6),()=>drawFly(g,0,0)))}
  if(a&&a.k==='frogfly'){const ev=e._a5e;if(ev.fp)P(g,ev.fp[0],ev.fp[1],1.4,()=>drawFly(g,0,0));if(ev.tg){g.strokeStyle='#e84a6a';g.lineWidth=2;g.beginPath();g.moveTo(ev.tg[0],ev.tg[1]);g.lineTo(ev.tg[2],ev.tg[3]);g.stroke();g.fillStyle='#e84a6a';g.fillRect(ev.tg[2]-2,ev.tg[3]-2,4,4)}}
  /* sueños mientras duermen: desactivado */
  if(false&&e.sleep){if(e._dr==null||time>e._dr.end+18+(hs(e.uid)%17)){e._dr={ic:DREAM[Math.floor(R()*DREAM.length)],t0:time+R()*20,end:0};e._dr.end=e._dr.t0+3.5}
   const d=e._dr;if(time>d.t0&&time<d.end){const H=head(e),q=(time-d.t0)/(d.end-d.t0),al=Math.min(1,q*6,(1-q)*5),bx=H.x+(e.flip?-16:16),by=H.top-18;g.globalAlpha=al;
    g.fillStyle='#ffffff';g.strokeStyle='#1a1424';g.lineWidth=2;[[H.x+(e.flip?-4:4),H.top-2,2],[H.x+(e.flip?-8:8),H.top-7,3]].forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke()});
    g.beginPath();g.ellipse(bx,by,13,10,0,0,7);g.fill();g.stroke();dreamIcon(g,bx,by+Math.sin(time*3)*1,d.ic);g.globalAlpha=1}}
  else e._dr=null});
 /* parejas de la misma especie que se quieren */
 if(time>loveT){loveT=time+4;const L=ents.filter(e=>!e.av&&!e._hid&&!busy(e)&&!e._a5&&landOK(e));
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(a.id!==b.id||Math.hypot(a.x-b.x,a.y-b.y)>70*(a.m||1))continue;if(R()<.35){const x=(a.x+b.x)/2,y=Math.min(head(a).top,head(b).top)-6;for(let q=0;q<3;q++)fx({k:'heart',x:x+(q-1)*8,y:y,vy:-18-q*4,vx:(q-1)*4,life:1.6+q*.2,s:1.2+.3*(q===1),t:-q*.25});a.flip=b.x<a.x;b.flip=a.x<b.x}i=L.length;break}}}

/* ---------- objetos y decoraciones ---------- */
const FLOR=new Set(['flores','tulipanes','lavanda','rosal','arbustoflor','girasoles','maceta','arcorosas','huerta']);
const PETAL={cerezo:['#ffc8dc','#f8a0c0'],jacaranda:['#b090f0','#9070d8'],flamboyan:['#ff6a3a','#e8402a'],glicina:['#c8a8ff','#a888f0']};
const LEAF={arceotonal:['#e8602a','#f0a030','#c83a20','#ffc050']};
const TREASURE=new Set(['tesoroabierto','pilamonedas','bolsamonedas','montanaoro','cofre_pirata']);
const EYES={gargola:'255,60,40',estatuadragon:'255,80,30',buhopiedra:'255,190,60',esfinge:'90,230,255',moai:'120,255,220'};
const GLINT=new Set(['escudo','armadura','armaduraoro','espadapiedra','ancla','caliz','trono','espejo','coronagigante','timon','estatuadorada']);
const BFC=['#ffd84a','#ff9ad0','#8ad8ff','#ffffff','#ffa64a','#c8a0ff'];
let GL=null;
function P(g,x,y,k,fn){g.save();g.translate(x,y);g.scale(k,k);fn();g.restore()}
function geo(i,d){const D=DMAP[d],m=D.m,X=tx0(i)+decoCX(d),Y=ty0(i)+TS-2,sp=dspr(d).c,k=m,dx=Math.round(X-17*m),dyy=Math.round(Y-33*m),b=sp.bb;
 return{X,Y,m,sp,dx,dyy,sz:Math.round(34*m),l:dx+b.l*k,r:dx+(b.r+1)*k,t:dyy+b.t*k,b:Y,cx:dx+(b.l+b.r+1)/2*k,w:(b.r-b.l+1)*k,h:Y-(dyy+b.t*k)}}
const OC={};function onceCyc(tag,i,per){const k=Math.floor((time+rn(i)*per)/per),key=tag+i;if(OC[key]===k)return false;OC[key]=k;return true}
function cycle(i,per,off){const q=(time+rn(i)*per+(off||0))%per;return q}
function decoFX(i,d,g){const G=geo(i,d),{l,r,t,b,cx:mx,w,h}=G,nl=nightLv(),sd=rn(i*7+1),K=Math.max(1.6,G.m*.85);
 /* 1 colmena: abejas */
 if(d==='colmena'){for(let j=0;j<5;j++){const a=time*(1.6+j*.3)+j*1.3,rr=w*.45+6+Math.sin(time*2+j)*4;P(g,mx+Math.cos(a)*rr,t+h*.45+Math.sin(a*1.3)*rr*.45,K*.8,()=>drawBee(g,0,0))}}
 /* 2 flores: mariposas que se posan */
 else if(FLOR.has(d)&&sd<.75){const per=16,q=cycle(i,per),c=BFC[Math.floor(sd*60)%BFC.length],sx=mx+(sd-.5)*w*.4,sy=t+h*.2;let x,y,op;
  if(q<3){const u=q/3,s=1-u;x=sx+s*90*(sd<.4?-1:1)+Math.sin(u*9)*6;y=sy-s*60+Math.sin(u*12)*5;op=Math.floor(time*12)%2}else if(q<10){x=sx;y=sy;op=Math.sin(time*2.5+i)>.2}else if(q<13){const u=(q-10)/3;x=sx+u*90*(sd<.4?1:-1)+Math.sin(u*9)*6;y=sy-u*70;op=Math.floor(time*12)%2}else return;
  }
 /* 3 casita de pájaros y nido: pajarito que entra y sale */
 else if(d==='casapajaros'||d==='nido'){const per=13,q=cycle(i,per),f=sd<.5,hx=mx,hy=d==='nido'?t+3:t+h*.42,c=['#6a4a3a','#4a6ab8','#c8503a'][Math.floor(sd*3)];
  if(q<2){const u=q/2;P(g,hx+(1-u)*120*(f?1:-1),hy-(1-u)*80+Math.sin(u*PI)*-10,K,()=>drawBird(g,0,0,f,c,true))}
  else if(q<7){const hop=Math.abs(Math.sin(time*5))*(Math.sin(time*1.3+i)>.3?3:0);P(g,hx,hy-hop-2*K,K,()=>drawBird(g,0,0,Math.floor((time+i)/1.7)%2===0,c,false));if(d==='nido'&&Math.floor(time*2)%5===0&&R()<.03)fx({k:'note',x:hx,y:hy-10,vy:-16,life:1,c:'#fff',two:false})}
  else if(q<9){const u=(q-7)/2;P(g,hx-u*120*(f?1:-1),hy-u*80-2*K,K,()=>drawBird(g,0,0,!f,c,true))}}
 /* 4 espantapájaros: cuervos que se posan y salen espantados */
 else if(false&&d==='espantapajaros'){const per=18,q=cycle(i,per);const Q=[[l+w*.1,t+h*.3],[r-w*.1,t+h*.3]];
  if(q<2.5){const u=q/2.5;Q.forEach(([x,y],j)=>P(g,x+(1-u)*(j?120:-120),y-(1-u)*90,K,()=>drawBird(g,0,0,j===0?false:true,'#24242c',true)))}
  else if(q<9)Q.forEach(([x,y],j)=>P(g,x,y-(Math.sin(time*4+j)>.85?2:0)-2*K,K,()=>drawBird(g,0,0,j===1,'#24242c',false)));
  else if(q<9.15&&onceCyc('ep',i,per)){shake(i,2,1);for(let k=0;k<6;k++)fx({k:'feather',sc:K*.8,x:mx+(R()-.5)*w*.6,y:t+h*.3,vx:(R()-.5)*40,vy:-10,g:20,sw:3,swa:20,ph:R()*6,life:1.6,c:'#24242c'});Q.forEach(([x,y],j)=>fx({k:'bird',x,y,vx:(j?1:-1)*(110+R()*30),vy:-80,life:1.5,c:'#24242c',sc:K}))}}
 /* 5 pozo de los deseos: brillo y estrellitas */
 else if(d==='pozo'){const q=cycle(i,8);if(q<1.6){const a=Math.sin(PI*q/1.6),gr=g.createRadialGradient(mx,t+h*.35,1,mx,t+h*.35,w*.6);gr.addColorStop(0,`rgba(180,230,255,${.5*a})`);gr.addColorStop(1,'rgba(180,230,255,0)');g.fillStyle=gr;g.fillRect(mx-w*.6,t+h*.35-w*.6,w*1.2,w*1.2);if(R()<.25)fx({k:'star',sc:K*.6,x:mx+(R()-.5)*w*.5,y:t+h*.35,vy:-30-R()*20,life:1.1,s:3+R()*2,c:['#fff6b0','#b8ecff','#ffd0f0'][Math.floor(R()*3)]})}}
 /* 6 campana y gong: suenan y largan ondas */
 else if(d==='campana'||d==='gong'){const per=d==='gong'?14:11,q=cycle(i,per);if(q<.05&&(!window._a5bell||window._a5bell[i]!==Math.floor((time+rn(i)*per)/per))){(window._a5bell=window._a5bell||{})[i]=Math.floor((time+rn(i)*per)/per);shake(i,d==='gong'?1.5:3,1.6);for(let k=0;k<3;k++){fx({k:'ring',x:mx,y:t+h*.4,life:1,r:30,a0:-.8,a1:.8,t:-k*.25,c:'rgba(255,240,180,.8)'});fx({k:'ring',x:mx,y:t+h*.4,life:1,r:30,a0:PI-.8,a1:PI+.8,t:-k*.25,c:'rgba(255,240,180,.8)'})}fx({k:'note',sc:K*.6,x:mx+8,y:t-4,vy:-18,vx:6,life:1.4,c:'#ffe66a',two:true})}}
 /* 7 arpa y glorieta: musiquita */
 else if(d==='arpa'||d==='kiosco'){if(R()<.022)fx({k:'note',sc:K*.6,x:mx+(R()-.5)*w*.5,y:t+h*.2,vy:-16,vx:(R()-.5)*8,sw:4,swa:14,ph:R()*6,life:1.8,c:NOTEC[Math.floor(R()*5)],two:R()<.35})}
 /* 8 reloj de sol: la sombra gira con la hora */
 else if(d==='relojsol'&&nl<.5){const hr=hour(),an=PI+(Math.max(6,Math.min(19,hr))-6)/13*PI,cx0=mx,cy0=t+h*.14,L=w*.42;g.save();g.fillStyle='rgba(30,20,40,.6)';g.beginPath();g.moveTo(cx0,cy0);g.lineTo(cx0+Math.cos(an-.1)*L,cy0+Math.sin(an-.1)*L*.35);g.lineTo(cx0+Math.cos(an+.1)*L,cy0+Math.sin(an+.1)*L*.35);g.closePath();g.fill();g.restore()}
 /* 9 telescopio: estrellas fugaces de noche */
 else if(d==='telescopio'&&nl>.4){const q=cycle(i,9);if(q<1)POST.push(()=>{const u=q,x=mx-60+u*120,y=t-20+u*35;g.strokeStyle=`rgba(255,255,230,${.8*(1-u)})`;g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x-30*K*.6,y-9*K*.6);g.stroke();drawStar(g,x,y,4*K*.6,'#ffffff')})}
 /* 10 globo aerostático: llamarada del quemador */
 else if(d==='globo'){const q=cycle(i,5);if(q<.9){const a=Math.sin(PI*q/.9),y=t+h*.62+bobOf(i,d);g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(mx,y,1,mx,y,10+a*8);gr.addColorStop(0,`rgba(255,220,120,${.9*a})`);gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(mx-20,y-20,40,40);g.fillStyle=`rgba(255,200,80,${a})`;g.fillRect(mx-2,y-4-a*6,4,6+a*6);g.fillStyle=`rgba(255,255,200,${a})`;g.fillRect(mx-1,y-2-a*3,2,4);g.restore()}}
 /* 11 buzón: llega una carta */
 else if(d==='buzon'){const q=cycle(i,17);if(q<2.2){const u=q/2.2,x=mx-140*(1-u)+Math.sin(u*10)*4,y=t+h*.3-70*(1-u)*(1-u)-Math.sin(u*PI)*20;P(g,x,y,K*.9,()=>drawLetter(g,0,0,u))}else if(q<2.3&&R()<.6)fx({k:'star',x:mx,y:t+h*.3,vy:-20,life:.6,s:4,c:'#fff6b0'})}
 /* 12 árbol frutal: se cae una fruta */
 else if(d==='frutal'){const q=cycle(i,12);if(q<.05&&(!G.f||1)){const k=Math.floor((time+rn(i)*12)/12);window._a5fr=window._a5fr||{};if(window._a5fr[i]!==k){window._a5fr[i]=k;shake(i,1.2,.8);fx({k:'fruit',x:mx+(R()-.5)*w*.5,y:t+h*.3,vy:0,g:420,life:2.6,floor:b-2,c:R()<.5?'#e8303a':'#ffb030',vx2:(R()<.5?-1:1)*20})}}}
 /* 13 árboles en flor: pétalos */
 else if(PETAL[d]){if(R()<.035){const C=PETAL[d];fx({k:'petal',sc:K*.7,x:mx+(R()-.5)*w*.7,y:t+h*(.15+R()*.35),vy:14+R()*10,vx:8,sw:2,swa:16,ph:R()*6,rs:1+R()*2,fs:3+R()*3,life:3.2,c:C[Math.floor(R()*C.length)]})}}
 /* 14 arce otoñal: hojas */
 else if(LEAF[d]){if(R()<.025){const C=LEAF[d];fx({k:'leaf',sc:K*.7,x:mx+(R()-.5)*w*.7,y:t+h*(.15+R()*.35),vy:16+R()*10,vx:6,sw:2.2,swa:22,ph:R()*6,life:3.4,c:C[Math.floor(R()*C.length)]})}}
 /* 15 árbol de Navidad: lucecitas */
 else if(d==='arbolnavidad'){const C=['#ff4a4a','#ffd84a','#4ad8ff','#7aff6a','#ff8ad8'];for(let k=0;k<12;k++){const v=rn(i*31+k),u=rn(i*17+k*3),yy=t+h*(.18+v*.62),half=w*.42*(.15+v*.85),x=mx+(u-.5)*2*half*.8,on=Math.sin(time*3+k*1.9)>-.2;if(!on)continue;g.fillStyle=C[k%5];g.fillRect(Math.round(x)-2,Math.round(yy)-2,4,4);if(nl>.3){const col=C[k%5];POST.push(()=>{g.save();g.globalCompositeOperation='lighter';g.fillStyle=col+'66';g.beginPath();g.arc(x,yy,7,0,7);g.fill();g.fillStyle=col;g.fillRect(Math.round(x)-2,Math.round(yy)-2,4,4);g.restore()})}}}
 /* 16 muñeco de nieve: copitos */
 else if(d==='muneco'){if(R()<.05)fx({k:'snow',sc:K*.6,x:mx+(R()-.5)*w*1.4,y:t-10,vy:16+R()*8,sw:2,swa:10,ph:R()*6,life:2.4,s:R()<.3?3:2})}
 /* 17 caldero: burbujas que revientan */
 else if(d==='caldero'){if(R()<.08)fx({k:'bub',sc:K*.7,x:mx+(R()-.5)*w*.4,y:t+h*.3,vy:-14,life:.9})}
 /* 18 tesoros: monedas saltarinas */
 else if(TREASURE.has(d)){if(R()<.012){const s=R()<.5?-1:1;fx({k:'coin',sc:K*.7,x:mx+(R()-.5)*w*.3,y:t+h*.3,vx:s*(18+R()*18),vy:-90-R()*40,g:300,life:.9})}}
 /* 19 dragón dormido: ronquidos */
 else if(d==='dragondormido'){if(R()<.012)fx({k:'zz',sc:K*.7,x:mx+w*.25,y:t+h*.3,vy:-14,vx:6,life:1.8});if(R()<.02)fx({k:'smoke',x:mx+w*.35,y:t+h*.55,vx:12,vy:-8,life:1.2,r:8,c:'190,190,200'})}
 /* 20 estatuas: ojos que brillan de noche */
 else if(EYES[d]&&nl>.35){const c=EYES[d],bl=(time+sd*9)%6<.15,ey=t+h*(d==='moai'?.28:.2),dx2=w*(d==='buhopiedra'?.16:.1);if(!bl)POST.push(()=>{g.save();g.globalCompositeOperation='lighter';[-1,1].forEach(s=>{const x=mx+s*dx2,gr=g.createRadialGradient(x,ey,0,x,ey,7);gr.addColorStop(0,`rgba(${c},${.9*nl})`);gr.addColorStop(1,`rgba(${c},0)`);g.fillStyle=gr;g.fillRect(x-7,ey-7,14,14);g.fillStyle=`rgba(${c},1)`;g.fillRect(Math.round(x)-2,Math.round(ey)-1,4,3)});g.restore()})}
 /* 21 cañón: dispara confeti */
 else if(d==='canon'){const per=16,q=cycle(i,per),k=Math.floor((time+rn(i)*per)/per);window._a5cn=window._a5cn||{};if(q<.1&&window._a5cn[i]!==k){window._a5cn[i]=k;shake(i,2.5,.6);const ox=r-2,oy=t+h*.3;for(let j=0;j<5;j++)fx({k:'smoke',x:ox,y:oy,vx:30+R()*30,vy:-10-R()*10,life:1,r:9,c:'210,210,215'});for(let j=0;j<26;j++){const an=-PI/4+(R()-.5)*1.1,v=120+R()*100;fx({k:'confetti',sc:K*.6,x:ox,y:oy,vx:Math.cos(an)*v,vy:Math.sin(an)*v,g:160,life:1.6,c:['#ff4a6a','#ffd84a','#4ad8ff','#7aff6a','#c890ff'][j%5]})}fx({k:'txt',s:'¡pum!',x:ox+10,y:oy-8,vy:-14,life:1})}}
 /* 22 metales: destello que cruza */
 else if(GLINT.has(d)){const q=cycle(i,7);if(q<.7)glint(g,G,q/.7)}
 /* 23 portal estelar: espiral de estrellas */
 else if(d==='portalestelar'){for(let k=0;k<8;k++){const u=((time*.4+k/8)%1),an=u*PI*4+k,rr=(1-u)*w*.4,x=mx+Math.cos(an)*rr,y=t+h*.45+Math.sin(an)*rr*.8;g.globalAlpha=u;drawStar(g,x,y,2+u*2,k%2?'#d8b0ff':'#b8f0ff')}g.globalAlpha=1}
 /* 24 velas: llamitas que titilan y humito */
 else if(d==='velas'){if(R()<.02)fx({k:'smoke',x:mx+(R()-.5)*w*.5,y:t,vy:-14,life:1.4,r:4,c:'220,220,225'})}
 /* 25 faro: haz de luz giratorio de noche */
 if((d==='faro'||d==='faroislote')&&nl>.2)POST.push(()=>{const ly=t+h*.12,an=time*.9+i,c=Math.cos(an),L=170*G.m/2.5;g.save();g.globalCompositeOperation='lighter';const dir=c>0?1:-1,len=L*(.25+.75*Math.abs(c)),a=.28*nl*(.4+.6*Math.abs(c));const gr=g.createLinearGradient(mx,ly,mx+dir*len,ly);gr.addColorStop(0,`rgba(255,245,190,${a})`);gr.addColorStop(1,'rgba(255,245,190,0)');g.fillStyle=gr;g.beginPath();g.moveTo(mx,ly-3);g.lineTo(mx+dir*len,ly-16-Math.abs(c)*8);g.lineTo(mx+dir*len,ly+16+Math.abs(c)*8);g.lineTo(mx,ly+3);g.closePath();g.fill();g.fillStyle=`rgba(255,250,210,${.7*nl})`;g.beginPath();g.arc(mx,ly,4,0,7);g.fill();g.restore()})}
function drawLetter(g,x,y,u){g.save();g.translate(x,y);g.rotate(Math.sin(u*14)*.25);g.fillStyle='#fffaf0';g.fillRect(-6,-4,12,8);g.strokeStyle='#b8a888';g.lineWidth=1;g.strokeRect(-5.5,-3.5,11,7);g.beginPath();g.moveTo(-6,-4);g.lineTo(0,1);g.lineTo(6,-4);g.stroke();g.fillStyle='#e8303a';g.fillRect(-1,0,2,2);g.restore()}
function glint(g,G,u){const c=GL||(GL=document.createElement('canvas'));c.width=G.sz;c.height=G.sz;const q=c.getContext('2d');q.clearRect(0,0,G.sz,G.sz);q.imageSmoothingEnabled=false;q.drawImage(G.sp,0,0,G.sz,G.sz);q.globalCompositeOperation='source-in';const x=-G.sz*.4+u*G.sz*1.8,gr=q.createLinearGradient(x-14,0,x+14,G.sz*.5);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,255,.75)');gr.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=gr;q.fillRect(0,0,G.sz,G.sz);g.drawImage(c,G.dx,G.dyy)}

/* ===== más vida en las decoraciones: visitantes, bichitos y detalles ===== */
const TREEG=d=>{const D=DMAP[d];return D&&/arbol/.test(D.g||'')};
const SQUIR=new Set(['arbol','pino','abedul','olivo','frutal','eucalipto','arceotonal','sauce']);
const PERCH=new Set(['banco','bancotronco','estatua','postedeluz','cartel','tronco','toco','apacheta','columnarota','columnajonica','obelisco','buzon','lena','barril','carretilla','mesapicnic','banquito','espadapiedra','relojsol','moai','esfinge','totem','urna','anfora','gnomo','conejopiedra','buhopiedra']);
const LAMP=new Set(['farol','postedeluz','farolaceite','farolsolar','faroluna','linternapiedra','farolpapel','farolchino','antorcha','antorchaazul','farolpirata','calabazaluz','guirnalda','farolflotante']);
const FISHY=new Set(['coral','algas','barco','anfora','almejaperla','coralluz','caracola','ancla','estatuasirena','columnarota']);
const DRINK=new Set(['bebedero','banopajaros','comederoaves','comedero','pozo']);
const SPORE=new Set(['hongo','hongoluz','mariquita','hadas']);
const ROCK=new Set(['piedra','roca_sol','piedritas','meteorito']);
const HAY=new Set(['heno','carreta','granero','lena']);
const EMBER=new Set(['fogata','parrilla','brasero','caldero','volcan']);
const ST={};
function nearAnimal(x,y,r){try{return ents.some(e=>!e.av&&Math.hypot(e.x-x,e.y-y)<r)}catch(_){return false}}
/* un visitante que llega volando, se queda y se va (antes si se le acerca un animal) */
function visitor(i,key,per,stay,x,y,K,col,g){const s=ST[key+i]||(ST[key+i]={ph:rn(i*13+key.length)*per,gone:-1});const q=(time+s.ph)%per,cy=Math.floor((time+s.ph)/per),f=rn(i+cy)<.5;
 if(s.gone===cy)return;if(q<1.6){const u=q/1.6,e=1-u;P(g,x+e*120*(f?1:-1),y-e*90-Math.sin(u*PI)*10,K,()=>drawBird(g,0,0,f,col,true));return}
 if(q<1.6+stay){if(nearAnimal(x,y+20,34)){s.gone=cy;fx({k:'bird',x,y,vx:(f?-1:1)*130,vy:-90,life:1.4,c:col,sc:K});return}
  const pk=Math.sin(time*2.3+i)>.75;P(g,x,y-(pk?0:0),K,()=>drawBird(g,0,pk?1:0,Math.floor((time+i)/2.3)%2===0,col,false));return}
 if(q<3.2+stay){const u=(q-1.6-stay)/1.6;P(g,x-u*120*(f?1:-1),y-u*90,K,()=>drawBird(g,0,0,!f,col,true))}}
const SQA=["..o.o....","..ooo....",".oheho...",".ohhho...","..oho..tt",".ohbho.tTt","ohhbhhotTt","ohhbhho.Tt","ohhhhhotTt",".ohhho.tT.",".o.h.o.tt.","....ottt..","....oTo..."];
const SQC={o:'#3a2010',h:'#b8682a',b:'#e8b888',e:'#111',t:'#8a4a1a',T:'#d8884a'};
function drawSquirrel(){}function _old_drawSquirrel(g,x,y,up){x=Math.round(x)-4;y=Math.round(y)-6;const R2=up?SQA:SQA.slice().reverse();R2.forEach((row,yy)=>{for(let xx=0;xx<row.length;xx++){const c=SQC[row[xx]];if(c){g.fillStyle=c;g.fillRect(x+xx,y+yy,1,1)}}})}
function drawLizard(){}function _old_drawLizard(g,x,y,f){x=Math.round(x);y=Math.round(y);const d=f?-1:1;g.fillStyle='#1a3010';g.fillRect(x-6,y-2,12,4);g.fillStyle='#5ab84a';g.fillRect(x-5,y-1,10,2);g.fillRect(x+d*5,y-2,3,3);g.fillRect(x-d*9,y,5,1);g.fillStyle='#3a8a30';g.fillRect(x-3,y+1,1,2);g.fillRect(x+2,y+1,1,2);g.fillStyle='#111';g.fillRect(x+d*6,y-1,1,1)}
function drawMouse(){}function _old_drawMouse(g,x,y,f){x=Math.round(x);y=Math.round(y);const d=f?-1:1;g.fillStyle='#3a3440';g.fillRect(x-4,y-3,8,5);g.fillStyle='#9a94a4';g.fillRect(x-3,y-2,6,3);g.fillRect(x+d*3,y-3,3,3);g.fillStyle='#f0b0c0';g.fillRect(x+d*2,y-5,2,2);g.fillRect(x+d*5,y-1,1,1);g.fillStyle='#111';g.fillRect(x+d*4,y-2,1,1)}
function drawFish(){}function _old_drawFish(g,x,y,f,c){x=Math.round(x);y=Math.round(y);const d=f?-1:1;g.fillStyle=c;g.fillRect(x-3,y-1,6,3);g.fillRect(x-d*5,y-2,2,5);g.fillStyle='#fff';g.fillRect(x+d*2,y-1,1,1)}
function drawDragonfly(){}function _old_drawDragonfly(g,x,y){x=Math.round(x);y=Math.round(y);g.fillStyle='#2a8ad8';g.fillRect(x-5,y,10,2);g.fillStyle='#1a4a8a';g.fillRect(x+4,y-1,2,3);const o=Math.floor(time*30)%2;g.fillStyle=o?'rgba(220,240,255,.85)':'rgba(220,240,255,.4)';g.fillRect(x-2,y-3-o,3,3);g.fillRect(x+1,y-3-o,3,3);g.fillRect(x-2,y+2+o,3,2);g.fillRect(x+1,y+2+o,3,2)}
function drawFrog(){}function _old_drawFrog(g,x,y){x=Math.round(x);y=Math.round(y);g.fillStyle='#1a3a10';g.fillRect(x-5,y-4,10,6);g.fillStyle='#5ac040';g.fillRect(x-4,y-3,8,4);g.fillRect(x-4,y-5,2,2);g.fillRect(x+2,y-5,2,2);g.fillStyle='#111';g.fillRect(x-4,y-5,1,1);g.fillRect(x+3,y-5,1,1);g.fillStyle='#8ae070';g.fillRect(x-2,y,4,1)}
function decoLife(i,d,g){const G=geo(i,d),{l,r,t,b,cx:mx,w,h}=G,nl=nightLv(),K=Math.max(1.6,G.m*.85),hr=hour(),wet=S.ter[i]==='w';
 /* árboles: pajarito que sale volando de la copa y ardilla que sube y baja */
 if(TREEG(d)&&!wet){const q=cycle(i,23);if(q<.08&&onceCyc('tb',i,23)&&nl<.5){fx({k:'bird',x:mx+(rn(i)-.5)*w*.4,y:t+h*.3,vx:(R()<.5?-1:1)*(100+R()*40),vy:-70,life:1.6,c:['#6a4a3a','#4a6ab8','#c8503a','#e0c040'][Math.floor(R()*4)],sc:K*.9});shake(i,1.2,.6);for(let k=0;k<3;k++)fx({k:'leaf',sc:K*.6,x:mx+(R()-.5)*w*.5,y:t+h*.35,vy:18,vx:(R()-.5)*20,sw:2,swa:16,ph:R()*6,life:2,c:'#6ab04a'})}
  if(SQUIR.has(d)&&nl<.5&&rn(i*3)<.6){const q2=cycle(i,31,7);if(q2<5){const ty=b-6,tt=t+h*.55,u=q2<2?q2/2:q2<3?1:1-(q2-3)/2,y=ty+(tt-ty)*u;P(g,mx+2*K,y,K*.7,()=>drawSquirrel(g,0,0,q2<3))}}}
 /* bancos, estatuas, postes: palomas que se posan y se van si pasa un animal */
 if(PERCH.has(d)&&!wet&&nl<.6){visitor(i,'pv',19+rn(i)*8,6+rn(i*2)*5,mx+(rn(i*5)-.5)*w*.3,t+2,K*.85,rn(i*9)<.5?'#8a8a9a':null,g)}
 /* faroles: polillas de noche */
 if(LAMP.has(d)&&nl>.3){const ly=t+h*(d==='postedeluz'?.12:.25);POST.push(()=>{for(let k=0;k<3;k++){const a=time*(3+k)+k*2+i,rr=8+k*4;g.fillStyle=`rgba(255,250,230,${.8*nl})`;g.fillRect(Math.round(mx+Math.cos(a)*rr),Math.round(ly+Math.sin(a*1.7)*rr*.6),2,2)}})}
 /* cueva: ojitos de noche y murciélagos al anochecer */
 if(d==='cueva'){if(nl>.35){const bl=(time+i)%5<.18;if(!bl)POST.push(()=>{g.fillStyle=`rgba(255,220,90,${nl})`;g.fillRect(Math.round(mx-5),Math.round(t+h*.6),3,2);g.fillRect(Math.round(mx+3),Math.round(t+h*.6),3,2)})}
  if(hr>=18.5&&hr<21&&R()<.01)fx({k:'bat',x:mx,y:t+h*.55,vx:(R()-.5)*120,vy:-60-R()*30,life:2.2,sc:K*.8})}
 /* agua: pececitos alrededor del coral y las algas */
 if(FISHY.has(d)){for(let k=0;k<2;k++){const a=time*(.7+k*.25)*(k?1:-1)+i+k*3,rx=w*.5+6,x=mx+Math.cos(a)*rx,y=b-8+Math.sin(a)*6-k*6;const f=Math.sin(a)*(k?1:-1)>0;g.globalAlpha=.85;P(g,x,y,K*.6,()=>drawFish(g,0,0,f,['#ff9a3a','#4ad8ff','#ffe04a'][(i+k)%3]));g.globalAlpha=1}}
 /* nenúfares: libélula y una rana que viene a sentarse */
 if(d==='nenufar'||d==='nenufarluz'){const a=time*1.3+i;P(g,mx+Math.cos(a)*w*.5+Math.sin(time*7)*2,t-14+Math.sin(a*2)*6,K*.6,()=>drawDragonfly(g,0,0));
  const q=cycle(i,17);if(q>3&&q<11){P(g,mx-w*.1,b-12-(q<3.4?Math.sin((q-3)/.4*PI)*14:0),K*.6,()=>drawFrog(g,0,0))}if(false){fx({k:'ring',x:mx,y:b-6,life:.8,r:22,c:'rgba(220,240,255,.8)'});for(let k=0;k<6;k++)fx({k:'dirt',x:mx,y:b-8,vx:(R()-.5)*60,vy:-50-R()*30,g:240,life:.5,c:'rgba(220,240,255,.9)'})}}
 /* hongos: esporas brillantes */
 if(SPORE.has(d)&&R()<.04){const p={k:'spore',x:mx+(R()-.5)*w*.6,y:t+h*.3,vy:-8-R()*6,sw:2,swa:8,ph:R()*6,life:2.6,c:d==='hongoluz'||d==='hadas'?'#b8ffe0':'#fff0c0'};if(nl>.3)p.glow=1;fx(p)}
 if(false&&d==='mariquita'){const a=time*.8+i,x=mx+Math.cos(a)*w*.28,y=t+h*.2+Math.abs(Math.sin(a))*3;P(g,x,y,K*.7,()=>{g.fillStyle='#111';g.fillRect(-3,-2,6,5);g.fillStyle='#e8302a';g.fillRect(-2,-2,4,4);g.fillStyle='#111';g.fillRect(0,-2,1,4);g.fillRect(-2,-1,1,1);g.fillRect(1,0,1,1)})}
 /* rocas: lagartija que sale a tomar sol de día */
 if(ROCK.has(d)&&nl<.4&&rn(i*7)<.7){const q=cycle(i,26,3);if(q<12){const f=rn(i)<.5,sx=f?r+14:l-14,tx=mx,ty=t+4,u=q<2?q/2:q<10?1:1-(q-10)/2,x=sx+(tx-sx)*u,y=(b-4)+(ty-(b-4))*Math.min(1,u*1.2);const pu=q>2&&q<10&&Math.sin(time*3+i)>.8;P(g,x,y-(pu?2:0),K*.95,()=>drawLizard(g,0,0,f?(q<10):(q>=10)))}}
 /* heno, carreta, granero, leña: ratoncito que se asoma */
 if(HAY.has(d)&&!wet){const q=cycle(i,15,5);if(q<4){const pk=q<.5?q/.5:q>3.5?(4-q)/.5:1,f=rn(i)<.5,x=f?l+4:r-4;P(g,x+(f?-1:1)*pk*6,b-6,K*.95,()=>drawMouse(g,0,0,!f));}
  if(wx()==='viento'&&R()<.08)fx({k:'dirt',x:mx+(R()-.5)*w*.5,y:t+h*.4,vx:60+R()*40,vy:-10,g:20,life:1.2,c:'#e8c860'})}
 /* fogatas y braseros: chispas que suben */
 if(EMBER.has(d)&&R()<.12)fx({k:'ember',x:mx+(R()-.5)*w*.25,y:t+h*.35,vx:(R()-.5)*12+(wx()==='viento'?30:0),vy:-40-R()*30,sw:5,swa:10,ph:R()*6,life:1+R()*.6});
 /* bebederos y comederos: pajaritos que vienen a tomar o picotear */
 if(DRINK.has(d)&&nl<.5){visitor(i,'dr',16+rn(i)*6,5,mx+(rn(i*5)-.3)*w*.3,t+h*.35,K*.8,null,g)}
 /* cucha: ronquiditos */
 if(d==='casaperro'&&R()<.01)fx({k:'zz',sc:K*.6,x:mx+w*.1,y:t+h*.45,vy:-12,vx:5,life:1.8});
 /* gnomo y conejito de piedra: guiño con destello */
 if((d==='gnomo'||d==='conejopiedra')&&cycle(i,9)<.06&&onceCyc('gw',i,9))fx({k:'star',x:mx+w*.12,y:t+h*.3,life:.6,s:5,c:'#fffbe0',sc:K*.6});
 /* frasco de luciérnagas: salen de noche y vuelven */
 if(d==='luciernagas'&&nl>.3){POST.push(()=>{for(let k=0;k<5;k++){const a=time*(.6+k*.13)+k*1.7,rr=10+((k*7)%14)+Math.sin(time+k)*6,x=mx+Math.cos(a)*rr,y=t+h*.3+Math.sin(a*1.4)*rr*.7,al=(Math.sin(time*3+k*2)+1)/2;const gr=g.createRadialGradient(x,y,0,x,y,8);gr.addColorStop(0,`rgba(220,255,120,${.7*al})`);gr.addColorStop(1,'rgba(220,255,120,0)');g.fillStyle=gr;g.fillRect(x-8,y-8,16,16);g.fillStyle=`rgba(250,255,200,${al})`;g.fillRect(Math.round(x),Math.round(y),2,2)}})}
 /* cactus: florcita que se abre de día */
 if(d==='cactus'){const op=Math.max(0,Math.min(1,(hr-7)/2))*Math.max(0,Math.min(1,(19-hr)/2));if(op>0)P(g,mx,t+2,K*.5*op,()=>{g.fillStyle='#ff6aa8';g.fillRect(-4,-2,8,3);g.fillRect(-2,-4,4,7);g.fillStyle='#ffe04a';g.fillRect(-1,-1,2,2)})}
 /* témpano: brillitos de hielo */
 if(d==='hielo'&&R()<.03)fx({k:'star',x:mx+(R()-.5)*w*.6,y:t+R()*h*.6,life:.7,s:4,c:'#e8f8ff',sc:K*.5});
 /* viento: banderas, molinetes y veletas se sacuden */
 if(wx()==='viento'&&/^(estandarte|molinete|veleta|sombrilla|carpa|globitos|farolchino|hamaca|columpio)$/.test(d)&&R()<.02)shake(i,2.5,1.2);
}
/* objetos que se mueven enteros: pelota que rebota, huevo que tiembla, globo que flota, subibaja */
function bobOf(i,d){if(d==='globo')return Math.round(Math.sin(time*1.1+i)*4);return 0}
const _dd=drawDeco;
drawDeco=function(i,d){let tr=null;try{
  if(d==='pelota'){const q=cycle(i,9);if(q<1.4){const hops=[[0,.55,16],[.55,.95,8],[.95,1.2,3]];for(const[a,b,hh]of hops)if(q>=a&&q<b){const u=(q-a)/(b-a);tr={y:-Math.sin(PI*u)*hh,r:(q/1.4)*PI*2*(rn(i)<.5?1:-1),sx:u<.08||u>.92?1.12:1,sy:u<.08||u>.92?.86:1}}}}
  else if(d==='huevodorado'){const q=cycle(i,10);if(q<1.3){tr={r:Math.sin(time*30)*.09*Math.sin(PI*q/1.3)};if(R()<.15)fx({k:'star',x:tx0(i)+decoCX(d)+(R()-.5)*20,y:ty0(i)+TS-20-R()*20,vy:-16,life:.6,s:3,c:'#fff2a0'})}}
  else if(d==='globo')tr={y:bobOf(i,d)};
  else if(d==='subibaja'){tr={r:Math.sin(time*1.6+i)*.12,piv:1}}
 }catch(_){tr=null}
 if(tr){const D=DMAP[d],X=tx0(i)+decoCX(d),Y=ty0(i)+TS-2,py=tr.piv?Y-12*D.m:Y;cx.save();cx.translate(X,py+(tr.y||0));cx.rotate(tr.r||0);cx.scale(tr.sx||1,tr.sy||1);cx.translate(-X,-py);try{_dd(i,d)}finally{cx.restore()}}
 else _dd(i,d);
 try{if(S.own[i]){decoFX(i,d,cx);decoLife(i,d,cx)}}catch(e){if(!window._a5err){window._a5err=1;console.warn('anim50 deco',d,e)}}};

/* fruta que cae y rebota (partícula con piso) */
const _step=stepFX;
function stepAll(dt){FX.forEach(p=>{if(p.k==='fruit'){p.vy+=p.g*dt;p.y+=p.vy*dt;if(p.y>=p.floor){p.y=p.floor;if(Math.abs(p.vy)>60)p.vy=-p.vy*.4;else{p.vy=0;p.vx=p.vx2}p.g=p.vy===0&&p.y>=p.floor?0:420}p.x+=(p.vx||0)*dt;p.t+=dt}});FX=FX.filter(p=>p.k!=='fruit'||p.t<p.life);
 const keep=FX.filter(p=>p.k==='fruit');FX=FX.filter(p=>p.k!=='fruit');_step(dt);FX=FX.concat(keep)}
function drawFruit(g){FX.forEach(p=>{if(p.k!=='fruit')return;g.globalAlpha=Math.min(1,(p.life-p.t)*2);const x=Math.round(p.x),y=Math.round(p.y);g.fillStyle='#2a1a10';g.fillRect(x-4,y-7,8,8);g.fillStyle=p.c;g.fillRect(x-3,y-6,6,6);g.fillStyle='rgba(255,255,255,.6)';g.fillRect(x-2,y-5,2,2);g.fillStyle='#4a9a3a';g.fillRect(x,y-9,2,3);g.globalAlpha=1})}

const _draw=draw;
draw=function(){_draw.apply(this,arguments);try{const n=performance.now()/1000,dt=Math.min(.05,n-(lastT||n));lastT=n;stepAll(dt);try{POST.forEach(f=>f())}catch(_){}POST=[];entFX(cx);drawFruit(cx);drawFX(cx)}catch(e){if(!window._a5err2){window._a5err2=1;console.warn('anim50',e)}}};
window.ANIM50={FX:()=>FX,options};
/* ---------- colas de los anfibios: bien marcadas y con más movimiento ---------- */
try{const FIX={salamandra:{back:[11,18],front:[19,26],tail:{x1:10,px:10,py:6},ly:9,_r:{t:9,b:[11,17,9],f:[19,25,9],h:[26,7]}},salamandratigre:{back:[10,16],front:[18,25],tail:{x1:10,px:10,py:5},ly:8,_r:{t:9,b:[10,15,8],f:[18,24,8],h:[25,7]}}};
 /* etiqueta bien cada píxel (cola, patas, cabeza, cuerpo) para que la cola se mueva entera */
 const relabel=(id,r)=>{const o=IMGSPR[id],b=atob(o.d),w=o.w,h=o.h;let pm='';for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(!b.charCodeAt(i+3)){pm+='.';continue}
   pm+=x<=r.t?'T':(y>=r.b[2]&&x>=r.b[0]&&x<=r.b[1])?'B':(y>=r.f[2]&&x>=r.f[0]&&x<=r.f[1])?'F':(x>=r.h[0]&&y<=r.h[1])?'H':'C'}return pm};
 const AMPH={salamandra:[30,16],salamandratigre:[30,16],salamandragigante:[22,12],proteo:[30,16],ajolote:[26,14]};
 const purge=id=>{try{window.FRAMECLR&&FRAMECLR(id)}catch(_){}try{Object.keys(SPRW).forEach(k=>{if(k.split('|')[0]===id)delete SPRW[k]})}catch(_){}try{for(const k in BB)if(k===id)delete BB[k]}catch(_){}};
 Object.keys(AMPH).forEach(id=>{const I=typeof IMGSPR!=='undefined'&&IMGSPR[id];if(!I||!I.a)return;const a=I.a;if(FIX[id]){const F=FIX[id];a.pm=relabel(id,F._r);Object.assign(a,{back:F.back,front:F.front,tail:F.tail,ly:F.ly})}a.lizw=AMPH[id][0];a.lizi=AMPH[id][1];delete a._q;purge(id)})}catch(e){console.warn('anfibios',e)}

}catch(e){console.warn('anim50',e)}})();
