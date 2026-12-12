/* 🏝️ MI ISLA — piloto (dueño 3/12, con sus bosquejos y arte de ChatGPT en img/isla/).
   Su mundo propio que crece con las gemas que gana estudiando:
   - La CASA DE MASCOTAS es un edificio de la isla: tocarla entra a la Casa (openHome).
   - Construir: 🔨 → elegir edificio → tocar un lugar libre que brilla → obra de unos segundos → listo.
   - Huerta: las zanahorias crecen solas (20 min); se cosechan tocándolas (+2 💎).
   - Vecinos que caminan y hablan en inglés; la mascota camina adonde se toca.
   - Misiones chiquitas con premio. Todo lo que se toca dice su nombre en inglés.
   Estado: S.isl = {b:{lugar:edificio}, u:{lugar:fin de obra}, h:última cosecha, car:zanahorias, m:{k,base}} */
(function(){
var A='img/isla/';
var PLOTS={tl:[24,41],tc:[55,38],r:[79,44],l:[20,50],c:[54,51],bl:[25,64],br:[73,64]};
var B={home:{img:'house',en:'pet house',es:'Casa de mascotas',free:1},garden:{img:'garden',en:'vegetable garden',es:'Huerta',free:1},
 bakery:{img:'bakery',en:'bakery',es:'Panadería',p:60,d:2},fountain:{img:'fountain',en:'fountain',es:'Fuente',p:50,d:1},mill:{img:'mill',en:'windmill',es:'Molino',p:80,d:3},
 petshop:{img:'petshop',en:'pet shop',es:'Tienda de mascotas',p:80,d:2},school:{img:'school',en:'school',es:'Escuela',p:100,d:3},barn:{img:'barn',en:'barn',es:'Granero',p:100,d:3},
 light:{img:'light',en:'lighthouse',es:'Faro',p:120,need:20,d:3},
 aqua:{img:'sea_aqua',en:'aquarium',es:'Acuario',p:120,d:3},blight:{img:'sea_light',en:'blue lighthouse',es:'Faro azul',p:100,d:2},surf:{img:'sea_surf',en:'surf shop',es:'Tienda de surf',p:80,d:2},
 ice:{img:'sea_ice',en:'ice cream stand',es:'Heladería',p:60,d:1},fish:{img:'sea_fish',en:'fishing hut',es:'Cabaña de pesca',p:70,d:2},bhouse:{img:'sea_house',en:'beach house',es:'Casa de playa',p:90,d:2},
 dock:{img:'sea_dock',en:'boat dock',es:'Muelle',p:70,d:1},food:{img:'sea_food',en:'seafood restaurant',es:'Restaurante',p:110,d:3},castle:{img:'sea_castle',en:'sandcastle',es:'Castillo de arena',p:50,d:1},
 dive:{img:'sea_dive',en:'diving center',es:'Centro de buceo',p:120,d:3},volley:{img:'sea_volley',en:'volleyball court',es:'Cancha de vóley',p:60,d:1},chest:{img:'sea_chest',en:'treasure chest',es:'Cofre del tesoro',p:150,d:3}};
var SHOPL=['bakery','fountain','mill','petshop','school','barn','light'];
var DECO=[['tree',8,33,16],['bench',40,73,11],['lamp',68,52,8],['fpink',90,57,12],['mail',37,42,8],['pot',44,72,9],['palm',92,40,13],['rock',6,70,10]];
var TALK=[['Hi! Can you help me?','¡Hola! ¿Me ayudás?'],['What a beautiful day!','¡Qué lindo día!'],['I love this island!','¡Me encanta esta isla!'],['The carrots are ready!','¡Las zanahorias están listas!'],['Let\'s build a school!','¡Construyamos una escuela!'],['Good job!','¡Buen trabajo!']];
var MIS=[{k:'car',n:3,ic:'harvest',t:'Juntá 3 zanahorias',en:'Collect 3 carrots'},{k:'talk',n:2,ic:'boy0',t:'Hablá con 2 vecinos',en:'Talk to 2 neighbors'},{k:'build',n:1,ic:'build',t:'Construí 1 edificio',en:'Build 1 building'},{k:'visit',n:2,ic:'bear1',t:'Entrá a 2 edificios y ayudá',en:'Help inside 2 buildings'},{k:'deco',n:1,ic:'fpink',t:'Poné 1 decoración nueva',en:'Place 1 new decoration'},{k:'ord',n:1,ic:'girl0',t:'Cumplí 1 pedido de un vecino',en:'Complete 1 neighbor order'}];
/* 💎 GASTAR GEMAS EN COSAS DIVERTIDAS (dueño 5/12: "si no va a haber más juegos, la isla tiene que incentivar el consumo de gemas"):
   🛍️ decoraciones que se ponen y mueven donde quiera · 🐾 mascotas para adoptar que pasean por la isla · 🐄 animales de granja que dan productos
   🍰 golosinas de la panadería para su mascota · 📒 sobres de figuritas en la escuela */
var DECOS={tree:['tree',15,15],palm:['palm tree',15,13],fpink:['pink flowers',10,11],fyel:['yellow flowers',10,11],bench:['bench',15,11],lamp:['street lamp',20,7],fence:['fence',8,11],rock:['rock',8,9],
 rockb:['big rock',12,12],pond:['pond',30,15],mail:['mailbox',15,8],swing:['swing',35,13],slide:['slide',40,13],pot:['flower pot',10,8],hay:['hay bale',10,11],well:['well',30,12],picnic:['picnic table',25,13],kite:['kite',20,8],sign:['signpost',12,9],bath:['bird bath',25,9]};
var PETS={kitten:['kitten',40],puppy:['puppy',40],bunny:['bunny',30],hamster:['hamster',25],parrot:['parrot',50]};
var FARM={chicken:['chicken',20,'🥚','egg'],pig:['pig',30,'',''],sheep:['sheep',30,'🧶','wool'],cow:['cow',40,'🥛','milk'],horse:['horse',50,'','']};
var FARMPOS=[[-13,9],[13,9],[-7,15],[7,15],[0,19]], PROD=4*3600e3;
var TREATS=[['f_cookie','cookie',8,25],['f_cupcake','cupcake',12,40],['f_cake','cake',20,70]];
var DPICK=null;
/* 🎄 Navidad (aparecen en la tienda de decorar en diciembre) */
var XMAS={x_tree:['Christmas tree',30,14],x_snowman:['snowman',25,12],x_gifts:['presents',20,12],x_cane:['candy cane lamp',20,9],x_reindeer:['reindeer',35,12],x_sleigh:['sleigh',40,15],x_ginger:['gingerbread house',45,15],
 x_wreath:['wreath',15,9],x_pine:['snowy pine tree',15,12],x_skate:['ice rink',40,17],x_cocoa:['hot chocolate stand',35,14],x_bench:['snowy bench',15,12],x_lights:['Christmas lights',20,14],x_elf:['elf',30,10],
 x_mail:['letters to Santa',20,9],x_ball:['Christmas ball',15,10],x_lantern:['lantern',15,8],x_snow:['snow pile',10,11],x_penguin:['penguin',30,10],x_arch:['Christmas arch',35,15]};
Object.keys(XMAS).forEach(function(k){ var x=XMAS[k]; DECOS[k]=[x[0],x[1],x[2],1]; });
function isXmas(){ return new Date().getMonth()===11; }
/* 👕 ropa de los vecinos */
var OUTF={boy:[['o_b0','pirate'],['o_b1','astronaut'],['o_b2','chef'],['o_b3','soccer player'],['o_b4','wizard'],['o_b5','cowboy'],['o_b6','superhero'],['o_b7','winter clothes']],
 girl:[['o_g0','princess'],['o_g1','doctor'],['o_g2','ballerina'],['o_g3','firefighter'],['o_g4','fairy'],['o_g5','scientist'],['o_g6','rock star'],['o_g7','swimsuit']]}, OUTP=15, DTAB='deco';
function wearOf(w){ var W=st().wear||{}; return W[w]||null; }
/* 🔥 hornear en la panadería: ingredientes en inglés → horno → se junta en la isla */
var RECIPES=[['bk_tray','cookies',5,1],['bx_bread','bread',8,2],['bx_donut','donuts',12,3],['bx_cake','cake',15,4],['bx_basket','pastry basket',20,6]];
var INGR=[['i_flour','flour'],['i_eggs','eggs'],['i_milk','milk'],['i_sugar','sugar']];
/* 🌊 ISLA DEL MAR: se cruza el puente cuando tiene 3 edificios y paga 150 💎 */
var PLOTS1=null, PLOTS2={s1:[32,26],s2:[68,25.5],s3:[21,39.5],s4:[81,38],s5:[26,57],s6:[72,59],s7:[43.5,73]}, BRIDGE=150;
var SHOPL2=['castle','ice','dock','volley','fish','surf','bhouse','blight','food','aqua','dive','chest'];
var GROW=20*60*1000, DAY=864e5, BOOST=2*3600e3; /* dueño 3/12: la obra tarda de 1 a 3 días; cada lección la adelanta 2 horas */
var OV=null, MODE=null, PICK=null, TK=null, FOX=null;
/* ⭐ NIVEL DE LA ISLA (dueño 5/12): todo suma experiencia (XP); al subir de nivel hay festejo, +20 💎 y se desbloquean cosas nuevas. */
var BLV={bakery:1,fountain:1,petshop:2,mill:2,school:3,barn:3,light:4,castle:4,ice:4,dock:4,volley:5,fish:6,surf:6,bhouse:6,blight:6,food:7,aqua:7,dive:8,chest:8}, DLV={pond:2,swing:2,slide:3,well:3,picnic:3,kite:4,bath:4}, BRIDGE_LV=4;
function needXP(L){ return 50+30*(L-1); }
function lvInfo(){ var I=st(); if(I.xp==null){ var x=0; Object.keys(I.b).forEach(function(k){ if(['home','garden'].indexOf(I.b[k])<0)x+=20; }); if(I.other&&I.other.b)x+=Object.keys(I.other.b).length*20; x+=(I.dec||[]).length*5+(I.ordN||0)*15+(I.visit||0)*3+(I.car||0); I.xp=x; I.lvSeen=0; }
 var L=1, r=I.xp; while(r>=needXP(L)){ r-=needXP(L); L++; } return {L:L,cur:r,need:needXP(L)}; }
function unlocksAt(L){ var u=[]; Object.keys(BLV).forEach(function(k){ if(BLV[k]===L&&B[k])u.push('<img src="'+A+B[k].img+'.webp" alt="">'+B[k].en); }); Object.keys(DLV).forEach(function(k){ if(DLV[k]===L&&DECOS[k])u.push('<img src="'+A+k+'.webp" alt="">'+DECOS[k][0]); }); if(L===BRIDGE_LV)u.push('🌉 Sea Island bridge'); return u; }
function addXP(n){ var I=st(); var before=lvInfo().L; I.xp+=n; var after=lvInfo(); sv(); var bar=OV&&OV.querySelector('.isl-lv i'); if(bar){ bar.style.width=(after.cur/after.need*100)+'%'; }
 if(OV&&n>0){ var lv=OV.querySelector('.isl-lv'); if(lv){ var e=document.createElement('em'); e.textContent='+'+n+' XP'; lv.appendChild(e); setTimeout(function(){ e.remove(); },1200); } }
 if(after.L>before){ S.gems=(S.gems||0)+20; I.lvSeen=after.L; sv(); setTimeout(function(){ lvUp(after.L); },900); } }
function lvUp(L){ var d=document.createElement('div'); d.className='isl-lvup'; var u=unlocksAt(L);
 d.innerHTML='<div class="lvb"><div class="lvs">⭐</div><b>Level '+L+'!</b><span>¡Tu isla subió al nivel '+L+'!</span><em>🎁 +20 💎</em>'+(u.length?'<div class="lvu"><small>🔓 Nuevo para desbloquear:</small>'+u.map(function(x){ return '<p>'+x+'</p>'; }).join('')+'</div>':'')+'<button>¡Genial! ✔</button></div>';
 document.body.appendChild(d); try{ sWin(); burst(120); }catch(e){} sayE('Level '+L+'! Your island is growing!'); d.querySelector('button').onclick=function(){ d.remove(); if(OV)draw(); }; }
function isle(){ return (S.isl&&S.isl.isle)||1; }
function swapIsle(){ var I=st(), o=I.other||{b:{},u:{},us:{},dec:[]}; I.other={b:I.b,u:I.u,us:I.us||{},dec:I.dec||[]}; I.b=o.b; I.u=o.u; I.us=o.us; I.dec=o.dec; I.isle=isle()===2?1:2; FOX=null; sv(); draw(); setTimeout(checkMis,700); sayE(I.isle===2?'Welcome to Sea Island!':'Back home!'); }
function st(){ if(!S.isl)S.isl={b:{tl:'home',br:'garden'},u:{},h:0,car:0,talk:0,built:0,m:{i:0,base:0}}; var I=S.isl; /* dueño 12/12: los vecinos ahora se llaman Lola y Tobi; se pasa lo guardado con los nombres viejos */ if(!I.nm2){ I.nm2=1; [['lina','lola'],['dani','tobi']].forEach(function(r){ [I.cw,I.ord].forEach(function(o){ if(o&&o[r[0]]){ if(!o[r[1]])o[r[1]]=o[r[0]]; delete o[r[0]]; } }); }); } return I; }
function sv(){ try{save();}catch(e){} }
function sayE(t,r){ try{ say(t,r||0.9); }catch(e){} }
function snd(f,d,ty,v,w){ try{ tone(f,d,ty,v,w); }catch(e){} }
var MIS2=[{k:'build2',n:1,ic:'sea_castle',t:'Construí algo en la Isla del Mar',en:'Build on Sea Island'},{k:'ord',n:1,ic:'girl0',t:'Cumplí 1 pedido de un vecino',en:'Complete 1 neighbor order'},{k:'iceN',n:1,ic:'ic_cone',t:'Armá un helado en la heladería',en:'Make an ice cream'},{k:'lightN',n:1,ic:'l_turtle',t:'Buscá cosas con el catalejo del faro',en:'Use the spyglass'},{k:'seaRoom',n:2,ic:'d_mask',t:'Ayudá en 2 negocios del Mar',en:'Help in 2 sea shops'},{k:'aquaN',n:1,ic:'q_clown',t:'Alimentá a los peces del acuario',en:'Feed the fish'},{k:'chestN',n:1,ic:'sea_chest',t:'Abrí el cofre del tesoro',en:'Open the treasure chest'}];
/* 📋 tocar la tarjeta de misión → se agranda y Lola explica paso a paso qué hay que hacer */
var MHELP={
 car:['Mirá la huerta 🥕 de la isla. Cuando las zanahorias están listas, tocalas para cosecharlas: cada vez te da 3.','Si todavía no crecieron, hacé una lección y volvé más tarde.'],
 talk:['Tocá a los vecinos que pasean por la isla, por ejemplo a Tobi o a mí, Lola.','¡Te vamos a decir algo en inglés! Tenés que charlar con 2.'],
 build:['Tocá el botón 🔨 Construir de abajo y elegí un edificio.','Se paga con 💎 y tarda un tiempito. Cada lección que terminás lo adelanta 2 horas. Se cuenta apenas empezás la obra.'],
 visit:['Tocá un edificio que ya esté terminado para entrar.','Adentro hay una actividad en inglés: hacela para ayudar. Tenés que ayudar en 2 edificios.'],
 deco:['Tocá el botón 🛍️ Decorar de abajo.','Elegí una decoración y ponela donde quieras en la isla.'],
 ord:['Tobi y yo te pedimos cosas todos los días 📜.','Tocá a uno de nosotros para ver qué pide, y dale lo que necesita. ¡Cada pedido da 💎!'],
 build2:['Cruzá el puente 🌊 a la Isla del Mar.','Ahí tocá 🔨 Construir y elegí un edificio del mar, por ejemplo el castillo de arena o la heladería.'],
 iceN:['En la Isla del Mar, entrá a la heladería 🍦.','Armá el helado con los gustos que te piden, en el orden correcto.'],
 lightN:['En la Isla del Mar, entrá al faro.','Usá el catalejo 🔭 para buscar en el mar las cosas que te digo en inglés.'],
 seaRoom:['En la Isla del Mar entrá a 2 lugares distintos: castillo de arena, vóley, muelle, pesca, casa de playa…','Hacé la actividad de adentro de cada uno.'],
 aquaN:['En la Isla del Mar, entrá al acuario 🐠.','Dales de comer a los peces que te pido.'],
 chestN:['En la Isla del Mar hay un cofre del tesoro (se construye en el nivel 8 de la isla).','Tocalo para abrirlo: se puede abrir una vez por día.']};
function misHelp(ordOnly){ var M=ordOnly?{k:'ord',ic:'girl0',t:'Pedidos de los vecinos',en:'Neighbor orders',n:0}:mis(), H=MHELP[M.k]||['¡Seguí jugando en la isla!',''], mp=ordOnly?0:misProg();
 if(!document.getElementById('misHCss')){ var c=document.createElement('style'); c.id='misHCss';
  c.textContent='.mh-card{background:linear-gradient(180deg,#FFF8E6,#FFEFC4);border:3px solid #F2B843;border-radius:18px;padding:12px;display:flex;align-items:center;gap:12px;text-align:left;animation:mhIn .35s ease-out;} @keyframes mhIn{from{transform:scale(.6);opacity:0;}} .mh-card img{width:72px;height:72px;object-fit:contain;} .mh-card b{display:block;font-size:20px;color:#4A2C00;} .mh-card small{display:block;font-size:14px;font-weight:800;color:#8A6A2A;} .mh-card em{font-style:normal;font-weight:900;color:#fff;background:#3FB27F;border-radius:10px;padding:1px 8px;font-size:13px;} .mh-lola{display:flex;align-items:flex-end;gap:8px;text-align:left;} .mh-lola>img{width:84px;flex-shrink:0;} .mh-bub{background:#fff;border:2px solid #CDE3F5;border-radius:16px 16px 16px 4px;padding:10px 12px;font-size:15px;font-weight:700;color:#29364d;line-height:1.35;box-shadow:0 2px 6px rgba(0,0,0,.08);} .mh-bub p{margin:0 0 6px;} .mh-bub p:last-child{margin:0;}';
  document.head.appendChild(c); }
 var ov=document.createElement('div'); ov.className='pk-ov'; ov.style.zIndex=95;
 var NB=!ordOnly&&SEA_NEED[M.k]&&B[SEA_NEED[M.k]];
 ov.innerHTML='<div class="pk-box"><h2>📋 '+(ordOnly?'Pedidos':'Misión')+'</h2><div class="mh-card"><img src="'+A+(NB?NB.img:M.ic)+'.webp" alt=""><div><b>'+M.en+'</b><small>'+M.t+'</small>'+(ordOnly?'':'<em>'+mp+' / '+M.n+'</em> <small style="display:inline">🎁 +10 💎</small>')+'</div></div><div class="mh-lola"><img src="'+A+'girl0.webp" alt=""><div class="mh-bub"><p><b>Lola:</b> '+H[0]+'</p>'+(NB?'<p>📍 Es este edificio: <b>'+NB.es+'</b>. En la isla tiene una flecha 👇 arriba.</p>':'')+(H[1]?'<p>'+H[1]+'</p>':'')+'</div></div><div style="display:flex;gap:8px;justify-content:center"><button class="btn ghost" id="mhHear">🔊 Escuchar</button><button class="btn teal" id="mhOk">¡Entendido!</button></div></div>';
 document.body.appendChild(ov); try{ sTap(); }catch(e){} setTimeout(function(){ sayE(M.en); },300);
 document.getElementById('mhHear').onclick=function(){ sayE(M.en,0.75); }; document.getElementById('mhOk').onclick=function(){ ov.remove(); }; ov.onclick=function(e){ if(e.target===ov)ov.remove(); }; }
if(!window.__misHB){ window.__misHB=1; document.addEventListener('click',function(e){ var c=e.target&&e.target.closest; if(c&&e.target.closest('#islMisMin,#islMisMax')){ var I0=st(); I0.misMin=!I0.misMin; sv(); try{sTap();}catch(_){} draw(); return; } var t=c&&e.target.closest('#islMis'); if(!t)return; misHelp(!!e.target.closest('#islOrd')); }); }
function ML(){ return isle()===2?MIS2:MIS; } function MS(){ var I=st(); if(isle()===2){ if(!I.m2)I.m2={i:0,base:0}; return I.m2; } return I.m; }
function cnt(k){ var I=st(); if(MIS2.some(function(m){ return m.k===k; })&&k!=='ord')return I[k]||0; return k==='car'?I.car:k==='talk'?I.talk:k==='visit'?(I.visit||0):k==='deco'?(I.decN||0):k==='ord'?(I.ordN||0):I.built; }
function mis(){ var L=ML(); return L[MS().i%L.length]; }
/* 🌊 dueño 8/12: las misiones del Mar que necesitan un edificio (faro azul, heladería, acuario, cofre) se saltean mientras no esté construido,
   así nunca pide "entrá al faro" si no hay faro. Cuando lo construya, la misión vuelve a aparecer en su turno. */
var SEA_NEED={iceN:'ice',lightN:'blight',aquaN:'aqua',chestN:'chest'};
function seaHas(bk){ var I=st(), o=isle()===2?{b:I.b}:(I.other||{b:{}}); return Object.keys(o.b||{}).some(function(k){ return o.b[k]===bk; }); }
/* 🏗️ dueño 12/12: si la isla ya no tiene lugar libre, la misión "Construí algo" se saltea (antes quedaba trabada para siempre) */
function isleFull(nI){ var I=st(), o=(isle()===nI?I.b:(I.other||{}).b)||{}, P=nI===2?PLOTS2:(PLOTS1||PLOTS); return Object.keys(P).every(function(k){ return !!o[k]; }); }
function seaStuck(k){ return (SEA_NEED[k]&&!seaHas(SEA_NEED[k]))||(k==='build2'&&isleFull(2)); }
function skipSea(){ var I=st(); skipMain(); if(!I.bridge&&isle()!==2)return; var Q=I.m2||(I.m2={i:0,base:0}), n=0;
 while(seaStuck(MIS2[Q.i%MIS2.length].k)&&n<MIS2.length){ Q.i++; Q.base=cnt(MIS2[Q.i%MIS2.length].k); n++; } if(n)sv(); }
function skipMain(){ var I=st(), Q=I.m, n=0; if(!Q)return; while(MIS[Q.i%MIS.length].k==='build'&&isleFull(1)&&n<MIS.length){ Q.i++; Q.base=cnt(MIS[Q.i%MIS.length].k); n++; } if(n)sv(); }
function misProg(){ var M=mis(); return Math.max(0,Math.min(M.n,cnt(M.k)-MS().base)); }
window.openIsland=function(){ try{sTap();}catch(e){} st(); if(OV)OV.remove(); OV=document.createElement('div'); OV.className='isl-ov'; document.body.appendChild(OV); MODE=null; PICK=null; draw(); clearInterval(TK); TK=setInterval(tick,1000); setTimeout(checkMis,900);
 try{ var k='islTip'; if(!localStorage.getItem(k)){ localStorage.setItem(k,1); setTimeout(function(){ bubble('🏝️ ¡Tu isla! Tocá la casita para ir con tu mascota. Con 🔨 construís con tus gemas',4200); },600); } }catch(e){} };
function close(){ clearInterval(TK); if(OV){ OV.remove(); OV=null; } }
function fit(){ var w=window.innerWidth, h=window.innerHeight; return Math.min(Math.max(w,h*9/16),h*0.75); } /* llena la pantalla (recorta un poco los costados del mar) */
function draw(){ var I=st(), W=fit(), now=Date.now(), h='';
 if(!document.getElementById('islHereCss')){ var hc=document.createElement('style'); hc.id='islHereCss'; hc.textContent='.isl-here{position:absolute;transform:translateX(-50%);z-index:6;display:flex;flex-direction:column;align-items:center;pointer-events:none;animation:islHere 1s ease-in-out infinite;} .isl-here span{background:#FFE14D;color:#4A2C00;font-weight:900;font-size:14px;padding:3px 10px;border-radius:12px;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.3);white-space:nowrap;} .isl-here i{font-style:normal;font-size:26px;line-height:1;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35));} @keyframes islHere{50%{transform:translate(-50%,8px);}}'; document.head.appendChild(hc); }
 if(!PLOTS1)PLOTS1=PLOTS; var SEA=isle()===2; PLOTS=SEA?PLOTS2:PLOTS1;
 h+='<div class="isl-w'+(SEA?' sea':'')+'" style="width:'+W+'px;height:'+(W*16/9)+'px">';
 h+='<div class="isl-gr" id="islGr"></div>';
 if(!SEA)DECO.forEach(function(d){ h+=obj('',A+d[0]+'.webp',d[1],d[2],d[3],'deco'); });
 h+=SEA?'<button class="isl-bridge up" id="islBr">⬆️ '+(window.uiLang&&uiLang()==='en'?'My Island':'Mi Isla')+'</button>':'<button class="isl-bridge'+(I.bridge?'':' lock')+'" id="islBr">'+(I.bridge?'🌊 ':'🔒 ')+(window.uiLang&&uiLang()==='en'?'Sea Island':'Isla del Mar')+'</button>';
 Object.keys(PLOTS).forEach(function(k){ var p=PLOTS[k], b=I.b[k], u=I.u[k];
  if(b&&u&&u>now){ var s0=(I.us&&I.us[k])||(u-B[b].d*DAY), fr=Math.max(0,Math.min(1,(now-s0)/(u-s0))), stg=fr<1/3?0:fr<2/3?1:2;
   h+=obj(k,A+'st'+stg+'.webp',p[0],p[1],24,'site')+'<div class="isl-o deco2" style="left:'+(p[0]+12)+'%;top:'+(p[1]-3)+'%;width:9%"><img src="'+A+(stg===0?'m_bricks':stg===1?'m_wood':'m_cement')+'.webp" alt=""></div>'
    +'<div class="isl-wk" data-w="b" style="left:'+(p[0]+11)+'%;top:'+(p[1]+5)+'%"><img src="'+A+'w_b0.webp" alt=""></div><div class="isl-wk" data-w="r" style="left:'+(p[0]+8)+'%;top:'+(p[1]-5)+'%"><img src="'+A+'w_r0.webp" alt=""></div>'
    +'<div class="isl-tm" style="left:'+p[0]+'%;top:'+(p[1]-16)+'%" data-u="'+k+'">🏗️ '+left(u-now)+'</div>'; return; }
  if(b){ var img=B[b].img; if(b==='garden'&&now-I.h<GROW)img='soil'; h+=obj(k,A+img+'.webp',p[0],p[1],b==='fountain'?31:30,'bld'+(b==='garden'&&img==='garden'?' ripe':'')+(b==='home'?' home':''));
   /* 📍 dueño 12/12: si la misión pide entrar a un edificio (acuario, heladería, faro, cofre), se marca cuál es con una flecha y su nombre */
   if(SEA&&SEA_NEED[mis().k]===b&&misProg()<mis().n)h+='<div class="isl-here" style="left:'+p[0]+'%;top:'+(p[1]-15)+'%"><span>'+B[b].es+'</span><i>👇</i></div>';
   if(b==='bakery'&&I.bake){ var bl=I.bake.end-now; h+=bl>0?'<div class="isl-tm" style="left:'+p[0]+'%;top:'+(p[1]-24)+'%" data-bk="1">🔥 '+left(bl)+'</div>':'<div class="isl-bk" style="left:'+p[0]+'%;top:'+(p[1]-22)+'%"><img src="'+A+RECIPES[I.bake.i][0]+'.webp" alt=""></div>'; }
   if(b==='garden'&&img==='soil')h+='<div class="isl-tm" style="left:'+p[0]+'%;top:'+(p[1]-12)+'%" data-g="1">🥕 '+Math.ceil((GROW-(now-I.h))/60000)+' min</div>';
   if(b==='home')h+='<div class="isl-tag" style="left:'+p[0]+'%;top:'+(p[1]-20)+'%">🏠 '+(window.uiLang&&uiLang()==='en'?'My pet':'Mi mascota')+'</div>'; return; }
  h+=obj(k,A+'plot.webp',p[0],p[1],25,'plot'+(MODE==='place'?' glow':'')); });
 (I.dec||[]).forEach(function(d,i){ var D=DECOS[d[0]]; if(D)h+='<div class="isl-o mydeco'+(MODE==='deco'?' wig':'')+'" data-i="'+i+'" style="left:'+d[1]+'%;top:'+d[2]+'%;width:'+D[2]+'%"><img src="'+A+d[0]+'.webp" alt=""></div>'; });
 var bp=null; Object.keys(I.b).forEach(function(k){ if(I.b[k]==='barn'&&!(I.u[k]>now))bp=PLOTS[k]; });
 if(bp)Object.keys(I.farm||{}).forEach(function(a,i){ var o=FARMPOS[i%5], F=FARM[a], rd=F[2]&&now-I.farm[a]>=PROD; h+='<div class="isl-an farm" data-a="'+a+'" style="left:'+(bp[0]+o[0])+'%;top:'+(bp[1]+o[1])+'%"><img src="'+A+'a_'+a+'.webp" alt="">'+(rd?'<i class="isl-prod">'+F[2]+'</i>':'')+'</div>'; });
 (I.pets||[]).forEach(function(a,i){ h+='<div class="isl-an pet" data-a="'+a+'" style="left:'+((30+i*11)%70+15)+'%;top:'+(58+(i%3)*5)+'%"><img src="'+A+'a_'+a+'.webp" alt="">'+mapAcc('pet:'+a,0)+'</div>'; });
 h+='<div class="isl-np" id="islBoy" style="left:30%;top:60%"><img src="'+A+(wearOf('boy')||'boy0')+'.webp" alt="">'+mapAcc('tobi',1)+(ordPending('tobi')?'<i class="isl-ordb">📜</i>':'')+'</div>';
 h+='<div class="isl-np" id="islGirl" style="left:66%;top:56%"><img src="'+A+(wearOf('girl')||'girl0')+'.webp" alt="">'+mapAcc('lola',1)+(ordPending('lola')?'<i class="isl-ordb">📜</i>':'')+'</div>';
 h+='<div class="isl-fox" id="islFox" style="left:'+(FOX?FOX[0]:45)+'%;top:'+(FOX?FOX[1]:66)+'%"><img src="'+A+'fox0.webp" alt=""></div>';
 h+='</div>';
 /* barra de arriba */
 var av=''; try{ av=buddyImg('idle'); }catch(e){ av=A+'fox0.webp'; } skipSea(); var M=mis(), mp=misProg();
 h+='<div class="isl-top"><button class="isl-x" id="islX">✕</button><div class="isl-nm">'+(SEA?'🌊 '+(window.uiLang&&uiLang()==='en'?'Sea Island':'Isla del Mar'):'🌴 '+(window.uiLang&&uiLang()==='en'?'My Island':'Mi Isla'))+'</div><div class="isl-gm">💎 '+(S.gems||0)+'</div></div>'+(function(){ var V=lvInfo(); return '<div class="isl-lv"><b>⭐ '+(window.uiLang&&uiLang()==='en'?'Level':'Nivel')+' '+V.L+'</b><div><i style="width:'+(V.cur/V.need*100)+'%"></i></div><small>'+V.cur+'/'+V.need+' XP</small></div>'; })();
 if(I.misMin)h+='<button class="isl-misb" id="islMisMax">📋 <b>'+mp+'/'+M.n+'</b><small>'+(window.uiLang&&uiLang()==='en'?'Mission':'Misión')+'</small></button>'; else h+='<div class="isl-mis" id="islMis"><button class="isl-mmin" id="islMisMin" aria-label="Achicar">–</button><b>📋 '+(window.uiLang&&uiLang()==='en'?'Mission':'Misión')+'</b><div><img src="'+A+M.ic+'.webp" alt=""><span>'+(window.uiLang&&uiLang()==='en'?M.en:M.t)+'</span><em>'+mp+'/'+M.n+'</em></div><small>🎁 +10 💎 · <u>tocá para ver qué hacer</u></small>'+(function(){ var O=orders(), n=['lola','tobi'].filter(function(x){ return !O[x].ok; }).length; return '<div class="isl-ordl" id="islOrd">📜 '+(n?(window.uiLang&&uiLang()==='en'?'Orders':'Pedidos')+': '+n+' · +'+ORD_PAY+' 💎':'✔ '+(window.uiLang&&uiLang()==='en'?'Orders done!':'¡Pedidos listos!'))+'</div>'; })()+'</div>';
 h+='<div class="isl-say" id="islSay"></div>';
 if(MODE==='deco'&&DTAB==='wear'){ var Wr=I.wear||{}, Ow=I.outf||[]; h+='<div class="isl-pan"><div class="isl-tabs"><button data-t="deco">🌳 Deco</button><button class="on" data-t="wear">👕 '+(window.uiLang&&uiLang()==='en'?'Clothes':'Ropa')+'</button></div><div class="isl-cards">'+['boy','girl'].map(function(w){ return OUTF[w].map(function(o){ var own=Ow.indexOf(o[0])>=0, on=Wr[w]===o[0]; return '<button class="isl-cd ow'+(on?' sel':'')+'" data-o="'+o[0]+'" data-w="'+w+'"><img src="'+A+o[0]+'.webp" alt=""><small>'+o[1]+'</small><b>'+(on?'✔ puesto':own?'Poner':'💎 '+OUTP)+'</b></button>'; }).join(''); }).join('')+'</div><div class="isl-hint">Vestí a Tobi y a Lola · tocá de nuevo para sacarlo</div><button class="isl-cancel" id="islCan">✔</button></div>'; }
 else if(MODE==='deco'){ h+='<div class="isl-pan"><div class="isl-tabs"><button class="on" data-t="deco">🌳 Deco</button><button data-t="wear">👕 '+(window.uiLang&&uiLang()==='en'?'Clothes':'Ropa')+'</button></div><div class="isl-cards">'+Object.keys(DECOS).filter(function(k){ return !DECOS[k][3]||isXmas(); }).sort(function(a,b){ return (DECOS[b][3]||0)-(DECOS[a][3]||0); }).map(function(k){ var D=DECOS[k]; return '<button class="isl-cd dk'+(DECOS[k][3]?' xm':'')+(DPICK&&DPICK.k===k?' sel':'')+'" data-d="'+k+'"'+((DLV[k]||1)>lvInfo().L?' data-lk="'+DLV[k]+'"':'')+'><img src="'+A+k+'.webp" alt=""><small>'+D[0]+'</small><b>'+((DLV[k]||1)>lvInfo().L?'🔒 Nv '+DLV[k]:DPICK&&DPICK.k===k&&DPICK.free?'✋':'💎 '+D[1])+'</b></button>'; }).join('')+'</div>'
   +'<div class="isl-hint">'+(DPICK?'👆 Tocá el pasto donde lo querés poner':'Elegí una decoración · o tocá una tuya para moverla')+'</div><button class="isl-cancel" id="islCan">✔</button></div>'; }
 else if(MODE){ h+='<div class="isl-pan"><div class="isl-tab">🔨</div><div class="isl-cards">'+(SEA?SHOPL2:SHOPL).map(function(k){ var b=B[k], lvl=lvInfo().L, lkL=(BLV[k]||1)>lvl, lock=(b.need&&(S.prog||0)<b.need)||lkL, own=Object.keys(I.b).some(function(x){ return I.b[x]===k; });
   return '<button class="isl-cd'+(PICK===k?' sel':'')+(lock||own?' off':'')+'" data-k="'+k+'"><img src="'+A+b.img+'.webp" alt=""><small>'+b.en+'</small><b>'+(own?'✔':lkL?'🔒 Nv '+BLV[k]:lock?'🔒 📖':'💎 '+b.p)+'</b></button>'; }).join('')+'</div>'
   +'<div class="isl-hint">'+(PICK?'👆 Tocá un lugar libre que brilla':'Elegí un edificio')+'</div><button class="isl-cancel" id="islCan">✖</button></div>'; }
 else h+='<div class="isl-bar"><button id="islBuild"><span>🔨</span>'+(window.uiLang&&uiLang()==='en'?'Build':'Construir')+'</button><button id="islDeco"><span>🛍️</span>'+(window.uiLang&&uiLang()==='en'?'Decorate':'Decorar')+'</button><button id="islHome"><img src="'+A+'house.webp" alt="">'+(window.uiLang&&uiLang()==='en'?'Pet house':'Casa')+'</button><button id="islBack"><span>🗺️</span>'+(window.uiLang&&uiLang()==='en'?'Path':'Camino')+'</button></div>';
 OV.innerHTML=h; wire(); walkers(); workers(); petsWalk(); sizeAcc(); }
function left(ms){ var h=Math.floor(ms/3600e3), m=Math.ceil((ms%3600e3)/60000); if(m===60){ h++; m=0; } var d=Math.floor(h/24); h%=24; return d?d+'d '+h+'h':h?h+'h '+m+'m':m+'m'; }
/* 🎀 accesorios visibles también en la isla (chiquitos) */
function mapAcc(id,kid){ var C=(st().cw||{})[id]; if(!C||!C.on||!window.ACC)return ''; var P=kid?CU_POS:CU_POSA; return Object.keys(C.on).map(function(pos){ var a=ACC.filter(function(x){ return x.id===C.on[pos]; })[0], q=P[pos]; if(!a||!q)return ''; return '<i class="mp-acc '+pos+'" data-w="'+q[2]+'" style="left:'+q[0]+'%;top:'+q[1]+'%;width:'+q[2]+'%">'+accIcon(a)+'</i>'; }).join(''); }
function sizeAcc(){ [].forEach.call(OV.querySelectorAll('.mp-acc'),function(e){ e.style.fontSize=(e.parentNode.offsetWidth*e.dataset.w/100*0.85)+'px'; }); }
function obj(k,src,x,y,w,cls){ return '<div class="isl-o '+cls+'" data-p="'+k+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%"><img src="'+src+'" alt=""></div>'; }
function bubble(t,ms){ var e=document.getElementById('islSay'); if(!e)return; e.innerHTML=t; e.classList.add('on'); clearTimeout(bubble.t); bubble.t=setTimeout(function(){ e.classList.remove('on'); },ms||2200); }
function pop(x,y,t){ var w=OV.querySelector('.isl-w'), e=document.createElement('div'); e.className='isl-pop'; e.style.left=x+'%'; e.style.top=y+'%'; e.textContent=t; w.appendChild(e); setTimeout(function(){ e.remove(); },1300); }
function label(x,y,t){ var w=OV.querySelector('.isl-w'), e=document.createElement('div'); e.className='isl-lbl'; e.style.left=x+'%'; e.style.top=(y-17)+'%'; e.textContent=t; w.appendChild(e); setTimeout(function(){ e.remove(); },1600); }
function wire(){ var I=st();
 var X=document.getElementById('islX'); if(X)X.onclick=function(){ close(); try{ show('s-path'); }catch(e){} };
 var bk=document.getElementById('islBack'); if(bk)bk.onclick=X.onclick;
 var hm=document.getElementById('islHome'); if(hm)hm.onclick=goHome;
 var bd=document.getElementById('islBuild'); if(bd)bd.onclick=function(){ try{sTap();}catch(e){} MODE='pick'; PICK=null; draw(); };
 var cn=document.getElementById('islCan'); if(cn)cn.onclick=function(){ if(DPICK&&DPICK.free){ (I.dec=I.dec||[]).push([DPICK.k,DPICK.x,DPICK.y]); sv(); } MODE=null; PICK=null; DPICK=null; draw(); };
 var br=document.getElementById('islBr'); if(br)br.onclick=function(){ if(isle()===2){ swapIsle(); return; }
  if(I.bridge){ swapIsle(); return; } var nb=Object.keys(I.b).filter(function(k){ return ['home','garden'].indexOf(I.b[k])<0&&!(I.u[k]>Date.now()); }).length;
  if(lvInfo().L<BRIDGE_LV){ bubble('🌉 El puente a la Isla del Mar se abre en el nivel '+BRIDGE_LV+' de tu isla (estás en el '+lvInfo().L+')',3200); sayE('Sea Island'); return; }
  if((S.gems||0)<BRIDGE){ bubble('🌉 Arreglar el puente cuesta 💎 '+BRIDGE+'. ¡Te faltan '+(BRIDGE-(S.gems||0))+'!',3000); return; }
  if(window.confirm&&!confirm('¿Arreglar el puente a la Isla del Mar por '+BRIDGE+' 💎?'))return; S.gems-=BRIDGE; I.bridge=1; sv(); try{ sWin(); burst(90); }catch(e){} swapIsle(); };
 [].forEach.call(OV.querySelectorAll('.isl-tabs button'),function(t){ t.onclick=function(){ if(DPICK&&DPICK.free){ (I.dec=I.dec||[]).push([DPICK.k,DPICK.x,DPICK.y]); DPICK=null; } DTAB=t.dataset.t; draw(); }; });
 [].forEach.call(OV.querySelectorAll('.isl-cd.ow'),function(c){ c.onclick=function(){ var o=c.dataset.o, w=c.dataset.w, nm=OUTF[w].filter(function(x){ return x[0]===o; })[0][1]; I.wear=I.wear||{}; I.outf=I.outf||[];
  if(I.wear[w]===o){ I.wear[w]=null; sv(); draw(); return; }
  if(I.outf.indexOf(o)<0){ if((S.gems||0)<OUTP){ bubble('💎 Te faltan '+(OUTP-(S.gems||0))+' gemas'); try{sBad();}catch(e){} return; } S.gems-=OUTP; I.outf.push(o); try{ sGood(); }catch(e){} }
  I.wear[w]=o; sv(); draw(); sayE((w==='boy'?'Tobi':'Lola')+' is a '+nm+'!'); }; });
 var dc=document.getElementById('islDeco'); if(dc)dc.onclick=function(){ try{sTap();}catch(e){} MODE='deco'; DTAB='deco'; DPICK=null; draw(); bubble('🛍️ ¡Decorá tu isla! Elegí algo y tocá el pasto',2600); };
 [].forEach.call(OV.querySelectorAll('.isl-cd.dk'),function(c){ c.onclick=function(){ var k=c.dataset.d, D=DECOS[k]; if(c.dataset.lk){ bubble('⭐ Se desbloquea en el nivel '+c.dataset.lk+' de tu isla',2600); return; } if(DPICK&&DPICK.free){ (I.dec=I.dec||[]).push([DPICK.k,DPICK.x,DPICK.y]); }
  if((S.gems||0)<D[1]){ bubble('💎 Te faltan '+(D[1]-(S.gems||0))+' gemas. ¡Estudiá para ganar más!'); try{sBad();}catch(e){} return; } DPICK={k:k}; sayE(D[0]); draw(); }; });
 [].forEach.call(OV.querySelectorAll('.isl-o.mydeco'),function(o){ o.onclick=function(ev){ ev.stopPropagation(); var d=(I.dec||[])[+o.dataset.i], D=DECOS[d[0]];
  if(MODE==='deco'){ if(DPICK&&DPICK.free)I.dec.push([DPICK.k,DPICK.x,DPICK.y]); I.dec.splice(I.dec.indexOf(d),1); DPICK={k:d[0],free:true,x:d[1],y:d[2]}; sv(); draw(); bubble('✋ Tocá el pasto donde la querés poner'); return; }
  label(d[1],d[2],D[0]); sayE(D[0]); if(d[0]==='swing'||d[0]==='slide'){ walkTo(d[1],d[2]+3); setTimeout(function(){ var f=document.getElementById('islFox'); if(f){ f.classList.add('wee'); setTimeout(function(){ f.classList.remove('wee'); },1300); } sayE('Wheee!'); },900); } }; });
 [].forEach.call(OV.querySelectorAll('.isl-an'),function(e){ e.onclick=function(ev){ ev.stopPropagation(); var a=e.dataset.a, farm=e.classList.contains('farm'), F=farm?FARM[a]:PETS[a];
  e.classList.remove('hop'); void e.offsetWidth; e.classList.add('hop');
  if(farm&&F[2]&&Date.now()-I.farm[a]>=PROD){ I.farm[a]=Date.now(); S.gems=(S.gems||0)+1; addXP(2); I.prod=(I.prod||0)+1; sv(); try{sGood();}catch(_){} var x=parseFloat(e.style.left), y=parseFloat(e.style.top); pop(x,y-12,F[2]+' +1 💎'); sayE('The '+F[0]+' gives '+F[3]+'!'); setTimeout(function(){ draw(); checkMis(); },900); return; }
  if(!farm){ closeUp('pet:'+a); return; } var x=parseFloat(e.style.left), y=parseFloat(e.style.top); label(x,y,F[0]); pop(x,y-8,'💕'); sayE(farm?F[0]:'My '+F[0]+'!'); if(farm&&F[2])bubble(F[2]+' En '+left(PROD-(Date.now()-I.farm[a]))+' vas a poder juntar '+F[3]); }; });
 [].forEach.call(OV.querySelectorAll('.isl-cd:not(.dk):not(.ow)'),function(c){ c.onclick=function(){ var k=c.dataset.k, b=B[k];
  if(c.classList.contains('off')){ if((BLV[k]||1)>lvInfo().L){ bubble('⭐ Se desbloquea en el nivel '+BLV[k]+' de tu isla. ¡Construí, decorá y cumplí pedidos para subir!',3200); return; } if(b.need&&(S.prog||0)<b.need){ bubble('📖 Seguí con las lecciones para desbloquear el '+b.en); } else bubble('Ya tenés '+b.en+' ✔'); return; }
  if((S.gems||0)<b.p){ bubble('💎 Te faltan '+(b.p-(S.gems||0))+' gemas. ¡Estudiá para ganar más!'); try{sBad();}catch(e){} return; }
  PICK=k; MODE='place'; sayE(b.en); draw(); }; });
 [].forEach.call(OV.querySelectorAll('.isl-o'),function(o){ o.onclick=function(ev){ ev.stopPropagation(); var k=o.dataset.p, p=PLOTS[k], b=I.b[k];
  if(o.classList.contains('plot')){ if(MODE==='place'&&PICK)place(k); else { bubble('🔨 Tocá Construir para poner un edificio acá'); label(p[0],p[1],'empty lot'); sayE('empty lot'); } return; }
  if(o.classList.contains('site')){ var WT=[['We are building your '+B[b].en+'!','¡Estamos construyendo tu '+B[b].es.toLowerCase()+'!'],['Almost done!','¡Ya casi!'],['Hard work!','¡Mucho trabajo!'],['More bricks, please!','¡Más ladrillos, por favor!']], T=WT[(Math.random()*WT.length)|0];
   bubble('👷 "'+T[0]+'"<br><small>'+T[1]+' · Falta '+left(I.u[k]-Date.now())+' · 📖 cada lección adelanta 2 horas</small>',3600); sayE(T[0]); return; }
  if(o.classList.contains('deco')){ var nm=o.querySelector('img').src.split('/').pop().replace('.webp',''); var EN={tree:'tree',bench:'bench',lamp:'street lamp',fpink:'flowers',mail:'mailbox',pot:'flower pot',palm:'palm tree',rock:'rock'}[nm]||nm; label(parseFloat(o.style.left),parseFloat(o.style.top),EN); sayE(EN); return; }
  if(!b)return; walkTo(p[0],p[1]+6);
  if(b==='home'){ label(p[0],p[1],'pet house'); sayE('Pet house!'); setTimeout(goHome,700); return; }
  if(b==='garden'){ if(o.classList.contains('ripe'))harvest(k); else { label(p[0],p[1],'carrots'); sayE('The carrots are growing'); bubble('🥕 Las zanahorias están creciendo'); } return; }
  if(b==='bakery'&&I.bake&&I.bake.end<=Date.now()){ var R0=RECIPES[I.bake.i]; I.bake=null; I.baked=(I.baked||0)+1; addXP(5); S.stars=(S.stars||0)+3; try{ var P=pet(); P.nd.food=Math.min(100,(P.nd.food||0)+50); P.nd.love=Math.min(100,(P.nd.love||0)+25); }catch(e){} sv();
   try{ sWin(); burst(50); }catch(e){} pop(p[0],p[1]-20,'🧺 '+R0[1]+'!'); setTimeout(function(){ pop(p[0]+6,p[1]-28,'+3 ⭐ · 🐾 😋'); },350); sayE('Fresh '+R0[1]+' for my pet!'); bubble('🧺 ¡Tus '+R0[1]+' están listos! Se los llevaste a tu mascota 🐾 +3 ⭐',3000); setTimeout(draw,1300); return; }
  if(b==='fountain'){ if((S.gems||0)<3){ bubble('⛲ Tirá una moneda (3 💎) y pedí un deseo. ¡Te faltan gemas!'); sayE('wishing fountain'); return; }
   S.gems-=3; addXP(2); var r=Math.random(), msg; try{ sTap(); }catch(e){} pop(p[0],p[1]-22,'🪙');
   if(r<.15){ try{ albGift(); }catch(e){} msg='📒 ¡Un sobre de figuritas!'; } else if(r<.45){ var fr=['fpink','fyel','pot','tree','palm','bath'][(Math.random()*6)|0]; (I.dec=I.dec||[]).push([fr,Math.round((p[0]+(Math.random()<.5?-14:14))*10)/10,p[1]+6]); msg='🌸 ¡Apareció un '+DECOS[fr][0]+' al lado de la fuente!'; }
   else { S.stars=(S.stars||0)+4; msg='⭐ ¡+4 estrellas!'; } sv(); setTimeout(function(){ try{ sWin(); burst(40); }catch(e){} sayE('Your wish came true!'); bubble('✨ Your wish came true! <br><small>'+msg+'</small>',3200); draw(); },700); return; }
  if(b==='chest'){ var td=new Date().toDateString(); if(I.chest!==td){ I.chest=td; I.chestN=(I.chestN||0)+1; addXP(3); setTimeout(checkMis,1400); S.gems=(S.gems||0)+3; sv(); try{ sWin(); }catch(e){} pop(p[0],p[1]-20,'💰 +3 💎'); sayE('Treasure!'); bubble('🏴‍☠️ ¡Tesoro! Volvé mañana para abrirlo de nuevo',2600); setTimeout(draw,1200); } else { label(p[0],p[1],'treasure chest'); sayE('treasure chest'); bubble('🏴‍☠️ Ya abriste el tesoro hoy. ¡Volvé mañana!'); } return; }
  if(ROOM[b]){ if(window.__islEnt)return; window.__islEnt=1; o.classList.add('tap'); try{ sTap(); }catch(_){} label(p[0],p[1],B[b].en); sayE(B[b].en); setTimeout(function(){ window.__islEnt=0; o.classList.remove('tap'); enter(b); },260); return; } /* dueño 8/12: entra al primer toque y nunca abre dos veces */
  label(p[0],p[1],B[b].en); sayE(B[b].en); bubble(B[b].es+' = <b>'+B[b].en+'</b>',2200); }; });
 var gr=document.getElementById('islGr'); if(gr)gr.onclick=function(ev){ var r=OV.querySelector('.isl-w').getBoundingClientRect(), x=(ev.clientX-r.left)/r.width*100, y=(ev.clientY-r.top)/r.height*100;
  if(MODE==='deco'&&DPICK){ var D=DECOS[DPICK.k]; y=y+6; if(!DPICK.free){ if((S.gems||0)<D[1]){ bubble('💎 Te faltan gemas'); return; } S.gems-=D[1]; try{sGood();}catch(e){} }
   if(!DPICK.free){ I.decN=(I.decN||0)+1; addXP(5); } (I.dec=I.dec||[]).push([DPICK.k,Math.round(x*10)/10,Math.round(y*10)/10]); var k2=DPICK.k; setTimeout(checkMis,600); DPICK=DPICK.free?null:{k:k2}; sv(); draw(); pop(x,y-10,'✨'); sayE(D[0]); return; }
  if(MODE)return; walkTo((ev.clientX-r.left)/r.width*100,(ev.clientY-r.top)/r.height*100); };
 [['islBoy','Tobi'],['islGirl','Lola']].forEach(function(x,i){ var e=document.getElementById(x[0]); if(e)e.onclick=function(ev){ ev.stopPropagation(); var T=TALK[(Math.random()*TALK.length)|0]; if(i===0&&!st().ta){ T=TALK[0]; } var wo=wearOf(i?'girl':'boy'); if(wo&&Math.random()<.6){ var nmw=OUTF[i?'girl':'boy'].filter(function(z){ return z[0]===wo; })[0][1]; T=['Look! I am a '+nmw+'!','¡Mirá! Soy '+nmw+'']; }
   var I2=st(); I2.talk++; if(i===0)I2.ta=1; sv(); checkMis(); closeUp(i?'lola':'tobi'); if(!ordPending(i?'lola':'tobi'))setTimeout(function(){ var sy=document.getElementById('cuSay'); if(sy){ sy.innerHTML='<b>'+x[1]+':</b> "'+T[0]+'"<br><small>'+T[1]+'</small>'; sy.classList.add('on'); setTimeout(function(){ sy.classList.remove('on'); },2600); } sayE(T[0]); },700); }; }); }
/* 💖 PRIMER PLANO (dueño 5/12): tocar a Lola, Tobi o una mascota adoptada → se ve grande, con ropa, accesorios, comida y juguetes. Todo con gemas.
   Estado: S.isl.cw[id] = {own:[acc], on:{pos:acc}, toys:[], hap, t} */
var CU_FOOD=[['f_cookie','cookie',3],['f_donut','donut',4],['f_cupcake','cupcake',5],['ic_cone','ice cream',5],['f_cake','cake',8],['m_bread','bread',3]];
var CU_TOYS=[['⚽','ball',8],['🎈','balloon',6],['🧸','teddy bear',12],['🪀','yo-yo',8],['🪁','kite',10],['🎨','paint set',12]];
var CU_POS={head:[50,11,46],eyes:[50,25,34],neck:[50,47,30],hand:[80,60,26],back:[50,45,62]};
var CU_POSA={head:[52,12,44],eyes:[52,30,34],neck:[50,60,30],hand:[80,72,24],back:[50,52,60]};
/* ajuste por accesorio (dueño 10/12: la medalla quedaba enorme y sobre el brazo): k = Lola/Tobi (caminan de perfil, el pecho está a la derecha), a = mascotas */
var CU_ADJ={medal:{k:[67,56,16],a:[50,64,22]},scarf:{k:[63,47,26]}};
function cw(id){ var I=st(); I.cw=I.cw||{}; if(!I.cw[id])I.cw[id]={own:[],on:{},toys:[],hap:60,t:Date.now()}; return I.cw[id]; }
function hap(c){ return Math.max(0,Math.min(100,Math.round(c.hap-(Date.now()-c.t)/(4*3600e3)*10))); }
function setHap(c,v){ c.hap=Math.max(0,Math.min(100,v)); c.t=Date.now(); }
function cuPrice(a){ return Math.max(8,Math.round((a.p||60)/5)); }
/* 📜 PEDIDOS DIARIOS (dueño 5/12): cada día Lola y Tobi piden 2 cosas en inglés (comida, un accesorio para ponerse o jugar con un juguete).
   Se cumple desde su primer plano. Premio: +18 💎 y +3 ⭐ (más de lo que se gasta, para que valga la pena). */
var ORD_ACC=['cap','bow','flower','crown','scarf','balloon','umbrella','medal','cape','tiara'], ORD_PAY=25;
function art(w){ return /^[aeiou]/.test(w)?'an '+w:'a '+w; }
function orders(){ var I=st(), d=new Date().toDateString(); if(!I.ord||I.ord.day!==d){ I.ord={day:d};
  ['lola','tobi'].forEach(function(id,j){ var f=CU_FOOD[(Math.random()*CU_FOOD.length)|0], o2=Math.random()<.6?{t:'a',k:ORD_ACC[(Math.random()*ORD_ACC.length)|0]}:{t:'t',k:CU_TOYS[(Math.random()*CU_TOYS.length)|0][1]};
   I.ord[id]={items:[{t:'f',k:f[0]},o2],done:[false,false],ok:false}; }); sv(); } return I.ord; }
function ordName(it){ if(it.t==='f'){ var F=CU_FOOD.filter(function(x){ return x[0]===it.k; })[0]; return F[1]; } if(it.t==='a'){ var a=(window.ACC||[]).filter(function(x){ return x.id===it.k; })[0]; return a?a.en:it.k; } return it.k; }
function ordIcon(it){ if(it.t==='f')return '<img src="'+A+it.k+'.webp" alt="">'; if(it.t==='a'){ var a=(window.ACC||[]).filter(function(x){ return x.id===it.k; })[0]; return a?accIcon(a):'🎀'; } var T=CU_TOYS.filter(function(x){ return x[1]===it.k; })[0]; return T?T[0]:'⚽'; }
function ordPhrase(O){ var a=O.items[0], b=O.items[1], s1=art(ordName(a)), en, es;
 if(b.t==='t'){ en='I want '+s1+', and let\'s play with the '+ordName(b)+'!'; es='Quiero: '+ordName(a)+' · y jugar con: '+ordName(b); }
 else { en='I want '+s1+' and '+art(ordName(b))+' to wear, please!'; es='Quiero: '+ordName(a)+' · y ponerme: '+ordName(b); }
 return [en,es]; }
function ordPending(id){ var O=orders()[id]; return O&&!O.ok; }
function ordTick(id,t,k,cb){ var O=orders()[id]; if(!O||O.ok)return; var hit=false; O.items.forEach(function(it,i){ if(!O.done[i]&&it.t===t&&it.k===k){ O.done[i]=true; hit=true; } });
 if(!hit)return; if(O.done.every(Boolean)){ O.ok=true; addXP(15); S.gems=(S.gems||0)+ORD_PAY; S.stars=(S.stars||0)+3; var I=st(); I.ordN=(I.ordN||0)+1; sv(); cb&&cb(true); setTimeout(checkMis,700); try{ var e=document.querySelector('.isl-mis em'), M=mis(); if(e&&M.k==='ord')e.textContent=Math.min(M.n,misProg())+'/'+M.n; }catch(x){} } else { sv(); cb&&cb(false); } }
function closeUp(id){ var I=st(), C=cw(id), kid=id==='tobi'||id==='lola', w=id==='tobi'?'boy':'girl', pk=kid?null:id.split(':')[1];
 var NAME=kid?(id==='tobi'?'Tobi':'Lola'):PETS[pk][0], tab=kid?'wear':'acc';
 var CV=document.createElement('div'); CV.className='isl-cu'; document.body.appendChild(CV);
 function img(){ return A+(kid?(wearOf(w)||w+'0'):'a_'+pk)+'.webp'; }
 function accHTML(){ var P=kid?CU_POS:CU_POSA; return Object.keys(C.on).map(function(pos){ var a=window.ACC&&ACC.filter(function(x){ return x.id===C.on[pos]; })[0]; var q=P[pos], J=a&&CU_ADJ[a.id]; if(J&&(kid?J.k:J.a))q=kid?J.k:J.a; if(!a||!q)return ''; return '<i class="cu-acc '+pos+'" data-w="'+q[2]+'" style="left:'+q[0]+'%;top:'+q[1]+'%;width:'+q[2]+'%">'+accIcon(a)+'</i>'; }).join(''); }
 function draw2(){ var hp=hap(C), list='';
  if(tab==='wear')list=OUTF[w].map(function(o){ var own=(I.outf||[]).indexOf(o[0])>=0, on=wearOf(w)===o[0]; return '<button class="cu-it'+(on?' on':'')+'" data-k="w:'+o[0]+'"><img src="'+A+o[0]+'.webp" alt=""><small>'+o[1]+'</small><b>'+(on?'✔':own?'Poner':'💎 '+OUTP)+'</b></button>'; }).join('');
  if(tab==='acc')list=(window.ACC||[]).filter(function(a){ return CU_POS[a.pos]&&!a.st; }).map(function(a){ var own=C.own.indexOf(a.id)>=0, on=C.on[a.pos]===a.id; return '<button class="cu-it'+(on?' on':'')+'" data-k="a:'+a.id+'"><span class="cu-ic">'+accIcon(a)+'</span><small>'+a.en+'</small><b>'+(on?'✔':own?'Poner':'💎 '+cuPrice(a))+'</b></button>'; }).join('');
  if(tab==='food')list=CU_FOOD.map(function(f){ return '<button class="cu-it" data-k="f:'+f[0]+'"><img src="'+A+f[0]+'.webp" alt=""><small>'+f[1]+'</small><b>💎 '+f[2]+'</b></button>'; }).join('');
  if(tab==='toy')list=CU_TOYS.map(function(t){ var own=C.toys.indexOf(t[1])>=0; return '<button class="cu-it" data-k="t:'+t[1]+'"><span class="cu-ic">'+t[0]+'</span><small>'+t[1]+'</small><b>'+(own?'▶ Jugar':'💎 '+t[2])+'</b></button>'; }).join('');
  CV.innerHTML='<div class="cu-top"><button class="isl-x" id="cuX">←</button><div class="isl-nm">'+(kid?'':'🐾 ')+NAME+'</div><div class="isl-gm" id="cuGm">💎 '+(S.gems||0)+'</div></div>'
   +(kid?ordBanner():'')+'<div class="cu-stage"><div class="cu-fig" id="cuFig"><img class="cu-im" src="'+img()+'" alt="">'+accHTML()+'</div><div class="cu-fx" id="cuFx"></div></div>'
   +'<div class="cu-hap"><span>'+(hp>70?'😄':hp>40?'🙂':'😢')+'</span><div><i style="width:'+hp+'%"></i></div><b>'+hp+'%</b></div><div class="isl-say" id="cuSay"></div>'
   +'<div class="cu-pan"><div class="isl-tabs">'+(kid?'<button data-t="wear" class="'+(tab==='wear'?'on':'')+'">👕 Ropa</button>':'')+'<button data-t="acc" class="'+(tab==='acc'?'on':'')+'">🎀 Accesorios</button><button data-t="food" class="'+(tab==='food'?'on':'')+'">🍎 Comida</button><button data-t="toy" class="'+(tab==='toy'?'on':'')+'">⚽ Jugar</button></div><div class="cu-grid">'+list+'</div></div>';
  var fg=CV.querySelector('#cuFig'), im=fg.querySelector('img'); function sz(){ var H=fg.parentNode.clientHeight*0.96, r=(im.naturalWidth||3)/(im.naturalHeight||4), Wd=Math.min(H*r,CV.clientWidth*0.9); fg.style.width=Wd+'px'; fg.style.height=(Wd/r)+'px'; [].forEach.call(fg.querySelectorAll('.cu-acc'),function(a){ a.style.fontSize=(Wd*a.dataset.w/100*0.85)+'px'; }); } if(im.complete)sz(); else im.onload=sz;
  CV.querySelector('#cuX').onclick=function(){ CV.remove(); if(OV){ draw(); setTimeout(checkMis,350); } };
  [].forEach.call(CV.querySelectorAll('.isl-tabs button'),function(b){ b.onclick=function(){ tab=b.dataset.t; try{sTap();}catch(e){} draw2(); }; });
  CV.querySelector('#cuFig').onclick=function(){ var T=kid?['Hi! I am '+NAME+'!','¡Hola! Soy '+NAME+'!']:['Meow! I love you!','¡Te quiero!']; if(!kid&&pk==='puppy')T=['Woof! I love you!','¡Te quiero!']; if(!kid&&pk==='parrot')T=['Hello! Hello!','¡Hola! ¡Hola!']; jump(); fx('💕'); sayE(T[0]); say2('"'+T[0]+'"<br><small>'+T[1]+'</small>'); setHap(C,hap(C)+2); sv(); };
  [].forEach.call(CV.querySelectorAll('.cu-it'),function(b){ b.onclick=function(){ act(b.dataset.k,b); }; }); }
 function ordBanner(){ var O=orders()[id]; if(!O)return ''; var P=ordPhrase(O);
  if(O.ok)return '<div class="cu-ord ok"><b>✔ ¡Pedido cumplido!</b><small>Thank you! Volvé mañana por otro</small></div>';
  return '<div class="cu-ord" id="cuOrd"><div class="cu-oi">'+O.items.map(function(it,i){ return '<span class="'+(O.done[i]?'dn':'')+'">'+ordIcon(it)+(O.done[i]?'<em>✔</em>':'')+'</span>'; }).join('')+'</div><div><b>📜 "'+P[0]+'"</b><small>'+P[1]+' · 🎁 +'+ORD_PAY+' 💎 +3 ⭐</small></div></div>'; }
 function tick(t,k){ if(!kid)return; ordTick(id,t,k,function(all){ setTimeout(function(){ draw2(); if(all){ try{ sWin(); burst(90); }catch(e){} sayE('Thank you! You are the best!'); say2('🎉 "Thank you! You are the best!"<br><small>+'+ORD_PAY+' 💎 +3 ⭐</small>'); fx('💖'); } else { try{ sGood(); }catch(e){} } },450); }); }
 function say2(t){ var e=document.getElementById('cuSay'); if(!e)return; e.innerHTML=t; e.classList.add('on'); clearTimeout(say2.t); say2.t=setTimeout(function(){ e.classList.remove('on'); },2400); }
 function jump(){ var f=document.getElementById('cuFig'); f.classList.remove('jmp'); void f.offsetWidth; f.classList.add('jmp'); }
 function fx(t,src){ var b=document.getElementById('cuFx'); for(var i=0;i<5;i++){ var e=document.createElement('i'); e.innerHTML=src?'<img src="'+src+'" alt="">':t; e.style.left=(30+Math.random()*40)+'%'; e.style.animationDelay=(i*0.12)+'s'; b.appendChild(e); (function(e){ setTimeout(function(){ e.remove(); },1600); })(e); } }
 function pay(n){ if((S.gems||0)<n){ say2('💎 Te faltan '+(n-(S.gems||0))+' gemas. ¡Estudiá para ganar más!'); try{sBad();}catch(e){} return false; } S.gems-=n; return true; }
 function act(k,el){ var t=k.split(':')[0], v=k.slice(2);
  if(t==='w'){ var o=OUTF[w].filter(function(x){ return x[0]===v; })[0]; I.wear=I.wear||{}; I.outf=I.outf||[]; if(I.wear[w]===v){ I.wear[w]=null; sv(); draw2(); return; }
   if(I.outf.indexOf(v)<0){ if(!pay(OUTP))return; I.outf.push(v); } I.wear[w]=v; setHap(C,hap(C)+10); sv(); draw2(); jump(); fx('✨'); sayE('Look! I am a '+o[1]+'!'); say2('"Look! I am a '+o[1]+'!"'); return; }
  if(t==='a'){ var a=ACC.filter(function(x){ return x.id===v; })[0]; if(C.on[a.pos]===v){ delete C.on[a.pos]; sv(); draw2(); return; }
   if(C.own.indexOf(v)<0){ if(!pay(cuPrice(a)))return; C.own.push(v); } C.on[a.pos]=v; setHap(C,hap(C)+8); addXP(3); sv(); draw2(); tick('a',v); jump(); fx('✨'); sayE('A '+a.en+'! Thank you!'); say2('"A '+a.en+'! Thank you!"<br><small>'+cap1(a.es)+'</small>'); return; }
  if(t==='f'){ var F=CU_FOOD.filter(function(x){ return x[0]===v; })[0]; if(!pay(F[2]))return; setHap(C,hap(C)+15); addXP(2); sv(); draw2(); tick('f',v); jump(); fx('',A+F[0]+'.webp'); setTimeout(function(){ fx('😋'); },500); try{sGood();}catch(e){} sayE('Yummy! I love '+F[1]+'!'); say2('"Yummy! I love '+F[1]+'!"<br><small>¡Rico! Me encanta</small>'); return; }
  if(t==='t'){ var T=CU_TOYS.filter(function(x){ return x[1]===v; })[0];
   if(C.toys.indexOf(v)<0){ if(!pay(T[2]))return; C.toys.push(v); sv(); draw2(); try{sWin();}catch(e){} sayE('A new '+v+'!'); say2('🎁 ¡Juguete nuevo! Tocá ▶ Jugar'); return; }
   setHap(C,hap(C)+12); addXP(2); sv(); draw2(); tick('t',v); var f=document.getElementById('cuFig'); f.classList.remove('play'); void f.offsetWidth; f.classList.add('play'); fx(T[0]); try{sTap();}catch(e){} sayE('Let\'s play with the '+v+'!'); say2('"Let\'s play with the '+v+'!"<br><small>¡Juguemos!</small>'); } }
 if(kid){ var O0=orders()[id]; if(O0&&!O0.ok)O0.items.forEach(function(it){ if(it.t==='a'&&C.on&&Object.keys(C.on).some(function(p){ return C.on[p]===it.k; }))ordTick(id,'a',it.k); }); }
 draw2(); var hi=kid&&ordPending(id)?ordPhrase(orders()[id])[0]:kid?'Hi! I am '+NAME+'!':pk==='puppy'?'Woof woof!':pk==='kitten'?'Meow!':'Hello!'; sayE(hi); }
function goHome(){ close(); try{ openHome(); }catch(e){} }
function place(k){ var I=st(), b=B[PICK]; if((S.gems||0)<b.p){ bubble('💎 Te faltan gemas'); return; } S.gems-=b.p; addXP(20); I.b[k]=PICK; if(isle()===2)I.build2=(I.build2||0)+1; if(!I.us)I.us={}; I.us[k]=Date.now(); I.u[k]=Date.now()+b.d*DAY; I.built++; var nm=b.en; MODE=null; PICK=null; sv();
 snd(300,.1,'square',.06,0); snd(400,.1,'square',.06,.15); snd(300,.1,'square',.06,.3); sayE('Let\'s build a '+nm+'!'); draw(); bubble('🏗️ Construyendo: <b>'+nm+'</b><br><small>Tarda '+b.d+' día'+(b.d>1?'s':'')+'. ¡Cada lección que terminás la adelanta 2 horas! 📖</small>',4200); checkMis(); }
function harvest(k){ var I=st(), p=PLOTS[k]; I.h=Date.now(); I.car+=3; addXP(3); S.gems=(S.gems||0)+2; sv(); try{sGood();}catch(e){} sayE('Three carrots!'); pop(p[0],p[1]-10,'+3 🥕'); setTimeout(function(){ pop(p[0]+8,p[1]-18,'+2 💎'); },300);
 var w=OV.querySelector('.isl-w'); for(var i=0;i<3;i++){ var c=document.createElement('img'); c.src=A+'harvest.webp'; c.className='isl-fly'; c.style.left=p[0]+'%'; c.style.top=p[1]+'%'; w.appendChild(c); (function(c,i){ setTimeout(function(){ c.style.left='88%'; c.style.top='12%'; c.style.opacity='.2'; },60+i*120); setTimeout(function(){ c.remove(); },1200); })(c,i); }
 setTimeout(function(){ draw(); checkMis(); },1150); }
function checkMis(){ var I=st(), done=0;
 /* revisa las misiones de LAS DOS islas: un contador (decoraciones, pedidos…) puede subir estando en la otra isla */
 [1,2].forEach(function(n){ if(n===2&&!I.bridge)return; var L=n===2?MIS2:MIS, Q=n===2?(I.m2||(I.m2={i:0,base:0})):I.m; if(!Q)return;
  if(n===2)skipSea(); else skipMain(); var M=L[Q.i%L.length]; if(cnt(M.k)-Q.base>=M.n){ S.gems=(S.gems||0)+10; addXP(10); Q.i++; Q.base=cnt(L[Q.i%L.length].k); done++; } });
 if(done){ sv(); setTimeout(function(){ try{ sWin(); burst(60); }catch(e){} bubble('🎉 ¡Misión cumplida! +'+(10*done)+' 💎',2600); sayE('Mission complete!'); draw(); },400); }
 else { var M=mis(), e=document.querySelector('.isl-mis em'); if(e)e.textContent=misProg()+'/'+M.n; } }
function walkTo(x,y){ var f=document.getElementById('islFox'); if(!f)return; x=Math.max(8,Math.min(92,x)); y=Math.max(40,Math.min(80,y)); var cx=parseFloat(f.style.left), cy=parseFloat(f.style.top), d=Math.hypot(x-cx,y-cy), ms=Math.max(300,d*45);
 f.style.transition='left '+ms+'ms linear,top '+ms+'ms linear'; f.classList.toggle('flip',x<cx); f.style.left=x+'%'; f.style.top=y+'%'; FOX=[x,y]; var im=f.querySelector('img'), fr=0;
 clearInterval(walkTo.t); walkTo.t=setInterval(function(){ fr=(fr+1)%4; im.src=A+'fox'+fr+'.webp'; },140); setTimeout(function(){ clearInterval(walkTo.t); im.src=A+'fox0.webp'; },ms); }
function workers(){ [].forEach.call(OV.querySelectorAll('.isl-wk'),function(e){ var im=e.querySelector('img'), w=e.dataset.w, f=0; var t=setInterval(function(){ if(!document.body.contains(e))return clearInterval(t); f=(f+1)%4; im.src=A+'w_'+w+f+'.webp'; e.classList.remove('hop'); void e.offsetWidth; e.classList.add('hop'); if(w==='b'&&f===0)snd(500+Math.random()*200,.04,'square',.03,0); },900+Math.random()*400); }); }
function petsWalk(){ [].forEach.call(OV.querySelectorAll('.isl-an.pet'),function(e){ function step(){ if(!document.body.contains(e))return; var x=15+Math.random()*70, y=50+Math.random()*24, cx=parseFloat(e.style.left); e.classList.toggle('flip',x<cx); e.style.left=x+'%'; e.style.top=y+'%'; setTimeout(step,3500+Math.random()*3000); } setTimeout(step,800+Math.random()*2000); }); }
function walkers(){ [['islBoy','boy',[[30,60],[40,57],[36,66]]],['islGirl','girl',[[66,56],[60,62],[70,60]]]].forEach(function(x){ var e=document.getElementById(x[0]); if(!e)return; var i=0, im=e.querySelector('img'), fr=0;
  function step(){ if(!document.body.contains(e))return; i=(i+1)%x[2].length; var p=x[2][i], cx=parseFloat(e.style.left); e.classList.toggle('flip',p[0]<cx); e.style.left=p[0]+'%'; e.style.top=p[1]+'%'; var t=setInterval(function(){ fr=1-fr; if(!wearOf(x[1]))im.src=A+x[1]+fr+'.webp'; else e.classList.toggle('bnc'); },220); setTimeout(function(){ clearInterval(t); setTimeout(step,1800+Math.random()*2500); },2600); }
  setTimeout(step,1000+Math.random()*1500); }); }
function tick(){ if(!OV){ clearInterval(TK); return; } var I=st(), now=Date.now(), redraw=false;
 [].forEach.call(OV.querySelectorAll('[data-u]'),function(e){ var u=I.u[e.dataset.u]; if(!u||u<=now){ redraw=true; } else e.textContent='🏗️ '+left(u-now); });
 if(redraw){ var done=Object.keys(I.u).filter(function(k){ return I.u[k]<=now; }); done.forEach(function(k){ delete I.u[k]; }); sv(); if(MODE)return; draw(); done.forEach(function(k){ var p=PLOTS[k]; pop(p[0],p[1]-12,'✨ '+B[I.b[k]].en+'!'); sayE('The '+B[I.b[k]].en+' is ready!'); }); try{sWin();}catch(e){} }
 var bk=OV.querySelector('[data-bk]'); if(bk&&I.bake){ if(I.bake.end<=now){ if(!MODE)draw(); } else bk.textContent='🔥 '+left(I.bake.end-now); }
 var g=OV.querySelector('[data-g]'); if(g&&now-I.h>=GROW&&!MODE)draw(); }

/* 🚪 ADENTRO DE LOS EDIFICIOS (dueño 3/12): cada uno tiene su actividad con las palabras de su tema. 3 rondas; +5 💎 la primera visita del día. */
var ROOM={
 bakery:{bg:'in_bakery',who:'bear',items:[['f_bread','bread'],['f_baguette','baguette'],['f_croissant','croissant'],['f_cupcake','cupcake'],['f_cookie','cookie'],['f_cake','cake'],['f_donut','donut'],['f_muffin','muffin'],['f_pie','pie']],
  ask:function(x,n){ return n>1?['Can I have two '+x+'s, please?','¿Me das dos '+x+'s?']:['Can I have a '+x+', please?','¿Me das un '+x+'?']; },many:true},
 school:{bg:'in_school',who:'owl',items:[['s_pencil','pencil'],['s_eraser','eraser'],['s_ruler','ruler'],['s_scissors','scissors'],['s_glue','glue'],['s_book','book'],['s_notebook','notebook'],['s_backpack','backpack'],['s_crayons','crayons'],['s_globe','globe']],
  ask:function(x){ return ['Find the '+x+'!','¡Encontrá: '+x+'!']; }},
 petshop:{bg:'in_petshop',who:'boy',items:[['a_kitten','kitten'],['a_puppy','puppy'],['a_bunny','bunny'],['a_hamster','hamster'],['a_parrot','parrot']],
  ask:function(x){ return ['I want a '+x+', please!','¡Quiero un '+x+'!']; }},
 barn:{bg:'in_barn',who:'girl',items:[['a_cow','cow','Moo'],['a_pig','pig','Oink oink'],['a_sheep','sheep','Baa'],['a_horse','horse','Neigh'],['a_chicken','chicken','Cluck cluck']],
  ask:function(x,n,it){ return ['Who says "'+it[2]+'"?','¿Quién dice "'+it[2]+'"?']; },snd:true}};
/* 🆕 interiores nuevos (dueño 5/12) */
ROOM.dive={bg:'in_dive',who:'boy',items:[['d_mask','diving mask'],['d_fins','flippers'],['d_snorkel','snorkel'],['d_board','surfboard'],['d_glasses','sunglasses']],ask:function(x){ return ['Give me the '+x+', please!','¡Dame: '+x+'!']; }};
ROOM.food={bg:'in_food',who:'girl',items:[['d_fishchips','fish and chips'],['d_shrimp','shrimp'],['d_lobster','lobster'],['q_crab','crab'],['m_bread','bread']],ask:function(x){ return ['Can I have the '+x+', please?','¿Me das: '+x+'?']; }};
ROOM.surf={bg:'in_surf',who:'boy',items:[['d_board','surfboard'],['d_hat','sun hat'],['d_glasses','sunglasses'],['d_flipflops','flip-flops'],['d_fins','flippers']],ask:function(x){ return ['I want the '+x+'!','¡Quiero: '+x+'!']; }};
ROOM.aqua={bg:'in_aqua',who:'peng',items:[['q_clown','clownfish'],['q_octo','octopus'],['q_seahorse','seahorse'],['q_jelly','jellyfish'],['q_turtle','sea turtle'],['q_star','starfish'],['q_crab','crab']],ask:function(x){ return ['Feed the '+x+'!','¡Dale de comer: '+x+'!']; },tank:true};
ROOM.light={bg:'in_light',who:'turt',find:true,items:[['l_boat','sailboat'],['l_whale','whale'],['l_dolphin','dolphin'],['l_pirate','pirate ship'],['l_gull','seagull'],['l_bottle','bottle'],['l_buoy','buoy'],['l_isle','little island'],['l_sub','submarine']],ask:function(x){ return ['Find the '+x+'!','🔭 ¡Encontrá: '+x+'!']; }};
ROOM.blight=ROOM.light;
/* 🆕 interiores de la Isla del Mar (dueño 6/12): castillo de arena, vóley, muelle, pesca y casa de playa */
ROOM.castle={bg:'in_castle',who:'girl',seq:function(){ var top=shuffle([['c_door','door','Add a door!','¡Poné una puerta!'],['c_flag','flag','Put a flag on top!','¡Poné una banderita arriba!'],['c_shell','shell','Decorate it with a shell!','¡Decoralo con un caracol!']]).slice(0,2);
  return {q:['Let\'s build a sandcastle!','¡Hagamos un castillo de arena!'],steps:[['c_shovel','shovel','Dig with the shovel!','¡Cavá con la palita!'],['c_bucket','bucket','Fill the bucket with sand!','¡Llená el balde de arena!'],['c_tower','tower','Make a tower!','¡Hacé una torre!']].concat(top)}; },
 items:[['c_bucket','bucket'],['c_shovel','shovel'],['c_tower','tower'],['c_flag','flag'],['c_shell','shell'],['c_door','door']],rounds:2};
ROOM.volley={bg:'in_volley',who:'boy',items:[['v_ball','volleyball'],['v_whistle','whistle'],['v_towel','towel'],['v_bottle','water bottle'],['v_cap','cap'],['v_sunscreen','sunscreen']],ask:function(x){ return ['Pass me the '+x+', please!','¡Pasame: '+x+'!']; }};
ROOM.dock={bg:'in_dock',who:'turt',find:true,spots:[[24,36],[68,34],[26,58],[68,56],[36,22],[62,22]],items:[['b_row','rowboat'],['b_canoe','canoe'],['b_kayak','kayak'],['b_motor','motorboat'],['b_sail','sailboat'],['b_ferry','ferry']],ask:function(x){ return ['Get on the '+x+'!','¡Subite: '+x+'!']; }};
ROOM.fish={bg:'in_fish',who:'peng',find:true,spots:[[24,62],[44,68],[62,60],[68,76],[28,84],[48,88],[66,90]],items:[['k_fish','fish'],['k_boot','old boot'],['k_tire','old tire'],['k_weed','seaweed'],['q_crab','crab'],['q_star','starfish'],['l_bottle','bottle']],ask:function(x){ return ['Catch the '+x+'!','¡Pescá: '+x+'!']; }};
ROOM.bhouse={bg:'in_bhouse',who:'girl',find:true,spots:[[24,74],[45,82],[66,76],[68,56],[24,52],[66,40]],items:[['h_bed','bed'],['h_sofa','armchair'],['h_lamp','lamp'],['h_hammock','hammock'],['h_mirror','mirror'],['h_clock','clock']],ask:function(x){ return ['Where is the '+x+'?','¿Dónde está: '+x+'?']; }};
ROOM.ice={bg:'in_ice',who:'seal',seq:function(){ var base=Math.random()<.5?['ic_cone','cone']:['ic_cup','cup'], sc=shuffle([['ic_straw','strawberry'],['ic_choc','chocolate'],['ic_van','vanilla'],['ic_mint','mint']]).slice(0,2), tp=shuffle([['ic_spr','sprinkles'],['ic_cherry','cherry'],['ic_sauce','chocolate sauce']])[0];
  var ES={strawberry:'frutilla',chocolate:'chocolate',vanilla:'vainilla',mint:'menta',sprinkles:'confites',cherry:'cereza','chocolate sauce':'salsa de chocolate'};
  return {q:['A '+base[1]+' with '+sc[0][1]+' and '+sc[1][1]+', and '+tp[1]+' on top, please!','Un '+(base[1]==='cone'?'cucurucho':'vasito')+' de '+ES[sc[0][1]]+' y '+ES[sc[1][1]]+', con '+ES[tp[1]]+' arriba'],steps:[base,sc[0],sc[1],tp]}; },
 items:[['ic_cone','cone'],['ic_cup','cup'],['ic_straw','strawberry'],['ic_choc','chocolate'],['ic_van','vanilla'],['ic_mint','mint'],['ic_spr','sprinkles'],['ic_cherry','cherry'],['ic_sauce','chocolate sauce']]};
ROOM.mill={bg:'in_mill',who:'mouse',seq:function(){ return {q:['Let\'s make flour!','¡Hagamos harina!'],steps:[['m_wheat','wheat','Bring the wheat!','¡Traé el trigo!'],['m_stone','millstone','Put it on the millstone!','¡Ponelo en la piedra!'],['m_bucket','bucket','Now the bucket!','¡Ahora el balde!'],['m_flour','flour','Fill the flour bag!','¡Llená la bolsa de harina!']]}; },
 items:[['m_wheat','wheat'],['m_stone','millstone'],['m_bucket','bucket'],['m_flour','flour'],['m_grain','grain'],['m_bread','bread']],rounds:2};
var TANK=[['q_clown','clownfish',15],['q_seahorse','seahorse',20],['q_star','starfish',15],['q_jelly','jellyfish',25],['q_octo','octopus',30],['q_turtle','sea turtle',35],['q_shark','shark',40],['q_whale','whale',50]];
var WHO={peng:['q_peng','q_peng','q_peng','q_peng'],turt:['l_turtle','l_turtle','l_turtle','l_turtle'],seal:['ic_seal','ic_seal','ic_seal','ic_seal'],mouse:['m_mouse0','m_mouse1','m_mouse0','m_mouse2'],bear:['bear0','bear1','bear2','bear3'],owl:['s_owl','s_owl','s_owl','s_owl'],boy:['boy0','boy1','boy0','boy1'],girl:['girl0','girl1','girl0','girl1']};
function enter(b){ var R=ROOM[b], I=st(); if(!R||document.querySelector('.isl-room'))return; var RV=document.createElement('div'); RV.className='isl-room'+(R.find?' find':'')+(R.seq?' seq':''); var W=fit(); var round=0, need=0, got=0, cur=null, fails=0;
 var pick=R.seq?R.items.slice():shuffle(R.items).slice(0,R.find?7:R.many?6:5), steps=null, si=0, ROUNDS=R.rounds||3;
 RV.innerHTML='<div class="isl-rw" style="width:'+W+'px;height:'+(W*16/9)+'px"><div class="isl-rbg" style="background-image:url('+A+R.bg+'.jpg)"></div>'
  +'<div class="isl-who"><img id="irWho" src="'+A+WHO[R.who][0]+'.webp" alt=""><div class="isl-ask" id="irAsk"></div></div>'
  +'<div class="isl-tank" id="irTank"></div><div class="isl-findl" id="irFind"></div><div class="isl-shelf" id="irShelf"></div><div class="isl-bask" id="irBask"></div><div class="isl-rst" id="irSt"></div></div>'
  +'<div class="isl-top"><button class="isl-x" id="irX">←</button><div class="isl-nm">'+(window.uiLang&&uiLang()==='en'?B[b].en:B[b].es)+'</div><div class="isl-gm" id="irGm">💎 '+(S.gems||0)+'</div></div><div class="isl-say" id="irSay"></div>'+(RSHOP[b]?'<button class="isl-rsb" id="irShop">🛒<small>'+RSHOP[b].t+'</small></button>':'');
 document.body.appendChild(RV); var ovf=Math.max(0,(W-window.innerWidth)/2); ['irShelf','irBask'].forEach(function(id){ var e=document.getElementById(id); if(e&&id==='irShelf'){ e.style.left=(ovf+8)+'px'; e.style.right=(ovf+8)+'px'; } }); var wh=RV.querySelector('.isl-who'); if(wh&&ovf)wh.style.left=(ovf+6)+'px'; var ak=document.getElementById('irAsk'); if(wh&&ak&&!R.find){ var ww=wh.offsetWidth; ak.style.width=Math.max(150,window.innerWidth-(ovf+6)-ww*0.92-12)+'px'; }
 function who(k){ document.getElementById('irWho').src=A+WHO[R.who][k]+'.webp'; }
 function say2(t,ms){ var e=document.getElementById('irSay'); e.innerHTML=t; e.classList.add('on'); clearTimeout(say2.t); say2.t=setTimeout(function(){ e.classList.remove('on'); },ms||2000); }
 document.getElementById('irX').onclick=function(){ RV.remove(); if(OV)draw(); }; var sb=document.getElementById('irShop'); if(sb)sb.onclick=function(){ roomShop(b,RV); };
 if(R.tank)(I.tank||[]).forEach(function(k,i){ var T=TANK.filter(function(t){ return t[0]===k; })[0]; if(!T)return; var f=document.createElement('img'); f.src=A+k+'.webp'; f.className='isl-swim'; f.style.top=(12+(i*13)%38)+'%'; f.style.animationDuration=(9+Math.random()*6)+'s'; f.style.animationDelay=(-Math.random()*8)+'s'; f.onclick=function(){ sayE(T[1]); }; document.getElementById('irTank').appendChild(f); });
 if(b==='fish')return fishGame();
 /* 🎣 PESCA RÁPIDA (dueño 8/12: "más dinámico, con sonido"): las cosas nadan por el agua; el pingüino pide una en inglés,
    la tocás y sale volando a la canasta con chapuzón. 6 pescas seguidas, sin esperas. */
 function fishGame(){ var lay=document.getElementById('irFind'); lay.className='isl-fishl'; var bk0=document.getElementById('irBask'); if(bk0){ bk0.style.top='auto'; bk0.style.bottom='3%'; } var st0=document.getElementById('irSt'); if(st0)st0.style.right=(ovf+12)+'px'; var ROUNDS=6, rnd=0, tgt=null, miss=0, busy=false;
  var IT=R.items.slice(), sw=[];
  function splash(){ try{ tone(520,.06,'sine',.25,0); tone(880,.09,'triangle',.22,.05); tone(1320,.12,'sine',.18,.12); }catch(e){} }
  function bonk(){ try{ tone(180,.12,'square',.12,0); tone(140,.14,'square',.1,.08); }catch(e){} }
  IT.concat(shuffle(IT.slice()).slice(0,3)).forEach(function(it,i){ var e=document.createElement('button'); e.className='isl-sw'; var lane=i%3, dur=7+Math.random()*4+lane;
   e.style.top=(8+lane*30)+'%'; e.style.animationDuration=dur+'s'; e.style.animationDelay=(-Math.random()*dur)+'s'; if(i%2)e.classList.add('rev');
   e.innerHTML='<img src="'+A+it[0]+'.webp" alt="">'; e.onpointerdown=function(ev){ ev.preventDefault(); hit(it,e); }; lay.appendChild(e); sw.push(e); });
  function ask(){ if(rnd>=ROUNDS){ fin(); return; } rnd++; miss=0; busy=false; var t; do{ t=IT[(Math.random()*IT.length)|0]; }while(tgt&&t[0]===tgt[0]&&IT.length>1); tgt=t;
   sw.forEach(function(e){ e.classList.remove('hint'); }); who(2); document.getElementById('irAsk').innerHTML='<b>Catch the '+tgt[1]+'!</b><small>¡Pescá: '+tgt[1]+'!</small>'; sayE('Catch the '+tgt[1]+'!',0.95);
   document.getElementById('irSt').textContent='🎣 '+rnd+' / '+ROUNDS; }
  function hit(it,e){ if(busy)return; if(it[0]!==tgt[0]){ miss++; bonk(); e.classList.remove('no'); void e.offsetWidth; e.classList.add('no'); sayE(it[1]); who(0);
    if(miss>=2)sw.forEach(function(x){ if(x.querySelector('img').src.indexOf('/'+tgt[0]+'.webp')>=0)x.classList.add('hint'); }); return; }
   busy=true; splash(); try{ sGood(); }catch(_){} who(3); e.classList.add('caught'); var bk=document.getElementById('irBask'); var sl=document.createElement('i'); sl.innerHTML='<img src="'+A+it[0]+'.webp" alt="">'; bk.appendChild(sl);
   say2('✔ You caught the '+it[1]+'!',900); sayE('Yes!'); setTimeout(function(){ e.classList.remove('caught'); },700); setTimeout(ask,750); }
  function fin(){ busy=true; done(); }
  setTimeout(ask,300); }
 var sh=document.getElementById(R.find?'irFind':'irShelf'), SPOT=R.spots?shuffle(R.spots.slice()):shuffle([[14,22],[34,30],[60,24],[82,30],[24,48],[50,44],[74,52],[40,58],[86,14]]); pick.forEach(function(it,ii){ var e=document.createElement('button'); e.className='isl-it'; if(R.find){ e.style.left=SPOT[ii][0]+'%'; e.style.top=SPOT[ii][1]+'%'; } e.innerHTML='<img src="'+A+it[0]+'.webp" alt="">'; e.onclick=function(){ tap(it,e); }; sh.appendChild(e); });
 function next(){ if(round>=ROUNDS){ done(); return; } round++; got=0; fails=0;
  if(R.seq){ var O=R.seq(); steps=O.steps.map(function(x){ return pick.filter(function(it){ return it[0]===x[0]; })[0].concat([x[2],x[3]]); }); si=0; cur=steps[0]; need=steps.length; who(2);
   document.getElementById('irAsk').innerHTML='<b>'+(cur[2]||O.q[0])+'</b><small>'+(cur[3]||O.q[1])+'</small>'; sayE(cur[2]||O.q[0],0.85); R._q=O.q;
   document.getElementById('irBask').innerHTML=Array.apply(null,Array(need)).map(function(){ return '<i></i>'; }).join(''); document.getElementById('irSt').textContent='⭐ '+round+' / '+ROUNDS; return; }
  cur=pick[(Math.random()*pick.length)|0]; need=R.many&&Math.random()<.5?2:1; var Q=R.ask(cur[1],need,cur);
  who(2); document.getElementById('irAsk').innerHTML=(R.snd?'🔊 ':'')+'<b>'+Q[0]+'</b><small>'+Q[1]+'</small>'; sayE(Q[0],0.85);
  document.getElementById('irBask').innerHTML=R.many?Array.apply(null,Array(need)).map(function(){ return '<i></i>'; }).join(''):'';
  document.getElementById('irSt').textContent='⭐ '+round+' / '+ROUNDS; }
 function tap(it,el){ sayE(it[1]); var r=el.getBoundingClientRect(); 
  if(R.seq&&steps&&!cur[2]){ var rem=steps.slice(si); var hit=rem.filter(function(x){ return x[0]===it[0]; })[0]; if(hit){ steps.splice(steps.indexOf(hit),1); steps.splice(si,0,hit); cur=hit; } } /* helado: cualquier orden */
  if(it[0]!==cur[0]){ fails++; el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); who(0); say2(it[1]+' ✗ · '+(fails>=2?'💡 '+cur[1]:'¡Probá otra vez!'),1600); try{sBad();}catch(e){} if(fails>=2){ [].forEach.call(sh.children,function(c,i){ if(pick[i][0]===cur[0])c.classList.add('hint'); }); } return; }
  [].forEach.call(sh.children,function(c){ c.classList.remove('hint'); });
  got++; try{sGood();}catch(e){} var sl=document.querySelectorAll('#irBask i')[got-1]; if(sl)sl.innerHTML='<img src="'+A+it[0]+'.webp" alt="">'; if(R.find){ el.classList.add('found'); }
  if(R.seq&&got<need){ si++; cur=steps[si]; if(cur[2]){ document.getElementById('irAsk').innerHTML='<b>'+cur[2]+'</b><small>'+cur[3]+'</small>'; sayE(cur[2],0.85); } who(got%2?1:2); return; }
  if(got>=need){ who(3); var ok=R.snd?'Yes! The '+cur[1]+' says '+cur[2].toLowerCase()+'!':b==='mill'?'Fresh flour!':b==='ice'?'Yummy! Thank you!':R.find?'You found the '+cur[1]+'!':'Thank you!'; if(b==='mill'){ I.flour=Math.min(5,(I.flour||0)+1); sv(); } say2('✔ '+ok,1600); sayE(ok); setTimeout(next,1700); } }
 function done(){ var today=new Date().toDateString(), first=!(I.vis&&I.vis[b]===today); if(!I.vis)I.vis={}; I.vis[b]=today; if(first){ S.gems=(S.gems||0)+5; } I.visit=(I.visit||0)+1; addXP(5); var KM={ice:'iceN',aqua:'aquaN',light:'lightN',blight:'lightN'}; if(KM[b])I[KM[b]]=(I[KM[b]]||0)+1; if(['dive','food','surf','ice','aqua','castle','volley','dock','fish','bhouse'].indexOf(b)>=0)I.seaRoom=(I.seaRoom||0)+1; sv(); if(b==='mill')setTimeout(function(){ say2('🌾 Tenés '+(I.flour||0)+' bolsa'+((I.flour||0)>1?'s':'')+' de harina: ¡la panadería hornea en la mitad de tiempo!',3200); },300);
  try{ sWin(); burst(70); }catch(e){} who(3); sayE('Great job!'); document.getElementById('irAsk').innerHTML='<b>🎉 Great job!</b><small>¡Muy bien!'+(first?' +5 💎':'')+'</small>'; document.getElementById('irBask').innerHTML='';
  if(RSHOP[b]){ setTimeout(function(){ document.getElementById('irShop').classList.add('pulse'); roomShop(b,RV); },2200); if(OV)checkMis(); } else setTimeout(function(){ RV.remove(); if(OV){ draw(); checkMis(); } },2600); }
 setTimeout(next,500); }
/* 🛒 tiendas adentro de los edificios */
function bake(ri,RV){ var I=st(), R0=RECIPES[ri], order=shuffle(INGR.slice()), k=0, who=document.getElementById('irWho'), ask=document.getElementById('irAsk'), sh=document.getElementById('irShelf'), bs=document.getElementById('irBask');
 if(!who)return; who.src=A+'bk_mix.webp'; bs.innerHTML=''; sh.innerHTML=''; var g=document.getElementById('irGm'); if(g)g.textContent='💎 '+S.gems;
 shuffle(INGR.slice()).forEach(function(it){ var e=document.createElement('button'); e.className='isl-it'; e.innerHTML='<img src="'+A+it[0]+'.webp" alt="">'; e.onclick=function(){ sayE(it[1]);
   if(it!==order[k]){ e.classList.remove('no'); void e.offsetWidth; e.classList.add('no'); try{sBad();}catch(_){} return; }
   try{sGood();}catch(_){} e.style.visibility='hidden'; var sl=document.createElement('i'); sl.innerHTML='<img src="'+A+it[0]+'.webp" alt="">'; bs.appendChild(sl); k++; step(); }; sh.appendChild(e); });
 function step(){ if(k>=order.length){ who.src=A+'bk_oven.webp'; ask.innerHTML='<b>Into the oven! 🔥</b><small>¡Al horno! Vuelve en '+R0[3]+' h: juntalo en la isla tocando la panadería</small>'; sayE('Into the oven!');
   var fl=(I.flour||0)>0; if(fl)I.flour--; I.bake={i:ri,end:Date.now()+R0[3]*3600e3*(fl?0.5:1)}; if(fl)setTimeout(function(){ ask.innerHTML='<b>Into the oven! 🔥</b><small>🌾 Con la harina del molino: ¡tarda la mitad! ('+(R0[3]/2)+' h)</small>'; },50); sv(); try{ sWin(); }catch(_){} setTimeout(function(){ who.src=A+'bk_give.webp'; },1800); return; }
  var q='Add the '+order[k][1]+'!'; ask.innerHTML='<b>'+q+'</b><small>¡Agregá: '+order[k][1]+'!</small>'; sayE(q); }
 step(); }
var RSHOP={aqua:{t:'Peces',h:'🐠 Comprá animales para el acuario: van a nadar en el tanque'},ice:{t:'Helados',h:'🍦 Comprale un helado a tu mascota'},petshop:{t:'Adoptar',h:'🐾 Adoptá una mascota: va a pasear por tu isla'},barn:{t:'Animales',h:'🐄 Comprá animales: viven al lado del granero y te dan huevos, leche y lana'},
 bakery:{t:'Hornear',h:'🔥 Horneá con el oso (tarda unas horas) o comprá una golosina para tu mascota'},school:{t:'Figuritas',h:'📒 Comprá un sobre de figuritas para tu álbum'}};
function roomShop(b,RV){ var I=st(), old=RV.querySelector('.isl-shop'); if(old)old.remove(); var d=document.createElement('div'); d.className='isl-shop'; var L=[];
 if(b==='petshop')L=Object.keys(PETS).map(function(k){ var own=(I.pets||[]).indexOf(k)>=0; return {k:k,img:'a_'+k,en:PETS[k][0],p:PETS[k][1],own:own}; });
 if(b==='barn')L=Object.keys(FARM).map(function(k){ var own=I.farm&&I.farm[k]!=null; return {k:k,img:'a_'+k,en:FARM[k][0],p:FARM[k][1],own:own,x:FARM[k][2]}; });
 if(b==='bakery')L=RECIPES.map(function(r,i){ return {k:'r'+i,img:r[0],en:r[1],p:r[2],bake:i,x:'🔥'+r[3]+'h',own:!!I.bake}; }).concat(TREATS.map(function(t){ return {k:t[1],img:t[0],en:t[1],p:t[2],fd:t[3]}; }));
 if(b==='school')L=[{k:'pack',img:'s_book',en:'sticker pack',p:40}];
 if(b==='aqua')L=TANK.map(function(t){ return {k:t[0],img:t[0],en:t[1],p:t[2],own:(I.tank||[]).indexOf(t[0])>=0}; });
 if(b==='ice')L=[{k:'i1',img:'ic_cone',en:'ice cream cone',p:6,fd:20},{k:'i2',img:'ic_cup',en:'ice cream cup',p:9,fd:30},{k:'i3',img:'ic_cherry',en:'super sundae',p:15,fd:50}];
 d.innerHTML='<div class="isl-shb"><b>'+RSHOP[b].h+'</b><div class="isl-shg">'+L.map(function(x,i){ return '<button class="isl-sh'+(x.own?' own':'')+'" data-i="'+i+'"><img src="'+A+x.img+'.webp" alt="">'+(x.x?'<i>'+x.x+'</i>':'')+'<small>'+x.en+'</small><em>'+(x.own?(x.bake!=null?'🔥 horneando':'✔ '+(b==='petshop'?'adoptado':'tuyo')):'💎 '+x.p)+'</em></button>'; }).join('')+'</div><button class="isl-shx">Listo ✔</button></div>';
 RV.appendChild(d); d.querySelector('.isl-shx').onclick=function(){ d.remove(); };
 [].forEach.call(d.querySelectorAll('.isl-sh'),function(e){ e.onclick=function(){ var x=L[+e.dataset.i]; sayE(x.en); if(x.own){ return; }
  if((S.gems||0)<x.p){ e.classList.remove('no'); void e.offsetWidth; e.classList.add('no'); try{sBad();}catch(_){} return; }
  if(x.bake!=null){ if(window.confirm&&!confirm('¿Hornear '+x.en+' por '+x.p+' 💎? Tarda '+RECIPES[x.bake][3]+' h'))return; S.gems-=x.p; sv(); d.remove(); bake(x.bake,RV); return; }
  if(window.confirm&&!confirm('¿Comprar '+x.en+' por '+x.p+' 💎?'))return; S.gems-=x.p;
  if(b==='petshop'){ (I.pets=I.pets||[]).push(x.k); sayE('Welcome home, little '+x.en+'!'); }
  if(b==='barn'){ I.farm=I.farm||{}; I.farm[x.k]=Date.now()-PROD; sayE('A '+x.en+' for the farm!'); }
  if(b==='bakery'){ try{ var P=pet(); P.nd.food=Math.min(100,(P.nd.food||0)+x.fd); P.nd.love=Math.min(100,(P.nd.love||0)+15); }catch(_){} sayE('Yummy! A '+x.en+' for my pet!'); }
  if(b==='school'){ try{ albGift(); }catch(_){} sayE('A sticker pack!'); }
  if(b==='aqua'){ (I.tank=I.tank||[]).push(x.k); sayE('A '+x.en+' for the aquarium!'); var f=document.createElement('img'); f.src=A+x.k+'.webp'; f.className='isl-swim'; f.style.top='30%'; document.getElementById('irTank').appendChild(f); }
  if(b==='ice'){ try{ var P2=pet(); P2.nd.food=Math.min(100,(P2.nd.food||0)+x.fd); P2.nd.love=Math.min(100,(P2.nd.love||0)+20); }catch(_){} sayE('Yummy! Ice cream for my pet!'); }
  addXP(4); sv(); try{ sWin(); burst(50); }catch(_){} var g=document.getElementById('irGm'); if(g)g.textContent='💎 '+S.gems; roomShop(b,RV); }; }); }
/* 📖 cada actividad/lección terminada adelanta 2 horas todas las obras */
(function(){ var oc=window.countActivity; if(typeof oc!=='function')return; window.countActivity=function(){ try{ var I=S.isl; if(typeof REPLAY!=='undefined'&&REPLAY)I=null; if(I&&I.u){ var any=false; Object.keys(I.u).forEach(function(k){ I.u[k]-=BOOST; any=true; }); if(I.other&&I.other.u)Object.keys(I.other.u).forEach(function(k){ I.other.u[k]-=BOOST; any=true; }); if(any){ sv(); setTimeout(function(){ try{ toast('🏗️ ¡Tu obra en la isla avanzó 2 horas!'); }catch(e){} },1800); } } }catch(e){} return oc.apply(this,arguments); }; })();
window.__isl={lv:function(){ return lvInfo(); },xp:function(n){ addXP(n); },ord:function(){ return orders(); },cu:function(id){ closeUp(id); },finish:function(){ var I=st(); Object.keys(I.u).forEach(function(k){ I.u[k]=Date.now()-1; }); sv(); },enter:function(b){ enter(b); },st:st,place:function(k,b){ PICK=b; place(k); },harvest:function(){ harvest('br'); },draw:draw,ordTick:function(id,t,k){ ordTick(id,t,k); }};
})();
