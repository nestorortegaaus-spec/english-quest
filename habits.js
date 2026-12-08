/* 🧠 HÁBITOS (dueño 8/12, ideas de Kahneman, "Pensar rápido, pensar despacio"): que vuelva por GUSTO, nunca por culpa.
   1  Cierre feliz: al cumplir la meta, su compañero dice "See you tomorrow!" + sobre de figuritas sorpresa.
   2  Última pregunta fácil: la lección termina con una palabra que ya domina.
   3  Resumen de ayer al abrir la app (lo mejor de la última vez).
   4  Sorpresa en el medio: a veces, al terminar una parada nueva, un sobre sin aviso (máx. 1 por día).
   5  Botón "▶ Seguir donde quedé".   6  Meta chiquita: 3 paradas (index.html, DAILY_GOAL).   7  Un toque para jugar (= 5).
   8  Escudo de racha visible (el comodín semanal de balance.js).   9  "¡Tu amigo te espera!" en positivo (en el resumen).
   10 Hitos de racha 7/14/30/60/100 días: medalla + sobres (sin gemas).
   11 Ponerle nombre a las mascotas (S.home.nick; queda solo en el aparato y en su copia privada, nunca en el resumen público).
   12 Decorar: ya existe en la Isla (🛍️ Decorar).   13 Vitrina "Mi colección".
   14 "¡Ya sabés N palabras!" (lo logrado, no lo que falta).   15 Cartel cada 50 palabras aprendidas.
   16 "A N paradas del cofre / del final".   17 Barra del mundo (32/43).
   18 Una palabra vieja que ya sabe, mezclada en cada lección.   19 Su compañero aparece en el resumen, el cierre y la sorpresa.
   20 Pausa para pensar en las palabras difíciles (1,5 s antes de poder tocar).   21 Precisión: se muestra al terminar y un día preciso (≥80%) duplica el sobre del cierre. */
(function(){
function today(){ return dkey(); }
function ago(n){ var d=new Date(); d.setDate(d.getDate()-n); return dkey(d); }
function bud(){ var id=buddyId(), f=friendById(id)||{n:'Zorrito',en:'fox'}; return {id:id,n:f.n,img:buddyImg('happy'),wave:guideImg('wave')}; }
function learnedN(){ return Object.keys(S.learnD||{}).length; }
function dayAcc(k){ var l=(S.dlog||{})[k]; return l&&l.n>=5?Math.round(l.ok/l.n*100):null; }
function gift(n){ var got=0; for(var i=0;i<n;i++){ try{ got+=window.albGift&&albGift('quiet')?1:0; }catch(e){} } return got; }
function hard(en){ var x=(S.hist||{})[en]; return !!(x&&x[1]>0&&x[0]<x[1]+2); }
function mastered(en){ var x=(S.hist||{})[en]; return !!(x&&x[0]>=3&&x[1]*4<=x[0]); }

/* ---------- cola de carteles (uno por vez, nunca encima de otro) ---------- */
var Q=[];
function pump(){ if(!Q.length||document.querySelector('.pk-ov,.hb-ov')||!document.querySelector('#s-path.on'))return; var f=Q.shift(); f(); }
function card(html,btn,cb){ var ov=document.createElement('div'); ov.className='pk-ov hb-ov'; ov.innerHTML='<div class="pk-box hb-box">'+html+'<button class="btn teal" id="hbOk">'+(btn||'¡Genial!')+'</button></div>';
 document.body.appendChild(ov); ov.querySelector('#hbOk').onclick=function(){ try{sTap();}catch(e){} ov.remove(); if(cb)cb(); setTimeout(pump,350); }; return ov; }

/* ---------- 3 · 9 · 19: resumen de la última vez + su amigo la espera ---------- */
function welcome(){ if(S.hbWel===today())return; var ks=Object.keys(S.days||{}).filter(function(k){return k<today()&&S.days[k]>0;}).sort(); S.hbWel=today(); save(); if(!ks.length)return;
 var last=ks[ks.length-1], b=bud(), nw=Object.keys(S.learnD||{}).filter(function(w){return S.learnD[w]===last;}).length, st=S.days[last], ac=dayAcc(last);
 var when=last===ago(1)?'Ayer':'La última vez', lines=[];
 if(nw)lines.push('🌟 aprendiste <b>'+nw+' palabra'+(nw>1?'s':'')+' nueva'+(nw>1?'s':'')+'</b>');
 lines.push('🚀 hiciste <b>'+st+' parada'+(st>1?'s':'')+'</b>');
 if(ac!=null&&ac>=70)lines.push('🎯 acertaste <b>'+ac+'%</b>');
 var wait=false; try{ wait=homeNeedsAttention(); }catch(e){}
 Q.push(function(){ card('<img class="hb-pet" src="'+b.wave+'" alt=""><h2>¡Hola de nuevo! 👋</h2><div class="hb-say">"I missed you!"</div><p class="hb-sum">'+when+' '+lines.join(',<br>')+'.</p>'
  +(wait?'<p class="hb-wait">🏡 ¡Tus amigos de la Isla te esperan para jugar!</p>':'')+'<p class="hb-small">🧠 Ya sabés <b>'+learnedN()+'</b> palabras en inglés.</p>','¡A jugar! 🚀');
  try{ sayBoth('I missed you! Let\'s play!','¡Te extrañé! ¡Vamos a jugar!'); }catch(e){} }); }

/* ---------- 15: cartel cada 50 palabras ---------- */
function wordsMilestone(){ var n=learnedN(), m=Math.floor(n/50); if(S.hbLM==null){ S.hbLM=m; save(); return; } if(m<=S.hbLM)return; S.hbLM=m; save();
 Q.push(function(){ card('<div class="hb-big">🧠</div><small>¡Logro!</small><h2>¡Ya sabés '+(m*50)+' palabras en inglés!</h2><p>Cada palabra que aprendés queda para siempre. ¡Sos increíble! 🌟</p>');
  try{ sWin(); burst(160); sayBoth(m*50+' words! Amazing!','¡'+m*50+' palabras! ¡Increíble!'); }catch(e){} }); }

/* ---------- 4 · 19: sorpresa en el medio del camino ---------- */
var SUR=false;
var _adv=window.advance; window.advance=function(){ var nd=NODES[activeIdx], rep=REPLAY; _adv.apply(this,arguments);
 if(!rep&&nd&&nd.t!=='chest'&&S.hbSur!==today()&&Math.random()<0.12){ S.hbSur=today(); save(); SUR=true; } };
function surprise(){ if(!SUR)return; SUR=false; var b=bud(), n=gift(1);
 Q.push(function(){ card('<img class="hb-pet" src="'+b.img+'" alt=""><small>¡Sorpresa!</small><h2>🎁 '+b.n+' te trajo un regalo</h2><p>'+(n?'¡Un <b>sobre de figuritas</b>! Abrilo en el 📖 Álbum.':'¡Un abrazo gigante! 🤗')+'</p>','¡Gracias! 💖');
  try{ sWin(); burst(120); sayBoth('Surprise! A gift for you!','¡Sorpresa! ¡Un regalo para vos!'); }catch(e){} }); }

/* ---------- 1 · 8 · 10 · 21: pantalla de meta cumplida = cierre feliz ---------- */
var MIL=[7,14,30,60,100,150,200,365];
window.goalHTML=function(){ var b=bud(), st=curStreak(), ac=dayAcc(today()), packs=ac!=null&&ac>=80?2:1, mil=MIL.indexOf(st)>=0&&(S.hbMil||{})[st]==null;
 if(mil){ if(!S.hbMil)S.hbMil={}; S.hbMil[st]=today(); packs+=st>=30?3:2; }
 var got=gift(packs), shield=window.wkKey&&S.freezeWk!==wkKey(); save();
 setTimeout(function(){ try{ sayBoth('Great job today! See you tomorrow!','¡Muy bien hoy! ¡Nos vemos mañana!'); }catch(e){} },500);
 return '<img class="hb-pet big" src="'+b.wave+'" alt=""><div class="hb-say">"See you tomorrow!"</div>'
  +(mil?'<div class="hb-medal">🏅</div><h2>¡'+st+' días seguidos!</h2><p>¡Eso es súper constancia! Ganaste una <b>medalla de racha</b>.</p>':'<h2>¡Meta del día cumplida! 🔥</h2><p>Llevás <b>'+st+(st===1?' día':' días')+' seguidos</b>. ¡'+b.n+' ya quiere que vuelvas mañana!</p>')
  +'<div class="rewpill">💎 +20 · 🔮 +2'+(got?' · 🎁 '+got+' sobre'+(got>1?'s':'')+' de figuritas':'')+'</div>'
  +(ac!=null?'<p class="rew-eff">🎯 Hoy acertaste <b>'+ac+'%</b>'+(ac>=80?' · ¡sobre extra por pensar con calma!':' · con calma ganás un sobre extra')+'</p>':'')
  +(shield?'<p class="hb-small">🛡️ Escudo de racha: si un día no podés, tu racha no se corta.</p>':'')
  +'<button class="btn sun" onclick="afterReward()">¡Genial! →</button>'; };

/* ---------- 5 · 14 · 16 · 17: tira de progreso arriba del camino ---------- */
function strip(){ var el=document.getElementById('hbStrip'); if(!el)return; var N=NODES.length, p=Math.min(S.prog||0,N), WI=worldInfo(S.world), j=-1;
 for(var i=p;i<N;i++){ if(NODES[i].t==='chest'){ j=i; break; } }
 var left=N-p, nx=j>=0?j-p:-1, goal=nx===0?'🎁 ¡El cofre es la próxima!':nx>0?'🎁 A '+nx+' parada'+(nx>1?'s':'')+' del cofre':'🏁 A '+left+' parada'+(left>1?'s':'')+' del final';
 if(left<=3&&left>0)goal='🏁 ¡A '+left+' parada'+(left>1?'s':'')+' de terminar '+WI.n+'!';
 el.innerHTML='<div class="hb-w"><div class="hb-wt"><b>'+(WI.ic||'🌍')+' '+p+'/'+N+'</b><span>'+goal+'</span></div><div class="hb-bar"><i style="width:'+Math.round(p/N*100)+'%"></i></div>'
  +'<button class="hb-words" onclick="openVitrina()">🧠 <b>'+learnedN()+'</b> palabras · 🏆 Mi colección</button></div>'
  +(p<N?'<button class="hb-go" onclick="hbGo()">▶<small>Seguir</small></button>':''); }
window.hbGo=function(){ var i=Math.min(S.prog||0,NODES.length-1); try{ sTap(); }catch(e){} openNode(i); };

/* ---------- 8: escudo visible en la racha ---------- */
var _dh=window.dailyHTML; window.dailyHTML=function(){ var h=_dh.apply(this,arguments); if(window.wkKey&&S.freezeWk!==wkKey()&&curStreak()>0)h=h.replace('</span>',' <i class="hb-sh" title="Escudo de racha">🛡️</i></span>'); return h; };

var _rp=window.renderPath; window.renderPath=function(){ var r=_rp.apply(this,arguments); try{ strip(); welcome(); wordsMilestone(); surprise(); setTimeout(pump,1500); }catch(e){} return r; };

/* ---------- 2 · 18: palabra vieja en el medio + final fácil ---------- */
var W2U=null; function unitOf(en){ if(!W2U){ W2U={}; UNITS.forEach(function(u,i){ if(!u.isP)u.w.forEach(function(w){ if(W2U[w.en]==null)W2U[w.en]=i; }); }); } return W2U[en]; }
function oldPick(ui,skip,fn){ var c=Object.keys(S.hist||{}).filter(function(en){ var k=unitOf(en); return k!=null&&k!==ui&&skip.indexOf(en)<0&&fn(en)&&UNITS[k].w.length>=4; });
 if(!c.length)return null; var en=c[Math.floor(Math.random()*c.length)], u=UNITS[unitOf(en)]; return {w:u.w.find(function(w){return w.en===en;}),u:u}; }
var _bq=window.buildQ; window.buildQ=function(ui){ var out=_bq.apply(this,arguments), u=UNITS[ui]; if(!u||u.isP||out.length<4)return out;
 var skip=out.map(function(q){return q.w&&q.w.en;});
 var o=oldPick(ui,skip,function(en){ return !hard(en); }); if(o){ skip.push(o.w.en); out.splice(Math.floor(out.length/2),0,{w:o.w,u:o.u,type:wArt(o.w)?'listen':'translate',hbOld:1}); }
 var e=oldPick(ui,skip,mastered); if(e)out.push({w:e.w,u:e.u,type:wArt(e.w)?'pic':'translate',hbEasy:1});
 return out; };

/* ---------- 20: pausa para pensar · 2/18: carteles chiquitos ---------- */
var _rq=window.renderQ; window.renderQ=function(){ var r=_rq.apply(this,arguments); try{ var q=L.qs[L.i], qt=document.getElementById('qt'), op=document.getElementById('qopts');
 if(q&&q.hbEasy&&qt)qt.insertAdjacentHTML('afterbegin','<span class="hb-tag">⭐ ¡La última! </span>');
 if(q&&q.hbOld&&qt)qt.insertAdjacentHTML('afterbegin','<span class="hb-tag old">🔁 ¿Te acordás? </span>');
 if(q&&q.w&&hard(q.w.en)&&op&&!q.hbEasy){ var bs=op.querySelectorAll('button'); if(bs.length){ bs.forEach(function(b){ b.disabled=true; b.classList.add('hb-wait'); });
   var t=document.createElement('div'); t.className='hb-think'; t.textContent='🤔 Esta es difícil… pensala con calma'; op.parentNode.insertBefore(t,op);
   setTimeout(function(){ bs.forEach(function(b){ b.disabled=false; b.classList.remove('hb-wait'); }); if(t.parentNode)t.remove(); },1500); } }
 }catch(e){} return r; };

/* ---------- 21: precisión al terminar la lección ---------- */
var _fl=window.finishLesson; window.finishLesson=function(){ var ok=L.ok, n=L.qs.length; var r=_fl.apply(this,arguments);
 try{ var bt=document.querySelector('#rewBody .btn'); if(bt)bt.insertAdjacentHTML('beforebegin','<p class="hb-acc">🎯 Acertaste <b>'+ok+' de '+n+'</b>'+(ok===n?' · ¡perfecto!':ok/n>=0.8?' · ¡muy bien pensado!':' · ¡con calma sale mejor!')+'</p>'); }catch(e){} return r; };

/* ---------- 11: nombre propio para cada amigo ---------- */
function applyNicks(){ var nk=(S.home&&S.home.nick)||{}; Object.keys(nk).forEach(function(id){ var f=friendById(id); if(f&&nk[id]){ if(!f.n0)f.n0=f.n; f.n=nk[id]; } }); }
try{ applyNicks(); }catch(e){}
window.petRename=function(id){ var f=friendById(id); if(!f)return; try{sTap();}catch(e){} var ov=document.createElement('div'); ov.className='pk-ov hb-ov';
 ov.innerHTML='<div class="pk-box hb-box"><h2>✏️ ¿Cómo se llama?</h2><p>Elegí un nombre para tu '+(f.n0||f.n).toLowerCase()+' ('+f.en+').</p><input class="name-in" id="hbNick" maxlength="12" autocomplete="off" value="'+String(f.n).replace(/"/g,'')+'"><button class="btn teal" id="hbNOk">¡Listo!</button><button class="btn ghost" id="hbNX">Cancelar</button>'
  +(f.n0&&f.n0!==f.n?'<button class="pa-link" id="hbNR">Volver a "'+f.n0+'"</button>':'')+'</div>';
 document.body.appendChild(ov); var inp=ov.querySelector('#hbNick'); setTimeout(function(){ try{inp.focus();inp.select();}catch(e){} },100);
 function set(v){ var h=hData(); if(!h.nick)h.nick={}; if(!f.n0)f.n0=f.n; v=(v||'').replace(/[<>"'&]/g,'').trim().slice(0,12); if(v&&v!==f.n0){ h.nick[id]=v; f.n=v; } else { delete h.nick[id]; f.n=f.n0; } save(); ov.remove(); try{ sGood(); renderHome(); }catch(e){} }
 ov.querySelector('#hbNOk').onclick=function(){ set(inp.value); }; ov.querySelector('#hbNX').onclick=function(){ ov.remove(); };
 var rb=ov.querySelector('#hbNR'); if(rb)rb.onclick=function(){ set(''); }; };

/* ---------- 13: vitrina "Mi colección" ---------- */
window.openVitrina=function(){ try{sTap();}catch(e){} var h={}; try{ h=hData(); }catch(e){}
 var it=[['🧠','Palabras que sabés',learnedN()],['📖','Figuritas del álbum',S.alb?Object.keys(S.alb.own||{}).length:0],['🏆','Trofeos',Object.keys(S.troph||{}).filter(function(k){return S.troph[k]>=0;}).length],
  ['🎓','Diplomas',Object.keys(S.certs||{}).length],['🐾','Amigos de la Isla',(h.own||[]).length],['⚔️','Guerreros de la Arena',S.cb&&S.cb.mons?S.cb.mons.length:0],
  ['🧸','Juguetes para siempre',Object.keys(h.toys||{}).length],['🏎️','Autos de karting',S.kart&&S.kart.cars?S.kart.cars.length:0],['🌍','Mundos terminados',Math.max(0,(S.world||1)-1)],
  ['🔥','Racha más larga',(S.bestStreak||0)+' días'],['🏅','Medallas de racha',Object.keys(S.hbMil||{}).length],['⭐','Estrellas ganadas',window.starsTotal?starsTotal():(S.stars||0)]];
 var ov=document.createElement('div'); ov.className='pk-ov hb-ov';
 ov.innerHTML='<div class="pk-box hb-box hb-vit"><h2>🏆 Mi colección</h2><p class="hb-small">Todo esto lo ganaste vos, aprendiendo 💪</p><div class="hb-grid">'+it.map(function(x){ return '<div><i>'+x[0]+'</i><b>'+x[2]+'</b><span>'+x[1]+'</span></div>'; }).join('')+'</div><button class="btn teal" id="hbOk">¡Genial!</button></div>';
 document.body.appendChild(ov); ov.querySelector('#hbOk').onclick=function(){ ov.remove(); }; ov.onclick=function(e){ if(e.target===ov)ov.remove(); }; };

var css=document.createElement('style'); css.textContent=
 '.hb-strip{display:flex;gap:8px;align-items:stretch;padding:0 14px 6px;}'
+'.hb-w{flex:1;min-width:0;background:rgba(255,255,255,.9);border-radius:14px;padding:5px 10px;box-shadow:0 2px 6px rgba(40,90,150,.12);}'
+'.hb-wt{display:flex;gap:8px;align-items:baseline;font-size:12px;font-weight:800;color:#5B6B8C;white-space:nowrap;overflow:hidden;} .hb-wt b{color:#24345C;font-size:13px;} .hb-wt span{overflow:hidden;text-overflow:ellipsis;}'
+'.hb-bar{height:8px;border-radius:6px;background:#E6ECF5;margin:3px 0 4px;overflow:hidden;} .hb-bar i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#4FD1A5,#2BB58A);}'
+'.hb-words{display:block;width:100%;border:none;background:none;padding:0;text-align:left;font:800 12px inherit;font-family:inherit;color:#7A4FD8;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}'
+'.hb-go{flex:0 0 74px;border:none;border-radius:16px;background:linear-gradient(180deg,#FF9F43,#F46B1F);color:#fff;font:900 26px inherit;font-family:inherit;box-shadow:0 4px 0 #C4500F;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;}'
+'.hb-go small{font-size:13px;margin-top:3px;} .hb-go:active{transform:translateY(3px);box-shadow:0 1px 0 #C4500F;}'
+'.hb-box{text-align:center;max-width:360px;} .hb-pet{width:120px;height:120px;object-fit:contain;display:block;margin:-6px auto 0;} .hb-pet.big{width:110px;height:110px;} .hb-box h2{margin:4px 0;} .hb-box p{margin:6px 0;} .hb-medal{font-size:48px!important;}'
+'.hb-say{display:inline-block;background:#FFF4D6;border-radius:14px;padding:4px 12px;font-weight:900;color:#B5651D;margin:4px 0;}'
+'.hb-sum{font-size:16px;line-height:1.5;} .hb-wait{background:#E8F8F1;border-radius:12px;padding:6px 10px;font-weight:800;color:#1E8A66;} .hb-small{font-size:13px;color:#6F7FA0;}'
+'.hb-big,.hb-medal{font-size:64px;line-height:1;} .hb-sh{font-style:normal;margin-left:2px;}'
+'.hb-tag{display:inline-block;font-size:13px;background:#FFF1C7;color:#B5791D;border-radius:10px;padding:1px 8px;margin-right:6px;vertical-align:middle;} .hb-tag.old{background:#E7F0FF;color:#3D6FC4;}'
+'.hb-think{text-align:center;font-weight:900;color:#7A4FD8;margin:4px 0;animation:hbP 1s ease-in-out infinite alternate;} @keyframes hbP{from{opacity:.55}to{opacity:1}}'
+'button.hb-wait{opacity:.55;} .hb-acc{font-weight:900;color:#24345C;margin:6px 0;} .hb-pen{font-style:normal;font-size:.7em;opacity:.7;} .hm-name{cursor:pointer;}'
+'.hb-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0;} .hb-grid div{background:#F5F7FC;border-radius:14px;padding:8px 4px;display:flex;flex-direction:column;align-items:center;}'
+'.hb-grid i{font-style:normal;font-size:26px;} .hb-grid b{font-size:18px;color:#24345C;} .hb-grid span{font-size:11px;font-weight:800;color:#6F7FA0;line-height:1.2;}';
document.head.appendChild(css);
})();
