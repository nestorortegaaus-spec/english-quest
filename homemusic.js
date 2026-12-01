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
var STYLES=['waltz','lullaby','arp','pad','lullaby','waltz']; /* estilos tranquilos para el inicio */
function rng(seed){ return function(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }; }
/* canción relajada: 16 compases de melodía SIN estribillo repetido (cada frase es nueva), notas espaciadas y tempo lento */
function song(w){ var r=rng(w*7919+13), sc=Object.keys(SCALES)[(w*3)%4], i=w-1, p=PROG[i%PROG.length], p2=PROG[(i+5)%PROG.length];
 var s={ prog:p.concat(p2,p,p2.slice(0,3).concat([4])), scale:SCALES[sc], key:KEYS[(i*5)%KEYS.length], voice:VOICES[(i*7)%VOICES.length], style:STYLES[(i*5+Math.floor(i/6))%STYLES.length],
  tempo:0.6+((i*11)%7)*0.03, mel:[] };
 if(s.voice[0]==='square'||s.voice[0]==='sawtooth')s.voice=['triangle',s.voice[1],s.voice[2]]; /* sonidos suaves */
 var deg=Math.floor(r()*3)+2;
 for(var bar=0;bar<16;bar++){ for(var k=0;k<8;k++){
   var last=(bar%4===3&&k>=4);
   if(k%2===1||r()<0.3||(last&&k>4)){ s.mel.push(null); continue; } /* notas solo en tiempos fuertes y con respiros */
   if(last){ deg=[0,2,4][Math.floor(r()*3)]; s.mel.push(deg); continue; } /* final de frase: descansa en una nota del acorde */
   deg+=[-2,-1,-1,0,1,1,2][Math.floor(r()*7)]; deg=Math.max(0,Math.min(9,deg)); s.mel.push(deg); } }
 return s; }
/* 🕹️ canción de la SALA DE JUEGOS (dueño 1/12): 100 temas gamer distintos y CAMBIA TODOS LOS DÍAS (tema del día = día % 100).
   El tema 0 es la melodía original. Cada tema mezcla: tonalidad, escala, velocidad, instrumento principal, estilo de
   acompañamiento chiptune (arpegio, bajo saltarín, marcha, arpegio rápido, ondas) y una melodía con motivo pegadizo
   (A A' B A''), generada con la semilla del tema, así no se repiten. */
var ARC0=[4,null,4,null,4,2,4,null, 6,null,null,null,1,null,null,null, 2,null,0,null,1,2,1,0, 4,null,5,4,2,null,null,null];
function arcDay(){ var d=new Date(); return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/86400000)%100; }
function arcWeek(){ return arcDay(); } /* compatibilidad: ahora es el tema del día */
var CHIP=['chip','chipbass','chipmarch','chipfast','chipwave'];
function arcadeSong(n){ var i=n==null?arcDay():n, s={prog:[0,5,3,4], scale:SCALES.major, key:62, voice:['square','square','triangle'], style:'chip', tempo:0.34, mel:ARC0};
 if(i===0)return s;
 var r=rng(i*104729+7919), sk=['major','major','mixo','penta','lydian','major','penta','mixo'][i%8];
 s.prog=PROG[(i*7)%PROG.length].concat(PROG[(i*7+3)%PROG.length]); s.key=[62,60,64,57,65,59,55,63,61,58][i%10]; s.scale=SCALES[sk];
 s.tempo=0.27+((i*13)%9)*0.012; s.style=CHIP[(i*3+Math.floor(i/5))%CHIP.length];
 s.voice=[['square','square','triangle'],['triangle','square','triangle'],['sawtooth','square','triangle'],['square','triangle','square']][(i*11)%4];
 function motif(){ var m=[], d=Math.floor(r()*4)+2; for(var k=0;k<8;k++){ if((k%2===1&&r()<0.6)||r()<0.1){ m.push(null); continue; } d+=[-2,-1,1,2,3,-3,0,4][Math.floor(r()*8)]; d=Math.max(0,Math.min(10,d)); m.push(d); } return m; }
 function vary(m,t){ return m.map(function(x,k){ return x==null?null:(k>=4?Math.max(0,Math.min(10,x+t)):x); }); }
 function cad(m){ var c=m.slice(); c[6]=0; c[7]=null; return c; }
 var A=motif(), B=motif(), up=[1,2,-1,3][i%4];
 s.mel=A.concat(vary(A,up),B,cad(vary(A,-1)),A.concat(),vary(A,up),vary(B,2),cad(A)); return s; }
function deg2midi(s,d,oct){ var sc=s.scale, o=Math.floor(d/7); return s.key+(oct||0)*12+sc[d%7]+12*o; }
function chord(s,root){ return [0,2,4].map(function(x){ return deg2midi(s,root+x,-1); }); }
var HM={on:false,iv:0,g:null,t:0,step:0,w:0};
function midi(n){ return 440*Math.pow(2,(n-69)/12); }
function note(c,f,t0,d,type,v){ var o=c.createOscillator(), g=c.createGain(); o.type=type; o.frequency.value=f; v*=3.2; if(type==='square'||type==='sawtooth')v*=0.35;
 g.gain.setValueAtTime(0.0001,t0); g.gain.exponentialRampToValueAtTime(v,t0+0.03); g.gain.exponentialRampToValueAtTime(0.0001,t0+d); o.connect(g); g.connect(HM.g); o.start(t0); o.stop(t0+d+0.05); }
function start(arc){ if(HM.on||S.hmOff||(typeof muted!=='undefined'&&muted))return; var c=AC(); if(!c||c.state!=='running')return;
 var w=arc?'arcade'+arcWeek():(S.world||1), s=arc?arcadeSong():song(w); HM.on=true; HM.w=w; HM.g=c.createGain(); HM.g.gain.value=0.0001; var comp=c.createDynamicsCompressor(); comp.threshold.value=-10; comp.ratio.value=6; HM.g.connect(comp); comp.connect(c.destination); HM.g.gain.exponentialRampToValueAtTime(1.0,c.currentTime+1.5); /* volumen al máximo (pedido del dueño); el compresor evita que sature */
 HM.t=c.currentTime+0.15; HM.step=0; var b=s.tempo, V=s.voice;
 HM.iv=setInterval(function(){ if(!HM.on)return; while(HM.t<c.currentTime+0.7){ var st=HM.step, bar=Math.floor(st/8)%s.prog.length, root=s.prog[bar], ch=chord(s,root), pos=st%8;
   /* bajo */ if(pos===0)note(c,midi(deg2midi(s,root,-2)),HM.t,b*3.6,V[2],0.06); if(s.style==='march'&&pos===4)note(c,midi(deg2midi(s,root+4,-2)),HM.t,b*1.8,V[2],0.05);
   /* acompañamiento según estilo */
   if(s.style==='waltz'){ if(pos%3===1||pos%3===2)ch.forEach(function(n){note(c,midi(n),HM.t,b*0.8,V[1],0.014);}); }
   else if(s.style==='chip'){ if(pos%2===0)note(c,midi(ch[(pos/2)%3]+12),HM.t,b*0.7,'square',0.012); if(pos===0)note(c,midi(36),HM.t,b*0.4,'triangle',0.045); /* arpegio 8-bit tranquilo + bombo suave al empezar cada compás */ }
   else if(s.style==='chipbass'){ note(c,midi(deg2midi(s,root,pos%2?-1:-2)),HM.t,b*0.45,'square',0.016); if(pos%4===0)note(c,midi(36),HM.t,b*0.35,'triangle',0.05); if(pos%4===2)note(c,1800,HM.t,b*0.08,'square',0.004); }
   else if(s.style==='chipmarch'){ if(pos%2===0)ch.forEach(function(n){ note(c,midi(n+12),HM.t,b*0.35,'square',0.007); }); if(pos%4===0)note(c,midi(36),HM.t,b*0.4,'triangle',0.05); if(pos%4===2)note(c,190,HM.t,b*0.15,'sawtooth',0.02); }
   else if(s.style==='chipfast'){ note(c,midi(ch[pos%3]+12),HM.t,b*0.4,'square',0.01); if(pos%4===0)note(c,midi(36),HM.t,b*0.35,'triangle',0.05); }
   else if(s.style==='chipwave'){ if(pos===0)ch.forEach(function(n){ note(c,midi(n+12),HM.t,b*3.6,'triangle',0.012); }); if(pos%2===0)note(c,midi(deg2midi(s,root,-1)+(pos%4?7:0)),HM.t,b*0.5,'square',0.012); if(pos%4===0)note(c,midi(36),HM.t,b*0.35,'triangle',0.045); }
   else if(s.style==='arp'||s.style==='lullaby'){ if(pos%2===0)note(c,midi(ch[[0,1,2,1][(pos/2)%4]]+12),HM.t,b*2.2,V[1],0.018); }
   else if(s.style==='bounce'||s.style==='skip'){ if(pos%2===1)ch.forEach(function(n){note(c,midi(n+12),HM.t,b*0.6,V[1],0.012);}); }
   else if(s.style==='pad'){ if(pos===0)ch.forEach(function(n){note(c,midi(n+12),HM.t,b*3.8,V[1],0.012);}); }
   else { if(pos%4===2)ch.forEach(function(n){note(c,midi(n+12),HM.t,b*0.9,V[1],0.014);}); }
   /* melodía */ var m=s.mel[st%s.mel.length]; if(m!=null&&(s.style!=='skip'||pos%2===0||Math.random()<0.6))note(c,midi(deg2midi(s,m,1)),HM.t,b*(s.style.indexOf('chip')===0?1.3:1.9),V[0],0.04);
   HM.t+=b/2; HM.step++; } },180); }
function stop(){ if(!HM.on)return; HM.on=false; clearInterval(HM.iv); try{ var c=AC(), g=HM.g; g.gain.cancelScheduledValues(c.currentTime); g.gain.setValueAtTime(Math.max(0.0001,g.gain.value),c.currentTime); g.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+0.8); setTimeout(function(){ try{g.disconnect();}catch(e){} },1000); }catch(e){} }
function sync(){ var on=document.querySelector('.screen.on'), id=on&&on.id, arc=id==='s-arcade', want=arc&&!S.hmOff /* el inicio ya no tiene música (dueño 29/11): solo la Sala de Juegos */, key=arc?'arcade':(S.world||1);
 key=arc?'arcade'+arcWeek():key; if(want&&HM.on&&HM.w!==key)stop(); if(want)start(arc); else stop(); } /* camino = canción del mundo · Sala de Juegos = canción de videojuego */
window.homeMusic={start:start,stop:stop,sync:sync,song:song};
/* el audio solo puede arrancar después de que la nena toque la pantalla */
['pointerdown','touchstart','keydown'].forEach(function(ev){ document.addEventListener(ev,function(){ setTimeout(sync,60); },{passive:true}); });
document.addEventListener('visibilitychange',function(){ if(document.visibilityState!=='visible')stop(); else setTimeout(sync,200); });
setInterval(sync,1500);
})();
