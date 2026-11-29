/* 🎵 MÚSICA DEL INICIO: una canción instrumental infantil DISTINTA para cada mundo, compuesta por la app (Web Audio, sin archivos).
   Cada mundo combina su propia progresión de acordes, escala, tempo, instrumentos y una melodía generada con la semilla del mundo,
   así no se repiten entre mundos. Suena solo en el camino (s-path), bajita, y se apaga en el panel de padres (S.hmOff). */
(function(){
var PROG=[ /* grados (0=I) de progresiones alegres */
 [0,5,3,4],[0,3,4,0],[0,4,5,3],[0,3,0,4],[5,3,0,4],[0,2,3,4],[0,5,1,4],[3,4,0,0],[0,4,3,4],[0,1,3,4],[0,3,5,4],[0,5,3,1]];
var SCALES={major:[0,2,4,5,7,9,11],lydian:[0,2,4,6,7,9,11],mixo:[0,2,4,5,7,9,10],penta:[0,2,4,7,9,12,14]};
var KEYS=[60,62,57,65,64,55,59,61,63,58,56,66];
var VOICES=[ /* [melodía, acompañamiento, bajo] */
 ['sine','triangle','sine'],['triangle','sine','triangle'],['square','sine','sine'],['sine','sine','triangle'],['triangle','triangle','sine'],['sawtooth','sine','triangle']];
var STYLES=['waltz','march','lullaby','bounce','arp','skip'];
function rng(seed){ return function(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }; }
function song(w){ var r=rng(w*7919+13), sc=Object.keys(SCALES)[(w*3)%4], i=w-1;
 var s={ prog:PROG[i%PROG.length], scale:SCALES[sc], key:KEYS[(i*5)%KEYS.length], voice:VOICES[(i*7)%VOICES.length], style:STYLES[(i*5+Math.floor(i/6))%STYLES.length],
  tempo:0.26+((i*11)%9)*0.025, mel:[] };
 if(s.style==='lullaby')s.tempo+=0.1; if(s.style==='march'||s.style==='bounce')s.tempo-=0.04;
 /* motivo de 8 notas con forma AABA + variación por mundo (grados de la escala; null = silencio) */
 function motif(){ var m=[], deg=Math.floor(r()*3)+2; for(var k=0;k<8;k++){ if(k>0&&r()<0.18){m.push(null);continue;} deg+=[-2,-1,-1,0,1,1,2][Math.floor(r()*7)]; deg=Math.max(0,Math.min(9,deg)); m.push(deg); } return m; }
 var A=motif(), B=motif(), A2=A.slice(); A2[7]=0; s.mel=A.concat(A2,B,A2); return s; }
/* 🕹️ canción de la SALA DE JUEGOS: estilo videojuego retro (chiptune), rápida, con onda cuadrada y arpegios */
function arcadeSong(){ return {prog:[0,5,3,4], scale:SCALES.major, key:62, voice:['square','square','triangle'], style:'chip', tempo:0.2,
 mel:[4,null,4,null,4,2,4,null, 6,null,null,null,1,null,null,null, 2,null,0,null,1,2,1,0, 4,null,5,4,2,null,null,null]}; }
function deg2midi(s,d,oct){ var sc=s.scale, o=Math.floor(d/7); return s.key+(oct||0)*12+sc[d%7]+12*o; }
function chord(s,root){ return [0,2,4].map(function(x){ return deg2midi(s,root+x,-1); }); }
var HM={on:false,iv:0,g:null,t:0,step:0,w:0};
function midi(n){ return 440*Math.pow(2,(n-69)/12); }
function note(c,f,t0,d,type,v){ var o=c.createOscillator(), g=c.createGain(); o.type=type; o.frequency.value=f; v*=3.2; if(type==='square'||type==='sawtooth')v*=0.35;
 g.gain.setValueAtTime(0.0001,t0); g.gain.exponentialRampToValueAtTime(v,t0+0.03); g.gain.exponentialRampToValueAtTime(0.0001,t0+d); o.connect(g); g.connect(HM.g); o.start(t0); o.stop(t0+d+0.05); }
function start(arc){ if(HM.on||S.hmOff||(typeof muted!=='undefined'&&muted))return; var c=AC(); if(!c||c.state!=='running')return;
 var w=arc?'arcade':(S.world||1), s=arc?arcadeSong():song(w); HM.on=true; HM.w=w; HM.g=c.createGain(); HM.g.gain.value=0.0001; var comp=c.createDynamicsCompressor(); comp.threshold.value=-10; comp.ratio.value=6; HM.g.connect(comp); comp.connect(c.destination); HM.g.gain.exponentialRampToValueAtTime(1.0,c.currentTime+1.5); /* volumen al máximo (pedido del dueño); el compresor evita que sature */
 HM.t=c.currentTime+0.15; HM.step=0; var b=s.tempo, V=s.voice;
 HM.iv=setInterval(function(){ if(!HM.on)return; while(HM.t<c.currentTime+0.7){ var st=HM.step, bar=Math.floor(st/8)%4, root=s.prog[bar], ch=chord(s,root), pos=st%8;
   /* bajo */ if(pos===0)note(c,midi(deg2midi(s,root,-2)),HM.t,b*3.6,V[2],0.06); if(s.style==='march'&&pos===4)note(c,midi(deg2midi(s,root+4,-2)),HM.t,b*1.8,V[2],0.05);
   /* acompañamiento según estilo */
   if(s.style==='waltz'){ if(pos%3===1||pos%3===2)ch.forEach(function(n){note(c,midi(n),HM.t,b*0.8,V[1],0.014);}); }
   else if(s.style==='chip'){ note(c,midi(ch[pos%3]+12),HM.t,b*0.45,'square',0.016); if(pos%4===0)note(c,midi(36+((pos/4)%2)*7),HM.t,b*0.25,'triangle',0.05); /* arpegio rápido + golpe de bombo 8-bit */ }
   else if(s.style==='arp'||s.style==='lullaby'){ note(c,midi(ch[[0,1,2,1][pos%4]]+12),HM.t,b*1.4,V[1],0.022); }
   else if(s.style==='bounce'||s.style==='skip'){ if(pos%2===1)ch.forEach(function(n){note(c,midi(n+12),HM.t,b*0.6,V[1],0.012);}); }
   else { if(pos%4===2)ch.forEach(function(n){note(c,midi(n+12),HM.t,b*0.9,V[1],0.014);}); }
   /* melodía (32 notas = 4 compases) */ var m=s.mel[st%32]; if(m!=null&&(s.style!=='skip'||pos%2===0||Math.random()<0.6))note(c,midi(deg2midi(s,m,1)),HM.t,b*(s.style==='lullaby'?1.6:1.0),V[0],0.04);
   HM.t+=b/2; HM.step++; } },180); }
function stop(){ if(!HM.on)return; HM.on=false; clearInterval(HM.iv); try{ var c=AC(), g=HM.g; g.gain.cancelScheduledValues(c.currentTime); g.gain.setValueAtTime(Math.max(0.0001,g.gain.value),c.currentTime); g.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+0.8); setTimeout(function(){ try{g.disconnect();}catch(e){} },1000); }catch(e){} }
function sync(){ var on=document.querySelector('.screen.on'), id=on&&on.id, arc=id==='s-arcade', want=(id==='s-path'||arc)&&!S.hmOff, key=arc?'arcade':(S.world||1);
 if(want&&HM.on&&HM.w!==key)stop(); if(want)start(arc); else stop(); } /* camino = canción del mundo · Sala de Juegos = canción de videojuego */
window.homeMusic={start:start,stop:stop,sync:sync,song:song};
/* el audio solo puede arrancar después de que la nena toque la pantalla */
['pointerdown','touchstart','keydown'].forEach(function(ev){ document.addEventListener(ev,function(){ setTimeout(sync,60); },{passive:true}); });
document.addEventListener('visibilitychange',function(){ if(document.visibilityState!=='visible')stop(); else setTimeout(sync,200); });
setInterval(sync,1500);
})();
