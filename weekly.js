/* 📅 NOVEDADES SEMANALES (pedido del dueño 29/11, plan de largo plazo):
   cada semana de uso (S.wk0 = primer día) se libera:
   1) 📖 un CAPÍTULO nuevo de "La llave arcoíris", protagonizada por SUS mascotas (la de aventura = protagonista);
   2) 🏞️ un PAISAJE nuevo para los fondos de los minijuegos;
   3) 🎀 un ACCESORIO nuevo en la tienda.
   PARA SUMAR: más capítulos al final de SERIAL, más accesorios en WEEK_ACC, más paisajes en WEEK_BG. */
(function(){
var DAY=86400000;
function wk(){ if(!S.wk0){ S.wk0=Date.now(); try{save();}catch(e){} } return Math.floor((Date.now()-S.wk0)/(7*DAY)); }
window.weekNum=wk;

/* ---------- 📖 HISTORIA POR CAPÍTULOS ----------
   Roles: 'fox' = su mascota de aventura (protagonista), 'kitty' = otra mascota suya. Los nombres se cambian solos.
   c:[rol, etapa, pose, x%, pie%, alto%, espejo]   p:[emoji, x%, y%, tamaño, animación] */
function C(t,pages,q){ return {t:t,ser:1,pages:pages,q:q}; }
function P(en,es,bg,c,p,y){ return {emo:'',en:en,es:es,sc:{bg:bg,y:y,c:c,p:p||[]}}; }
var SERIAL=[
 C('Capítulo 1: El mapa mágico',[
  P('Fox is walking in the park.','Zorrito camina por el parque.','meadow',[['fox',2,'happy',40,92,46]],[['🌼',15,80,8,'bounce'],['☀️',84,10,13,'spin']]),
  P('Look! A map is in the grass.','¡Mirá! Hay un mapa en el pasto.','meadow',[['fox',2,'open',35,92,46]],[['🗺️',68,78,14,'pop'],['✨',74,66,8,'twinkle']]),
  P('Kitty comes to help. "What is it?"','Gatita viene a ayudar. "¿Qué es?"','meadow',[['fox',2,'idle',28,92,44],['kitty',2,'open',70,92,44,1]],[['🗺️',50,60,11,'float']]),
  P('The map shows a rainbow key.','El mapa muestra una llave arcoíris.','meadow',[['fox',2,'happy',28,92,44],['kitty',2,'happy',70,92,44,1]],[['🌈',50,22,20,'float'],['🔑',50,48,12,'twinkle']]),
  P('"We need seven colors!" says Fox. Let\'s go!','"¡Necesitamos siete colores!", dice Zorrito. ¡Vamos!','meadow',[['fox',2,'happy',35,92,46],['kitty',2,'happy',62,92,46,1]],[['❤️',20,20,7,'twinkle'],['💛',40,14,7,'twinkle'],['💚',60,14,7,'twinkle'],['💙',80,20,7,'twinkle']])],
  ['What do they find?','¿Qué encuentran?',['🗺️ a map','🍕 a pizza','🚗 a car'],0]),
 C('Capítulo 2: El color rojo',[
  P('Fox and Kitty go to the beach.','Zorrito y Gatita van a la playa.','beach',[['fox',2,'happy',30,92,44],['kitty',2,'happy',68,92,44,1]],[['☀️',84,10,13,'spin']]),
  P('The sea is blue and the sand is hot.','El mar es azul y la arena está caliente.','beach',[['kitty',2,'open',50,92,46]],[['🌊',20,72,15,'wave'],['🌊',80,72,15,'wave']],30),
  P('A little crab is sad. "I lost my shell!"','Un cangrejito está triste. "¡Perdí mi caracol!"','beach',[['fox',2,'idle',30,92,44]],[['🦀',68,82,14,'walk'],['💧',72,66,6,'fall']]),
  P('Fox finds the shell under a rock.','Zorrito encuentra el caracol debajo de una piedra.','beach',[['fox',2,'happy',40,92,46]],[['🐚',70,80,13,'bounce'],['🪨',78,86,12,'']]),
  P('"Thank you!" says the crab. He gives them a RED gem.','"¡Gracias!", dice el cangrejo. Les da una gema ROJA.','beach',[['fox',2,'happy',28,92,44],['kitty',2,'happy',70,92,44,1]],[['🦀',50,84,12,'dance'],['❤️',50,50,13,'twinkle']])],
  ['What color is the gem?','¿De qué color es la gema?',['🔴 red','🔵 blue','🟢 green'],0]),
 C('Capítulo 3: El color naranja',[
  P('Now they are in the jungle.','Ahora están en la selva.','jungle',[['fox',2,'idle',30,92,44],['kitty',2,'idle',68,92,44,1]],[['🦜',80,22,11,'float']]),
  P('It is very hot. Kitty is thirsty.','Hace mucho calor. Gatita tiene sed.','jungle',[['kitty',2,'closed',50,92,46]],[['💦',62,46,8,'fall']]),
  P('A monkey gives them oranges. "Eat! Drink the juice!"','Un mono les da naranjas. "¡Coman! ¡Tomen el jugo!"','jungle',[['fox',2,'open',35,92,44]],[['🐒',70,50,15,'bounce'],['🍊',62,72,9,'bounce']]),
  P('The oranges are sweet and yummy.','Las naranjas son dulces y riquísimas.','jungle',[['fox',2,'happy',30,92,44],['kitty',2,'happy',68,92,44,1]],[['🍊',50,60,10,'spin']]),
  P('Inside the last orange there is an ORANGE gem!','¡Adentro de la última naranja hay una gema NARANJA!','jungle',[['kitty',2,'happy',50,92,46]],[['🧡',50,36,14,'twinkle'],['✨',62,28,8,'twinkle']])],
  ['Who gives them oranges?','¿Quién les da naranjas?',['🐒 a monkey','🐘 an elephant','🐦 a bird'],0]),
 C('Capítulo 4: El color amarillo',[
  P('The desert is big and yellow.','El desierto es grande y amarillo.','desert',[['fox',2,'idle',40,92,44]],[['🌵',80,76,14,''],['☀️',84,10,13,'spin']]),
  P('Oh no! The wind is very strong!','¡Oh no! ¡El viento es muy fuerte!','desert',[['fox',2,'closed',30,92,44,0,'shiver'],['kitty',2,'closed',68,92,44,1,'shiver']],[['💨',50,40,16,'walk']]),
  P('They hold hands. They are brave.','Se dan la mano. Son valientes.','desert',[['fox',2,'idle',40,92,46],['kitty',2,'idle',58,92,46,1]],[['🤝',49,52,10,'pop']]),
  P('The wind stops. A camel says hello.','El viento para. Un camello los saluda.','desert',[['kitty',2,'happy',30,92,44]],[['🐪',68,72,18,'walk']]),
  P('The camel has a YELLOW gem. "For brave friends!"','El camello tiene una gema AMARILLA. "¡Para amigos valientes!"','desert',[['fox',2,'happy',28,92,44],['kitty',2,'happy',70,92,44,1]],[['💛',50,40,14,'twinkle']])],
  ['How are Fox and Kitty?','¿Cómo son Zorrito y Gatita?',['💪 brave','😴 sleepy','😠 angry'],0]),
 C('Capítulo 5: El color verde',[
  P('Fox and Kitty arrive at a farm.','Zorrito y Gatita llegan a una granja.','farm',[['fox',2,'happy',30,92,44],['kitty',2,'idle',68,92,44,1]],[['🐄',85,74,13,'']]),
  P('The farmer has a problem. The vegetables are small.','El granjero tiene un problema. Las verduras son chiquitas.','farm',[['kitty',2,'open',40,92,44]],[['👨‍🌾',72,60,16,''],['🥕',60,84,7,'']]),
  P('"Let\'s help!" They water the plants every day.','"¡Ayudemos!" Riegan las plantas todos los días.','farm',[['fox',2,'happy',35,92,44]],[['💧',55,58,7,'fall'],['💧',62,52,7,'fall'],['🌱',60,84,10,'bounce']]),
  P('Now the vegetables are big and green!','¡Ahora las verduras son grandes y verdes!','farm',[['fox',2,'happy',28,92,44],['kitty',2,'happy',70,92,44,1]],[['🥦',50,74,14,'bounce'],['🥬',38,80,10,'']]),
  P('The farmer gives them a GREEN gem.','El granjero les da una gema VERDE.','farm',[['kitty',2,'happy',45,92,46]],[['💚',62,38,14,'twinkle']])],
  ['What do they do every day?','¿Qué hacen todos los días?',['💧 water the plants','🏊 swim','🎮 play games'],0]),
 C('Capítulo 6: El color azul',[
  P('Now they go under the sea!','¡Ahora van bajo el mar!','sea',[['fox',2,'open',35,92,44],['kitty',2,'happy',65,92,44,1]],[['🫧',20,40,8,'float'],['🫧',80,30,8,'float']]),
  P('They see fish of many colors.','Ven peces de muchos colores.','sea',[['kitty',2,'happy',40,92,44]],[['🐠',70,40,11,'walk'],['🐟',80,60,10,'walk'],['🐡',20,30,10,'float']]),
  P('A big whale sings a beautiful song.','Una ballena grande canta una canción hermosa.','sea',[['fox',2,'idle',30,92,42]],[['🐋',68,40,22,'float'],['🎵',60,20,8,'twinkle']]),
  P('"Can you sing with me?" asks the whale.','"¿Pueden cantar conmigo?", pregunta la ballena.','sea',[['fox',2,'open',30,92,44],['kitty',2,'open',68,92,44,1]],[['🎶',50,30,12,'dance']]),
  P('They sing together. The whale gives them a BLUE gem!','Cantan juntos. ¡La ballena les da una gema AZUL!','sea',[['fox',2,'happy',35,92,44],['kitty',2,'happy',62,92,44,1]],[['💙',50,34,14,'twinkle']])],
  ['Who sings a song?','¿Quién canta una canción?',['🐋 the whale','🦀 the crab','🐒 the monkey'],0]),
 C('Capítulo 7: El color violeta',[
  P('They fly up to the sky in a balloon.','Vuelan al cielo en un globo.','sky',[['fox',2,'happy',38,80,38,0,'fly'],['kitty',2,'happy',60,80,38,1,'fly']],[['🎈',50,16,20,'float']]),
  P('The clouds are soft like cotton.','Las nubes son suaves como el algodón.','sky',[['kitty',2,'closed',50,92,46]],[['☁️',20,30,16,'float'],['☁️',80,40,16,'float']]),
  P('A little bird is lost. "Where is my home?"','Un pajarito está perdido. "¿Dónde está mi casa?"','sky',[['fox',2,'idle',35,92,44]],[['🐦',70,40,12,'float'],['❓',76,24,8,'pop']]),
  P('They look and look. There is the nest!','Buscan y buscan. ¡Ahí está el nido!','sky',[['fox',2,'happy',28,92,44],['kitty',2,'happy',70,92,44,1]],[['🪺',50,40,14,'bounce']]),
  P('The bird\'s mom gives them a PURPLE gem.','La mamá del pájaro les da una gema VIOLETA.','sky',[['kitty',2,'happy',45,92,46]],[['💜',62,36,14,'twinkle']])],
  ['What is lost?','¿Qué está perdido?',['🐦 a little bird','🔑 a key','🐶 a dog'],0]),
 C('Capítulo 8: ¿Dónde está Gatita?',[
  P('It is snowing. It is very cold.','Está nevando. Hace mucho frío.','snow',[['fox',2,'closed',40,92,44,0,'shiver']],[['❄️',20,20,8,'fall'],['❄️',80,30,8,'fall']]),
  P('Oh no! Kitty is not here! "Kitty! Where are you?"','¡Oh no! ¡Gatita no está! "¡Gatita! ¿Dónde estás?"','snow',[['fox',2,'open',45,92,46]],[['❓',65,30,12,'pop']]),
  P('Fox follows little footprints in the snow.','Zorrito sigue unas huellitas en la nieve.','snow',[['fox',2,'idle',30,92,44]],[['🐾',55,86,7,''],['🐾',68,82,7,''],['🐾',80,78,7,'']]),
  P('There is Kitty! She is making a snowman.','¡Ahí está Gatita! Está haciendo un muñeco de nieve.','snow',[['kitty',2,'happy',60,92,44,1]],[['⛄',30,72,20,'bounce']]),
  P('They hug. "Friends never get lost!"','Se abrazan. "¡Los amigos nunca se pierden!"','snow',[['fox',2,'happy',40,92,46],['kitty',2,'happy',58,92,46,1]],[['❤️',49,30,12,'twinkle']])],
  ['What is Kitty making?','¿Qué está haciendo Gatita?',['⛄ a snowman','🍰 a cake','🏰 a castle'],0]),
 C('Capítulo 9: La fiesta de golosinas',[
  P('Now they are in Candy Land!','¡Ahora están en el País de las Golosinas!','candy',[['fox',2,'happy',30,92,44],['kitty',2,'happy',68,92,44,1]],[['🍭',15,70,14,''],['🍬',85,64,10,'spin']]),
  P('There is a big party. Everybody is dancing.','Hay una fiesta grande. Todos bailan.','candy',[['fox',2,'happy',35,92,44,0,''],['kitty',2,'happy',62,92,44,1]],[['🎉',50,20,14,'pop'],['🎵',30,30,8,'dance']]),
  P('The cake is huge! It has seven candles.','¡La torta es enorme! Tiene siete velitas.','candy',[['kitty',2,'open',30,92,44]],[['🎂',66,70,22,'bounce']]),
  P('"Make a wish!" They count: one, two, three… blow!','"¡Pidan un deseo!" Cuentan: uno, dos, tres… ¡soplen!','candy',[['fox',2,'open',30,92,44],['kitty',2,'open',68,92,44,1]],[['💨',50,50,12,'walk']]),
  P('Inside the cake there is a PINK gem!','¡Adentro de la torta hay una gema ROSA!','candy',[['fox',2,'happy',45,92,46]],[['🩷',62,36,14,'twinkle']])],
  ['How many candles are there?','¿Cuántas velitas hay?',['7️⃣ seven','3️⃣ three','🔟 ten'],0]),
 C('Capítulo 10: Las estrellas',[
  P('They fly in a rocket to space.','Vuelan en un cohete al espacio.','space',[['fox',2,'happy',40,80,38,0,'fly']],[['🚀',62,40,18,'float'],['⭐',20,20,8,'twinkle']]),
  P('Space is dark and full of stars.','El espacio es oscuro y está lleno de estrellas.','space',[['kitty',2,'open',50,92,44]],[['⭐',20,20,7,'twinkle'],['🌟',80,26,9,'twinkle'],['✨',50,12,7,'twinkle']]),
  P('A friendly alien waves. "Hello, Earth friends!"','Un extraterrestre amigable los saluda. "¡Hola, amigos de la Tierra!"','space',[['fox',2,'idle',30,92,44]],[['👽',70,62,18,'bounce']]),
  P('"The last gem is on the Moon," says the alien.','"La última gema está en la Luna", dice el extraterrestre.','space',[['fox',2,'open',30,92,44],['kitty',2,'idle',68,92,44,1]],[['🌙',70,20,18,'float']]),
  P('On the Moon they find a WHITE gem. Seven colors!','En la Luna encuentran una gema BLANCA. ¡Siete colores!','space',[['fox',2,'happy',35,92,44],['kitty',2,'happy',62,92,44,1]],[['🤍',50,34,14,'twinkle']])],
  ['Where is the last gem?','¿Dónde está la última gema?',['🌙 on the Moon','🏖️ on the beach','🌳 in a tree'],0]),
 C('Capítulo 11: La llave',[
  P('They put the seven gems together.','Juntan las siete gemas.','fairy',[['fox',2,'idle',30,92,44],['kitty',2,'idle',68,92,44,1]],[['❤️',30,40,7,'twinkle'],['🧡',40,36,7,'twinkle'],['💛',50,34,7,'twinkle'],['💚',60,36,7,'twinkle'],['💙',70,40,7,'twinkle']]),
  P('Magic! The gems become a rainbow key!','¡Magia! ¡Las gemas se convierten en una llave arcoíris!','fairy',[['kitty',2,'happy',50,92,46]],[['🌈',50,22,20,'float'],['🔑',50,46,14,'spin']]),
  P('A fairy appears. "Now find the secret door."','Aparece un hada. "Ahora busquen la puerta secreta."','fairy',[['fox',2,'open',30,92,44]],[['🧚',68,40,18,'float']]),
  P('"Where is the door?" asks Kitty.','"¿Dónde está la puerta?", pregunta Gatita.','fairy',[['kitty',2,'open',50,92,46]],[['🚪',75,62,16,'pop'],['❓',62,28,8,'pop']]),
  P('"In the castle, at the top of the mountain!"','"¡En el castillo, arriba de la montaña!"','fairy',[['fox',2,'happy',35,92,44],['kitty',2,'happy',62,92,44,1]],[['🏰',50,20,18,'float']])],
  ['What do the gems become?','¿En qué se convierten las gemas?',['🔑 a key','🍭 a candy','🚀 a rocket'],0]),
 C('Capítulo 12: La puerta secreta',[
  P('They climb the mountain to the castle.','Suben la montaña hasta el castillo.','adventure',[['fox',2,'idle',30,92,44],['kitty',2,'idle',68,92,44,1]],[['🏰',50,16,16,'float']]),
  P('There is the secret door! Fox opens it with the key.','¡Ahí está la puerta secreta! Zorrito la abre con la llave.','adventure',[['fox',2,'open',35,92,46]],[['🚪',66,62,18,''],['🔑',54,60,9,'spin']]),
  P('Inside there are many books. They are magic books!','Adentro hay muchos libros. ¡Son libros mágicos!','adventure',[['kitty',2,'happy',40,92,44]],[['📚',68,64,18,'bounce'],['✨',76,40,8,'twinkle']]),
  P('Every book has new English words. "Let\'s learn them all!"','Cada libro tiene palabras nuevas en inglés. "¡Aprendámoslas todas!"','adventure',[['fox',2,'happy',30,92,44],['kitty',2,'happy',68,92,44,1]],[['📖',50,34,14,'float']]),
  P('The best treasure is learning with friends. THE END… for now!','El mejor tesoro es aprender con amigos. FIN… ¡por ahora!','adventure',[['fox',2,'happy',38,92,46],['kitty',2,'happy',60,92,46,1]],[['🏆',50,22,14,'twinkle'],['🎉',20,30,10,'pop'],['🎉',80,30,10,'pop']])],
  ['What is the best treasure?','¿Cuál es el mejor tesoro?',['📚 learning with friends','💎 a diamond','🍕 a pizza'],0])
];
var BASE=STORIES.length; window.STORY_BASE=BASE;
SERIAL.forEach(function(ch){ STORIES.push(ch); });
function serMap(){ var b=buddyId(), own=ownedFriends().filter(function(x){return x!==b;});
 return {fox:b, kitty:own.length?own[(wk()+1)%own.length]:(b==='fox'?'kitty':'fox')}; }
function readN(){ return (S.ser&&S.ser.read)||[]; }
window.openSerial=function(){ try{sTap();}catch(e){} var n=Math.min(SERIAL.length,wk()+1), read=readN();
 var ov=document.createElement('div'); ov.className='pk-ov';
 var left=Math.max(1,Math.ceil(((S.wk0||Date.now())+(wk()+1)*7*DAY-Date.now())/DAY));
 ov.innerHTML='<div class="pk-box wk-box"><h2>📖 La llave arcoíris</h2><p>Una historia con <b>tus amigos</b>. ¡Cada semana llega un capítulo nuevo!</p><div class="wk-list">'
  +SERIAL.map(function(ch,i){ var on=i<n, rd=read.indexOf(i)>=0; return '<button class="wk-ch'+(on?'':' lock')+(rd?' rd':'')+'" data-i="'+i+'"><b>'+(on?(rd?'✅':'🆕'):'🔒')+'</b><span>'+ch.t+'</span>'+(!on&&i===n?'<small>en '+left+' día'+(left>1?'s':'')+'</small>':'')+'</button>'; }).join('')
  +'</div><button class="btn ghost" id="wkX">Cerrar</button></div>';
 document.body.appendChild(ov); ov.querySelector('#wkX').onclick=function(){ ov.remove(); };
 ov.querySelectorAll('.wk-ch').forEach(function(b){ b.onclick=function(){ var i=+b.dataset.i; if(i>=n){ try{sBad();}catch(e){} toast('🔒 Este capítulo llega en '+left+' día'+(left>1?'s':'')+' 📅'); return; } ov.remove(); unlockSpeech(); ST={s:BASE+i,p:0,map:serMap(),ser:i}; show('s-story'); renderStoryPage(); }; }); };
/* al terminar un capítulo: pregunta de comprensión + premio (no avanza el camino) */
var _next=window.storyNext;
window.storyNext=function(){ if(!ST||ST.ser==null)return _next.apply(this,arguments); var st=STORIES[ST.s];
 if(ST.p<st.pages.length-1){ ST.p++; try{sTap();}catch(e){} renderStoryPage(); return; }
 var q=st.q, i=ST.ser, opts=q[2].map(function(o,k){return {o:o,k:k};}); opts=shuffle(opts);
 var b=document.getElementById('rewBody');
 b.innerHTML='<div class="chest">🤔</div><h2>'+storyTxt(q[0],'en')+'</h2><p>'+storyTxt(q[1],'es')+'</p><div class="wk-q">'+opts.map(function(x){ return '<button class="btn ghost" data-k="'+x.k+'">'+x.o+'</button>'; }).join('')+'</div>';
 show('s-reward'); say(storyTxt(q[0],'en'),0.85); var tries=0;
 b.querySelectorAll('.wk-q button').forEach(function(bt){ bt.onclick=function(){ if(+bt.dataset.k!==q[3]){ tries++; bt.disabled=true; try{sBad();}catch(e){} return; }
  if(!S.ser)S.ser={read:[]}; var first=S.ser.read.indexOf(i)<0; if(first){ S.ser.read.push(i); S.gems=(S.gems||0)+30; S.stars=(S.stars||0)+3; } try{save();sWin();burst(160);}catch(e){}
  b.innerHTML='<div class="chest">🏆</div><h2>¡Capítulo terminado!</h2><p>'+st.t+'</p>'+(first?'<div class="rewpill">⭐ +3 · 💎 +30</div>':'')+'<p>'+(i<SERIAL.length-1?'📅 El próximo capítulo llega la semana que viene':'🎉 ¡Terminaste la historia!')+'</p><button class="btn teal" onclick="renderPath();show(\'s-path\')">Volver al camino →</button>'; }; }); };
/* los nombres en inglés de TODOS los amigos (no solo los 8 primeros) */
var _txt=window.storyTxt;
window.storyTxt=function(t,lang){ if(!ST||!ST.map)return t; var m=ST.map, keys=Object.keys(m).filter(function(k){return m[k]!==k;}); if(!keys.length)return t;
 function en(id){ var f=friendById(id); return FR_EN[id]||String(f.en||id).replace(/(^|\s)\w/g,function(x){return x.toUpperCase();}); }
 var tmp={}; keys.forEach(function(k,i){ var from=lang==='es'?friendById(k).n:FR_EN[k]; t=t.replace(new RegExp('\\b'+from+'\\b','g'),'§'+i+'§'); tmp[i]=lang==='es'?friendById(m[k]).n:en(m[k]); });
 return t.replace(/§(\d+)§/g,function(_,i){return tmp[i];}); };

/* ---------- 🎀 ACCESORIO DE LA SEMANA (en la tienda, con gemas) ---------- */
var WEEK_ACC=[['tulip','🌷','tulip','tulipán','head',40],['cherries','🍒','cherries','cerezas','head',45],['cupcake','🧁','cupcake','cupcake','hand',50],['donut','🍩','donut','dona','hand',50],
 ['clover','🍀','four-leaf clover','trébol','head',55],['ladybug','🐞','ladybug clip','hebilla de vaquita','head',55],['kite','🪁','kite','barrilete','hand',60],['violin','🎻','violin','violín','hand',70],
 ['hibiscus','🌺','hibiscus flower','flor de hibisco','head',50],['bee','🐝','bee clip','hebilla de abeja','head',55],['camera','📸','camera','cámara','neck',70],['compass','🧭','compass','brújula','neck',65],
 ['mushroom','🍄','mushroom hat','gorro de hongo','head',60],['drum','🥁','drum','tambor','hand',70],['planet','🪐','planet','planeta','hand',80],['lightning','⚡','lightning clip','hebilla de rayo','head',60],
 ['pinata','🪅','piñata','piñata','hand',75],['watermelon','🍉','watermelon','sandía','hand',55],['parrot','🦜','parrot','loro','back',90],['telescope','🔭','telescope','telescopio','hand',85],
 ['cactus','🌵','little cactus','cactus','hand',50],['trumpet','🎺','trumpet','trompeta','hand',75],['pumpkin','🎃','pumpkin','calabaza','hand',60],['flamingo','🦩','flamingo','flamenco','back',95],
 ['snowflake2','🌨️','snow cloud','nube de nieve','head',70],['dragonfly','🪽','wings','alitas','back',100]];
var WN=wk();
WEEK_ACC.forEach(function(a,i){ if(i<=WN&&!ACC.some(function(x){return x.id==='wk_'+a[0];}))ACC.push({id:'wk_'+a[0],e:a[1],en:a[2],es:a[3],pos:a[4],p:a[5],wk:i}); });
window.WEEK_ACC=WEEK_ACC;

/* ---------- 🏞️ PAISAJE DE LA SEMANA (fondos de los minijuegos) ---------- */
var WEEK_BG=['world_fairy','world_music','world_jungle','world_dino','world_sky','world_farm','world_desert','world_nature','world_adventure','world_meadow','world_snow','world_sea','world_space','world_city','world_candy','world_beach'];
var WEEK_BG_N=['Bosque de hadas','Mundo musical','Selva','Valle de dinosaurios','Cielo','Granja','Desierto','Naturaleza','Aventura','Pradera','Nieve','Bajo el mar','Espacio','Ciudad','Golosinas','Playa'];
WEEK_BG.forEach(function(b,i){ if(i<=WN&&MG_BGS.indexOf('../'+b)<0)MG_BGS.push('../'+b); });
/* mgSetup arma url(img/ui/<nombre>.webp): los paisajes nuevos son img/<world>.jpg */
var _mg=window.mgSetup;
window.mgSetup=function(title){ var r=_mg.apply(this,arguments); try{ var sc=document.getElementById('s-game'), cur=MG_BGS[S.mgBg]; if(cur&&cur.indexOf('../')===0)sc.style.backgroundImage='url(img/'+cur.slice(3)+'.jpg)'; }catch(e){} return r; };

/* ---------- 🆕 aviso semanal en el camino ---------- */
function notice(){ if(!S.name)return; var w=wk(); if(S.wkSeen===w)return; S.wkSeen=w; try{save();}catch(e){}
 var a=WEEK_ACC[w], bg=WEEK_BG_N[w], ch=SERIAL[w];
 var ov=document.createElement('div'); ov.className='pk-ov';
 ov.innerHTML='<div class="pk-box"><h2>🆕 ¡Novedades de la semana!</h2><div class="wk-news">'
  +(ch?'<div>📖 <b>Capítulo nuevo:</b> '+ch.t+'</div>':'')
  +(a?'<div>'+a[1]+' <b>Accesorio nuevo</b> en la tienda: '+a[3]+'</div>':'')
  +(bg?'<div>🏞️ <b>Paisaje nuevo</b> en los juegos: '+bg+'</div>':'')
  +'</div>'+(ch?'<button class="btn teal" id="wkGo">📖 Leer el capítulo</button>':'')+'<button class="btn ghost" id="wkOk">¡Genial!</button></div>';
 document.body.appendChild(ov); try{sWin();burst(80);}catch(e){}
 ov.querySelector('#wkOk').onclick=function(){ ov.remove(); }; var g=ov.querySelector('#wkGo'); if(g)g.onclick=function(){ ov.remove(); openSerial(); }; }
window.weeklyNotice=notice;
setInterval(function(){ try{ var p=document.getElementById('s-path'); if(p&&p.classList.contains('on')&&!document.querySelector('.pk-ov'))notice(); }catch(e){} },5000);
})();
