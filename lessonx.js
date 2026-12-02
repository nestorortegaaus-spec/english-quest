/* ✨ MECÁNICAS NUEVAS EN LAS LECCIONES (pedido del dueño 2/12: "la mecánica es siempre igual, meté algunas nuevas para variar").
   No saca las de siempre (¿Qué es esto?, Escuchá y elegí, ¿Cómo se dice?, Repetí, Armá la frase): las mezcla con 2 nuevas por lección,
   que van rotando según la lección. Las 2 primeras lecciones quedan como estaban.
   Palabras: 🔤 Armá la palabra · 🕳️ Letra que falta · ✅ ¿Sí o no? · 🔗 Uní las parejas · 🫧 Burbujas
   Frases:   🧩 Completá la frase · ✅ ¿Sí o no? (¿significa esto?) */
(function(){
var WORDT=['spell','tf','pairs','bubbles','missing'], PHRT=['fill','tf'];
var INFO={spell:['🔤','Armá la palabra','Tocá las letras en orden'],missing:['🕳️','Letra que falta','Elegí la letra que completa la palabra'],
 tf:['✅','¿Sí o no?','Mirá bien y decidí si está bien'],pairs:['🔗','Uní las parejas','Tocá una palabra y después su pareja'],
 bubbles:['🫧','Burbujas','Escuchá y reventá la burbuja correcta antes de que se escape'],fill:['🧩','Completá la frase','Elegí la palabra que falta']};
function plain(w){ return /^[a-z]{3,9}$/i.test(w.en); }
function hasPic(w){ return !!w.e&&!w.np; }
function fits(t,w,u){ if(t==='spell'||t==='missing')return plain(w); if(t==='pairs')return u.w.length>=4; if(t==='fill')return w.en.split(' ').length>=3; return true; }
var oldBuild=window.buildQ, oldRender=window.renderQ;
window.buildQ=function(ui){ var out=oldBuild(ui), u=UNITS[ui]; if(!u||ui<2||out.length<4)return out;
 var pool=u.isP?PHRT:WORDT, n0=pool[ui%pool.length], n1=pool[(ui+2)%pool.length]; if(n1===n0)n1=pool[(ui+1)%pool.length];
 /* reparto: cada 3 preguntas, una es de las nuevas (intercaladas con las de siempre) */
 var k=0; out.forEach(function(q,i){ if(i%3!==1)return; var t=k%2?n1:n0; k++; if(fits(t,q.w,u)){ q.type=t; q.lx=1; } });
 return out; };
function mark(t){ var qt=document.getElementById('qt'), I=INFO[t]; if(!qt||!I)return; if(!S.lxSeen)S.lxSeen={};
 var nw=!S.lxSeen[t]; qt.innerHTML=I[0]+' '+I[1]+(nw?' <span class="lx-new">✨ ¡NUEVO!</span>':''); if(nw){ S.lxSeen[t]=1; try{save();}catch(e){} try{toast(I[0]+' Juego nuevo: '+I[2]);}catch(e){} } }
function errs(max,w){ var n=0; return function(){ n++; try{sBad();}catch(e){} if(n>=max&&!answered)wrong(w); return n; }; }
function say2(t,r){ try{ say(t,r||0.85); }catch(e){} }
window.renderQ=function(){ var q=L.qs[L.i]; if(!q||!q.lx||!INFO[q.type])return oldRender();
 answered=false; var gi=document.getElementById('lsGi'); if(gi)gi.src=guideImg('point');
 var w=q.w, u=q.u; document.getElementById('lpr').style.width=(L.i/L.qs.length*100)+'%'; document.getElementById('lhp').textContent=L.hearts;
 var st=document.getElementById('qstage'), op=document.getElementById('qopts'); st.innerHTML=''; op.innerHTML=''; mark(q.type);
 var T=q.type;
 if(T==='spell'){ var word=w.en.toLowerCase(), pos=0, bad=errs(3,w);
  st.innerHTML=(hasPic(w)?'<div class="bigemoji" style="font-size:80px">'+w.e+'</div>':'')+'<div class="qsub">'+w.es+'</div><div class="lx-slots">'+word.split('').map(function(){ return '<i></i>'; }).join('')+'</div>';
  var extra='aeioulmnrst'.split('').filter(function(ch){ return word.indexOf(ch)<0; }); extra=shuffle(extra).slice(0,word.length>5?1:2);
  var bank=document.createElement('div'); bank.className='lx-bank';
  shuffle(word.split('').concat(extra)).forEach(function(ch){ var b=document.createElement('button'); b.className='lx-let'; b.textContent=ch; b.onclick=function(){ if(answered||b.disabled)return;
    if(ch===word[pos]){ var sl=st.querySelectorAll('.lx-slots i')[pos]; sl.textContent=ch; sl.classList.add('on'); b.disabled=true; b.classList.add('used'); pos++; try{sTap();}catch(e){} if(pos>=word.length)setTimeout(function(){ good(w); },250); }
    else { b.classList.add('no'); setTimeout(function(){ b.classList.remove('no'); },400); bad(); } }; bank.appendChild(b); });
  var hb=document.createElement('button'); hb.className='btn ghost'; hb.textContent='🔊 Escuchar'; hb.onclick=function(){ say2(w.en,0.7); };
  op.appendChild(bank); op.appendChild(hb); bank.style.gridColumn=hb.style.gridColumn='1 / span 2'; setTimeout(function(){ say2(w.en); },300); return; }
 if(T==='missing'){ var wd=w.en.toLowerCase(), idxs=[]; for(var i=0;i<wd.length;i++)if('aeiou'.indexOf(wd[i])>=0)idxs.push(i); if(!idxs.length)idxs=[1];
  var hi=idxs[(Math.random()*idxs.length)|0], ans=wd[hi], opts=[ans];
  shuffle('aeioubcdmnprst'.split('')).forEach(function(ch){ if(opts.length<3&&opts.indexOf(ch)<0)opts.push(ch); });
  st.innerHTML=(hasPic(w)?'<div class="bigemoji" style="font-size:80px">'+w.e+'</div>':'')+'<div class="qword lx-gap">'+wd.slice(0,hi)+'<u>?</u>'+wd.slice(hi+1)+'</div><div class="qsub">'+w.es+'</div>';
  shuffle(opts).forEach(function(ch){ var b=mk(ch,ch===ans,false); b.classList.add('lx-big'); op.appendChild(b); }); if(op.children.length===3)op.lastChild.style.gridColumn='1 / span 2';
  setTimeout(function(){ say2(w.en); },300); return; }
 if(T==='tf'){ var truth=Math.random()<0.5, o=others(u,w.en,1)[0]||w, shown=truth?w:o;
  if(u.isP){ st.innerHTML='<div class="qword" style="font-size:24px">'+w.en+'</div><div class="qsub">¿Quiere decir…?</div><div class="lx-tfq">'+shown.es+'</div>'; setTimeout(function(){ say2(w.en); },300); }
  else if(hasPic(shown)&&hasPic(w)){ st.innerHTML='<div class="bigemoji">'+w.e+'</div><div class="lx-tfq">Is it a <b>'+shown.en+'</b>?</div>'; setTimeout(function(){ say2('Is it a '+shown.en+'?'); },300); }
  else { st.innerHTML='<div class="qword es">'+w.es+'</div><div class="qsub">¿en inglés es…?</div><div class="lx-tfq"><b>'+shown.en+'</b></div>'; setTimeout(function(){ say2(shown.en); },300); }
  var yb=mk('✅ Sí',truth,false), nb=mk('❌ No',!truth,false); yb.classList.add('lx-yes'); nb.classList.add('lx-no'); op.appendChild(yb); op.appendChild(nb); return; }
 if(T==='pairs'){ var set=[w].concat(others(u,w.en,3)), L1=shuffle(set), R1=shuffle(set), selL=null, done=0, bad2=errs(3,w);
  st.innerHTML='<div class="qsub">Tocá una palabra en inglés y después su pareja</div>';
  var box=document.createElement('div'); box.className='lx-pairs'; box.style.gridColumn='1 / span 2';
  var colL=document.createElement('div'), colR=document.createElement('div');
  L1.forEach(function(x){ var b=document.createElement('button'); b.className='lx-pb'; b.textContent=x.en; b.onclick=function(){ if(answered||b.disabled)return; say2(x.en); [].forEach.call(colL.children,function(c){ c.classList.remove('sel'); }); b.classList.add('sel'); selL={x:x,b:b}; }; colL.appendChild(b); });
  R1.forEach(function(x){ var pic=!u.isP&&set.every(hasPic); var b=document.createElement('button'); b.className='lx-pb'+(pic?' pic':''); b.textContent=pic?x.e:x.es; b.onclick=function(){ if(answered||b.disabled||!selL)return;
    if(selL.x.en===x.en){ b.disabled=selL.b.disabled=true; b.classList.add('ok'); selL.b.classList.add('ok'); selL.b.classList.remove('sel'); selL=null; done++; try{sTap();}catch(e){} if(done>=set.length)setTimeout(function(){ good(w); },300); }
    else { b.classList.add('no'); setTimeout(function(){ b.classList.remove('no'); },400); bad2(); } }; colR.appendChild(b); });
  box.appendChild(colL); box.appendChild(colR); op.appendChild(box); return; }
 if(T==='bubbles'){ var set2=shuffle([w].concat(others(u,w.en,3))), pic2=!u.isP&&set2.every(hasPic);
  st.innerHTML='<button class="spk sm" id="lxSpk">🔊</button><div class="lx-sky" id="lxSky"></div>';
  document.getElementById('lxSpk').onclick=function(){ say2(w.en); };
  var sky=document.getElementById('lxSky');
  set2.forEach(function(x,i){ var b=document.createElement('button'); b.className='lx-bub'+(pic2?' pic':''); b.textContent=pic2?x.e:x.en; b.style.left=(6+i*23)+'%'; b.style.animationDelay=(-i*1.6)+'s'; b.style.animationDuration=(6+Math.random()*1.5)+'s';
   b.onclick=function(){ if(answered)return; if(x.en===w.en){ b.classList.add('pop'); good(w); } else { answered=true; markWord(w,false); b.classList.add('no'); try{sBad();}catch(e){} L.hearts--; document.getElementById('lhp').textContent=L.hearts; setFox('foxStart','sad'); fb(false,w); if(L.hearts<=0)document.getElementById('fbbtn').textContent='↻ Reintentar'; } };
   sky.appendChild(b); });
  setTimeout(function(){ say2(w.en); },400); return; }
 if(T==='fill'){ var ws=w.en.split(' '), cand=[]; ws.forEach(function(x,i){ var cl=x.replace(/[^a-z']/gi,''); if(cl.length>=3)cand.push(i); }); if(!cand.length)cand=[ws.length-1];
  var gi2=cand[(Math.random()*cand.length)|0], ansW=ws[gi2].replace(/[^a-z']/gi,''), pool2=[];
  u.w.forEach(function(p){ p.en.split(' ').forEach(function(x){ x=x.replace(/[^a-z']/gi,''); if(x.length>=2&&!ws.some(function(y){ return y.replace(/[^a-z']/gi,'').toLowerCase()===x.toLowerCase(); })&&pool2.indexOf(x.toLowerCase())<0)pool2.push(x.toLowerCase()); }); });
  var opts2=[ansW].concat(shuffle(pool2).slice(0,3));
  st.innerHTML='<div class="qsub" style="font-size:14px">'+w.es+'</div><div class="lx-fill">'+ws.map(function(x,i){ return i===gi2?'<u>____</u>'+x.replace(/[a-z']/gi,''):x; }).join(' ')+'</div>';
  shuffle(opts2).forEach(function(x){ op.appendChild(mk(x,x===ansW,false)); }); return; }
};
})();
