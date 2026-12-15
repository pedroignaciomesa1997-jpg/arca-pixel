/* snorkel dibujado en Gemini para la tarjeta con mascota de agua */
(function(){try{const im=new Image();im.src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAXCAYAAAD+4+QTAAAB7UlEQVR4XrVV7ZGDIBBdnWsAS8ASsAQtwStBS0hKSAtJCUkJSQmhhLMEKcGbx2YVjHq5H74ZhgRh3348FqKdMPyYQUyne3AopUYCYBcS51wSOr8LiVJ6/0jm2CUSIhfxfG0VHmHXdUnW2tVtzjnqui6qAZGK9s8+MqAOrTUOvw7AMxyUmaE1GwMRIGQ43z81Jbn19t/S1TSHoWkaoRtnMciz83PXsXGllB/GmIHluxGJ6PtwvY/hHqsiefZDpJY1VHlGkoEwkrEmnCJD9elEpTHejlFE5YcEQH06e5LbsaWsmIqfwjjrWnLOAIGNRfInmroO9jjqr9rbTsEsORYUWZIsESAdGI8NtU1QlLcsjpSLp0aFGK1prQZwCAVGOpZwud3GZaWIfs6svNS5LuHB362X7Tsux9arCSSY26pY3AfAMOzlLd+hUcIgwgZ4OU9Hlef+QoqM4SWIsC5AFFJ0ELyi8DbfLqPWKFasc7lssh7+B1l4KeXbooQF063lTgq+kDQkkN+SHslG+GABq70LBxCVr5Pl9jAH5AknmCR+Q9x/9c8RyX1izN8MAaLACF/HzS4cAp4OZ/Qlji5p484rTdGry8aRfUzCh4kUdxwa7o0ny74f1D8nobiHo2zmwGKut9A38dPqUfIrMDcu+AUFaAQootjgIQAAAABJRU5ErkJggg==';
window.SNORKDX=1;window.SNORKDY=-1;
window.SNORKDRAW=function(g,ax,ay,AB,bob,t){if(!im.complete||!im.width)return;
 const hy=Math.round(ay-AB*33/34)+bob,ey=hy+Math.round(AB*.285)+5,ox=Math.round(ax)-11+SNORKDX,oy=ey-12+SNORKDY;
 g.imageSmoothingEnabled=false;const sw=Math.round(Math.sin(t*1.3));
 /* el tubo sigue derecho hasta la superficie */
 for(let y=0;y<oy+1;y++){g.drawImage(im,21,3,2,1,ox+21+(y<oy-6?sw:0),y,2,1)}
 g.drawImage(im,ox,oy);
 if(Math.floor(t*1.2)%3===0){const by=oy-((t*30)%Math.max(10,oy));g.fillStyle='rgba(230,250,255,.8)';g.fillRect(ox+21,Math.round(by),2,2)}};
}catch(e){console.warn('snork',e)}})();
