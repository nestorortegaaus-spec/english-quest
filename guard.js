/* 🛡️ MAGIC GUARDIANS — juego original de defensa para la Sala de Juegos (arte ChatGPT en img/guard/).
   El zorrito mago defiende el CRISTAL ARCOÍRIS del castillo de abajo. Los gólems de piedra salen de arriba
   caminando y tiran piedritas. El zorrito tira chispas mágicas: rompe caramelos y ladrillos; la piedra no se rompe;
   los arbustos tapan. Los gólems vencidos sueltan las LETRAS de la palabra en inglés y burbujas de poder.
   Poderes: Shield (escudo al zorrito y al cristal), Freeze (congela gólems), Fire (golpe a todos los gólems).
   Botonera: imagen img/guard/pad3.webp (cruz grande y pegada) con zonas táctiles encima (multitouch: moverse y tirar a la vez).
   🔮 EL CRISTAL HABLA: cada nivel el cristal da una MISIÓN en inglés con su voz (Break 5 pink candies!, Freeze 3 golems!,
   Don't let them touch the crystal!, Find the hidden star!…). Arriba queda el avance; si la cumple → premio.
   👑 JEFE cada 5 niveles: el GÓLEM GIGANTE. Cada chispazo le arranca una palabra; hay que juntarlas en orden para armar
   la frase (hay palabras trampa). Al completarla el jefe cae y el cristal dice la frase entera.
   Sin emojis en el final ni en la palabra (pedido del dueño): se usan los dibujos del álbum (albArt) cuando existen.
   No da gemas (regla: los arcade no dan gemas). */
(function(){
var IMG='img/guard/', CACHE={}, KEYS=null;
function im(n){ if(!CACHE[n]){ CACHE[n]=new Image(); CACHE[n].src=IMG+n+'.webp'; } return CACHE[n]; }
['board','pad3','candy','brick','brickboom','stone','rock','bush','crystal','boom','spark','pebble','shield','b_heart','b_shield','b_snow','b_star',
 'fox_u','fox_d','fox_l','fox_r','gol_u','gol_d','gol_l','gol_r'].forEach(im);
function st(){ if(!S.guard)S.guard={lv:1,best:0}; return S.guard; }
/* tablero: grilla 13x11 dentro de board.webp (1086x1448) */
var BW=1086, SRC_H=1180, COLS=13, ROWS=11, CRY={x:6,y:10}, START={x:4,y:10};
/* 🌍 MUNDOS: uno nuevo cada 5 niveles (el nivel 5, 10, 15… es su jefe). Después del 25 vuelven a empezar, más difíciles.
   g = grilla dentro del tablero (x0,y0,ancho,alto en px de 1086x1448). Bloques: soft (1 golpe), hard (2), solid (no se rompe), bush (tapa).
   boss: sentence = armar la frase · translate = frase en castellano, armarla en inglés · spell = deletrear · answer = responder la pregunta · listen = armarla de oído */
var WORLDS=[
 {k:'meadow',foe:['golems','gólems'],n:'Candy Meadow',es:'la Pradera de Caramelos',board:'board',g:[75,300,970,785],soft:'candy',hard:'brick',hardcr:'brickboom',boom:'brickboom',solid:'stone',rock:'rock',bush:'bush',en:'gol',boss:'gol_d',bossN:'Giant Golem',bossEs:'al Gólem Gigante',bg:'sentence',
  softN:['pink candies','caramelos rosas','Candies'],hardN:['orange bricks','ladrillos naranjas','Bricks'],sp:1,hp:0},
 {k:'ice',foe:['snowmen','muñecos de nieve'],n:'Ice Kingdom',es:'el Reino de Hielo',board:'board_ice',g:[78,272,932,815],en:'ice_e',boss:'ice_boss',bossN:'Snow King',bossEs:'al Rey de las Nieves',bg:'translate',
  softN:['snow blocks','bloques de nieve','Snow'],hardN:['ice blocks','bloques de hielo','Ice'],sp:1.3,hp:0},
 {k:'sand',foe:['crabs','cangrejos'],n:'Sand Island',es:'la Isla de Arena',board:'board_sand',g:[76,280,932,808],en:'sand_e',boss:'sand_boss',bossN:'Crab King',bossEs:'al Cangrejo Rey',bg:'spell',
  softN:['sand castles','castillos de arena','Sand castles'],hardN:['coconut boxes','cajas de cocos','Boxes'],sp:1.15,hp:0},
 {k:'lava',foe:['lava golems','gólems de lava'],n:'Lava Volcano',es:'el Volcán de Lava',board:'board_lava',g:[80,270,928,818],en:'lava_e',boss:'lava_boss',bossN:'Lava Dragon',bossEs:'al Dragón de Lava',bg:'answer',
  softN:['lava rocks','rocas de lava','Lava rocks'],hardN:['black stones','piedras negras','Stones'],sp:0.9,hp:1},
 {k:'night',foe:['shadows','sombras'],n:'Night Forest',es:'el Bosque Nocturno',board:'board_night',g:[80,278,930,812],en:'night_e',boss:'night_boss',bossN:'Wizard Owl',bossEs:'al Búho Brujo',bg:'listen',
  softN:['mushrooms','hongos','Mushrooms'],hardN:['logs','troncos','Logs'],sp:1.1,hp:0,hide:1}];
WORLDS.forEach(function(w){ if(w.k==='meadow')return; ['soft','hard','hardcr','boom','solid','bush'].forEach(function(t){ w[t]=w.k+'_'+t; }); w.rock=w.solid; });
function worldOf(level){ return WORLDS[Math.floor((level-1)/5)%WORLDS.length]; }
/* preguntas del Dragón de Lava: pregunta, traducción, respuesta */
var QA=[['What color is the sky?','¿De qué color es el cielo?','The sky is blue'],['What color is the grass?','¿De qué color es el pasto?','The grass is green'],
 ['Where do fish live?','¿Dónde viven los peces?','Fish live in water'],['What does a cat say?','¿Qué dice un gato?','A cat says meow'],
 ['How many legs does a dog have?','¿Cuántas patas tiene un perro?','A dog has four legs'],['What is the weather like?','¿Cómo está el tiempo?','It is sunny today'],
 ['What do you write with?','¿Con qué escribís?','I write with a pencil'],['Where do birds sleep?','¿Dónde duermen los pájaros?','Birds sleep in trees'],
 ['What is your favorite fruit?','¿Cuál es tu fruta favorita?','I like red apples'],['What do bees make?','¿Qué hacen las abejas?','Bees make honey'],
 ['Where is the moon?','¿Dónde está la luna?','The moon is in the sky'],['What do you wear on your feet?','¿Qué usás en los pies?','I wear my shoes'],
 ['What color is a banana?','¿De qué color es una banana?','A banana is yellow'],['What do you drink in the morning?','¿Qué tomás a la mañana?','I drink warm milk'],
 ['Who is your best friend?','¿Quién es tu mejor amigo?','My pet is my friend'],['What do cows give us?','¿Qué nos dan las vacas?','Cows give us milk']];
var SPAWNS=[[0,0],[6,0],[12,0]];
/* botonera: coordenadas en pad3.webp (853x632) */
var PW=853, PH=632, PAD={x:223,y:276,r:215}, MAG={x:630,y:371,r:150},
 SPL=[{k:'shield',x0:438,x1:568,cx:549},{k:'freeze',x0:570,x1:698,cx:680},{k:'fire',x0:700,x1:832,cx:810}], SPY0=78, SPY1=218, BADGE_Y=198;
var ARW={u:[131,80,184,150],d:[131,322,184,150],l:[27,184,150,184],r:[269,184,150,184]}; /* brazos de la cruz: x,y,ancho,alto */
var D={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]}, DIRS=['u','d','l','r']; var OPP={u:'d',d:'u',l:'r',r:'l'};
document.addEventListener('keydown',function(e){ var g=document.getElementById('s-game'); if(!KEYS||!GAME.on||!g||!g.classList.contains('gd'))return; if(KEYS(e.key,true))e.preventDefault(); });
document.addEventListener('keyup',function(e){ var g=document.getElementById('s-game'); if(!KEYS||!g||!g.classList.contains('gd'))return; KEYS(e.key,false); });
function art(en){ try{ return window.albArt?albArt(en):''; }catch(e){ return ''; } }
function words(){ var out=[], seen={}; try{ UNITS.forEach(function(u){ if(u.isP)return; picW(u.w).forEach(function(w){ var e=String(w.en||''); if(w.np||!/^[a-z]{3,5}$/.test(e)||seen[e]||!w.e)return; seen[e]=1; out.push(w); }); }); }catch(e){}
 try{ out=prioW(out); }catch(e){ out=shuffle(out); } var wa=out.filter(function(w){ return art(w.en); }); if(wa.length>=8)out=wa; return out.slice(0,40); }
/* 👑 frase del jefe: frases simples del juego de frases (3 a 5 palabras) */
function bossSentence(level){ var c=[]; try{ PHR.forEach(function(t){ if(t.two||t.lv>2)return; t.s.forEach(function(x){ var full=t.en.replace('{}',x[0]), ws=full.replace(/[.!?]/g,'').split(' '); if(ws.length>=3&&ws.length<=5)c.push({full:full,ws:ws,es:x[1]}); }); }); }catch(e){}
 var c4=c.filter(function(x){ return x.ws.length>=4; }); if(c4.length>=6)c=c4; if(!c.length)c=[{full:'The cat is big.',ws:['The','cat','is','big']}]; var pick=c[(level*7+Math.floor(Math.random()*c.length))%c.length], trap=[];
 for(var i=0;i<40&&trap.length<4;i++){ var o=c[(Math.random()*c.length)|0].ws, w=o[(Math.random()*o.length)|0]; if(pick.ws.map(function(x){return x.toLowerCase();}).indexOf(w.toLowerCase())<0&&trap.indexOf(w)<0)trap.push(w); }
 return {full:pick.full,ws:pick.ws,es:pick.es||'',trap:trap.length?trap:['small','blue']}; }
var MISSIONS={candy:{en:'Break {n} pink candies!',es:'¡Rompé {n} caramelos rosas!',lab:'Candies',ic:'candy'},
 brick:{en:'Break {n} orange bricks!',es:'¡Rompé {n} ladrillos naranjas!',lab:'Bricks',ic:'brick'},
 freeze:{en:'Freeze {n} golems!',es:'¡Congelá {n} gólems!',lab:'Frozen',ic:'b_snow'},
 safe:{en:'Don\'t let them touch the crystal!',es:'¡Que no toquen el cristal!',lab:'Crystal safe',ic:'crystal'},
 star:{en:'Find the hidden star!',es:'¡Encontrá la estrella escondida!',lab:'Hidden star',ic:'b_star'}};
function rnd(seed){ return function(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }; }
/* 🧱 mapa simétrico; la piedra nunca encierra a nadie */
function makeMap(level,seed){ var r=rnd(seed), tries=0, M, WD=worldOf(level), bushP=WD.hide?0.2:0.06;
 function keep(x,y){ if(y<=1&&(x<=1||x>=11||(x>=5&&x<=7)))return true; if(x===CRY.x&&y===CRY.y)return true; if(y===10&&(x===3||x===4||x===8||x===9))return true; if(y>=9&&x>=5&&x<=7)return true; return false; }
 do{ M=[]; for(var y=0;y<ROWS;y++){ M.push([]); for(var x=0;x<COLS;x++)M[y].push(null); }
  var dens=0.3+Math.min(0.08,level*0.01);
  for(y=0;y<ROWS;y++)for(x=0;x<=6;x++){ if(keep(x,y)||keep(12-x,y))continue; if(r()>dens)continue; var q=r(), t=q<0.42?'candy':q<0.74?'brick':q<0.88?'stone':q<0.88+bushP?'bush':'rock';
   if(t==='stone'&&level<2&&r()<0.5)t='brick'; M[y][x]={t:t,hp:t==='brick'?2:1}; M[y][12-x]={t:t,hp:t==='brick'?2:1}; }
  [[5,10],[5,9],[6,9],[7,9],[7,10]].forEach(function(p){ M[p[1]][p[0]]={t:'brick',hp:2}; }); /* fuerte del cristal */
  tries++; } while(!connected(M)&&tries<25);
 if(!connected(M))for(y=0;y<ROWS;y++)for(x=0;x<COLS;x++)if(M[y][x]&&(M[y][x].t==='stone'||M[y][x].t==='rock'))M[y][x]={t:'candy',hp:1};
 return M; }
function solid(b){ return b&&(b.t==='stone'||b.t==='rock'); }
function connected(M){ var seen={}, q=[[6,0]], n=0, total=0; seen['6,0']=1;
 while(q.length){ var c=q.shift(); n++; DIRS.forEach(function(d){ var x=c[0]+D[d][0], y=c[1]+D[d][1]; if(x<0||y<0||x>=COLS||y>=ROWS||seen[x+','+y]||solid(M[y][x])||(x===CRY.x&&y===CRY.y))return; seen[x+','+y]=1; q.push([x,y]); }); }
 for(var y=0;y<ROWS;y++)for(var x=0;x<COLS;x++)if(!solid(M[y][x])&&!(x===CRY.x&&y===CRY.y))total++;
 return n===total; }

window.startGuard=function(){ var G=st(); ARCADE_RET=true; GAME.stop(); show('s-game');
 if((S.crys||0)<1){ try{sBad();}catch(e){} toast('Necesitás 🔮. ¡Estudiá un poco para ganar cristales!'); openArcade(); return; }
 S.crys--; save();
 try{ mgSetup('🛡️ Magic Guardians'); }catch(e){} var sc=document.getElementById('s-game'); sc.classList.add('gd'); sc.classList.remove('bk'); sc.classList.remove('mz');
 var WD0=worldOf(G.lv); document.getElementById('gTitle').textContent='🛡️ Magic Guardians · '+(G.lv%5===0?'Boss!':'Level '+G.lv); gScore('🔮'+(S.crys||0));
 var host=document.getElementById('gameHost');
 var badges=SPL.map(function(s,i){ return '<b class="gd-bd" id="gdB'+i+'" style="left:'+(s.cx/PW*100)+'%;top:'+(BADGE_Y/PH*100)+'%"></b><i class="gd-off" id="gdO'+i+'" style="left:'+(s.x0/PW*100)+'%;top:'+(SPY0/PH*100)+'%;width:'+((s.x1-s.x0)/PW*100)+'%;height:'+((SPY1-SPY0-20)/PH*100)+'%"></i><i class="gd-glow sq" id="gdS'+i+'" style="left:'+(s.x0/PW*100)+'%;top:'+(SPY0/PH*100)+'%;width:'+((s.x1-s.x0)/PW*100)+'%;height:'+((SPY1-SPY0-20)/PH*100)+'%"></i>'; }).join('');
 var arrows=DIRS.map(function(d){ var a=ARW[d]; return '<i class="gd-glow sq" id="gdA'+d+'" style="left:'+(a[0]/PW*100)+'%;top:'+(a[1]/PH*100)+'%;width:'+(a[2]/PW*100)+'%;height:'+(a[3]/PH*100)+'%"></i>'; }).join('');
 host.innerHTML='<div class="gd-wrap" id="gdWrap"><div class="gd-board" id="gdBoard"><canvas id="gdCv"></canvas>'
  +'<div class="gd-hud"><div class="mz-pill"><img src="'+IMG+'fox_d.webp" alt=""><span id="gdHp"></span></div><div class="mz-pill"><img src="'+IMG+'crystal.webp" alt=""><span id="gdCr"></span></div><div style="flex:1" id="gdBarW"></div><div class="mz-pill" id="gdLeftP"><img src="'+IMG+WD0.en+'_d.webp" alt=""><b id="gdLeft"></b></div><button class="mz-pill gd-pause" id="gdPause">❚❚</button><button class="mz-pill gd-pause" onclick="exitGame()">✕</button></div>'
  +'<div class="mz-word gd-word" id="gdWord"></div><div class="gd-mis" id="gdMis"></div><div class="gd-say" id="gdSay"><b></b><small></small></div></div>'
  +'<div class="gd-pad" id="gdPad"><img src="'+IMG+'pad3.webp" alt="" draggable="false">'+arrows
  +'<i class="gd-glow rd" id="gdM" style="left:'+((MAG.x-138)/PW*100)+'%;top:'+((MAG.y-138)/PH*100)+'%;width:'+(276/PW*100)+'%;height:'+(276/PH*100)+'%"></i>'+badges+'</div></div>';
 play(G.lv); };

function play(level){
 var M=makeMap(level,(Date.now()%100000)+level*7919);
 var wrap=document.getElementById('gdWrap'), board=document.getElementById('gdBoard'), cv=document.getElementById('gdCv'), c=cv.getContext('2d'), pad=document.getElementById('gdPad');
 var top=0, availH=window.innerHeight-top-8;
 var W=Math.floor(Math.min(window.innerWidth,560,availH/(SRC_H/BW+PH/PW)));
 /* sin barra de título: si sobra alto, se muestra más del paisaje de abajo del tablero (hasta el final de la imagen) */
 var srcH=Math.max(SRC_H,Math.min(1448,Math.floor((availH-W*PH/PW)/(W/BW))));
 var H=Math.round(W*srcH/BW), sc=W/BW, DPR=Math.min(2,window.devicePixelRatio||1);
 cv.width=W*DPR; cv.height=H*DPR; cv.style.width=W+'px'; cv.style.height=H+'px'; board.style.width=W+'px'; board.style.height=H+'px'; pad.style.width=W+'px'; c.setTransform(DPR,0,0,DPR,0,0);
 var WD=worldOf(level), X0=WD.g[0]*sc, Y0=WD.g[1]*sc, CW=WD.g[2]/13*sc, CH=WD.g[3]/11*sc, cyc=Math.floor((level-1)/25), wIdx=Math.floor((level-1)/5);
 var AGGRO=Math.min(0.85,0.45+0.08*wIdx);
 ['board','soft','hard','hardcr','boom','solid','bush'].forEach(function(t){ im(WD[t]); }); ['u','d','l','r'].forEach(function(d){ im(WD.en+'_'+d); }); im(WD.boss);
 function cx(x){ return X0+(x+.5)*CW; } function by(y){ return Y0+(y+1)*CH; }
 /* estado */
 var total=Math.min(22,6+2*level), maxOn=Math.min(5,3+Math.floor(level/3)), spawned=0, killed=0, spawnT=1.2, spawnI=0;
 var hp=3, cry=3, pts=0, sp={shield:1,freeze:2,fire:1}, shieldT=0, freezeT=0, hurtT=0, over=false, paused=false;
 var P={x:START.x,y:START.y,tx:START.x,ty:START.y,f:'u',sp:2.4,cool:0}; /* dueño 1/12: más lento para manejarlo mejor (antes 3.3) */
 var GO=[], SH=[], ITEMS=[], FX=[], poofs=[];
 var WL=words(), wi=0, word=null, li=0, done=[], msg='', msgT=0;
 var isBoss=level%5===0, B=null, MIS=null; var WELCOME=level>1&&level%5===1;
 if(isBoss){ total=999; maxOn=Math.min(3,1+Math.floor(level/10)); for(var by0=0;by0<=3;by0++)for(var bx0=0;bx0<COLS;bx0++)M[by0][bx0]=null;
  var bs=bossSentence(level); B={x:6,y:2,dir:1,sp:0.6+Math.min(0.4,level*0.02),hit:0,cool:2.5,dropT:0,ws:bs.ws,full:bs.full,trap:bs.trap,got:0,down:0,type:WD.bg,top:''};
  if(B.type==='translate')B.top=bs.es;
  if(B.type==='spell'){ var sw=WL.filter(function(w){ return w.en.length>=4&&w.en.length<=6; }); var wd=sw.length?sw[(Math.random()*sw.length)|0]:(WL[0]||{en:'star',es:'estrella'});
   B.word=wd; B.full=wd.en; B.ws=wd.en.toUpperCase().split(''); B.trap='ABCDEFGHIJKLMNOPRSTUVWY'.split('').filter(function(ch){ return B.ws.indexOf(ch)<0; }); }
  if(B.type==='answer'){ var qa=QA[(level*5+Math.floor(Math.random()*QA.length))%QA.length]; B.q=qa[0]; B.qes=qa[1]; B.full=qa[2]+'.'; B.ws=qa[2].split(' '); B.top=qa[0];
   var tr=[]; QA.forEach(function(o){ o[2].split(' ').forEach(function(w){ if(B.ws.indexOf(w)<0&&tr.indexOf(w)<0)tr.push(w); }); }); B.trap=tr.sort(function(){return Math.random()-0.5;}).slice(0,6); }
  if(B.type==='listen')B.top='🔊 Tap to listen'; }
 else { var keys=['candy','safe','brick','star','freeze'], mk=keys[(level-1-Math.floor((level-1)/5))%keys.length]; if(level<2&&mk==='freeze')mk='candy';
  var n=mk==='candy'?Math.min(8,4+Math.floor(level/2)):mk==='brick'?Math.min(7,3+Math.floor(level/2)):mk==='freeze'?3:1;
  if(mk==='star'){ var hid=[]; for(var hy=2;hy<ROWS-1;hy++)for(var hx=0;hx<COLS;hx++){ var hb2=M[hy][hx]; if(hb2&&(hb2.t==='candy'||hb2.t==='brick'))hid.push(hb2); } if(hid.length)hid[(Math.random()*hid.length)|0].star=1; else mk='candy'; }
  MIS={k:mk,n:n,c:0,ok:false,fail:false}; }
 function sayEN(t,r){ try{ say(t,r||0.9); }catch(e){} }
 var sayT=null; function crySay(en,es,ms){ var el=document.getElementById('gdSay'); if(!el)return; el.querySelector('b').textContent=en; el.querySelector('small').textContent=es||''; el.style.left=cx(CRY.x)+'px'; el.style.top=(by(CRY.y)-CH*1.55)+'px';
  el.classList.add('on'); el.classList.toggle('es',!!es); clearTimeout(sayT); sayEN(en); setTimeout(function(){ el.classList.remove('es'); },3000); sayT=setTimeout(function(){ el.classList.remove('on'); },ms||4500); }
 function misDef(){ var m=Object.assign({},MISSIONS[MIS.k]);
  if(MIS.k==='candy'){ m.en='Break {n} '+WD.softN[0]+'!'; m.es='¡Rompé {n} '+WD.softN[1]+'!'; m.lab=WD.softN[2]; m.ic=WD.soft; }
  if(MIS.k==='freeze'){ m.en='Freeze {n} '+WD.foe[0]+'!'; m.es='¡Congelá {n} '+WD.foe[1]+'!'; }
  if(MIS.k==='brick'){ m.en='Break {n} '+WD.hardN[0]+'!'; m.es='¡Rompé {n} '+WD.hardN[1]+'!'; m.lab=WD.hardN[2]; m.ic=WD.hard; } return m; }
 function misTxt(){ return misDef().en.replace('{n}',MIS.n); }
 function misHud(){ var el=document.getElementById('gdMis'); if(!el)return; if(!MIS){ el.style.display='none'; return; } var m=misDef();
  el.className='gd-mis'+(MIS.ok?' ok':'')+(MIS.fail?' fail':''); el.innerHTML='<img src="'+IMG+m.ic+'.webp" alt=""><span>'+m.lab+(MIS.k==='safe'?'':' '+Math.min(MIS.c,MIS.n)+'/'+MIS.n)+(MIS.ok?' ✓':'')+'</span>'; }
 function misAdd(k,n){ if(!MIS||MIS.ok||MIS.fail||MIS.k!==k)return; MIS.c+=n||1; if(MIS.c>=MIS.n)misDone(); misHud(); }
 function misDone(){ if(!MIS||MIS.ok)return; MIS.ok=true; pts+=40; var ks=['shield','freeze','fire'], k=ks[(Math.random()*3)|0]; sp[k]=Math.min(3,sp[k]+1);
  try{ sWin(); burst(40); }catch(e){} crySay('Great job! Mission complete!','¡Muy bien! Misión cumplida. Ganaste un poder.',3200); hud(); misHud(); }
 function blk(x,y){ return (y>=0&&y<ROWS&&x>=0&&x<COLS)?M[y][x]:null; }
 function inside(x,y){ return x>=0&&y>=0&&x<COLS&&y<ROWS; }
 function occupied(x,y,self){ if(x===CRY.x&&y===CRY.y)return true; if(B&&!B.down&&Math.abs(x-B.x)<1.6&&Math.abs(y-B.y)<1.3)return true; if(self!==P&&Math.abs(P.x-x)<0.95&&Math.abs(P.y-y)<0.95)return true;
  for(var i=0;i<GO.length;i++){ var g=GO[i]; if(g===self)continue; if((g.tx===x&&g.ty===y)||(Math.round(g.x)===x&&Math.round(g.y)===y))return true; }
  for(i=0;i<poofs.length;i++)if(poofs[i].x===x&&poofs[i].y===y)return true; return false; }
 function walk(x,y,self){ if(!inside(x,y))return false; var b=blk(x,y); if(b&&b.t!=='bush')return false; return !occupied(x,y,self); }
 /* movimiento por casillas, suave */
 /* 🦊 el zorrito se mueve SOLO mientras se mantiene apretada la flecha (sin terminar la casilla al soltar).
    Al doblar se acomoda solo al carril más cercano para entrar en los pasillos. */
 function free(cx2,cy2){ if(!inside(cx2,cy2))return false; var b=blk(cx2,cy2); if(b&&b.t!=='bush')return false; if(cx2===CRY.x&&cy2===CRY.y)return false; return true; }
 /* 🎯 asistencia para doblar (dueño 30/11): elige solo el carril libre más cercano y, si todavía no se puede doblar,
    sigue derecho hacia donde venía y dobla apenas se abre el pasillo (con flechita guía) */
 function laneFor(d){ var v=D[d], ax=v[0]?'x':'y', pr=v[0]?'y':'x', sign=v[0]||v[1], c0=Math.round(P[ax]+sign*0.55), best=null;
  [Math.round(P[pr]),Math.floor(P[pr]),Math.ceil(P[pr])].forEach(function(l){ if(best!==null||Math.abs(P[pr]-l)>0.6)return; if(v[0]?free(c0,l):free(l,c0))best=l; }); return best; }
 function movePlayer(dt,dir){ P.mv=false; P.q=null; if(!dir)return; var now=performance.now();
  if(P.ld&&P.ld!==dir&&OPP[P.ld]!==dir&&now-P.lt<700&&laneFor(dir)===null&&laneFor(P.ld)!==null){ P.q=dir; dir=P.ld; }
  P.f=dir; var v=D[dir], s=P.sp*dt, ax=v[0]?'x':'y', pr=v[0]?'y':'x', lf=laneFor(dir), lane=lf!==null?lf:Math.round(P[pr]), off=P[pr]-lane;
  if(Math.abs(off)>0.02){ if(lf===null&&Math.abs(off)>0.3)return; var k=Math.min(Math.abs(off),s*1.8); P[pr]-=Math.sign(off)*k; if(Math.abs(off)>s*1.8){ P.mv=true; P.ld=dir; P.lt=now; return; } P[pr]=lane; }
  var sign=v[0]||v[1], cur=P[ax], nxt=cur+sign*s, edge=nxt+sign*0.45, cell=Math.round(edge), lx=v[0]?cell:lane, ly=v[0]?lane:cell;
  if(!free(lx,ly)){ var lim=cell-sign; nxt=sign>0?Math.min(nxt,lim):Math.max(nxt,lim); }
  for(var i=0;i<GO.length;i++){ var g=GO[i], gx=v[0]?nxt:P.x, gy=v[0]?P.y:nxt; if(Math.abs(g.x-gx)<0.9&&Math.abs(g.y-gy)<0.9&&Math.abs(g[ax]-nxt)<Math.abs(g[ax]-cur)){ nxt=cur; break; } }
  if(B&&!B.down){ var bx=v[0]?nxt:P.x, byy=v[0]?P.y:nxt; if(Math.abs(B.x-bx)<1.5&&Math.abs(B.y-byy)<1.2&&Math.abs(B[ax]-nxt)<Math.abs(B[ax]-cur))nxt=cur; }
  if(nxt!==cur){ P.mv=true; P.ld=dir; P.lt=now; } P[ax]=nxt; P.tx=Math.round(P.x); P.ty=Math.round(P.y); }
 function move(e,dt,dir){ if(e.x===e.tx&&e.y===e.ty){ if(!dir)return false; e.f=dir; var nx=e.x+D[dir][0], ny=e.y+D[dir][1]; if(!walk(nx,ny,e))return false; e.tx=nx; e.ty=ny; }
  var dx=e.tx-e.x, dy=e.ty-e.y, dist=Math.abs(dx)+Math.abs(dy), s=e.sp*dt;
  if(dist<=s){ e.x=e.tx; e.y=e.ty; } else { e.x+=Math.sign(dx)*s; e.y+=Math.sign(dy)*s; } return true; }
 /* palabra */
 function newWord(){ word=WL.length?WL[wi%WL.length]:{en:'star',es:'estrella',e:'⭐'}; wi++; li=0; drawWord(); try{ say(word.en,0.85); }catch(e){} }
 function drawWord(){ var el=document.getElementById('gdWord'); if(!el)return;
  if(B){ el.classList.add('sent'); var a0=B.type==='spell'?art(B.full):'';
   el.innerHTML=(B.top?'<div class="gd-top'+(B.type==='listen'||B.type==='answer'?' tap':'')+'">'+B.top+'</div>':'')+'<div class="gd-tiles">'+(a0?'<span class="gd-pic"><img src="'+a0+'" alt=""></span>':'')+B.ws.map(function(w,i){ return '<b class="mz-t gd-wt'+(B.type==='spell'?' ch':'')+(i<B.got?' on':i===B.got?' nx':'')+'">'+(i<B.got?w:(B.type==='listen'?'?':''))+'</b>'; }).join('')+'</div>';
   var tp=el.querySelector('.gd-top.tap'); if(tp)tp.onclick=function(){ sayEN(B.type==='answer'?B.q:B.full,0.85); }; return; }
  if(!word)return; var a=art(word.en); el.innerHTML=(a?'<span class="gd-pic"><img src="'+a+'" alt=""></span>':'')+word.en.split('').map(function(ch,i){ return '<b class="mz-t'+(i<li?' on':i===li?' nx':'')+'">'+(i<li?ch.toUpperCase():'')+'</b>'; }).join(''); }
 function hearts(n,ch){ var s=''; for(var i=0;i<3;i++)s+='<em class="'+(i<n?'':'off')+'">'+ch+'</em>'; return s; }
 function hud(){ var a=document.getElementById('gdHp'); if(a)a.innerHTML=hearts(hp,'❤️'); a=document.getElementById('gdCr'); if(a)a.innerHTML=hearts(cry,'💜');
  a=document.getElementById('gdLeft'); if(a)a.textContent='×'+(total-killed);
  if(B){ var lp=document.getElementById('gdLeftP'); if(lp)lp.style.display='none'; var bw=document.getElementById('gdBarW'); if(bw)bw.innerHTML='<div class="gd-bar"><i style="width:'+Math.round((1-B.got/B.ws.length)*100)+'%"></i></div>'; }
  SPL.forEach(function(s,i){ var b=document.getElementById('gdB'+i), o=document.getElementById('gdO'+i); if(b)b.textContent=sp[s.k]; if(o)o.style.opacity=sp[s.k]>0?0:1; }); }
 /* disparos */
 function shoot(e,kind){ var d=D[e.f]; SH.push({x:e.x,y:e.y,d:e.f,k:kind,sp:kind==='spark'?8.5:3.0+Math.min(1.4,level*0.14),own:e}); }
 function fire(){ if(over||paused||P.cool>0)return; if(SH.filter(function(s){return s.k==='spark';}).length>=2)return; P.cool=0.32; shoot(P,'spark'); try{ tone(880,.05,'triangle',.06,0); }catch(e){} }
 function hitBlock(x,y,s){ var b=blk(x,y); if(!b||b.t==='bush')return false;
  if(solid(b)){ FX.push({k:'puff',x:s.x,y:s.y,t:0.25}); try{ tone(220,.04,'square',.03,0); }catch(e){} return true; }
  b.hp--; if(b.t==='brick'&&b.hp>0){ b.cr=1; FX.push({k:'puff',x:x,y:y,t:0.25}); } else { M[y][x]=null; FX.push({k:'bb',x:x,y:y,t:0.35});
   if(s.k==='spark')misAdd(b.t); if(b.star){ ITEMS.push({k:'hstar',x:x,y:y,t:999}); crySay('There it is! Get the star!','¡Ahí está! Agarrá la estrella.',2600); } }
  try{ tone(b.t==='candy'?660:330,.05,'triangle',.05,0); }catch(e){} return true; }
 function updShots(dt){ SH=SH.filter(function(s){ var v=D[s.d]; s.x+=v[0]*s.sp*dt; s.y+=v[1]*s.sp*dt; var x=Math.round(s.x), y=Math.round(s.y);
  if(s.x<-0.45||s.y<-0.45||s.x>COLS-0.55||s.y>ROWS-0.55)return false;
  if(hitBlock(x,y,s))return false;
  if(x===CRY.x&&y===CRY.y){ if(s.k==='pebble')hurtCrystal(); return false; }
  if(s.k==='spark'&&B&&!B.down&&Math.abs(B.x-s.x)<1.4&&s.y>B.y-1.6&&s.y<B.y+0.9){ bossHit(); return false; }
  if(s.k==='spark'){ for(var i=0;i<GO.length;i++){ var g=GO[i]; if(Math.abs(g.x-s.x)+Math.abs(g.y-s.y)<0.6){ hurtGolem(g); return false; } }
   for(i=0;i<SH.length;i++){ var o=SH[i]; if(o.k==='pebble'&&!o.gone&&Math.abs(o.x-s.x)+Math.abs(o.y-s.y)<0.5){ o.gone=1; FX.push({k:'puff',x:s.x,y:s.y,t:0.25}); return false; } } }
  else if(!s.gone&&Math.abs(P.x-s.x)+Math.abs(P.y-s.y)<0.6){ hurtFox(); return false; }
  return !s.gone; }); }
 function hurtFox(){ if(shieldT>0||hurtT>0)return; hp--; hurtT=2; try{ sBad(); }catch(e){} hud(); if(hp<=0)lose(); }
 function hurtCrystal(){ if(shieldT>0){ FX.push({k:'puff',x:CRY.x,y:CRY.y-0.3,t:0.3}); return; } cry--; if(MIS&&MIS.k==='safe'&&!MIS.ok){ MIS.fail=true; misHud(); } FX.push({k:'boom',x:CRY.x,y:CRY.y,t:0.5}); try{ sBad(); }catch(e){} msg='Protect the crystal!'; msgT=1.6; hud(); if(cry<=0)lose(); }
 function hurtGolem(g){ g.hp--; g.hit=0.2; if(g.hp>0){ try{ tone(300,.06,'square',.04,0); }catch(e){} return; }
  GO.splice(GO.indexOf(g),1); killed++; pts+=10; FX.push({k:'boom',x:g.x,y:g.y,t:0.55}); try{ tone(520,.08,'triangle',.07,0); tone(780,.08,'triangle',.06,.06); }catch(e){}
  var x=Math.round(g.x), y=Math.round(g.y);
  if(!B&&word&&!ITEMS.some(function(it){return it.k==='letter';})&&li<word.en.length)ITEMS.push({k:'letter',ch:word.en[li].toUpperCase(),x:x,y:y,t:14});
  else if(Math.random()<0.45)ITEMS.push({k:['b_heart','b_shield','b_snow','b_star'][(Math.random()*4)|0],x:x,y:y,t:12});
  hud(); if(!B&&killed>=total){ if(MIS&&MIS.k==='safe'&&!MIS.fail)misDone(); win(); } }
 /* 👑 jefe */
 function bossFree(){ var opts=[]; for(var y=4;y<=8;y++)for(var x=0;x<COLS;x++){ if(!free(x,y)||Math.abs(x-B.x)>4)continue; if(ITEMS.some(function(it){return it.x===x&&it.y===y;}))continue; if(Math.abs(P.x-x)+Math.abs(P.y-y)<1.5)continue; opts.push([x,y]); }
  if(!opts.length)for(y=4;y<=9;y++)for(x=0;x<COLS;x++)if(free(x,y))opts.push([x,y]); return opts[(Math.random()*opts.length)|0]; }
 function bossHit(){ if(!B||B.down)return; B.hit=0.25; try{ tone(180,.08,'square',.05,0); }catch(e){} FX.push({k:'puff',x:B.x,y:B.y,t:0.25});
  if(B.dropT>0)return; B.dropT=0.8;
  var hasOk=ITEMS.some(function(it){return it.k==='word'&&it.ok;}), nTrap=ITEMS.filter(function(it){return it.k==='word'&&!it.ok;}).length, p=bossFree(); if(!p)return;
  if(!hasOk){ ITEMS.push({k:'word',w:B.ws[B.got],ok:true,x:p[0],y:p[1],t:18}); FX.push({k:'chip',x:B.x,y:B.y,tx:p[0],ty:p[1],t:0.5}); }
  else if(nTrap<2&&Math.random()<0.55){ ITEMS.push({k:'word',w:B.trap[(Math.random()*B.trap.length)|0],ok:false,x:p[0],y:p[1],t:14}); FX.push({k:'chip',x:B.x,y:B.y,tx:p[0],ty:p[1],t:0.5}); } }
 function updBoss(dt){ if(!B||B.down)return; if(B.hit>0)B.hit-=dt; if(B.dropT>0)B.dropT-=dt; if(freezeT>0)return;
  B.x+=B.dir*B.sp*dt; if(B.x>10){ B.x=10; B.dir=-1; } if(B.x<2){ B.x=2; B.dir=1; }
  B.cool-=dt; if(B.cool<=0){ var n=level>=10?3:Math.random()<0.4?3:1, xs=n===3?[-1,0,1]:[0]; xs.forEach(function(o){ shoot({x:B.x+o,y:B.y+0.6,f:'d'},'pebble'); }); B.cool=Math.max(1.4,2.8-level*0.05)+Math.random()*0.8; try{ tone(140,.1,'sine',.05,0); }catch(e){} } }
 function bossDown(){ B.down=1; pts+=120; for(var i=0;i<5;i++)FX.push({k:'boom',x:B.x+(Math.random()*2-1),y:B.y+(Math.random()-0.5),t:0.55+i*0.12}); try{ sWin(); burst(120); }catch(e){}
  setTimeout(function(){ crySay(B.full,'',3500); },500); GO.slice().forEach(function(g){ FX.push({k:'boom',x:g.x,y:g.y,t:0.55}); }); GO.length=0; setTimeout(win,3200); }
 function cast(k){ if(over||paused)return; if(sp[k]<=0){ try{ sBad(); }catch(e){} return; } sp[k]--;
  if(k==='shield'){ shieldT=7; msg='Shield!'; }
  if(k==='freeze'){ freezeT=5; msg='Freeze!'; }
  if(k==='freeze')misAdd('freeze',GO.length);
  if(k==='fire'){ msg='Fire!'; GO.slice().forEach(function(g){ FX.push({k:'flame',x:g.x,y:g.y,t:0.6}); hurtGolem(g); }); if(B&&!B.down){ FX.push({k:'flame',x:B.x,y:B.y,t:0.6}); B.dropT=0; bossHit(); } }
  msgT=1.4; try{ sWin(); say(msg.replace('!','')); }catch(e){} hud(); }
 function pick(){ ITEMS=ITEMS.filter(function(it){ if(Math.abs(P.x-it.x)+Math.abs(P.y-it.y)>0.55)return true;
  if(it.k==='letter'){ li++; pts+=15; try{ sGood(); say(it.ch.toLowerCase()); }catch(e){}
   if(li>=word.en.length){ pts+=50; done.push(word); try{ markWord(word,true); }catch(e){} msg=word.en.toUpperCase()+'!'; msgT=2; try{ sWin(); burst(50); setTimeout(function(){ say(word.en,0.85); },300); }catch(e){} var w0=word; setTimeout(function(){ if(!over&&word===w0)newWord(); },1300); }
   drawWord(); return false; }
  if(it.k==='hstar'){ pts+=20; try{ sGood(); }catch(e){} misAdd('star'); return false; }
  if(it.k==='word'){ if(!it.ok){ msg='Oops!'; msgT=1; try{ sBad(); }catch(e){} FX.push({k:'puff',x:it.x,y:it.y,t:0.3}); return false; }
   B.got++; pts+=20; try{ sGood(); }catch(e){} sayEN(it.w); drawWord(); hud(); if(B.got>=B.ws.length)bossDown(); return false; }
  var m={b_heart:'heart',b_shield:'shield',b_snow:'freeze',b_star:'fire'}[it.k];
  if(m==='heart'){ if(hp<3)hp++; else if(cry<3)cry++; msg='+1 ❤️'; }
  else { sp[m]=Math.min(3,sp[m]+1); msg='+1 '+(m==='shield'?'🛡️':m==='freeze'?'❄️':'🔥'); }
  msgT=1.1; try{ sGood(); }catch(e){} hud(); return false; }); }
 /* 🗿 gólems */
 function spawn(dt){ spawnT-=dt; poofs=poofs.filter(function(p){ p.t-=dt; if(p.t>0)return true;
  var big=level>=3&&spawned%3===2; GO.push({x:p.x,y:p.y,tx:p.x,ty:p.y,f:'d',hp:(big?2:1)+WD.hp+(cyc>0&&spawned%2?1:0),big:big,sp:Math.min(2.3,(1.0+Math.min(level,12)*0.07)*WD.sp+cyc*0.2) /* gólems ~30% más lentos (dueño 1/12) */,think:0,cool:1.5+Math.random()*1.5,hit:0}); return false; });
  if(B&&B.down)return; if(spawnT>0||spawned>=total||GO.length+poofs.length>=maxOn)return; spawnT=Math.max(1.6,3.6-level*0.15);
  for(var k=0;k<3;k++){ var s=SPAWNS[(spawnI+k)%3]; if(B&&s[0]===6)continue; if(!blk(s[0],s[1])&&!occupied(s[0],s[1],null)){ poofs.push({x:s[0],y:s[1],t:0.7}); spawned++; spawnI=(spawnI+k+1)%3; try{ tone(200,.12,'sine',.05,0); }catch(e){} return; } } }
 function aligned(g,tx,ty){ if(g.x!==g.tx||g.y!==g.ty)return false; var x=Math.round(g.x), y=Math.round(g.y), d=D[g.f];
  if(d[0]&&y===ty&&Math.sign(tx-x)===d[0])return true; if(d[1]&&x===tx&&Math.sign(ty-y)===d[1])return true; return false; }
 function think(g){ var opts=DIRS.filter(function(d){ return walk(g.x+D[d][0],g.y+D[d][1],g); });
  var bias=Math.random(), pref;
  if(bias<AGGRO){ pref=g.y<CRY.y-1?'d':(g.x<CRY.x?'r':'l'); if(Math.abs(g.x-CRY.x)>2&&Math.random()<0.4)pref=g.x<CRY.x?'r':'l'; }
  else if(bias<AGGRO+0.2){ pref=Math.abs(P.x-g.x)>Math.abs(P.y-g.y)?(P.x>g.x?'r':'l'):(P.y>g.y?'d':'u'); }
  if(pref&&opts.indexOf(pref)>=0)return pref;
  if(pref&&Math.random()<0.6){ g.f=pref; return null; } /* mira hacia el bloque: lo va a romper a piedrazos */
  return opts.length?opts[(Math.random()*opts.length)|0]:null; }
 function updGolems(dt){ GO.forEach(function(g){ if(g.hit>0)g.hit-=dt; if(freezeT>0)return;
  var still=g.x===g.tx&&g.y===g.ty; if(still){ g.think-=dt; if(g.think<=0||!g.dir){ g.dir=think(g); g.think=0.5+Math.random()*1.4; } }
  if(!move(g,dt,g.dir)&&still){ g.dir=null; g.think=Math.min(g.think,0.3); }
  g.cool-=dt; var aim=aligned(g,Math.round(P.x),Math.round(P.y))||aligned(g,CRY.x,CRY.y), front=blk(Math.round(g.x)+D[g.f][0],Math.round(g.y)+D[g.f][1]);
  if(g.cool<=0&&(aim||(front&&!solid(front)&&front.t!=='bush')||Math.random()<0.012)){ shoot(g,'pebble'); g.cool=Math.max(1.1,2.8-level*0.12)+Math.random(); } }); }
 /* 🎮 botonera multitouch */
 var touches={}, padDir=null, fireHeld=false, keyDir=[];
 function zone(px,py){ var r=pad.getBoundingClientRect(), x=(px-r.left)/r.width*PW, y=(py-r.top)/r.height*PH;
  var dx=x-PAD.x, dy=y-PAD.y, dd=Math.sqrt(dx*dx+dy*dy);
  if(dd<PAD.r+20){ if(dd<16)return {z:'pad',d:null}; return {z:'pad',d:Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u')}; }
  for(var i=0;i<SPL.length;i++)if(x>=SPL[i].x0&&x<=SPL[i].x1&&y>=SPY0-10&&y<=SPY1+6)return {z:'sp',i:i};
  if(Math.sqrt((x-MAG.x)*(x-MAG.x)+(y-MAG.y)*(y-MAG.y))<MAG.r+25)return {z:'mag'};
  if(x>PW*0.55)return {z:'mag'}; return {z:'pad',d:Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u')}; }
 function refresh(){ padDir=null; fireHeld=false; for(var k in touches){ var t=touches[k]; if(t.z==='pad'&&t.d)padDir=t.d; if(t.z==='mag')fireHeld=true; }
  DIRS.forEach(function(d){ var el=document.getElementById('gdA'+d); if(el)el.classList.toggle('on',(padDir||keyDir[keyDir.length-1])===d); });
  var m=document.getElementById('gdM'); if(m)m.classList.toggle('on',fireHeld); }
 function down(id,px,py){ var z=zone(px,py); z.ox=px; z.oy=py; touches[id]=z;
  if(z.z==='sp'){ var el=document.getElementById('gdS'+z.i); if(el){ el.classList.add('on'); setTimeout(function(){ el.classList.remove('on'); },180); } cast(SPL[z.i].k); }
  if(z.z==='mag')fire(); if(z.z==='pad'&&z.d)try{ tone(520,.02,'sine',.04,0); }catch(e){} refresh(); }
 /* 👆 dedo chico (dueño 30/11): además de tocar las flechas, se puede apoyar el dedo en cualquier parte de la mitad izquierda
    y deslizarlo un poquito (12 px) hacia donde quiere ir, como una palanca invisible */
 function mv(id,px,py){ var t=touches[id]; if(!t||t.z!=='pad')return; var dx=px-t.ox, dy=py-t.oy, d=Math.sqrt(dx*dx+dy*dy);
  if(d>12){ var nd=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u'); if(t.d&&t.d!==nd){ var keep=(t.d==='l'||t.d==='r')?Math.abs(dx)*1.3>Math.abs(dy):Math.abs(dy)*1.3>Math.abs(dx); var same=(t.d==='r'&&dx>0)||(t.d==='l'&&dx<0)||(t.d==='d'&&dy>0)||(t.d==='u'&&dy<0); if(keep&&same)nd=t.d; }
   if(nd!==t.d){ t.d=nd; try{ tone(520,.02,'sine',.04,0); }catch(e){} } if(d>40){ t.ox=px-dx*(30/d); t.oy=py-dy*(30/d); } refresh(); return; }
  var z=zone(px,py); if(z.z==='pad'&&d<4){ t.d=z.d; refresh(); } }
 function up(id){ delete touches[id]; refresh(); }
 pad.addEventListener('touchstart',function(e){ e.preventDefault(); [].forEach.call(e.changedTouches,function(t){ down(t.identifier,t.clientX,t.clientY); }); },{passive:false});
 pad.addEventListener('touchmove',function(e){ e.preventDefault(); [].forEach.call(e.changedTouches,function(t){ mv(t.identifier,t.clientX,t.clientY); }); },{passive:false});
 ['touchend','touchcancel'].forEach(function(n){ pad.addEventListener(n,function(e){ e.preventDefault(); [].forEach.call(e.changedTouches,function(t){ up(t.identifier); }); },{passive:false}); });
 var mouse=false; pad.addEventListener('mousedown',function(e){ mouse=true; down('m',e.clientX,e.clientY); });
 window.addEventListener('mousemove',function(e){ if(mouse)mv('m',e.clientX,e.clientY); }); window.addEventListener('mouseup',function(){ if(mouse){ mouse=false; up('m'); } });
 document.getElementById('gdPause').onclick=function(){ paused=!paused; this.textContent=paused?'▶':'❚❚'; };
 KEYS=function(k,on){ var m={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'}[k];
  if(m){ keyDir=keyDir.filter(function(x){return x!==m;}); if(on)keyDir.push(m); refresh(); return true; }
  if(k===' '){ if(on)fire(); fireHeld=on; return true; } if(on&&k==='1'){ cast('shield'); return true; } if(on&&k==='2'){ cast('freeze'); return true; } if(on&&k==='3'){ cast('fire'); return true; } return false; };
 /* fin */
 function win(){ if(over)return; over=true; var G=st(); G.lv=level+1; G.best=Math.max(G.best||0,pts); save(); setTimeout(function(){ end(true); },900); }
 function lose(){ if(over)return; over=true; var G=st(); G.best=Math.max(G.best||0,pts); save(); setTimeout(function(){ end(false); },900); }
 function end(okWin){ GAME.stop(); KEYS=null; var b=document.getElementById('rewBody');
  window.__gdFull=B?B.full:'';
  b.innerHTML='<div class="chest"><img src="'+IMG+(okWin?'crystal':WD.en+'_d')+'.webp" alt="" style="width:120px;height:auto"></div><h2>'+(okWin?(B?'¡Venciste '+WD.bossEs+'!':'¡Level '+level+' superado!'):'¡Casi!')+'</h2><p>'+(okWin?'Salvaste el cristal. Se abrió el nivel '+(level+1)+'.':(cry<=0?'Los gólems rompieron el cristal.':'Los gólems te ganaron.')+' ¡Probá otra vez!')+'</p>'
   +(B&&B.got>=B.ws.length?'<button class="gd-endsent" onclick="say(window.__gdFull)">'+(B.q?'<small style="font-size:14px">'+B.q+'</small>':'')+B.full+(B.top&&B.type==='translate'?'<small style="font-size:13px">'+B.top+'</small>':'')+'<small>tocá para escucharla</small></button>':'')
   +(MIS?'<div class="rewpill">Misión del cristal: '+(MIS.ok?'¡cumplida!':'no cumplida')+'</div>':'')+'<div class="rewpill">Puntos: '+pts+'</div>'
   +(done.length?'<div class="bk-words gd-words"><small>Palabras que armaste</small>'+done.map(function(w2){ var a=art(w2.en); return '<button onclick="say(\''+w2.en+'\')">'+(a?'<b><img src="'+a+'" alt=""></b>':'')+'<span>'+w2.en+'</span><i>'+w2.es+'</i></button>'; }).join('')+'</div>':'')
   +'<div class="rewpill">🔮 Te quedan '+(S.crys||0)+'</div><button class="btn teal" onclick="startGuard()">'+(okWin?'Siguiente nivel':'Reintentar')+'</button><div style="height:8px"></div><button class="btn ghost" onclick="openArcade()">Volver a la Sala de Juegos</button>';
  show('s-reward'); if(okWin){ try{ sWin(); burst(160); }catch(e){} } }
 /* 🎨 dibujo */
 function spr(n,x,y,wc,opt){ var i=im(n); if(!i.complete||!i.naturalWidth)return; var w=CW*wc, h=w*i.naturalHeight/i.naturalWidth, px=cx(x), py=by(y)+(opt&&opt.dy||0);
  c.drawImage(i,px-w/2,py-h,w,h); }
 function bspr(b){ return b.t==='candy'?WD.soft:b.t==='brick'?(b.cr?WD.hardcr:WD.hard):b.t==='stone'?WD.solid:b.t==='rock'?WD.rock:WD.bush; }
 function draw(t){ c.clearRect(0,0,W,H); var bi=im(WD.board); if(bi.complete&&bi.naturalWidth)c.drawImage(bi,0,0,BW,srcH,0,0,W,H);
  var L=[];
  for(var y=0;y<ROWS;y++)for(var x=0;x<COLS;x++){ var b=M[y][x]; if(b&&b.t!=='bush')L.push({y:y,f:(function(b,x,y){ return function(){ spr(bspr(b),x,y,b.t==='rock'&&WD.k==='meadow'?0.85:1.05); }; })(b,x,y)}); }
  L.push({y:CRY.y,f:function(){ var s=1.45+0.04*Math.sin(t/300); spr('crystal',CRY.x,CRY.y+0.35,s); if(shieldT>0){ c.globalAlpha=0.55+0.2*Math.sin(t/120); spr('shield',CRY.x,CRY.y+0.4,1.9); c.globalAlpha=1; } }});
  ITEMS.forEach(function(it){ L.push({y:it.y-0.01,f:function(){ if(it.t<3&&Math.floor(t/150)%2)return; var bob=Math.sin(t/220+it.x)*3;
   if(it.k==='letter'){ var px=cx(it.x), py=by(it.y)-CH*0.55+bob, s=CW*0.9; c.save(); c.shadowColor='rgba(255,210,60,.95)'; c.shadowBlur=10+6*Math.sin(t/160);
    c.fillStyle='#F5B82E'; rr(px-s/2,py-s/2+3,s,s,s*0.25); c.fill(); c.fillStyle='#FFE680'; rr(px-s/2,py-s/2,s,s,s*0.25); c.fill(); c.restore();
    c.fillStyle='#7A3E00'; c.font='900 '+Math.round(s*0.72)+'px "EQ Baloo",sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(it.ch,px,py+2); }
   else if(it.k==='word'){ var wx=cx(it.x), wy=by(it.y)-CH*0.55+bob; c.font='900 '+Math.round(CW*0.62)+'px "EQ Baloo",sans-serif'; var tw=c.measureText(it.w).width+CW*0.5, th=CW*0.85;
    c.save(); c.shadowColor='rgba(255,220,90,.95)'; c.shadowBlur=10+6*Math.sin(t/160); c.fillStyle='#F5B82E'; rr(wx-tw/2,wy-th/2+3,tw,th,th*0.3); c.fill(); c.fillStyle='#FFF0A8'; rr(wx-tw/2,wy-th/2,tw,th,th*0.3); c.fill(); c.restore();
    c.fillStyle='#7A3E00'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(it.w,wx,wy+2); }
   else spr(it.k==='hstar'?'b_star':it.k,it.x,it.y,it.k==='hstar'?1:0.85,{dy:bob-CH*0.1}); }}); });
  if(B&&!B.down)L.push({y:B.y+0.3,f:function(){ var bob=Math.sin(t/260)*3; c.save(); c.shadowColor='rgba(170,90,255,.8)'; c.shadowBlur=18+8*Math.sin(t/300); if(B.hit>0)c.globalAlpha=0.55;
   spr(WD.boss,B.x,B.y+0.6,WD.k==='meadow'?3.3:3.7,{dy:bob}); c.restore();
   if(freezeT>0){ c.fillStyle='rgba(140,210,255,.3)'; c.beginPath(); c.ellipse(cx(B.x),by(B.y)-CH*1.2,CW*1.6,CH*1.6,0,0,7); c.fill(); } }});
  GO.forEach(function(g){ L.push({y:g.y,f:function(){ var s=g.big?1.45:1.25, bob=(g.x!==g.tx||g.y!==g.ty)?-Math.abs(Math.sin(t/110))*2:0;
   if(g.hit>0)c.globalAlpha=0.5; if(WD.hide&&Math.abs(g.x-P.x)+Math.abs(g.y-P.y)>4)c.globalAlpha*=0.35; spr(WD.en+'_'+g.f,g.x,g.y,s,{dy:bob}); c.globalAlpha=1;
   if(freezeT>0){ c.fillStyle='rgba(140,210,255,.35)'; c.beginPath(); c.ellipse(cx(g.x),by(g.y)-CH*0.55,CW*0.6,CH*0.75,0,0,7); c.fill(); c.font=Math.round(CW*0.5)+'px sans-serif'; c.textAlign='center'; c.fillText('❄️',cx(g.x),by(g.y)-CH*1.35); }
   if(g.big&&g.hp>1){ c.font=Math.round(CW*0.42)+'px sans-serif'; c.textAlign='center'; c.fillText('💪',cx(g.x)+CW*0.5,by(g.y)-CH*1.2); } }}); });
  poofs.forEach(function(p){ L.push({y:p.y,f:function(){ var k=1-p.t/0.7; c.globalAlpha=0.9; c.save(); c.translate(cx(p.x),by(p.y)-CH*0.5); c.rotate(t/200); var s=CW*(0.6+k); c.drawImage(im('spark'),-s/2,-s*0.28,s,s*0.56); c.restore(); c.globalAlpha=1; }}); });
  L.push({y:P.y,f:function(){ if(hurtT>0&&Math.floor(t/100)%2)return; var mv2=!!P.mv, bob=mv2?-Math.abs(Math.sin(t/90))*2.5:Math.sin(t/400)*1;
   spr('fox_'+P.f,P.x,P.y,1.3,{dy:bob}); if(P.q){ var qa={r:0,d:Math.PI/2,l:Math.PI,u:-Math.PI/2}[P.q], qx=cx(P.x)+D[P.q][0]*CW*0.8, qy=by(P.y)-CH*0.7+D[P.q][1]*CH*0.8, qz=CW*(0.3+0.05*Math.sin(t/90));
    c.save(); c.translate(qx,qy); c.rotate(qa); c.beginPath(); c.moveTo(qz,0); c.lineTo(-qz*0.7,-qz*0.85); c.lineTo(-qz*0.7,qz*0.85); c.closePath(); c.fillStyle='#FFE45C'; c.strokeStyle='#7A3E00'; c.lineWidth=2.5; c.shadowColor='rgba(255,220,80,.9)'; c.shadowBlur=8; c.fill(); c.stroke(); c.restore(); } if(shieldT>0){ c.globalAlpha=(shieldT<2&&Math.floor(t/120)%2)?0.25:0.6; spr('shield',P.x,P.y+0.15,1.6); c.globalAlpha=1; } }});
  L.sort(function(a,b){ return a.y-b.y; }).forEach(function(o){ o.f(); });
  for(y=0;y<ROWS;y++)for(x=0;x<COLS;x++)if(M[y][x]&&M[y][x].t==='bush'){ var hide=(Math.round(P.x)===x&&Math.round(P.y)===y); if(hide)c.globalAlpha=0.75; spr(WD.bush,x,y,1.15); c.globalAlpha=1; }
  SH.forEach(function(s){ var px=cx(s.x), py=by(s.y)-CH*0.62;
   if(s.k==='spark'){ var a={r:0,d:Math.PI/2,l:Math.PI,u:-Math.PI/2}[s.d], w=CW*1.1; c.save(); c.translate(px,py); c.rotate(a); if(s.d==='l')c.scale(1,-1); c.drawImage(im('spark'),-w*0.75,-w*0.28,w,w*0.56); c.restore(); }
   else { var w2=CW*0.5; c.drawImage(im('pebble'),px-w2/2,py-w2*0.35,w2,w2*0.71); } });
  FX.forEach(function(f){ var px=cx(f.x), py=by(f.y)-CH*0.5;
   if(f.k==='boom'||f.k==='flame'){ var k=1-f.t/0.55, w=CW*(1.2+k*0.8); c.globalAlpha=Math.max(0,f.t/0.55); c.drawImage(im('boom'),px-w/2,py-w*0.55,w,w*0.95); c.globalAlpha=1;
    if(f.k==='flame'){ c.font=Math.round(CW*0.9)+'px sans-serif'; c.textAlign='center'; c.fillText('🔥',px,py-CH*0.6); } }
   else if(f.k==='chip'){ var q=1-f.t/0.5, qx=f.x+(f.tx-f.x)*q, qy=f.y+(f.ty-f.y)*q-Math.sin(q*Math.PI)*1.5; var w3=CW*0.55; c.drawImage(im('pebble'),cx(qx)-w3/2,by(qy)-CH*0.6-w3/2,w3,w3*0.71); }
   else if(f.k==='bb'){ c.globalAlpha=Math.max(0,f.t/0.35); spr(WD.boom,f.x,f.y,1.15,{dy:-(0.35-f.t)*30}); c.globalAlpha=1; }
   else { c.fillStyle='rgba(255,255,255,'+(f.t/0.25*0.9)+')'; c.beginPath(); c.arc(px,py,CW*0.35*(1.3-f.t/0.25),0,7); c.fill(); } });
  if(msgT>0){ c.save(); c.font='900 '+Math.round(W*0.085)+'px "EQ Baloo",sans-serif'; c.textAlign='center'; c.lineWidth=6; c.strokeStyle='#4A1E72'; c.fillStyle='#FFE08A'; c.globalAlpha=Math.min(1,msgT); c.strokeText(msg,W/2,H*0.5); c.fillText(msg,W/2,H*0.5); c.restore(); }
  if(paused){ c.fillStyle='rgba(30,10,70,.55)'; c.fillRect(0,0,W,H); c.font='900 '+Math.round(W*0.1)+'px "EQ Baloo",sans-serif'; c.textAlign='center'; c.fillStyle='#fff'; c.fillText('Paused',W/2,H*0.5); } }
 function rr(x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
 var last=performance.now();
 function loop(t){ if(!GAME.on)return; var dt=Math.min(0.05,(t-last)/1000); last=t;
  if(!over&&!paused){ var dir=padDir||keyDir[keyDir.length-1]||null; movePlayer(dt,dir);
   if(P.cool>0)P.cool-=dt; if(fireHeld)fire();
   spawn(dt); updGolems(dt); updBoss(dt); updShots(dt); pick();
   if(shieldT>0)shieldT-=dt; if(freezeT>0)freezeT-=dt; if(hurtT>0)hurtT-=dt; if(msgT>0)msgT-=dt;
   ITEMS=ITEMS.filter(function(it){ it.t-=dt; return it.t>0; }); }
  FX=FX.filter(function(f){ f.t-=dt; return f.t>0; });
  draw(t); GAME.raf=requestAnimationFrame(loop); }
 hud(); misHud();
 if(B){ drawWord(); var intro={sentence:['Build the sentence to beat the '+WD.bossN+'!','¡Armá la frase para vencer '+WD.bossEs+'! Pegale para que suelte las palabras.'],
   translate:['Build it in English to beat the '+WD.bossN+'!','Armá en inglés la frase de arriba para vencer '+WD.bossEs+'. Pegale para que suelte las palabras.'],
   spell:['Spell the word to beat the '+WD.bossN+'!','Deletreá "'+(B.word&&B.word.es||'')+'" en inglés para vencer '+WD.bossEs+'. Pegale para que suelte las letras.'],
   answer:[B.q,'Respondé la pregunta armando la respuesta: '+(B.qes||'')],
   listen:['Listen and build the sentence!','Escuchá la frase y armala. Tocá arriba para escucharla otra vez.']}[B.type];
  setTimeout(function(){ crySay(intro[0],intro[1],5500); },500); if(B.type==='listen')setTimeout(function(){ sayEN(B.full,0.8); },3200); if(B.type==='spell')setTimeout(function(){ sayEN(B.full,0.8); },3400); }
 else { if(WELCOME)setTimeout(function(){ crySay('Welcome to the '+WD.n+'!',('¡Bienvenida a '+WD.es+'!').replace('a el ','al '),3800); },400); word=WL.length?WL[0]:{en:'star',es:'estrella'}; wi=1; li=0; drawWord(); setTimeout(function(){ crySay(misTxt(),misDef().es.replace('{n}',MIS.n),5000); },WELCOME?4300:500); setTimeout(function(){ if(!over&&word&&li===0)sayEN(word.en,0.85); },5200); }
 GAME.on=true; GAME.raf=requestAnimationFrame(loop);
 window.__gd={P:P,GO:GO,M:M,sp:sp,cast:cast,fire:fire,B:function(){return B;},MIS:function(){return MIS;},items:function(){return ITEMS;},state:function(){ return {hp:hp,cry:cry,killed:killed,total:total,pts:pts,li:li,word:word&&word.en,golems:GO.length,items:ITEMS.length}; },kill:function(){ GO.slice().forEach(hurtGolem); }};
}
})();
