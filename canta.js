/* 🎵 CANTA + mejoras pedagógicas (dueño 10/12: "aplicá las 5 mejoras", del informe de pedagogía para chicos de 7 a 12):
   1 · CANCIONES con melodías conocidas de dominio público (Twinkle Twinkle, Old MacDonald, Frère Jacques, London Bridge,
       Row Row Row Your Boat, Mary Had a Little Lamb) y letra propia con las palabras de cada tema.
       3 pasos: 👂 Escuchá (la voz dice cada verso y después suena la melodía) → 🗣️ Repetí (verso por verso, micrófono opcional)
       → 🎤 ¡Cantá! (karaoke con la melodía sola). La mascota baila al ritmo. Se abre desde la Casa y al terminar una parada.
   2 · ERRORES SIN CASTIGO: los corazones ya no cortan la lección. La pregunta errada vuelve al final ("¡Casi! La repasamos al final").
   3 · CUENTOS CON LAS PALABRAS DEL MUNDO: "La bolsa de sorpresas", armado con las palabras de la unidad (mismas frases que se repiten,
       como en TPRS) y con una elección que cambia el final. Usa el lector de tale.js (taleOpenObj).
   4 · ELEGIR QUÉ HACER: al terminar una parada aparece "¿Y ahora qué hacés?": cantar la canción del tema, leer el cuento con
       esas palabras o seguir el camino.
   5 · ORDEN OÍR → ELEGIR → DECIR: una palabra nueva (nunca vista) primero se pregunta para reconocerla (escuchar / elegir) y
       recién al final de la lección se pide decirla o escribirla.
   Estado en S.canta (S.song ya lo usa el Karaoke del Arcade). Para sumar canciones: otro objeto en SONGS. Cada verso: s = sílabas separadas por espacios y guiones, n = [nota, tiempos] por sílaba. */
(function(){
function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }
function td(){ return dkey(); }
function sv(){ try{ save(); }catch(e){} }
function shuf(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=(Math.random()*(i+1))|0, t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function seen(en){ return !!((S.hist&&S.hist[en])||(S.learnD&&S.learnD[en])); }
function onScreen(id){ var e=document.getElementById(id); return !!(e&&e.classList.contains('on')); }

/* =========================================================== 2 · errores sin castigo */
var _fb=window.fb; if(_fb)window.fb=function(ok,w){ var r=_fb.apply(this,arguments);
 try{ if(!ok&&window.L&&L.qs&&onScreen('s-lesson')){ var q=L.qs[L.i]; L.hearts=5; /* nunca se corta la lección */
   if(q&&!q._rq){ var c={}; for(var k in q)c[k]=q[k]; c._rq=1; L.qs.push(c);
    var sb=document.getElementById('fbsub'); if(sb)sb.insertAdjacentHTML('beforeend','<div class="fb-rq">💪 La repasamos al final</div>'); } } }catch(e){}
 return r; };

/* =========================================================== 5 · oír → elegir → decir */
var PROD={say:1,lspell:1,build:1};
function spellable(w){ return !!w&&/^[A-Za-z]{3,9}$/.test(w.en); }
var _bq=window.buildQ; if(_bq)window.buildQ=function(ui){ var out=_bq.apply(this,arguments), u=UNITS[ui]; if(!u||!out||!out.length)return out;
 try{ var nw=[];
  out.forEach(function(q){ if(!q||!q.w||q.srs||q.lx||q.hbOld||!PROD[q.type]||seen(q.w.en))return;
   var np=q.w.np&&!(window.wArt&&wArt(q.w)); q.type=(!u.isP&&np)?'translate':'listen'; q.rec1=1; nw.push(q); });
  /* al final de la lección, ya conocida: ahora sí, decirla o escribirla (hasta 2) */
  var end=out.length; while(end>0&&out[end-1]&&out[end-1].hbEasy)end--;
  nw.slice(0,2).forEach(function(q){ var t;
   if(u.isP){ var n=q.w.en.split(' ').length; t=n>=2&&n<=7?'build':'say'; } else t=spellable(q.w)?'lspell':'say';
   out.splice(end++,0,{w:q.w,u:q.u,type:t,prod2:1}); });
 }catch(e){}
 return out; };

/* =========================================================== 1 · canciones */
var NOTE={G3:196,A3:220,B3:246.94,C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33};
function L1(a){ return a.map(function(x){ return typeof x==='string'?[x,1]:x; }); }
var TW1=L1(['C4','C4','G4','G4','A4','A4',['G4',2]]), TW2=L1(['F4','F4','E4','E4','D4','D4',['C4',2]]), TW3=L1(['G4','G4','F4','F4','E4','E4',['D4',2]]);
var OM1=L1(['G4','G4','G4','D4','E4','E4',['D4',2]]), OM2=L1(['B4','B4','A4','A4',['G4',2]]);
var FJ1=L1(['C4','D4','E4','C4']), FJ2=L1(['E4','F4',['G4',2]]), FJ3=[['G4',.5],['A4',.5],['G4',.5],['F4',.5],['E4',1],['C4',1]], FJ4=L1(['C4','G3',['C4',2]]);
var LB1=[['G4',1.5],['A4',.5],['G4',1],['F4',1],['E4',1],['F4',1],['G4',2]], LB2=L1(['D4','E4',['F4',2]]), LB3=L1(['E4','F4',['G4',2]]), LB4=[['D4',2],['G4',2],['E4',1],['C4',3]];
var RR1=[['C4',1],['C4',1],['C4',.75],['D4',.25],['E4',2]], RR2=[['E4',.75],['D4',.25],['E4',.75],['F4',.25],['G4',2]],
    RR3=['C5','C5','C5','G4','G4','G4','E4','E4','E4','C4','C4','C4'].map(function(n){ return [n,.5]; }), RR4=[['G4',.75],['F4',.25],['E4',.75],['D4',.25],['C4',2]];
var MH1=L1(['E4','D4','C4','D4','E4','E4',['E4',2]]), MH2=L1(['D4','D4',['D4',2]]), MH3=L1(['E4','G4',['G4',2]]), MH4=[['E4',1],['D4',1],['D4',1],['E4',1],['D4',1],['C4',3]];
var SONGS=[
 {id:'animals',t:'Los sonidos de los animales',te:'Animal Sounds',m:'Old MacDonald',u:'Animales',bpm:120,e:'🐶',L:[
  ['My big dog can say woof woof','Mi perro grande dice guau guau',OM1],['Hap-py, hap-py dog','Perro feliz, feliz',OM2],
  ['My small cat can say me-ow','Mi gato chiquito dice miau',OM1],['Hap-py, hap-py cat','Gato feliz, feliz',OM2],
  ['My small bird can say tweet tweet','Mi pajarito dice pío pío',OM1],['Hap-py, hap-py bird','Pájaro feliz, feliz',OM2]]},
 {id:'colors',t:'La canción de los colores',te:'The Color Song',m:'Twinkle Twinkle Little Star',u:'Colores',bpm:100,e:'🌈',L:[
  ['Red and blue and yel-low too','Rojo y azul y amarillo también',TW1],['Or-ange, black and white for you','Naranja, negro y blanco para vos',TW2],
  ['Look a-round and you will see','Mirá alrededor y vas a ver',TW3],['All the col-ors, one, two, three','Todos los colores: uno, dos, tres',TW2]]},
 {id:'food',t:'Ñam, ñam, ñam',te:'Yum, Yum, Yum',m:'London Bridge',u:'Comida',bpm:116,e:'🍎',L:[
  ['I like ap-ples, I like bread','Me gustan las manzanas, me gusta el pan',LB1],['Yum, yum, yum','Ñam, ñam, ñam',LB2],['Yum, yum, yum','Ñam, ñam, ñam',LB3],
  ['Ba-na-nas and some milk, please','Bananas y un poco de leche, por favor',LB1],['Yum-my, yum-my!','¡Riquísimo, riquísimo!',LB4]]},
 {id:'numbers',t:'Contá conmigo',te:'Count Along',m:'Row, Row, Row Your Boat',u:'Números',bpm:96,e:'🔢',L:[
  ['One, two, three, four, five','Uno, dos, tres, cuatro, cinco',RR1],['Lit-tle fish-es swim','Los pececitos nadan',RR2],
  ['Six, se-ven, eight, nine, ten, six, se-ven, eight, nine, ten','Seis, siete, ocho, nueve, diez…',RR3],['Count a-long with me','Contá conmigo',RR4]]},
 {id:'body',t:'¡Hola, yo!',te:'Hello, Me!',m:'Frère Jacques',u:'El Cuerpo',bpm:108,e:'🙋',L:[
  ['This is my head','Esta es mi cabeza',FJ1],['This is my nose','Esta es mi nariz',FJ1],['Two big eyes','Dos ojos grandes',FJ2],['Two big ears','Dos orejas grandes',FJ2],
  ['One small mouth and two hands','Una boca chiquita y dos manos',FJ3],['Ten fin-gers on my hands','Diez dedos en mis manos',FJ3],['Hel-lo, me!','¡Hola, yo!',FJ4],['Hel-lo, me!','¡Hola, yo!',FJ4]]},
 {id:'hello',t:'¿Cómo estás?',te:'How Are You?',m:'Mary Had a Little Lamb',u:'Saludos',bpm:112,e:'👋',L:[
  ['Hel-lo, hel-lo, how are you?','Hola, hola, ¿cómo estás?',MH1],['How are you?','¿Cómo estás?',MH2],['How are you?','¿Cómo estás?',MH3],
  ['Hel-lo, hel-lo, how are you?','Hola, hola, ¿cómo estás?',MH1],['I am hap-py, thank you!','¡Estoy feliz, gracias!',MH4]]}
];
/* sílabas → palabras: [[palabra, primera sílaba, cantidad]] */
function words(s){ var out=[], k=0; s.split(' ').forEach(function(w){ var n=w.split('-').length; out.push([w.replace(/-/g,''),k,n]); k+=n; }); return out; }
function plain(s){ return s.replace(/-/g,''); }
function unitIdx(name){ for(var i=0;i<UNITS.length;i++)if(UNITS[i].n===name)return i; return -1; }
function songOpen_(sg){ var i=unitIdx(sg.u); if(sg===SONGS[0])return true; if(i<0)return true; return UNITS[i].w.some(function(w){ return seen(w.en); }); }
window.songForUnit=function(ui){ var u=UNITS[ui]; if(!u)return null; for(var i=0;i<SONGS.length;i++)if(SONGS[i].u===u.n)return SONGS[i]; return null; };
function sst(){ if(!S.canta||typeof S.canta!=="object")S.canta={done:{}}; if(!S.canta.done)S.canta.done={}; return S.canta; }

var G=null; /* canción abierta: {sg, step, tm:[], osc:[], after} */
function stopAll(){ if(!G)return; G.tm.forEach(clearTimeout); G.tm=[]; G.osc.forEach(function(o){ try{ o.stop(); }catch(e){} }); G.osc=[]; try{ speechSynthesis.cancel(); }catch(e){} try{ micStop(); }catch(e){}
 [].forEach.call(document.querySelectorAll('.sg-l.on,.sg-w.on'),function(x){ x.classList.remove('on'); }); var p=document.getElementById('sgPet'); if(p)p.classList.remove('dance'); }
function later(f,ms){ var t=setTimeout(f,ms); G.tm.push(t); return t; }
function playNote(f,t0,d,v){ if(window.muted)return; var c=window.AC&&AC(); if(!c)return; try{ if(c.state==='suspended')c.resume(); }catch(e){}
 var o=c.createOscillator(), g=c.createGain(), o2=c.createOscillator(), g2=c.createGain(), T0=c.currentTime+t0;
 o.type='triangle'; o.frequency.value=f; o2.type='sine'; o2.frequency.value=f*2; g2.gain.value=.25;
 o.connect(g); o2.connect(g2); g2.connect(g); g.connect(c.destination);
 g.gain.setValueAtTime(.0001,T0); g.gain.exponentialRampToValueAtTime(v||.16,T0+.03); g.gain.exponentialRampToValueAtTime(.0001,T0+Math.max(.15,d*.95));
 o.start(T0); o2.start(T0); o.stop(T0+d+.05); o2.stop(T0+d+.05); G.osc.push(o,o2); }
/* toca un verso con karaoke; devuelve cuánto dura (ms) */
function playLine(i,t0ms){ var sg=G.sg, ln=sg.L[i], beat=60/sg.bpm, W=words(ln[0]), syl=[], t=0;
 ln[2].forEach(function(nt){ syl.push(t); t+=nt[1]*beat; });
 later(function(){ var el=document.querySelector('.sg-l[data-i="'+i+'"]'); [].forEach.call(document.querySelectorAll('.sg-l.on'),function(x){ x.classList.remove('on'); }); if(el){ el.classList.add('on'); try{ el.scrollIntoView({block:'nearest',behavior:'smooth'}); }catch(e){} } },t0ms);
 ln[2].forEach(function(nt,k){ playNote(NOTE[nt[0]]||440,(t0ms/1000)+syl[k],nt[1]*beat,.15); });
 W.forEach(function(w,wi){ later(function(){ var l=document.querySelector('.sg-l[data-i="'+i+'"]'); if(!l)return; [].forEach.call(l.querySelectorAll('.sg-w'),function(x,j){ x.classList.toggle('on',j===wi); x.classList.toggle('dn',j<wi); }); },t0ms+syl[w[1]]*1000); });
 later(function(){ var l=document.querySelector('.sg-l[data-i="'+i+'"]'); if(l)[].forEach.call(l.querySelectorAll('.sg-w'),function(x){ x.classList.remove('on'); x.classList.add('dn'); }); },t0ms+t*1000);
 return t*1000; }
function petDance(on){ var p=document.getElementById('sgPet'); if(!p)return; p.style.animationDuration=(60/G.sg.bpm)+'s'; p.classList.toggle('dance',!!on); }

function render(){ var sg=G.sg, ov=document.getElementById('sgOv'); if(!ov)return; var nm='';
 try{ nm=(S.home&&S.home.nick&&S.home.nick[buddyId()])||(friendById(buddyId())||{}).n||''; }catch(e){}
 var steps=[['hear','👂','Escuchá'],['rep','🗣️','Repetí'],['sing','🎤','¡Cantá!']];
 ov.innerHTML='<div class="sg-top"><button class="sg-x" id="sgX">✕</button><div class="sg-tt">'+sg.e+' '+esc(sg.t)+'<small>'+esc(sg.te)+' · melodía de "'+esc(sg.m)+'"</small></div></div>'
  +'<div class="sg-steps">'+steps.map(function(s,i){ return '<button class="'+(G.step===s[0]?'on':'')+'" data-s="'+s[0]+'"><b>'+(i+1)+'</b>'+s[1]+' '+s[2]+'</button>'; }).join('')+'</div>'
  +'<div class="sg-stage"><img id="sgPet" class="sg-pet" src="'+(function(){ try{ return buddyImg('happy'); }catch(e){ return 'img/guide/fox_cheer.webp'; } })()+'" alt=""><div class="sg-notes">🎵</div></div>'
  +'<div class="sg-lyr" id="sgLyr">'+sg.L.map(function(l,i){ return '<div class="sg-l" data-i="'+i+'"><div class="sg-en">'+words(l[0]).map(function(w){ return '<span class="sg-w">'+esc(w[0])+'</span>'; }).join(' ')+'</div><div class="sg-es">'+esc(l[1])+'</div></div>'; }).join('')+'</div>'
  +'<div class="sg-act" id="sgAct"></div>';
 document.getElementById('sgX').onclick=close;
 [].forEach.call(ov.querySelectorAll('.sg-steps button'),function(b){ b.onclick=function(){ try{ sTap(); }catch(e){} stopAll(); G.step=b.dataset.s; render(); }; });
 [].forEach.call(ov.querySelectorAll('.sg-l'),function(l){ l.onclick=function(){ if(G.busy)return; try{ say(plain(sg.L[+l.dataset.i][0]),0.8); }catch(e){} }; });
 var A=document.getElementById('sgAct');
 if(G.step==='hear'){ A.innerHTML='<p class="sg-tip">Escuchá cada verso: primero hablado, después con la música.</p><button class="btn teal" id="sgGo">▶ Escuchar la canción</button>';
  document.getElementById('sgGo').onclick=function(){ stopAll(); G.busy=1; this.disabled=true; hearLine(0); }; }
 else if(G.step==='rep'){ G.ri=G.ri||0; repLine(); }
 else { A.innerHTML='<p class="sg-tip">¡Ahora cantá vos con la música! Seguí las palabras que se iluminan.</p><button class="btn sun" id="sgGo">🎤 ¡Cantar!</button>';
  document.getElementById('sgGo').onclick=function(){ stopAll(); this.disabled=true; singAll(); }; } }
function hearLine(i){ var sg=G.sg; if(!G||i>=sg.L.length){ G.busy=0; petDance(false); var A=document.getElementById('sgAct'); if(A)A.innerHTML='<p class="sg-tip">👏 ¡Muy bien! Ahora repetí cada verso.</p><button class="btn teal" id="sgNx">🗣️ Repetir →</button>'; var b=document.getElementById('sgNx'); if(b)b.onclick=function(){ G.step='rep'; G.ri=0; render(); }; return; }
 var el=document.querySelector('.sg-l[data-i="'+i+'"]'); [].forEach.call(document.querySelectorAll('.sg-l.on'),function(x){ x.classList.remove('on'); }); if(el){ el.classList.add('on'); try{ el.scrollIntoView({block:'nearest',behavior:'smooth'}); }catch(e){} }
 var done=false, go=function(){ if(done||!G)return; done=true; petDance(true); var d=playLine(i,250); later(function(){ petDance(false); hearLine(i+1); },d+700); };
 try{ say(plain(sg.L[i][0]),0.8,go); }catch(e){} later(go,1200+plain(sg.L[i][0]).split(' ').length*650); }
function repLine(){ var sg=G.sg, i=G.ri, A=document.getElementById('sgAct'); if(!A)return;
 if(i>=sg.L.length){ A.innerHTML='<p class="sg-tip">🌟 ¡Repetiste toda la canción! Ahora, a cantar.</p><button class="btn sun" id="sgNx">🎤 ¡Cantar! →</button>'; document.getElementById('sgNx').onclick=function(){ G.step='sing'; render(); }; return; }
 [].forEach.call(document.querySelectorAll('.sg-l'),function(x){ x.classList.toggle('on',+x.dataset.i===i); }); var el=document.querySelector('.sg-l[data-i="'+i+'"]'); try{ el.scrollIntoView({block:'nearest',behavior:'smooth'}); }catch(e){}
 var txt=plain(sg.L[i][0]);
 A.innerHTML='<p class="sg-tip">Verso '+(i+1)+' de '+sg.L.length+': escuchalo y decilo vos 🗣️</p><div id="sgMic"></div><div class="sg-row"><button class="btn ghost" id="sgAg">🔊 Otra vez</button><button class="btn teal" id="sgOk">Ya lo dije ✓</button></div>';
 var nx=function(){ try{ micStop(); }catch(e){} try{ sGood(); }catch(e){} G.ri++; repLine(); };
 document.getElementById('sgAg').onclick=function(){ try{ say(txt,0.75); }catch(e){} };
 document.getElementById('sgOk').onclick=nx;
 if(window.SR&&window.micWidgetHTML){ var m=document.getElementById('sgMic'); m.innerHTML=micWidgetHTML('micSg'); var mb=m.querySelector('.mic-b'); if(mb)mb.onclick=function(){ micListen('micSg',txt,function(){ try{ burst(30); }catch(e){} setTimeout(nx,500); },function(){}); }; }
 try{ say(txt,0.8); }catch(e){} }
function singAll(){ var sg=G.sg, t=400; G.busy=1; petDance(true); [].forEach.call(document.querySelectorAll('.sg-w'),function(x){ x.classList.remove('dn','on'); });
 /* compás de entrada: 2 golpes suaves */
 playNote(NOTE.C5,0,.12,.08); playNote(NOTE.C5,60/sg.bpm,.12,.08); t=Math.round(2*60/sg.bpm*1000);
 sg.L.forEach(function(l,i){ var d=playLine(i,t); t+=d+Math.round(60/sg.bpm*500); });
 later(function(){ petDance(false); G.busy=0; finish(); },t+400); }
function finish(){ var sg=G.sg, s=sst(), first=!s.done[sg.id], today=s.d!==td(), g=0, nm='';
 if(first){ s.done[sg.id]=1; g=20; S.gems=(S.gems||0)+g; }
 if(today){ s.d=td(); try{ var h=hData(), p=h.pets[buddyId()]; if(p&&p.nd){ p.nd.love=Math.min(100,(p.nd.love||0)+15); p.nd.fun=Math.min(100,(p.nd.fun||0)+15); } }catch(e){} }
 s.n=(s.n||0)+1; sv();
 try{ nm=(S.home&&S.home.nick&&S.home.nick[buddyId()])||(friendById(buddyId())||{}).n||'Tu mascota'; }catch(e){ nm='Tu mascota'; }
 var A=document.getElementById('sgAct'); if(!A)return;
 A.innerHTML='<div class="sg-fin"><h3>🎉 ¡Cantaste toda la canción!</h3>'+(today?'<p>'+esc(nm)+' bailó feliz: ❤️ +15 · 🎈 +15</p>':'')+(g?'<div class="rewpill">🎵 ¡Canción nueva! 💎 +'+g+'</div>':'')
  +'<div class="sg-row"><button class="btn ghost" id="sgAgain">🔁 Otra vez</button><button class="btn teal" id="sgEnd">Listo ✓</button></div></div>';
 document.getElementById('sgAgain').onclick=function(){ stopAll(); singAll(); A.innerHTML='<p class="sg-tip">🎤 ¡A cantar!</p>'; };
 document.getElementById('sgEnd').onclick=close;
 try{ sWin(); burst(120); }catch(e){} }
function close(){ stopAll(); var o=document.getElementById('sgOv'); if(o)o.remove(); var aft=G&&G.after; G=null;
 if(aft){ try{ aft(); }catch(e){} return; }
 try{ var on=document.querySelector('.screen.on'); if(on&&on.id==='s-home'&&window.renderHome)renderHome(); }catch(e){} }
window.songOpen=function(id,after){ var sg=SONGS.filter(function(x){ return x.id===id; })[0]||SONGS[0]; try{ sTap(); unlockSpeech(); }catch(e){}
 if(G)close(); G={sg:sg,step:'hear',tm:[],osc:[],after:after||null,ri:0}; var ov=document.createElement('div'); ov.id='sgOv'; ov.className='sg'; document.body.appendChild(ov); render(); };
window.songMenu=function(){ try{ sTap(); }catch(e){} var s=sst(), ov=document.createElement('div'); ov.className='lq-ov';
 ov.innerHTML='<div class="lq-card tl-menu"><img src="'+(function(){ try{ return buddyImg('happy'); }catch(e){ return ''; } })()+'" alt=""><h2>🎵 Canciones</h2><p class="lq-sub">Escuchá, repetí y cantá en inglés</p>'
  +SONGS.map(function(sg){ var op=songOpen_(sg), ok=s.done[sg.id]; return '<button class="tl-it'+(op?'':' lock')+'" data-id="'+sg.id+'"><b>'+(op?sg.e:'🔒')+'</b><span><strong>'+esc(sg.t)+(ok?' ✅':'')+'</strong><small>'+(op?esc(sg.te)+' · '+esc(sg.m):'Se abre cuando llegues a "'+esc(sg.u)+'"')+'</small></span></button>'; }).join('')
  +'<button class="btn ghost" id="sgMx">Volver</button></div>';
 document.body.appendChild(ov); ov.querySelector('#sgMx').onclick=function(){ ov.remove(); };
 [].forEach.call(ov.querySelectorAll('.tl-it'),function(b){ b.onclick=function(){ if(b.classList.contains('lock')){ try{ sBad(); toast('🔒 Esta canción se abre cuando llegues a ese tema del camino'); }catch(e){} return; } ov.remove(); songOpen(b.dataset.id); }; }); };

/* =========================================================== 3 · cuentos con las palabras del mundo */
var THING=/^(Animales|Comida|Mi Casa|Ropa|Escuela|Transporte|Naturaleza|El Zoológico|Frutas y Verduras|Juguetes|Bichitos|La Granja|El Mar|En la Cocina|Desayuno|Más Ropa|Muebles y Casa|Comidas|Verduras|Más Frutas|Juguetes de Música|Tecnología|Animales Salvajes|Fantasía|Vehículos|El Espacio|Postres|La Fiesta|Herramientas|Animales que Vuelan|Mascotas|En el Súper|Comidas del Mundo|Más Música|Juegos de Mesa y Más|Más Animales|Más Transporte|En la Playa|Bebés Animales|Cosas de Arte|Tecnología 2|De Viaje|Salud|Oficina y Escritorio)$/;
var MASS={bread:1,butter:1,honey:1,juice:1,milk:1,water:1,rice:1,cheese:1,meat:1,soup:1,chocolate:1,candy:1,money:1,coffee:1,lemonade:1,'hot chocolate':1,glue:1,music:1,cereal:1,jam:1,popcorn:1,pasta:1,salad:1,'ice cream':1,yogurt:1,toast:1,medicine:1,tea:1,sugar:1,salt:1};
function art(w){ return MASS[w]?'some '+w:(/^[aeiou]/i.test(w)?'an ':'a ')+w; }
function okWord(w){ return w&&w.e&&!w.np&&/^[A-Za-z][A-Za-z -]{1,18}$/.test(w.en)&&w.en.split(' ').length<=2&&!(/s$/i.test(w.en)&&!/(bus|dress|glass|octopus|cactus|walrus|hippopotamus|platypus)$/i.test(w.en)); }
function storyWords(ui){ var u=UNITS[ui], got=[];
 if(u&&THING.test(u.n))got=shuf(u.w.filter(okWord));
 if(got.length<4){ var more=[]; UNITS.forEach(function(U){ if(!THING.test(U.n))return; U.w.forEach(function(w){ if(okWord(w)&&seen(w.en)&&got.indexOf(w)<0)more.push(w); }); }); got=got.concat(shuf(more)); }
 if(got.length<4){ var base=UNITS[0].w.filter(okWord); got=got.concat(shuf(base).filter(function(w){ return got.indexOf(w)<0; })); }
 return got.slice(0,4); }
function lastThingUnit(){ var best=-1; UNITS.forEach(function(U,i){ if(THING.test(U.n)&&U.w.some(function(w){ return seen(w.en); }))best=i; }); return best<0?0:best; }
window.storyForUnit=function(ui){ var u=UNITS[ui]; return !!(u&&THING.test(u.n)&&u.w.filter(okWord).length>=3); };
function cap(s){ return s.charAt(0).toUpperCase()+s.slice(1); }
function buildTale(ui){ var W=storyWords(ui), n=W.map(function(w){ return w.en.toLowerCase(); }), es=W.map(function(w){ return w.es; }), e=W.map(function(w){ return w.e; });
 var C1=[['fox',2,'happy',26,94,36,0],['kitty',2,'open',72,94,34,1]], C2=[['fox',2,'open',26,94,36,0],['kitty',2,'happy',72,94,34,1]];
 function find(k,who){ return {en:'Look! '+cap(art(n[k]))+'! "I like the '+n[k]+'!" says '+who+'. '+who+' puts the '+n[k]+' in the bag.',
   es:'¡Mirá! '+cap(es[k])+'. —¡Me gusta! —dice '+who+'. ¡Y a la bolsa!',sc:{bg:'meadow',c:k%2?C2:C1,p:[[e[k],50,36,15,'pop'],['🎒',50,70,7,'float']]}}; }
 function home(k,end){ return {en:'At home, '+'{A} opens the bag. One: the '+n[0]+'. Two: the '+n[1]+'. Three: the '+n[k]+'! "Thank you, {B}!" Good night!',
   es:'En casa, {A} abre la bolsa. Uno: '+es[0]+'. Dos: '+es[1]+'. Tres: '+es[k]+'. —¡Gracias, {B}! ¡Buenas noches!',
   sc:{bg:'toys',night:1,c:[['fox',2,'closed',30,94,38,0],['kitty',2,'closed',70,94,36,1]],p:[[e[0],30,30,8,'float'],[e[1],50,24,8,'float'],[e[k],70,30,8,'float']]},last:1,end:end}; }
 var p={start:{en:'{A} and {B} go for a walk. {A} has a big bag. "Let\'s find fun things!"',es:'{A} y {B} salen a pasear. {A} tiene una bolsa grande. —¡Busquemos cosas divertidas!',sc:{bg:'meadow',c:C1,p:[['🎒',50,34,10,'float']]},next:'p1'},
  p1:find(0,'{A}'),p2:find(1,'{B}'),
  q:{en:'"What is next?" asks {B}. "Let\'s look for more!"',es:'—¿Y ahora? —pregunta {B}—. ¡Busquemos más!',sc:{bg:'meadow',c:C2,p:[['❓',50,34,9,'pop']]},
   ch:[['Find '+art(n[2]),'Buscar: '+es[2],'pa'],['Find '+art(n[3]),'Buscar: '+es[3],'pb']]},
  pa:find(2,'{A}'),pb:find(3,'{B}'),ha:home(2,'A'),hb:home(3,'B')};
 p.p1.next='p2'; p.p2.next='q'; p.pa.next='ha'; p.pb.next='hb';
 var gl={look:'mirá',like:'me gusta',says:'dice',puts:'pone',bag:'bolsa',walk:'paseo',go:'van',for:'por / para',has:'tiene',big:'grande',"let's":'vamos a',find:'encontrar / buscar',fun:'divertidas',things:'cosas',
  what:'qué',is:'es',next:'lo que sigue',asks:'pregunta',more:'más',at:'en',home:'casa',opens:'abre',one:'uno',two:'dos',three:'tres',thank:'gracias',you:'vos',good:'buenas',night:'noche',
  i:'yo',the:'el / la',a:'un / una',an:'un / una',some:'un poco de',and:'y',in:'en',it:'eso'};
 W.forEach(function(w){ w.en.toLowerCase().split(' ').forEach(function(x){ gl[x]=w.es; }); });
 var u=UNITS[ui]||{}; return {id:'bag'+ui,t:'La bolsa de sorpresas · '+(u.n||''),te:'The Surprise Bag',ends:{A:'Con '+es[2],B:'Con '+es[3]},first:'start',pages:p,gloss:gl}; }
window.bagTaleOpen=function(ui,after){ if(!window.taleOpenObj)return; if(ui==null)ui=lastThingUnit(); taleOpenObj(buildTale(ui),after); };
window.taleMenuHook=function(ov){ var c=ov.querySelector('.lq-card'), bk=ov.querySelector('#tlMx'); if(!c||!bk)return; var ui=lastThingUnit(), u=UNITS[ui]||{};
 var b=document.createElement('button'); b.className='tl-it'; b.innerHTML='<b>🎒</b><span><strong>La bolsa de sorpresas</strong><small>Con las palabras de "'+esc(u.n||'')+'" · elegís el final</small></span>';
 b.onclick=function(){ ov.remove(); bagTaleOpen(ui); }; c.insertBefore(b,bk); };

/* =========================================================== 4 · elegir qué hacer al terminar una parada */
var _fl=window.finishLesson; if(_fl)window.finishLesson=function(){ var ui=window.L&&L.ui, r=_fl.apply(this,arguments);
 try{ var rs=document.getElementById('s-reward'); if(rs)rs.classList.remove('pq-on'); var b=document.getElementById('rewBody'), go=b&&b.querySelector('button.btn.teal'); if(!go||ui==null)return r;
  var sg=songForUnit(ui), st=storyForUnit(ui); if(!sg&&!st)return r;
  var d=document.createElement('div'); d.className='pq-ch'; d.innerHTML='<div class="pq-h">✨ ¿Y ahora? <small>Elegí vos</small></div><div class="pq-b">'
   +(sg?'<button class="pq-it" data-k="s"><b>🎵</b>Cantar<small>'+esc(sg.t)+'</small></button>':'')
   +(st?'<button class="pq-it" data-k="t"><b>🎒</b>Un cuento<small>con estas palabras</small></button>':'')+'</div>';
  go.parentNode.insertBefore(d,go); if(rs)rs.classList.add('pq-on'); /* sin el zorrito encima de los botones */
  [].forEach.call(d.querySelectorAll('.pq-it'),function(x){ x.onclick=function(){ var aft=function(){ try{ afterReward(); }catch(e){} };
   if(x.dataset.k==='s')songOpen(sg.id,aft); else bagTaleOpen(ui,aft); }; });
 }catch(e){}
 return r; };

/* botón en la Casa, debajo del de los cuentos */
var _rh=window.renderHome; if(_rh)window.renderHome=function(){ var r=_rh.apply(this,arguments);
 try{ var t=document.getElementById('tlHome')||document.querySelector('.hm-chat2'); if(t&&!document.getElementById('sgHome')){ var nm=(S.home&&S.home.nick&&S.home.nick[buddyId()])||(friendById(buddyId())||{}).n||'';
   var b=document.createElement('button'); b.id='sgHome'; b.className='hm-chat2 tl-home sg-home'; b.innerHTML='<i>🎵</i>Cantarle una canción a '+esc(nm); b.onclick=function(){ songMenu(); }; t.parentNode.insertBefore(b,t.nextSibling); } }catch(e){}
 return r; };

var css='.lhp{display:none!important;}'
 +'.fb-rq{margin-top:6px;font-size:14px;font-weight:900;color:#B7791F;}'
 +'.sg{position:fixed;inset:0;z-index:8600;display:flex;flex-direction:column;background:linear-gradient(180deg,#6C4BD6 0%,#8E6CF0 40%,#FFE7F3 100%);font-family:"EQ Nunito",system-ui,sans-serif;color:#2A2350;}'
 +'.sg-top{display:flex;align-items:center;gap:10px;padding:12px 14px 6px;}'
 +'.sg-x{width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.9);font-size:20px;font-weight:900;color:#5B44B0;flex:none;}'
 +'.sg-tt{flex:1;color:#fff;font-family:"EQ Baloo",sans-serif;font-weight:800;font-size:20px;line-height:1.1;}.sg-tt small{display:block;font-family:"EQ Nunito";font-size:12px;opacity:.85;font-weight:800;}'
 +'.sg-steps{display:flex;gap:6px;padding:4px 12px;}.sg-steps button{flex:1;border:0;border-radius:14px;padding:8px 4px;background:rgba(255,255,255,.25);color:#fff;font-weight:900;font-size:13px;font-family:inherit;}'
 +'.sg-steps button b{display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;background:rgba(255,255,255,.35);font-size:11px;margin-right:3px;}'
 +'.sg-steps button.on{background:#fff;color:#5B44B0;box-shadow:0 3px 0 rgba(0,0,0,.15);}'
 +'.sg-stage{position:relative;height:24vh;min-height:130px;display:flex;justify-content:center;align-items:flex-end;}'
 +'.sg-pet{height:92%;width:auto;filter:drop-shadow(0 10px 12px rgba(40,20,90,.3));transform-origin:50% 100%;}'
 +'.sg-pet.dance{animation:sgDance .55s ease-in-out infinite alternate;}'
 +'@keyframes sgDance{0%{transform:rotate(-6deg) translateY(0)}100%{transform:rotate(6deg) translateY(-8px)}}'
 +'.sg-notes{position:absolute;right:22%;top:8%;font-size:30px;animation:sgN 2s ease-in-out infinite;}@keyframes sgN{50%{transform:translateY(-10px) rotate(10deg)}}'
 +'.sg-lyr{flex:1;overflow:auto;margin:8px 12px 0;background:rgba(255,255,255,.92);border-radius:22px;padding:10px 12px;}'
 +'.sg-l{padding:8px 10px;border-radius:14px;margin-bottom:4px;transition:background .2s;}.sg-l.on{background:#FFF1C9;}'
 +'.sg-en{font-family:"EQ Baloo",sans-serif;font-weight:800;font-size:22px;line-height:1.2;}.sg-es{font-size:13px;font-weight:700;color:#7C6AA8;}'
 +'.sg-w{transition:color .1s,transform .1s;display:inline-block;}.sg-w.on{color:#E8457A;transform:scale(1.15);}.sg-w.dn{color:#8E6CF0;}'
 +'.sg-act{padding:10px 14px 18px;text-align:center;}.sg-act .btn{min-width:60%;}.sg-tip{margin:0 0 8px;font-weight:800;color:#4B3B8F;font-size:15px;}'
 +'.sg-row{display:flex;gap:8px;justify-content:center;margin-top:8px;}.sg-row .btn{min-width:0;flex:1;}'
 +'.sg-fin h3{font-family:"EQ Baloo";font-size:24px;margin:0 0 4px;}.sg-fin p{margin:0 0 6px;font-weight:800;}'
 +'.pq-ch{margin:6px 0 12px;background:#F4F1FF;border-radius:18px;padding:10px;}.pq-h{font-weight:900;color:#5B44B0;margin-bottom:8px;}.pq-h small{font-weight:800;color:#8C7BB8;}'
 +'.pq-b{display:flex;gap:8px;}.pq-it{flex:1;display:grid;grid-template-columns:auto 1fr;column-gap:6px;align-items:center;text-align:left;border:0;background:#fff;border-radius:14px;padding:8px;font-family:inherit;font-weight:900;font-size:15px;color:#2A2350;box-shadow:0 3px 0 #DCD3FF;}'
 +'.pq-it b{grid-row:1/3;font-size:24px;}.pq-it small{font-size:11px;color:#7C6AA8;font-weight:800;line-height:1.15;}'
 +'#s-reward.pq-on .rew-buddy{display:none!important;}.pq-ch{margin:4px 0 10px;padding:8px;}.pq-h{margin-bottom:6px;}'
 +'.sg-w{margin:0 1px;}'
 +'.tl-it.lock{opacity:.55;}';
var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
window.__songs=SONGS;
})();
