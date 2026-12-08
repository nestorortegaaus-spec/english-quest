/* 🛍️ TIENDA DE JUGUETES, BAÑO Y DORMIR (como el Almacén de comida):
   los objetos de base son gratis; los de la tienda se compran con 💎: los chiquitos se gastan (S.home.toyU = {id:usos}), los grandes quedan para siempre (S.home.toys = {id:1}).
   Los comprados llenan más la necesidad y dan más cariño. PARA SUMAR: agregar en TOYS. */
(function(){
var TOYS={
 play:[ /* [id, emoji, inglés, castellano, ⭐] */
  ['yoyo','🪀','yo-yo','yoyó',8],['puzzle','🧩','puzzle','rompecabezas',8],['blocks','🧱','blocks','bloques',8],['frisbee','🥏','frisbee','frisbi',10],
  ['balloon','🎈','balloon','globo',6],['tennis','🎾','tennis ball','pelota de tenis',8],['basket','🏀','basketball','pelota de básquet',10],['drum','🥁','drum','tambor',12],
  ['piano','🎹','piano','piano',15],['trumpet','🎺','trumpet','trompeta',12],['robot','🤖','robot','robot',18],['dino','🦖','toy dinosaur','dinosaurio de juguete',15],
  ['wand','🪄','magic wand','varita mágica',18],['game','🎮','video game','videojuego',22],['rocket','🚀','toy rocket','cohete de juguete',20],['doll','🪆','doll','muñeca',12]],
 bath:[
  ['bubbles','🫧','bubble bath','baño de burbujas',8],['shampoo','🧴','shampoo','champú',6],['toothbrush','🪥','toothbrush','cepillo de dientes',6],['comb','🪮','comb','peine',6],
  ['boat','⛵','toy boat','barquito',10],['fishy','🐠','toy fish','pececito de juguete',8],['mirror','🪞','mirror','espejo',8],['flower','🌸','flower soap','jabón de flores',10],
  ['bucket','🪣','bucket','balde',8],['swim','🩱','swimsuit','malla',12]],
 sleep:[
  ['sofa','🛋️','sofa bed','sofá cama',15],['tent','⛺','tent','carpa',18],['sleepbag','🛌','sleeping bag','bolsa de dormir',12],['cloud','☁️','cloud bed','cama de nube',22],
  ['basket2','🧺','basket bed','camita canasta',10],['nest','🪺','nest','nidito',12],['castle','🏰','castle bed','cama castillo',25],['lamp','🌟','star lamp','lámpara de estrella',10],
  ['music','🎶','lullaby','canción de cuna',8],['candle','🕯️','night light','lucecita',8],['socks','🧦','warm socks','medias calentitas',6],['crescent','🌛','moon pillow','almohada de luna',12]]
};
window.TOYS=TOYS;
function owned(){ var h=hData(); if(!h.toys)h.toys={}; return h.toys; }
function uses(){ var h=hData(); if(!h.toyU)h.toyU={}; return h.toyU; }
/* 💎 dueño 8/12: todo con gemas. Lo chiquito se GASTA (USES = cuántas veces se puede usar; precio ⭐×3);
   lo grande queda para SIEMPRE como colección (precio ⭐×10). Lo que ya estaba comprado (h.toys) queda para siempre. */
var USES={balloon:5,bubbles:8,shampoo:8,toothbrush:15,flower:8,candle:10,music:10,socks:10};
function isCons(x){ return !!USES[x[0]]; }
function gp(x){ return isCons(x)?x[4]*3:x[4]*10; }
/* lista del panel: [emoji, inglés, frase, ⭐, 💎, idTienda, usos que quedan (0 = para siempre), comprado] → primero lo comprado, después lo gratis */
window.toyItems=function(k){ var base=HACTS[k].items; if(!TOYS[k])return base; var O=owned(), U=uses(), out=[];
 TOYS[k].filter(function(t){return O[t[0]]||U[t[0]]>0;}).forEach(function(t){ out.push([t[1],t[2],'I love my '+t[2]+'!',0,0,t[0],O[t[0]]?0:U[t[0]],true,t[3]]); });
 return out.concat(base); };
window.toyUse=function(it,p,k){ if(!it[5]||!it[7])return; var A=HACTS[k]; p.nd[A.need]=Math.min(100,p.nd[A.need]+15); p.nd.love=Math.min(100,p.nd.love+5);
 if(!owned()[it[5]]){ var U=uses(); U[it[5]]=Math.max(0,(U[it[5]]||0)-1); if(!U[it[5]]){ delete U[it[5]]; var x=TOYS[k].find(function(t){return t[0]===it[5];}); setTimeout(function(){ try{ toast('🫙 Se terminó '+(x?x[3]:'')+'. Podés comprar otro en la tienda 🛒'); }catch(e){} },1400); } } };
var NAME={play:['⚽','Juguetería','juguetes'],bath:['🛁','Tienda de baño','cosas de baño'],sleep:['😴','Tienda de dormir','cosas para dormir']};
window.toyShopBtn=function(k){ return TOYS[k]?'<button class="btn teal fd-shopb" onclick="openToyShop(\''+k+'\')">🛒 Comprar más '+NAME[k][2]+'</button>':''; };
window.openToyShop=function(k){ try{sTap();}catch(e){} var ov=document.createElement('div'); ov.className='pk-ov fd-ov';
 function close(){ ov.remove(); try{renderHome();}catch(_){} }
 function draw(){ var O=owned(), U=uses();
  ov.innerHTML='<div class="pk-box fd-box"><h2>'+NAME[k][0]+' '+NAME[k][1]+'</h2><div class="fd-bal">Tenés <b>💎 '+(S.gems||0)+'</b> · 🔁 = se gasta con el uso · ♾️ = tuyo para siempre</div>'
   +'<div class="fd-grid">'+TOYS[k].map(function(x){ var has=O[x[0]], can=(S.gems||0)>=gp(x), left=U[x[0]]||0;
     return '<button class="fd-it'+(has?' fav':can?'':' poor')+'" data-id="'+x[0]+'"><b>'+x[1]+'</b><span>'+x[2]+'</span><small>'+x[3]+'</small><em>'+(has?'✔ ¡Es tuyo!':(isCons(x)?'🔁 x'+USES[x[0]]+' · ':'♾️ ')+'💎 '+gp(x))+'</em>'+(left?'<u>te quedan '+left+'</u>':'')+'</button>'; }).join('')+'</div>'
   +'<button class="btn ghost" id="fdX">Listo</button></div>';
  ov.querySelectorAll('.fd-it').forEach(function(b){ b.onclick=function(){ var x=TOYS[k].find(function(t){return t[0]===b.dataset.id;}); try{say(x[2]);}catch(e){}
   if(owned()[x[0]]){ toast('✔ Ya tenés '+x[3]+'. ¡Usalo en '+(HACTS[k].n)+'!'); return; }
   if((S.gems||0)<gp(x)){ try{sBad();}catch(e){} var fr=friendById(hData().cur); toast((fr?'A '+fr.n+' le encantaría '+x[3]+'. ':'')+'Te faltan '+(gp(x)-(S.gems||0))+' 💎. ¡Hacé una lección y ganá gemas! 📖'); return; }
   S.gems-=gp(x); if(isCons(x)){ var U2=uses(); U2[x[0]]=(U2[x[0]]||0)+USES[x[0]]; } else owned()[x[0]]=1; save(); try{sGood();burst(20);}catch(e){}
   toast('🛍️ ¡Compraste '+x[3]+' ('+x[2]+')'+(isCons(x)?' para usar '+USES[x[0]]+' veces':'')+'! Ya aparece en '+HACTS[k].n); draw(); }; });
  ov.querySelector('#fdX').onclick=close; }
 draw(); document.body.appendChild(ov); ov.onclick=function(e){ if(e.target===ov)close(); }; };
})();
