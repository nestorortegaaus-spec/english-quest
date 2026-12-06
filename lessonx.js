/* ✨ MECÁNICAS NUEVAS EN LAS LECCIONES (dueño 2/12). Se mezclan con los ejercicios de siempre (no los reemplazan):
   desde la 3ra lección, 1 de cada 3 preguntas es de un juego nuevo; cada lección trae 3 distintos que van rotando.
   Todas son mecánicas que NO existen en otros juegos de la app (el dueño pidió sacar las repetidas):
   🧸 ¿Dónde está? (arrastrar a in/on/under/next to) · 👀 ¿Qué falta? (memoria) · 👂 ¿Iguales o distintas? (pares de sonidos)
   🐾 Camino de palabras (la mascota elige la puerta) · 🌑 Sombras · 🧪 Poción mágica (receta en orden) · 🔦 Linterna · 🔍 Zoom misterioso
   Frases: 🧩 Completá la frase. */
(function(){
var WORDT=['where','whatmiss','minpair','path','shadow','potion','torch','zoom'], PHRT=['fill'];
var INFO={where:['🧸','¿Dónde está?','Arrastrá el dibujo adonde dice la voz'],whatmiss:['👀','¿Qué falta?','Mirá bien los dibujos: uno se va a esconder'],
 minpair:['👂','¿Iguales o distintas?','Escuchá las dos palabras: ¿suenan igual o distinto?'],path:['🐾','Camino de palabras','Llevá a tu mascota por la puerta correcta'],
 shadow:['🌑','Sombras','Escuchá y tocá la sombra correcta'],potion:['🧪','Poción mágica','Poné los ingredientes en el orden de la receta'],
 torch:['🔦','Linterna','Mové la luz para buscar en la oscuridad'],zoom:['🔍','Zoom misterioso','Adiviná qué es antes de que se vea entero'],
 fill:['🧩','Completá la frase','Elegí la palabra que falta']};
function hasPic(w){ return !!w&&((!!w.e&&!w.np)||!!(window.wArt&&wArt(w))); }
function PIC(w){ return window.wPic?wPic(w):(w&&w.e)||''; }
function picOthers(u,w,n){ return shuffle(u.w.filter(function(x){ return x.en!==w.en&&hasPic(x); })).slice(0,n); }
function fits(t,w,u){ if(t==='fill')return w.en.split(' ').length>=3; if(t==='minpair')return true; if(t==='path')return u.w.length>=3;
 var need={where:0,whatmiss:3,shadow:2,potion:3,torch:4,zoom:0}[t]; return hasPic(w)&&picOthers(u,w,9).length>=need&&(t!=='zoom'||u.w.length>=4); }
var oldBuild=window.buildQ, oldRender=window.renderQ;
window.buildQ=function(ui){ var out=oldBuild(ui), u=UNITS[ui]; if(!u||ui<2||out.length<4)return out;
 var pool=u.isP?PHRT:WORDT, pick=u.isP?[pool[0]]:[pool[ui%8],pool[(ui+3)%8],pool[(ui+5)%8]], k=0;
 out.forEach(function(q,i){ if(i%3!==1)return; for(var j=0;j<pool.length;j++){ var t=j===0?pick[k%pick.length]:pool[(ui+j)%pool.length]; if(fits(t,q.w,u)){ q.type=t; q.lx=1; break; } } k++; });
 return out; };
function mark(t){ var qt=document.getElementById('qt'), I=INFO[t]; if(!qt||!I)return; if(!S.lxSeen)S.lxSeen={};
 var nw=!S.lxSeen[t]; qt.innerHTML=I[0]+' '+I[1]+(nw?' <span class="lx-new">✨ ¡NUEVO!</span>':''); if(nw){ S.lxSeen[t]=1; try{save();}catch(e){} try{toast(I[0]+' Juego nuevo: '+I[2]);}catch(e){} } }
function errs(max,w){ var n=0; return function(){ n++; try{sBad();}catch(e){} if(n>=max&&!answered)wrong(w); return n; }; }
function say2(t,r){ try{ say(t,r||0.85); }catch(e){} }
function shake(el){ el.classList.remove('lx-shk'); void el.offsetWidth; el.classList.add('lx-shk'); }
function btn(cls,html,fn){ var b=document.createElement('button'); b.className=cls; b.innerHTML=html; b.onclick=fn; return b; }
/* sin marcar la palabra de la lección (pares de sonidos usan palabras propias) */
function okX(o){ if(answered)return; answered=true; L.ok++; try{sGood();burst(14);}catch(e){} setFox('foxStart','happy'); fb(true,o); }
function noX(o){ if(answered)return; answered=true; try{sBad();}catch(e){} L.hearts--; document.getElementById('lhp').textContent=L.hearts; setFox('foxStart','sad'); fb(false,o); if(L.hearts<=0)document.getElementById('fbbtn').textContent='↻ Reintentar'; }
var MP=[[['ship','barco','🚢'],['sheep','oveja','🐑']],[['cat','gato','🐱'],['cut','cortar','✂️']],[['hat','sombrero','🎩'],['hot','caliente','🔥']],[['bed','cama','🛏️'],['bad','malo','👎']],
 [['pen','lapicera','🖊️'],['pan','sartén','🍳']],[['cap','gorra','🧢'],['cup','taza','☕']],[['bag','bolsa','👜'],['bug','bicho','🐛']],[['sit','sentarse','🪑'],['seat','asiento','💺']],
 [['big','grande','🐘'],['pig','cerdo','🐷']],[['bear','oso','🐻'],['pear','pera','🍐']],[['three','tres','3️⃣'],['tree','árbol','🌳']],[['fish','pez','🐟'],['dish','plato','🍽️']],
 [['cold','frío','🥶'],['gold','oro','🥇']],[['mouse','ratón','🐭'],['mouth','boca','👄']],[['rice','arroz','🍚'],['mice','ratones','🐁']],[['coat','abrigo','🧥'],['goat','cabra','🐐']],
 [['light','luz','💡'],['night','noche','🌙']],[['boat','bote','⛵'],['boot','bota','🥾']],[['van','camioneta','🚐'],['fan','ventilador','🪭']],[['bat','murciélago','🦇'],['bad','malo','👎']],
 [['duck','pato','🦆'],['dog','perro','🐶']],[['bee','abeja','🐝'],['pea','arveja','🫛']],[['sock','media','🧦'],['sack','bolsa','🛍️']],[['wet','mojado','💦'],['vet','veterinario','👩‍⚕️']]];
function petSrc(){ try{ return buddyImg('idle'); }catch(e){ return 'img/friend_fox.png'; } }

window.renderQ=function(){ var q=L.qs[L.i]; if(!q||!q.lx||!INFO[q.type])return oldRender();
 answered=false; var gi=document.getElementById('lsGi'); if(gi)gi.src=guideImg('point');
 var w=q.w, u=q.u; document.getElementById('lpr').style.width=(L.i/L.qs.length*100)+'%'; document.getElementById('lhp').textContent=L.hearts;
 var st=document.getElementById('qstage'), op=document.getElementById('qopts'); st.innerHTML=''; op.innerHTML=''; mark(q.type);
 var T=q.type, full=function(el){ el.style.gridColumn='1 / span 2'; return el; };

 /* 🧸 ¿DÓNDE ESTÁ? — arrastrar (o tocar el lugar) según in / on / under / next to */
 if(T==='where'){ var PR=[['on','arriba de'],['under','abajo de'],['next to','al lado de'],['in','adentro de']], P=PR[(Math.random()*4)|0], bad=errs(2,w);
  var txt='Put the '+w.en+' '+P[0]+' the box!'; st.innerHTML='<div class="lx-ord">Put the <b>'+w.en+'</b> <u>'+P[0]+'</u> the box! <button class="lx-rp" id="lxRp">🔊</button></div><div class="lx-scene" id="lxSc"><div class="lx-box">📦</div>'
   +PR.map(function(x){ return '<div class="lx-zone z-'+x[0].replace(' ','')+'" data-p="'+x[0]+'"></div>'; }).join('')+'<div class="lx-obj" id="lxObj">'+PIC(w)+'</div></div><div class="qsub" id="lxHint">Arrastrá '+w.e+' o tocá el lugar</div>';
  document.getElementById('lxRp').onclick=function(){ say2(txt,0.8); }; setTimeout(function(){ say2(txt,0.8); },300);
  var sc=document.getElementById('lxSc'), ob=document.getElementById('lxObj');
  function drop(z){ if(answered||!z)return; var r=z.getBoundingClientRect(), rs=sc.getBoundingClientRect(); ob.style.transition='left .3s,top .3s'; ob.style.left=(r.left-rs.left+r.width/2-30)+'px'; ob.style.top=(r.top-rs.top+r.height/2-30)+'px'; ob.classList.toggle('inbox',z.dataset.p==='in');
   if(z.dataset.p===P[0]){ z.classList.add('ok'); setTimeout(function(){ good(w); },350); }
   else { var n=bad(); z.classList.add('no'); setTimeout(function(){ z.classList.remove('no'); if(!answered){ ob.style.left=''; ob.style.top=''; ob.classList.remove('inbox'); } },500); if(n===1)document.getElementById('lxHint').innerHTML='💡 <b>'+P[0]+'</b> = '+P[1]+' la caja'; if(answered)sc.querySelector('.z-'+P[0].replace(' ','')).classList.add('ok'); } }
  [].forEach.call(sc.querySelectorAll('.lx-zone'),function(z){ z.onclick=function(){ drop(z); }; });
  var dr=null; ob.onpointerdown=function(e){ if(answered)return; e.preventDefault(); var rs=sc.getBoundingClientRect(); dr={x:e.clientX,y:e.clientY}; ob.style.transition='none'; try{ ob.setPointerCapture(e.pointerId); }catch(_){} ob.classList.add('drag'); };
  ob.onpointermove=function(e){ if(!dr)return; var rs=sc.getBoundingClientRect(); ob.style.left=(e.clientX-rs.left-30)+'px'; ob.style.top=(e.clientY-rs.top-30)+'px'; };
  ob.onpointerup=function(e){ if(!dr)return; dr=null; ob.classList.remove('drag'); ob.style.visibility='hidden'; var t=document.elementFromPoint(e.clientX,e.clientY); ob.style.visibility='';
   var z=t&&t.closest&&t.closest('.lx-zone'); if(!z&&t&&t.classList&&t.classList.contains('lx-box'))z=sc.querySelector('.z-in'); if(z)drop(z); else { ob.style.transition='left .3s,top .3s'; ob.style.left=''; ob.style.top=''; } };
  return; }

 /* 👀 ¿QUÉ FALTA? — 4 dibujos 3 segundos, se tapan y vuelven con uno menos */
 if(T==='whatmiss'){ var set=shuffle([w].concat(picOthers(u,w,3)));
  st.innerHTML='<div class="qsub" id="lxMs">👀 Memorizá los dibujos…</div><div class="lx-mem" id="lxMem">'+set.map(function(x){ return '<div class="lx-mc"><span>'+PIC(x)+'</span><small>'+x.en+'</small></div>'; }).join('')+'</div><div class="lx-tbar"><i id="lxTb"></i></div>';
  set.forEach(function(x,i){ setTimeout(function(){ if(L.qs[L.i]===q)say2(x.en,0.95); },300+i*900); });
  setTimeout(function(){ var tb=document.getElementById('lxTb'); if(tb){ tb.style.transition='width 3.4s linear'; tb.style.width='0%'; } },60);
  setTimeout(function(){ var m=document.getElementById('lxMem'); if(!m||L.qs[L.i]!==q)return; [].forEach.call(m.children,function(c){ c.classList.add('cov'); }); try{sTap();}catch(e){} },3600);
  setTimeout(function(){ var m=document.getElementById('lxMem'); if(!m||L.qs[L.i]!==q)return; var rest=shuffle(set.filter(function(x){ return x.en!==w.en; }));
   m.innerHTML=rest.map(function(x){ return '<div class="lx-mc"><span>'+PIC(x)+'</span><small>'+x.en+'</small></div>'; }).join('')+'<div class="lx-mc q"><span>❓</span></div>';
   document.getElementById('lxMs').innerHTML='<b>What\'s missing?</b> ¿Cuál se escondió?'; say2('What is missing?');
   var tb2=document.querySelector('.lx-tbar'); if(tb2)tb2.remove();
   shuffle(set).forEach(function(x){ op.appendChild(mk(x.en,x.en===w.en,false)); }); },4500);
  return; }

 /* 👂 ¿IGUALES O DISTINTAS? — pares de palabras que suenan parecido */
 if(T==='minpair'){ var pr=MP[(Math.random()*MP.length)|0]; MP.forEach(function(p){ if(p[0][0]===w.en.toLowerCase()||p[1][0]===w.en.toLowerCase())pr=p; });
  var same=Math.random()<0.45, a=pr[(Math.random()*2)|0], b=same?a:(a===pr[0]?pr[1]:pr[0]);
  var o={en:same?a[0]:a[0]+' / '+b[0],es:same?a[1]+' (las dos iguales)':a[1]+' / '+b[1]+' (distintas)',e:same?a[2]:a[2]+' '+b[2]};
  st.innerHTML='<div class="qsub">Escuchá las dos palabras</div><div class="lx-ears"><button class="lx-ear" id="lxE1">🔊<b>1</b></button><button class="lx-ear" id="lxE2">🔊<b>2</b></button></div><div class="qsub">¿Suenan <b>igual</b> o <b>distinto</b>?</div>';
  var e1=document.getElementById('lxE1'), e2=document.getElementById('lxE2');
  function play(){ e1.classList.add('on'); say2(a[0],0.8); setTimeout(function(){ e1.classList.remove('on'); e2.classList.add('on'); say2(b[0],0.8); setTimeout(function(){ e2.classList.remove('on'); },700); },1400); }
  e1.onclick=function(){ say2(a[0],0.8); }; e2.onclick=function(){ say2(b[0],0.8); }; setTimeout(play,400);
  var yb=btn('opt lx-yes','🟰 Iguales',function(){ if(answered)return; if(same){ yb.classList.add('ok'); okX(o); } else { yb.classList.add('no'); noX(o); } });
  var nb=btn('opt lx-no','↔️ Distintas',function(){ if(answered)return; if(!same){ nb.classList.add('ok'); okX(o); } else { nb.classList.add('no'); noX(o); } });
  op.appendChild(yb); op.appendChild(nb); op.appendChild(full(btn('btn ghost','🔁 Escuchar otra vez',play))); return; }

 /* 🐾 CAMINO DE PALABRAS — 2 bifurcaciones; la mascota pasa por la puerta de la palabra que dice la voz */
 if(T==='path'){ var oth=others(u,w.en,3), forks=[{t:oth[0]||w,d:oth[1]||oth[0]},{t:w,d:oth[2]||oth[0]}], fi=0, bad3=errs(2,w);
  st.innerHTML='<div class="lx-road" id="lxRoad"><div class="lx-doors" id="lxDoors"></div><img class="lx-pet" id="lxPet" src="'+petSrc()+'" alt=""><div class="lx-steps" id="lxSt"></div></div>';
  var road=document.getElementById('lxRoad'), pet=document.getElementById('lxPet');
  function fork(){ var F=forks[fi], ds=shuffle([F.t,F.d]); document.getElementById('lxSt').textContent='🚪 '+(fi+1)+' / '+forks.length; pet.style.transform=''; pet.classList.remove('bump');
   var box=document.getElementById('lxDoors'); box.innerHTML=''; ds.forEach(function(x,i){ var d=btn('lx-door','<span>🚪</span><b>'+(u.isP?x.es:x.en)+'</b>',function(){ if(answered||road.dataset.busy)return;
     var dx=(i===0?-1:1)*road.clientWidth*0.25;
     if(x.en===F.t.en){ road.dataset.busy=1; d.classList.add('open'); d.querySelector('span').textContent='✨'; pet.style.transform='translate('+dx+'px,-120px) scale(.6)'; try{sTap();}catch(e){}
      setTimeout(function(){ delete road.dataset.busy; fi++; if(fi>=forks.length)good(w); else { pet.style.transition='none'; pet.style.transform=''; void pet.offsetWidth; pet.style.transition=''; fork(); } },800); }
     else { pet.style.transform='translate('+dx*0.6+'px,-60px)'; pet.classList.add('bump'); shake(d); setTimeout(function(){ pet.style.transform=''; pet.classList.remove('bump'); },450); bad3(); } }); box.appendChild(d); });
   setTimeout(function(){ say2(F.t.en); },350); }
  op.appendChild(full(btn('btn ghost','🔊 Escuchar',function(){ say2(forks[Math.min(fi,forks.length-1)].t.en); }))); fork(); return; }

 /* 🌑 SOMBRAS — tres siluetas negras; escuchar y tocar la correcta */
 if(T==='shadow'){ var set2=shuffle([w].concat(picOthers(u,w,2))), bad4=errs(2,w);
  st.innerHTML='<button class="spk sm" id="lxSp">🔊</button><div class="qsub">Tocá la sombra de lo que escuchás</div>';
  document.getElementById('lxSp').onclick=function(){ say2(w.en); }; setTimeout(function(){ say2(w.en); },300);
  var row=full(document.createElement('div')); row.className='lx-shadows';
  set2.forEach(function(x){ var b=btn('lx-sh',x.e,function(){ if(answered||b.classList.contains('lit'))return; b.classList.add('lit'); if(x.en===w.en){ b.classList.add('ok'); setTimeout(function(){ good(w); },500); } else { b.insertAdjacentHTML('beforeend','<small>'+x.en+'</small>'); shake(b); bad4(); } }); row.appendChild(b); });
  op.appendChild(row); return; }

 /* 🧪 POCIÓN MÁGICA — receta de 2 ingredientes en orden ("First…, then…") */
 if(T==='potion'){ var ing=shuffle([w].concat(picOthers(u,w,3))), o2=ing.filter(function(x){ return x.en!==w.en; })[0], rec=Math.random()<.5?[w,o2]:[o2,w], got=0, bad5=errs(3,w);
  var txt2='First the '+rec[0].en+', then the '+rec[1].en+'!';
  st.innerHTML='<div class="lx-ord">📜 First the <b>'+rec[0].en+'</b>, then the <b>'+rec[1].en+'</b>! <button class="lx-rp" id="lxRp2">🔊</button></div><div class="lx-pot"><div class="lx-slot2"><i>1</i><i>2</i></div><div class="lx-caul" id="lxCa">🫕<em></em></div></div>';
  document.getElementById('lxRp2').onclick=function(){ say2(txt2,0.8); }; setTimeout(function(){ say2(txt2,0.8); },300);
  var shelf=full(document.createElement('div')); shelf.className='lx-shelf';
  ing.forEach(function(x){ var b=btn('lx-ing',x.e,function(){ if(answered||b.disabled||got>=2)return; say2(x.en,1);
    if(x.en===rec[got].en){ b.disabled=true; b.classList.add('in'); var sl=st.querySelectorAll('.lx-slot2 i')[got]; sl.innerHTML=PIC(x); sl.classList.add('on'); got++; var ca=document.getElementById('lxCa'); ca.classList.remove('bub'); void ca.offsetWidth; ca.classList.add('bub');
     if(got>=2){ ca.classList.add('done'); setTimeout(function(){ good(w); },700); } }
    else { shake(b); bad5(); } }); shelf.appendChild(b); });
  op.appendChild(shelf); return; }

 /* 🔦 LINTERNA — escena oscura; mover la luz para encontrar lo que pide la voz */
 if(T==='torch'){ var set3=shuffle([w].concat(picOthers(u,w,4))), bad6=errs(2,w), txt3='Find the '+w.en+'!';
  st.innerHTML='<div class="lx-ord">🔦 Find the <b>'+w.en+'</b>! <button class="lx-rp" id="lxRp3">🔊</button></div><div class="lx-dark" id="lxDk"><div class="lx-mask" id="lxMk"></div></div><div class="qsub">Pasá el dedo para iluminar y tocá</div>';
  document.getElementById('lxRp3').onclick=function(){ say2(txt3); }; setTimeout(function(){ say2(txt3); },300);
  var dk=document.getElementById('lxDk'), mkk=document.getElementById('lxMk'), spots=[[12,14],[62,10],[38,46],[8,66],[70,62]];
  set3.forEach(function(x,i){ var b=btn('lx-hid',x.e,function(){ if(answered)return; if(x.en===w.en){ b.classList.add('ok'); mkk.style.opacity=0; setTimeout(function(){ good(w); },450); } else { b.classList.add('no'); shake(b); setTimeout(function(){ b.classList.remove('no'); },400); bad6(); } }); b.style.left=spots[i][0]+'%'; b.style.top=spots[i][1]+'%'; dk.insertBefore(b,mkk); });
  function light(x,y){ mkk.style.background='radial-gradient(circle 70px at '+x+'px '+y+'px,transparent 0,transparent 52px,rgba(8,8,28,.97) 74px)'; }
  light(dk.clientWidth/2||150,120); dk.onpointermove=function(e){ var r=dk.getBoundingClientRect(); light(e.clientX-r.left,e.clientY-r.top); }; dk.onpointerdown=dk.onpointermove;
  return; }

 /* 🔍 ZOOM MISTERIOSO — el dibujo empieza muy de cerca y se va alejando */
 if(T==='zoom'){ var ox=35+Math.random()*30, oy=35+Math.random()*30;
  st.innerHTML='<div class="lx-zw"><div class="lx-zi" id="lxZi" style="transform-origin:'+ox+'% '+oy+'%">'+PIC(w)+'</div></div><div class="qsub">¿Qué es? ¡Adiviná rápido!</div>';
  var zi=document.getElementById('lxZi'); zi.style.transform='scale(3.6)'; setTimeout(function(){ zi.style.transition='transform 7s linear'; zi.style.transform='scale(1)'; },120);
  shuffle([w].concat(others(u,w.en,3))).forEach(function(x){ var b=mk(x.en,x.en===w.en,false); var oc=b.onclick; b.onclick=function(){ zi.style.transition='transform .3s'; zi.style.transform='scale(1)'; oc(); }; op.appendChild(b); });
  return; }

 /* 🧩 COMPLETÁ LA FRASE */
 if(T==='fill'){ var ws=w.en.split(' '), cand=[]; ws.forEach(function(x,i){ var cl=x.replace(/[^a-z']/gi,''); if(cl.length>=3)cand.push(i); }); if(!cand.length)cand=[ws.length-1];
  var gi2=cand[(Math.random()*cand.length)|0], ansW=ws[gi2].replace(/[^a-z']/gi,''), pool2=[];
  u.w.forEach(function(p){ p.en.split(' ').forEach(function(x){ x=x.replace(/[^a-z']/gi,''); if(x.length>=2&&!ws.some(function(y){ return y.replace(/[^a-z']/gi,'').toLowerCase()===x.toLowerCase(); })&&pool2.indexOf(x.toLowerCase())<0)pool2.push(x.toLowerCase()); }); });
  var opts2=[ansW].concat(shuffle(pool2).slice(0,3));
  st.innerHTML='<div class="qsub" style="font-size:14px">'+w.es+'</div><div class="lx-fill">'+ws.map(function(x,i){ return i===gi2?'<u>____</u>'+x.replace(/[a-z']/gi,''):x; }).join(' ')+'</div>';
  shuffle(opts2).forEach(function(x){ op.appendChild(mk(x,x===ansW,false)); }); return; }
};
})();
