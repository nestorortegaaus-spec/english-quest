/* 🏝️ MI ISLA — piloto (dueño 3/12, con sus bosquejos y arte de ChatGPT en img/isla/).
   Su mundo propio que crece con las gemas que gana estudiando:
   - La CASA DE MASCOTAS es un edificio de la isla: tocarla entra a la Casa (openHome).
   - Construir: 🔨 → elegir edificio → tocar un lugar libre que brilla → obra de unos segundos → listo.
   - Huerta: las zanahorias crecen solas (20 min); se cosechan tocándolas (+2 💎).
   - Vecinos que caminan y hablan en inglés; la mascota camina adonde se toca.
   - Misiones chiquitas con premio. Todo lo que se toca dice su nombre en inglés.
   Estado: S.isl = {b:{lugar:edificio}, u:{lugar:fin de obra}, h:última cosecha, car:zanahorias, m:{k,base}} */
(function(){
var A='img/isla/';
var PLOTS={tl:[24,41],tc:[55,38],r:[79,44],l:[20,50],c:[54,51],bl:[25,64],br:[73,64]};
var B={home:{img:'house',en:'pet house',es:'Casa de mascotas',free:1},garden:{img:'garden',en:'vegetable garden',es:'Huerta',free:1},
 bakery:{img:'bakery',en:'bakery',es:'Panadería',p:60,d:2},fountain:{img:'fountain',en:'fountain',es:'Fuente',p:50,d:1},mill:{img:'mill',en:'windmill',es:'Molino',p:80,d:3},
 petshop:{img:'petshop',en:'pet shop',es:'Tienda de mascotas',p:80,d:2},school:{img:'school',en:'school',es:'Escuela',p:100,d:3},barn:{img:'barn',en:'barn',es:'Granero',p:100,d:3},
 light:{img:'light',en:'lighthouse',es:'Faro',p:120,need:20,d:3}};
var SHOPL=['bakery','fountain','mill','petshop','school','barn','light'];
var DECO=[['tree',8,33,16],['bench',40,73,11],['lamp',68,52,8],['fpink',90,57,12],['mail',37,42,8],['pot',44,72,9],['palm',92,40,13],['rock',6,70,10]];
var TALK=[['Hi! Can you help me?','¡Hola! ¿Me ayudás?'],['What a beautiful day!','¡Qué lindo día!'],['I love this island!','¡Me encanta esta isla!'],['The carrots are ready!','¡Las zanahorias están listas!'],['Let\'s build a school!','¡Construyamos una escuela!'],['Good job!','¡Buen trabajo!']];
var MIS=[{k:'car',n:3,ic:'harvest',t:'Juntá 3 zanahorias',en:'Collect 3 carrots'},{k:'talk',n:2,ic:'boy0',t:'Hablá con 2 vecinos',en:'Talk to 2 neighbors'},{k:'build',n:1,ic:'build',t:'Construí 1 edificio',en:'Build 1 building'},{k:'visit',n:2,ic:'bear1',t:'Entrá a 2 edificios y ayudá',en:'Help inside 2 buildings'}];
var GROW=20*60*1000, DAY=864e5, BOOST=2*3600e3; /* dueño 3/12: la obra tarda de 1 a 3 días; cada lección la adelanta 2 horas */
var OV=null, MODE=null, PICK=null, TK=null, FOX=null;
function st(){ if(!S.isl)S.isl={b:{tl:'home',br:'garden'},u:{},h:0,car:0,talk:0,built:0,m:{i:0,base:0}}; return S.isl; }
function sv(){ try{save();}catch(e){} }
function sayE(t,r){ try{ say(t,r||0.9); }catch(e){} }
function snd(f,d,ty,v,w){ try{ tone(f,d,ty,v,w); }catch(e){} }
function cnt(k){ var I=st(); return k==='car'?I.car:k==='talk'?I.talk:k==='visit'?(I.visit||0):I.built; }
function mis(){ var I=st(); return MIS[I.m.i%MIS.length]; }
function misProg(){ var I=st(), M=mis(); return Math.min(M.n,cnt(M.k)-I.m.base); }
window.openIsland=function(){ try{sTap();}catch(e){} st(); if(OV)OV.remove(); OV=document.createElement('div'); OV.className='isl-ov'; document.body.appendChild(OV); MODE=null; PICK=null; draw(); clearInterval(TK); TK=setInterval(tick,1000);
 try{ var k='islTip'; if(!localStorage.getItem(k)){ localStorage.setItem(k,1); setTimeout(function(){ bubble('🏝️ ¡Tu isla! Tocá la casita para ir con tu mascota. Con 🔨 construís con tus gemas',4200); },600); } }catch(e){} };
function close(){ clearInterval(TK); if(OV){ OV.remove(); OV=null; } }
function fit(){ var w=window.innerWidth, h=window.innerHeight; return Math.min(Math.max(w,h*9/16),h*0.75); } /* llena la pantalla (recorta un poco los costados del mar) */
function draw(){ var I=st(), W=fit(), now=Date.now(), h='';
 h+='<div class="isl-w" style="width:'+W+'px;height:'+(W*16/9)+'px">';
 h+='<div class="isl-gr" id="islGr"></div>';
 DECO.forEach(function(d){ h+=obj('',A+d[0]+'.webp',d[1],d[2],d[3],'deco'); });
 Object.keys(PLOTS).forEach(function(k){ var p=PLOTS[k], b=I.b[k], u=I.u[k];
  if(b&&u&&u>now){ var s0=(I.us&&I.us[k])||(u-B[b].d*DAY), fr=Math.max(0,Math.min(1,(now-s0)/(u-s0))), stg=fr<1/3?0:fr<2/3?1:2;
   h+=obj(k,A+'st'+stg+'.webp',p[0],p[1],24,'site')+'<div class="isl-o deco2" style="left:'+(p[0]+12)+'%;top:'+(p[1]-3)+'%;width:9%"><img src="'+A+(stg===0?'m_bricks':stg===1?'m_wood':'m_cement')+'.webp" alt=""></div>'
    +'<div class="isl-wk" data-w="b" style="left:'+(p[0]+11)+'%;top:'+(p[1]+5)+'%"><img src="'+A+'w_b0.webp" alt=""></div><div class="isl-wk" data-w="r" style="left:'+(p[0]+8)+'%;top:'+(p[1]-5)+'%"><img src="'+A+'w_r0.webp" alt=""></div>'
    +'<div class="isl-tm" style="left:'+p[0]+'%;top:'+(p[1]-16)+'%" data-u="'+k+'">🏗️ '+left(u-now)+'</div>'; return; }
  if(b){ var img=B[b].img; if(b==='garden'&&now-I.h<GROW)img='soil'; h+=obj(k,A+img+'.webp',p[0],p[1],b==='fountain'?31:30,'bld'+(b==='garden'&&img==='garden'?' ripe':'')+(b==='home'?' home':''));
   if(b==='garden'&&img==='soil')h+='<div class="isl-tm" style="left:'+p[0]+'%;top:'+(p[1]-12)+'%" data-g="1">🥕 '+Math.ceil((GROW-(now-I.h))/60000)+' min</div>';
   if(b==='home')h+='<div class="isl-tag" style="left:'+p[0]+'%;top:'+(p[1]-20)+'%">🏠 '+(window.uiLang&&uiLang()==='en'?'My pet':'Mi mascota')+'</div>'; return; }
  h+=obj(k,A+'plot.webp',p[0],p[1],25,'plot'+(MODE==='place'?' glow':'')); });
 h+='<div class="isl-np" id="islBoy" style="left:30%;top:60%"><img src="'+A+'boy0.webp" alt=""><i class="isl-bang"><img src="'+A+'bang.webp" alt=""></i></div>';
 h+='<div class="isl-np" id="islGirl" style="left:66%;top:56%"><img src="'+A+'girl0.webp" alt=""></div>';
 h+='<div class="isl-fox" id="islFox" style="left:'+(FOX?FOX[0]:45)+'%;top:'+(FOX?FOX[1]:66)+'%"><img src="'+A+'fox0.webp" alt=""></div>';
 h+='</div>';
 /* barra de arriba */
 var av=''; try{ av=buddyImg('idle'); }catch(e){ av=A+'fox0.webp'; } var M=mis(), mp=misProg();
 h+='<div class="isl-top"><button class="isl-x" id="islX">✕</button><div class="isl-nm">🌴 '+(window.uiLang&&uiLang()==='en'?'My Island':'Mi Isla')+'</div><div class="isl-gm">💎 '+(S.gems||0)+'</div></div>';
 h+='<div class="isl-mis" id="islMis"><b>📋 '+(window.uiLang&&uiLang()==='en'?'Mission':'Misión')+'</b><div><img src="'+A+M.ic+'.webp" alt=""><span>'+(window.uiLang&&uiLang()==='en'?M.en:M.t)+'</span><em>'+mp+'/'+M.n+'</em></div><small>🎁 +10 💎</small></div>';
 h+='<div class="isl-say" id="islSay"></div>';
 if(MODE){ h+='<div class="isl-pan"><div class="isl-tab">🔨</div><div class="isl-cards">'+SHOPL.map(function(k){ var b=B[k], lock=b.need&&(S.prog||0)<b.need, own=Object.keys(I.b).some(function(x){ return I.b[x]===k; });
   return '<button class="isl-cd'+(PICK===k?' sel':'')+(lock||own?' off':'')+'" data-k="'+k+'"><img src="'+A+b.img+'.webp" alt=""><small>'+b.en+'</small><b>'+(own?'✔':lock?'🔒 📖':'💎 '+b.p)+'</b></button>'; }).join('')+'</div>'
   +'<div class="isl-hint">'+(PICK?'👆 Tocá un lugar libre que brilla':'Elegí un edificio')+'</div><button class="isl-cancel" id="islCan">✖</button></div>'; }
 else h+='<div class="isl-bar"><button id="islBuild"><span>🔨</span>'+(window.uiLang&&uiLang()==='en'?'Build':'Construir')+'</button><button id="islHome"><img src="'+A+'house.webp" alt="">'+(window.uiLang&&uiLang()==='en'?'Pet house':'Casa')+'</button><button id="islBack"><span>🗺️</span>'+(window.uiLang&&uiLang()==='en'?'Path':'Camino')+'</button></div>';
 OV.innerHTML=h; wire(); walkers(); workers(); }
function left(ms){ var h=Math.floor(ms/3600e3), m=Math.ceil((ms%3600e3)/60000); if(m===60){ h++; m=0; } var d=Math.floor(h/24); h%=24; return d?d+'d '+h+'h':h?h+'h '+m+'m':m+'m'; }
function obj(k,src,x,y,w,cls){ return '<div class="isl-o '+cls+'" data-p="'+k+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%"><img src="'+src+'" alt=""></div>'; }
function bubble(t,ms){ var e=document.getElementById('islSay'); if(!e)return; e.innerHTML=t; e.classList.add('on'); clearTimeout(bubble.t); bubble.t=setTimeout(function(){ e.classList.remove('on'); },ms||2200); }
function pop(x,y,t){ var w=OV.querySelector('.isl-w'), e=document.createElement('div'); e.className='isl-pop'; e.style.left=x+'%'; e.style.top=y+'%'; e.textContent=t; w.appendChild(e); setTimeout(function(){ e.remove(); },1300); }
function label(x,y,t){ var w=OV.querySelector('.isl-w'), e=document.createElement('div'); e.className='isl-lbl'; e.style.left=x+'%'; e.style.top=(y-17)+'%'; e.textContent=t; w.appendChild(e); setTimeout(function(){ e.remove(); },1600); }
function wire(){ var I=st();
 var X=document.getElementById('islX'); if(X)X.onclick=function(){ close(); try{ show('s-path'); }catch(e){} };
 var bk=document.getElementById('islBack'); if(bk)bk.onclick=X.onclick;
 var hm=document.getElementById('islHome'); if(hm)hm.onclick=goHome;
 var bd=document.getElementById('islBuild'); if(bd)bd.onclick=function(){ try{sTap();}catch(e){} MODE='pick'; PICK=null; draw(); };
 var cn=document.getElementById('islCan'); if(cn)cn.onclick=function(){ MODE=null; PICK=null; draw(); };
 [].forEach.call(OV.querySelectorAll('.isl-cd'),function(c){ c.onclick=function(){ var k=c.dataset.k, b=B[k];
  if(c.classList.contains('off')){ if(b.need&&(S.prog||0)<b.need){ bubble('📖 Seguí con las lecciones para desbloquear el '+b.en); } else bubble('Ya tenés '+b.en+' ✔'); return; }
  if((S.gems||0)<b.p){ bubble('💎 Te faltan '+(b.p-(S.gems||0))+' gemas. ¡Estudiá para ganar más!'); try{sBad();}catch(e){} return; }
  PICK=k; MODE='place'; sayE(b.en); draw(); }; });
 [].forEach.call(OV.querySelectorAll('.isl-o'),function(o){ o.onclick=function(ev){ ev.stopPropagation(); var k=o.dataset.p, p=PLOTS[k], b=I.b[k];
  if(o.classList.contains('plot')){ if(MODE==='place'&&PICK)place(k); else { bubble('🔨 Tocá Construir para poner un edificio acá'); label(p[0],p[1],'empty lot'); sayE('empty lot'); } return; }
  if(o.classList.contains('site')){ var WT=[['We are building your '+B[b].en+'!','¡Estamos construyendo tu '+B[b].es.toLowerCase()+'!'],['Almost done!','¡Ya casi!'],['Hard work!','¡Mucho trabajo!'],['More bricks, please!','¡Más ladrillos, por favor!']], T=WT[(Math.random()*WT.length)|0];
   bubble('👷 "'+T[0]+'"<br><small>'+T[1]+' · Falta '+left(I.u[k]-Date.now())+' · 📖 cada lección adelanta 2 horas</small>',3600); sayE(T[0]); return; }
  if(o.classList.contains('deco')){ var nm=o.querySelector('img').src.split('/').pop().replace('.webp',''); var EN={tree:'tree',bench:'bench',lamp:'street lamp',fpink:'flowers',mail:'mailbox',pot:'flower pot',palm:'palm tree',rock:'rock'}[nm]||nm; label(parseFloat(o.style.left),parseFloat(o.style.top),EN); sayE(EN); return; }
  if(!b)return; walkTo(p[0],p[1]+6);
  if(b==='home'){ label(p[0],p[1],'pet house'); sayE('Pet house!'); setTimeout(goHome,700); return; }
  if(b==='garden'){ if(o.classList.contains('ripe'))harvest(k); else { label(p[0],p[1],'carrots'); sayE('The carrots are growing'); bubble('🥕 Las zanahorias están creciendo'); } return; }
  if(ROOM[b]){ label(p[0],p[1],B[b].en); sayE(B[b].en); setTimeout(function(){ enter(b); },650); return; }
  label(p[0],p[1],B[b].en); sayE(B[b].en); bubble(B[b].es+' = <b>'+B[b].en+'</b>',2200); }; });
 var gr=document.getElementById('islGr'); if(gr)gr.onclick=function(ev){ var r=OV.querySelector('.isl-w').getBoundingClientRect(); walkTo((ev.clientX-r.left)/r.width*100,(ev.clientY-r.top)/r.height*100); };
 [['islBoy','Tom'],['islGirl','Mia']].forEach(function(x,i){ var e=document.getElementById(x[0]); if(e)e.onclick=function(ev){ ev.stopPropagation(); var T=TALK[(Math.random()*TALK.length)|0]; if(i===0&&!st().ta){ T=TALK[0]; }
   bubble('<b>'+x[1]+':</b> "'+T[0]+'"<br><small>'+T[1]+'</small>',3000); sayE(T[0]); var I2=st(); I2.talk++; if(i===0)I2.ta=1; sv(); var bg=e.querySelector('.isl-bang'); if(bg)bg.remove(); checkMis(); }; }); }
function goHome(){ close(); try{ openHome(); }catch(e){} }
function place(k){ var I=st(), b=B[PICK]; if((S.gems||0)<b.p){ bubble('💎 Te faltan gemas'); return; } S.gems-=b.p; I.b[k]=PICK; if(!I.us)I.us={}; I.us[k]=Date.now(); I.u[k]=Date.now()+b.d*DAY; I.built++; var nm=b.en; MODE=null; PICK=null; sv();
 snd(300,.1,'square',.06,0); snd(400,.1,'square',.06,.15); snd(300,.1,'square',.06,.3); sayE('Let\'s build a '+nm+'!'); draw(); bubble('🏗️ Construyendo: <b>'+nm+'</b><br><small>Tarda '+b.d+' día'+(b.d>1?'s':'')+'. ¡Cada lección que terminás la adelanta 2 horas! 📖</small>',4200); checkMis(); }
function harvest(k){ var I=st(), p=PLOTS[k]; I.h=Date.now(); I.car+=3; S.gems=(S.gems||0)+2; sv(); try{sGood();}catch(e){} sayE('Three carrots!'); pop(p[0],p[1]-10,'+3 🥕'); setTimeout(function(){ pop(p[0]+8,p[1]-18,'+2 💎'); },300);
 var w=OV.querySelector('.isl-w'); for(var i=0;i<3;i++){ var c=document.createElement('img'); c.src=A+'harvest.webp'; c.className='isl-fly'; c.style.left=p[0]+'%'; c.style.top=p[1]+'%'; w.appendChild(c); (function(c,i){ setTimeout(function(){ c.style.left='88%'; c.style.top='12%'; c.style.opacity='.2'; },60+i*120); setTimeout(function(){ c.remove(); },1200); })(c,i); }
 setTimeout(function(){ draw(); checkMis(); },1150); }
function checkMis(){ var I=st(), M=mis(); if(cnt(M.k)-I.m.base>=M.n){ S.gems=(S.gems||0)+10; I.m.i++; I.m.base=cnt(MIS[I.m.i%MIS.length].k); sv(); setTimeout(function(){ try{ sWin(); burst(60); }catch(e){} bubble('🎉 ¡Misión cumplida! +10 💎',2600); sayE('Mission complete!'); draw(); },400); } else { var e=document.querySelector('.isl-mis em'); if(e)e.textContent=misProg()+'/'+M.n; } }
function walkTo(x,y){ var f=document.getElementById('islFox'); if(!f)return; x=Math.max(8,Math.min(92,x)); y=Math.max(40,Math.min(80,y)); var cx=parseFloat(f.style.left), cy=parseFloat(f.style.top), d=Math.hypot(x-cx,y-cy), ms=Math.max(300,d*45);
 f.style.transition='left '+ms+'ms linear,top '+ms+'ms linear'; f.classList.toggle('flip',x<cx); f.style.left=x+'%'; f.style.top=y+'%'; FOX=[x,y]; var im=f.querySelector('img'), fr=0;
 clearInterval(walkTo.t); walkTo.t=setInterval(function(){ fr=(fr+1)%4; im.src=A+'fox'+fr+'.webp'; },140); setTimeout(function(){ clearInterval(walkTo.t); im.src=A+'fox0.webp'; },ms); }
function workers(){ [].forEach.call(OV.querySelectorAll('.isl-wk'),function(e){ var im=e.querySelector('img'), w=e.dataset.w, f=0; var t=setInterval(function(){ if(!document.body.contains(e))return clearInterval(t); f=(f+1)%4; im.src=A+'w_'+w+f+'.webp'; e.classList.remove('hop'); void e.offsetWidth; e.classList.add('hop'); if(w==='b'&&f===0)snd(500+Math.random()*200,.04,'square',.03,0); },900+Math.random()*400); }); }
function walkers(){ [['islBoy','boy',[[30,60],[40,57],[36,66]]],['islGirl','girl',[[66,56],[60,62],[70,60]]]].forEach(function(x){ var e=document.getElementById(x[0]); if(!e)return; var i=0, im=e.querySelector('img'), fr=0;
  function step(){ if(!document.body.contains(e))return; i=(i+1)%x[2].length; var p=x[2][i], cx=parseFloat(e.style.left); e.classList.toggle('flip',p[0]<cx); e.style.left=p[0]+'%'; e.style.top=p[1]+'%'; var t=setInterval(function(){ fr=1-fr; im.src=A+x[1]+fr+'.webp'; },220); setTimeout(function(){ clearInterval(t); setTimeout(step,1800+Math.random()*2500); },2600); }
  setTimeout(step,1000+Math.random()*1500); }); }
function tick(){ if(!OV){ clearInterval(TK); return; } var I=st(), now=Date.now(), redraw=false;
 [].forEach.call(OV.querySelectorAll('[data-u]'),function(e){ var u=I.u[e.dataset.u]; if(!u||u<=now){ redraw=true; } else e.textContent='🏗️ '+left(u-now); });
 if(redraw){ var done=Object.keys(I.u).filter(function(k){ return I.u[k]<=now; }); done.forEach(function(k){ delete I.u[k]; }); sv(); if(MODE)return; draw(); done.forEach(function(k){ var p=PLOTS[k]; pop(p[0],p[1]-12,'✨ '+B[I.b[k]].en+'!'); sayE('The '+B[I.b[k]].en+' is ready!'); }); try{sWin();}catch(e){} }
 var g=OV.querySelector('[data-g]'); if(g&&now-I.h>=GROW&&!MODE)draw(); }

/* 🚪 ADENTRO DE LOS EDIFICIOS (dueño 3/12): cada uno tiene su actividad con las palabras de su tema. 3 rondas; +5 💎 la primera visita del día. */
var ROOM={
 bakery:{bg:'in_bakery',who:'bear',items:[['f_bread','bread'],['f_baguette','baguette'],['f_croissant','croissant'],['f_cupcake','cupcake'],['f_cookie','cookie'],['f_cake','cake'],['f_donut','donut'],['f_muffin','muffin'],['f_pie','pie']],
  ask:function(x,n){ return n>1?['Can I have two '+x+'s, please?','¿Me das dos '+x+'s?']:['Can I have a '+x+', please?','¿Me das un '+x+'?']; },many:true},
 school:{bg:'in_school',who:'owl',items:[['s_pencil','pencil'],['s_eraser','eraser'],['s_ruler','ruler'],['s_scissors','scissors'],['s_glue','glue'],['s_book','book'],['s_notebook','notebook'],['s_backpack','backpack'],['s_crayons','crayons'],['s_globe','globe']],
  ask:function(x){ return ['Find the '+x+'!','¡Encontrá: '+x+'!']; }},
 petshop:{bg:'in_petshop',who:'boy',items:[['a_kitten','kitten'],['a_puppy','puppy'],['a_bunny','bunny'],['a_hamster','hamster'],['a_parrot','parrot']],
  ask:function(x){ return ['I want a '+x+', please!','¡Quiero un '+x+'!']; }},
 barn:{bg:'in_barn',who:'girl',items:[['a_cow','cow','Moo'],['a_pig','pig','Oink oink'],['a_sheep','sheep','Baa'],['a_horse','horse','Neigh'],['a_chicken','chicken','Cluck cluck']],
  ask:function(x,n,it){ return ['Who says "'+it[2]+'"?','¿Quién dice "'+it[2]+'"?']; },snd:true}};
var WHO={bear:['bear0','bear1','bear2','bear3'],owl:['s_owl','s_owl','s_owl','s_owl'],boy:['boy0','boy1','boy0','boy1'],girl:['girl0','girl1','girl0','girl1']};
function enter(b){ var R=ROOM[b], I=st(); if(!R)return; var RV=document.createElement('div'); RV.className='isl-room'; var W=fit(); var round=0, need=0, got=0, cur=null, fails=0;
 var pick=shuffle(R.items).slice(0,R.many?6:5);
 RV.innerHTML='<div class="isl-rw" style="width:'+W+'px;height:'+(W*16/9)+'px"><div class="isl-rbg" style="background-image:url('+A+R.bg+'.jpg)"></div>'
  +'<div class="isl-who"><img id="irWho" src="'+A+WHO[R.who][0]+'.webp" alt=""><div class="isl-ask" id="irAsk"></div></div>'
  +'<div class="isl-shelf" id="irShelf"></div><div class="isl-bask" id="irBask"></div><div class="isl-rst" id="irSt"></div></div>'
  +'<div class="isl-top"><button class="isl-x" id="irX">←</button><div class="isl-nm">'+(window.uiLang&&uiLang()==='en'?B[b].en:B[b].es)+'</div><div class="isl-gm">💎 '+(S.gems||0)+'</div></div><div class="isl-say" id="irSay"></div>';
 document.body.appendChild(RV);
 function who(k){ document.getElementById('irWho').src=A+WHO[R.who][k]+'.webp'; }
 function say2(t,ms){ var e=document.getElementById('irSay'); e.innerHTML=t; e.classList.add('on'); clearTimeout(say2.t); say2.t=setTimeout(function(){ e.classList.remove('on'); },ms||2000); }
 document.getElementById('irX').onclick=function(){ RV.remove(); };
 var sh=document.getElementById('irShelf'); pick.forEach(function(it){ var e=document.createElement('button'); e.className='isl-it'; e.innerHTML='<img src="'+A+it[0]+'.webp" alt="">'; e.onclick=function(){ tap(it,e); }; sh.appendChild(e); });
 function next(){ if(round>=3){ done(); return; } round++; got=0; fails=0; cur=pick[(Math.random()*pick.length)|0]; need=R.many&&Math.random()<.5?2:1; var Q=R.ask(cur[1],need,cur);
  who(2); document.getElementById('irAsk').innerHTML=(R.snd?'🔊 ':'')+'<b>'+Q[0]+'</b><small>'+Q[1]+'</small>'; sayE(Q[0],0.85);
  document.getElementById('irBask').innerHTML=R.many?Array.apply(null,Array(need)).map(function(){ return '<i></i>'; }).join(''):'';
  document.getElementById('irSt').textContent='⭐ '+round+' / 3'; }
 function tap(it,el){ sayE(it[1]); var r=el.getBoundingClientRect(); 
  if(it!==cur){ fails++; el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); who(0); say2(it[1]+' ✗ · '+(fails>=2?'💡 '+cur[1]:'¡Probá otra vez!'),1600); try{sBad();}catch(e){} if(fails>=2){ [].forEach.call(sh.children,function(c,i){ if(pick[i]===cur)c.classList.add('hint'); }); } return; }
  [].forEach.call(sh.children,function(c){ c.classList.remove('hint'); });
  got++; try{sGood();}catch(e){} var sl=document.querySelectorAll('#irBask i')[got-1]; if(sl)sl.innerHTML='<img src="'+A+it[0]+'.webp" alt="">';
  if(got>=need){ who(3); var ok=R.snd?'Yes! The '+cur[1]+' says '+cur[2].toLowerCase()+'!':'Thank you!'; say2('✔ '+ok,1600); sayE(ok); setTimeout(next,1700); } }
 function done(){ var today=new Date().toDateString(), first=!(I.vis&&I.vis[b]===today); if(!I.vis)I.vis={}; I.vis[b]=today; if(first){ S.gems=(S.gems||0)+5; } I.visit=(I.visit||0)+1; sv();
  try{ sWin(); burst(70); }catch(e){} who(3); sayE('Great job!'); document.getElementById('irAsk').innerHTML='<b>🎉 Great job!</b><small>¡Muy bien!'+(first?' +5 💎':'')+'</small>'; document.getElementById('irBask').innerHTML='';
  setTimeout(function(){ RV.remove(); if(OV){ draw(); checkMis(); } },2600); }
 setTimeout(next,500); }
/* 📖 cada actividad/lección terminada adelanta 2 horas todas las obras */
(function(){ var oc=window.countActivity; if(typeof oc!=='function')return; window.countActivity=function(){ try{ var I=S.isl; if(typeof REPLAY!=='undefined'&&REPLAY)I=null; if(I&&I.u){ var any=false; Object.keys(I.u).forEach(function(k){ I.u[k]-=BOOST; any=true; }); if(any){ sv(); setTimeout(function(){ try{ toast('🏗️ ¡Tu obra en la isla avanzó 2 horas!'); }catch(e){} },1800); } } }catch(e){} return oc.apply(this,arguments); }; })();
window.__isl={finish:function(){ var I=st(); Object.keys(I.u).forEach(function(k){ I.u[k]=Date.now()-1; }); sv(); },enter:function(b){ enter(b); },st:st,place:function(k,b){ PICK=b; place(k); },harvest:function(){ harvest('br'); },draw:draw};
})();
