/* 🃏 ARENA MÁGICA — juego de cartas por turnos (pedido del dueño 2/12, inspirado en la ESTRUCTURA de los deckbuilders tácticos tipo
   "Axie Infinity: Origins", con reglas, nombres y arte propios; no copia personajes ni arte de ningún juego).
   REGLAS (adaptadas para una nena de 9 años):
   - Equipo de 3 amigos de la Casa en fila: ADELANTE · MEDIO · ATRÁS. Los ataques pegan al de más adelante (o al que ella marca con 🎯).
   - Cada peleador trae 4 cartas (sus "partes"); el mazo tiene 2 copias de cada una (24 cartas).
   - Cada turno: roba 5 cartas y recibe 3 de energía. Las cartas se juegan y resuelven AL INSTANTE.
     Al terminar el turno se descarta la mano y la energía que sobró.
   - Fragmentos de energía: cada energía gastada (y la que sobra) llena la barra; al llenarse → ESTALLIDO DE ENERGÍA (+1 energía por turno,
     y cada 2 estallidos +1 carta por turno).
   - Elementos: 🔥 Fuego > 🌿 Naturaleza > 💧 Agua > 🔥 Fuego (+30% / −20%). Carta del mismo elemento que su dueño: +10%.
   - Escudo: aguanta durante el turno rival y se va al empezar el turno propio. Estados: ☠️ veneno, 🔥 quemadura, 💤 dormido (sus cartas no se pueden jugar ese turno).
   - Luna roja: desde el turno 10, al final de cada turno todos pierden vida (para que la pelea termine).
   - Crías: dos peleadores pueden tener un huevo (hasta 3 crías cada uno); el hijo hereda cada carta de uno de los padres y a veces muta.
   - Cada 🔮 = 3 peleas. Monedas propias del juego (no da gemas de la app). */
(function(){
var I='img/cb/';
var SP={fox:{n:'Fox',es:'Zorro',el:'fire',hp:320,c:['claw','fireball','shield','punch']},dragon:{n:'Dragon',es:'Dragón',el:'fire',hp:300,c:['fireball','lava','claw','star']},
 lion:{n:'Lion',es:'León',el:'fire',hp:360,c:['claw','punch','star','shield']},penguin:{n:'Penguin',es:'Pingüino',el:'water',hp:300,c:['wave','ice','bubble','moon']},
 turtle:{n:'Turtle',es:'Tortuga',el:'water',hp:420,c:['bubble','shield','wave','leaf']},otter:{n:'Otter',es:'Nutria',el:'water',hp:320,c:['whirl','ice','punch','bubble']},
 owl:{n:'Owl',es:'Búho',el:'nature',hp:280,c:['tornado','vine','moon','poison']},bunny:{n:'Bunny',es:'Conejita',el:'nature',hp:300,c:['leaf','sun','vine','tornado']}};
var CD={fireball:{n:'Fire Ball',el:'fire',c:1,a:65,d:0,t:'Golpe de fuego fuerte'},claw:{n:'Flame Claw',el:'fire',c:1,a:40,d:25,t:'Arañazo y se cubre'},
 lava:{n:'Lava Blast',el:'fire',c:2,k:'all',a:40,d:0,t:'Pega a todos los rivales'},star:{n:'Burning Star',el:'fire',c:1,a:40,d:10,burn:2,t:'Quema 2 rondas 🔥'},
 wave:{n:'Big Wave',el:'water',c:1,a:60,d:20,t:'Ola que golpea'},bubble:{n:'Bubble Shield',el:'water',c:1,a:0,d:85,t:'Burbuja: gran escudo'},
 ice:{n:'Ice Spike',el:'water',c:1,a:40,d:10,stun:1,t:'Congela: pierde la ronda 💤'},whirl:{n:'Whirlpool',el:'water',c:2,k:'all',a:35,d:0,t:'Pega a todos los rivales'},
 leaf:{n:'Healing Leaf',el:'nature',c:1,a:0,d:30,h:70,t:'Cura al más herido 💚'},vine:{n:'Vine Whip',el:'nature',c:1,a:35,d:35,t:'Látigo y se cubre'},
 tornado:{n:'Tornado',el:'nature',c:1,k:'back',a:50,d:0,t:'Pega al de más atrás'},sun:{n:'Sun Flower',el:'nature',c:2,k:'healall',a:0,d:0,h:45,t:'Cura a todo el equipo'},
 shield:{n:'Big Shield',el:'neutral',c:1,a:0,d:100,t:'Escudo enorme'},punch:{n:'Double Punch',el:'neutral',c:1,a:28,hits:2,d:10,t:'Pega 2 veces'},
 moon:{n:'Sleepy Moon',el:'neutral',c:1,a:20,d:20,stun:1,t:'Hace dormir: pierde la ronda 💤'},poison:{n:'Poison Drop',el:'neutral',c:1,a:20,d:20,poison:3,t:'Veneno 3 rondas ☠️'}};
var SPD={fox:7,dragon:5,lion:6,penguin:6,turtle:3,otter:7,owl:8,bunny:6};
var ELI={fire:'🔥',water:'💧',nature:'🌿',neutral:'✨'}, BEAT={fire:'nature',nature:'water',water:'fire'};
var BOSS=[{a:'cloud',n:'Nube Traviesa',el:'water',c:['wave','whirl','moon','bubble']},{a:'witch',n:'Bruja del Musgo',el:'nature',c:['vine','poison','tornado','leaf']},
 {a:'octo',n:'Rey Pulpo de Coral',el:'water',c:['whirl','ice','wave','bubble']},{a:'dragon',n:'Dragón de Hielo',el:'water',c:['ice','wave','whirl','shield']},
 {a:'cat',n:'Gato de las Sombras',el:'neutral',c:['moon','poison','punch','shield']},{a:'wizard',n:'Mago del Portal',el:'neutral',c:['punch','moon','whirl','star']},
 {a:'king',n:'Rey del Caos',el:'neutral',c:['lava','whirl','poison','moon']}];
var NAMES=['Sparky','Bubbles','Coco','Lulu','Pip','Mimi','Nugget','Biscuit','Sunny','Pebble','Maple','Ziggy','Tofu','Peaches','Rocket','Hazel','Jelly','Pudding','Clover','Daisy'];
var UNLOCK={2:'dragon',4:'turtle',6:'owl',8:'lion',10:'otter'};
var RUN=0;
function st(){ if(!S.cb)S.cb={}; var G=S.cb; if(!G.mons){ G.uid=3; G.mons=[mk('fox',1),mk('penguin',2),mk('bunny',3)]; G.team=[1,2,3]; G.lv=1; G.coins=0; G.egg=null; } return G; }
function mk(sp,id){ return {id:id,sp:sp,nm:SP[sp].n,c:SP[sp].c.slice(),hp:SP[sp].hp,lv:1,gen:0,br:0}; }
function mon(id){ return st().mons.filter(function(m){ return m.id===id; })[0]; }
function fimg(sp,p){ return I+'f/'+sp+(p||0)+'.webp'; }
function bimg(a,p){ return 'img/cc/boss/'+a+(p||0)+'.webp'; }
function snd(f,d,ty,v,w){ try{ tone(f,d,ty,v,w); }catch(e){} }
function sayW(t,r){ try{ say(t,r||0.9); }catch(e){} }
function host(){ return document.getElementById('gameHost'); }
function wait(ms){ return new Promise(function(r){ setTimeout(r,ms); }); }
function css(){ if(document.getElementById('cbCss'))return; var s=document.createElement('style'); s.id='cbCss'; s.textContent=CSS; document.head.appendChild(s); }

window.startCB=function(){ ARCADE_RET=true; GAME.stop(); show('s-game');
 if(RUN<=0){ if((S.crys||0)<1){ try{sBad();}catch(e){} toast('Necesitás 🔮. ¡Estudiá un poco para ganar cristales!'); openArcade(); return; } S.crys--; save(); RUN=3; }
 try{ mgSetup('🃏 Arena Mágica'); }catch(e){} var sc=document.getElementById('s-game'); sc.classList.add('lp'); sc.classList.remove('bk'); sc.classList.remove('mz'); css(); home(); };

/* ---------------- pantallas ---------------- */
function home(){ GAME.stop(); var G=st(); var tm=G.team.map(mon).filter(Boolean);
 host().innerHTML='<div class="cb-scr"><div class="cb-logo"><img src="'+I+'ui/swords.webp" alt=""><b>ARENA</b><span>MÁGICA</span></div>'
  +'<div class="cb-team3">'+tm.map(function(m){ return '<div><img src="'+fimg(m.sp)+'" alt=""><small>'+m.nm+'</small></div>'; }).join('')+'</div>'
  +'<button class="cb-go" id="cbFight">⚔️ PELEAR · Nivel '+G.lv+(G.lv%5===0?' 👑':'')+'</button>'
  +'<div class="cb-row"><button class="cb-b2" id="cbTeam">🛡️ Mi equipo</button><button class="cb-b2" id="cbNest"><img src="'+I+'ui/'+(G.egg?'egg':'nest')+'.webp" alt="">Nido</button></div>'
  +'<div class="cb-info">🪙 '+G.coins+' monedas · ⚔️ Te quedan '+RUN+' pelea'+(RUN===1?'':'s')+' de esta 🔮</div>'
  +(G.egg?'<div class="cb-info">🥚 Hay un huevo en el nido: nace cuando ganes una pelea</div>':'')+'</div>';
 document.getElementById('cbFight').onclick=function(){ if(RUN<=0){ noRuns(); return; } land(true); battle(G.lv); };
 document.getElementById('cbTeam').onclick=team; document.getElementById('cbNest').onclick=nest; }
function land(on){ try{ var d=document.documentElement;
  if(on){ if(!document.fullscreenElement&&d.requestFullscreen){ d.requestFullscreen({navigationUI:'hide'}).then(function(){ if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(function(){}); }).catch(function(){}); }
   else if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(function(){}); }
  else { try{ screen.orientation.unlock(); }catch(e){} if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(function(){}); } }catch(e){} }
function noRuns(){ if((S.crys||0)<1){ toast('Se terminaron las peleas. ¡Estudiá un poco para ganar 🔮!'); openArcade(); return; }
 host().innerHTML='<div class="cb-scr"><div class="cb-logo"><b>¿OTRA RONDA?</b></div><div class="cb-info">Usá 1 🔮 para 3 peleas más (tenés '+S.crys+')</div><button class="cb-go" id="cbMore">🔮 ¡Sí, a pelear!</button><button class="cb-b2" id="cbOut">Salir</button></div>';
 document.getElementById('cbMore').onclick=function(){ S.crys--; save(); RUN=3; home(); }; document.getElementById('cbOut').onclick=function(){ openArcade(); }; }
function tile(m,extra){ return '<div class="cb-tile el-'+SP[m.sp].el+'" data-id="'+m.id+'"><img src="'+fimg(m.sp)+'" alt="">'+(m.gen?'<em>Gen '+m.gen+'</em>':'')+'<b>'+m.nm+'</b><small>'+ELI[SP[m.sp].el]+' ❤️'+hpOf(m)+' · Nv '+m.lv+'</small><span>'+m.c.map(function(k){ return '<img src="'+I+'c/'+k+'.webp" alt="">'; }).join('')+'</span>'+(extra||'')+'</div>'; }
function hpOf(m){ return Math.round(m.hp*(1+0.05*(m.lv-1))); }
function team(){ var G=st(), sel=G.team.slice();
 function draw(){ host().innerHTML='<div class="cb-scr"><div class="cb-h">🛡️ Mi equipo</div><div class="cb-info">Tocá 3 peleadores. El 1 va ADELANTE (recibe los golpes), el 3 ATRÁS.</div><div class="cb-grid">'
   +G.mons.map(function(m){ var i=sel.indexOf(m.id); return tile(m,i>=0?'<i class="cb-num">'+(i+1)+'</i>':''); }).join('')+'</div><button class="cb-go" id="cbOk">✔ Listo</button></div>';
  [].forEach.call(document.querySelectorAll('.cb-tile'),function(t){ t.onclick=function(){ var id=+t.dataset.id, i=sel.indexOf(id); if(i>=0)sel.splice(i,1); else if(sel.length<3)sel.push(id); else { sel.shift(); sel.push(id); } try{sTap();}catch(e){} draw(); }; });
  document.getElementById('cbOk').onclick=function(){ if(sel.length<3){ toast('Elegí 3 peleadores'); return; } G.team=sel.slice(); save(); home(); }; }
 draw(); }
function nest(){ var G=st(), sel=[];
 function draw(){ var h='<div class="cb-scr"><div class="cb-h"><img src="'+I+'ui/nest.webp" alt=""> Nido</div>';
  if(G.egg){ var a=mon(G.egg.a), b=mon(G.egg.b); h+='<img class="cb-egg" src="'+I+'ui/egg.webp" alt=""><div class="cb-info">Huevo de <b>'+a.nm+'</b> y <b>'+b.nm+'</b>. ¡Nace cuando ganes la próxima pelea!</div><button class="cb-b2" id="cbBack">← Volver</button></div>'; host().innerHTML=h; document.getElementById('cbBack').onclick=home; return; }
  h+='<div class="cb-info">Elegí 2 peleadores para tener una cría 🥚. El bebé hereda cartas de los dos (¡a veces una sorpresa!). Cada uno puede tener 3 crías. Cuesta 120 🪙 (tenés '+G.coins+').</div><div class="cb-grid">'
   +G.mons.map(function(m){ var i=sel.indexOf(m.id), full=m.br>=3; return tile(m,(i>=0?'<i class="cb-num">💞</i>':'')+'<u>'+(full?'Sin crías':'Crías '+m.br+'/3')+'</u>').replace('cb-tile','cb-tile'+(full?' off':'')); }).join('')+'</div>'
   +'<button class="cb-go'+(sel.length===2?'':' dim')+'" id="cbBreed">🥚 Tener cría · 120 🪙</button><button class="cb-b2" id="cbBack">← Volver</button></div>';
  host().innerHTML=h;
  [].forEach.call(document.querySelectorAll('.cb-tile'),function(t){ t.onclick=function(){ var m=mon(+t.dataset.id); if(m.br>=3){ toast('Ya tuvo 3 crías'); return; } var i=sel.indexOf(m.id); if(i>=0)sel.splice(i,1); else { if(sel.length>=2)sel.shift(); sel.push(m.id); } draw(); }; });
  document.getElementById('cbBack').onclick=home;
  document.getElementById('cbBreed').onclick=function(){ if(sel.length<2){ toast('Elegí 2 peleadores'); return; } if(G.coins<120){ toast('Te faltan monedas: ganá peleas 🪙'); return; }
   G.coins-=120; mon(sel[0]).br++; mon(sel[1]).br++; G.egg={a:sel[0],b:sel[1]}; save(); snd(880,.12,'triangle',.1,0); snd(1320,.16,'triangle',.1,.12); sayW('An egg!'); draw(); }; }
 draw(); }
function hatch(){ var G=st(), a=mon(G.egg.a), b=mon(G.egg.b); G.egg=null; var sp=Math.random()<.5?a.sp:b.sp, mut=-1;
 var c=[0,1,2,3].map(function(i){ return (Math.random()<.5?a:b).c[i]; }); if(Math.random()<0.25){ mut=(Math.random()*4)|0; var all=Object.keys(CD); c[mut]=all[(Math.random()*all.length)|0]; }
 var kid={id:++G.uid,sp:sp,nm:NAMES[(Math.random()*NAMES.length)|0],c:c,hp:Math.round((a.hp+b.hp)/2*(0.95+Math.random()*0.15)),lv:1,gen:Math.max(a.gen,b.gen)+1,br:0,par:[a.id,b.id]};
 G.mons.push(kid); save(); return {kid:kid,mut:mut}; }

/* ---------------- PELEA ---------------- */
/* ⚔️ PELEA POR RONDAS (dueño 2/12, con video de referencia): misma estructura que los juegos clásicos de peleadores con cartas,
   pero con personajes, arte y reglas propias.
   1) PLANEAR: ella elige cartas para cada peleador (cuestan energía). Las cartas están agrupadas por peleador, con su número de turno.
   2) PELEAR: al tocar "Terminar turno" el rival elige las suyas y la ronda se juega sola: cada peleador actúa en el orden de la barra
      de arriba (según su VELOCIDAD), muestra sus cartas y ataca. Primero se ponen todos los escudos de la ronda.
   3) Fin de ronda: venenos y quemaduras, se van los escudos, +2 de energía (máx. 10) y +3 cartas (máx. 10 en la mano).
   Combo: 2 o más cartas en el mismo peleador → +10% por carta. Elementos: 🔥 > 🌿 > 💧 > 🔥 (+30% / −20%). */
function battle(L){ var G=st(); css();
 var bossLv=L%5===0, ALL=[], round=1, energy=3, MAXE=10, deck=[], disc=[], hand=[], busy=false, over=false, target=null, enE=3, enDeck=[], enDisc=[], enHand=[], ACT=null;
 function fighter(sp,hp,c,mul,side,pos,nm){ return {sp:sp,nm:nm,el:SP[sp].el,max:hp,hp:hp,c:c,mul:mul,side:side,pos:pos,sh:0,st:{},q:[],spd:SPD[sp]}; }
 var me=G.team.map(mon).filter(Boolean).map(function(m,i){ var f=fighter(m.sp,hpOf(m),m.c,1+0.05*(m.lv-1),'me',i,m.nm); f.spd+=Math.floor((m.lv-1)/3); return f; });
 var en=[]; if(bossLv){ var BO=BOSS[((L/5)-1)%BOSS.length]; en=[{side:'en',pos:0,boss:BO.a,nm:BO.n,el:BO.el,max:Math.round(650*(1+0.12*(L/5-1))),c:BO.c,mul:0.85+0.06*(L/5),st:{},sh:0,q:[],spd:4}]; en[0].hp=en[0].max; }
 else { var keys=Object.keys(SP); for(var i=0;i<3;i++){ var sp=keys[(L*3+i*5+((Math.random()*2)|0))%keys.length]; en.push(fighter(sp,Math.round(SP[sp].hp*(0.75+0.05*(L-1))),SP[sp].c,0.75+0.04*(L-1),'en',i,SP[sp].n)); } }
 ALL=me.concat(en);
 var BG=window.CB_BG||'img/cb/arena.jpg';
 host().innerHTML='<div class="cbL" id="cbL"><div class="cbL-in" id="cbIn"><div class="cbL-bg" style="background-image:url('+BG+')"></div>'
  +'<div class="cbL-ar" id="cbAr"></div>'
  +'<div class="cbR-top"><div class="cbR-ord" id="cbOrd"></div><b class="cbR-rd" id="cbRd"></b></div><div class="cb-say" id="cbSay"></div>'
  +'<div class="cbR-panel"></div>'
  +'<div class="cbR-en"><div class="cbR-orb"><img src="'+I+'ui/energy.webp" alt=""><b id="cbE"></b></div><small id="cbDk"></small></div>'
  +'<div class="cbR-hand" id="cbHand"></div>'
  +'<button class="cbR-end" id="cbEnd">Terminar turno ⏭</button>'
  +'<button class="cbL-x" id="cbX">✕</button></div></div>';
 var IN=document.getElementById('cbIn'), ar=document.getElementById('cbAr');
 function fit(){ if(!document.getElementById('cbIn'))return window.removeEventListener('resize',fit); var w=window.innerWidth, h=window.innerHeight, rot=h>w, W=rot?h:w, H=rot?w:h;
  /* se juega con el celu ACOSTADO; si la app no gira (está fija en vertical), la escena se dibuja girada */
  if(W/H>2.2)W=H*2.2; IN.style.width=W+'px'; IN.style.height=H+'px'; IN.style.left=rot?(w+'px'):((w-W)/2)+'px'; IN.style.top=rot?((h-W)/2)+'px':'0';
  IN.style.transformOrigin='0 0'; IN.style.transform=rot?'rotate(90deg)':'none'; IN.style.setProperty('--u',(H/100)+'px'); IN.style.setProperty('--w',(W/100)+'px'); }
 fit(); window.addEventListener('resize',fit); window.addEventListener('orientationchange',function(){ setTimeout(fit,250); });
 document.getElementById('cbX').onclick=function(){ over=true; land(false); home(); };
 ALL.forEach(function(f){ var d=document.createElement('div'); d.className='cb-f '+f.side+' p'+f.pos+(f.boss?' boss':'');
  d.innerHTML='<div class="cb-hp"><span class="cbR-sh"></span><img src="'+I+'ui/el_'+(f.el==='neutral'?'fire':f.el)+'.webp" alt=""'+(f.el==='neutral'?' style="filter:hue-rotate(220deg)"':'')+'><div><i></i></div></div><div class="cb-stt"></div><div class="cbR-q"></div><div class="cbR-body"><img class="cb-im" src="'+(f.boss?bimg(f.boss):fimg(f.sp))+'" alt=""></div><div class="cb-tg">🎯</div>';
  d.style.animationDelay=(-Math.random()*2)+'s'; ar.appendChild(d); f.el2=d;
  if(f.side==='en')d.onclick=function(){ if(f.hp<=0||over||busy)return; target=f; try{sTap();}catch(e){} paint(); bubble('🎯 Tus ataques van a '+f.nm,1400); }; });
 function alive(side){ return ALL.filter(function(f){ return f.side===side&&f.hp>0; }); }
 function front(side){ return alive(side).sort(function(x,y){ return x.pos-y.pos; })[0]; }
 function back(side){ return alive(side).sort(function(x,y){ return y.pos-x.pos; })[0]; }
 function order(){ return ALL.slice().sort(function(a,b){ return (b.spd-a.spd)||(a.side==='me'?-1:1)||(a.pos-b.pos); }); }
 function build(side){ var d=[]; ALL.forEach(function(f,i){ if(f.side!==side)return; f.c.forEach(function(k){ d.push({k:k,o:i}); d.push({k:k,o:i}); }); if(f.boss)f.c.forEach(function(k){ d.push({k:k,o:i}); }); }); return shuffle(d); }
 deck=build('me'); enDeck=build('en');
 function drawN(n,who){ var D=who==='en'?enDeck:deck, X=who==='en'?enDisc:disc, H=who==='en'?enHand:hand;
  for(var i=0,g=0;i<n&&g<60;g++){ if(H.length>=(who==='en'?10:8))break; if(!D.length){ if(!X.length)break; D.push.apply(D,shuffle(X)); X.length=0; } var cd=D.pop(); if(ALL[cd.o].hp<=0){ X.push(cd); continue; } H.push(cd); i++; } }
 function bubble(t,ms){ var e=document.getElementById('cbSay'); if(!e)return; e.innerHTML=t; e.classList.add('on'); clearTimeout(bubble.t); bubble.t=setTimeout(function(){ e.classList.remove('on'); },ms||1600); }
 function card(cd,cls){ var C=CD[cd.k]; return '<span class="cost">'+C.c+'</span><b class="nm">'+C.n+'</b><img class="art" src="'+I+'c/'+cd.k+'.webp" alt=""><span class="av">'+(C.a?'<i class="a">'+C.a+(C.hits?'×'+C.hits:'')+'</i>':'')+(C.d?'<i class="d">'+C.d+'</i>':'')+(C.h?'<i class="h">'+C.h+'</i>':'')+'</span><small class="tx">'+C.t+'</small>'; }
 function paint(){ var ord=order();
  ALL.forEach(function(f){ var d=f.el2; d.querySelector('.cb-hp div i').style.width=Math.max(0,f.hp/f.max*100)+'%'; d.classList.toggle('ko',f.hp<=0); d.classList.toggle('tgt',target===f&&f.hp>0); d.classList.toggle('active',ACT===f);
   d.querySelector('.cbR-sh').textContent=f.sh>0?f.sh:''; d.querySelector('.cbR-sh').style.display=f.sh>0?'':'none';
   var s=''; if(f.st.poison)s+='☠️'+f.st.poison; if(f.st.burn)s+='🔥'+f.st.burn; if(f.st.stun)s+='💤'; d.querySelector('.cb-stt').textContent=s;
   d.querySelector('.cbR-q').innerHTML=f.side==='me'&&!busy?f.q.map(function(cd){ return '<img src="'+I+'c/'+cd.k+'.webp" alt="">'; }).join(''):'';
   if(f.hp<=0){ var im=d.querySelector('.cb-im'), ko=f.boss?bimg(f.boss,3):fimg(f.sp,3); if(im.getAttribute('src')!==ko)im.src=ko; } });
  document.getElementById('cbOrd').innerHTML=ord.map(function(f,i){ return '<div class="cbR-o '+f.side+(f.hp<=0?' ko':'')+(ACT===f?' on':'')+'"><img src="'+(f.boss?bimg(f.boss):fimg(f.sp))+'" alt=""><b>'+(i+1)+'</b>'+(ACT===f?'<i>▼</i>':'')+'</div>'; }).join('');
  document.getElementById('cbRd').textContent='Ronda '+round+' · Nv '+L+(round>=10?' 🌕':'');
  document.getElementById('cbE').textContent=energy; document.getElementById('cbDk').textContent='🂠 '+deck.length;
  /* mano agrupada por peleador, en el orden en que juegan */
  var h=document.getElementById('cbHand'); h.innerHTML=''; h.classList.toggle('many',hand.length>7);
  ord.filter(function(f){ return f.side==='me'; }).forEach(function(f){ var cards=hand.filter(function(cd){ return ALL[cd.o]===f; }); if(!cards.length&&f.hp<=0)return;
   var g=document.createElement('div'); g.className='cbR-g'+(f.hp<=0?' ko':'')+(f.st.stun?' slp':''); var row=document.createElement('div'); row.className='cbR-row';
   cards.forEach(function(cd){ var C=CD[cd.k], qd=f.q.indexOf(cd)>=0, can=!busy&&!over&&f.hp>0&&!f.st.stun&&(qd||C.c<=energy)&&(qd||f.q.length<4);
    var b=document.createElement('button'); b.className='cbR-k el-'+C.el+(qd?' sel':'')+(can?'':' no'); b.innerHTML=card(cd);
    b.onclick=function(){ pick(cd,b); }; row.appendChild(b); });
   g.appendChild(row); g.insertAdjacentHTML('beforeend','<div class="cbR-gl"><img src="'+fimg(f.sp)+'" alt=""><b>'+(ord.indexOf(f)+1)+'</b>'+(f.st.stun?'💤':'')+'</div>'); h.appendChild(g); });
  var eb=document.getElementById('cbEnd'); eb.disabled=busy||over; }
 function pick(cd,el){ if(busy||over)return; var f=ALL[cd.o], C=CD[cd.k], i=f.q.indexOf(cd);
  if(i>=0){ f.q.splice(i,1); energy+=C.c; try{sTap();}catch(e){} paint(); return; }
  if(f.hp<=0)return; if(f.st.stun){ bubble('💤 '+f.nm+' está dormido esta ronda'); return; }
  if(f.q.length>=4){ bubble('Máximo 4 cartas por peleador'); return; }
  if(C.c>energy){ el.animate([{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:240}); bubble('⚡ Te falta energía'); try{sBad();}catch(e){} return; }
  f.q.push(cd); energy-=C.c; try{sTap();}catch(e){} sayW(C.n,1); bubble(C.n+' · '+C.t,1500); paint(); }
 function center(f){ var b=f.el2.querySelector('.cbR-body'); return [f.el2.offsetLeft+b.offsetLeft+b.offsetWidth/2,f.el2.offsetTop+b.offsetTop+b.offsetHeight/2]; }
 function pop(f,txt,col){ var c=center(f), p=document.createElement('div'); p.className='cb-pop'; p.style.left=c[0]+'px'; p.style.top=(c[1]-30)+'px'; p.style.color=col; p.textContent=txt; ar.appendChild(p); setTimeout(function(){ p.remove(); },1100); }
 function pose(f,k,ms){ var im=f.el2.querySelector('.cb-im'); if(f.hp<=0)return; im.src=f.boss?bimg(f.boss,k):fimg(f.sp,k); if(ms)setTimeout(function(){ if(f.hp>0)im.src=f.boss?bimg(f.boss,0):fimg(f.sp,0); },ms); }
 function fly(from,to,k){ var a=center(from), b=center(to), e=document.createElement('img'); e.src=I+'c/'+k+'.webp'; e.className='cb-proj'; e.style.left=a[0]+'px'; e.style.top=a[1]+'px'; ar.appendChild(e);
  var an=e.animate([{transform:'translate(-50%,-50%) scale(.5)'},{transform:'translate(calc(-50% + '+(b[0]-a[0])+'px),calc(-50% + '+(b[1]-a[1])+'px)) scale(1)'}],{duration:360,easing:'ease-in'});
  return new Promise(function(r){ an.onfinish=function(){ e.remove(); r(); }; }); }
 function shakeF(f){ f.el2.querySelector('.cbR-body').animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(-3px)'},{transform:'none'}],{duration:300}); }
 function mult(src,tgt,C){ var m=1; if(BEAT[C.el]===tgt.el)m*=1.3; else if(BEAT[tgt.el]===C.el)m*=0.8; if(C.el===src.el)m*=1.1; return m; }
 function hurt(src,tgt,C,base,cb){ var m=mult(src,tgt,C), dmg=Math.round(base*m*src.mul*cb*1.55) /* peleas de ~5-7 rondas */, blk=Math.min(tgt.sh,dmg); tgt.sh-=blk; dmg-=blk; tgt.hp=Math.max(0,tgt.hp-dmg);
  pose(tgt,2,500); shakeF(tgt); pop(tgt,dmg>0?'−'+dmg:'🛡️',m>1.2?'#FFE45C':'#FF6B7A'); snd(150,.1,'square',.07,0);
  if(m>1.2){ bubble('¡Súper efectivo! '+ELI[C.el]+' > '+ELI[tgt.el],1300); sayW('Super effective!'); }
  if(C.stun&&tgt.hp>0)tgt.st.stun=1; if(C.poison&&tgt.hp>0)tgt.st.poison=(tgt.st.poison||0)+C.poison; if(C.burn&&tgt.hp>0)tgt.st.burn=(tgt.st.burn||0)+C.burn;
  if(tgt.hp<=0){ snd(90,.4,'sawtooth',.09,0); pop(tgt,'K.O.','#fff'); if(target===tgt)target=null; } }
 async function doCard(src,cd,cb){ var C=CD[cd.k], foe=src.side==='me'?'en':'me'; if(src.hp<=0||over)return; pose(src,1,650); sayW(C.n,1);
  src.el2.querySelector('.cbR-body').animate([{transform:'none'},{transform:'translateX('+(src.side==='me'?6:-6)+'%)'},{transform:'none'}],{duration:320,easing:'ease-out'});
  if(C.a){ var tg=C.k==='all'?alive(foe):[C.k==='back'?back(foe):(src.side==='me'&&target&&target.hp>0?target:front(foe))]; tg=tg.filter(Boolean);
   for(var h=0;h<(C.hits||1);h++){ await Promise.all(tg.map(function(t){ return fly(src,t,cd.k).then(function(){ if(t.hp>0)hurt(src,t,C,C.a,cb); }); })); paint(); } }
  if(C.h){ var hs=C.k==='healall'?alive(src.side):[alive(src.side).sort(function(x,y){ return x.hp/x.max-y.hp/y.max; })[0]]; hs=hs.filter(Boolean);
   await Promise.all(hs.map(function(t){ return fly(src,t,cd.k).then(function(){ var v=Math.min(Math.round(C.h*cb),t.max-t.hp); t.hp+=v; pop(t,'+'+v,'#7CF29A'); }); })); snd(900,.12,'sine',.08,0); paint(); }
  await wait(220); }
 function enemyPlan(){ var e=enE; drawN(3,'en'); var ords=shuffle(enHand.slice());
  ords.sort(function(a,b){ return CD[a.k].c-CD[b.k].c; }).forEach(function(cd){ var f=ALL[cd.o], C=CD[cd.k], lim=f.boss?2:2; if(f.hp<=0||f.st.stun||f.q.length>=lim||C.c>e||Math.random()<0.2)return; if(C.h&&!alive('en').some(function(x){ return x.hp<x.max*0.75; }))return; f.q.push(cd); e-=C.c; });
  enHand=enHand.filter(function(cd){ return ALL[cd.o].q.indexOf(cd)<0; }); }
 async function fight(){ busy=true; target=target&&target.hp>0?target:null; hand=hand.filter(function(cd){ return ALL[cd.o].q.indexOf(cd)<0; }); enemyPlan(); paint();
  /* primero se ponen los escudos de todas las cartas de la ronda */
  ALL.forEach(function(f){ if(f.hp<=0)return; f.q.forEach(function(cd){ f.sh+=CD[cd.k].d||0; }); if(f.sh)pop(f,'🛡️'+f.sh,'#8FD8FF'); }); paint(); await wait(600);
  var ord=order();
  for(var i=0;i<ord.length;i++){ var f=ord[i]; if(over)return; if(f.hp<=0){ f.q=[]; continue; } if(f.st.stun){ pop(f,'💤','#fff'); f.st.stun=0; f.q=[]; await wait(450); continue; } if(!f.q.length)continue;
   ACT=f; paint(); var show=document.createElement('div'); show.className='cbR-show'; show.innerHTML=f.q.map(function(cd){ return '<div class="cbR-k mini el-'+CD[cd.k].el+'">'+card(cd)+'</div>'; }).join('');
   var c=center(f); show.style.left=c[0]+'px'; show.style.top=Math.max(4,(f.el2.offsetTop-ar.offsetHeight*0.22))+'px'; ar.appendChild(show);
   var cb=f.q.length>=2?1+0.1*(f.q.length-1):1; if(cb>1){ pop(f,'¡Combo!','#FFE45C'); }
   await wait(500);
   for(var j=0;j<f.q.length;j++){ await doCard(f,f.q[j],cb); if(check()){ show.remove(); ACT=null; return; } }
   show.remove(); (f.side==='me'?disc:enDisc).push.apply(f.side==='me'?disc:enDisc,f.q); f.q=[]; ACT=null; paint(); await wait(250); }
  /* fin de ronda */
  ALL.forEach(function(f){ if(f.hp<=0)return; var d=0; if(f.st.poison){ d+=15; f.st.poison--; } if(f.st.burn){ d+=20; f.st.burn--; } if(round>=10)d+=20*(round-9); f.sh=0; if(d){ f.hp=Math.max(0,f.hp-d); pop(f,'−'+d,'#C46BFF'); if(f.hp<=0)pop(f,'K.O.','#fff'); } });
  if(check())return; round++; energy=Math.min(MAXE,energy+2); enE=Math.min(MAXE,enE+2); drawN(3); busy=false; paint();
  bubble('Ronda '+round+' · elegí tus cartas',1400); if(round===10)bubble('🌕 ¡Luna roja! Todos pierden vida al final de cada ronda',2600); }
 document.getElementById('cbEnd').onclick=function(){ if(busy||over)return; fight(); };
 function check(){ if(over)return true; if(!alive('en').length){ over=true; setTimeout(win,700); return true; } if(!alive('me').length){ over=true; setTimeout(lose,700); return true; } return false; }
 function win(){ RUN--; var G=st(), coins=40+L*5, unl=UNLOCK[L], txt=''; G.coins+=coins; G.lv=Math.max(G.lv,L+1); G.team.forEach(function(id){ var m=mon(id); if(m&&m.lv<10)m.lv++; });
  if(unl&&!G.mons.some(function(m){ return m.sp===unl&&!m.gen; })){ G.mons.push(mk(unl,++G.uid)); txt+='<div class="cb-new"><img src="'+fimg(unl)+'" alt=""><b>¡Nuevo amigo: '+SP[unl].n+'!</b><small>'+SP[unl].es+' '+ELI[SP[unl].el]+' · ya podés ponerlo en tu equipo</small></div>'; }
  var hk=null; if(G.egg)hk=hatch(); save();
  var el=document.createElement('div'); el.className='cb-ov'; el.innerHTML='<div class="cb-win"><img class="cb-trophy" src="'+I+'ui/trophy.webp" alt=""><b>¡GANASTE!</b><div class="cb-info">🪙 +'+coins+' monedas · tu equipo subió de nivel ⭐</div>'+txt
   +(hk?'<div class="cb-new hatch"><img src="'+I+'ui/egg2.webp" alt="" class="eg"><img src="'+fimg(hk.kid.sp)+'" alt="" class="kd"><b>¡Nació '+hk.kid.nm+'! (Gen '+hk.kid.gen+')</b><span>'+hk.kid.c.map(function(k,i){ return '<img src="'+I+'c/'+k+'.webp" class="'+(i===hk.mut?'mut':'')+'" alt="">'; }).join('')+'</span>'+(hk.mut>=0?'<small>✨ ¡Mutación! Tiene una carta nueva: '+CD[hk.kid.c[hk.mut]].n+'</small>':'<small>Heredó cartas de sus dos papás</small>')+'</div>':'')
   +'<button class="cb-go" id="cbNext">CONTINUAR ▶</button></div>';
  IN.appendChild(el); try{ sWin(); burst(100); }catch(e){} sayW(hk?'A baby is born!':'You win!'); document.getElementById('cbNext').onclick=function(){ land(false); home(); }; }
 function lose(){ RUN--; var G=st(); G.coins+=10; save(); var el=document.createElement('div'); el.className='cb-ov'; el.innerHTML='<div class="cb-win"><b>¡Casi!</b><div class="cb-info">El rival ganó esta vez. 🪙 +10 por intentarlo.<br>💡 Probá otro equipo o tener una cría con mejores cartas.</div><button class="cb-go" id="cbNext">CONTINUAR ▶</button></div>';
  IN.appendChild(el); try{ sBad(); }catch(e){} sayW('Almost!'); document.getElementById('cbNext').onclick=function(){ land(false); home(); }; }
 window.__cb={all:ALL,hand:function(){ return hand; },pick:function(i){ var cd=hand[i]; if(cd)pick(cd,document.body); },end:function(){ document.getElementById('cbEnd').onclick(); },state:function(){ return {round:round,energy:energy,busy:busy,over:over,me:alive('me').length,en:alive('en').length,hand:hand.length}; }};
 drawN(6); enE=3; paint(); GAME.stop(); bubble(bossLv?'👑 ¡Jefe! Elegí tus cartas':'Elegí cartas para tus peleadores',2200); sayW(bossLv?'Boss battle!':'Fight!'); }

var CSSB=".cbL{position:fixed;inset:0;z-index:80;background:#9BDEF7;overflow:hidden;font-family:'EQ Baloo',sans-serif;}\n.cbL-in{position:absolute;top:0;left:0;width:100%;height:100%;overflow:hidden;--u:4px;--w:8px;}\n.cbL-bg{position:absolute;inset:0;background-size:cover;background-position:center 30%;filter:saturate(.85) contrast(.92) brightness(1.03);}\n.cbL-ar{position:absolute;inset:0;}\n.cbL .cb-f{position:absolute;z-index:1;width:calc(var(--w)*8.5);display:flex;flex-direction:column;align-items:center;transition:opacity .4s,filter .4s;}\n.cbL .cb-f.me.p0{left:calc(var(--w)*32);top:33%;} .cbL .cb-f.me.p1{left:calc(var(--w)*20);top:23%;} .cbL .cb-f.me.p2{left:calc(var(--w)*9);top:31%;}\n.cbL .cb-f.en.p0{right:calc(var(--w)*32);top:33%;} .cbL .cb-f.en.p1{right:calc(var(--w)*20);top:23%;} .cbL .cb-f.en.p2{right:calc(var(--w)*9);top:31%;}\n.cbL .cb-f.en.p0.boss{right:calc(var(--w)*12);top:16%;width:calc(var(--w)*18);}\n.cbR-body{position:relative;width:100%;animation:cbFloat 2.2s ease-in-out infinite;}\n@keyframes cbFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(calc(var(--u)*-1.6))}}\n.cbL .cb-f:after{content:'';position:absolute;left:16%;right:16%;bottom:calc(var(--u)*-4.2);height:calc(var(--u)*3.4);border-radius:50%;background:radial-gradient(ellipse,rgba(70,45,25,.42) 0,rgba(70,45,25,.2) 50%,transparent 72%);z-index:-1;animation:cbShad 2.2s ease-in-out infinite;}\n@keyframes cbShad{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.88);opacity:.75}}\n.cbL .cb-im{width:100%;display:block;filter:saturate(.85) contrast(.93) drop-shadow(0 calc(var(--u)*.5) calc(var(--u)*.5) rgba(60,40,20,.2));transform-origin:50% 100%;transition:transform .25s;}\n.cbL .cb-f.en .cb-im{transform:scaleX(-1);} .cbL .cb-f.boss .cb-im{transform:none;}\n.cbL .cb-f.me.active .cb-im{transform:translateX(6%) rotate(4deg);} .cbL .cb-f.en.active .cb-im{transform:scaleX(-1) translateX(6%) rotate(4deg);} .cbL .cb-f.active .cb-im{filter:saturate(.95) drop-shadow(0 0 calc(var(--u)*1.2) rgba(255,230,150,.95));}\n.cbL .cb-hp{display:flex;align-items:center;width:calc(var(--w)*7.5);margin-bottom:calc(var(--u)*.6);position:relative;} .cbL .cb-f.boss .cb-hp{width:60%;}\n.cbL .cb-hp img{width:calc(var(--u)*4.2);height:calc(var(--u)*4.2);z-index:1;margin-right:calc(var(--u)*-1);}\n.cbL .cb-hp div{flex:1;height:calc(var(--u)*1.9);border:1.5px solid #5E7F4A;background:rgba(40,60,35,.35);border-radius:calc(var(--u)*1.2);overflow:hidden;} .cbL .cb-hp div i{display:block;height:100%;background:linear-gradient(180deg,#B3DE8E,#7CBF5A);transition:width .35s;}\n.cbR-sh{position:absolute;left:calc(var(--u)*-4.4);top:50%;transform:translateY(-50%);min-width:calc(var(--u)*4.4);height:calc(var(--u)*4.4);border-radius:calc(var(--u)*1.4) calc(var(--u)*1.4) 50% 50%;background:#5FA8D8;color:#fff;font:900 calc(var(--u)*2.6)/calc(var(--u)*4.4) 'EQ Baloo',sans-serif;text-align:center;padding:0 2px;box-sizing:border-box;}\n.cbL .cb-stt{font-size:calc(var(--u)*3);min-height:calc(var(--u)*2);color:#fff;font-weight:900;text-shadow:0 1px 1px rgba(0,0,0,.5);line-height:1;}\n.cbR-q{display:flex;gap:2px;min-height:calc(var(--u)*4.4);} .cbR-q img{width:calc(var(--u)*4.4);height:calc(var(--u)*4.4);background:rgba(255,255,255,.75);border-radius:6px;padding:1px;}\n.cbL .cb-f.ko{opacity:.5;filter:grayscale(.85);} .cbL .cb-f.ko .cbR-body,.cbL .cb-f.ko:after{animation:none;}\n.cbL .cb-tg{position:absolute;top:40%;left:50%;transform:translateX(-50%);font-size:calc(var(--u)*7);display:none;} .cbL .cb-f.tgt .cb-tg{display:block;}\n.cbL .cb-pop{position:absolute;transform:translate(-50%,0);font:900 calc(var(--u)*6) 'EQ Baloo',sans-serif;text-shadow:0 2px 0 rgba(0,0,0,.6);pointer-events:none;animation:cbPop 1.1s ease-out forwards;z-index:9;}\n@keyframes cbPop{0%{transform:translate(-50%,10px) scale(.6);opacity:0}20%{transform:translate(-50%,0) scale(1.15);opacity:1}100%{transform:translate(-50%,-40px) scale(1);opacity:0}}\n.cbL .cb-proj{position:absolute;width:calc(var(--u)*11);height:calc(var(--u)*11);z-index:8;pointer-events:none;filter:drop-shadow(0 0 8px #fff);}\n.cbR-top{position:absolute;left:50%;top:calc(var(--u)*2);transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.6);z-index:5;}\n.cbR-ord{display:flex;align-items:center;gap:calc(var(--u)*1.2);background:rgba(82,155,180,.42);border:1px solid rgba(190,228,227,.7);border-radius:calc(var(--u)*5);padding:calc(var(--u)*1) calc(var(--u)*2.4);}\n.cbR-o{position:relative;width:calc(var(--u)*7.4);height:calc(var(--u)*7.4);border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff,#C9E2FF);border:1.5px solid #fff;} .cbR-o.en{background:radial-gradient(circle at 40% 35%,#fff,#FFD9D2);}\n.cbR-o img{width:100%;height:100%;object-fit:cover;object-position:50% 20%;border-radius:50%;} .cbR-o.en img{transform:scaleX(-1);} .cbR-o.ko{filter:grayscale(1);opacity:.45;}\n.cbR-o b{position:absolute;right:calc(var(--u)*-1.4);bottom:calc(var(--u)*-1.2);width:calc(var(--u)*3.8);height:calc(var(--u)*3.8);border-radius:50%;background:#529BB4;color:#fff;font:900 calc(var(--u)*2.6)/calc(var(--u)*3.8) 'EQ Baloo',sans-serif;text-align:center;border:1px solid #fff;} .cbR-o.en b{background:#C98A8A;}\n.cbR-o.on{transform:scale(1.15);box-shadow:0 0 0 calc(var(--u)*.4) #ECCE9F;} .cbR-o i{position:absolute;left:50%;top:calc(var(--u)*-4.6);transform:translateX(-50%);font-style:normal;color:#ECCE9F;font-size:calc(var(--u)*3.6);}\n.cbR-rd{font:800 calc(var(--u)*3) 'EQ Baloo',sans-serif;color:#fff;text-shadow:0 1px 2px rgba(40,80,100,.6);}\n.cbR-panel{position:absolute;left:0;right:0;bottom:0;height:calc(var(--u)*30);background:linear-gradient(180deg,rgba(82,155,180,.18),rgba(60,120,140,.42));border-top:1px solid rgba(190,228,227,.5);}\n.cbR-en{position:absolute;left:calc(var(--w)*1.5);bottom:calc(var(--u)*5);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*1);} .cbR-orb{position:relative;width:calc(var(--u)*14);height:calc(var(--u)*14);}\n.cbR-orb img{width:100%;height:100%;} .cbR-orb b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:900 calc(var(--u)*7) 'EQ Baloo',sans-serif;color:#fff;text-shadow:0 2px 3px rgba(10,40,90,.8);}\n.cbR-en small{font:800 calc(var(--u)*3) 'EQ Baloo',sans-serif;color:#fff;background:rgba(40,70,90,.45);border-radius:calc(var(--u)*2);padding:0 calc(var(--u)*1.6);}\n.cbR-hand{position:absolute;left:calc(var(--w)*11);right:calc(var(--w)*14);bottom:calc(var(--u)*1.5);display:flex;justify-content:center;align-items:flex-end;gap:calc(var(--w)*2);}\n.cbR-g{display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.6);} .cbR-g.ko{opacity:.4;} .cbR-row{display:flex;gap:calc(var(--u)*.8);} .cbR-hand.many .cbR-row .cbR-k+.cbR-k{margin-left:calc(var(--w)*-2.4);}\n.cbR-gl{display:flex;align-items:center;gap:calc(var(--u)*.8);background:rgba(255,255,255,.35);border-radius:calc(var(--u)*3);padding:0 calc(var(--u)*1.4) 0 0;} .cbR-gl img{width:calc(var(--u)*5);height:calc(var(--u)*5);border-radius:50%;object-fit:cover;object-position:50% 20%;background:#fff;}\n.cbR-gl b{font:900 calc(var(--u)*3.2) 'EQ Baloo',sans-serif;color:#2E5466;}\n.cbR-k{position:relative;flex:none;width:calc(var(--w)*7.4);height:calc(var(--u)*23);border:calc(var(--u)*.45) solid rgba(255,255,255,.9);border-radius:calc(var(--u)*2.2);padding:0;box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.2) rgba(40,60,70,.25);transition:transform .16s;overflow:visible;}\n.cbR-k.el-fire{background:linear-gradient(180deg,#F8DCC9,#EDB496);} .cbR-k.el-water{background:linear-gradient(180deg,#D6EAF7,#A3C9E7);} .cbR-k.el-nature{background:linear-gradient(180deg,#E0EFCD,#AFD495);} .cbR-k.el-neutral{background:linear-gradient(180deg,#E8DFF4,#C4B3DF);}\n.cbR-k .nm{position:absolute;left:calc(var(--u)*4.6);right:calc(var(--u)*.6);top:calc(var(--u)*.6);font:900 calc(var(--u)*2.5)/1.05 'EQ Baloo',sans-serif;color:#2E3A55;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\n.cbR-k .cost{position:absolute;left:calc(var(--u)*-1.2);top:calc(var(--u)*-1.2);width:calc(var(--u)*5);height:calc(var(--u)*5);border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#9BDEF7 45%,#529BB4);border:1.5px solid #fff;color:#fff;font:900 calc(var(--u)*3.2)/calc(var(--u)*4.6) 'EQ Baloo',sans-serif;text-align:center;text-shadow:0 1px 1px #2E5466;}\n.cbR-k .art{position:absolute;left:18%;top:calc(var(--u)*4);width:76%;height:calc(var(--u)*9.5);object-fit:contain;}\n.cbR-k .av{position:absolute;left:calc(var(--u)*.6);top:calc(var(--u)*4.2);display:flex;flex-direction:column;gap:calc(var(--u)*.6);}\n.cbR-k .av i{font-style:normal;font:900 calc(var(--u)*2.6)/calc(var(--u)*3.4) 'EQ Baloo',sans-serif;color:#fff;border-radius:calc(var(--u)*1);padding:0 calc(var(--u)*.7);min-width:calc(var(--u)*3);text-align:center;}\n.cbR-k .av .a{background:#D9706A;} .cbR-k .av .d{background:#6FA6CF;} .cbR-k .av .h{background:#7CBF5A;}\n.cbR-k .tx{position:absolute;left:calc(var(--u)*.6);right:calc(var(--u)*.6);bottom:calc(var(--u)*.8);height:calc(var(--u)*7.2);background:rgba(255,255,255,.72);border-radius:calc(var(--u)*1.2);font:800 calc(var(--u)*2.3)/1.15 'EQ Baloo',sans-serif;color:#3A4256;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 calc(var(--u)*.5);}\n.cbR-k.sel{transform:translateY(calc(var(--u)*-4));box-shadow:0 0 0 calc(var(--u)*.5) #ECCE9F,0 calc(var(--u)*1) calc(var(--u)*2) rgba(40,60,70,.3);} .cbR-k.no:not(.sel){filter:grayscale(.55);opacity:.62;}\n.cbR-show{position:absolute;transform:translateX(-50%);display:flex;gap:calc(var(--u)*.8);z-index:7;animation:cbIn .3s ease-out both;} .cbR-k.mini{width:calc(var(--w)*6.4);height:calc(var(--u)*18);} .cbR-k.mini .tx{display:none;} .cbR-k.mini .art{height:calc(var(--u)*9);}\n@keyframes cbIn{0%{opacity:0;margin-top:calc(var(--u)*3)}100%{opacity:1;margin-top:0}}\n.cbR-end{position:absolute;right:calc(var(--w)*1.5);bottom:calc(var(--u)*6);width:calc(var(--w)*11.5);padding:calc(var(--u)*2.2) 0;border:none;border-radius:calc(var(--u)*5);background:linear-gradient(180deg,#F3DDB5,#ECCE9F 55%,#DDB57B);box-shadow:0 calc(var(--u)*.6) 0 #B9935A;color:#6A4A1A;font:900 calc(var(--u)*3.6) 'EQ Baloo',sans-serif;} .cbR-end:disabled{opacity:.5;}\n.cbL-x{position:absolute;left:calc(var(--w)*1.5);top:calc(var(--u)*3);width:calc(var(--u)*7);height:calc(var(--u)*7);border-radius:50%;border:1.5px solid rgba(255,255,255,.7);background:rgba(255,255,255,.25);color:#fff;font:900 calc(var(--u)*3.4) sans-serif;}\n.cbL .cb-say{position:absolute;left:50%;top:calc(var(--u)*18);transform:translateX(-50%);background:rgba(190,228,227,.78);color:#2E5466;border-radius:calc(var(--u)*4);padding:calc(var(--u)*.6) calc(var(--u)*2.4);font:800 calc(var(--u)*3) 'EQ Baloo',sans-serif;opacity:0;transition:opacity .2s;pointer-events:none;z-index:10;width:max-content;max-width:40%;text-align:center;} .cbL .cb-say.on{opacity:1;}\n.cbL .cb-ov{position:absolute;inset:0;} .cbL .cb-win{max-height:92%;overflow:auto;}\n";
var CSS=".cb-scr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:12px;padding:56px 14px 16px;box-sizing:border-box;overflow-y:auto;background:linear-gradient(180deg,rgba(40,20,110,.55),rgba(40,20,110,.88)),url(img/lp/bg/w3a.webp) center/cover;}"
+".cb-logo{display:flex;flex-direction:column;align-items:center;} .cb-logo img{width:90px;} .cb-logo b{font:900 40px/1 'EQ Baloo',sans-serif;color:#FFE45C;text-shadow:0 4px 0 #6B2FD8;} .cb-logo span{font:900 24px/1 'EQ Baloo',sans-serif;color:#fff;letter-spacing:4px;}"
+".cb-team3{display:flex;gap:6px;justify-content:center;} .cb-team3 div{display:flex;flex-direction:column;align-items:center;} .cb-team3 img{height:96px;filter:drop-shadow(0 4px 4px rgba(0,0,0,.35));} .cb-team3 small{font:900 13px 'EQ Baloo',sans-serif;color:#fff;}"
+".cb-go{width:100%;max-width:360px;border:none;border-radius:22px;padding:14px;font:900 22px 'EQ Baloo',sans-serif;color:#5A2A00;background:linear-gradient(180deg,#FFE97A,#F5B01E);box-shadow:0 6px 0 #B8741E;} .cb-go.dim{filter:grayscale(.7);opacity:.7;}"
+".cb-row{display:flex;gap:10px;width:100%;max-width:360px;} .cb-b2{flex:1;border:3px solid #E9AE3E;border-radius:18px;background:linear-gradient(180deg,#FFF6DC,#FFE3A0);font:900 17px 'EQ Baloo',sans-serif;color:#4A1E72;padding:8px;box-shadow:0 4px 0 #B8741E;display:flex;align-items:center;justify-content:center;gap:6px;} .cb-b2 img{width:34px;} .cb-scr>.cb-b2{flex:none;width:100%;max-width:360px;}"
+".cb-info{font:800 14px 'EQ Baloo',sans-serif;color:#fff;text-align:center;max-width:360px;text-shadow:0 1px 0 rgba(0,0,0,.4);} .cb-h{font:900 26px 'EQ Baloo',sans-serif;color:#FFE45C;text-shadow:0 3px 0 #6B2FD8;display:flex;align-items:center;gap:8px;} .cb-h img{width:44px;}"
+".cb-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;max-width:380px;} .cb-tile{position:relative;background:#FFFBEA;border:3px solid #F5C53A;border-radius:18px;padding:6px;display:flex;flex-direction:column;align-items:center;} .cb-tile.el-fire{border-color:#FF8A3D;} .cb-tile.el-water{border-color:#3FA9F5;} .cb-tile.el-nature{border-color:#3FCF6B;}"
+".cb-tile>img{height:74px;} .cb-tile b{font:900 16px 'EQ Baloo',sans-serif;color:#2A1A62;} .cb-tile small{font:800 12px 'EQ Baloo',sans-serif;color:#7A5AB0;} .cb-tile span{display:flex;gap:2px;margin-top:3px;} .cb-tile span img{width:28px;height:28px;} .cb-tile em{position:absolute;top:4px;left:6px;font:900 11px 'EQ Baloo',sans-serif;font-style:normal;background:#B26BFF;color:#fff;border-radius:8px;padding:0 6px;} .cb-tile u{text-decoration:none;font:800 11px 'EQ Baloo',sans-serif;color:#C2203A;} .cb-tile.off{opacity:.5;}"
+".cb-num{position:absolute;top:-8px;right:-6px;width:30px;height:30px;border-radius:50%;background:#3FCF6B;color:#fff;font:900 18px/30px 'EQ Baloo',sans-serif;font-style:normal;text-align:center;border:3px solid #fff;} .cb-egg{width:150px;animation:prrNx 1.2s infinite;}"
+CSSB
+".cb-ov{position:absolute;inset:0;background:rgba(20,10,60,.7);display:flex;align-items:center;justify-content:center;z-index:20;} .cb-win{width:min(88%,360px);background:linear-gradient(180deg,#3A1A7A,#1E0E50);border:4px solid #F5C53A;border-radius:26px;padding:16px;display:flex;flex-direction:column;align-items:center;gap:10px;} .cb-win>b{font:900 34px 'EQ Baloo',sans-serif;color:#FFE45C;text-shadow:0 3px 0 #6B2FD8;} .cb-trophy{width:110px;}"
+".cb-new{background:#FFFBEA;border-radius:18px;padding:8px;display:flex;flex-direction:column;align-items:center;width:100%;box-sizing:border-box;} .cb-new img{height:80px;} .cb-new b{font:900 17px 'EQ Baloo',sans-serif;color:#2A1A62;} .cb-new small{font:800 12px 'EQ Baloo',sans-serif;color:#7A5AB0;text-align:center;} .cb-new span{display:flex;gap:3px;} .cb-new span img{width:34px;height:34px;} .cb-new span img.mut{filter:drop-shadow(0 0 6px #FF6FE0);}"
+".cb-new.hatch .eg{height:60px;animation:prrNx .8s infinite;} .cb-new.hatch .kd{animation:lpCardIn .6s cubic-bezier(.2,1.6,.4,1) both;}";
})();
