/* 📖 ELEGÍ TU HISTORIA (dueño 9/12): cuentos para leerle a su mascota antes de dormir.
   Idea: le gustan los libros "elige tu historia" y misterio con magia, y le encanta cuidar a sus mascotas →
   las protagonistas son SUS mascotas ({A} = la que lleva de aventura, {B} = otra suya, con los nombres que ella les puso),
   ella decide qué pasa (2 finales), dice una frase mágica en voz alta, la voz lee con las palabras resaltadas (karaoke),
   tocar una palabra muestra qué significa, y al final su mascota se duerme feliz (le sube Cariño y Energía).
   Se abre desde la misión 📖 del inicio y desde la Casa ("Leerle un cuento"). Cuenta como misión del día.
   PARA SUMAR CUENTOS: otro objeto en TALES con páginas {en, es, sc, next | ch:[[en,es,destino],…] | spell:[en,es] | end:'A'}.
   Fondos: img/story/<art>.webp (720×720); mientras no estén, se usa un fondo de mundo (sc.bg). */
(function(){
window.STORY_ART=window.STORY_ART||{}; ['tl_bed','tl_cross','tl_fly','tl_pond','tl_door','tl_in'].forEach(function(k){ STORY_ART[k]=1; });
var TALES=[{id:'forest',t:'El misterio del bosque encantado',te:'The Enchanted Forest Mystery',ends:{A:'La fiesta de las estrellas',B:'Las luciérnagas amigas'},first:'start',
 pages:{
 start:{en:'One night, {A} finds an old paper under the bed. It is a map!',es:'Una noche, {A} encuentra un papel viejo debajo de la cama. ¡Es un mapa!',
  sc:{art:'tl_bed',bg:'toys',night:1,c:[['fox',2,'open',36,94,42,0]],p:[['✨',72,58,7,'pop']]},next:'map'},
 map:{en:'The map shows a forest and a big red X. "A treasure!" says {B}. "Let\'s go!"',es:'El mapa muestra un bosque y una X roja grande. —¡Un tesoro! —dice {B}—. ¡Vamos!',
  sc:{art:'tl_bed',bg:'toys',night:1,c:[['fox',2,'idle',28,94,40,0],['kitty',2,'happy',70,94,40,1]],p:[['🗺️',50,30,10,'float'],['✨',62,22,7,'pop']]},next:'cross'},
 cross:{en:'In the forest, it is very dark. There are two paths. One path has blue lights. The other path has funny music.',es:'En el bosque está muy oscuro. Hay dos caminos. Uno tiene luces azules. El otro tiene una música divertida.',
  sc:{art:'tl_cross',bg:'spooky',c:[['fox',2,'idle',30,94,38,0],['kitty',2,'open',68,94,38,1]],p:[['🎵',80,40,7,'float']]},
  ch:[['Follow the blue lights','Seguir las luces azules','fly'],['Follow the funny music','Seguir la música divertida','pond']]},
 fly:{en:'The blue lights are fireflies! "Hello, friends! Follow us!" they say. They fly to a giant tree.',es:'¡Las luces azules son luciérnagas! —¡Hola, amigos! ¡Síganos! —dicen. Vuelan hasta un árbol gigante.',
  sc:{art:'tl_fly',bg:'fairy',night:1,c:[['fox',2,'happy',32,94,38,0],['kitty',2,'happy',70,94,38,1]],p:[['✨',50,30,8,'pop']]},next:'door'},
 pond:{en:'The music comes from a frog with a tiny guitar. "Ribbit! I know the way!" He jumps and jumps to a giant tree.',es:'La música viene de una rana con una guitarra chiquita. —¡Croac! ¡Yo sé el camino! —Salta y salta hasta un árbol gigante.',
  sc:{art:'tl_pond',bg:'nature',c:[['fox',2,'happy',44,95,34,0],['kitty',2,'open',76,95,34,1]],p:[]},next:'door'},
 door:{en:'The giant tree has a little door. On the door it says: "Say the magic words."',es:'El árbol gigante tiene una puertita. En la puerta dice: "Decí las palabras mágicas".',
  sc:{art:'tl_door',bg:'spooky',c:[['fox',2,'open',28,94,38,0],['kitty',2,'idle',72,94,38,1]],p:[]},spell:['Open, please!','¡Abrite, por favor!'],next:'in1'},
 in1:{en:'The door opens! Inside, there is a little witch with a jar of stars. There is an owl with a hat, too. The owl is crying.',es:'¡La puerta se abre! Adentro hay una brujita con un frasco de estrellas. También hay un búho con sombrero. El búho está llorando.',
  sc:{art:'tl_in',bg:'library',c:[['fox',2,'open',18,97,33,0],['kitty',2,'idle',44,97,32,1]],p:[['🌟',50,22,7,'pop']]},next:'in2'},
 in2:{en:'"Those are my stars!" says the owl. "Now the night sky is dark!"',es:'—¡Esas son mis estrellas! —dice el búho—. ¡Ahora el cielo de la noche está oscuro!',
  sc:{art:'tl_in',bg:'library',c:[['fox',2,'idle',18,97,33,0],['kitty',2,'open',44,97,32,1]],p:[['💧',50,26,6,'pop']]},
  ch:[['Ask the witch: "Why?"','Preguntarle a la bruja: "¿Por qué?"','why'],['Grab the jar and run!','¡Agarrar el frasco y salir corriendo!','grab']]},
 grab:{en:'{A} grabs the jar, but… oops! It is very slippery. The stars fly everywhere! Everybody laughs, even the witch.',es:'{A} agarra el frasco, pero… ¡uy! Es muy resbaloso. ¡Las estrellas vuelan por todos lados! Todos se ríen, hasta la bruja.',
  sc:{art:'tl_in',bg:'library',c:[['fox',2,'happy',18,97,33,0],['kitty',2,'happy',44,97,32,1]],p:[['⭐',20,20,7,'pop'],['🌟',50,14,8,'pop'],['⭐',80,24,7,'pop']]},next:'why'},
 why:{en:'"Achoo!" The witch has a cold. "My house is dark and cold," she says. "I only wanted a little light."',es:'—¡Achís! —La bruja está resfriada—. Mi casa es oscura y fría —dice—. Solo quería un poquito de luz.',
  sc:{art:'tl_in',bg:'library',c:[['fox',2,'idle',18,97,33,0],['kitty',2,'idle',44,97,32,1]],p:[['💨',50,30,7,'pop']]},
  ch:[['Share the stars','Compartir las estrellas','endA'],['Call the fireflies','Llamar a las luciérnagas','endB']]},
 endA:{en:'They give the witch one star, and the owl gets the rest. Now the witch\'s house has light! They have a party in the tree.',es:'Le dan una estrella a la bruja y el búho se queda con las demás. ¡Ahora la casa de la bruja tiene luz! Hacen una fiesta en el árbol.',
  sc:{art:'tl_in',bg:'library',c:[['fox',2,'happy',18,97,33,0],['kitty',2,'happy',44,97,32,1]],p:[['🎉',18,18,8,'pop'],['🌟',50,16,8,'pop'],['🎉',82,18,8,'pop']]},end:'A',next:'sleep'},
 endB:{en:'{B} calls the fireflies. They come to live with the witch. Her house is bright and warm! The owl puts the stars back in the sky.',es:'{B} llama a las luciérnagas. Vienen a vivir con la bruja. ¡Su casa queda luminosa y calentita! El búho vuelve a poner las estrellas en el cielo.',
  sc:{art:'tl_in',bg:'library',c:[['fox',2,'happy',18,97,33,0],['kitty',2,'open',44,97,32,1]],p:[['✨',30,18,8,'pop'],['✨',70,22,8,'pop'],['⭐',50,12,7,'pop']]},end:'B',next:'sleep'},
 sleep:{en:'It is very late. {A} yawns. "What an adventure! Good night, {B}." {A} falls asleep with a smile.',es:'Es muy tarde. {A} bosteza. —¡Qué aventura! Buenas noches, {B}. —{A} se duerme con una sonrisa.',
  sc:{art:'tl_bed',bg:'toys',night:1,c:[['fox',2,'closed',34,94,40,0],['kitty',2,'closed',70,94,38,1]],p:[['💤',44,40,8,'float']]},last:1}
 },
 gloss:{night:'noche',finds:'encuentra',old:'viejo',paper:'papel',under:'debajo de',bed:'cama',map:'mapa',shows:'muestra',forest:'bosque',big:'grande',red:'roja',treasure:'tesoro',says:'dice',"let's":'vamos',go:'ir',
  dark:'oscuro',two:'dos',paths:'caminos',path:'camino',blue:'azules',lights:'luces',other:'otro',funny:'divertida',music:'música',fireflies:'luciérnagas',hello:'hola',friends:'amigos',follow:'seguir / síganos',us:'nosotros',say:'dicen / decí',fly:'vuelan',giant:'gigante',tree:'árbol',
  comes:'viene',frog:'rana',tiny:'chiquita',guitar:'guitarra',ribbit:'croac',know:'sé',way:'camino',jumps:'salta',little:'pequeña',door:'puerta',magic:'mágicas',words:'palabras',opens:'se abre',inside:'adentro',witch:'bruja',jar:'frasco',stars:'estrellas',
  owl:'búho',hat:'sombrero',too:'también',crying:'llorando',those:'esas',my:'mis / mi',now:'ahora',sky:'cielo',grabs:'agarra',but:'pero',oops:'¡uy!',very:'muy',slippery:'resbaloso',everywhere:'por todos lados',everybody:'todos',laughs:'se ríen',even:'hasta / incluso',
  achoo:'¡achís!',has:'tiene',cold:'resfrío / frío',house:'casa',only:'solo',wanted:'quería',light:'luz',give:'dan',one:'una',star:'estrella',gets:'recibe',rest:'el resto',party:'fiesta',calls:'llama',live:'vivir',her:'su',bright:'luminosa',warm:'calentita',puts:'pone',back:'de vuelta',
  late:'tarde',yawns:'bosteza',what:'qué',adventure:'aventura',good:'buenas',falls:'se queda',asleep:'dormido',smile:'sonrisa',open:'abrite',please:'por favor',the:'el / la',a:'un / una',is:'es / está',it:'eso',and:'y',with:'con',of:'de',in:'en',to:'a / hasta',they:'ellos',there:'ahí',are:'son / hay',he:'él',she:'ella',on:'en'}
}];

function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }
function td(){ return dkey(); }
function sv(){ try{ save(); }catch(e){} }
function cap(s){ return String(s||'').replace(/(^|\s)\w/g,function(x){ return x.toUpperCase(); }); }
function nameOf(id,lang){ var nk=(S.home&&S.home.nick)||{}; if(nk[id])return nk[id]; var f=friendById(id)||{}; if(lang==='en')return (window.FR_EN&&FR_EN[id])||cap(f.en||id); return f.n0||f.n||id; }
function roles(){ var a=buddyId(), own=[]; try{ own=ownedFriends().filter(function(x){ return x!==a; }); }catch(e){} return {fox:a,kitty:own[0]||(a==='fox'?'kitty':'fox')}; }
function st(){ if(!S.tale)S.tale={}; return S.tale; }
var T=null; /* {t:cuento, p:página, map, path:[], hl:timer} */
function txt(s,lang){ return s.replace(/\{A\}/g,nameOf(T.map.fox,lang)).replace(/\{B\}/g,nameOf(T.map.kitty,lang)); }
function gloss(w){ var k=w.toLowerCase().replace(/[^a-z']/g,'').replace(/'s$/,''); if(!k)return ''; var g=T.t.gloss[k]; if(g)return g;
 try{ for(var i=0;i<UNITS.length;i++){ var x=UNITS[i].w.find(function(z){ return z.en.toLowerCase()===k; }); if(x)return x.es; } }catch(e){} return (window.GLOSS&&GLOSS[k])||''; }
function stopHL(){ if(T&&T.hl){ T.hl.forEach(clearTimeout); T.hl=[]; } document.querySelectorAll('#tlEn w.on').forEach(function(x){ x.classList.remove('on'); }); }
function read(rate){ stopHL(); var pg=T.t.pages[T.p], en=txt(pg.en,'en'); rate=rate||0.8; try{ say(en,rate); }catch(e){}
 var ws=[].slice.call(document.querySelectorAll('#tlEn w')), t=250; T.hl=[];
 ws.forEach(function(w,i){ var d=(220+w.textContent.length*62)/rate; T.hl.push(setTimeout(function(){ ws.forEach(function(z){ z.classList.remove('on'); }); w.classList.add('on'); },t)); t+=d; });
 T.hl.push(setTimeout(function(){ ws.forEach(function(z){ z.classList.remove('on'); }); },t+300)); }
function tip(w,ev){ var g=gloss(w), el=document.getElementById('tlTip'); try{ say(w.replace(/[^A-Za-z' ]/g,''),0.8); }catch(e){} if(!el)return;
 el.innerHTML='<b>'+esc(w.replace(/[^A-Za-z'’]/g,''))+'</b>'+(g?' = '+esc(g):''); el.style.display='block'; clearTimeout(window._tlT); window._tlT=setTimeout(function(){ el.style.display='none'; },1800); }

function render(){ var pg=T.t.pages[T.p], ov=document.getElementById('tlOv'); if(!ov)return; stopHL();
 window.ST={map:T.map}; /* storyScene pone SUS mascotas en los roles fox/kitty */
 var sc=JSON.parse(JSON.stringify(pg.sc)); if(window.STORY_ART&&STORY_ART[sc.art])sc.night=0; /* el fondo propio ya es de noche */
 var en=txt(pg.en,'en'), es=txt(pg.es,'es'), n=T.path.length;
 ov.innerHTML='<div class="hud"><button class="pill tl-x" id="tlX">✕</button><div class="pill tl-tt">📖 '+esc(T.t.t)+'</div><div class="grow"></div><div class="pill g">'+n+'</div></div>'
  +'<div class="story"><div class="scene" id="tlSc">'+storyScene(sc)+'</div>'
  +'<div class="stext"><div class="sen" id="tlEn">'+en.split(' ').map(function(w){ return '<w>'+esc(w)+' </w>'; }).join('')+'</div><div class="ses" id="tlEs">'+esc(es)+'</div></div>'
  +'<div class="tl-act" id="tlAct"></div><div class="tl-tip" id="tlTip"></div></div>';
 document.getElementById('tlX').onclick=close;
 [].forEach.call(document.querySelectorAll('#tlEn w'),function(w){ w.onclick=function(ev){ tip(w.textContent.trim(),ev); }; });
 var A=document.getElementById('tlAct'), row='<div class="tl-row"><button class="btn ghost tl-sm" id="tlR" title="Escuchar">🔊</button><button class="btn ghost tl-sm" id="tlE" title="En castellano">🇦🇷</button>';
 if(pg.ch){ A.innerHTML='<div class="tl-q">🤔 ¿Qué hacen? <small>Elegí vos</small></div>'+pg.ch.map(function(c,i){ return '<button class="tl-ch" data-i="'+i+'"><b>'+esc(txt(c[0],'en'))+'</b><small>'+esc(txt(c[1],'es'))+'</small></button>'; }).join('')+row+'</div>';
  [].forEach.call(A.querySelectorAll('.tl-ch'),function(b){ b.onclick=function(){ var c=pg.ch[+b.dataset.i]; try{ sTap(); say(txt(c[0],'en'),0.85); }catch(e){} b.classList.add('on'); setTimeout(function(){ go(c[2]); },900); }; }); }
 else if(pg.spell){ var sp=pg.spell; A.innerHTML='<div class="tl-q">✨ Decí la frase mágica en inglés: <b>"'+esc(sp[0])+'"</b> <small>('+esc(sp[1])+')</small></div><div id="tlMic"></div><button class="btn sun" id="tlCast" style="display:none">✨ Lanzar el hechizo</button>'+row+'</div>';
  var cast=function(){ try{ sGood(); burst(90); say(sp[0],0.85); }catch(e){} S.taleSpell=(S.taleSpell||0)+1; setTimeout(function(){ go(pg.next); },1300); };
  if(window.SR){ var m=document.getElementById('tlMic'); m.innerHTML=micWidgetHTML('micT');
   m.querySelector('.mic-b').onclick=function(){ micListen('micT',sp[0],function(){ cast(); },function(){ document.getElementById('tlCast').style.display=''; }); setTimeout(function(){ var c=document.getElementById('tlCast'); if(c)c.style.display=''; },6000); }; }
  else document.getElementById('tlCast').style.display='';
  document.getElementById('tlCast').onclick=function(){ micStop(); cast(); }; }
 else { A.innerHTML=row+'<button class="btn teal tl-nx" id="tlN">'+(pg.last?'¡Buenas noches! 💤':'Siguiente →')+'</button></div>';
  document.getElementById('tlN').onclick=function(){ try{ sTap(); }catch(e){} if(pg.last)finish(); else go(pg.next); }; }
 document.getElementById('tlR').onclick=function(){ read(0.7); };
 document.getElementById('tlE').onclick=function(){ document.getElementById('tlEs').classList.toggle('show'); };
 if(pg.end)T.end=pg.end;
 setTimeout(function(){ if(T&&T.t.pages[T.p]===pg)read(0.8); },350); }
function go(id){ if(!T)return; try{ micStop(); }catch(e){} T.p=id; T.path.push(id); render(); }

function finish(){ stopHL(); var s=st(), id=T.t.id, e=T.end||'A', ends=s.ends||(s.ends={}), got=ends[id]||(ends[id]=[]), nw=got.indexOf(e)<0, g=0;
 if(nw){ got.push(e); g=30; } s.d=td(); s.n=(s.n||0)+1; S.gems=(S.gems||0)+g;
 /* le leyó a su mascota: se duerme feliz */
 try{ var h=hData(), p=h.pets[T.map.fox]; if(p&&p.nd){ p.nd.love=Math.min(100,(p.nd.love||0)+25); p.nd.energy=Math.min(100,(p.nd.energy||0)+20); } }catch(x){}
 sv(); try{ if(window.lqMis)lqMis('story'); }catch(x){}
 var nm=nameOf(T.map.fox,'es'), all=Object.keys(T.t.ends), left=all.filter(function(k){ return got.indexOf(k)<0; });
 document.getElementById('tlOv').innerHTML='<div class="tl-fin"><img src="img/pet/'+esc(petKey(T.map.fox))+'_closed.webp" alt="" onerror="this.style.display=\'none\'"><div class="tl-z">💤</div>'
  +'<h2>¡'+esc(nm)+' se durmió feliz!</h2><p>Le leíste un cuento entero en inglés ❤️<br><small>'+esc(nm)+': ❤️ Cariño +25 · 😴 Energía +20</small></p>'
  +'<div class="tl-ends">'+all.map(function(k){ var ok=got.indexOf(k)>=0; return '<div class="'+(ok?'ok':'')+'"><b>'+(ok?'🏆':'🔒')+'</b><span>Final '+k+'</span><small>'+(ok?esc(T.t.ends[k]):'¿Cuál será?')+'</small></div>'; }).join('')+'</div>'
  +(g?'<div class="rewpill">🎉 ¡Final nuevo! 💎 +'+g+'</div>':'')
  +(left.length?'<p class="tl-more">🔍 Hay otro final escondido. ¡Elegí distinto la próxima vez!</p>':'<p class="tl-more">🌟 ¡Encontraste todos los finales!</p>')
  +'<button class="btn teal" id="tlOk">¡Hasta mañana! 👋</button></div>';
 document.getElementById('tlOk').onclick=close; try{ sWin(); burst(160); say('Good night, '+nameOf(T.map.fox,'en')+'!',0.8); }catch(x){} }
function petKey(id){ try{ var p=S.home.pets[id], stg=p&&p.stage>0?p.stage:2; return id+'_'+stg; }catch(e){ return id+'_2'; } }
function close(){ stopHL(); try{ micStop(); speechSynthesis.cancel(); }catch(e){} var o=document.getElementById('tlOv'); if(o)o.remove(); window.ST=null; T=null;
 var aft=window.TALE_AFTER; window.TALE_AFTER=null; if(aft){ try{ aft(); }catch(e){} return; }
 try{ var on=document.querySelector('.screen.on'); if(on&&on.id==='s-home'&&window.renderHome)renderHome(); else if(on&&on.id==='s-path')renderPath(); }catch(e){} }

window.taleOpen=function(i,pg,t0){ var t=t0||TALES[i||0]; pg=t.pages[pg]?pg:t.first; try{ sTap(); unlockSpeech(); }catch(e){}
 T={t:t,p:pg,map:roles(),path:[pg],hl:[]}; var ov=document.createElement('div'); ov.id='tlOv'; ov.className='tl'; document.body.appendChild(ov); render(); };
/* cuento armado afuera (canta.js: cuentos con las palabras de cada mundo). after = qué hacer al cerrar */
window.taleOpenObj=function(t,after){ window.TALE_AFTER=after||null; taleOpen(0,t.first,t); };
/* menú de cuentos: el de elegir + el cuento corto del día */
window.taleMenu=function(){ try{ sTap(); }catch(e){} var s=st(), m=roles(), nm=nameOf(m.fox,'es'), ov=document.createElement('div'); ov.className='lq-ov';
 var dtx=window.dtxOpen&&!(S.dtx&&S.dtx.done&&S.dtx.d===td());
 ov.innerHTML='<div class="lq-card tl-menu"><img src="'+(function(){ try{ return buddyImg('happy'); }catch(e){ return ''; } })()+'" alt=""><h2>📖 Leele un cuento a '+esc(nm)+'</h2><p class="lq-sub">Vos elegís qué pasa en la historia</p>'
  +TALES.map(function(t,i){ var got=(s.ends&&s.ends[t.id])||[], tot=Object.keys(t.ends).length; return '<button class="tl-it" data-i="'+i+'"><b>🌲</b><span><strong>'+esc(t.t)+'</strong><small>'+esc(t.te)+' · finales '+got.length+'/'+tot+'</small></span></button>'; }).join('')
  +(dtx?'<button class="tl-it" id="tlDtx"><b>📄</b><span><strong>Cuento corto del día</strong><small>Un cuento cortito de una página</small></span></button>':'')
  +'<button class="btn ghost" id="tlMx">Volver</button></div>';
 document.body.appendChild(ov); ov.querySelector('#tlMx').onclick=function(){ ov.remove(); };
 [].forEach.call(ov.querySelectorAll('.tl-it[data-i]'),function(b){ b.onclick=function(){ ov.remove(); taleOpen(+b.dataset.i); }; });
 var d=ov.querySelector('#tlDtx'); if(d)d.onclick=function(){ ov.remove(); dtxOpen(); }; try{ if(window.taleMenuHook)taleMenuHook(ov); }catch(e){} };
window.taleDone=function(){ return !!(S.tale&&S.tale.d===td()); };

/* botón en la Casa */
var _rh=window.renderHome; if(_rh)window.renderHome=function(){ var r=_rh.apply(this,arguments); try{ var c=document.querySelector('.hm-chat2'); if(c&&!document.getElementById('tlHome')){ var b=document.createElement('button'); b.id='tlHome'; b.className='hm-chat2 tl-home';
  b.innerHTML='<i>📖</i>Leerle un cuento a '+esc(nameOf(buddyId(),'es')); b.onclick=function(){ taleMenu(); }; c.parentNode.insertBefore(b,c.nextSibling); } }catch(e){} return r; };

var css='.tl{position:fixed;inset:0;z-index:8500;display:flex;flex-direction:column;background:linear-gradient(180deg,#BFE6FF 0%,#DFF2FF 45%,#F4FAFF 100%);font-family:"EQ Nunito","Nunito",system-ui,sans-serif;overflow-y:auto;}'
 +'.tl .hud{display:flex;align-items:center;gap:8px;padding:10px 12px 0;}.tl .hud .pill{height:44px;border-radius:22px;padding:0 14px;font-family:"EQ Baloo",sans-serif;font-weight:800;font-size:17px;color:#24345C;box-shadow:0 3px 8px rgba(40,90,150,.2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#fff;border:0;display:flex;align-items:center;}'
 +'.tl .tl-tt{min-width:0;flex:0 1 auto;}.tl .hud .pill.g{color:#F08A12;}.tl .tl-x{cursor:pointer;flex:none;}'
 +'.tl .scene{flex:1 1 auto;min-height:250px;max-height:52vh;aspect-ratio:1/1;align-self:center;width:calc(100% - 24px);max-width:560px;margin:8px 12px 10px;border-radius:28px;border:6px solid #fff;box-shadow:0 8px 20px rgba(40,90,150,.22);}'
 +'.tl .stext{margin:0 12px 8px;background:#fff;border-radius:24px;padding:12px 16px;box-shadow:0 6px 14px rgba(40,90,150,.15);}'
 +'.tl .sen{font-family:"EQ Baloo",sans-serif;font-weight:800;font-size:23px;line-height:1.25;color:#1F3E86;}.tl .sen w{cursor:pointer;border-radius:6px;transition:background .15s;}.tl .sen w.on{background:#FFE48A;}'
 +'.tl .ses{display:none;font-size:17px;font-weight:800;color:#5A6A8A;margin-top:6px;}.tl .ses.show{display:block;}'
 +'.tl-act{padding:0 12px 14px;}.tl-row{display:flex;gap:10px;margin-top:8px;}.tl-row .btn{height:56px;border-radius:22px;font-family:"EQ Baloo",sans-serif;font-weight:800;font-size:20px;margin:0;}'
 +'.tl-row .tl-sm{flex:0 0 56px;width:56px!important;padding:0;font-size:24px;background:#fff;box-shadow:0 4px 0 rgba(120,150,190,.3);}.tl-row .tl-nx{flex:1;}'
 +'.tl-q{font-family:"EQ Baloo",sans-serif;font-weight:800;font-size:18px;color:#24345C;margin:2px 4px 6px;}.tl-q small{font-family:"EQ Nunito",sans-serif;color:#6A7A9A;font-size:14px;}'
 +'.tl-ch{display:block;width:100%;text-align:left;margin:0 0 8px;padding:10px 14px;border-radius:20px;border:3px solid #fff;background:linear-gradient(180deg,#8C7BD6,#6F5CC8);color:#fff;cursor:pointer;box-shadow:0 4px 0 #5443A8;}'
 +'.tl-ch:nth-of-type(2){background:linear-gradient(180deg,#F2A65A,#E08A3C);box-shadow:0 4px 0 #B86A26;}.tl-ch b{display:block;font-family:"EQ Baloo",sans-serif;font-size:21px;line-height:1.1;}.tl-ch small{font-weight:800;font-size:14px;opacity:.92;}.tl-ch.on{transform:scale(1.03);filter:brightness(1.1);}'
 +'#tlMic{display:flex;justify-content:center;margin:4px 0;}#tlCast{display:block;width:100%;margin:6px 0 0;}'
 +'.tl-tip{display:none;position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#24345C;color:#fff;border-radius:16px;padding:8px 16px;font-size:19px;z-index:8600;box-shadow:0 6px 16px rgba(0,0,0,.3);white-space:nowrap;}'
 +'.tl-fin{margin:auto;max-width:440px;width:calc(100% - 32px);background:#fff;border-radius:28px;padding:20px 18px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.2);position:relative;}'
 +'.tl-fin>img{width:150px;height:150px;object-fit:contain;}.tl-z{position:absolute;top:22px;left:calc(50% + 40px);font-size:34px;animation:ssBob 2s ease-in-out infinite;}.tl-fin h2{color:#5B3FC4;margin:6px 0;font-size:25px;}.tl-fin p{font-size:17px;color:#333;}.tl-fin p small{color:#777;font-size:14px;}'
 +'.tl-ends{display:flex;gap:10px;margin:10px 0;}.tl-ends>div{flex:1;border-radius:18px;background:#F1EEF9;padding:8px;display:flex;flex-direction:column;align-items:center;}.tl-ends>div.ok{background:#FFF3CC;}.tl-ends b{font-size:28px;}.tl-ends span{font-weight:900;color:#3D2A8C;}.tl-ends small{font-size:13px;color:#666;}'
 +'.tl-more{font-weight:800;color:#E08A3C!important;}.tl-fin .btn{display:block;width:100%;margin-top:10px;}'
 +'.tl-it{display:flex;align-items:center;gap:10px;width:100%;text-align:left;margin:8px 0 0;padding:10px 12px;border-radius:18px;border:2px solid #E3DCFA;background:#F7F4FF;cursor:pointer;}.tl-it b{font-size:30px;}.tl-it strong{display:block;font-size:17px;color:#3D2A8C;}.tl-it small{font-size:13px;color:#777;}'
 +'.hm-chat2.tl-home{margin-top:8px;}.hm-chat2.tl-home i{background:#E08A3C;}';
var s=document.createElement('style'); s.textContent=css; document.head.appendChild(s);
})();
