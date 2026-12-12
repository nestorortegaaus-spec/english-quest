/* 🦊 LABERINTO DE LETRAS — juego de laberinto original para la Sala de Juegos (arte ChatGPT en img/maze/).
   La CABEZA de la mascota (de frente, masticando ñam-ñam) recorre pasillos angostos comiendo gemitas.
   Junta las LETRAS de la palabra en orden; las nubecitas grises la persiguen; la estrella arcoíris las asusta.
   Controles: cruz de 4 flechas abajo (toque) + deslizar el dedo + flechas del teclado.
   Laberinto nuevo en cada nivel (laberinto perfecto + algunos rodeos). No da gemas (regla: los arcade no dan gemas). */
(function(){
var BODY=['fox','kitty','puppy']; /* cuerpo entero caminando hacia donde va (arte ChatGPT 30/11): <pet>_b_{r,l,d,u}[o] */
var IMG='img/maze/', HEADS=['fox','kitty','puppy','bunny','panda','bear','unicorn','penguin'];
var CACHE={}, MZWANT=null;
document.addEventListener('keydown',function(e){ var g=document.getElementById('s-game'); if(!MZWANT||!GAME.on||!g||!g.classList.contains('mz'))return; var m={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'}[e.key]; if(m){ MZWANT(m,'k'); e.preventDefault(); } });
document.addEventListener('keyup',function(e){ if(!MZWANT)return; var m={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'}[e.key]; if(m)MZWANT(null,'k'); }); function im(n){ if(!CACHE[n]){ CACHE[n]=new Image(); CACHE[n].src=IMG+n+'.webp'; } return CACHE[n]; }
/* ⚡ dueño 12/12: se cargaban al abrir la app; ahora al entrar a la Sala o al juego */
var MZ_PRE=false; window.mzPreload=function(){ if(MZ_PRE)return; MZ_PRE=true; BODY.forEach(function(b){ ['r','l','d','u'].forEach(function(d){ im(b+'_b_'+d); im(b+'_b_'+d+'o'); }); }); ['gem','power','coin','life','sh_grumpy','sh_sneaky','sh_sleepy','sh_scared','f_apple','f_grapes','f_banana','f_watermelon','tile','floor'].forEach(im); };
var FRUIT=[['f_apple','apple','manzana'],['f_grapes','grapes','uvas'],['f_banana','banana','banana'],['f_watermelon','watermelon','sandía']];
function st(){ if(!S.maze)S.maze={lv:1,best:0}; return S.maze; }
function rnd(seed){ return function(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }; }
/* 🧩 laberinto: perfecto (DFS) en 5x7 celdas → grilla 11x15 (dueño 1/12: más corto y más grande, el nivel pasa más rápido), + rodeos para poder escapar */
function makeMaze(seed){ var r=rnd(seed), W=5, H=7, g=[], x, y;
 for(y=0;y<2*H+1;y++){ g.push([]); for(x=0;x<2*W+1;x++)g[y].push(1); }
 var stack=[[3,4]], vis={}; vis['3,4']=1; g[9][7]=0;
 while(stack.length){ var c=stack[stack.length-1], d=[[1,0],[-1,0],[0,1],[0,-1]].filter(function(v){ var nx=c[0]+v[0], ny=c[1]+v[1]; return nx>=0&&ny>=0&&nx<W&&ny<H&&!vis[nx+','+ny]; });
  if(!d.length){ stack.pop(); continue; } var v=d[(r()*d.length)|0], nx=c[0]+v[0], ny=c[1]+v[1]; vis[nx+','+ny]=1; g[2*c[1]+1+v[1]][2*c[0]+1+v[0]]=0; g[2*ny+1][2*nx+1]=0; stack.push([nx,ny]); }
 for(var k=0;k<10;k++){ y=1+((r()*(2*H-1))|0); x=1+((r()*(2*W-1))|0); if(g[y][x]===1&&((x%2===1&&y%2===0)||(x%2===0&&y%2===1)))g[y][x]=0; }
 /* sin callejones sin salida de 1 celda en las esquinas de inicio */
 return g; }
function words(){ var out=[], seen={}; try{ UNITS.forEach(function(u){ if(u.isP)return; picW(u.w).forEach(function(w){ var e=String(w.en||''); if(w.np||!/^[a-z]{3,6}$/.test(e)||seen[e]||!w.e)return; seen[e]=1; out.push(w); }); }); }catch(e){} /* solo palabras con dibujo claro */
 try{ out=prioW(out); }catch(e){ out=shuffle(out); } return out.slice(0,40); }

window.startMaze=function(){ mzPreload(); var M=st(); ARCADE_RET=true; GAME.stop(); show('s-game');
 if((S.crys||0)<1){ try{sBad();}catch(e){} toast('Necesitás 🔮. ¡Estudiá un poco para ganar cristales!'); openArcade(); return; }
 S.crys--; save();
 try{ mgSetup('🦊 Maze Quest'); }catch(e){} var sc=document.getElementById('s-game'); sc.classList.add('mz'); sc.classList.remove('bk');
 document.getElementById('gTitle').textContent='🦊 Maze Quest · Level '+M.lv; gScore('🔮'+(S.crys||0));
 var head=HEADS.indexOf(buddyId())>=0?buddyId():'fox';
 var host=document.getElementById('gameHost');
 host.innerHTML='<div class="mz-wrap"><div class="mz-hud"><div class="mz-pill"><img src="'+IMG+head+'_c.webp" alt=""><span id="mzLives"></span></div><div class="mz-pill"><img src="'+IMG+'coin.webp" alt=""><b id="mzPts">0</b></div></div>'
  +'<div class="mz-word" id="mzWord"></div><div class="mz-board" id="mzBoard"><canvas id="mzCv"></canvas></div>'
  +'<div class="mz-gp" id="mzGp"><div class="mz-gpL" id="mzGpL"><img src="'+IMG+'pad_l.webp" alt="" draggable="false"><i class="mz-gl" id="mzGu"></i><i class="mz-gl" id="mzGd"></i><i class="mz-gl" id="mzGl"></i><i class="mz-gl" id="mzGr"></i><i class="mz-knob" id="mzKnob"></i></div>'
  +'<div class="mz-gpR mz-gp4" id="mzGpR">'+[['star','sp_stars','#FF9A3C'],['freeze','fx/pw_freeze','#4FB8FF'],['bomb','fx/pw_bomb','#FF5A7A'],['bolt','fx/pw_bolt','#FFD23F']].map(function(b){ return '<button class="mz-pw" data-p="'+b[0]+'" style="--c:'+b[2]+'"><img src="img/lp/'+b[1]+'.webp" alt=""><b id="mzN_'+b[0]+'"></b></button>'; }).join('')+'</div></div></div>';
 play(M.lv,head); };

function play(level,head){
 var G=makeMaze(Date.now()%100000+level*7919), R=G.length, C=G[0].length;
 var board=document.getElementById('mzBoard'), cv=document.getElementById('mzCv'), c=cv.getContext('2d');
 var top=board.getBoundingClientRect().top, gpH=Math.min(window.innerWidth*0.55,270)*334/410, avail=window.innerHeight-top-gpH-18; /* lo que queda entre la palabra y la cruz */
 var bw=Math.min(window.innerWidth-12,520), bh=Math.max(240,avail), cell=Math.floor(Math.min(bw/C,bh/R));
 var DPR=Math.min(2,window.devicePixelRatio||1); cv.width=C*cell*DPR; cv.height=R*cell*DPR; cv.style.width=C*cell+'px'; cv.style.height=R*cell+'px'; board.style.height=(R*cell)+'px'; c.setTransform(DPR,0,0,DPR,0,0);
 /* paredes de caramelo pre-dibujadas */
 var wall=document.createElement('canvas'); wall.width=cv.width; wall.height=cv.height; var w=wall.getContext('2d'); w.setTransform(DPR,0,0,DPR,0,0);
 function tube(x1,y1,x2,y2,col){ w.lineCap='round'; w.lineWidth=cell*0.95; w.strokeStyle='rgba(0,0,0,.28)'; w.beginPath(); w.moveTo(x1,y1+cell*0.08); w.lineTo(x2,y2+cell*0.08); w.stroke();
  w.strokeStyle=col; w.beginPath(); w.moveTo(x1,y1); w.lineTo(x2,y2); w.stroke(); w.lineWidth=cell*0.22; w.strokeStyle='rgba(255,255,255,.45)'; w.beginPath(); w.moveTo(x1,y1-cell*0.16); w.lineTo(x2,y2-cell*0.16); w.stroke(); }
 var COLS=['#FF4FAE','#26D3D3'];
 for(var y=0;y<R;y++)for(var x=0;x<C;x++){ if(!G[y][x])continue; var px=(x+.5)*cell, py=(y+.5)*cell, col=COLS[(Math.floor(y/4)+Math.floor(x/4))%2];
  tube(px,py,px+0.01,py,col); if(x+1<C&&G[y][x+1])tube(px,py,px+cell,py,col); if(y+1<R&&G[y+1][x])tube(px,py,px,py+cell,col); }
 var floorPat=null; function floor(){ var f=im('floor'); if(f.complete&&f.naturalWidth&&!floorPat){ var t=document.createElement('canvas'); t.width=t.height=cell*3; t.getContext('2d').drawImage(f,0,0,cell*3,cell*3); floorPat=c.createPattern(t,'repeat'); } return floorPat; }
 /* objetos */
 var gems={}, nGems=0, start={x:7,y:9};
 for(y=0;y<R;y++)for(x=0;x<C;x++)if(!G[y][x]&&!(x===start.x&&y===start.y)){ gems[x+','+y]=1; nGems++; }
 var powers=[[1,1],[C-2,1],[1,R-2],[C-2,R-2]].filter(function(p){ return !G[p[1]][p[0]]; }).slice(0,level<3?2:3); powers.forEach(function(p){ if(gems[p[0]+','+p[1]]){ delete gems[p[0]+','+p[1]]; nGems--; } });
 var WL=words(), wi=0, word=null, li=0, letter=null, fruit=null, fruitT=0, pts=0, lives=3, done=[], power=0, t0=performance.now(), last=t0, over=false, paused=false;
 function free(){ var opts=[]; for(var yy=1;yy<R-1;yy++)for(var xx=1;xx<C-1;xx++){ if(G[yy][xx])continue; var d=Math.abs(xx-P.x)+Math.abs(yy-P.y); if(d>5)opts.push([xx,yy]); } return opts[(Math.random()*opts.length)|0]||[1,1]; }
 function newWord(){ word=WL[wi%WL.length]; wi++; li=0; placeLetter(); drawWord(); try{ say(word.en,0.85); }catch(e){} }
 function placeLetter(){ var p=free(); letter={x:p[0],y:p[1],ch:word.en[li].toUpperCase()}; }
 function drawWord(){ var el=document.getElementById('mzWord'); if(!el||!word)return; el.innerHTML='<span class="mz-pic">'+(window.wPic?wPic(word):word.e)+'</span>'+word.en.split('').map(function(ch,i){ return '<b class="mz-t'+(i<li?' on':i===li?' nx':'')+'">'+(i<li?ch.toUpperCase():'')+'</b>'; }).join(''); }
 function hud(){ var l=document.getElementById('mzLives'); if(l)l.innerHTML=Array.apply(null,Array(lives)).map(function(){return '<img src="'+IMG+'life.webp" alt="">';}).join(''); var p=document.getElementById('mzPts'); if(p)p.textContent=pts; }
 /* entidades: posición en celdas (con decimales), dirección, velocidad celdas/seg */
 var D={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0],'':[0,0]}, OPP={u:'d',d:'u',l:'r',r:'l','':''};
 function open(x,y){ return y>=0&&y<R&&x>=0&&x<C&&!G[y][x]; }
 var P={x:start.x,y:start.y,dir:'',want:'',sp:4.2};
 var SH=[{k:'sh_grumpy',ai:'chase'},{k:'sh_sneaky',ai:'ahead'},{k:'sh_sleepy',ai:'wander'}].slice(0,level<2?2:3);
 var corners=[[1,1],[C-2,1],[C-2,R-2],[1,R-2]];
 function resetPos(){ P.x=start.x; P.y=start.y; P.dir=''; P.want=''; SH.forEach(function(s,i){ var cc=corners[(i+1)%4], f=nearestOpen(cc[0],cc[1]); s.x=f[0]; s.y=f[1]; s.dir=''; s.home=f; s.sp=1.43+Math.min(0.52,level*0.08); /* +30% dueño 12/12 */ /* nubes más lentas que el personaje (dueño 1/12) */ s.wait=1.2+i*1.2; }); }
 function nearestOpen(x,y){ for(var r2=0;r2<6;r2++)for(var yy=y-r2;yy<=y+r2;yy++)for(var xx=x-r2;xx<=x+r2;xx++)if(open(xx,yy))return [xx,yy]; return [1,1]; }
 function atCenter(e){ return Math.abs(e.x-Math.round(e.x))<0.001&&Math.abs(e.y-Math.round(e.y))<0.001; }
 function step(e,dt,choose){ var left=e.sp*dt;
  while(left>0){ if(atCenter(e)){ e.x=Math.round(e.x); e.y=Math.round(e.y); choose(e); if(!e.dir)return; var v=D[e.dir]; if(!open(e.x+v[0],e.y+v[1])){ e.dir=''; return; } }
   var v2=D[e.dir], tx=v2[0]?(v2[0]>0?Math.floor(e.x)+1:Math.ceil(e.x)-1):e.x, ty=v2[1]?(v2[1]>0?Math.floor(e.y)+1:Math.ceil(e.y)-1):e.y, dist=Math.abs(tx-e.x)+Math.abs(ty-e.y);
   if(dist<=left){ e.x=tx; e.y=ty; left-=dist; } else { e.x+=v2[0]*left; e.y+=v2[1]*left; left=0; } } }
 /* 🦊 solo camina mientras hay una dirección apretada (flecha, palanca, tecla o dedo en el tablero) — dueño 30/11 */
 var HOLD={}; function held(){ var d=null; for(var k in HOLD)if(HOLD[k])d=HOLD[k]; return d; }
 var SEC=null; /* dirección secundaria de la palanca (diagonal): si la principal está tapada, prueba esta */
 function choosePlayer(e){ var h=held(); if(!h){ e.dir=''; return; } e.want=h; if(open(e.x+D[h][0],e.y+D[h][1]))e.dir=h; else if(HOLD.joy&&SEC&&open(e.x+D[SEC][0],e.y+D[SEC][1]))e.dir=SEC; else if(e.dir&&open(e.x+D[e.dir][0],e.y+D[e.dir][1])){} /* 1) giro anotado: sigue derecho hasta que se abra el pasillo pedido */
  else if(LASTD.d&&LASTD.d!==OPP[h]&&performance.now()-LASTD.t<650&&open(e.x+D[LASTD.d][0],e.y+D[LASTD.d][1]))e.dir=LASTD.d; /* 2) gracia: recuerda hacia dónde venía al cambiar de flecha */
  else e.dir='';
  if(e.dir){ LASTD.d=e.dir; LASTD.t=performance.now(); } }
 var LASTD={d:'',t:0};
 /* 🎯 ayuda en las esquinas: si quiere doblar y está cerca del cruce, lo acomoda y dobla (no hace falta precisión) */
 function corner(){ var h=held(); if(!h||!P.dir||h===P.dir)return; var cx=Math.round(P.x), cy=Math.round(P.y); if(OPP[P.dir]===h){ P.dir=h; return; }
  var tryD=[h]; if(HOLD.joy&&SEC&&SEC!==P.dir&&SEC!==OPP[P.dir])tryD.push(SEC);
  /* dueño 1/12: ventana más grande y también mira el cruce que ACABA de pasar (si se pasó de largo un poquito, lo vuelve a acomodar y dobla) */
  var v=D[P.dir], bx=v[0]?(v[0]>0?Math.floor(P.x):Math.ceil(P.x)):cx, byy=v[1]?(v[1]>0?Math.floor(P.y):Math.ceil(P.y)):cy, cands=[[cx,cy],[bx,byy]];
  for(var i=0;i<tryD.length;i++){ var d=tryD[i]; for(var j=0;j<cands.length;j++){ var qx=cands[j][0], qy=cands[j][1]; if(Math.abs(P.x-qx)+Math.abs(P.y-qy)<0.62&&open(qx,qy)&&open(qx+D[d][0],qy+D[d][1])){ P.x=qx; P.y=qy; P.dir=d; return; } } } }
 function chooseShadow(s){ var dirs=['u','d','l','r'].filter(function(d){ return open(s.x+D[d][0],s.y+D[d][1])&&d!==OPP[s.dir]; }); if(!dirs.length)dirs=[OPP[s.dir]];
  var tx=P.x, ty=P.y; if(s.ai==='ahead'&&P.dir){ tx+=D[P.dir][0]*4; ty+=D[P.dir][1]*4; }
  if(power>0||s.dead){ var hx=s.dead?s.home[0]:tx, hy=s.dead?s.home[1]:ty, sign=s.dead?1:-1; dirs.sort(function(a,b){ return sign*(dd(s.x+D[a][0],s.y+D[a][1],hx,hy)-dd(s.x+D[b][0],s.y+D[b][1],hx,hy)); }); s.dir=dirs[0]; return; }
  if(s.ai==='wander'&&Math.random()<0.55){ s.dir=dirs[(Math.random()*dirs.length)|0]; return; }
  if(Math.random()<0.18){ s.dir=dirs[(Math.random()*dirs.length)|0]; return; }
  dirs.sort(function(a,b){ return dd(s.x+D[a][0],s.y+D[a][1],tx,ty)-dd(s.x+D[b][0],s.y+D[b][1],tx,ty); }); s.dir=dirs[0]; }
 function dd(a,b,c2,d2){ return (a-c2)*(a-c2)+(b-d2)*(b-d2); }
 /* controles */
 function want(d,src){ HOLD[src||'x']=d||null; if(!d)return; P.want=d; if(P.dir&&OPP[P.dir]===d)P.dir=d; }
 /* 🎮 gamepad: cruceta (arte del dueño 29/11) + botonera de 4 poderes */
 /* 🎮 dueño 1/12: 4 poderes (2 de cada uno por nivel): ⭐ estrella (las nubes escapan y se pueden atrapar) · ❄️ hielo (nubes congeladas 4 s)
    · 💥 bomba (vence a las nubes que están cerca, para cuando te encierran) · ⚡ rayo (vence a las 2 nubes más cercanas, estén donde estén). */
 var gp=document.getElementById('mzGp'), stars=2, PWN={star:2,freeze:2,bomb:2,bolt:2}, frzT=0, ZAP=[], BOOM=null, gpT={};
 var gL=document.getElementById('mzGpL'), gR=document.getElementById('mzGpR'), knob=document.getElementById('mzKnob');
 function lp(cx2,cy2){ var r=gL.getBoundingClientRect(); return {x:(cx2-r.left)/r.width*410,y:(cy2-r.top)/r.height*334,k:r.width/410}; }
 function gpZone(cx2,cy2){ var q=lp(cx2,cy2), dx=q.x-220, dy=q.y-165; if(dx*dx+dy*dy<215*215){ if(dx*dx+dy*dy<62*62)return 'joy'; return Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u'); }
  var bs=gR.querySelectorAll('.mz-pw'); for(var i=0;i<bs.length;i++){ var br=bs[i].getBoundingClientRect(); if(cx2>=br.left-6&&cx2<=br.right+6&&cy2>=br.top-6&&cy2<=br.bottom+6)return 'p:'+bs[i].dataset.p; } return null; }
 /* 🕹️ palanca del medio: arrastrarla elige la dirección (como el joystick de la play) */
 var joyId=null; function joyMove(cx2,cy2){ var q=lp(cx2,cy2), dx=q.x-220, dy=q.y-165, m=Math.min(105,Math.hypot(dx,dy)), a=Math.atan2(dy,dx);
  knob.style.transform='translate(calc(-50% + '+(Math.cos(a)*m*q.k)+'px),calc(-50% + '+(Math.sin(a)*m*q.k)+'px))';
  var ax=Math.abs(dx), ay=Math.abs(dy), cur=HOLD.joy, d;
  if(m<16)d=null; else if(cur&&((cur==='l'||cur==='r')?ax*1.1>ay:ay*1.1>ax)&&((cur==='r'&&dx>0)||(cur==='l'&&dx<0)||(cur==='d'&&dy>0)||(cur==='u'&&dy<0)))d=cur; else d=ax>ay?(dx>0?'r':'l'):(dy>0?'d':'u');
  SEC=null; if(d){ var other=(d==='l'||d==='r')?ay:ax; if(other>16)SEC=(d==='l'||d==='r')?(dy>0?'d':'u'):(dx>0?'r':'l'); } if(d!==HOLD.joy){ want(d,'joy'); if(d)try{tone(520,.02,'sine',.05,0);}catch(_){} } gpGlow(); }
 function joyEnd(){ joyId=null; knob.style.transform=''; knob.classList.remove('on'); want(null,'joy'); gpGlow(); }
 function gpGlow(){ var on={}; for(var k in gpT)on[gpT[k]]=1; if(HOLD.joy)on[HOLD.joy]=1; ['u','d','l','r'].forEach(function(d){ document.getElementById('mzG'+d).classList.toggle('on',!!on[d]); }); }
 function gpAct(z,id){ if(!z)return; if(z.indexOf('p:')===0)return usePw(z.slice(2)); want(z,'t'+id); try{tone(520,.03,'sine',.06,0);}catch(_){} }
 gp.addEventListener('touchstart',function(e){ e.preventDefault(); [].forEach.call(e.changedTouches,function(t){ var z=gpZone(t.clientX,t.clientY); if(z==='joy'){ joyId=t.identifier; knob.classList.add('on'); joyMove(t.clientX,t.clientY); return; } gpT[t.identifier]=z; gpAct(z,t.identifier); }); gpGlow(); },{passive:false});
 gp.addEventListener('touchmove',function(e){ e.preventDefault(); [].forEach.call(e.changedTouches,function(t){ if(t.identifier===joyId){ joyMove(t.clientX,t.clientY); return; } var z=gpZone(t.clientX,t.clientY); if(z&&z.length===1&&z!==gpT[t.identifier]){ gpT[t.identifier]=z; want(z,'t'+t.identifier); } }); gpGlow(); },{passive:false});
 ['touchend','touchcancel'].forEach(function(n){ gp.addEventListener(n,function(e){ [].forEach.call(e.changedTouches,function(t){ if(t.identifier===joyId){ joyEnd(); return; } delete gpT[t.identifier]; want(null,'t'+t.identifier); }); gpGlow(); }); });
 var mJoy=false; gp.addEventListener('mousedown',function(e){ var z=gpZone(e.clientX,e.clientY); if(z==='joy'){ mJoy=true; knob.classList.add('on'); joyMove(e.clientX,e.clientY); return; } gpT.m=z; gpAct(z,'m'); gpGlow(); });
 window.addEventListener('mousemove',function(e){ if(mJoy)joyMove(e.clientX,e.clientY); }); window.addEventListener('mouseup',function(){ if(mJoy){ mJoy=false; joyEnd(); } if(gpT.m!==undefined){ delete gpT.m; want(null,'tm'); gpGlow(); } });
 function starHud(){ Object.keys(PWN).forEach(function(k){ var n=document.getElementById('mzN_'+k); if(n){ n.textContent=PWN[k]; n.parentNode.classList.toggle('off',PWN[k]<1); } }); }
 function usePw(k){ if(over||paused)return; if(PWN[k]<1){ try{sBad();}catch(e){} msg='0 '+({star:'★',freeze:'❄',bomb:'💥',bolt:'⚡'}[k]); msgT=0.8; return; } PWN[k]--;
  if(k==='star'){ power=Math.max(power,4); SH.forEach(function(s){ s.dir=OPP[s.dir]||s.dir; }); try{ sWin(); }catch(e){} say('Star power!'); msg='★ Star!'; }
  else if(k==='freeze'){ frzT=4; SH.forEach(function(s){ if(!s.dead)s.wait=Math.max(s.wait||0,4); }); try{ tone(1500,.08,'sine',.08,0); tone(1900,.1,'sine',.07,.08); }catch(e){} say('Freeze!'); msg='❄ Freeze!'; }
  else if(k==='bomb'){ BOOM={x:P.x,y:P.y,t:0.7}; var nb=0; SH.forEach(function(s){ if(!s.dead&&Math.abs(s.x-P.x)+Math.abs(s.y-P.y)<=4.2){ s.dead=1; s.wait=0; nb++; } }); pts+=30*nb; try{ tone(120,.35,'sawtooth',.12,0); tone(70,.4,'square',.08,.05); }catch(e){} say('Boom!'); msg=nb?'💥 Boom! +'+(30*nb):'💥 Boom!'; hud(); }
  else if(k==='bolt'){ var live=SH.filter(function(s){ return !s.dead; }).sort(function(a,b){ return (Math.abs(a.x-P.x)+Math.abs(a.y-P.y))-(Math.abs(b.x-P.x)+Math.abs(b.y-P.y)); }).slice(0,2);
   live.forEach(function(s){ ZAP.push({x:s.x,y:s.y,t:0.6}); s.dead=1; s.wait=0; }); pts+=30*live.length; try{ tone(1400,.08,'square',.08,0); tone(700,.15,'sawtooth',.08,.06); tone(1800,.08,'square',.06,.14); }catch(e){} say('Lightning!'); msg='⚡ Zap!'+(live.length?' +'+(30*live.length):''); hud(); }
  msgT=1; starHud(); }

 starHud();
 [].forEach.call(document.querySelectorAll('.mz-pad button'),function(b){ var f=function(e){ e.preventDefault(); want(b.dataset.d); b.classList.add('on'); try{tone(520,.03,'sine',.06,0);}catch(_){} };
  b.addEventListener('touchstart',f,{passive:false}); b.addEventListener('mousedown',f); var u=function(){ b.classList.remove('on'); }; b.addEventListener('touchend',u); b.addEventListener('mouseup',u); b.addEventListener('mouseleave',u); });
 var sx=null, sy=null; board.addEventListener('touchstart',function(e){ var t=e.touches[0]; sx=t.clientX; sy=t.clientY; },{passive:true});
 board.addEventListener('touchmove',function(e){ if(sx==null)return; var t=e.touches[0], dx=t.clientX-sx, dy=t.clientY-sy; if(Math.abs(dx)+Math.abs(dy)<22)return; want(Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u'),'sw'); sx=t.clientX; sy=t.clientY; e.preventDefault(); },{passive:false});
 board.addEventListener('touchend',function(){ sx=null; want(null,'sw'); });
 MZWANT=want;
 /* lógica */
 var chomp=0, chompT=0, bump=0, msg='', msgT=0, flash=0;
 function eat(){ var k=Math.round(P.x)+','+Math.round(P.y);
  if(gems[k]&&Math.abs(P.x-Math.round(P.x))<0.3&&Math.abs(P.y-Math.round(P.y))<0.3){ delete gems[k]; nGems--; pts+=1; bump=1; try{ tone(780+((pts%4)*60),.03,'triangle',.05,0); }catch(e){} if(nGems<=0)return win(); }
  powers=powers.filter(function(p){ if(Math.abs(P.x-p[0])+Math.abs(P.y-p[1])<0.5){ power=7; pts+=10; SH.forEach(function(s){ s.dir=OPP[s.dir]||s.dir; }); try{ sWin(); }catch(e){} say('Rainbow power!'); return false; } return true; });
  if(letter&&Math.abs(P.x-letter.x)+Math.abs(P.y-letter.y)<0.5){ li++; pts+=15; try{ sGood(); say(letter.ch.toLowerCase()); }catch(e){} bump=1;
   if(li>=word.en.length){ pts+=50; done.push(word); try{ markWord(word,true); }catch(e){} msg=word.e+' '+word.en.toUpperCase()+'!'; msgT=2.2; try{ sWin(); burst(60); setTimeout(function(){ say(word.en,0.85); },300); }catch(e){} setTimeout(function(){ if(!over)newWord(); },1200); letter=null; }
   else placeLetter(); drawWord(); }
  if(fruit&&Math.abs(P.x-fruit.x)+Math.abs(P.y-fruit.y)<0.5){ pts+=25; msg=fruit.f[1]+' = '+fruit.f[2]; msgT=1.8; try{ sGood(); say(fruit.f[1]); }catch(e){} fruit=null; }
  hud(); }
 function hit(){ SH.forEach(function(s){ if(s.wait>0||s.dead)return; if(Math.abs(s.x-P.x)+Math.abs(s.y-P.y)<0.7){
  if(power>0){ s.dead=1; pts+=30; msg='+30'; msgT=1; try{ sGood(); }catch(e){} hud(); }
  else if(!flash){ lives--; hud(); flash=1.6; try{ sBad(); }catch(e){} if(lives<=0)return lose(); resetPos(); } } }); }
 function win(){ if(over)return; over=true; var M=st(); M.lv=level+1; M.best=Math.max(M.best||0,pts); save(); setTimeout(function(){ end(true); },500); }
 function lose(){ if(over)return; over=true; var M=st(); M.best=Math.max(M.best||0,pts); save(); setTimeout(function(){ end(false); },600); }
 function end(okWin){ GAME.stop(); var b=document.getElementById('rewBody');
  b.innerHTML='<div class="chest">'+(okWin?'🏆':'🦊')+'</div><h2>'+(okWin?'¡Maze '+level+' superado!':'¡Casi!')+'</h2><p>'+(okWin?'Comiste todas las gemas. ¡Se abrió el laberinto '+(level+1)+'! 🎉':'Las nubecitas te atraparon. ¡Probá otra vez! 💪')+'</p><div class="rewpill">🪙 '+pts+' puntos</div>'
   +(done.length?'<div class="bk-words"><small>Palabras que armaste</small>'+done.map(function(w2){ return '<button onclick="say(\''+w2.en+'\')"><b>'+(window.wPic?wPic(w2):w2.e)+'</b><span>'+w2.en+'</span><i>'+w2.es+'</i></button>'; }).join('')+'</div>':'')
   +'<div class="rewpill">🔮 Te quedan '+(S.crys||0)+'</div><button class="btn teal" onclick="startMaze()">'+(okWin?'Siguiente laberinto':'Reintentar')+'</button><div style="height:8px"></div><button class="btn ghost" onclick="openArcade()">Volver a la Sala de Juegos</button>';
  show('s-reward'); if(okWin){ try{ sWin(); burst(160); }catch(e){} } }
 function draw(t){ var fp=floor(); c.clearRect(0,0,C*cell,R*cell); if(fp){ c.fillStyle=fp; c.fillRect(0,0,C*cell,R*cell); } else { c.fillStyle='#4A1E72'; c.fillRect(0,0,C*cell,R*cell); }
  c.drawImage(wall,0,0,C*cell,R*cell);
  var gi=im('gem'), gs=cell*0.32; for(var k in gems){ var p=k.split(','); c.drawImage(gi,(+p[0]+.5)*cell-gs/2,(+p[1]+.5)*cell-gs/2,gs,gs); }
  var pw=im('power'), ps=cell*(0.85+0.1*Math.sin(t/180)); powers.forEach(function(p){ c.drawImage(pw,(p[0]+.5)*cell-ps/2,(p[1]+.5)*cell-ps/2,ps,ps); });
  if(letter){ var ti=im('tile'), ts=cell*0.95, lx=(letter.x+.5)*cell, ly=(letter.y+.5)*cell+Math.sin(t/200)*2; c.save(); c.shadowColor='rgba(255,210,60,.9)'; c.shadowBlur=10+6*Math.sin(t/160); c.drawImage(ti,lx-ts/2,ly-ts/2,ts,ts); c.restore();
   c.fillStyle='#7A3E00'; c.font='900 '+Math.round(cell*0.6)+'px "EQ Baloo",sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(letter.ch,lx,ly+1); }
  if(fruit){ var fi=im(fruit.f[0]), fs=cell*0.9; c.drawImage(fi,(fruit.x+.5)*cell-fs/2,(fruit.y+.5)*cell-fs/2+Math.sin(t/220)*2,fs,fs); }
  SH.forEach(function(s){ if(s.dead&&dd(s.x,s.y,s.home[0],s.home[1])<0.1){ s.dead=0; s.wait=2; }
   var img=im(power>0&&!s.dead?'sh_scared':s.k), ss=cell*1.05, a=s.dead?0.35:(power>0&&power<2&&Math.floor(t/150)%2?0.5:1);
   c.globalAlpha=a; c.drawImage(img,(s.x+.5)*cell-ss/2,(s.y+.5)*cell-ss/2-Math.abs(Math.sin(t/160+s.x))*2,ss,ss); c.globalAlpha=1; });
  /* la cabeza: de frente, masticando mientras avanza */
  var moving=!!P.dir; if(moving){ chompT+=1; if(chompT%7===0)chomp=1-chomp; } else chomp=0;
  var hs=cell*1.12*(1+bump*0.12), hx=(P.x+.5)*cell, hy=(P.y+.5)*cell; bump=Math.max(0,bump-0.12);
  if(!(flash>0&&Math.floor(t/100)%2)){ if(power>0){ c.save(); c.shadowColor='hsl('+(t/5%360)+',90%,60%)'; c.shadowBlur=16; }
   /* el zorrito mira hacia donde va: se da vuelta a izquierda/derecha y se inclina al subir/bajar (hasta tener el arte de cuerpo entero) */
   if(P.dir)P.face=P.dir; var fc=P.face||'r';
   if(BODY.indexOf(head)>=0){ var bi=im(head+'_b_'+fc+(moving&&chomp?'o':'')), bs=cell*1.35*(1+bump*0.1); if(bi.complete&&bi.naturalWidth){ var bh=bs*bi.naturalHeight/bi.naturalWidth;
     if(power>0){ c.save(); c.shadowColor='hsl('+(t/5%360)+',90%,60%)'; c.shadowBlur=16; } c.drawImage(bi,hx-bs/2,hy+cell*0.5-bh+(moving?-Math.abs(Math.sin(t/80))*2:0),bs,bh); if(power>0)c.restore(); } }
   else { c.save(); c.translate(hx,hy); if(fc==='l')c.scale(-1,1); var lean=fc==='u'?-0.28:fc==='d'?0.28:0; if(fc==='l')lean=-lean; c.rotate(lean+(moving?Math.sin(t/70)*0.06:0));
   c.drawImage(im(head+(moving&&chomp?'_o':'_c')),-hs/2,-hs/2,hs,hs); c.restore(); } if(power>0)c.restore(); }
  if(BOOM){ var bk=1-BOOM.t/0.7, br2=cell*(0.5+bk*4.2); c.save(); c.globalAlpha=1-bk; var rg=c.createRadialGradient((BOOM.x+.5)*cell,(BOOM.y+.5)*cell,0,(BOOM.x+.5)*cell,(BOOM.y+.5)*cell,br2); rg.addColorStop(0,'rgba(255,240,150,.95)'); rg.addColorStop(0.5,'rgba(255,120,60,.7)'); rg.addColorStop(1,'rgba(255,60,90,0)'); c.fillStyle=rg; c.beginPath(); c.arc((BOOM.x+.5)*cell,(BOOM.y+.5)*cell,br2,0,7); c.fill(); c.restore(); }
  ZAP.forEach(function(z){ c.save(); c.globalAlpha=Math.min(1,z.t*2.5); c.strokeStyle='#FFF27A'; c.shadowColor='#FFE45C'; c.shadowBlur=14; c.lineWidth=4; c.beginPath(); var zx=(z.x+.5)*cell, zy=(z.y+.5)*cell; c.moveTo(zx+(Math.random()-.5)*cell,zy-cell*4); for(var zi=1;zi<=6;zi++)c.lineTo(zx+(Math.random()-.5)*cell*0.8,zy-cell*4+zi*cell*4/6); c.stroke(); c.restore(); });
  if(frzT>0){ c.save(); c.globalAlpha=Math.min(0.6,frzT*0.3); SH.forEach(function(s){ if(s.dead)return; c.fillStyle='rgba(170,225,255,.75)'; c.beginPath(); c.arc((s.x+.5)*cell,(s.y+.5)*cell,cell*0.55,0,7); c.fill(); c.font=Math.round(cell*0.5)+'px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('❄',(s.x+.5)*cell,(s.y+.5)*cell); }); c.restore(); }
  /* 3) flechita guía: muestra el giro anotado sobre el zorrito */
  var qd=held(); if(qd&&P.dir&&qd!==P.dir&&OPP[P.dir]!==qd){ var ax=(P.x+.5)*cell+D[qd][0]*cell*0.75, ay=(P.y+.5)*cell+D[qd][1]*cell*0.75-(D[qd][1]?0:cell*0.1), ang={r:0,d:Math.PI/2,l:Math.PI,u:-Math.PI/2}[qd], pz=cell*(0.32+0.05*Math.sin(t/90));
   c.save(); c.translate(ax,ay); c.rotate(ang); c.beginPath(); c.moveTo(pz,0); c.lineTo(-pz*0.7,-pz*0.85); c.lineTo(-pz*0.7,pz*0.85); c.closePath(); c.fillStyle='#FFE45C'; c.strokeStyle='#7A3E00'; c.lineWidth=2.5; c.shadowColor='rgba(255,220,80,.9)'; c.shadowBlur=8; c.fill(); c.stroke(); c.restore(); }
  if(msgT>0){ c.save(); c.font='900 '+Math.round(cell*0.9)+'px "EQ Baloo",sans-serif'; c.textAlign='center'; c.lineWidth=5; c.strokeStyle='#4A1E72'; c.fillStyle='#FFE08A'; c.globalAlpha=Math.min(1,msgT); c.strokeText(msg,C*cell/2,R*cell*0.45); c.fillText(msg,C*cell/2,R*cell*0.45); c.restore(); } }
 function loop(t){ if(!GAME.on)return; var dt=Math.min(0.05,(t-last)/1000); last=t;
  if(!over&&!paused){ corner(); if(P.dir){ LASTD.d=P.dir; LASTD.t=performance.now(); } if(frzT>0)frzT-=dt; if(BOOM){ BOOM.t-=dt; if(BOOM.t<=0)BOOM=null; } ZAP=ZAP.filter(function(z){ z.t-=dt; return z.t>0; }); P.sp=2.1; /* dueño 12/12: +30% (era 1.6) · antes 1/12: más lento todavía (3.7 → 2.8 → 2.3 → 1.9 → 1.6) */ step(P,dt,choosePlayer);
   SH.forEach(function(s){ if(s.wait>0){ s.wait-=dt; return; } var sp=s.sp; if(power>0&&!s.dead)s.sp=sp*0.6; if(s.dead)s.sp=sp*1.8; step(s,dt,chooseShadow); s.sp=sp; });
   eat(); hit(); if(power>0)power=Math.max(0,power-dt); if(flash>0)flash=Math.max(0,flash-dt); if(msgT>0)msgT-=dt;
   fruitT+=dt; if(!fruit&&fruitT>14){ fruitT=0; var p=free(); fruit={x:p[0],y:p[1],f:FRUIT[(Math.random()*FRUIT.length)|0],life:9}; } if(fruit){ fruit.life-=dt; if(fruit.life<=0)fruit=null; } }
  draw(t); GAME.raf=requestAnimationFrame(loop); }
 resetPos(); hud(); newWord(); GAME.on=true; GAME.raf=requestAnimationFrame(loop);
 window.__mz={hold:HOLD,P:P,SH:SH,gems:function(){return nGems;},want:want,word:function(){return word;},li:function(){return li;},letter:function(){return letter;},pts:function(){return pts;}};
}
})();
