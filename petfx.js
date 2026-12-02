/* 🎬 EFECTOS DISTINTOS POR OBJETO (dueño 2/12): cada juguete, comida y cosa de baño o de dormir tiene su propia animación.
   petScene (index.html) llama a petFX(k,it,...) primero; si el objeto tiene estilo propio, lo anima acá y devuelve true.
   Si no, sigue la animación de siempre. PARA SUMAR: agregar el nombre en inglés del objeto a STY. */
(function(){
var STY={
 play:{'ball':'throw','frisbee':'throw','kite':'fly','balloon':'fly','toy rocket':'fly','teddy bear':'hug','doll':'hug','paint':'build','puzzle':'build','blocks':'build',
  'guitar':'music','drum':'music','piano':'music','trumpet':'music','skateboard':'roll','yo-yo':'orbit','robot':'orbit','toy dinosaur':'orbit',
  'tennis ball':'bounce','basketball':'bounce','magic wand':'magic','video game':'magic'},
 eat:{'milk':'slurp','honey':'slurp','tuna':'slurp','berries':'toss','grapes':'toss','peanuts':'toss','popcorn':'toss','sunflower seeds':'toss','yummy flies':'toss','shrimp':'toss','marshmallow':'toss','sugar cube':'toss',
  'hot pepper':'spicy','ice cream':'cold','watermelon':'feast','pizza':'feast','pancakes':'feast','cupcake':'feast','cookie':'feast','cheese':'feast','bone':'gnaw','meat':'gnaw','chicken':'gnaw','corn':'gnaw','bamboo':'gnaw'},
 bath:{'soap':'bubbles','bubble bath':'bubbles','flower soap':'bubbles','shower':'shower','shampoo':'shower','bucket':'shower','sponge':'brush','toothbrush':'brush','comb':'brush','mirror':'brush',
  'rubber duck':'float','toy boat':'float','toy fish':'float','swimsuit':'float'},
 sleep:{'book':'lullaby','moon':'lullaby','lullaby':'lullaby','teddy bear':'lullaby','tent':'camp','sleeping bag':'camp','cloud bed':'cloud','castle bed':'cloud','moon pillow':'cloud','star lamp':'lamp','night light':'lamp'}
};
var css=document.createElement('style'); css.textContent=
 '@keyframes pfOrbit{from{transform:rotate(0deg) translateX(var(--r)) rotate(0deg)}to{transform:rotate(720deg) translateX(var(--r)) rotate(-720deg)}}'
+'.pf-orbit{animation:pfOrbit 2.6s linear;}'
+'@keyframes pfBounce{0%,100%{transform:translateY(0) scale(1.1,.9)}50%{transform:translateY(-90px) scale(.95,1.05)}}.pf-bounce{animation:pfBounce .55s ease-in-out 5;}'
+'@keyframes pfFly{0%{transform:translate(0,0) rotate(-8deg)}30%{transform:translate(-30px,-120px) rotate(8deg)}60%{transform:translate(30px,-200px) rotate(-8deg)}100%{transform:translate(0,-320px) rotate(6deg);opacity:0}}.pf-fly{animation:pfFly 3s ease-in forwards;}'
+'@keyframes pfSway{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg)}}.pf-sway{animation:pfSway .45s ease-in-out infinite;}'
+'@keyframes pfNote{0%{transform:translate(0,0);opacity:1}100%{transform:translate(var(--dx),-110px) rotate(20deg);opacity:0}}.pf-note{animation:pfNote 1.4s ease-out forwards;color:#7A4FD8;font-weight:900;}'
+'@keyframes pfRoll{0%{transform:translateX(0) rotate(0)}50%{transform:translateX(-160px) rotate(-360deg)}100%{transform:translateX(0) rotate(0)}}.pf-roll{animation:pfRoll 1.6s ease-in-out 2;}'
+'@keyframes pfToss{0%{transform:translate(0,0) rotate(0)}50%{transform:translate(var(--dx),-120px) rotate(300deg)}100%{transform:translate(var(--dx2),0) rotate(600deg) scale(.4);opacity:0}}.pf-toss{animation:pfToss .9s ease-in-out forwards;}'
+'@keyframes pfDrop{0%{transform:translateY(-60px);opacity:0}20%{opacity:1}100%{transform:translateY(160px);opacity:0}}.pf-drop{animation:pfDrop .9s linear forwards;color:#3FA9F5;}'
+'@keyframes pfRise{0%{transform:translateY(0) scale(.5);opacity:.9}80%{opacity:.9}100%{transform:translateY(-170px) scale(1.3);opacity:0}}.pf-rise{animation:pfRise 1.6s ease-out forwards;}'
+'@keyframes pfBob{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-10px) rotate(6deg)}}.pf-bob{animation:pfBob .7s ease-in-out infinite;}'
+'@keyframes pfFloatUp{0%{transform:translateY(0)}100%{transform:translateY(-34px)}}.pf-up{animation:pfFloatUp 1.4s ease-in-out infinite alternate;}'
+'@keyframes pfGlow{0%,100%{opacity:.35;transform:scale(1)}50%{opacity:.75;transform:scale(1.15)}}.pf-glow{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(255,236,150,.9),rgba(255,236,150,0) 70%);animation:pfGlow 1.6s ease-in-out infinite;pointer-events:none;z-index:2;}'
+'@keyframes pfSpin{to{transform:rotate(360deg)}}.pf-spin{animation:pfSpin .8s linear 3;}'
+'@keyframes pfPopIn{0%{transform:scale(0) rotate(-40deg)}70%{transform:scale(1.25) rotate(8deg)}100%{transform:scale(1)}}.pf-popin{animation:pfPopIn .45s cubic-bezier(.2,1.6,.4,1) both;}'
+'@keyframes pfShiver{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}.pf-shiver{animation:pfShiver .1s linear 12;}';
document.head.appendChild(css);

window.petFX=function(k,it,B,T,add,done){ var map=STY[k]; if(!map)return false; var s=map[String(it[1]).toLowerCase()]; if(!s||(k==='play'&&s==='throw'))return false;
 var room=B.room, fs=Math.max(44,B.w*0.34), cx=B.x, top=B.y, mx=B.x+B.w*0.06, my=B.y+B.h*0.36;
 function S(t,cls,x,y,sz){ return sprite(room,t,cls,x,y,sz); }
 function bye(el,ms){ add(ms,function(){ if(el&&el.remove)el.remove(); }); }
 function say3(ph){ try{ petTalk(k,ph,it); }catch(e){} }
 function ding(f){ try{ tone(f,.08,'triangle',.12,0); tone(f*1.5,.1,'triangle',.1,.07); }catch(e){} }
 var end=0;
 /* ---------- JUGAR ---------- */
 if(s==='fly'){ var e=S(it[0],'hm-held',cx+B.w*0.5,top+B.h*0.6,fs*0.9); say3('start'); add(300,function(){ e.classList.add('pf-fly'); ding(700); });
  add(700,function(){ petAnim('a-jump',900); setPose('happy',1600,true); pop(room,'Wow!',cx-B.w*0.4,top); }); add(1800,function(){ petAnim('a-jump',900); say3('mid'); ding(900); });
  bye(e,3400); add(3300,function(){ fx(['⭐','☁️','✨'],8,'up'); say3('end'); }); end=4200; }
 else if(s==='hug'){ var h=S(it[0],'hm-held',cx+B.w*0.8,top+B.h*0.6,fs*0.9); h.style.transition='left .7s,top .7s,transform .7s'; say3('start');
  add(50,function(){ h.style.left=(mx-fs*0.2)+'px'; h.style.top=(my+fs*0.2)+'px'; h.style.transform='scale(.85)'; });
  [0,1,2].forEach(function(i){ add(900+i*700,function(){ petAnim('a-love',700); fx(['❤️','💕','💖'],4,'up'); try{ tone(600+i*120,.12,'sine',.1,0); }catch(e){} if(i===1)say3('mid'); }); });
  add(3200,function(){ pop(room,'Hug!',cx+B.w*0.3,top); setPose('happy',1200,true); say3('end'); }); bye(h,3800); end=4100; }
 else if(s==='build'){ say3('start'); var bs=[]; for(var i=0;i<4;i++)(function(i){ add(400+i*600,function(){ var b=S(it[0],'hm-held pf-popin',cx+B.w*0.55,top+B.h*0.85-i*fs*0.55,fs*0.6); bs.push(b); ding(500+i*120); pop(room,String(i+1),cx+B.w*0.95,top+B.h*0.8-i*fs*0.55); if(i===2)say3('mid'); }); })(i);
  add(3000,function(){ petAnim('a-jump',900); setPose('happy',1200,true); fx(['🎉','⭐','✨'],10,'up'); say3('end'); }); add(3900,function(){ bs.forEach(function(b){ b.remove(); }); }); end=4100; }
 else if(s==='music'){ var m=S(it[0],'hm-held pf-sway',cx+B.w*0.55,top+B.h*0.5,fs*0.85); say3('start');
  var iv=setInterval(function(){ var n=S(['🎵','🎶','♪','♫'][(Math.random()*4)|0],'pf-note',cx+B.w*(0.2+Math.random()*0.6),top+B.h*0.2,22+Math.random()*16); n.style.setProperty('--dx',((Math.random()-.5)*80)+'px'); setTimeout(function(){ n.remove(); },1400); try{ tone([523,587,659,784,880][(Math.random()*5)|0],.15,'triangle',.08,0); }catch(e){} },330); T.push(iv);
  add(300,function(){ petAnim('a-love',3000); }); add(1600,function(){ say3('mid'); }); add(3300,function(){ clearInterval(iv); m.remove(); say3('end'); pop(room,'Bravo!',cx,top); }); end=4000; }
 else if(s==='roll'){ var r=S(it[0],'hm-held pf-roll',cx+B.w*0.7,top+B.h*0.95,fs*0.85); say3('start'); add(200,function(){ petAnim('a-wiggle',800); });
  add(1000,function(){ pop(room,'Wheee!',cx-B.w*0.6,top+10); petAnim('a-jump',900); ding(600); }); add(2200,function(){ say3('mid'); petAnim('a-jump',900); ding(800); }); bye(r,3300); add(3300,function(){ fx(['💨','⭐'],6,'up'); say3('end'); }); end=3900; }
 else if(s==='orbit'){ var o=S(it[0],'hm-held',mx,my,fs*0.7); o.style.setProperty('--r',(B.w*0.75)+'px'); o.style.transformOrigin='50% 50%'; say3('start');
  add(200,function(){ o.classList.add('pf-orbit'); petAnim('a-wiggle',2400); ding(650); }); add(1300,function(){ say3('mid'); pop(room,'Look!',cx,top-6); }); bye(o,2800); add(2800,function(){ petAnim('a-jump',900); fx(['✨','⭐','💫'],8,'up'); say3('end'); }); end=3700; }
 else if(s==='bounce'){ var bb=S(it[0],'hm-held pf-bounce',cx+B.w*0.7,top+B.h*0.75,fs*0.7); say3('start');
  [0,1,2,3,4].forEach(function(i){ add(280+i*550,function(){ try{ tone(300+i*60,.06,'square',.08,0); }catch(e){} if(i%2===0)setPose('open',260,true); }); }); add(1400,function(){ say3('mid'); petAnim('a-jump',900); });
  add(2900,function(){ pop(room,'Boing!',cx+B.w*0.5,top); say3('end'); fx(['⭐'],5,'up'); }); bye(bb,3000); end=3600; }
 else if(s==='magic'){ var w=S(it[0],'hm-held pf-spin',cx+B.w*0.6,top+B.h*0.3,fs*0.75); say3('start'); var gl=document.createElement('div'); gl.className='pf-glow'; gl.style.cssText='left:'+(cx-B.w*0.7)+'px;top:'+(top-B.h*0.1)+'px;width:'+(B.w*1.4)+'px;height:'+(B.w*1.4)+'px;'; room.appendChild(gl);
  [0,1,2].forEach(function(i){ add(400+i*800,function(){ fx(['✨','⭐','💫','🌟'],10,'up'); try{ tone(900+i*200,.12,'sine',.1,0); tone(1350+i*200,.12,'sine',.08,.06); }catch(e){} if(i===1)say3('mid'); petAnim('a-love',700); }); });
  add(2900,function(){ pop(room,'Magic!',cx,top-6); setPose('happy',1200,true); say3('end'); }); bye(w,3200); bye(gl,3400); end=3900; }
 /* ---------- COMER ---------- */
 else if(s==='slurp'){ var cup=S(it[0],'hm-held',mx-fs*0.15,my,fs*0.9); say3('start');
  [0,1,2,3].forEach(function(i){ add(700+i*650,function(){ setPose('open',300,true); setTimeout(function(){ setPose('idle'); },350); pop(room,['Slurp!','Glu glu!','Slurp!','Ahh!'][i],mx+fs*0.6,my-18); try{ tone(400-i*30,.12,'sine',.1,0); }catch(e){} fx(['💧','○'],3,'bub'); cup.style.transform='rotate('+(-15-i*12)+'deg)'; if(i===1)say3('mid'); }); });
  add(3500,function(){ cup.remove(); say3('end'); petAnim('a-love',1100); fx(['❤️','😋'],5,'up'); }); end=4300; }
 else if(s==='toss'){ say3('start'); [0,1,2,3].forEach(function(i){ add(400+i*700,function(){ var f=S(it[0],'hm-held pf-toss',cx+B.w*0.9,top+B.h*0.7,fs*0.55); f.style.setProperty('--dx',(-B.w*0.4)+'px'); f.style.setProperty('--dx2',(-B.w*0.85)+'px');
   setTimeout(function(){ f.remove(); setPose('open',260,true); setTimeout(function(){ setPose('idle'); },300); pop(room,['Ham!','Got it!','Ñam!','Yum!'][i],mx+fs*0.4,my-20); try{ tone(700+i*80,.07,'square',.09,0); }catch(e){} petAnim('a-chew',500); },800); if(i===2)say3('mid'); }); });
  add(3500,function(){ say3('end'); petAnim('a-love',1100); fx(['❤️','💕'],5,'up'); }); end=4300; }
 else if(s==='spicy'){ var pp=S(it[0],'hm-held',mx-fs*0.15,my,fs*0.8); say3('start'); add(900,function(){ pp.remove(); setPose('open',1200,true); petAnim('a-shake',900); pop(room,'Hot hot!',mx+fs*0.5,my-20); try{ tone(200,.3,'sawtooth',.08,0); }catch(e){} });
  var iv2; add(1200,function(){ iv2=setInterval(function(){ fx(['🔥','💨'],2,'up'); },180); T.push(iv2); }); add(2600,function(){ clearInterval(iv2); say3('mid'); pop(room,'Water!',cx,top); fx(['💧'],6,'up'); });
  add(3400,function(){ say3('end'); petAnim('a-jump',900); fx(['😆','❤️'],4,'up'); }); end=4200; }
 else if(s==='cold'){ var ic=S(it[0],'hm-held',mx-fs*0.15,my,fs*0.9); say3('start'); [0,1].forEach(function(i){ add(700+i*700,function(){ setPose('open',300,true); setTimeout(function(){ setPose('idle'); },350); ic.style.clipPath=bitePoly((i+1)*45); try{ tone(900,.06,'sine',.08,0); }catch(e){} }); });
  add(2100,function(){ ic.remove(); var b=document.querySelector('.hm-friend'); if(b){ b.classList.add('pf-shiver'); setTimeout(function(){ b.classList.remove('pf-shiver'); },1300); } pop(room,'Brrr! Cold!',mx+fs*0.4,my-20); fx(['❄️','🥶'],6,'up'); say3('mid'); });
  add(3400,function(){ say3('end'); petAnim('a-love',1100); fx(['❤️','😋'],5,'up'); }); end=4200; }
 else if(s==='feast'){ say3('start'); var pcs=[]; for(var j=0;j<3;j++)pcs.push(S(it[0],'hm-held pf-popin',mx-fs*0.6+j*fs*0.55,my+fs*0.5,fs*0.55));
  pcs.forEach(function(p0,i){ add(800+i*800,function(){ p0.style.transition='left .3s,top .3s,transform .3s'; p0.style.left=(mx)+'px'; p0.style.top=(my)+'px'; p0.style.transform='scale(.3)'; setTimeout(function(){ p0.remove(); setPose('open',260,true); setTimeout(function(){ setPose('idle'); },300); petAnim('a-chew',600); fx(['·','•','✦'],6,'crumb'); try{ tone(260,.07,'square',.12,0); }catch(e){} pop(room,['One!','Two!','Three!'][i],mx+fs*0.6,my-20); },320); if(i===1)say3('mid'); }); });
  add(3500,function(){ say3('end'); var t=S('😋','hm-pop big',mx-10,my-10); setTimeout(function(){ t.remove(); },1200); petAnim('a-love',1100); fx(['❤️','🎉'],6,'up'); }); end=4400; }
 else if(s==='gnaw'){ var gn=S(it[0],'hm-held',mx-fs*0.2,my+4,fs*0.85); say3('start'); var iv3=setInterval(function(){ gn.style.transform='rotate('+((Math.random()-.5)*30)+'deg)'; fx(['·','•'],2,'crumb'); try{ tone(180+Math.random()*60,.05,'square',.08,0); }catch(e){} },160); T.push(iv3);
  add(400,function(){ petAnim('a-chew',2400); }); add(1500,function(){ pop(room,'Crunch crunch!',mx+fs*0.5,my-20); say3('mid'); }); add(3000,function(){ clearInterval(iv3); gn.remove(); say3('end'); petAnim('a-love',1100); fx(['❤️','😋'],5,'up'); }); end=3900; }
 /* ---------- BAÑO ---------- */
 else if(s==='shower'){ var hd=S(it[0],'hm-held',cx+B.w*0.15,top-fs*0.9,fs*0.8); say3('start'); var iv4=setInterval(function(){ for(var q=0;q<3;q++){ var d=S('💧','pf-drop',cx-B.w*0.4+Math.random()*B.w*0.9,top-fs*0.3,16+Math.random()*10); (function(d){ setTimeout(function(){ d.remove(); },900); })(d); } },120); T.push(iv4);
  add(300,function(){ petAnim('a-bath',2600); try{ tone(700,.05,'sine',.08,0); }catch(e){} }); add(1500,function(){ say3('mid'); pop(room,'Splash!',cx+B.w*0.4,top+10); });
  add(3000,function(){ clearInterval(iv4); hd.remove(); petAnim('a-shake',900); fx(['✨','💧'],10,'up'); say3('end'); }); end=4000; }
 else if(s==='bubbles'){ var so=S(it[0],'hm-held scrub',cx-fs*0.3,top+B.h*0.4,fs*0.7); say3('start'); var iv5=setInterval(function(){ var bu=S('🫧','pf-rise',cx-B.w*0.5+Math.random()*B.w,top+B.h*0.6,24+Math.random()*30); setTimeout(function(){ bu.remove(); },1600); },160); T.push(iv5);
  add(300,function(){ petAnim('a-bath',2600); }); add(1400,function(){ pop(room,'Bubbles!',cx+B.w*0.4,top); say3('mid'); try{ tone(1200,.05,'sine',.06,0); tone(1500,.05,'sine',.06,.08); }catch(e){} });
  add(3000,function(){ clearInterval(iv5); so.remove(); petAnim('a-shake',900); fx(['✨','🫧'],10,'up'); pop(room,'Pop!',cx,top-6); say3('end'); }); end=4000; }
 else if(s==='brush'){ var br=S(it[0],'hm-held',cx+B.w*0.5,top+B.h*0.2,fs*0.7); br.style.transition='left .35s,top .35s'; say3('start'); var spots=[[0.4,0.1],[-0.3,0.25],[0.35,0.5],[-0.35,0.6],[0.2,0.3],[-0.1,0.05]];
  spots.forEach(function(p,i){ add(300+i*420,function(){ br.style.left=(cx+B.w*p[0])+'px'; br.style.top=(top+B.h*p[1])+'px'; fx(['✨'],2,'up'); try{ tone(1000+i*60,.04,'sine',.06,0); }catch(e){} if(i===3)say3('mid'); }); });
  add(3000,function(){ br.remove(); petAnim('a-jump',900); fx(['✨','🌟','💖'],10,'up'); pop(room,'Shiny!',cx,top-6); say3('end'); }); end=3900; }
 else if(s==='float'){ var tb=S('🛁','hm-tub',cx-fs*0.9,top+B.h*0.55,fs*2.2), fl=S(it[0],'hm-held pf-bob',cx-fs*0.6,top+B.h*0.5,fs*0.6); say3('start');
  add(300,function(){ petAnim('a-bath',2600); }); add(900,function(){ pop(room,it[1]==='rubber duck'?'Quack!':'Splash!',cx-fs*0.2,top+B.h*0.3); try{ tone(500,.1,'square',.06,0); }catch(e){} }); add(1800,function(){ say3('mid'); fx(['💧','🫧'],6,'bub'); });
  add(3000,function(){ tb.remove(); fl.remove(); petAnim('a-shake',900); fx(['✨','💧'],10,'up'); say3('end'); }); end=4000; }
 /* ---------- DORMIR ---------- */
 else if(s==='lullaby'||s==='camp'||s==='cloud'||s==='lamp'){ room.classList.add('dark'); say3('start'); var extra=[];
  if(s==='lullaby'){ var bk=S(it[0],'hm-held',cx+B.w*0.5,top+B.h*0.5,fs*0.75); extra.push(bk); var iv6=setInterval(function(){ var n=S(['🎵','🎶','⭐','🌙'][(Math.random()*4)|0],'pf-note',cx+B.w*(Math.random()-.2),top+B.h*0.2,20+Math.random()*12); n.style.setProperty('--dx',((Math.random()-.5)*70)+'px'); setTimeout(function(){ n.remove(); },1400); try{ tone([392,440,523,587][(Math.random()*4)|0],.4,'sine',.05,0); }catch(e){} },450); T.push(iv6); add(3800,function(){ clearInterval(iv6); }); }
  if(s==='camp'){ var tn=S(it[0],'hm-held pf-popin',cx-fs*1.0,top+B.h*0.2,fs*2.2); extra.push(tn); for(var st2=0;st2<6;st2++)extra.push(S('⭐','pf-up',cx-B.w*0.9+st2*B.w*0.35,top-fs*0.6+(st2%2)*20,16)); }
  if(s==='cloud'){ var cl=S(it[0],'hm-held',cx-fs*0.8,top+B.h*0.65,fs*1.9); extra.push(cl); var fr=document.querySelector('.hm-friend'); if(fr){ fr.classList.add('pf-up'); add(3900,function(){ fr.classList.remove('pf-up'); }); } extra.push(S('🌙','pf-up',cx+B.w*0.7,top-fs*0.4,34)); }
  if(s==='lamp'){ var lp=S(it[0],'hm-held',cx+B.w*0.6,top+B.h*0.4,fs*0.7); extra.push(lp); var g2=document.createElement('div'); g2.className='pf-glow'; g2.style.cssText='left:'+(cx-B.w*0.9)+'px;top:'+(top-B.h*0.3)+'px;width:'+(B.w*1.8)+'px;height:'+(B.w*1.8)+'px;'; room.appendChild(g2); extra.push(g2);
   for(var ff=0;ff<5;ff++)extra.push(S('✨','pf-up',cx-B.w*0.6+ff*B.w*0.3,top+(ff%2)*30,14)); }
  add(200,function(){ petAnim('a-sleep',3800); setTimeout(function(){ setPose('closed',3500,true); },700); });
  [0,1,2,3].forEach(function(i){ add(900+i*700,function(){ var z=S(i%2?'z':'Z','hm-z',cx+B.w*0.3,top+B.h*0.05,28+i*6); setTimeout(function(){ z.remove(); },1800); }); });
  add(4100,function(){ room.classList.remove('dark'); extra.forEach(function(x){ x.remove(); }); petAnim('a-stretch',1100); say3('end'); fx(['☀️','✨'],4,'up'); }); end=5100; }
 else return false;
 add(end,done); return true; };
})();
