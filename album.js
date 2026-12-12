/* 📖 ÁLBUM DE FIGURITAS EN INGLÉS (se guarda en la Casa de Amigos)
   - SOLO figuritas DIBUJADAS (arte de ChatGPT en img/alb/<palabra>.webp, lista ALB_HAS). Nada de emojis (pedido del dueño):
     el álbum crece a medida que llegan hojas nuevas de figuritas. PARA SUMAR: recortar la hoja a img/alb/ y agregar las palabras a ALB_HAS.
   - Una PÁGINA por tema (UNITS que no son frases), con las palabras de ese tema que ya tienen dibujo.
   - Cómo se consiguen figuritas:
       · APRENDIENDO: acertar la palabra en 3 días distintos (S.alb.pg[en]=[días,últimoDía]; cuenta aunque todavía no tenga dibujo,
         y cuando llega el dibujo se le da sola).
       · SOBRES: cada parada del camino terminada (advance) da 1 sobre de 3 figuritas de palabras que ya practicó (S.hist).
   - REPETIDAS: 5 repetidas = 1 figurita que le falte, a elección (solo de temas que ya practicó). Las repetidas NO dan gemas.
   - PREMIOS (definidos con el dueño 29/11): página completa 💎150 + ⭐10 + medalla dorada · 1/3 de página = festejo + 1 sobre extra ·
     cada 50 figuritas = 💎100 + medalla (página: 💎20 + ⭐3; aprender = 5 días; 1 sobre cada 3 paradas, ajustado 29/11) · ✨ brillante (marco dorado): 1 de cada 10 figuritas nuevas.
   Estado: S.alb = {own:{en:1|2(brillante)}, rep:{en:n}, pg:{en:[días,día]}, packs:n, done:{unidad:1}, third:{unidad:1}, m50:n, v:2} */
(function(){
var ALB_HAS=('koala panda squirrel hedgehog raccoon beaver parrot flamingo peacock toucan ostrich puffin donkey pony kitten hamster turtle lizard cheetah walrus starfish seahorse jellyfish caterpillar '
 +'dog cat bird fish horse cow lion rabbit apple banana bread milk egg cheese water cake '
 +'red blue green yellow black white orange purple one two three four five six seven eight '
 +'mom dad sister brother baby grandma grandpa family head hand eye ear nose mouth foot hair '
 +'run jump eat sleep play read sing walk house car ball book chair bed door tree '
 +'shirt pants dress shoes hat socks jacket glasses pencil notebook school teacher backpack paper scissors ruler '
 +'sun rain snow cloud wind hot cold rainbow bus train plane boat bike truck taxi rocket '
 +'soccer swimming tennis basketball skating skiing volleyball gymnastics hospital store beach farm castle library kitchen bedroom '
 +'monkey elephant giraffe zebra bear penguin grapes strawberry watermelon carrot tomato corn lemon write draw cook '
 +'flower sea mountain moon star leaf volcano tiger happy sad angry scared tired surprised silly calm '
 +'climb wash listen doctor police_officer farmer pilot firefighter artist astronaut vet doll kite teddy_bear puzzle yo_yo '
 +'blocks robot dice skateboard balloon bee ant butterfly spider ladybug snail worm mosquito cricket beetle pig '
 +'sheep goat chicken rooster duck turkey chick bull mouse whale shark octopus crab dolphin seal shrimp squid lobster shell tooth tongue lips leg arm '
 +'finger nail brain heart bone eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty cup plate spoon fork knife pot glass bowl salt '
 +'chopsticks butter honey juice tea pancakes croissant donut waffle cookie cereal scarf gloves boots cap crown tie shorts swimsuit sandals ring sofa window light_bulb '
 +'mirror clock key toilet bathtub stairs broom hamburger hot_dog fries sandwich taco spaghetti rice salad popcorn meat potato onion garlic broccoli lettuce cucumber pepper '
 +'eggplant mushroom avocado pear peach cherry pineapple mango kiwi coconut melon blueberries green_apple ten thirty forty fifty sixty seventy eighty ninety one_hundred guitar piano '
 +'drum trumpet violin saxophone microphone headphones radio music phone computer camera television battery keyboard video_game email printer flashlight park airport bank church stadium museum '
 +'cinema hotel factory gas_station desert forest island rock cactus palm_tree sunflower rose tulip fire kangaroo crocodile snake hippo rhino camel gorilla wolf deer sloth '
 +'dinosaur dragon unicorn ghost alien monster wizard fairy mermaid vampire day night morning calendar birthday alarm_clock christmas halloween easter fireworks '
 +'twenty_one twenty_five thirty_three thirty_eight forty_six fifty_two sixty_four seventy_seven eighty_five ninety_nine math science art history geography homework '
 +'test crayon calculator pen medicine bandage toothbrush soap shower vaccine wheelchair germ '
 +'helicopter ambulance fire_truck police_car motorcycle scooter tractor ship canoe traffic_light telescope ufo galaxy shooting_star comet planet earth satellite space lightning tornado fog umbrella snowman '
 +'thermometer storm ice sunrise wave ice_cream chocolate candy lollipop cupcake pie pudding birthday_cake cookie_jar shaved_ice party gift candle confetti pi_ata invitation clown magic costume clover coin bell feather acorn crystal_ball saw axe money purse banjo skull chess card daisy wheat tent hut tower tram van ferry seat atom gear chain scale coral sand cube arrow roof lamp bench slide soda mate jar glue clay map trash pearl web swing shelf rug barn fence plum fig lime towel comb eggs sink flute harp cello wheel horn trunk gas toast jam cocoa mask desk board leash oven iron fan olive steak soup sauce screw rope plug yarn pill belt apron seed cage cape stove pan lid tray chalk diary stamp sword flour sugar loaf kayak vase frame globe owl eagle swan dove bat frog otter skunk llama bison lamb calf foal hen moth hyena moose yak tapir macaw goose crow hawk robin wood wall notes herb photo gold river lake hill cave sushi prize pool mud stage root petal bark paw cards comic clam armor hay well hook dough raft cabin easel vest jeans skirt gown wig watch medal flag badge road kiosk tape peak dune oats nest whisk mug bacon bagel curry dates slime seeds moss fern dew hedge path porch pond grass field sky cliff swamp ocean bay coast plain moat yard oval cross floor attic cafe mall zoo gym app video laser stars fever cast hail dust tail fur wing beak claw hoof eel game boy girl man woman king queen chef nurse baker judge witch ninja elf troll mummy yeti gnome giant puppy cub bunny fox '
 +'parents swim dance drink cry laugh think kiss hug ride fly build paint shop pay call take_a_photo plant celebrate brush wake_up big small fast slow '
 +'screwdriver wrench ladder magnet bucket toolbox baseball golf bowling boxing fishing surfing hockey ping_pong badminton karate goldfish poodle guide_dog black_cat clap point smile wink shout '
 +'tall loud quiet new wet monday friday sunday mechanic scientist singer builder detective superhero love bored sick cool shy excited worried confused hungry sneeze hammer '
 +'flip_flops sunglasses sailboat lifebuoy surfboard beach_umbrella sun_hat raincoat puddle doorbell key_ring frying_pan kettle paintbrush palette marker pencil_case eraser laptop tablet charger suitcase passport postcard submarine anchor lighthouse seaweed sea_turtle firefly dragonfly grasshopper jump_rope marbles bubbles sandcastle pillow blanket curtain toy_box scarecrow haystack apricot raspberry tangerine grapefruit papaya empanada '
 +'paperclip pushpin folder clipboard briefcase envelope package newspaper bookmark coffee hot_chocolate lemonade smoothie milkshake yogurt pretzel baguette dumpling burrito noodles fried_egg basket shopping_bag wallet shopping_cart seesaw sandbox toaster blender faucet bottle flower_pot watering_can bird_house shovel wheelbarrow muffin popsicle nachos peanut sausage omelette pajamas slippers sweater earrings bracelet sneakers pelican seagull vulture emu woodpecker sparrow pigeon alpaca chimpanzee lemur narwhal elk mule opossum platypus wombat dingo cockatoo kookaburra echidna antelope wildebeest buffalo mongoose baboon jackal anteater capybara armadillo iguana panther porcupine chameleon jaguar badger orangutan mammoth polar_bear wasp centipede stick_insect stingray oyster sea_urchin dodo scorpion leopard duckling '
 +'subway racing_car pickup_truck speedboat cable_car ferris_wheel roller_coaster statue bridge fountain trophy ribbon joystick boomerang target bowling_pins flying_disc hibiscus maple_leaf bouquet seedling throne drawbridge treasure_chest pirate_flag dragon_egg magic_mirror golden_key space_station astronaut_helmet saturn asteroid robot_dog flying_car jetpack test_tube microscope fossil compass goggles flippers life_jacket earmuffs mittens snow_boots accordion cheesecake raisins closet nightlight poster toothpaste shampoo toilet_paper hairbrush xylophone tambourine harmonica washing_machine fridge microwave vacuum_cleaner heater teapot grater rolling_pin oven_mitt cutting_board napkin spinning_top toy_train rocking_horse stuffed_animal hose_pipe brownie waffle_cone marshmallow campfire paddle sleeping_bag binoculars tape_measure sponge nail_polish needle button zipper safety_pin walnut hazelnut pistachio stapler blackboard magnifying_glass sharpener hairdryer '
 +'alfajor medialuna milanesa dulce_de_leche barbecue bread_roll sweet_potato oatmeal fruit_salad scrambled_eggs whipped_cream sprinkles caramel cashew sunflower_seeds granola collar fish_bowl birdcage dog_house pet_bed windmill pitchfork bug_spray canvas watercolor telephone wind_turbine solar_panel tunnel locker highlighter magazine letter whiteboard protractor glue_stick bath_bomb shower_cap bathrobe cotton_swab mouthwash sunscreen winter_coat wool_hat hoodie necklace piglet '
 +'circle square triangle diamond triangle_instrument keyboard_piano speaker cd sheet_music receipt price_tag sticker glitter ticket souvenir bucket_of_milk popcorn_bucket 3d_glasses tablecloth freezer measuring_cup kitchen_timer tissue nail_clippers turtleneck thermal_socks inflatable cotton_candy bumper_cars carousel skyscraper bus_stop harbor aquarium circus haunted_house petri_dish dna satellite_dish robot_arm mars jupiter black_hole marbles_bag bubble_wand time_machine magic_pen talking_plant '
 +'dentist dancer mail_carrier waiter gardener photographer writer driver librarian lifeguard zookeeper inventor plumber carpenter electrician cashier sailor captain pirate princess knight prince genie phoenix '
 +'son daughter uncle aunt cousin tourist flight_attendant diver astronomer actor lawyer architect engineer marine_biologist game_designer youtuber magician juggler jester hero villain skeleton cyclops sea_monster '
 +'post_office police_station fire_station train_station toy_store theater restaurant market supermarket palace skate_park classroom playground garden garage bathroom living_room basement balcony chimney mailbox waterfall valley jungle glacier canyon meadow stream pebble branch sunset dawn moonlight thunderstorm constellation hurricane chipmunk bear_cub doe owlet fox_cub guinea_pig termite flea turkey_hen whiskers mane termite_mound '
 +'see hear smell taste touch hide kick throw catch sit stand crawl carry fall push pull sweep feed yawn snore blink giggle stretch whisper '
 +'proud brave jealous embarrassed grateful nervous curious disappointed friendly lazy lonely grumpy hopeful relaxed cheerful sleepy stressed amazed furious delighted homesick relieved lucky thirsty '
 +'mix bake pour peel stir chop squeeze spread give share wait knock fold fix float melt grow shake spin bounce tiptoe nod hop twirl '
 +'cut boil fry close find lose win freeze shrug mop vacuum slice skip gallop waddle stomp roll score dribble dive pedal erase hatch bloom '
 +'soft heavy empty full dirty dry sharp round tiny huge deep dark shiny smooth rough fluffy crunchy juicy salty sour clean spicy broken sticky '
 +'apartment_building autumn_leaves ballet_shoes boarding_pass carpet cushion dishwasher drawer goblin handbag hanger high_heels hiking_boots kimono lab_coat laundry long_drum luggage safety_vest stethoscope treasure x_ray zombie ogre '
 +'big_screen board_game candles chalk_drawing charcoal checkers collage compost dinosaur_bones dinosaur_skeleton dominoes experiment metal mummy_case painting party_hat present rugby sculpture seat_belt ticket_booth treehouse water_balloon window_seat '
 +'almond bagel_bread bath_bubbles bee_house cockroach engine frog_prince germs headlight hopscotch injection jigsaw lantern lunchbox mermaid_tail merry_go_round overalls parrot_chick passion_fruit penguin_chick picnic steering_wheel thread water_slide '
 +'bakery bookstore butcher castle_tower crosswalk electricity fairy_dust farmer_s_market gravity ice_cream_shop internet kitten_food mahjong message neighborhood office parking_lot password pharmacy plastic pollution screen set_square uniform').split(' '); /* hojas 11, 12 y 13 (dueño 9/12) */ /* hoja 10 (dueño 9/12) */ /* hojas 7, 8 y 9 (dueño 3/12) */
var UI='img/alb/ui_';
function slug(en){ return String(en).toLowerCase().replace(/[^a-z0-9]+/g,'_'); }
function hasArt(w){ return ALB_HAS.indexOf(slug(w.en))>=0; }
function artSrc(w){ return 'img/alb/'+slug(w.en)+'.webp'; }
window.albArt=function(en){ var k=slug(en); return ALB_HAS.indexOf(k)>=0?'img/alb/'+k+'.webp':''; }; /* lo usan los juegos para mostrar dibujos en vez de emojis */
var PAGES=null;
function pages(){ if(PAGES)return PAGES; var seen={}; PAGES=[];
 UNITS.forEach(function(u,ui){ if(u.isP)return; var ws=[];
  (u.w||[]).forEach(function(w){ if(!w||!w.en||seen[w.en]||!hasArt(w))return; seen[w.en]=1; ws.push(w); });
  if(ws.length)PAGES.push({n:u.n,u:ui,w:ws}); });
 return PAGES; }
function allW(){ var o=[]; pages().forEach(function(P){ o=o.concat(P.w); }); return o; }
function A(){ if(!S.alb)S.alb={own:{},rep:{},pg:{},packs:0,done:{},third:{},m50:0}; var a=S.alb; ['own','rep','pg','done','third'].forEach(function(k){ if(!a[k])a[k]={}; }); if(!a.tray)a.tray=[]; if(!a.miss)a.miss={}; if(!a.ready)a.ready=[]; if(!a.packQ)a.packQ=[];
 if(a.v2b!==1){ a.v2b=1; a.packs=0; a.ready=[]; a.packQ=[]; } /* 29/11: se acaban los sobres genéricos: ahora cada sobre trae palabras que aprendió */
 if(a.v!==2){ /* primera vez (o pasaje desde la versión con emojis): regalo de las que ya domina, sin gemas, y se recalculan las metas */
  a.done={}; a.third={}; pages().forEach(function(P){ var c=pageCount(P); if(c===P.w.length)a.done[P.u]=1; if(c>=Math.ceil(P.w.length/3))a.third[P.u]=1; });
  a.m50=Math.floor(count()/50); a.init=1; a.v=2; try{save();}catch(e){} }
 /* palabras que ya aprendió (3 días) y ahora tienen dibujo nuevo: se pegan solas */
 return a; }
function inTray(en){ var t=(S.alb&&S.alb.tray)||[]; return t.some(function(x){return x.en===en;}); }
/* 🧠 bien aprendida: acertada en 3+ días distintos, o muchos aciertos y pocos errores. Solo esas pueden salir en los sobres (pedido del dueño) */
function learned(w){ var a=S.alb||{pg:{}}, p=(a.pg||{})[w.en]; return !!(p&&p[0]>=LEARN_DAYS); } /* 3 días distintos acertándola (dueño 30/11: antes 5) (dueño 29/11) */
/* 🎁 SOBRES = palabras aprendidas: cada 3 palabras con dibujo que aprende (5 días) se arma 1 sobre con ESAS 3 figuritas */
var PACK_N=3;
/* 🕰️ FIGURITAS QUE LLEGAN DE GOLPE (dueño 8/12): si una palabra ya aprendida recibe su dibujo después (hoja nueva de ChatGPT),
   la figurita llega igual y se festeja, pero NO da gemas (ni las de página completa ni las de cada 50): el premio no fue esfuerzo suyo.
   a.known = palabras con dibujo que ya vio la app; a.late = palabras aprendidas antes de tener dibujo, todavía sin pegar. */
function trackArt(){ var a=S.alb; if(!a)return; if(!a.late)a.late={}; var first=!a.known; if(first)a.known={};
 allW().forEach(function(w){ if(!a.known[w.en]){ if(!first&&learned(w)&&!a.own[w.en]&&!inTray(w.en))a.late[w.en]=1; a.known[w.en]=1; } }); }
function queueLearned(){ var a=S.alb; if(!a)return 0; trackArt(); var made=0, inQ=function(en){ return a.ready.indexOf(en)>=0||a.packQ.some(function(pk){return pk.indexOf(en)>=0;}); };
 allW().forEach(function(w){ if(learned(w)&&!a.own[w.en]&&!inTray(w.en)&&!inQ(w.en))a.ready.push(w.en); });
 while(a.ready.length>=PACK_N){ a.packQ.push(a.ready.splice(0,PACK_N)); made++; }
 /* si ya no quedan palabras por aprender, las 1 o 2 que sobran salen igual en un último sobre (así el álbum se puede completar) */
 if(a.ready.length&&allW().every(function(w){ return a.own[w.en]||inTray(w.en)||inQ(w.en); })){ a.packQ.push(a.ready.splice(0)); made++; }
 return made; }
/* 🎁 SOBRES DIARIOS (dueño 2/12: "que le dé por lo menos 3 sobres por día, espaciados"): además de los sobres por palabras aprendidas,
   cada día gana hasta 3 sobres por avanzar en el camino: en la 1ª, 3ª y 5ª parada NUEVA del día, con al menos 30 min entre uno y otro
   (si todavía no pasaron, sale en la parada siguiente). Cada sobre trae 3 figuritas de palabras que YA PRACTICÓ (acertó al menos 1 vez). */
var DAY_MAX=3, DAY_GAP=30*60000, DAY_AT=[1,3,5];
function dayPack(){ var a=A(), d=(window.dkey?dkey():new Date().toDateString()); if(a.dd!==d){ a.dd=d; a.dn=0; a.ds=0; }
 a.ds++; if(a.dn>=DAY_MAX)return false; var due=a.ds>=DAY_AT[a.dn]; if(!due)return false; if(a.dlast&&Date.now()-a.dlast<DAY_GAP)return false;
 var h=S.hist||{}, inQ=function(en){ return a.packQ.some(function(pk){return pk.indexOf(en)>=0;}); };
 var pool=allW().filter(function(w){ var x=h[w.en]; return x&&x[0]>=1&&!a.own[w.en]&&!inTray(w.en)&&!inQ(w.en)&&a.ready.indexOf(w.en)<0; });
 pool.sort(function(){ return Math.random()-.5; }); var pick=pool.slice(0,3).map(function(w){ return w.en; });
 if(pick.length<3){ var rep=allW().filter(function(w){ return a.own[w.en]&&pick.indexOf(w.en)<0; }).sort(function(){ return Math.random()-.5; }); while(pick.length<3&&rep.length)pick.push(rep.shift().en); }
 if(!pick.length)return false; a.packQ.push(pick); a.dn++; a.dlast=Date.now(); try{ save(); albBadge(); }catch(e){}
 setTimeout(function(){ try{ toast('🎁 ¡Ganaste un sobre de figuritas! ('+a.dn+'/'+DAY_MAX+' de hoy) Abrilo en la Casa 📖'); }catch(e){} },900); return true; }
window.albDayPack=dayPack;
/* 🎁 regalo del padre desde el panel: un sobre REAL (queda guardado) con 3 figuritas de palabras practicadas */
window.albGift=function(){ var a=A(), h=S.hist||{}, inQ=function(en){ return a.packQ.some(function(pk){return pk.indexOf(en)>=0;}); };
 var pool=allW().filter(function(w){ var x=h[w.en]; return x&&x[0]>=1&&!a.own[w.en]&&!inTray(w.en)&&!inQ(w.en); }); if(pool.length<3)pool=pool.concat(allW().filter(function(w){ return !a.own[w.en]&&!inTray(w.en)&&!inQ(w.en)&&pool.indexOf(w)<0; }));
 pool.sort(function(){ return Math.random()-.5; }); var pick=pool.slice(0,3).map(function(w){ return w.en; }); if(!pick.length){ toast('Ya tiene todas las figuritas 🎉'); return; }
 a.packQ.push(pick); save(); try{ albBadge(); }catch(e){} if(arguments[0]!=='quiet')toast('🎁 ¡Sobre regalado! Lo abre en la Casa → Álbum'); return pick.length; };
function packN(){ var a=S.alb; return a?a.packQ.length:0; }
function count(){ var a=S.alb||{own:{}}; return allW().filter(function(w){return a.own[w.en];}).length; }
function pageCount(P){ var a=S.alb||{own:{}}; return P.w.filter(function(w){return a.own[w.en];}).length; }
function practiced(w){ return !!(S.hist&&S.hist[w.en]); }
function pageOpen(P){ var a=S.alb||{own:{}}; return P.w.some(function(w){ return practiced(w)||a.own[w.en]||inTray(w.en); }); } /* si tiene una figurita para pegar ahí, la página se abre */
function repTotal(){ var r=A().rep; return Object.keys(r).reduce(function(s,k){return s+r[k];},0); }
function q(t){ return String(t).replace(/'/g,''); }
function sticker(w,shiny){ return '<div class="ab-st'+(shiny?' shiny':'')+'"><img class="ab-fr" src="'+UI+(shiny?'gold':'frame')+'.webp" alt=""><img loading="lazy" decoding="async" class="ab-art" src="'+artSrc(w)+'" alt=""><span class="ab-w">'+w.en+'</span>'+(shiny?'<i class="ab-glint"></i>':'')+'</div>'; }

/* ⭐ entrega de una figurita. Devuelve 'new' | 'rep' */
/* las figuritas nuevas NO se pegan solas: van a la BANDEJA (a.tray) y la nena las pega arrastrándolas a su lugar */
function give(w){ var a=A(); if(a.own[w.en]||inTray(w.en)){ a.rep[w.en]=(a.rep[w.en]||0)+1; return 'rep'; }
 var shiny=(count()+a.tray.length+1)%10===0; a.tray.push({en:w.en,sh:shiny?1:0,lt:(a.late&&a.late[w.en])?1:0}); return 'new'; }
function paste(en){ var a=A(), t=a.tray.find(function(x){return x.en===en;}); if(!t)return; a.tray.splice(a.tray.indexOf(t),1); a.own[en]=t.sh?2:1; delete a.miss[en]; if(a.late)delete a.late[en];
 var w=allW().find(function(x){return x.en===en;}); if(w)checkRewards(w,!!t.lt); try{save();}catch(e){} }
function pageOf(w){ var P=pages(); for(var i=0;i<P.length;i++)if(P[i].w.some(function(x){return x.en===w.en;}))return P[i]; return null; }
var QUEUE=[], LEARN_DAYS=3, PAGE_GEMS=20, PAGE_STARS=3; /* 30/11: premios bajados (página 50→20, cada 50 figuritas 200→100) */ /* ajustes del dueño 29/11: más días para aprenderla, menos sobres y 1/3 de gemas por página */
function checkRewards(w,late){ var a=A(), P=pageOf(w); if(!P)return; var c=pageCount(P), g=late?0:1; /* late: llegó de golpe por un dibujo nuevo → sin gemas */
 if(!a.third[P.u]&&c>=Math.ceil(P.w.length/3)&&c<P.w.length){ a.third[P.u]=1; QUEUE.push({t:'third',p:P}); }
 if(!a.done[P.u]&&c>=P.w.length){ a.done[P.u]=1; a.third[P.u]=1; S.gems=(S.gems||0)+PAGE_GEMS*g; S.stars=(S.stars||0)+PAGE_STARS; QUEUE.push({t:'page',p:P,ng:!g}); }
 var m=Math.floor(count()/50); if(m>(a.m50||0)){ a.m50=m; S.gems=(S.gems||0)+100*g; S.medals=(S.medals||0)+1; QUEUE.push({t:'m50',n:m*50,ng:!g}); } }
function flushQueue(){ if(!QUEUE.length)return; var x=QUEUE.shift(); try{save();}catch(e){}
 if(x.t==='third'){ try{sWin();burst(60);}catch(e){} toast('🎉 ¡Ya tenés 1/3 de la página "'+x.p.n+'"!'); if(QUEUE.length)setTimeout(flushQueue,2600); return; }
 var ov=document.createElement('div'); ov.className='ab-prize';
 ov.innerHTML='<div class="ab-prize-in"><img src="'+UI+(x.t==='page'?'badge':'chest')+'.webp" alt=""><h2>'+(x.t==='page'?'¡Página "'+x.p.n+'" completa!':'¡'+x.n+' figuritas!')+'</h2><div class="rewpill">'+(x.t==='page'?(x.ng?'':'💎 +'+PAGE_GEMS+' · ')+'⭐ +'+PAGE_STARS:(x.ng?'':'💎 +100 · ')+'🏅 Medalla')+'</div><button class="btn teal" id="abPrOk">¡Genial! 🎉</button></div>';
 document.body.appendChild(ov); try{sWin();burst(160);}catch(e){} ov.querySelector('#abPrOk').onclick=function(){ ov.remove(); if(OV)draw(); setTimeout(flushQueue,300); }; }

/* 🧠 APRENDER: acertar en 3 días distintos → figurita (si ya tiene dibujo) */
var _mark=window.markWord;
window.markWord=function(w,ok){ var r=_mark.apply(this,arguments); try{ if(ok&&w&&w.en){ var a=A(), p=a.pg[w.en]||[0,''], d=dkey(); if(p[1]!==d){ p[0]++; p[1]=d; a.pg[w.en]=p; }
  if(p[0]>=LEARN_DAYS&&p[1]===d&&!a.own[w.en]&&allW().some(function(x){return x.en===w.en;})){ var made=queueLearned(); save(); albBadge();
   if(made)toast('🎁 ¡Ganaste un sobre de figuritas! Aprendiste "'+w.en+'" 🧠'); else if(a.ready.indexOf(w.en)>=0)toast('🧠 ¡Aprendiste "'+w.en+'"! ('+a.ready.length+'/'+PACK_N+' para un sobre 🎁)'); } } }catch(e){} return r; };
/* 🎁 SOBRES: cada parada del camino terminada da 1 sobre */
var _adv=window.advance;
/* (los sobres ya no se ganan por paradas del camino: solo por palabras aprendidas) */

/* ===== PANTALLA DEL ÁLBUM ===== */
var OV=null, VIEW='index', CUR=0;
window.openAlbum=function(){ try{sTap();}catch(e){} A(); queueLearned(); try{save();}catch(e){} if(OV)OV.remove(); OV=document.createElement('div'); OV.className='ab-ov'; document.body.appendChild(OV); VIEW='index'; draw(); };
/* ✋ ARRASTRAR (o tocar figurita + tocar lugar) */
var SEL=null;
function tryPaste(en,slot){ var a=A();
 if(slot&&slot.dataset.en===q(en)){ SEL=null; paste(en); try{sGood();burst(30);}catch(e){} say(en,0.85); draw(); var s2=OV.querySelector('.ab-slot[data-k="'+slot.dataset.k+'"]'); if(s2){ s2.classList.add('stick'); } setTimeout(flushQueue,900);
  /* 🧭 dueño 2/12: si ya no quedan figuritas de esta página pero sí de otras, la lleva sola a la próxima página */
  var P0=pages(), left=a.tray.filter(function(t){ return P0[CUR].w.some(function(w){ return w.en===t.en; }); });
  if(!left.length&&a.tray.length){ var ni=pageIdx(a.tray[0].en); if(ni>=0)setTimeout(function(){ if(!OV)return; toast('📖 ¡Vamos a "'+P0[ni].n+'" a pegar la que sigue!'); CUR=ni; VIEW='page'; draw(); },1300); }
  return true; }
 a.miss[en]=(a.miss[en]||0)+1; try{save();sBad();}catch(e){} SEL=null;
 if(a.miss[en]>=2){ toast('💡 Mirá el lugar que brilla'); } else toast('¡Casi! Leé bien la palabra 🙂 (tocá un lugar para escucharla)');
 draw(); return false; }
function dragSetup(el){ var en=el.dataset.en, ghost=null, sx=0, sy=0, moved=false;
 el.addEventListener('pointerdown',function(e){ e.preventDefault(); sx=e.clientX; sy=e.clientY; moved=false; try{el.setPointerCapture(e.pointerId);}catch(_){}
  ghost=el.cloneNode(true); ghost.className='ab-ti ghost'; var r=el.getBoundingClientRect(); ghost.style.width=r.width+'px'; ghost.style.left=(e.clientX-r.width/2)+'px'; ghost.style.top=(e.clientY-r.height/2)+'px'; document.body.appendChild(ghost); el.classList.add('lift'); OV.classList.add('ab-drag'); });
 el.addEventListener('pointermove',function(e){ if(!ghost)return; var H=window.innerHeight; if(e.clientY>H-50)OV.scrollTop+=10; else if(e.clientY<90)OV.scrollTop-=10; /* la bandeja se esconde al arrastrar: solo baja si toca el borde */ /* se desplaza solo al llevarla arriba o abajo */ if(Math.abs(e.clientX-sx)+Math.abs(e.clientY-sy)>8)moved=true; var w=ghost.offsetWidth; ghost.style.left=(e.clientX-w/2)+'px'; ghost.style.top=(e.clientY-w/2)+'px';
  OV.querySelectorAll('.ab-slot.over').forEach(function(s){s.classList.remove('over');}); ghost.style.display='none'; var tr=OV.querySelector('.ab-tray'); if(tr)tr.style.pointerEvents='none'; var t=document.elementFromPoint(e.clientX,e.clientY); if(tr)tr.style.pointerEvents=''; ghost.style.display=''; var sl=t&&t.closest&&t.closest('.ab-slot.word'); if(sl)sl.classList.add('over'); });
 function end(e){ if(!ghost)return; ghost.style.display='none'; var tr2=OV.querySelector('.ab-tray'); if(tr2)tr2.style.pointerEvents='none'; var t=document.elementFromPoint(e.clientX,e.clientY); if(tr2)tr2.style.pointerEvents=''; OV.classList.remove('ab-drag'); ghost.remove(); ghost=null; el.classList.remove('lift'); /* dueño 2/12: la bandeja ya no tapa los lugares de abajo */
  var sl=t&&t.closest&&t.closest('.ab-slot.word');
  if(!moved){ SEL=en; OV.querySelectorAll('.ab-ti').forEach(function(x){x.classList.remove('sel');}); el.classList.add('sel'); try{sTap();}catch(_){} toast('Ahora tocá el lugar con su palabra 👆'); return; }
  if(sl)tryPaste(en,sl); else { OV.querySelectorAll('.ab-slot.over').forEach(function(s){s.classList.remove('over');}); } }
 el.addEventListener('pointerup',end); el.addEventListener('pointercancel',function(){ if(ghost){ghost.remove();ghost=null;} el.classList.remove('lift'); }); }
function close(){ if(OV){OV.remove();OV=null;} if(DEMO){ S.alb=JSON.parse(DEMO); DEMO=null; try{save();}catch(e){} toast('🧪 Fin de la prueba: el álbum volvió a como estaba'); } albBadge(); }
/* 🧪 PRUEBA PARA PADRES (panel de padres): arma un sobre de prueba con 3 figuritas que le faltan para probar pegar arrastrando.
   Al cerrar el álbum todo vuelve a como estaba (no regala figuritas). */
var DEMO=null;
window.albumDemo=function(){ var a=A(); DEMO=JSON.stringify(a); var miss=allW().filter(function(w){ return !a.own[w.en]&&!inTray(w.en); }).slice(0,3);
 if(!miss.length){ DEMO=null; toast('Ya tiene todas las figuritas 🎉'); return; } a.packQ.unshift(miss.map(function(w){return w.en;}));
 window.openAlbum(); toast('🧪 Modo prueba: abrí el sobre 🎁 y pegá las figuritas. Al cerrar, se deshace.'); };
function head(t){ var a=A(), rt=repTotal();
 return '<div class="ab-top"><button class="ab-x" id="abX">'+(VIEW==='page'?'←':'✕')+'</button><div class="ab-tt">'+t+'</div>'
  +'<button class="ab-pk'+(packN()?' has':'')+'" id="abPk"><img src="'+UI+'pack.webp" alt=""><span>'+packN()+'</span></button>'
  +'</div>'; } /* sin repetidas nuevas: el canje solo aparece si quedaron 5 de antes */
function pageIdx(en){ var P=pages(); for(var i=0;i<P.length;i++)if(P[i].w.some(function(x){return x.en===en;}))return i; return -1; }
function goTray(en){ var a=A(); if(!a.tray.length){ VIEW='index'; draw(); setTimeout(flushQueue,300); return; } var i=pageIdx(en||a.tray[0].en); if(i<0){ VIEW='index'; draw(); return; } CUR=i; VIEW='page'; draw(); }
function draw(){ if(!OV)return; var a=A(), P=pages(), h='';
 if(VIEW==='index'){ var n=count(), T=allW().length;
  h+=head('Mi álbum');
  if(a.tray.length)h+='<button class="ab-paste-bn" id="abGoTray"><span class="ab-pb-st">'+a.tray.slice(0,3).map(function(t){ return '<img loading="lazy" decoding="async" src="'+artSrc({en:t.en})+'" alt="">'; }).join('')+'</span><b>¡Tenés '+a.tray.length+' figurita'+(a.tray.length>1?'s':'')+' para pegar!</b><small>Tocá acá 👆</small></button>';
  h+='<div class="ab-cover"><img src="'+UI+'cover.webp" alt=""><div class="ab-cv-t"><b>'+n+'</b><span>de '+T+' figuritas</span><div class="ab-bar"><i style="width:'+Math.round(n/Math.max(1,T)*100)+'%"></i></div><small>¡Pronto llegan figuritas nuevas!</small></div></div>';
  var pend=function(Pg){ return a.tray.filter(function(t){ return Pg.w.some(function(w){ return w.en===t.en; }); }).length; }, ord=P.map(function(_,i){ return i; }).sort(function(x,y){ return (pend(P[y])>0)-(pend(P[x])>0)||x-y; });
  h+='<div class="ab-pages">'+ord.map(function(i){ var Pg=P[i], c=pageCount(Pg), open=pageOpen(Pg), done=a.done[Pg.u], pn=pend(Pg);
   return '<button class="ab-pg'+(open?'':' lock')+(done?' done':'')+(pn?' pend':'')+'" data-i="'+i+'">'+(pn?'<span class="ab-pend">🃏 '+pn+'</span>':'')+'<div class="ab-book"><img class="ab-bk" src="'+UI+'paper.webp" alt=""><img class="ab-bk-art" loading="lazy" decoding="async" src="'+artSrc(Pg.w[0])+'" alt="">'+(open?'':'<span class="ab-lock">🔒</span>')+(done?'<img class="ab-rib" src="'+UI+'badge.webp" alt="">':'')+'</div><b>'+Pg.n+'</b><small>'+(open?c+' / '+Pg.w.length:'Llegá a este tema')+'</small><em><i style="width:'+Math.round(c/Pg.w.length*100)+'%"></i></em></button>'; }).join('')+'</div>';
 } else { var Pg=P[CUR], c=pageCount(Pg);
  h+=head(Pg.n+' <small>'+c+'/'+Pg.w.length+'</small>');
  /* opción B: el lugar vacío muestra la PALABRA en inglés (en el mundo 1 también la silueta suave); tras 2 errores, la silueta y titila */
  var w1=(S.world||1)<=1;
  h+='<div class="ab-paper'+(a.done[Pg.u]?' done':'')+'">'+(a.done[Pg.u]?'<img class="ab-done" src="'+UI+'badge.webp" alt="">':'')+'<div class="ab-grid">'+Pg.w.map(function(w,k){ var o=a.own[w.en], hint=(a.miss[w.en]||0)>=2;
   return o?'<button class="ab-slot got" data-k="'+k+'">'+sticker(w,o===2)+'</button>':'<button class="ab-slot word'+(hint?' hint':'')+'" data-k="'+k+'" data-en="'+q(w.en)+'">'+((w1||hint)?'<img loading="lazy" decoding="async" class="ab-sil" src="'+artSrc(w)+'" alt="">':'')+'<b class="ab-sw">'+w.en+'</b><span class="ab-num">'+(k+1)+'</span></button>'; }).join('')+'</div>'
   +'<div class="ab-nav"><button class="btn ghost" id="abPrev">← Anterior</button><button class="btn ghost" id="abNext">Siguiente →</button></div></div>';
  if(a.tray.length){ var here=a.tray.filter(function(t){ return Pg.w.some(function(w){return w.en===t.en;}); }), other=a.tray.filter(function(t){ return here.indexOf(t)<0; });
   h+='<div class="ab-tray"><div class="ab-tray-h">🃏 Para pegar: <b>arrastrá</b> cada figurita a su palabra</div><div class="ab-tray-row">'
    +here.map(function(t){ return '<div class="ab-ti" data-en="'+q(t.en)+'"><div class="ab-st'+(t.sh?' shiny':'')+'"><img class="ab-fr" src="'+UI+(t.sh?'gold':'frame')+'.webp" alt=""><img loading="lazy" decoding="async" class="ab-art" src="'+artSrc({en:t.en})+'" alt=""></div></div>'; }).join('')
    +other.map(function(t){ var pi=pageIdx(t.en); return '<button class="ab-ti other" data-go="'+pi+'"><img loading="lazy" decoding="async" src="'+artSrc({en:t.en})+'" alt=""><small>👉 '+(P[pi]?P[pi].n:'')+'</small></button>'; }).join('')
    +'</div><button class="ab-all" id="abAll">Pegar todas</button></div>'; }
 }
 OV.innerHTML='<div class="ab-box'+(VIEW==='page'&&a.tray.length?' wtray':'')+'">'+h+'</div>';
 var hs=OV.querySelector('.ab-slot.hint'); if(hs)setTimeout(function(){ try{hs.scrollIntoView({block:'center',behavior:'smooth'});}catch(_){} },150);
 OV.querySelector('#abX').onclick=function(){ try{sTap();}catch(e){} if(VIEW==='page'){VIEW='index';draw();} else close(); };
 OV.querySelector('#abPk').onclick=openPack; var rpb=OV.querySelector('#abRp'); if(rpb)rpb.onclick=openTrade;
 OV.querySelectorAll('.ab-pg').forEach(function(b){ b.onclick=function(){ var i=+b.dataset.i; if(!pageOpen(P[i])){ try{sBad();}catch(e){} toast('🔒 Esta página se abre cuando llegues a "'+P[i].n+'" en el camino'); return; } try{sTap();}catch(e){} CUR=i; VIEW='page'; draw(); }; });
 OV.querySelectorAll('.ab-slot').forEach(function(b){ b.onclick=function(){ var w=P[CUR].w[+b.dataset.k]; if(a.own[w.en]){ say(w.en,0.85); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); toast(w.en+' = '+w.es); return; }
  if(SEL){ tryPaste(SEL,b); return; } say(w.en,0.8); /* tocar el lugar vacío: escucha la palabra */
  if(!inTray(w.en)){ toast('Todavía no la tenés. Acertá "'+w.en+'" en '+LEARN_DAYS+' días distintos y sale en un sobre 🎁'); } }; });
 var gt=OV.querySelector('#abGoTray'); if(gt)gt.onclick=function(){ try{sTap();}catch(e){} goTray(); };
 OV.querySelectorAll('.ab-ti.other').forEach(function(b){ b.onclick=function(){ try{sTap();}catch(e){} CUR=+b.dataset.go; draw(); }; });
 var all=OV.querySelector('#abAll'); if(all)all.onclick=function(){ if(!confirm('¿Pegar todas las figuritas solas? Es más divertido pegarlas vos 😉'))return; a.tray.slice().forEach(function(t){ paste(t.en); }); try{sWin();burst(80);}catch(e){} draw(); setTimeout(flushQueue,400); };
 OV.querySelectorAll('.ab-ti:not(.other)').forEach(dragSetup); var trh=OV.querySelector('.ab-tray'), bxh=OV.querySelector('.ab-box.wtray'); if(trh&&bxh)setTimeout(function(){ bxh.style.paddingBottom=(trh.offsetHeight+30)+'px'; },30);
 var pv=OV.querySelector('#abPrev'), nx=OV.querySelector('#abNext');
 if(pv)pv.onclick=function(){ for(var i=CUR-1;i>=0;i--)if(pageOpen(P[i])){CUR=i;draw();return;} toast('Esta es la primera página 📖'); };
 if(nx)nx.onclick=function(){ for(var i=CUR+1;i<P.length;i++)if(pageOpen(P[i])){CUR=i;draw();return;} toast('🔒 Las páginas que siguen se abren avanzando en el camino'); };
}
/* 🎁 abrir un sobre: 3 figuritas de palabras que ya practicó (más chance de las que le faltan) */
function openPack(){ var a=A(); if(!a.packQ.length){ try{sBad();}catch(e){} toast('🎁 Ganás hasta 3 sobres por día avanzando en el camino (y uno extra cada '+PACK_N+' palabras que aprendés). Hoy: '+((a.dd===(window.dkey?dkey():''))?(a.dn||0):0)+'/3'); return; }
 var got=a.packQ.shift().map(function(en){ var w=allW().find(function(x){return x.en===en;}); return w?{w:w,r:give(w)}:null; }).filter(Boolean);
 try{save();}catch(e){}
 var box=document.createElement('div'); box.className='ab-pack';
 box.innerHTML='<div class="ab-pack-in"><div class="ab-env" id="abEnv"><img src="'+UI+'pack.webp" alt=""><small>¡Tocá para abrir!</small></div><div class="ab-cards" id="abCards"></div><button class="btn teal" id="abPkOk" style="display:none">¡A pegarlas! 📖</button></div>';
 OV.appendChild(box);
 box.querySelector('#abEnv').onclick=function(){ var env=this; env.classList.add('open'); env.querySelector('img').src=UI+'packopen.webp'; env.querySelector('small').textContent=''; try{sWin();burst(60);}catch(e){}
  var cs=box.querySelector('#abCards');
  setTimeout(function(){ env.style.display='none'; got.forEach(function(g,i){ setTimeout(function(){ var d=document.createElement('div'); d.className='ab-card '+g.r; d.innerHTML=sticker(g.w,g.r==='new'&&(a.tray.find(function(x){return x.en===g.w.en;})||{}).sh)+'<span class="ab-tag">'+(g.r==='new'?'¡NUEVA!':'Repetida 🔁')+'</span>'; cs.appendChild(d); say(g.w.en,0.85); if(i===got.length-1)box.querySelector('#abPkOk').style.display=''; },i*900); }); },700); };
 box.querySelector('#abPkOk').onclick=function(){ box.remove(); goTray(); };
}
/* 🔁 canje: 5 repetidas = 1 figurita que le falte (a elección, de temas que ya practicó) */
/* 🔁 CANJE (rediseñado para que se entienda de un vistazo): 5 repetidas → 1 figurita que le falte, a elección.
   Paso 1: se ven 5 casilleros que se llenan con sus repetidas + flecha + regalo. Paso 2 (si llegó a 5): elige cuál quiere. */
function openTrade(){ var a=A(), rt=repTotal();
 var miss=allW().filter(function(w){ return !a.own[w.en]&&!inTray(w.en)&&learned(w); });
 var reps=[]; Object.keys(a.rep).forEach(function(k){ for(var i=0;i<a.rep[k];i++)reps.push(k); });
 function wOf(en){ return allW().find(function(x){return x.en===en;}); }
 var slots=''; for(var i=0;i<5;i++){ var w=reps[i]&&wOf(reps[i]); slots+='<div class="ab-ts'+(w?' on':'')+'">'+(w?'<img loading="lazy" decoding="async" src="'+artSrc(w)+'" alt="">':'<b>?</b>')+'</div>'; }
 var ready=rt>=5&&miss.length;
 var box=document.createElement('div'); box.className='ab-pack';
 box.innerHTML='<div class="ab-pack-in tr"><h2>🔁 Cambiá tus repetidas</h2>'
  +'<div class="ab-eq"><div class="ab-tslots">'+slots+'</div><div class="ab-arrow">➜</div><div class="ab-gift"><img src="'+UI+'packopen.webp" alt=""><small>1 que te falte</small></div></div>'
  +'<p class="ab-trtxt"><b>5 repetidas</b> = <b>1 figurita nueva</b> que vos elegís</p>'
  +(ready?'<button class="btn sun ab-go" id="abTrGo">🎁 ¡Elegir mi figurita!</button>'
   :'<div class="ab-tr-no">'+(rt<5?'Tenés <b>'+rt+'</b> de 5. Te faltan <b>'+(5-rt)+'</b> 🙂<br><small>Las repetidas salen de los sobres 🎁</small>':'¡Ya tenés todas las figuritas de los temas que practicaste! 🎉')+'</div>')
  +(reps.length?'<div class="ab-myrep"><small>Tus repetidas</small><div>'+Object.keys(a.rep).map(function(k){ var w=wOf(k); return w?'<span><img loading="lazy" decoding="async" src="'+artSrc(w)+'" alt=""><i>×'+a.rep[k]+'</i></span>':''; }).join('')+'</div></div>':'')
  +'<button class="btn ghost" id="abTrX">Cerrar</button></div>';
 OV.appendChild(box); box.querySelector('#abTrX').onclick=function(){ box.remove(); };
 var go=box.querySelector('#abTrGo'); if(go)go.onclick=function(){ try{sTap();}catch(e){}
  /* se muestra por PÁGINA: las que ya tiene quedan apagadas con ✓ y las que le faltan resaltadas con "¡Te falta!" */
  var secs=pages().filter(function(P){ return P.w.some(function(w){ return miss.indexOf(w)>=0; }); }).slice(0,14);
  box.querySelector('.ab-pack-in').innerHTML='<h2>🎁 ¿Cuál querés?</h2><p class="ab-trtxt">Las que brillan son las que <b>te faltan</b>. Tocá una 👇</p><div class="ab-tr-list">'
   +secs.map(function(P){ var nm=P.w.filter(function(w){return miss.indexOf(w)>=0;}).length;
    return '<div class="ab-tr-sec"><div class="ab-tr-h">📖 '+P.n+' <small>te falta'+(nm>1?'n ':' ')+nm+'</small></div><div class="ab-tr-row">'+P.w.map(function(w){ var i=miss.indexOf(w);
     if(i<0)return '<div class="ab-tr-own"><img loading="lazy" decoding="async" src="'+artSrc(w)+'" alt=""><i>✓</i></div>';
     return '<button class="ab-tr" data-i="'+i+'"><img loading="lazy" decoding="async" class="ab-sil2" src="'+artSrc(w)+'" alt=""><span class="ab-tr-w">'+w.en+'</span><em>¡Te falta!</em></button>'; }).join('')+'</div></div>'; }).join('')
   +'</div><button class="btn ghost" id="abTrX2">Volver</button>';
  box.querySelector('#abTrX2').onclick=function(){ box.remove(); openTrade(); };
  box.querySelectorAll('.ab-tr').forEach(function(b){ b.onclick=function(){ var w=miss[+b.dataset.i]; var need=5;
   Object.keys(a.rep).sort(function(x,y){return a.rep[y]-a.rep[x];}).forEach(function(k){ while(need>0&&a.rep[k]>0){ a.rep[k]--; need--; } if(!a.rep[k])delete a.rep[k]; });
   give(w); try{save();sWin();burst(100);}catch(e){} say(w.en,0.85);
   box.querySelector('.ab-pack-in').innerHTML='<h2>🎉 ¡Nueva figurita!</h2><div class="ab-card new" style="width:150px">'+sticker(w,0)+'</div><button class="btn teal" id="abTrOk">¡A pegarla! 📖</button>';
   box.querySelector('#abTrOk').onclick=function(){ box.remove(); goTray(w.en); }; }; }); };
}
/* insignia de sobres en el botón de la Casa */
function albBadge(){ var b=document.getElementById('hmAlbN'); if(!b)return; var a=S.alb, n=a?((a.packQ||[]).length)+((a.tray||[]).length):0; b.textContent=n; b.style.display=n?'':'none'; }
window.albBadge=albBadge; window.albumPages=pages; window.albumGive=give;
setInterval(function(){ try{ if(S&&S.name){ A(); if(!document.querySelector('.ab-pack'))queueLearned(); albBadge(); } }catch(e){} },4000);
})();
