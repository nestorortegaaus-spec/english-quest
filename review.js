/* 🔁 REPASO INTELIGENTE: practica solo las palabras que más le cuestan (S.hist = [bien, mal] por palabra).
   Botón en el camino (debajo del Desafío del día) que aparece cuando hay al menos 3 palabras difíciles.
   Cada palabra se pregunta de 2 formas distintas; si se equivoca, la palabra vuelve más adelante.
   Una palabra deja de ser "difícil" cuando ya la acertó bastante más veces de las que la erró. */
(function(){
function findW(en){ for(var i=0;i<UNITS.length;i++){ var U=UNITS[i], w=U.w.find(function(x){return x.en===en;}); if(w)return {en:w.en,es:w.es,e:w.e,np:w.np,ui:i,isP:!!U.isP}; } return null; }
function isHard(x){ return x&&x[1]>0&&x[0]<x[1]+2; }
function hardList(){ var h=S.hist||{}, out=[];
 Object.keys(h).forEach(function(k){ var x=h[k]; if(!isHard(x))return; var w=findW(k); if(!w||!w.es)return; w.score=x[1]*1.2-x[0]*0.5; out.push(w); });
 out.sort(function(a,b){return b.score-a.score;}); return out; }
window.hardCount=function(){ try{ return hardList().length; }catch(e){ return 0; } };
function hdr(){ try{ var b=document.getElementById('hRev'); if(!b)return; var n=hardCount(); b.style.display=n>=3?'':'none';
  var done=S.rev&&S.rev.day===dkey(); b.querySelector('span').textContent=n+' palabra'+(n>1?'s':'')+(done?' · ✓ hoy · 💎10':' · 💎50'); }catch(e){} }
window.reviewHdr=hdr; setTimeout(hdr,0); /* el camino se dibuja antes de que cargue este archivo */

function pool(w){ /* distractores: primero del mismo tema, después de cualquiera; con emoji distinto */
 var same=UNITS[w.ui]?UNITS[w.ui].w:[], all=[]; UNITS.forEach(function(U,i){ if(!!U.isP===w.isP&&i!==w.ui)U.w.forEach(function(x){all.push(x);}); });
 var seenE={}, seenEn={}; seenE[w.e]=1; seenEn[w.en]=1; var out=[];
 shuffle(same).concat(shuffle(all)).forEach(function(x){ if(out.length>=3||seenE[x.e]||seenEn[x.en]||!x.es)return; seenE[x.e]=1; seenEn[x.en]=1; out.push({en:x.en,es:x.es,e:x.e}); });
 return out; }

window.openReview=function(u,node){
 var list=hardList().slice(0,6), host=gSetup('🔁 Repaso inteligente'); GAME.quiet=false;
 /* como parada del camino: si hay pocas difíciles, completa con palabras del mundo */
 if(node&&list.length<6&&u){ var seen={}; list.forEach(function(w){seen[w.en]=1;}); shuffle(wordsOf(u)).forEach(function(w){ if(list.length>=6||seen[w.en]||!w.es||!w.e)return; seen[w.en]=1; var f=findW(w.en); if(f)list.push(f); }); }
 if(list.length<3&&node){ finishGameNode('🔁 ¡Repaso listo!','¡Ya sabés muy bien estas palabras!'); return; } /* dueño 2/12: la parada del camino nunca se traba */
 if(list.length<3){ host.innerHTML='<div class="dc-done"><div class="dc-big">💚</div><h2>¡No tenés palabras difíciles!</h2><p>Cuando alguna te cueste, aparece acá para repasarla.</p><button class="btn ghost" onclick="exitGame()">Volver</button></div>'; return; }
 var before=hardCount(), firstOk={}, miss={};
 /* tipos de pregunta: escuchar→dibujo, dibujo→palabra, inglés→castellano, castellano→inglés (frases sin dibujo: solo texto) */
 var Q=[]; list.forEach(function(w){ var types=w.isP||!w.e||w.np?['meaning','toEn','listenTxt']:['listen','read','meaning','toEn']; shuffle(types).slice(0,2).forEach(function(t){ Q.push({w:w,t:t}); }); });
 var A=Q.filter(function(_,i){return i%2===0;}), B=Q.filter(function(_,i){return i%2===1;}); Q=shuffle(A).concat(shuffle(B)); /* primero una vuelta por todas, después la segunda */
 var qi=0, total=Q.length;
 function intro(){ host.innerHTML='<div class="dc rv"><div class="dc-step">🔁 '+(hardCount()>=3?'Estas palabras te costaron. ¡Vamos a repasarlas!':'¡Vamos a repasar estas palabras!')+'</div><div class="dc-ws rv-ws">'
   +list.map(function(w,i){return '<button data-i="'+i+'"><b>'+(w.e||'💬')+'</b><span>'+w.en+'</span><small>'+w.es+'</small></button>';}).join('')
   +'</div><p class="rv-tip">Tocá cada una para escucharla 👂</p><button class="btn teal" id="rvGo">¡Empezar! →</button></div>';
  host.querySelectorAll('.rv-ws button').forEach(function(b){ b.onclick=function(){ var w=list[+b.dataset.i]; say(w.en); b.classList.add('heard'); }; });
  document.getElementById('rvGo').onclick=function(){ sTap(); next(); };
  sayBoth('Let\'s practice!','¡Vamos a repasar!'); }
 function next(){ if(!GAME.on)return; sayCut(); if(qi>=Q.length)return finish(); var q=Q[qi], w=q.w, opts=shuffle([w].concat(pool(w))), done=false, tries=0;
  gScore((Math.min(qi+1,total))+'/'+total);
  var ask='', grid='', txt=false;
  if(q.t==='listen'){ ask='<div class="dc-step">👂 Escuchá y tocá el dibujo</div><button class="ls-spk" id="rvS">🔊</button>'; }
  else if(q.t==='read'){ ask='<div class="dc-step">🖼️ ¿Cómo se dice en inglés?</div><div class="rv-big">'+(window.wPic?wPic(w):w.e)+'</div>'; txt='en'; }
  else if(q.t==='meaning'){ ask='<div class="dc-step">🤔 ¿Qué significa?</div><div class="dc-word">'+w.en+'</div><button class="ls-spk sm" id="rvS">🔊</button>'; txt='es'; }
  else if(q.t==='toEn'){ ask='<div class="dc-step">🔤 ¿Cómo se dice en inglés…?</div><div class="dc-word rv-es">'+w.es+'</div>'; txt='en'; }
  else { ask='<div class="dc-step">👂 Escuchá y tocá la frase</div><button class="ls-spk" id="rvS">🔊</button>'; txt='en'; }
  host.innerHTML='<div class="dc rv">'+ask+'<div class="'+(txt?'rv-opts':'ls-grid')+'" id="rvO"></div><div class="rv-fb" id="rvF"></div></div>';
  var O=document.getElementById('rvO');
  opts.forEach(function(o){ var b=document.createElement('button'); b.className=txt?'rv-opt':'ls-card'; if(txt)b.textContent=txt==='en'?o.en:o.es; else b.innerHTML=(window.wPic?wPic(o):o.e);
   b.onclick=function(){ if(done||b.disabled)return;
    if(o===w){ done=true; b.classList.add('ok'); sGood(); if(!tries){ markWord(w,true); } burst(tries?6:14);
     document.getElementById('rvF').innerHTML='<b>'+(w.e||'💬')+' '+w.en+'</b> = '+w.es; say(w.en);
     if(tries){ miss[w.en]=1; Q.push({w:w,t:q.t==='listen'?'read':q.t==='read'?'listen':q.t}); total++; } else if(!miss[w.en])firstOk[w.en]=(firstOk[w.en]||0)+1;
     qi++; GAME.timer=setTimeout(next,1700); }
    else { tries++; b.disabled=true; b.classList.add('no'); sBad(); if(tries===1)markWord(w,false); say(o.en); } };
   O.appendChild(b); });
  var sp=document.getElementById('rvS'); if(sp)sp.onclick=function(){ say(w.en,0.7); };
  if(q.t==='listen'||q.t==='listenTxt'||q.t==='meaning')GAME.timer=setTimeout(function(){ say(w.en,0.85); },300); }
 function finish(){ var H=S.hist||{}, td=dkey(); if(!S.revOk)S.revOk={};
  /* 📅 revisión semanal 7/12 (repaso espaciado): una palabra difícil deja de serlo cuando sale perfecta en el repaso en DOS días
     distintos (antes alcanzaba con una vez). El primer día queda anotada (los aciertos normales igual cuentan); si se equivoca, vuelve a empezar. */
  list.forEach(function(w){ var x=H[w.en]; if(!x)return; if(miss[w.en]){ delete S.revOk[w.en]; return; }
   var d0=S.revOk[w.en]; if(d0&&d0!==td){ x[0]=Math.max(x[0],x[1]+2); delete S.revOk[w.en]; } else if(!d0){ S.revOk[w.en]=td; } });
  Object.keys(S.revOk).forEach(function(k){ var x=H[k]; if(!isHard(x))delete S.revOk[k]; });
  /* dueño 2/12: como parada del camino, al terminar se completa YA (antes, si tocaba "¡Genial!" rápido, la parada no se marcaba y le volvía a pedir el repaso) */
  if(node){ var nb=before, na=hardCount(); S.revN=(S.revN||0)+1; if(window.wkInc)wkInc('rev'); save(); sWin(); burst(140); try{mgGuide('cheer','Great practice!','¡Muy buen repaso!',4000);}catch(e){} finishGameNode('🔁 ¡Muy buen repaso!',na<nb?'Palabras difíciles: '+nb+' → '+na+' 💪':'Repasaste '+list.length+' palabras'); return; }
  var after=hardCount(), today=dkey(), first=!(S.rev&&S.rev.day===today), g=first?50:10, st=first?2:0;
  S.gems+=g; S.stars=(S.stars||0)+st; S.rev={day:today,n:((S.rev&&S.rev.day===today)?S.rev.n:0)+1}; S.revN=(S.revN||0)+1; if(window.wkInc)wkInc('rev'); save(); hdr();
  host.innerHTML='<div class="dc-done"><div class="dc-big">🏆</div><h2>¡Repaso terminado!</h2>'
   +'<p>'+(after<before?'Palabras difíciles: <b>'+before+' → '+after+'</b> 💪':'¡Seguí practicando y van a ser fáciles!')+'</p>'
   +'<div class="dc-ws rv-ws">'+list.map(function(w){ var ok=!miss[w.en]; return '<button onclick="say(\''+w.en.replace(/'/g,'')+'\')"><b>'+(w.e||'💬')+'</b><span>'+w.en+'</span><small>'+(ok?'✅ ¡bien!':'🔁 a repasar')+'</small></button>'; }).join('')+'</div>'
   +'<div class="rewpill rv-prize">🎉 ¡Ganaste <b>💎 '+g+'</b>'+(st?' y <b>⭐ '+st+'</b>':'')+'!'+(first?'':'<small>El premio grande (💎 50) es una vez por día</small>')+'</div><button class="btn teal" onclick="exitGame()">¡Genial! →</button></div>';
  if(node){ var gem=g, nn=after<before?'Palabras difíciles: '+before+' → '+after+' 💪':'Repasaste '+list.length+' palabras'; GAME.timer=setTimeout(function(){ finishGameNode('🔁 ¡Muy buen repaso!',nn+' · 💎 +'+gem); },2600); }
  sWin(); burst(140); try{mgGuide('cheer','Great practice!','¡Muy buen repaso!',4000);}catch(e){} sayBoth('Great practice!','¡Muy buen repaso! ¡Ganaste '+g+' gemas!'); try{toast('💎 +'+g+' gemas');}catch(e){} }
 window.__rv=function(){ return {Q:Q,qi:qi,list:list}; };
 intro();
};
})();
