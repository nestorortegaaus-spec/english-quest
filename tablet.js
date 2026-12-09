/* Modo tablet: en tablets de 7" y 10" en vertical, la app se ve como una columna de celular chiquita.
   Acá le decimos al navegador que el ancho "lógico" de la página es más chico (meta viewport),
   así el propio navegador agranda todo (como un pellizco de zoom). Los toques, arrastres y canvas
   siguen funcionando igual porque todo queda en las mismas coordenadas.
   En celulares y en horizontal no cambia nada. */
(function(){
 var BW=470, BH=860, MAX=1.7, BASE='', cur='';
 function m(){ return document.querySelector('meta[name=viewport]'); }
 function fit(){
  var mt=m(); if(!mt)return; if(!BASE)BASE=mt.getAttribute('content');
  var sw=screen.width, sh=screen.height;
  if(window.matchMedia&&matchMedia('(orientation: landscape)').matches&&sw<sh){ var t=sw; sw=sh; sh=t; }
  var z=Math.min(sw/BW, sh/BH, MAX), c=BASE;
  if(z>=1.08&&sh>sw) c='width='+Math.round(sw/z)+', user-scalable=no';
  if(c!==cur){ cur=c; mt.setAttribute('content',c); document.documentElement.classList.toggle('tablet',c!==BASE); }
 }
 window.eqTablet=function(){ return cur!==BASE; };
 fit(); window.addEventListener('resize',function(){ clearTimeout(fit.t); fit.t=setTimeout(fit,150); });
 window.addEventListener('orientationchange',function(){ setTimeout(fit,300); });
})();
