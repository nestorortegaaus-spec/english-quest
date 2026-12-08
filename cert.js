/* 🎓 CERTIFICADOS DE NIVEL IMPRIMIBLES (plan de largo plazo, dueño 29/11)
   Niveles por PALABRAS DOMINADAS (acertada 3+ veces y con el doble de aciertos que de errores, en S.hist):
   Starter 150 · A1 400 · A2 900 · B1 1600 (referencia aproximada del Marco Común Europeo para chicos).
   Al llegar, puede rendir un EXAMEN de 12 preguntas con sus palabras dominadas (6 escuchar, 6 leer). Aprueba con 10.
   Si no aprueba, puede volver a intentar al día siguiente. Aprobado → diploma con su nombre para imprimir (S.certs).
   El nombre se usa solo en su celular para imprimir; no se sube a ningún lado. */
(function(){
var LV=[{k:'starter',n:'Starter',e:'<img class="ce-ico" src="img/cert/starter.webp" alt="">',w:150,c:'#57C4A6'},{k:'a1',n:'A1',e:'<img class="ce-ico" src="img/cert/a1.webp" alt="">',w:400,c:'#E0A36B'},{k:'a2',n:'A2',e:'<img class="ce-ico" src="img/cert/a2.webp" alt="">',w:900,c:'#8FA3B8'},{k:'b1',n:'B1',e:'<img class="ce-ico" src="img/cert/b1.webp" alt="">',w:1600,c:'#F5B82E'}];
var PASS=10, NQ=12;
function mastered(){ var h=S.hist||{}, out=[], seen={};
 UNITS.forEach(function(u){ (u.w||[]).forEach(function(w){ var x=h[w.en]; if(!x||seen[w.en])return; if(x[0]>=3&&x[0]>=x[1]*2){ seen[w.en]=1; out.push(w); } }); }); return out; }
function st(){ if(!S.certs)S.certs={}; return S.certs; }
/* para el panel de padres: nivel actual por certificados y avance al próximo */
window.certInfo=function(){ var c=st(), m=mastered().length, got=null; LV.forEach(function(l){ if(c[l.k])got=l; }); var nx=nextLv();
 return {m:m,got:got&&{n:got.n,e:got.e},next:nx&&{n:nx.n,e:nx.e,w:nx.w,ready:m>=nx.w},prevW:got?got.w:0}; };
function nextLv(){ var c=st(); return LV.find(function(l){ return !c[l.k]; }); }
window.openCerts=function(){ try{sTap();}catch(e){} var c=st(), m=mastered().length, nx=nextLv();
 var ov=document.createElement('div'); ov.className='pk-ov';
 ov.innerHTML='<div class="pk-box ce-box"><h2>🎓 Mis certificados</h2><p>Palabras que dominás: <b>'+m+'</b></p><div class="ce-list">'
  +LV.map(function(l){ var got=c[l.k], ready=!got&&nx===l&&m>=l.w, wait=c['f_'+l.k]===dkey();
   return '<div class="ce-it'+(got?' got':'')+'"><b>'+l.e+'</b><div><strong>Nivel '+l.n+'</strong><small>'+(got?'¡Aprobado! '+got:l.w+' palabras dominadas')+'</small>'
    +(!got?'<i class="ce-bar"><u style="width:'+Math.min(100,Math.round(m/l.w*100))+'%"></u></i>':'')+'</div>'
    +(got?'<button class="btn teal ce-pr" data-k="'+l.k+'">🖨️ Ver</button>':ready?(wait?'<small class="ce-w">Mañana podés volver a intentar</small>':'<button class="btn sun ce-go" data-k="'+l.k+'">📝 Rendir</button>'):'')+'</div>'; }).join('')
  +'</div><button class="btn ghost" id="ceX">Cerrar</button></div>';
 document.body.appendChild(ov); ov.querySelector('#ceX').onclick=function(){ ov.remove(); };
 ov.querySelectorAll('.ce-go').forEach(function(b){ b.onclick=function(){ ov.remove(); exam(LV.find(function(l){return l.k===b.dataset.k;})); }; });
 ov.querySelectorAll('.ce-pr').forEach(function(b){ b.onclick=function(){ ov.remove(); diploma(LV.find(function(l){return l.k===b.dataset.k;})); }; }); };
/* 📝 examen */
function exam(l){ var pool=shuffle(mastered()), qs=pool.slice(0,NQ), i=0, ok=0;
 var ov=document.createElement('div'); ov.className='pk-ov'; document.body.appendChild(ov);
 function q(){ if(i>=qs.length)return end(); var w=qs[i], listen=i%2===0, opts=shuffle([w].concat(shuffle(pool.filter(function(x){return x!==w&&x.e!==w.e;})).slice(0,3)));
  ov.innerHTML='<div class="pk-box ce-ex"><div class="ce-top"><b>'+l.e+' Examen '+l.n+'</b><span>'+(i+1)+'/'+qs.length+'</span></div>'
   +(listen?'<p>👂 Escuchá y elegí</p><button class="ls-spk" id="ceS">🔊</button>':'<p>📖 ¿Qué significa?</p><div class="ce-w2">'+w.en+'</div>')
   +'<div class="ce-op">'+opts.map(function(o,k){ return '<button class="btn ghost" data-k="'+k+'">'+(listen?(o.e||'')+' '+o.es:o.es)+'</button>'; }).join('')+'</div></div>';
  if(listen){ setTimeout(function(){say(w.en,0.85);},300); ov.querySelector('#ceS').onclick=function(){ say(w.en,0.75); }; }
  ov.querySelectorAll('.ce-op button').forEach(function(b){ b.onclick=function(){ var good=opts[+b.dataset.k]===w; if(good){ok++;try{sGood();}catch(e){}}else{try{sBad();}catch(e){}} i++; setTimeout(q,350); }; }); }
 function end(){ var pass=ok>=PASS, c=st();
  if(pass){ var d=new Date(); c[l.k]=d.toLocaleDateString('es-AR'); c[l.k+'_w']=mastered().length; S.stars=(S.stars||0)+10; /* dueño 8/12: el certificado ya no da gemas (antes 100) */ try{sWin();burst(220);}catch(e){} } else { c['f_'+l.k]=dkey(); try{sBad();}catch(e){} }
  try{save();}catch(e){}
  if(pass){ ov.remove(); ceremony(l,ok,qs.length); return; }
  ov.innerHTML='<div class="pk-box"><div class="chest">'+(pass?'🎓':'💪')+'</div><h2>'+(pass?'¡Aprobaste el nivel '+l.n+'!':'¡Casi!')+'</h2><p>Acertaste <b>'+ok+' de '+qs.length+'</b>'+(pass?'':' (hacen falta '+PASS+'). Mañana podés volver a intentar.')+'</p>'
   +(pass?'<div class="rewpill">⭐ +10 · 🎓 Diploma</div><button class="btn sun" id="ceD">🎓 Ver mi diploma</button>':'')+'<button class="btn ghost" id="ceC">Cerrar</button></div>';
  ov.querySelector('#ceC').onclick=function(){ ov.remove(); }; var dd=ov.querySelector('#ceD'); if(dd)dd.onclick=function(){ ov.remove(); diploma(l); }; }
 q(); }
/* 🖨️ diploma para imprimir */
function diploma(l){ var c=st(), nm=(S.name||'').trim()||'Exploradora', m=c[l.k+'_w']||mastered().length;
 var ov=document.createElement('div'); ov.className='ce-print-ov';
 /* arte ChatGPT: img/cert/frame.jpg (marco A4 apaisado con el zorrito y el sello) + medalla del nivel en el sello */
 ov.innerHTML='<div class="ce-dip2"><img class="ce-fr" src="img/cert/frame.jpg" alt="">'
  +'<div class="ce-rib">Certificate of English</div>'
  +'<div class="ce-body"><div class="ce-sub">Certificado de inglés</div><p>This certifies that · Se certifica que</p>'
  +'<div class="ce-name">'+nm.replace(/[<>&]/g,'')+'</div>'
  +'<p>passed the <b>'+l.n+'</b> level of <b>English Quest</b></p><p class="ce-es">aprobó el nivel <b>'+l.n+'</b> de English Quest</p>'
  +'<div class="ce-data"><div><b>'+c[l.k]+'</b><small>Fecha · Date</small></div><div><b>'+m+'</b><small>palabras dominadas · words</small></div></div></div>'
  +'<img class="ce-med" src="img/cert/'+l.k+'.webp" alt=""><div class="ce-lv">'+l.n+'</div></div>'
  +'<div class="ce-btns"><button class="btn teal" id="ceWa">📲 Compartir por WhatsApp</button><button class="btn sun" id="cePr">🖨️ Imprimir</button><button class="btn teal" id="cePdf">📄 Guardar PDF</button><button class="btn ghost" id="ceX2">Cerrar</button></div>'
  +'<p class="ce-tip">Para el PDF: en la ventana que se abre elegí <b>"Guardar como PDF"</b> como impresora.</p>';
 document.body.appendChild(ov); ov.querySelector('#ceX2').onclick=function(){ ov.remove(); };
 function pr(){ var t=document.title; document.title='Certificado English Quest '+l.n; document.body.classList.add('ce-printing'); setTimeout(function(){ window.print(); setTimeout(function(){ document.body.classList.remove('ce-printing'); document.title=t; },600); },150); }
 ov.querySelector('#cePr').onclick=pr; ov.querySelector('#cePdf').onclick=pr;
 /* 📲 dueño 1/12: el diploma como IMAGEN (PNG grande, apaisado) para mandarlo por WhatsApp y abrirlo/imprimirlo en la PC.
    En el celular abre el menú de compartir (WhatsApp, mail…); si el navegador no puede, descarga la imagen. */
 ov.querySelector('#ceWa').onclick=function(){ var bt=this; bt.disabled=true; bt.textContent='⏳ Preparando…';
  dipPNG(l,nm,c[l.k],m,function(jp){ bt.disabled=false; bt.textContent='📲 Compartir por WhatsApp'; if(!jp){ toast('No se pudo armar el diploma'); return; }
   var blob=pdfFromJpeg(jp), fn='Diploma_English_Quest_'+l.n+'.pdf', file=null; try{ file=new File([blob],fn,{type:'application/pdf'}); }catch(e){}
   if(file&&navigator.canShare&&navigator.canShare({files:[file]})){ navigator.share({files:[file],title:'Diploma English Quest '+l.n,text:'🎓 ¡Diploma de inglés nivel '+l.n+'!'}).catch(function(){}); return; }
   var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=fn; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); },1500); toast('📥 Diploma guardado en PDF'); },true); }; }
function dipPNG(l,nm,date,m,cb,jpg){ var W=3508, H=2480, /* A4 apaisada a 300 dpi: ocupa toda la hoja */ q=W/100, cv=document.createElement('canvas'); cv.width=W; cv.height=H; var g=cv.getContext('2d');
 function im(src){ return new Promise(function(res){ var i=new Image(); i.onload=function(){ res(i); }; i.onerror=function(){ res(null); }; i.src=src; }); }
 var fonts=(document.fonts&&document.fonts.load)?Promise.all([document.fonts.load('800 40px "EQ Baloo"'),document.fonts.load('400 40px "EQ Baloo"')]).catch(function(){}):Promise.resolve();
 Promise.all([im('img/cert/frame.jpg'),im('img/cert/'+l.k+'.webp'),fonts]).then(function(r){ var fr=r[0], md=r[1]; if(fr)g.drawImage(fr,0,0,W,H); else { g.fillStyle='#FFFDF4'; g.fillRect(0,0,W,H); }
  function tx(t,y,size,col,w8,x){ g.font=(w8||400)+' '+Math.round(size*q)+'px "EQ Baloo",sans-serif'; g.fillStyle=col; g.textAlign='center'; g.textBaseline='middle'; g.fillText(t,(x||50)*W/100,y*H/100); return g.measureText(t).width; }
  tx('Certificate of English',9.3,3.3,'#7A4A00',800);
  tx('Certificado de inglés',31,3,'#8C7BB8',800); tx('This certifies that · Se certifica que',37.5,2.5,'#2E2A5A');
  var nw=tx(nm,48.5,7.8,'#FF4D8A',800); g.fillStyle='#9B6BE8'; g.fillRect(W/2-nw/2-3*q,54.5*H/100,nw+6*q,0.35*q);
  tx('passed the '+l.n+' level of English Quest',61,2.5,'#2E2A5A'); tx('aprobó el nivel '+l.n+' de English Quest',66.5,2.5,'#7C6AA8');
  tx(String(date||''),74,2.6,'#2E2A5A',800,41); tx(String(m),74,2.6,'#2E2A5A',800,59);
  g.fillStyle='#CCC'; g.fillRect(33*W/100,77*H/100,16*W/100,0.2*q); g.fillRect(51*W/100,77*H/100,16*W/100,0.2*q);
  tx('Fecha · Date',79.5,1.7,'#8C7BB8',400,41); tx('palabras dominadas · words',79.5,1.7,'#8C7BB8',400,59);
  tx(l.n,55,2.6,'#6C4BD6',800,87); if(md){ var mw=15*W/100; g.drawImage(md,79.5*W/100,58.5*H/100,mw,mw*md.naturalHeight/md.naturalWidth); }
  if(jpg){ cb(cv.toDataURL('image/jpeg',0.9)); return; } cv.toBlob(function(b){ cb(b); },'image/png'); }).catch(function(){ cb(null); }); }
/* PDF de UNA hoja A4 apaisada (842×595 pt) con el diploma ocupando toda la hoja: se imprime "tamaño real" sin márgenes raros */
function pdfFromJpeg(dataUrl){ var bin=atob(dataUrl.split(',')[1]), img=new Uint8Array(bin.length); for(var i=0;i<bin.length;i++)img[i]=bin.charCodeAt(i);
 var parts=[], off=0, xref=[]; function add(x){ var u=typeof x==='string'?new TextEncoder().encode(x):x; parts.push(u); off+=u.length; }
 add('%PDF-1.4\n'); function obj(n,body){ xref[n]=off; add(n+' 0 obj\n'); if(typeof body==='string')add(body); else body(); add('\nendobj\n'); }
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>'); obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
 obj(4,function(){ add('<< /Type /XObject /Subtype /Image /Width 3508 /Height 2480 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+img.length+' >>\nstream\n'); add(img); add('\nendstream'); });
 var cs='q 842 0 0 595 0 0 cm /Im0 Do Q'; obj(5,'<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream');
 var xo=off, xs='xref\n0 6\n0000000000 65535 f \n'; for(var n=1;n<=5;n++)xs+=('0000000000'+xref[n]).slice(-10)+' 00000 n \n'; add(xs+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xo+'\n%%EOF');
 return new Blob(parts,{type:'application/pdf'}); }
window.__dipPNG=dipPNG;
/* 🎉 CEREMONIA al aprobar: rayos dorados girando, la medalla del nivel entra girando, confeti, zorrito y "Congratulations!" */
function ceremony(l,ok,n){ var nm=((S.name||'').trim().split(' ')[0]||'Exploradora').replace(/[<>&]/g,'');
 var ov=document.createElement('div'); ov.className='cer-ov';
 var conf=''; var cs=['#FFD84A','#FF7AB6','#7FD3FF','#B6F2A0','#fff']; for(var i=0;i<40;i++)conf+='<i class="cer-c" style="left:'+(Math.random()*100)+'%;background:'+cs[i%5]+';animation-delay:'+(Math.random()*2.5)+'s;animation-duration:'+(2.6+Math.random()*2)+'s"></i>';
 ov.innerHTML='<div class="cer-rays"></div><div class="cer-glow"></div>'+conf
  +'<h1 class="cer-h">Congratulations!</h1><div class="cer-sub">¡Felicitaciones, '+nm+'!</div>'
  +'<img class="cer-med" src="img/cert/'+l.k+'.webp" alt="">'
  +'<div class="cer-lv">Aprobaste el nivel <b>'+l.n+'</b> 🎉</div>'
  +'<div class="cer-box">Acertaste <b>'+ok+' de '+n+'</b><br><span>⭐ +10 · 🎓 Diploma</span></div>'
  +'<img class="cer-fox" src="img/guide/fox_cheer.webp" alt=""><button class="cer-btn" id="cerGo">🎓 Recibir mi diploma</button>';
 document.body.appendChild(ov); try{ sWin(); burst(220); setTimeout(function(){ say('Congratulations, '+nm+'!',0.85); },700); }catch(e){}
 ov.querySelector('#cerGo').onclick=function(){ try{sTap();}catch(e){} ov.classList.add('out'); setTimeout(function(){ ov.remove(); diploma(l); var d=document.querySelector('.ce-dip2'); if(d)d.classList.add('ce-enter'); },350); }; }
window.certDiploma=diploma; window.certCeremony=ceremony;
/* 🔔 AVISO EN EL INICIO cuando puede rendir: el botón 🎓 brilla con un globito "¡Rendí!" y, una vez por día,
   aparece una ventana con la medalla del nivel y el botón "📝 Rendir ahora" */
function examReady(){ var nx=nextLv(); if(!nx)return null; var c=st(); if(c['f_'+nx.k]===dkey())return null; return mastered().length>=nx.w?nx:null; }
function glow(){ var b=document.querySelector('#s-path .hud button[aria-label="Mis certificados"]'); if(!b)return; var r=examReady(); b.classList.toggle('ce-ready',!!r); }
function notice(){ var p=document.getElementById('s-path'); if(!p||!p.classList.contains('on')||document.querySelector('.pk-ov,.cer-ov'))return; var nx=examReady(); if(!nx)return; var c=st(); if(c.n_===dkey())return; c.n_=dkey(); try{save();}catch(e){}
 var ov=document.createElement('div'); ov.className='pk-ov';
 ov.innerHTML='<div class="pk-box ce-note"><img src="img/cert/'+nx.k+'.webp" alt=""><h2>🎓 ¡Podés ganar tu certificado!</h2><p>Ya sabés <b>'+mastered().length+' palabras</b>. Rendí el examen del <b>nivel '+nx.n+'</b> y ganá tu diploma para imprimir.</p><button class="btn sun" id="ceNGo">📝 Rendir ahora</button><button class="btn ghost" id="ceNL">Más tarde</button></div>';
 document.body.appendChild(ov); try{sWin();burst(80);}catch(e){}
 ov.querySelector('#ceNL').onclick=function(){ ov.remove(); }; ov.querySelector('#ceNGo').onclick=function(){ ov.remove(); exam(nx); }; }
setInterval(function(){ try{ glow(); notice(); }catch(e){} },4000);
})();
