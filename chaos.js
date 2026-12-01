/* 💎 CRISTALES DEL CAOS — juego nuevo de la Sala (idea y bocetos del dueño 1/12). Original, no copia ningún juego.
   Tablero 8×7 de cristales (⭐ rojo · ⭕ azul · 🔺 verde · 🔷 amarillo · 🌙 violeta). Se juega:
   · CAMBIAR dos cristales vecinos (deslizar o tocar uno y después el otro) para alinear 3 o más → se rompen.
   · GRAVEDAD (botón redondo con 4 flechas, gasta 1 movimiento): todas las filas/columnas se corren un lugar hacia ese lado;
     el cristal que sale por un borde entra por el otro… salvo que salga por un PORTAL: si es del color pedido, ¡entra al portal!
     Después, los huecos que dejan los cristales rotos se llenan cayendo hacia el lado de la gravedad.
   · 4 en línea = ⭐ cristal ESTRELLA (rompe su fila y su columna) · 5 = 🌈 PRISMA (cambiado con un color, rompe todos los de ese color).
   · Obstáculos: cristal ENCADENADO (no se mueve; un match lo libera) y bloque de HIELO (2 golpes con matches al lado).
   · MEDIDOR DE CAOS: se llena rompiendo cristales; lleno → botón ¡CAOS TOTAL! (gran explosión en cruz).
   Objetivos en inglés (colores y números): "Break twelve red crystals!" / "Bring three blue crystals to the portal!".
   Cada 🔮 = 3 niveles seguidos. No da gemas (regla: los arcade no dan gemas). */
(function(){
var N=8, R=7, COL=[['red','rojo','#FF4B5C','#B8202F'],['blue','azul','#3FA9F5','#1458B8'],['green','verde','#3FCF6B','#178A3C'],['yellow','amarillo','#FFD23F','#C98A06'],['purple','violeta','#B26BFF','#6430C8']];
var NUM=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty','twenty-one','twenty-two','twenty-three','twenty-four','twenty-five','twenty-six','twenty-seven','twenty-eight','twenty-nine','thirty'];
var IMS={}; function img(src){ if(!IMS[src]){ var i=new Image(); i.src=src; IMS[src]=i; } return IMS[src]; } function ok(i){ return i&&i.complete&&i.naturalWidth; }
function st(){ if(!S.cc)S.cc={lv:1,best:0}; return S.cc; }
var RUN=0, DONE=[];
window.startCC=function(cont){ ARCADE_RET=true; GAME.stop(); show('s-game');
 if(!cont){ if((S.crys||0)<1){ try{sBad();}catch(e){} toast('Necesitás 🔮. ¡Estudiá un poco para ganar cristales!'); openArcade(); return; } S.crys--; save(); RUN=3; DONE=[]; }
 try{ mgSetup('💎 Cristales del Caos'); }catch(e){} var sc=document.getElementById('s-game'); sc.classList.add('lp'); sc.classList.remove('bk'); sc.classList.remove('mz');
 document.getElementById('gameHost').innerHTML='<div class="cc-wrap" id="ccW"><div class="cc-top"><div class="cc-pill" id="ccLv"></div><div class="cc-pill mv" id="ccMv"></div></div>'
  +'<div class="cc-boss" id="ccBoss" style="display:none"><canvas id="ccBc" width="220" height="110"></canvas><div class="cc-bi"><b>GUARDIÁN DEL CAOS</b><div class="cc-hp"><i id="ccHp"></i></div><span id="ccSh"></span></div></div><div class="cc-goal" id="ccGoal"></div><div class="cc-stage" id="ccStage"><canvas id="ccCv"></canvas><div class="lp-say" id="ccSay"></div></div>'
  +'<div class="cc-bot"><div class="cc-grav" id="ccGrav"><button data-g="u">▲</button><button data-g="l">◀</button><b id="ccGi">⬇</b><button data-g="r">▶</button><button data-g="d">▼</button><small>Gravedad</small></div>'
  +'<div class="cc-chaos"><div class="cc-ml">Medidor de Caos</div><div class="cc-meter"><i id="ccMeter"></i><span id="ccPct">0%</span></div><button class="cc-btn" id="ccBtn">¡CAOS TOTAL!</button></div></div>'
  +'<div class="cc-pws">'+[['bolt','fx/pw_bolt'],['bomb','fx/pw_bomb'],['prism','fx/pw_rainbow']].map(function(x){ return '<button data-p="'+x[0]+'"><img src="img/lp/'+x[1]+'.webp" alt=""><b id="ccP_'+x[0]+'">3</b></button>'; }).join('')+'</div></div>';
 play(st().lv); };

function play(level){
 var cv=document.getElementById('ccCv'), c=cv.getContext('2d'), stage=document.getElementById('ccStage'), DPR=Math.min(2,window.devicePixelRatio||1);
 var W=Math.min(window.innerWidth,520), avail=window.innerHeight-(stage.getBoundingClientRect().top||150)-190, CW=Math.floor(Math.min((W-36)/N,avail/R)), PAD=Math.round(CW*0.45);
 var CVW=CW*N+PAD*2, CVH=CW*R+PAD*2; cv.width=CVW*DPR; cv.height=CVH*DPR; cv.style.width=CVW+'px'; cv.style.height=CVH+'px'; c.setTransform(DPR,0,0,DPR,0,0);
 var BX=PAD, BY=PAD;
 /* objetivo del nivel: impares = romper; pares = portal */
 var bossLv=level%5===0, portalGoal=!bossLv&&level%2===0, tgt=(level*2+1)%5, need=portalGoal?Math.min(10,2+Math.floor(level/2)):Math.min(30,10+level*2), got=0, moves=portalGoal?16+Math.floor(level/3):18+Math.floor(level/3); if(level%5===0)moves=22+Math.floor(level/5); var MOVES0=moves;
 var PORT=[]; if(portalGoal||bossLv){ var pr=[[1,'l'],[R-2,'r']]; if(level>=6)pr=[[2,'l'],[R-3,'r'],[N-3,'u']]; pr.forEach(function(p){ PORT.push(p[1]==='l'?{r:p[0],c:0,s:'l'}:p[1]==='r'?{r:p[0],c:N-1,s:'r'}:p[1]==='u'?{r:0,c:p[0],s:'u'}:{r:R-1,c:p[0],s:'d'}); }); }
 var BHP=bossLv?40+level*3:0, bhp=BHP, shield=bossLv?3:0, PWC={bolt:3,bomb:3,prism:3}, sinceAtk=0;
 var grav='d', B=[], busy=false, over=false, chaos=0, FX=[], sel=null, idle=0, HINT=null, shake=0, combo=0;
 var goalEN=bossLv?'Defeat the Chaos Guardian!':portalGoal?'Bring '+NUM[need]+' '+COL[tgt][0]+' crystals to the portal!':'Break '+NUM[need]+' '+COL[tgt][0]+' crystals!';
 var goalES=bossLv?'Derrotá al guardián: cada cristal roto le pega':portalGoal?'Llevá '+need+' cristales '+COL[tgt][1]+'s al portal':'Rompé '+need+' cristales '+COL[tgt][1]+'s';
 function rnd(){ var r=Math.random(); if(!bossLv&&r<(portalGoal?0.3:0.24))return tgt; return (Math.random()*5)|0; }
 function mk(t){ return {t:t,sp:0,dr:0,dc:0}; }
 function at(r,cc){ return r>=0&&r<R&&cc>=0&&cc<N?B[r][cc]:null; }
 function fixed(q){ return !q||q.ice||q.ch; }
 /* armar tablero sin matches iniciales */
 for(var r=0;r<R;r++){ B.push([]); for(var cc=0;cc<N;cc++){ var t; do{ t=rnd(); }while((cc>=2&&B[r][cc-1].t===t&&B[r][cc-2].t===t)||(r>=2&&B[r-1][cc].t===t&&B[r-2][cc].t===t)); B[r].push(mk(t)); } }
 PORT.forEach(function(p){ if(B[p.r][p.c].t===tgt)B[p.r][p.c]=mk((tgt+1+((Math.random()*4)|0))%5); });
 if(level>=4){ for(var k=0;k<Math.min(6,level-2);k++){ var rr=1+((Math.random()*(R-2))|0), c2=(Math.random()*N)|0; if(!PORT.some(function(p){return p.r===rr||p.c===c2;}))B[rr][c2].ch=1; } }
 if(level>=6){ for(var k2=0;k2<Math.min(5,level-4);k2++){ var r3=1+((Math.random()*(R-2))|0), c3=(Math.random()*N)|0; if(!B[r3][c3].ch&&!PORT.some(function(p){return p.r===r3||p.c===c3;}))B[r3][c3]={ice:2,t:-2,dr:0,dc:0}; } }
 /* ---------- HUD ---------- */
 var sayEl=document.getElementById('ccSay'); if(sayEl)sayEl.style.cssText='top:auto;bottom:6px;white-space:normal;width:max-content;max-width:90%;text-align:center;';
 function bubble(t,ms){ if(!sayEl)return; sayEl.innerHTML=t; sayEl.classList.add('on'); clearTimeout(bubble.t); bubble.t=setTimeout(function(){ sayEl.classList.remove('on'); },ms||2200); }
 function snd(f,d,ty,v,w){ try{ tone(f,d,ty,v,w); }catch(e){} }
 function sayW(t,rt){ try{ say(t,rt||0.9); }catch(e){} }
 var GI={u:'⬆',d:'⬇',l:'⬅',r:'➡'};
 function hud(){ document.getElementById('ccLv').textContent='Nivel '+level; document.getElementById('ccMv').innerHTML='Movimientos: <b>'+moves+'</b>';
  document.getElementById('ccGoal').innerHTML='<canvas id="ccGI" width="88" height="88"></canvas><div><b>'+goalEN+'</b><span>'+goalES+(bossLv?'':' · <em>'+Math.min(got,need)+'/'+need+'</em>')+'</span></div>';
  var gc=document.getElementById('ccGI').getContext('2d'); gem(gc,tgt,44,44,70,0); if(portalGoal){ var pi=img('img/prush/p_on.webp'); if(ok(pi))gc.drawImage(pi,52,52,36,36); }
  var bx=document.getElementById('ccBoss'); if(bossLv){ bx.style.display='flex'; document.getElementById('ccHp').style.width=Math.max(0,bhp/BHP*100)+'%'; document.getElementById('ccSh').innerHTML=shield>0?'🛡️ Escudo: <b>'+shield+'</b> · el daño se reduce a la mitad':'⚔️ ¡Sin escudo! Pegale fuerte'; drawBoss(); }
  Object.keys(PWC).forEach(function(k){ var e=document.getElementById('ccP_'+k); if(e){ e.textContent=PWC[k]; e.parentNode.classList.toggle('off',PWC[k]<1); } });
  document.getElementById('ccMeter').style.width=Math.min(100,chaos)+'%'; document.getElementById('ccPct').textContent=Math.floor(Math.min(100,chaos))+'%';
  document.getElementById('ccBtn').classList.toggle('on',chaos>=100); document.getElementById('ccGi').textContent=GI[grav];
  [].forEach.call(document.querySelectorAll('#ccGrav button'),function(b){ b.classList.toggle('cur',b.dataset.g===grav); }); }
 /* ---------- dibujo de cristales (con código; si llega arte de ChatGPT se reemplaza) ---------- */
 function rrp(g,x,y,w,h,r2){ g.beginPath(); g.moveTo(x+r2,y); g.arcTo(x+w,y,x+w,y+h,r2); g.arcTo(x+w,y+h,x,y+h,r2); g.arcTo(x,y+h,x,y,r2); g.arcTo(x,y,x+w,y,r2); g.closePath(); }
 function poly(g,x,y,rad,n,rot){ g.beginPath(); for(var i=0;i<n;i++){ var a=rot+i/n*Math.PI*2; g.lineTo(x+Math.cos(a)*rad,y+Math.sin(a)*rad); } g.closePath(); }
 function star(g,x,y,ro,ri,n){ g.beginPath(); for(var i=0;i<n*2;i++){ var a=-Math.PI/2+i/(n*2)*Math.PI*2, rr2=i%2?ri:ro; g.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2); } g.closePath(); }
 function gem(g,t,x,y,s,tt){ var r2=s/2, C0=COL[t]||COL[0];
  var gr=g.createRadialGradient(x-r2*0.35,y-r2*0.4,r2*0.1,x,y,r2*1.1); gr.addColorStop(0,'#FFFFFF'); gr.addColorStop(0.25,C0[2]); gr.addColorStop(1,C0[3]);
  g.save(); g.shadowColor='rgba(0,0,0,.35)'; g.shadowBlur=s*0.08; g.shadowOffsetY=s*0.05; g.fillStyle=gr;
  if(t===0)poly(g,x,y,r2*0.98,6,Math.PI/6); else if(t===1){ g.beginPath(); g.arc(x,y,r2*0.95,0,7); } else if(t===2){ g.beginPath(); g.moveTo(x,y-r2*0.95); g.lineTo(x+r2*0.98,y+r2*0.78); g.lineTo(x-r2*0.98,y+r2*0.78); g.closePath(); }
  else if(t===3){ g.beginPath(); g.moveTo(x,y-r2); g.lineTo(x+r2,y); g.lineTo(x,y+r2); g.lineTo(x-r2,y); g.closePath(); } else { g.beginPath(); g.arc(x,y,r2*0.95,0,7); }
  g.fill(); g.restore(); g.lineWidth=Math.max(1.5,s*0.045); g.strokeStyle='rgba(255,255,255,.75)'; g.stroke();
  g.fillStyle='rgba(255,255,255,.55)';
  if(t===0){ star(g,x,y+r2*0.02,r2*0.5,r2*0.22,5); g.fill(); }
  else if(t===1){ g.save(); g.lineWidth=r2*0.22; g.strokeStyle='rgba(255,255,255,.55)'; g.beginPath(); g.arc(x,y,r2*0.48,0,7); g.stroke(); g.restore(); }
  else if(t===2){ g.beginPath(); g.moveTo(x,y-r2*0.4); g.lineTo(x+r2*0.42,y+r2*0.4); g.lineTo(x-r2*0.42,y+r2*0.4); g.closePath(); g.fill(); }
  else if(t===3){ g.beginPath(); g.moveTo(x,y-r2*0.45); g.lineTo(x+r2*0.45,y); g.lineTo(x,y+r2*0.45); g.lineTo(x-r2*0.45,y); g.closePath(); g.fill(); }
  else { g.beginPath(); g.arc(x+r2*0.05,y,r2*0.5,0,7); g.fill(); g.fillStyle=C0[2]; g.beginPath(); g.arc(x+r2*0.28,y-r2*0.12,r2*0.42,0,7); g.fill(); }
  g.fillStyle='rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(x-r2*0.35,y-r2*0.42,r2*0.2,r2*0.1,-0.6,0,7); g.fill(); }
 function prism(g,x,y,s,t){ var r2=s/2; g.save(); g.translate(x,y); g.rotate(t/900); var cg; try{ cg=g.createConicGradient(0,0,0); ['#FF4B5C','#FFB020','#FFE45C','#4FD06B','#3FA9F5','#B36BFF','#FF4B5C'].forEach(function(col,i){ cg.addColorStop(i/6,col); }); }catch(e){ cg='#FF9BF5'; }
  g.shadowColor='#fff'; g.shadowBlur=14; g.fillStyle=cg; poly(g,0,0,r2*0.98,6,0); g.fill(); g.restore(); g.fillStyle='rgba(255,255,255,.7)'; poly(g,x,y,r2*0.45,6,t/900); g.fill(); }
 /* 🗿 guardián: gólem de piedra con cristales violetas (dibujado con código, original) */
 var hurtT=0; function drawBoss(){ var bc=document.getElementById('ccBc'); if(!bc)return; var g=bc.getContext('2d'), t=performance.now(); g.clearRect(0,0,220,110); var sh=hurtT>0?(Math.random()-.5)*6:0; g.save(); g.translate(110+sh,58);
  g.fillStyle='#7C7598'; [[-62,10,30],[62,10,30]].forEach(function(a){ g.beginPath(); g.arc(a[0],a[1],a[2]*0.7,0,7); g.fill(); });
  var gr=g.createLinearGradient(0,-50,0,50); gr.addColorStop(0,'#A49CC4'); gr.addColorStop(1,'#5E577E'); g.fillStyle=gr; rrp(g,-46,-40,92,92,22); g.fill();
  [[-28,-52,14],[0,-62,18],[26,-52,14]].forEach(function(a){ g.fillStyle='#B26BFF'; g.beginPath(); g.moveTo(a[0],a[1]-a[2]); g.lineTo(a[0]+a[2]*0.6,a[1]+a[2]*0.6); g.lineTo(a[0]-a[2]*0.6,a[1]+a[2]*0.6); g.closePath(); g.fill(); });
  g.fillStyle=hurtT>0?'#FFFFFF':'#E39BFF'; g.shadowColor='#D46BFF'; g.shadowBlur=12; g.beginPath(); g.ellipse(-17,-12,9,6,0.3,0,7); g.ellipse(17,-12,9,6,-0.3,0,7); g.fill(); g.shadowBlur=0;
  g.strokeStyle='#3A2F5E'; g.lineWidth=4; g.beginPath(); g.moveTo(-28,-24); g.lineTo(-8,-18); g.moveTo(28,-24); g.lineTo(8,-18); g.stroke();
  g.beginPath(); g.arc(0,10,12,0.15,Math.PI-0.15); g.stroke();
  var sp=(t/300)%6.28; g.strokeStyle='#FF6FE0'; g.lineWidth=3; g.beginPath(); for(var i=0;i<30;i++){ var a2=sp+i*0.4, rr2=i*0.5; g.lineTo(Math.cos(a2)*rr2,32+Math.sin(a2)*rr2); } g.stroke();
  if(shield>0){ g.strokeStyle='rgba(120,200,255,.7)'; g.lineWidth=4; g.beginPath(); g.arc(0,0,58,0,7); g.stroke(); }
  g.restore(); if(hurtT>0)hurtT-=0.05; }
 function hitBoss(n,why){ if(!bossLv||n<=0)return; var d=shield>0?Math.ceil(n/2):n; bhp=Math.max(0,bhp-d); got=BHP-bhp; need=BHP; hurtT=0.6; snd(160,.08,'square',.06,0); if(bhp<=0){ got=need; } hud(); }
 function breakShield(){ if(!bossLv||shield<=0)return; shield--; snd(1400,.08,'triangle',.08,0); snd(900,.12,'triangle',.08,.06); bubble(shield>0?'🛡️ ¡Le rompiste un escudo! Quedan '+shield:'⚔️ ¡Escudo roto! Ahora le pegás el doble'); hud(); }
 function bossAttack(){ if(!bossLv||over||bhp<=0)return; sinceAtk++; if(sinceAtk<3)return; sinceAtk=0; var n=0, tries=0; while(n<2&&tries++<40){ var r=(Math.random()*R)|0, cc=(Math.random()*N)|0, q=B[r][cc]; if(q&&!q.ice&&!q.ch&&q.sp===0){ q.ch=1; q.pulse=0.4; n++; } }
  shake=0.3; snd(110,.3,'sawtooth',.08,0); bubble('🗿 ¡El guardián encadenó cristales!'); }
 if(bossLv){ need=BHP; got=0; }
 /* ---------- lógica ---------- */
 function findRuns(){ var runs=[];
  for(var r=0;r<R;r++){ var s0=0; for(var cc=1;cc<=N;cc++){ var a=at(r,cc), b=at(r,s0); if(cc<N&&a&&b&&a.t>=0&&a.t===b.t)continue; if(cc-s0>=3&&b&&b.t>=0)runs.push({cells:range(r,s0,r,cc-1),t:b.t,h:1}); s0=cc; } }
  for(var cc2=0;cc2<N;cc2++){ var s1=0; for(var r2=1;r2<=R;r2++){ var a2=at(r2,cc2), b2=at(s1,cc2); if(r2<R&&a2&&b2&&a2.t>=0&&a2.t===b2.t)continue; if(r2-s1>=3&&b2&&b2.t>=0)runs.push({cells:range(s1,cc2,r2-1,cc2),t:b2.t,h:0}); s1=r2; } }
  return runs; }
 function range(r0,c0,r1,c1){ var o=[]; for(var r=r0;r<=r1;r++)for(var cc=c0;cc<=c1;cc++)o.push([r,cc]); return o; }
 function boom(r,cc,cols,n){ for(var i=0;i<(n||8);i++){ var a=Math.random()*6.28, v=2+Math.random()*4; FX.push({x:cc+0.5,y:r+0.5,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:0.5,c:cols[i%cols.length]}); } }
 function clearSet(set,makeAt){ var keys=Object.keys(set), i=0, broke=0, extra={};
  /* estrellas dentro del set: suman su fila y columna (en cadena) */
  while(i<keys.length){ var p=keys[i].split(','), q=at(+p[0],+p[1]); if(q&&q.sp===1&&!q.fired){ q.fired=1; for(var x=0;x<N;x++)if(!set[p[0]+','+x]){ set[p[0]+','+x]=1; keys.push(p[0]+','+x); } for(var y=0;y<R;y++)if(!set[y+','+p[1]]){ set[y+','+p[1]]=1; keys.push(y+','+p[1]); } FX.push({ln:1,r:+p[0],c:+p[1],life:0.5}); } i++; }
  keys.forEach(function(k){ var p=k.split(','), r=+p[0], cc=+p[1], q=at(r,cc); if(!q)return;
   if(q.ice){ return; } if(q.ch){ q.ch=0; boom(r,cc,['#FFC83D','#fff'],6); snd(900,.05,'square',.04,0); return; }
   if(makeAt&&makeAt[k]!==undefined){ return; }
   if(q.t===tgt&&!portalGoal){ got++; } boom(r,cc,[COL[q.t]?COL[q.t][2]:'#fff','#fff'],7); B[r][cc]=null; broke++;
   [[r-1,cc],[r+1,cc],[r,cc-1],[r,cc+1]].forEach(function(nb){ var z=at(nb[0],nb[1]); if(z&&z.ice&&!extra[nb]){ extra[nb]=1; z.ice--; boom(nb[0],nb[1],['#CFEFFF','#fff'],6); if(z.ice<=0)B[nb[0]][nb[1]]=null; } }); });
  if(makeAt)Object.keys(makeAt).forEach(function(k){ var p=k.split(','), q=at(+p[0],+p[1]); if(q){ q.sp=makeAt[k]; if(makeAt[k]===2)q.t=-1; q.ch=0; q.pulse=0.4; } });
  chaos=Math.min(100,chaos+broke*2.6); combo++; hitBoss(broke); if(bossLv&&combo===3)breakShield(); if(combo>1){ snd(500+combo*90,.08,'triangle',.08,0); if(combo===3)bubble('🔥 Combo!'); }
  snd(700+Math.random()*200,.06,'triangle',.08,0); hud(); }
 /* caída hacia la gravedad + relleno desde el lado opuesto */
 function lines(){ var L=[], r, cc;
  if(grav==='d'||grav==='u'){ for(cc=0;cc<N;cc++){ var l=[]; for(r=0;r<R;r++)l.push([r,cc]); if(grav==='d')l.reverse(); L.push(l); } }
  else { for(r=0;r<R;r++){ var l2=[]; for(cc=0;cc<N;cc++)l2.push([r,cc]); if(grav==='r')l2.reverse(); L.push(l2); } } return L; }
 var GV={d:[1,0],u:[-1,0],l:[0,-1],r:[0,1]};
 function settle(){ lines().forEach(function(l){ var w=0;
   for(var i=0;i<l.length;i++){ var p=l[i], q=B[p[0]][p[1]]; if(q&&(q.ice||q.ch)){ w=i+1; continue; } if(!q)continue; if(i!==w){ var d=l[w]; B[d[0]][d[1]]=q; B[p[0]][p[1]]=null; q.dr+=p[0]-d[0]; q.dc+=p[1]-d[1]; } w++; }
   for(var j=0;j<l.length;j++){ var e=l[j]; if(!B[e[0]][e[1]]){ var n=mk(rnd()); n.dr=-GV[grav][0]*(1+(l.length-j)*0.15); n.dc=-GV[grav][1]*(1+(l.length-j)*0.15); B[e[0]][e[1]]=n; } } }); }
 /* GRAVEDAD: cada línea libre (sin hielo ni cadenas) se corre un lugar; lo que sale por un portal del color pedido entra */
 function shift(g){ var v=GV[g], L=[], r, cc, delivered=0;
  if(g==='d'||g==='u'){ for(cc=0;cc<N;cc++){ var l=[]; for(r=0;r<R;r++)l.push([r,cc]); if(g==='d')l.reverse(); L.push(l); } } else { for(r=0;r<R;r++){ var l2=[]; for(cc=0;cc<N;cc++)l2.push([r,cc]); if(g==='r')l2.reverse(); L.push(l2); } }
  L.forEach(function(l){ if(l.some(function(p){ return fixed(B[p[0]][p[1]]); }))return; var edge=l[0], out=B[edge[0]][edge[1]];
   var port=PORT.find(function(pp){ return pp.s===g&&pp.r===edge[0]&&pp.c===edge[1]; });
   for(var i=0;i<l.length-1;i++){ var to=l[i], fr=l[i+1], q=B[fr[0]][fr[1]]; B[to[0]][to[1]]=q; q.dr+=fr[0]-to[0]; q.dc+=fr[1]-to[1]; }
   var last=l[l.length-1];
   if(port&&out.t===tgt){ got++; delivered++; FX.push({pt:1,x:edge[1]+0.5+v[1]*0.9,y:edge[0]+0.5+v[0]*0.9,life:0.7,t:out.t}); boom(edge[0],edge[1],[COL[tgt][2],'#fff','#FF9BF5'],12); var n=mk(rnd()); n.dr=-v[0]*1.2; n.dc=-v[1]*1.2; B[last[0]][last[1]]=n; }
   else { B[last[0]][last[1]]=out; out.dr=edge[0]-last[0]+v[0]; out.dc=edge[1]-last[1]+v[1]; out.wrap=0.3; } });
  if(delivered){ snd(880,.1,'triangle',.12,0); snd(1320,.14,'triangle',.12,.1); sayW(delivered>1?NUM[delivered]+'!':'Portal!'); bubble('🌀 ¡Entró al portal! '+Math.min(got,need)+'/'+need); }
  return delivered; }
 function step(after){ var runs=findRuns(); if(!runs.length){ combo=0; busy=false; hud(); check(); if(after)after(); return; }
  var set={}, make={}; runs.forEach(function(rn){ rn.cells.forEach(function(p){ set[p[0]+','+p[1]]=1; }); if(rn.cells.length>=4){ var m=rn.cells[Math.floor(rn.cells.length/2)], q=at(m[0],m[1]); if(q&&!q.ch)make[m[0]+','+m[1]]=rn.cells.length>=5?2:1; } });
  if(Object.keys(make).length){ breakShield(); snd(1200,.1,'sine',.08,0); bubble(Object.keys(make).some(function(k){return make[k]===2;})?'🌈 ¡Prisma arcoíris!':'⭐ ¡Cristal estrella!'); }
  clearSet(set,make); setTimeout(function(){ settle(); setTimeout(function(){ step(after); },260); },200); }
 function check(){ if(over)return; if(got>=need){ over=true; setTimeout(win,500); return; } if(moves<=0){ over=true; setTimeout(function(){ end(false); },700); } }
 function useMove(){ moves--; idle=0; HINT=null; hud(); setTimeout(bossAttack,900); }
 function trySwap(a,b){ if(busy||over)return; var A=at(a[0],a[1]), Bq=at(b[0],b[1]); if(fixed(A)||fixed(Bq))return; busy=true;
  B[a[0]][a[1]]=Bq; B[b[0]][b[1]]=A; A.dr+=a[0]-b[0]; A.dc+=a[1]-b[1]; Bq.dr+=b[0]-a[0]; Bq.dc+=b[1]-a[1];
  /* prisma: rompe todos los del color con que se cambió */
  if(A.sp===2||Bq.sp===2){ useMove(); var col=A.sp===2?Bq.t:A.t, set={}; set[a[0]+','+a[1]]=1; set[b[0]+','+b[1]]=1; if(A.sp===2&&Bq.sp===2)col=-9;
   for(var r=0;r<R;r++)for(var cc=0;cc<N;cc++){ var q=B[r][cc]; if(q&&(col===-9?q.t>=0:q.t===col))set[r+','+cc]=1; } sayW('Rainbow!'); shake=0.4; FX.push({rb:1,life:0.6});
   setTimeout(function(){ clearSet(set,null); setTimeout(function(){ settle(); setTimeout(function(){ step(); },260); },200); },180); return; }
  if(A.sp===1&&Bq.sp===1){ useMove(); var s2={}; s2[a[0]+','+a[1]]=1; s2[b[0]+','+b[1]]=1; setTimeout(function(){ clearSet(s2,null); setTimeout(function(){ settle(); setTimeout(function(){ step(); },260); },200); },180); return; }
  if(findRuns().length){ useMove(); setTimeout(function(){ step(); },170); }
  else { snd(220,.08,'square',.05,0); setTimeout(function(){ B[a[0]][a[1]]=A; B[b[0]][b[1]]=Bq; A.dr+=b[0]-a[0]; A.dc+=b[1]-a[1]; Bq.dr+=a[0]-b[0]; Bq.dc+=a[1]-b[1]; busy=false; },180); } }
 function setGrav(g){ if(busy||over)return; busy=true; useMove(); grav=g; hud(); snd(400,.08,'triangle',.08,0); snd(600,.08,'triangle',.08,.06); shake=0.15;
  var d=shift(g); setTimeout(function(){ step(function(){ if(!d&&portalGoal&&PORT.some(function(p){return p.s===g;}))bubble('Ningún cristal '+COL[tgt][1]+' llegó al portal. ¡Probá otra fila!',1800); }); },260); }
 function useChaos(){ if(busy||over||chaos<100)return; busy=true; chaos=0; var best=null, bs=-1;
  for(var r=1;r<R-1;r++)for(var cc=1;cc<N-1;cc++){ var sc=0; for(var x=0;x<N;x++)for(var y=0;y<R;y++){ if(Math.abs(y-r)<=1||Math.abs(x-cc)<=1){ var q=B[y][x]; if(q&&q.t===tgt)sc+=3; else if(q)sc++; } } if(sc>bs){ bs=sc; best=[r,cc]; } }
  var set={}; for(var x2=0;x2<N;x2++)for(var y2=0;y2<R;y2++)if(Math.abs(y2-best[0])<=1||Math.abs(x2-best[1])<=1)set[y2+','+x2]=1;
  if(portalGoal){ var sent=0; Object.keys(set).forEach(function(k){ var p=k.split(','), q=at(+p[0],+p[1]); if(q&&q.t===tgt&&!q.ch&&sent<3&&PORT.length){ sent++; got++; var pp=PORT[sent%PORT.length]; FX.push({pt:1,x:pp.c+0.5,y:pp.r+0.5,life:0.7,t:tgt}); } }); }
  FX.push({big:1,r:best[0],c:best[1],life:0.8}); breakShield(); shake=0.6; sayW('Chaos!'); bubble('💥 ¡CAOS TOTAL!'); snd(120,.4,'sawtooth',.12,0); snd(70,.5,'square',.09,.05); try{ burst(80); }catch(e){}
  setTimeout(function(){ clearSet(set,null); setTimeout(function(){ settle(); setTimeout(function(){ step(); },260); },220); },250); }
 /* ---------- toques ---------- */
 function cellAt(e){ var rc=cv.getBoundingClientRect(), x=(e.clientX-rc.left-BX)/CW, y=(e.clientY-rc.top-BY)/CW; if(x<0||y<0||x>=N||y>=R)return null; return [y|0,x|0]; }
 var down=null;
 cv.onpointerdown=function(e){ if(busy||over)return; var p=cellAt(e); if(!p)return; idle=0; HINT=null; down={p:p,x:e.clientX,y:e.clientY}; try{ cv.setPointerCapture(e.pointerId); }catch(_){} };
 cv.onpointermove=function(e){ if(!down)return; var dx=e.clientX-down.x, dy=e.clientY-down.y; if(Math.hypot(dx,dy)<CW*0.35)return; var p=down.p, q=Math.abs(dx)>Math.abs(dy)?[p[0],p[1]+(dx>0?1:-1)]:[p[0]+(dy>0?1:-1),p[1]]; down=null; sel=null; if(at(q[0],q[1]))trySwap(p,q); };
 cv.onpointerup=function(){ if(!down)return; var p=down.p; down=null; if(sel&&Math.abs(sel[0]-p[0])+Math.abs(sel[1]-p[1])===1){ var s0=sel; sel=null; trySwap(s0,p); } else sel=(sel&&sel[0]===p[0]&&sel[1]===p[1])?null:p; };
 [].forEach.call(document.querySelectorAll('#ccGrav button'),function(b){ b.onclick=function(){ setGrav(b.dataset.g); }; });
 document.getElementById('ccBtn').onclick=useChaos; document.querySelector('.cc-meter').onclick=useChaos;
 /* ⚡💣🌈 poderes de la botonera: se usan al tocarlos, en el mejor lugar (no gastan movimiento) */
 function usePw(k){ if(busy||over)return; if(PWC[k]<1){ snd(200,.08,'square',.05,0); bubble('Ya usaste ese poder'); return; } PWC[k]--; busy=true; var set={}, best=null, bs=-1, r, cc;
  function cells(k2,r0,c0){ var o=[]; if(k2==='bolt'){ for(var x=0;x<N;x++)o.push([r0,x]); for(var y=0;y<R;y++)o.push([y,c0]); } else { for(var y2=r0-1;y2<=r0+1;y2++)for(var x2=c0-1;x2<=c0+1;x2++)if(at(y2,x2))o.push([y2,x2]); } return o; }
  if(k==='prism'){ var cnt=[0,0,0,0,0]; for(r=0;r<R;r++)for(cc=0;cc<N;cc++){ var q=B[r][cc]; if(q&&q.t>=0)cnt[q.t]++; } var col=(!bossLv&&!portalGoal)?tgt:cnt.indexOf(Math.max.apply(null,cnt)); for(r=0;r<R;r++)for(cc=0;cc<N;cc++){ var q2=B[r][cc]; if(q2&&q2.t===col)set[r+','+cc]=1; } FX.push({rb:1,life:0.6}); sayW('Rainbow!'); }
  else { for(r=0;r<R;r++)for(cc=0;cc<N;cc++){ var sc=0; cells(k,r,cc).forEach(function(p){ var q3=B[p[0]][p[1]]; if(q3)sc+=(q3.t===tgt&&!bossLv&&!portalGoal?3:1)+(q3.ch||q3.ice?1:0); }); if(sc>bs){ bs=sc; best=[r,cc]; } }
   cells(k,best[0],best[1]).forEach(function(p){ set[p[0]+','+p[1]]=1; if(k==='bomb'){ var z=at(p[0],p[1]); if(z&&z.ice){ z.ice=0; B[p[0]][p[1]]=null; } } }); if(k==='bolt')FX.push({ln:1,r:best[0],c:best[1],life:0.5}); else FX.push({big:1,r:best[0],c:best[1],life:0.6}); sayW(k==='bolt'?'Lightning!':'Boom!'); }
  if(portalGoal&&PORT.length){ var sent=0; Object.keys(set).forEach(function(kk){ var p=kk.split(','), q4=at(+p[0],+p[1]); if(q4&&q4.t===tgt&&!q4.ch&&sent<2){ sent++; got++; var pp=PORT[sent%PORT.length]; FX.push({pt:1,x:pp.c+0.5,y:pp.r+0.5,life:0.7,t:tgt}); } }); }
  breakShield(); shake=0.4; snd(150,.3,'sawtooth',.1,0); hud();
  setTimeout(function(){ clearSet(set,null); setTimeout(function(){ settle(); setTimeout(function(){ step(); },260); },200); },220); }
 [].forEach.call(document.querySelectorAll('.cc-pws button'),function(b){ b.onclick=function(){ usePw(b.dataset.p); }; });
 /* pista: a los 8 s muestra una jugada posible */
 function findMove(){ for(var r=0;r<R;r++)for(var cc=0;cc<N;cc++)for(var k=0;k<2;k++){ var r2=r+(k?1:0), c2=cc+(k?0:1), A=at(r,cc), Q=at(r2,c2); if(fixed(A)||fixed(Q))continue; B[r][cc]=Q; B[r2][c2]=A; var okm=findRuns().length>0; B[r][cc]=A; B[r2][c2]=Q; if(okm)return [[r,cc],[r2,c2]]; } return null; }
 /* ---------- bucle ---------- */
 var last=performance.now();
 function draw(t,dt){ c.clearRect(0,0,CVW,CVH);
  c.save(); if(shake>0){ shake-=dt; c.translate((Math.random()-.5)*shake*24,(Math.random()-.5)*shake*24); }
  /* marco */ c.save(); c.shadowColor='rgba(0,0,0,.45)'; c.shadowBlur=16; var gf=c.createLinearGradient(0,BY-10,0,BY+CW*R+10); gf.addColorStop(0,'#FFE7A0'); gf.addColorStop(0.5,'#E9AE3E'); gf.addColorStop(1,'#B5741C'); c.fillStyle=gf; rrp(c,BX-9,BY-9,CW*N+18,CW*R+18,20); c.fill(); c.restore();
  c.fillStyle='#24144F'; rrp(c,BX-4,BY-4,CW*N+8,CW*R+8,14); c.fill();
  for(var r=0;r<R;r++)for(var cc=0;cc<N;cc++){ c.fillStyle=(r+cc)%2?'rgba(120,90,220,.22)':'rgba(90,60,190,.22)'; rrp(c,BX+cc*CW+2,BY+r*CW+2,CW-4,CW-4,CW*0.18); c.fill(); }
  /* portales */
  PORT.forEach(function(p){ var pi=img('img/prush/p_on.webp'), x=BX+(p.c+0.5)*CW+(p.s==='l'?-CW*0.62:p.s==='r'?CW*0.62:0), y=BY+(p.r+0.5)*CW+(p.s==='u'?-CW*0.62:p.s==='d'?CW*0.62:0), s=CW*(0.95+0.05*Math.sin(t/200));
   if(ok(pi)){ c.save(); c.translate(x,y); c.rotate(t/1500); c.drawImage(pi,-s/2,-s/2,s,s); c.restore(); } var v=GV[p.s]; c.fillStyle='rgba(255,155,245,'+(0.25+0.15*Math.sin(t/180))+')'; rrp(c,BX+p.c*CW+3,BY+p.r*CW+3,CW-6,CW-6,CW*0.18); c.fill();
   c.save(); c.translate(x-v[1]*CW*0.55,y-v[0]*CW*0.55); c.rotate(Math.atan2(v[0],v[1])); c.fillStyle='#FFE45C'; c.beginPath(); c.moveTo(CW*0.16,0); c.lineTo(-CW*0.1,-CW*0.12); c.lineTo(-CW*0.1,CW*0.12); c.closePath(); c.fill(); c.restore(); });
  /* piezas */
  var sp=dt*11;
  for(var r2=0;r2<R;r2++)for(var c2=0;c2<N;c2++){ var q=B[r2][c2]; if(!q)continue;
   if(q.dr){ var m=Math.min(Math.abs(q.dr),sp); q.dr-=Math.sign(q.dr)*m; } if(q.dc){ var m2=Math.min(Math.abs(q.dc),sp); q.dc-=Math.sign(q.dc)*m2; }
   var x=BX+(c2+q.dc+0.5)*CW, y=BY+(r2+q.dr+0.5)*CW, s=CW*0.82*(q.pulse>0?1+0.2*Math.sin(q.pulse*20):1); if(q.pulse>0)q.pulse-=dt;
   if(sel&&sel[0]===r2&&sel[1]===c2){ c.strokeStyle='#fff'; c.lineWidth=3; rrp(c,BX+c2*CW+3,BY+r2*CW+3,CW-6,CW-6,CW*0.2); c.stroke(); s*=1.08; }
   if(q.ice){ var ii=img('img/lp/'+(q.ice>=2?'ob_ice':'ob_ice2')+'.webp'); if(ok(ii))c.drawImage(ii,BX+c2*CW+1,BY+r2*CW+1,CW-2,CW-2); else { c.fillStyle='rgba(190,235,255,.85)'; rrp(c,BX+c2*CW+3,BY+r2*CW+3,CW-6,CW-6,6); c.fill(); } continue; }
   if(q.sp===2)prism(c,x,y,s,t); else { gem(c,q.t,x,y,s,t); if(q.sp===1){ c.save(); c.shadowColor='#FFF6A0'; c.shadowBlur=12+6*Math.sin(t/120); c.fillStyle='#FFE45C'; star(c,x,y,s*0.3,s*0.13,5); c.fill(); c.restore(); } }
   if(q.ch){ var ci=img('img/lp/ob_chain.webp'); if(ok(ci))c.drawImage(ci,BX+c2*CW,BY+r2*CW,CW,CW); } }
  if(HINT){ var hp=0.5+0.5*Math.sin(t/160); HINT.forEach(function(h){ c.strokeStyle='rgba(255,240,120,'+(0.5+0.5*hp)+')'; c.lineWidth=3+2*hp; rrp(c,BX+h[1]*CW+3,BY+h[0]*CW+3,CW-6,CW-6,CW*0.2); c.stroke(); }); }
  /* efectos */
  FX=FX.filter(function(f){ f.life-=dt; if(f.life<=0)return false;
   if(f.ln){ c.save(); c.globalAlpha=f.life*2; c.fillStyle='rgba(180,230,255,.8)'; c.fillRect(BX,BY+(f.r+0.4)*CW,CW*N,CW*0.2); c.fillRect(BX+(f.c+0.4)*CW,BY,CW*0.2,CW*R); c.restore(); return true; }
   if(f.big){ var k2=1-f.life/0.8; c.save(); c.globalAlpha=1-k2; c.fillStyle='rgba(255,180,255,.75)'; c.fillRect(BX,BY+(f.r-1)*CW,CW*N,CW*3); c.fillRect(BX+(f.c-1)*CW,BY,CW*3,CW*R); var gx=BX+(f.c+0.5)*CW, gy=BY+(f.r+0.5)*CW; prism(c,gx,gy,CW*(1.2+k2*1.5),t); c.restore(); return true; }
   if(f.rb){ c.save(); c.globalAlpha=f.life; c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(BX,BY,CW*N,CW*R); c.restore(); return true; }
   if(f.pt){ c.save(); c.globalAlpha=Math.min(1,f.life*2); gem(c,f.t,BX+f.x*CW,BY+f.y*CW,CW*0.8*f.life/0.7,t); c.restore(); return true; }
   f.x+=f.vx*dt; f.y+=f.vy*dt; f.vy+=6*dt; c.globalAlpha=Math.min(1,f.life*2); c.fillStyle=f.c; c.beginPath(); c.arc(BX+f.x*CW,BY+f.y*CW,CW*0.06,0,7); c.fill(); c.globalAlpha=1; return true; });
  c.restore(); }
 function loop(t){ if(!GAME.on)return; var dt=Math.min(0.05,(t-last)/1000); last=t; if(!busy&&!over){ idle+=dt; if(idle>8&&!HINT){ HINT=findMove(); } } draw(t,dt); GAME.raf=requestAnimationFrame(loop); }
 /* 🏆 pantalla de NIVEL COMPLETADO (boceto del dueño 1/12): estrellas por movimientos que sobraron, récord, cofre,
    puntos del juego (no son gemas de la app), avance del mundo (20 niveles) y botones CONTINUAR / REPETIR */
 function wordCard(cb){ var wrap=document.getElementById('ccW'), G=st(); if(!G.st)G.st={};
  var MV0=bossLv?moves:moves, stars=moves>=Math.max(4,Math.round(MOVES0*0.35))?3:moves>=Math.max(2,Math.round(MOVES0*0.15))?2:1, prev=G.st[level]||0, rec=stars>prev; if(rec){ G.st[level]=stars; save(); }
  var pts=(bossLv?BHP*5:need*25)+moves*40, wn=Math.floor((level-1)/20)+1, wp=((level-1)%20)+1, pet=''; try{ pet=buddyImg('happy'); }catch(e){}
  var el=document.createElement('div'); el.className='lp-card-ov cc-win';
  el.innerHTML='<div class="cw-box"><div class="cw-lv">Nivel '+level+'</div><div class="cw-rib">'+(bossLv?'¡GUARDIÁN VENCIDO!':'¡NIVEL COMPLETADO!')+'</div>'
   +'<div class="cw-stars">'+[1,2,3].map(function(i){ return '<b class="'+(i<=stars?'on':'')+'" style="animation-delay:'+(0.25*i)+'s">★</b>'; }).join('')+'</div>'
   +(rec&&prev>0?'<div class="cw-rec">👑 NUEVO RÉCORD</div>':'')
   +'<div class="cw-mid"><img class="cw-pet" src="'+pet+'" alt=""><img class="cw-chest" src="img/lp/chest_open.webp" alt=""></div>'
   +'<div class="cw-row"><div><span>⭐</span><b>+'+pts+'</b><small>puntos</small></div><div class="cw-en"><b>'+(bossLv?'You win!':NUM[need]+' '+COL[tgt][0])+'</b><small>'+(bossLv?'¡Ganaste!':need+' '+COL[tgt][1]+'s')+'</small></div></div>'
   +'<div class="cw-world"><span>🏰 MUNDO '+wn+' · '+wp+'/20</span><div class="cw-bar"><i style="width:'+(wp/20*100)+'%"></i></div></div>'
   +'<button class="cw-go" id="cwGo">CONTINUAR ▶</button><button class="cw-re" id="cwRe">🔁 REPETIR</button></div>';
  wrap.appendChild(el); try{ sWin(); burst(100); }catch(e){} setTimeout(function(){ sayW(bossLv?'You defeated the Chaos Guardian!':'Level complete! '+NUM[need]+' '+COL[tgt][0]+'!'); },300);
  [1,2,3].forEach(function(i){ if(i<=stars)setTimeout(function(){ snd(700+i*200,.12,'triangle',.12,0); },250*i+200); });
  document.getElementById('cwGo').onclick=function(){ el.remove(); cb(); };
  document.getElementById('cwRe').onclick=function(){ el.remove(); RUN++; play(level); }; }
 function win(){ var G=st(); G.lv=Math.max(G.lv,level+1); G.best=Math.max(G.best||0,level); save(); if(!bossLv)DONE.push([need,tgt]); RUN--; try{ burst(120); }catch(e){}
  wordCard(function(){ if(!GAME.on)return; if(RUN>0)play(level+1); else end(true); }); }
 function end(okW){ GAME.stop(); var b=document.getElementById('rewBody');
  b.innerHTML='<div class="chest" style="font-size:88px">'+(okW?'💎':'🌀')+'</div><h2>'+(okW?'¡Pasaste 3 niveles!':'¡Casi!')+'</h2><p>'+(okW?'Llegaste al nivel '+st().lv+' de Cristales del Caos.':'Te quedaste sin movimientos. ¡Probá otra vez!')+'</p>'
   +(DONE.length?'<div class="bk-words gd-words"><small>Colors & numbers</small>'+DONE.map(function(d){ return '<button onclick="say(\''+NUM[d[0]]+' '+COL[d[1]][0]+'\')"><span>'+NUM[d[0]]+' '+COL[d[1]][0]+'</span><i>'+d[0]+' '+COL[d[1]][1]+'</i></button>'; }).join('')+'</div>':'')
   +'<div class="rewpill">🔮 Te quedan '+(S.crys||0)+'</div><button class="btn teal" onclick="startCC()">'+(okW?'Jugar 3 niveles más (1 🔮)':'Reintentar (1 🔮)')+'</button><div style="height:8px"></div><button class="btn ghost" onclick="openArcade()">Volver a la Sala de Juegos</button>';
  show('s-reward'); if(okW){ try{ sWin(); burst(140); }catch(e){} } }
 window.__cc={B:B,state:function(){ return {level:level,got:got,need:need,moves:moves,chaos:chaos,busy:busy,over:over,grav:grav,portal:portalGoal,tgt:tgt}; },swap:trySwap,grav:setGrav,chaos:function(){ chaos=100; useChaos(); },move:findMove,runs:findRuns};
 hud(); GAME.stop(); GAME.on=true; GAME.raf=requestAnimationFrame(loop);
 setTimeout(function(){ sayW(goalEN,0.9); bubble((bossLv?'🗿 ¡Jefe! Cada cristal que rompés le pega al guardián. Los poderes y combos le rompen el escudo':portalGoal?'🌀 Usá la <b>gravedad</b> para empujar los cristales '+COL[tgt][1]+'s al portal':'💎 Cambiá cristales vecinos y alineá 3 o más'),3200); },400);
}
})();
