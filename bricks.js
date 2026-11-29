/* 🧱 BRICK BREAKER (antes "Ladrillos Mágicos", Sala de Juegos): rompé los ladrillos con la pelota; cada ladrillo esconde una palabra en inglés.
   - Niveles sin fin: empieza fácil y sube de a poco (más filas y columnas, ladrillos duros, de metal, filas que se mueven).
   - Fondo siempre OSCURO que cambia de temática con cada nivel (THEMES, dibujados en código y animados).
   - PODERES: caen al azar de algunos ladrillos (hay que atraparlos) o se usan desde los botones de abajo.
     Se compran con 💎 antes de jugar (S.brk.inv = {id: cantidad}). PARA SUMAR: agregar en POW.
   - Cada partida usa 1 🔮 y no da gemas (la Sala ya es el premio). Progreso: S.brk = {lv, best, inv}. */
(function(){
var POW=[
 {id:'multi',e:'🟠',n:'Más pelotas',d:'+2 pelotas',p:20,c:'#FF9FC6'},
 {id:'wide',e:'↔️',n:'Paleta larga',d:'12 segundos',p:15,c:'#57C4A6'},
 {id:'fire',e:'🔥',n:'Bola de fuego',d:'atraviesa todo · 8 s',p:35,c:'#FF7A3C'},
 {id:'laser',e:'⚡',n:'Rayos',d:'la paleta dispara · 8 s',p:40,c:'#FFE14D'},
 {id:'slow',e:'🐢',n:'Cámara lenta',d:'10 segundos',p:15,c:'#7FC4F2'},
 {id:'shield',e:'🛡️',n:'Escudo',d:'salva una pelota',p:25,c:'#9FE3FF'},
 {id:'magnet',e:'🧲',n:'Imán',d:'la pelota se pega · 10 s',p:20,c:'#C9A0FF'},
 {id:'bomb',e:'💣',n:'Bomba',d:'explota alrededor',p:30,c:'#FF5A5A'},
 {id:'giant',e:'🔵',n:'Pelota gigante',d:'rompe todo de un golpe · 10 s',p:35,c:'#7FD3FF'}
];
var THEMES=[
 {id:'space',n:'Espacio profundo',top:'#0B1240',bot:'#2A2A86',fx:'stars'},
 {id:'ocean',n:'Océano profundo',top:'#021A33',bot:'#05456B',fx:'bubbles'},
 {id:'forest',n:'Bosque de noche',top:'#06160F',bot:'#123A26',fx:'fireflies'},
 {id:'volcano',n:'Volcán',top:'#1A0505',bot:'#5A140A',fx:'embers'},
 {id:'neon',n:'Ciudad neón',top:'#0A0420',bot:'#2B0B4A',fx:'grid'},
 {id:'aurora',n:'Aurora polar',top:'#020C1C',bot:'#0D2D4A',fx:'aurora'},
 {id:'candy',n:'Golosinas de noche',top:'#1E0626',bot:'#4A1450',fx:'sprinkles'},
 {id:'castle',n:'Castillo encantado',top:'#0E0A1E',bot:'#2E1F48',fx:'bats'}
];
window.BRK_POW=POW; window.BRK_THEMES=THEMES;
function st(){ if(!S.brk)S.brk={lv:1,best:1}; if(!S.brk.inv)S.brk.inv={}; return S.brk; }
/* 🎨 NIVELES DIBUJO: ladrillos que forman un dibujo (12 de ancho). Letras = color: R rojo, O naranja, Y amarillo, G verde, B azul,
   C celeste, P violeta, K rosa, W blanco. Salen en los niveles impares desde el 3. PARA SUMAR: agregar en ART. */
var ART=[
 {n:'Corazón',e:'❤️',m:['..RR....RR..','.RRRR..RRRR.','RRRRRRRRRRRR','RRRRRRRRRRRR','.RRRRRRRRRR.','..RRRRRRRR..','...RRRRRR...','....RRRR....','.....RR.....']},
 {n:'Marcianito',e:'👾',m:['..G......G..','...G....G...','..GGGGGGGG..','.GG.GGGG.GG.','GGGGGGGGGGGG','G.GGGGGGGG.G','G.G......G.G','...GG..GG...']},
 {n:'Hongo',e:'🍄',m:['....RRRR....','..RRWWRRRR..','.RRWWWRRWWR.','RRRRRRRWWWRR','RWWRRRRRRRRR','RWWWRRRRWWRR','.RRRRRRRRRR.','...YYYYYY...','...YYYYYY...','....YYYY....']},
 {n:'Estrella',e:'⭐',m:['.....YY.....','.....YY.....','....YYYY....','YYYYYYYYYYYY','.YYYYYYYYYY.','..YYYYYYYY..','..YYYYYYYY..','.YYYY..YYYY.','.YY......YY.']},
 {n:'Carita feliz',e:'😊',m:['...YYYYYY...','..YYYYYYYY..','.YYBYYYYBYY.','.YYBYYYYBYY.','.YYYYYYYYYY.','.YRYYYYYYRY.','..YRRRRRRY..','...YYYYYY...']},
 {n:'Casita',e:'🏠',m:['.....RR.....','....RRRR....','...RRRRRR...','..RRRRRRRR..','.RRRRRRRRRR.','..WWWWWWWW..','..WCCWWCCW..','..WCCWWCCW..','..WWWOOWWW..','..WWWOOWWW..']},
 {n:'Árbol',e:'🌳',m:['.....GG.....','...GGGGGG...','..GGGKGGGG..','.GGGGGGGKGG.','.GKGGGGGGGG.','..GGGGGKGG..','....OOOO....','.....OO.....','.....OO.....']},
 {n:'Pez',e:'🐟',m:['....CCCC....','..CCCCCCC..C','.CWCCCCCCCCC','CCCCCCCCCCC.','CCCCCCCCCCC.','.CCCCCCCCCCC','..CCCCCCC..C','....CCCC....']},
 {n:'Gatito',e:'🐱',m:['.P........P.','.PP......PP.','.PPPPPPPPPP.','PPWPPPPPPWPP','PPPPPKKPPPPP','PPPPPPPPPPPP','.PPPWPPWPPP.','..PPPPPPPP..']},
 {n:'Cohete',e:'🚀',m:['.....RR.....','....WWWW....','....WCCW....','....WCCW....','....WWWW....','...RWWWWR...','..RRWWWWRR..','..R.OOOO.R..','.....YY.....','.....YY.....']},
 {n:'Corona',e:'👑',m:['Y....Y....Y.','YY..YYY..YY.','YYYYYYYYYYY.','YRYYCYYGYYY.','YYYYYYYYYYY.','YYYYYYYYYYY.']},
 {n:'Mariposa',e:'🦋',m:['PP........PP','PPP.B..B.PPP','PPPP.BB.PPPP','PKPPPBBPPPKP','.PPPPBBPPPP.','..PPPBBPPP..','.PPP.BB.PPP.','PP...BB...PP']},
 {n:'Muñeco de nieve',e:'⛄',m:['....WWWW....','...WBWWBW...','...WWOOWW...','....WWWW....','..WWWWWWWW..','.WWWWBWWWWW.','.WWWWBWWWWW.','..WWWWWWWW..']},
 {n:'Helado',e:'🍦',m:['....KKKK....','...KKWKKK...','..KKKKKKWK..','..KWKKKKKK..','...OOOOOO...','....OOOO....','.....OO.....']},
 {n:'Fantasmita',e:'👻',m:['....WWWW....','..WWWWWWWW..','.WWWWWWWWWW.','.WWBBWWBBWW.','.WWBBWWBBWW.','.WWWWWWWWWW.','.WWWWKKWWWW.','.WWWWWWWWWW.','.WW.WW.WW.W.']},
 {n:'Sandía',e:'🍉',m:['GGGGGGGGGGGG','.GRRRRRRRRG.','.GRRBRRBRRG.','..GRRRRRRG..','..GRRBRRRG..','...GRRRRG...','....GGGG....']},
 {n:'Arcoíris',e:'🌈',m:['...RRRRRR...','..RROOOORR..','.ROOYYYYOOR.','ROYYGGGGYYOR','OYGGCCCCGGYO','YGCC....CCGY','GC........CG']},
 {n:'Dinosaurio',e:'🦖',m:['......GGGG..','.....GGWGGG.','.....GGGGGG.','.....GGG....','G...GGGGGG..','GG.GGGGGG...','.GGGGGGGG...','..GGGGGG....','...G...G....','...GG..GG...']}
];
var ACOL={R:['#FF4A6E','#D61E48'],O:['#FFB21E','#F07A0A'],Y:['#FFD43B','#E0A800'],G:['#7DDA2A','#4FA80F'],B:['#3D6BFF','#2343C8'],C:['#29B8F7','#0E86D6'],P:['#B04DF5','#7E24D6'],K:['#FF7AD0','#D43FA0'],W:['#F4F6FF','#BCC6E0']};
function artOf(lv){ return lv>=3&&lv%2===1?ART[((lv-3)/2)%ART.length]:null; }
window.BRK_ART=ART;
function theme(lv){ return THEMES[(lv-1)%THEMES.length]; }
function powById(id){ return POW.find(function(p){return p.id===id;}); }

/* 🏠 pantalla previa: nivel, temática y tienda de poderes */
window.startBricksArcade=function(){ var B=st(); ARCADE_RET=true; GAME.stop(); show('s-game'); var lv=Math.max(B.lv||1,B.best||1), T=theme(lv); /* siempre el nivel actual: sin elegir niveles anteriores (dueño 29/11) */
 try{ mgSetup('🧱 Brick Breaker'); }catch(e){} document.getElementById('s-game').classList.add('bk'); document.body.classList.add('bk-narr-top'); document.getElementById('gTitle').textContent='🧱 Brick Breaker'; gScore('🔮'+(S.crys||0));
 var host=document.getElementById('gameHost');
 function draw(){ host.innerHTML='<div class="bk-lobby" style="--t1:'+T.top+';--t2:'+T.bot+'"><div class="gs-cover" style="background-image:url(img/ui/cover_bricks_v2.webp)"><h2>Brick Breaker</h2></div><div class="bk-lv"><small>Nivel</small><b>'+lv+'</b><span>'+T.n+(artOf(lv)?' · '+artOf(lv).e+' '+artOf(lv).n:'')+'</span></div>'
   +'<button class="btn teal bk-go" id="bkGo">¡Jugar el nivel '+lv+'! · 1 🔮</button>'
   +'<div class="bk-sh"><div class="bk-sh-h">⚡ Poderes <small>Tenés 💎 '+(S.gems||0)+' · tocá para comprar</small></div><div class="bk-sh-g">'
   +POW.map(function(p){ var n=B.inv[p.id]||0; return '<button class="bk-pw'+((S.gems||0)<p.p?' poor':'')+'" data-id="'+p.id+'" style="--c:'+p.c+'"><b>'+p.e+'</b><span>'+p.n+'</span><small>'+p.d+'</small><em>💎 '+p.p+'</em>'+(n?'<i>'+n+'</i>':'')+'</button>'; }).join('')
   +'</div><div class="bk-tip">🔤 Rompé los <b>ladrillos dorados</b>: sueltan letras. ¡Atrapalas para armar la palabra del dibujo y ganá un poder! ✨</div></div>'
   +'<div class="bk-spd"><div class="bk-spd-h">🕹️ Velocidad de las flechas ⬅️ ➡️ <b id="bkSpdV">'+(B.spd||6)+'</b></div><div class="bk-spd-r"><span>🐢</span><div class="bk-spd-t"><input type="range" id="bkSpd" min="1" max="10" step="1" value="'+(B.spd||6)+'"><i style="left:'+((5-1)/9*100)+'%" title="referencia"></i><small style="left:'+((5-1)/9*100)+'%">antes</small></div><span>🐇</span></div></div>'
   +'</div>';
  host.querySelectorAll('.bk-pw').forEach(function(b){ b.onclick=function(){ var p=powById(b.dataset.id);
   if((S.gems||0)<p.p){ try{sBad();}catch(e){} toast('Te faltan '+(p.p-(S.gems||0))+' 💎 para '+p.n+'. ¡Estudiá para ganar más!'); return; }
   S.gems-=p.p; B.inv[p.id]=(B.inv[p.id]||0)+1; save(); try{sGood();burst(16);}catch(e){} toast(p.e+' ¡Compraste '+p.n+'!'); draw(); }; });
  var sl=document.getElementById('bkSpd'); if(sl)sl.oninput=function(){ B.spd=+sl.value; document.getElementById('bkSpdV').textContent=sl.value; save(); };
  document.getElementById('bkGo').onclick=function(){ if((S.crys||0)<1){ try{sBad();}catch(e){} toast('Necesitás 🔮. ¡Estudiá un poco para ganar cristales!'); return; } S.crys--; save(); play(lv); }; }
 draw(); };

/* 🎮 el juego */
function play(level){ var B=st(), T=theme(level); GAME.stop(); GAME.on=true; ARCADE_RET=true;
 document.getElementById('gTitle').textContent='🧱 Nivel '+level+' · '+T.n.split(' ')[0]; gScore('🔮'+(S.crys||0)); document.getElementById('s-game').classList.add('bk'); document.body.classList.add('bk-narr-top');
 var host=document.getElementById('gameHost');
 host.innerHTML='<div class="bk-wrap"><canvas id="bkC"></canvas><div class="bk-bar" id="bkBar"></div></div>';
 var cvs=document.getElementById('bkC'), bar=document.getElementById('bkBar');
 var W=Math.min((host.clientWidth||360)-4,460), H=Math.max(360,(host.clientHeight||560)-70), DPR=Math.min(2,window.devicePixelRatio||1);
 cvs.width=W*DPR; cvs.height=H*DPR; cvs.style.width=W+'px'; cvs.style.height=H+'px'; var c=cvs.getContext('2d'); c.scale(DPR,DPR);
 /* palabras de los temas que ya vio */
 var maxU=Math.min(UNITS.length,8+(S.world||1)*6), U=[]; for(var i=0;i<maxU;i++)if(!UNITS[i].isP)U.push(i);
 var words=shuffle(wordsOf(shuffle(U).slice(0,3)).filter(function(w){return w.en.length<=10;}));
 /* 🔤 palabras para ARMAR con las letras doradas (dibujo arriba, se atrapan las letras que caen) */
 var WQ=shuffle(wordsOf(U).filter(function(w){return /^[a-z]{3,6}$/i.test(w.en)&&w.e;})); var wN=Math.min(4,1+Math.floor(level/3)), wDone=[], cur=null;
 /* dificultad según el nivel */
 /* MUCHOS ladrillos chiquitos (pedido del dueño): 12 por fila y van sumando; sin palabras escritas */
 var L=level, cols=Math.min(15,12+Math.floor((L-1)/3)), rows=Math.min(15,6+Math.floor((L-1)*0.8)), gap=3;
 var bw=(W-gap*(cols+1))/cols, bh=rows>10?14:16, topY=96;
 var PATS=['full','pyramid','checker','gaps','diamond','zigzag','frame','stairs','heart','columns','cross','waves'];
 var pat=L<=2?'full':PATS[(L-2)%PATS.length], AR=artOf(L), aoff=0;
 if(AR){ cols=Math.max(12,cols); rows=AR.m.length; aoff=Math.floor((cols-12)/2); bw=(W-gap*(cols+1))/cols; bh=16; pat='art'; }
 /* 🖼️ FIGURA: en los niveles pares los ladrillos forman el dibujo de una figurita del álbum; al romperlos se desarma */
 var PIC=null; if(!AR&&L%2===0){ var PN=['lion','dog','cat','bear','penguin','unicorn','elephant','monkey','rabbit','apple','rocket','cake','dolphin','giraffe','car','house']; PIC=PN[(L/2-1)%PN.length]; pat='full'; rows=Math.max(9,Math.min(rows,12)); bh=18; }
 var mc=(cols-1)/2, mr=(rows-1)/2;
 function keep(r,cc){
  if(pat==='art'){ var ch=AR.m[r][cc-aoff]; return !!ch&&ch!=='.'; }
  if(pat==='pyramid')return Math.abs(cc-mc)<=r*0.6+0.5;
  if(pat==='checker')return (r+cc)%2===0||r===rows-1;
  if(pat==='gaps')return !(cc===Math.floor(cols/2)&&r%2===0);
  if(pat==='diamond')return Math.abs(cc-mc)/Math.max(1,mc)+Math.abs(r-mr)/Math.max(1,mr)<=1.15;
  if(pat==='zigzag')return cc!==(r%cols);
  if(pat==='frame')return r===0||r===rows-1||cc===0||cc===cols-1||(r===Math.floor(mr)&&cc===Math.floor(mc));
  if(pat==='stairs')return cc<=r%(cols+1);
  if(pat==='heart'){ var x=(cc-mc)/Math.max(1,mc)*1.2, y=(mr-r)/Math.max(1,mr)*1.2; return Math.pow(x*x+y*y-1,3)-x*x*y*y*y<=0.05; }
  if(pat==='columns')return cc%2===0||r===0;
  if(pat==='cross')return Math.abs(cc-mc)<1||Math.abs(r-mr)<1||r===0;
  if(pat==='waves')return (r+Math.round(Math.sin(cc)*1.5))%3!==0;
  return true; }
 var toughP=L<2?0.05:Math.min(0.55,0.12*(L-1)), triP=L<4?0:Math.min(0.3,0.05*(L-3)), steelP=L<5?0:Math.min(0.15,0.025*(L-4)), powP=0.04; /* más difícil (dueño 29/11) */
 /* colores tipo gomita, uno por fila (como la referencia): [claro, oscuro] */
 var PAL=[['#B04DF5','#7E24D6'],['#29B8F7','#0E86D6'],['#7DDA2A','#4FA80F'],['#FFB21E','#F07A0A'],['#FF4A6E','#D61E48'],['#FF7AD0','#D43FA0'],['#3FE0C5','#14A890'],['#FFD43B','#E0A800'],['#8C7BFF','#5B45E0']];
 var picImg=null; if(PIC){ picImg=new Image(); picImg.src='img/alb/'+PIC+'.webp'; }
 var picCv=null; function picCanvas(){ if(picCv||!picImg||!picImg.complete||!picImg.naturalWidth)return picCv; var gw=W, gh=rows*(bh+gap)+gap; picCv=document.createElement('canvas'); picCv.width=gw; picCv.height=gh; var t2=picCv.getContext('2d'); var g0=t2.createLinearGradient(0,0,0,gh); g0.addColorStop(0,'#FFF3C8'); g0.addColorStop(1,'#FFD9EC'); t2.fillStyle=g0; t2.fillRect(0,0,gw,gh); var sc2=Math.min(gw/picImg.width,gh/picImg.height)*1.18; /* el dibujo grande en el centro de la pared */ t2.drawImage(picImg,(gw-picImg.width*sc2)/2,(gh-picImg.height*sc2)/2,picImg.width*sc2,picImg.height*sc2); return picCv; }
 var bricks=[], k=0, moveRow=L>=5&&L%5===0&&!PIC?Math.floor(rows/2):-1;
 for(var r=0;r<rows;r++)for(var cc=0;cc<cols;cc++){ if(!keep(r,cc))continue; var rnd=Math.random();
  var steel=!PIC&&rnd<steelP&&r!==rows-1, hp=steel?99:(Math.random()<triP?3:Math.random()<toughP?2:1);
  bricks.push({x:gap+cc*(bw+gap),y:topY+r*(bh+gap),w:bw,h:bh,word:words[k%words.length],col:AR?ACOL[AR.m[r][cc-aoff]][0]:PAL[r%PAL.length][0],col2:AR?ACOL[AR.m[r][cc-aoff]][1]:PAL[r%PAL.length][1],alive:true,hp:hp,max:hp,steel:steel,pow:!steel&&Math.random()<powP?pickR(POW).id:null,row:r,ox:0}); k++; }
 if(bricks.filter(function(b){return !b.steel;}).length<4)bricks.forEach(function(b){b.steel=false;b.hp=1;b.max=1;});
 var total=bricks.filter(function(b){return !b.steel;}).length, cleared=0, combo=0;
 var padY=H-Math.max(170,Math.round(H*0.25)), baseW=Math.max(64,W*Math.max(0.22,0.33-0.01*(L-1))); /* barra más larga (dueño 29/11) */
 var pad={w:baseW,baseW:baseW,h:14,x:W/2-baseW/2,y:padY};
 var spd=Math.min(8.2,4.2+0.25*(L-1)), lives=3, msg='', msgT=0, sayT=0;
 var E={wide:0,fire:0,laser:0,slow:0,magnet:0,shield:0,bomb:0,giant:0}, shots=[], shotT=0, drops=[], parts=[], t=0;
 function heart(x,y,on){ c.save(); c.translate(x,y); c.beginPath(); c.moveTo(0,6); c.bezierCurveTo(-11,-2,-7,-11,0,-5); c.bezierCurveTo(7,-11,11,-2,0,6); c.closePath(); if(on){ c.fillStyle='#FF4A6E'; c.shadowColor='#FF4A6E'; c.shadowBlur=8; c.fill(); c.shadowBlur=0; c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.arc(-4,-4,2,0,7); c.fill(); } else { c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=1.6; c.stroke(); } c.restore(); }
 function starShape(x,y,r,on){ c.save(); c.translate(x,y); c.beginPath(); for(var i=0;i<10;i++){ var a=-Math.PI/2+i*Math.PI/5, q=i%2?r*0.45:r; c.lineTo(Math.cos(a)*q,Math.sin(a)*q); } c.closePath(); if(on){ c.fillStyle='#FFD43B'; c.shadowColor='#FFD43B'; c.shadowBlur=8; c.fill(); c.shadowBlur=0; } else { c.strokeStyle='rgba(200,210,255,.6)'; c.lineWidth=1.6; c.stroke(); } c.restore(); }
 function mkBall(stuck){ return {x:pad.x+pad.w/2,y:padY-10,r:7,dx:spd*0.7*(Math.random()<.5?1:-1),dy:-spd,stuck:!!stuck}; }
 var balls=[mkBall(true)];
 /* fondo animado */
 var P=[]; for(var i2=0;i2<46;i2++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+0.4,s:Math.random()*0.6+0.2,ph:Math.random()*6});
 var BGI=new Image(), bgOk=false, BGC=null;
 /* 🌫️ el fondo NO compite con el juego (pedido del dueño): se atenúa una sola vez al cargar: menos color, más oscuro y un velo
    más oscuro detrás de la zona de los ladrillos y la pelota. DIM = cuánto se oscurece (0 a 1). */
 var DIM=0.42;
 BGI.onload=function(){ try{ BGC=document.createElement('canvas'); BGC.width=W*DPR; BGC.height=H*DPR; var x=BGC.getContext('2d'); x.scale(DPR,DPR);
   var sc=Math.max(W/BGI.width,H/BGI.height), iw=BGI.width*sc, ih=BGI.height*sc; try{ x.filter='saturate(0.7) brightness(0.85)'; }catch(e){} x.drawImage(BGI,(W-iw)/2,H-ih,iw,ih); try{ x.filter='none'; }catch(e){}
   x.fillStyle='rgba(8,8,36,'+DIM+')'; x.fillRect(0,0,W,H);
   var rg=x.createRadialGradient(W/2,H*0.4,20,W/2,H*0.4,Math.max(W,H)*0.55); rg.addColorStop(0,'rgba(6,6,30,.45)'); rg.addColorStop(.6,'rgba(6,6,30,.18)'); rg.addColorStop(1,'rgba(6,6,30,0)'); x.fillStyle=rg; x.fillRect(0,0,W,H);
  }catch(e){ BGC=null; } bgOk=true; }; BGI.src='img/bricks/bg_'+T.id+'.webp'; /* fondo de ChatGPT si ya está; si no, el dibujado */
 function bg(){ if(bgOk){ if(BGC)c.drawImage(BGC,0,0,W,H); else { var sc=Math.max(W/BGI.width,H/BGI.height), iw=BGI.width*sc, ih=BGI.height*sc; c.drawImage(BGI,(W-iw)/2,H-ih,iw,ih); } c.strokeStyle='rgba(255,255,255,.12)'; c.lineWidth=1; c.setLineDash([5,8]); c.beginPath(); c.moveTo(0,padY+pad.h+10); c.lineTo(W,padY+pad.h+10); c.stroke(); c.setLineDash([]); return; }
  var g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,T.top); g.addColorStop(1,T.bot); c.fillStyle=g; c.fillRect(0,0,W,H);
  var f=T.fx;
  if(f==='stars'||f==='castle'){ P.forEach(function(p){ c.fillStyle='rgba(255,255,255,'+(0.4+0.6*Math.abs(Math.sin(t*0.03+p.ph)))+')'; c.beginPath(); c.arc(p.x,p.y,p.r,0,7); c.fill(); });
   c.fillStyle='rgba(180,140,255,.35)'; c.beginPath(); c.arc(W*0.82,H*0.2,34,0,7); c.fill(); c.strokeStyle='rgba(255,210,120,.4)'; c.lineWidth=3; c.beginPath(); c.ellipse(W*0.82,H*0.2,52,12,-0.3,0,7); c.stroke(); }
  if(f==='bubbles'){ P.forEach(function(p){ p.y-=p.s*0.8; if(p.y<-5){p.y=H+5;p.x=Math.random()*W;} c.strokeStyle='rgba(160,230,255,.45)'; c.lineWidth=1.2; c.beginPath(); c.arc(p.x+Math.sin(t*0.02+p.ph)*4,p.y,p.r*2.2,0,7); c.stroke(); });
   c.fillStyle='rgba(120,220,255,.08)'; for(var j=0;j<4;j++){ c.beginPath(); c.moveTo(W*(0.1+j*0.25),0); c.lineTo(W*(0.2+j*0.25),0); c.lineTo(W*(0.05+j*0.25),H); c.lineTo(W*(-0.05+j*0.25),H); c.fill(); } }
  if(f==='fireflies'){ c.fillStyle='rgba(255,250,220,.9)'; c.beginPath(); c.arc(W*0.18,H*0.16,22,0,7); c.fill();
   P.forEach(function(p,i){ var a=0.3+0.7*Math.abs(Math.sin(t*0.05+p.ph)); c.fillStyle='rgba(220,255,120,'+a+')'; c.beginPath(); c.arc(p.x+Math.sin(t*0.01+p.ph)*10,p.y+Math.cos(t*0.013+p.ph)*8,p.r*1.3,0,7); c.fill(); });
   c.fillStyle='#04100A'; for(var x=0;x<W;x+=34){ c.beginPath(); c.moveTo(x,H); c.lineTo(x+17,H-60-(x%3)*14); c.lineTo(x+34,H); c.fill(); } }
  if(f==='embers'){ P.forEach(function(p){ p.y-=p.s*1.4; if(p.y<-5){p.y=H+5;p.x=Math.random()*W;} c.fillStyle='rgba(255,'+(120+((p.ph*30)|0))+',40,.85)'; c.beginPath(); c.arc(p.x+Math.sin(t*0.03+p.ph)*5,p.y,p.r*1.2,0,7); c.fill(); });
   c.fillStyle='rgba(255,90,20,.25)'; c.fillRect(0,H-24,W,24); }
  if(f==='grid'){ c.strokeStyle='rgba(255,60,200,.25)'; c.lineWidth=1; var off=(t*0.6)%30; for(var y=H*0.55;y<H;y+=30){ c.beginPath(); c.moveTo(0,y+off*((y-H*0.55)/(H*0.45))); c.lineTo(W,y+off*((y-H*0.55)/(H*0.45))); c.stroke(); }
   for(var x2=-W;x2<W*2;x2+=40){ c.beginPath(); c.moveTo(W/2+(x2-W/2)*0.15,H*0.55); c.lineTo(x2,H); c.stroke(); }
   c.fillStyle='rgba(60,240,255,.18)'; for(var b2=0;b2<7;b2++){ var bx=b2*W/7, bhh=40+((b2*37)%60); c.fillRect(bx+4,H*0.55-bhh,W/7-8,bhh); } }
  if(f==='aurora'){ for(var a=0;a<3;a++){ c.strokeStyle=['rgba(80,255,170,.22)','rgba(120,180,255,.2)','rgba(200,120,255,.18)'][a]; c.lineWidth=26; c.beginPath(); for(var x3=0;x3<=W;x3+=12){ var y3=H*(0.18+a*0.08)+Math.sin(x3/60+t*0.015+a)*18; if(x3===0)c.moveTo(x3,y3); else c.lineTo(x3,y3); } c.stroke(); }
   P.forEach(function(p){ c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.arc(p.x,p.y,p.r*0.8,0,7); c.fill(); }); }
  if(f==='sprinkles'){ P.forEach(function(p,i){ p.y+=p.s*0.7; if(p.y>H+5){p.y=-5;p.x=Math.random()*W;} c.save(); c.translate(p.x,p.y); c.rotate(p.ph+t*0.02); c.fillStyle=['#FF7AB8','#7FD3FF','#FFE07A','#B58BFF','#7DD158'][i%5]; c.fillRect(-4,-1.5,8,3); c.restore(); }); }
  if(f==='bats'||T.id==='castle'){ c.fillStyle='rgba(255,245,200,.85)'; c.beginPath(); c.arc(W*0.8,H*0.15,24,0,7); c.fill(); c.fillStyle='#0E0A1E'; c.beginPath(); c.arc(W*0.8+10,H*0.15-4,22,0,7); c.fill();
   c.fillStyle='#0A0716'; c.fillRect(W*0.05,H-90,40,90); c.fillRect(W*0.05-6,H-100,52,14); c.fillRect(W-60,H-120,46,120); c.beginPath(); c.moveTo(W-66,H-120); c.lineTo(W-37,H-160); c.lineTo(W-8,H-120); c.fill();
   for(var bt=0;bt<3;bt++){ var bxx=(t*0.8+bt*140)%(W+60)-30, byy=H*0.28+bt*26+Math.sin(t*0.08+bt)*8, wg=Math.sin(t*0.4+bt)*6; c.fillStyle='rgba(20,10,40,.9)'; c.beginPath(); c.moveTo(bxx,byy); c.lineTo(bxx-12,byy-wg); c.lineTo(bxx-6,byy+3); c.lineTo(bxx,byy+1); c.lineTo(bxx+6,byy+3); c.lineTo(bxx+12,byy-wg); c.fill(); } }
  /* zona de la paleta */
  c.strokeStyle='rgba(255,255,255,.12)'; c.lineWidth=1; c.setLineDash([5,8]); c.beginPath(); c.moveTo(0,padY+pad.h+10); c.lineTo(W,padY+pad.h+10); c.stroke(); c.setLineDash([]); }
 /* controles */
 function px(cx){ var rc=cvs.getBoundingClientRect(); return (cx-rc.left)*(W/rc.width); }
 function movePad(cx){ pad.x=Math.max(0,Math.min(W-pad.w,px(cx)-pad.w/2)); balls.forEach(function(b){ if(b.stuck)b.x=pad.x+(b.off!=null?b.off:pad.w/2); }); }
 function launch(){ balls.forEach(function(b){ if(b.stuck){ b.stuck=false; b.off=null; b.dy=-curSpd(); b.dx=curSpd()*0.7*(Math.random()<.5?1:-1); } }); }
 function curSpd(){ return spd*(E.slow>0?0.65:1); }
 /* ⬅️➡️ BOTONES abajo (uno en cada extremo): mantener apretado mueve la paleta. Tocar en otro lado sigue moviéndola con el dedo. */
 var HOLD=0, HOLDT=0, BTN={r:0,y:0,lx:0,rx:0};
 function btnLayout(){ var top=padY+pad.h+14; BTN.y=top+(H-top)/2; BTN.r=Math.max(24,Math.min(38,(H-top)/2-6)); BTN.lx=BTN.r+14; BTN.rx=W-BTN.r-14; }
 function py(cy){ var rc=cvs.getBoundingClientRect(); return (cy-rc.top)*(H/rc.height); }
 function btnAt(cx,cy){ btnLayout(); var x=px(cx), y=py(cy); if(y<padY+pad.h+10)return 0; if(Math.hypot(x-BTN.lx,y-BTN.y)<BTN.r*1.5)return -1; if(Math.hypot(x-BTN.rx,y-BTN.y)<BTN.r*1.5)return 1; return 0; }
 function touches(e){ var h=0, mv=null; for(var i=0;i<e.touches.length;i++){ var t=e.touches[i], d=btnAt(t.clientX,t.clientY); if(d)h=d; else mv=t; } HOLD=h; return mv; }
 cvs.addEventListener('touchmove',function(e){e.preventDefault(); var t=touches(e); if(t)movePad(t.clientX);},{passive:false});
 cvs.addEventListener('touchstart',function(e){e.preventDefault(); var t=touches(e); if(t)movePad(t.clientX); launch();},{passive:false});
 cvs.addEventListener('touchend',function(e){ touches(e); },{passive:false}); cvs.addEventListener('touchcancel',function(){ HOLD=0; });
 cvs.addEventListener('mousemove',function(e){ if(!HOLD)movePad(e.clientX);}); cvs.addEventListener('mousedown',function(e){ var d=btnAt(e.clientX,e.clientY); if(d)HOLD=d; else movePad(e.clientX); launch();}); window.addEventListener('mouseup',function(){ HOLD=0; });
 function drawBtns(){ btnLayout(); [[-1,BTN.lx],[1,BTN.rx]].forEach(function(b){ var on=HOLD===b[0];
   c.save(); c.globalAlpha=on?0.85:0.75; var g=c.createRadialGradient(b[1],BTN.y-BTN.r*0.4,2,b[1],BTN.y,BTN.r); g.addColorStop(0,'#FFFFFF'); g.addColorStop(1,on?'#C4D4FF':'#D8E4FF'); /* los dos iguales y transparentes; al apretar solo se achica un poco */
   c.fillStyle=g; c.beginPath(); c.arc(b[1],BTN.y,BTN.r*(on?0.94:1),0,Math.PI*2); c.fill(); c.lineWidth=3; c.strokeStyle='rgba(40,60,120,.5)'; c.stroke();
   c.fillStyle='#2A3D7A'; c.beginPath(); var a=BTN.r*0.45; c.moveTo(b[1]+b[0]*a,BTN.y); c.lineTo(b[1]-b[0]*a*0.6,BTN.y-a); c.lineTo(b[1]-b[0]*a*0.6,BTN.y+a); c.closePath(); c.fill(); c.restore(); }); }
 window.__bk={cur:function(){return cur;},done:function(){return wDone;},drops:function(){return drops;},balls:function(){return balls;},bricks:function(){return bricks;},pad:pad,E:E,use:function(id){use(id,true);},win:function(){ bricks.forEach(function(b){ if(!b.steel&&b.alive){b.alive=false;cleared++;} }); }};
 /* poderes */
 function drawBar(){ bar.innerHTML=POW.map(function(p){ var n=B.inv[p.id]||0, on=E[p.id]>0; return '<button class="bk-b'+(n?'':' off')+(on?' on':'')+'" data-id="'+p.id+'" style="--c:'+p.c+'"><b>'+p.e+'</b>'+(n?'<i>'+n+'</i>':'')+'</button>'; }).join('');
  bar.querySelectorAll('.bk-b').forEach(function(b){ b.onclick=function(){ var id=b.dataset.id; if(!(B.inv[id]>0)){ toast('Comprá '+powById(id).n+' antes de jugar ('+powById(id).p+' 💎)'); return; } B.inv[id]--; save(); use(id,false); drawBar(); }; }); }
 function use(id,fromDrop){ var p=powById(id); msg=p.e+' '+p.n+'!'; msgT=80; try{tone(760,.12,'triangle',.18,0);tone(1020,.1,'triangle',.14,.08);}catch(e){}
  if(id==='multi'){ var src=balls[0]||mkBall(false), add=[]; for(var j=0;j<2;j++){ var nb={x:src.stuck?pad.x+pad.w/2:src.x,y:src.stuck?padY-10:src.y,r:8,dx:(j?1:-1)*curSpd()*0.6,dy:-curSpd(),stuck:false}; add.push(nb); } balls=balls.concat(add).slice(0,8); }
  else if(id==='wide'){ E.wide=12*60; pad.w=Math.min(W*0.55,pad.baseW*1.7); }
  else if(id==='slow'){ E.slow=10*60; balls.forEach(function(b){ b.dx*=0.65; b.dy*=0.65; }); }
  else if(id==='shield'){ E.shield=1; }
  else if(id==='bomb'){ E.bomb=1; }
  else if(id==='giant'){ E.giant=10*60; }
  else E[id]=(id==='magnet'?10:8)*60;
  drawBar(); }
 function boom(br){ bricks.forEach(function(o){ if(!o.alive||o===br)return; if(Math.abs((o.x+o.w/2)-(br.x+br.w/2))<br.w*1.6&&Math.abs((o.y+o.h/2)-(br.y+br.h/2))<br.h*1.7){ if(o.steel){o.steel=false;o.hp=1;} hitBrick(o,true); } }); for(var i=0;i<24;i++)parts.push({x:br.x+br.w/2,y:br.y+br.h/2,vx:(Math.random()-.5)*7,vy:(Math.random()-.5)*7,l:40,c:'#FFB347'}); try{tone(120,.25,'sawtooth',.18,0);}catch(e){} }
 function hitBrick(br,force){ if(br.steel&&!force&&E.fire<=0){ try{tone(900,.04,'square',.08,0);}catch(e){} return; }
  if(E.giant>0&&!br.steel)force=true; /* 🔵 la pelota gigante rompe los duros de un golpe */
  br.hp-= (E.fire>0||force)?99:1; if(br.hp>0){ br.glow=1; for(var gi=0;gi<6;gi++)parts.push({x:br.x+br.ox+br.w/2,y:br.y+br.h/2,vx:(Math.random()-.5)*4,vy:(Math.random()-.5)*4,l:18,c:'#FFF6A0'}); try{tone(330,.06,'square',.12,0);}catch(e){} return; }
  br.alive=false; if(!br.steel||force){ cleared+=br.max===99?0:1; } combo++; try{tone(620+Math.min(combo,10)*50,.07,'triangle',.16,0);}catch(e){}
  for(var i=0;i<10;i++)parts.push({x:br.x+br.w/2,y:br.y+br.h/2,vx:(Math.random()-.5)*5,vy:(Math.random()-.5)*5,l:28,c:br.col});
  if(br.letter){ drops.push({x:br.x+br.ox+br.w/2,y:br.y+br.h,letter:br.letter.ch,li:br.letter.i,w:br.letter.w}); }
  else if(br.pow)drops.push({x:br.x+br.ox+br.w/2,y:br.y+br.h,id:br.pow});
  if(E.bomb>0&&!force){ E.bomb=0; drawBar(); boom(br); } }
 /* 🔤 letras: se reparten en ladrillos al azar; si una se cae, vuelve a aparecer en otro ladrillo */
 function placeLetter(i){ var cand=bricks.filter(function(b){return b.alive&&!b.steel&&!b.letter;}); if(!cand.length){ cur.got[i]=true; checkWord(); return; } var b=pickR(cand); b.letter={ch:cur.w.en[i].toLowerCase(),i:i,w:cur.w}; }
 function nextWord(){ cur=null; if(wDone.length>=wN||!WQ.length)return; var w=WQ.shift(); cur={w:w,got:w.en.split('').map(function(){return false;})}; for(var i=0;i<w.en.length;i++)placeLetter(i); setTimeout(function(){ try{ say(w.en,0.8); }catch(e){} },500); msg='🔤 Armá la palabra: '+w.e; msgT=90; }
 function gotLetter(dp){ if(!cur||dp.w!==cur.w||cur.got[dp.li])return; cur.got[dp.li]=true; try{tone(700+dp.li*80,.09,'triangle',.16,0);}catch(e){} checkWord(); }
 function lostLetter(dp){ if(!cur||dp.w!==cur.w||cur.got[dp.li])return; placeLetter(dp.li); msg='¡Se cayó la '+dp.letter.toUpperCase()+'! Apareció en otro ladrillo'; msgT=70; }
 function checkWord(){ if(!cur||cur.got.indexOf(false)>=0)return; var w=cur.w; wDone.push(w); try{ markWord(w,true); say(w.en); sWin(); burst(60); }catch(e){} msg=w.e+' '+w.en+' = '+w.es+' 🎉'; msgT=130; var gift=pickR(POW); setTimeout(function(){ if(GAME.on)use(gift.id,true); },900); setTimeout(function(){ if(GAME.on)nextWord(); },2200); cur=null; }
 drawBar(); nextWord();
 function loop(){ if(!GAME.on)return; t++; if(!HOLD)HOLDT=0; if(HOLD){ HOLDT=(HOLDT||0)+1; /* 29/11: más lento y progresivo (el dueño: muy sensible) — arranca suave y acelera un poco si se mantiene */ var sp=W*0.011*((st().spd||6)/5) /* velocidad FIJA: la que eligió en la barra, igual en todos los niveles (sin acelerar) */ /* velocidad elegida en el menú (5 = referencia v168) */; pad.x=Math.max(0,Math.min(W-pad.w,pad.x+HOLD*Math.max(2,sp))); balls.forEach(function(b){ if(b.stuck)b.x=pad.x+(b.off!=null?b.off:pad.w/2); }); }
  ['wide','fire','laser','slow','magnet','giant'].forEach(function(k){ if(E[k]>0){ E[k]--; if(E[k]===0){ if(k==='wide')pad.w=pad.baseW; drawBar(); } } });
  /* fila que se mueve (niveles 5, 10, 15…) */
  if(moveRow>=0)bricks.forEach(function(b){ if(b.row===moveRow){ b.ox=Math.sin(t*0.02)*gap*6; } });
  /* rayos */
  if(E.laser>0&&++shotT%18===0){ shots.push({x:pad.x+8,y:padY}); shots.push({x:pad.x+pad.w-8,y:padY}); try{tone(1300,.03,'square',.05,0);}catch(e){} }
  shots.forEach(function(s){ s.y-=9; bricks.forEach(function(br){ if(br.alive&&!s.dead&&s.x>br.x+br.ox&&s.x<br.x+br.ox+br.w&&s.y<br.y+br.h&&s.y>br.y){ s.dead=true; hitBrick(br); } }); }); shots=shots.filter(function(s){return !s.dead&&s.y>0;});
  /* pelotas */
  for(var bi=balls.length-1;bi>=0;bi--){ var b=balls[bi];
   if(b.stuck){ b.x=pad.x+(b.off!=null?b.off:pad.w/2); b.y=padY-b.r-1; continue; }
   b.x+=b.dx; b.y+=b.dy;
   if(b.x<b.r){b.x=b.r;b.dx=Math.abs(b.dx);} if(b.x>W-b.r){b.x=W-b.r;b.dx=-Math.abs(b.dx);} if(b.y<b.r+40){b.y=b.r+40;b.dy=Math.abs(b.dy);}
   if(b.dy>0&&b.y+b.r>=pad.y&&b.y+b.r<=pad.y+pad.h+10&&b.x>=pad.x-5&&b.x<=pad.x+pad.w+5){ var s0=curSpd(), rel=(b.x-(pad.x+pad.w/2))/(pad.w/2);
    b.dx=rel*s0*1.1; b.dy=-Math.sqrt(Math.max(4,s0*s0*1.3-b.dx*b.dx)); combo=0; try{tone(520,.05,'sine',.1,0);}catch(e){}
    if(E.magnet>0){ b.stuck=true; b.off=b.x-pad.x; } }
   b.r=E.giant>0?19:(b.r0||7); var gH=0;
   for(var i=0;i<bricks.length;i++){ var br=bricks[i]; if(!br.alive)continue; var bx=br.x+br.ox;
    if(b.x>bx-b.r&&b.x<bx+br.w+b.r&&b.y>br.y-b.r&&b.y<br.y+br.h+b.r){
     if(E.fire<=0||br.steel){ var ox=Math.min(b.x+b.r-bx,bx+br.w-(b.x-b.r)), oy=Math.min(b.y+b.r-br.y,br.y+br.h-(b.y-b.r)); if(ox<oy)b.dx=-b.dx; else b.dy=-b.dy; }
     if(E.giant>0&&!br.steel){ hitBrick(br); gH++; if(gH>=4)break; continue; } /* la gigante atraviesa y rompe varios */
     hitBrick(br); break; } }
   if(gH>1){ msg='¡CRASH! x'+gH; msgT=40; }
   if(b.y-b.r>H){ if(E.shield>0){ E.shield=0; b.y=padY-20; b.dy=-Math.abs(b.dy); drawBar(); msg='🛡️ ¡El escudo te salvó!'; msgT=70; } else balls.splice(bi,1); } }
  if(cleared>=total){ GAME.stop(); setTimeout(function(){ end(true); },600); return; }
  if(balls.length===0){ lives--; try{tone(240,.16,'sine',.16,0);tone(180,.2,'sine',.16,.1);}catch(e){} if(lives<=0){ GAME.stop(); end(false); return; } balls=[mkBall(true)]; drops=[]; msg='¡Uy! Te quedan '+lives+' ❤️'; msgT=80; }
  /* poderes que caen */
  for(var d=drops.length-1;d>=0;d--){ var dp=drops[d]; dp.y+=dp.letter?2.0:2.4; if(dp.y>=pad.y-4&&dp.y<=pad.y+pad.h+14&&dp.x>=pad.x-6&&dp.x<=pad.x+pad.w+6){ drops.splice(d,1); if(dp.letter)gotLetter(dp); else use(dp.id,true); continue; } if(dp.y>H){ drops.splice(d,1); if(dp.letter)lostLetter(dp); } }
  /* dibujo */
  bg();
  /* arriba: vidas, 3 estrellas de progreso y ladrillos rotos (estilo de la referencia) */
  var hx0=document.getElementById('s-game').classList.contains('arc')?58:20; for(var hi=0;hi<3;hi++){ heart(hx0+hi*24,23,hi<lives); }
  var pr=cleared/Math.max(1,total); c.fillStyle='rgba(15,25,80,.8)'; roundRect(c,W-160,8,150,30,15); c.fill(); c.strokeStyle='rgba(120,160,255,.55)'; c.lineWidth=2; c.stroke();
  for(var si=0;si<3;si++){ starShape(W-140+si*22,23,8.5,pr>=(si+1)/3); }
  c.fillStyle='#fff'; c.font='800 15px "EQ Baloo",Nunito,sans-serif'; c.textAlign='right'; c.fillText(cleared+' / '+total,W-20,24);
  /* 🔤 palabra para armar: dibujo + casilleros de letras */
  if(cur){ var n=cur.w.en.length, sw=24, tw=46+n*(sw+4); var x0=(W-tw)/2; c.fillStyle='rgba(15,25,80,.85)'; roundRect(c,x0,46,tw,40,20); c.fill(); c.strokeStyle='rgba(255,212,59,.7)'; c.lineWidth=2; c.stroke();
   c.font='26px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(cur.w.e,x0+24,67);
   for(var li=0;li<n;li++){ var lx=x0+44+li*(sw+4); c.fillStyle=cur.got[li]?'#FFD43B':'rgba(255,255,255,.12)'; roundRect(c,lx,53,sw,26,6); c.fill(); if(cur.got[li]){ c.fillStyle='#5A2E00'; c.font='900 18px "EQ Baloo",Nunito,sans-serif'; c.fillText(cur.w.en[li].toUpperCase(),lx+sw/2,67); } else { c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(lx+6,73,sw-12,2); } } }
  bricks.forEach(function(br){ if(!br.alive)return; var bx=br.x+br.ox;
   if(br.steel){ var gs=c.createLinearGradient(0,br.y,0,br.y+br.h); gs.addColorStop(0,'#C9D3DF'); gs.addColorStop(1,'#7D8A99'); c.fillStyle=gs; roundRect(c,bx,br.y,br.w,br.h,6); c.fill(); c.fillStyle='#5D6875'; [[6,6],[br.w-6,6],[6,br.h-6],[br.w-6,br.h-6]].forEach(function(q){ c.beginPath(); c.arc(bx+q[0],br.y+q[1],2,0,7); c.fill(); }); return; }
   if(PIC&&!br.letter){ var pc=picCanvas(); if(pc){ c.save(); roundRect(c,bx,br.y,br.w,br.h,4); c.clip(); c.drawImage(pc,br.x-0,br.y-topY,br.w,br.h,bx,br.y,br.w,br.h); c.fillStyle='rgba(255,255,255,.28)'; c.fillRect(bx,br.y,br.w,3); c.restore(); c.strokeStyle='rgba(60,30,20,.3)'; c.lineWidth=1; roundRect(c,bx+.5,br.y+.5,br.w-1,br.h-1,4); c.stroke(); } else { c.fillStyle='#FFE9B8'; roundRect(c,bx,br.y,br.w,br.h,4); c.fill(); }
    if(br.max>1){ /* en el dibujo, los duros se notan recién al golpearlos (así no tapan la figura) */ if(br.hp<br.max){ c.fillStyle='rgba(0,0,0,'+(0.18*(br.max-br.hp))+')'; roundRect(c,bx,br.y,br.w,br.h,4); c.fill(); } if(br.glow>0){ c.save(); c.shadowColor='#FFF6A0'; c.shadowBlur=18*br.glow; c.fillStyle='rgba(255,250,200,'+(0.85*br.glow)+')'; roundRect(c,bx,br.y,br.w,br.h,4); c.fill(); c.restore(); br.glow=Math.max(0,br.glow-0.06); } }
    return; }
   /* gomita chiquita: degradé + brillo; las doradas llevan una letra */
   var c1=br.letter?'#FFE680':br.col, c2=br.letter?'#F0A800':br.col2; c.shadowColor=c1; c.shadowBlur=br.letter?12:5; var gb=c.createLinearGradient(0,br.y,0,br.y+br.h); gb.addColorStop(0,c1); gb.addColorStop(1,c2); c.fillStyle=gb; roundRect(c,bx,br.y,br.w,br.h,4); c.fill(); c.shadowBlur=0;
   c.fillStyle='rgba(255,255,255,.45)'; roundRect(c,bx+2,br.y+1.5,br.w-4,br.h*0.3,2); c.fill();
   if(br.max>1){ /* duros: borde dorado (más grueso si son de 3) y brillo que pasa; si ya los golpearon, más oscuros con grieta */
    c.strokeStyle='rgba(60,30,0,.55)'; c.lineWidth=2.2; roundRect(c,bx+1,br.y+1,br.w-2,br.h-2,4); c.stroke(); /* marco de refuerzo */
    c.strokeStyle='#FFD54A'; c.lineWidth=br.max>2?2.2:1.5; roundRect(c,bx+2.6,br.y+2.6,br.w-5.2,br.h-5.2,3); c.stroke();
    if(br.max>2){ c.save(); roundRect(c,bx+3,br.y+3,br.w-6,br.h-6,3); c.clip(); c.strokeStyle='rgba(255,220,90,.45)'; c.lineWidth=2; for(var zx=bx-br.h;zx<bx+br.w;zx+=7){ c.beginPath(); c.moveTo(zx,br.y+br.h); c.lineTo(zx+br.h,br.y); c.stroke(); } c.restore(); }
    if(br.max>2){ var sx=((t*1.5+br.x*2)%(W+80))-40; if(sx>bx-10&&sx<bx+br.w+10){ c.save(); roundRect(c,bx,br.y,br.w,br.h,4); c.clip(); c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(sx,br.y); c.lineTo(sx+6,br.y); c.lineTo(sx-2,br.y+br.h); c.lineTo(sx-8,br.y+br.h); c.fill(); c.restore(); } }
    if(br.hp<br.max){ c.fillStyle='rgba(0,0,0,'+(0.18*(br.max-br.hp))+')'; roundRect(c,bx,br.y,br.w,br.h,4); c.fill(); c.strokeStyle='rgba(40,20,10,.55)'; c.lineWidth=1.2; c.beginPath(); c.moveTo(bx+br.w*.35,br.y+1); c.lineTo(bx+br.w*.5,br.y+br.h*.5); c.lineTo(bx+br.w*.42,br.y+br.h-1); if(br.max-br.hp>1){ c.moveTo(bx+br.w*.5,br.y+br.h*.5); c.lineTo(bx+br.w*.72,br.y+br.h*.35); } c.stroke(); }
    if(br.glow>0){ c.save(); c.shadowColor='#FFF6A0'; c.shadowBlur=18*br.glow; c.fillStyle='rgba(255,250,200,'+(0.85*br.glow)+')'; roundRect(c,bx,br.y,br.w,br.h,4); c.fill(); c.restore(); br.glow=Math.max(0,br.glow-0.06); } }
   if(br.letter){ var pu=0.55+0.45*Math.abs(Math.sin(t*0.08)); c.strokeStyle='rgba(255,255,255,'+pu+')'; c.lineWidth=2.2; c.shadowColor='#FFFFFF'; c.shadowBlur=8*pu; roundRect(c,bx+1,br.y+1,br.w-2,br.h-2,4); c.stroke(); c.shadowBlur=0; }
   if(br.letter){ c.font='900 '+Math.round(br.h*0.85)+'px "EQ Baloo",Nunito,sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle='#7A3E00'; c.fillText(br.letter.ch.toUpperCase(),bx+br.w/2,br.y+br.h/2+1.5); }
   });
  drops.forEach(function(dp){ if(dp.letter){ c.shadowColor='#FFD43B'; c.shadowBlur=16; var lg=c.createRadialGradient(dp.x-4,dp.y-4,2,dp.x,dp.y,15); lg.addColorStop(0,'#FFF3B0'); lg.addColorStop(1,'#F0A800'); c.fillStyle=lg; c.beginPath(); c.arc(dp.x,dp.y,15,0,7); c.fill(); c.shadowBlur=0; c.fillStyle='#7A3E00'; c.font='900 19px "EQ Baloo",Nunito,sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(dp.letter.toUpperCase(),dp.x,dp.y+1.5); return; } var p=powById(dp.id); c.shadowColor=p.c; c.shadowBlur=14; c.fillStyle=p.c; c.beginPath(); c.arc(dp.x,dp.y,13,0,7); c.fill(); c.shadowBlur=0; c.font='15px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(p.e,dp.x,dp.y+1); });
  c.fillStyle='#FFE14D'; shots.forEach(function(s){ c.fillRect(s.x-1.5,s.y-10,3,12); });
  parts.forEach(function(p){ p.x+=p.vx; p.y+=p.vy; p.vy+=0.12; p.l--; c.globalAlpha=Math.max(0,p.l/40); c.fillStyle=p.c; c.fillRect(p.x,p.y,4,4); }); c.globalAlpha=1; parts=parts.filter(function(p){return p.l>0;});
  if(E.shield>0){ c.strokeStyle='rgba(159,227,255,.8)'; c.lineWidth=4; c.beginPath(); c.moveTo(0,H-4); c.lineTo(W,H-4); c.stroke(); }
  /* paleta cápsula: puntas de color + centro de vidrio con luz */
  var tip=E.laser>0?['#FFF07A','#FFC400']:E.magnet>0?['#E2CCFF','#A57BF0']:E.wide>0?['#9DF5D8','#2FBF95']:['#FFE35A','#F5A400'], ph2=pad.h+8, py2=pad.y-4;
  c.shadowColor='rgba(90,170,255,.85)'; c.shadowBlur=16; var cg=c.createLinearGradient(0,py2,0,py2+ph2); cg.addColorStop(0,tip[0]); cg.addColorStop(1,tip[1]); c.fillStyle=cg; roundRect(c,pad.x,py2,pad.w,ph2,ph2/2); c.fill(); c.shadowBlur=0;
  var cw=Math.max(10,pad.w-ph2*1.7), gl=c.createLinearGradient(0,py2,0,py2+ph2); gl.addColorStop(0,'#F3F7FF'); gl.addColorStop(.55,'#C9D6F2'); gl.addColorStop(1,'#3E8BFF'); c.fillStyle=gl; c.fillRect(pad.x+(pad.w-cw)/2,py2+2,cw,ph2-4);
  c.fillStyle='rgba(255,255,255,.85)'; roundRect(c,pad.x+(pad.w-cw)/2+4,py2+4,cw-8,4,2); c.fill(); c.fillStyle='#3FD0FF'; roundRect(c,pad.x+(pad.w-cw)/2+8,py2+ph2-7,12,3,2); c.fill(); roundRect(c,pad.x+(pad.w+cw)/2-20,py2+ph2-7,12,3,2); c.fill();
  /* pelota blanca brillante con estela azul */
  balls.forEach(function(b){ b.r=E.giant>0?19:(b.r0||7); var fire=E.fire>0; if(!b.tr)b.tr=[]; if(!b.stuck){ b.tr.unshift([b.x,b.y]); if(b.tr.length>12)b.tr.pop(); } else b.tr=[];
   b.tr.forEach(function(q,i){ c.fillStyle=fire?'rgba(255,120,40,'+(0.45-i*0.035)+')':'rgba(120,180,255,'+(0.45-i*0.035)+')'; c.beginPath(); c.arc(q[0],q[1],Math.max(1,b.r-i*0.55),0,7); c.fill(); });
   var rg=c.createRadialGradient(b.x-3,b.y-3,1,b.x,b.y,b.r+2); rg.addColorStop(0,'#FFFFFF'); rg.addColorStop(1,fire?'#FF7A2E':'#BFD8FF'); c.shadowColor=fire?'#FF5A1F':'#7FC4FF'; c.shadowBlur=fire?22:(E.giant>0?34:18); c.fillStyle=rg; c.beginPath(); c.arc(b.x,b.y,b.r,0,7); c.fill(); c.shadowBlur=0; });
  if(balls.some(function(b){return b.stuck;})){ c.fillStyle='rgba(255,255,255,.75)'; c.font='800 13px Nunito,sans-serif'; c.textAlign='center'; /* sin instrucciones: es intuitivo (dueño 29/11) */ }
  if(msgT>0){ msgT--; c.globalAlpha=Math.min(1,msgT/20); c.fillStyle='#FFFFFF'; c.font='900 18px Nunito,sans-serif'; c.textAlign='center'; c.shadowColor='#000'; c.shadowBlur=6; c.fillText(msg,W/2,H*0.62); c.shadowBlur=0; c.globalAlpha=1; }
  drawBtns(); GAME.raf=requestAnimationFrame(loop); }
 function end(win){ var B2=st(); if(win){ B2.lv=level+1; B2.best=Math.max(B2.best||1,level+1); } save();
  var nx=theme(level+1), b=document.getElementById('rewBody');
  b.innerHTML='<div class="chest">'+(win?'🏆':'🧱')+'</div><h2>'+(win?'¡Nivel '+level+' superado!':'¡Casi!')+'</h2><p>'+(win?'Se abrió el <b>nivel '+(level+1)+'</b> de Brick Breaker: '+nx.n+' 🎉':'Rompiste '+cleared+' de '+total+' ladrillos. ¡Probá otra vez! 💪')+'</p>'
   +(wDone.length?'<div class="bk-words"><small>Palabras que armaste</small>'+wDone.map(function(w){ return '<button onclick="say(\''+w.en.replace(/\'/g,'')+'\')"><b>'+w.e+'</b><span>'+w.en+'</span><i>'+w.es+'</i></button>'; }).join('')+'</div>':'')
   +'<div class="rewpill">🔮 Te quedan '+(S.crys||0)+'</div><button class="btn teal" onclick="startBricksArcade()">'+(win?'Seguir al nivel '+(level+1):'Reintentar')+'</button><div style="height:8px"></div>'
   +'<button class="btn ghost" onclick="openArcade()">Volver a la Sala de Juegos</button>';
  show('s-reward'); if(win){ try{sWin();burst(160);}catch(e){} } }
 GAME.raf=requestAnimationFrame(loop); }
})();
