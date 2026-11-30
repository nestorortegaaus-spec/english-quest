/* ✨ LETTER POP — juego de combinar 3 (original, estilo "Mundo Mágico", arte del dueño 30/11 en img/lp/).
   Tablero 7x7 de piezas mágicas (estrella, luna, rubí, esmeralda, amatista, gota) con una LETRA cada una.
   Se intercambian dos vecinas; 3+ iguales en línea explotan. Las letras que explotan completan la palabra
   en inglés de arriba (en orden). 4 en línea = pieza rayo (limpia fila o columna); 5 = planeta (limpia un color).
   Gana el nivel armando N palabras antes de quedarse sin movimientos. No da gemas (regla de la Sala). */
(function(){
var IMG='img/lp/';
/* 🎨 juegos de piezas: cada nivel usa uno distinto (colores bien diferentes); desde el nivel 8 se suma una 7ª pieza. La esfera arcoíris es la especial de 5. */
var SETS=[['star','moon','ruby','emerald','amethyst','drop'],['heart','sun','cloud','clover','crown','fish'],['apple','butterfly','flower','leaf','bell','snowflake'],
 ['mushroom','bolt','shell','pumpkin','feather','potion'],['flame','key','acorn','rainbow','drop','leaf'],['coin','heart','planet','moon','emerald','potion'],['sun','butterfly','crown','apple','fish','snowflake']];
var EXTRA=['planet','coin','acorn','cloud','bell','star','key'];
var PL={ruby:'rubies',amethyst:'gems',butterfly:'butterflies',fish:'fish',leaf:'leaves',potion:'potions',snowflake:'snowflakes'}; function plural(n){ return PL[n]||n+'s'; }
var T6=SETS[0];
var CACHE={}; function im(n){ if(!CACHE[n]){ CACHE[n]=new Image(); CACHE[n].src=IMG+n+'.webp'; } return CACHE[n]; }
[].concat.apply([],SETS).concat(EXTRA,['orb','bg']).forEach(im);
var N=7;
function st(){ if(!S.lp)S.lp={lv:1,best:0}; return S.lp; }
function art(en){ try{ return window.albArt?albArt(en):''; }catch(e){ return ''; } }
function words(lv){ var mn=lv<3?3:lv<6?3:4, mx=lv<3?3:lv<6?4:5, out=[], seen={};
 try{ UNITS.forEach(function(u){ if(u.isP)return; picW(u.w).forEach(function(w){ var e=String(w.en||''); if(w.np||!/^[a-z]+$/.test(e)||e.length<mn||e.length>mx||seen[e])return; seen[e]=1; out.push(w); }); }); }catch(e){}
 try{ out=prioW(out); }catch(e){} var sn={}; out=out.filter(function(w){ if(sn[w.en])return false; sn[w.en]=1; return true; }); var wa=out.filter(function(w){ return art(w.en); }); if(wa.length>=6)out=wa; return out.slice(0,30); }

window.startLP=function(){ var G=st(); ARCADE_RET=true; GAME.stop(); show('s-game');
 if((S.crys||0)<1){ try{sBad();}catch(e){} toast('Necesitás 🔮. ¡Estudiá un poco para ganar cristales!'); openArcade(); return; }
 S.crys--; save();
 try{ mgSetup('✨ Letter Pop'); }catch(e){} var sc=document.getElementById('s-game'); sc.classList.add('lp'); sc.classList.remove('bk'); sc.classList.remove('mz');
 var host=document.getElementById('gameHost');
 host.innerHTML='<div class="lp-wrap" id="lpW"><div class="lp-top"><div class="lp-pill" id="lpMv"></div><div class="lp-pill" id="lpWd"></div><div class="lp-pill">Lv '+G.lv+'</div></div>'
  +'<div class="lp-goal" id="lpGoal"></div>'
  +'<div class="lp-stage" id="lpStage"><canvas id="lpCv"></canvas><div class="lp-say" id="lpSay"></div></div>'
  +'<div class="lp-boost"><button id="lpHam"><b>🔨</b><i id="lpHamN"></i></button><button id="lpMix"><b>🔀</b><i id="lpMixN"></i></button></div></div>';
 play(G.lv); };

function play(level){
 var wrap=document.getElementById('lpW'), stage=document.getElementById('lpStage'), cv=document.getElementById('lpCv'), c=cv.getContext('2d');
 var W=Math.min(window.innerWidth,520), H=Math.round(W*1312/1199);
 var top=stage.getBoundingClientRect().top, avail=window.innerHeight-top-96; if(H>avail){ H=avail; W=Math.round(H*1199/1312); }
 var DPR=Math.min(2,window.devicePixelRatio||1); cv.width=W*DPR; cv.height=H*DPR; cv.style.width=W+'px'; cv.style.height=H+'px'; stage.style.width=W+'px'; stage.style.height=H+'px'; c.setTransform(DPR,0,0,DPR,0,0);
 var sc=W/1199, BX=144*sc, BY=292*sc, CW=(1052-144)/7*sc, CH=(1182-292)/7*sc;
 var WL=words(level), wi=0, word=null, li=0, done=[], need=Math.min(6,2+Math.ceil(level/2)), moves=14+need*4, pts=0, over=false, busy=false, ham=2, mix=2, hamOn=false;
 var B=[], FX=[], fly=[]; T6=SETS[(level-1)%SETS.length].slice(); if(level>=8){ var ex=EXTRA.filter(function(x){ return T6.indexOf(x)<0; }); T6.push(ex[(level)%ex.length]); }
 function rndT(){ return T6[(Math.random()*T6.length)|0]; }
 function rndL(){ /* la letra que falta aparece seguido; el resto, letras de la palabra o comunes */
  if(word&&li<word.en.length&&Math.random()<0.28)return word.en[li].toUpperCase();
  if(word&&Math.random()<0.35)return word.en[(Math.random()*word.en.length)|0].toUpperCase();
  return 'AEIOUSTRNLCDMBPGH'[(Math.random()*17)|0]; }
 function mk(t){ return {t:t||rndT(),l:rndL(),sp:null,y:0,vy:0,pop:0}; }
 function at(r,cc){ return (r>=0&&r<N&&cc>=0&&cc<N)?B[r][cc]:null; }
 function fill(){ for(var r=0;r<N;r++){ B[r]=[]; for(var cc=0;cc<N;cc++){ var p; do{ p=mk(); }while((cc>=2&&B[r][cc-1].t===p.t&&B[r][cc-2].t===p.t)||(r>=2&&B[r-1][cc].t===p.t&&B[r-2][cc].t===p.t)); B[r][cc]=p; } } }
 /* buscar grupos */
 function findRuns(){ var runs=[];
  for(var r=0;r<N;r++){ var s=0; for(var cc=1;cc<=N;cc++){ if(cc<N&&at(r,cc)&&at(r,s)&&at(r,cc).t===at(r,s).t&&at(r,cc).t!=='orb')continue; if(cc-s>=3)runs.push({h:1,r:r,c:s,n:cc-s}); s=cc; } }
  for(var cc2=0;cc2<N;cc2++){ var s2=0; for(var r2=1;r2<=N;r2++){ if(r2<N&&at(r2,cc2)&&at(s2,cc2)&&at(r2,cc2).t===at(s2,cc2).t&&at(r2,cc2).t!=='orb')continue; if(r2-s2>=3)runs.push({h:0,r:s2,c:cc2,n:r2-s2}); s2=r2; } }
  return runs; }
 function anyMove(){ for(var r=0;r<N;r++)for(var cc=0;cc<N;cc++){ if(B[r][cc].t==='orb')return true; var ds=[[0,1],[1,0]]; for(var k=0;k<2;k++){ var r2=r+ds[k][0], c2=cc+ds[k][1]; if(!at(r2,c2))continue; sw(r,cc,r2,c2); var ok=findRuns().length>0; sw(r,cc,r2,c2); if(ok)return true; } } return false; }
 function sw(a,b,c2,d){ var t=B[a][b]; B[a][b]=B[c2][d]; B[c2][d]=t; }
 /* palabra */
 function newWord(){ word=WL.length?WL[wi%WL.length]:{en:'star',es:'estrella',e:'⭐'}; wi++; li=0; drawGoal(); try{ say(word.en,0.85); }catch(e){} hint(); }
 function drawGoal(){ var el=document.getElementById('lpGoal'); if(!el||!word)return; var a=art(word.en);
  el.innerHTML='<span class="lp-pic">'+(a?'<img src="'+a+'" alt="">':'')+'</span>'+word.en.split('').map(function(ch,i){ return '<b class="'+(i<li?'on':i===li?'nx':'')+'">'+(i<li?ch.toUpperCase():'')+'</b>'; }).join('')+'<button class="lp-spk" id="lpSpk">🔊</button>';
  document.getElementById('lpSpk').onclick=function(){ try{ say(word.en,0.8); }catch(e){} }; }
 function hud(){ var a=document.getElementById('lpMv'); if(a)a.textContent='👣 '+moves; a=document.getElementById('lpWd'); if(a)a.textContent='📖 '+done.length+'/'+need;
  a=document.getElementById('lpHamN'); if(a)a.textContent=ham; a=document.getElementById('lpMixN'); if(a)a.textContent=mix;
  document.getElementById('lpHam').classList.toggle('on',hamOn); document.getElementById('lpHam').classList.toggle('off',ham<1); document.getElementById('lpMix').classList.toggle('off',mix<1); }
 var sayT=null; function bubble(t){ var el=document.getElementById('lpSay'); if(!el)return; el.innerHTML=t; el.classList.add('on'); clearTimeout(sayT); sayT=setTimeout(function(){ el.classList.remove('on'); },2200); }
 function hint(){ if(!word||li>=word.en.length)return; bubble('Match 3 to get the <b>'+word.en[li].toUpperCase()+'</b>!'); }
 /* resolver */
 function clearSet(set,make){ var got=[]; Object.keys(set).forEach(function(k){ var p=k.split(','), r=+p[0], cc=+p[1], q=B[r][cc]; if(!q)return;
   if(q.sp==='row'||q.sp==='col'){ var sp=q.sp; q.sp=null; for(var i=0;i<N;i++){ var kk=sp==='row'?r+','+i:i+','+cc; if(!set[kk]){ set[kk]=1; } } }
  });
  Object.keys(set).forEach(function(k){ var p=k.split(','), r=+p[0], cc=+p[1], q=B[r][cc]; if(!q)return; if(make&&make[k])return;
   FX.push({x:cc,y:r,t:q.t,life:0.35}); got.push({l:q.l,x:cc,y:r}); B[r][cc]=null; pts+=10; });
  /* letras (sin dibujarlas en las piezas, dueño 30/11): cada combinación suma la próxima letra de la palabra; 4 en línea = 2, 5+ = 3 */
  var gain=over?0:LG; LG=0; var mid=got[(got.length/2)|0]||{x:3,y:3};
  for(var g=0;g<gain&&word&&li<word.en.length;g++){ var ch=word.en[li].toUpperCase(); fly.push({l:ch,x:mid.x,y:mid.y,life:0.6+g*0.12}); li++; try{ sGood(); say(ch.toLowerCase()); }catch(e){} }
  drawGoal(); if(word&&li>=word.en.length)wordDone(); else if(gain)hint(); }
 var LG=0;
 function wordDone(){ if(over)return; var w=word; done.push(w); pts+=100; try{ markWord(w,true); sWin(); burst(40); }catch(e){} setTimeout(function(){ try{ say(w.en,0.85); }catch(e){} },250);
  bubble('<b>'+w.en.toUpperCase()+'</b>! ✨'); hud();
  if(done.length>=need){ over=true; setTimeout(function(){ end(true); },1400); return; } setTimeout(function(){ if(!over)newWord(); },1300); }
 function resolve(swapA,swapB){ var runs=findRuns(); if(!runs.length){ busy=false; if(!over){ if(moves<=0){ over=true; setTimeout(function(){ end(false); },600); } else if(!anyMove()){ shuffle(true); } } return; }
  var set={}, make={}, big=0;
  runs.forEach(function(rn){ for(var i=0;i<rn.n;i++){ set[(rn.h?rn.r:rn.r+i)+','+(rn.h?rn.c+i:rn.c)]=1; } big=Math.max(big,rn.n);
   if(rn.n>=4){ /* pieza especial donde se hizo el movimiento (o en el medio) */ var pos=null; [swapA,swapB].forEach(function(s){ if(!s||pos)return; var inRun=rn.h?(s[0]===rn.r&&s[1]>=rn.c&&s[1]<rn.c+rn.n):(s[1]===rn.c&&s[0]>=rn.r&&s[0]<rn.r+rn.n); if(inRun)pos=s; });
    if(!pos)pos=rn.h?[rn.r,rn.c+(rn.n>>1)]:[rn.r+(rn.n>>1),rn.c]; var k=pos[0]+','+pos[1], q=B[pos[0]][pos[1]];
    if(q&&!make[k]){ make[k]=1; if(rn.n>=5){ q.t='orb'; q.sp=null; } else q.sp=rn.h?'col':'row'; } } });
  var t0=at(runs[0].h?runs[0].r:runs[0].r,runs[0].h?runs[0].c:runs[0].c); var tname=t0?t0.t:'';
  LG=big>=5?3:big>=4?2:1; clearSet(set,make);
  if(big>=4&&tname&&tname!=='orb'){ try{ say(big>=5?'Amazing!':'Super '+plural(tname)+'!'); }catch(e){} }
  setTimeout(function(){ gravity(); setTimeout(function(){ resolve(); },260); },220); }
 function gravity(){ for(var cc=0;cc<N;cc++){ var col=[]; for(var r=N-1;r>=0;r--)if(B[r][cc])col.push({q:B[r][cc],r:r}); var nr=N-1;
   col.forEach(function(o){ B[nr][cc]=o.q; o.q.y=o.r-nr; nr--; }); var top0=nr+1; while(nr>=0){ var p=mk(); p.y=-top0; B[nr][cc]=p; nr--; } } }
 function planetBlast(r,cc,other){ LG=3; var t=other?other.t:T6[0], set={}; set[r+','+cc]=1; for(var y=0;y<N;y++)for(var x=0;x<N;x++)if(B[y][x].t===t)set[y+','+x]=1;
  try{ say('Rainbow power!'); sWin(); }catch(e){} clearSet(set,null); setTimeout(function(){ gravity(); setTimeout(function(){ resolve(); },260); },240); }
 /* jugar un intercambio */
 function trySwap(a,b){ if(busy||over)return; var A=at(a[0],a[1]), Bq=at(b[0],b[1]); if(!A||!Bq)return; busy=true;
  if(A.t==='orb'||Bq.t==='orb'){ sw(a[0],a[1],b[0],b[1]); moves--; hud(); var pr=A.t==='orb'?b:a; var other=A.t==='orb'?Bq:A; anim(a,b,function(){ planetBlast(pr[0],pr[1],other); }); return; }
  sw(a[0],a[1],b[0],b[1]); if(findRuns().length){ moves--; hud(); anim(a,b,function(){ resolve(b,a); }); }
  else { anim(a,b,function(){ sw(a[0],a[1],b[0],b[1]); anim(a,b,function(){ busy=false; }); }); try{ tone(220,.08,'sine',.06,0); }catch(e){} } }
 var SWP=null; function anim(a,b,cb){ SWP={a:a,b:b,t:0,cb:cb}; }
 function shuffle(auto){ var all=[]; for(var r=0;r<N;r++)for(var cc=0;cc<N;cc++)all.push(B[r][cc]); var tries=0;
  do{ all.sort(function(){ return Math.random()-0.5; }); for(var i=0;i<all.length;i++)B[(i/N)|0][i%N]=all[i]; tries++; }while((findRuns().length||!anyMove())&&tries<60);
  if(tries>=60)fill(); bubble(auto?'No moves… shuffle! 🔀':'Shuffle! 🔀'); }
 /* toques: deslizar o tocar dos vecinas */
 var sel=null, down=null;
 function cellAt(ev){ var r=cv.getBoundingClientRect(), x=(ev.clientX-r.left-BX)/CW, y=(ev.clientY-r.top-BY)/CH; if(x<0||y<0||x>=N||y>=N)return null; return [y|0,x|0]; }
 cv.addEventListener('pointerdown',function(e){ var p=cellAt(e); if(!p||busy||over)return; e.preventDefault();
  if(hamOn&&ham>0){ ham--; hamOn=false; busy=true; var s={}; s[p[0]+','+p[1]]=1; try{ tone(160,.1,'square',.08,0); }catch(_){} clearSet(s,null); hud(); setTimeout(function(){ gravity(); setTimeout(function(){ resolve(); },260); },220); return; }
  down={p:p,x:e.clientX,y:e.clientY}; });
 cv.addEventListener('pointermove',function(e){ if(!down)return; var dx=e.clientX-down.x, dy=e.clientY-down.y; if(Math.abs(dx)+Math.abs(dy)<CW*0.35)return;
  var d=Math.abs(dx)>Math.abs(dy)?[0,dx>0?1:-1]:[dy>0?1:-1,0], p=down.p; down=null; sel=null; trySwap(p,[p[0]+d[0],p[1]+d[1]]); });
 cv.addEventListener('pointerup',function(e){ if(!down)return; var p=down.p; down=null;
  if(sel&&Math.abs(sel[0]-p[0])+Math.abs(sel[1]-p[1])===1){ var s=sel; sel=null; trySwap(s,p); } else { sel=(sel&&sel[0]===p[0]&&sel[1]===p[1])?null:p; try{ tone(600,.03,'sine',.05,0); }catch(_){} } });
 document.getElementById('lpHam').onclick=function(){ if(ham<1||busy||over)return; hamOn=!hamOn; hud(); bubble(hamOn?'Tap a piece to break it 🔨':''); };
 document.getElementById('lpMix').onclick=function(){ if(mix<1||busy||over)return; mix--; shuffle(false); hud(); };
 /* fin */
 function end(okWin){ GAME.stop(); var G=st(); if(okWin)G.lv=level+1; G.best=Math.max(G.best||0,pts); save(); var b=document.getElementById('rewBody');
  b.innerHTML='<div class="chest"><img src="'+IMG+(okWin?'star':'moon')+'.webp" alt="" style="width:110px"></div><h2>'+(okWin?'¡Nivel '+level+' superado!':'¡Casi!')+'</h2><p>'+(okWin?'Armaste todas las palabras. ¡Se abrió el nivel '+(level+1)+'!':'Te quedaste sin movimientos. ¡Probá otra vez!')+'</p><div class="rewpill">Puntos: '+pts+'</div>'
   +(done.length?'<div class="bk-words gd-words"><small>Words you made</small>'+done.map(function(w2){ var a=art(w2.en); return '<button onclick="say(\''+w2.en+'\')">'+(a?'<b><img src="'+a+'" alt=""></b>':'')+'<span>'+w2.en+'</span><i>'+w2.es+'</i></button>'; }).join('')+'</div>':'')
   +'<div class="rewpill">🔮 Te quedan '+(S.crys||0)+'</div><button class="btn teal" onclick="startLP()">'+(okWin?'Siguiente nivel':'Reintentar')+'</button><div style="height:8px"></div><button class="btn ghost" onclick="openArcade()">Volver a la Sala de Juegos</button>';
  show('s-reward'); if(okWin){ try{ sWin(); burst(160); }catch(e){} } }
 /* dibujo */
 function rr(x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
 var last=performance.now();
 function draw(t,dt){ c.clearRect(0,0,W,H); var bg=im('bg'); if(bg.complete&&bg.naturalWidth)c.drawImage(bg,0,0,W,H);
  for(var r=0;r<N;r++)for(var cc=0;cc<N;cc++){ c.fillStyle=(r+cc)%2?'rgba(60,90,200,.35)':'rgba(40,70,180,.35)'; rr(BX+cc*CW+2,BY+r*CH+2,CW-4,CH-4,CW*0.16); c.fill(); }
  var need=word&&li<word.en.length?word.en[li].toUpperCase():'';
  c.save(); c.beginPath(); c.rect(BX,BY,CW*N,CH*N); c.clip();
  for(var r2=0;r2<N;r2++)for(var c2=0;c2<N;c2++){ var q=B[r2][c2]; if(!q)continue; if(q.y<0){ q.vy=(q.vy||0)+dt*45; q.y=Math.min(0,q.y+q.vy*dt); if(q.y===0)q.vy=0; } else q.y=0;
   var fr=r2, fc=c2; if(SWP){ var k=Math.min(1,SWP.t/0.16); var st0=(SWP.a[0]===r2&&SWP.a[1]===c2)?SWP.b:(SWP.b[0]===r2&&SWP.b[1]===c2)?SWP.a:null; if(st0){ fr=st0[0]+(r2-st0[0])*k; fc=st0[1]+(c2-st0[1])*k; } }
   var cx=BX+(fc+0.5)*CW, cy=BY+(fr+0.5+q.y)*CH;
   var img=im(q.t), s=CW*(q.t==='orb'?0.92:0.8);
   if(q.sp){ c.save(); c.shadowColor='#FFF6B0'; c.shadowBlur=14+6*Math.sin(t/120); }
   if(sel&&sel[0]===r2&&sel[1]===c2){ c.save(); c.strokeStyle='#fff'; c.lineWidth=3; rr(BX+c2*CW+3,BY+r2*CH+3,CW-6,CH-6,CW*0.18); c.stroke(); c.restore(); s*=1.06; }
   if(img.complete&&img.naturalWidth){ var ih=s*img.naturalHeight/img.naturalWidth; c.drawImage(img,cx-s/2,cy-ih/2,s,ih); }
   if(q.sp){ c.restore(); c.fillStyle='rgba(255,255,255,.85)'; if(q.sp==='row')c.fillRect(cx-s*0.45,cy-2,s*0.9,4); else c.fillRect(cx-2,cy-s*0.45,4,s*0.9); }
 }
  c.restore();
  FX=FX.filter(function(f){ f.life-=dt; var k=1-f.life/0.35, s=CW*(0.8+k*0.6), img=im(f.t); c.globalAlpha=Math.max(0,f.life/0.35); if(img.complete)c.drawImage(img,BX+(f.x+0.5)*CW-s/2,BY+(f.y+0.5)*CH-s/2,s,s);
   c.fillStyle='#fff'; for(var i=0;i<6;i++){ var a=i/6*Math.PI*2+k; c.beginPath(); c.arc(BX+(f.x+0.5)*CW+Math.cos(a)*k*CW*0.7,BY+(f.y+0.5)*CH+Math.sin(a)*k*CW*0.7,3,0,7); c.fill(); } c.globalAlpha=1; return f.life>0; });
  fly=fly.filter(function(f){ f.life-=dt; var k=1-f.life/0.6, sx=BX+(f.x+0.5)*CW, sy=BY+(f.y+0.5)*CH, ty=-20; var x=sx+(W/2-sx)*k, y=sy+(ty-sy)*k-Math.sin(k*Math.PI)*60;
   c.font='900 '+Math.round(CW*0.5)+'px "EQ Baloo",sans-serif'; c.textAlign='center'; c.fillStyle='#FFE45C'; c.strokeStyle='#7A3E00'; c.lineWidth=5; c.strokeText(f.l,x,y); c.fillText(f.l,x,y); return f.life>0; }); }
 function loop(t){ if(!GAME.on)return; var dt=Math.min(0.05,(t-last)/1000); last=t;
  if(SWP){ SWP.t+=dt; if(SWP.t>=0.16){ var cb=SWP.cb; SWP=null; cb&&cb(); } }
  draw(t,dt); GAME.raf=requestAnimationFrame(loop); }
 fill(); while(!anyMove())fill(); hud(); newWord(); GAME.on=true; GAME.raf=requestAnimationFrame(loop);
 window.__lp={B:B,swap:trySwap,state:function(){ return {moves:moves,done:done.length,need:need,li:li,word:word&&word.en,busy:busy,over:over}; },runs:findRuns};
}
})();
