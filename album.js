/* 📖 ÁLBUM DE FIGURITAS EN INGLÉS (se guarda en la Casa de Amigos)
   - SOLO figuritas DIBUJADAS (arte de ChatGPT en img/alb/<palabra>.webp, lista ALB_HAS). Nada de emojis (pedido del dueño):
     el álbum crece a medida que llegan hojas nuevas de figuritas. PARA SUMAR: recortar la hoja a img/alb/ y agregar las palabras a ALB_HAS.
   - Una PÁGINA por tema (UNITS que no son frases), con las palabras de ese tema que ya tienen dibujo.
   - Cómo se consiguen figuritas:
       · APRENDIENDO: acertar la palabra en 3 días distintos (S.alb.pg[en]=[días,últimoDía]; cuenta aunque todavía no tenga dibujo,
         y cuando llega el dibujo se le da sola).
       · SOBRES: cada parada del camino terminada (advance) da 1 sobre de 3 figuritas de palabras que ya practicó (S.hist).
   - REPETIDAS: 5 repetidas = 1 figurita que le falte, a elección (solo de temas que ya practicó). Las repetidas NO dan gemas.
   - PREMIOS (definidos con el dueño 29/11): página completa 💎150 + ⭐10 + medalla dorada · 1/3 de página = festejo + 1 sobre extra ·
     cada 50 figuritas = 💎200 + medalla (página: 💎50 + ⭐3; aprender = 5 días; 1 sobre cada 3 paradas, ajustado 29/11) · ✨ brillante (marco dorado): 1 de cada 10 figuritas nuevas.
   Estado: S.alb = {own:{en:1|2(brillante)}, rep:{en:n}, pg:{en:[días,día]}, packs:n, done:{unidad:1}, third:{unidad:1}, m50:n, v:2} */
(function(){
var ALB_HAS=('dog cat bird fish horse cow lion rabbit apple banana bread milk egg cheese water cake '
 +'red blue green yellow black white orange purple one two three four five six seven eight '
 +'mom dad sister brother baby grandma grandpa family head hand eye ear nose mouth foot hair '
 +'run jump eat sleep play read sing walk house car ball book chair bed door tree '
 +'shirt pants dress shoes hat socks jacket glasses pencil notebook school teacher backpack paper scissors ruler '
 +'sun rain snow cloud wind hot cold rainbow bus train plane boat bike truck taxi rocket '
 +'soccer swimming tennis basketball skating skiing volleyball gymnastics hospital store beach farm castle library kitchen bedroom '
 +'monkey elephant giraffe zebra bear penguin grapes strawberry watermelon carrot tomato corn lemon write draw cook '
 +'flower sea mountain moon star leaf volcano tiger happy sad angry scared tired surprised silly calm '
 +'climb wash listen doctor police_officer farmer pilot firefighter artist astronaut vet doll kite teddy_bear puzzle yo_yo '
 +'blocks robot dice skateboard balloon bee ant butterfly spider ladybug snail worm mosquito cricket beetle pig '
 +'sheep goat chicken rooster duck turkey chick bull mouse whale shark octopus crab dolphin seal shrimp squid lobster shell tooth tongue lips leg arm '
 +'finger nail brain heart bone eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty cup plate spoon fork knife pot glass bowl salt '
 +'chopsticks butter honey juice tea pancakes croissant donut waffle cookie cereal scarf gloves boots cap crown tie shorts swimsuit sandals ring sofa window light_bulb '
 +'mirror clock key toilet bathtub stairs broom hamburger hot_dog fries sandwich taco spaghetti rice salad popcorn meat potato onion garlic broccoli lettuce cucumber pepper '
 +'eggplant mushroom avocado pear peach cherry pineapple mango kiwi coconut melon blueberries green_apple ten thirty forty fifty sixty seventy eighty ninety one_hundred guitar piano '
 +'drum trumpet violin saxophone microphone headphones radio music phone computer camera television battery keyboard video_game email printer flashlight park airport bank church stadium museum '
 +'cinema hotel factory gas_station desert forest island rock cactus palm_tree sunflower rose tulip fire kangaroo crocodile snake hippo rhino camel gorilla wolf deer sloth '
 +'dinosaur dragon unicorn ghost alien monster wizard fairy mermaid vampire day night morning calendar birthday alarm_clock christmas halloween easter fireworks '
 +'twenty_one twenty_five thirty_three thirty_eight forty_six fifty_two sixty_four seventy_seven eighty_five ninety_nine math science art history geography homework '
 +'test crayon calculator pen medicine bandage toothbrush soap shower vaccine wheelchair germ '
 +'helicopter ambulance fire_truck police_car motorcycle scooter tractor ship canoe traffic_light telescope ufo galaxy shooting_star comet planet earth satellite space lightning tornado fog umbrella snowman '
 +'thermometer storm ice sunrise wave ice_cream chocolate candy lollipop cupcake pie pudding birthday_cake cookie_jar shaved_ice party gift candle confetti pi_ata invitation clown magic costume').split(' ');
var UI='img/alb/ui_';
function slug(en){ return String(en).toLowerCase().replace(/[^a-z0-9]+/g,'_'); }
function hasArt(w){ return ALB_HAS.indexOf(slug(w.en))>=0; }
function artSrc(w){ return 'img/alb/'+slug(w.en)+'.webp'; }
var PAGES=null;
function pages(){ if(PAGES)return PAGES; var seen={}; PAGES=[];
 UNITS.forEach(function(u,ui){ if(u.isP)return; var ws=[];
  (u.w||[]).forEach(function(w){ if(!w||!w.en||seen[w.en]||!hasArt(w))return; seen[w.en]=1; ws.push(w); });
  if(ws.length)PAGES.push({n:u.n,u:ui,w:ws}); });
 return PAGES; }
function allW(){ var o=[]; pages().forEach(function(P){ o=o.concat(P.w); }); return o; }
function A(){ if(!S.alb)S.alb={own:{},rep:{},pg:{},packs:0,done:{},third:{},m50:0}; var a=S.alb; ['own','rep','pg','done','third'].forEach(function(k){ if(!a[k])a[k]={}; });
 if(a.v!==2){ /* primera vez (o pasaje desde la versión con emojis): regalo de las que ya domina, sin gemas, y se recalculan las metas */
  var h=S.hist||{}; allW().forEach(function(w){ var x=h[w.en]; if(x&&x[0]>=8&&x[0]>=x[1]*3)a.own[w.en]=a.own[w.en]||1; });
  a.done={}; a.third={}; pages().forEach(function(P){ var c=pageCount(P); if(c===P.w.length)a.done[P.u]=1; if(c>=Math.ceil(P.w.length/3))a.third[P.u]=1; });
  a.m50=Math.floor(count()/50); if(!a.init)a.packs=Math.max(a.packs||0,2); a.init=1; a.v=2; try{save();}catch(e){} }
 /* palabras que ya aprendió (3 días) y ahora tienen dibujo nuevo: se pegan solas */
 allW().forEach(function(w){ var p=a.pg[w.en]; if(p&&p[0]>=LEARN_DAYS&&!a.own[w.en]){ a.own[w.en]=1; } });
 return a; }
function count(){ var a=S.alb||{own:{}}; return allW().filter(function(w){return a.own[w.en];}).length; }
function pageCount(P){ var a=S.alb||{own:{}}; return P.w.filter(function(w){return a.own[w.en];}).length; }
function practiced(w){ return !!(S.hist&&S.hist[w.en]); }
function pageOpen(P){ var a=S.alb||{own:{}}; return P.w.some(function(w){ return practiced(w)||a.own[w.en]; }); }
function repTotal(){ var r=A().rep; return Object.keys(r).reduce(function(s,k){return s+r[k];},0); }
function q(t){ return String(t).replace(/'/g,''); }
function sticker(w,shiny){ return '<div class="ab-st'+(shiny?' shiny':'')+'"><img class="ab-fr" src="'+UI+(shiny?'gold':'frame')+'.webp" alt=""><img class="ab-art" src="'+artSrc(w)+'" alt=""><span class="ab-w">'+w.en+'</span>'+(shiny?'<i class="ab-glint"></i>':'')+'</div>'; }

/* ⭐ entrega de una figurita. Devuelve 'new' | 'rep' */
function give(w){ var a=A(); if(a.own[w.en]){ a.rep[w.en]=(a.rep[w.en]||0)+1; return 'rep'; }
 var shiny=(count()+1)%10===0; a.own[w.en]=shiny?2:1; checkRewards(w); return 'new'; }
function pageOf(w){ var P=pages(); for(var i=0;i<P.length;i++)if(P[i].w.some(function(x){return x.en===w.en;}))return P[i]; return null; }
var QUEUE=[], LEARN_DAYS=5, PAGE_GEMS=50, PAGE_STARS=3, STOPS_PER_PACK=9; /* ajustes del dueño 29/11: más días para aprenderla, menos sobres y 1/3 de gemas por página */
function checkRewards(w){ var a=A(), P=pageOf(w); if(!P)return; var c=pageCount(P);
 if(!a.third[P.u]&&c>=Math.ceil(P.w.length/3)&&c<P.w.length){ a.third[P.u]=1; a.packs++; QUEUE.push({t:'third',p:P}); }
 if(!a.done[P.u]&&c>=P.w.length){ a.done[P.u]=1; a.third[P.u]=1; S.gems=(S.gems||0)+PAGE_GEMS; S.stars=(S.stars||0)+PAGE_STARS; QUEUE.push({t:'page',p:P}); }
 var m=Math.floor(count()/50); if(m>(a.m50||0)){ a.m50=m; S.gems=(S.gems||0)+200; S.medals=(S.medals||0)+1; QUEUE.push({t:'m50',n:m*50}); } }
function flushQueue(){ if(!QUEUE.length)return; var x=QUEUE.shift(); try{save();}catch(e){}
 if(x.t==='third'){ try{sWin();burst(60);}catch(e){} toast('🎉 ¡Ya tenés 1/3 de la página "'+x.p.n+'"! Ganaste 1 sobre 🎁'); if(QUEUE.length)setTimeout(flushQueue,2600); return; }
 var ov=document.createElement('div'); ov.className='ab-prize';
 ov.innerHTML='<div class="ab-prize-in"><img src="'+UI+(x.t==='page'?'badge':'chest')+'.webp" alt=""><h2>'+(x.t==='page'?'¡Página "'+x.p.n+'" completa!':'¡'+x.n+' figuritas!')+'</h2><div class="rewpill">'+(x.t==='page'?'💎 +'+PAGE_GEMS+' · ⭐ +'+PAGE_STARS:'💎 +200 · 🏅 Medalla')+'</div><button class="btn teal" id="abPrOk">¡Genial! 🎉</button></div>';
 document.body.appendChild(ov); try{sWin();burst(160);}catch(e){} ov.querySelector('#abPrOk').onclick=function(){ ov.remove(); if(OV)draw(); setTimeout(flushQueue,300); }; }

/* 🧠 APRENDER: acertar en 3 días distintos → figurita (si ya tiene dibujo) */
var _mark=window.markWord;
window.markWord=function(w,ok){ var r=_mark.apply(this,arguments); try{ if(ok&&w&&w.en){ var a=A(), p=a.pg[w.en]||[0,''], d=dkey(); if(p[1]!==d){ p[0]++; p[1]=d; a.pg[w.en]=p; }
  if(p[0]>=LEARN_DAYS&&!a.own[w.en]){ var hit=allW().find(function(x){return x.en===w.en;});
   if(hit){ give(hit); toast('🃏 ¡Figurita nueva para tu álbum: '+hit.en+'!'); setTimeout(flushQueue,2400); } } } }catch(e){} return r; };
/* 🎁 SOBRES: cada parada del camino terminada da 1 sobre */
var _adv=window.advance;
window.advance=function(){ var r=_adv.apply(this,arguments); try{ var a=A(); a.stops=(a.stops||0)+1; if(a.stops%STOPS_PER_PACK===0)a.packs++; save(); }catch(e){} /* 1 sobre cada 3 paradas */ return r; };

/* ===== PANTALLA DEL ÁLBUM ===== */
var OV=null, VIEW='index', CUR=0;
window.openAlbum=function(){ try{sTap();}catch(e){} A(); if(OV)OV.remove(); OV=document.createElement('div'); OV.className='ab-ov'; document.body.appendChild(OV); VIEW='index'; draw(); };
function close(){ if(OV){OV.remove();OV=null;} albBadge(); }
function head(t){ var a=A(), rt=repTotal();
 return '<div class="ab-top"><button class="ab-x" id="abX">'+(VIEW==='page'?'←':'✕')+'</button><div class="ab-tt">'+t+'</div>'
  +'<button class="ab-pk'+(a.packs?' has':'')+'" id="abPk"><img src="'+UI+'pack.webp" alt=""><span>'+a.packs+'</span></button>'
  +'<button class="ab-rp'+(rt>=5?' has':'')+'" id="abRp">🔁<span>'+(rt>=5?'¡Canje!':Math.min(rt,5)+'/5')+'</span></button></div>'; }
function draw(){ if(!OV)return; var a=A(), P=pages(), h='';
 if(VIEW==='index'){ var n=count(), T=allW().length;
  h+=head('Mi álbum');
  h+='<div class="ab-cover"><img src="'+UI+'cover.webp" alt=""><div class="ab-cv-t"><b>'+n+'</b><span>de '+T+' figuritas</span><div class="ab-bar"><i style="width:'+Math.round(n/Math.max(1,T)*100)+'%"></i></div><small>¡Pronto llegan figuritas nuevas!</small></div></div>';
  h+='<div class="ab-pages">'+P.map(function(Pg,i){ var c=pageCount(Pg), open=pageOpen(Pg), done=a.done[Pg.u];
   return '<button class="ab-pg'+(open?'':' lock')+(done?' done':'')+'" data-i="'+i+'"><div class="ab-book"><img class="ab-bk" src="'+UI+'paper.webp" alt=""><img class="ab-bk-art" src="'+artSrc(Pg.w[0])+'" alt="">'+(open?'':'<span class="ab-lock">🔒</span>')+(done?'<img class="ab-rib" src="'+UI+'badge.webp" alt="">':'')+'</div><b>'+Pg.n+'</b><small>'+(open?c+' / '+Pg.w.length:'Llegá a este tema')+'</small><em><i style="width:'+Math.round(c/Pg.w.length*100)+'%"></i></em></button>'; }).join('')+'</div>';
 } else { var Pg=P[CUR], c=pageCount(Pg);
  h+=head(Pg.n+' <small>'+c+'/'+Pg.w.length+'</small>');
  h+='<div class="ab-paper'+(a.done[Pg.u]?' done':'')+'">'+(a.done[Pg.u]?'<img class="ab-done" src="'+UI+'badge.webp" alt="">':'')+'<div class="ab-grid">'+Pg.w.map(function(w,k){ var o=a.own[w.en];
   return o?'<button class="ab-slot got" data-k="'+k+'">'+sticker(w,o===2)+'</button>':'<button class="ab-slot" data-k="'+k+'"><img class="ab-sil" src="'+artSrc(w)+'" alt=""><span class="ab-num">'+(k+1)+'</span></button>'; }).join('')+'</div>'
   +'<div class="ab-nav"><button class="btn ghost" id="abPrev">← Anterior</button><button class="btn ghost" id="abNext">Siguiente →</button></div></div>';
 }
 OV.innerHTML='<div class="ab-box">'+h+'</div>';
 OV.querySelector('#abX').onclick=function(){ try{sTap();}catch(e){} if(VIEW==='page'){VIEW='index';draw();} else close(); };
 OV.querySelector('#abPk').onclick=openPack; OV.querySelector('#abRp').onclick=openTrade;
 OV.querySelectorAll('.ab-pg').forEach(function(b){ b.onclick=function(){ var i=+b.dataset.i; if(!pageOpen(P[i])){ try{sBad();}catch(e){} toast('🔒 Esta página se abre cuando llegues a "'+P[i].n+'" en el camino'); return; } try{sTap();}catch(e){} CUR=i; VIEW='page'; draw(); }; });
 OV.querySelectorAll('.ab-slot').forEach(function(b){ b.onclick=function(){ var w=P[CUR].w[+b.dataset.k]; if(a.own[w.en]){ say(w.en,0.85); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); toast(w.en+' = '+w.es); }
  else { try{sBad();}catch(e){} toast('Todavía no la tenés. Acertala en '+LEARN_DAYS+' días distintos o buscala en un sobre 🎁'); } }; });
 var pv=OV.querySelector('#abPrev'), nx=OV.querySelector('#abNext');
 if(pv)pv.onclick=function(){ for(var i=CUR-1;i>=0;i--)if(pageOpen(P[i])){CUR=i;draw();return;} toast('Esta es la primera página 📖'); };
 if(nx)nx.onclick=function(){ for(var i=CUR+1;i<P.length;i++)if(pageOpen(P[i])){CUR=i;draw();return;} toast('🔒 Las páginas que siguen se abren avanzando en el camino'); };
}
/* 🎁 abrir un sobre: 3 figuritas de palabras que ya practicó (más chance de las que le faltan) */
function openPack(){ var a=A(); if(!a.packs){ try{sBad();}catch(e){} toast('🎁 Ganás un sobre cada '+STOPS_PER_PACK+' paradas del camino'); return; }
 var pool=allW().filter(function(w){ return practiced(w)||a.own[w.en]; });
 if(pool.length<3){ toast('Practicá un poco más en el camino para abrir sobres 🙂'); return; }
 a.packs--; var miss=pool.filter(function(w){return !a.own[w.en];}), got=[];
 for(var k=0;k<3;k++){ var src=(miss.length&&Math.random()<0.6)?miss:pool, w=src[(Math.random()*src.length)|0]; miss=miss.filter(function(x){return x!==w;}); var r=give(w); got.push({w:w,r:r}); }
 try{save();}catch(e){}
 var box=document.createElement('div'); box.className='ab-pack';
 box.innerHTML='<div class="ab-pack-in"><div class="ab-env" id="abEnv"><img src="'+UI+'pack.webp" alt=""><small>¡Tocá para abrir!</small></div><div class="ab-cards" id="abCards"></div><button class="btn teal" id="abPkOk" style="display:none">¡Pegarlas en el álbum! 📖</button></div>';
 OV.appendChild(box);
 box.querySelector('#abEnv').onclick=function(){ var env=this; env.classList.add('open'); env.querySelector('img').src=UI+'packopen.webp'; env.querySelector('small').textContent=''; try{sWin();burst(60);}catch(e){}
  var cs=box.querySelector('#abCards');
  setTimeout(function(){ env.style.display='none'; got.forEach(function(g,i){ setTimeout(function(){ var d=document.createElement('div'); d.className='ab-card '+g.r; d.innerHTML=sticker(g.w,a.own[g.w.en]===2&&g.r==='new')+'<span class="ab-tag">'+(g.r==='new'?'¡NUEVA!':'Repetida 🔁')+'</span>'; cs.appendChild(d); say(g.w.en,0.85); if(i===2)box.querySelector('#abPkOk').style.display=''; },i*900); }); },700); };
 box.querySelector('#abPkOk').onclick=function(){ box.remove(); draw(); setTimeout(flushQueue,300); };
}
/* 🔁 canje: 5 repetidas = 1 figurita que le falte (a elección, de temas que ya practicó) */
/* 🔁 CANJE (rediseñado para que se entienda de un vistazo): 5 repetidas → 1 figurita que le falte, a elección.
   Paso 1: se ven 5 casilleros que se llenan con sus repetidas + flecha + regalo. Paso 2 (si llegó a 5): elige cuál quiere. */
function openTrade(){ var a=A(), rt=repTotal();
 var miss=allW().filter(function(w){ return !a.own[w.en]&&practiced(w); });
 var reps=[]; Object.keys(a.rep).forEach(function(k){ for(var i=0;i<a.rep[k];i++)reps.push(k); });
 function wOf(en){ return allW().find(function(x){return x.en===en;}); }
 var slots=''; for(var i=0;i<5;i++){ var w=reps[i]&&wOf(reps[i]); slots+='<div class="ab-ts'+(w?' on':'')+'">'+(w?'<img src="'+artSrc(w)+'" alt="">':'<b>?</b>')+'</div>'; }
 var ready=rt>=5&&miss.length;
 var box=document.createElement('div'); box.className='ab-pack';
 box.innerHTML='<div class="ab-pack-in tr"><h2>🔁 Cambiá tus repetidas</h2>'
  +'<div class="ab-eq"><div class="ab-tslots">'+slots+'</div><div class="ab-arrow">➜</div><div class="ab-gift"><img src="'+UI+'packopen.webp" alt=""><small>1 que te falte</small></div></div>'
  +'<p class="ab-trtxt"><b>5 repetidas</b> = <b>1 figurita nueva</b> que vos elegís</p>'
  +(ready?'<button class="btn sun ab-go" id="abTrGo">🎁 ¡Elegir mi figurita!</button>'
   :'<div class="ab-tr-no">'+(rt<5?'Tenés <b>'+rt+'</b> de 5. Te faltan <b>'+(5-rt)+'</b> 🙂<br><small>Las repetidas salen de los sobres 🎁</small>':'¡Ya tenés todas las figuritas de los temas que practicaste! 🎉')+'</div>')
  +(reps.length?'<div class="ab-myrep"><small>Tus repetidas</small><div>'+Object.keys(a.rep).map(function(k){ var w=wOf(k); return w?'<span><img src="'+artSrc(w)+'" alt=""><i>×'+a.rep[k]+'</i></span>':''; }).join('')+'</div></div>':'')
  +'<button class="btn ghost" id="abTrX">Cerrar</button></div>';
 OV.appendChild(box); box.querySelector('#abTrX').onclick=function(){ box.remove(); };
 var go=box.querySelector('#abTrGo'); if(go)go.onclick=function(){ try{sTap();}catch(e){}
  /* se muestra por PÁGINA: las que ya tiene quedan apagadas con ✓ y las que le faltan resaltadas con "¡Te falta!" */
  var secs=pages().filter(function(P){ return P.w.some(function(w){ return miss.indexOf(w)>=0; }); }).slice(0,14);
  box.querySelector('.ab-pack-in').innerHTML='<h2>🎁 ¿Cuál querés?</h2><p class="ab-trtxt">Las que brillan son las que <b>te faltan</b>. Tocá una 👇</p><div class="ab-tr-list">'
   +secs.map(function(P){ var nm=P.w.filter(function(w){return miss.indexOf(w)>=0;}).length;
    return '<div class="ab-tr-sec"><div class="ab-tr-h">📖 '+P.n+' <small>te falta'+(nm>1?'n ':' ')+nm+'</small></div><div class="ab-tr-row">'+P.w.map(function(w){ var i=miss.indexOf(w);
     if(i<0)return '<div class="ab-tr-own"><img src="'+artSrc(w)+'" alt=""><i>✓</i></div>';
     return '<button class="ab-tr" data-i="'+i+'"><img class="ab-sil2" src="'+artSrc(w)+'" alt=""><span class="ab-tr-w">'+w.en+'</span><em>¡Te falta!</em></button>'; }).join('')+'</div></div>'; }).join('')
   +'</div><button class="btn ghost" id="abTrX2">Volver</button>';
  box.querySelector('#abTrX2').onclick=function(){ box.remove(); openTrade(); };
  box.querySelectorAll('.ab-tr').forEach(function(b){ b.onclick=function(){ var w=miss[+b.dataset.i]; var need=5;
   Object.keys(a.rep).sort(function(x,y){return a.rep[y]-a.rep[x];}).forEach(function(k){ while(need>0&&a.rep[k]>0){ a.rep[k]--; need--; } if(!a.rep[k])delete a.rep[k]; });
   give(w); try{save();sWin();burst(100);}catch(e){} say(w.en,0.85);
   box.querySelector('.ab-pack-in').innerHTML='<h2>🎉 ¡Nueva figurita!</h2><div class="ab-card new" style="width:150px">'+sticker(w,a.own[w.en]===2)+'</div><button class="btn teal" id="abTrOk">¡Pegarla en el álbum! 📖</button>';
   box.querySelector('#abTrOk').onclick=function(){ box.remove(); draw(); setTimeout(flushQueue,300); }; }; }); };
}
/* insignia de sobres en el botón de la Casa */
function albBadge(){ var b=document.getElementById('hmAlbN'); if(!b)return; var a=S.alb, n=a?(a.packs||0):0; b.textContent=n; b.style.display=n?'':'none'; }
window.albBadge=albBadge; window.albumPages=pages; window.albumGive=give;
setInterval(function(){ try{ if(S&&S.name){ A(); albBadge(); } }catch(e){} },4000);
})();
