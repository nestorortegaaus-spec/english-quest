/* 🎨 MI HISTORIETA — "crear en vez de responder" (plan de largo plazo, dueño 29/11)
   Elige un fondo, pone SUS mascotas y las figuritas de SU álbum, las mueve con el dedo, y les hace decir frases en inglés
   armadas con los patrones de Frases (PHR) o escritas por ella. ▶️ lee la historieta en voz alta. Se guarda en S.comics (hasta 12).
   Premio: 💎15 la primera historieta guardada de cada día. */
(function(){
var BGS=['meadow','beach','jungle','snow','candy','space','sea','farm','city','desert','fairy','sky','dino','music','nature','adventure'];
var CUR=null, SELI=-1, OV=null;
function ownedPets(){ var out=[]; try{ var h=hData(); h.own.forEach(function(id){ var p=h.pets[id]; if(!p||p.stage===0)return; var src=petArt(id,p.stage)?petArt(id,p.stage)+'_idle.webp':'img/friend_'+id+'.png'; out.push({id:id,src:src,n:friendById(id).n}); }); }catch(e){} if(!out.length)out.push({id:'fox',src:'img/guide/fox_wave.webp',n:'Zorrito'}); return out; }
function ownedStk(){ var a=S.alb||{own:{}}; return Object.keys(a.own||{}).map(function(en){ return {id:en,src:'img/alb/'+String(en).toLowerCase().replace(/[^a-z0-9]+/g,'_')+'.webp'}; }); }
function esc(t){ return String(t).replace(/[<>&"]/g,''); }
function stageHTML(c,mini){ return '<div class="cr-stage'+(mini?' mini':'')+'" style="background-image:url(img/world_'+c.bg+'.jpg)">'+c.items.map(function(it,i){
  return '<div class="cr-it'+(i===SELI&&!mini?' sel':'')+'" data-i="'+i+'" style="left:'+it.x+'%;top:'+it.y+'%;width:'+it.s+'%"><img src="'+it.src+'" alt="" style="'+(it.f?'transform:scaleX(-1)':'')+'">'
   +(it.txt?'<span class="cr-bub'+(it.y<35?' down':'')+'">'+esc(it.txt)+'</span>':'')+'</div>'; }).join('')+'</div>'; }
window.openCreate=function(){ try{sTap();unlockSpeech();}catch(e){} if(OV)OV.remove(); OV=document.createElement('div'); OV.className='cr-ov'; document.body.appendChild(OV); gallery(); };
function close(){ if(OV){OV.remove();OV=null;} }
function gallery(){ var list=S.comics||[];
 OV.innerHTML='<div class="cr-box"><div class="cr-top"><button class="cr-x" id="crX">✕</button><b>🎨 Mis historietas</b></div>'
  +'<button class="btn sun cr-new" id="crNew">✨ Crear una historieta nueva</button>'
  +(list.length?'<div class="cr-gal">'+list.map(function(c,i){ return '<button class="cr-g" data-i="'+i+'">'+stageHTML(c,1)+'</button>'; }).join('')+'</div>':'<p class="cr-empty">Todavía no hiciste ninguna. ¡Creá la primera con tus amigos! 🐾</p>')
  +'</div>';
 OV.querySelector('#crX').onclick=close; OV.querySelector('#crNew').onclick=pickBg;
 OV.querySelectorAll('.cr-g').forEach(function(b){ b.onclick=function(){ var c=JSON.parse(JSON.stringify(list[+b.dataset.i])); c.idx=+b.dataset.i; CUR=c; SELI=-1; editor(); }; }); }
function pickBg(){ OV.innerHTML='<div class="cr-box"><div class="cr-top"><button class="cr-x" id="crX">←</button><b>1️⃣ Elegí el lugar</b></div><div class="cr-bgs">'
  +BGS.map(function(b){ return '<button class="cr-bg" data-b="'+b+'" style="background-image:url(img/world_'+b+'.jpg)"></button>'; }).join('')+'</div></div>';
 OV.querySelector('#crX').onclick=gallery;
 OV.querySelectorAll('.cr-bg').forEach(function(b){ b.onclick=function(){ try{sTap();}catch(e){} CUR={bg:b.dataset.b,items:[]}; SELI=-1; editor(); }; }); }
function editor(){ var pets=ownedPets(), stk=ownedStk(), it=CUR.items[SELI];
 OV.innerHTML='<div class="cr-box ed"><div class="cr-top"><button class="cr-x" id="crX">←</button><b>2️⃣ Armá tu escena</b><button class="cr-play" id="crPlay">▶️</button></div>'
  +stageHTML(CUR)
  +(it?'<div class="cr-tools"><button id="crTalk">💬 Hablar</button><button id="crBig">➕</button><button id="crSmall">➖</button><button id="crFlip">↔️</button><button id="crDel">🗑️</button></div>'
   :'<div class="cr-hint">👆 Tocá un amigo o una figurita para ponerlo. Después arrastralo y tocalo para hacerlo hablar.</div>')
  +'<div class="cr-tray"><small>Tus amigos</small><div>'+pets.map(function(p,i){ return '<button class="cr-add" data-k="p'+i+'"><img src="'+p.src+'" alt=""></button>'; }).join('')+'</div>'
  +(stk.length?'<small>Tus figuritas</small><div>'+stk.map(function(p,i){ return '<button class="cr-add" data-k="s'+i+'"><img src="'+p.src+'" alt=""></button>'; }).join('')+'</div>':'')+'</div>'
  +'<button class="btn teal" id="crSave">💾 Guardar historieta</button></div>';
 OV.querySelector('#crX').onclick=function(){ if(CUR.items.length&&!confirm('¿Salir sin guardar?'))return; gallery(); };
 OV.querySelectorAll('.cr-add').forEach(function(b){ b.onclick=function(){ var k=b.dataset.k, src=(k[0]==='p'?pets:stk)[+k.slice(1)].src; if(CUR.items.length>=8){ toast('Máximo 8 cosas por escena 🙂'); return; }
  CUR.items.push({src:src,x:20+Math.random()*40,y:40+Math.random()*25,s:k[0]==='p'?34:22,f:0,txt:''}); SELI=CUR.items.length-1; try{sTap();}catch(e){} editor(); }; });
 var stage=OV.querySelector('.cr-stage');
 stage.querySelectorAll('.cr-it').forEach(function(el){ drag(el,stage); });
 stage.addEventListener('pointerdown',function(e){ if(e.target===stage){ SELI=-1; editor(); } });
 function T(id,fn){ var b=OV.querySelector('#'+id); if(b)b.onclick=fn; }
 T('crBig',function(){ it.s=Math.min(70,it.s+6); editor(); }); T('crSmall',function(){ it.s=Math.max(10,it.s-6); editor(); });
 T('crFlip',function(){ it.f=it.f?0:1; editor(); }); T('crDel',function(){ CUR.items.splice(SELI,1); SELI=-1; editor(); });
 T('crTalk',talk); T('crPlay',play); T('crSave',save2); }
function drag(el,stage){ var i=+el.dataset.i, sx, sy, ox, oy, mv=false;
 el.addEventListener('pointerdown',function(e){ e.preventDefault(); e.stopPropagation(); var it=CUR.items[i]; sx=e.clientX; sy=e.clientY; ox=it.x; oy=it.y; mv=false; try{el.setPointerCapture(e.pointerId);}catch(_){}
  function mm(ev){ var r=stage.getBoundingClientRect(), dx=(ev.clientX-sx)/r.width*100, dy=(ev.clientY-sy)/r.height*100; if(Math.abs(dx)+Math.abs(dy)>1.5)mv=true; it.x=Math.max(-5,Math.min(95,ox+dx)); it.y=Math.max(-5,Math.min(90,oy+dy)); el.style.left=it.x+'%'; el.style.top=it.y+'%'; }
  function up(){ el.removeEventListener('pointermove',mm); el.removeEventListener('pointerup',up); if(!mv||SELI!==i){ SELI=i; editor(); } }
  el.addEventListener('pointermove',mm); el.addEventListener('pointerup',up); }); }
/* 💬 armar la frase: patrón de Frases + palabra, o escribirla */
function talk(){ var it=CUR.items[SELI], lv=Math.min(5,Math.max(1,S.world||1)), pats=(window.PHR||[]).filter(function(t){ return t.lv<=lv&&!t.two; }).slice(0,40);
 var box=document.createElement('div'); box.className='pk-ov'; box.style.zIndex=75;
 box.innerHTML='<div class="pk-box cr-say"><h2>💬 ¿Qué dice?</h2><p>Elegí cómo empieza la frase</p><div class="cr-pats">'+pats.map(function(t,k){ return '<button data-k="'+k+'">'+t.en.replace('{}','___')+'</button>'; }).join('')+'</div>'
  +'<div class="cr-free"><input id="crIn" maxlength="60" placeholder="✏️ O escribila en inglés"><button class="btn teal" id="crOk">OK</button></div>'
  +(it.txt?'<button class="btn ghost" id="crNo">Sin globito</button>':'')+'<button class="btn ghost" id="crC">Cancelar</button></div>';
 document.body.appendChild(box);
 box.querySelector('#crC').onclick=function(){ box.remove(); }; var no=box.querySelector('#crNo'); if(no)no.onclick=function(){ it.txt=''; box.remove(); editor(); };
 box.querySelector('#crOk').onclick=function(){ var v=box.querySelector('#crIn').value.trim(); if(!v)return; it.txt=v; box.remove(); say(v,0.85); editor(); };
 box.querySelectorAll('.cr-pats button').forEach(function(b){ b.onclick=function(){ var t=pats[+b.dataset.k];
  box.querySelector('.pk-box').innerHTML='<h2>'+t.en.replace('{}','<u>____</u>')+'</h2><p>Elegí la palabra</p><div class="cr-opts">'+t.s.map(function(o,k){ return '<button data-k="'+k+'"><i>'+o[2]+'</i>'+o[0]+'</button>'; }).join('')+'</div><button class="btn ghost" id="crC2">Volver</button>';
  box.querySelector('#crC2').onclick=function(){ box.remove(); talk(); };
  box.querySelectorAll('.cr-opts button').forEach(function(ob){ ob.onclick=function(){ var o=t.s[+ob.dataset.k], txt=t.en.replace('{}',o[0]); it.txt=txt; box.remove(); try{sGood();}catch(e){} say(txt,0.85); toast(o[1]); editor(); }; }); }; }); }
function play(){ var said=CUR.items.filter(function(x){return x.txt;}); if(!said.length){ toast('Tocá un amigo y elegí 💬 Hablar'); return; } var k=0;
 (function nx(){ if(k>=said.length)return; var x=said[k++]; var els=OV.querySelectorAll('.cr-it'); els.forEach(function(e,i){ e.classList.toggle('talk',CUR.items[i]===x); }); say(x.txt,0.85,function(){ setTimeout(nx,300); }); })(); }
function save2(){ if(!CUR.items.length){ toast('Poné al menos un amigo 🐾'); return; } var list=S.comics||(S.comics=[]), c={bg:CUR.bg,items:CUR.items,d:dkey()};
 if(CUR.idx!=null)list[CUR.idx]=c; else { list.unshift(c); if(list.length>12)list.pop(); }
 var gift=S.crDay!==dkey(); if(gift){ S.crDay=dkey(); S.gems=(S.gems||0)+15; }
 try{save();sWin();burst(100);}catch(e){} toast(gift?'💾 ¡Historieta guardada! +💎15':'💾 ¡Historieta guardada!'); CUR=null; SELI=-1; gallery(); }
})();
