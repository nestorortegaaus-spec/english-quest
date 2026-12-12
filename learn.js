/* 🧠 APRENDER MEJOR (dueño 9/12, a partir del informe pedagógico). Cuatro cambios:
   1  REPASO ESPACIADO DE VERDAD (S.srs = {palabra: [caja, día en que vuelve, último repaso]}).
      Cada palabra acertada entra en la caja 0 y vuelve al otro día. Si la acierta el día que le toca (o después), sube de caja
      y vuelve a los 3, 7, 21 y 60 días. Si se equivoca, baja 2 cajas y vuelve mañana. Caja 3 o más = palabra FIRME.
      Las que tocan hoy se mezclan en las lecciones (hasta 2 por lección) y se practican en la misión "🧠 Repaso de hoy".
   2  MÁS PRODUCCIÓN: en las lecciones, la pregunta "¿Cómo se dice?" (elegir entre 4) pasa a ser "✍️ Escribila" (armar la palabra
      con letras) y en las frases pasa a "Armá la frase". En "Escuchá y repetí", el botón "Ya lo dije ✓" aparece recién
      después de intentar con el micrófono.
   3  TOPE DE LECCIONES NUEVAS: 2 por día (≈16 palabras; el camino viene de a pares). Se cambia en el panel de padres (S.newCap, 0 = sin tope).
      Las palabras nuevas vuelven el mismo día en la "🗣️ Charla con tu mascota" y desde mañana en el repaso espaciado.
   4  PANEL DE PADRES: tarjeta "🧠 Cómo aprende" con palabras firmes, flojas, nuevas, minutos de estudio contra juego y misiones.
   + MISIONES DE HOY en el inicio (Repaso · Cuento · Charla): 💎15 cada una (1 vez por día) y un sobre de figuritas si hace las 3.
     Motivo: el dueño contó que no lee los cuentos ni habla con su mascota. */
(function(){
var INT=[1,3,7,21,60], FIRM=3, MIS_G=15;
function td(){ return dkey(); }
function addD(n){ var d=new Date(); d.setDate(d.getDate()+n); return dkey(d); }
function sv(){ try{ save(); }catch(e){} }
function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }
function q1(s){ return String(s).replace(/\\/g,'').replace(/'/g,"\\'"); }

/* ---------- palabras ---------- */
var W2=null; function idx(){ if(W2)return W2; W2={}; UNITS.forEach(function(U,i){ U.w.forEach(function(w){ if(w.en&&!W2[w.en])W2[w.en]={w:w,ui:i,isP:!!U.isP}; }); }); return W2; }
function info(en){ return idx()[en]||null; }
function hasPic(w){ return !!w&&((!!w.e&&!w.np)||!!(window.wArt&&wArt(w))); }
function PIC(w){ return window.wPic?wPic(w):(w&&w.e)||''; }
function spellable(w){ return !!w&&/^[A-Za-z]{3,9}$/.test(w.en); }
function isHard(en){ var x=(S.hist||{})[en]; return !!(x&&x[1]>0&&x[0]<x[1]+2); }
function shuf(a){ return shuffle(a); }

/* ---------- 1 · repaso espaciado ---------- */
function srs(){ if(!S.srs)S.srs={}; return S.srs; }
function seed(){ if(S.srsV)return; var s=srs(), ks=shuf(Object.keys(S.learnD||{})).filter(function(k){ return !!info(k); });
 /* las que ya sabía: caja 1, repartidas en las próximas 2 semanas para que no le caigan todas juntas */
 ks.forEach(function(k,i){ if(!s[k])s[k]=[1,addD(1+(i%14))]; }); S.srsV=1; sv(); }
function upd(w,ok){ if(!w||!w.en||!info(w.en))return; var s=srs(), x=s[w.en], t=td();
 if(!ok){ if(x){ x[0]=Math.max(0,x[0]-2); x[1]=addD(1); } return; }
 if(!x){ s[w.en]=[0,addD(1)]; return; }
 if(x[1]<=t&&x[2]!==t){ x[0]=Math.min(x[0]+1,INT.length); x[1]=addD(x[0]>=INT.length?90:INT[x[0]]); x[2]=t; } }
var _mw=window.markWord; window.markWord=function(w,ok){ var r=_mw.apply(this,arguments); try{ upd(w,ok); }catch(e){} return r; };
function dueList(){ var s=srs(), t=td(), out=[]; Object.keys(s).forEach(function(k){ var x=s[k]; if(x[1]<=t&&x[2]!==t&&info(k))out.push(k); });
 out.sort(function(a,b){ return s[a][1]<s[b][1]?-1:s[a][1]>s[b][1]?1:s[a][0]-s[b][0]; }); return out; }
function firmN(){ var s=srs(), n=0; for(var k in s)if(s[k][0]>=FIRM)n++; return n; }
window.srsDue=function(){ try{ return dueList().length; }catch(e){ return 0; } };
window.srsFirm=function(){ try{ return firmN(); }catch(e){ return 0; } };

/* ---------- 2 · lecciones: repaso mezclado + escribir la palabra + armar frases ---------- */
var _bq=window.buildQ; window.buildQ=function(ui){ var out=_bq.apply(this,arguments), u=UNITS[ui]; if(!u||!out.length)return out;
 out.forEach(function(q){ if(q.lx||q.hbOld||q.hbEasy||q.type!=='translate')return;
  if(u.isP){ var n=q.w.en.split(' ').length; if(n>=2&&n<=7)q.type='build'; } else if(spellable(q.w))q.type='lspell'; });
 try{ var have={}; out.forEach(function(q){ if(q.w)have[q.w.en]=1; });
  var add=dueList().filter(function(en){ return !have[en]&&info(en).ui!==ui; }).slice(0,2);
  add.forEach(function(en,j){ var f=info(en), U=UNITS[f.ui], t;
   if(f.isP){ var n=en.split(' ').length; t=n>=2&&n<=7?'build':'listen'; } else t=spellable(f.w)?'lspell':hasPic(f.w)?'listen':'say';
   var pos=Math.max(1,Math.round(out.length*(j+1)/3)); if(out[out.length-1]&&out[out.length-1].hbEasy)pos=Math.min(pos,out.length-1);
   out.splice(pos,0,{w:f.w,u:U,type:t,srs:1}); }); }catch(e){}
 return out; };

/* armar una palabra con letras: sirve en la lección y en el repaso. done(ok) al terminar (2 intentos). */
function spellUI(box,w,done){ var word=w.en, n=word.length, AB='abcdefghijklmnoprstuvwy', ex=[];
 while(ex.length<2){ var c=AB[(Math.random()*AB.length)|0]; if(word.toLowerCase().indexOf(c)<0&&ex.indexOf(c)<0)ex.push(c); }
 var tiles=shuf(word.split('').concat(ex)), slots=[], fixed=0, tries=0, over=false;
 box.innerHTML='<div class="lq-slots">'+word.split('').map(function(_,i){ return '<b data-i="'+i+'"></b>'; }).join('')+'</div><div class="lq-tiles">'+tiles.map(function(c,i){ return '<button data-i="'+i+'">'+esc(c)+'</button>'; }).join('')+'</div>';
 var SL=box.querySelectorAll('.lq-slots b'), TB=box.querySelectorAll('.lq-tiles button');
 function paint(){ for(var i=0;i<n;i++){ var s=slots[i]; SL[i].textContent=s?s.c:''; SL[i].className=(i<fixed?'fx':s?'on':''); } }
 function check(){ var got=slots.map(function(s){return s.c;}).join(''); if(got.toLowerCase()===word.toLowerCase()){ over=true; [].forEach.call(SL,function(b){ b.className='ok'; }); try{ sGood(); }catch(e){} setTimeout(function(){ done(true,tries); },380); return; }
  tries++; try{ sBad(); }catch(e){} box.classList.remove('lq-shk'); void box.offsetWidth; box.classList.add('lq-shk');
  if(tries>=2){ over=true; for(var i=0;i<n;i++){ SL[i].textContent=word[i]; SL[i].className='sol'; } setTimeout(function(){ done(false,tries); },900); return; }
  /* pista: queda fija la primera letra */
  setTimeout(function(){ slots.forEach(function(s){ if(s.t)s.t.disabled=false; }); slots=[]; fixed=1;
   for(var k=0;k<TB.length;k++){ if(tiles[k]===word[0]&&!TB[k].disabled){ TB[k].disabled=true; slots.push({c:word[0],t:TB[k]}); break; } } paint(); },450); }
 [].forEach.call(TB,function(b){ b.onclick=function(){ if(over||b.disabled||slots.length>=n)return; b.disabled=true; slots.push({c:tiles[+b.dataset.i],t:b}); try{ sTap(); }catch(e){} paint(); if(slots.length===n)check(); }; });
 [].forEach.call(SL,function(b){ b.onclick=function(){ var i=+b.dataset.i; if(over||i<fixed||i>=slots.length)return; var rm=slots.splice(i,1)[0]; rm.t.disabled=false; paint(); }; });
 paint(); }

var _rq=window.renderQ; window.renderQ=function(){ var q=L&&L.qs[L.i];
 if(q&&q.type==='lspell'){ answered=false; var w=q.w, gi=document.getElementById('lsGi'); if(gi)gi.src=guideImg('point');
  document.getElementById('lpr').style.width=(L.i/L.qs.length*100)+'%'; document.getElementById('lhp').textContent=L.hearts;
  var st=document.getElementById('qstage'), op=document.getElementById('qopts'), qt=document.getElementById('qt');
  qt.textContent='✍️ Escribila en inglés';
  st.innerHTML=(hasPic(w)?'<div class="bigemoji" style="font-size:64px">'+PIC(w)+'</div>':'')+'<div class="qword es">'+esc(w.es)+'</div><button class="spk sm lq-hint" id="lqH">🔊 Pista</button>';
  document.getElementById('lqH').onclick=function(){ try{ say(w.en,0.75); }catch(e){} };
  op.innerHTML='<div class="lq-sp" id="lqSp"></div>'; spellUI(document.getElementById('lqSp'),w,function(ok){ if(answered)return; if(ok)good(w); else wrong(w); });
 } else _rq.apply(this,arguments);
 try{ q=L.qs[L.i]; var qt2=document.getElementById('qt');
  if(q&&q.srs&&qt2)qt2.insertAdjacentHTML('afterbegin','<span class="hb-tag old">🧠 ¿Te acordás? </span>');
  if(q&&q.type==='say'&&window.SR){ var op2=document.getElementById('qopts'), sk=op2&&op2.querySelector('.btn.ghost'), mb=op2&&op2.querySelector('.mic-b');
   if(sk&&mb){ sk.style.visibility='hidden'; var show=function(){ sk.style.visibility=''; };
    mb.addEventListener('click',function(){ setTimeout(show,4500); setTimeout(function(){ var mw=document.getElementById('micL'); if(mw&&/\b(off|retry)\b/.test(mw.className))show(); },900); }); } } }catch(e){} };

/* ---------- 3 · tope de lecciones nuevas por día ---------- */
function cap(){ return S.newCap==null?2:S.newCap; }
function newToday(){ return S.newL&&S.newL.d===td()?S.newL.n:0; }
function newWordsToday(){ var t=td(), h=S.hfirst||{}, n=0; for(var k in h)if(h[k]===t)n++; return n; }
var _fl=window.finishLesson; window.finishLesson=function(){ try{ if(!REPLAY){ var t=td(); if(!S.newL||S.newL.d!==t)S.newL={d:t,n:0}; S.newL.n++; } }catch(e){} return _fl.apply(this,arguments); };
var _on=window.openNode; window.openNode=function(i){ var nd=NODES[i];
 if(nd&&nd.t==='lesson'&&i>=(S.prog||0)&&cap()>0&&newToday()>=cap()){ capCard(); return; } return _on.apply(this,arguments); };
window.paSetNewCap=function(n){ S.newCap=n; sv(); try{ renderParents(); }catch(e){} };

/* ---------- misiones de hoy ---------- */
function mis(){ var t=td(); if(!S.mis||S.mis.d!==t)S.mis={d:t}; return S.mis; }
function storyDone(){ var x=S.dtx; return !!(x&&x.done&&x.d===td())||!!(window.taleDone&&taleDone()); }
function misLog(k){ if(!S.misLog)S.misLog={}; var t=td(), L2=S.misLog[t]||(S.misLog[t]={}); L2[k]=1; var ks=Object.keys(S.misLog).sort(); while(ks.length>40)delete S.misLog[ks.shift()]; }
function misDone(k){ var m=mis(); if(m[k])return false; m[k]=1; misLog(k); S.gems=(S.gems||0)+MIS_G; var all=m.rev&&m.story&&m.chat;
 if(all&&!m.bonus){ m.bonus=1; try{ if(window.albGift)albGift('quiet'); }catch(e){} setTimeout(function(){ try{ toast('🎁 ¡Hiciste las 3 misiones! Sobre de figuritas de regalo'); burst(120); }catch(e){} },1800); }
 sv(); try{ toast('✅ ¡Misión cumplida! +'+MIS_G+' 💎'); }catch(e){} return true; }
function petName(){ try{ return (friendById(buddyId())||{n:'Zokio'}).n; }catch(e){ return 'Zokio'; } }
function petImg(p){ try{ return buddyImg(p||'happy'); }catch(e){ return 'img/friend_fox.png'; } }
/* dueño 9/12: la pantalla del camino quedaba chica → el Desafío y las 3 misiones van adentro de un solo botón "🎯 Misiones",
   en la misma fila que Mi Isla y la Sala (más bajita). */
function petN(){ return esc(petName()); }
function hoyItems(){ var m=mis(), due=dueList().length, dch=window.dchState?dchState():{done:1};
 return [['📅','Desafío del día','3 palabras nuevas · 💎25',!!dch.done,'openDaily()',0],
  ['🧠','Repaso',due?due+' palabra'+(due>1?'s':'')+' para no olvidar':'¡Estás al día!',m.rev||!due,'lqReview()',1],
  ['📖','Cuento','Leele un cuento a '+petN(),storyDone()||!!m.story,'lqStory()',1],
  ['🗣️','Charla','Charlá en inglés con '+petN(),!!m.chat,'lqChat()',1]]; }
function misHTML(){ return ''; }
window.lqHoy=function(){ try{ sTap(); }catch(e){} var it=hoyItems(), ov=document.createElement('div'); ov.className='lq-ov';
 ov.innerHTML='<div class="lq-card lq-hoyc"><h2>🎯 Misiones de hoy</h2><p class="lq-sub">💎'+MIS_G+' cada misión · las 3 misiones = 🎁 sobre de figuritas</p>'
  +it.map(function(x,k){ return '<button class="lq-hi'+(x[3]?' ok':'')+'" data-k="'+k+'"><b>'+x[0]+'</b><span><strong>'+x[1]+'</strong><small>'+(x[3]?'✓ ¡Hecho!':x[2])+'</small></span><em>'+(x[3]?'✅':'▶')+'</em></button>'; }).join('')
  +'<button class="btn ghost" id="lqHx">Volver</button></div>';
 document.body.appendChild(ov); ov.querySelector('#lqHx').onclick=function(){ ov.remove(); };
 [].forEach.call(ov.querySelectorAll('.lq-hi'),function(b){ b.onclick=function(){ var x=it[+b.dataset.k]; ov.remove(); try{ (new Function(x[4]))(); }catch(e){} }; }); };
function misRender(){ try{ var r2=document.querySelector('#s-path .pt-row2'); if(r2)r2.style.display='none'; var old=document.getElementById('lqMis'); if(old)old.remove();
 var row=document.querySelector('#s-path .hm-entries'); if(!row)return; row.classList.add('lq-row3');
 if(storyDone()&&!mis().story)misDone('story');
 var b=document.getElementById('lqHoy'); if(!b){ b=document.createElement('button'); b.id='lqHoy'; b.className='ar-entry pt-sq lq-hoy'; b.onclick=function(){ lqHoy(); }; row.insertBefore(b,row.firstChild); }
 var it=hoyItems(), left=it.filter(function(x){ return !x[3]; }).length;
 b.innerHTML='<em class="pt-ic">🎯</em><b>Misiones</b>'+(left?'<span class="lq-bd">'+left+'</span>':'<span class="lq-bd ok">✓</span>'); }catch(e){} }
var _rp=window.renderPath; window.renderPath=function(){ var r=_rp.apply(this,arguments); misRender(); return r; };
var _dd=window.dtxDone; if(_dd)window.dtxDone=function(){ var r=_dd.apply(this,arguments); try{ if(storyDone())misDone('story'); misRender(); }catch(e){} return r; };
window.lqMis=function(k){ try{ misDone(k); misRender(); }catch(e){} };
window.lqStory=function(){ if(window.taleMenu){ taleMenu(); return; } if(!window.dtxOpen){ toast('📖 El cuento no está disponible'); return; } if(storyDone()){ toast('📖 ¡Ya leíste el cuento de hoy! Mañana hay otro'); return; } dtxOpen(); };

function capCard(){ try{ sTap(); }catch(e){} var m=mis(), nw=newWordsToday(), ov=document.createElement('div'); ov.className='lq-ov';
 var b=function(ok,ic,t,fn){ return ok?'':'<button class="btn teal" onclick="this.closest(\'.lq-ov\').remove();'+fn+'">'+ic+' '+t+'</button>'; };
 var due=dueList().length;
 ov.innerHTML='<div class="lq-card"><img src="'+petImg('happy')+'" alt=""><h2>¡Hoy aprendiste un montón! 🧠</h2>'
  +'<p>Ya hiciste <b>'+newToday()+' lecciones nuevas</b>'+(nw?' (<b>'+nw+' palabras</b>)':'')+'. Tu cerebro las guarda mejor si descansan hasta mañana. <b>¡Mañana seguís el camino!</b></p>'
  +'<p class="lq-sub">Mientras tanto, para que no se te olviden:</p>'
  +b(m.rev||!due,'🧠','Repaso de hoy','lqReview()')+b(storyDone()||m.story,'📖','Cuento del día','lqStory()')+b(m.chat,'🗣️','Charlar con '+esc(petName()),'lqChat()')
  +'<button class="btn ghost" onclick="this.closest(\'.lq-ov\').remove()">Volver</button></div>';
 document.body.appendChild(ov); try{ sayBoth('Great job today!','¡Muy bien hoy!'); }catch(e){} }

/* ---------- 🧠 Repaso de hoy (las palabras que tocan según el repaso espaciado) ---------- */
function opts3(f){ var U=UNITS[f.ui], seen={}; seen[f.w.en]=1; var o=[f.w];
 shuf(U.w).concat(shuf(UNITS[(f.ui+1)%UNITS.length].w)).forEach(function(x){ if(o.length<4&&!seen[x.en]&&x.es&&(!f.isP||true)&&(hasPic(x)||!hasPic(f.w))){ seen[x.en]=1; o.push(x); } }); return shuf(o); }
window.lqReview=function(){ seed(); var list=dueList().slice(0,10);
 if(!list.length){ if(!mis().rev)misDone('rev'); misRender(); toast('🧠 ¡No tenés palabras para repasar hoy! Estás al día'); return; }
 var host=gSetup('🧠 Repaso de hoy'); GAME.quiet=false; var Q=list.map(function(en,i){ var f=info(en), t;
   if(f.isP)t=f.w.en.split(' ').length<=7&&f.w.en.split(' ').length>=2?'build':'toEn'; else t=[spellable(f.w)?'spell':'toEn',hasPic(f.w)?'listen':'toEn',window.SR&&hasPic(f.w)?'say':(spellable(f.w)?'spell':'toEn')][i%3];
   return {f:f,t:t}; }), qi=0, okN=0, miss={}, total=Q.length;
 function fin(){ var first=misDone('rev'); sWin(); burst(140); try{ mgGuide('cheer','Great memory!','¡Qué buena memoria!',4000); }catch(e){}
  host.innerHTML='<div class="dc-done"><div class="dc-big">🧠</div><h2>¡Repaso de hoy listo!</h2><p>Te acordaste de <b>'+okN+' de '+list.length+'</b> palabras.</p>'
   +'<p>Palabras firmes (que ya no se te olvidan): <b>'+firmN()+'</b> 💪</p><div class="dc-ws rv-ws">'+list.map(function(en){ var f=info(en); return '<button onclick="say(\''+q1(en)+'\')"><b>'+(f.isP?'💬':PIC(f.w))+'</b><span>'+esc(en)+'</span><small>'+(miss[en]?'🔁 vuelve mañana':'✅ ¡bien!')+'</small></button>'; }).join('')+'</div>'
   +(first?'<div class="rewpill rv-prize">✅ ¡Misión cumplida! <b>💎 '+MIS_G+'</b></div>':'')+'<button class="btn teal" onclick="exitGame()">¡Genial! →</button></div>'; }
 function next(){ if(!GAME.on)return; try{ speechSynthesis.cancel(); }catch(e){} /* dueño 12/12: que la voz de la palabra anterior no suene sobre el dibujo nuevo */ if(qi>=Q.length)return fin(); var q=Q[qi], f=q.f, w=f.w, done=false; gScore(Math.min(qi+1,total)+'/'+total);
  function res(ok){ if(done)return; done=true; if(!miss[w.en]&&!q.again)markWord(w,ok); if(ok){ if(!miss[w.en])okN++; burst(12); } else { miss[w.en]=1; if(!q.again){ Q.push({f:f,t:q.t==='spell'?'toEn':q.t==='listen'?'toEn':'listen',again:1}); total++; } }
   var fb=document.getElementById('lqF'); if(fb)fb.innerHTML=(ok?'✅ ':'💡 ')+'<b>'+esc(w.en)+'</b> = '+esc(w.es); try{ say(w.en); }catch(e){} qi++; GAME.timer=setTimeout(next,ok?2100:2800); }
  var head='', body='<div class="lq-rb" id="lqB"></div>';
  if(q.t==='spell')head='<div class="dc-step">✍️ Escribila en inglés</div>'+(hasPic(w)?'<div class="rv-big">'+PIC(w)+'</div>':'')+'<div class="dc-word rv-es">'+esc(w.es)+'</div><button class="ls-spk sm" id="lqS" aria-label="Escuchar">🔊</button>'; /* dueño 12/12: parlante para escuchar la palabra */
  else if(q.t==='listen')head='<div class="dc-step">👂 Escuchá y tocá el dibujo</div><button class="ls-spk" id="lqS">🔊</button>';
  else if(q.t==='say')head='<div class="dc-step">🎤 ¿Cómo se dice? Decilo en voz alta</div><div class="rv-big">'+PIC(w)+'</div><div class="dc-word rv-es">'+esc(w.es)+'</div>';
  else if(q.t==='build')head='<div class="dc-step">🧩 Armá la frase en inglés</div><div class="dc-word rv-es">'+esc(w.es)+'</div>';
  else head='<div class="dc-step">🔤 ¿Cómo se dice en inglés?</div>'+(hasPic(w)?'<div class="rv-big">'+PIC(w)+'</div>':'')+'<div class="dc-word rv-es">'+esc(w.es)+'</div>';
  host.innerHTML='<div class="dc rv lq-rv">'+(q.again?'<div class="lq-again">🔁 Otra vez</div>':'')+head+body+'<div class="rv-fb" id="lqF"></div></div>';
  var B=document.getElementById('lqB'), sp=document.getElementById('lqS'); if(sp)sp.onclick=function(){ say(w.en,0.7); };
  if(q.t==='spell')spellUI(B,w,function(ok){ res(ok); });
  else if(q.t==='listen'){ B.className='ls-grid'; setTimeout(function(){ say(w.en,0.85); },300); opts3(f).forEach(function(o){ var b=document.createElement('button'); b.className='ls-card'; b.innerHTML=hasPic(o)?PIC(o):esc(o.en); b.onclick=function(){ if(done)return; if(o===w){ b.classList.add('ok'); sGood(); res(true); } else { b.classList.add('no'); sBad(); res(false); } }; B.appendChild(b); }); }
  else if(q.t==='say'){ B.innerHTML=micWidgetHTML('micR')+'<button class="btn ghost lq-sk" id="lqK" style="visibility:hidden">No me sale 🤔</button>';
   B.querySelector('.mic-b').onclick=function(){ if(done)return; micListen('micR',w.en,function(){ sGood(); res(true); },function(){ document.getElementById('lqK').style.visibility=''; }); setTimeout(function(){ var k=document.getElementById('lqK'); if(k)k.style.visibility=''; },5000); };
   document.getElementById('lqK').onclick=function(){ micStop(); res(false); }; }
  else if(q.t==='build'){ var ws=shuf(w.en.split(' ')), got=[]; B.innerHTML='<div class="tray lq-tray" id="lqT"></div><div class="bank" id="lqBk"></div><button class="btn teal" id="lqC">Revisar ✓</button>';
   var T=document.getElementById('lqT'), K=document.getElementById('lqBk');
   ws.forEach(function(x){ var c=document.createElement('div'); c.className='chip'; c.textContent=x; c.onclick=function(){ if(c.dataset.u)return; c.dataset.u=1; c.style.opacity='.3'; var s=document.createElement('span'); s.className='chip'; s.textContent=x; s.onclick=function(){ s.remove(); c.dataset.u=''; c.style.opacity='1'; }; T.appendChild(s); sTap(); }; K.appendChild(c); });
   document.getElementById('lqC').onclick=function(){ var g=[].map.call(T.children,function(x){return x.textContent;}).join(' '); if(g.toLowerCase()===w.en.toLowerCase()){ sGood(); res(true); } else { sBad(); res(false); } }; }
  else { B.className='rv-opts'; opts3(f).forEach(function(o){ var b=document.createElement('button'); b.className='rv-opt'; b.textContent=o.en; b.onclick=function(){ if(done)return; if(o===w){ b.classList.add('ok'); sGood(); res(true); } else { b.classList.add('no'); sBad(); res(false); } }; B.appendChild(b); }); } }
 host.innerHTML='<div class="dc rv"><div class="dc-step">🧠 Estas palabras ya las aprendiste. ¡Vamos a ver si te acordás!</div><p class="rv-tip">Repasarlas justo cuando se están por olvidar hace que se queden para siempre.</p><button class="btn teal" id="lqGo">¡Empezar! →</button></div>';
 document.getElementById('lqGo').onclick=function(){ sTap(); next(); }; try{ sayBoth('Do you remember?','¿Te acordás?'); }catch(e){} };

/* ---------- 🗣️ Charla con tu mascota: habla de las palabras nuevas de hoy ---------- */
function chatWords(){ var t=td(), y=addD(-1), h=S.hfirst||{}, a=[], b=[];
 Object.keys(h).forEach(function(k){ var f=info(k); if(!f||!f.w.es)return; if(h[k]===t)a.push(k); else if(h[k]===y)b.push(k); });
 var out=shuf(a).concat(shuf(b)); if(out.length<4)out=out.concat(dueList().filter(function(k){ return out.indexOf(k)<0; }));
 if(out.length<4)out=out.concat(shuf(Object.keys(S.learnD||{})).filter(function(k){ return info(k)&&out.indexOf(k)<0; }));
 if(out.length<4)out=out.concat(shuf(UNITS[0].w.map(function(w){return w.en;})).filter(function(k){ return out.indexOf(k)<0; }));
 return out.slice(0,4).map(info); }
var ASK=[['Look what I found! What is it?','¡Mirá lo que encontré! ¿Qué es?'],['I have a question. What is this in English?','Tengo una pregunta. ¿Cómo se dice esto en inglés?'],['Can you help me? What is this?','¿Me ayudás? ¿Qué es esto?'],['Hmm… I forgot! What is this?','Mmm… ¡me olvidé! ¿Qué es esto?']];
var ASKP=[['How do you say this in English?','¿Cómo se dice esto en inglés?'],['Can you say it in English?','¿Lo podés decir en inglés?']];
var YES=[['Yes! You remember!','¡Sí! ¡Te acordás!'],['Wow, well done!','¡Guau, muy bien!'],['That\'s right!','¡Correcto!'],['Great job! I love talking with you!','¡Muy bien! ¡Me encanta charlar con vos!']];
window.lqChat=function(){ var ws=chatWords(), host=gSetup('🗣️ Charla con '+petName()); GAME.quiet=false; var i=0, okN=0, nm=petName();
 function bub(en,es){ return '<div class="lq-pet"><img src="'+petImg(i===0?'happy':'idle')+'" alt=""><div class="lq-bub"><b>'+esc(en)+' <button class="lq-spk" onclick="say(\''+q1(en)+'\',0.85)">🔊</button></b><small>'+esc(es)+'</small></div></div>'; }
 function end(){ var first=misDone('chat'); sWin(); burst(140);
  host.innerHTML='<div class="dc lq-ch">'+bub('Thank you! I love talking with you. See you tomorrow!','¡Gracias! Me encanta charlar con vos. ¡Hasta mañana!')
   +'<div class="dc-ws rv-ws">'+ws.map(function(f){ return '<button onclick="say(\''+q1(f.w.en)+'\')"><b>'+(f.isP?'💬':PIC(f.w))+'</b><span>'+esc(f.w.en)+'</span><small>'+esc(f.w.es)+'</small></button>'; }).join('')+'</div>'
   +(first?'<div class="rewpill rv-prize">✅ ¡Misión cumplida! <b>💎 '+MIS_G+'</b></div>':'')+'<button class="btn teal" onclick="exitGame()">¡Chau, '+esc(nm)+'! 👋</button></div>';
  try{ say('Thank you! I love talking with you. See you tomorrow!',0.9); }catch(e){} }
 function turn(){ if(!GAME.on)return; if(i>=ws.length)return end(); var f=ws[i], w=f.w, a=f.isP?ASKP[i%ASKP.length]:ASK[i%ASK.length], done=false, tries=0; gScore((i+1)+'/'+ws.length);
  var showPic=!f.isP&&hasPic(w);
  host.innerHTML='<div class="dc lq-ch">'+bub(a[0],a[1])+(showPic?'<div class="rv-big">'+PIC(w)+'</div>':'<div class="dc-word rv-es">'+esc(w.es)+'</div>')
   +'<div class="lq-ans" id="lqA"></div><div class="rv-fb" id="lqF"></div></div>';
  try{ say(a[0],0.9); }catch(e){}
  var A=document.getElementById('lqA');
  function reply(ok){ if(done)return; done=true; micStop(); markWord(w,ok&&!tries); if(ok)okN++; var y=YES[i%YES.length];
   var sEn=ok?'“'+w.en+'”! '+y[0]:'It is “'+w.en+'”.', sEs=ok?'“'+w.en+'” = '+w.es+'. '+y[1]:'Es “'+w.en+'” ('+w.es+').';
   A.innerHTML=''; document.getElementById('lqF').innerHTML=bub(sEn,sEs); try{ say(ok?w.en+'! '+y[0]:'It is '+w.en+'.',0.9); }catch(e){} if(ok){ sGood(); burst(16); } i++; GAME.timer=setTimeout(turn,ok?2600:3200); }
  function choices(){ A.innerHTML='<div class="rv-opts" id="lqO"></div>'; var O=document.getElementById('lqO');
   opts3(f).forEach(function(o){ var b=document.createElement('button'); b.className='rv-opt'; b.textContent=o.en; b.onclick=function(){ if(done)return; if(o===w){ b.classList.add('ok'); reply(true); } else { tries++; b.classList.add('no'); b.disabled=true; sBad(); try{ say(o.en); }catch(e){} if(tries>=2)setTimeout(function(){ reply(false); },500); } }; O.appendChild(b); }); }
  if(window.SR){ A.innerHTML=micWidgetHTML('micC')+'<button class="btn ghost" id="lqE">👆 Prefiero elegir</button>';
   A.querySelector('.mic-b').onclick=function(){ if(done)return; micListen('micC',w.en,function(){ reply(true); },function(){ tries++; }); };
   document.getElementById('lqE').onclick=function(){ micStop(); sTap(); choices(); }; }
  else choices(); }
 host.innerHTML='<div class="dc lq-ch">'+bub('Hi! Let\'s talk about the new words you learned!','¡Hola! ¡Charlemos de las palabras nuevas que aprendiste!')+'<p class="rv-tip">Contestale en inglés: tocá 🎤 y hablá, o elegí la respuesta.</p><button class="btn teal" id="lqGo">¡Dale! →</button></div>';
 try{ say('Hi! Let\'s talk about the new words you learned!',0.9); }catch(e){}
 document.getElementById('lqGo').onclick=function(){ sTap(); turn(); }; };

/* ---------- 4 · minutos de estudio y de juego (para el panel de padres) ---------- */
setInterval(function(){ try{ if(document.visibilityState!=='visible'||!S.name)return; if(window.LAST_ACT&&Date.now()-LAST_ACT>90000)return;
 var on=document.querySelector('.screen.on'); if(!on)return; var k=0, id=on.id;
 if(document.querySelector('.isl-ov'))k=2; else if(document.querySelector('.dtx-ov,#tlOv'))k=1;
 else if(id==='s-lesson'||id==='s-story'||id==='s-voice'||id==='s-dance')k=1; else if(id==='s-game')k=on.classList.contains('arc')?2:1;
 else if(id==='s-arcade'||id==='s-home'||id==='s-shop')k=2; if(!k)return;
 if(!S.tml)S.tml={}; var t=td(), x=S.tml[t]||(S.tml[t]=[0,0]); x[k-1]+=10; var ks=Object.keys(S.tml).sort(); while(ks.length>60)delete S.tml[ks.shift()]; }catch(e){} },10000);

function paCard(){ var s=srs(), h=S.hist||{}, hf=S.hfirst||{}, wk=[], DN=['D','L','M','M','J','V','S'];
 for(var i=6;i>=0;i--){ var d=new Date(); d.setDate(d.getDate()-i); wk.push({k:dkey(d),l:DN[d.getDay()]}); }
 var k0=wk[0].k, newW=0, firm=[], weak=[]; for(var k in hf)if(hf[k]>=k0)newW++;
 Object.keys(s).forEach(function(k){ if(s[k][0]>=FIRM)firm.push(k); });
 Object.keys(h).forEach(function(k){ if(isHard(k))weak.push(k); }); weak.sort(function(a,b){ return (h[b][1]-h[b][0]*.5)-(h[a][1]-h[a][0]*.5); });
 var tm=S.tml||{}, st=0, pl=0, mx=1; wk.forEach(function(x){ var v=tm[x.k]||[0,0]; x.s=Math.round(v[0]/60); x.p=Math.round(v[1]/60); st+=x.s; pl+=x.p; mx=Math.max(mx,x.s+x.p); });
 var ML=S.misLog||{}, mc={rev:0,story:0,chat:0}; wk.forEach(function(x){ var m=ML[x.k]; if(m)for(var j in mc)if(m[j])mc[j]++; });
 var due=dueList().length, pc=st+pl?Math.round(st/(st+pl)*100):0;
 return '<div class="pa-card lq-pa"><div class="pa-h">🧠 Cómo aprende <small>últimos 7 días</small></div>'
  +'<div class="pa-tots"><div><b>'+firm.length+'</b><span>palabras firmes (las recordó después de 7+ días)</span></div><div><b>'+newW+'</b><span>palabras nuevas esta semana</span></div><div><b>'+due+'</b><span>para repasar hoy</span></div><div><b>'+weak.length+'</b><span>palabras flojas</span></div></div>'
  +'<div class="pa-h" style="margin-top:14px">Estudio vs. juego <small>'+(st+pl?pc+'% estudio':'se mide desde el 9/12')+'</small></div>'
  +'<div class="lq-bars">'+wk.map(function(x){ return '<div><span style="height:'+Math.round((x.s+x.p)/mx*100)+'%"><i style="flex:'+x.p+'" class="p"></i><i style="flex:'+x.s+'" class="s"></i></span><em>'+x.l+'</em><small>'+(x.s+x.p?x.s+'/'+x.p:'')+'</small></div>'; }).join('')+'</div>'
  +'<div class="pa-legend"><span><i style="background:#5FA88B"></i>estudio (lecciones, juegos del camino, cuentos, charla): '+st+' min</span><span><i style="background:#E8B04B"></i>juego (Sala, Isla, Casa, tienda): '+pl+' min</span></div>'
  +'<div class="pa-h" style="margin-top:14px">Misiones de la semana</div><div class="pa-row"><span>🧠 Repaso espaciado</span><b>'+mc.rev+'/7 días</b></div><div class="pa-row"><span>📖 Cuento del día</span><b>'+mc.story+'/7 días</b></div><div class="pa-row"><span>🗣️ Charla con su mascota</span><b>'+mc.chat+'/7 días</b></div>'
  +(weak.length?'<div class="pa-h" style="margin-top:14px">Palabras flojas <small>tocá para escuchar</small></div><div class="pa-tags">'+weak.slice(0,12).map(function(k){ return '<span onclick="say(\''+q1(k)+'\')">'+esc(k)+'</span>'; }).join('')+'</div>':'')
  +(firm.length?'<div class="pa-h" style="margin-top:14px">Palabras firmes <small>algunas</small></div><div class="pa-tags">'+shuf(firm).slice(0,12).map(function(k){ return '<span>'+esc(k)+'</span>'; }).join('')+'</div>':'')
  +'<div class="pa-note" style="margin-top:10px">Cada palabra vuelve a los 1, 3, 7, 21 y 60 días. Si la recuerda, sube; si no, vuelve antes. Las lecciones nuevas tienen un tope por día (abajo, en Ajustes).</div></div>'; }
var _rpa=window.renderParents; if(_rpa)window.renderParents=function(){ var r=_rpa.apply(this,arguments);
 try{ var rep=document.getElementById('paRep'); if(rep&&!document.querySelector('.lq-pa'))rep.insertAdjacentHTML('afterend',paCard());
  var sets=document.querySelectorAll('.pa2 .pa-set'); if(sets.length&&!document.getElementById('lqCap')){ var d=document.createElement('div'); d.id='lqCap';
   d.innerHTML=paSeg('🆕 Lecciones nuevas por día',[[2,'2 (recomendado)'],[3,'3'],[4,'4'],[0,'Sin tope']],cap(),'paSetNewCap'); sets[0].parentNode.insertBefore(d,sets[0].nextSibling); } }catch(e){} return r; };

/* ---------- estilos ---------- */
var css='.lq-mis{margin:0 14px 10px;}.lq-mt{font-family:"EQ Baloo",sans-serif;font-weight:800;font-size:15px;color:#24345C;margin:0 4px 4px;display:flex;align-items:baseline;gap:6px;}.lq-mt small{font-family:"EQ Nunito",sans-serif;font-size:12px;color:#5A6A8C;font-weight:800;}'
 +'.lq-mr{display:flex;gap:8px;}.lq-m{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:1px;padding:7px 4px 6px;border-radius:18px;border:3px solid rgba(255,255,255,.8);background:linear-gradient(180deg,#8C7BD6,#6F5CC8);color:#fff;font-family:"EQ Baloo",sans-serif;cursor:pointer;box-shadow:0 3px 8px rgba(40,90,150,.2);}'
 +'.lq-m i{font-style:normal;font-size:24px;line-height:1.1;}.lq-m b{font-size:16px;line-height:1;}.lq-m small{font-family:"EQ Nunito",sans-serif;font-weight:900;font-size:11.5px;opacity:.95;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;}'
 +'#lqMs{background:linear-gradient(180deg,#F2A65A,#E08A3C);}#lqMc{background:linear-gradient(180deg,#4DB6AC,#2E9C8F);}.lq-m.ok{filter:saturate(.45) brightness(1.05);}'
 +'.lq-slots{display:flex;justify-content:center;gap:5px;flex-wrap:wrap;margin:6px 0 12px;}.lq-slots b{width:34px;height:42px;border-radius:10px;border:3px dashed #B9AEE8;background:#fff;display:flex;align-items:center;justify-content:center;font-family:"EQ Baloo",sans-serif;font-size:24px;color:#3D2A8C;}'
 +'.lq-slots b.on{border-style:solid;border-color:#8C7BD6;}.lq-slots b.fx{border-style:solid;border-color:#E8B04B;background:#FFF5D6;}.lq-slots b.ok{border:3px solid #5CCB7E;background:#E3F8E8;}.lq-slots b.sol{border:3px solid #E07A6A;background:#FFF0EC;}'
 +'.lq-tiles{display:flex;justify-content:center;gap:7px;flex-wrap:wrap;}.lq-tiles button{width:44px;height:48px;border-radius:12px;border:0;background:#fff;box-shadow:0 4px 0 #C9BFF0;font-family:"EQ Baloo",sans-serif;font-size:24px;color:#3D2A8C;cursor:pointer;}'
 +'.lq-tiles button:disabled{opacity:.25;box-shadow:none;}.lq-sp{grid-column:1 / span 2;}.lq-shk{animation:lqShk .4s;}@keyframes lqShk{20%,60%{transform:translateX(-6px);}40%,80%{transform:translateX(6px);}}'
 +'.lq-hint{font-size:15px!important;width:auto!important;padding:4px 12px!important;border-radius:16px!important;margin-top:6px;}.lq-rb{margin-top:10px;}.lq-again{font-weight:900;color:#E08A3C;margin-bottom:4px;}'
 +'.lq-tray{min-height:48px;}.lq-rv .bank{margin:8px 0;}.lq-sk{margin-top:8px!important;}'
 +'.lq-pet{display:flex;align-items:flex-end;gap:8px;margin:4px 0 10px;text-align:left;}.lq-pet>img{width:96px;height:96px;object-fit:contain;flex:none;}'
 +'.lq-bub{position:relative;background:#fff;border-radius:18px;padding:10px 12px;box-shadow:0 3px 10px rgba(0,0,0,.12);flex:1;}.lq-bub:before{content:"";position:absolute;left:-9px;bottom:16px;border:9px solid transparent;border-right-color:#fff;border-left:0;}'
 +'.lq-bub b{display:block;font-family:"EQ Baloo",sans-serif;font-size:19px;color:#2E2A5A;line-height:1.2;}.lq-bub small{display:block;font-size:13px;color:#7A7A9A;margin-top:3px;}.lq-spk{border:0;background:#EFEAFF;border-radius:10px;font-size:14px;padding:1px 6px;cursor:pointer;vertical-align:middle;}'
 +'.lq-ans{margin-top:10px;display:flex;flex-direction:column;align-items:center;gap:8px;}.lq-ch .rv-fb .lq-pet>img{width:64px;height:64px;}'
 +'.lq-ov{position:fixed;inset:0;z-index:9000;background:rgba(30,20,60,.55);display:flex;align-items:center;justify-content:center;padding:16px;}'
 +'.lq-card{background:#fff;border-radius:24px;max-width:420px;width:100%;padding:18px;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.3);max-height:92vh;overflow-y:auto;}.lq-card>img{width:110px;height:110px;object-fit:contain;}.lq-card img.eqi{width:1.3em;height:1.3em;vertical-align:-.25em;}'
 +'.lq-card h2{margin:4px 0;color:#5B3FC4;font-size:23px;}.lq-card p{font-size:16px;color:#333;margin:6px 0;}.lq-card .lq-sub{color:#777;font-size:14px;}.lq-card .btn{display:block;width:100%;margin:8px 0 0;}'
 +'.lq-bars{display:flex;gap:6px;align-items:flex-end;height:120px;margin-top:6px;}.lq-bars>div{flex:1;display:flex;flex-direction:column;align-items:center;height:100%;justify-content:flex-end;}'
 +'.lq-bars span{width:70%;display:flex;flex-direction:column;border-radius:6px 6px 0 0;overflow:hidden;min-height:2px;}.lq-bars i.s{background:#5FA88B;}.lq-bars i.p{background:#E8B04B;}.lq-bars em{font-style:normal;font-size:12px;font-weight:800;color:#666;}.lq-bars small{font-size:10px;color:#999;}'
+'#s-path.pt .hm-entries.lq-row3{gap:8px;margin:0 12px 8px;}#s-path.pt .lq-row3 .pt-sq{flex:1 1 0;min-width:0;margin:0;min-height:0;height:96px;padding:4px 4px 6px!important;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;font-size:16px;gap:0;position:relative;}'
 +'#s-path.pt .lq-row3 .pt-ic{position:static;transform:none;width:50px;height:50px;font-size:38px;flex:none;}#s-path.pt .lq-row3 .pt-sq b{flex:none;font-size:16px;line-height:1;white-space:nowrap;}#s-path.pt .lq-row3 .pt-sq span{position:absolute;top:4px;right:6px;font-size:12px;padding:1px 6px;}'
 +'#s-path.pt .lq-row3 .pt-sq b{white-space:normal;font-size:14.5px;line-height:1;min-height:2em;display:flex;align-items:center;justify-content:center;text-align:center;width:100%;padding:0;margin:0;}#s-path.pt .lq-row3 #hArc{justify-content:center;}#s-path.pt .lq-row3 #hArc .pt-ic{width:42px;height:42px;}#s-path.pt .lq-row3 #hArc b{min-height:0;font-size:14px;}#s-path.pt .lq-row3 #hArc span{position:static;margin:3px 0 0;max-width:none;background:#3B2A86;color:#fff;border-radius:12px;padding:2px 10px!important;font-size:15px!important;font-weight:900;line-height:1.1;box-shadow:0 2px 0 rgba(0,0,0,.2);}'
 +'#lqHoy{background:linear-gradient(180deg,#F2A65A,#E08A3C);color:#fff;}#s-path.pt .lq-row3 .lq-bd{background:#E5484D;color:#fff;border-radius:12px;min-width:22px;height:22px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px!important;padding:0 5px!important;}#s-path.pt .lq-row3 .lq-bd.ok{background:#5CCB7E;}'
 +'.lq-hi{display:flex;align-items:center;gap:10px;width:100%;text-align:left;margin:8px 0 0;padding:10px 12px;border-radius:18px;border:2px solid #E3DCFA;background:#F7F4FF;cursor:pointer;}.lq-hi b{font-size:30px;}.lq-hi span{flex:1;}.lq-hi strong{display:block;font-size:17px;color:#3D2A8C;}.lq-hi small{font-size:13px;color:#777;}.lq-hi em{font-style:normal;font-size:18px;color:#8C7BD6;}.lq-hi.ok{opacity:.6;}'
 +'.pa-tags span{cursor:default;}';
var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
try{ seed(); }catch(e){} setTimeout(misRender,0);
})();
