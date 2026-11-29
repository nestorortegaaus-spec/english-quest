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
   .then(function(r){ if(r.status===401||r.status===403){ var cc=st(); cc.exp=0; put(cc); } if(!r.ok)throw new Error('http '+r.status); last=data; var cc2=st(); cc2.ok=Date.now(); put(cc2); });
 }).catch(function(){}).then(function(){ busy=false; }); }
window.cloudSync=sync; window.cloudInfo=function(){ var c=st(); return {uid:c.uid||'',ok:c.ok||0}; };
setTimeout(function(){ sync(true); },8000);
setInterval(function(){ if(document.visibilityState==='visible')sync(false); },EVERY);
document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='hidden')sync(false); });
})();
