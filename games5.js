/* 👂 ESCUCHÁ Y ELEGÍ: la voz dice "three apples" / "two red cars"; elige la tarjeta correcta entre parecidas (mismo objeto con otra
   cantidad, u otro objeto con la misma cantidad).
   🕵️ EL INTRUSO: 4 dibujos, 3 son del mismo grupo (frutas, animales, ropa…); toca el que no va y escucha el grupo en inglés.
   Usan el sistema de minijuegos (gSetup) y terminan con finishGameNode. PARA SUMAR: grupos en GRP. */
(function(){
var NUM=['zero','one','two','three','four','five','six'], NUMES=['cero','uno','dos','tres','cuatro','cinco','seis'];
function plural(w){ if(/(s|sh|ch|x)$/.test(w))return w+'es'; if(/[^aeiou]y$/.test(w))return w.slice(0,-1)+'ies'; if(w==='mouse')return 'mice'; if(w==='fish'||w==='sheep')return w; return w+'s'; }
window.startListenCount=function(u,lv){
 lv=lv||1; var host=gSetup('👂 Escuchá y elegí · Nivel '+lv);
 /* solo OBJETOS CONTABLES con un dibujo claro (antes se colaban colores como "orange" y salía 🟠) */
 var OBJ=[['apple','manzana','🍎','apples','manzanas'],['banana','banana','🍌','bananas','bananas'],['strawberry','frutilla','🍓','strawberries','frutillas'],['pear','pera','🍐','pears','peras'],['cherry','cereza','🍒','cherries','cerezas'],
  ['carrot','zanahoria','🥕','carrots','zanahorias'],['egg','huevo','🥚','eggs','huevos'],['cookie','galletita','🍪','cookies','galletitas'],['cupcake','cupcake','🧁','cupcakes','cupcakes'],['lollipop','chupetín','🍭','lollipops','chupetines'],
  ['ball','pelota','⚽','balls','pelotas'],['balloon','globo','🎈','balloons','globos'],['star','estrella','⭐','stars','estrellas'],['heart','corazón','❤️','hearts','corazones'],['flower','flor','🌸','flowers','flores'],
  ['tree','árbol','🌳','trees','árboles'],['car','auto','🚗','cars','autos'],['bus','colectivo','🚌','buses','colectivos'],['boat','barco','⛵','boats','barcos'],['rocket','cohete','🚀','rockets','cohetes'],
  ['book','libro','📖','books','libros'],['pencil','lápiz','✏️','pencils','lápices'],['hat','sombrero','🎩','hats','sombreros'],['sock','media','🧦','socks','medias'],['shoe','zapato','👟','shoes','zapatos'],
  ['cat','gato','🐱','cats','gatos'],['dog','perro','🐶','dogs','perros'],['fish','pez','🐟','fish','peces'],['bird','pájaro','🐦','birds','pájaros'],['duck','pato','🦆','ducks','patos'],
  ['frog','rana','🐸','frogs','ranas'],['bee','abeja','🐝','bees','abejas'],['butterfly','mariposa','🦋','butterflies','mariposas'],['snail','caracol','🐌','snails','caracoles'],['key','llave','🔑','keys','llaves'],
  ['cake','torta','🎂','cakes','tortas'],['clock','reloj','⏰','clocks','relojes'],['gift','regalo','🎁','gifts','regalos'],['moon','luna','🌙','moons','lunas'],['bell','campana','🔔','bells','campanas']];
 var pool=shuffle(OBJ.map(function(o){ return {en:o[0],es:o[1],e:o[2],pl:o[3],pes:o[4]}; }));
 var maxN=lv<=1?3:lv===2?4:5, R=Math.min(8,5+lv), r=0, first=0, NO=lv>=3?4:3;
 function card(w,n){ return {w:w,n:n,txt:(n===1?'one '+w.en:NUM[n]+' '+w.pl),es:(n===1?'un/una '+w.es:NUMES[n]+' '+w.pes)}; }
 function round(){ if(!GAME.on)return; sayCut();
  if(r>=R){ finishGameNode('👂 ¡Qué buena oreja!','Elegiste bien '+R+' veces ('+first+' a la primera) 🎧'); return; }
  var w=pool[r%pool.length], n=1+((Math.random()*maxN)|0), ok=card(w,n), opts=[ok], tries=0, guard=0;
  while(opts.length<NO&&guard++<40){ var c=Math.random()<0.6?card(w,1+((Math.random()*maxN)|0)):card(pickR(pool),n); if(!opts.some(function(o){return o.w===c.w&&o.n===c.n;}))opts.push(c); }
  opts=shuffle(opts);
  host.innerHTML='<div class="g2 lc"><div class="g2-sub">👂 Escuchá y tocá la tarjeta correcta</div><button class="ls-spk" id="lcSay">🔊</button>'
   +'<div class="lc-opts">'+opts.map(function(o,i){ return '<button class="ls-card lc-o" data-i="'+i+'">'+Array(o.n+1).join('<b>'+(window.wPic?wPic(o.w):o.w.e)+'</b>')+'</button>'; }).join('')+'</div><div class="rv-fb" id="lcF"></div></div>';
  document.getElementById('lcSay').onclick=function(){ say(ok.txt,0.75); }; GAME.timer=setTimeout(function(){ say(ok.txt,0.85); },350);
  host.querySelectorAll('.lc-o').forEach(function(b){ b.onclick=function(){ if(!GAME.on||b.disabled)return; var o=opts[+b.dataset.i];
   if(o===ok){ b.classList.add('ok'); host.querySelectorAll('.lc-o').forEach(function(x){x.disabled=true;}); if(!tries)first++; try{markWord({en:w.en,es:w.es,e:w.e},!tries);}catch(e){} sGood(); burst(14);
    document.getElementById('lcF').innerHTML='<b>'+ok.txt+'</b> = '+ok.es; say(ok.txt); r++; gScore(r+'/'+R); GAME.timer=setTimeout(round,2300); }
   else { tries++; b.disabled=true; b.classList.add('no'); sBad(); say(o.txt); } }; }); }
 gScore('0/'+R); round();
};

var GRP=[
 ['fruits','frutas',['🍎','🍌','🍇','🍓','🍐','🍊','🍉','🍒','🍍','🥝']],
 ['animals','animales',['🐶','🐱','🐮','🐷','🐴','🐑','🦁','🐯','🐵','🐘']],
 ['vegetables','verduras',['🥕','🥦','🌽','🥔','🍅','🥒','🧅','🥬','🍆','🫑']],
 ['clothes','ropa',['👕','👖','👗','🧦','🧥','👟','🧢','🧣','🧤','👒']],
 ['vehicles','vehículos',['🚗','🚌','🚲','✈️','🚂','🚢','🚁','🚀','🛵','🚕']],
 ['sea animals','animales del mar',['🐳','🐬','🐙','🦀','🐠','🦈','🦑','🦭','🐡','🐚']],
 ['insects','insectos',['🐝','🐜','🦋','🐞','🦗','🐛','🪲','🦟','🪰','🕷️']],
 ['musical instruments','instrumentos musicales',['🎸','🎹','🥁','🎺','🎻','🎷','🪕','🪗','🪈','🪘']],
 ['sports','deportes',['⚽','🏀','🎾','🏈','⚾','🏐','🏓','🏸','🥊','⛳']],
 ['desserts','postres',['🍰','🍩','🍪','🧁','🍦','🍫','🍭','🍬','🥧','🍮']],
 ['school things','cosas de la escuela',['✏️','📏','📚','🖍️','✂️','📓','🎒','📐','🖊️','📎']],
 ['weather','el clima',['☀️','🌧️','⛄','🌈','⚡','🌪️','☁️','❄️','🌤️','🌫️']],
 ['body parts','partes del cuerpo',['👁️','👂','👃','👄','🦷','✋','🦶','💪','🦵','🧠']],
 ['birds','pájaros',['🐦','🦅','🦉','🦆','🦜','🐧','🦩','🦚','🐓','🦢']]
];
window.GRP=GRP;
window.startOddOne=function(u,lv){
 lv=lv||1; var host=gSetup('🕵️ El intruso · Nivel '+lv);
 var R=Math.min(8,5+lv), r=0, first=0, order=shuffle(GRP.slice());
 function round(){ if(!GAME.on)return; sayCut();
  if(r>=R){ finishGameNode('🕵️ ¡Sos una detective!','Encontraste '+R+' intrusos ('+first+' a la primera) 🔍'); return; }
  var g=order[r%order.length], other=pickR(GRP.filter(function(x){return x!==g;})), three=shuffle(g[2].slice()).slice(0,3), odd=pickR(other[2]), opts=shuffle(three.concat([odd])), tries=0;
  host.innerHTML='<div class="g2 oo"><div class="g2-sub">🕵️ ¿Cuál <b>no va</b> con los demás? · Which one is different?</div>'
   +'<div class="oo-opts">'+opts.map(function(e,i){ return '<button class="ls-card oo-o" data-i="'+i+'"><b>'+e+'</b></button>'; }).join('')+'</div><div class="rv-fb" id="ooF"></div></div>';
  say('Which one is different?',0.85);
  host.querySelectorAll('.oo-o').forEach(function(b){ b.onclick=function(){ if(!GAME.on||b.disabled)return; var e=opts[+b.dataset.i];
   if(e===odd){ b.classList.add('ok'); host.querySelectorAll('.oo-o').forEach(function(x){x.disabled=true; if(x!==b)x.classList.add('grp');}); if(!tries)first++; sGood(); burst(16);
    document.getElementById('ooF').innerHTML='<b>'+three.join(' ')+'</b> are <b>'+g[0]+'</b> = son '+g[1]; say('They are '+g[0]+'!'); r++; gScore(r+'/'+R); GAME.timer=setTimeout(round,2600); }
   else { tries++; b.disabled=true; b.classList.add('no'); sBad(); } }; }); }
 gScore('0/'+R); round();
};
})();
