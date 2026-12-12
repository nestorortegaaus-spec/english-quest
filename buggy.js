/* 🏖️ BUGGY SPLASH — carreras 3D de buggys en la playa, con poderes para tirarles a los rivales.
   three.js (lib/three.min.js). Arte ChatGPT en img/bug/ (buggys, poderes, objetos) y img/run/ (playa).
   Controles: mantener apretado izquierda/derecha para doblar, botón de poder abajo (o flechas + espacio).
   29/11 (pedido del dueño): carretera más ancha (entran varios buggys lado a lado), lanzador de agua básico desde el
   arranque (botón 💦, sin límite, con recarga corta; si hay un rival al costado dispara de costado), y efecto de choque
   (estrella de impacto, salto y temblor). */
(function(){
var IMG='img/bug/', CLEAN=null;
function bugWords(){ var out=[], seen={};
 try{ var wi=worldInfo(S.world||1); (wi.u||[]).forEach(function(i){ UNITS[i].w.forEach(function(w){ if(/^[a-z]+$/i.test(w.en)&&w.e&&!seen[w.en]){seen[w.en]=1;out.push(w);} }); }); }catch(e){}
 [0,1,2,3,7].forEach(function(i){ if(UNITS[i])UNITS[i].w.forEach(function(w){ if(/^[a-z]+$/i.test(w.en)&&w.e&&!seen[w.en]){seen[w.en]=1;out.push(w);} }); });
 return prioW(out); }
function loadScript(src,cb){ var s=document.createElement('script'); s.src=src; s.onload=cb; s.onerror=function(){ toast('No pude cargar el juego. Probá con internet.'); }; document.head.appendChild(s); }
/* 🏁 pistas: trazado (seed/forma), colores del camino y del piso, horizonte y decorados */
var BTRK=[
 {id:'beach',n:'Playa Splash',e:'🏖️',seed:21,amp:70,bg:'bg_beach.jpg',sky:'#0C8BE9',hz:0.8,fog:0xE6C98C,road:['#D9B57A','#E84A4A','#FFFFFF'],ground:['#EBCB86','#E0BC74','#F5DCA4'],
  deco:[['b_palm',5],['b_palm',5],['b_umbrella',3.2],['b_castle',2.4],['b_rocks',2.4],['o_barrel',1.2]]},
 {id:'meadow',n:'Pradera Loca',e:'🌼',seed:7,amp:95,bg:'bg_meadow.jpg',sky:'#139FFA',hz:0.72,fog:0x9CCF7A,road:['#C9A06A','#FFD36B','#7A4E2A'],ground:['#6CC24A','#5DB33E','#7DD158'],
  deco:[['d_tree',5],['d_tree',5],['d_bush',2],['d_lamp',2],['d_house',3.6],['o_barrel',1.2]]},
 {id:'snow',n:'Pista Helada',e:'❄️',seed:33,amp:110,bg:'bg_snow.jpg',sky:'#0086FD',hz:0.8,fog:0xE4F1FF,road:['#BCD5EE','#3FA9F5','#FFFFFF'],ground:['#F4F9FF','#E3EEFA','#FFFFFF'],ice:1,
  deco:[['s_pine',5],['s_pine',5],['s_snowman',2.6],['s_sled',2.4],['s_igloo',2.8]]},
 {id:'candy',n:'Ruta Dulce',e:'🍭',seed:48,amp:120,bg:'bg_candy.jpg',sky:'#1297FC',hz:0.8,fog:0xFFC2DD,road:['#D99A5B','#E84A4A','#FFFFFF'],ground:['#FFB3D4','#FF9EC6','#FFC8E0'],
  deco:[['c_lolli',4.6],['c_cupcake',2.8],['c_cane',3.2],['c_house',3.6]]},
 {id:'jungle',n:'Selva Salvaje',e:'🐒',seed:63,amp:125,bg:'bg_jungle.jpg',sky:'#2B9BE0',hz:0.82,fog:0x7CBF6A,road:['#B98A5A','#FFD36B','#5A3A22'],ground:['#4FA83A','#3E9530','#62BC48'],
  deco:[['j_palm',5.2],['j_palm',5.2],['j_plant',3],['j_statue',3],['j_toucan',2.8],['o_barrel',1.2]]},
 {id:'desert',n:'Dunas del Oasis',e:'🐪',seed:77,amp:130,bg:'bg_desert.jpg',sky:'#0590FE',hz:0.8,fog:0xF2C66A,road:['#C98A5A','#E84A4A','#FFFFFF'],ground:['#F2C14E','#E5AE3A','#F8D06A'],
  deco:[['de_cactus',4.4],['de_cactus',4.4],['de_palm',5],['de_arch',4],['de_camel',3.2],['o_barrel',1.2]]},
 {id:'space',stars:1,n:'Ruta Galáctica',e:'🚀',seed:91,amp:120,bg:'bg_space.jpg',sky:'#050260',hz:0.8,fog:0x8C5AD8,road:['#4A3A86','#22D3F5','#FF5FCF'],ground:['#9A5FE0','#8A4FD2','#AE78EA'],
  deco:[['sp_crystal',3.6],['sp_crystal',3.6],['sp_rocket',5],['sp_alien',3.2],['sp_dish',4],['o_barrel',1.2]]},
 {id:'dino',n:'Valle Dino',e:'🦖',seed:104,amp:135,bg:'bg_dino.jpg',sky:'#0098FD',hz:0.8,fog:0x9FD67A,road:['#C99A62','#FF8A3D','#FFFFFF'],ground:['#6CC24A','#5DB33E','#7DD158'],
  deco:[['dn_brachio',5],['dn_fern',3.6],['dn_fern',3.6],['dn_nest',2.6],['dn_trice',3],['o_barrel',1.2]]},
 {id:'sea',n:'Arrecife Mágico',e:'🐠',seed:118,amp:125,bg:'bg_sea.jpg',sky:'#1EC8EE',hz:0.82,fog:0x5FD0E0,road:['#EBCF92','#FF7AA8','#FFFFFF'],ground:['#F2D59A','#E8C783','#F8E2B0'],
  deco:[['sea_coral',4],['sea_coral',4],['sea_chest',3],['sea_octopus',3],['sea_turtle',3],['o_barrel',1.2]]},
 {id:'autumn',n:'Bosque de Otoño',e:'🍂',seed:131,amp:130,bg:'bg_autumn.jpg',sky:'#0094F8',hz:0.84,fog:0xE8B25A,road:['#B98A5A','#FF7A2E','#FFFFFF'],ground:['#8FC23E','#7FB234','#A2CF4C'],
  deco:[['au_tree',5],['au_tree',5],['au_pumpkin',2.6],['au_mush',2.8],['au_squirrel',2.4],['o_barrel',1.2]]},
 {id:'castle',n:'Reino del Castillo',e:'🏰',seed:144,amp:140,bg:'bg_castle.jpg',sky:'#0193FA',hz:0.84,fog:0xB8E39A,road:['#D8C8E0','#FF6FB5','#FFFFFF'],ground:['#6CC24A','#5DB33E','#7DD158'],
  deco:[['ca_tower',5],['ca_bush',3],['ca_bush',3],['ca_chest',2.4],['ca_dragon',3],['o_barrel',1.2]]},
 {id:'night',n:'Ciudad de Noche',e:'🌃',seed:157,amp:125,bg:'bg_night.jpg',sky:'#011588',hz:0.84,fog:0x3A3F9A,road:['#5A5F86','#FFD23F','#FFFFFF'],ground:['#3E9A4A','#348A40','#4AAA55'],
  deco:[['nt_tree',5],['nt_tree',5],['nt_lamp',2.4],['nt_house',4],['nt_cart',3],['o_barrel',1.2]]}
];
/* 🛒 tienda (dueño 30/11): pistas nuevas a 1000 💎 cada una; buggys más rápidos con gemas */
var TRK_PRICE=1000;
var BCARS=[{id:'fox',n:'Clásico',sp:1,p:0},{id:'fox_green',n:'Rayo Verde',sp:1.08,p:1500},{id:'fox_blue',n:'Cometa Azul',sp:1.16,p:3000},{id:'fox_gold',n:'Cohete Dorado',sp:1.25,p:5000}];
function bugOwn(i){ var B=S.bug; if(!B.own){ B.own=[]; for(var k=0;k<(B.unl||1);k++)B.own.push(BTRK[k].id); } return B.own.indexOf(BTRK[i].id)>=0; }
function bugCar(){ var c=BCARS.find(function(x){ return x.id===S.bug.car; }); return c&&(S.bug.cars||[]).indexOf(c.id)>=0?c:BCARS[0]; }
var PWN={banana:['banana','banana'],bubble:['bubble','burbuja'],rocket:['rocket','cohete'],wave:['wave','ola']};

window.startBuggy=function(){
 if(CLEAN){ try{CLEAN();}catch(e){} CLEAN=null; }
 var host=gSetup('🏖️ Buggy Splash'); GAME.quiet=true; ARCADE_RET=true;
 if(!S.bug)S.bug={best:0,wins:0}; if(!S.bug.unl)S.bug.unl=1; if(!S.bug.cup)S.bug.cup={}; if(S.bug.sel==null)S.bug.sel=0; gScore('🔮'+(S.crys||0));
 host.innerHTML='<div class="rn-start bg-start"><div class="gs-cover" style="background-image:url(img/ui/cover_buggy.webp)"><h2>Buggy Splash</h2></div>'
  +'<div class="bg-tracks">'+BTRK.map(function(tk,i){ var lock=!bugOwn(i), cup=S.bug.cup[tk.id];
    return '<button class="bg-tr'+(lock?' lock':'')+(S.bug.sel===i?' on':'')+'" data-i="'+i+'" style="background-image:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.45)),url(img/run/'+tk.bg.replace(/\.(jpg|webp)$/,'_s.webp')+')"><b>'+(lock?'🔒':tk.e)+'</b><span>'+tk.n+'</span><small>'+(lock?'🔒 '+TRK_PRICE+' 💎':cup?['','🥇','🥈','🥉'][cup]:'¡Nueva!')+'</small></button>'; }).join('')+'</div>'
  +'<div class="bg-cars-h">🏎️ Buggys <small>Tenés 💎 '+(S.gems||0)+'</small></div><div class="bg-cars">'+BCARS.map(function(c){ var own=c.p===0||(S.bug.cars||[]).indexOf(c.id)>=0, on=bugCar().id===c.id;
    return '<button class="bg-car'+(on?' on':'')+(own?'':' lock')+'" data-c="'+c.id+'"><img src="img/bug/'+c.id+'.webp" alt=""><b>'+c.n+'</b><span>'+'⚡'.repeat(BCARS.indexOf(c)+1)+'</span><small>'+(on?'Elegido ✓':own?'Usar':'💎 '+c.p)+'</small></button>'; }).join('')+'</div>'
  +(S.bug.wins?'<div class="rn-best">🏆 Carreras ganadas: '+S.bug.wins+'</div>':'')
  +'<button class="btn teal" id="bgGo">¡A correr! · 1 🔮</button><button class="btn ghost" onclick="openArcade()">← Volver</button></div>';
 if(window.musicStart)musicStart();
 host.querySelectorAll('.bg-tr').forEach(function(b){ b.onclick=function(){ var i=+b.dataset.i; if(!bugOwn(i)){ if((S.gems||0)<TRK_PRICE){ sBad(); toast('🔒 Te faltan '+(TRK_PRICE-(S.gems||0))+' 💎 para '+BTRK[i].n); return; }
   if(!confirm('¿Comprar la pista '+BTRK[i].n+' por '+TRK_PRICE+' 💎?'))return; S.gems-=TRK_PRICE; S.bug.own.push(BTRK[i].id); S.bug.sel=i; save(); try{sWin();burst(80);}catch(e){} toast('🏁 ¡'+BTRK[i].n+' es tuya!'); startBuggy(); return; } S.bug.sel=i; save(); sTap(); host.querySelectorAll('.bg-tr').forEach(function(x){x.classList.toggle('on',x===b);}); }; });
 host.querySelectorAll('.bg-car').forEach(function(b){ b.onclick=function(){ var c=BCARS.find(function(x){return x.id===b.dataset.c;}); if(!S.bug.cars)S.bug.cars=[];
   if(c.p>0&&S.bug.cars.indexOf(c.id)<0){ if((S.gems||0)<c.p){ sBad(); toast('Te faltan '+(c.p-(S.gems||0))+' 💎 para '+c.n); return; } if(!confirm('¿Comprar '+c.n+' por '+c.p+' 💎?'))return; S.gems-=c.p; S.bug.cars.push(c.id); try{sWin();burst(80);}catch(e){} toast('🏎️ ¡'+c.n+' es tuyo!'); }
   S.bug.car=c.id; save(); sTap(); startBuggy(); }; });
 document.getElementById('bgGo').onclick=function(){
  if((S.crys||0)<1){ sBad(); toast('Necesitás 🔮. ¡Estudiá un poco para ganar cristales!'); return; }
  sTap(); if(window.musicStop)musicStop(); host.innerHTML='<div class="rn-load">Cargando… 🏖️</div>';
  if(window.THREE)play(host); else loadScript('lib/three.min.js',function(){ play(host); }); };
};

function canvasTex(w,h,draw){ var c=document.createElement('canvas'); c.width=w; c.height=h; draw(c.getContext('2d'),w,h); var t=new THREE.CanvasTexture(c); t.encoding=THREE.sRGBEncoding; t.anisotropy=4; return t; }

function play(host){
 var T=THREE;
 var names=['fox','fox_green','fox_blue','fox_gold','panda','koala','lion','bunny','r_fox','rb_fox','r_fox_green','rb_fox_green','r_fox_blue','rb_fox_blue','r_fox_gold','rb_fox_gold','r_panda','rb_panda','r_koala','rb_koala','r_lion','rb_lion','r_bunny','rb_bunny','p_box','p_banana','p_bubble','p_rocket','o_wave','o_finish','o_barrel','o_sign'];
 var TK=BTRK[bugOwn(S.bug.sel||0)?(S.bug.sel||0):0], CAR=bugCar(); var deco=TK.deco.map(function(d){return d[0];}).filter(function(n,i,a){return a.indexOf(n)===i&&n.indexOf('o_')!==0;});
 var TX={}, IM={}, left=names.length+deco.length, ldr=new T.TextureLoader();
 function done(){ if(--left===0)start(); }
 names.forEach(function(n){ ldr.load(IMG+n+'.webp',function(t){ t.encoding=T.sRGBEncoding; t.anisotropy=4; TX[n]=t; IM[n]=t.image; done(); },undefined,done); });
 deco.forEach(function(n){ ldr.load('img/run/'+n+'.webp',function(t){ t.encoding=T.sRGBEncoding; TX[n]=t; IM[n]=t.image; done(); },undefined,done); });

 function start(){
  if(!GAME.on)return;
  S.crys--; save(); gScore('🔮'+S.crys); document.getElementById('gTitle').textContent=TK.e+' Buggy Splash · '+TK.n;
  host.innerHTML='<div class="rn-wrap bg-wrap" id="bgW"><div class="rn-hud"><span id="bgLap">Vuelta 1/3</span><span id="bgPos">5°</span></div>'
   +'<div class="rn-ask" id="bgAsk"></div><div class="rn-big" id="bgBig"></div><div class="rn-hitfx" id="bgHit"></div>'
   +'<div class="bg-gp" id="bgGp"><div class="bg-gpL" id="bgGpL"><img src="'+IMG+'pad_l.webp" alt="" draggable="false"><i class="bg-gl" id="bgGl"></i><i class="bg-gl" id="bgGr"></i><i class="bg-knob" id="bgKnob"></i></div>'
   +'<div class="bg-gpR" id="bgGpR"><img src="'+IMG+'pad_r.webp" alt="" draggable="false"><b class="bg-ab sh" id="bgSh"><em id="bgShN"></em></b><b class="bg-ab pw" id="bgPw"></b><b class="bg-ab tb" id="bgTb"></b><b class="bg-ab at" id="bgFire"></b></div></div></div>';
  var wrap=document.getElementById('bgW'), W=wrap.clientWidth||360, H=wrap.clientHeight||600;
  var R=new T.WebGLRenderer({antialias:true,alpha:true}); R.setClearColor(0,0); R.setPixelRatio(Math.min(2,window.devicePixelRatio||1)); R.setSize(W,H); R.outputEncoding=T.sRGBEncoding;
  wrap.insertBefore(R.domElement,wrap.firstChild);
  var scene=new T.Scene(); scene.fog=new T.Fog(TK.fog,60,170);
  var asp=W/H, cam=new T.PerspectiveCamera(asp<0.75?62:48,asp,0.1,600);
  scene.add(new T.HemisphereLight(0xffffff,0xC9A66B,1.05)); var sun=new T.DirectionalLight(0xfff3d6,0.5); sun.position.set(-3,8,4); scene.add(sun);
  wrap.style.background='url(img/run/'+TK.bg+') repeat-x, '+(TK.stars?skyStars(TK.sky,W,H):'linear-gradient('+TK.sky+','+TK.sky+')');

  /* --- pista: circuito cerrado con curvas --- */
  var rnd=rng(TK.seed), CP=[], NC=14; for(var i=0;i<NC;i++){ var a=i/NC*Math.PI*2, r=120+(rnd()-.5)*TK.amp+(i%3===0?30:0); CP.push(new T.Vector3(Math.cos(a)*r*1.25,0,Math.sin(a)*r)); }
  var curve=new T.CatmullRomCurve3(CP,true,'centripetal'), NP=900, PTS=curve.getSpacedPoints(NP), L=curve.getLength(), seg=L/NP, HW=9.5;
  var TAN=[], NRM=[], CUR=[];
  for(var k=0;k<NP;k++){ var p0=PTS[k], p1=PTS[(k+1)%NP], t=new T.Vector3().subVectors(p1,p0).normalize(); TAN.push(t); NRM.push(new T.Vector3(-t.z,0,t.x)); }
  for(var k2=0;k2<NP;k2++){ var a0=Math.atan2(TAN[k2].z,TAN[k2].x), a1=Math.atan2(TAN[(k2+4)%NP].z,TAN[(k2+4)%NP].x), da=a1-a0; while(da>Math.PI)da-=2*Math.PI; while(da<-Math.PI)da+=2*Math.PI; CUR.push(da/(4*seg)); }
  function wrapT(t){ t%=L; return t<0?t+L:t; }
  function at(t,d,out){ t=wrapT(t); var f=t/seg, i0=Math.floor(f)%NP, i1=(i0+1)%NP, u=f-Math.floor(f); out=out||new T.Vector3();
   out.lerpVectors(PTS[i0],PTS[i1],u); var n=NRM[i0]; out.x+=n.x*d; out.z+=n.z*d; return out; }
  function curvAt(t){ return CUR[Math.floor(wrapT(t)/seg)%NP]; }
  /* camino de arena mojada con huellas y bordes de soga y conchitas */
  var roadTex=canvasTex(256,256,function(c,w,h){ c.fillStyle=TK.road[0]; c.fillRect(0,0,w,h); var r=rng(4);
   for(var i=0;i<400;i++){ c.fillStyle=r()<.5?'rgba(160,120,60,.25)':'rgba(255,240,210,.35)'; c.beginPath(); c.arc(r()*w,r()*h,1+r()*2.5,0,7); c.fill(); }
   c.fillStyle='rgba(120,85,40,.22)'; [w*.3,w*.36,w*.64,w*.7].forEach(function(x){ for(var y=0;y<h;y+=10)c.fillRect(x,y,6,6); });
   c.fillStyle=TK.road[2]; c.fillRect(0,0,12,h); c.fillRect(w-12,0,12,h); for(var y2=0;y2<h;y2+=32){ c.fillStyle=TK.road[1]; c.fillRect(0,y2,12,16); c.fillRect(w-12,y2+16,12,16); } });
  roadTex.wrapS=roadTex.wrapT=T.RepeatWrapping;
  var pos=[], uv=[], idx=[], v=0;
  for(var k3=0;k3<=NP;k3++){ var kk=k3%NP, p=PTS[kk], n=NRM[kk]; pos.push(p.x-n.x*HW,0.02,p.z-n.z*HW, p.x+n.x*HW,0.02,p.z+n.z*HW); uv.push(0,v,1,v); v+=seg/12; if(k3<NP){ var b=k3*2; idx.push(b,b+2,b+1, b+1,b+2,b+3); } }
  var rg=new T.BufferGeometry(); rg.setAttribute('position',new T.Float32BufferAttribute(pos,3)); rg.setAttribute('uv',new T.Float32BufferAttribute(uv,2)); rg.setIndex(idx); rg.computeVertexNormals();
  scene.add(new T.Mesh(rg,new T.MeshLambertMaterial({map:roadTex,side:T.DoubleSide})));
  var sandTex=canvasTex(256,256,function(c,w,h){ c.fillStyle=TK.ground[0]; c.fillRect(0,0,w,h); var r=rng(8); for(var i=0;i<700;i++){ c.fillStyle=r()<.5?TK.ground[1]:TK.ground[2]; c.fillRect(r()*w,r()*h,3,3); }
   var cols=['#FF9A3C','#FFFFFF','#FF8DC7']; for(var q=0;q<6;q++){ var x=r()*w,y=r()*h; c.fillStyle=cols[q%3]; c.beginPath(); c.arc(x,y,4,Math.PI,0); c.fill(); } });
  sandTex.wrapS=sandTex.wrapT=T.RepeatWrapping; sandTex.repeat.set(70,70);
  var sand=new T.Mesh(new T.PlaneGeometry(900,900),new T.MeshLambertMaterial({map:sandTex})); sand.rotation.x=-Math.PI/2; scene.add(sand);

  function spr(name,w,h){ var s=new T.Sprite(new T.SpriteMaterial({map:TX[name],transparent:true,alphaTest:0.04})); s.center.set(0.5,0); s.scale.set(w,h||w*IM[name].height/IM[name].width,1); scene.add(s); return s; }
  /* decoración a los costados, carteles en las curvas, arco de llegada */
  var P0=new T.Vector3();
  for(var t0=8;t0<L;t0+=9){ for(var sd=-1;sd<=1;sd+=2){ if(rnd()<0.35)continue; var dd=TK.deco[(rnd()*TK.deco.length)|0], nm=dd[0], sz=dd[1];
    var s=spr(nm,sz); at(t0+rnd()*4,sd*(HW+5+rnd()*9),P0); s.position.copy(P0); } }
  for(var t1=0;t1<L;t1+=30){ var c1=curvAt(t1+25); if(Math.abs(c1)>0.012){ var sg=spr('o_sign',2.6); at(t1,-Math.sign(c1)*(HW+1.6),P0); sg.position.copy(P0); if(c1<0)sg.scale.x*=-1; } }
  var fin=spr('o_finish',HW*2+3); at(2,0,P0); fin.position.copy(P0);

  var dizzyTex=canvasTex(128,64,function(c){ c.font='40px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('💫',22,32); c.fillText('⭐',64,22); c.fillText('💫',106,32); });
  var dustTex=canvasTex(64,64,function(c){ var g=c.createRadialGradient(32,32,2,32,32,30); g.addColorStop(0,'rgba(255,252,245,.95)'); g.addColorStop(0.5,'rgba(245,230,205,.6)'); g.addColorStop(1,'rgba(235,215,180,0)'); c.fillStyle=g; c.fillRect(0,0,64,64); });
  function dust(p,n){ for(var i=0;i<n;i++){ var s=new T.Sprite(new T.SpriteMaterial({map:dustTex,transparent:true,depthWrite:false})); s.scale.set(1.2,1.2,1); s.position.set(p.x+(Math.random()-.5)*1.5,p.y+0.4,p.z+(Math.random()-.5)*1.5); scene.add(s); fx.push({s:s,vx:(Math.random()-.5)*3,vy:1.5+Math.random()*2,vz:(Math.random()-.5)*3,life:0.8,grow:1}); } }
  /* --- corredores --- */
  var OWN=ownedFriends(); /* panda y conejita son amigos de la Casa: si todavía no los tiene, corre otro koala/león */
  var racers=[{id:CAR.id,me:1},{id:OWN.indexOf('panda')>=0?'panda':'koala',ai:0.97},{id:'koala',ai:1.0},{id:'lion',ai:1.03},{id:OWN.indexOf('bunny')>=0?'bunny':'lion',ai:0.99}];
  racers.forEach(function(r,i){ var g=[4,0,1,2,3][i]; r.t=-3-g*4; r.d=[0,-3.4,3.4,-6.4,6.4][i]; r.shootT=4+Math.random()*5; r.cool=0; r.sp=0; r.lap=-1; r.prog=r.t; r.spin=0; r.trap=0; r.slow=0; r.item=null; r.itemT=0; r.s=spr(r.id,2.7);
   r.bub=spr('p_bubble',3.2); r.bub.visible=false; r.hop=0; r.dz=0; r.dzS=new T.Sprite(new T.SpriteMaterial({map:dizzyTex,transparent:true,depthTest:false})); r.dzS.scale.set(2,1,1); r.dzS.visible=false; scene.add(r.dzS); r.wd=(rnd()-.5)*9; });
  var me=racers[0], MAX=30, objs=[], ended=false, started=false, steer=0, keyL=false, keyR=false, t=0, place=5, words=0, wrongs=0, boxRow=null, LAPS=3;

  function big(txt,ms){ var b=document.getElementById('bgBig'); if(!b)return; b.innerHTML=txt; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); clearTimeout(b._t); b._t=setTimeout(function(){b.classList.remove('on');},ms||1300); }
  function pwBtn(){ var b=document.getElementById('bgPw'); if(!b)return; if(me.item){ b.innerHTML='<img src="'+IMG+(me.item==='wave'?'o_wave':'p_'+me.item)+'.webp">'; b.classList.add('on'); b.classList.remove('off'); } else { b.innerHTML=''; b.classList.remove('on'); b.classList.add('off'); } }

  /* --- cajas de palabras: la voz pide una palabra; la caja correcta da un poder --- */
  var pool=bugWords(), wi=0, ROWS=[0.18,0.43,0.68,0.9].map(function(f){return f*L;});
  var labTex={}; function wordTex(w){ if(labTex[w.en])return labTex[w.en]; return labTex[w.en]=canvasTex(256,128,function(c,cw,ch){ c.fillStyle='rgba(255,255,255,.95)'; c.beginPath(); c.roundRect?c.roundRect(4,4,cw-8,ch-8,26):c.rect(4,4,cw-8,ch-8); c.fill(); c.font='58px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(w.e,cw/2,ch/2+2); }); }
  function makeRow(t0){ var w=pool[wi++%pool.length], others=shuffle(pool.filter(function(x){return x!==w;})).slice(0,2), ws=shuffle([w].concat(others)), row={t:t0,w:w,boxes:[],said:false,done:false};
   ws.forEach(function(x,i){ var d=(i-1)*5.6, b=spr('p_box',2.2), lb=new T.Sprite(new T.SpriteMaterial({map:wordTex(x),transparent:true})); lb.center.set(0.5,0); lb.scale.set(3.2,1.6,1); scene.add(lb);
    at(t0,d,P0); b.position.copy(P0); b.position.y=0.3; lb.position.copy(P0); lb.position.y=2.7; row.boxes.push({w:x,d:d,s:b,lb:lb,y0:0.3}); });
   return row; }
  var rows=ROWS.map(makeRow);
  /* 🔮 burbujas de poder en la pista: al pasar por encima dan un poder, un escudo o recargan el turbo (dueño 30/11) */
  var orbTex=canvasTex(128,128,function(c){ var g=c.createRadialGradient(50,44,6,64,64,60); g.addColorStop(0,'#FFFFFF'); g.addColorStop(0.3,'#FFE680'); g.addColorStop(0.65,'#FF7AD9'); g.addColorStop(1,'rgba(150,80,255,0)'); c.fillStyle=g; c.beginPath(); c.arc(64,64,60,0,7); c.fill();
   c.font='bold 60px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle='#fff'; c.strokeStyle='#8A3FD0'; c.lineWidth=6; c.strokeText('?',64,68); c.fillText('?',64,68); });
  var orbs=[]; for(var ot=40;ot<L-20;ot+=52){ if(ROWS.some(function(rt){ return Math.abs(rt-ot)<14; }))continue; for(var oi=0;oi<2;oi++){ var od=(rnd()-.5)*2*(HW-2), os=new T.Sprite(new T.SpriteMaterial({map:orbTex,transparent:true,depthWrite:false})); os.scale.set(1.7,1.7,1); scene.add(os); at(ot+oi*6,od,P0); os.position.copy(P0); os.position.y=1; orbs.push({t:ot+oi*6,d:od,s:os,off:0}); } }
  function orbGet(r,o){ o.off=7; o.s.visible=false; for(var q=0;q<8;q++)burstAt(o.s.position);
   if(!r.me){ if(!r.item){ r.item=pickR(['banana','bubble','rocket']); r.itemT=1+Math.random()*3; } return; }
   var opts=[]; if(!me.item)opts.push('item','item'); if(shN<3)opts.push('shield'); if(tbCd>0)opts.push('turbo'); if(!opts.length)opts=['shield']; var k=pickR(opts);
   if(k==='item'){ me.item=pickR(['banana','bubble','rocket','wave']); pwBtn(); big('⚡ '+PWN[me.item][0]+'!',800); say(PWN[me.item][0]); }
   if(k==='shield'){ shN=Math.min(3,shN+1); big('🛡️ +1',700); say('Shield'); } if(k==='turbo'){ tbCd=0; big('⏩ Turbo!',700); say('Turbo'); }
   SFX.power(); gpHud(); }
  function resetRow(r){ r.boxes.forEach(function(b){ scene.remove(b.s); scene.remove(b.lb); }); var nr=makeRow(r.t); rows[rows.indexOf(r)]=nr; }

  /* --- poderes --- */
  function ahead(r){ var best=null, bd=1e9; racers.forEach(function(o){ if(o===r)return; var dd=o.prog-r.prog; if(dd>0&&dd<bd){bd=dd;best=o;} }); return best; }
  function usePower(r){ var k=r.item; if(!k)return; r.item=null; if(r.me){ pwBtn(); sayBoth(PWN[k][0],PWN[k][1]); }
   if(k==='banana'){ var o={k:'banana',t:r.t-3,d:r.d,s:spr('p_banana',1.3),life:30,owner:r}; objs.push(o); if(r.me)SFX.lane(-1); }
   else if(k==='bubble'||k==='rocket'){ var tg=ahead(r); var o2={k:k,t:r.t+2,d:r.d,s:spr(k==='bubble'?'p_bubble':'p_rocket',k==='bubble'?1.6:1.5),life:6,owner:r,tg:tg,sp:Math.max(r.sp,20)+26}; o2.s.position.y=0.6; objs.push(o2); if(r.me)(k==='rocket'?SFX.turbo:SFX.whoosh)(); }
   else if(k==='wave'){ var o3={k:'wave',t:r.t+4,d:0,s:spr('o_wave',HW*2),life:3,owner:r,sp:Math.max(r.sp,20)+18,hit:[]}; o3.s.material.opacity=0.85; objs.push(o3); if(r.me)SFX.whoosh(); } }
  /* 💦 lanzador de agua básico: hacia adelante, o de costado si hay un rival al lado */
  var waterTex=canvasTex(64,64,function(c){ var g=c.createRadialGradient(26,24,3,32,32,30); g.addColorStop(0,'#FFFFFF'); g.addColorStop(0.25,'#8FE3FF'); g.addColorStop(0.8,'#2E9BEA'); g.addColorStop(1,'rgba(46,155,234,0)'); c.fillStyle=g; c.beginPath(); c.arc(32,32,30,0,7); c.fill(); });
  var bamTex=canvasTex(128,128,function(c){ c.translate(64,64); c.fillStyle='#FF8A2A'; c.beginPath(); for(var i=0;i<20;i++){ var a=i/20*Math.PI*2, rr=i%2?28:60; c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } c.closePath(); c.fill();
   c.fillStyle='#FFE45C'; c.beginPath(); for(var j=0;j<20;j++){ var a2=j/20*Math.PI*2+0.1, r2=j%2?18:42; c.lineTo(Math.cos(a2)*r2,Math.sin(a2)*r2); } c.closePath(); c.fill(); c.fillStyle='#FFFFFF'; c.beginPath(); c.arc(0,0,12,0,7); c.fill(); });
  var shots=[], bams=[];
  function bam(p,size){ var s=new T.Sprite(new T.SpriteMaterial({map:bamTex,transparent:true,depthWrite:false,depthTest:false})); s.position.set(p.x,p.y+1,p.z); s.scale.set(0.5,0.5,1); scene.add(s); bams.push({s:s,life:0.45,max:size||3.2}); }
  function shoot(r){ if(!started||ended||r.cool>0||r.trap>0)return false; r.cool=r.me?0.55:2.2;
   var side=null; racers.forEach(function(o){ if(o===r||side)return; if(Math.abs(wrapT(o.t)-wrapT(r.t))<3.2&&Math.abs(o.d-r.d)>1.4&&Math.abs(o.d-r.d)<9)side=o; });
   var sh={t:r.t+(side?0:2),d:r.d,vt:side?r.sp:Math.max(r.sp,15)+28,vd:side?Math.sign(side.d-r.d)*26:0,life:side?0.6:1.4,owner:r,s:new T.Sprite(new T.SpriteMaterial({map:waterTex,transparent:true,depthWrite:false}))};
   sh.s.scale.set(1.4,1.4,1); scene.add(sh.s); shots.push(sh);
   if(r.me){ tone(700,.06,'sine',.08,0); tone(950,.05,'sine',.06,.04); var fb=document.getElementById('bgFire'); if(fb){ fb.classList.remove('cd'); void fb.offsetWidth; fb.classList.add('cd'); } } return true; }
  function updShots(dt){ shots.forEach(function(o){ if(o.dead)return; o.life-=dt; o.t+=o.vt*dt; o.d+=o.vd*dt; at(o.t,o.d,V); o.s.position.set(V.x,0.9+Math.sin(o.life*20)*0.08,V.z);
    racers.forEach(function(r){ if(o.dead||r===o.owner)return; if(Math.abs(wrapT(r.t)-wrapT(o.t))<1.6&&Math.abs(r.d-o.d)<1.5){ o.dead=true; hitRacer(r,'splash'); } });
    if(o.life<=0||Math.abs(o.d)>HW+6)o.dead=true; if(o.dead){ scene.remove(o.s); if(o.life>0)for(var q=0;q<4;q++)burstAt(o.s.position,0x8FE3FF); } });
   shots=shots.filter(function(o){ return !o.dead; });
   bams.forEach(function(b){ b.life-=dt; var k=1-b.life/0.45; var sc=0.6+k*b.max; b.s.scale.set(sc,sc,1); b.s.material.opacity=Math.max(0,b.life/0.3); b.s.material.rotation+=dt*3; if(b.life<=0)scene.remove(b.s); });
   bams=bams.filter(function(b){ return b.life>0; }); }
  var lastPlace=0;
  function hitRacer(r,how){ r.lookT=Math.max(r.lookT||0,0.9); if(r.trap>0||r.spin>0)return; if(r.shieldT>0){ for(var q9=0;q9<6;q9++)burstAt(r.s.position,0x9FE3FF); if(r.me)big('🛡️ ¡Bloqueado!',600); return; }
   if(how==='splash'){ r.spin=0.55; r.hop=0.35; r.sp*=0.6; for(var q0=0;q0<10;q0++)burstAt(r.s.position,0x8FE3FF); bam(r.s.position,2.2);
    if(r.me){ SFX.hit(); cam.userData.shake=0.3; big('💦 ¡Splash!',700); } else tone(620,.06,'triangle',.07,0); return; }
   if(how==='bubble'){ r.trap=1.7; r.bub.visible=true; } else { r.spin=1.2; r.hop=0.55; } r.sp*=0.35; r.dz=1.6; r.dzS.visible=true;
   for(var q=0;q<10;q++)burstAt(r.s.position,how==='wave'?0x9FE3FF:null); dust(r.s.position,8);
   if(r.me){ SFX.hit(); cam.userData.shake=0.5; var fl=document.getElementById('bgHit'); if(fl){fl.classList.remove('on');void fl.offsetWidth;fl.classList.add('on');} big(how==='bubble'?'🫧 ¡Atrapado!':how==='wave'?'🌊 ¡Ola!':'💥 ¡Uy!',900); if(navigator.vibrate)try{navigator.vibrate([60,40,90]);}catch(e){} }
   else { tone(500,.08,'triangle',.08,0); } }

  /* --- controles --- */
  function hold(el,on){ ['touchstart','mousedown'].forEach(function(ev){ el.addEventListener(ev,function(e){ e.preventDefault(); on(true); },{passive:false}); }); ['touchend','touchcancel','mouseup','mouseleave'].forEach(function(ev){ el.addEventListener(ev,function(){ on(false); }); }); }
  /* 🎮 gamepad (arte del dueño 30/11, img/bug/pad.webp 1202x351): cruceta para doblar · 🛡️ escudo (2 por carrera) · ⚡ poder de la caja ·
     ⏩ turbo (2 s, recarga 6 s) · 💥 chorro de agua */
  var gp=document.getElementById('bgGp'), gpT={}, shN=2, shT=0, tbT=0, tbCd=0;
  /* 🕹️ cruceta grande + palanca en el medio (dueño 30/11): tocar el centro y arrastrar = palanca analógica; tocar las flechas = botones */
  var gL=document.getElementById('bgGpL'), gR=document.getElementById('bgGpR'), knob=document.getElementById('bgKnob'), joyA=null, joyId=null;
  function lpt(cx,cy){ var r=gL.getBoundingClientRect(); return {x:(cx-r.left)/r.width*384, y:(cy-r.top)/r.height*351, k:r.width/384}; }
  function joyMove(cx,cy){ var q=lpt(cx,cy), dx=q.x-200, dy=q.y-160, m=Math.min(110,Math.hypot(dx,dy)), a=Math.atan2(dy,dx), kx=Math.cos(a)*m, ky=Math.sin(a)*m;
   knob.style.transform='translate(calc(-50% + '+(kx*q.k)+'px),calc(-50% + '+(ky*q.k)+'px))'; joyA=Math.max(-1,Math.min(1,kx/90)); if(Math.abs(joyA)<0.12)joyA=0; }
  function joyEnd(){ joyA=null; joyId=null; knob.style.transform=''; knob.classList.remove('on'); }
  function gpZone(cx,cy){ var q=lpt(cx,cy), dx=q.x-200, dy=q.y-160; if(dx*dx+dy*dy<190*190){ if(dx*dx+dy*dy<62*62)return 'joy'; return dx<0?'l':'r'; }
   var r=gR.getBoundingClientRect(), x=(cx-r.left)/r.width*460+742, y=(cy-r.top)/r.height*351;
   var B=[['sh',880,90],['pw',1035,90],['tb',850,225],['at',1010,225]]; for(var i=0;i<4;i++){ var b=B[i]; if((x-b[1])*(x-b[1])+(y-b[2])*(y-b[2])<88*88)return b[0]; } return null; }
  function gpSteer(){ keyL=false; keyR=false; for(var k in gpT){ if(gpT[k]==='l')keyL=true; if(gpT[k]==='r')keyR=true; } document.getElementById('bgGl').classList.toggle('on',keyL); document.getElementById('bgGr').classList.toggle('on',keyR); }
  function gpPress(z){ if(!z||z==='l'||z==='r')return; var el=document.getElementById({sh:'bgSh',pw:'bgPw',tb:'bgTb',at:'bgFire'}[z]); if(el){ el.classList.add('hit'); setTimeout(function(){ el.classList.remove('hit'); },160); }
   if(z==='sh')shieldUp(); if(z==='pw'&&started&&!ended)usePower(me); if(z==='tb')turboUp(); if(z==='at')shoot(me); }
  gp.addEventListener('touchstart',function(e){ e.preventDefault(); [].forEach.call(e.changedTouches,function(t){ var z=gpZone(t.clientX,t.clientY); if(z==='joy'){ joyId=t.identifier; knob.classList.add('on'); joyMove(t.clientX,t.clientY); return; } gpT[t.identifier]=z; gpPress(z); }); gpSteer(); },{passive:false});
  gp.addEventListener('touchmove',function(e){ e.preventDefault(); [].forEach.call(e.changedTouches,function(t){ if(t.identifier===joyId){ joyMove(t.clientX,t.clientY); return; } var o=gpT[t.identifier]; if(o==='l'||o==='r'||o==null){ var z=gpZone(t.clientX,t.clientY); if(z==='l'||z==='r'||z==null)gpT[t.identifier]=z; } }); gpSteer(); },{passive:false});
  ['touchend','touchcancel'].forEach(function(n){ gp.addEventListener(n,function(e){ [].forEach.call(e.changedTouches,function(t){ if(t.identifier===joyId)joyEnd(); delete gpT[t.identifier]; }); gpSteer(); }); });
  var mJoy=false; gp.addEventListener('mousedown',function(e){ var z=gpZone(e.clientX,e.clientY); if(z==='joy'){ mJoy=true; knob.classList.add('on'); joyMove(e.clientX,e.clientY); return; } gpT.m=z; gpPress(z); gpSteer(); });
  window.addEventListener('mousemove',function(e){ if(mJoy)joyMove(e.clientX,e.clientY); }); window.addEventListener('mouseup',function(){ if(mJoy){ mJoy=false; joyEnd(); } if(gpT.m!==undefined){ delete gpT.m; gpSteer(); } });
  var shieldTex=canvasTex(128,128,function(c){ var g=c.createRadialGradient(64,64,30,64,64,62); g.addColorStop(0,'rgba(120,210,255,0)'); g.addColorStop(0.7,'rgba(120,210,255,.25)'); g.addColorStop(0.92,'rgba(190,240,255,.9)'); g.addColorStop(1,'rgba(190,240,255,0)'); c.fillStyle=g; c.fillRect(0,0,128,128); });
  var shS=new T.Sprite(new T.SpriteMaterial({map:shieldTex,transparent:true,depthWrite:false})); shS.visible=false; scene.add(shS);
  function gpHud(){ var n=document.getElementById('bgShN'); if(n)n.textContent=shN; document.getElementById('bgSh').classList.toggle('off',shN<1||shT>0); document.getElementById('bgTb').classList.toggle('off',tbCd>0); }
  function shieldUp(){ if(!started||ended||shN<1||shT>0)return; shN--; shT=5; me.shieldT=5; shS.visible=true; SFX.power(); say('Shield!'); big('🛡️ Shield!',800); gpHud(); }
  function turboUp(){ if(!started||ended||tbCd>0)return; tbT=2; tbCd=6; me.turbo=2; SFX.turbo(); say('Turbo!'); big('⏩ Turbo!',700); gpHud(); }
  gpHud(); pwBtn();
  function onKey(e){ if(!GAME.on)return; var dn=e.type==='keydown'; if(e.key==='ArrowLeft')keyL=dn; else if(e.key==='ArrowRight')keyR=dn; else if(dn&&e.key==='ArrowUp')usePower(me); else if(dn&&e.key===' ')shoot(me); }
  window.addEventListener('keydown',onKey); window.addEventListener('keyup',onKey);
  window.__bug={joy:function(){return joyA;},orbs:function(){return orbs;},CAR:CAR,me:me,racers:racers,rows:rows,L:L,keys:function(l,r){keyL=l;keyR=r;},use:function(){usePower(me);},shoot:function(){return shoot(me);},objs:objs,st:function(){return {place:place,ended:ended,started:started,lap:me.lap,words:words};}};

  var newTrk=null; function end(){ if(ended)return; ended=true; /* los juegos de la Sala ya son el premio: no dan gemas */ if(place===1)S.bug.wins=(S.bug.wins||0)+1; var ti=BTRK.indexOf(TK); if(place<=3){ if(!S.bug.cup[TK.id]||place<S.bug.cup[TK.id])S.bug.cup[TK.id]=place;  } save();
   say(place===1?'You win!':'Finish!'); if(place<=3){sWin();burst(200);}
   setTimeout(function(){ if(!GAME.on)return; GAME.stop(); var b=document.getElementById('rewBody');
    b.innerHTML='<div class="chest">'+(['','🥇','🥈','🥉'][place]||'🏁')+'</div><h2>'+(place===1?'¡Ganaste la carrera!':place<=3?'¡Llegaste '+place+'°! ¡Al podio!':'Llegaste '+place+'°')+'</h2>'
     +''+'<div class="rn-res"><div><b>'+place+'°</b><span>puesto</span></div><div><b>'+words+'</b><span>palabras</span></div></div><div class="rewpill">🔮 Te quedan '+(S.crys||0)+'</div>'
     +((S.crys||0)>0?'<button class="btn teal" onclick="startBuggy()">Otra carrera · 1 🔮</button><div style="height:8px"></div>':'<p style="font-size:13px">Estudiá para ganar más 🔮</p>')
     +'<button class="btn ghost" onclick="openArcade()">Volver a la Sala de Juegos</button>';
    show('s-reward'); },1500); }

  var V=new T.Vector3(), V2=new T.Vector3(), last=0;
  function update(dt){ t+=dt;
   racers.forEach(function(r){
    var c=curvAt(r.t+6); if(r.cool>0)r.cool-=dt;
    if(r.trap>0){ r.trap-=dt; r.sp=Math.max(0,r.sp-40*dt); if(r.trap<=0)r.bub.visible=false; }
    if(r.spin>0)r.spin-=dt;
    if(r.me){ if(shT>0){ shT-=dt; r.shieldT=shT; var ss=3.6+Math.sin(t*8)*0.15; shS.scale.set(ss,ss,1); shS.material.opacity=shT<1.2&&Math.floor(t*8)%2?0.3:1; if(shT<=0){ shS.visible=false; gpHud(); } }
     if(tbT>0){ tbT-=dt; if(Math.random()<0.7)dust(r.s.position,1); } if(tbCd>0){ tbCd-=dt; if(tbCd<=0)gpHud(); } }
    var top=MAX*(r.me?(tbT>0?1.5:1)*CAR.sp:r.ai)*(r.spin>0?0.4:1)*(r.trap>0?0:1);
    if(!started)top=0;
    if(r.me){ var tgt=joyA!==null?joyA:(keyR?1:0)-(keyL?1:0); steer+=(tgt-steer)*Math.min(1,dt*8); r.d+=steer*dt*14; r.d-=c*r.sp*r.sp*dt*(TK.ice?0.028:0.022); }
    else { /* IA: línea de carrera + esquivar + empujoncito si queda lejos */
     var line=-Math.sign(c)*Math.min(6,Math.abs(c)*300)+r.wd; r.d+=(line-r.d)*dt*1.3;
     var gap=me.prog-r.prog; top*=gap>40?1.1:gap>15?1.04:gap<-80?0.9:gap<-30?0.96:1;
     if(r.item){ r.itemT-=dt; if(r.itemT<=0)usePower(r); }
     r.shootT-=dt; if(r.shootT<=0&&started){ r.shootT=5+Math.random()*6; var gp2=me.prog-r.prog; if(gp2>0&&gp2<22||Math.abs(gp2)<3)shoot(r); }
     racers.forEach(function(o){ if(o!==r&&Math.abs(o.t-r.t)<4&&Math.abs(o.d-r.d)<1.6&&o.prog>r.prog)r.d+=(r.d>o.d?1:-1)*dt*3; }); }
    var off=Math.abs(r.d)>HW-0.6; if(off)top*=0.55; r.d=Math.max(-HW-3,Math.min(HW+3,r.d));
    r.sp+=(top-r.sp)*Math.min(1,dt*(r.sp<top?(r.me&&tbT>0?3:0.9):2.5));
    var oldT=r.t; r.t+=r.sp*dt; r.prog+=r.sp*dt;
    if(Math.floor(r.prog/L)!==Math.floor((r.prog-r.sp*dt)/L)){ r.lap=Math.floor(r.prog/L); if(r.me&&started){ if(r.lap>=LAPS){ end(); } else if(r.lap>0){ big(r.lap===LAPS-1?'¡Última vuelta! 🏁':'Vuelta '+(r.lap+1),1200); say(r.lap===LAPS-1?'Final lap!':'Lap '+(r.lap+1)); document.getElementById('bgLap').textContent='Vuelta '+(r.lap+1)+'/'+LAPS; } } }
    if(r.hop>0)r.hop-=dt; var hopY=r.hop>0?Math.sin((1-r.hop/0.55)*Math.PI)*1.6:0;
    at(r.t,r.d,V); r.s.position.copy(V); r.s.position.y=(r.trap>0?1.1+Math.sin(t*4)*0.15:0)+hopY+(r.sp>2?Math.abs(Math.sin(t*18+r.t))*0.05:0);
    /* 👀 de espaldas mirando adelante; mira para atrás un ratito si lo pasan, queda lejos o le pegan (dueño 30/11) */
    if(r.lookT>0)r.lookT-=dt; var rv=(r.lookT>0?'rb_':'r_')+r.id; if(TX[rv]&&r.view!==rv){ r.view=rv; r.s.material.map=TX[rv]; r.s.material.needsUpdate=true; var ri=IM[rv]; r.s.scale.set(2.9,2.9*ri.height/ri.width,1); }
    r.s.material.rotation=r.spin>0?(1-r.spin/1.2)*Math.PI*2*(r.d>0?1:-1):(r.me?-steer*0.12:0);
    if(r.dz>0){ r.dz-=dt; r.dzS.position.set(r.s.position.x,r.s.position.y+r.s.scale.y+0.2,r.s.position.z); r.dzS.material.rotation=t*5; if(r.dz<=0)r.dzS.visible=false; }
    if(r.bub.visible){ r.bub.position.copy(r.s.position); r.bub.position.y-=0.3; }
    /* polvo detrás de las ruedas mientras corre (dueño 30/11) */
    r.dT=(r.dT||0)-dt; if(started&&r.sp>8&&r.dT<=0){ r.dT=r.me?(tbT>0?0.04:0.07):0.16; [-0.9,0.9].forEach(function(w){ at(r.t-1.1,r.d+w,V2); V2.y=0.05; dust(V2,1); var dd=fx[fx.length-1]; if(dd){ dd.s.scale.set(1.8,1.8,1); dd.vy*=0.5; } }); }
    if(r.me&&shS.visible)shS.position.set(r.s.position.x,r.s.position.y+0.4,r.s.position.z);
    /* cajas */
    rows.forEach(function(row){ if(row.done)return; if(Math.abs(wrapT(r.t)-row.t)<1.2||(oldT<row.t&&r.t>=row.t&&Math.abs(wrapT(r.t)-row.t)<3)){ row.boxes.forEach(function(b){ if(b.taken||Math.abs(b.d-r.d)>1.6)return;
      b.taken=1; b.s.visible=false; b.lb.visible=false;
      if(r.me){ var ok=b.w===row.w; if(ok){ words++; markWord(row.w,true); me.item=pickR(['banana','bubble','rocket','wave',place>2?'rocket':'bubble']); SFX.power(); say(row.w.en); big('✨ <b>'+row.w.en+'</b> = '+row.w.es,1300); pwBtn(); }
       else { wrongs++; markWord(row.w,false); SFX.wrong(); say(row.w.en); big('🙈 Era <b>'+row.w.en+'</b>',1300); }
       document.getElementById('bgAsk').classList.remove('on'); row.done=true; setTimeout(function(){ if(GAME.on)resetRow(row); },2500); }
      else if(!r.item&&Math.random()<0.55){ r.item=pickR(['banana','bubble','banana','rocket']); r.itemT=1+Math.random()*4; } }); } });
   });
   /* choques entre buggys: rebotan con chispas */
   for(var a=0;a<racers.length;a++)for(var b2=a+1;b2<racers.length;b2++){ var A=racers[a], B=racers[b2]; if(A.trap>0||B.trap>0)continue;
    if(Math.abs(wrapT(A.t)-wrapT(B.t))<2.2&&Math.abs(A.d-B.d)<1.9&&(!A.bumpT||A.bumpT<t)&&(!B.bumpT||B.bumpT<t)){ var sgn=A.d>B.d?1:-1; A.d+=sgn*1.1; B.d-=sgn*1.1; A.sp*=0.85; B.sp*=0.85; A.bumpT=B.bumpT=t+0.5;
     var mid=A.s.position.clone().lerp(B.s.position,0.5); for(var q2=0;q2<12;q2++)burstAt(mid,q2%2?0xFFE07A:0xFF8A2A); dust(mid,6); bam(mid,3.4);
     A.hop=Math.max(A.hop,0.35); B.hop=Math.max(B.hop,0.35); A.dz=0.8; A.dzS.visible=true; B.dz=0.8; B.dzS.visible=true;
     if(A.me||B.me){ SFX.land(); tone(220,.08,'square',.1,0); tone(140,.12,'sawtooth',.06,.03); cam.userData.shake=0.6; big('💥 ¡PUM!',650);
      var fl2=document.getElementById('bgHit'); if(fl2){ fl2.classList.remove('on'); void fl2.offsetWidth; fl2.classList.add('on'); } if(navigator.vibrate)try{navigator.vibrate([50,30,60]);}catch(e){} } } }
   orbs.forEach(function(o){ if(o.off>0){ o.off-=dt; if(o.off<=0)o.s.visible=true; return; } o.s.position.y=1+Math.sin(t*3+o.d)*0.2; o.s.material.rotation=Math.sin(t*2+o.t)*0.2;
    racers.forEach(function(r){ if(o.off>0)return; if(Math.abs(wrapT(r.t)-o.t)<1.4&&Math.abs(r.d-o.d)<1.6)orbGet(r,o); }); });
   updShots(dt);
   /* anunciar la próxima fila de cajas */
   rows.forEach(function(row){ var dd=wrapT(row.t-me.t); if(!row.said&&dd<55&&dd>5&&started){ row.said=true; var a=document.getElementById('bgAsk'); a.innerHTML='<b>'+(window.wPic?wPic(row.w):row.w.e)+'</b><span>🔊 Agarrá: <i>'+row.w.en+'</i></span>'; a.classList.add('on'); a.onclick=function(){say(row.w.en,0.75);}; say(row.w.en,0.85); }
    if(row.said&&dd>L-20){ row.said=false; } row.boxes.forEach(function(b){ b.s.position.y=b.y0+Math.sin(t*3+b.d)*0.15; b.s.material.rotation=Math.sin(t*2+b.d)*0.08; }); });
   /* objetos lanzados */
   objs.forEach(function(o){ if(o.dead)return; o.life-=dt;
    if(o.k==='banana'){ at(o.t,o.d,V); o.s.position.copy(V); racers.forEach(function(r){ if(o.dead||r===o.owner&&o.life>28)return; if(Math.abs(wrapT(r.t)-wrapT(o.t))<1.3&&Math.abs(r.d-o.d)<1.3){ hitRacer(r,'banana'); o.dead=true; } }); }
    else if(o.k==='bubble'||o.k==='rocket'){ o.t+=o.sp*dt; if(o.tg){ o.d+=(o.tg.d-o.d)*Math.min(1,dt*4); } at(o.t,o.d,V); o.s.position.x=V.x; o.s.position.z=V.z; o.s.position.y=0.8+Math.sin(t*10)*0.1;
     if(o.k==='rocket'&&Math.random()<0.6){ burstAt(V); }
     racers.forEach(function(r){ if(o.dead||r===o.owner)return; if(Math.abs(r.prog-(o.owner.prog+(o.t-o.owner.t)))<2||(Math.abs(wrapT(r.t)-wrapT(o.t))<1.6&&Math.abs(r.d-o.d)<1.8)){ hitRacer(r,o.k==='bubble'?'bubble':'rocket'); o.dead=true; if(o.k==='rocket')for(var q=0;q<8;q++)burstAt(r.s.position); } }); }
    else if(o.k==='wave'){ o.t+=o.sp*dt; at(o.t,0,V); o.s.position.copy(V); o.s.material.opacity=Math.min(0.85,o.life); racers.forEach(function(r){ if(r===o.owner||o.hit.indexOf(r)>=0)return; if(Math.abs(wrapT(r.t)-wrapT(o.t))<2){ o.hit.push(r); hitRacer(r,'wave'); } }); }
    if(o.life<=0)o.dead=true; if(o.dead){ scene.remove(o.s); } });
   for(var i=objs.length-1;i>=0;i--)if(objs[i].dead)objs.splice(i,1);
   fx.forEach(function(f){ f.life-=dt; f.s.position.x+=f.vx*dt; f.s.position.y+=f.vy*dt; f.s.position.z+=f.vz*dt; f.vy-=(f.grow?1:9)*dt; if(f.grow){var g=f.s.scale.x+dt*1.5; f.s.scale.set(g,g,1);} f.s.material.opacity=Math.max(0,f.life/0.8); if(f.life<=0)scene.remove(f.s); }); fx=fx.filter(function(f){return f.life>0;});
   /* puesto */
   var order=racers.slice().sort(function(a,b){return b.prog-a.prog;}); place=order.indexOf(me)+1;
   if(started){ if(lastPlace&&place>lastPlace)me.lookT=1.3; lastPlace=place;
    racers.forEach(function(r){ if(r.me)return; var ahead=r.prog>me.prog; if(r.wasAhead&&!ahead)r.lookT=1.3; r.wasAhead=ahead; });
    if(place===racers.length&&order[racers.length-2].prog-me.prog>30&&Math.random()<dt*0.25)me.lookT=1.2; } var pe=document.getElementById('bgPos'); if(pe)pe.textContent=place+'°';
   /* cámara detrás del buggy */
   var sh=cam.userData.shake||0; if(sh>0)cam.userData.shake=Math.max(0,sh-dt);
   at(me.t-9.5,me.d*0.8,V); at(me.t+12,me.d*0.55,V2); cam.position.set(V.x+(sh?(Math.random()-.5)*sh:0),4.2,V.z); cam.lookAt(V2.x,0.9,V2.z);
   var bgx=-(Math.atan2(V2.z-V.z,V2.x-V.x))*W*0.9; wrap.style.backgroundSize=(W*4.6)+'px '+(W*4.6*533/3200)+'px, 100% 100%';
   var hz=new T.Vector3().copy(V2).add(new T.Vector3().subVectors(V2,V).multiplyScalar(30)); hz.y=0; hz.project(cam); var hy=(1-hz.y)/2*H;
   wrap.style.backgroundPosition=bgx+'px '+(hy-W*4.6*533/3200*TK.hz)+'px, 0 0';
  }
  var confTex=canvasTex(32,32,function(c){ c.fillStyle='#fff'; c.fillRect(6,10,20,12); }), fx=[], CC=[0xFF6B6B,0xFFD36B,0x6FCF6A,0x7FC4F2,0xB58BFF];
  function burstAt(p,col){ var s=new T.Sprite(new T.SpriteMaterial({map:confTex,transparent:true,color:col||CC[(Math.random()*5)|0],depthWrite:false})); s.scale.set(0.3,0.3,1); s.position.set(p.x,p.y+0.8,p.z); scene.add(s); fx.push({s:s,vx:(Math.random()-.5)*6,vy:2+Math.random()*4,vz:(Math.random()-.5)*6,life:0.8}); }
  function loop(ts){ if(!GAME.on){ cleanup(); return; } var dt=Math.min(0.05,last?(ts-last)/1000:0.016); last=ts; update(dt); R.render(scene,cam); GAME.raf=requestAnimationFrame(loop); }
  function cleanup(){ window.removeEventListener('keydown',onKey); window.removeEventListener('keyup',onKey); try{ R.dispose(); R.forceContextLoss(); }catch(e){} CLEAN=null; }
  CLEAN=cleanup;
  big('3',800); say('Three'); var cdn=3;
  var cd=setInterval(function(){ if(!GAME.on){clearInterval(cd);return;} cdn--; if(cdn>0){ big(String(cdn),800); say(cdn===2?'Two':'One'); tone(500,.15,'square',.12,0); } else { clearInterval(cd); big('¡YA! 🏁',800); say('Go!'); tone(900,.3,'square',.14,0); started=true; racers.forEach(function(r){ r.lap=0; }); } },1000);
  GAME.raf=requestAnimationFrame(loop);
 }
}
})();
function skyStars(col,w,h){ var c=document.createElement('canvas'); c.width=Math.max(50,w|0); c.height=Math.max(50,h|0); var x=c.getContext('2d'); x.fillStyle=col; x.fillRect(0,0,c.width,c.height); var r=rng(5); for(var i=0;i<c.width*c.height/2600;i++){ var sx=r()*c.width, sy=r()*c.height, s=r(); x.fillStyle=s<.15?'#FFE9A8':s<.3?'#B8E8FF':'#FFFFFF'; x.globalAlpha=.45+r()*.55; x.beginPath(); x.arc(sx,sy,s<.08?2.2:.6+r()*1.1,0,7); x.fill(); } x.globalAlpha=1; return 'url('+c.toDataURL()+')'; }
