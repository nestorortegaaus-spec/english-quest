/* 🐾 ¿DE QUIÉN ES? (sonidos y casas de animales): "Which animal says moo?" / "Who lives in the sea?" → elige el animal.
   🧺 PREPARÁ LA MOCHILA: escucha una lista ("I need a pencil, a book and an apple") y toca solo esas cosas en el orden que quiera;
   después toca "¡Listo!". Practica escuchar varias palabras seguidas.
   Usan el sistema de minijuegos (gSetup) y terminan con finishGameNode. PARA SUMAR: preguntas en ANQ, objetos en BAG. */
(function(){
var ANQ=[ /* [pregunta en, pregunta es, respuesta emoji, inglés, castellano, nivel] */
 ['Which animal says "moo"?','¿Qué animal hace "mu"?','🐮','cow','vaca',1],['Which animal says "woof"?','¿Qué animal hace "guau"?','🐶','dog','perro',1],
 ['Which animal says "meow"?','¿Qué animal hace "miau"?','🐱','cat','gato',1],['Which animal says "oink"?','¿Qué animal hace "oink"?','🐷','pig','chancho',1],
 ['Which animal says "baa"?','¿Qué animal hace "bee"?','🐑','sheep','oveja',1],['Which animal says "quack"?','¿Qué animal hace "cuac"?','🦆','duck','pato',1],
 ['Which animal says "roar"?','¿Qué animal ruge?','🦁','lion','león',1],['Which animal says "ribbit"?','¿Qué animal hace "croac"?','🐸','frog','rana',1],
 ['Which animal says "hoot"?','¿Qué animal hace "hu hu"?','🦉','owl','búho',2],['Which animal says "buzz"?','¿Qué animal hace "bzz"?','🐝','bee','abeja',2],
 ['Which animal says "neigh"?','¿Qué animal relincha?','🐴','horse','caballo',2],['Which animal says "cock-a-doodle-doo"?','¿Qué animal hace "kikirikí"?','🐓','rooster','gallo',2],
 ['Who lives in the sea?','¿Quién vive en el mar?','🐙','octopus','pulpo',2],['Who lives on a farm?','¿Quién vive en la granja?','🐄','cow','vaca',2],
 ['Who lives in the jungle?','¿Quién vive en la selva?','🐒','monkey','mono',2],['Who lives in the snow?','¿Quién vive en la nieve?','🐧','penguin','pingüino',2],
 ['Who can fly?','¿Quién puede volar?','🦅','eagle','águila',3],['Who has a long neck?','¿Quién tiene el cuello largo?','🦒','giraffe','jirafa',3],
 ['Who has a trunk?','¿Quién tiene trompa?','🐘','elephant','elefante',3],['Who has stripes?','¿Quién tiene rayas?','🦓','zebra','cebra',3],
 ['Who carries its house on its back?','¿Quién lleva la casa en la espalda?','🐌','snail','caracol',3],['Who makes honey?','¿Quién hace miel?','🐝','bee','abeja',3],
 ['Who jumps with a baby in its pocket?','¿Quién salta con el bebé en la bolsa?','🦘','kangaroo','canguro',4],['Who sleeps upside down?','¿Quién duerme cabeza abajo?','🦇','bat','murciélago',4],
 ['Who has eight legs and makes webs?','¿Quién tiene ocho patas y hace telarañas?','🕷️','spider','araña',4],['Who changes from a caterpillar?','¿Quién viene de una oruga?','🦋','butterfly','mariposa',4],
 ['Who is the biggest animal in the sea?','¿Quién es el animal más grande del mar?','🐳','whale','ballena',5],['Who eats bamboo all day?','¿Quién come bambú todo el día?','🐼','panda','panda',5]
];
/* animales que TAMBIÉN cumplirían la pregunta: no se usan como opción incorrecta (para que no haya dos respuestas válidas) */
var AVOID={'Who lives in the sea?':'🐳🐙🐧','Who lives on a farm?':'🐮🐷🐑🦆🐴🐓🐶🐱🐰','Who lives in the jungle?':'🐒🦁🦓🦒🐘🦋🕷️🐍','Who lives in the snow?':'🐧🐻','Who can fly?':'🦉🐝🐓🦇🦋🦆🦅','Who has stripes?':'🐝🦓','Who makes honey?':'🐝','Which animal says "roar"?':'🦁','Which animal says "buzz"?':'🐝'};
var ALLAN=['🐮','🐶','🐱','🐷','🐑','🦆','🦁','🐸','🦉','🐝','🐴','🐓','🐙','🐒','🐧','🦅','🦒','🐘','🦓','🐌','🦘','🦇','🕷️','🦋','🐳','🐼','🐰','🐻','🐢','🦊'];
window.startAnimalQ=function(u,lv){
 lv=lv||1; var host=gSetup('🐾 ¿De quién es? · Nivel '+lv);
 var L=Math.min(5,lv), pool=shuffle(ANQ.filter(function(q){return q[5]<=L&&q[5]>=L-1;})); if(pool.length<5)pool=shuffle(ANQ.filter(function(q){return q[5]<=L;}));
 var R=Math.min(pool.length,5+Math.min(lv,3)), r=0, first=0, NO=lv>=3?4:3;
 function round(){ if(!GAME.on)return; sayCut();
  if(r>=R){ finishGameNode('🐾 ¡Sabés un montón de animales!','Acertaste '+R+' preguntas ('+first+' a la primera) 🦁'); return; }
  var q=pool[r], opts=[q[2]], tries=0; var av=AVOID[q[0]]||''; shuffle(ALLAN).forEach(function(e){ if(opts.length<NO&&opts.indexOf(e)<0&&av.indexOf(e)<0)opts.push(e); }); opts=shuffle(opts);
  host.innerHTML='<div class="g2 aq"><div class="g2-sub">🐾 Escuchá y tocá el animal</div>'
   +'<div class="qa-q"><img src="'+guideImg('think')+'" alt=""><div class="qa-bub"><b>'+q[0]+'</b>'+(lv<4?'<small>'+q[1]+'</small>':'<small id="aqEs" style="display:none">'+q[1]+'</small><button class="qa-tr" id="aqTr">👀 ¿Qué dice? Ver en castellano</button>')+'<button class="ls-spk sm" id="aqSay">🔊</button></div></div>'
   +'<div class="oo-opts">'+opts.map(function(e,i){ return '<button class="ls-card oo-o" data-i="'+i+'"><b>'+e+'</b></button>'; }).join('')+'</div><div class="rv-fb" id="aqF"></div></div>';
  document.getElementById('aqSay').onclick=function(){ say(q[0],0.8); }; say(q[0],0.85);
  function showEs(){ var e=document.getElementById('aqEs'), t=document.getElementById('aqTr'); if(e)e.style.display='block'; if(t)t.remove(); }
  var trB=document.getElementById('aqTr'); if(trB)trB.onclick=function(){ sTap(); showEs(); };
  host.querySelectorAll('.oo-o').forEach(function(b){ b.onclick=function(){ if(!GAME.on||b.disabled)return; var e=opts[+b.dataset.i];
   if(e===q[2]){ b.classList.add('ok'); host.querySelectorAll('.oo-o').forEach(function(x){x.disabled=true;}); if(!tries)first++; sGood(); burst(14); try{markWord({en:q[3],es:q[4],e:q[2]},!tries);}catch(_){}
    showEs(); document.getElementById('aqF').innerHTML='<b>'+q[2]+' '+q[3]+'</b> = '+q[4]; say('The '+q[3]+'!'); r++; gScore(r+'/'+R); GAME.timer=setTimeout(round,2400); }
   else { tries++; b.disabled=true; b.classList.add('no'); sBad(); if(tries>=2)showEs(); } }; }); }
 gScore('0/'+R); round();
};

var BAG=[['pencil','lápiz','✏️'],['book','libro','📖'],['apple','manzana','🍎'],['ruler','regla','📏'],['scissors','tijera','✂️'],['crayon','crayón','🖍️'],['banana','banana','🍌'],
 ['water bottle','botella de agua','🍶'],['sandwich','sándwich','🥪'],['cookie','galletita','🍪'],['ball','pelota','⚽'],['hat','gorro','🧢'],['umbrella','paraguas','☂️'],['teddy bear','osito','🧸'],
 ['glasses','anteojos','👓'],['key','llave','🔑'],['phone','teléfono','📱'],['camera','cámara','📷'],['notebook','cuaderno','📓'],['juice','jugo','🧃'],['socks','medias','🧦'],['toothbrush','cepillo de dientes','🪥']];
window.startBackpack=function(u,lv){
 lv=lv||1; var host=gSetup('🎒 La mochila · Nivel '+lv);
 var N=Math.min(5,1+lv), SHOW=Math.min(12,N+4+lv), R=Math.min(6,3+Math.ceil(lv/2)), r=0, first=0;
 function esList(a){ var w=a.map(function(x){ return x[1]; }); return w.length===1?w[0]:w.slice(0,-1).join(', ')+' y '+w[w.length-1]; }
 function listTxt(a){ var w=a.map(function(x){return (/^[aeiou]/.test(x[0])?'an ':/s$/.test(x[0])&&x[0]!=='glasses'?'':x[0]==='glasses'?'':'a ')+x[0];}); return w.length===1?w[0]:w.slice(0,-1).join(', ')+' and '+w[w.length-1]; }
 function round(){ if(!GAME.on)return; sayCut();
  if(r>=R){ finishGameNode('🎒 ¡Mochila lista!','Preparaste '+R+' mochilas ('+first+' perfectas) 🎉'); return; }
  var opts=shuffle(BAG.slice()).slice(0,SHOW), want=shuffle(opts.slice()).slice(0,N), picked=[], errs=0, sent='I need '+listTxt(want)+'.';
  host.innerHTML='<div class="g2 bp"><div class="g2-sub">🎒 Escuchá qué hay que llevar y tocá esas cosas</div>'
   +'<div class="bp-top"><button class="ls-spk" id="bpSay">🔊</button><div class="bp-bag" id="bpBag"><span>🎒</span><i id="bpN">0/'+N+'</i></div></div>'
   /* dueño 12/12: abajo va SIEMPRE en inglés lo mismo que dice la voz; el castellano queda escondido detrás de un botón */
   +'<div class="bp-hint bp-sent"><b>'+sent+'</b><small id="bpEs" style="display:none">Necesito: '+esList(want)+'.</small><button class="qa-tr" id="bpTr">👀 Ver en castellano</button></div>'
   +'<div class="bp-grid">'+opts.map(function(x,i){ return '<button class="ls-card bp-o" data-i="'+i+'"><b>'+x[2]+'</b>'+(lv<2?'<small>'+x[0]+'</small>':'')+'</button>'; }).join('')+'</div>'
   +'<button class="btn teal" id="bpGo" disabled>¡Listo! ✓</button><div class="rv-fb" id="bpF"></div></div>';
  document.getElementById('bpSay').onclick=function(){ say(sent,0.75); }; GAME.timer=setTimeout(function(){ say(sent,0.8); },350);
  var bpTr=document.getElementById('bpTr'); bpTr.onclick=function(){ sTap(); document.getElementById('bpEs').style.display='block'; bpTr.remove(); };
  var go=document.getElementById('bpGo');
  host.querySelectorAll('.bp-o').forEach(function(b){ b.onclick=function(){ if(!GAME.on||b.disabled)return; var x=opts[+b.dataset.i];
   if(want.indexOf(x)>=0){ b.disabled=true; b.classList.add('ok'); picked.push(x); say(x[0]); try{tone(600+picked.length*60,.08,'triangle',.15,0);}catch(_){} document.getElementById('bpN').textContent=picked.length+'/'+N; var bg=document.getElementById('bpBag'); bg.classList.remove('pop'); void bg.offsetWidth; bg.classList.add('pop'); if(picked.length>=N)go.disabled=false; }
   else { errs++; b.classList.add('no'); sBad(); say(x[0]); setTimeout(function(){ b.classList.remove('no'); },500); } }; });
  go.onclick=function(){ if(!GAME.on)return; go.disabled=true; if(!errs)first++; sGood(); burst(30); want.forEach(function(x){ try{markWord({en:x[0],es:x[1],e:x[2]},!errs);}catch(_){} });
   document.getElementById('bpF').innerHTML='<b>'+sent+'</b><br>'+want.map(function(x){return x[2]+' '+x[1];}).join(' · '); sayBoth(sent,'¡Muy bien, ya está todo!'); r++; gScore(r+'/'+R); GAME.timer=setTimeout(round,3200); }; }
 gScore('0/'+R); round();
};
})();
