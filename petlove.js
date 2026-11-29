/* 💕 CARICIAS: cuando la nena toca a su mascota (corazones), la mascota dice una frase DISTINTA cada vez.
   Cada mascota tiene más de 500 frases: se arman con una reacción (incluye el sonido de SU animal) + una frase de cariño
   (generales + las frases propias de esa mascota en PET_CHAT). Rotan sin repetir: recorre todas antes de volver a empezar
   (S.loveIx[id] = posición; se avanza con un salto primo, así no hace falta guardar la lista). */
(function(){
var OPEN=[['Hee hee!','¡Ji ji!'],['Yay!','¡Bien!'],['Aww!','¡Aww!'],['Oh!','¡Oh!'],['Wow!','¡Guau!'],['Mmm…','Mmm…'],['Yippee!','¡Yupi!'],
 ['Ha ha!','¡Ja ja!'],['Oh, that tickles!','¡Ay, me hacés cosquillas!'],['More, please!','¡Más, por favor!'],['So nice!','¡Qué lindo!'],
 ['Hello, friend!','¡Hola, amiga!'],['Again!','¡Otra vez!'],['Hooray!','¡Hurra!'],['Ooh!','¡Uuh!'],['That feels good!','¡Qué rico se siente!'],
 ['Hi there!','¡Hola!'],['Oh my!','¡Ay, mirá!'],['Yes, yes!','¡Sí, sí!'],['Look at me!','¡Mirame!']];
var SOUND={fox:['Yip yip!','¡Yip yip!'],kitty:['Purr…','Purr…'],puppy:['Woof woof!','¡Guau guau!'],bunny:['Hop hop!','¡Salto salto!'],penguin:['Squawk!','¡Cuac!'],
 panda:['Munch munch!','¡Ñam ñam!'],unicorn:['Neigh!','¡Iiii!'],dragon:['Rawr!','¡Grrr!'],koala:['Yawn…','Bostezo…'],lion:['Roar!','¡Grrr!'],turtle:['Slowly…','Despacito…'],
 owl:['Hoot hoot!','¡Hu hu!'],hamster:['Squeak!','¡Iiic!'],frog:['Ribbit!','¡Croac!'],monkey:['Ooh ooh ah ah!','¡Uh uh ah ah!'],tiger:['Grrr!','¡Grrr!'],
 elephant:['Toot toot!','¡Tuuu tuuu!'],giraffe:['Munch!','¡Ñam!'],seal:['Arf arf!','¡Arf arf!'],bear:['Grr-hug!','¡Grr-abrazo!'],alpaca:['Hum hum!','¡Mmm mmm!'],
 squirrel:['Chit chit!','¡Chit chit!'],hippo:['Splash!','¡Splash!'],deer:['Hop!','¡Hop!'],raccoon:['Chirp!','¡Chirp!'],sloth:['Zzz… oh!','Zzz… ¡oh!'],
 hedgehog:['Sniff sniff!','¡Snif snif!'],redpanda:['Squeak squeak!','¡Iiic iiic!'],otter:['Squeak!','¡Iiic!']};
var LOVE=[['I love you so much!','¡Te quiero muchísimo!'],['You are my best friend!','¡Sos mi mejor amiga!'],['I am so happy with you!','¡Soy re feliz con vos!'],
 ['Your hands are so soft!','¡Tus manos son re suaves!'],['Can I have another hug?','¿Me das otro abrazo?'],['You make my heart sing!','¡Hacés cantar a mi corazón!'],
 ['Thank you for taking care of me!','¡Gracias por cuidarme!'],['Let\'s play together later!','¡Juguemos juntas después!'],['You are the best!','¡Sos la mejor!'],
 ['My heart is full of love!','¡Mi corazón está lleno de amor!'],['I feel warm and cozy!','¡Qué calorcito y qué comodidad!'],['You are so kind!','¡Sos re buena!'],
 ['I missed you today!','¡Hoy te extrañé!'],['Pet me again, please!','¡Acariciame otra vez, por favor!'],['This is my favorite thing!','¡Esto es lo que más me gusta!'],
 ['We are a great team!','¡Somos un gran equipo!'],['I want to stay with you forever!','¡Quiero quedarme con vos para siempre!'],['You make me smile!','¡Me hacés sonreír!'],
 ['Do you love me too?','¿Vos también me querés?'],['Hugs are magic!','¡Los abrazos son mágicos!'],['I feel like dancing!','¡Tengo ganas de bailar!'],
 ['You are so sweet!','¡Sos re dulce!'],['Best day ever!','¡El mejor día de todos!'],['I am the luckiest pet!','¡Soy la mascota con más suerte!'],
 ['Let\'s learn English together!','¡Aprendamos inglés juntas!'],['You have a big heart!','¡Tenés un corazón enorme!'],['I am never sad with you!','¡Con vos nunca estoy triste!'],
 ['A little more, here!','¡Un poquito más, acá!'],['That is the perfect spot!','¡Justo ahí!'],['I feel so loved!','¡Siento tanto amor!']];
function lines(id){ var op=OPEN.concat(SOUND[id]?[SOUND[id]]:[]), st=LOVE.concat((window.PET_CHAT&&PET_CHAT[id])||[]), out=[];
 op.forEach(function(a){ st.forEach(function(b){ out.push([a[0]+' '+b[0],a[1]+' '+b[1]]); }); }); return out; }
var CACHE={};
function next(id){ var L=CACHE[id]||(CACHE[id]=lines(id)), N=L.length; if(!S.loveIx)S.loveIx={};
 var P=[389,401,409,419,421,431,433,439].find(function(p){ return N%p!==0; })||1; var k=S.loveIx[id]||0; S.loveIx[id]=k+1; try{save();}catch(e){}
 return L[(k*P+7)%N]; }
window.petLoveCount=function(id){ return lines(id).length; };
var _talk=window.petTalk;
window.petTalk=function(k,ph,it){ if(k==='love'&&ph==='start'){ try{ var id=hData().cur, l=next(id); homeSay(l[0],l[1]); return; }catch(e){} } return _talk.apply(this,arguments); };
})();
