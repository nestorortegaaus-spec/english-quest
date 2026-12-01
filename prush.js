/* 🌀 PORTAL RUSH — juego nuevo inventado desde cero (dueño 30/11): distinto de Magic Run (que es de carriles).
   Tu amigo de la Casa VUELA hacia arriba por el cielo mágico. Un solo dedo: deslizás para moverlo a los costados
   (el dedo puede ir en cualquier parte de la pantalla, no tapa al personaje).
   Arriba se ve el dibujo y la palabra en inglés: hay que pasar por los PORTALES que tienen la letra que sigue.
   Esquivar las nubes de tormenta ⛈️ (sacan un corazón) y juntar gemitas ✨ (puntos y cargan el poder).
   Tocar DOS VECES (o el botón de abajo) = SÚPER PODER: escudo + imán + turbo unos segundos.
   Palabra completa → aparece el PORTAL DORADO con el dibujo → "New word!". Cada partida: 3 palabras (~1 minuto), 1 🔮.
   No da gemas de la app (regla: los arcade no dan gemas). */
(function(){
function art(en){ try{ return window.albArt?albArt(en):''; }catch(e){ return ''; } }
function st(){ if(!S.prush)S.prush={best:0,runs:0}; return S.prush; }
var USED={};
function pickWord(lvl){ var mn=lvl<2?3:3, mx=lvl<2?4:5, out=[];
 try{ UNITS.forEach(function(u){ if(u.isP)return; picW(u.w).forEach(function(w){ var e=String(w.en||''); if(w.np||!/^[a-z]+$/.test(e)||e.length<mn||e.length>mx)return; out.push(w); }); }); }catch(e){}
 try{ if(window.prioW)out=prioW(out); }catch(e){}
 var wa=out.filter(function(w){ return art(w.en)&&!USED[w.en]; }); if(!wa.length)wa=out.filter(function(w){ return !USED[w.en]; }); if(!wa.length)wa=out;
 var w=wa.length?wa[Math.floor(Math.random()*Math.min(wa.length,25))]:{en:'star',es:'estrella'}; USED[w.en]=1; return w; }
var IMS={}; function img(src){ if(!IMS[src]){ var i=new Image(); i.src=src; IMS[src]=i; } return IMS[src]; }

window.startPR=function(){ ARCADE_RET=true; GAME.stop(); show('s-game');
 if((S.crys||0)<1){ try{sBad();}catch(e){} toast('Necesitás 🔮. ¡Estudiá un poco para ganar cristales!'); openArcade(); return; }
 S.crys--; save();
 try{ mgSetup('🌀 Portal Rush'); }catch(e){} var sc=document.getElementById('s-game'); sc.classList.add('lp'); sc.classList.remove('bk'); sc.classList.remove('mz');
 document.getElementById('gameHost').innerHTML='<div class="lp-wrap" id="lpW"><div class="lp-goal" id="lpGoal"></div><div class="lp-stage" id="lpStage"><canvas id="lpCv"></canvas><div class="lp-say" id="lpSay"></div></div>'
  +'<button class="prr-pause" id="prrP">❚❚</button></div>';
 run(); };

function run(){
 var stage=document.getElementById('lpStage'), cv=document.getElementById('lpCv'), c=cv.getContext('2d'), goal=document.getElementById('lpGoal');
 var W=window.innerWidth, H=window.innerHeight, DPR=Math.min(2,window.devicePixelRatio||1);
 cv.width=W*DPR; cv.height=H*DPR; cv.style.width=W+'px'; cv.style.height=H+'px'; stage.style.width=W+'px'; stage.style.height=H+'px'; c.setTransform(DPR,0,0,DPR,0,0);
 var U=Math.min(W/390,H/760)*1; /* escala general */
 var pet=img((function(){ try{ return buddyImg('happy'); }catch(e){ return 'img/pet/fox_2_happy.webp'; } })()), petIdle=img((function(){ try{ return buddyImg('idle'); }catch(e){ return ''; } })());
 var A='img/prush/', AI={}; ['p_on','p_glow','p_bad','p_ok','gold','vortex','sparkle','poof','storm','rain','spiky','tornado','gem_c','gem_p','orb','shield','bg0','bg1','bg2','bg3'].forEach(function(n){ AI[n]=img(A+n+'.webp'); }); /* arte ChatGPT (dueño 1/12) */
 function ok(i){ return i&&i.complete&&i.naturalWidth; }
 function spr(n,x,y,w,rot,al){ var i=AI[n]; if(!ok(i))return false; var h=w*i.naturalHeight/i.naturalWidth; c.save(); if(al!=null)c.globalAlpha=al; c.translate(x,y); if(rot)c.rotate(rot); c.drawImage(i,-w/2,-h/2,w,h); c.restore(); return true; }
 var BGO=Math.floor(Math.random()*4);
 var P={x:W/2,y:H*0.7,vx:0,r:30*U,tilt:0}, hearts=3, inv=0, power=0, powT=0, score=0, combo=0, speed=250*U, dist=0;
 var wordN=0, word=null, li=0, WORDS=[], OBJ=[], FX=[], rowT=1.2, needLetterRow=true, bigPortal=null, paused=false, over=false, t0=performance.now(), shake=0, flash=0, missT=0;
 var sayEl=document.getElementById('lpSay'); if(sayEl)sayEl.style.cssText='top:auto;bottom:'+Math.round(132*U+20)+'px;white-space:normal;width:max-content;max-width:86%;text-align:center;font-size:16px;padding:8px 14px;';
 function bubble(t,ms){ if(!sayEl)return; sayEl.innerHTML=t; sayEl.classList.add('on'); clearTimeout(bubble.t); bubble.t=setTimeout(function(){ sayEl.classList.remove('on'); },ms||2200); }
 function snd(f,d,ty,v,w){ try{ tone(f,d,ty,v,w); }catch(e){} }
 function sayW(t,r){ try{ say(t,r||0.9); }catch(e){} }
 function drawGoal(){ if(!word)return; var a=art(word.en);
  goal.innerHTML='<div class="pr-goal prr-goal">'+(a?'<img src="'+a+'" alt="">':'')+word.en.split('').map(function(ch,i){ return '<b class="'+(i<li?'on':i===li?'next':'')+'">'+(i<li?ch.toUpperCase():i===li?ch.toUpperCase():'')+'</b>'; }).join('')+'</div>'
   +'<div class="prr-hud"><span>'+'❤️'.repeat(hearts)+'<i>'+'🤍'.repeat(3-hearts)+'</i></span><span>✨ '+score+'</span></div>'; }
 function newWord(){ wordN++; word=pickWord(wordN); li=0; needLetterRow=true; rowT=1.0; drawGoal(); var a=art(word.en);
  setTimeout(function(){ sayW(word.en,0.85); },300); bubble('Spell <b>'+word.en.toUpperCase()+'</b>! Pasá por la letra <b>'+word.en[0].toUpperCase()+'</b>',2400); }
 /* ---------- aparición de cosas ---------- */
 var ABC='abcdefghijklmnopqrstuvwxyz';
 function letterRow(){ var need=word.en[li], n=wordN<2?2:3, pos=[], opts=[need];
  while(opts.length<n){ var l=ABC[Math.floor(Math.random()*26)]; if(opts.indexOf(l)<0)opts.push(l); }
  opts.sort(function(){ return Math.random()-.5; }); var row={id:Math.random(),need:li,done:false};
  opts.forEach(function(l,i){ var x=W*(i+0.5)/n+(Math.random()-.5)*W*0.06; OBJ.push({k:'portal',x:x,y:-60*U,r:44*U,l:l,ok:l===need,row:row,ph:Math.random()*6}); });
  if(wordN>=2&&Math.random()<0.5){ OBJ.push({k:'cloud',sk:'storm',x:Math.random()*W,y:-260*U,r:32*U,vx:(Math.random()<.5?-1:1)*60*U}); } }
 function hazardRow(){ var pat=Math.random();
  if(pat<0.45){ /* fila de gemitas en zigzag */ var x0=W*(0.2+Math.random()*0.6); for(var i=0;i<6;i++)OBJ.push({k:'gem',x:x0+Math.sin(i*0.9)*W*0.18,y:-40*U-i*46*U,r:16*U}); }
  else if(pat<0.8){ /* nubes de tormenta */ var n=wordN<2?1:2; for(var j=0;j<n;j++){ var sk=['storm','rain','spiky','tornado'][wordN<2?(Math.random()<.5?0:1):(Math.random()*4)|0]; OBJ.push({k:'cloud',sk:sk,x:W*(0.15+Math.random()*0.7),y:-60*U-j*120*U,r:34*U,vx:(wordN>=2||sk==='tornado')?(Math.random()<.5?-1:1)*(40+Math.random()*50)*U:0}); } for(var g=0;g<3;g++)OBJ.push({k:'gem',x:W*(0.15+Math.random()*0.7),y:-200*U-g*50*U,r:16*U}); }
  else { OBJ.push({k:'orb',x:W*(0.2+Math.random()*0.6),y:-60*U,r:22*U}); for(var h=0;h<4;h++)OBJ.push({k:'gem',x:W*0.5+(h-1.5)*44*U,y:-180*U,r:16*U}); } }
 function spawn(dt){ if(bigPortal)return; rowT-=dt*(speed/(250*U)); if(rowT>0)return;
  if(needLetterRow&&li<word.en.length){ letterRow(); needLetterRow=false; rowT=1.7; } else { hazardRow(); needLetterRow=true; rowT=1.5; } }
 /* ---------- control táctil: el dedo arrastra (en cualquier lugar) · doble toque = poder ---------- */
 var touch=null, lastTap=0;
 cv.onpointerdown=function(e){ if(paused||over)return; try{ cv.setPointerCapture(e.pointerId); }catch(_){} touch={id:e.pointerId,x:e.clientX,sx:e.clientX,sy:e.clientY,t:performance.now()}; };
 cv.onpointermove=function(e){ if(!touch||e.pointerId!==touch.id||paused)return; var dx=e.clientX-touch.x; touch.x=e.clientX; P.x=Math.max(P.r,Math.min(W-P.r,P.x+dx*1.35)); P.tilt=Math.max(-0.35,Math.min(0.35,dx*0.04)); };
 cv.onpointerup=function(e){ if(!touch)return; var tap=Math.hypot(e.clientX-touch.sx,e.clientY-touch.sy)<12&&performance.now()-touch.t<260; touch=null;
  if(tap){ var now=performance.now(); if(now-lastTap<330){ usePower(); lastTap=0; } else lastTap=now; } };
 cv.onpointercancel=function(){ touch=null; };
 var PB={x:W-74*U,y:H-90*U,r:38*U};
 function usePower(){ if(power<1){ bubble('Juntá ✨ para cargar el poder',1500); snd(220,.06,'sine',.06,0); return; } power=0; powT=4; inv=Math.max(inv,4); snd(520,.1,'triangle',.15,0); snd(780,.12,'triangle',.15,.08); snd(1040,.16,'triangle',.15,.16); bubble('⚡ ¡SÚPER PODER!',1200); sayW('Super power!'); flash=0.4; }
 document.getElementById('prrP').onclick=function(){ if(over)return; paused=!paused; this.textContent=paused?'▶':'❚❚'; if(paused)showPause(); else hidePause(); };
 function showPause(){ var o=document.createElement('div'); o.className='prr-pov'; o.id='prrPov'; o.innerHTML='<div><h2>Pausa</h2><button class="btn teal" id="prrGo">▶ Seguir</button><div style="height:8px"></div><button class="btn ghost" id="prrX">Salir</button></div>'; document.getElementById('lpW').appendChild(o);
  o.querySelector('#prrGo').onclick=function(){ paused=false; document.getElementById('prrP').textContent='❚❚'; hidePause(); }; o.querySelector('#prrX').onclick=function(){ GAME.stop(); openArcade(); }; }
 function hidePause(){ var o=document.getElementById('prrPov'); if(o)o.remove(); last=performance.now(); }
 /* ---------- lógica ---------- */
 function hit(o){ var dx=o.x-P.x, dy=o.y-P.y, rr=o.r+P.r*0.8; return dx*dx+dy*dy<rr*rr; }
 function burst(x,y,cols,n,sp){ for(var i=0;i<(n||12);i++){ var a=Math.random()*6.28, v=(sp||160)*U*(0.4+Math.random()); FX.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:0.6,c:cols[i%cols.length],s:(3+Math.random()*4)*U}); } }
 function fxImg(n,x,y,sz){ FX.push({img:n,x:x,y:y,vx:0,vy:0,life:0.5,max:0.5,sz:sz}); }
 function popText(x,y,t,col){ FX.push({x:x,y:y,vx:0,vy:-60*U,life:0.9,txt:t,c:col||'#fff'}); }
 function gotLetter(o){ var row=o.row; row.done=true; li++; combo++; score+=20*combo; snd(880+li*90,.1,'triangle',.15,0); snd(1320+li*90,.1,'triangle',.12,.07); sayW(o.l,1);
  burst(o.x,o.y,['#FFE45C','#FF9BF5','#8EE8FF'],22,240); popText(o.x,o.y-40*U,o.l.toUpperCase()+'!','#FFE45C'); fxImg('sparkle',o.x,o.y,o.r*3); fxImg('p_ok',o.x,o.y,o.r*2.3); flash=0.15;
  OBJ.forEach(function(q){ if(q.row===row&&q!==o)q.fade=1; }); o.dead=true; drawGoal();
  if(li>=word.en.length){ bigPortal={x:W/2,y:-140*U,r:90*U,ph:0}; bubble('¡Muy bien! Entrá al <b>portal dorado</b> 🌀',2000); } else bubble('Ahora la <b>'+word.en[li].toUpperCase()+'</b>',1400); }
 function wrongLetter(o){ if(o.bad)return; o.bad=1; combo=0; snd(240,.12,'square',.07,0); shake=0.2; popText(o.x,o.y-40*U,'Oops!','#FF8A8A'); bubble('Buscá la <b>'+word.en[li].toUpperCase()+'</b>',1400); sayW(word.en[li]); }
 function hurt(){ if(inv>0)return; hearts--; inv=1.6; combo=0; shake=0.35; snd(160,.25,'sawtooth',.08,0); burst(P.x,P.y,['#9AA3C9','#6C76A8','#fff'],16,200); drawGoal();
  if(hearts<=0){ over=true; setTimeout(function(){ end(false); },700); } else bubble('⛈️ ¡Cuidado con las nubes!',1400); }
 function enterBig(){ var w=word; bigPortal=null; WORDS.push(w); snd(660,.1,'triangle',.15,0); snd(990,.12,'triangle',.15,.1); snd(1320,.18,'triangle',.15,.2); flash=0.5; burst(P.x,P.y,['#FFE45C','#FF9BF5','#8EE8FF','#fff'],40,320);
  OBJ=[]; paused=true; wordCard(w,function(){ paused=false; last=performance.now(); if(WORDS.length>=3){ over=true; end(true); } else { speed*=1.15; newWord(); } }); }
 var last=performance.now();
 function update(dt){ if(paused||over&&hearts<=0)return; var sp=speed*(powT>0?1.6:1); dist+=sp*dt;
  if(inv>0)inv-=dt; if(powT>0)powT-=dt; P.tilt*=0.9;
  spawn(dt);
  OBJ.forEach(function(o){ o.y+=sp*dt; if(o.vx){ o.x+=o.vx*dt; if(o.x<o.r||o.x>W-o.r)o.vx*=-1; } if(o.fade)o.fade-=dt*3;
   if(powT>0&&o.k==='gem'){ var dx=P.x-o.x, dy=P.y-o.y, d=Math.hypot(dx,dy); if(d<220*U){ o.x+=dx/d*520*U*dt; o.y+=dy/d*520*U*dt; } }
   if(o.dead||o.fade)return;
   if(hit(o)){ if(o.k==='gem'){ o.dead=true; score+=5; power=Math.min(1,power+0.08); snd(1200+Math.random()*300,.05,'sine',.08,0); burst(o.x,o.y,['#8EE8FF','#fff'],6,120); drawGoal(); }
    else if(o.k==='orb'){ o.dead=true; power=1; snd(700,.1,'triangle',.12,0); snd(1050,.1,'triangle',.12,.06); bubble('⚡ ¡Poder listo! Tocá dos veces',1600); burst(o.x,o.y,['#FFE45C','#fff'],14,180); }
    else if(o.k==='cloud'){ if(powT>0){ o.dead=true; fxImg('poof',o.x,o.y,o.r*3); burst(o.x,o.y,['#C9D2F5','#fff'],14,220); score+=10; popText(o.x,o.y,'Poof!'); } else hurt(); }
    else if(o.k==='portal'){ if(o.ok&&!o.row.done)gotLetter(o); else if(!o.ok)wrongLetter(o); } } });
  /* fila de letras que se pasó sin la correcta: vuelve a venir */
  OBJ.forEach(function(o){ if(o.k==='portal'&&o.ok&&!o.row.done&&o.y>H+60*U&&!o.row.miss){ o.row.miss=1; combo=0; needLetterRow=true; rowT=Math.min(rowT,0.6); bubble('La <b>'+word.en[li].toUpperCase()+'</b> vuelve a venir 🔁',1400); } });
  OBJ=OBJ.filter(function(o){ return !o.dead&&o.y<H+120*U&&!(o.fade!=null&&o.fade<=0&&o.fade!==undefined&&o.fade<0); });
  if(bigPortal){ bigPortal.y+=sp*dt*0.8; bigPortal.ph+=dt; if(bigPortal.y>P.y-20*U&&Math.abs(bigPortal.x-P.x)<bigPortal.r*1.1){ enterBig(); } else if(bigPortal.y>H+bigPortal.r){ bigPortal.y=-140*U; bigPortal.x=W*(0.3+Math.random()*0.4); bubble('¡Pasá por el medio del portal dorado!',1500); } }
  FX=FX.filter(function(f){ f.life-=dt; f.x+=f.vx*dt; f.y+=f.vy*dt; return f.life>0; }); }
 /* ---------- dibujo ---------- */
 var STARS=[]; for(var i=0;i<70;i++)STARS.push({x:Math.random()*W,y:Math.random()*H,z:0.2+Math.random()*0.8});
 var CL=[]; for(var j=0;j<6;j++)CL.push({x:Math.random()*W,y:Math.random()*H,s:0.6+Math.random()*0.8});
 var SKY=[['#5FB8FF','#B9E6FF'],['#FF9A8B','#FFD8A8'],['#3A2A8A','#8A5CD8'],['#14164A','#4A2A8A']];
 function cloudShape(x,y,s,col){ c.fillStyle=col; c.beginPath(); c.arc(x,y,24*s,0,7); c.arc(x+26*s,y+6*s,20*s,0,7); c.arc(x-26*s,y+6*s,18*s,0,7); c.arc(x+8*s,y-14*s,18*s,0,7); c.fill(); }
 function draw(t,dt){ var sk=SKY[Math.min(SKY.length-1,wordN-1)]||SKY[0]; var g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,sk[0]); g.addColorStop(1,sk[1]); c.fillStyle=g; c.fillRect(0,0,W,H);
  var bgi=AI['bg'+((BGO+wordN-1)%4)]; if(ok(bgi)){ var bh=W*bgi.naturalHeight/bgi.naturalWidth, off=(dist*0.25)%(bh*2);
   for(var yy=off-bh*2;yy<H;yy+=bh){ var k2=Math.round((yy-off)/bh); c.save(); if(k2%2){ c.translate(0,yy+bh); c.scale(1,-1); c.drawImage(bgi,0,0,W,bh); } else c.drawImage(bgi,0,yy,W,bh); c.restore(); } }
  c.save(); if(shake>0){ shake-=dt; c.translate((Math.random()-.5)*shake*30,(Math.random()-.5)*shake*30); }
  var sp=paused?0:speed*(powT>0?1.6:1);
  STARS.forEach(function(s2){ s2.y+=sp*dt*s2.z*0.35; if(s2.y>H){ s2.y=-4; s2.x=Math.random()*W; } c.fillStyle='rgba(255,255,255,'+(0.3+s2.z*0.5)+')'; c.fillRect(s2.x,s2.y,2*s2.z+1,(powT>0?10:2)*s2.z+1); });
  if(!ok(bgi))CL.forEach(function(q){ q.y+=sp*dt*0.25*q.s; if(q.y>H+60){ q.y=-60; q.x=Math.random()*W; } cloudShape(q.x,q.y,q.s*U,'rgba(255,255,255,.35)'); });
  /* portal dorado */
  if(bigPortal&&ok(AI.gold)){ var b=bigPortal; spr('vortex',b.x,b.y,b.r*1.9,t/400); var ai2=art(word.en), pi2=ai2?img(ai2):null;
   c.save(); c.shadowColor='#FFD84A'; c.shadowBlur=24; spr('gold',b.x,b.y,b.r*2.3); c.restore(); /* el centro del marco es blanco: el dibujo va encima */
   if(ok(pi2)){ c.save(); c.beginPath(); c.arc(b.x,b.y,b.r*0.66,0,7); c.clip(); c.drawImage(pi2,b.x-b.r*0.56,b.y-b.r*0.56,b.r*1.12,b.r*1.12); c.restore(); }
   c.fillStyle='#fff'; c.font='900 '+Math.round(26*U)+'px "EQ Baloo",sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=6; c.strokeStyle='rgba(60,20,110,.85)'; c.strokeText(word.en.toUpperCase(),b.x,b.y+b.r*1.3); c.fillText(word.en.toUpperCase(),b.x,b.y+b.r*1.3); }
  else if(bigPortal){ var b=bigPortal; c.save(); c.translate(b.x,b.y); for(var a2=0;a2<4;a2++){ c.rotate(t/600+a2); c.strokeStyle=['rgba(255,220,90,.9)','rgba(255,150,240,.8)','rgba(140,230,255,.8)','rgba(255,255,255,.7)'][a2]; c.lineWidth=8*U; c.beginPath(); c.arc(0,0,b.r*(0.45+a2*0.14),0,4.4); c.stroke(); }
   c.restore(); c.save(); c.shadowColor='#FFD84A'; c.shadowBlur=30; c.strokeStyle='#FFD84A'; c.lineWidth=10*U; c.beginPath(); c.arc(b.x,b.y,b.r,0,7); c.stroke(); c.restore();
   var ai=art(word.en); if(ai){ var pi=img(ai); if(pi.complete&&pi.naturalWidth){ c.save(); c.beginPath(); c.arc(b.x,b.y,b.r*0.62,0,7); c.clip(); c.fillStyle='rgba(255,255,255,.9)'; c.fillRect(b.x-b.r,b.y-b.r,b.r*2,b.r*2); c.drawImage(pi,b.x-b.r*0.55,b.y-b.r*0.55,b.r*1.1,b.r*1.1); c.restore(); } }
   c.fillStyle='#fff'; c.font='900 '+Math.round(24*U)+'px "EQ Baloo",sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(word.en.toUpperCase(),b.x,b.y+b.r+22*U); }
  /* objetos */
  OBJ.forEach(function(o){ var al=o.fade!=null&&o.fade!==undefined&&o.fade<1?Math.max(0,o.fade):1; c.globalAlpha=al;
   if(o.k==='portal'&&ok(AI.p_on)){ o.ph+=dt*3; var near=Math.abs(o.x-P.x)<o.r*1.6&&o.y<P.y&&P.y-o.y<180*U; spr(o.bad?'p_bad':near?'p_glow':'p_on',o.x,o.y,o.r*2.35,Math.sin(o.ph*0.3)*0.08);
     c.font='900 '+Math.round(40*U)+'px "EQ Baloo",sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=7; c.strokeStyle='rgba(40,10,90,.9)'; c.strokeText(o.l.toUpperCase(),o.x,o.y+2*U); c.fillStyle='#fff'; c.fillText(o.l.toUpperCase(),o.x,o.y+2*U); }
   else if(o.k==='portal'){ o.ph+=dt*3; var ring=o.bad?['#FF6B6B','#B33A3A']:['#C59BFF','#5BE1FF']; c.save(); c.translate(o.x,o.y); c.rotate(o.ph); var rg=c.createRadialGradient(0,0,o.r*0.2,0,0,o.r); rg.addColorStop(0,o.bad?'rgba(90,20,30,.9)':'rgba(40,10,90,.95)'); rg.addColorStop(1,o.bad?'rgba(200,60,60,.6)':'rgba(120,60,220,.7)'); c.fillStyle=rg; c.beginPath(); c.arc(0,0,o.r,0,7); c.fill();
     c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=3*U; c.beginPath(); c.arc(0,0,o.r*0.6,0,3.6); c.stroke(); c.restore();
     c.save(); c.shadowColor=ring[1]; c.shadowBlur=16; var lg=c.createLinearGradient(o.x-o.r,o.y-o.r,o.x+o.r,o.y+o.r); lg.addColorStop(0,ring[0]); lg.addColorStop(1,ring[1]); c.strokeStyle=lg; c.lineWidth=7*U; c.beginPath(); c.arc(o.x,o.y,o.r,0,7); c.stroke(); c.restore();
     c.fillStyle='#fff'; c.font='900 '+Math.round(38*U)+'px "EQ Baloo",sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(o.l.toUpperCase(),o.x,o.y+2*U); }
   else if(o.k==='gem'&&ok(AI.gem_c)){ spr(((o.x*7)|0)%2?'gem_p':'gem_c',o.x,o.y,o.r*2.2*(1+0.08*Math.sin(t/150+o.x))); }
   else if(o.k==='gem'){ var s3=o.r*2*(1+0.1*Math.sin(t/150+o.x)); if(gemI.complete&&gemI.naturalWidth)c.drawImage(gemI,o.x-s3/2,o.y-s3/2,s3,s3); else { c.fillStyle='#8EE8FF'; c.beginPath(); c.arc(o.x,o.y,o.r,0,7); c.fill(); } }
   else if(o.k==='orb'&&ok(AI.orb)){ spr('orb',o.x,o.y,o.r*2.6*(1+0.08*Math.sin(t/120))); }
   else if(o.k==='orb'){ c.save(); c.shadowColor='#FFE45C'; c.shadowBlur=20; c.fillStyle='#FFE45C'; c.beginPath(); c.arc(o.x,o.y,o.r,0,7); c.fill(); c.restore(); c.font=Math.round(26*U)+'px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('⚡',o.x,o.y+1); }
   else if(o.k==='cloud'&&ok(AI[o.sk||'storm'])){ spr(o.sk||'storm',o.x,o.y,o.r*2.6,o.sk==='spiky'?t/500:Math.sin(t/300+o.x)*0.06); }
   else if(o.k==='cloud'){ cloudShape(o.x,o.y,o.r/30,'#5A5F86'); cloudShape(o.x,o.y-4*U,o.r/34,'#7A80AA'); c.fillStyle='#FFE45C'; c.beginPath(); c.moveTo(o.x-4*U,o.y+14*U); c.lineTo(o.x+8*U,o.y+14*U); c.lineTo(o.x,o.y+28*U); c.lineTo(o.x+12*U,o.y+28*U); c.lineTo(o.x-6*U,o.y+48*U); c.lineTo(o.x,o.y+32*U); c.lineTo(o.x-10*U,o.y+32*U); c.closePath(); c.fill();
     c.fillStyle='#fff'; c.beginPath(); c.arc(o.x-9*U,o.y-2*U,4*U,0,7); c.arc(o.x+9*U,o.y-2*U,4*U,0,7); c.fill(); c.fillStyle='#222'; c.beginPath(); c.arc(o.x-9*U,o.y-1*U,2*U,0,7); c.arc(o.x+9*U,o.y-1*U,2*U,0,7); c.fill(); }
   c.globalAlpha=1; });
  /* estela y personaje */
  for(var k=0;k<6;k++){ c.fillStyle=powT>0?'rgba(255,220,90,'+(0.35-k*0.05)+')':'rgba(255,255,255,'+(0.25-k*0.04)+')'; c.beginPath(); c.arc(P.x+Math.sin(t/90+k)*4,P.y+P.r*0.9+k*14*U,(P.r*0.5-k*3*U),0,7); c.fill(); }
  if(!(inv>0&&powT<=0&&Math.floor(t/90)%2)){ var pim=pet.complete&&pet.naturalWidth?pet:petIdle; var ps=P.r*3.1, bob=Math.sin(t/140)*4*U; c.save(); c.translate(P.x,P.y+bob); c.rotate(P.tilt);
   if(powT>0&&!(ok(AI.shield))){ c.shadowColor='#FFE45C'; c.shadowBlur=30; c.strokeStyle='rgba(255,228,92,.8)'; c.lineWidth=4*U; c.beginPath(); c.arc(0,0,P.r*1.5,0,7); c.stroke(); }
   /* capa mágica */ c.fillStyle='#E84A8A'; c.beginPath(); c.moveTo(-P.r*0.7,-P.r*0.1); c.quadraticCurveTo(-P.r*1.3,P.r*1.2+Math.sin(t/80)*6,0,P.r*1.4); c.quadraticCurveTo(P.r*1.3,P.r*1.2+Math.cos(t/80)*6,P.r*0.7,-P.r*0.1); c.fill();
   if(pim.complete&&pim.naturalWidth)c.drawImage(pim,-ps/2,-ps*0.6,ps,ps*pim.naturalHeight/pim.naturalWidth); c.restore(); }
  if(powT>0&&ok(AI.shield)){ c.save(); c.globalAlpha=0.55+0.15*Math.sin(t/120); spr('shield',P.x,P.y,P.r*3.6,0); c.restore(); }
  FX.forEach(function(f){ c.globalAlpha=Math.min(1,f.life*2); if(f.img){ spr(f.img,f.x,f.y,f.sz*(1.2-0.4*f.life/f.max),0,Math.min(1,f.life/f.max*1.5)); c.globalAlpha=1; return; } if(f.txt){ c.fillStyle=f.c; c.font='900 '+Math.round(28*U)+'px "EQ Baloo",sans-serif'; c.textAlign='center'; c.lineWidth=5; c.strokeStyle='rgba(60,20,110,.8)'; c.strokeText(f.txt,f.x,f.y); c.fillText(f.txt,f.x,f.y); } else { c.fillStyle=f.c; c.beginPath(); c.arc(f.x,f.y,f.s,0,7); c.fill(); } c.globalAlpha=1; });
  c.restore();
  if(flash>0){ flash-=dt; c.fillStyle='rgba(255,255,255,'+flash+')'; c.fillRect(0,0,W,H); }
  /* botón de poder (abajo a la derecha) */
  c.save(); c.globalAlpha=power>=1?1:0.75; c.fillStyle='rgba(30,20,80,.55)'; c.beginPath(); c.arc(PB.x,PB.y,PB.r,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.3)'; c.lineWidth=6*U; c.beginPath(); c.arc(PB.x,PB.y,PB.r-4*U,0,7); c.stroke();
  c.strokeStyle='#FFE45C'; c.beginPath(); c.arc(PB.x,PB.y,PB.r-4*U,-Math.PI/2,-Math.PI/2+Math.PI*2*power); c.stroke(); c.font=Math.round(30*U)+'px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('⚡',PB.x,PB.y+2);
  if(power>=1){ c.strokeStyle='rgba(255,228,92,'+(0.5+0.5*Math.sin(t/150))+')'; c.lineWidth=3; c.beginPath(); c.arc(PB.x,PB.y,PB.r+6*U,0,7); c.stroke(); } c.restore();
  if(t-t0<5000){ c.fillStyle='rgba(255,255,255,'+Math.max(0,Math.min(1,(5000-(t-t0))/800))*0.9+')'; c.font='800 '+Math.round(15*U)+'px "EQ Baloo",sans-serif'; c.textAlign='center'; c.fillText('👆 Deslizá el dedo para mover · tocá 2 veces = ⚡',W/2,H-24*U); } }
 /* el botón ⚡ también se toca directo */
 cv.addEventListener('pointerdown',function(e){ var r=cv.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top; if(Math.hypot(x-PB.x,y-PB.y)<PB.r+8){ touch=null; usePower(); } });
 function wordCard(w,cb){ var wrap=document.getElementById('lpW'); if(!wrap){ cb(); return; } var a=art(w.en), el=document.createElement('div'); el.className='lp-card-ov';
  el.innerHTML='<div class="lp-card"><div class="lp-card-rib">✨ New word! ✨</div><div class="lp-card-pic">'+(a?'<img src="'+a+'" alt="">':'')+'</div><div class="lp-card-tiles">'+w.en.split('').map(function(ch){ return '<b>'+ch.toUpperCase()+'</b>'; }).join('')+'</div><div class="lp-card-en">'+w.en+'</div><div class="lp-card-es">'+(w.es||'')+'</div></div>';
  wrap.appendChild(el); var card=el.querySelector('.lp-card'); card.classList.add('in'); try{ sWin(); }catch(e){} setTimeout(function(){ sayW(w.en,0.85); },350);
  setTimeout(function(){ card.classList.remove('in'); card.classList.add('out'); el.classList.add('fade'); },2300); setTimeout(function(){ el.remove(); cb(); },2800); }
 function end(ok){ GAME.stop(); var G=st(); G.runs=(G.runs||0)+1; G.best=Math.max(G.best||0,score); save(); var b=document.getElementById('rewBody');
  b.innerHTML='<div class="chest" style="font-size:90px">'+(ok?'🌀':'⛈️')+'</div><h2>'+(ok?'¡Pasaste los 3 portales!':'¡Casi!')+'</h2><p>'+(ok?'Volaste por el cielo mágico y armaste 3 palabras.':'Las nubes de tormenta te ganaron esta vez. ¡Probá otra vez!')+'</p><div class="rewpill">✨ '+score+' · récord '+G.best+'</div>'
   +(WORDS.length?'<div class="bk-words gd-words"><small>Words you made</small>'+WORDS.map(function(w2){ var a=art(w2.en); return '<button onclick="say(\''+w2.en+'\')">'+(a?'<b><img src="'+a+'" alt=""></b>':'')+'<span>'+w2.en+'</span><i>'+(w2.es||'')+'</i></button>'; }).join('')+'</div>':'')
   +'<div class="rewpill">🔮 Te quedan '+(S.crys||0)+'</div><button class="btn teal" onclick="startPR()">Jugar otra vez (1 🔮)</button><div style="height:8px"></div><button class="btn ghost" onclick="openArcade()">Volver a la Sala de Juegos</button>';
  show('s-reward'); if(ok){ try{ sWin(); burst2(140); }catch(e){} } }
 function burst2(n){ try{ window.burst(n); }catch(e){} }
 function loop(t){ if(!GAME.on)return; var dt=Math.min(0.05,(t-last)/1000); last=t; update(dt); draw(t,dt); GAME.raf=requestAnimationFrame(loop); }
 window.__prr={P:P,state:function(){ return {word:word&&word.en,li:li,hearts:hearts,score:score,words:WORDS.length,objs:OBJ.length,over:over,paused:paused}; },obj:function(){ return OBJ; },power:function(){ power=1; usePower(); }};
 GAME.stop(); GAME.on=true; newWord(); GAME.raf=requestAnimationFrame(loop);
}
})();
