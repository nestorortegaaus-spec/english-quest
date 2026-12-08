/* 🏆 LOGROS Y MEDALLAS: se revisan solos al volver al camino y al terminar actividades.
   Cada logro da gemas una sola vez (S.ach = {id: fecha}). Se ven tocando el perfil en Juegos, el botón 🏆 del camino
   y en el panel de padres. */
(function(){
function nWords(){ var h=S.hist||{}; return Object.keys(h).filter(function(k){return h[k][0]>0;}).length; }
function nMaster(){ var h=S.hist||{}; return Object.keys(h).filter(function(k){return h[k][0]>=3&&h[k][1]===0;}).length; }
function nCups(){ var c=(S.kart&&S.kart.cup)||{}; return Object.keys(c).filter(function(k){return c[k]<=3;}).length; }
function nFriends(){ try{ return (S.home.own||[]).length+((S.home.grads||[]).length); }catch(e){ return 1; } }
/* 🏆 VITRINA DE TROFEOS (rediseño 29/11, pedido del dueño): pocos trofeos, importantes y fáciles de entender.
   Cada trofeo SUBE DE CATEGORÍA: bronce → plata → oro → diamante. El premio en gemas se da al subir.
   Arte: img/troph/cup_<tier>.webp (copas de ChatGPT) y img/troph/room.webp (fondo); si no están, se dibuja con CSS. */
function nMastered(){ var h=S.hist||{}; return Object.keys(h).filter(function(k){return h[k][0]>=3&&h[k][0]>=h[k][1]*2;}).length; }
function nAlbum(){ var a=S.alb||{own:{}}; return Object.keys(a.own||{}).length; }
function nGrads(){ try{ return (S.home.grads||[]).length; }catch(e){ return 0; } }
var TIERS=[{k:'bronze',n:'Bronce',c:'#D08A4E'},{k:'silver',n:'Plata',c:'#A9B6C4'},{k:'gold',n:'Oro',c:'#F5B82E'},{k:'diamond',n:'Diamante',c:'#6FD3FF'}];
var ACH=[
 {id:'words',e:'📚',n:'Palabras aprendidas',u:'palabras',d:'Palabras que ya sabés bien en inglés',v:nMastered,t:[100,400,900,1600],g:[40,80,150,300]},
 {id:'worlds',e:'🌍',n:'Mundos completados',u:'mundos',d:'Mundos del camino que terminaste',v:function(){return Math.max(0,(S.world||1)-1);},t:[1,3,5,10],g:[40,80,150,300]},
 {id:'streak',e:'🔥',n:'Días seguidos',u:'días',d:'Días seguidos cumpliendo la meta',v:function(){return Math.max(S.streak||0,S.bestStreak||0);},t:[7,30,60,100],g:[40,80,150,300]},
 {id:'album',e:'🃏',n:'Álbum de figuritas',u:'figuritas',d:'Figuritas pegadas en tu álbum',v:nAlbum,t:[25,100,250,440],g:[40,80,150,300]},
 {id:'friends',e:'🎓',n:'Amigos que crecieron',u:'amigos',d:'Mascotas que cuidaste hasta que se graduaron',v:nGrads,t:[1,3,6,10],g:[40,80,150,300]},
 {id:'story',e:'📖',n:'La llave arcoíris',u:'capítulos',d:'Capítulos de la historia que leíste',v:function(){return ((S.ser&&S.ser.read)||[]).length;},t:[1,4,8,12],g:[30,60,100,200]}
];
function tierOf(a){ var v=a.v(), t=-1; a.t.forEach(function(x,i){ if(v>=x)t=i; }); return t; }
/* copa de ChatGPT (img/troph/): el emblema del trofeo va dentro del círculo blanco del frente; sin trofeo = copa con candado */
function cup(tier,big,emb){ var k=tier<0?'lock':TIERS[tier].k; return '<span class="tr-cup'+(big?' big':'')+' t-'+k+'"><img src="img/troph/cup_'+k+'.webp" alt="">'+(tier>=0&&emb?'<b class="tr-in">'+emb+'</b>':'')+'</span>'; }
window.ACH=ACH;
var QUEUE=[], showing=false;
function pop(){ if(showing||!QUEUE.length)return; var a=QUEUE.shift(); showing=true;
 var ov=document.createElement('div'); ov.className='pk-ov ach-ov';
 var T=TIERS[a._tier]; ov.innerHTML='<div class="pk-box ach-box tr-pop">'+cup(a._tier,1,a.e)+'<small>¡Trofeo de '+T.n.toUpperCase()+'!</small><h2>'+a.n+'</h2><p class="ach-learn">'+a.v()+' '+a.u+' 🎉</p><div class="rewpill">🏆 '+T.n+'</div><button class="btn teal">¡Genial!</button></div>';
 document.body.appendChild(ov); try{ sWin(); burst(120); say('New trophy!'); }catch(e){}
 ov.querySelector('.btn').onclick=function(){ ov.remove(); showing=false; try{sTap();}catch(e){} setTimeout(pop,250); }; }

/* 📅 DESAFÍOS SEMANALES: 3 por semana (se renuevan cada lunes), elegidos de WCH según la semana. Cada uno da 💎30 una vez.
   Contadores en S.wk = {w:lunes, ok, stops, rev, chat, perf, done:{id:1}}. PARA SUMAR: agregar en WCH. */
var WCH=[
 {id:'ok40',e:'✅',n:'40 respuestas bien',k:'ok',t:40},{id:'ok80',e:'🎯',n:'80 respuestas bien',k:'ok',t:80},
 {id:'st10',e:'🗺️',n:'10 paradas del camino',k:'stops',t:10},{id:'st20',e:'🚀',n:'20 paradas del camino',k:'stops',t:20},
 {id:'rv2',e:'🔁',n:'2 repasos',k:'rev',t:2},{id:'ch3',e:'💬',n:'3 charlas con tu mascota',k:'chat',t:3},
 {id:'pf3',e:'⭐',n:'3 lecciones perfectas',k:'perf',t:3},{id:'d4',e:'📅',n:'Practicar 4 días',k:'days',t:4}
];
function wkState(){ var w=window.wkKey?wkKey():''; if(!S.wk||S.wk.w!==w)S.wk={w:w,ok:0,stops:0,rev:0,chat:0,perf:0,done:{}}; return S.wk; }
window.wkInc=function(k){ try{ var s=wkState(); s[k]=(s[k]||0)+1; }catch(e){} };
function wkList(){ var s=wkState(), seed=0; for(var i=0;i<s.w.length;i++)seed=(seed*31+s.w.charCodeAt(i))&0xffff; var r=rng(seed+7), pool=WCH.slice(), out=[];
 while(out.length<3&&pool.length){ var j=(r()*pool.length)|0, c=pool.splice(j,1)[0]; if(out.some(function(x){return x.k===c.k;}))continue; out.push(c); } return out; }
function wkVal(c){ var s=wkState(); return c.k==='days'?(window.weekDays?weekDays():0):(s[c.k]||0); }
window.wkCheck=function(){ var s=wkState(), got=null; wkList().forEach(function(c){ if(!got&&!s.done[c.id]&&wkVal(c)>=c.t){ s.done[c.id]=1; S.gems+=30; got=c; } });
 if(got){ save(); var ov=document.createElement('div'); ov.className='pk-ov ach-ov'; ov.innerHTML='<div class="pk-box ach-box"><div class="ach-medal">'+got.e+'</div><small>¡Desafío de la semana cumplido!</small><h2>'+got.n+'</h2><div class="rewpill">💎 +30</div><button class="btn teal">¡Genial!</button></div>';
  document.body.appendChild(ov); try{sWin();burst(120);sayBoth('Weekly challenge complete!','¡Desafío de la semana cumplido!');}catch(e){} ov.querySelector('.btn').onclick=function(){ov.remove();}; try{ var g=document.getElementById('hGems'); if(g)g.textContent=S.gems; }catch(e){} return true; } return false; };
window.wkHTML=function(){ var s=wkState(), d=new Date(), left=(7-((d.getDay()+6)%7)); return '<div class="wk-h">📅 Desafíos de la semana <small>se renuevan en '+left+(left===1?' día':' días')+'</small></div><div class="wk-list">'+wkList().map(function(c){ var v=Math.min(c.t,wkVal(c)), ok=!!s.done[c.id];
  return '<div class="wk'+(ok?' ok':'')+'"><b>'+c.e+'</b><div><span>'+c.n+'</span><i><u style="width:'+Math.round(v/c.t*100)+'%"></u></i></div><em>'+(ok?'✓':v+'/'+c.t)+'</em></div>'; }).join('')+'</div>'; };
window.checkAch=function(){ try{ var on=document.querySelector('.screen.on'); if(!on||on.id!=='s-path')return; if(document.querySelector('.pk-ov'))return; if(window.wkCheck&&wkCheck())return;
  if(!S.troph){ S.troph={}; ACH.forEach(function(a){ S.troph[a.id]=tierOf(a); }); save(); return; } /* primera vez: lo ya logrado queda sin gemas extra */
  var got=null; ACH.forEach(function(a){ var t=tierOf(a), had=S.troph[a.id]==null?-1:S.troph[a.id]; if(!got&&t>had){ S.troph[a.id]=t; a._tier=t; /* dueño 8/12: los trofeos ya no dan gemas */ got=a; } });
  if(got){ save(); if(!QUEUE.length&&!showing){ QUEUE.push(got); pop(); } } }catch(e){} };
window.achGrid=function(){ if(!S.troph)S.troph={}; return '<div class="tr-shelf">'+ACH.map(function(a){ var t=S.troph[a.id]; t=t==null?tierOf(a):t; var v=a.v(), nx=a.t[t+1];
  return '<button class="tr-it'+(t<0?' lock':'')+'" data-id="'+a.id+'">'+cup(t,0,a.e)+'<div class="tr-ped"><img src="img/troph/pedestal.webp" alt=""><span>'+a.n+'</span></div><small class="tr-tier t'+t+'">'+(t>=0?TIERS[t].n:a.e+' Sin trofeo')+'</small>'
   +(nx?'<i class="tr-bar"><u style="width:'+Math.min(100,Math.round(v/nx*100))+'%"></u></i><em>'+v+' / '+nx+'</em>':'<em>¡Máximo! 🏆</em>')+'</button>'; }).join('')+'</div>'; };
window.openAch=function(){ try{sTap();}catch(e){} var n=ACH.filter(function(a){ return (S.troph&&S.troph[a.id]>=0); }).length;
 var ov=document.createElement('div'); ov.className='pk-ov tr-ov';
 ov.innerHTML='<div class="tr-room"><div class="tr-head"><button class="tr-x" id="trX">✕</button><div class="tr-rib"><img src="img/troph/ribbon.webp" alt=""><span>Mis trofeos</span></div></div>'
  +'<p class="tr-sub"><img src="img/troph/cup_bronze.webp" alt=""><img src="img/troph/cup_silver.webp" alt=""><img src="img/troph/cup_gold.webp" alt=""><img src="img/troph/cup_diamond.webp" alt=""><br>Cada trofeo sube de bronce a plata, oro y diamante</p>'
  +achGrid()+'<div class="tr-board">'+wkHTML()+'</div></div>';
 document.body.appendChild(ov); ov.querySelector('#trX').onclick=function(){ov.remove();}; ov.onclick=function(e){ if(e.target===ov)ov.remove(); };
 ov.querySelectorAll('.tr-it').forEach(function(b){ b.onclick=function(){ var a=ACH.find(function(x){return x.id===b.dataset.id;}), t=S.troph[a.id]; t=t==null?-1:t;
  toast(a.e+' '+a.d+': '+a.v()+' '+a.u+'. '+(a.t[t+1]?'Próximo: '+TIERS[t+1].n+' con '+a.t[t+1]+' '+a.u:'¡Ya es de diamante!')); }; }); };
setTimeout(function(){ try{checkAch();}catch(e){} },1500);
})();
