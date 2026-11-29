/* 📖 ÁLBUM DE FIGURITAS EN INGLÉS (se guarda en la Casa de Amigos)
   - Una PÁGINA por tema (UNITS que no son frases) con las palabras que tienen buen dibujo (picW, sin np), sin repetir palabras.
   - Cómo se consiguen figuritas:
       · APRENDIENDO: acertar la palabra en 3 días distintos (S.alb.pg[en]=[días,últimoDía]) → figurita nueva.
       · SOBRES: cada parada del camino terminada (advance) da 1 sobre de 3 figuritas de palabras que ya practicó (S.hist).
   - REPETIDAS: 5 repetidas = 1 figurita que le falte, a elección (solo de temas que ya practicó). Las repetidas NO dan gemas.
   - PREMIOS (definidos con el dueño 29/11): página completa 💎150 + ⭐10 + cinta · 1/3 de página = festejo + 1 sobre extra ·
     cada 50 figuritas = 💎200 + medalla · ✨ brillante: 1 de cada 10 figuritas nuevas.
   - ARTE: ALB_ART[en] = 'img/alb/<archivo>.webp' cuando llegan las imágenes de ChatGPT; si no hay, se usa el emoji en el marco.
   Estado: S.alb = {own:{en:1|2(brillante)}, rep:{en:n}, pg:{en:[días,día]}, packs:n, done:{pág:1}, third:{pág:1}, m50:n, init:1} */
(function(){
var ALB_ART={}; /* se completa cuando llegan las figuritas dibujadas */
var ALB_UI={}; /* arte del álbum (tapa, marco, sobre…) cuando llega: {cover:'img/alb/cover.webp', ...} */
var PAGES=null;
function pages(){ if(PAGES)return PAGES; var seen={}; PAGES=[];
 UNITS.forEach(function(u,ui){ if(u.isP)return; var ws=[];
  try{ picW(u.w).forEach(function(w){ if(!w||w.np||!w.e||!w.en||seen[w.en])return; seen[w.en]=1; ws.push(w); }); }catch(e){}
  if(ws.length>=3)PAGES.push({n:u.n,u:ui,w:ws}); });
 return PAGES; }
function A(){ if(!S.alb)S.alb={own:{},rep:{},pg:{},packs:0,done:{},third:{},m50:0}; var a=S.alb; ['own','rep','pg','done','third'].forEach(function(k){ if(!a[k])a[k]={}; });
 if(!a.init){ /* primera vez: le regalamos las figuritas de las palabras que ya domina (sin gemas, para no inflar) */
  a.init=1; var h=S.hist||{}; pages().forEach(function(P){ P.w.forEach(function(w){ var x=h[w.en]; if(x&&x[0]>=4&&x[0]>=x[1]*2)a.own[w.en]=1; }); });
  var n=count(); a.m50=Math.floor(n/50); pages().forEach(function(P,i){ var c=pageCount(P); if(c===P.w.length)a.done[i]=1; if(c>=Math.ceil(P.w.length/3))a.third[i]=1; });
  a.packs=Math.max(a.packs||0,2); try{save();}catch(e){} }
 return a; }
function count(){ var a=S.alb||{own:{}}; return Object.keys(a.own).length; }
function pageCount(P){ var a=S.alb||{own:{}}; return P.w.filter(function(w){return a.own[w.en];}).length; }
function practiced(w){ return !!(S.hist&&S.hist[w.en]); }
function pageOpen(P){ return P.w.some(practiced)||P.w.some(function(w){return (S.alb||{own:{}}).own[w.en];}); }
function totalW(){ return pages().reduce(function(s,P){return s+P.w.length;},0); }
function repTotal(){ var r=A().rep; return Object.keys(r).reduce(function(s,k){return s+r[k];},0); }
function esc(t){ return String(t).replace(/'/g,''); }
function art(w){ return ALB_ART[w.en]?'<img src="'+ALB_ART[w.en]+'" alt="">':'<b class="ab-emo">'+w.e+'</b>'; }
function stickerHTML(w,shiny,cls){ return '<div class="ab-st'+(shiny?' shiny':'')+(cls?' '+cls:'')+'"><div class="ab-pic">'+art(w)+'</div><span class="ab-w">'+w.en+'</span>'+(shiny?'<i class="ab-glint"></i>':'')+'</div>'; }

/* ⭐ entrega de una figurita (por aprender, sobre o canje). Devuelve 'new' | 'rep' */
function give(w,src,forceShiny){ var a=A(); if(a.own[w.en]){ a.rep[w.en]=(a.rep[w.en]||0)+1; return 'rep'; }
 var shiny=forceShiny||((count()+1)%10===0); a.own[w.en]=shiny?2:1; checkRewards(w); return 'new'; }
function pageOf(w){ var P=pages(); for(var i=0;i<P.length;i++)if(P[i].w.indexOf(w)>=0||P[i].w.some(function(x){return x.en===w.en;}))return i; return -1; }
var QUEUE=[];
function checkRewards(w){ var a=A(), i=pageOf(w); if(i<0)return; var P=pages()[i], c=pageCount(P);
 if(!a.third[i]&&c>=Math.ceil(P.w.length/3)){ a.third[i]=1; a.packs++; QUEUE.push({t:'third',p:P}); }
 if(!a.done[i]&&c>=P.w.length){ a.done[i]=1; S.gems=(S.gems||0)+150; S.stars=(S.stars||0)+10; QUEUE.push({t:'page',p:P}); }
 var m=Math.floor(count()/50); if(m>(a.m50||0)){ a.m50=m; S.gems=(S.gems||0)+200; S.medals=(S.medals||0)+1; QUEUE.push({t:'m50',n:m*50}); } }
function flushQueue(){ if(!QUEUE.length)return; var q=QUEUE.shift(); try{ sWin(); burst(120); }catch(e){}
 if(q.t==='third')toast('🎉 ¡Ya tenés 1/3 de la página '+q.p.n+'! Ganaste 1 sobre 🎁');
 if(q.t==='page')toast('🏅 ¡Página '+q.p.n+' completa! +💎150 +⭐10');
 if(q.t==='m50')toast('🃏 ¡'+q.n+' figuritas en tu álbum! +💎200 y una medalla 🏅');
 try{save();}catch(e){} if(QUEUE.length)setTimeout(flushQueue,2600); }

/* 🧠 APRENDER: acertar en 3 días distintos → figurita */
var _mark=window.markWord;
window.markWord=function(w,ok){ var r=_mark.apply(this,arguments); try{ if(ok&&w&&w.en){ var a=A(), p=a.pg[w.en]||[0,''], d=dkey(); if(p[1]!==d){ p[0]++; p[1]=d; a.pg[w.en]=p; }
  if(p[0]>=3&&!a.own[w.en]){ var P=pages(), hit=null; for(var i=0;i<P.length&&!hit;i++)P[i].w.forEach(function(x){ if(x.en===w.en)hit=x; });
   if(hit){ give(hit,'learn'); toast('🃏 ¡Figurita nueva para tu álbum: '+hit.e+' '+hit.en+'!'); setTimeout(flushQueue,2400); } } } }catch(e){} return r; };
/* 🎁 SOBRES: cada parada del camino terminada da 1 sobre */
var _adv=window.advance;
window.advance=function(){ var r=_adv.apply(this,arguments); try{ A().packs++; save(); }catch(e){} return r; };

/* ===== PANTALLA DEL ÁLBUM ===== */
var OV=null, VIEW='index', CUR=0;
window.openAlbum=function(){ try{sTap();}catch(e){} A(); if(OV)OV.remove(); OV=document.createElement('div'); OV.className='ab-ov'; document.body.appendChild(OV); VIEW='index'; draw(); };
function close(){ if(OV){OV.remove();OV=null;} try{ if(window.renderHome&&document.getElementById('s-home').classList.contains('on'))renderHome(); }catch(e){} albBadge(); }
function head(t){ var a=A(), rt=repTotal();
 return '<div class="ab-top"><button class="ab-x" id="alX">✕</button><div class="ab-tt">'+t+'</div>'
  +'<button class="ab-pk'+(a.packs?' has':'')+'" id="alPk">🎁<span>'+a.packs+'</span></button>'
  +'<button class="ab-rp'+(rt>=5?' has':'')+'" id="alRp">🔁<span>'+rt+'</span></button></div>'; }
function draw(){ if(!OV)return; var a=A(), P=pages(), h='';
 if(VIEW==='index'){ var n=count(), T=totalW();
  h+=head('📖 Mi álbum');
  h+='<div class="ab-cover">'+(ALB_UI.cover?'<img src="'+ALB_UI.cover+'" alt="">':'<div class="ab-cv-emo">📖🦊✨</div>')+'<div class="ab-cv-t"><b>'+n+'</b> de '+T+' figuritas<div class="ab-bar"><i style="width:'+Math.round(n/T*100)+'%"></i></div><small>Cada 50 figuritas: 💎200 · Página completa: 💎150 + ⭐10</small></div></div>';
  h+='<div class="ab-pages">'+P.map(function(Pg,i){ var c=pageCount(Pg), open=pageOpen(Pg);
   return '<button class="ab-pg'+(open?'':' lock')+(a.done[i]?' done':'')+'" data-i="'+i+'"><span class="ab-pg-e">'+(open?Pg.w[0].e:'🔒')+'</span><b>'+Pg.n+'</b><small>'+(open?c+'/'+Pg.w.length:'Llegá a este tema')+'</small>'+(a.done[i]?'<i class="ab-rib">🏅</i>':'')+'<em style="width:'+Math.round(c/Pg.w.length*100)+'%"></em></button>'; }).join('')+'</div>';
 } else if(VIEW==='page'){ var Pg=P[CUR], c=pageCount(Pg);
  h+=head(Pg.n+' <small>'+c+'/'+Pg.w.length+'</small>');
  h+='<div class="ab-paper'+(a.done[CUR]?' done':'')+'">'+(a.done[CUR]?'<div class="ab-done">🏅 ¡Página completa!</div>':'')+'<div class="ab-grid">'+Pg.w.map(function(w,k){ var o=a.own[w.en];
   return o?'<button class="ab-slot got" data-k="'+k+'">'+stickerHTML(w,o===2)+'</button>':'<button class="ab-slot" data-k="'+k+'"><span class="ab-sil">'+w.e+'</span><span class="ab-num">'+(k+1)+'</span></button>'; }).join('')+'</div>'
   +'<div class="ab-nav"><button class="btn ghost" id="alPrev"'+(CUR<=0?' disabled':'')+'>←</button><button class="btn ghost" id="alIdx">📖 Índice</button><button class="btn ghost" id="alNext"'+(CUR>=P.length-1?' disabled':'')+'>→</button></div></div>';
 }
 OV.innerHTML='<div class="ab-box">'+h+'</div>';
 OV.querySelector('#alX').onclick=function(){ try{sTap();}catch(e){} if(VIEW==='page'){VIEW='index';draw();} else close(); };
 OV.querySelector('#alPk').onclick=openPack; OV.querySelector('#alRp').onclick=openTrade;
 OV.querySelectorAll('.ab-pg').forEach(function(b){ b.onclick=function(){ var i=+b.dataset.i; if(!pageOpen(P[i])){ try{sBad();}catch(e){} toast('🔒 Esta página se abre cuando llegues a "'+P[i].n+'" en el camino'); return; } try{sTap();}catch(e){} CUR=i; VIEW='page'; draw(); }; });
 OV.querySelectorAll('.ab-slot').forEach(function(b){ b.onclick=function(){ var w=P[CUR].w[+b.dataset.k]; if(a.own[w.en]){ say(w.en,0.85); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); toast(w.e+' '+w.en+' = '+w.es); }
  else { try{sBad();}catch(e){} toast('Todavía no la tenés. Acertala en 3 días distintos o buscala en un sobre 🎁'); } }; });
 var pv=OV.querySelector('#alPrev'), nx=OV.querySelector('#alNext'), ix=OV.querySelector('#alIdx');
 if(pv)pv.onclick=function(){ for(var i=CUR-1;i>=0;i--)if(pageOpen(P[i])){CUR=i;draw();return;} };
 if(nx)nx.onclick=function(){ for(var i=CUR+1;i<P.length;i++)if(pageOpen(P[i])){CUR=i;draw();return;} toast('🔒 Las páginas que siguen se abren avanzando en el camino'); };
 if(ix)ix.onclick=function(){ VIEW='index'; draw(); };
}
/* 🎁 abrir un sobre: 3 figuritas de palabras que ya practicó (más chance de las que le faltan) */
function openPack(){ var a=A(); if(!a.packs){ try{sBad();}catch(e){} toast('🎁 Ganás un sobre en cada parada del camino que terminás'); return; }
 var pool=[]; pages().forEach(function(P){ P.w.forEach(function(w){ if(practiced(w)||a.own[w.en])pool.push(w); }); });
 if(pool.length<3){ toast('Practicá un poco más en el camino para abrir sobres 🙂'); return; }
 a.packs--; var miss=pool.filter(function(w){return !a.own[w.en];}), got=[];
 for(var k=0;k<3;k++){ var src=(miss.length&&Math.random()<0.6)?miss:pool, w=src[(Math.random()*src.length)|0]; miss=miss.filter(function(x){return x!==w;}); var r=give(w,'pack'); got.push({w:w,r:r}); }
 try{save();}catch(e){}
 var box=document.createElement('div'); box.className='ab-pack';
 box.innerHTML='<div class="ab-pack-in"><div class="ab-env" id="alEnv">'+(ALB_UI.pack?'<img src="'+ALB_UI.pack+'" alt="">':'🎁')+'<small>Tocá para abrir</small></div><div class="ab-cards" id="alCards"></div><button class="btn teal" id="alPkOk" style="display:none">¡Pegarlas! 📖</button></div>';
 OV.appendChild(box);
 box.querySelector('#alEnv').onclick=function(){ this.classList.add('open'); try{sWin();burst(60);}catch(e){} var cs=box.querySelector('#alCards');
  got.forEach(function(g,i){ setTimeout(function(){ var d=document.createElement('div'); d.className='ab-card '+g.r; d.innerHTML=stickerHTML(g.w,a.own[g.w.en]===2&&g.r==='new')+'<span class="ab-tag">'+(g.r==='new'?'¡NUEVA!':'Repetida')+'</span>'; cs.appendChild(d); say(g.w.en,0.85); if(i===2)box.querySelector('#alPkOk').style.display=''; },350+i*900); }); };
 box.querySelector('#alPkOk').onclick=function(){ box.remove(); draw(); setTimeout(flushQueue,300); };
}
/* 🔁 canje: 5 repetidas = 1 figurita que le falte (a elección, de temas que ya practicó) */
function openTrade(){ var a=A(), rt=repTotal();
 var miss=[]; pages().forEach(function(P){ if(!pageOpen(P))return; P.w.forEach(function(w){ if(!a.own[w.en]&&practiced(w))miss.push(w); }); });
 var box=document.createElement('div'); box.className='ab-pack';
 box.innerHTML='<div class="ab-pack-in tr"><h2>🔁 Canje de repetidas</h2><p>Tenés <b>'+rt+'</b> repetidas. <b>5 repetidas = 1 figurita</b> que te falte.</p>'
  +(rt>=5&&miss.length?'<div class="ab-tr-grid">'+miss.slice(0,60).map(function(w,i){return '<button class="ab-tr" data-i="'+i+'"><span>'+w.e+'</span><small>'+w.es+'</small></button>';}).join('')+'</div>'
   :'<p class="ab-tr-no">'+(rt<5?'Te faltan '+(5-rt)+' repetidas para canjear. Salen en los sobres 🎁':'¡No te falta ninguna de los temas que practicaste! 🎉')+'</p>')
  +'<button class="btn ghost" id="alTrX">Cerrar</button></div>';
 OV.appendChild(box); box.querySelector('#alTrX').onclick=function(){ box.remove(); };
 box.querySelectorAll('.ab-tr').forEach(function(b){ b.onclick=function(){ var w=miss[+b.dataset.i]; var need=5;
  Object.keys(a.rep).sort(function(x,y){return a.rep[y]-a.rep[x];}).forEach(function(k){ while(need>0&&a.rep[k]>0){ a.rep[k]--; need--; } if(!a.rep[k])delete a.rep[k]; });
  give(w,'trade'); try{save();sWin();burst(80);}catch(e){} say(w.en,0.85); box.remove(); draw(); toast('🔁 ¡Canjeaste! Nueva figurita: '+w.e+' '+w.en); setTimeout(flushQueue,2400); }; });
}
/* insignia en el botón de la Casa */
function albBadge(){ var b=document.getElementById('hmAlbN'); if(!b)return; var a=S.alb, n=a?(a.packs||0):0; b.textContent=n; b.style.display=n?'':'none'; }
window.albBadge=albBadge; window.albumPages=pages; window.albumGive=give;
document.addEventListener('DOMContentLoaded',function(){ setTimeout(albBadge,500); });
setInterval(function(){ try{ if(S&&S.name){ A(); albBadge(); } }catch(e){} },4000);
})();
