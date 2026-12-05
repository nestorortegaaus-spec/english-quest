/* 🌐 BOTONES EN INGLÉS DÍA POR MEDIO (pedido del dueño 3/12): "en una app de inglés no tiene lógica que los botones del menú estén solo en castellano".
   Un día los menús están en castellano y al otro en inglés, así asocia la traducción.
   - Modo: S.uiLang = 'auto' (día por medio, por defecto) · 'es' (siempre castellano) · 'en' (siempre inglés). Se cambia en el panel de padres.
   - Funciona sobre los textos ya dibujados (MutationObserver): solo cambia textos que están en el diccionario, nunca las lecciones.
   - Pares que ya eran bilingües (accesorios "Gorra / cap", acciones de la Casa "Comer / Eat"): en los días en inglés se invierten. */
(function(){
var D={
 /* menú y pantallas */
 'Casa de Amigos':"Friends' House",'Casa de':'Friends\'','Amigos':'House','Sala de Juegos':'Game Room','Tienda':'Shop','Juegos':'Games','Casa':'Home','Colección':'Collection',
 'Mi álbum':'My album','Para padres':'For parents','Ropa':'Clothes','Estrellas':'Stars','Disfraces':'Costumes','Cabeza':'Head','Cara':'Face','Cuello':'Neck',
 'En la mano':'In the hand','Espalda':'Back','Mis amigos':'My friends','Ver todos →':'See all →','Ver todos':'See all','Puesto ✓':'Wearing ✓','Usar':'Use','Ponerse':'Put on',
 '¡Comprar!':'Buy!','Comprar':'Buy','Próximamente':'Coming soon','Nivel':'Level','Volver':'Back','Salir':'Exit','Continuar':'Continue','CONTINUAR ▶':'CONTINUE ▶',
 '¡Empezar la aventura! 🚀':'Start the adventure! 🚀','¡Aprendé inglés jugando!':'Learn English by playing!','Cambiá el look de Zorrito.':'Change your pet\'s look.',
 '¡Combiná y coleccioná accesorios!':'Mix and collect accessories!','Charlar en inglés con Zorrito':'Chat in English with your pet','Llegá a este tema':'Reach this topic',
 '¡Pronto llegan figuritas nuevas!':'New stickers coming soon!','Pegar todas':'Stick them all','Mi equipo':'My team','Nido':'Nest','PELEAR':'FIGHT','Terminar turno ⏭':'End turn ⏭','Terminar turno':'End turn',
 'Ronda':'Round','Mi Isla':'My Island','¡Tu aventura para aprender inglés!':'Your adventure to learn English!','¿Cómo te llamás?':'What is your name?','¡Empezar la aventura!':'Start the adventure!','Mis figuritas':'My stickers','Cada partida usa 1':'Each game uses 1','Te faltan':'You need','te faltan':'you need','Mapa':'Map','Repetir':'Repeat','Reintentar':'Try again','Cerrar':'Close','Listo':'Done','Abrir':'Open','Abrir sobre':'Open pack','Sobres':'Packs',
 /* disfraces */
 'Pirata':'Pirate','Superhéroe':'Superhero','Hada':'Fairy','Bruja':'Witch','Vaquera':'Cowgirl','Vikinga':'Viking','Ninja':'Ninja','Astronauta':'Astronaut','Gatita':'Kitty',
 'Conejita':'Bunny','Dinosaurio':'Dinosaur','A la escuela':'To school','Cocinera':'Cook','Mariposa':'Butterfly','Sirena':'Mermaid','Princesa':'Princess','Bombera':'Firefighter',
 'Astronauta en el espacio':'Astronaut in space','Navidad':'Christmas','Invierno':'Winter','Abrigadita':'All wrapped up',
 /* páginas del álbum / temas */
 'Animales':'Animals','Colores':'Colors','Comida':'Food','Números':'Numbers','Familia':'Family','El Cuerpo':'The Body','Acciones':'Actions','Mi Casa':'My House','Escuela':'School',
 'El Clima':'Weather','Transporte':'Transport','Naturaleza':'Nature','Emociones':'Feelings','Deportes':'Sports','El Zoológico':'The Zoo','Frutas y Verduras':'Fruits and Vegetables',
 'Lugares':'Places','Profesiones':'Jobs','Juguetes':'Toys','Bichitos':'Bugs','La Granja':'The Farm','El Mar':'The Sea','Cuerpo':'Body','Números 11 al 20':'Numbers 11 to 20',
 'En la Cocina':'In the Kitchen','Desayuno':'Breakfast','Muebles y Casa':'Furniture and Home','Comidas':'Meals','Verduras':'Vegetables','Frutas':'Fruits','Las Decenas':'Tens',
 'Juguetes de Música':'Music Toys','Tecnología':'Technology','Acciones de Todos los Días':'Everyday Actions','Opuestos':'Opposites','La Ciudad':'The City','Paisajes':'Landscapes',
 'Animales Salvajes':'Wild Animals','Fantasía':'Fantasy','Fechas Especiales':'Special Days','Días de la Semana':'Days of the Week','Del 21 al 99':'From 21 to 99','Materias':'School Subjects',
 'Salud':'Health','Vehículos':'Vehicles','El Espacio':'Space','El Tiempo':'Time','Postres':'Desserts','La Fiesta':'The Party','Herramientas':'Tools','Animales que Vuelan':'Flying Animals',
 'Mascotas':'Pets','Gestos':'Gestures','En el Súper':'At the Supermarket','Comidas del Mundo':'World Food','Ropa y Calzado':'Clothes and Shoes','Música':'Music','Juegos de Mesa y Más':'Board Games and More',
 'Plantas':'Plants','Edificios y Paseos':'Buildings and Outings','Ciencia':'Science','En la Playa':'At the Beach','Bebés Animales':'Baby Animals','Formas':'Shapes','Partes de la Casa':'Parts of the House',
 'En la Plaza':'At the Park','Bebidas':'Drinks','Cocinando':'Cooking','Cosas de Arte':'Art Things','Trabajos':'Jobs','De Viaje':'Travelling','Cuidar el Planeta':'Save the Planet','En el Mar':'In the Sea',
 'Insectos':'Insects','Juegos de la Plaza':'Playground Games','Mi Cuarto':'My Room','En la Granja':'On the Farm','En el Baño':'In the Bathroom','Instrumentos':'Instruments','Partes del Auto':'Car Parts',
 'En el Hospital':'At the Hospital','Cosas del Cielo':'Things in the Sky','Animales de la Selva':'Jungle Animals','En el Jardín':'In the Garden','Fiesta de Disfraces':'Costume Party',
 'La Escuela':'School','Cuentos de Hadas':'Fairy Tales','Cosas de la Casa':'Household Things','Animales Raros':'Strange Animals','Comida Rica':'Yummy Food','Parque de Diversiones':'Amusement Park',
 'Costura y Taller':'Sewing and Workshop','Negocios del Barrio':'Neighborhood Shops','La Salud':'Health','Puntos Cardinales y Paisajes':'Compass Points and Landscapes','Mascotas y Cuidados':'Pet Care',
 'Juegos de Mesa':'Board Games','Superhéroes':'Superheroes','Aves del Mundo':'Birds of the World','Animales del Mundo':'Animals of the World','Partes de los Animales':'Animal Parts','Mi Escuela':'My School',
 'Bajo el Agua':'Under the Water','Castillos y Reinos':'Castles and Kingdoms','Panadería':'Bakery','Campamento':'Camping','El Taller de Arte':'The Art Studio','Premios y Fiestas':'Prizes and Parties',
 'La Calle':'The Street','Lugares para Ir':'Places to Go','Monstruos Simpáticos':'Friendly Monsters','Herramientas de la Escuela':'School Tools','Paisajes del Mundo':'Landscapes of the World','Frutos Secos':'Nuts'
};
var PAIRS=[['.sh-item','small','em'],['.hm-act','span','small']]; /* elementos que ya muestran castellano + inglés: se invierten */
function lang(){ var m=(window.S&&S.uiLang)||'auto'; if(m==='es'||m==='en')return m; var d=new Date(), n=Math.floor((d-new Date(d.getFullYear(),0,1))/864e5); return n%2?'en':'es'; }
window.uiLang=lang;
function cap(s){ return s?s.charAt(0).toUpperCase()+s.slice(1):s; }
function tr(core){ if(D[core])return D[core]; var f=core.match(/^de (\d+) figuritas$/)||core.match(/^de$/)&&null; if(f)return 'of '+f[1]+' stickers'; f=core.match(/^te faltan (\d+)$/); if(f)return 'you need '+f[1]; var m=core.match(/^(Más )?(.+?)( \d+)?$/); if(m&&(m[1]||m[3])&&D[m[2]])return (m[1]?'More ':'')+D[m[2]]+(m[3]||''); return null; }
var ORIG=new WeakMap(), busy=false;
function fixNode(n){ var t=ORIG.has(n)?ORIG.get(n):n.nodeValue; if(!t||!/[a-záéíóúñ]/i.test(t))return;
 var m=t.match(/^([^A-Za-zÁÉÍÓÚÑáéíóúñ¡¿]*)(.*?)([^A-Za-zÁÉÍÓÚÑáéíóúñ!?.)]*)$/); if(!m)return; var e=tr(m[2].trim());
 if(e){ if(!ORIG.has(n))ORIG.set(n,t); var v=m[1]+e+m[3]; if(n.nodeValue!==v)n.nodeValue=v; } }
function swapPairs(root){ PAIRS.forEach(function(P){ [].forEach.call((root.querySelectorAll?root:document).querySelectorAll(P[0]),function(el){ if(el.dataset.lx)return; var a=el.querySelector(':scope>'+P[1]), b=el.querySelector(':scope>'+P[2]); if(!a||!b)return; el.dataset.lx=1; var x=a.textContent, y=b.textContent; a.textContent=cap(y); b.textContent=x.toLowerCase(); }); }); }
function run(root){ if(lang()!=='en'||busy)return; busy=true; try{ var tw=document.createTreeWalker(root||document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){ var p=n.parentElement; if(!p||/SCRIPT|STYLE|TEXTAREA|INPUT/.test(p.tagName))return 2; if(p.closest('#s-lesson,.lp-word,.no-tr'))return 2; return 1; }}), n; while(n=tw.nextNode())fixNode(n); swapPairs(root||document.body); }catch(e){} busy=false; }
var obs=new MutationObserver(function(ms){ if(busy||lang()!=='en')return; var seen=[]; ms.forEach(function(m){ var t=m.target.nodeType===3?m.target.parentElement:m.target; if(t&&seen.indexOf(t)<0)seen.push(t); }); seen.forEach(function(t){ if(document.body.contains(t))run(t); }); });
function start(){ obs.observe(document.body,{childList:true,subtree:true,characterData:true}); run(document.body);
 try{ var k='uiLangTip'+new Date().toDateString(); if(!localStorage.getItem(k)){ localStorage.setItem(k,1); setTimeout(function(){ try{ toast(lang()==='en'?'🇬🇧 Today the buttons are in English!':'🇦🇷 Hoy los botones están en castellano'); }catch(e){} },1500); } }catch(e){} }
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start); else start();
window.paSetUiL=function(v){ S.uiLang=v; try{save();}catch(e){} location.reload(); };
})();
