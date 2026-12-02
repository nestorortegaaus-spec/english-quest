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
var CD={fireball:{n:'Fire Ball',el:'fire',c:1,k:'atk',v:70},claw:{n:'Flame Claw',el:'fire',c:0,k:'atk',v:35},lava:{n:'Lava Blast',el:'fire',c:2,k:'all',v:45},
 star:{n:'Burning Star',el:'fire',c:1,k:'atk',v:40,burn:2},wave:{n:'Big Wave',el:'water',c:1,k:'atk',v:65},bubble:{n:'Bubble Shield',el:'water',c:1,k:'shield',v:80},
 ice:{n:'Ice Spike',el:'water',c:2,k:'atk',v:45,stun:1},whirl:{n:'Whirlpool',el:'water',c:2,k:'all',v:40},leaf:{n:'Healing Leaf',el:'nature',c:1,k:'heal',v:80},
 vine:{n:'Vine Whip',el:'nature',c:0,k:'atk',v:35},tornado:{n:'Tornado',el:'nature',c:1,k:'back',v:55},sun:{n:'Sun Flower',el:'nature',c:2,k:'healall',v:50},
 shield:{n:'Big Shield',el:'neutral',c:1,k:'guard',v:90},punch:{n:'Double Punch',el:'neutral',c:1,k:'atk',v:30,hits:2},moon:{n:'Sleepy Moon',el:'neutral',c:1,k:'atk',v:20,stun:1},
 poison:{n:'Poison Drop',el:'neutral',c:1,k:'atk',v:20,poison:3}};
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
 document.getElementById('cbFight').onclick=function(){ if(RUN<=0){ noRuns(); return; } battle(G.lv); };
 document.getElementById('cbTeam').onclick=team; document.getElementById('cbNest').onclick=nest; }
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
function battle(L){ var G=st(); css();
 var bossLv=L%5===0, me=G.team.map(mon).filter(Boolean).map(function(m,i){ return fighter(m.sp,hpOf(m),m.c,1+0.05*(m.lv-1),'me',i,m.nm); });
 var en=[]; if(bossLv){ var BO=BOSS[((L/5)-1)%BOSS.length]; en=[{side:'en',pos:0,boss:BO.a,nm:BO.n,el:BO.el,max:Math.round(900*(1+0.12*(L/5-1))),c:BO.c,mul:1+0.06*(L/5),st:{},sh:0}]; en[0].hp=en[0].max; }
 else { var keys=Object.keys(SP); for(var i=0;i<3;i++){ var sp=keys[(L*3+i*5+((Math.random()*2)|0))%keys.length]; en.push(fighter(sp,Math.round(SP[sp].hp*(0.85+0.06*(L-1))),SP[sp].c,0.9+0.05*(L-1),'en',i,SP[sp].n)); } }
 var ALL=me.concat(en), turn=1, energy=3, maxE=3, draw=5, shards=0, SHMAX=6, bursts=0, deck=[], disc=[], hand=[], busy=false, over=false, target=null, enE=3, enMax=3, enDeck=[], enDisc=[];
 function fighter(sp,hp,c,mul,side,pos,nm){ return {sp:sp,nm:nm,el:SP[sp].el,max:hp,hp:hp,c:c,mul:mul,side:side,pos:pos,sh:0,st:{}}; }
 var BG=['img/lp/bg/w3a.webp','img/lp/bg/w2a.webp','img/lp/bg/a1.webp','img/lp/bg/w5a.webp','img/lp/bg/w4a.webp'][L%5];
 host().innerHTML='<div class="cb-bt" style="background-image:linear-gradient(180deg,rgba(30,16,80,.25),rgba(30,16,80,.55)),url('+BG+')">'
  +'<div class="cb-top"><div class="cb-turn" id="cbTurn"></div><div class="cb-lvl">Nivel '+L+(bossLv?' 👑':'')+'</div></div>'
  +'<div class="cb-arena" id="cbAr"></div><div class="cb-say" id="cbSay"></div>'
  +'<div class="cb-hand" id="cbHand"></div>'
  +'<div class="cb-bar"><div class="cb-en"><img src="'+I+'ui/energy.webp" alt=""><b id="cbE"></b><div class="cb-sh"><i id="cbShd"></i></div></div><div class="cb-deck" id="cbDk"></div><button class="cb-end" id="cbEnd">TERMINAR<br>TURNO ⏭️</button></div></div>';
 var ar=document.getElementById('cbAr');
 ALL.forEach(function(f){ var d=document.createElement('div'); d.className='cb-f '+f.side+' p'+f.pos+(f.boss?' boss':''); d.innerHTML='<div class="cb-hp"><i></i><b></b></div><div class="cb-stt"></div><img class="cb-im" src="'+(f.boss?bimg(f.boss):fimg(f.sp))+'" alt=""><div class="cb-shd"></div><div class="cb-tg">🎯</div><small class="cb-nm">'+f.nm+'</small>'; ar.appendChild(d); f.el2=d;
  if(f.side==='en')d.onclick=function(){ if(f.hp<=0||over)return; target=f; try{sTap();}catch(e){} paint(); bubble('🎯 Tus ataques van a <b>'+f.nm+'</b>',1400); }; });
 [0,1,2].forEach(function(k){ var t=document.createElement('div'); t.className='cb-row-lbl p'+k; t.textContent=['ADELANTE','MEDIO','ATRÁS'][k]; });
 function alive(side){ return ALL.filter(function(f){ return f.side===side&&f.hp>0; }); }
 function front(side){ var a=alive(side).sort(function(x,y){ return x.pos-y.pos; }); return a[0]; }
 function back(side){ var a=alive(side).sort(function(x,y){ return y.pos-x.pos; }); return a[0]; }
 function ownerOf(card){ return ALL[card.o]; }
 function build(side){ var d=[]; ALL.forEach(function(f,i){ if(f.side!==side)return; f.c.forEach(function(k){ d.push({k:k,o:i}); d.push({k:k,o:i}); }); if(f.boss)f.c.forEach(function(k){ d.push({k:k,o:i}); }); }); return shuffle(d); }
 deck=build('me'); enDeck=build('en');
 function drawN(n){ for(var i=0;i<n;i++){ if(!deck.length){ deck=shuffle(disc); disc=[]; } var cd=deck.pop(); if(!cd)break; if(ownerOf(cd).hp<=0){ i--; if(!deck.length&&!disc.length)break; continue; } hand.push(cd); } }
 function bubble(t,ms){ var e=document.getElementById('cbSay'); if(!e)return; e.innerHTML=t; e.classList.add('on'); clearTimeout(bubble.t); bubble.t=setTimeout(function(){ e.classList.remove('on'); },ms||1800); }
 function paint(){ ALL.forEach(function(f){ var d=f.el2; d.querySelector('.cb-hp i').style.width=Math.max(0,f.hp/f.max*100)+'%'; d.querySelector('.cb-hp b').textContent=Math.max(0,Math.round(f.hp));
   d.classList.toggle('ko',f.hp<=0); d.classList.toggle('tgt',target===f&&f.hp>0); d.querySelector('.cb-shd').style.opacity=f.sh>0?1:0; d.querySelector('.cb-shd').textContent=f.sh>0?'🛡️'+f.sh:'';
   var s=''; if(f.st.poison)s+='☠️'+f.st.poison; if(f.st.burn)s+='🔥'+f.st.burn; if(f.st.stun)s+='💤'; d.querySelector('.cb-stt').textContent=s;
   if(f.hp<=0){ var im=d.querySelector('.cb-im'); var ko=f.boss?bimg(f.boss,3):fimg(f.sp,3); if(im.getAttribute('src')!==ko)im.src=ko; } });
  document.getElementById('cbE').textContent=energy+'/'+maxE; document.getElementById('cbShd').style.width=(shards/SHMAX*100)+'%'; document.getElementById('cbDk').innerHTML='🂠 '+deck.length+'<br><small>mazo</small>';
  var h=document.getElementById('cbHand'); h.innerHTML=''; hand.forEach(function(cd,i){ var C=CD[cd.k], ow=ownerOf(cd), dead=ow.hp<=0, slp=!!ow.st.stun, can=!busy&&!over&&!dead&&!slp&&C.c<=energy;
   var b=document.createElement('button'); b.className='cb-card el-'+C.el+(can?'':' no')+(slp?' slp':''); b.innerHTML='<img class="fr" src="'+I+'ui/fr_'+C.el+'.webp" alt=""><img class="art" src="'+I+'c/'+cd.k+'.webp" alt=""><span class="cost">'+C.c+'</span><img class="own" src="'+fimg(ow.sp)+'" alt=""><b class="nm">'+C.n+'</b><i class="fx">'+fxText(C)+'</i>'+(slp?'<em>💤</em>':'');
   b.onclick=function(){ play(i,b); }; h.appendChild(b); });
  document.getElementById('cbEnd').disabled=busy||over; document.getElementById('cbTurn').innerHTML=(busy&&!over?'⏳ Turno rival':'🟢 TU TURNO')+' · '+turn+(turn>=10?' 🌕':''); }
 function fxText(C){ var t={atk:'⚔️'+C.v+(C.hits?'×'+C.hits:''),all:'⚔️'+C.v+' a todos',back:'⚔️'+C.v+' al de atrás',shield:'🛡️'+C.v,guard:'🛡️'+C.v+' al de adelante',heal:'💚'+C.v,healall:'💚'+C.v+' a todos'}[C.k]; if(C.stun)t+=' 💤'; if(C.poison)t+=' ☠️'; if(C.burn)t+=' 🔥'; return t; }
 function center(f){ var r=f.el2.querySelector('.cb-im').getBoundingClientRect(), a=ar.getBoundingClientRect(); return [r.left-a.left+r.width/2,r.top-a.top+r.height/2]; }
 function pop(f,txt,col){ var c=center(f), p=document.createElement('div'); p.className='cb-pop'; p.style.left=c[0]+'px'; p.style.top=(c[1]-30)+'px'; p.style.color=col; p.textContent=txt; ar.appendChild(p); setTimeout(function(){ p.remove(); },1100); }
 function pose(f,k,ms){ var im=f.el2.querySelector('.cb-im'); if(f.hp<=0)return; im.src=f.boss?bimg(f.boss,k):fimg(f.sp,k); if(ms)setTimeout(function(){ if(f.hp>0)im.src=f.boss?bimg(f.boss,0):fimg(f.sp,0); },ms); }
 function fly(from,to,k){ var a=center(from), b=center(to), e=document.createElement('img'); e.src=I+'c/'+k+'.webp'; e.className='cb-proj'; e.style.left=a[0]+'px'; e.style.top=a[1]+'px'; ar.appendChild(e);
  var an=e.animate([{transform:'translate(-50%,-50%) scale(.5) rotate(0)'},{transform:'translate(calc(-50% + '+(b[0]-a[0])+'px),calc(-50% + '+(b[1]-a[1])+'px)) scale(1.1) rotate(200deg)'}],{duration:380,easing:'ease-in'});
  return new Promise(function(r){ an.onfinish=function(){ e.remove(); r(); }; }); }
 function lunge(f){ var dir=f.side==='me'?1:-1; f.el2.animate([{transform:'translateX(0)'},{transform:'translateX('+(dir*28)+'px) scale(1.06)'},{transform:'translateX(0)'}],{duration:420,easing:'ease-out'}); }
 function shakeF(f){ f.el2.animate([{transform:'translateX(-7px)'},{transform:'translateX(7px)'},{transform:'translateX(-4px)'},{transform:'translateX(0)'}],{duration:300}); }
 function mult(src,tgt,C){ var m=1; if(BEAT[C.el]===tgt.el)m*=1.3; else if(BEAT[tgt.el]===C.el)m*=0.8; if(C.el===src.el)m*=1.1; return m; }
 function hurt(src,tgt,C,base){ var m=mult(src,tgt,C), dmg=Math.round(base*m*src.mul), blk=Math.min(tgt.sh,dmg); tgt.sh-=blk; dmg-=blk; tgt.hp=Math.max(0,tgt.hp-dmg);
  pose(tgt,2,500); shakeF(tgt); pop(tgt,(dmg>0?'−'+dmg:'🛡️'),m>1.2?'#FFE45C':'#FF5A6E'); if(blk>0&&dmg>0)setTimeout(function(){ pop(tgt,'🛡️−'+blk,'#8FD8FF'); },250);
  if(m>1.2){ bubble('💥 ¡Súper efectivo! '+ELI[C.el]+' le gana a '+ELI[tgt.el],1500); sayW('Super effective!'); } snd(150,.1,'square',.07,0);
  if(C.stun&&tgt.hp>0){ tgt.st.stun=1; } if(C.poison&&tgt.hp>0)tgt.st.poison=(tgt.st.poison||0)+C.poison; if(C.burn&&tgt.hp>0)tgt.st.burn=(tgt.st.burn||0)+C.burn;
  if(tgt.hp<=0){ snd(90,.4,'sawtooth',.09,0); pop(tgt,'K.O.','#fff'); if(target===tgt)target=null; } }
 function act(src,k){ var C=CD[k], side=src.side, foe=side==='me'?'en':'me', p=Promise.resolve();
  sayW(C.n,1); lunge(src); pose(src,1,600);
  if(C.k==='atk'||C.k==='back'){ var t=C.k==='back'?back(foe):(side==='me'&&target&&target.hp>0?target:front(foe)); if(!t)return p; var hits=C.hits||1, ch=Promise.resolve();
   for(var h=0;h<hits;h++)ch=ch.then(function(){ return fly(src,t,k).then(function(){ hurt(src,t,C,C.v); paint(); }); });
   return ch; }
  if(C.k==='all'){ return Promise.all(alive(foe).map(function(t){ return fly(src,t,k).then(function(){ hurt(src,t,C,C.v); }); })).then(paint); }
  if(C.k==='shield'||C.k==='guard'){ var t2=C.k==='shield'?src:front(side); return fly(src,t2,k).then(function(){ t2.sh+=C.v; pop(t2,'🛡️+'+C.v,'#8FD8FF'); snd(1200,.1,'triangle',.08,0); paint(); }); }
  if(C.k==='heal'){ var t3=alive(side).sort(function(x,y){ return x.hp/x.max-y.hp/y.max; })[0]; return fly(src,t3,k).then(function(){ var v=Math.min(C.v,t3.max-t3.hp); t3.hp+=v; pop(t3,'+'+v,'#7CF29A'); snd(900,.12,'sine',.08,0); paint(); }); }
  if(C.k==='healall'){ return Promise.all(alive(side).map(function(t){ return fly(src,t,k).then(function(){ var v=Math.min(C.v,t.max-t.hp); t.hp+=v; pop(t,'+'+v,'#7CF29A'); }); })).then(function(){ snd(900,.12,'sine',.08,0); paint(); }); }
  return p; }
 function addShards(n){ shards+=n; while(shards>=SHMAX){ shards-=SHMAX; if(maxE<6){ maxE++; bursts++; if(bursts%2===0)draw=Math.min(7,draw+1); bubble('⚡ ¡ESTALLIDO DE ENERGÍA! Ahora tenés '+maxE+' de energía por turno'+(bursts%2===0?' y robás '+draw+' cartas':''),2600); sayW('Energy burst!'); snd(880,.1,'triangle',.1,0); snd(1320,.14,'triangle',.1,.1); snd(1760,.18,'triangle',.1,.2); } } }
 function play(i,el){ if(busy||over)return; var cd=hand[i], C=CD[cd.k], ow=ownerOf(cd); if(ow.hp<=0){ bubble('Ese peleador está K.O.'); return; } if(ow.st.stun){ bubble('💤 '+ow.nm+' está dormido este turno'); return; }
  if(C.c>energy){ el.animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:250}); bubble('⚡ Te falta energía para esa carta'); try{sBad();}catch(e){} return; }
  energy-=C.c; addShards(C.c); hand.splice(i,1); disc.push(cd); busy=true; paint();
  act(ow,cd.k).then(function(){ busy=false; check(); paint(); }); }
 function check(){ if(over)return true; if(!alive('en').length){ over=true; setTimeout(win,700); return true; } if(!alive('me').length){ over=true; setTimeout(lose,700); return true; } return false; }
 function tick(side){ alive(side).forEach(function(f){ var d=0; if(f.st.poison){ d+=15; f.st.poison--; } if(f.st.burn){ d+=20; f.st.burn--; } if(turn>=10)d+=15*(turn-9); if(d){ f.hp=Math.max(0,f.hp-d); pop(f,'−'+d+(turn>=10?' 🌕':''),'#C46BFF'); if(f.hp<=0)pop(f,'K.O.','#fff'); } }); paint(); }
 function startTurn(){ if(over)return; alive('me').forEach(function(f){ f.sh=0; }); energy=maxE; drawN(draw); busy=false; paint(); bubble(turn===1?'Tocá una carta para jugarla. Tocá un rival para apuntarle 🎯':'🟢 ¡Tu turno! ⚡'+energy+' de energía',turn===1?3200:1400); if(turn===10){ bubble('🌕 ¡Luna roja! Desde ahora todos pierden vida al final del turno',2600); } }
 document.getElementById('cbEnd').onclick=function(){ if(busy||over)return; addShards(energy); energy=0; disc=disc.concat(hand); hand=[]; alive('me').forEach(function(f){ f.st.stun=0; }); tick('me'); if(check())return; busy=true; paint(); setTimeout(enemyTurn,500); };
 async function enemyTurn(){ alive('en').forEach(function(f){ f.sh=0; }); var e=enMax, hd=[]; for(var n=0;n<5;n++){ if(!enDeck.length){ enDeck=shuffle(enDisc); enDisc=[]; } var cd=enDeck.pop(); if(cd&&ALL[cd.o].hp>0)hd.push(cd); }
  if(en[0].boss)e+=1; bubble('⏳ Juega el rival…',1200); await wait(700);
  hd.sort(function(a,b){ var A=CD[a.k], B2=CD[b.k]; var pa=(A.k==='atk'||A.k==='all'||A.k==='back')?0:1, pb=(B2.k==='atk'||B2.k==='all'||B2.k==='back')?0:1; return pa-pb||Math.random()-.5; });
  for(var j=0;j<hd.length;j++){ if(over)return; var c2=hd[j], C2=CD[c2.k], o2=ALL[c2.o]; if(C2.c>e||o2.hp<=0||o2.st.stun)continue; if(C2.k==='heal'&&!alive('en').some(function(f){ return f.hp<f.max*0.7; }))continue; if(Math.random()<0.15)continue;
   e-=C2.c; await act(o2,c2.k); if(check())return; await wait(350); }
  enDisc=enDisc.concat(hd); alive('en').forEach(function(f){ f.st.stun=0; }); tick('en'); if(check())return; enMax=Math.min(5,3+Math.floor(turn/3)); turn++; startTurn(); }
 function win(){ RUN--; var G=st(), coins=40+L*5, unl=UNLOCK[L], txt=''; G.coins+=coins; G.lv=Math.max(G.lv,L+1); G.team.forEach(function(id){ var m=mon(id); if(m&&m.lv<10)m.lv++; });
  if(unl&&!G.mons.some(function(m){ return m.sp===unl&&!m.gen; })){ G.mons.push(mk(unl,++G.uid)); txt+='<div class="cb-new"><img src="'+fimg(unl)+'" alt=""><b>¡Nuevo amigo: '+SP[unl].n+'!</b><small>'+SP[unl].es+' '+ELI[SP[unl].el]+' · ya podés ponerlo en tu equipo</small></div>'; }
  var hk=null; if(G.egg)hk=hatch(); save();
  var el=document.createElement('div'); el.className='cb-ov'; el.innerHTML='<div class="cb-win"><img class="cb-trophy" src="'+I+'ui/trophy.webp" alt=""><b>¡GANASTE!</b><div class="cb-info">🪙 +'+coins+' monedas · tu equipo subió de nivel ⭐</div>'+txt
   +(hk?'<div class="cb-new hatch"><img src="'+I+'ui/egg2.webp" alt="" class="eg"><img src="'+fimg(hk.kid.sp)+'" alt="" class="kd"><b>¡Nació '+hk.kid.nm+'! (Gen '+hk.kid.gen+')</b><span>'+hk.kid.c.map(function(k,i){ return '<img src="'+I+'c/'+k+'.webp" class="'+(i===hk.mut?'mut':'')+'" alt="">'; }).join('')+'</span>'+(hk.mut>=0?'<small>✨ ¡Mutación! Tiene una carta nueva: '+CD[hk.kid.c[hk.mut]].n+'</small>':'<small>Heredó cartas de sus dos papás</small>')+'</div>':'')
   +'<button class="cb-go" id="cbNext">CONTINUAR ▶</button></div>';
  host().firstChild.appendChild(el); try{ sWin(); burst(100); }catch(e){} sayW(hk?'A baby is born!':'You win!'); document.getElementById('cbNext').onclick=home; }
 function lose(){ RUN--; var G=st(); G.coins+=10; save(); var el=document.createElement('div'); el.className='cb-ov'; el.innerHTML='<div class="cb-win"><b>¡Casi!</b><div class="cb-info">El rival ganó esta vez. 🪙 +10 por intentarlo.<br>💡 Probá otro equipo o tener una cría con mejores cartas.</div><button class="cb-go" id="cbNext">CONTINUAR ▶</button></div>';
  host().firstChild.appendChild(el); try{ sBad(); }catch(e){} sayW('Almost!'); document.getElementById('cbNext').onclick=home; }
 window.__cb={all:ALL,hand:function(){ return hand; },play:function(i){ play(i,document.querySelectorAll('.cb-card')[i]); },end:function(){ document.getElementById('cbEnd').onclick(); },state:function(){ return {turn:turn,energy:energy,maxE:maxE,busy:busy,over:over,me:alive('me').length,en:alive('en').length,hand:hand.length}; }};
 drawN(draw); paint(); GAME.stop(); bubble(bossLv?'👑 ¡Jefe! '+en[0].nm:'⚔️ ¡A pelear!',1600); sayW(bossLv?'Boss battle!':'Fight!'); startTurn(); }

var CSS=".cb-scr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:12px;padding:56px 14px 16px;box-sizing:border-box;overflow-y:auto;background:linear-gradient(180deg,rgba(40,20,110,.55),rgba(40,20,110,.88)),url(img/lp/bg/w3a.webp) center/cover;}"
+".cb-logo{display:flex;flex-direction:column;align-items:center;} .cb-logo img{width:90px;} .cb-logo b{font:900 40px/1 'EQ Baloo',sans-serif;color:#FFE45C;text-shadow:0 4px 0 #6B2FD8;} .cb-logo span{font:900 24px/1 'EQ Baloo',sans-serif;color:#fff;letter-spacing:4px;}"
+".cb-team3{display:flex;gap:6px;justify-content:center;} .cb-team3 div{display:flex;flex-direction:column;align-items:center;} .cb-team3 img{height:96px;filter:drop-shadow(0 4px 4px rgba(0,0,0,.35));} .cb-team3 small{font:900 13px 'EQ Baloo',sans-serif;color:#fff;}"
+".cb-go{width:100%;max-width:360px;border:none;border-radius:22px;padding:14px;font:900 22px 'EQ Baloo',sans-serif;color:#5A2A00;background:linear-gradient(180deg,#FFE97A,#F5B01E);box-shadow:0 6px 0 #B8741E;} .cb-go.dim{filter:grayscale(.7);opacity:.7;}"
+".cb-row{display:flex;gap:10px;width:100%;max-width:360px;} .cb-b2{flex:1;border:3px solid #E9AE3E;border-radius:18px;background:linear-gradient(180deg,#FFF6DC,#FFE3A0);font:900 17px 'EQ Baloo',sans-serif;color:#4A1E72;padding:8px;box-shadow:0 4px 0 #B8741E;display:flex;align-items:center;justify-content:center;gap:6px;} .cb-b2 img{width:34px;} .cb-scr>.cb-b2{flex:none;width:100%;max-width:360px;}"
+".cb-info{font:800 14px 'EQ Baloo',sans-serif;color:#fff;text-align:center;max-width:360px;text-shadow:0 1px 0 rgba(0,0,0,.4);} .cb-h{font:900 26px 'EQ Baloo',sans-serif;color:#FFE45C;text-shadow:0 3px 0 #6B2FD8;display:flex;align-items:center;gap:8px;} .cb-h img{width:44px;}"
+".cb-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;max-width:380px;} .cb-tile{position:relative;background:#FFFBEA;border:3px solid #F5C53A;border-radius:18px;padding:6px;display:flex;flex-direction:column;align-items:center;} .cb-tile.el-fire{border-color:#FF8A3D;} .cb-tile.el-water{border-color:#3FA9F5;} .cb-tile.el-nature{border-color:#3FCF6B;}"
+".cb-tile>img{height:74px;} .cb-tile b{font:900 16px 'EQ Baloo',sans-serif;color:#2A1A62;} .cb-tile small{font:800 12px 'EQ Baloo',sans-serif;color:#7A5AB0;} .cb-tile span{display:flex;gap:2px;margin-top:3px;} .cb-tile span img{width:28px;height:28px;} .cb-tile em{position:absolute;top:4px;left:6px;font:900 11px 'EQ Baloo',sans-serif;font-style:normal;background:#B26BFF;color:#fff;border-radius:8px;padding:0 6px;} .cb-tile u{text-decoration:none;font:800 11px 'EQ Baloo',sans-serif;color:#C2203A;} .cb-tile.off{opacity:.5;}"
+".cb-num{position:absolute;top:-8px;right:-6px;width:30px;height:30px;border-radius:50%;background:#3FCF6B;color:#fff;font:900 18px/30px 'EQ Baloo',sans-serif;font-style:normal;text-align:center;border:3px solid #fff;} .cb-egg{width:150px;animation:prrNx 1.2s infinite;}"
+".cb-bt{position:absolute;inset:0;display:flex;flex-direction:column;background-size:cover;background-position:center;overflow:hidden;}"
+".cb-top{display:flex;justify-content:center;align-items:center;gap:8px;padding:10px 8px 0 52px;flex:none;} .cb-turn{background:linear-gradient(180deg,#5A3AD8,#3A1A9A);border:3px solid #B9A6FF;border-radius:16px;color:#fff;font:900 16px 'EQ Baloo',sans-serif;padding:4px 14px;} .cb-lvl{font:900 14px 'EQ Baloo',sans-serif;color:#FFE45C;text-shadow:0 2px 0 #3A1A7A;}"
+".cb-arena{position:relative;flex:1;min-height:0;} .cb-f{position:absolute;width:25%;display:flex;flex-direction:column;align-items:center;transition:opacity .4s,filter .4s;} .cb-f.me.p0{left:22%;top:36%;} .cb-f.me.p1{left:0;top:6%;} .cb-f.me.p2{left:0;top:64%;}"
+".cb-f.en.p0{right:22%;top:36%;} .cb-f.en.p1{right:0;top:6%;} .cb-f.en.p2{right:0;top:64%;} .cb-f.en .cb-im{transform:scaleX(-1);} .cb-f.boss{right:0;top:20%;width:48%;} .cb-f.boss .cb-im{transform:none;}"
+".cb-im{width:100%;filter:drop-shadow(0 5px 5px rgba(0,0,0,.4));} .cb-hp{position:relative;width:92%;height:14px;border-radius:8px;background:#2A1660;border:2px solid #fff;overflow:hidden;margin-bottom:2px;} .cb-hp i{display:block;height:100%;background:linear-gradient(180deg,#8CF59A,#22B04A);transition:width .35s;} .cb-f.en .cb-hp i{background:linear-gradient(180deg,#FF8A95,#D81E3A);}"
+".cb-hp b{position:absolute;inset:0;font:900 10px/12px 'EQ Baloo',sans-serif;color:#fff;text-align:center;text-shadow:0 1px 0 #000;} .cb-stt{font-size:12px;min-height:14px;color:#fff;font-weight:900;text-shadow:0 1px 0 #000;} .cb-nm{font:900 11px 'EQ Baloo',sans-serif;color:#fff;text-shadow:0 1px 0 #000;}"
+".cb-shd{position:absolute;top:40%;left:50%;transform:translateX(-50%);background:rgba(63,169,245,.85);color:#fff;border-radius:10px;padding:0 6px;font:900 12px 'EQ Baloo',sans-serif;opacity:0;transition:opacity .2s;} .cb-f.ko{opacity:.55;filter:grayscale(.8);} .cb-tg{position:absolute;top:30%;left:50%;transform:translateX(-50%);font-size:30px;display:none;animation:prrNx .9s infinite;} .cb-f.tgt .cb-tg{display:block;}"
+".cb-pop{position:absolute;transform:translate(-50%,0);font:900 24px 'EQ Baloo',sans-serif;text-shadow:0 2px 0 #000,0 0 6px #000;pointer-events:none;animation:cbPop 1.1s ease-out forwards;z-index:9;} @keyframes cbPop{0%{transform:translate(-50%,10px) scale(.6);opacity:0}20%{transform:translate(-50%,0) scale(1.2);opacity:1}100%{transform:translate(-50%,-46px) scale(1);opacity:0}}"
+".cb-proj{position:absolute;width:54px;height:54px;z-index:8;pointer-events:none;filter:drop-shadow(0 0 10px #fff);} .cb-say{position:absolute;left:50%;bottom:196px;transform:translateX(-50%);background:#fff;border-radius:14px;padding:4px 12px;font:800 14px 'EQ Baloo',sans-serif;color:#4A1E72;opacity:0;transition:opacity .2s;pointer-events:none;z-index:10;width:max-content;max-width:90%;text-align:center;} .cb-say.on{opacity:1;}"
+".cb-hand{flex:none;display:flex;gap:6px;overflow-x:auto;padding:8px 8px 4px;min-height:132px;align-items:flex-end;} .cb-card{position:relative;flex:none;width:96px;height:126px;border:none;background:none;padding:0;transition:transform .15s;} .cb-card:active{transform:translateY(-8px) scale(1.05);}"
+".cb-card .fr{position:absolute;inset:0;width:100%;height:100%;} .cb-card .art{position:absolute;left:14%;top:16%;width:72%;height:52%;object-fit:contain;} .cb-card .cost{position:absolute;top:-4px;left:-4px;width:28px;height:28px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#8FD8FF,#1458B8);border:2px solid #fff;color:#fff;font:900 16px/24px 'EQ Baloo',sans-serif;}"
+".cb-card .own{position:absolute;top:-6px;right:-6px;width:30px;height:30px;object-fit:contain;background:#fff;border-radius:50%;border:2px solid #F5C53A;} .cb-card .nm{position:absolute;left:6%;right:6%;bottom:16%;font:900 11px/1 'EQ Baloo',sans-serif;color:#2A1A62;} .cb-card .fx{position:absolute;left:4px;right:4px;bottom:-2px;font:900 11px 'EQ Baloo',sans-serif;font-style:normal;color:#fff;background:rgba(30,16,80,.85);border-radius:8px;}"
+".cb-card.no{filter:grayscale(.8) brightness(.8);} .cb-card em{position:absolute;inset:0;font-size:40px;display:flex;align-items:center;justify-content:center;font-style:normal;}"
+".cb-bar{flex:none;display:flex;align-items:center;gap:8px;padding:4px 10px 10px;} .cb-en{display:flex;align-items:center;gap:4px;background:rgba(30,16,80,.75);border:3px solid #8FD8FF;border-radius:30px;padding:2px 12px 2px 2px;position:relative;} .cb-en img{width:46px;} .cb-en b{font:900 22px 'EQ Baloo',sans-serif;color:#fff;}"
+".cb-sh{position:absolute;left:50px;right:12px;bottom:-6px;height:6px;border-radius:4px;background:#2A1660;overflow:hidden;} .cb-sh i{display:block;height:100%;background:linear-gradient(90deg,#8FD8FF,#FFE45C);transition:width .3s;} .cb-deck{font:900 14px/1 'EQ Baloo',sans-serif;color:#fff;text-align:center;} .cb-deck small{font-size:10px;}"
+".cb-end{margin-left:auto;border:none;border-radius:20px;padding:8px 14px;font:900 16px/1.05 'EQ Baloo',sans-serif;color:#5A2A00;background:linear-gradient(180deg,#FFE97A,#F5B01E);box-shadow:0 5px 0 #B8741E;} .cb-end:disabled{filter:grayscale(.7);opacity:.7;}"
+".cb-ov{position:absolute;inset:0;background:rgba(20,10,60,.7);display:flex;align-items:center;justify-content:center;z-index:20;} .cb-win{width:min(88%,360px);background:linear-gradient(180deg,#3A1A7A,#1E0E50);border:4px solid #F5C53A;border-radius:26px;padding:16px;display:flex;flex-direction:column;align-items:center;gap:10px;} .cb-win>b{font:900 34px 'EQ Baloo',sans-serif;color:#FFE45C;text-shadow:0 3px 0 #6B2FD8;} .cb-trophy{width:110px;}"
+".cb-new{background:#FFFBEA;border-radius:18px;padding:8px;display:flex;flex-direction:column;align-items:center;width:100%;box-sizing:border-box;} .cb-new img{height:80px;} .cb-new b{font:900 17px 'EQ Baloo',sans-serif;color:#2A1A62;} .cb-new small{font:800 12px 'EQ Baloo',sans-serif;color:#7A5AB0;text-align:center;} .cb-new span{display:flex;gap:3px;} .cb-new span img{width:34px;height:34px;} .cb-new span img.mut{filter:drop-shadow(0 0 6px #FF6FE0);}"
+".cb-new.hatch .eg{height:60px;animation:prrNx .8s infinite;} .cb-new.hatch .kd{animation:lpCardIn .6s cubic-bezier(.2,1.6,.4,1) both;}";
})();
