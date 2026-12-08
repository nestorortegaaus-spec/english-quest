/* ☁️ RESPALDO EN LA NUBE (Firebase PROPIO de English Quest: english-quest-5d8f8 — nunca uno de MOX).
   La app sube sola el progreso (S) cada pocos minutos a Firestore: progress/{uid} con uid anónimo de este celular.
   PRIVACIDAD: nunca se sube el nombre (S.name se reemplaza por "Exploradora"), ni fotos, ni escuela.
   Los datos de firebaseConfig NO son secretos (identifican el proyecto); la seguridad la dan las reglas de Firestore:
   cada celular solo escribe su propio documento y solo el usuario lector puede leer.
   Usa la API REST (sin SDK). Si no hay internet, no pasa nada: lo intenta más tarde. */
(function(){
var CFG={apiKey:'AIzaSyBG2g4ehzebsS0kGvXvHx8KuhHZgPqpkWM',projectId:'english-quest-5d8f8'};
var KEY='eqCloud', EVERY=3*60000, last='', busy=false;
function st(){ try{ return JSON.parse(localStorage.getItem(KEY)||'{}'); }catch(e){ return {}; } }
function put(o){ try{ localStorage.setItem(KEY,JSON.stringify(o)); }catch(e){} }
function post(url,body,form){ return fetch(url,{method:'POST',headers:{'Content-Type':form?'application/x-www-form-urlencoded':'application/json'},body:form?body:JSON.stringify(body)}).then(function(r){ if(!r.ok)throw new Error('http '+r.status); return r.json(); }); }
/* sesión anónima: se crea una vez por celular y se renueva sola */
function token(){ var c=st(), now=Date.now();
 if(c.id&&c.exp>now+60000)return Promise.resolve(c);
 if(c.rt)return post('https://securetoken.googleapis.com/v1/token?key='+CFG.apiKey,'grant_type=refresh_token&refresh_token='+encodeURIComponent(c.rt),true)
  .then(function(j){ c.id=j.id_token; c.rt=j.refresh_token; c.uid=j.user_id; c.exp=now+(+j.expires_in)*1000; put(c); return c; });
 return post('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+CFG.apiKey,{returnSecureToken:true})
  .then(function(j){ c={id:j.idToken,rt:j.refreshToken,uid:j.localId,exp:now+(+j.expiresIn)*1000}; put(c); return c; }); }
function payload(){ var d=JSON.parse(JSON.stringify(S||{})); d.name='Exploradora'; /* nunca el nombre real */
 return JSON.stringify(d); }
function sync(force){ if(window.TEST_SNAP||busy||!window.S||!S.name||!navigator.onLine)return; var data=payload(); if(!force&&data===last)return; busy=true;
 token().then(function(c){
  var url='https://firestore.googleapis.com/v1/projects/'+CFG.projectId+'/databases/(default)/documents/progress/'+c.uid;
  var body={fields:{data:{stringValue:data},t:{timestampValue:new Date().toISOString()},ver:{stringValue:String(window.APP_VER||'')},
   ua:{stringValue:String(navigator.userAgent).slice(0,160)},size:{integerValue:String(data.length)}}};
  return fetch(url,{method:'PATCH',keepalive:data.length<60000,headers:{'Content-Type':'application/json','Authorization':'Bearer '+c.id},body:JSON.stringify(body)})
   .then(function(r){ if(r.status===401||r.status===403){ var cc=st(); cc.exp=0; put(cc); } if(!r.ok)throw new Error('http '+r.status); last=data; var cc2=st(); cc2.ok=Date.now(); put(cc2); syncSum(c); });
 }).catch(function(){}).then(function(){ busy=false; }); }
/* 📊 RESUMEN ANÓNIMO (summary/{uid}, lectura pública, decisión del dueño 30/11): solo números y palabras en inglés del juego.
   NUNCA nombre, fotos, escuela ni textos que ella escriba. Lo lee la revisión automática semanal. */
function summary(){ var h=S.hist||{}, k=Object.keys(h), d=new Date(), days=[];
 for(var i=0;i<30;i++){ var x=new Date(d); x.setDate(d.getDate()-i); var dk=(window.dkey?dkey(x):''), l=(S.dlog||{})[dk]; if(l||(S.days||{})[dk])days.push({d:dk,min:Math.round(((l&&l.sec)||0)/60),ok:(l&&l.ok)||0,n:(l&&l.n)||0,stops:(S.days||{})[dk]||0,phr:(S.phrD||{})[dk]||0}); }
 var hard=k.filter(function(w){return h[w][1]>0;}).sort(function(a,b){return (h[b][1]-h[b][0]*0.3)-(h[a][1]-h[a][0]*0.3);}).slice(0,25).map(function(w){return [w,h[w][0],h[w][1]];});
 var learn=Object.keys(S.learnD||{}).sort(function(a,b){return S.learnD[b]<S.learnD[a]?-1:1;});
 var miss=(S.phrMiss||[]).slice(-20).map(function(m){ try{ return PHR[m.p].en.replace('{}',m.w); }catch(e){ return ''; } }).filter(Boolean);
 var games={}; ['kart','bug','run','bricks','brk','maze','guard','dino'].forEach(function(g){ var o=S[g]; if(o&&typeof o==='object')games[g]={lv:o.lv||o.unl||0,best:o.best||0,wins:o.wins||0}; });
 return {ver:String(window.APP_VER||''),world:S.world||1,prog:S.prog||0,lvl:window.lvl?lvl():0,streak:S.streak||0,gems:S.gems||0,
  certs:Object.keys(S.certs||{}).filter(function(c){return !/^f_/.test(c);}),practiced:k.length,learned:learn.length,learnedRecent:learn.slice(0,30),
  hard:hard,phrLearned:Object.keys(S.phrL||{}).length,phrMiss:miss,days:days,carts:S.carts||[],games:games,alb:S.alb?Object.keys(S.alb.own||{}).length:0,
  chat:S.chatSt?{n:S.chatSt.n||0,said:S.chatSt.said||0,tap:S.chatSt.tap||0}:null,limit:window.limitMin?limitMin():0,
  eco:Object.keys(S.eco||{}).sort().slice(-30).map(function(k){ var e=S.eco[k]; return {d:k,earn:e.earn,spend:e.spend,by:e.by,from:e.from,crys:e.crys,arcMin:Math.round(e.arc/60),islMin:Math.round((e.isl||0)/60),casaMin:Math.round((e.casa||0)/60)}; }),
  owned:{carts:(S.carts||[]).length,pets:(S.pets||[]).length,bugTracks:S.bug&&S.bug.own?S.bug.own.length:0,bugCars:S.bug&&S.bug.cars?S.bug.cars.length:0},crys:S.crys||0,crysMax:window.crysMax?crysMax():0}; }
var lastSum='';
function syncSum(c){ try{ var j=JSON.stringify(summary()); if(j===lastSum)return; var url='https://firestore.googleapis.com/v1/projects/'+CFG.projectId+'/databases/(default)/documents/summary/'+c.uid;
 fetch(url,{method:'PATCH',headers:{'Content-Type':'application/json','Authorization':'Bearer '+c.id},body:JSON.stringify({fields:{data:{stringValue:j},t:{timestampValue:new Date().toISOString()}}})}).then(function(r){ if(r.ok)lastSum=j; }).catch(function(){}); }catch(e){} }
window.cloudSync=sync; window.cloudInfo=function(){ var c=st(); return {uid:c.uid||'',ok:c.ok||0}; };
setTimeout(function(){ sync(true); },8000);
setInterval(function(){ if(document.visibilityState==='visible')sync(false); },EVERY);
document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='hidden')sync(false); });
})();
