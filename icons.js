/* 🎨 ÍCONOS PROPIOS (dirección de arte, ARTE.md · v446): reemplaza en pantalla los emojis del sistema de la
   interfaz (monedas, trofeos, etc.) por los íconos 3D de img/ic/. Así se ven iguales en todos los celulares.
   Funciona solo: mira todo texto que aparece en la página y cambia el emoji por <img class="eqi">.
   No toca: campos de texto, <option>, <canvas>, SVG, ni nada dentro de un elemento con clase "no-ic".
   Para sumar un ícono: agregar la imagen a img/ic/ y una línea en IC. */
(function(){
var IC={'⭐':'star','💎':'gem','🔮':'crystal','🔥':'fire','🏆':'trophy','🎓':'cap','🎙':'mic','🌱':'sprout','🏝':'island',
 '🏪':'shop','📒':'album','🎁':'gift','🏅':'medal','🚀':'rocket','❤':'heart','🎮':'img/ui/ic_pad.webp','🏠':'img/ui/ic_house.webp','📅':'img/ui/ic_cal.webp',
 '👂':'ear','🧩':'puzzle','💬':'bubble','👾':'monster','🕵':'magnifier','🎒':'backpack','🐾':'paw','🎈':'balloon','🎱':'bingo','🧱':'bricks',
 '🗣':'chat','🔢':'abacus','✏':'pencil','✍':'notebook','🧠':'brain','🕐':'clock',
 '↔':'opp','🎨':'paint','🎵':'notes','❓':'question','📸':'camera','🔠':'search','🙋':'hand','🗂':'folders','🔤':'abc','✅':'checkx','🔡':'blockpiece','🛡':'shield','🪙':'coin','🎉':'party','👑':'crown','🎯':'target',
 '🌼':'daisy','🏙':'city','🌲':'pine','🏰':'castle','🏖':'beach','❄':'snowflake','🐠':'fish','🐒':'monkey','🍭':'lollipop','🌵':'cactus','🦕':'dino','🧚':'wand','☁':'cloud','🐄':'cow','🎄':'xmastree','🏴‍☠️':'pirate','🎪':'circus','🎡':'ferris','🏕':'camp','🐞':'ladybug',
 '📚':'books','🌋':'volcano','🚂':'train','🌈':'rainbow','🧸':'teddy','🦒':'giraffe','🤖':'robot','🏛':'museum','🚒':'firetruck','🏥':'hospital','✈':'plane','⚽':'soccer','👻':'ghost','🍂':'leaf','🌍':'globe','🏁':'flag'};
var KEYS=Object.keys(IC).sort(function(a,b){return b.length-a.length;});
var RX=new RegExp('('+KEYS.join('|')+')\uFE0F?(?:\uD83C[\uDFFB-\uDFFF])?(?:\u200D[\u2640\u2642]\uFE0F?)?','g'), TEST=new RegExp(RX.source);
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,OPTION:1,SELECT:1,CANVAS:1,svg:1,SVG:1,TITLE:1,NOSCRIPT:1};
function bad(el){ for(var n=el;n&&n.nodeType===1;n=n.parentNode){ if(SKIP[n.nodeName]||(n.classList&&n.classList.contains('no-ic'))||n.isContentEditable)return true; } return !el; }
/* pantallas de premio: el emoji grande (.chest) pasa a ilustración héroe de img/rw */
var RW={'🌟':'stars','🔥':'flame','🎁':'chest','📖':'book','🏆':'trophy','💛':'heart','💪':'heart','🥇':'medal','🥈':'medal','🥉':'medal','🎓':'medal','🏅':'medal','🗺':'map','💎':'chest'};
function hero(t){ var p=t.parentNode; if(!p||!p.classList||!(p.classList.contains('chest')||p.classList.contains('hb-medal'))||p.children.length)return false; var k=(t.nodeValue||'').replace(/\uFE0F/g,'').trim(); if(!RW[k]||bad(p))return false;
 var i=document.createElement('img'); i.className='rwi'; i.alt=''; i.draggable=false; i.src='img/rw/'+RW[k]+'.webp'; p.classList.add('rwh'); p.replaceChild(i,t); return true; }
function fix(t){ var v=t.nodeValue; if(!v)return; if(hero(t))return; if(!TEST.test(v))return; var p=t.parentNode; if(!p||bad(p))return;
 var f=document.createDocumentFragment(), last=0, m; RX.lastIndex=0;
 while((m=RX.exec(v))){ if(m.index>last)f.appendChild(document.createTextNode(v.slice(last,m.index)));
  var i=document.createElement('img'); i.className='eqi'; i.alt=''; i.draggable=false; var q=IC[m[1]]; i.src=q.indexOf('/')>=0?q:'img/ic/'+q+'.webp'; f.appendChild(i); last=RX.lastIndex; }
 if(!last)return; if(last<v.length)f.appendChild(document.createTextNode(v.slice(last))); p.replaceChild(f,t); }
function walk(n){ if(n.nodeType===3){ fix(n); return; } if(n.nodeType!==1||SKIP[n.nodeName])return;
 var w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT,null), a=[], x; while((x=w.nextNode()))if(TEST.test(x.nodeValue)||(x.parentNode&&x.parentNode.classList&&(x.parentNode.classList.contains('chest')||x.parentNode.classList.contains('hb-medal'))))a.push(x); for(var k=0;k<a.length;k++)fix(a[k]); }
var st=document.createElement('style'); st.textContent='img.eqi{height:1.2em;width:auto;vertical-align:-.24em;display:inline-block;pointer-events:none;user-select:none;-webkit-user-drag:none;}'
 +'.chest.rwh{animation:rwIn .7s cubic-bezier(.3,1.6,.5,1) both,bounce 1.6s ease 0.7s infinite;line-height:0}'
 +'img.rwi{width:min(190px,46vw);height:auto;filter:drop-shadow(0 8px 10px rgba(0,0,0,.18));pointer-events:none;user-select:none;-webkit-user-drag:none}'
 +'@media (max-height:760px){img.rwi{width:120px}}'
 +'@keyframes rwIn{0%{transform:scale(.2) rotate(-12deg);opacity:0}100%{transform:none;opacity:1}}';
(document.head||document.documentElement).appendChild(st);
var mo=new MutationObserver(function(ms){ for(var i=0;i<ms.length;i++){ var m=ms[i]; if(m.type==='characterData')fix(m.target); else for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j]); } });
mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
if(document.body)walk(document.body);
document.addEventListener('DOMContentLoaded',function(){ walk(document.body); });
window.eqIconsWalk=walk;
})();
