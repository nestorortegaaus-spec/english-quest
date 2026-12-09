/* 📖 CUENTO DEL DÍA (dueño 8/12, técnica preview-review): premio al cumplir la meta del día.
   Fase 'es': el cuento en castellano con 3-4 palabras clave en inglés (tocar = se escucha).
   Fase 'en' (la próxima vez que cumple la meta, otro día): el MISMO cuento en inglés, con audio,
   tocar una palabra muestra la traducción, y 3 preguntas de comprensión. Después pasa al siguiente.
   Estado: S.dtx={i, ph:'es'|'en', d:fecha en que lo abrió, done:1 si lo terminó}. */
(function(){
var TX=[
 {t:'The Picnic',es:'Zorro va al {parque|park} con su amigo Oso. Llevan una canasta con {manzanas|apples} rojas. Se sientan debajo de un {árbol|tree} grande. De repente, empieza a {llover|rain}. ¡Corren a casa riéndose!',
  en:'Fox goes to the park with his friend Bear. They take a basket with red apples. They sit under a big tree. Suddenly, it starts to rain. They run home and laugh!',
  q:[['Who goes to the park with Fox?','Bear','Cat','Owl'],['What color are the apples?','red','blue','green'],['What starts?','the rain','the snow','the music']]},
 {t:'The Lost Ball',es:'Perro tiene una {pelota|ball} azul. Juega en el {jardín|garden} todos los días. Un día, ¡la pelota no está! Perro busca debajo de la {cama|bed} y detrás de la {puerta|door}. La tiene Gata. ¡Ella también quiere jugar!',
  en:'Dog has a blue ball. He plays in the garden every day. One day, the ball is not there! Dog looks under the bed and behind the door. Cat has the ball. She wants to play too!',
  q:[['What color is the ball?','blue','red','yellow'],['Where does Dog play?','in the garden','in the school','in the sea'],['Who has the ball?','Cat','Bear','Fox']]},
 {t:'The Snowman',es:'Es una {mañana|morning} fría. Hay {nieve|snow} blanca por todos lados. Pingüino y Conejo hacen un muñeco de nieve grande. Le ponen una {nariz|nose} de {zanahoria|carrot} y un gorro rojo. ¡El muñeco se ve muy feliz!',
  en:'It is a cold morning. There is white snow everywhere. Penguin and Rabbit make a big snowman. They give him a carrot nose and a red hat. The snowman looks very happy!',
  q:[['Who makes the snowman?','Penguin and Rabbit','Dog and Cat','Fox and Bear'],['What is the nose?','a carrot','an apple','a banana'],['What color is the hat?','red','green','blue']]},
 {t:'Owl\'s Birthday',es:'Hoy es el {cumpleaños|birthday} de Búho. Sus amigos hacen una {torta|cake} de chocolate. Zorro trae {globos|balloons} y Conejita trae {flores|flowers}. Cantan "¡Feliz cumpleaños!". Búho está muy feliz y dice "¡Gracias!".',
  en:'Today is Owl\'s birthday. Her friends make a chocolate cake. Fox brings balloons and Bunny brings flowers. They sing "Happy Birthday!" Owl is very happy and says "Thank you!"',
  q:[['What cake do they make?','chocolate','lemon','carrot'],['Who brings balloons?','Fox','Owl','Bunny'],['What does Owl say?','Thank you!','Good night!','Goodbye!']]},
 {t:'At the Beach',es:'Tortuga y Nutria van a la {playa|beach}. El {sol|sun} está fuerte y el {mar|sea} es azul. Nutria nada en el agua. Tortuga hace un {castillo|castle} de arena. A la noche miran las estrellas.',
  en:'Turtle and Otter go to the beach. The sun is hot and the sea is blue. Otter swims in the water. Turtle builds a sand castle. At night, they look at the stars.',
  q:[['Where do they go?','to the beach','to the park','to school'],['Who swims?','Otter','Turtle','Bear'],['What does Turtle build?','a sand castle','a snowman','a cake']]},
 {t:'The Little Seed',es:'Panda tiene una {semilla|seed} chiquita. La pone en la tierra y le da {agua|water}. Todos los días sale el sol. Después de una {semana|week} sale una plantita verde. ¡Al poco tiempo hay una {flor|flower} amarilla grande!',
  en:'Panda has a little seed. He puts it in the ground and gives it water. Every day, the sun shines. After one week, a small green plant comes out. Soon, there is a big yellow flower!',
  q:[['What does Panda have?','a seed','a ball','a book'],['What does he give it?','water','milk','juice'],['What color is the flower?','yellow','purple','blue']]},
 {t:'The School Bus',es:'Todas las mañanas, León se toma el {colectivo|bus} de la {escuela|school}. El colectivo es grande y amarillo. León se sienta al lado de su amiga Cebra. Leen juntos un {libro|book} {divertido|funny}. Después llegan a la escuela.',
  en:'Every morning, Lion takes the school bus. The bus is big and yellow. Lion sits next to his friend Zebra. They read a funny book together. Then they arrive at school.',
  q:[['What color is the bus?','yellow','red','green'],['Who sits next to Lion?','Zebra','Penguin','Owl'],['What do they read?','a funny book','a sad letter','a map']]},
 {t:'A Rainy Day',es:'Está lloviendo. Conejita no puede jugar {afuera|outside}. Está un poco {triste|sad}. Entonces mamá dice: "¡{Pintemos|Let\'s paint}!". Conejita pinta un {arcoíris|rainbow} de muchos colores. ¡Ahora está feliz!',
  en:'It is raining. Bunny can\'t play outside. She is a little sad. Then Mom says, "Let\'s paint!" Bunny paints a rainbow with many colors. Now she is happy!',
  q:[['Why can\'t Bunny play outside?','It is raining.','It is night.','She is sick.'],['What does Bunny paint?','a rainbow','a cat','a house'],['How is Bunny at the end?','happy','sad','angry']]},
 {t:'The Space Trip',es:'Robot tiene un {cohete|rocket} chiquito. Vuela a la {luna|moon}. La luna es gris y silenciosa. ¡Ahí Robot {salta|jumps} muy alto! Después vuelve a casa y les cuenta a sus {amigos|friends}.',
  en:'Robot has a small rocket. He flies to the moon. The moon is gray and quiet. Robot jumps very high there! Then he flies back home and tells his friends.',
  q:[['Where does Robot fly?','to the moon','to the sea','to the zoo'],['What color is the moon?','gray','green','pink'],['What does Robot do there?','He jumps very high.','He sleeps.','He eats pizza.']]},
 {t:'Breakfast',es:'Oso tiene {hambre|hungry}. En el {desayuno|breakfast} come pan con {miel|honey}. Toma un vaso de {leche|milk}. También come una banana. ¡Ahora Oso está listo para el día!',
  en:'Bear is hungry. For breakfast, he eats bread with honey. He drinks a glass of milk. He also eats a banana. Now Bear is ready for the day!',
  q:[['What does Bear eat with the bread?','honey','cheese','jam'],['What does he drink?','milk','juice','tea'],['What fruit does he eat?','a banana','an apple','an orange']]},
 {t:'The Kite',es:'Es un día con mucho {viento|windy}. Zorro y Búho suben la {colina|hill} con un {barrilete|kite} rojo. El viento lleva el barrilete muy alto en el {cielo|sky}. ¡Búho vuela al lado! Zorro se ríe y dice: "¡Sos un barrilete pájaro!".',
  en:'It is a windy day. Fox and Owl go up the hill with a red kite. The wind takes the kite very high in the sky. Owl flies next to it! Fox laughs and says, "You are a bird kite!"',
  q:[['What color is the kite?','red','blue','white'],['Where do they go?','up the hill','to the beach','to the kitchen'],['Who flies next to the kite?','Owl','Fox','Bear']]},
 {t:'The New Friend',es:'Llega una chica {nueva|new} a la clase. Se llama Koala. Es {tímida|shy} y se sienta sola. Pingüino le dice: "¡{Hola|Hello}! ¿Querés jugar?". Koala {sonríe|smiles}. Ahora son mejores amigas.',
  en:'A new girl comes to class. Her name is Koala. She is shy and sits alone. Penguin says, "Hello! Do you want to play?" Koala smiles. Now they are best friends.',
  q:[['Who is new in class?','Koala','Penguin','Lion'],['How is Koala at first?','shy','angry','sleepy'],['What does Penguin say?','Hello! Do you want to play?','Go away!','Good night!']]},
 {t:'The Treasure',es:'Nutria encuentra un {mapa|map} viejo. El mapa muestra una X grande cerca del {río|river}. Nutria y Tortuga caminan hasta el río y {cavan|dig}. ¡Encuentran una {caja|box}! Adentro hay caracoles brillantes.',
  en:'Otter finds an old map. The map shows a big X near the river. Otter and Turtle walk to the river and dig. They find a box! Inside there are shiny shells.',
  q:[['What does Otter find?','an old map','a red ball','a cake'],['Where is the X?','near the river','on the moon','in the school'],['What is in the box?','shiny shells','apples','books']]},
 {t:'Good Night',es:'Es de {noche|night}. Pandita se da un {baño|bath} y se lava los {dientes|teeth}. Después se pone el {piyama|pajamas}. Mamá le lee un {cuento|story}. Panda cierra los ojos y se duerme. ¡Buenas noches, Panda!',
  en:'It is night. Little Panda takes a bath and brushes his teeth. Then he puts on his pajamas. Mom reads him a story. Panda closes his eyes and sleeps. Good night, Panda!',
  q:[['What does Mom read?','a story','a map','a menu'],['What does Panda put on?','his pajamas','his hat','his shoes'],['What does Panda do at the end?','He sleeps.','He runs.','He sings.']]}
];
var GL={the:'el / la',a:'un / una',an:'un / una',and:'y',is:'es / está',are:'son / están',it:'eso',he:'él',she:'ella',they:'ellos',his:'su (de él)',her:'su (de ella)',with:'con',to:'a / hacia',in:'en',on:'sobre / en',at:'en',under:'debajo de',of:'de',very:'muy',big:'grande',small:'chico',little:'chiquito',happy:'feliz',sad:'triste',has:'tiene',have:'tienen',
 goes:'va',go:'van',friend:'amigo',friends:'amigos',take:'llevan',takes:'lleva / se toma',basket:'canasta',red:'rojo',blue:'azul',green:'verde',yellow:'amarillo',white:'blanco',gray:'gris',sit:'se sientan',sits:'se sienta',tree:'árbol',suddenly:'de repente',starts:'empieza',rain:'lluvia / llover',run:'corren',home:'casa',laugh:'se ríen',laughs:'se ríe',park:'parque',apples:'manzanas',
 dog:'perro',ball:'pelota',plays:'juega',play:'jugar',garden:'jardín',every:'cada / todos',day:'día',one:'un / uno',not:'no',there:'ahí / hay',looks:'busca / se ve',behind:'detrás de',bed:'cama',door:'puerta',cat:'gata',wants:'quiere',want:'querés',too:'también',
 cold:'frío',morning:'mañana',snow:'nieve',everywhere:'por todos lados',penguin:'pingüino',rabbit:'conejo',make:'hacen',snowman:'muñeco de nieve',give:'le dan',him:'a él / le',carrot:'zanahoria',nose:'nariz',hat:'gorro',
 today:'hoy',birthday:'cumpleaños',owl:'búho',chocolate:'chocolate',cake:'torta',fox:'zorro',brings:'trae',balloons:'globos',bunny:'conejita',flowers:'flores',sing:'cantan',says:'dice',thank:'gracias',you:'vos / te',
 turtle:'tortuga',otter:'nutria',beach:'playa',sun:'sol',hot:'caliente / fuerte',sea:'mar',swims:'nada',water:'agua',builds:'construye',sand:'arena',castle:'castillo',night:'noche',look:'miran',stars:'estrellas',
 panda:'panda',seed:'semilla',puts:'pone / se pone',ground:'tierra',gives:'le da',shines:'brilla',after:'después de',week:'semana',plant:'planta',comes:'sale / llega',out:'afuera',soon:'pronto',there:'ahí / hay',flower:'flor',
 lion:'león',school:'escuela',bus:'colectivo',next:'al lado',zebra:'cebra',read:'leen',reads:'lee',funny:'divertido',book:'libro',together:'juntos',then:'después / entonces',arrive:'llegan',
 raining:'lloviendo',can:'puede',outside:'afuera',mom:'mamá',paint:'pintar',paints:'pinta',rainbow:'arcoíris',many:'muchos',colors:'colores',now:'ahora',
 robot:'robot',rocket:'cohete',flies:'vuela',moon:'luna',quiet:'silenciosa',jumps:'salta',high:'alto',back:'de vuelta',tells:'les cuenta',
 bear:'oso',hungry:'con hambre',for:'para',breakfast:'desayuno',eats:'come',bread:'pan',honey:'miel',drinks:'toma',glass:'vaso',milk:'leche',also:'también',banana:'banana',ready:'listo',
 windy:'con viento',up:'arriba',hill:'colina',kite:'barrilete',wind:'viento',sky:'cielo',bird:'pájaro',
 new:'nueva',girl:'chica',class:'clase',name:'nombre',koala:'koala',shy:'tímida',alone:'sola',hello:'hola',do:'(pregunta)',smiles:'sonríe',best:'mejores',
 finds:'encuentra',find:'encuentran',old:'viejo',map:'mapa',shows:'muestra',near:'cerca de',river:'río',walk:'caminan',dig:'cavan',box:'caja',inside:'adentro',shiny:'brillantes',shells:'caracoles',
 bath:'baño',brushes:'se cepilla',teeth:'dientes',pajamas:'piyama',story:'cuento',closes:'cierra',eyes:'ojos',sleeps:'duerme',good:'buenas / bueno'};
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }
function td(){ return typeof dkey==='function'?dkey():new Date().toDateString(); }
function cur(){ var t=td(), x=S.dtx; if(!x||typeof x.i!=='number')x=S.dtx={i:0,ph:'es',d:null,done:0};
 if(x.done&&x.d&&x.d!==t){ if(x.ph==='es')x.ph='en'; else { x.i=(x.i+1)%TX.length; x.ph='es'; } x.done=0; x.d=null; }
 return x; }
function spk(t,r){ try{ say(t,r||0.85); }catch(e){} }
window.dtxSay=function(w){ spk(w,0.8); };
window.dtxBtn=function(){ var x=cur(); if(x.done&&x.d===td())return '';
 return '<button class="btn teal dtx-go" onclick="dtxOpen()">'+(x.ph==='es'?'📖 Cuento del día':'📖 Story of the day 🇬🇧')+'</button>'; };
var CSS='.dtx-ov{position:fixed;inset:0;z-index:9000;background:rgba(30,20,60,.55);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;}'
 +'.dtx-c{background:#fff;border-radius:22px;max-width:480px;width:100%;max-height:92vh;overflow-y:auto;padding:20px 18px 18px;box-sizing:border-box;box-shadow:0 10px 40px rgba(0,0,0,.3);position:relative;text-align:left;}'
 +'.dtx-c h2{margin:0 0 4px;font-size:24px;color:#5B3FC4;text-align:center;}.dtx-sub{text-align:center;color:#888;font-size:14px;margin-bottom:12px;}'
 +'.dtx-tx{font-size:20px;line-height:1.7;color:#333;}.dtx-k{background:#FFF1C2;border-radius:8px;padding:1px 6px;cursor:pointer;white-space:nowrap;}.dtx-k b{color:#D2691E;}'
 +'.dtx-w{cursor:pointer;border-radius:6px;}.dtx-w:active,.dtx-w.on{background:#DDEBFF;}'
 +'.dtx-tip{position:sticky;bottom:0;background:#5B3FC4;color:#fff;border-radius:14px;padding:8px 12px;font-size:18px;text-align:center;margin-top:10px;min-height:24px;}'
 +'.dtx-q{margin-top:16px;padding:12px;border-radius:16px;background:#F4F0FF;}.dtx-q p{margin:0 0 8px;font-size:18px;font-weight:700;color:#3D2A8C;}'
 +'.dtx-o{display:block;width:100%;margin:6px 0;padding:10px;border-radius:12px;border:2px solid #CFC3FF;background:#fff;font:inherit;font-size:17px;text-align:left;cursor:pointer;}'
 +'.dtx-o.ok{background:#D8F7D2;border-color:#4CAF50;}.dtx-o.no{background:#FFE0E0;border-color:#E57373;}.dtx-o:disabled{cursor:default;}'
 +'.dtx-x{position:absolute;right:10px;top:8px;border:0;background:none;font-size:24px;cursor:pointer;color:#999;}'
 +'.dtx-c .btn{display:block;margin:16px auto 0;}.dtx-go{margin:4px auto 8px!important;padding:8px 18px!important;font-size:17px!important;min-height:0!important;}';
var st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);
var QS=null, GOT=0;
function shuf(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)), t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
window.dtxOpen=function(){ try{ sTap(); }catch(e){} var x=cur(), T=TX[x.i]; x.d=td(); save();
 var h='<button class="dtx-x" onclick="dtxClose()">✕</button>';
 if(x.ph==='es'){
  h+='<h2>📖 Cuento del día</h2><div class="dtx-sub">"'+esc(T.t)+'" · Tocá las palabras amarillas para escucharlas en inglés 🔊</div>'
   +'<div class="dtx-tx">'+esc(T.es).replace(/\{([^|}]+)\|([^}]+)\}/g,function(m,a,b){ return '<span class="dtx-k" onclick="dtxSay(\''+b.replace(/'/g,"\\'").replace(/&#39;/g,'')+'\')">'+a+' <b>'+b+'</b></span>'; })+'</div>'
   +'<p class="dtx-sub" style="margin-top:14px">🇬🇧 La próxima vez vas a leer este mismo cuento <b>en inglés</b>. ¡Ya vas a saber de qué se trata!</p>'
   +'<button class="btn sun" onclick="dtxDone()">¡Lo leí! ✅</button>';
 } else {
  GOT=0; QS=T.q.map(function(q){ return {q:q[0],a:q[1],o:shuf(q.slice(1)),t:0}; });
  var words=T.en.split(/(\s+)/).map(function(w){ if(/^\s+$/.test(w))return w; var k=w.toLowerCase().replace(/[^a-z']/g,'').replace(/'s$/,''); return '<span class="dtx-w" onclick="dtxW(this,\''+k.replace(/'/g,"\\'")+'\')">'+esc(w)+'</span>'; }).join('');
  h+='<h2>📖 Story of the day</h2><div class="dtx-sub">"'+esc(T.t)+'" · Tocá una palabra para ver qué significa</div>'
   +'<div style="text-align:center;margin-bottom:10px"><button class="btn teal" style="margin:0 auto" onclick="dtxRead()">🔊 Listen</button></div>'
   +'<div class="dtx-tx">'+words+'</div><div class="dtx-tip" id="dtxTip">👆 Tap a word</div>'
   +QS.map(function(q,i){ return '<div class="dtx-q"><p>'+(i+1)+'. '+esc(q.q)+' <span style="cursor:pointer" onclick="dtxSay(\''+q.q.replace(/'/g,"\\'")+'\')">🔊</span></p>'+q.o.map(function(o,j){ return '<button class="dtx-o" id="dtxO'+i+'_'+j+'" onclick="dtxA('+i+','+j+')">'+esc(o)+'</button>'; }).join('')+'</div>'; }).join('')
   +'<div id="dtxEnd"></div>';
 }
 var ov=document.createElement('div'); ov.className='dtx-ov'; ov.id='dtxOv'; ov.innerHTML='<div class="dtx-c">'+h+'</div>'; document.body.appendChild(ov);
 if(x.ph==='en')setTimeout(function(){ spk(T.en,0.8); },400);
};
window.dtxRead=function(){ var x=cur(); spk(TX[x.i].en,0.8); };
window.dtxW=function(el,k){ var p=document.querySelectorAll('.dtx-w.on'); for(var i=0;i<p.length;i++)p[i].classList.remove('on'); el.classList.add('on');
 var g=GL[k]; document.getElementById('dtxTip').innerHTML='<b>'+esc(el.textContent.replace(/[^A-Za-z']/g,''))+'</b>'+(g?' = '+esc(g):''); spk(el.textContent.replace(/[^A-Za-z']/g,''),0.8); };
window.dtxA=function(i,j){ var q=QS[i]; if(q.ok)return; var o=q.o[j], b=document.getElementById('dtxO'+i+'_'+j); q.t++;
 if(o===q.a){ q.ok=1; b.classList.add('ok'); for(var k=0;k<q.o.length;k++)document.getElementById('dtxO'+i+'_'+k).disabled=true; if(q.t===1)GOT++; try{ sTap(); }catch(e){} spk(o,0.85);
  if(QS.every(function(z){return z.ok;})){ var g=5+GOT*5; document.getElementById('dtxEnd').innerHTML='<p class="dtx-sub" style="font-size:18px;color:#3D2A8C;margin-top:14px">🎉 ¡Entendiste el cuento en inglés! '+GOT+' de 3 a la primera.</p><button class="btn sun" onclick="dtxDone('+g+')">Recibir 💎 +'+g+'</button>'; }
 } else { b.classList.add('no'); b.disabled=true; try{ sBad&&sBad(); }catch(e){} } };
window.dtxDone=function(g){ var x=cur(); if(!x.done){ g=g||5; x.done=1; x.d=td(); S.gems=(S.gems||0)+g; save(); try{ toast('📖 +'+g+' 💎 ¡Cuento del día!'); }catch(e){} try{ burst(80); }catch(e){} }
 dtxClose(); var b=document.querySelector('.dtx-go'); if(b)b.remove(); };
window.dtxClose=function(){ var o=document.getElementById('dtxOv'); if(o)o.remove(); try{ speechSynthesis.cancel(); }catch(e){} };
/* el botón aparece en la pantalla de "¡Meta del día cumplida!" */
var G0=window.goalHTML;
if(G0)window.goalHTML=function(){ var h=G0.apply(this,arguments), k='<button class="btn sun" onclick="afterReward()">'; var i=h.lastIndexOf(k); return i<0?h+dtxBtn():h.slice(0,i)+dtxBtn()+h.slice(i); };
window.__dtx={TX:TX,GL:GL,cur:cur};
})();
