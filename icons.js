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
 '↔':'opp','🎨':'paint','🎵':'notes','❓':'question','📸':'camera','🔠':'search','🙋':'hand','🗂':'folders','🔤':'abc','✅':'checkx','🔡':'blockpiece','🛡':'shield','🪙':'coin','🎉':'party','👑':'crown','🎯':'target'};
var KEYS=Object.keys(IC).sort(function(a,b){return b.length-a.length;});
var RX=new RegExp('('+KEYS.join('|')+')\uFE0F?(?:\uD83C[\uDFFB-\uDFFF])?(?:\u200D[\u2640\u2642]\uFE0F?)?','g'), TEST=new RegExp(RX.source);
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,OPTION:1,SELECT:1,CANVAS:1,svg:1,SVG:1,TITLE:1,NOSCRIPT:1};
function bad(el){ for(var n=el;n&&n.nodeType===1;n=n.parentNode){ if(SKIP[n.nodeName]||(n.classList&&n.classList.contains('no-ic'))||n.isContentEditable)return true; } return !el; }
function fix(t){ var v=t.nodeValue; if(!v||!TEST.test(v))return; var p=t.parentNode; if(!p||bad(p))return;
 var f=document.createDocumentFragment(), last=0, m; RX.lastIndex=0;
 while((m=RX.exec(v))){ if(m.index>last)f.appendChild(document.createTextNode(v.slice(last,m.index)));
  var i=document.createElement('img'); i.className='eqi'; i.alt=''; i.draggable=false; var q=IC[m[1]]; i.src=q.indexOf('/')>=0?q:'img/ic/'+q+'.webp'; f.appendChild(i); last=RX.lastIndex; }
 if(!last)return; if(last<v.length)f.appendChild(document.createTextNode(v.slice(last))); p.replaceChild(f,t); }
function walk(n){ if(n.nodeType===3){ fix(n); return; } if(n.nodeType!==1||SKIP[n.nodeName])return;
 var w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT,null), a=[], x; while((x=w.nextNode()))if(TEST.test(x.nodeValue))a.push(x); for(var k=0;k<a.length;k++)fix(a[k]); }
var st=document.createElement('style'); st.textContent='img.eqi{height:1.2em;width:auto;vertical-align:-.24em;display:inline-block;pointer-events:none;user-select:none;-webkit-user-drag:none;}';
(document.head||document.documentElement).appendChild(st);
var mo=new MutationObserver(function(ms){ for(var i=0;i<ms.length;i++){ var m=ms[i]; if(m.type==='characterData')fix(m.target); else for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j]); } });
mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
if(document.body)walk(document.body);
document.addEventListener('DOMContentLoaded',function(){ walk(document.body); });
window.eqIconsWalk=walk;
})();
