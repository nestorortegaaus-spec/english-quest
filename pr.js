/* 🫧 BUBBLE LAB (antes "Portal Rush") — rompecabezas de física para la Sala de Juegos (dueño 30/11, "opción A").
   Una burbuja mágica con tu amigo de la Casa adentro cae desde el tubo de arriba. Hay que poner RAMPAS, RESORTES
   y PROPULSORES en el tablero para que llegue al PORTAL, juntando las estrellas con las letras de la palabra en inglés.
   Todo táctil: tocá o arrastrá una herramienta de abajo hasta una casilla · tocá una puesta para darla vuelta ·
   arrastrala afuera para sacarla · ▶ GO para largar la burbuja. Las herramientas quedan puestas entre intentos.
   Los niveles (pr_levels.js) los arma un generador con el mismo motor (prcore.js) y todos tienen solución (lvl.sol):
   después de 2 intentos fallidos aparece la 💡 que muestra dónde va una pieza.
   Cada 🔮 = 3 niveles seguidos. No da gemas (regla: los arcade no dan gemas). */
(function(){
var C=window.PRCORE, IMG='img/lp/', CACHE={};
function im(n){ if(!CACHE[n]){ var i=new Image(); i.src=n.indexOf('/')>=0&&n.indexOf('img/')===0?n:IMG+n+'.webp'; CACHE[n]=i; } return CACHE[n]; }
function st(){ if(!S.lab)S.lab=S.pr&&S.pr.lv&&!S.pr.run?S.pr:{lv:1,best:0}; return S.lab; }
function art(en){ try{ return window.albArt?albArt(en):''; }catch(e){ return ''; } }
function lvData(lv){ var L=window.PR_LEVELS||[], n=L.length; if(!n)return null; var i=lv<=n?lv-1:5+((lv-1-5)%(n-5)); return L[i]; }
var USED={};
function pickWord(len){ var out=[];
 try{ UNITS.forEach(function(u){ if(u.isP)return; picW(u.w).forEach(function(w){ var e=String(w.en||''); if(w.np||!/^[a-z]+$/.test(e)||e.length!==len)return; out.push(w); }); }); }catch(e){}
 var wa=out.filter(function(w){ return art(w.en)&&!USED[w.en]; }); if(!wa.length)wa=out.filter(function(w){ return !USED[w.en]; }); if(!wa.length)wa=out;
 var w=wa.length?wa[Math.floor(Math.random()*wa.length)]:{en:['cat','star','happy'][Math.max(0,Math.min(2,len-3))]||'cat',es:''}; USED[w.en]=1; return w; }
var TN={ramp:['ramp','rampa'],spring:['spring','resorte'],boost:['booster','propulsor']};
var RUN=0, WORDS=[];
window.startLab=function(cont){ var G=st(); ARCADE_RET=true; GAME.stop(); show('s-game');
 if(!cont){ if((S.crys||0)<1){ try{sBad();}catch(e){} toast('Necesitás 🔮. ¡Estudiá un poco para ganar cristales!'); openArcade(); return; } S.crys--; save(); RUN=3; WORDS=[]; }
 try{ mgSetup('🫧 Bubble Lab'); }catch(e){} var sc=document.getElementById('s-game'); sc.classList.add('lp'); sc.classList.remove('bk'); sc.classList.remove('mz');
 document.getElementById('gameHost').innerHTML='<div class="lp-wrap" id="lpW"><div class="lp-goal" id="lpGoal"></div><div class="lp-stage" id="lpStage"><canvas id="lpCv"></canvas><div class="lp-say" id="lpSay"></div></div></div>';
 play(G.lv); };

function play(level){
 var L=lvData(level); if(!L){ toast('Faltan niveles'); openArcade(); return; }
 var stage=document.getElementById('lpStage'), cv=document.getElementById('lpCv'), c=cv.getContext('2d'), goal=document.getElementById('lpGoal');
 var word=pickWord(L.st.length), got={}, fails=0, hintOn=-1, hintT=0, state='edit', SIM=null, acc=0, trail=[], win=0, FX=[], shake=0;
 var placed=[], inv={}; Object.keys(L.t).forEach(function(k){ inv[k]=L.t[k]; });
 var COLS=C.COLS, ROWS=C.ROWS, W=window.innerWidth, H=window.innerHeight, DPR=Math.min(2,window.devicePixelRatio||1);
 cv.width=W*DPR; cv.height=H*DPR; cv.style.width=W+'px'; cv.style.height=H+'px'; stage.style.width=W+'px'; stage.style.height=H+'px'; c.setTransform(DPR,0,0,DPR,0,0);
 function drawGoal(){ goal.innerHTML='<div class="pr-goal">'+word.en.split('').map(function(ch,i){ return '<b class="'+(got[i]?'on':'')+'">'+(got[i]?ch.toUpperCase():'★')+'</b>'; }).join('')+'<span>Lv '+level+'</span></div>'; }
 drawGoal(); var hudB=(goal.getBoundingClientRect().bottom||90)+6;
 var TRAY=128, CS=Math.min((W-20)/COLS,(H-hudB-TRAY-10)/ROWS), BX=(W-CS*COLS)/2, BY=hudB+4, TY=BY+CS*ROWS+12;
 var sayEl=document.getElementById('lpSay'); if(sayEl)sayEl.style.cssText='bottom:'+Math.round(H-(hudB+4+CS*ROWS)+10)+'px;white-space:normal;width:max-content;max-width:84%;text-align:center;font-size:16px;padding:8px 14px;';
 var BGN='bg/'+['a1','a3','b1','b4','b6','a5'][level%6];
 var WK={}; L.w.forEach(function(q){ WK[q[0]+','+q[1]]=1; }); var ZK={}; (L.z||[]).forEach(function(q){ ZK[q[0]+','+q[1]]=1; });
 var pet=new Image(); try{ pet.src=buddyImg('idle'); }catch(e){}
 /* bandeja: una casilla por tipo de herramienta + GO */
 var KS=Object.keys(inv), BTN={go:{x:W-16-84,y:TY+8,w:84,h:84}, hint:{x:16,y:TY+8,w:52,h:52}}; var tw=Math.min(84,(W-16-84-16-60-14)/Math.max(1,KS.length)-10);
 KS.forEach(function(k,i){ BTN[k]={x:16+60+14+i*(tw+10),y:TY+12,w:tw,h:tw}; });
 function bubble(t,ms){ var el=document.getElementById('lpSay'); if(!el)return; el.innerHTML=t; el.classList.add('on'); clearTimeout(bubble.t); bubble.t=setTimeout(function(){ el.classList.remove('on'); },ms||2600); }
 function snd(f,d,ty,v,w){ try{ tone(f,d,ty,v,w); }catch(e){} }
 /* ---------- dibujo ---------- */
 function rr(x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
 function cx(x){ return BX+x*CS; } function cy(y){ return BY+y*CS; }
 function tool(k,x,y,s,alpha){ c.save(); c.globalAlpha=alpha==null?1:alpha; c.translate(x,y); c.lineCap='round';
  if(k==='rampR'||k==='rampL'){ var d=k==='rampR'?1:-1; var g=c.createLinearGradient(0,0,s,s); g.addColorStop(0,'#FFE38A'); g.addColorStop(1,'#D98A1E'); c.strokeStyle='#7A4410'; c.lineWidth=s*0.2; c.beginPath(); c.moveTo(d>0?s*0.04:s*0.96,s*0.1); c.lineTo(d>0?s*0.96:s*0.04,s*0.9); c.stroke();
   c.strokeStyle=g; c.lineWidth=s*0.13; c.stroke(); c.fillStyle='#8C96B8'; [[0.1,0.16],[0.9,0.84]].forEach(function(p){ c.beginPath(); c.arc(d>0?s*p[0]:s*(1-p[0]),s*p[1],s*0.06,0,7); c.fill(); }); }
  else if(k==='spring'){ c.fillStyle='#7C86A8'; rr(s*0.12,s*0.86,s*0.76,s*0.13,s*0.04); c.fill(); c.strokeStyle='#4DA3FF'; c.lineWidth=s*0.07; c.beginPath(); for(var i=0;i<=6;i++){ var yy=s*0.84-i*s*0.035; c.lineTo(i%2?s*0.75:s*0.25,yy); } c.stroke();
   var g2=c.createLinearGradient(0,s*0.5,0,s*0.66); g2.addColorStop(0,'#FFE38A'); g2.addColorStop(1,'#D98A1E'); c.fillStyle=g2; rr(s*0.08,s*0.54,s*0.84,s*0.12,s*0.05); c.fill(); }
  else if(k==='boostR'||k==='boostL'){ var d2=k==='boostR'?1:-1; c.fillStyle='#7C86A8'; rr(0,s*0.78,s,s*0.22,s*0.06); c.fill(); var g3=c.createLinearGradient(0,s*0.8,0,s); g3.addColorStop(0,'#8E7BFF'); g3.addColorStop(1,'#5B3FD8'); c.fillStyle=g3; rr(s*0.04,s*0.81,s*0.92,s*0.16,s*0.05); c.fill();
   c.strokeStyle='#FFD84A'; c.lineWidth=s*0.05; var ph=(performance.now()/300)%1; for(var j=0;j<3;j++){ var x0=s*(0.2+j*0.25+(d2>0?ph*0.08:-ph*0.08)); c.beginPath(); c.moveTo(x0-d2*s*0.05,s*0.83); c.lineTo(x0+d2*s*0.05,s*0.89); c.lineTo(x0-d2*s*0.05,s*0.95); c.stroke(); } }
  c.restore(); }
 function draw(t,dt){ c.clearRect(0,0,W,H); var bg=im(BGN); if(bg.complete&&bg.naturalWidth){ var bs=Math.max(W/bg.naturalWidth,H/bg.naturalHeight); c.drawImage(bg,W/2-bg.naturalWidth*bs/2,H/2-bg.naturalHeight*bs/2,bg.naturalWidth*bs,bg.naturalHeight*bs); } c.fillStyle='rgba(20,18,70,.45)'; c.fillRect(0,0,W,H);
  c.save(); if(shake>0){ shake-=dt; c.translate((Math.random()-.5)*shake*20,(Math.random()-.5)*shake*20); }
  /* marco y casillas */
  c.save(); c.shadowColor='rgba(0,0,0,.5)'; c.shadowBlur=16; c.fillStyle='#C98A2E'; rr(BX-8,BY-8,CS*COLS+16,CS*ROWS+16,16); c.fill(); c.restore();
  c.fillStyle='rgba(34,28,92,.94)'; rr(BX-3,BY-3,CS*COLS+6,CS*ROWS+6,12); c.fill();
  c.strokeStyle='rgba(140,130,255,.12)'; c.lineWidth=1; for(var i=1;i<COLS;i++){ c.beginPath(); c.moveTo(cx(i),BY); c.lineTo(cx(i),BY+CS*ROWS); c.stroke(); } for(var j=1;j<ROWS;j++){ c.beginPath(); c.moveTo(BX,cy(j)); c.lineTo(BX+CS*COLS,cy(j)); c.stroke(); }
  /* casilla resaltada al arrastrar */
  if(DRAG&&DRAG.cell){ c.fillStyle=okCell(DRAG.cell[0],DRAG.cell[1],DRAG.from)?'rgba(120,255,170,.28)':'rgba(255,90,90,.25)'; rr(cx(DRAG.cell[0])+2,cy(DRAG.cell[1])+2,CS-4,CS-4,8); c.fill(); }
  /* bloques de piedra */
  L.w.forEach(function(q){ var x=cx(q[0]), y=cy(q[1]); var g=c.createLinearGradient(0,y,0,y+CS); g.addColorStop(0,'#A9A3D6'); g.addColorStop(1,'#6F67A8'); c.fillStyle=g; rr(x+1,y+1,CS-2,CS-2,CS*0.12); c.fill();
   c.strokeStyle='rgba(40,30,90,.5)'; c.lineWidth=2; c.stroke(); c.fillStyle='rgba(255,255,255,.35)'; [[.2,.22],[.8,.22],[.2,.78],[.8,.78]].forEach(function(p){ c.beginPath(); c.arc(x+CS*p[0],y+CS*p[1],CS*0.05,0,7); c.fill(); }); });
  /* rayos ⚡ */
  (L.z||[]).forEach(function(q){ var x=cx(q[0]), y=cy(q[1]); c.fillStyle='rgba(255,220,60,.12)'; rr(x+3,y+3,CS-6,CS-6,8); c.fill(); c.fillStyle='#C98A2E'; c.fillRect(x+CS*0.06,y+CS*0.1,CS*0.1,CS*0.8); c.fillRect(x+CS*0.84,y+CS*0.1,CS*0.1,CS*0.8);
   c.strokeStyle='rgba(140,220,255,.95)'; c.lineWidth=2.5; for(var k2=0;k2<3;k2++){ c.beginPath(); var yy=y+CS*(0.25+k2*0.25); c.moveTo(x+CS*0.16,yy); for(var s2=1;s2<=6;s2++)c.lineTo(x+CS*(0.16+s2*0.113),yy+(Math.random()-.5)*CS*0.18); c.stroke(); } });
  /* tubo de salida */
  var sx=cx(L.s[0]), sy=cy(L.s[1]); var tg=c.createLinearGradient(sx,0,sx+CS,0); tg.addColorStop(0,'#B8741E'); tg.addColorStop(.5,'#FFE08A'); tg.addColorStop(1,'#B8741E'); c.fillStyle=tg; rr(sx+CS*0.12,sy-CS*0.25,CS*0.76,CS*0.55,CS*0.12); c.fill();
  c.fillStyle='#2A1E60'; c.beginPath(); c.ellipse(sx+CS*0.5,sy+CS*0.3,CS*0.3,CS*0.1,0,0,7); c.fill();
  c.fillStyle='#FFD84A'; c.font='900 '+Math.round(CS*0.32)+'px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(L.s[2]>0?'➜':'⬅',sx+CS*0.5,sy+CS*0.02);
  /* portal */
  var px=cx(L.p[0]+0.5), py=cy(L.p[1]+0.5); c.save(); c.translate(px,py); c.rotate(t/500); for(var a=0;a<3;a++){ c.strokeStyle=['rgba(255,120,240,.9)','rgba(150,110,255,.9)','rgba(110,220,255,.9)'][a]; c.lineWidth=CS*0.07; c.beginPath(); c.arc(0,0,CS*(0.18+a*0.12),a*2,a*2+4.2); c.stroke(); } c.restore();
  c.save(); c.shadowColor='#FF9BF5'; c.shadowBlur=18; c.strokeStyle='#FFD06A'; c.lineWidth=CS*0.09; c.beginPath(); c.arc(px,py,CS*0.52,0,7); c.stroke(); c.restore();
  /* estrellas con letras */
  var sti=im('star'); L.st.forEach(function(q,i){ if(got[i])return; var x=cx(q[0]), y=cy(q[1])+Math.sin(t/300+i)*2, s=CS*0.7; if(sti.complete&&sti.naturalWidth)c.drawImage(sti,x-s/2,y-s/2,s,s);
   c.fillStyle='#5A2A00'; c.font='900 '+Math.round(CS*0.3)+'px "EQ Baloo",sans-serif'; c.fillText(word.en[i].toUpperCase(),x,y+CS*0.04); });
  /* pista 💡 */
  if(hintOn>=0&&hintT>0){ hintT-=dt; var h=L.sol[hintOn]; c.save(); c.setLineDash([6,5]); c.strokeStyle='#FFF27A'; c.lineWidth=3; rr(cx(h[0])+2,cy(h[1])+2,CS-4,CS-4,8); c.stroke(); c.restore(); tool(h[2],cx(h[0]),cy(h[1]),CS,0.45+0.25*Math.sin(t/150)); }
  /* herramientas puestas */
  placed.forEach(function(p){ if(DRAG&&DRAG.from===p&&DRAG.moved)return; tool(p[2],cx(p[0]),cy(p[1]),CS,1); });
  /* rastro y burbuja */
  trail.forEach(function(p,i){ c.fillStyle='rgba(170,230,255,'+(i/trail.length*0.35)+')'; c.beginPath(); c.arc(cx(p[0]),cy(p[1]),CS*C.BR*(0.4+i/trail.length*0.6),0,7); c.fill(); });
  var b=SIM?SIM.b:{x:L.s[0]+0.5,y:L.s[1]+0.5}, bx=cx(b.x), by=cy(b.y)+(SIM?0:Math.sin(t/250)*2), br=CS*C.BR*1.25*(win?Math.max(0.05,1-win):1);
  if(state!=='edit'||true){ c.save(); c.beginPath(); c.arc(bx,by,br,0,7); c.clip(); c.fillStyle='rgba(180,230,255,.55)'; c.fillRect(bx-br,by-br,br*2,br*2); if(pet.complete&&pet.naturalWidth){ var ps=br*2.1; c.drawImage(pet,bx-ps/2,by-ps*0.55,ps,ps*pet.naturalHeight/pet.naturalWidth); } c.restore();
   c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=2.5; c.beginPath(); c.arc(bx,by,br,0,7); c.stroke(); c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(bx-br*0.4,by-br*0.45,br*0.22,br*0.12,-0.6,0,7); c.fill(); }
  /* efectos */
  FX=FX.filter(function(f){ f.life-=dt; if(f.life<=0)return false; f.x+=f.vx*dt; f.y+=f.vy*dt; f.vy+=9*dt; c.globalAlpha=Math.min(1,f.life*2); c.fillStyle=f.c; c.beginPath(); c.arc(cx(f.x),cy(f.y),CS*0.07,0,7); c.fill(); c.globalAlpha=1; return true; });
  c.restore();
  /* bandeja */
  c.textAlign='center'; c.textBaseline='middle';
  c.fillStyle='rgba(255,255,255,.14)'; rr(8,TY,W-16,TRAY-14,20); c.fill();
  KS.forEach(function(k){ var B=BTN[k], sel=SEL===k; c.fillStyle=sel?'#FFF3C4':'#FFFFFF'; c.globalAlpha=inv[k]>0?1:0.45; rr(B.x,B.y,B.w,B.h,16); c.fill(); if(sel){ c.strokeStyle='#F5B82E'; c.lineWidth=4; c.stroke(); }
   tool(k==='spring'?'spring':k+'R',B.x+B.w*0.12,B.y+B.h*0.05,B.w*0.76,1); c.globalAlpha=1;
   c.fillStyle='#7A4FD8'; c.beginPath(); c.arc(B.x+B.w-6,B.y+6,13,0,7); c.fill(); c.fillStyle='#fff'; c.font='900 15px sans-serif'; c.fillText(inv[k],B.x+B.w-6,B.y+7);
   c.fillStyle='#fff'; c.font='800 12px "EQ Baloo",sans-serif'; c.fillText(TN[k][0],B.x+B.w/2,B.y+B.h+10); });
  var gb=BTN.go, run=state==='run'; var gg=c.createLinearGradient(0,gb.y,0,gb.y+gb.h); gg.addColorStop(0,run?'#FF8A8A':'#7CF29A'); gg.addColorStop(1,run?'#E0455A':'#22B35E'); c.fillStyle=gg; c.beginPath(); c.arc(gb.x+gb.w/2,gb.y+gb.h/2,gb.w/2,0,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=4; c.stroke();
  c.fillStyle='#fff'; c.font='900 22px "EQ Baloo",sans-serif'; c.fillText(run?'■':'▶ GO',gb.x+gb.w/2,gb.y+gb.h/2+1);
  var hb=BTN.hint, hOk=fails>=2&&state==='edit'; c.globalAlpha=hOk?1:0.35; c.fillStyle=hOk?'#FFE45C':'#fff'; c.beginPath(); c.arc(hb.x+hb.w/2,hb.y+hb.h/2,hb.w/2,0,7); c.fill(); c.font='26px sans-serif'; c.fillText('💡',hb.x+hb.w/2,hb.y+hb.h/2+1); c.globalAlpha=1;
  if(hOk){ c.strokeStyle='rgba(255,228,92,'+(0.5+0.5*Math.sin(t/180))+')'; c.lineWidth=4; c.beginPath(); c.arc(hb.x+hb.w/2,hb.y+hb.h/2,hb.w/2+5,0,7); c.stroke(); }
  /* herramienta arrastrada */
  if(DRAG&&DRAG.moved)tool(DRAG.k,DRAG.x-CS/2,DRAG.y-CS*0.7,CS,0.9);
 }
 /* ---------- edición táctil ---------- */
 var SEL=null, DRAG=null;
 function cellAt(x,y){ var cc=Math.floor((x-BX)/CS), r=Math.floor((y-BY)/CS); if(cc<0||cc>=COLS||r<0||r>=ROWS)return null; return [cc,r]; }
 function toolAt(cl){ return cl&&placed.find(function(p){ return p[0]===cl[0]&&p[1]===cl[1]; }); }
 function okCell(cc,r,self){ var k=cc+','+r; if(r<1||WK[k]||ZK[k])return false; if(cc===L.s[0]&&r===L.s[1])return false; if(cc===L.p[0]&&r===L.p[1])return false; var o=toolAt([cc,r]); return !o||o===self; }
 function base(k){ return k.replace(/R$|L$/,''); }
 function inBtn(B,x,y){ return B&&x>=B.x-6&&x<=B.x+B.w+6&&y>=B.y-6&&y<=B.y+B.h+6; }
 function resetBall(){ SIM=null; trail=[]; win=0; state='edit'; got={}; drawGoal(); }
 function go(){ if(state==='run'){ resetBall(); return; } if(state!=='edit')return; SIM=C.sim(L,placed.map(function(p){ return [p[0],p[1],p[2]]; })); acc=0; trail=[]; state='run'; got={}; drawGoal(); snd(520,.08,'triangle',.12,0); snd(780,.1,'triangle',.12,.08); }
 function place(k,cl){ if(!okCell(cl[0],cl[1]))return false; var kk=k==='spring'?'spring':k+'R'; placed.push([cl[0],cl[1],kk]); inv[k]--; try{ say(TN[k][0]); }catch(e){} snd(660,.06,'triangle',.12,0); puff(cl[0]+0.5,cl[1]+0.5,'#FFE45C'); return true; }
 function puff(x,y,col){ for(var i=0;i<10;i++){ var a=Math.random()*6.28; FX.push({x:x,y:y,vx:Math.cos(a)*3,vy:Math.sin(a)*3-2,life:0.5,c:col}); } }
 function pos(e){ var r=cv.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]; }
 cv.onpointerdown=function(e){ if(!GAME.on||win)return; var p=pos(e), x=p[0], y=p[1]; try{ cv.setPointerCapture(e.pointerId); }catch(_){}
  if(inBtn(BTN.go,x,y)){ go(); return; }
  if(inBtn(BTN.hint,x,y)){ if(state==='run')resetBall(); if(fails<2){ bubble('💡 La pista aparece después de 2 intentos'); return; } showHint(); return; }
  if(state==='run')return;
  for(var i=0;i<KS.length;i++){ var k=KS[i]; if(inBtn(BTN[k],x,y)){ if(inv[k]<=0){ bubble('Ya usaste todas las '+TN[k][1]+'s. Arrastrá una del tablero para moverla'); return; } DRAG={k:k==='spring'?'spring':k+'R',base:k,from:null,x:x,y:y,sx:x,sy:y,moved:false}; return; } }
  var cl=cellAt(x,y), t=toolAt(cl); if(t){ DRAG={k:t[2],base:base(t[2]),from:t,x:x,y:y,sx:x,sy:y,moved:false}; return; }
  if(cl&&SEL&&inv[SEL]>0){ if(place(SEL,cl)){ if(inv[SEL]<=0)SEL=null; } else { snd(200,.08,'square',.06,0); } } };
 cv.onpointermove=function(e){ if(!DRAG)return; var p=pos(e); DRAG.x=p[0]; DRAG.y=p[1]; if(!DRAG.moved&&Math.hypot(DRAG.x-DRAG.sx,DRAG.y-DRAG.sy)>10)DRAG.moved=true; if(DRAG.moved)DRAG.cell=cellAt(DRAG.x,DRAG.y-CS*0.2); };
 cv.onpointerup=function(e){ var d=DRAG; DRAG=null; if(!d)return;
  if(!d.moved){ if(!d.from){ SEL=SEL===d.base?null:d.base; if(SEL){ try{ say(TN[SEL][0]); }catch(_){} bubble('Tocá una casilla para poner '+(SEL==='spring'?'el resorte':SEL==='ramp'?'la rampa':'el propulsor')+' ('+TN[SEL][0]+')'); } return; }
   var t=d.from; if(t[2]==='spring'){ bubble('Arrastralo afuera del tablero para sacarlo'); return; } t[2]=t[2].slice(-1)==='R'?t[2].slice(0,-1)+'L':t[2].slice(0,-1)+'R'; snd(880,.05,'triangle',.1,0); try{ say(t[2].slice(-1)==='R'?'right':'left'); }catch(_){} return; }
  var cl=cellAt(d.x,d.y-CS*0.2);
  if(d.from){ if(cl&&okCell(cl[0],cl[1],d.from)){ d.from[0]=cl[0]; d.from[1]=cl[1]; snd(660,.05,'triangle',.1,0); } else if(!cl){ placed.splice(placed.indexOf(d.from),1); inv[d.base]++; snd(300,.08,'sine',.1,0); } return; }
  if(cl)place(d.base,cl); };
 cv.onpointercancel=function(){ DRAG=null; };
 function showHint(){ var i=L.sol.findIndex(function(s){ return !placed.some(function(p){ return p[0]===s[0]&&p[1]===s[1]&&p[2]===s[2]; }); }); if(i<0){ bubble('¡Ya está todo bien puesto! Tocá ▶ GO'); return; }
  hintOn=i; hintT=4; var s=L.sol[i]; bubble('💡 Probá '+(base(s[2])==='spring'?'un resorte':base(s[2])==='ramp'?'una rampa':'un propulsor')+' acá, mirando '+(s[2].slice(-1)==='L'?'a la izquierda ⬅':s[2]==='spring'?'para arriba ⬆':'a la derecha ➜'),3500); snd(990,.08,'sine',.1,0); }
 /* ---------- bucle ---------- */
 function fail(why){ fails++; state='fail'; shake=0.25; snd(220,.2,'sawtooth',.06,0); var b=SIM.b; puff(b.x,b.y,'#AEE8FF');
  bubble({zap:'⚡ ¡Zap! Evitá los rayos',fall:'¡Se cayó! Probá mover las piezas',stuck:'Se quedó quieta… ¡ayudala!',time:'¡Muy lento! Probá otra idea'}[why]+(fails===2?' · ya podés usar la 💡':''),2400);
  setTimeout(function(){ if(GAME.on)resetBall(); },900); }
 function onWin(){ state='win'; win=0.01; var n=Object.keys(got).length; for(var i=0;i<26;i++){ var a=Math.random()*6.28; FX.push({x:L.p[0]+0.5,y:L.p[1]+0.5,vx:Math.cos(a)*5,vy:Math.sin(a)*5-2,life:0.9,c:['#FF9BF5','#FFE45C','#8EE8FF'][i%3]}); }
  snd(660,.1,'triangle',.15,0); snd(880,.1,'triangle',.15,.1); snd(1320,.16,'triangle',.15,.2);
  L.st.forEach(function(_,i){ got[i]=1; }); drawGoal(); var G=st(); G.lv=level+1; G.best=Math.max(G.best||0,level); save(); WORDS.push(word); RUN--;
  setTimeout(function(){ wordCard(word,function(){ if(!GAME.on)return; if(RUN>0){ play(level+1); } else end(); }); },700); }
 var last=performance.now();
 function loop(t){ if(!GAME.on)return; var dt=Math.min(0.05,(t-last)/1000); last=t;
  if(state==='run'&&SIM){ acc+=dt; var n=0; while(acc>=C.DT&&n<20){ acc-=C.DT; n++; var r=SIM.step();
    SIM.ev.forEach(function(ev){ if(ev==='spring'){ snd(300,.15,'sine',.15,0); snd(600,.12,'sine',.1,.05); } else if(ev==='boost'){ snd(500,.08,'sawtooth',.06,0); snd(900,.1,'sawtooth',.05,.05); } else if(ev==='hit'){ snd(180,.04,'square',.05,0); }
     else if(ev.indexOf('star:')===0){ var i=+ev.slice(5); got[i]=1; drawGoal(); snd(990+i*120,.1,'triangle',.14,0); var q=L.st[i]; puff(q[0],q[1],'#FFE45C'); try{ say(word.en[i]); }catch(_){} } }); SIM.ev=[];
    if(n%3===0){ trail.push([SIM.b.x,SIM.b.y]); if(trail.length>14)trail.shift(); }
    if(r){ if(r==='win')onWin(); else fail(r); break; } } }
  if(win){ win=Math.min(1,win+dt*1.6); if(SIM){ SIM.b.x+=(L.p[0]+0.5-SIM.b.x)*0.2; SIM.b.y+=(L.p[1]+0.5-SIM.b.y)*0.2; } }
  draw(t,dt); GAME.raf=requestAnimationFrame(loop); }
 function wordCard(w,cb){ var wrap=document.getElementById('lpW'); if(!wrap){ cb(); return; } var a=art(w.en), el=document.createElement('div'); el.className='lp-card-ov';
  el.innerHTML='<div class="lp-card"><div class="lp-card-rib">✨ New word! ✨</div><div class="lp-card-pic">'+(a?'<img src="'+a+'" alt="">':'')+'</div><div class="lp-card-tiles">'+w.en.split('').map(function(ch){ return '<b>'+ch.toUpperCase()+'</b>'; }).join('')+'</div><div class="lp-card-en">'+w.en+'</div><div class="lp-card-es">'+(w.es||'')+'</div></div>';
  wrap.appendChild(el); var card=el.querySelector('.lp-card'); card.classList.add('in'); try{ sWin(); }catch(e){} setTimeout(function(){ try{ say(w.en,0.85); }catch(e){} },350);
  setTimeout(function(){ card.classList.remove('in'); card.classList.add('out'); el.classList.add('fade'); },2300); setTimeout(function(){ el.remove(); cb(); },2800); }
 function end(){ GAME.stop(); var b=document.getElementById('rewBody');
  b.innerHTML='<div class="chest"><img src="img/lp/fx/portal.webp" alt="" style="width:120px"></div><h2>¡Pasaste 3 portales!</h2><p>Llegaste al nivel '+st().lv+' de Bubble Lab.</p>'
   +'<div class="bk-words gd-words"><small>Words you found</small>'+WORDS.map(function(w2){ var a=art(w2.en); return '<button onclick="say(\''+w2.en+'\')">'+(a?'<b><img src="'+a+'" alt=""></b>':'')+'<span>'+w2.en+'</span><i>'+(w2.es||'')+'</i></button>'; }).join('')+'</div>'
   +'<div class="rewpill">🔮 Te quedan '+(S.crys||0)+'</div><button class="btn teal" onclick="startLab()">Jugar 3 niveles más (1 🔮)</button><div style="height:8px"></div><button class="btn ghost" onclick="openArcade()">Volver a la Sala de Juegos</button>';
  show('s-reward'); try{ sWin(); burst(140); }catch(e){} }
 window.__pr={geo:function(){ return {BX:BX,BY:BY,CS:CS,BTN:BTN}; },L:L,placed:placed,inv:inv,go:go,state:function(){ return {state:state,fails:fails,level:level,got:Object.keys(got).length,word:word.en}; },solve:function(){ placed.length=0; L.sol.forEach(function(s){ placed.push([s[0],s[1],s[2]]); }); }};
 GAME.stop(); GAME.on=true; GAME.raf=requestAnimationFrame(loop);
 if(level===1)setTimeout(function(){ bubble('Llevá la burbuja al portal 🌀 Arrastrá la herramienta de abajo hasta el tablero y tocá ▶ GO',4500); try{ say('Help the bubble reach the portal!'); }catch(e){} },400);
 else bubble('Nivel '+level+' · usá '+KS.map(function(k){ return inv[k]+' '+TN[k][0]; }).join(', '),2600);
}
})();
