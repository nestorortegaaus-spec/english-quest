/* 💎 CRISTALES DEL CAOS — juego de puzles original (prompt maestro + bocetos del dueño 1/12). No es copia de ningún juego.
   IDENTIDAD: ① GRAVEDAD DINÁMICA (4 botones: cambia hacia dónde caen los cristales y corre cada fila/columna un lugar)
              ② PORTALES CONECTADOS (lo que entra por un portal sale por su pareja) ③ CAOS TOTAL (medidor que se carga y
              dispara una secuencia: explosión, portales, gravedad automática y cristales que evolucionan).
   ESTRUCTURA: inicio → mapa de 7 mundos → 10 niveles por mundo (el 10 es el GUARDIÁN) → tablero 8×8.
   - Cambiar 2 cristales vecinos (deslizar). Solo vale si arma 3+ iguales; si no, vuelven.
   - 4 en línea = cristal de LÍNEA (rompe su fila o su columna) · L o T = BOMBA 3×3 · 5 = PRISMA (rompe un color).
     Especiales combinados entre sí = efectos mayores.
   - Obstáculos con resistencia: hielo, caja mágica, cadenas doradas y roca (se ven dañados).
   - Objetivos: A juntar color · B portal · C destruir obstáculos · D crear especiales · F cargar el caos · jefe.
   - 4 poderes (tocar el poder y después el cristal): rayo (fila o columna), bomba 3×3, arcoíris (un color), doble estrella (fila+columna).
   - Si no hay jugadas, el tablero se mezcla solo. Estrellas 1–3, monedas DEL JUEGO (no son gemas de la app), récord y progreso guardado (S.cc).
   - Inglés: cada objetivo se dice y se muestra en inglés (colores y números).
   - Cada 🔮 = 3 partidas. No da gemas de la app (regla: los arcade no dan gemas). */
(function(){
var N=8, R=8, UID=0;
var COL=[['red','rojo','#FF4B5C','#B8202F'],['blue','azul','#3FA9F5','#1458B8'],['green','verde','#3FCF6B','#178A3C'],['yellow','amarillo','#FFD23F','#C98A06'],['purple','violeta','#B26BFF','#6430C8']];
var NUM=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty','twenty-one','twenty-two','twenty-three','twenty-four','twenty-five','twenty-six','twenty-seven','twenty-eight','twenty-nine','thirty','thirty-one','thirty-two','thirty-three','thirty-four','thirty-five'];
var WORLDS=[['Reino de los Cristales','img/lp/bg/a1.webp','#B26BFF'],['Bosque Encantado','img/lp/bg/w2a.webp','#3FCF6B'],['Valle de las Cascadas','img/lp/bg/w3a.webp','#3FA9F5'],['Montañas Congeladas','img/lp/bg/w4a.webp','#9AD8FF'],
 ['Reino de las Sombras','img/lp/bg/b6.webp','#7A5AB0'],['Templo de los Portales','img/lp/bg/w2b.webp','#FF9BF5'],['Dimensión del Caos','img/lp/bg/w5a.webp','#FF6FE0']];
var A='img/cc/'; /* arte ChatGPT del dueño (1/12) */
var IMS={}; function img(src){ if(!IMS[src]){ var i=new Image(); i.src=src; IMS[src]=i; } return IMS[src]; } function ok(i){ return i&&i.complete&&i.naturalWidth; }
function st(){ if(!S.cc)S.cc={lv:1,best:0}; var G=S.cc; if(!G.st)G.st={}; if(!G.coins)G.coins=0; if(!G.max)G.max=G.lv||1; return G; }
function snd(f,d,ty,v,w){ try{ tone(f,d,ty,v,w); }catch(e){} }
function sayW(t,rt){ try{ say(t,rt||0.9); }catch(e){} }
var RUN=0;
/* ---------- definición de niveles (tutorial al principio; cada mundo suma dificultad) ---------- */
function levelDef(n){ var w=Math.floor((n-1)/10), k=(n-1)%10+1, tgt=(n*2+1)%5, D={n:n,w:w,k:k,tgt:tgt,obs:{},pairs:[],moves:20};
 var T='BOSS'; D.type=T; D.mini=(k!==10); D.big=(k===10); /* dueño 2/12: "cambiar Cristales del Caos por el juego de duelo": TODOS los niveles son duelos por turnos */
 if(T==='A'){ D.need=Math.min(30,10+w*3+k); D.moves=18+Math.floor(w/2); }
 if(T==='B'){ D.need=Math.min(12,3+w+Math.floor(k/3)); D.moves=18+Math.floor(w/2); }
 if(T==='D'){ D.need=Math.min(6,2+Math.floor(w/2)); D.moves=20; }
 if(T==='F'){ D.need=w>=3?2:1; D.moves=22+w; }
 if(T==='BOSS'){ D.need=D.big?55+w*15:(k===5?32+w*10:Math.min(40,16+w*6+k*2)); D.moves=(D.mini?20:25)+w; }
 /* obstáculos: se enseñan de a uno (cadenas → hielo → cajas → rocas) */
 var lvO=w*10+k; if(k===4||lvO>=14)D.obs.chain=Math.min(8,2+w+(k===4?2:0)); if(k===6||lvO>=16)D.obs.ice=Math.min(10,3+w+(k===6?2:0)); if(k===8||lvO>=18)D.obs.box=Math.min(8,2+w+(k===8?2:0)); if(w>=2)D.obs.rock=Math.min(4,w-1);
 if(n===4){ D.obs={chain:5}; } if(n===6){ D.obs={ice:6}; } if(n===8){ D.obs={box:5}; }
 if(T==='C'){ D.moves=20+w; }
 /* portales: el nivel 2 enseña el portal; desde el 7 hay parejas conectadas que teletransportan */
 if(T==='B'||k>=7||w>=1){ D.pairs.push({a:{r:1,c:0,s:'l'},b:{r:R-2,c:N-1,s:'r'}}); if(w>=2&&k%2)D.pairs.push({a:{r:0,c:N-3,s:'u'},b:{r:R-1,c:2,s:'d'}}); }
 if(n===1||n===3||n===5)D.pairs=[];
 /* 🎲 dueño 2/12 "siempre es igual": cada nivel con FORMA de tablero distinta y una MECÁNICA especial */
 var SH=['none','heart','cross','diamond','holes','islands','corners','bars','diamond','heart','cross','holes'];
 D.shape=(n<=3||D.big)?'none':SH[(n*5+w)%SH.length];
 var MECH=['stars','gift','bomb','conveyor','spread','timer'];
 D.mech=null; if(n>=6&&T!=='BOSS'){ if(w===0){ D.mech={6:'stars',7:'gift',8:'bomb',9:'conveyor'}[k]||null; } else D.mech=MECH[(n*7)%MECH.length]; }
 if(D.mech==='timer'&&(T==='B'||T==='F'))D.mech='stars'; if(D.mech==='spread'&&T==='C')D.mech='gift';
 var cand=[GOLEM].concat(BOSSES.slice(0,Math.max(1,w))); D.boss=(k===5&&w===0)?GOLEM:(k===5||k===10)?BOSSES[w%BOSSES.length]:cand[(k+w)%cand.length]; /* niveles comunes: rivales que van rotando; 5 y 10: el jefe del mundo */
 return D; }
/* 🗿 JEFES (uno por mundo, cada uno con sus ataques): mini-jefe en el nivel 5 y jefe grande en el 10 */
/* 🗿 JEFES con arte propio (hojas ChatGPT del dueño 2/12): uno por mundo. Mini jefe (nivel 5) y jefe grande (nivel 10). Poses: 0 normal · 1 ataca · 2 golpeado · 3 vencido */
var BOSSES=[{n:'Nube Traviesa',a:'cloud',atk:['shuffle','chain'],hi:'Zap zap! I am the storm!'},{n:'Bruja del Musgo',a:'witch',atk:['spread','chain'],hi:'My vines will catch you!'},
 {n:'Rey Pulpo de Coral',a:'octo',atk:['fog','shuffle','chain'],hi:'Bubble bubble, you are in trouble!'},{n:'Dragón de Hielo',a:'dragon',atk:['freeze','rock'],hi:'I will freeze you!'},
 {n:'Gato de las Sombras',a:'cat',atk:['fog','steal','chain'],hi:'Meow! You cannot see me!'},{n:'Mago del Portal',a:'wizard',atk:['shuffle','rock','freeze'],hi:'My magic is stronger!'},
 {n:'Rey del Caos',a:'king',atk:['freeze','steal','fog','spread'],hi:'I am the King of Chaos!'}];
var GOLEM={n:'Gólem del Caos',a:null,atk:['chain','rock'],hi:'You cannot beat me!'};
function bossSrc(BO,pose){ var k={idle:0,atk:1,hit:2,ko:3}[pose]||0; return BO.a?A+'boss/'+BO.a+k+'.webp':A+'boss'+[0,2,1,3][k]+'.webp'; }
var ATK={chain:['🔗 ¡Te encadeno cristales!','I chain you!'],rock:['🪨 ¡Te tiro rocas!','Rocks!'],freeze:['❄️ ¡Te congelo!','Freeze!'],spread:['🟣 ¡Esparzo caos!','Chaos!'],
 shuffle:['🌪️ ¡Te mezclo todo!','Shuffle!'],fog:['🌫️ ¡Niebla! No vas a ver nada','Fog!'],steal:['💚 ¡Me curo!','Ha ha! I feel better!']};
var MECHI={stars:['🌠','Lluvia de estrellas','Cada 4 jugadas caen cristales especiales del cielo'],gift:['🎁','Cajas sorpresa','Rompé las cajas: cada una te regala un poder'],
 bomb:['💣','Cristales bomba','Rompelos antes de que su número llegue a 0 o te sacan 2 movimientos'],conveyor:['➡️','Cinta mágica','Después de cada jugada, la fila de la cinta se corre a la derecha'],
 spread:['🟣','Caos que crece','La baba violeta se esparce si no la rompés'],timer:['⏱️','¡Contra reloj!','Sin límite de movimientos: tenés 75 segundos']};
function shapeVoid(sh,r,c){ var R1=R-1, C1=N-1;
 if(sh==='heart')return (r===0&&(c===0||c===3||c===4||c===C1))||(r===R1-1&&(c<=0||c>=C1))||(r===R1&&(c<=1||c>=C1-1));
 if(sh==='cross')return (r<2||r>R1-2)&&(c<2||c>C1-2);
 if(sh==='diamond')return Math.abs(r-3.5)+Math.abs(c-3.5)>5.2;
 if(sh==='holes')return (r===3||r===4)&&(c===3||c===4);
 if(sh==='islands')return (c===3||c===4)&&(r===3||r===4)||(r===1&&(c===1||c===C1-1))||(r===R1-1&&(c===1||c===C1-1));
 if(sh==='corners')return (r===0||r===R1)&&(c===0||c===C1)||(r===2&&c===2)||(r===2&&c===C1-2)||(r===R1-2&&c===2)||(r===R1-2&&c===C1-2);
 if(sh==='bars')return (r===3&&c>=2&&c<=5)&&c!==3;
 return false; }
function goalText(D){ var c=COL[D.tgt];
 if(D.type==='A')return ['Collect '+NUM[D.need]+' '+c[0]+' crystals!','Juntá '+D.need+' cristales '+c[1]+'s'];
 if(D.type==='B')return ['Bring '+NUM[D.need]+' '+c[0]+' crystals to the portal!','Llevá '+D.need+' cristales '+c[1]+'s al portal'];
 if(D.type==='C')return ['Break all the obstacles!','Rompé todos los obstáculos'];
 if(D.type==='D')return ['Make '+NUM[D.need]+' special crystals!','Creá '+D.need+' cristales especiales (4 en línea, L o T)'];
 if(D.type==='F')return ['Fill the chaos meter '+(D.need>1?NUM[D.need]+' times':'')+'!','Llená el Medidor de Caos'+(D.need>1?' '+D.need+' veces':'')+' y tocá ¡CAOS!'];
 return [(D.big||D.k===5?'Defeat the '+(D.k===5?'mini ':'')+'boss!':'Win the duel!'),'Duelo por turnos contra '+D.boss.n]; }

/* ---------- pantallas: inicio · mapa · niveles ---------- */
window.startCC=function(){ ARCADE_RET=true; GAME.stop(); show('s-game');
 if(RUN<=0){ if((S.crys||0)<1){ try{sBad();}catch(e){} toast('Necesitás 🔮. ¡Estudiá un poco para ganar cristales!'); openArcade(); return; } S.crys--; save(); RUN=3; }
 try{ mgSetup('💎 Cristales del Caos'); }catch(e){} var sc=document.getElementById('s-game'); sc.classList.add('lp'); sc.classList.remove('bk'); sc.classList.remove('mz');
 home(); };
function host(){ return document.getElementById('gameHost'); }
function logo(){ return '<div class="cc-logo"><span>CRISTALES</span><small>DEL</small><b>CAOS</b></div>'; }
function home(){ GAME.stop(); var G=st(); host().innerHTML='<div class="cc-scr" style="background-image:linear-gradient(180deg,rgba(30,16,80,.35),rgba(30,16,80,.8)),url('+WORLDS[0][1]+')">'+logo()
  +'<div class="cc-gem3">'+[0,1,2,3,4].map(function(t){ return '<canvas data-t="'+t+'" width="90" height="90"></canvas>'; }).join('')+'</div>'
  +'<button class="cw-go" id="ccPlay">▶ JUGAR · Nivel '+G.max+'</button><button class="cw-re" id="ccMap">🗺️ MAPA DE MUNDOS</button>'
  +'<div class="cc-info"><span>🪙 '+G.coins+' monedas</span><span>🔮 Partidas: '+RUN+'/3</span></div></div>';
 drawGemsIn(); document.getElementById('ccPlay').onclick=function(){ play(G.max); }; document.getElementById('ccMap').onclick=worldMap; sayW('Chaos Crystals!'); }
function drawGemsIn(){ [].forEach.call(document.querySelectorAll('canvas[data-t]'),function(cv){ gem(cv.getContext('2d'),+cv.dataset.t,45,45,74,0,''); }); }
function worldMap(){ GAME.stop(); var G=st(); var h='<div class="cc-scr cc-mapw">'+logo()+'<div class="cc-map">';
 WORLDS.forEach(function(W,i){ var first=i*10+1, open=G.max>=first, stars=0; for(var l=first;l<first+10;l++)stars+=G.st[l]||0;
  h+='<button class="cc-world'+(open?'':' lock')+'" data-w="'+i+'" style="background-image:linear-gradient(90deg,rgba(30,16,80,.85),rgba(30,16,80,.3)),url('+W[1]+');--wc:'+W[2]+'"><b>'+(i+1)+'. '+W[0]+'</b><span>'+(open?'⭐ '+stars+'/30':'🔒 Pasá el mundo '+i)+'</span></button>'; });
 h+='</div><button class="cw-re" id="ccBack">← Volver</button></div>'; host().innerHTML=h;
 [].forEach.call(document.querySelectorAll('.cc-world'),function(b){ b.onclick=function(){ if(b.classList.contains('lock')){ snd(200,.08,'square',.05,0); return; } levels(+b.dataset.w); }; });
 document.getElementById('ccBack').onclick=home; }
function levels(w){ var G=st(), W=WORLDS[w], h='<div class="cc-scr" style="background-image:linear-gradient(180deg,rgba(30,16,80,.5),rgba(30,16,80,.85)),url('+W[1]+')"><div class="cc-wt">'+(w+1)+'. '+W[0]+'</div><div class="cc-lvls">';
 for(var l=w*10+1;l<=w*10+10;l++){ var open=l<=G.max, s=G.st[l]||0, boss=l%10===0; h+='<button class="cc-lvb'+(open?'':' lock')+(boss?' boss':'')+'" data-l="'+l+'"><b>'+(boss?'🗿':l)+'</b><i>'+(open?'★'.repeat(s)+'<u>'+'★'.repeat(3-s)+'</u>':'🔒')+'</i></button>'; }
 h+='</div><button class="cw-re" id="ccBack">← Mapa</button></div>'; host().innerHTML=h;
 [].forEach.call(document.querySelectorAll('.cc-lvb'),function(b){ b.onclick=function(){ if(b.classList.contains('lock'))return; play(+b.dataset.l); }; });
 document.getElementById('ccBack').onclick=worldMap; }
function noRuns(){ GAME.stop(); var b=document.getElementById('rewBody');
 b.innerHTML='<div class="chest" style="font-size:88px">💎</div><h2>¡Usaste tus 3 partidas!</h2><p>Llegaste al nivel '+st().max+' de Cristales del Caos.</p><div class="rewpill">🔮 Te quedan '+(S.crys||0)+'</div>'
  +'<button class="btn teal" onclick="startCC()">Jugar 3 partidas más (1 🔮)</button><div style="height:8px"></div><button class="btn ghost" onclick="openArcade()">Volver a la Sala de Juegos</button>';
 show('s-reward'); }

/* ---------- dibujo de cristales (con código, cada color con su forma) ---------- */
function rrp(g,x,y,w,h,r2){ g.beginPath(); g.moveTo(x+r2,y); g.arcTo(x+w,y,x+w,y+h,r2); g.arcTo(x+w,y+h,x,y+h,r2); g.arcTo(x,y+h,x,y,r2); g.arcTo(x,y,x+w,y,r2); g.closePath(); }
function poly(g,x,y,rad,n,rot){ g.beginPath(); for(var i=0;i<n;i++){ var a=rot+i/n*Math.PI*2; g.lineTo(x+Math.cos(a)*rad,y+Math.sin(a)*rad); } g.closePath(); }
function starP(g,x,y,ro,ri,n){ g.beginPath(); for(var i=0;i<n*2;i++){ var a=-Math.PI/2+i/(n*2)*Math.PI*2, rr2=i%2?ri:ro; g.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2); } g.closePath(); }
function gem(g,t,x,y,s,tm,sp){ var r2=s/2;
 var AI=sp==='p'?img(A+'sp_p.webp'):(t>=0?img(A+'g'+t+'.webp'):null);
 if(ok(AI)){ var k=sp==='p'?1.08:1; if(sp==='p'){ g.save(); g.shadowColor='#fff'; g.shadowBlur=10+6*Math.sin(tm/150); } g.drawImage(AI,x-r2*k,y-r2*k,s*k,s*k); if(sp==='p'){ g.restore(); return; } }
 else {
 if(sp==='p'){ g.save(); g.translate(x,y); g.rotate(tm/900); var cg; try{ cg=g.createConicGradient(0,0,0); ['#FF4B5C','#FFB020','#FFE45C','#4FD06B','#3FA9F5','#B36BFF','#FF4B5C'].forEach(function(col,i){ cg.addColorStop(i/6,col); }); }catch(e){ cg='#FF9BF5'; }
  g.shadowColor='#fff'; g.shadowBlur=14; g.fillStyle=cg; poly(g,0,0,r2*0.98,6,0); g.fill(); g.restore(); g.fillStyle='rgba(255,255,255,.75)'; poly(g,x,y,r2*0.42,6,tm/900); g.fill(); return; }
 var C0=COL[t]||COL[0], gr=g.createRadialGradient(x-r2*0.35,y-r2*0.4,r2*0.1,x,y,r2*1.1); gr.addColorStop(0,'#FFFFFF'); gr.addColorStop(0.25,C0[2]); gr.addColorStop(1,C0[3]);
 g.save(); g.shadowColor='rgba(0,0,0,.35)'; g.shadowBlur=s*0.08; g.shadowOffsetY=s*0.05; g.fillStyle=gr;
 if(t===0)poly(g,x,y,r2*0.98,6,Math.PI/6); else if(t===1){ g.beginPath(); g.arc(x,y,r2*0.95,0,7); } else if(t===2){ g.beginPath(); g.moveTo(x,y-r2*0.95); g.lineTo(x+r2*0.98,y+r2*0.78); g.lineTo(x-r2*0.98,y+r2*0.78); g.closePath(); }
 else if(t===3){ g.beginPath(); g.moveTo(x,y-r2); g.lineTo(x+r2,y); g.lineTo(x,y+r2); g.lineTo(x-r2,y); g.closePath(); } else { g.beginPath(); g.arc(x,y,r2*0.95,0,7); }
 g.fill(); g.restore(); g.lineWidth=Math.max(1.5,s*0.045); g.strokeStyle='rgba(255,255,255,.75)'; g.stroke();
 g.fillStyle='rgba(255,255,255,.55)';
 if(t===0){ starP(g,x,y+r2*0.02,r2*0.5,r2*0.22,5); g.fill(); }
 else if(t===1){ g.save(); g.lineWidth=r2*0.22; g.strokeStyle='rgba(255,255,255,.55)'; g.beginPath(); g.arc(x,y,r2*0.48,0,7); g.stroke(); g.restore(); }
 else if(t===2){ g.beginPath(); g.moveTo(x,y-r2*0.4); g.lineTo(x+r2*0.42,y+r2*0.4); g.lineTo(x-r2*0.42,y+r2*0.4); g.closePath(); g.fill(); }
 else if(t===3){ g.beginPath(); g.moveTo(x,y-r2*0.45); g.lineTo(x+r2*0.45,y); g.lineTo(x,y+r2*0.45); g.lineTo(x-r2*0.45,y); g.closePath(); g.fill(); }
 else { g.beginPath(); g.arc(x+r2*0.05,y,r2*0.5,0,7); g.fill(); g.fillStyle=C0[2]; g.beginPath(); g.arc(x+r2*0.28,y-r2*0.12,r2*0.42,0,7); g.fill(); }
 g.fillStyle='rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(x-r2*0.35,y-r2*0.42,r2*0.2,r2*0.1,-0.6,0,7); g.fill();
 }
 /* marcas de especiales */
 if(sp==='h'||sp==='v'){ g.save(); g.translate(x,y); if(sp==='v')g.rotate(Math.PI/2); g.fillStyle='rgba(255,255,255,.95)'; g.shadowColor='#fff'; g.shadowBlur=8; g.fillRect(-r2*0.8,-r2*0.09,r2*1.6,r2*0.18);
  [-1,1].forEach(function(d){ g.beginPath(); g.moveTo(d*r2*0.98,0); g.lineTo(d*r2*0.62,-r2*0.26); g.lineTo(d*r2*0.62,r2*0.26); g.closePath(); g.fill(); }); g.restore(); }
 if(sp==='b'){ g.save(); g.strokeStyle='rgba(255,240,150,'+(0.7+0.3*Math.sin(tm/120))+')'; g.lineWidth=s*0.08; g.shadowColor='#FFE45C'; g.shadowBlur=12; g.beginPath(); g.arc(x,y,r2*0.82,0,7); g.stroke(); g.fillStyle='#FFE45C'; starP(g,x,y,r2*0.32,r2*0.14,4); g.fill(); g.restore(); } }

/* ============================ PARTIDA ============================ */
function play(level){
 var D=levelDef(level), G=st(); if(RUN<=0){ noRuns(); return; }
 var W=WORLDS[D.w%WORLDS.length], T=goalText(D);
 host().innerHTML='<div class="cc-wrap" id="ccW" style="background-image:linear-gradient(180deg,rgba(40,20,110,.15),rgba(40,20,110,.45)),url('+W[1]+')"><div class="cc-top"><div class="cc-pill" id="ccLv"></div><div class="cc-pill coin" id="ccCo"></div><div class="cc-pill mv" id="ccMv"></div></div>'
  +'<div class="cc-boss" id="ccBoss" style="display:none"><canvas id="ccBc" width="220" height="110"></canvas><div class="cc-bi"><b>'+(D.type==='BOSS'?(D.mini?'MINI JEFE · ':'JEFE · ')+D.boss.n.toUpperCase():'')+'</b><div class="cc-hp"><i id="ccHp"></i></div><small id="ccBN"></small><span id="ccSh"></span></div></div>'
  +'<div class="cc-goal" id="ccGoal"></div><div class="cc-stage" id="ccStage"><canvas id="ccCv"></canvas><div class="lp-say" id="ccSay"></div></div>'
  +'<div class="cc-grav4" id="ccGrav"><span>Gravedad</span>'+[['l','gl'],['u','gu'],['d','gd'],['r','gr']].map(function(x){ return '<button data-g="'+x[0]+'"><img src="'+A+x[1]+'.webp" alt=""></button>'; }).join('')+'</div>'
  +'<div class="cc-pws">'+[['bolt','pw_bolt','Rayo'],['bomb','pw_bomb','Bomba'],['prism','pw_prism','Arcoíris'],['star2','pw_star2','Doble ★']].map(function(x){ return '<button data-p="'+x[0]+'"><img src="'+A+x[1]+'.webp" alt=""><b id="ccP_'+x[0]+'"></b><small>'+x[2]+'</small></button>'; }).join('')+'</div>'
  +'<div class="cc-bot"><img class="cc-mico" src="'+A+'meter.webp" alt=""><div class="cc-chaos"><div class="cc-meter" id="ccMt"><i id="ccMeter"></i><span id="ccPct">0%</span></div></div><button class="cc-btn" id="ccBtn">¡CAOS!</button></div></div>';
 var MEP={idle:'',closed:'',happy:''}; try{ MEP.idle=buddyImg('idle'); MEP.closed=buddyImg('closed'); MEP.happy=buddyImg('happy'); }catch(e){}
 var DUEL=D.type==='BOSS', TOPH=0, BOTH=0;
 if(DUEL){ var wr=document.getElementById('ccW'), stg=document.getElementById('ccStage'); wr.classList.add('duel'); TOPH=Math.round(Math.min(230,window.innerHeight*0.27)); BOTH=Math.round(Math.min(175,window.innerHeight*0.22));
  var tp=document.createElement('div'); tp.className='cd-top'; tp.style.height=TOPH+'px';
  tp.innerHTML='<div class="cd-bw"><img id="cdBoss" src="'+bossSrc(D.boss,'idle')+'" alt=""><img class="cd-fx" id="cdFx" alt=""></div><div class="cd-name">'+(D.big?'JEFE · ':D.k===5?'MINI JEFE · ':'DUELO · ')+D.boss.n+'</div><div class="cd-bar boss"><span>❤️</span><div class="cd-hp"><i id="cdHpI"></i></div></div>';
  var hpI=document.getElementById('ccHp'); var nb=document.getElementById('ccBN'); tp.querySelector('.cd-hp').replaceChild(hpI,tp.querySelector('#cdHpI')); tp.querySelector('.cd-bar').appendChild(nb); tp.appendChild(document.getElementById('ccMv'));
  wr.insertBefore(tp,stg);
  var bt=document.createElement('div'); bt.className='cd-bot'; bt.style.height=BOTH+'px';
  bt.innerHTML='<img id="ccMePet" class="cd-pet" src="'+MEP.idle+'" alt=""><div class="cd-side"><div class="cd-bar me"><span>💚</span><div class="cd-hp"><i id="ccMeHp"></i></div><b id="ccMeTx"></b></div><div class="cd-btns"><span id="cdBolt"></span><button class="cd-b" id="cdGuard"><i>🛡️</i><b id="cdGN"></b><small>Escudo</small></button><button class="cd-b ch" id="cdCh"><img src="'+A+'fx/orb.webp" alt=""><small>¡Caos!</small></button></div></div>';
  wr.insertBefore(bt,stg.nextSibling); var bb=document.querySelector('.cc-pws button[data-p="bolt"]'); bb.className='cd-b'; bt.querySelector('#cdBolt').replaceWith(bb); }
 var cv=document.getElementById('ccCv'), c=cv.getContext('2d'), stage=document.getElementById('ccStage'), DPR=Math.min(2,window.devicePixelRatio||1);
 var SW=Math.min(window.innerWidth,520), availH=DUEL?window.innerHeight-TOPH-BOTH-34:window.innerHeight-(stage.getBoundingClientRect().top||140)-212, CW=Math.floor(Math.min((SW-14)/(N+0.9),availH/(R+0.9))), PAD=Math.round(CW*0.45);
 var CVW=CW*N+PAD*2, CVH=CW*R+PAD*2; cv.width=CVW*DPR; cv.height=CVH*DPR; cv.style.width=CVW+'px'; cv.style.height=CVH+'px'; c.setTransform(DPR,0,0,DPR,0,0);
 var BX=PAD, BY=PAD, GV={d:[1,0],u:[-1,0],l:[0,-1],r:[0,1]};
 /* estado */
 var B=[], O=[], grav='d', busy=false, over=false, moves=D.moves, MOVES0=moves, chaos=20, got=0, need=D.need, tgt=D.tgt, FX=[], sel=null, idle=0, HINT=null, shake=0, cascade=0, score=0, ARM=null, armO='h', extraUsed=false, chaosN=0;
 var PW=D.type==='BOSS'?{bolt:2,bomb:0,prism:0,star2:0}:{bolt:2,bomb:2,prism:2,star2:2}, GUARD=1, GUARDON=false, boss=D.type==='BOSS', BHP=boss?D.need:0, bhp=BHP, shield=boss?3:0, sinceAtk=0, obsTotal=0, tut=level<=3&&!(G.st[level]);
 /* ⚔️ DUELO POR TURNOS (opción B del dueño 2/12): un tablero compartido; juega ella, juega el jefe. Lo que rompe cada uno le baja la vida al otro.
    Si pierde, el próximo intento el jefe arranca con menos vida. */
 var BDT=0, TURN='me', BT=false, CLAW=null, meHurtT=0, healT=0, shbT=0, NTURN=0, BO=D.boss;
 if(boss){ if(!G.bl)G.bl={}; BHP=Math.round(D.need*(1-0.12*Math.min(3,G.bl[level]||0))); bhp=BHP; moves=999; }
 var PHP=boss?Math.round(D.need*(D.mini?0.8:0.7)):0, php=PHP;
 var PAIRS=D.pairs, ENDS=[]; PAIRS.forEach(function(p,i){ ENDS.push({e:p.a,o:p.b,i:i}); ENDS.push({e:p.b,o:p.a,i:i}); });
 function P(t,sp){ return {t:t,sp:sp||0,ch:0,dr:0,dc:0,sc:1,id:++UID}; }
 function inb(r,cc){ return r>=0&&r<R&&cc>=0&&cc<N; }
 function at(r,cc){ return inb(r,cc)&&!O[r][cc]?B[r][cc]:null; }
 function fixedC(r,cc){ return !inb(r,cc)||!!O[r][cc]||!!(B[r][cc]&&B[r][cc].ch>0); }
 function rnd(){ if((D.type==='A'||D.type==='B')&&Math.random()<0.22)return tgt; return (Math.random()*5)|0; }
 /* ---------- tablero inicial: sin combinaciones y con jugadas ---------- */
 for(var r=0;r<R;r++){ B.push([]); O.push([]); for(var cc=0;cc<N;cc++){ B[r].push(null); O[r].push(null); } }
 function portalCell(r,cc){ return ENDS.some(function(E){ return E.e.r===r&&E.e.c===cc; }); }
 function place(k,count){ for(var i=0,tries=0;i<count&&tries<200;tries++){ var r1=1+((Math.random()*(R-2))|0), c1=(Math.random()*N)|0; if(O[r1][c1]||portalCell(r1,c1)||(B[r1][c1]&&B[r1][c1].ch))continue;
   if(k==='chain'){ B[r1][c1]={ch:(D.w>=2&&Math.random()<0.4)?2:1}; } else O[r1][c1]={k:k,hp:k==='rock'?3:k==='ice'?2:(k==='gift'||k==='goo')?1:(D.w>=1&&Math.random()<0.5?2:1),max:k==='rock'?3:2}; i++; if(k!=='gift'&&k!=='goo')obsTotal++; } }
 for(var r0=0;r0<R;r0++)for(var c0=0;c0<N;c0++){ if(shapeVoid(D.shape,r0,c0)&&!portalCell(r0,c0))O[r0][c0]={k:'void'}; }
 Object.keys(D.obs).forEach(function(k){ place(k,D.obs[k]); });
 if(D.mech==='gift')place('gift',3); if(D.mech==='spread')place('goo',2);
 var MECH=D.mech, PT=false, GOOHIT=false, TLEFT=MECH==='timer'?75:0, FOG=[]; for(var rf=0;rf<R;rf++){ FOG.push([]); for(var cf=0;cf<N;cf++)FOG[rf].push(0); }
 var CONV=MECH==='conveyor'?(R/2|0):-1;
 function fillStart(){ for(var r=0;r<R;r++)for(var cc=0;cc<N;cc++){ if(O[r][cc])continue; var ch=B[r][cc]&&B[r][cc].ch||0, t, guard=0;
   do{ t=rnd(); guard++; }while(guard<30&&((cc>=2&&at(r,cc-1)&&at(r,cc-2)&&at(r,cc-1).t===t&&at(r,cc-2).t===t)||(r>=2&&at(r-1,cc)&&at(r-2,cc)&&at(r-1,cc).t===t&&at(r-2,cc).t===t)));
   B[r][cc]=P(t); B[r][cc].ch=ch; } }
 fillStart(); var safety=0; while((findRuns().length||!hasMove())&&safety++<40)reshuffle(true);
 if(MECH==='bomb'){ for(var bi0=0;bi0<2;bi0++)addBomb(); }
 /* ---------- motor ---------- */
 function findRuns(){ var runs=[], r, cc;
  for(r=0;r<R;r++){ var s0=0; for(cc=1;cc<=N;cc++){ var a=cc<N?at(r,cc):null, b=at(r,s0); if(a&&b&&a.t>=0&&a.t===b.t)continue; if(cc-s0>=3&&b&&b.t>=0)runs.push({cells:rng(r,s0,r,cc-1),t:b.t,h:1}); s0=cc; } }
  for(cc=0;cc<N;cc++){ var s1=0; for(r=1;r<=R;r++){ var a2=r<R?at(r,cc):null, b2=at(s1,cc); if(a2&&b2&&a2.t>=0&&a2.t===b2.t)continue; if(r-s1>=3&&b2&&b2.t>=0)runs.push({cells:rng(s1,cc,r-1,cc),t:b2.t,h:0}); s1=r; } }
  return runs; }
 function rng(r0,c0,r1,c1){ var o=[]; for(var r=r0;r<=r1;r++)for(var cc=c0;cc<=c1;cc++)o.push([r,cc]); return o; }
 function hasMove(){ for(var r=0;r<R;r++)for(var cc=0;cc<N;cc++)for(var k=0;k<2;k++){ var r2=r+k, c2=cc+(1-k); if(!inb(r2,c2)||fixedC(r,cc)||fixedC(r2,c2))continue; var A=B[r][cc], Q=B[r2][c2];
   if((A.sp&&Q.sp)||A.sp==='p'||Q.sp==='p')return [[r,cc],[r2,c2]]; B[r][cc]=Q; B[r2][c2]=A; var m=findRuns().length>0; B[r][cc]=A; B[r2][c2]=Q; if(m)return [[r,cc],[r2,c2]]; } return null; }
 function reshuffle(silent){ var pool=[], cells=[]; for(var r=0;r<R;r++)for(var cc=0;cc<N;cc++){ var q=at(r,cc); if(q&&!q.ch&&!q.sp){ pool.push(q.t); cells.push([r,cc]); } }
  for(var tries=0;tries<60;tries++){ pool.sort(function(){ return Math.random()-.5; }); cells.forEach(function(p,i){ B[p[0]][p[1]].t=tries>30?((Math.random()*5)|0):pool[i]; }); if(!findRuns().length&&hasMove())break; }
  if(!silent){ cells.forEach(function(p){ var q=B[p[0]][p[1]]; q.sc=0.2; q.dr+=((Math.random()-.5)*2); q.dc+=((Math.random()-.5)*2); }); bubble('🔀 ¡Sin jugadas! Mezclando…'); snd(500,.2,'triangle',.08,0); } }
 /* objetivo */
 function count(kind,t){ if(boss)return; if(kind==='piece'&&D.type==='A'&&t===tgt)got++; if(kind==='portal'&&D.type==='B'&&t===tgt)got++; if(kind==='obs'&&D.type==='C')got++; if(kind==='special'&&D.type==='D')got++; if(kind==='chaos'&&D.type==='F')got++; }
 if(D.type==='C')need=Math.max(1,obsTotal);
 function addChaos(n){ if(chaos>=100||TURN==='boss')return; chaos=Math.min(100,chaos+n); if(chaos>=100){ snd(880,.1,'triangle',.1,0); snd(1320,.15,'triangle',.1,.1); snd(1760,.2,'triangle',.1,.2); sayW('Chaos ready!'); FX.push({word:'CHAOS READY!',life:1.3}); bubble('💥 ¡Medidor lleno! Tocá <b>¡CAOS!</b>'); } }
 function boom(r,cc,cols,n){ for(var i=0;i<(n||8);i++){ var a=Math.random()*6.28, v=2+Math.random()*4; FX.push({x:cc+0.5,y:r+0.5,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:0.55,c:cols[i%cols.length]}); }
  /* ✨ dueño 1/12: más "dopamina": esquirlas de cristal, destello y estrellitas */
  for(var j=0;j<6;j++){ var a2=Math.random()*6.28, v2=3+Math.random()*5; FX.push({sh:1,x:cc+0.5,y:r+0.5,vx:Math.cos(a2)*v2,vy:Math.sin(a2)*v2-2,rot:Math.random()*6,vr:(Math.random()-.5)*16,life:0.7,c:cols[0],s:0.1+Math.random()*0.1}); }
  FX.push({fl:1,x:cc+0.5,y:r+0.5,life:0.28,c:cols[0]}); for(var k=0;k<2;k++)FX.push({st:1,x:cc+0.5+(Math.random()-.5)*0.6,y:r+0.5+(Math.random()-.5)*0.6,life:0.6+Math.random()*0.3}); }
 function hitObs(r,cc){ var o=O[r][cc]; if(!o||o.k==='void')return; if(o.k==='goo')GOOHIT=true; o.hp--; o.pulse=0.3; boom(r,cc,o.k==='ice'?['#CFEFFF','#fff']:o.k==='rock'?['#8A8AA0','#C9C9D8']:['#C98A3A','#FFC83D'],7); snd(o.k==='ice'?1500:300,.06,'square',.05,0);
  if(o.hp<=0){ O[r][cc]=null; if(o.k==='gift'){ var pk=['bolt','bomb','prism','star2'][(Math.random()*4)|0]; PW[pk]++; FX.push({pop:'🎁 +1 '+{bolt:'⚡',bomb:'💣',prism:'🌈',star2:'⭐'}[pk],x:cc+0.5,y:r+0.5,life:1.1,c:'#FFE45C'}); snd(1200,.1,'triangle',.1,0); snd(1600,.12,'triangle',.1,.08); hud(); return; } if(o.k==='goo'){ addChaos(4); score+=30; return; } count('obs'); addChaos(4); score+=40; } }
 /* expandir explosiones de especiales en cadena */
 function expand(set){ var keys=Object.keys(set), i=0;
  function add(r,cc){ if(!inb(r,cc))return; var k=r+','+cc; if(!set[k]){ set[k]=1; keys.push(k); } }
  while(i<keys.length){ var p=keys[i].split(','), r=+p[0], cc=+p[1], q=at(r,cc); i++; if(!q||!q.sp||q.fired)continue; q.fired=1;
   if(q.sp==='h'||q.sp==='x'){ for(var x=0;x<N;x++)add(r,x); FX.push({ln:'h',r:r,c:cc,life:0.45}); }
   if(q.sp==='v'||q.sp==='x'){ for(var y=0;y<R;y++)add(y,cc); FX.push({ln:'v',r:r,c:cc,life:0.45}); }
   if(q.sp==='b'){ for(var y2=r-1;y2<=r+1;y2++)for(var x2=cc-1;x2<=cc+1;x2++)add(y2,x2); FX.push({bm:1,r:r,c:cc,life:0.5,s:1.5}); }
   if(q.sp==='p'){ var cnt=[0,0,0,0,0]; for(var y3=0;y3<R;y3++)for(var x3=0;x3<N;x3++){ var z=at(y3,x3); if(z&&z.t>=0)cnt[z.t]++; } var col=cnt.indexOf(Math.max.apply(null,cnt)); for(var y4=0;y4<R;y4++)for(var x4=0;x4<N;x4++){ var z2=at(y4,x4); if(z2&&z2.t===col)add(y4,x4); } FX.push({rb:1,life:0.5}); }
   snd(300,.12,'sawtooth',.06,0); } return set; }
 /* romper un conjunto de casillas (keep = casillas que se transforman en especial y quedan) */
 function smash(set,keep,adj){ expand(set); var broke=0, hitO={};
  Object.keys(set).forEach(function(k){ var p=k.split(','), r=+p[0], cc=+p[1]; if(!inb(r,cc))return;
   if(O[r][cc]){ if(!hitO[k]){ hitO[k]=1; hitObs(r,cc); } return; }
   var q=B[r][cc]; if(!q)return; if(keep&&keep[k])return;
   if(q.ch>0){ q.ch--; q.pulse=0.3; boom(r,cc,['#FFC83D','#fff'],6); snd(900,.05,'square',.04,0); if(q.ch===0){ count('obs'); addChaos(3); } return; }
   count('piece',q.t); boom(r,cc,[COL[q.t]?COL[q.t][2]:'#fff','#fff'],7); if(q.cd){ score+=50; addChaos(6); FX.push({pop:'💣 ✓',x:cc+0.5,y:r+0.5,life:0.9,c:'#7CF29A'}); } B[r][cc]=null; broke++;
   if(adj)[[r-1,cc],[r+1,cc],[r,cc-1],[r,cc+1]].forEach(function(nb){ var kk=nb[0]+','+nb[1]; if(inb(nb[0],nb[1])&&O[nb[0]][nb[1]]&&!hitO[kk]&&!set[kk]){ hitO[kk]=1; hitObs(nb[0],nb[1]); } }); });
  score+=broke*10*(1+cascade); addChaos(broke*4.5); if(broke){ var cx0=0,cy0=0,nn=0; Object.keys(set).forEach(function(k){ var p=k.split(','); cx0+=+p[1]; cy0+=+p[0]; nn++; }); if(boss){ FX.push(TURN==='boss'?{beam:1,x0:N*0.42,y0:-0.45,x1:cx0/nn+0.5,y1:cy0/nn+0.5,life:0.45,c:'#D46BFF'}:{beam:1,x0:-0.3,y0:R+0.4,x1:cx0/nn+0.5,y1:cy0/nn+0.5,life:0.45,c:'#FFD23F'}); if(TURN!=='boss'){ var pa=document.getElementById('ccMePet'); if(pa&&!pa.classList.contains('hurt')){ pa.src=MEP.happy||MEP.idle; pa.classList.remove('atk'); void pa.offsetWidth; pa.classList.add('atk'); clearTimeout(hitBoss.t); hitBoss.t=setTimeout(function(){ var p2=document.getElementById('ccMePet'); if(p2){ p2.classList.remove('atk'); if(!p2.classList.contains('hurt'))p2.src=MEP.idle; } },650); } } }
  if(boss)for(var zz=0;zz<Math.min(5,broke);zz++)FX.push({zap:1,ty:TURN==='boss'?R+1.5:-2,x:cx0/nn+0.5+(Math.random()-.5),y:cy0/nn+0.5,life:0.55+zz*0.06}); FX.push({pop:'+'+(broke*10*(1+cascade)),x:cx0/nn+0.5,y:cy0/nn+0.5,life:0.9,c:'#FFF27A'}); if(broke>=4)FX.push({ring:1,x:cx0/nn+0.5,y:cy0/nn+0.5,life:0.5}); } if(boss){ if(TURN==='boss')hitMe(broke); else hitBoss(broke); } hud(); return broke; }
 /* caída hacia la gravedad y relleno desde el lado opuesto */
 function lines(g){ var L=[], r, cc; if(g==='d'||g==='u'){ for(cc=0;cc<N;cc++){ var l=[]; for(r=0;r<R;r++)l.push([r,cc]); if(g==='d')l.reverse(); L.push(l); } } else { for(r=0;r<R;r++){ var l2=[]; for(cc=0;cc<N;cc++)l2.push([r,cc]); if(g==='r')l2.reverse(); L.push(l2); } } return L; }
 function settle(){ var v=GV[grav]; lines(grav).forEach(function(l){ var w=0;
   for(var i=0;i<l.length;i++){ var p=l[i]; if(fixedC(p[0],p[1])){ w=i+1; continue; } var q=B[p[0]][p[1]]; if(!q)continue; if(i!==w){ var d=l[w]; B[d[0]][d[1]]=q; B[p[0]][p[1]]=null; q.dr+=p[0]-d[0]; q.dc+=p[1]-d[1]; } w++; }
   var depth=0; for(var j=l.length-1;j>=0;j--){ var e=l[j]; if(O[e[0]][e[1]]||B[e[0]][e[1]])continue; depth++; var n=P(rnd()); n.dr=-v[0]*depth; n.dc=-v[1]*depth; B[e[0]][e[1]]=n; } }); }
 /* GRAVEDAD: cada línea sin obstáculos se corre un lugar. Lo que sale por un borde entra por el otro, salvo los PORTALES:
    si el nivel pide llevar ese color, el cristal entra y cuenta; si no, sale por el portal pareja (las dos líneas se conectan) */
 function lineKey(l){ return l[0][0]+','+l[0][1]+'>'+l[l.length-1][0]+','+l[l.length-1][1]; }
 function inward(E){ var l=[], v=GV[E.s], r=E.r, cc=E.c; while(inb(r,cc)){ l.push([r,cc]); r-=v[0]; cc-=v[1]; } return l; }
 function lineFree(l){ return !l.some(function(p){ return fixedC(p[0],p[1]); }); }
 function shift(g){ var v=GV[g], done={}, delivered=0, tele=0;
  lines(g).forEach(function(l){ var key=lineKey(l); if(done[key]||!lineFree(l))return; done[key]=1;
   var e0=l[0], out=B[e0[0]][e0[1]], E=ENDS.find(function(x){ return x.e.s===g&&x.e.r===e0[0]&&x.e.c===e0[1]; }), last=l[l.length-1];
   for(var i=0;i<l.length-1;i++){ var to=l[i], fr=l[i+1], q=B[fr[0]][fr[1]]; B[to[0]][to[1]]=q; q.dr+=fr[0]-to[0]; q.dc+=fr[1]-to[1]; }
   if(E&&D.type==='B'&&out.t===tgt){ count('portal',out.t); delivered++; FX.push({pt:1,x:e0[1]+0.5+v[1]*0.8,y:e0[0]+0.5+v[0]*0.8,life:0.7,t:out.t}); boom(e0[0],e0[1],[COL[tgt][2],'#fff','#FF9BF5'],12); var n=P(rnd()); n.dr=-v[0]*1.2; n.dc=-v[1]*1.2; B[last[0]][last[1]]=n; return; }
   if(E){ var M=inward(E.o), mk=lineKey(M), mk2=lineKey(M.slice().reverse());
    if(!done[mk]&&!done[mk2]&&lineFree(M)&&lineKey(l)!==mk&&lineKey(l)!==mk2){ done[mk]=1; done[mk2]=1; tele++;
     var far=M[M.length-1], fo=B[far[0]][far[1]]; for(var j=M.length-1;j>0;j--){ var to2=M[j], fr2=M[j-1], q2=B[fr2[0]][fr2[1]]; B[to2[0]][to2[1]]=q2; q2.dr+=fr2[0]-to2[0]; q2.dc+=fr2[1]-to2[1]; }
     var m0=M[0], vo=GV[E.o.s]; B[m0[0]][m0[1]]=out; out.dr=vo[0]*1.1; out.dc=vo[1]*1.1; out.sc=0.2; FX.push({sw:1,x:e0[1]+0.5+v[1]*0.8,y:e0[0]+0.5+v[0]*0.8,life:0.5}); FX.push({sw:1,x:m0[1]+0.5+vo[1]*0.8,y:m0[0]+0.5+vo[0]*0.8,life:0.6});
     B[last[0]][last[1]]=fo; fo.dr=far[0]-last[0]; fo.dc=far[1]-last[1]; fo.sc=0.3; return; } }
   B[last[0]][last[1]]=out; out.dr=e0[0]-last[0]+v[0]; out.dc=e0[1]-last[1]+v[1]; });
  if(delivered){ snd(880,.1,'triangle',.12,0); snd(1320,.14,'triangle',.12,.1); sayW(delivered>1?NUM[delivered]+'!':'Portal!'); bubble('🌀 ¡Entró al portal! '+Math.min(got,need)+'/'+need); }
  if(tele){ snd(600,.15,'sine',.08,0); snd(1000,.18,'sine',.06,.08); } return delivered+tele; }
 /* turno: buscar combinaciones → especiales → romper → caer → repetir (reacciones en cadena) */
 function resolve(swapped,after){ var runs=findRuns();
  if(!runs.length){ cascade=0; if(PT&&!over){ PT=false; if(postTurn()){ setTimeout(function(){ resolve(null,after); },320); return; } } var mv=hasMove(); if(!mv&&!over){ setTimeout(function(){ reshuffle(false); setTimeout(function(){ resolve(null,after); },450); },300); return; } busy=false; hud(); check(); if(after)after(); if(boss&&BT&&!over&&TURN==='me'){ BT=false; busy=true; setTimeout(bossTurn,700); } return; }
  cascade++; var PENT=[523,587,659,784,880,1047,1175,1319]; snd(PENT[Math.min(7,cascade-1)],.12,'triangle',.1,0); snd(PENT[Math.min(7,cascade+1)],.14,'sine',.07,.06);
  if(cascade>1){ addChaos(6); var WD2=['','','Nice!','Great!','Amazing!','Fantastic!','Incredible!'][Math.min(6,cascade)]; FX.push({word:WD2,life:1.1}); if(cascade<=6)sayW(WD2,1); shake=Math.max(shake,0.12*cascade); if(cascade===3&&boss)breakShield(); }
  var set={}, keep={}, mem={}; runs.forEach(function(rn,ri){ rn.cells.forEach(function(p){ var k=p[0]+','+p[1]; set[k]=1; (mem[k]=mem[k]||[]).push(ri); }); });
  var sw={}; (swapped||[]).forEach(function(p){ sw[p[0]+','+p[1]]=1; });
  function pick(cells){ for(var i=0;i<cells.length;i++){ var k=cells[i][0]+','+cells[i][1]; if(sw[k]&&!keep[k])return cells[i]; } var m=cells[Math.floor(cells.length/2)]; return keep[m[0]+','+m[1]]?cells.find(function(x){ return !keep[x[0]+','+x[1]]; }):m; }
  function mkSp(p,sp,t){ if(!p)return; var q=at(p[0],p[1]); if(!q||q.ch)return; keep[p[0]+','+p[1]]=1; q.sp=sp; if(sp==='p')q.t=-1; else q.t=t; q.pulse=0.5; q.fired=0; count('special'); addChaos(5); score+=60; }
  /* L o T: casilla que está en una fila y una columna a la vez → bomba */
  var usedRun={}; Object.keys(mem).forEach(function(k){ var m=mem[k]; if(m.length>=2&&!keep[k]){ var hs=m.filter(function(i){ return runs[i].h; }), vs=m.filter(function(i){ return !runs[i].h; }); if(hs.length&&vs.length&&!usedRun[hs[0]]&&!usedRun[vs[0]]){ var p=k.split(','); usedRun[hs[0]]=usedRun[vs[0]]=1; mkSp([+p[0],+p[1]],runs[hs[0]].cells.length>=5||runs[vs[0]].cells.length>=5?'p':'b',runs[hs[0]].t); } } });
  runs.forEach(function(rn,ri){ if(usedRun[ri])return; if(rn.cells.length>=5)mkSp(pick(rn.cells),'p',rn.t); else if(rn.cells.length===4)mkSp(pick(rn.cells),rn.h?'h':'v',rn.t); });
  if(Object.keys(keep).length){ snd(1200,.1,'sine',.08,0); var anyP=Object.keys(keep).some(function(k){ var p=k.split(','); return B[+p[0]][+p[1]].sp==='p'; }); bubble(anyP?'🌈 ¡Prisma arcoíris!':'✨ ¡Cristal especial!'); if(boss)breakShield(); }
  smash(set,keep,true); setTimeout(function(){ settle(); setTimeout(function(){ resolve(null,after); },270); },210); }
 function check(){ if(over)return; if(boss){ if(bhp<=0){ over=true; setTimeout(win,900); } else if(php<=0){ over=true; setTimeout(lose,900); } return; } if(got>=need){ over=true; setTimeout(win,600); return; } if(moves<=0){ over=true; setTimeout(lose,700); } }
 function useMove(){ if(MECH!=='timer')moves--; idle=0; HINT=null; PT=true; NMOV++; for(var rf=0;rf<R;rf++)for(var cf=0;cf<N;cf++)if(FOG[rf][cf]>0)FOG[rf][cf]--; hud(); if(boss&&TURN==='me')BT=true; }
 var NMOV=0;
 function addBomb(){ for(var t=0;t<40;t++){ var r=(Math.random()*R)|0, cc=(Math.random()*N)|0, q=at(r,cc); if(q&&!q.sp&&!q.ch&&!q.cd){ q.cd=7; q.pulse=0.5; return true; } } return false; }
 function postTurn(){ var ch=false;
  if(MECH==='bomb'){ var nb=0, boomed=false; for(var r=0;r<R;r++)for(var cc=0;cc<N;cc++){ var q=at(r,cc); if(q&&q.cd){ q.cd--; nb++; if(q.cd<=0){ q.cd=0; boomed=true; FX.push({bm:1,r:r,c:cc,life:0.55,s:1.4}); } } }
   if(boomed){ moves=Math.max(0,moves-2); shake=0.5; snd(90,.4,'sawtooth',.12,0); bubble('💣 ¡Explotó una bomba! −2 movimientos'); hud(); } if(nb<2&&NMOV%3===0)addBomb(); }
  if(MECH==='spread'&&!GOOHIT){ var goos=[]; for(var r2=0;r2<R;r2++)for(var c2=0;c2<N;c2++)if(O[r2][c2]&&O[r2][c2].k==='goo')goos.push([r2,c2]); if(goos.length&&goos.length<12){ var g=goos[(Math.random()*goos.length)|0], nbs=[[g[0]-1,g[1]],[g[0]+1,g[1]],[g[0],g[1]-1],[g[0],g[1]+1]].filter(function(p){ return at(p[0],p[1])&&!at(p[0],p[1]).ch&&!at(p[0],p[1]).sp; });
    if(nbs.length){ var t=nbs[(Math.random()*nbs.length)|0]; B[t[0]][t[1]]=null; O[t[0]][t[1]]={k:'goo',hp:1,max:1,pulse:0.4}; bubble('🟣 ¡El caos crece! Rompé la baba'); snd(200,.15,'sine',.06,0); } } }
  GOOHIT=false;
  if(MECH==='stars'&&NMOV%4===0){ var k=0; for(var t2=0;t2<40&&k<2;t2++){ var r3=(Math.random()*R)|0, c3=(Math.random()*N)|0, q3=at(r3,c3); if(q3&&!q3.sp&&!q3.ch){ q3.sp=['h','v','b'][(Math.random()*3)|0]; q3.pulse=0.6; FX.push({fall:1,x:c3+0.5,y:r3+0.5,life:0.8}); k++; } } if(k){ bubble('🌠 ¡Lluvia de estrellas!'); snd(1500,.1,'sine',.08,0); snd(1900,.12,'sine',.07,.1); } }
  if(CONV>=0){ var row=CONV, free=true; for(var c4=0;c4<N;c4++)if(fixedC(row,c4))free=false;
   if(free){ var last=B[row][N-1]; for(var c5=N-1;c5>0;c5--){ B[row][c5]=B[row][c5-1]; B[row][c5].dc=-1; } B[row][0]=last; last.dc=N-1; ch=true; snd(500,.06,'square',.04,0); } }
  return ch||MECH==='stars'&&NMOV%4===0; }
 /* intercambio (con combinaciones de especiales) */
 function trySwap(a,b){ if(busy||over)return; if(fixedC(a[0],a[1])||fixedC(b[0],b[1])){ snd(200,.08,'square',.05,0); return; } var A=B[a[0]][a[1]], Q=B[b[0]][b[1]]; busy=true; tutDone(1);
  B[a[0]][a[1]]=Q; B[b[0]][b[1]]=A; A.dr+=a[0]-b[0]; A.dc+=a[1]-b[1]; Q.dr+=b[0]-a[0]; Q.dc+=b[1]-a[1];
  var combo=null, set={};
  if(A.sp==='p'||Q.sp==='p'){ var P0=A.sp==='p'?A:Q, O0=A.sp==='p'?Q:A, ppos=A.sp==='p'?b:a; set[ppos[0]+','+ppos[1]]=1; P0.fired=1;
   if(O0.sp==='p'){ for(var r=0;r<R;r++)for(var cc=0;cc<N;cc++)set[r+','+cc]=1; combo='🌈🌈 ¡Arcoíris doble!'; }
   else if(O0.sp){ var t0=O0.t; for(var r2=0;r2<R;r2++)for(var c2=0;c2<N;c2++){ var z=at(r2,c2); if(z&&z.t===t0&&!z.ch){ if(!z.sp)z.sp=O0.sp==='b'?'b':(Math.random()<.5?'h':'v'); set[r2+','+c2]=1; } } combo='🌈 ¡Arcoíris + especial!'; }
   else { for(var r3=0;r3<R;r3++)for(var c3=0;c3<N;c3++){ var z3=at(r3,c3); if(z3&&z3.t===O0.t)set[r3+','+c3]=1; } combo='🌈 ¡Arcoíris!'; } }
  else if(A.sp&&Q.sp){ var lineA=A.sp==='h'||A.sp==='v', lineQ=Q.sp==='h'||Q.sp==='v'; A.fired=Q.fired=1;
   if(lineA&&lineQ){ for(var x=0;x<N;x++)set[b[0]+','+x]=1; for(var y=0;y<R;y++)set[y+','+b[1]]=1; combo='⭐ ¡Doble estrella!'; }
   else if(A.sp==='b'&&Q.sp==='b'){ for(var y2=b[0]-2;y2<=b[0]+2;y2++)for(var x2=b[1]-2;x2<=b[1]+2;x2++)if(inb(y2,x2))set[y2+','+x2]=1; combo='💣💣 ¡Súper bomba!'; FX.push({bm:1,r:b[0],c:b[1],life:0.6,s:2.6}); }
   else { for(var d=-1;d<=1;d++){ for(var x3=0;x3<N;x3++)if(inb(b[0]+d,x3))set[(b[0]+d)+','+x3]=1; for(var y3=0;y3<R;y3++)if(inb(y3,b[1]+d))set[y3+','+(b[1]+d)]=1; } combo='⚡💣 ¡Cruz gigante!'; } }
  if(combo){ useMove(); shake=0.45; bubble(combo); sayW('Super combo!'); addChaos(10); if(boss)breakShield(); setTimeout(function(){ smash(set,null,false); setTimeout(function(){ settle(); setTimeout(function(){ resolve(); },270); },210); },180); return; }
  if(findRuns().length){ useMove(); setTimeout(function(){ resolve([a,b]); },170); }
  else { snd(220,.08,'square',.05,0); setTimeout(function(){ B[a[0]][a[1]]=A; B[b[0]][b[1]]=Q; A.dr+=b[0]-a[0]; A.dc+=b[1]-a[1]; Q.dr+=a[0]-b[0]; Q.dc+=a[1]-b[1]; busy=false; },190); } }
 function setGrav(g){ if(busy||over)return; busy=true; useMove(); grav=g; tutDone(2); hud(); snd(400,.08,'triangle',.08,0); snd(600,.08,'triangle',.08,.06); shake=0.15; FX.push({gv:g,life:0.6});
  var d=shift(g); setTimeout(function(){ resolve(null,function(){ if(!d&&D.type==='B'&&ENDS.some(function(E){ return E.e.s===g; }))bubble('Ningún cristal '+COL[tgt][1]+' llegó al portal. ¡Probá otro lado!',1800); }); },300); }
 /* ⚡💣🌈⭐ poderes: tocar el poder y después el cristal (no gastan movimientos) */
 function armPower(k){ if(busy||over)return; if(PW[k]<1){ snd(200,.08,'square',.05,0); bubble('Ya usaste ese poder'); return; }
  if(ARM===k&&k==='bolt'){ armO=armO==='h'?'v':'h'; bubble('Rayo: '+(armO==='h'?'fila ↔':'columna ↕')+'. Tocá un cristal'); hud(); return; }
  ARM=ARM===k?null:k; hud(); if(ARM)bubble({bolt:'⚡ Tocá un cristal (tocá el rayo otra vez para girarlo ↔ ↕)',bomb:'💣 Tocá dónde explota',prism:'🌈 Tocá un cristal: se rompen todos de ese color',star2:'⭐ Tocá un cristal: rompe su fila y su columna'}[ARM],2600); }
 function firePower(p){ var k=ARM; ARM=null; PW[k]--; busy=true; var set={}, r=p[0], cc=p[1], x, y;
  if(k==='bolt'){ if(armO==='h')for(x=0;x<N;x++)set[r+','+x]=1; else for(y=0;y<R;y++)set[y+','+cc]=1; FX.push({ln:armO,r:r,c:cc,life:0.5}); sayW('Lightning!'); }
  if(k==='bomb'){ for(y=r-1;y<=r+1;y++)for(x=cc-1;x<=cc+1;x++)if(inb(y,x))set[y+','+x]=1; FX.push({bm:1,r:r,c:cc,life:0.55,s:1.6}); sayW('Boom!'); }
  if(k==='star2'){ for(x=0;x<N;x++)set[r+','+x]=1; for(y=0;y<R;y++)set[y+','+cc]=1; FX.push({ln:'h',r:r,c:cc,life:0.5}); FX.push({ln:'v',r:r,c:cc,life:0.5}); sayW('Double star!'); }
  if(k==='prism'){ var q=at(r,cc), col=q&&q.t>=0?q.t:tgt; for(y=0;y<R;y++)for(x=0;x<N;x++){ var z=at(y,x); if(z&&z.t===col)set[y+','+x]=1; } FX.push({rb:1,life:0.6}); sayW(COL[col][0]+'!'); }
  if(D.type==='B'){ var sent=0; Object.keys(set).forEach(function(kk){ var pp=kk.split(','), z=at(+pp[0],+pp[1]); if(z&&z.t===tgt&&!z.ch&&sent<2&&ENDS.length){ sent++; count('portal',tgt); var E=ENDS[sent%ENDS.length].e; FX.push({pt:1,x:E.c+0.5,y:E.r+0.5,life:0.7,t:tgt}); } }); }
  addChaos(5); if(boss)breakShield(); shake=0.4; snd(150,.3,'sawtooth',.1,0); hud();
  setTimeout(function(){ smash(set,null,false); setTimeout(function(){ settle(); setTimeout(function(){ resolve(); },270); },210); },220); }
 /* 💥 CAOS TOTAL: explosión + portales + gravedad automática + cristales que evolucionan + puntos extra */
 function useChaos(){ if(busy||over||chaos<100)return; busy=true; chaos=0; chaosN++; count('chaos'); if(boss){ breakShield(); breakShield(); } hud();
  var best=[3,3], bs=-1, r, cc; for(r=1;r<R-1;r++)for(cc=1;cc<N-1;cc++){ var sc=0; for(var y=0;y<R;y++)for(var x=0;x<N;x++){ if(Math.abs(y-r)<=1||Math.abs(x-cc)<=1){ if(O[y][x])sc+=2; else if(B[y][x])sc+=(B[y][x].t===tgt?2:1); } } if(sc>bs){ bs=sc; best=[r,cc]; } }
  var set={}; for(var x2=0;x2<N;x2++)for(var y2=0;y2<R;y2++)if(Math.abs(y2-best[0])<=1||Math.abs(x2-best[1])<=1)set[y2+','+x2]=1;
  FX.push({big:1,r:best[0],c:best[1],life:0.9}); shake=0.7; sayW('Total chaos!'); bubble('💥 ¡CAOS TOTAL!'); snd(120,.4,'sawtooth',.12,0); snd(70,.5,'square',.09,.05); try{ burst(90); }catch(e){} score+=500;
  var seq=['l','u','r','d'], si=0;
  setTimeout(function(){ smash(set,null,false); setTimeout(function(){ settle(); setTimeout(function(){ resolve(null,function(){ busy=true; next(); }); },260); },220); },260);
  function next(){ if(over){ busy=false; return; } if(si>=seq.length){ /* los cristales especiales evolucionan: línea → bomba, y aparecen 2 nuevos */
     for(var y3=0;y3<R;y3++)for(var x3=0;x3<N;x3++){ var z=at(y3,x3); if(z&&(z.sp==='h'||z.sp==='v')){ z.sp='b'; z.pulse=0.5; } }
     for(var k2=0,tr=0;k2<2&&tr<40;tr++){ var ry=(Math.random()*R)|0, rx=(Math.random()*N)|0, z2=at(ry,rx); if(z2&&!z2.sp&&!z2.ch&&z2.t>=0){ z2.sp=Math.random()<.5?'h':'v'; z2.pulse=0.5; k2++; } }
     bubble('✨ ¡Los cristales evolucionaron!'); snd(1500,.12,'sine',.08,0); grav='d'; hud(); busy=false; resolve(); return; }
   grav=seq[si++]; hud(); FX.push({gv:grav,life:0.5}); shift(grav); setTimeout(function(){ resolve(null,function(){ busy=true; setTimeout(next,120); }); },300); } }
 /* 🗿 guardián */
 var hurtT=0;
 function hitBoss(n){ if(!boss||n<=0)return; var d=shield>0?Math.ceil(n/2):n; bhp=Math.max(0,bhp-d); got=BHP-bhp; need=BHP; hurtT=0.6; snd(160,.08,'square',.06,0); }
 function breakShield(){ if(!boss||shield<=0||TURN==='boss')return; shield--; shbT=1; snd(1400,.08,'triangle',.08,0); bubble(shield>0?'🛡️ ¡Le rompiste un escudo! Quedan '+shield:'⚔️ ¡Escudo roto! Ahora le pegás el doble'); hud(); }
 function bossAttack(){ if(!boss||over||bhp<=0)return false; sinceAtk++; if(sinceAtk<(D.mini?4:3))return false; sinceAtk=0; var BO=D.boss, ak=BO.atk[(Math.random()*(D.mini?1:BO.atk.length))|0];
  atkT=1; shake=0.35; snd(110,.3,'sawtooth',.08,0); snd(70,.4,'square',.06,.1); var L=ATK[ak]; sayW(L[1]); bubble('<b>'+BO.n+':</b> '+L[0],2600);
  function cells(n,f){ var out=[]; for(var t=0;t<60&&out.length<n;t++){ var r=(Math.random()*R)|0, cc=(Math.random()*N)|0; if(f(r,cc)&&!out.some(function(o){return o[0]===r&&o[1]===cc;}))out.push([r,cc]); } return out; }
  var okc=function(r,cc){ var q=at(r,cc); return q&&!q.ch&&!q.sp&&!portalCell(r,cc); };
  if(ak==='chain')cells(2,okc).forEach(function(p){ B[p[0]][p[1]].ch=1; B[p[0]][p[1]].pulse=0.4; FX.push({proj:1,x:p[1]+0.5,y:p[0]+0.5,life:0.6,e:'🔗'}); });
  if(ak==='rock')cells(2,okc).forEach(function(p){ B[p[0]][p[1]]=null; O[p[0]][p[1]]={k:'rock',hp:2,max:3,pulse:0.4}; FX.push({proj:1,x:p[1]+0.5,y:p[0]+0.5,life:0.6,e:'🪨'}); });
  if(ak==='freeze')cells(3,okc).forEach(function(p){ B[p[0]][p[1]]=null; O[p[0]][p[1]]={k:'ice',hp:1,max:2,pulse:0.4}; FX.push({proj:1,x:p[1]+0.5,y:p[0]+0.5,life:0.6,e:'❄️'}); });
  if(ak==='spread')cells(2,okc).forEach(function(p){ B[p[0]][p[1]]=null; O[p[0]][p[1]]={k:'goo',hp:1,max:1,pulse:0.4}; FX.push({proj:1,x:p[1]+0.5,y:p[0]+0.5,life:0.6,e:'🟣'}); });
  if(ak==='fog')cells(7,function(r,cc){ return !!at(r,cc); }).forEach(function(p){ FOG[p[0]][p[1]]=3; });
  if(ak==='shuffle'){ busy=true; setTimeout(function(){ reshuffle(false); busy=false; },400); }
  if(ak==='steal'){ var hl=Math.round(BHP*0.12); bhp=Math.min(BHP,bhp+hl); got=BHP-bhp; healT=1.2; FX.push({pop:'+'+hl+' 💚',x:N/2,y:0.5,life:1.2,c:'#7CF29A'}); snd(700,.15,'sine',.08,0); snd(1050,.2,'sine',.08,.12); }
  settleObs(); hud(); return true; }
 /* 🤖 turno del jefe: busca jugadas; a veces elige la mejor y a veces una cualquiera (en el mini jefe es más distraído) */
 function bossTurn(){ if(over){ busy=false; return; } TURN='boss'; NTURN++; BDT=0; busy=true; hud(); bubble('🤔 Ahora juega <b>'+BO.n+'</b>…',1500);
  var opts=[]; for(var r=0;r<R;r++)for(var cc=0;cc<N;cc++)for(var k=0;k<2;k++){ var r2=r+k, c2=cc+(1-k); if(!inb(r2,c2)||fixedC(r,cc)||fixedC(r2,c2))continue; var A0=B[r][cc], Q0=B[r2][c2]; if(!A0||!Q0||A0.sp||Q0.sp||A0.t===Q0.t)continue;
   B[r][cc]=Q0; B[r2][c2]=A0; var rn=findRuns(), sc=0; rn.forEach(function(x){ sc+=x.cells.length; }); B[r][cc]=A0; B[r2][c2]=Q0; if(sc)opts.push({a:[r,cc],b:[r2,c2],s:sc}); }
  if(!opts.length){ TURN='me'; busy=false; hud(); bubble('😵 '+BO.n+' no encontró jugada. ¡Te toca!',1800); return; }
  opts.sort(function(x,y){ return y.s-x.s; }); var smart=Math.min(0.75,(D.mini?0.3:0.5)+D.w*0.04), mv=Math.random()<smart?opts[0]:opts[(Math.random()*opts.length)|0];
  CLAW={a:mv.a,b:mv.b,t0:performance.now()}; atkT=1; snd(300,.12,'triangle',.07,0); snd(240,.14,'triangle',.07,.12);
  setTimeout(function(){ if(over){ CLAW=null; busy=false; return; } var a=mv.a, b=mv.b, A1=B[a[0]][a[1]], Q1=B[b[0]][b[1]]; if(!A1||!Q1){ CLAW=null; endBossTurn(); return; }
   B[a[0]][a[1]]=Q1; B[b[0]][b[1]]=A1; A1.dr+=a[0]-b[0]; A1.dc+=a[1]-b[1]; Q1.dr+=b[0]-a[0]; Q1.dc+=b[1]-a[1]; A1.slow=Q1.slow=1; A1.pulse=0.3; snd(500,.08,'square',.05,0); snd(380,.1,'triangle',.05,.1);
   setTimeout(function(){ CLAW=null; resolve([a,b],endBossTurn); },650); },1100); }
 function endBossTurn(){ GUARDON=false; var pe0=document.getElementById('ccMePet'); if(pe0)pe0.classList.remove('guard'); if(over){ TURN='me'; return; } var did=false; try{ did=bossAttack(); }catch(e){}
  if(did){ busy=true; setTimeout(function(){ resolve(null,function(){ TURN='me'; busy=false; hud(); }); },750); } else { TURN='me'; hud(); setTimeout(function(){ if(!over&&TURN==='me'&&!busy)bubble('💪 ¡Tu turno!',1200); },300); } }
 function hitMe(n){ if(!boss||n<=0)return; if(GUARDON){ FX.push({pop:'🛡️ ¡Bloqueado!',x:N/2,y:R-0.5,life:1.1,c:'#8FD8FF'}); snd(1400,.08,'triangle',.08,0); return; } n=Math.min(Math.max(1,Math.round(n*0.6)),(D.mini?4:5+(D.w>>1))-BDT); if(n<=0)return; BDT+=n; /* el jefe pega menos que ella y tiene tope por turno: que no se frustre */ php=Math.max(0,php-n); meHurtT=0.7; shake=Math.max(shake,0.3); snd(140,.12,'sawtooth',.07,0); snd(100,.18,'square',.05,.06);
  var pe=document.getElementById('ccMePet'); if(pe){ pe.src=MEP.closed; pe.classList.add('hurt'); clearTimeout(hitMe.t); hitMe.t=setTimeout(function(){ var pe2=document.getElementById('ccMePet'); if(pe2){ pe2.src=MEP.idle; pe2.classList.remove('hurt'); } },700); }
  FX.push({pop:'−'+n+' ❤️',x:N/2,y:R-0.5,life:1.1,c:'#FF5A6E'}); }
 function settleObs(){ /* las rocas/hielo nuevos dejan huecos: se acomoda el tablero */ settle(); }
 if(boss){ need=BHP; got=0; }
 var atkT=0, BPOSE=''; function drawBoss(){ var be=document.getElementById('cdBoss');
  if(be){ var pz=bhp<=0?'ko':hurtT>0?'hit':(atkT>0||TURN==='boss')?'atk':'idle'; if(pz!==BPOSE){ BPOSE=pz; be.src=bossSrc(BO,pz); } be.classList.toggle('hurt',hurtT>0); be.classList.toggle('atk',atkT>0||TURN==='boss'); be.parentNode.classList.toggle('shield',shield>0);
   var fx=document.getElementById('cdFx'), fs=hurtT>0?'pow':healT>0?'heal':shbT>0?'shield':''; if(fx){ if(fs){ if(fx.dataset.k!==fs){ fx.dataset.k=fs; fx.src=A+'fx/'+fs+'.webp'; } fx.style.opacity=1; fx.className='cd-fx '+fs; } else fx.style.opacity=0; }
   if(hurtT>0)hurtT-=0.03; if(atkT>0)atkT-=0.03; if(healT>0)healT-=0.02; if(shbT>0)shbT-=0.02; return; }
  var bc=document.getElementById('ccBc'); if(!bc)return; var g=bc.getContext('2d'), t=performance.now(); g.clearRect(0,0,220,110);
  var pose=bhp<=0?'ko':hurtT>0?'hit':(atkT>0||TURN==='boss')?'atk':'idle', bi=img(bossSrc(BO,pose)); if(!ok(bi))bi=img(bossSrc(BO,'idle'));
  if(ok(bi)){ var bh=108, bw=bh*bi.naturalWidth/bi.naturalHeight, sh2=hurtT>0?(Math.random()-.5)*8:0, bob=Math.sin(t/400)*2, sc0=atkT>0?1+0.1*Math.sin(atkT*Math.PI):1; g.save(); g.translate(110,56); g.scale(sc0,sc0);
   if(shield>0){ g.save(); g.globalAlpha=0.55+0.15*Math.sin(t/300); g.strokeStyle='#8FD8FF'; g.lineWidth=4; g.shadowColor='#3FA9F5'; g.shadowBlur=12; g.beginPath(); g.ellipse(0,2,bw*0.55,52,0,0,7); g.stroke(); g.restore(); }
   g.drawImage(bi,-bw/2+sh2,-bh/2+bob,bw,bh); g.restore();
   if(hurtT>0){ var pw=img(A+'fx/pow.webp'); if(ok(pw)){ g.globalAlpha=Math.min(1,hurtT*2); g.drawImage(pw,140,4,60,52); g.globalAlpha=1; } }
   if(healT>0){ var he=img(A+'fx/heal.webp'); if(ok(he)){ g.globalAlpha=Math.min(1,healT); g.drawImage(he,20,10-(1.2-healT)*20,60,56); g.globalAlpha=1; } healT-=0.02; }
   if(shbT>0){ var sb=img(A+'fx/shield.webp'); if(ok(sb)){ g.globalAlpha=Math.min(1,shbT*1.5); g.drawImage(sb,150,40,56,46); g.globalAlpha=1; } shbT-=0.02; }
   if(hurtT>0)hurtT-=0.04; if(atkT>0)atkT-=0.03; } }
 /* ---------- HUD ---------- */
 var sayEl=document.getElementById('ccSay'); if(sayEl)sayEl.style.cssText='top:auto;bottom:4px;white-space:normal;width:max-content;max-width:92%;text-align:center;'; if(sayEl&&DUEL)sayEl.style.bottom=(BOTH+8)+'px';
 function bubble(t,ms){ if(!sayEl)return; sayEl.innerHTML=t; sayEl.classList.add('on'); clearTimeout(bubble.t); bubble.t=setTimeout(function(){ sayEl.classList.remove('on'); },ms||2200); }
 function hud(){ var e=document.getElementById('ccLv'); if(!e)return; e.textContent='Nivel '+level; document.getElementById('ccCo').innerHTML='<img src="'+A+'coin.webp" alt="">'+G.coins; document.getElementById('ccMv').innerHTML=boss?(TURN==='me'?'🟢 <b>¡Tu turno!</b>':'🔴 <b>Juega el jefe</b>'):MECH==='timer'?'⏱️ <b>'+Math.ceil(TLEFT)+'</b> s':'Movimientos: <b>'+moves+'</b>';
  if(boss){ var gl=document.getElementById('ccGoal'); if(!document.getElementById('ccMeHp')){ gl.classList.add('duel'); gl.innerHTML='<img id="ccMePet" class="cc-mepet" src="'+MEP.idle+'" alt=""><div class="cc-me"><b>VOS</b><div class="cc-hp me"><i id="ccMeHp"></i></div><span id="ccMeTx"></span></div>'; }
   document.getElementById('ccMeHp').style.width=Math.max(0,php/PHP*100)+'%'; document.getElementById('ccMeTx').textContent='❤️ '+php+' / '+PHP; gl.classList.toggle('wait',TURN==='boss'); }
  else { document.getElementById('ccGoal').innerHTML='<canvas id="ccGI" width="88" height="88"></canvas><div><b>'+T[0]+'</b><span>'+T[1]+(boss?'':' · <em>'+Math.min(got,need)+'/'+need+'</em>')+'</span></div>';
  var gc=document.getElementById('ccGI').getContext('2d'); if(D.type==='A'||D.type==='B'){ gem(gc,tgt,44,44,70,0,''); if(D.type==='B'){ var pi=img('img/prush/p_on.webp'); if(ok(pi))gc.drawImage(pi,50,50,38,38); } }
  else if(D.type==='D'){ gem(gc,1,44,44,70,0,'b'); } else if(D.type==='F'){ var mi=img(A+'meter.webp'); if(ok(mi))gc.drawImage(mi,8,8,72,72); else mi.onload=hud; } else if(D.type==='C'){ var oi=img(A+'ice.webp'); if(ok(oi))gc.drawImage(oi,8,8,72,72); else oi.onload=hud; } }
  var bx=document.getElementById('ccBoss'); if(boss){ document.getElementById('ccBN').textContent='❤️ '+bhp+' / '+BHP; bx.style.display='flex'; document.getElementById('ccHp').style.width=Math.max(0,bhp/BHP*100)+'%'; document.getElementById('ccSh').innerHTML=shield>0?'🛡️ Escudo: <b>'+shield+'</b> · el daño se reduce a la mitad':'⚔️ ¡Sin escudo! Pegale fuerte'; }
  if(boss){ var gb=document.getElementById('cdGuard'); if(gb){ document.getElementById('cdGN').textContent=GUARD; gb.classList.toggle('off',GUARD<1&&!GUARDON); gb.classList.toggle('arm',GUARDON); var chb=document.getElementById('cdCh'); chb.style.setProperty('--p',Math.min(100,chaos)+'%'); chb.classList.toggle('on',chaos>=100); } }
  Object.keys(PW).forEach(function(k){ var b=document.getElementById('ccP_'+k); if(b){ b.textContent=PW[k]; b.parentNode.classList.toggle('off',PW[k]<1); b.parentNode.classList.toggle('arm',ARM===k); } });
  document.getElementById('ccMeter').style.width=Math.min(100,chaos)+'%'; document.getElementById('ccPct').textContent=Math.floor(Math.min(100,chaos))+'%'; document.getElementById('ccBtn').classList.toggle('on',chaos>=100);
  [].forEach.call(document.querySelectorAll('#ccGrav button'),function(b){ b.classList.toggle('cur',b.dataset.g===grav); }); }
 /* ---------- tutorial (niveles 1–3, la primera vez): manito que muestra qué hacer ---------- */
 var TUT=tut?level:0; function tutDone(k){ if(TUT===k||(TUT===3&&k===1))TUT=0; }
 /* ---------- toques ---------- */
 function cellAt(e){ var rc=cv.getBoundingClientRect(), x=(e.clientX-rc.left-BX)/CW, y=(e.clientY-rc.top-BY)/CW; if(x<0||y<0||x>=N||y>=R)return null; return [y|0,x|0]; }
 var down=null;
 cv.onpointerdown=function(e){ if(busy||over||TURN==='boss')return; var p=cellAt(e); if(!p)return; idle=0; HINT=null;
  if(ARM){ if(O[p[0]][p[1]]&&ARM==='prism')return; firePower(p); return; } down={p:p,x:e.clientX,y:e.clientY}; try{ cv.setPointerCapture(e.pointerId); }catch(_){} };
 cv.onpointermove=function(e){ if(!down)return; var dx=e.clientX-down.x, dy=e.clientY-down.y; if(Math.hypot(dx,dy)<CW*0.32)return; var p=down.p, q=Math.abs(dx)>Math.abs(dy)?[p[0],p[1]+(dx>0?1:-1)]:[p[0]+(dy>0?1:-1),p[1]]; down=null; sel=null; if(inb(q[0],q[1]))trySwap(p,q); };
 cv.onpointerup=function(){ if(!down)return; var p=down.p; down=null; if(sel&&Math.abs(sel[0]-p[0])+Math.abs(sel[1]-p[1])===1){ var s0=sel; sel=null; trySwap(s0,p); } else sel=(sel&&sel[0]===p[0]&&sel[1]===p[1])?null:p; };
 [].forEach.call(document.querySelectorAll('#ccGrav button'),function(b){ b.onclick=function(){ setGrav(b.dataset.g); }; });
 [].forEach.call(document.querySelectorAll('#ccW button[data-p]'),function(b){ b.onclick=function(){ if(TURN==='boss'){ bubble('Esperá tu turno 🙂'); return; } armPower(b.dataset.p); }; });
 document.getElementById('ccBtn').onclick=useChaos; if(document.getElementById('cdCh')){ document.getElementById('cdCh').onclick=function(){ if(chaos<100){ bubble('🌀 Rompé cristales para cargar el caos ('+Math.floor(chaos)+'%)'); return; } useChaos(); };
  document.getElementById('cdGuard').onclick=function(){ if(busy||over||TURN!=='me')return; if(GUARDON){ bubble('🛡️ Ya tenés el escudo puesto'); return; } if(GUARD<1){ bubble('Ya usaste el escudo'); return; } GUARD--; GUARDON=true; var pe=document.getElementById('ccMePet'); if(pe)pe.classList.add('guard'); snd(900,.1,'triangle',.09,0); snd(1300,.14,'triangle',.08,.08); bubble('🛡️ ¡Escudo puesto! El próximo ataque del jefe no te hace daño',2400); hud(); }; } document.getElementById('ccMt').onclick=useChaos;
 /* ---------- dibujo ---------- */
 var last=performance.now();
 function draw(t,dt){ c.clearRect(0,0,CVW,CVH); c.save(); if(shake>0){ shake-=dt; c.translate((Math.random()-.5)*shake*22,(Math.random()-.5)*shake*22); }
  c.save(); c.shadowColor='rgba(0,0,0,.45)'; c.shadowBlur=16; var gf=c.createLinearGradient(0,BY-10,0,BY+CW*R+10); gf.addColorStop(0,'#FFE7A0'); gf.addColorStop(0.5,'#E9AE3E'); gf.addColorStop(1,'#B5741C'); c.fillStyle=gf; rrp(c,BX-8,BY-8,CW*N+16,CW*R+16,18); c.fill(); c.restore();
  c.fillStyle='#2C1868'; rrp(c,BX-3,BY-3,CW*N+6,CW*R+6,13); c.fill();
  for(var r=0;r<R;r++)for(var cc=0;cc<N;cc++){ if(O[r][cc]&&O[r][cc].k==='void')continue; var tg=c.createLinearGradient(0,BY+r*CW,0,BY+(r+1)*CW); tg.addColorStop(0,(r+cc)%2?'rgba(150,120,255,.42)':'rgba(125,95,235,.42)'); tg.addColorStop(1,'rgba(70,40,170,.42)'); c.fillStyle=tg; rrp(c,BX+cc*CW+2,BY+r*CW+2,CW-4,CW-4,CW*0.2); c.fill(); c.strokeStyle='rgba(210,190,255,.25)'; c.lineWidth=1; c.stroke(); }
  /* flecha de gravedad (sutil) */
  var gv=GV[grav]; c.save(); c.globalAlpha=0.16; c.fillStyle='#BFE8FF'; c.translate(BX+CW*N/2,BY+CW*R/2); c.rotate(Math.atan2(gv[0],gv[1])); c.beginPath(); c.moveTo(CW*1.6,0); c.lineTo(-CW*0.6,-CW*1.1); c.lineTo(-CW*0.6,CW*1.1); c.closePath(); c.fill(); c.restore();
  if(CONV>=0){ c.save(); c.fillStyle='rgba(124,242,255,.22)'; c.fillRect(BX,BY+CONV*CW,CW*N,CW); c.fillStyle='rgba(255,255,255,.55)'; c.font='900 '+Math.round(CW*0.32)+'px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; var off=(t/400%1)*CW; for(var ax=-1;ax<N;ax++)c.fillText('›',BX+ax*CW+off+CW*0.5,BY+CONV*CW+CW*0.1); c.restore(); }
  /* portales (mismo color = pareja conectada) */
  var PCOLS=['#FF9BF5','#7CF2FF','#FFD84A'];
  ENDS.forEach(function(E){ var p=E.e, pi=img(A+'p'+(E.i%3)+'.webp'), x=BX+(p.c+0.5)*CW+(p.s==='l'?-CW*0.62:p.s==='r'?CW*0.62:0), y=BY+(p.r+0.5)*CW+(p.s==='u'?-CW*0.62:p.s==='d'?CW*0.62:0), s=CW*(0.98+0.06*Math.sin(t/200)), pc=PCOLS[E.i%3];
   c.save(); c.shadowColor=pc; c.shadowBlur=16; if(ok(pi)){ c.translate(x,y); c.rotate(t/1400*(E.i%2?-1:1)); c.drawImage(pi,-s/2,-s/2,s,s); } c.restore();
   c.fillStyle=pc; c.globalAlpha=0.22+0.12*Math.sin(t/180); rrp(c,BX+p.c*CW+3,BY+p.r*CW+3,CW-6,CW-6,CW*0.18); c.fill(); c.globalAlpha=1; });
  /* obstáculos y piezas */
  var spd=dt*12;
  for(var r2=0;r2<R;r2++)for(var c2=0;c2<N;c2++){ var o=O[r2][c2], x0=BX+c2*CW, y0=BY+r2*CW;
   if(o&&o.k==='void')continue; if(o&&(o.k==='gift'||o.k==='goo')){ var gi=img(o.k==='gift'?'img/lp/chest.webp':'img/lp/ob_slime.webp'), gp=o.pulse>0?1.12:1+0.04*Math.sin(t/200); if(o.pulse>0)o.pulse-=dt; if(ok(gi))c.drawImage(gi,x0+CW*(1-gp)/2+2,y0+CW*(1-gp)/2+2,CW*gp-4,CW*gp-4); continue; }
   if(o){ var oi=img(A+(o.k==='ice'?(o.hp>=2?'ice':'ice2'):o.k==='box'?(o.hp>=2?'box':'box2'):(o.hp>=3?'rock':o.hp>=2?'rock2':'rock3'))+'.webp'), ps=o.pulse>0?1.08:1; if(o.pulse>0)o.pulse-=dt;
    c.save(); if(ok(oi))c.drawImage(oi,x0+CW*(1-ps)/2+1,y0+CW*(1-ps)/2+1,CW*ps-2,CW*ps-2); c.restore();
    if(o.k==='rock'&&o.hp<3&&!ok(oi)){ c.strokeStyle='rgba(30,20,40,.7)'; c.lineWidth=2; c.beginPath(); c.moveTo(x0+CW*0.3,y0+CW*0.2); c.lineTo(x0+CW*0.5,y0+CW*0.5); c.lineTo(x0+CW*0.4,y0+CW*0.8); if(o.hp<2){ c.moveTo(x0+CW*0.5,y0+CW*0.5); c.lineTo(x0+CW*0.8,y0+CW*0.4); } c.stroke(); } continue; }
   var q=B[r2][c2]; if(!q)continue;
   var mv0=q.dr||q.dc, spd0=spd; if(q.slow){ spd=dt*2.4; if(!q.dr&&!q.dc)q.slow=0; } if(q.dr){ var m=Math.min(Math.abs(q.dr),spd); q.dr-=Math.sign(q.dr)*m; } if(q.dc){ var m2=Math.min(Math.abs(q.dc),spd); q.dc-=Math.sign(q.dc)*m2; } if(mv0&&!q.dr&&!q.dc)q.land=0.22; spd=spd0; if(q.sc<1)q.sc=Math.min(1,q.sc+dt*3);
   var x=BX+(c2+q.dc+0.5)*CW, y=BY+(r2+q.dr+0.5)*CW, s=CW*0.94*q.sc*(q.pulse>0?1+0.18*Math.sin(q.pulse*22):1); if(q.pulse>0)q.pulse-=dt;
   if(q.t>=0&&COL[q.t]){ var gw=c.createRadialGradient(x,y,0,x,y,CW*0.55); gw.addColorStop(0,COL[q.t][2]+'66'); gw.addColorStop(1,COL[q.t][2]+'00'); c.fillStyle=gw; c.fillRect(x-CW*0.55,y-CW*0.55,CW*1.1,CW*1.1); }
   var sqx=1, sqy=1; if(q.land>0){ var lk=Math.sin((1-q.land/0.22)*Math.PI); sqx=1+0.14*lk; sqy=1-0.14*lk; q.land-=dt; }
   if(sqx!==1){ c.save(); c.translate(x,y+s*(1-sqy)/2); c.scale(sqx,sqy); c.translate(-x,-y); }
   if(sel&&sel[0]===r2&&sel[1]===c2){ c.strokeStyle='#fff'; c.lineWidth=3; rrp(c,x0+3,y0+3,CW-6,CW-6,CW*0.2); c.stroke(); s*=1.1; }
   gem(c,q.t,x,y,s,t,q.sp); if(sqx!==1)c.restore();
   if(q.cd){ var low=q.cd<=2; c.save(); c.fillStyle=low?'#FF3B5C':'#2A1660'; c.strokeStyle='#fff'; c.lineWidth=2; c.beginPath(); c.arc(x+s*0.3,y-s*0.3,s*0.24*(low?1+0.1*Math.sin(t/80):1),0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.font='900 '+Math.round(s*0.3)+'px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(q.cd,x+s*0.3,y-s*0.28); c.restore(); }
   if(q.gl===undefined)q.gl=Math.random()*9; var gph=((t/1000+q.gl)%4.5); if(gph<0.45&&!q.sp){ var gk=gph/0.45; c.save(); c.beginPath(); c.arc(x,y,s*0.46,0,7); c.clip(); c.globalAlpha=0.55*Math.sin(gk*Math.PI); c.fillStyle='#fff'; c.translate(x-s*0.7+gk*s*1.4,y); c.rotate(0.5); c.fillRect(-s*0.07,-s,s*0.14,s*2); c.restore(); }
   if(q.ch>0){ var ci=img(A+'chain.webp'); if(ok(ci)){ c.save(); c.globalAlpha=q.ch>=2?1:0.85; c.drawImage(ci,x0+CW*0.04,y0+CW*0.04,CW*0.92,CW*0.92); if(q.ch>=2){ c.translate(x0+CW/2,y0+CW/2); c.rotate(Math.PI/4); c.drawImage(ci,-CW*0.4,-CW*0.4,CW*0.8,CW*0.8); } c.restore(); } } }
  for(var rf=0;rf<R;rf++)for(var cf=0;cf<N;cf++)if(FOG[rf][cf]>0){ var fx0=BX+(cf+0.5)*CW, fy0=BY+(rf+0.5)*CW; c.save(); c.fillStyle='rgba(120,110,150,.93)'; c.beginPath(); c.arc(fx0-CW*0.18,fy0+CW*0.05,CW*0.32,0,7); c.arc(fx0+CW*0.2,fy0+CW*0.08,CW*0.3,0,7); c.arc(fx0,fy0-CW*0.15,CW*0.34,0,7); c.fill(); c.restore(); }
  /* pista y tutorial */
  if(!HINT&&TUT===1&&!busy){ HINT=hasMove(); }
  if(HINT){ var hp=0.5+0.5*Math.sin(t/160); HINT.forEach(function(h){ c.strokeStyle='rgba(255,240,120,'+(0.5+0.5*hp)+')'; c.lineWidth=3+2*hp; rrp(c,BX+h[1]*CW+3,BY+h[0]*CW+3,CW-6,CW-6,CW*0.2); c.stroke(); });
   if(TUT===1){ var h0=HINT[0], h1=HINT[1], k=(t/900)%1, hx=BX+(h0[1]+(h1[1]-h0[1])*k+0.7)*CW, hy=BY+(h0[0]+(h1[0]-h0[0])*k+0.8)*CW; c.font=Math.round(CW*0.9)+'px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('👆',hx,hy); } }
  if(CLAW){ /* 🫳 dueño 2/12: el jefe MUEVE cristales: la mano mágica baja, agarra un cristal y lo cambia con su vecino (se ve el intercambio) */
   var el=t-CLAW.t0, oi=img(A+'fx/orb.webp'), pa=CLAW.a, pb=CLAW.b, ox, oy, sx0=BX+N*0.5*CW, sy0=BY-0.6*CW;
   var ax=BX+(pa[1]+0.5)*CW, ay=BY+(pa[0]+0.5)*CW, bx3=BX+(pb[1]+0.5)*CW, by3=BY+(pb[0]+0.5)*CW;
   if(el<700){ var k1=el/700, e1=1-Math.pow(1-k1,3); ox=sx0+(ax-sx0)*e1; oy=sy0+(ay-sy0)*e1; }
   else if(el<1100){ ox=ax; oy=ay+Math.sin(el/60)*2; }
   else { var k2=Math.min(1,(el-1100)/450); ox=ax+(bx3-ax)*k2; oy=ay+(by3-ay)*k2; }
   [pa,pb].forEach(function(h,hi){ if(hi===1&&el<700)return; c.save(); c.strokeStyle='rgba(255,90,200,'+(0.6+0.4*Math.sin(t/90))+')'; c.lineWidth=5; c.shadowColor='#FF3BC8'; c.shadowBlur=16; rrp(c,BX+h[1]*CW+2,BY+h[0]*CW+2,CW-4,CW-4,CW*0.22); c.stroke(); c.restore(); });
   if(el>=700&&el<1100){ c.save(); c.globalAlpha=0.9; c.fillStyle='#fff'; c.font='900 '+Math.round(CW*0.5)+'px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; var dx=pb[1]-pa[1], dy=pb[0]-pa[0]; c.fillText(dx>0?'➡':dx<0?'⬅':dy>0?'⬇':'⬆',(ax+bx3)/2,(ay+by3)/2); c.restore(); }
   if(ok(oi)){ c.save(); c.translate(ox,oy); c.rotate(t/200); c.globalAlpha=0.75; c.drawImage(oi,-CW*0.62,-CW*0.62,CW*1.24,CW*1.24); c.restore(); }
   c.save(); c.font=Math.round(CW*0.7)+'px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🫳',ox,oy-CW*0.45); c.restore(); }
  if(TURN==='boss'){ c.save(); c.strokeStyle='rgba(255,59,92,'+(0.35+0.25*Math.sin(t/140))+')'; c.lineWidth=5; rrp(c,BX-3,BY-3,CW*N+6,CW*R+6,13); c.stroke(); c.restore(); }
  if(chaos>=100&&!busy){ c.save(); c.strokeStyle='rgba(255,111,224,'+(0.5+0.4*Math.sin(t/120))+')'; c.lineWidth=6; c.shadowColor='#FF6FE0'; c.shadowBlur=20; rrp(c,BX-4,BY-4,CW*N+8,CW*R+8,14); c.stroke(); c.restore(); }
  if(ARM){ c.save(); c.strokeStyle='rgba(255,228,92,'+(0.4+0.3*Math.sin(t/150))+')'; c.lineWidth=4; rrp(c,BX-2,BY-2,CW*N+4,CW*R+4,12); c.stroke(); c.restore(); }
  /* efectos */
  FX=FX.filter(function(f){ f.life-=dt; if(f.life<=0)return false;
   if(f.beam){ var bk=Math.min(1,(0.45-f.life)/0.15), ax=BX+f.x0*CW, ay=BY+f.y0*CW, bx2=BX+f.x1*CW, by2=BY+f.y1*CW, ex=ax+(bx2-ax)*bk, ey=ay+(by2-ay)*bk; c.save(); c.globalAlpha=Math.min(1,f.life*3); c.strokeStyle=f.c; c.lineWidth=CW*0.16; c.lineCap='round'; c.shadowColor=f.c; c.shadowBlur=18;
    c.beginPath(); c.moveTo(ax,ay); for(var bs=1;bs<=6;bs++){ var kk=bs/6; c.lineTo(ax+(ex-ax)*kk+(bs<6?(Math.random()-.5)*CW*0.35:0),ay+(ey-ay)*kk+(bs<6?(Math.random()-.5)*CW*0.35:0)); } c.stroke(); c.strokeStyle='#fff'; c.lineWidth=CW*0.05; c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey,CW*0.22,0,7); c.fill(); c.restore(); return true; }
   if(f.zap){ var zk=1-f.life/0.6; c.save(); c.globalAlpha=Math.min(1,f.life*3); var zx=BX+(f.x+(N/2-f.x)*zk)*CW, zy=BY+(f.y+((f.ty!=null?f.ty:-2)-f.y)*zk)*CW; c.fillStyle=f.ty>0?'#FF5A6E':'#FFE45C'; c.shadowColor=f.ty>0?'#B8202F':'#FF6FE0'; c.shadowBlur=14; starP(c,zx,zy,CW*0.2,CW*0.08,5); c.fill(); c.restore(); return true; }
   if(f.proj){ var pk2=1-f.life/0.6; c.save(); c.font=Math.round(CW*0.7)+'px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle='#000'; c.fillText(f.e,BX+(N/2+(f.x-N/2)*pk2)*CW,BY+(-1.5+(f.y+1.5)*pk2)*CW); c.restore(); return true; }
   if(f.fall){ var fk=1-f.life/0.8; c.save(); c.globalAlpha=Math.min(1,f.life*2); c.fillStyle='#FFF6A0'; c.shadowColor='#FFE45C'; c.shadowBlur=16; starP(c,BX+f.x*CW,BY+(f.y-3+fk*3)*CW,CW*0.3,CW*0.12,5); c.fill(); c.restore(); return true; }
   if(f.ln){ c.save(); c.globalAlpha=Math.min(1,f.life*2.2); c.fillStyle='rgba(190,235,255,.85)'; c.shadowColor='#7CF2FF'; c.shadowBlur=16; if(f.ln==='h')c.fillRect(BX,BY+(f.r+0.38)*CW,CW*N,CW*0.24); else c.fillRect(BX+(f.c+0.38)*CW,BY,CW*0.24,CW*R); c.restore(); return true; }
   if(f.bm){ var k1=1-f.life/0.55; c.save(); c.globalAlpha=Math.max(0,1-k1); var gx=BX+(f.c+0.5)*CW, gy=BY+(f.r+0.5)*CW, rad=Math.max(1,CW*f.s*(0.5+k1)), rg=c.createRadialGradient(gx,gy,0,gx,gy,rad); rg.addColorStop(0,'rgba(255,245,170,.95)'); rg.addColorStop(0.5,'rgba(255,130,80,.7)'); rg.addColorStop(1,'rgba(255,60,120,0)'); c.fillStyle=rg; c.beginPath(); c.arc(gx,gy,rad,0,7); c.fill(); c.restore(); return true; }
   if(f.big){ var k2=1-f.life/0.9; c.save(); c.globalAlpha=Math.max(0,1-k2); c.fillStyle='rgba(255,180,255,.7)'; c.fillRect(BX,BY+(f.r-1)*CW,CW*N,CW*3); c.fillRect(BX+(f.c-1)*CW,BY,CW*3,CW*R); gem(c,0,BX+(f.c+0.5)*CW,BY+(f.r+0.5)*CW,CW*(1.2+k2*2),t,'p'); c.restore(); return true; }
   if(f.rb){ c.save(); c.globalAlpha=f.life; c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(BX,BY,CW*N,CW*R); c.restore(); return true; }
   if(f.gv){ var vv=GV[f.gv]; c.save(); c.globalAlpha=Math.min(1,f.life*2); c.strokeStyle='rgba(190,240,255,.8)'; c.lineWidth=3; for(var i=0;i<8;i++){ var lx=BX+((i*37)%N+0.5)*CW, ly=BY+((i*53)%R+0.5)*CW, off=(1-f.life/0.6)*CW*1.5; c.beginPath(); c.moveTo(lx+vv[1]*(off-CW*0.6),ly+vv[0]*(off-CW*0.6)); c.lineTo(lx+vv[1]*off,ly+vv[0]*off); c.stroke(); } c.restore(); return true; }
   if(f.sw){ c.save(); c.translate(BX+f.x*CW,BY+f.y*CW); c.rotate(t/120); c.globalAlpha=Math.min(1,f.life*2); c.strokeStyle='#FF9BF5'; c.lineWidth=3; c.beginPath(); for(var j=0;j<24;j++){ var a3=j*0.5, rr3=j*CW*0.03*(f.life/0.6+0.3); c.lineTo(Math.cos(a3)*rr3,Math.sin(a3)*rr3); } c.stroke(); c.restore(); return true; }
   if(f.pt){ c.save(); c.globalAlpha=Math.min(1,f.life*2); gem(c,f.t,BX+f.x*CW,BY+f.y*CW,CW*0.8*f.life/0.7,t,''); c.restore(); return true; }
   if(f.sh){ f.x+=f.vx*dt; f.y+=f.vy*dt; f.vy+=12*dt; f.rot+=f.vr*dt; c.save(); c.globalAlpha=Math.min(1,f.life*2); c.translate(BX+f.x*CW,BY+f.y*CW); c.rotate(f.rot); c.fillStyle=f.c; var z=CW*f.s; c.beginPath(); c.moveTo(0,-z); c.lineTo(z*0.8,z*0.6); c.lineTo(-z*0.7,z*0.5); c.closePath(); c.fill(); c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.moveTo(0,-z); c.lineTo(z*0.3,0); c.lineTo(-z*0.2,0); c.fill(); c.restore(); return true; }
   if(f.fl){ var fk=1-f.life/0.28; c.save(); c.globalAlpha=1-fk; c.fillStyle='#fff'; c.shadowColor=f.c; c.shadowBlur=20; c.beginPath(); c.arc(BX+f.x*CW,BY+f.y*CW,CW*(0.3+fk*0.5),0,7); c.fill(); c.restore(); return true; }
   if(f.st){ var sk=f.life; c.save(); c.globalAlpha=Math.min(1,sk*2); c.translate(BX+f.x*CW,BY+(f.y-(0.9-sk))*CW); c.rotate(t/200); c.fillStyle='#FFF6A0'; c.shadowColor='#FFE45C'; c.shadowBlur=8; starP(c,0,0,CW*0.16,CW*0.06,4); c.fill(); c.restore(); return true; }
   if(f.ring){ var rk=1-f.life/0.5; c.save(); c.globalAlpha=1-rk; c.strokeStyle='#fff'; c.lineWidth=6*(1-rk)+1; c.shadowColor='#FFE45C'; c.shadowBlur=14; c.beginPath(); c.arc(BX+f.x*CW,BY+f.y*CW,CW*(0.5+rk*3),0,7); c.stroke(); c.restore(); return true; }
   if(f.pop){ c.save(); c.globalAlpha=Math.min(1,f.life*2); c.font='900 '+Math.round(CW*0.55)+'px "EQ Baloo",sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=5; c.strokeStyle='#4A1E9A'; var py=BY+(f.y-(0.9-f.life)*1.2)*CW; c.strokeText(f.pop,BX+f.x*CW,py); c.fillStyle=f.c; c.fillText(f.pop,BX+f.x*CW,py); c.restore(); return true; }
   if(f.word){ var wk=1-f.life/1.1, sc2=wk<0.2?0.4+wk*3.6:1+0.05*Math.sin(t/60); c.save(); c.globalAlpha=Math.min(1,f.life*2.5); c.translate(BX+CW*N/2,BY+CW*R*0.42); c.scale(sc2,sc2); c.rotate(-0.06); c.font='900 '+Math.round(CW*1.05)+'px "EQ Baloo",sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=10; c.strokeStyle='#5A1E9A'; c.strokeText(f.word,0,0); var wg=c.createLinearGradient(0,-CW*0.5,0,CW*0.5); wg.addColorStop(0,'#FFF6A0'); wg.addColorStop(1,'#FFB020'); c.fillStyle=wg; c.fillText(f.word,0,0); c.restore(); return true; }
   f.x+=f.vx*dt; f.y+=f.vy*dt; f.vy+=6*dt; c.globalAlpha=Math.min(1,f.life*2); c.fillStyle=f.c; c.beginPath(); c.arc(BX+f.x*CW,BY+f.y*CW,CW*0.06,0,7); c.fill(); c.globalAlpha=1; return true; });
  c.restore(); }
 function loop(t){ if(!GAME.on)return; var dt=Math.min(0.05,(t-last)/1000); last=t; if(MECH==='timer'&&!over&&!PAUSE){ var tl0=Math.ceil(TLEFT); TLEFT=Math.max(0,TLEFT-dt); if(Math.ceil(TLEFT)!==tl0){ hud(); if(TLEFT<=10&&TLEFT>0)snd(900,.05,'square',.04,0); } if(TLEFT<=0&&!busy){ over=true; setTimeout(lose,500); } } if(!busy&&!over){ idle+=dt; if(idle>9&&!HINT)HINT=hasMove(); } if(boss)drawBoss(); draw(t,dt); GAME.raf=requestAnimationFrame(loop); }
 /* ---------- fin del nivel ---------- */
 function win(){ RUN--; if(boss){ delete G.bl[level]; moves=Math.round(php/PHP*10); MOVES0=10; } if(MECH==='timer'){ moves=Math.round(TLEFT/4); MOVES0=19; } var stars=moves>=Math.max(4,Math.round(MOVES0*0.3))?3:moves>=Math.max(2,Math.round(MOVES0*0.12))?2:1, prev=G.st[level]||0, rec=stars>prev, coins=40+stars*20+moves*5, pts=score+moves*50;
  if(rec)G.st[level]=stars; G.max=Math.max(G.max,level+1); G.lv=G.max; G.coins+=coins; G.best=Math.max(G.best||0,pts); save();
  var wn=D.w+1, wp=D.k, pet=''; try{ pet=buddyImg('happy'); }catch(e){}
  var el=document.createElement('div'); el.className='lp-card-ov cc-win';
  el.innerHTML='<div class="cw-box"><div class="cw-lv">Nivel '+level+'</div><div class="cw-rib">'+(boss?'¡GANASTE EL DUELO!':'¡NIVEL COMPLETADO!')+'</div>'
   +'<div class="cw-stars">'+[1,2,3].map(function(i){ return '<b class="'+(i<=stars?'on':'')+'" style="animation-delay:'+(0.25*i)+'s"><img src="'+A+'star.webp" alt=""></b>'; }).join('')+'</div>'+(rec&&prev>0?'<div class="cw-rec">👑 NUEVO RÉCORD</div>':'')
   +'<div class="cw-mid"><img class="cw-pet" src="'+pet+'" alt="">'+(boss?'<img class="cw-chest" src="'+bossSrc(BO,'ko')+'" alt="">':'<img class="cw-chest" src="'+A+'chest.webp" alt="">')+'</div>'
   +'<div class="cw-row"><div><span><img class="cw-ic" src="'+A+'coin.webp" alt=""></span><b>+'+coins+'</b><small>monedas</small></div><div><span>⭐</span><b>'+pts+'</b><small>puntos</small></div></div>'
   +(boss?'<div class="cw-stat">Vida que te quedó: <b>❤️ '+php+' / '+PHP+'</b></div>':'<div class="cw-stat">Movimientos que sobraron: <b>'+moves+'</b> · Caos usado: <b>'+chaosN+'</b></div>')
   +'<div class="cw-world"><span>🏰 MUNDO '+wn+' · '+wp+'/10</span><div class="cw-bar"><i style="width:'+(wp/10*100)+'%"></i></div></div>'
   +'<button class="cw-go" id="cwGo">CONTINUAR ▶</button><button class="cw-re" id="cwRe">🔁 REPETIR</button></div>';
  document.getElementById('ccW').appendChild(el); try{ sWin(); burst(110); }catch(e){}
  setTimeout(function(){ sayW(boss?'You won the duel!':'Level complete! '+T[0]); },350);
  [1,2,3].forEach(function(i){ if(i<=stars)setTimeout(function(){ snd(700+i*200,.12,'triangle',.12,0); },250*i+200); });
  document.getElementById('cwGo').onclick=function(){ if(RUN<=0){ noRuns(); return; } play(level+1); }; document.getElementById('cwRe').onclick=function(){ if(RUN<=0){ noRuns(); return; } play(level); }; }
 function lose(){ var el=document.createElement('div'); el.className='lp-card-ov cc-win'; var can=!extraUsed&&G.coins>=100; if(boss){ G.bl[level]=(G.bl[level]||0)+1; save(); }
  el.innerHTML=(boss?'<div class="cw-box"><div class="cw-rib">¡Esta vez ganó el jefe!</div><div class="cw-mid"><img class="cw-chest" src="'+bossSrc(BO,'atk')+'" alt=""></div><div class="cw-row"><div><b>Le quedaban ❤️ '+bhp+'</b><small>¡La próxima arranca con menos vida! 💪</small></div></div>':'<div class="cw-box"><div class="cw-rib">¡Sin movimientos!</div><div class="cw-row"><div><b>'+T[1]+'</b><small>Te faltan '+Math.max(0,need-got)+'</small></div></div>')
   +(can?'<button class="cw-go" id="cwMore">+5 movimientos · 100 🪙</button>':'')+'<button class="'+(can?'cw-re':'cw-go')+'" id="cwRe">🔁 Reintentar</button><button class="cw-re" id="cwMap">🗺️ Mapa</button><div class="cw-stat">Tenés 🪙 '+G.coins+' monedas</div></div>';
  document.getElementById('ccW').appendChild(el); try{ sBad(); }catch(e){} sayW('Almost!');
  var m=document.getElementById('cwMore'); if(m){ if(MECH==='timer')m.textContent='+20 segundos · 100 🪙'; if(boss)m.textContent='+15 ❤️ de vida · 100 🪙'; m.onclick=function(){ G.coins-=100; if(boss){ G.bl[level]=Math.max(0,(G.bl[level]||1)-1); php=Math.min(PHP,php+15); TURN='me'; busy=false; } save(); extraUsed=true; if(boss){} else if(MECH==='timer')TLEFT+=20; else moves+=5; over=false; el.remove(); hud(); bubble(boss?'❤️ ¡+15 de vida! Seguí peleando':MECH==='timer'?'🪙 ¡+20 segundos!':'🪙 ¡+5 movimientos!'); }; }
  document.getElementById('cwRe').onclick=function(){ RUN--; if(RUN<=0){ noRuns(); return; } play(level); }; document.getElementById('cwMap').onclick=function(){ RUN--; if(RUN<=0){ noRuns(); return; } worldMap(); }; }
 window.__cc={B:B,O:O,state:function(){ return {turn:TURN,php:php,PHP:PHP,bhp:bhp,BHP:BHP,level:level,type:D.type,got:got,need:need,moves:moves,chaos:chaos,busy:busy,over:over,grav:grav,tgt:tgt,pairs:PAIRS.length,run:RUN}; },swap:trySwap,grav:setGrav,
  chaos:function(){ chaos=100; useChaos(); },move:hasMove,runs:findRuns,power:function(k,p){ ARM=k; firePower(p); },full:function(){ for(var r=0;r<R;r++)for(var cc=0;cc<N;cc++)if(!O[r][cc]&&!B[r][cc])return false; return true; }};
 if(boss){ ['idle','atk','hit','ko'].forEach(function(k){ img(bossSrc(BO,k)); }); ['orb','pow','heal','shield'].forEach(function(k){ img(A+'fx/'+k+'.webp'); }); }
 hud(); GAME.stop(); GAME.on=true; GAME.raf=requestAnimationFrame(loop);
 setTimeout(function(){ sayW(T[0],0.9); var tip={1:'💎 Deslizá un cristal hacia su vecino para alinear 3 iguales',2:'🌀 Tocá ◀ para correr las filas a la izquierda: los cristales '+COL[tgt][1]+'s que lleguen al portal, ¡entran!',3:'✨ 4 en línea = cristal de línea · L o T = bomba · 5 = prisma arcoíris'}[level];
  if(D.type==='C'&&level<=8)tip='🧊 Rompé los obstáculos haciendo combinaciones al lado'; if(D.type==='F'&&level<=5)tip='💥 Cada cristal roto carga el Medidor de Caos. ¡Llenalo y tocá ¡CAOS!'; if(boss)tip='⚔️ Duelo por turnos: jugás vos, juega el jefe. ¡No le dejes combinaciones armadas!';
  if(level===7)tip='🌀 Portales conectados: lo que entra por un portal sale por el otro del mismo color';
  if(MECH)tip=MECHI[MECH][0]+' '+MECHI[MECH][2]; bubble(tip||T[1],4200); },400);
 var PAUSE=false;
 (function intro(){ var wrap=document.getElementById('ccW'), el=null;
  if(boss){ PAUSE=true; el=document.createElement('div'); el.className='lp-card-ov cc-intro'; el.innerHTML='<div class="ci-box boss"><div class="ci-tag">'+(D.big?'⚠️ ¡JEFE!':D.k===5?'⚠️ MINI JEFE':'⚔️ ¡DUELO!')+'</div><img src="'+bossSrc(BO,'atk')+'" alt=""><b>'+D.boss.n+'</b><span>Ataques: '+D.boss.atk.slice(0,D.mini?1:9).map(function(a){ return ATK[a][0].split(' ')[0]; }).join(' ')+'</span><small>⚔️ Duelo por turnos: jugás vos y después él. Lo que rompe cada uno le baja la vida al otro. Poderes y combos le rompen el escudo 🛡️</small><button class="cw-go">⚔️ ¡A PELEAR!</button></div>';
   snd(110,.5,'sawtooth',.1,0); snd(80,.6,'square',.08,.2); setTimeout(function(){ sayW(BO.hi||'You cannot beat me!'); },400); }
  else if(MECH&&!(G.seen||{})[MECH]){ PAUSE=true; if(!G.seen)G.seen={}; G.seen[MECH]=1; save(); el=document.createElement('div'); el.className='lp-card-ov cc-intro'; el.innerHTML='<div class="ci-box"><div class="ci-tag">✨ ¡NUEVO!</div><div class="ci-ic">'+MECHI[MECH][0]+'</div><b>'+MECHI[MECH][1]+'</b><small>'+MECHI[MECH][2]+'</small><button class="cw-go">¡Dale! ▶</button></div>'; snd(880,.1,'triangle',.1,0); snd(1320,.14,'triangle',.1,.1); }
  if(el){ wrap.appendChild(el); el.querySelector('button').onclick=function(){ el.remove(); PAUSE=false; last=performance.now(); }; } })();
}
})();
