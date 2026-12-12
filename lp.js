/* ✨ LETTER POP — juego de combinar 3 (original, estilo "Mundo Mágico", arte del dueño 30/11 en img/lp/).
   Tablero 7x7 de piezas mágicas (estrella, luna, rubí, esmeralda, amatista, gota) con una LETRA cada una.
   Se intercambian dos vecinas; 3+ iguales en línea explotan. Las letras que explotan completan la palabra
   en inglés de arriba (en orden). 4 en línea = pieza rayo (limpia fila o columna); 5 = planeta (limpia un color).
   Gana el nivel armando N palabras antes de quedarse sin movimientos. No da gemas (regla de la Sala). */
(function(){
var IMG='img/lp/';
/* 🎨 juegos de piezas: cada nivel usa uno distinto (colores bien diferentes); desde el nivel 8 se suma una 7ª pieza. La esfera arcoíris es la especial de 5. */
var SETS=[ /* 🎨 dueño 1/12: cada juego de piezas tiene colores bien distintos (rojo/rosa · amarillo · verde · celeste/azul · violeta · blanco);
   medidos sobre cada dibujo. Nada de dos violetas juntas. Desde el nivel 8 se suma una pieza NARANJA (EXTRA). */
 ['heart','star','clover','fish','potion2','cloud'],['apple','coin','leaf','gemsq','hat','snowflake'],['ruby','bolt','emerald','drop','amethyst','cloud'],
 ['flower','sun','clover','bluestar','moon2','feather'],['mushroom','key','leaf','butterfly','dice','snowflake'],['shell','planet','emerald','moon','cball','cloud'],
 ['flame','star','leaf','fish','potion2','feather'],['heart','coin','clover','gemsq','hat','snowflake'],['apple','bolt','emerald','bluestar','amethyst','cloud']];
/* 🎨 CONTRASTE (dueño 30/11: las piezas se confundían): cada pieza va sobre una BALDOSA de color y en cada pantalla
   las baldosas son todas de colores distintos. Se elige el color más parecido al dibujo (HUE = tono medido de cada imagen). */
var HUE={"acorn":23,"amethyst":287,"apple":6,"bell":14,"bluestar":200,"bolt":50,"book":339,"brush":319,"butterfly":198,"butterfly2":10,"cball":296,"cloud":-1,"clover":97,"coin":45,"crown":343,"dice":310,"drop":198,"emerald":110,"feather":-1,"fish":179,"flame":26,"flower":336,"gemsq":206,"hat":291,"heart":323,"hourglass":356,"key":34,"lantern":23,"leaf":94,"magnet":284,"moon":193,"moon2":274,"mushroom":6,"pinwheel":340,"planet":37,"potion":318,"potion2":286,"pumpkin":35,"rainbow":358,"rstar":299,"ruby":346,"shell":329,"snowflake":-1,"staff":311,"star":44,"sun":39,"sunmoon":96,"triangle":29};
var TPAL=[[0,'#FF4B5C','#B8202F'],[30,'#FF9A2E','#C2600A'],[52,'#FFD93D','#C79A06'],[130,'#3FCF6B','#178A3C'],[205,'#3FA9F5','#1468B8'],[275,'#A066FF','#6430C8'],[322,'#FF6FC8','#C2358C'],[-1,'#F4F7FF','#9AA6C8']];
function tileCols(set){ var used={}, out={}; set.slice().sort(function(a,b){ return (HUE[a]<0)-(HUE[b]<0); }).forEach(function(n){ var h=HUE[n]==null?-1:HUE[n], best=-1, bd=1e9;
  TPAL.forEach(function(p,i){ if(used[i])return; var d=h<0?(p[0]<0?0:500):p[0]<0?400:Math.min(Math.abs(p[0]-h),360-Math.abs(p[0]-h)); if(d<bd){ bd=d; best=i; } }); used[best]=1; out[n]=TPAL[best]; }); return out; }
var EXTRA=['pumpkin','acorn','lantern','triangle'];
var BGS=['bg','bg/a0','bg/a1','bg/a2','bg/a3','bg/a4','bg/a5','bg/a6','bg/a7','bg/b0','bg/b2','bg/b3','bg/b4','bg/b5','bg/b6','bg/b7']; /* un escenario distinto por nivel */
/* ⚡ poderes de la botonera (íconos del dueño en img/lp/fx/pw_*): se cargan con combinaciones y rotan al azar */
var POW={bolt:['Lightning!','rayo: fila y columna'],bomb:['Bomb!','bomba'],rainbow:['Rainbow!','todas las de ese tipo'],wand:['Magic wand!','varita: 7 al azar'],row:['Zap!','fila entera'],col:['Zap!','columna entera'],
 cross:['Cross!','cruz gigante'],tornado:['Tornado!','tornado'],freeze:['Freeze!','dos filas de hielo'],crystal:['Crystal!','cristal'],meteor:['Meteor!','meteorito'],lantern:['Lantern!','farol: 5×5']};
var POWK=Object.keys(POW);
var PL={ruby:'rubies',amethyst:'gems',butterfly:'butterflies',fish:'fish',leaf:'leaves',potion:'potions',snowflake:'snowflakes'}; function plural(n){ return PL[n]||n+'s'; }
var T6=SETS[0];
/* 📖 nombre de cada pieza en inglés y castellano (plural) para el cartelito de las combinaciones grandes */
var PNAME={star:['stars','estrellas'],moon:['moons','lunas'],ruby:['rubies','rubíes'],emerald:['emeralds','esmeraldas'],amethyst:['amethysts','amatistas'],drop:['drops','gotas'],planet:['planets','planetas'],
 heart:['hearts','corazones'],sun:['suns','soles'],cloud:['clouds','nubes'],rainbow:['rainbows','arcoíris'],mushroom:['mushrooms','hongos'],bolt:['lightning bolts','rayos'],clover:['clovers','tréboles'],crown:['crowns','coronas'],
 shell:['shells','caracoles'],snowflake:['snowflakes','copos de nieve'],pumpkin:['pumpkins','calabazas'],key:['keys','llaves'],apple:['apples','manzanas'],butterfly:['butterflies','mariposas'],flower:['flowers','flores'],
 fish:['fish','peces'],acorn:['acorns','bellotas'],bell:['bells','campanas'],potion:['potions','pociones'],feather:['feathers','plumas'],flame:['flames','llamas'],leaf:['leaves','hojas'],coin:['coins','monedas'],
 book:['books','libros'],potion2:['potions','pociones'],cball:['crystal balls','bolas de cristal'],lantern:['lanterns','faroles'],hat:['hats','sombreros'],staff:['magic staffs','bastones mágicos'],bluestar:['blue stars','estrellas azules'],
 moon2:['moons','lunas'],gemsq:['gems','gemas'],triangle:['triangles','triángulos'],rstar:['rainbow stars','estrellas arcoíris'],dice:['dice','dados'],brush:['brushes','pinceles'],pinwheel:['pinwheels','molinetes'],
 hourglass:['hourglasses','relojes de arena'],magnet:['magnets','imanes'],sunmoon:['suns and moons','soles y lunas'],butterfly2:['butterflies','mariposas']};
var NUM=[['',''],['',''],['',''],['three','tres'],['four','cuatro'],['five','cinco'],['six','seis'],['seven','siete'],['eight','ocho'],['nine','nueve']];
var PCOL={star:'#FFD23F',moon:'#7FD8FF',ruby:'#FF3B5C',emerald:'#3FD86B',amethyst:'#C86BFF',drop:'#3FA9F5',planet:'#FFA53F',heart:'#FF4FAE',sun:'#FFB020',cloud:'#E6F2FF',rainbow:'#FF7AD9',mushroom:'#FF4B4B',bolt:'#FFE23F',
 clover:'#4FD06B',crown:'#B36BFF',shell:'#FF9AC8',snowflake:'#CFEFFF',pumpkin:'#FF8A2A',key:'#FFC83D',apple:'#FF3B3B',butterfly:'#3FB5FF',flower:'#FF6FC2',fish:'#3FE0D0',acorn:'#B9733A',bell:'#FFC83D',
 potion:'#E04FD8',feather:'#D8E8FF',flame:'#FF6A2A',leaf:'#4FD06B',coin:'#FFC83D',orb:'#FFFFFF',
 book:'#B36BFF',potion2:'#E04FD8',cball:'#C86BFF',lantern:'#FFB020',hat:'#8A4FFF',staff:'#7FD8FF',bluestar:'#3FB5FF',moon2:'#9B5CF0',gemsq:'#3FA9F5',triangle:'#FF8A2A',rstar:'#FF7AD9',dice:'#C86BFF',brush:'#FF6FC2',
 pinwheel:'#3FE0D0',hourglass:'#FFC83D',magnet:'#FF3B3B',sunmoon:'#FFD23F',butterfly2:'#FF9AC8'};
var CACHE={}; function im(n){ if(!CACHE[n]){ var i=new Image(); i.onerror=function(){ if(!i._r){ i._r=1; setTimeout(function(){ i.src=IMG+n+'.webp?r='+Date.now(); },300); } }; i.src=IMG+n+'.webp'; CACHE[n]=i; } return CACHE[n]; }
/* ⚡ dueño 12/12: estas ~50 imágenes se cargaban al abrir la app; ahora recién al entrar a la Sala o al juego */
var LP_PRE=false; window.lpPreload=function(){ if(LP_PRE)return; LP_PRE=true; [].concat.apply([],SETS).concat(EXTRA,['fx/card','fx/portal','orb','sp_bolt','sp_bomb','sp_stars','sp_rainbow','ob_ice','ob_ice2','ob_chain','ob_crate','ob_crate2','ob_stone','wheel','ob_vines','ob_coral','ob_snow','w/bubble','w/bubble_pop']).forEach(im); };
var N=7;
function st(){ if(!S.lp)S.lp={lv:1,best:0}; return S.lp; }
function art(en){ try{ return window.albArt?albArt(en):''; }catch(e){ return ''; } }
/* 🌍 MUNDOS (dueño 1/12): cada 10 niveles uno nuevo, se entra por su PUERTA MÁGICA (con gemas).
   1 Castillo (1–10) · 2 Bosque encantado (11–20) · 3 Mar mágico (21–30) · 4 Nieve (31–40) · 5 Espacio (41–50); después vuelven 2…5.
   Cada mundo: sus fondos (img/lp/bg/wNa|b), sus piezas (colores bien distintos), su obstáculo propio y palabras de su tema. Arte ChatGPT. */
var WORLDS={2:{n:'Enchanted Forest',es:'Bosque encantado',sets:[['ladybug','leaf','butterfly','grapes','daisy','flower','acorn'],['mushroom','clover2','butterfly','grapes','daisy','flower','pumpkin'],['ladybug','clover','drop','grapes','feather','flower','acorn']],
  th:['tree','bird','frog','leaf','nest','wood','bear','deer','wolf','plant','grass','owl','bee','bug','fox','ant','fern','flower','forest','apple','berry','snail','worm','moss','log','bush']},
 3:{n:'Magic Sea',es:'Mar mágico',sets:[['shell','starfish','seaweed','fish','jellyfish','pearl','ruby'],['shell','starfish','seaweed','drop','jellyfish','pearl','ruby'],['ruby','coin','seaweed','fish','jellyfish','pearl','starfish']],
  th:['fish','crab','ship','boat','wave','shell','whale','shark','sand','beach','swim','pearl','sea','water','octopus','seal','duck','island','sail','blue','wet','dive']},
 4:{n:'Snow World',es:'Mundo de nieve',sets:[['mitten','cocoa','pine','gemsq','amethyst','snowman','star'],['mitten','star','pine','moon','amethyst','snowflake','cocoa'],['heart','cocoa','pine','gemsq','moon2','snowman','star']],
  th:['snow','cold','coat','boot','boots','ice','scarf','glove','sled','skate','hat','sock','socks','white','winter','hot','warm','tea','soup','bear','penguin']},
 5:{n:'Outer Space',es:'El espacio',sets:[['rocket','star','alien','comet','moon2','helmet','planet'],['rocket','bolt','alien','bluestar','moon2','helmet','planet'],['ruby','star','alien','comet','amethyst','helmet','planet']],
  th:['moon','star','stars','sun','sky','earth','alien','comet','light','night','dark','fly','rocket','planet','space','red','big','far','up']}};
function worldOf(lv){ var k=Math.floor((lv-1)/10); return k<=0?1:2+((k-1)%4); }
function words(lv){ var mn=lv<3?3:lv<6?3:4, mx=lv<3?3:lv<6?4:5, out=[], seen={};
 try{ UNITS.forEach(function(u){ if(u.isP)return; picW(u.w).forEach(function(w){ var e=String(w.en||''); if(w.np||!/^[a-z]+$/.test(e)||e.length<mn||e.length>mx||seen[e])return; seen[e]=1; out.push(w); }); }); }catch(e){}
 try{ out=prioW(out); }catch(e){} var sn={}; out=out.filter(function(w){ if(sn[w.en])return false; sn[w.en]=1; return true; }); var wa=out.filter(function(w){ return art(w.en); }); if(wa.length>=6)out=wa; var Wd=WORLDS[worldOf(lv)]; if(Wd){ var tw=out.filter(function(w){ return Wd.th.indexOf(w.en)>=0; }); if(tw.length>=3)out=tw.concat(out.filter(function(w){ return tw.indexOf(w)<0; })); } return out.slice(0,30); }

/* 🚪 PUERTAS MÁGICAS (dueño 1/12): cada 10 niveles (11, 21, 31…) hay una puerta que se abre UNA vez con gemas.
   Precio: 300 💎 la primera, +200 cada mundo (tope 1000). Si no le alcanza, puede rejugar el último nivel ganado
   (los niveles ganados siempre se pueden repetir) y se le recuerda que las gemas se ganan estudiando. Abrirla no gasta 🔮. */
function doorAt(lv){ return lv>10&&(lv-1)%10===0; }
function doorPrice(lv){ return Math.min(1000,300+200*(Math.floor((lv-1)/10)-1)); }
function lpDoor(){ var G=st(), lv=G.lv, pr=doorPrice(lv), g=S.gems||0, can=g>=pr, wn=Math.floor((lv-1)/10)+1, wk=worldOf(lv), WDd=WORLDS[wk]||{n:'New World',es:'Mundo nuevo'};
 try{ mgSetup('✨ Letter Pop'); }catch(e){} var sc=document.getElementById('s-game'); sc.classList.add('lp'); sc.classList.remove('bk'); sc.classList.remove('mz');
 var gem='<img class="rs-gem" src="img/prush/gem_c.webp" alt="">';
 document.getElementById('gameHost').innerHTML='<div class="lp-wrap lp-doorw"><div class="lp-card-ov" style="background:rgba(20,10,60,.35)"><div class="rs-box"><div class="rs-rib"><i>★</i>Mundo '+wn+'<i>★</i></div><div class="rs-in">'
  +'<div class="rs-door w"><img src="'+IMG+'w/door'+wk+'.webp" class="rs-dw" id="lpDimg" alt=""></div><div class="rs-wn"><b>'+WDd.n+'</b><span>'+WDd.es+'</span></div>'
  +'<div class="rs-need" style="font-size:20px">Puerta mágica al nivel '+lv+'</div>'
  +(can?'<button class="rs-buy" id="lpDo">🚪 Abrir · '+pr+' '+gem+'</button>'
       :'<div class="rs-tip">Te faltan <b>'+(pr-g)+'</b> gemas.<br>💡 ¡Estudiá en el camino y conseguí más!</div>')
  +'<button class="rs-no" id="lpDr">🔁 Jugar el nivel '+(lv-1)+' otra vez</button><div class="rs-have">'+gem+' Tenés '+g+'</div><button class="rs-no" id="lpDx" style="width:60%;font-size:17px;padding:8px">Volver</button>'
  +'</div></div></div></div>';
 try{ say(can?'A magic door!':'Almost there!'); }catch(e){}
 var d=document.getElementById('lpDo'); if(d)d.onclick=function(){ if((S.gems||0)<pr)return; S.gems-=pr; if(!G.doors)G.doors=[]; G.doors.push(lv); save(); try{ sWin(); burst(160); say('Welcome to the '+WDd.n+'!'); }catch(e){}
  var di=document.getElementById('lpDimg'); if(di)di.src=IMG+'w/door'+wk+'o.webp'; document.querySelector('.rs-door').classList.add('open'); setTimeout(function(){ startLP(); },1800); };
 document.getElementById('lpDr').onclick=function(){ startLP(lv-1); };
 document.getElementById('lpDx').onclick=function(){ openArcade(); }; }
window.startLP=function(replay){ lpPreload(); var G=st(); ARCADE_RET=true; GAME.stop(); show('s-game');
 var DOORS_PAID=false; /* dueño 2/12: todos los niveles son gratis, sin puertas con gemas */ if(DOORS_PAID&&!replay&&doorAt(G.lv)&&(G.doors||[]).indexOf(G.lv)<0){ lpDoor(); return; } if(!replay&&doorAt(G.lv)&&(G.doors||[]).indexOf(G.lv)<0){ if(!G.doors)G.doors=[]; G.doors.push(G.lv); save(); try{ toast('🚪 ¡Llegaste a un mundo nuevo!'); }catch(e){} }
 if((S.crys||0)<1){ try{sBad();}catch(e){} toast('Necesitás 🔮. ¡Estudiá un poco para ganar cristales!'); openArcade(); return; }
 S.crys--; save();
 try{ mgSetup('✨ Letter Pop'); }catch(e){} var sc=document.getElementById('s-game'); sc.classList.add('lp'); sc.classList.remove('bk'); sc.classList.remove('mz');
 if(replay){ lpBoard(replay); return; } lpPath(); };
/* 🧠 dueño 2/12 "más adictivo": camino de niveles con la mascota, cofre cada 5, racha 🔥, desafío del día y colección de piezas */
var MODE={daily:false};
var SKINS=[null,0,1,2,3,4,5,6,7,8]; /* null = las del mundo; los demás son juegos de piezas que se desbloquean cada 10 palabras */
function dkey2(){ try{ return dkey(); }catch(e){ return new Date().toDateString(); } }
function lpPath(){ var G=st(), lv=G.lv, pet=''; try{ pet=buddyImg('happy'); }catch(e){}
 var nodes=[]; for(var l=Math.max(1,lv-2);l<=lv+5;l++)nodes.push(l); nodes.reverse();
 var unl=Math.min(SKINS.length,1+Math.floor((G.wtotal||0)/10)), sk=G.skin==null?0:SKINS.indexOf(G.skin), dailyDone=G.daily===dkey2();
 var h='<div class="lpp"><div class="lpp-top"><b>✨ Letter Pop</b>'+((G.streak||0)>0?'<span class="lpp-fire">🔥 '+G.streak+' seguidas'+(G.streak>=3?' · ¡poder extra!':'')+'</span>':'')+'</div><div class="lpp-road">';
 nodes.forEach(function(l,i){ var chest=l%5===0, cur=l===lv, done=l<lv;
  h+='<div class="lpp-row '+(i%2?'r':'l')+'"><div class="lpp-n'+(cur?' cur':done?' done':'')+(chest?' chest':'')+'">'+(chest?'<span class="lpp-ch">🎁</span>':'')+'<b>'+l+'</b>'+(done?'<i>⭐</i>':'')+(cur?'<img class="lpp-pet" src="'+pet+'" alt="">':'')+'</div></div>'; });
 h+='</div><button class="cw-go" id="lppGo">▶ JUGAR · Nivel '+lv+'</button>'
  +'<div class="lpp-btns"><button class="lpp-b'+(dailyDone?' off':'')+'" id="lppDay">⭐ Desafío del día<small>'+(dailyDone?'¡Ya lo hiciste! Volvé mañana':'Premio doble')+'</small></button><button class="lpp-b" id="lppSk">🎨 Piezas<small>'+unl+' de '+SKINS.length+'</small></button></div></div>';
 document.getElementById('gameHost').innerHTML=h;
 var cur=document.querySelector('.lpp-n.cur'); if(cur)setTimeout(function(){ try{ cur.scrollIntoView({block:'center'}); }catch(e){} },50);
 document.getElementById('lppGo').onclick=function(){ try{sTap();}catch(e){} lpBoard(lv); };
 document.getElementById('lppDay').onclick=function(){ if(dailyDone){ try{sBad();}catch(e){} return; } try{sTap();}catch(e){} MODE.daily=true; lpBoard(lv); };
 document.getElementById('lppSk').onclick=function(){ lpSkins(); };
 try{ say(G.streak>=3?'You are on fire!':'Ready?'); }catch(e){} }
function lpSkins(){ var G=st(), unl=Math.min(SKINS.length,1+Math.floor((G.wtotal||0)/10)), ov=document.createElement('div'); ov.className='lp-card-ov';
 ov.innerHTML='<div class="lps"><h3>🎨 Tus piezas</h3><p>Cada 10 palabras que armás se desbloquea un juego nuevo</p><div class="lps-g">'+SKINS.map(function(k,i){ var set=k==null?null:SETS[k], open=i<unl, on=(G.skin==null?null:G.skin)===k;
   return '<button class="lps-i'+(open?'':' lock')+(on?' on':'')+'" data-i="'+i+'">'+(set?set.slice(0,3).map(function(n){ return '<img src="'+IMG+n+'.webp" alt="">'; }).join(''):'<span>🌍</span>')+'<small>'+(open?(k==null?'Las del mundo':'Juego '+i):'🔒 '+(i*10)+' palabras')+'</small></button>'; }).join('')+'</div><button class="cw-re" id="lpsX">Listo</button></div>';
 document.getElementById('lpW')?document.getElementById('lpW').appendChild(ov):document.body.appendChild(ov);
 [].forEach.call(ov.querySelectorAll('.lps-i'),function(b){ b.onclick=function(){ var i=+b.dataset.i; if(i>=unl){ try{sBad();}catch(e){} return; } G.skin=SKINS[i]; save(); try{sGood();}catch(e){} ov.remove(); lpSkins(); }; });
 ov.querySelector('#lpsX').onclick=function(){ ov.remove(); lpPath(); }; }
function lpBoard(lv){ var G=st();
 var host=document.getElementById('gameHost');
 host.innerHTML='<div class="lp-wrap" id="lpW"><div class="lp-top"><div class="lp-pill" id="lpMv"></div><div class="lp-pill" id="lpWd"></div><div class="lp-pill">Lv '+lv+'</div></div>'
  +'<div class="lp-goal" id="lpGoal"></div>'
  +'<div class="lp-stage" id="lpStage"><canvas id="lpCv"></canvas><div class="lp-say" id="lpSay"></div></div>'
  +'<div class="lp-pw" id="lpPw"><button data-i="0"></button><button data-i="1"></button><button data-i="2"></button><div class="lp-chg"><i id="lpChg"></i></div></div>'
  +'</div>';
 play(lv); }

function CARDM_PRE(lv){ return false; } /* dueño 12/12: no gustaron las tarjetas con dibujo (cada 3 niveles): todos los niveles con las piezas normales */
function play(level){
 var wrap=document.getElementById('lpW'), stage=document.getElementById('lpStage'), cv=document.getElementById('lpCv'), c=cv.getContext('2d');
 /* pantalla completa (dueño 30/11): el lienzo ocupa todo el celular; el tablero lo más grande posible debajo de la palabra */
 var gh=document.getElementById('gameHost'), W=Math.min(window.innerWidth,(gh&&gh.clientWidth)||window.innerWidth), H=Math.min(window.innerHeight,(gh&&gh.clientHeight)||window.innerHeight), hudB=CARDM_PRE(level)?70:52; /* dueño 1/12: sin el rectángulo de letras de arriba → tablero más grande */
 var DPR=Math.min(2,window.devicePixelRatio||1); cv.width=W*DPR; cv.height=H*DPR; cv.style.width=W+'px'; cv.style.height=H+'px'; stage.style.width=W+'px'; stage.style.height=H+'px'; c.setTransform(DPR,0,0,DPR,0,0);
 var CARDM=CARDM_PRE(level); /* 🃏 (apagado 12/12, ver CARDM_PRE)  cada 3 niveles: pantalla 9×9 cuadrada con tarjetas que caen al portal (dueño 30/11) */
 N=CARDM?9:8; /* dueño 2/12: nunca menos de 8×8 */ /* piezas 30% más grandes (dueño 30/11) */ var CW=CARDM?Math.min((W-14)/9,(H-hudB-150)/9):Math.min((W-20)/8,(H-hudB-150)/8,92), CH=CW, R=CARDM?9:Math.max(8,Math.min(10,Math.floor((H-hudB-150)/CH))), BX=(W-CW*N)/2, BY=CARDM?hudB+24:hudB+10+((H-hudB-140)-CH*R)/2;
 var BGN=worldOf(level)>1?'bg/w'+worldOf(level)+(level%2?'a':'b'):BGS[(level-1)%BGS.length]; im(BGN); /* escenario de fondo a pantalla completa, uno distinto por nivel */
 var WL=words(level), wi=0, word=null, li=0, done=[], NEEDC=0, need=CARDM?Math.min(7,3+Math.floor((worldOf(level)>1?3+((level-1)%10):level)/5)):Math.min(5,3+Math.floor(level/8)), moves=CARDM?10+need*6:20+need*5, pts=0, over=false, busy=false, ham=2, mix=2, hamOn=false; NEEDC=need;
 var FXI=[]; var WPOP=[]; var B=[], FX=[], fly=[], PT=[], BEAM=[], RAY=[], COMBO=null, shakeT=0, chain=0; var DAILY=MODE.daily; MODE.daily=false; var G0=st(); var WN=worldOf(level), WD=WORLDS[WN]; T6=WD?WD.sets[(level-1)%WD.sets.length].slice(0,6):SETS[(level-1)%SETS.length].slice(); if(WD)T6.push(WD.sets[(level-1)%WD.sets.length][6]); else if(level>=8){ var ex=EXTRA.filter(function(x){ return T6.indexOf(x)<0; }); T6.push(ex[(level)%ex.length]); } var TCOL=tileCols(T6);
 if(G0.skin!=null&&SETS[G0.skin]){ var keep7=T6.length>6?T6[6]:null; T6=SETS[G0.skin].slice(0,6); if(keep7&&T6.indexOf(keep7)<0)T6.push(keep7); }
 /* 🗺️ diseño del nivel (dueño 30/11): formas de tablero, obstáculos y rueda giratoria; rota con los niveles */
 var SHAPE=CARDM?'none':['none','corners','diamond','pillars','none','islands','corners','hole'][(level-1)%8];
 var HOLE=[]; for(var hr=0;hr<R;hr++){ HOLE[hr]=[]; for(var hc=0;hc<N;hc++){ var hole=false, mc=(N-1)/2, mr=(R-1)/2;
   if(SHAPE==='corners')hole=(hr===0||hr===R-1)&&(hc===0||hc===N-1);
   if(SHAPE==='diamond')hole=Math.abs(hc-mc)/(mc+0.5)+Math.abs(hr-mr)/(mr+0.5)>1.15;
   if(SHAPE==='pillars')hole=(hc===1||hc===N-2)&&(hr===Math.floor(R/3)||hr===Math.floor(2*R/3));
   if(SHAPE==='islands')hole=hc===Math.floor(N/2)&&hr>=2&&hr<=R-3;
   if(SHAPE==='hole')hole=Math.abs(hc-mc)<1&&Math.abs(hr-mr)<1;
   HOLE[hr][hc]=hole; } }
 var WHEEL=(!CARDM&&level>=4&&(level%3===1||worldOf(level)===5)&&SHAPE!=='hole'&&SHAPE!=='islands')?{r:Math.floor(R/2),c:Math.floor(N/2),ang:0,spin:0}:null;
 var LO=worldOf(level)>1?3+((level-1)%10):level; /* en cada mundo nuevo los obstáculos comunes vuelven a empezar suaves (el mundo ya trae el suyo) */
 var OBS=CARDM?{ice:Math.min(4,Math.floor(LO/3)),chain:0,crate:0,stone:0}:worldOf(level)>1?{ice:Math.min(4,1+(LO>>2)),chain:LO>=8?1+((LO-8)>>1):0,crate:LO>=6?1+((LO-6)>>1):0,stone:LO>=10?1:0}:{ice:level>=3?Math.min(8,2+Math.floor(level/2)):0, chain:level>=6?Math.min(5,level-5):0, crate:level>=4?Math.min(6,1+Math.floor(level/3)):0, stone:level>=7?Math.min(3,Math.floor((level-5)/2)):0};
 function inWheel(r,c){ return WHEEL&&Math.abs(r-WHEEL.r)<=1&&Math.abs(c-WHEEL.c)<=1; }
 function fixedQ(q){ return !q||q.block||q.lock>0; }
 function rndT(){ return T6[(Math.random()*T6.length)|0]; }
 function rndL(){ /* la letra que falta aparece seguido; el resto, letras de la palabra o comunes */
  if(word&&li<word.en.length&&Math.random()<0.28)return word.en[li].toUpperCase();
  if(word&&Math.random()<0.35)return word.en[(Math.random()*word.en.length)|0].toUpperCase();
  return 'AEIOUSTRNLCDMBPGH'[(Math.random()*17)|0]; }
 function mk(t){ var rr0=Math.random(); if(!t&&rr0<0.03){ var so=['bolt','bomb','stars'][(Math.random()*3)|0]; return {t:'special',so:so,l:'',y:0,vy:0}; }
  var sp=(!t&&Math.random()<0.03)?(Math.random()<0.5?'row':'col'):null, wild=!t&&!sp&&Math.random()<0.03; return {t:t||rndT(),l:rndL(),sp:sp,wild:wild,y:0,vy:0,pop:0}; } /* ⚡ a veces cae una pieza especial (rompe fila o columna) */
 function at(r,cc){ return (r>=0&&r<R&&cc>=0&&cc<N&&!HOLE[r][cc])?B[r][cc]:null; }
 function fill(){ for(var r=0;r<R;r++){ B[r]=[]; for(var cc=0;cc<N;cc++){ if(HOLE[r][cc]){ B[r][cc]=null; continue; } var p; do{ p=mk(); if(p.t==='special')p=mk(rndT()); p.wild=false; p.sp=null; }while((cc>=2&&B[r][cc-1]&&B[r][cc-2]&&B[r][cc-1].t===p.t&&B[r][cc-2].t===p.t)||(r>=2&&B[r-1][cc]&&B[r-2][cc]&&B[r-1][cc].t===p.t&&B[r-2][cc].t===p.t)); B[r][cc]=p; } }
  /* obstáculos: hielo (2 golpes) y cadenas (1) sobre piezas; cajas (2) y piedras (fijas) ocupan la casilla */
  function spot(minR){ for(var k=0;k<60;k++){ var r1=minR+((Math.random()*(R-minR))|0), c1=(Math.random()*N)|0; var q1=B[r1]&&B[r1][c1]; if(q1&&!q1.block&&!q1.lock&&!inWheel(r1,c1)&&q1.t!=='special')return [r1,c1]; } return null; }
  for(var o1=0;o1<OBS.crate;o1++){ var sp1=spot(Math.floor(R/2)); if(sp1)B[sp1[0]][sp1[1]]={t:'ob_crate',block:2,l:'',y:0}; }
  for(var o2=0;o2<OBS.stone;o2++){ var sp2=spot(2); if(sp2)B[sp2[0]][sp2[1]]={t:'ob_stone',block:99,l:'',y:0}; }
  for(var o3=0;o3<OBS.ice;o3++){ var sp3=spot(1); if(sp3){ B[sp3[0]][sp3[1]].lock=2; B[sp3[0]][sp3[1]].lk='ice'; } }
  /* obstáculo propio de cada mundo: 🌿 enredaderas (2 golpes) · 🫧 burbujas (1) + 🪸 coral · ❄️ montañitas de nieve · 🪐 la rueda gira en todos los niveles */
  if(WN===2&&!CARDM)for(var ov=0;ov<Math.min(6,2+((level-10)>>1));ov++){ var spv=spot(1); if(spv){ B[spv[0]][spv[1]].lock=2; B[spv[0]][spv[1]].lk='vines'; } }
  if(WN===3){ for(var ob=0;ob<(CARDM?3:5);ob++){ var spb=spot(1); if(spb){ B[spb[0]][spb[1]].lock=1; B[spb[0]][spb[1]].lk='bubble'; } } if(!CARDM)for(var oc=0;oc<3;oc++){ var spc=spot(Math.floor(R/2)); if(spc)B[spc[0]][spc[1]]={t:'ob_coral',block:2,l:'',y:0}; } }
  if(WN===4&&!CARDM)for(var os=0;os<4;os++){ var sps=spot(Math.floor(R/2)); if(sps)B[sps[0]][sps[1]]={t:'ob_snow',block:2,l:'',y:0}; }
  for(var o4=0;o4<OBS.chain;o4++){ var sp4=spot(1); if(sp4){ B[sp4[0]][sp4[1]].lock=1; B[sp4[0]][sp4[1]].lk='chain'; } } for(var w9=0;w9<20;w9++){ var wr9=(Math.random()*R)|0, wc9=(Math.random()*N)|0, q9=B[wr9][wc9]; if(fixedQ(q9))continue; q9.wild=true; if(findRuns().length)q9.wild=false; else break; } }
 /* buscar grupos */
 /* 🌈 COMODÍN (dueño 30/11): combina con cualquier pieza. Una línea vale si todas las piezas que no son comodín son del mismo tipo. */
 function scanLine(get,len,push){ var lastEnd=-1; for(var st0=0;st0<len;st0++){ var base=null, e=st0; while(e<len){ var q=get(e); if(!q||q.t==='orb'||q.block||q.t==='special')break; if(!q.wild){ if(base===null)base=q.t; else if(q.t!==base)break; } e++; }
   if(e-st0>=3&&e>lastEnd){ push(st0,e-st0); lastEnd=e; } } }
 function findRuns(){ var runs=[];
  for(var r=0;r<R;r++)scanLine(function(i){ return at(r,i); },N,function(s0,n){ runs.push({h:1,r:r,c:s0,n:n}); });
  for(var cc2=0;cc2<N;cc2++)scanLine(function(i){ return at(i,cc2); },R,function(s0,n){ runs.push({h:0,r:s0,c:cc2,n:n}); });
  return runs; }
 function anyMove(){ for(var r=0;r<R;r++)for(var cc=0;cc<N;cc++){ var q0=at(r,cc); if(fixedQ(q0))continue; if(q0.t==='orb'||q0.t==='special')return true; var ds=[[0,1],[1,0]]; for(var k=0;k<2;k++){ var r2=r+ds[k][0], c2=cc+ds[k][1]; if(fixedQ(at(r2,c2)))continue; sw(r,cc,r2,c2); var ok=findRuns().length>0; sw(r,cc,r2,c2); if(ok)return true; } } return false; }
 /* 💡 pista: si pasan 15 s sin jugar, se iluminan las dos piezas a intercambiar */
 var idleT=0, HINT=null;
 function findMove(){ for(var r=0;r<R;r++)for(var cc=0;cc<N;cc++){ var q0=at(r,cc); if(fixedQ(q0))continue; if(q0.t==='orb'||q0.t==='special'){ var nb=[[r,cc+1],[r,cc-1],[r+1,cc],[r-1,cc]].find(function(x){ return !fixedQ(at(x[0],x[1])); }); if(nb)return [[r,cc],nb]; } var ds=[[0,1],[1,0]]; for(var k=0;k<2;k++){ var r2=r+ds[k][0], c2=cc+ds[k][1]; if(fixedQ(at(r2,c2)))continue; sw(r,cc,r2,c2); var ok=findRuns().length>0; sw(r,cc,r2,c2); if(ok)return [[r,cc],[r2,c2]]; } } return null; }
 function sw(a,b,c2,d){ var t=B[a][b]; B[a][b]=B[c2][d]; B[c2][d]=t; }
 /* palabra */
 function newWord(){ if(CARDM){ drawGoal(); cardSpawn(); if(!SPN2){ SPN2=1; var cd0=CARDS[0]; if(cd0)cd0.r=cd0.r; setTimeout(function(){ if(CARDS.length<2){ var keep=CARDS.slice(); CARDS.forEach(function(cd){ cd._t=cd.r; cd.r=9; }); cardSpawn(); keep.forEach(function(cd){ cd.r=cd._t; }); } },600); } return; } word=WL.length?WL[wi%WL.length]:{en:'star',es:'estrella',e:'⭐'}; wi++; li=0; drawGoal(); hint(); }
 function drawGoal(){ var el=document.getElementById('lpGoal'); if(!el)return;
  if(CARDM){ var hs='<span class="lp-gc">🃏</span>'; for(var gi=0;gi<need;gi++){ var cw0=cardWL[gi%Math.max(1,cardWL.length)], ga=gi<cardsOut&&cw0?art(cw0.en):''; hs+='<span class="lp-cardslot'+(gi<cardsOut?' on':'')+'">'+(ga?'<img src="'+ga+'" alt="">':'')+'</span>'; } el.innerHTML=hs+'<b class="lp-cnt">'+cardsOut+'/'+need+'</b>'; return; }
  if(!word)return; var a=art(word.en);
  el.innerHTML='<span class="lp-pic">'+(a?'<img src="'+a+'" alt="">':'')+'</span>'+word.en.split('').map(function(ch,i){ return '<b class="'+(i<li?'on':i===li?'nx':'')+'">'+(i<li?ch.toUpperCase():'')+'</b>'; }).join('')+'<button class="lp-spk" id="lpSpk">🔊</button>';
  document.getElementById('lpSpk').onclick=function(){ try{ say(word.en,0.8); }catch(e){} }; }
 /* 💎 RESCATE (dueño 1/12): solo en las pantallas de tarjetas (las normales no tienen límite de jugadas).
    Si se queda sin jugadas y estaba cerca (falta 1 tarjeta y ya está en la mitad de abajo), una vez por nivel: +5 jugadas por 40 💎. */
 var RESC=false, RESC_P=40;
 function rescueOk(){ if(need-cardsOut>1)return false; var cd=CARDS[0]; return !cd||cd.r>=Math.floor(R/2)-1; }
 function offerMoves(){ var wrap=document.getElementById('lpW'); if(!wrap){ over=true; end(false); return; } var g=S.gems||0, can=g>=RESC_P, cd=CARDS[0], ca=cd?art(cd.w.en):'';
  var pet=''; try{ pet=buddyImg(can?'happy':'idle'); }catch(e){} var gem='<img class="rs-gem" src="img/prush/gem_c.webp" alt="">';
  var el=document.createElement('div'); el.className='lp-card-ov';
  el.innerHTML='<div class="rs-box"><div class="rs-rib"><i>★</i>¡Casi!<i>★</i></div><div class="rs-in">'
   +(can?'<div class="rs-scene"><img class="rs-pet" src="'+pet+'" alt=""><div class="rs-card">'+(ca?'<img src="'+ca+'" alt="">':'🃏')+'</div><b class="rs-arr">➜</b><img class="rs-portal" src="img/prush/p_on.webp" alt=""></div>'
     +'<button class="rs-buy" id="lpRy">👣 +5 jugadas · '+RESC_P+' '+gem+'</button><button class="rs-no" id="lpRn">No, terminar</button><div class="rs-have">'+gem+' Tenés '+g+'</div>'
    :'<div class="rs-scene"><img class="rs-pet think" src="'+pet+'" alt=""><div class="rs-think">'+gem+'<b class="rs-x">✕</b><span>'+(RESC_P-g)+'</span></div></div>'
     +'<div class="rs-need">Te faltan '+(RESC_P-g)+' gemas</div><div class="rs-tip">💡 ¡Estudiá y conseguí más gemas!</div>'
     +'<div class="rs-how"><span>📚🎓</span><b class="rs-pk">➜</b>'+gem+gem+'</div><button class="rs-go" id="lpRn">Terminar</button>')
   +'</div></div>';
  wrap.appendChild(el); try{ say('Almost!'); sGood(); }catch(e){}
  var y=el.querySelector('#lpRy'); if(y)y.onclick=function(){ if((S.gems||0)<RESC_P)return; S.gems-=RESC_P; save(); moves+=5; MV5=true; el.remove(); busy=false; hud(); try{ sWin(); say('Five more moves!'); }catch(e){} bubble('👣 ¡+5 jugadas! ¡Vamos!'); };
  el.querySelector('#lpRn').onclick=function(){ el.remove(); over=true; end(false); }; }
 var MV5=false; function hud(){ if(CARDM&&moves<=5&&moves>0&&!MV5){ MV5=true; try{ say(moves+' moves left!'); }catch(_){} bubble('👣 ¡Quedan '+moves+' jugadas!'); } var a=document.getElementById('lpMv'); if(a)a.textContent='👣 '+moves; a=document.getElementById('lpWd'); if(a)a.textContent='📖 '+done.length+'/'+need;
}
 var sayT=null; function bubble(t){ var el=document.getElementById('lpSay'); if(!el)return; el.innerHTML=t; el.classList.add('on'); clearTimeout(sayT); sayT=setTimeout(function(){ el.classList.remove('on'); },2200); }
 function hint(){ if(CARDM){ bubble('Break the pieces under the card! 🃏'); return; } /* sin letras en pantalla (dueño 1/12): las palabras se aprenden con las tarjetas */ }
 /* resolver */
 var CLR={};
 function clearSet(set,make){ var got=[], seen={}, again=true; CLR={};
  /* ⚡ las piezas especiales que caen en la combinación disparan su poder (y encadenan otras especiales que alcancen) */
  while(again){ again=false; Object.keys(set).forEach(function(k){ if(seen[k])return; seen[k]=1; var p=k.split(','), r=+p[0], cc=+p[1], q=B[r][cc]; if(!q||(make&&make[k]))return;
   if(q.t==='special'&&!q.fired){ q.fired=1; soCells(r,cc,q.so).forEach(function(x){ var kk2=x[0]+','+x[1]; if(!set[kk2]){ set[kk2]=1; again=true; } }); }
   if(q.sp==='row'||q.sp==='col'){ var sp=q.sp; q.sp=null; BEAM.push({sp:sp,r:r,c:cc,life:0.45}); shakeT=Math.max(shakeT,0.3); COMBO={t:'Zap!',life:1};
    try{ tone(1200,.12,'sawtooth',.05,0); tone(1600,.1,'triangle',.05,.05); say('Zap!'); }catch(e){}
    for(var i=0;i<(sp==='row'?N:R);i++){ var kk=sp==='row'?r+','+i:i+','+cc; if(!set[kk]){ set[kk]=1; again=true; } } } }); }
  var hit={};
  Object.keys(set).forEach(function(k){ var p=k.split(','), r=+p[0], cc=+p[1], q=B[r][cc]; if(!q)return; if(make&&make[k])return;
   if(q.block){ hitBlock(r,cc); return; }
   if(q.lock>0){ q.lock--; q.pulse=0.3; if(q.lk==='bubble'){ FXI.push({n:'w/bubble_pop',x:cc,y:r,sz:1.5,life:0.45,max:0.45}); try{ tone(1700,.05,'sine',.06,0); }catch(_){} } for(var j0=0;j0<8;j0++){ var a0=Math.random()*Math.PI*2; PT.push({x:cc+0.5,y:r+0.5,vx:Math.cos(a0)*3,vy:Math.sin(a0)*3-1,c:q.lk==='ice'?'#CFEFFF':'#FFC83D',life:0.5,s:0.08,star:false}); } try{ tone(q.lk==='ice'?1500:900,.06,'square',.04,0); }catch(e){} return; }
   [[r-1,cc],[r+1,cc],[r,cc-1],[r,cc+1]].forEach(function(nb){ var qq=at(nb[0],nb[1]); if(qq&&qq.block&&qq.block<99)hit[nb[0]+','+nb[1]]=1; });
   FX.push({x:cc,y:r,t:q.t==='special'?'sp_'+q.so:q.t,life:0.35}); var col=q.wild?['#FF4B6E','#FFB020','#FFE45C','#4FD06B','#3FA9F5','#B36BFF'][(Math.random()*6)|0]:(PCOL[q.t]||'#fff');
   for(var j=0;j<11;j++){ var a=Math.random()*Math.PI*2, v=2.5+Math.random()*4; PT.push({x:cc+0.5,y:r+0.5,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.5,c:j%3?col:'#FFFFFF',life:0.5+Math.random()*0.3,s:0.07+Math.random()*0.07,star:j%4===0}); }
   got.push({l:q.l,x:cc,y:r}); B[r][cc]=null; CLR[r+','+cc]=1; pts+=10; });
  Object.keys(hit).forEach(function(k){ var p=k.split(','); if(!set[k])hitBlock(+p[0],+p[1]); });
  /* letras (sin dibujarlas en las piezas, dueño 30/11): cada combinación suma la próxima letra de la palabra; 4 en línea = 2, 5+ = 3 */
  if(CARDM){ LG=0; cardDrop(CLR); }
  var gain=over?0:LG; LG=0; var mid=got[(got.length/2)|0]||{x:3,y:3};
  for(var g=0;g<gain&&word&&li<word.en.length;g++){ var ch=word.en[li].toUpperCase(); fly.push({l:ch,x:mid.x,y:mid.y,life:0.6+g*0.12}); li++; try{ sGood(); say(ch.toLowerCase()); }catch(e){} }
  drawGoal(); if(word&&li>=word.en.length)wordDone(); else if(gain)hint(); }
 var LG=0;
 /* 🃏 TARJETAS: ocupan 2×2 casillas; cuando se rompen piezas justo debajo, bajan una fila; al llegar al fondo entran al portal */
 var CARDS=[], cardsOut=0, cardWL=WL.slice();
 /* 🃏 dueño 1/12: varias tarjetas a la vez (2 a 4): cada vez que una baja, aparece otra arriba en otra columna */
 var SPN2=0, SPN=0, MAXC=Math.min(4,2+Math.floor(level/9));
 function cardSpawn(){ if(!CARDM||over||CARDS.length>=MAXC||cardsOut+CARDS.length>=need)return; if(CARDS.some(function(cd){ return cd.r<3; })&&CARDS.length)return;
  var cols=[]; for(var cx=0;cx<=N-2;cx++){ if(!CARDS.some(function(cd){ return Math.abs(cd.c-cx)<2; }))cols.push(cx); } if(!cols.length)return;
  var w=cardWL[SPN%Math.max(1,cardWL.length)]||{en:'star',es:'estrella'}; SPN++; var c0=cols[(Math.random()*cols.length)|0];
  var cd={r:0,c:c0,w:w,y:-2}; for(var y=0;y<2;y++)for(var x=0;x<2;x++)B[y][c0+x]={t:'card',card:1,block:99,l:'',y:0}; CARDS.push(cd); try{ say(w.en,0.85); }catch(e){} if(SPN===1)bubble('Break the pieces under the cards! 🃏'); }
 function cardDrop(cleared){ var moved=false; setTimeout(function(){ cardSpawn(); },400); CARDS.slice().forEach(function(cd){ var r=cd.r, c0=cd.c; var hit=false; for(var yy=r+2;yy<R;yy++)if(cleared[yy+','+c0]||cleared[yy+','+(c0+1)])hit=true; if(!hit)return;
   for(var x=0;x<2;x++){ var bel=B[r+2][c0+x]; B[r][c0+x]=(bel&&!bel.card)?bel:null; if(B[r][c0+x])B[r][c0+x].y=2; B[r+1][c0+x]={t:'card',card:1,block:99,l:'',y:0}; B[r+2][c0+x]={t:'card',card:1,block:99,l:'',y:0}; }
   cd.r++; cd.y=-1; moved=true; try{ tone(700,.06,'triangle',.05,0); }catch(e){}
   if(cd.r+2>=R-1){ /* llegó cerca del fondo: el portal la chupa */ for(var y=0;y<2;y++)for(var x2=0;x2<2;x2++)B[cd.r+y][c0+x2]=null; CARDS.splice(CARDS.indexOf(cd),1); cardsOut++; done.push(cd.w);
    FXI.push({n:'fx/portal',x:c0+0.5,y:R-0.2,sz:3.2,life:0.9,max:0.9}); pts+=150; try{ markWord(cd.w,true); }catch(e){} drawGoal();
    var last=cardsOut>=need; if(last)over=true; CARD=true; setTimeout(function(){ CARD=false; wordCard(cd.w,function(){ if(last){ setTimeout(function(){ end(true); },400); } else { cardSpawn(); gravity(); resolve(); } }); },350); } });
  return moved; }
 function hitBlock(r,cc){ var q=B[r][cc]; if(!q||!q.block||q.block>=99)return; q.block--; q.pulse=0.3; try{ tone(260,.08,'square',.06,0); }catch(e){}
  for(var j=0;j<8;j++){ var a=Math.random()*Math.PI*2; PT.push({x:cc+0.5,y:r+0.5,vx:Math.cos(a)*4,vy:Math.sin(a)*4-2,c:'#C98A3A',life:0.6,s:0.09,star:false}); }
  if(q.block<=0){ B[r][cc]=null; FXI.push({n:'fx2/boom',x:cc,y:r,sz:1.6,life:0.45,max:0.45}); pts+=20; } else if(q.t==='ob_crate')q.t='ob_crate2'; else q.dmg=1; }
 /* 💥 poder de cada orbe especial y de la botonera: devuelve las casillas que rompe */
 function cellsOf(kind,r,cc){ var out=[], i, j;
  function add(y,x){ if(at(y,x))out.push([y,x]); }
  if(kind==='bolt'||kind==='row'||kind==='cross'){ for(i=0;i<N;i++)add(r,i); }
  if(kind==='bolt'||kind==='col'||kind==='cross'||kind==='meteor'){ for(i=(kind==='meteor'?r:0);i<R;i++)add(i,cc); }
  if(kind==='cross'){ for(i=-R;i<=R;i++){ add(r+i,cc+i); add(r+i,cc-i); } }
  if(kind==='bomb'||kind==='meteor'){ for(i=-1;i<=1;i++)for(j=-1;j<=1;j++)add(r+i,cc+j); }
  if(kind==='lantern'){ for(i=-2;i<=2;i++)for(j=-2;j<=2;j++)add(r+i,cc+j); }
  if(kind==='crystal'){ for(i=-2;i<=2;i++){ add(r+i,cc); add(r,cc+i); } add(r-1,cc-1); add(r-1,cc+1); add(r+1,cc-1); add(r+1,cc+1); }
  if(kind==='freeze'){ for(i=0;i<N;i++){ add(r,i); add(r+1,i); } }
  if(kind==='rainbow'){ var tt=at(r,cc)&&at(r,cc).t; for(i=0;i<R;i++)for(j=0;j<N;j++){ var q=at(i,j); if(q&&q.t===tt)add(i,j); } add(r,cc); }
  if(kind==='stars'||kind==='wand'||kind==='tornado'){ var all=[]; for(i=0;i<R;i++)for(j=0;j<N;j++)if(at(i,j)&&!at(i,j).block)all.push([i,j]); all.sort(function(){ return Math.random()-0.5; }); out=out.concat(all.slice(0,kind==='tornado'?12:7)); add(r,cc); }
  return out; }
 var FXN={bolt:'fx2/star4',bomb:'fx2/bigboom',stars:'fx2/stars',rainbow:'fx2/comet',wand:'fx2/stars',row:'fx2/beam_h',col:'fx2/beam_v',cross:'fx2/star4',tornado:'fx2/swirl',freeze:'fx2/icefx',crystal:'fx2/zap',meteor:'fx2/bigboom',lantern:'fx2/halo'};
 function soCells(r,cc,so){ var cs=cellsOf(so,r,cc); FXI.push({n:FXN[so]||'fx2/bigboom',x:cc,y:r,sz:so==='bomb'?3.6:so==='bolt'?3:2.6,life:0.6,max:0.6}); if(so==='bolt'){ BEAM.push({sp:'row',r:r,c:cc,life:0.45}); BEAM.push({sp:'col',r:r,c:cc,life:0.45}); }
  if(so==='stars')cs.forEach(function(x){ RAY.push({x0:cc,y0:r,x1:x[1],y1:x[0],life:0.55,h:(Math.random()*360)|0}); });
  shakeT=Math.max(shakeT,0.35); try{ tone(180,.18,'sawtooth',.07,0); tone(120,.25,'sine',.07,.05); }catch(e){} return cs; }
 /* 🃏 tarjeta de palabra nueva (dueño 30/11, criterio de aprendizaje): entrada llamativa 0,4 s → centro QUIETO 1,6 s (dibujo + palabra + traducción + voz)
    → salida llamativa 0,5 s volando a la palabra de arriba, donde explotan papelitos. El tablero no acepta toques mientras tanto. */
 var CARD=false;
 /* 🃏 TARJETA DE PALABRA NUEVA (dueño 1/12, psicología infantil: que la MIRE porque después le piden algo y hay premio).
    · "¿Cuál es?" (casi siempre): se ve el dibujo y se escucha; después el dibujo se esconde y hay que elegir entre 2 dibujos.
      Si se equivoca no pasa nada: el dibujo vuelve a asomar y prueba otra vez.
    · "¡Atrapala!" (a veces, para variar): la tarjeta se vuelve una burbuja que flota; hay que tocarla antes de que se escape.
    Siempre gana un PODER para la botonera. La tarjeta no se va sola: hay que hacer la acción para seguir. */
 var WCN=0;
 function givePw(){ var e=PW.indexOf(null); if(e<0){ pts+=50; return; } PW[e]=POWK[(Math.random()*POWK.length)|0]; pwHud(); try{ tone(1200,.08,'sine',.06,0); tone(1600,.1,'sine',.06,.08); }catch(_){} }
 /* 🃏 dueño 1/12: UN solo cartel a la vez (cola) y más espaciados: el cartel grande con acción sale como mucho cada 25 s
    y una palabra sí, una no; las otras muestran un aviso cortito (se escucha la palabra) para no cansar */
 var WCQ=[], WCON=false, WCLAST=0, WCK=0;
 function wordCard(w,cb){ WCQ.push([w,cb]); if(!WCON)wcNext(); }
 function wcNext(){ var it=WCQ.shift(); if(!it){ WCON=false; return; } WCON=true; var w=it[0], cb=it[1];
  function done(){ setTimeout(function(){ cb(); wcNext(); },WCQ.length?1200:0); }
  WCK++; var now=Date.now(), big=true; /* dueño 1/12: siempre el cartel grande; cada nivel pide menos palabras (3 a 5) */ /* dueño 1/12: un tercio de carteles grandes (≥75 s entre uno y otro, aunque cambie de nivel) */
  if(big){ window.__lpWcLast=now; wordCardBig(w,done); } else wordMini(w,done); }
 function wordMini(w,cb){ var wrap=document.getElementById('lpW'); if(!wrap){ cb(); return; } var a=art(w.en), el=document.createElement('div'); el.className='lp-mini';
  el.innerHTML=(a?'<img src="'+a+'" alt="">':'')+'<b>'+w.en+'</b><span>'+(w.es||'')+'</span>'; wrap.appendChild(el); try{ tone(1320,.08,'sine',.06,0); tone(1760,.1,'sine',.05,.08); }catch(e){} setTimeout(function(){ try{ say(w.en,0.85); }catch(e){} },150);
  cb(); /* no frena el juego: la palabra aparece arriba del tablero y se va sola */
  setTimeout(function(){ el.classList.add('out'); },1700); setTimeout(function(){ el.remove(); },2100); }
 function wordCardBig(w,cb){ var wrap=document.getElementById('lpW'), goal=document.getElementById('lpGoal'); if(!wrap){ cb(); return; } CARD=true; WCN++;
  var a=art(w.en), pool=WL.filter(function(x){ return x.en!==w.en&&art(x.en); }), alt=pool.length?pool[(Math.random()*pool.length)|0]:null;
  var MODES=['quiz','catch','star'], mode=!a?'tap':MODES[(WCN-1)%3]; if((mode==='quiz'||mode==='star')&&!alt)mode='catch'; /* dueño 1/12: solo validaciones rápidas de un toque */
  var el=document.createElement('div'); el.className='lp-card-ov wc-'+mode;
  el.innerHTML='<div class="lp-card"><div class="lp-card-rib">✨ New word! ✨</div><div class="lp-card-pic">'+(a?'<img src="'+a+'" alt="">':'')+'<b class="lp-q">?</b></div>'
   +'<div class="lp-card-tiles">'+w.en.split('').map(function(ch){ return '<b>'+ch.toUpperCase()+'</b>'; }).join('')+'</div><div class="lp-card-en">'+w.en+'</div><div class="lp-card-es">'+(w.es||'')+'</div></div><div class="lp-wch" id="lpWch"></div>';
  wrap.appendChild(el); var card=el.querySelector('.lp-card'), ask=el.querySelector('#lpWch'), fin=false;
  try{ var gr=goal.getBoundingClientRect(), cr=card.getBoundingClientRect(); if(!gr.width)throw 0; card.style.setProperty('--gx',((gr.left+gr.width/2)-(cr.left+cr.width/2))+'px'); card.style.setProperty('--gy',((gr.top+gr.height/2)-(cr.top+cr.height/2))+'px'); }catch(e){}
  card.classList.add('in'); try{ sWin(); }catch(e){} setTimeout(function(){ try{ say(w.en,0.85); }catch(e){} },350);
  function finish(delay){ if(fin)return; fin=true; givePw(); try{ burst(90); }catch(e){} bubble('🎁 ¡Ganaste un poder!');
   setTimeout(function(){ card.classList.remove('in'); card.classList.add('out'); el.classList.add('fade'); try{ tone(1320,.08,'sine',.07,0); tone(1760,.12,'sine',.06,.08); }catch(e){} },delay||700);
   setTimeout(function(){ el.remove(); CARD=false; if(goal){ goal.classList.remove('pop'); void goal.offsetWidth; goal.classList.add('pop'); } cb(); },(delay||700)+500); }
  if(mode==='tap'){ setTimeout(function(){ ask.innerHTML='<div class="lp-wq">👆 Tocá la tarjeta</div>'; card.classList.add('tapme'); card.onclick=function(){ try{ say(w.en,0.85); }catch(e){} finish(900); }; },1200); return; }
  /* ⭐ TOCÁ LA ESTRELLA: una estrella grande brilla en la tarjeta; un toque y la tarjeta estalla en estrellitas */
  if(mode==='star'){ /* 🎯 ARRASTRÁ LA PALABRA (dueño 1/12): el cuadro blanco queda vacío; abajo 2 botones con palabras; hay que arrastrar la correcta adentro */
   setTimeout(function(){ card.classList.add('noword','drop'); var opts=[w,alt||{en:'star'}].sort(function(){ return Math.random()-.5; });
    ask.innerHTML='<div class="lp-wbtns">'+opts.map(function(o){ return '<button class="lp-wstar" data-en="'+o.en+'"><i>⭐</i>'+o.en+'</button>'; }).join('')+'</div>';
    try{ say(w.en,0.85); }catch(e){}
    /* sin texto: si a los 5 s no lo intentó, una manito muestra el gesto arrastrando la palabra correcta hasta el cuadro (y se repite) */
    var tried=false, demoT=0; function demo(){ if(fin||tried)return; var src=ask.querySelector('.lp-wstar[data-en="'+w.en+'"]'); if(!src)return;
      var r=card.getBoundingClientRect(), b=src.getBoundingClientRect(), g=src.cloneNode(true), hand=document.createElement('div'); g.className='lp-wstar lp-ghost'; g.style.cssText='position:fixed;left:'+b.left+'px;top:'+b.top+'px;width:'+b.width+'px;margin:0;';
      hand.className='lp-hand'; hand.textContent='👆'; hand.style.cssText='left:'+(b.left+b.width*0.6)+'px;top:'+(b.top+b.height*0.55)+'px;'; document.body.appendChild(g); document.body.appendChild(hand);
      var dx=r.left+r.width/2-(b.left+b.width/2), dy=r.top+r.height*0.62-(b.top+b.height/2);
      requestAnimationFrame(function(){ requestAnimationFrame(function(){ g.style.transform='translate('+dx+'px,'+dy+'px) scale(1.1)'; hand.style.transform='translate('+dx+'px,'+dy+'px)'; }); });
      card.classList.add('over'); try{ say('Drag it here!',0.9); }catch(_){}
      setTimeout(function(){ g.remove(); hand.remove(); card.classList.remove('over'); if(!fin&&!tried)demoT=setTimeout(demo,3500); },1700); } demoT=setTimeout(demo,5000);
    function inCard(x,y){ var r=card.getBoundingClientRect(); return x>r.left&&x<r.right&&y>r.top+r.height*0.25&&y<r.bottom; }
    [].forEach.call(ask.querySelectorAll('.lp-wstar'),function(bt){ var D=null;
     bt.onpointerdown=function(e){ if(fin||bt.classList.contains('no'))return; e.preventDefault(); tried=true; clearTimeout(demoT); [].forEach.call(document.querySelectorAll('.lp-ghost,.lp-hand'),function(z){ z.remove(); }); try{ bt.setPointerCapture(e.pointerId); }catch(_){} D={x:e.clientX,y:e.clientY,m:false}; bt.classList.add('drag'); try{ tone(700,.04,'sine',.06,0); }catch(_){} };
     bt.onpointermove=function(e){ if(!D)return; var dx=e.clientX-D.x, dy=e.clientY-D.y; if(Math.hypot(dx,dy)>6)D.m=true; bt.style.transform='translate('+dx+'px,'+dy+'px) scale(1.1)'; card.classList.toggle('over',inCard(e.clientX,e.clientY)); };
     bt.onpointerup=bt.onpointercancel=function(e){ if(!D)return; var moved=D.m, hit=inCard(e.clientX,e.clientY); D=null; bt.classList.remove('drag'); card.classList.remove('over');
      if(!moved){ bt.style.transform=''; bt.classList.remove('nudge'); void bt.offsetWidth; bt.classList.add('nudge'); tried=false; clearTimeout(demoT); demoT=setTimeout(demo,900); return; }
      if(hit&&bt.dataset.en===w.en){ var r=card.getBoundingClientRect(), b=bt.getBoundingClientRect(); var cx=r.left+r.width/2-(b.left+b.width/2), cy=r.top+r.height*0.62-(b.top+b.height/2);
        var m=(bt.style.transform.match(/translate\(([-\d.]+)px,\s*([-\d.]+)px\)/)||[0,0,0]); bt.style.transition='transform .25s'; bt.style.transform='translate('+(+m[1]+cx)+'px,'+(+m[2]+cy)+'px) scale(1.2)'; bt.classList.add('go');
        setTimeout(function(){ card.classList.remove('noword','drop'); bt.style.visibility='hidden'; },300); try{ say('Yes! '+w.en,0.9); tone(1200,.08,'triangle',.1,0); tone(1600,.1,'triangle',.1,.07); }catch(_){} finish(1000); }
      else { bt.style.transition='transform .3s'; bt.style.transform=''; setTimeout(function(){ bt.style.transition=''; },320); if(hit){ bt.classList.add('no'); try{ sBad(); say(w.en,0.8); }catch(_){} } } }; }); },1200); return; }
  /* ✍️ ARMAR LA PALABRA: las letras se mezclan y hay que tocarlas en orden */
  if(mode==='spell'){ setTimeout(function(){ card.classList.add('nospell'); var L=w.en.split('').map(function(ch,i){ return {ch:ch,i:i}; }), mx=L.slice().sort(function(){ return Math.random()-.5; }), pos=0;
    if(mx.map(function(x){return x.ch;}).join('')===w.en&&w.en.length>1)mx.reverse();
    ask.innerHTML='<div class="lp-wq">✍️ Armá <b>'+w.en+'</b>: tocá las letras en orden</div><div class="lp-spell-got" id="lpSg">'+w.en.split('').map(function(){ return '<i></i>'; }).join('')+'</div><div class="lp-spell">'+mx.map(function(x,k){ return '<button data-k="'+k+'">'+x.ch.toUpperCase()+'</button>'; }).join('')+'</div>';
    try{ say('Spell '+w.en,0.85); }catch(e){}
    [].forEach.call(ask.querySelectorAll('.lp-spell button'),function(bt){ bt.onclick=function(){ if(fin||bt.classList.contains('used'))return; var x=mx[+bt.dataset.k];
     if(x.ch===w.en[pos]){ bt.classList.add('used'); ask.querySelectorAll('#lpSg i')[pos].textContent=x.ch.toUpperCase(); pos++; try{ say(x.ch,1); tone(700+pos*90,.06,'triangle',.08,0); }catch(e){} if(pos>=w.en.length){ card.classList.remove('nospell'); try{ say(w.en,0.85); sGood(); }catch(e){} finish(1100); } }
     else { bt.classList.add('no'); setTimeout(function(){ bt.classList.remove('no'); },400); try{ sBad(); say(w.en[pos],1); }catch(e){} } }; }); },1700); return; }
  /* 📖 LEER: el dibujo queda y hay que elegir cuál de las 2 palabras escritas es la correcta */
  if(mode==='read'){ setTimeout(function(){ card.classList.add('noword'); var opts=[w,alt].sort(function(){ return Math.random()-.5; });
    ask.innerHTML='<div class="lp-wq">📖 ¿Cuál es la palabra?</div><div class="lp-read">'+opts.map(function(o){ return '<button data-en="'+o.en+'">'+o.en+'</button>'; }).join('')+'</div>';
    try{ say('Which word is it?',0.9); }catch(e){}
    [].forEach.call(ask.querySelectorAll('.lp-read button'),function(bt){ bt.onclick=function(){ if(fin||bt.classList.contains('no'))return;
     if(bt.dataset.en===w.en){ bt.classList.add('ok'); card.classList.remove('noword'); try{ say('Yes! '+w.en,0.9); sGood(); }catch(e){} finish(1100); }
     else { bt.classList.add('no'); try{ sBad(); say(w.en,0.8); }catch(e){} } }; }); },1900); return; }
  if(mode==='quiz'){
   setTimeout(function(){ card.classList.add('hide'); var opts=[w,alt].sort(function(){ return Math.random()-.5; });
    ask.innerHTML='<div class="lp-wq">Which one is <b>'+w.en+'</b>?</div><div class="lp-quiz">'+opts.map(function(o){ return '<button class="lp-qb" data-en="'+o.en+'"><img src="'+art(o.en)+'" alt=""></button>'; }).join('')+'</div>';
    try{ say('Which one is '+w.en+'?',0.9); }catch(e){}
    [].forEach.call(ask.querySelectorAll('.lp-qb'),function(bt){ bt.onclick=function(){ if(fin||bt.classList.contains('no'))return;
     if(bt.dataset.en===w.en){ bt.classList.add('ok'); card.classList.remove('hide'); try{ say('Yes! '+w.en,0.9); sGood(); }catch(e){} finish(1100); }
     else { bt.classList.add('no'); try{ sBad(); }catch(e){} card.classList.remove('hide'); setTimeout(function(){ try{ say(w.en,0.8); }catch(e){} },200); setTimeout(function(){ if(!fin)card.classList.add('hide'); },1800); } }; }); },1200);
   return; }
  /* catch: la tarjeta se convierte en burbuja que flota */
  setTimeout(function(){ card.classList.remove('in'); card.classList.add('shrink'); el.classList.add('clear');
   var bub=document.createElement('button'); bub.className='lp-wbub'; bub.innerHTML='<img src="'+a+'" alt=""><b>'+w.en+'</b>'; el.appendChild(bub);
   ask.innerHTML='<div class="lp-wq">🫧 ¡Atrapá la burbuja de <b>'+w.en+'</b>!</div>'; try{ say('Catch the '+w.en+'!',0.9); }catch(e){}
   var Wd=el.clientWidth, Hd=el.clientHeight, x=Wd/2-60, y=Hd*0.45, vx=(Math.random()<.5?-1:1)*110, vy=-80, t0=performance.now(), lt=t0;
   function mv(t){ if(fin||!bub.isConnected)return; var dt=Math.min(0.05,(t-lt)/1000); lt=t; var slow=(t-t0)>6000?0.45:1;
    x+=vx*dt*slow; y+=vy*dt*slow+Math.sin(t/400)*0.6; if(x<6||x>Wd-126){ vx*=-1; x=Math.max(6,Math.min(Wd-126,x)); } if(y<Hd*0.18||y>Hd*0.75){ vy*=-1; y=Math.max(Hd*0.18,Math.min(Hd*0.75,y)); }
    bub.style.transform='translate('+x+'px,'+y+'px)'; requestAnimationFrame(mv); }
   requestAnimationFrame(mv);
   bub.onpointerdown=function(ev){ ev.preventDefault(); if(fin)return; bub.classList.add('pop'); try{ say(w.en,0.85); tone(900,.08,'triangle',.12,0); tone(1350,.1,'triangle',.1,.06); }catch(e){} card.classList.remove('shrink'); el.classList.remove('clear'); finish(1300); setTimeout(function(){ bub.remove(); },350); }; },1200); }
 var LASTDONE=null;
 function wordDone(){ if(over||!word||LASTDONE===word)return; var w=word; LASTDONE=w; G0.wtotal=(G0.wtotal||0)+1; if(G0.wtotal%10===0&&G0.wtotal/10<SKINS.length){ setTimeout(function(){ try{ toast('🎨 ¡Desbloqueaste un juego de piezas nuevo!'); }catch(e){} },2600); } done.push(w); pts+=100; try{ markWord(w,true); }catch(e){} hud();
  var last=done.length>=need; if(last)over=true;
  wordCard(w,function(){ if(last){ setTimeout(function(){ end(true); },500); return; } if(!over)newWord(); }); }
 var STORMQ=false, STORMD=false;
 function doStorm(){ busy=true; var set={}; for(var r=0;r<R;r++)for(var cc=0;cc<N;cc++){ var q=at(r,cc); if(q&&!fixedQ(q)&&q.t!=='card'&&Math.random()<0.4)set[r+','+cc]=1; }
  COMBO={t:'Magic Storm!',life:1.6}; shakeT=0.8; try{ say('Magic storm!'); sWin(); burst(140); }catch(e){} FXI.push({n:'fx2/bigboom',x:N/2-0.5,y:R/2-0.5,sz:7,life:0.9,max:0.9});
  setTimeout(function(){ LG=3; clearSet(set,null); setTimeout(function(){ gravity(); setTimeout(function(){ resolve(); },300); },250); },400); }
 function resolve(swapA,swapB){ var runs=findRuns(); if(!runs.length&&STORMQ&&!over){ STORMQ=false; doStorm(); return; } if(!runs.length){ if(!over&&wheelTurn()){ setTimeout(function(){ resolve(); },650); return; } busy=false; chain=0; if(!over){ if(moves<=0&&CARDM){ if(!RESC&&rescueOk()){ RESC=true; busy=true; setTimeout(offerMoves,500); } else { over=true; setTimeout(function(){ end(false); },600); } } else if(!anyMove()){ shuffle(true); } } return; }
  var set={}, make={}, big=0;
  runs.forEach(function(rn){ for(var i=0;i<rn.n;i++){ set[(rn.h?rn.r:rn.r+i)+','+(rn.h?rn.c+i:rn.c)]=1; } big=Math.max(big,rn.n);
   if(rn.n>=4){ /* pieza especial donde se hizo el movimiento (o en el medio) */ var pos=null; [swapA,swapB].forEach(function(s){ if(!s||pos)return; var inRun=rn.h?(s[0]===rn.r&&s[1]>=rn.c&&s[1]<rn.c+rn.n):(s[1]===rn.c&&s[0]>=rn.r&&s[0]<rn.r+rn.n); if(inRun)pos=s; });
    if(!pos)pos=rn.h?[rn.r,rn.c+(rn.n>>1)]:[rn.r+(rn.n>>1),rn.c]; var k=pos[0]+','+pos[1], q=B[pos[0]][pos[1]];
    /* 💥 explosión en cruz (dueño 30/11): 4 iguales = cruz chica (2 casillas para cada lado); 5 o más = cruz grande (fila y columna enteras) */
    var pt=null; for(var pi=0;pi<rn.n;pi++){ var pq=rn.h?at(rn.r,rn.c+pi):at(rn.r+pi,rn.c); if(pq&&!pq.wild&&pq.t!=='orb'){ pt=pq.t; break; } }
    if(pt&&PNAME[pt]){ var nn=NUM[Math.min(9,rn.n)]; WPOP.push({en:nn[0]+' '+PNAME[pt][0],es:nn[1]+' '+PNAME[pt][1],x:pos[1],y:pos[0],col:PCOL[pt]||'#fff',life:1.3}); try{ say(nn[0]+' '+PNAME[pt][0]+'!'); }catch(e){} }
    var reach=rn.n>=5?99:2; for(var d1=-reach;d1<=reach;d1++){ if(at(pos[0],pos[1]+d1))set[pos[0]+','+(pos[1]+d1)]=1; if(at(pos[0]+d1,pos[1]))set[(pos[0]+d1)+','+pos[1]]=1; }
    BEAM.push({sp:'row',r:pos[0],c:pos[1],reach:reach,life:0.45}); BEAM.push({sp:'col',r:pos[0],c:pos[1],reach:reach,life:0.45}); shakeT=Math.max(shakeT,rn.n>=5?0.45:0.25);
    try{ tone(rn.n>=5?140:220,.18,'sawtooth',.07,0); tone(rn.n>=5?90:160,.22,'sine',.07,.05); }catch(e){} } });
  var t0=at(runs[0].h?runs[0].r:runs[0].r,runs[0].h?runs[0].c:runs[0].c); var tname=t0?t0.t:'';
  chain++; pwCharge(1+(big>=4?1:0)); Object.keys(set).forEach(function(k){ var p=k.split(','), q=B[+p[0]][+p[1]]; if(q)q.pulse=0.18; });
  try{ var base=520+Math.min(6,chain-1)*110; tone(base,.08,'triangle',.07,0); tone(base*1.25,.08,'triangle',.06,.06); if(big>=4)tone(base*1.5,.12,'sine',.06,.12); }catch(e){}
  if(chain>=4){ try{ burst(chain>=5?90:40); }catch(e){} } if(chain>=5&&!STORMD){ STORMD=true; STORMQ=true; }
  var lbl=big>=4?null:chain>=6?'Incredible!':chain===5?'Fantastic!':chain>=4?'Amazing!':chain===3?'Super!':chain===2?'Great!':null; if(lbl){ COMBO={t:lbl,life:1.1}; if(chain>=3||big>=5)shakeT=Math.max(shakeT,0.35); }
  setTimeout(function(){ LG=big>=5?3:big>=4?2:1; clearSet(set,make);
    if(big<4&&(chain===2||chain===3)){ try{ say(lbl); }catch(e){} }
   setTimeout(function(){ gravity(); setTimeout(function(){ resolve(); },300); },200); },180); }
 function gravity(){ for(var cc=0;cc<N;cc++){ var r=R-1;
   while(r>=0){ if(HOLE[r][cc]||(B[r][cc]&&fixedQ(B[r][cc]))){ r--; continue; } var end=r, start=r; while(start-1>=0&&!HOLE[start-1][cc]&&!(B[start-1][cc]&&fixedQ(B[start-1][cc])))start--;
    var col=[]; for(var y=end;y>=start;y--)if(B[y][cc])col.push({q:B[y][cc],r:y}); var nr=end;
    col.forEach(function(o){ B[nr][cc]=o.q; o.q.y=o.r-nr; nr--; }); var top0=nr-start+1; while(nr>=start){ var p=mk(); p.y=-top0; B[nr][cc]=p; nr--; } r=start-1; } } }
 function planetBlast(r,cc,other){ var t=other?other.t:T6[0], set={}; set[r+','+cc]=1;
  if(other&&(other.t==='orb'||other.t==='special')){ /* 🌈 + especial: combo gigante */ var cnt=0; for(var y0=0;y0<R;y0++)for(var x0=0;x0<N;x0++){ var q0=at(y0,x0); if(q0&&!q0.block&&(other.t==='orb'||Math.random()<0.35)){ set[y0+','+x0]=1; cnt++; } } t='__none'; COMBO={t:'Mega Rainbow!',life:1.4}; FXI.push({n:'fx2/comet',x:cc,y:r,sz:5,life:0.8,max:0.8}); }
  for(var y=0;y<R;y++)for(var x=0;x<N;x++)if(at(y,x)&&at(y,x).t===t){ set[y+','+x]=1; RAY.push({x0:cc,y0:r,x1:x,y1:y,life:0.55,h:(RAY.length*47)%360}); B[y][x].pulse=0.5; }
  try{ say('Rainbow power!'); sWin(); }catch(e){} COMBO={t:'Rainbow!',life:1.2}; shakeT=0.4; chain=1;
  setTimeout(function(){ LG=3; clearSet(set,null); setTimeout(function(){ gravity(); setTimeout(function(){ resolve(); },300); },220); },420); }
 /* jugar un intercambio */
 function trySwap(a,b){ if(busy||over)return; idleT=0; HINT=null; chain=0; var A=at(a[0],a[1]), Bq=at(b[0],b[1]); if(fixedQ(A)||fixedQ(Bq))return; busy=true;
  if((A.t==='special'||Bq.t==='special')&&A.t!=='orb'&&Bq.t!=='orb'){ sw(a[0],a[1],b[0],b[1]); moves--; hud(); pwTick(); anim(a,b,function(){ var set={};
    if(A.t==='special'&&Bq.t==='special'){ /* combo de dos especiales */ var k2=[A.so,Bq.so].sort().join('+'), cs=[];
     if(k2==='bolt+bolt')cs=cellsOf('bolt',b[0],b[1]).concat(cellsOf('bolt',a[0],a[1]));
     else if(k2==='bomb+bomb')cs=cellsOf('lantern',b[0],b[1]);
     else if(k2==='bolt+bomb'){ for(var d=-1;d<=1;d++){ cs=cs.concat(cellsOf('row',b[0]+d,b[1])).concat(cellsOf('col',b[0],b[1]+d)); } }
     else cs=cellsOf('tornado',b[0],b[1]).concat(cellsOf(A.so==='stars'?Bq.so:A.so,b[0],b[1]));
     A.fired=Bq.fired=1; COMBO={t:'Super Combo!',life:1.3}; FXI.push({n:'fx2/bigboom',x:b[1],y:b[0],sz:4.5,life:0.7,max:0.7}); FXI.push({n:'fx2/star4',x:b[1],y:b[0],sz:4,life:0.6,max:0.6}); shakeT=0.6;
     try{ say('Super combo!'); }catch(e){} cs.forEach(function(x){ set[x[0]+','+x[1]]=1; }); set[a[0]+','+a[1]]=1; set[b[0]+','+b[1]]=1; }
    else { var sp=A.t==='special'?b:a; set[sp[0]+','+sp[1]]=1; }
    LG=2; clearSet(set,null); setTimeout(function(){ gravity(); setTimeout(function(){ resolve(); },300); },240); }); return; }
  if(A.t==='orb'||Bq.t==='orb'){ sw(a[0],a[1],b[0],b[1]); moves--; hud(); pwTick(); var pr=A.t==='orb'?b:a; var other=A.t==='orb'?Bq:A; anim(a,b,function(){ planetBlast(pr[0],pr[1],other); }); return; }
  sw(a[0],a[1],b[0],b[1]); if(findRuns().length){ moves--; hud(); pwTick(); anim(a,b,function(){ resolve(b,a); }); }
  else { anim(a,b,function(){ sw(a[0],a[1],b[0],b[1]); anim(a,b,function(){ busy=false; }); }); try{ tone(220,.08,'sine',.06,0); }catch(e){} } }
 var SWP=null; function anim(a,b,cb){ SWP={a:a,b:b,t:0,cb:cb}; }
 function shuffle(auto){ var pos=[], all=[]; for(var r=0;r<R;r++)for(var cc=0;cc<N;cc++){ var q=at(r,cc); if(!fixedQ(q)){ pos.push([r,cc]); all.push(q); } } var tries=0;
  do{ all.sort(function(){ return Math.random()-0.5; }); for(var i=0;i<all.length;i++)B[pos[i][0]][pos[i][1]]=all[i]; tries++; }while((findRuns().length||!anyMove())&&tries<60);
  if(tries>=60)fill(); bubble(auto?'No moves… shuffle! 🔀':'Shuffle! 🔀'); }
 /* ⚡ BOTONERA DE PODERES: 3 lugares; cada combinación carga la barrita y al llenarse aparece un poder al azar. Tocás el poder y después una pieza. */
 var PW=[POWK[(Math.random()*POWK.length)|0],null,null], PSEL=-1, CHG=0, CHG_MAX=6;
 function pwHud(){ var bs=document.querySelectorAll('#lpPw button'); [].forEach.call(bs,function(b,i){ var k=PW[i]; b.className=(k?'has':'')+(PSEL===i?' sel':''); b.innerHTML=k?'<img src="'+IMG+'fx/pw_'+k+'.webp" alt="">':''; });
  var ch=document.getElementById('lpChg'); if(ch)ch.style.width=Math.min(100,CHG/CHG_MAX*100)+'%'; }
 /* ⚡ dueño 1/12: los poderes rotan: cada 3 jugadas se llena un lugar vacío y el que no se usó en 6 jugadas se cambia por otro distinto */
 var PWAGE=[0,0,0], PWT=0;
 function pwTick(){ PWT++; for(var i=0;i<3;i++)if(PW[i])PWAGE[i]++;
  if(PWT%3===0){ var e=PW.indexOf(null); if(e>=0){ PW[e]=pwPick(); PWAGE[e]=0; pwNew(e); } }
  for(var j=0;j<3;j++){ if(PW[j]&&PWAGE[j]>=6){ PW[j]=pwPick(); PWAGE[j]=0; pwNew(j); break; } } pwHud(); }
 function pwPick(){ var opts=POWK.filter(function(k){ return PW.indexOf(k)<0; }); return opts[(Math.random()*opts.length)|0]; }
 function pwNew(i){ setTimeout(function(){ var b=document.querySelectorAll('#lpPw button')[i]; if(b){ b.classList.remove('nw'); void b.offsetWidth; b.classList.add('nw'); } },30); try{ tone(1200,.08,'sine',.06,0); tone(1600,.1,'sine',.06,.08); }catch(_){} bubble('New power: <b>'+POW[PW[i]][0].replace('!','')+'</b> ⚡'); }
 function pwCharge(n){ CHG+=n; while(CHG>=CHG_MAX){ CHG-=CHG_MAX; var e=PW.indexOf(null); if(e<0){ CHG=CHG_MAX-0.01; break; } var k=pwPick(); PW[e]=k; PWAGE[e]=0; try{ tone(1200,.08,'sine',.06,0); tone(1600,.1,'sine',.06,.08); }catch(_){} bubble('New power: <b>'+POW[k][0].replace('!','')+'</b> ⚡'); } pwHud(); }
 [].forEach.call(document.querySelectorAll('#lpPw button'),function(b){ b.onclick=function(){ var i=+b.dataset.i; if(!PW[i]||busy||over)return; PSEL=i; usePower(bestCell(PW[i])); }; });
 /* ⚡ dueño 1/12: al tocar el botón el poder se usa ENSEGUIDA, en el mejor lugar del tablero (el que más piezas rompe; en las pantallas de tarjetas, debajo de la tarjeta) */
 /* 💡 dueño 1/12: si hay dos piezas especiales una al lado de la otra, a los 5 segundos se marcan para combinarlas */
 function spPair(){ for(var r=0;r<R;r++)for(var cc=0;cc<N;cc++){ var A=at(r,cc); if(!A||A.t!=='special'||fixedQ(A))continue; var nb=[[r,cc+1],[r+1,cc]];
   for(var i=0;i<2;i++){ var q=at(nb[i][0],nb[i][1]); if(q&&q.t==='special'&&!fixedQ(q))return [[r,cc],nb[i]]; } } return null; }
 function bestCell(k){ var best=null, bs=-1;
  for(var r=0;r<R;r++)for(var cc=0;cc<N;cc++){ if(HOLE[r][cc]||!B[r][cc]||B[r][cc].card)continue; var sc=0;
   cellsOf(k,r,cc).forEach(function(x){ var q=B[x[0]]&&B[x[0]][x[1]]; if(!q||q.card)return; sc+=1+(q.lock>0?1.5:0)+(q.block&&q.block<99?1.5:0); if(CARDM&&CARDS.some(function(cd){ return (x[1]===cd.c||x[1]===cd.c+1)&&x[0]>cd.r+1; }))sc+=2; });
   sc+=Math.random()*0.5; if(sc>bs){ bs=sc; best=[r,cc]; } }
  return best||[(R/2)|0,(N/2)|0]; }
 function usePower(p){ var k=PW[PSEL]; PW[PSEL]=null; PSEL=-1; busy=true; idleT=0; HINT=null; var set={};
  cellsOf(k,p[0],p[1]).forEach(function(x){ set[x[0]+','+x[1]]=1; }); FXI.push({n:FXN[k],x:p[1],y:p[0],sz:k==='lantern'||k==='bomb'||k==='meteor'?3.4:3,life:0.7,max:0.7});
  if(k==='bolt'||k==='cross'||k==='row'){ BEAM.push({sp:'row',r:p[0],c:p[1],life:0.5}); } if(k==='bolt'||k==='cross'||k==='col'||k==='meteor'){ BEAM.push({sp:'col',r:p[0],c:p[1],life:0.5}); } if(k==='freeze'){ BEAM.push({sp:'row',r:p[0],c:p[1],life:0.5}); BEAM.push({sp:'row',r:p[0]+1,c:p[1],life:0.5}); }
  if(k==='wand'||k==='rainbow'||k==='tornado')Object.keys(set).forEach(function(kk){ var q2=kk.split(','); RAY.push({x0:p[1],y0:p[0],x1:+q2[1],y1:+q2[0],life:0.55,h:(Math.random()*360)|0}); });
  COMBO={t:POW[k][0],life:1.1}; shakeT=0.45; try{ say(POW[k][0]); tone(200,.2,'sawtooth',.07,0); }catch(_){} pwHud(); LG=2;
  setTimeout(function(){ clearSet(set,null); setTimeout(function(){ gravity(); setTimeout(function(){ resolve(); },300); },220); },300); }
 /* 🎡 rueda: cada 3 jugadas gira el anillo de 8 piezas alrededor del centro */
 var lastSpin=moves;
 function wheelTurn(){ if(!WHEEL||lastSpin-moves<3)return false; lastSpin=moves; var r0=WHEEL.r, c0=WHEEL.c, ring=[[r0-1,c0-1],[r0-1,c0],[r0-1,c0+1],[r0,c0+1],[r0+1,c0+1],[r0+1,c0],[r0+1,c0-1],[r0,c0-1]];
  var vals=ring.map(function(x){ return B[x[0]][x[1]]; }); ring.forEach(function(x,i){ B[x[0]][x[1]]=vals[(i+7)%8]; }); WHEEL.spin=0.6; try{ tone(500,.15,'triangle',.06,0); tone(700,.15,'triangle',.06,.1); }catch(_){} return true; }
 /* toques: deslizar o tocar dos vecinas */
 var sel=null, down=null;
 function cellAt(ev){ var r=cv.getBoundingClientRect(), x=(ev.clientX-r.left-BX)/CW, y=(ev.clientY-r.top-BY)/CH; if(x<0||y<0||x>=N||y>=R||HOLE[y|0][x|0])return null; return [y|0,x|0]; }
 cv.addEventListener('pointerdown',function(e){ idleT=0; HINT=null; var p=cellAt(e); if(!p||busy||over||CARD)return; e.preventDefault();
  if(PSEL>=0&&PW[PSEL]){ usePower(p); return; }
  down={p:p,x:e.clientX,y:e.clientY}; });
 cv.addEventListener('pointermove',function(e){ if(!down)return; var dx=e.clientX-down.x, dy=e.clientY-down.y; if(Math.abs(dx)+Math.abs(dy)<CW*0.35)return;
  var d=Math.abs(dx)>Math.abs(dy)?[0,dx>0?1:-1]:[dy>0?1:-1,0], p=down.p; down=null; sel=null; trySwap(p,[p[0]+d[0],p[1]+d[1]]); });
 cv.addEventListener('pointerup',function(e){ if(!down)return; var p=down.p; down=null;
  if(sel&&Math.abs(sel[0]-p[0])+Math.abs(sel[1]-p[1])===1){ var s=sel; sel=null; trySwap(s,p); } else { sel=(sel&&sel[0]===p[0]&&sel[1]===p[1])?null:p; try{ tone(600,.03,'sine',.05,0); }catch(_){} } });
 /* fin */
 function end(okWin){ GAME.stop(); var G=st(); if(!G.fail)G.fail={};
  if(okWin){ if(!DAILY)G.lv=Math.max(G.lv,level+1); G.streak=(G.streak||0)+1; delete G.fail[level]; if(DAILY)G.daily=dkey2(); } else { G.streak=0; G.fail[level]=(G.fail[level]||0)+1; }
  G.best=Math.max(G.best||0,pts); save(); var b=document.getElementById('rewBody');
  var prog=CARDM?cardsOut:done.length, missing=Math.max(0,need-prog), almost=!okWin?'<div class="lpc-almost"><b>¡Casi! Te '+(missing===1?'faltaba':'faltaban')+' '+missing+' '+(CARDM?(missing===1?'tarjeta':'tarjetas'):(missing===1?'palabra':'palabras'))+'</b><div class="lpc-bar"><i style="width:'+Math.round(prog/Math.max(1,need)*100)+'%"></i></div>'+((G.fail[level]||0)>=2?'<small>💪 La próxima te ayudo: empezás con 2 poderes extra'+(CARDM?' y más movimientos':'')+'</small>':'<small>¡Estuviste muy cerca! Probá otra vez</small>')+'</div>':'';
  var picks=okWin?(DAILY?2:1):0, bigChest=okWin&&!DAILY&&level%5===0;
  var chestHTML=okWin?'<div class="lpc-ch"><b>'+(DAILY?'⭐ Premio doble: elegí 2 cofres':'🎁 Elegí un cofre')+'</b><div class="lpc-row">'+[0,1,2].map(function(i){ return '<button class="lpc-c" data-i="'+i+'"><img src="'+IMG+'chest.webp" alt=""></button>'; }).join('')+'</div></div>':'';
  b.innerHTML='<div class="chest"><img src="'+IMG+(okWin?'star':'moon')+'.webp" alt="" style="width:110px"></div><h2>'+(okWin?'¡Nivel '+level+' superado!':'¡Casi!')+'</h2><p>'+(okWin?(CARDM?'Bajaste todas las tarjetas al portal.':'Armaste todas las palabras.')+' ¡Se abrió el nivel '+(level+1)+'!':'Te quedaste sin movimientos. ¡Probá otra vez!')+'</p><div class="rewpill">Puntos: '+pts+'</div>'+(okWin&&G.streak>=2?'<div class="rewpill">🔥 '+G.streak+' niveles seguidos'+(G.streak>=3?' · ¡empezás el próximo con un poder extra!':'')+'</div>':'')+almost+chestHTML+(bigChest?'<div class="rewpill">🏆 ¡Llegaste a un cofre grande del camino! +2 poderes para el próximo nivel</div>':'')
   +(done.length?'<div class="bk-words gd-words"><small>Words you made</small>'+done.map(function(w2){ var a=art(w2.en); return '<button onclick="say(\''+w2.en+'\')">'+(a?'<b><img src="'+a+'" alt=""></b>':'')+'<span>'+w2.en+'</span><i>'+w2.es+'</i></button>'; }).join('')+'</div>':'')
   +'<div class="rewpill">🔮 Te quedan '+(S.crys||0)+'</div><button class="btn teal" onclick="startLP()">'+(okWin?'Siguiente nivel':'Reintentar')+'</button><div style="height:8px"></div><button class="btn ghost" onclick="openArcade()">Volver a la Sala de Juegos</button>';
  show('s-reward'); if(okWin){ try{ sWin(); burst(160); }catch(e){} } if(bigChest){ G.boost=(G.boost||0)+2; save(); }
  var left=picks; [].forEach.call(b.querySelectorAll('.lpc-c'),function(bt){ bt.onclick=function(){ if(left<=0||bt.classList.contains('open'))return; left--; bt.classList.add('open');
   var r=Math.random(), prize; if(r<0.06){ prize='🎉 ¡PREMIO MAYOR! Un sobre de figuritas'; try{ if(window.albGift)albGift(); }catch(e){} try{ burst(150); }catch(e){} } else if(r<0.3){ prize='⚡⚡ 2 poderes'; G.boost=(G.boost||0)+2; } else if(r<0.55){ prize='💎 '+(5+((Math.random()*6)|0))+' puntos de estrella'; G.best=(G.best||0); try{ S.stars=(S.stars||0)+1; }catch(e){} prize='⭐ +1 estrella'; } else { prize='⚡ 1 poder'; G.boost=(G.boost||0)+1; }
   save(); bt.innerHTML='<span class="lpc-pr">'+prize+'</span>'; try{ sGood(); tone(1200,.1,'triangle',.1,0); tone(1600,.12,'triangle',.1,.08); }catch(e){}
   if(left<=0)[].forEach.call(b.querySelectorAll('.lpc-c:not(.open)'),function(o){ o.classList.add('dim'); }); }; }); }
 /* dibujo */
 function rr(x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
 var last=performance.now();
 /* 🖼️ fondo + marco + casillas se dibujan UNA vez (dueño 1/12: tablero azul marino, casillas separadas con borde celeste,
    marco dorado con gemas violetas en las esquinas, fondo desenfocado y más apagado para que las piezas sean lo que más resalta) */
 var BOARDC=null, BOARDOK=false;
 function buildBoard(){ var bg=im(BGN), ok=bg.complete&&bg.naturalWidth; if(BOARDC&&(BOARDOK||!ok))return; BOARDOK=!!ok;
  BOARDC=document.createElement('canvas'); BOARDC.width=W*DPR; BOARDC.height=H*DPR; var o=BOARDC.getContext('2d'); o.setTransform(DPR,0,0,DPR,0,0);
  o.fillStyle='#22265E'; o.fillRect(0,0,W,H);
  if(ok){ var bs=Math.max(W/bg.naturalWidth,H/bg.naturalHeight)*1.06; try{ o.filter='blur(5px) saturate(0.7) brightness(0.85)'; }catch(e){} o.drawImage(bg,W/2-bg.naturalWidth*bs/2,H/2-bg.naturalHeight*bs/2,bg.naturalWidth*bs,bg.naturalHeight*bs); try{ o.filter='none'; }catch(e){} }
  o.fillStyle='rgba(18,22,70,.38)'; o.fillRect(0,0,W,H);
  function rr2(x,y,w,h,r){ o.beginPath(); o.moveTo(x+r,y); o.arcTo(x+w,y,x+w,y+h,r); o.arcTo(x+w,y+h,x,y+h,r); o.arcTo(x,y+h,x,y,r); o.arcTo(x,y,x+w,y,r); o.closePath(); }
  var fx=BX-11, fy=BY-11, fw=CW*N+22, fh=CH*R+22;
  o.save(); o.shadowColor='rgba(0,0,0,.5)'; o.shadowBlur=20; o.shadowOffsetY=6; var gf=o.createLinearGradient(0,fy,0,fy+fh); gf.addColorStop(0,'#FFE7A0'); gf.addColorStop(0.45,'#E9AE3E'); gf.addColorStop(1,'#B5741C'); o.fillStyle=gf; rr2(fx,fy,fw,fh,22); o.fill(); o.restore();
  o.strokeStyle='rgba(255,246,200,.7)'; o.lineWidth=1.5; rr2(fx+2,fy+2,fw-4,fh-4,20); o.stroke();
  o.fillStyle='#14294F'; rr2(BX-5,BY-5,CW*N+10,CH*R+10,15); o.fill(); o.strokeStyle='rgba(0,0,0,.35)'; o.lineWidth=2; o.stroke();
  [[fx+9,fy+9],[fx+fw-9,fy+9],[fx+9,fy+fh-9],[fx+fw-9,fy+fh-9]].forEach(function(p){ var g=Math.max(9,Math.min(16,CW*0.22)); o.save(); o.translate(p[0],p[1]); o.rotate(Math.PI/4);
   o.fillStyle='#E9AE3E'; o.fillRect(-g*0.8,-g*0.8,g*1.6,g*1.6); var gg=o.createLinearGradient(-g/2,-g/2,g/2,g/2); gg.addColorStop(0,'#E7B8FF'); gg.addColorStop(0.5,'#A257F0'); gg.addColorStop(1,'#5A1FA8'); o.fillStyle=gg; o.fillRect(-g/2,-g/2,g,g);
   o.fillStyle='rgba(255,255,255,.6)'; o.fillRect(-g/2+2,-g/2+2,g*0.35,g*0.35); o.restore(); });
  var gap=Math.max(2,CW*0.045), tr=CW*0.17;
  for(var r=0;r<R;r++)for(var cc=0;cc<N;cc++){ if(HOLE[r][cc])continue; var x=BX+cc*CW+gap/2, y=BY+r*CH+gap/2, w=CW-gap, h=CH-gap;
   var tg=o.createLinearGradient(0,y,0,y+h); tg.addColorStop(0,'#335A99'); tg.addColorStop(1,'#213F75'); o.fillStyle=tg; rr2(x,y,w,h,tr); o.fill();
   o.strokeStyle='rgba(150,200,255,.45)'; o.lineWidth=1.2; o.stroke();
   o.fillStyle='rgba(255,255,255,.07)'; rr2(x+2,y+2,w-4,h*0.42,tr*0.8); o.fill(); } }
 function draw(t,dt){ c.clearRect(0,0,W,H); buildBoard(); c.drawImage(BOARDC,0,0,W,H);
  c.save(); if(shakeT>0){ shakeT-=dt; var sk=shakeT*14; c.translate((Math.random()-.5)*sk,(Math.random()-.5)*sk); }
  if(WHEEL){ var wi0=im('wheel'); if(WHEEL.spin>0)WHEEL.spin-=dt; WHEEL.ang+=dt*(WHEEL.spin>0?6:0.4); if(wi0.complete&&wi0.naturalWidth){ c.save(); c.globalAlpha=0.55; c.translate(BX+(WHEEL.c+0.5)*CW,BY+(WHEEL.r+0.5)*CH); c.rotate(WHEEL.ang); c.drawImage(wi0,-CW*1.75,-CH*1.75,CW*3.5,CH*3.5); c.restore(); } }
  var need=word&&li<word.en.length?word.en[li].toUpperCase():'';
  c.save(); c.beginPath(); c.rect(BX,BY,CW*N,CH*R); c.clip();
  for(var r2=0;r2<R;r2++)for(var c2=0;c2<N;c2++){ var q=B[r2][c2]; if(!q)continue; if(q.y<0){ q.vy=(q.vy||0)+dt*45; q.y=Math.min(0,q.y+q.vy*dt); if(q.y===0){ q.vy=0; q.land=0.28; } } else q.y=0; if(q.land>0)q.land-=dt; if(q.pulse>0)q.pulse-=dt;
   var fr=r2, fc=c2; if(SWP){ var k=Math.min(1,SWP.t/0.16); var st0=(SWP.a[0]===r2&&SWP.a[1]===c2)?SWP.b:(SWP.b[0]===r2&&SWP.b[1]===c2)?SWP.a:null; if(st0){ fr=st0[0]+(r2-st0[0])*k; fc=st0[1]+(c2-st0[1])*k; } }
   var cx=BX+(fc+0.5)*CW, cy=BY+(fr+0.5+q.y)*CH;
   if(q.card)continue;
   var img=im(q.t==='special'?'sp_'+q.so:q.t), s=CW*(q.t==='orb'||q.t==='special'?1.0:q.block?0.96:0.94), tc=false; if(!q.block&&!q.wild&&q.t!=='special'&&q.t!=='orb'){ s=CW*0.84; c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(cx,cy+CH*0.34,CW*0.3,CH*0.07,0,0,7); c.fill(); }
   if(tc){ var tx0=cx-CW*0.46, ty0=cy-CH*0.46, tws=CW*0.92, tg=c.createLinearGradient(0,ty0,0,ty0+tws); tg.addColorStop(0,tc[1]); tg.addColorStop(1,tc[2]); c.fillStyle=tg; rr(tx0,ty0,tws,tws,CW*0.2); c.fill();
    c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=Math.max(2,CW*0.05); rr(tx0+CW*0.04,ty0+CW*0.04,tws-CW*0.08,tws-CW*0.08,CW*0.16); c.stroke(); s=CW*0.8; }
   if(q.t==='special'){ c.save(); c.shadowColor='#FFF6B0'; c.shadowBlur=12+8*Math.sin(t/110); var ps=1+0.06*Math.sin(t/150); s*=ps; }
   if(q.sp){ c.save(); c.shadowColor='#FFF6B0'; c.shadowBlur=14+6*Math.sin(t/120); }
   if(sel&&sel[0]===r2&&sel[1]===c2){ c.save(); c.strokeStyle='#fff'; c.lineWidth=3; rr(BX+c2*CW+3,BY+r2*CH+3,CW-6,CH-6,CW*0.18); c.stroke(); c.restore(); s*=1.06; }
   var sx=1, sy=1; if(q.land>0){ var lk=Math.sin((1-q.land/0.28)*Math.PI*2)*q.land/0.28; sx=1+0.16*lk; sy=1-0.16*lk; } if(q.pulse>0){ var pk=1+0.22*Math.sin((0.18-q.pulse)/0.18*Math.PI); sx*=pk; sy*=pk; c.save(); c.shadowColor=PCOL[q.t]||'#fff'; c.shadowBlur=18; }
   if(q.sp){ c.save(); c.shadowBlur=0; var pc=PCOL[q.t]||'#fff', pr2=CW*(0.5+0.04*Math.sin(t/140)); var rg=c.createRadialGradient(cx,cy,CW*0.1,cx,cy,pr2); rg.addColorStop(0,'rgba(255,255,255,.95)'); rg.addColorStop(0.45,pc); rg.addColorStop(1,'rgba(255,255,255,0)'); c.globalAlpha=0.8; c.fillStyle=rg; c.beginPath(); c.arc(cx,cy,pr2,0,7); c.fill(); c.globalAlpha=1;
    c.translate(cx,cy); c.rotate(t/500); c.fillStyle='#FFFFFF'; for(var sk=0;sk<6;sk++){ var sa=sk/6*Math.PI*2, sr=CW*0.44; c.beginPath(); c.arc(Math.cos(sa)*sr,Math.sin(sa)*sr,2.2+1.2*Math.sin(t/120+sk),0,7); c.fill(); } c.restore(); sx*=1.08+0.05*Math.sin(t/160); sy*=1.08+0.05*Math.sin(t/160); }
   if(q.wild&&im('sp_rainbow').complete&&im('sp_rainbow').naturalWidth){ var wi=im('sp_rainbow'), wsz=s*(1.02+0.06*Math.sin(t/180)); c.save(); c.globalAlpha=0.7+0.3*Math.abs(Math.sin(t/220)); c.shadowColor='#FFFFFF'; c.shadowBlur=14; c.drawImage(wi,cx-wsz/2,cy-wsz/2,wsz,wsz); c.restore(); }
   else if(q.wild){ var wr=s*0.43*sx, blink=0.55+0.45*Math.abs(Math.sin(t/220)); c.save(); c.translate(cx,cy); c.rotate(t/700);
    c.globalAlpha=0.5*blink; var hg=c.createRadialGradient(0,0,wr*0.4,0,0,wr*1.45); hg.addColorStop(0,'rgba(255,255,255,.9)'); hg.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=hg; c.beginPath(); c.arc(0,0,wr*1.45,0,7); c.fill(); c.globalAlpha=1;
    var cg; try{ cg=c.createConicGradient(0,0,0); ['#FF4B6E','#FFB020','#FFE45C','#4FD06B','#3FA9F5','#B36BFF','#FF4B6E'].forEach(function(col,ii){ cg.addColorStop(ii/6,col); }); }catch(e){ cg=c.createLinearGradient(-wr,0,wr,0); ['#FF4B6E','#FFB020','#FFE45C','#4FD06B','#3FA9F5','#B36BFF'].forEach(function(col,ii){ cg.addColorStop(ii/5,col); }); }
    c.fillStyle=cg; c.beginPath(); c.arc(0,0,wr,0,7); c.fill(); c.lineWidth=3; c.strokeStyle='rgba(255,255,255,'+blink+')'; c.stroke();
    c.rotate(-t/700); c.fillStyle='rgba(255,255,255,'+(0.75+0.25*blink)+')'; c.beginPath(); for(var k5=0;k5<10;k5++){ var a5=-Math.PI/2+k5/10*Math.PI*2, r5=k5%2?wr*0.28:wr*0.62; c.lineTo(Math.cos(a5)*r5,Math.sin(a5)*r5); } c.closePath(); c.fill(); c.restore(); }
   else if(img.complete&&img.naturalWidth){ var ih=s*img.naturalHeight/img.naturalWidth; if(q.dmg)c.globalAlpha=0.6; c.drawImage(img,cx-s*sx/2,cy-ih*sy/2+(ih*(1-sy))*0.5,s*sx,ih*sy); c.globalAlpha=1; }
   else { /* si la imagen todavía no cargó, igual se ve la pieza (el tablero nunca queda vacío) */ c.fillStyle=PCOL[q.t]||'#fff'; c.beginPath(); c.arc(cx,cy,s*0.38,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=3; c.stroke(); }
   if(q.pulse>0)c.restore();
   if(q.t==='special')c.restore();
   if(q.lock>0){ var li2=im(q.lk==='chain'?'ob_chain':q.lk==='vines'?'ob_vines':q.lk==='bubble'?'w/bubble':q.lock>=2?'ob_ice':'ob_ice2'); if(li2.complete&&li2.naturalWidth){ c.save(); c.globalAlpha=q.lk==='chain'?0.95:q.lk==='vines'?(q.lock>=2?0.95:0.6):q.lk==='bubble'?0.8:0.72; c.drawImage(li2,cx-CW*0.5,cy-CH*0.5,CW,CH); c.restore(); } }
   if(q.sp){ c.restore(); /* sin flechas (dueño 30/11): destellos que titilan sobre la pieza */ for(var tw2=0;tw2<3;tw2++){ var ph=(t/600+tw2*0.33)%1, tx=cx+Math.cos(tw2*2.1+1)*CW*0.28, ty=cy+Math.sin(tw2*2.1+1)*CH*0.28, ts=CW*0.13*Math.sin(ph*Math.PI); if(ts<=0)continue; c.save(); c.translate(tx,ty); c.rotate(t/400); c.fillStyle='#FFFFFF'; c.shadowColor='#FFFFFF'; c.shadowBlur=8; c.beginPath(); for(var k3=0;k3<8;k3++){ var a3=k3/8*Math.PI*2, r4=k3%2?ts*0.3:ts; c.lineTo(Math.cos(a3)*r4,Math.sin(a3)*r4); } c.closePath(); c.fill(); c.restore(); } }
 }
  /* 🃏 tarjetas: marco dorado con el dibujo y la palabra */
  CARDS.forEach(function(cd){ if(cd.y<0)cd.y=Math.min(0,cd.y+dt*5); var fr0=im('fx/card'), x0=BX+cd.c*CW, y0=BY+(cd.r+cd.y)*CH, sz=CW*2, bob=Math.sin(t/300)*1.5;
   c.save(); c.shadowColor='#FFE45C'; c.shadowBlur=14+6*Math.sin(t/200); if(fr0.complete&&fr0.naturalWidth)c.drawImage(fr0,x0,y0+bob,sz,sz); c.restore();
   var a=art(cd.w.en); if(a){ var pi=im('../../'+a.replace(/\.webp$/,'')); if(pi.complete&&pi.naturalWidth)c.drawImage(pi,x0+sz*0.24,y0+sz*0.14+bob,sz*0.52,sz*0.5); }
   c.font='900 '+Math.round(sz*0.17)+'px "EQ Baloo",sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle='#4A1E72'; c.fillText(cd.w.en,x0+sz/2,y0+sz*0.76+bob); });
  c.restore();
  /* 👣 contador de jugadas (dueño 1/12): en 9×9 grande entre la palabra y el tablero; en las otras, chiquito abajo a la derecha (al lado de los poderes). Con 5 o menos se pone rojo y late */
  if(CARDM)(function(){ /* contador grande y centrado: botas = jugadas · tarjeta = palabras que faltan */
   var low=moves<=5, mi=im('fx/moves'), ci=im('fx/card'), h0=54, gap=14, f='900 30px "EQ Baloo",sans-serif'; c.save(); c.font=f; var t1=''+moves, t2=(NEEDC-cardsOut)+'', w1=c.measureText(t1).width+h0+34, w2=c.measureText(t2).width+h0+30, tot=w1+gap+w2, x1=W/2-tot/2+28, yy=36;
   function pill(x,w,col1,col2,bor){ var g2=c.createLinearGradient(0,yy-h0/2,0,yy+h0/2); g2.addColorStop(0,col1); g2.addColorStop(1,col2); c.shadowColor='rgba(0,0,0,.35)'; c.shadowBlur=8; c.fillStyle=g2; rr(x,yy-h0/2,w,h0,h0/2); c.fill(); c.shadowBlur=0; c.lineWidth=4; c.strokeStyle=bor; c.stroke(); }
   var pr=low?1+0.07*Math.sin(t/110):1; c.save(); c.translate(x1+w1/2,yy); c.scale(pr,pr); c.translate(-(x1+w1/2),-yy);
   pill(x1,w1,low?'#FF8A9A':'#8A5CFF',low?'#E0304A':'#5A2AC8','#F5C53A'); if(mi.complete&&mi.naturalWidth)c.drawImage(mi,x1+6,yy-h0/2-4,h0+6,(h0+6)*mi.naturalHeight/mi.naturalWidth);
   c.fillStyle='#fff'; c.textAlign='left'; c.textBaseline='middle'; c.lineWidth=5; c.strokeStyle='rgba(60,20,120,.6)'; c.strokeText(t1,x1+h0+16,yy+2); c.fillText(t1,x1+h0+16,yy+2); c.restore();
   var x2=x1+w1+gap; pill(x2,w2,'#FFF6DC','#FFDF8A','#E9AE3E'); if(ci.complete&&ci.naturalWidth){ c.save(); c.translate(x2+h0/2+4,yy); c.rotate(-0.12); c.drawImage(ci,-h0*0.42,-h0*0.42,h0*0.84,h0*0.84); c.restore(); }
   c.fillStyle='#4A1E72'; c.textAlign='left'; c.textBaseline='middle'; c.fillText(t2,x2+h0+12,yy+2); c.restore(); })();
  if(false)(function(){ var low=moves<=5, big=true, pr=1, fs=24, mi=im('fx/moves'), hasI=mi.complete&&mi.naturalWidth, txt='', w0, x0, y0, h0=42;
   c.save(); c.font='900 '+fs+'px "EQ Baloo",sans-serif'; w0=c.measureText(txt).width+(hasI?h0+44:48); if(big){ x0=W/2+20; y0=32; } else { x0=W-w0/2-12; y0=Math.min(H-112,BY+CH*R+30); }
   c.translate(x0,y0); c.scale(pr,pr); c.shadowColor='rgba(0,0,0,.35)'; c.shadowBlur=8; c.fillStyle=low?'#FF5A6E':'#FFFFFF'; rr(-w0/2,-h0/2,w0,h0,h0/2); c.fill(); c.shadowBlur=0;
   c.lineWidth=3; c.strokeStyle=low?'#B8202F':'#9F7BE0'; c.stroke(); c.fillStyle=low?'#FFFFFF':'#4A1E72'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,hasI?h0/2+6:0,1); if(hasI)c.drawImage(mi,-w0/2+10,-h0/2+1,h0-2,(h0-2)*mi.naturalHeight/mi.naturalWidth); c.restore(); })();
  if(CARDM){ var po=im('fx/portal'); if(po.complete&&po.naturalWidth){ var pw2=Math.min(W*0.55,CW*6), ph2=pw2*po.naturalHeight/po.naturalWidth; c.save(); c.globalAlpha=0.9+0.1*Math.sin(t/250); c.drawImage(po,W/2-pw2/2,BY+CH*R+4,pw2,ph2); c.restore(); } }
  /* haz de la pieza rayo */
  BEAM=BEAM.filter(function(b){ b.life-=dt; var k=b.life/0.4; c.save(); c.globalAlpha=Math.max(0,k); var g; if(b.sp==='row'){ var yy=BY+(b.r+0.5)*CH; g=c.createLinearGradient(0,yy-CH*0.4,0,yy+CH*0.4); g.addColorStop(0,'rgba(255,255,255,0)'); g.addColorStop(0.5,'rgba(255,250,200,1)'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; var x0b=b.reach&&b.reach<50?Math.max(0,b.c-b.reach):0, x1b=b.reach&&b.reach<50?Math.min(N,b.c+b.reach+1):N; c.fillRect(BX+x0b*CW,yy-CH*0.4*k-4,(x1b-x0b)*CW,(CH*0.8*k)+8); }
   else { var xx=BX+(b.c+0.5)*CW; g=c.createLinearGradient(xx-CW*0.4,0,xx+CW*0.4,0); g.addColorStop(0,'rgba(255,255,255,0)'); g.addColorStop(0.5,'rgba(255,250,200,1)'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; var y0b=b.reach&&b.reach<50?Math.max(0,b.r-b.reach):0, y1b=b.reach&&b.reach<50?Math.min(R,b.r+b.reach+1):R; c.fillRect(xx-CW*0.4*k-4,BY+y0b*CH,(CW*0.8*k)+8,(y1b-y0b)*CH); } c.restore(); return b.life>0; });
  /* rayos de la esfera arcoíris */
  RAY=RAY.filter(function(rv){ rv.life-=dt; var k=Math.min(1,(0.55-rv.life)/0.2); c.save(); c.globalAlpha=Math.min(1,rv.life/0.25); c.strokeStyle='hsl('+((rv.h+t/3)%360)+',95%,62%)'; c.lineWidth=5; c.shadowColor=c.strokeStyle; c.shadowBlur=12; c.lineCap='round';
   var ax=BX+(rv.x0+0.5)*CW, ay=BY+(rv.y0+0.5)*CH, bx=BX+(rv.x1+0.5)*CW, by2=BY+(rv.y1+0.5)*CH; c.beginPath(); c.moveTo(ax,ay); c.lineTo(ax+(bx-ax)*k,ay+(by2-ay)*k); c.stroke(); c.restore(); return rv.life>0; });
  /* chispas de colores */
  PT=PT.filter(function(p2){ p2.life-=dt; p2.x+=p2.vx*dt; p2.y+=p2.vy*dt; p2.vy+=9*dt; var px=BX+p2.x*CW, py=BY+p2.y*CH, rs=CW*p2.s; c.globalAlpha=Math.max(0,Math.min(1,p2.life*2.5)); c.fillStyle=p2.c;
   if(p2.star){ c.save(); c.translate(px,py); c.rotate(p2.life*8); c.beginPath(); for(var i2=0;i2<8;i2++){ var a2=i2/8*Math.PI*2, r3=i2%2?rs*0.45:rs*1.3; c.lineTo(Math.cos(a2)*r3,Math.sin(a2)*r3); } c.closePath(); c.fill(); c.restore(); }
   else { c.beginPath(); c.arc(px,py,rs,0,7); c.fill(); } c.globalAlpha=1; return p2.life>0; });
  FXI=FXI.filter(function(f){ f.life-=dt; var k=1-f.life/f.max, img=im(f.n); if(img.complete&&img.naturalWidth){ var sz=CW*f.sz*(0.6+0.5*k), ih=sz*img.naturalHeight/img.naturalWidth; c.save(); c.globalAlpha=Math.max(0,Math.min(1,f.life/f.max*1.6)); c.globalCompositeOperation='lighter'; c.drawImage(img,BX+(f.x+0.5)*CW-sz/2,BY+(f.y+0.5)*CH-ih/2,sz,ih); c.restore(); } return f.life>0; });
  FX=FX.filter(function(f){ f.life-=dt; var k=1-f.life/0.35, s=CW*(0.8+k*0.6), img=im(f.t); c.globalAlpha=Math.max(0,f.life/0.35); if(img.complete&&img.naturalWidth)c.drawImage(img,BX+(f.x+0.5)*CW-s/2,BY+(f.y+0.5)*CH-s/2,s,s);
   c.fillStyle='rgba(255,255,255,'+(0.7*f.life/0.35)+')'; c.beginPath(); c.arc(BX+(f.x+0.5)*CW,BY+(f.y+0.5)*CH,CW*(0.25+k*0.55),0,7); c.fill();
   c.fillStyle='#fff'; for(var i=0;i<6;i++){ var a=i/6*Math.PI*2+k; c.beginPath(); c.arc(BX+(f.x+0.5)*CW+Math.cos(a)*k*CW*0.7,BY+(f.y+0.5)*CH+Math.sin(a)*k*CW*0.7,3,0,7); c.fill(); } c.globalAlpha=1; return f.life>0; });
  if(HINT){ var hp=0.5+0.5*Math.sin(t/180); HINT.forEach(function(h){ c.save(); c.strokeStyle='rgba(255,240,120,'+(0.6+0.4*hp)+')'; c.lineWidth=4+3*hp; c.shadowColor='#FFE45C'; c.shadowBlur=18; rr(BX+h[1]*CW+3,BY+h[0]*CH+3,CW-6,CH-6,CW*0.2); c.stroke(); c.restore(); });
   var a0=HINT[0], b0=HINT[1], mx=BX+((a0[1]+b0[1])/2+0.5)*CW, my=BY+((a0[0]+b0[0])/2+0.5)*CH, ang=Math.atan2(b0[0]-a0[0],b0[1]-a0[1]); c.save(); c.translate(mx,my); c.rotate(ang); c.translate(Math.sin(t/150)*4,0); c.beginPath(); c.moveTo(12,0); c.lineTo(-6,-10); c.lineTo(-6,10); c.closePath(); c.fillStyle='#FFE45C'; c.strokeStyle='#7A3E00'; c.lineWidth=2.5; c.fill(); c.stroke(); c.restore(); }
  c.restore();
  if(COMBO){ COMBO.life-=dt; var ck=1-COMBO.life/1.1, sz=W*(0.11+0.05*Math.min(1,ck*5)-0.0*ck); c.save(); c.globalAlpha=Math.min(1,COMBO.life*2.5); c.translate(W/2,BY+CH*R*0.45); c.rotate(-0.08); c.scale(1+0.3*Math.max(0,0.15-ck)/0.15,1+0.3*Math.max(0,0.15-ck)/0.15);
   c.font='900 '+Math.round(sz)+'px "EQ Baloo",sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=9; c.strokeStyle='#5A1FA0'; c.strokeText(COMBO.t,0,0); var gg=c.createLinearGradient(0,-sz/2,0,sz/2); gg.addColorStop(0,'#FFF6A8'); gg.addColorStop(1,'#FFB020'); c.fillStyle=gg; c.fillText(COMBO.t,0,0); c.restore(); if(COMBO.life<=0)COMBO=null; }
  WPOP=WPOP.filter(function(w){ w.life-=dt; var k=1-w.life/1.3, a=k<0.12?k/0.12:w.life<0.35?w.life/0.35:1, sc2=k<0.12?0.6+0.4*k/0.12:1;
   var fs=Math.round(Math.min(W*0.085,CW*0.62)), fs2=Math.round(fs*0.62); c.save(); c.font='900 '+fs+'px "EQ Baloo",sans-serif'; var tw=Math.max(c.measureText(w.en).width,(c.font='800 '+fs2+'px "EQ Baloo",sans-serif',c.measureText(w.es).width))+28, th=fs+fs2+18;
   var x=Math.max(tw/2+6,Math.min(W-tw/2-6,BX+(w.x+0.5)*CW)), y=Math.max(BY+th/2,Math.min(BY+CH*R-th/2,BY+(w.y+0.5)*CH))-k*CH*0.9;
   c.globalAlpha=Math.max(0,a); c.translate(x,y); c.scale(sc2,sc2); c.shadowColor=w.col; c.shadowBlur=18;
   var gg=c.createLinearGradient(0,-th/2,0,th/2); gg.addColorStop(0,'rgba(40,20,110,.92)'); gg.addColorStop(1,'rgba(70,30,140,.92)'); c.fillStyle=gg; rr(-tw/2,-th/2,tw,th,th*0.35); c.fill(); c.shadowBlur=0; c.lineWidth=3; c.strokeStyle=w.col; c.stroke();
   c.textAlign='center'; c.textBaseline='middle'; c.font='900 '+fs+'px "EQ Baloo",sans-serif'; c.fillStyle='#FFFFFF'; c.fillText(w.en,0,-th/2+9+fs/2); c.font='800 '+fs2+'px "EQ Baloo",sans-serif'; c.fillStyle=w.col; c.fillText(w.es,0,th/2-9-fs2/2); c.restore(); return w.life>0; });
  fly=fly.filter(function(f){ f.life-=dt; var k=1-f.life/0.6, sx=BX+(f.x+0.5)*CW, sy=BY+(f.y+0.5)*CH, ty=-20; var x=sx+(W/2-sx)*k, y=sy+(ty-sy)*k-Math.sin(k*Math.PI)*60;
   c.font='900 '+Math.round(CW*0.5)+'px "EQ Baloo",sans-serif'; c.textAlign='center'; c.fillStyle='#FFE45C'; c.strokeStyle='#7A3E00'; c.lineWidth=5; c.strokeText(f.l,x,y); c.fillText(f.l,x,y); return f.life>0; }); }
 function loop(t){ if(!GAME.on)return; var dt=Math.min(0.05,(t-last)/1000); last=t;
  if(!busy&&!over&&!SWP&&!CARD){ idleT+=dt; if(idleT>5&&!HINT){ var sp2=spPair(); if(sp2){ HINT=sp2; bubble('✨ ¡Juntá las dos piezas especiales para un <b>Super combo</b>!'); try{ say('Super combo!'); tone(880,.08,'sine',.05,0); tone(1320,.1,'sine',.05,.1); }catch(e){} } } if(idleT>15&&!HINT){ HINT=findMove(); if(HINT)try{ tone(880,.08,'sine',.05,0); tone(1100,.08,'sine',.05,.1); }catch(e){} } } else if(busy)idleT=0;
  if(SWP){ SWP.t+=dt; if(SWP.t>=0.16){ var cb=SWP.cb; SWP=null; cb&&cb(); } }
  draw(t,dt); GAME.raf=requestAnimationFrame(loop); }
 var gifts=0, why=[]; if(G0.boost){ gifts+=G0.boost; why.push('🎁 cofre'); G0.boost=0; }
 if(G0.dayf!==dkey2()){ G0.dayf=dkey2(); gifts+=2; why.push('☀️ primer nivel del día'); }
 if((G0.streak||0)>=3){ gifts+=1; why.push('🔥 racha de '+G0.streak); }
 var HELP=((G0.fail||{})[level]||0)>=2; if(HELP){ gifts+=2; why.push('💪 ayuda'); if(CARDM){ moves+=8; need=Math.max(2,need-1); NEEDC=need; } }
 save(); for(var gi=0;gi<gifts;gi++){ var e0=PW.indexOf(null); if(e0<0)break; PW[e0]=pwPick(); }
 fill(); while(!anyMove())fill();
 if(DAILY){ var nsp=0; for(var tr=0;tr<80&&nsp<6;tr++){ var rr0=(Math.random()*R)|0, cc0=(Math.random()*N)|0, q0=at(rr0,cc0); if(q0&&!fixedQ(q0)&&q0.t!=='special'&&q0.t!=='orb'){ B[rr0][cc0]={t:'special',so:['bolt','bomb','stars'][nsp%3],l:'',y:0,vy:0}; nsp++; } } }
 hud(); pwHud(); newWord(); GAME.on=true; GAME.raf=requestAnimationFrame(loop);
 setTimeout(function(){ if(DAILY)bubble('⭐ ¡Desafío del día! Premio doble'); else if(gifts)bubble('🎁 ¡'+Math.min(3,gifts)+' poder'+(gifts>1?'es':'')+' de regalo!'); },900);
 window.__lp={end:function(w){ end(w); },offer:function(){ offerMoves(); },mv:function(){ return moves; },wc:function(n,cb){ WCN=n; wordCardBig(WL[0],cb||function(){ window.__wcDone=1; }); },wq:function(){ wordCard(WL[0],function(){}); wordCard(WL[1],function(){}); wordCard(WL[2],function(){}); },CARDS:function(){return CARDS;},cardsOut:function(){return cardsOut;},PW:PW,usePw:function(i,p){ PSEL=i; usePower(p); },HOLE:HOLE,WHEEL:WHEEL,B:B,swap:trySwap,state:function(){ return {moves:moves,done:done.length,need:need,li:li,word:word&&word.en,busy:busy,over:over}; },runs:findRuns};
}
})();
