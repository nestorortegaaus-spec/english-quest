/* ☁️ CUENTA DE LA FAMILIA (Zokio, Etapa 2 · 12/12/2026)
   Firebase PROPIO de Zokio: proyecto zokio-acc63 (cuenta hola.zokio.app) — nunca uno de MOX.
   - Los padres entran con email y contraseña (Firebase Auth, API REST, sin SDK).
   - Cada chico es un PERFIL: families/{uid}/kids/{kid} (apodo, fecha de guardado, versión)
     y su progreso completo (S) va partido en pedazos families/{uid}/kids/{kid}/p/p00..p19 (Firestore admite 1 MB por documento).
   - Este dispositivo queda "vinculado" a un perfil: guarda solo cada 3 min si hubo cambios, y al salir de la app.
   - Al abrir: si otro dispositivo guardó más nuevo y acá no se jugó desde la última vez, baja el progreso de la nube solo.
     Si se jugó en los dos (conflicto), gana el de este dispositivo y la versión de la nube queda guardada en 'zkPrev' (unir progreso: pendiente).
   - firebaseConfig NO es secreto (identifica el proyecto). Lo que protege los datos son las reglas (firestore.rules):
     cada familia solo lee y escribe lo suyo. El pase y los pagos los va a escribir solo el administrador.
   - window.ZK_EMU = {auth:'http://host:9099', fs:'http://host:8080'} → usa el simulador de Firebase (pruebas). */
(function(){
var CFG={apiKey:'AIzaSyApA3s74Z-SgGbtQ_N5ijj0Ymxj6l9CiyU',projectId:'zokio-acc63'};
var EMU=window.ZK_EMU||null;
var AUTH=EMU?EMU.auth+'/identitytoolkit.googleapis.com/v1/':'https://identitytoolkit.googleapis.com/v1/';
var TOK=EMU?EMU.auth+'/securetoken.googleapis.com/v1/token':'https://securetoken.googleapis.com/v1/token';
var FS=(EMU?EMU.fs:'https://firestore.googleapis.com')+'/v1/projects/'+CFG.projectId+'/databases/(default)/documents';
var DOCN='projects/'+CFG.projectId+'/databases/(default)/documents';
/* 🔑 Entrar con Google (Google Identity Services, sin SDK): el botón de Google devuelve un "id_token" y Firebase lo canjea por la sesión
   (accounts:signInWithIdp). GCID = "ID de cliente web" del proveedor Google en Firebase (público, no es secreto). Vacío = botón oculto. */
var GCID=window.ZK_GCID||'693496394789-8ev1ipp1hu20mf4gh1l3r9ec1inh45es.apps.googleusercontent.com';
var REAUTH=null; /* uid que tiene que coincidir al confirmar "me olvidé la clave" */
var KEY='zkAcct', PREV='zkPrev', CHUNK=250000, EVERY=3*60000, busy=false, kidsCache=null, msg='';

function st(){ try{ return JSON.parse(localStorage.getItem(KEY)||'{}'); }catch(e){ return {}; } }
function put(o){ try{ localStorage.setItem(KEY,JSON.stringify(o)); }catch(e){} }
function hash(s){ var h=5381,i=s.length; while(i)h=(h*33)^s.charCodeAt(--i); return (h>>>0).toString(36)+'.'+s.length; }
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
function err(j,r){ var m=(j&&j.error&&(j.error.status||j.error.message))||('http '+r.status); /* Firestore: status (FAILED_PRECONDITION…); Auth: message (EMAIL_EXISTS…) */ var e=new Error(m); e.code=m; e.status=r.status; return e; }
function req(method,url,body,tok,form){ var h={'Content-Type':form?'application/x-www-form-urlencoded':'application/json'}; if(tok)h.Authorization='Bearer '+tok;
 return fetch(url,{method:method,headers:h,cache:'no-store',body:body==null?undefined:(form?body:JSON.stringify(body))})
  .then(function(r){ return r.text().then(function(t){ var j=null; try{ j=t?JSON.parse(t):{}; }catch(e){} if(!r.ok)throw err(j,r); return j||{}; }); }); }

/* ---------- sesión de los padres ---------- */
function setSess(j,email){ var c=st(); c.id=j.idToken||j.id_token; c.rt=j.refreshToken||j.refresh_token; c.uid=j.localId||j.user_id; c.exp=Date.now()+(+(j.expiresIn||j.expires_in))*1000; if(email)c.email=email; put(c); return c; }
function token(){ var c=st(); if(!c.rt)return Promise.reject(new Error('NO_SESSION'));
 if(c.id&&c.exp>Date.now()+60000)return Promise.resolve(c);
 return req('POST',TOK+'?key='+CFG.apiKey,'grant_type=refresh_token&refresh_token='+encodeURIComponent(c.rt),null,true).then(function(j){ return setSess(j); })
  .catch(function(e){ if(e.status===400){ var cc=st(); delete cc.rt; delete cc.id; put(cc); } throw e; }); }
function login(j,email){ if(REAUTH&&j.localId!==REAUTH)throw new Error('OTRA_CUENTA'); var c=setSess(j,email); kidsCache=null; setTimeout(syncPin,0); return c; }
function signUp(email,pass){ return req('POST',AUTH+'accounts:signUp?key='+CFG.apiKey,{email:email,password:pass,returnSecureToken:true}).then(function(j){ return login(j,email); }); }
function signIn(email,pass){ return req('POST',AUTH+'accounts:signInWithPassword?key='+CFG.apiKey,{email:email,password:pass,returnSecureToken:true}).then(function(j){ return login(j,email); }); }
function resetPass(email){ return req('POST',AUTH+'accounts:sendOobCode?key='+CFG.apiKey,{requestType:'PASSWORD_RESET',email:email}); }
function gIdp(cred){ return req('POST',AUTH+'accounts:signInWithIdp?key='+CFG.apiKey,{postBody:'id_token='+encodeURIComponent(cred)+'&providerId=google.com',requestUri:location.origin+location.pathname,returnSecureToken:true,returnIdpCredential:true})
 .then(function(j){ if(j.needConfirmation||!j.idToken)throw new Error('NEED_CONFIRMATION'); return login(j,j.email||''); }); }
var gsiP=null;
function gsi(){ if(window.google&&window.google.accounts&&window.google.accounts.id)return Promise.resolve(); if(gsiP)return gsiP;
 gsiP=new Promise(function(ok,ko){ var sc=document.createElement('script'); sc.src='https://accounts.google.com/gsi/client'; sc.async=true; sc.onload=ok; sc.onerror=function(){ gsiP=null; ko(new Error('Failed to fetch')); }; document.head.appendChild(sc); }); return gsiP; }
function gButton(boxId,onCred){ boxId=boxId||'zkG'; var box=document.getElementById(boxId); if(!box||!GCID)return;
 onCred=onCred||function(cred){ busyUI('Entrando con Google…'); gIdp(cred).then(function(){ say('✅ Entraste con Google.'); }).catch(function(e){ say(nice(e)); }); };
 gsi().then(function(){ var b2=document.getElementById(boxId); if(!b2)return;
  window.google.accounts.id.initialize({client_id:GCID,callback:function(r){ onCred(r.credential); },ux_mode:'popup',auto_select:false,cancel_on_tap_outside:true,itp_support:true});
  b2.innerHTML=''; window.google.accounts.id.renderButton(b2,{theme:'outline',size:'large',shape:'pill',text:'continue_with',locale:'es-419',width:Math.min(320,b2.clientWidth||300)}); })
 .catch(function(){ var b3=document.getElementById(boxId); if(b3)b3.innerHTML='<div class="pa-note">No se pudo cargar el botón de Google (¿sin internet?). Podés entrar con email.</div>'; }); }
function signOut(){ try{ localStorage.removeItem('zkKids'); }catch(e){}  try{ if(window.google&&window.google.accounts&&window.google.accounts.id)window.google.accounts.id.disableAutoSelect(); }catch(e){}  put({}); kidsCache=null; }

/* ---------- Firestore (REST) ---------- */
function val(v){ if(!v)return null; if('stringValue' in v)return v.stringValue; if('integerValue' in v)return +v.integerValue; if('timestampValue' in v)return v.timestampValue; if('booleanValue' in v)return v.booleanValue; return null; }
function obj(doc){ var o={id:doc.name.split('/').pop(),_ut:doc.updateTime||''}; var f=doc.fields||{}; Object.keys(f).forEach(function(k){ o[k]=val(f[k]); }); return o; }
function kidPath(c,kid){ return 'families/'+c.uid+'/kids/'+kid; }
function listKids(){ return token().then(function(c){ return req('GET',FS+'/families/'+c.uid+'/kids?pageSize=50',null,c.id); })
 .then(function(j){ kidsCache=(j.documents||[]).map(obj).sort(function(a,b){ return (a.c||'')<(b.c||'')?-1:1; }); try{ localStorage.setItem('zkKids',JSON.stringify(kidsCache.map(function(k){ return {id:k.id,n:k.n}; }))); }catch(e){} return kidsCache; }); }
function getKid(kid){ return token().then(function(c){ return req('GET',FS+'/'+kidPath(c,kid),null,c.id).then(obj); }); }
/* sube el progreso entero en una sola operación (todo o nada) */
function upload(kid,name,data,isNew,prevUt){ return token().then(function(c){
 var parts=[]; for(var i=0;i<data.length;i+=CHUNK)parts.push(data.slice(i,i+CHUNK)); if(!parts.length)parts=[''];
 if(parts.length>20)throw new Error('TOO_BIG');
 var base=DOCN+'/'+kidPath(c,kid), writes=[];
 var f={n:{stringValue:name},parts:{integerValue:String(parts.length)},sz:{integerValue:String(data.length)},ver:{stringValue:String(window.APP_VER||'').slice(0,40)},dev:{stringValue:devId()}};
 var w={update:{name:base,fields:f},updateTransforms:[{fieldPath:'u',setToServerValue:'REQUEST_TIME'}]};
 if(isNew){ w.currentDocument={exists:false}; w.updateTransforms.push({fieldPath:'c',setToServerValue:'REQUEST_TIME'}); }
 else { w.updateMask={fieldPaths:['n','parts','sz','ver','dev']}; w.currentDocument=prevUt?{updateTime:prevUt}:{exists:true}; } /* si otro dispositivo guardó en el medio, la nube lo rechaza (FAILED_PRECONDITION) */
 writes.push(w);
 parts.forEach(function(p,i){ writes.push({update:{name:base+'/p/p'+(i<10?'0':'')+i,fields:{d:{stringValue:p}}}}); });
 for(var k=parts.length;k<20;k++)writes.push({'delete':base+'/p/p'+(k<10?'0':'')+k});
 return req('POST',FS+':commit',{writes:writes},c.id).then(function(j){ var r=(j.writeResults||[])[0]; return (r&&r.updateTime)||new Date().toISOString(); }); }); }
function download(kid){ return token().then(function(c){ return Promise.all([req('GET',FS+'/'+kidPath(c,kid),null,c.id),req('GET',FS+'/'+kidPath(c,kid)+'/p?pageSize=30',null,c.id)])
 .then(function(r){ var k=obj(r[0]); k.u=k._ut; var ps=(r[1].documents||[]).map(obj).sort(function(a,b){return a.id<b.id?-1:1;}).slice(0,k.parts||0);
  if(ps.length!==(k.parts||0))throw new Error('PARTIAL'); return {kid:k,data:ps.map(function(p){return p.d||'';}).join('')}; }); }); }
function delKid(kid){ return token().then(function(c){ var base=DOCN+'/'+kidPath(c,kid), writes=[{'delete':base}];
 for(var k=0;k<20;k++)writes.push({'delete':base+'/p/p'+(k<10?'0':'')+k}); return req('POST',FS+':commit',{writes:writes},c.id); }); }
function delAccount(){ return listKids().then(function(ks){ return Promise.all(ks.map(function(k){ return delKid(k.id); }).concat([token().then(function(c){ return req('DELETE',FS+'/families/'+c.uid+'/cfg/pin',null,c.id); })])); })
 .then(function(){ return token(); }).then(function(c){ return req('POST',AUTH+'accounts:delete?key='+CFG.apiKey,{idToken:c.id}); }).then(function(){ signOut(); }); }

/* ---------- 🔒 clave de padres de la familia (families/{uid}/cfg/pin: solo la huella SHA-256, nunca la clave) ---------- */
function lpin(){ try{ return localStorage.getItem('zkPin')||''; }catch(e){ return ''; } }
function pushPin(h){ return token().then(function(c){ return req('PATCH',FS+'/families/'+c.uid+'/cfg/pin',{fields:{ph:{stringValue:h}}},c.id); }).catch(function(){}); }
/* la de la nube manda (es la misma en todos los dispositivos de la familia); si la nube no tiene, sube la de acá */
function syncPin(){ var c=st(); if(!c.rt)return Promise.resolve();
 return token().then(function(c2){ return req('GET',FS+'/families/'+c2.uid+'/cfg/pin',null,c2.id); })
  .then(function(j){ var ph=val(j.fields&&j.fields.ph); if(ph&&/^[0-9a-f]{64}$/.test(ph)){ try{ localStorage.setItem('zkPin',ph); }catch(e){} } })
  .catch(function(e){ if(e.status===404||/NOT_FOUND/.test(e.code||'')){ var h=lpin(); if(h)return pushPin(h); } }); }
window.zkSetPin=function(h){ if(st().rt)pushPin(h); };
/* "Me olvidé la clave": hay que entrar con la cuenta de la familia (la de este dispositivo, si ya hay una) */
window.zkForgot=function(cb){ var c=st(), ov=document.createElement('div'); ov.className='pk-ov pg-ov';
 REAUTH=c.rt?c.uid:null;
 ov.innerHTML='<div class="pg-box zk-fbox"><div class="pg-lock">🔑</div><h3>¿Olvidaste la clave?</h3><p>'+(c.rt?'Para elegir una nueva, entrá con la cuenta de la familia'+(c.email?' (<b>'+esc(c.email)+'</b>)':'')+'.':'Para elegir una nueva, entrá con la cuenta de la familia (o creala).')+'</p>'
  +(GCID?'<div id="zkFG" class="zk-g"></div><div class="zk-or">o con email y contraseña</div>':'')
  +'<input class="zk-in" id="zkFEm" type="email" autocomplete="username" placeholder="Email" value="'+esc(c.email||'')+'"><input class="zk-in" id="zkFPw" type="password" autocomplete="current-password" placeholder="Contraseña">'
  +'<div class="zk-msg" id="zkFMsg" style="display:none"></div><div class="zk-row"><button class="pa-pin" id="zkFIn">Entrar</button>'+(c.rt?'':'<button class="pa-pin" id="zkFUp">Crear cuenta</button>')+'</div><button class="pg-x" id="zkFX">Cancelar</button></div>';
 document.body.appendChild(ov);
 function m(t){ var e=ov.querySelector('#zkFMsg'); e.style.display=t?'':'none'; e.textContent=t||''; }
 function ok(){ REAUTH=null; ov.remove(); kidsCache=null; cb(); }
 function fail(e){ m(String(e&&e.message)==='OTRA_CUENTA'?'Esa no es la cuenta de la familia de este dispositivo.':nice(e)); }
 function go(up){ var em=ov.querySelector('#zkFEm').value.trim(), pw=ov.querySelector('#zkFPw').value; if(!/^\S+@\S+\.\S+$/.test(em)||pw.length<6)return m('Escribí el email y la contraseña (mínimo 6).'); m('Entrando…'); (up?signUp(em,pw):signIn(em,pw)).then(ok,fail); }
 ov.querySelector('#zkFIn').onclick=function(){ go(false); }; var up=ov.querySelector('#zkFUp'); if(up)up.onclick=function(){ go(true); };
 ov.querySelector('#zkFX').onclick=function(){ REAUTH=null; ov.remove(); };
 if(GCID)gButton('zkFG',function(cred){ m('Entrando con Google…'); gIdp(cred).then(ok,fail); }); };

/* ---------- 👧👦 ¿Quién juega? (al abrir la app, si la familia tiene 2 o más perfiles) ---------- */
function kidsLocal(){ try{ return JSON.parse(localStorage.getItem('zkKids')||'[]'); }catch(e){ return []; } }
var PCOL=['#FF8A65','#4FC3F7','#AED581','#BA68C8','#FFD54F','#4DB6AC'];
function pickerOpen(){ return document.getElementById('zkPick'); }
function picker(){ var c=st(); if(!c.rt||window.TEST_SNAP||pickerOpen())return;
 if(!c.kid&&hasProgress(localData()))return; /* dispositivo sin perfil y con avance suelto: se arregla desde el panel de padres */
 function openWith(ks){ if(!pickerOpen()){ var ov=document.createElement('div'); ov.id='zkPick'; ov.className='zk-pick'; document.body.appendChild(ov); } drawPick(ks); }
 var t0=Date.now(), ks=kidsLocal(); if(ks.length>=2)openWith(ks); /* al instante con la lista guardada; después se actualiza */
 if(navigator.onLine)listKids().then(function(k2){ if(k2.length>=2){ if(pickerOpen()||Date.now()-t0<6000)openWith(k2); } else if(pickerOpen())closePick(); }).catch(function(){}); }
function drawPick(ks){ var ov=pickerOpen(); if(!ov)return; var c=st();
 ov.innerHTML='<div class="zk-pbox"><h2>¿Quién juega?</h2><div class="zk-pkids">'+ks.map(function(k,i){ var me=k.id===c.kid;
  return '<button class="zk-pk'+(me?' on':'')+'" data-id="'+esc(k.id)+'"><span class="zk-av" style="background:'+PCOL[i%PCOL.length]+'">'+esc((k.n||'?').charAt(0).toUpperCase())+'</span><b>'+esc(k.n)+'</b>'+(me?'<small>jugando acá</small>':'')+'</button>'; }).join('')+'</div><div class="zk-pmsg" id="zkPMsg"></div></div>';
 ov.querySelectorAll('.zk-pk').forEach(function(b){ b.onclick=function(){ choose(b.dataset.id); }; }); }
function closePick(){ var ov=pickerOpen(); if(ov)ov.remove(); try{ sessionStorage.setItem('zkPicked','1'); }catch(e){} }
function choose(id){ try{ if(window.sTap)sTap(); }catch(e){} var c=st(), k=kidsLocal().filter(function(x){return x.id===id;})[0]; if(!k)return;
 if(id===c.kid){ closePick(); return; }
 var pm=document.getElementById('zkPMsg'); if(!navigator.onLine){ if(pm)pm.textContent='Sin internet: para cambiar de perfil hace falta conexión.'; return; }
 if(pm)pm.textContent='Cargando a '+k.n+'…'; var ov=pickerOpen(); if(ov)ov.classList.add('busy');
 (c.kid?sync(true):Promise.resolve()).then(function(){ return download(id); }).then(function(r){ var cc=st(); cc.kid=id; cc.kidN=k.n; put(cc); try{ sessionStorage.setItem('zkPicked','1'); }catch(e){} applyData(r.data,r.kid._ut,'¡Hola '+k.n+'! 👋'); })
  .catch(function(e){ var o2=pickerOpen(); if(o2)o2.classList.remove('busy'); var p2=document.getElementById('zkPMsg'); if(p2)p2.textContent=nice(e); }); }
var hiddenAt=0;

/* ---------- este dispositivo ---------- */
function devId(){ var c=st(); if(!c.dev){ c.dev=Math.random().toString(36).slice(2,10); put(c); } return c.dev; }
function localData(){ try{ if(window.save)save(); }catch(e){} try{ return localStorage.getItem('englishQuest')||''; }catch(e){ return ''; } }
function hasProgress(d){ try{ var o=JSON.parse(d||'{}'); return !!(o&&o.name); }catch(e){ return false; } }
/* guardar en la nube si hubo cambios desde la última vez */
function sync(force){ var c=st(); if(busy||!c.kid||!c.rt||window.TEST_SNAP||!navigator.onLine)return Promise.resolve(false);
 var d=localData(); if(!hasProgress(d))return Promise.resolve(false); var h=hash(d); if(!force&&h===c.h)return Promise.resolve(false);
 busy=true; return upload(c.kid,c.kidN||'',d,false,c.u).then(function(t){ var cc=st(); cc.h=h; cc.u=t; cc.ok=Date.now(); put(cc); return true; })
  .catch(function(e){ var cc=st(); cc.fail=String(e.code||e.message||e).slice(0,80); put(cc); if(e.code==='NOT_FOUND'||/no entity/i.test(e.code||'')){ delete cc.kid; put(cc); } if(/FAILED_PRECONDITION/.test(e.code||'')||e.status===409){ busy=false; pull(); } return false; })
  .then(function(x){ busy=false; return x; }); }
/* al abrir / al volver a la app: ¿otro dispositivo guardó después que este? → se baja lo de la nube.
   Si este dispositivo tenía algo sin subir, queda de respaldo en 'zkPrev' (unir los dos progresos: pendiente). */
function checkNewer(){ var c=st(); if(!c.kid||!c.rt||!navigator.onLine||window.TEST_SNAP)return Promise.resolve(false);
 return getKid(c.kid).then(function(k){ if(!k._ut||!c.u||k._ut===c.u)return false; return pull(); }).catch(function(){ return false; }); }
function pull(){ var c=st(); if(!c.kid)return Promise.resolve(false);
 return download(c.kid).then(function(r){ var loc=localData();
  if(hasProgress(loc)&&hash(loc)!==c.h){ try{ localStorage.setItem(PREV,JSON.stringify({t:new Date().toISOString(),d:loc})); }catch(e){} var cc=st(); cc.conf=new Date().toISOString(); put(cc); }
  applyData(r.data,r.kid._ut,'☁️ Se cargó el progreso de '+(r.kid.n||'tu perfil')+' guardado en otro dispositivo'); return true; }).catch(function(){ return false; }); }
function applyData(data,u,note){ window.ZK_LOADING=1; try{ sessionStorage.setItem('zkPicked','1'); }catch(e){} var cc=st(); cc.h=hash(data); cc.u=u; put(cc);
 try{ localStorage.setItem('englishQuest',data); if(note)localStorage.setItem('zkNote',note); }catch(e){ alert('No hay lugar en este dispositivo para cargar el progreso.'); return; }
 window.TEST_SNAP='zk'; /* evita que la app vuelva a guardar el progreso viejo antes de recargar */ location.reload(); }

/* ---------- panel para padres ---------- */
function ago(t){ if(!t)return 'nunca'; var m=Math.round((Date.now()-new Date(t).getTime())/60000); if(m<1)return 'recién'; if(m<60)return 'hace '+m+' min'; var h=Math.round(m/60); if(h<48)return 'hace '+h+' h'; return 'hace '+Math.round(h/24)+' días'; }
function say(m){ msg=m; render(); }
function nice(e){ var c=String((e&&(e.code||e.message))||e);
 var M={EMAIL_EXISTS:'Ese email ya tiene cuenta: tocá "Entrar".',EMAIL_NOT_FOUND:'No hay cuenta con ese email.',INVALID_PASSWORD:'Contraseña incorrecta.',INVALID_LOGIN_CREDENTIALS:'Email o contraseña incorrectos.',
  INVALID_EMAIL:'El email no es válido.',MISSING_PASSWORD:'Falta la contraseña.',TOO_MANY_ATTEMPTS_TRY_LATER:'Demasiados intentos. Probá en unos minutos.',USER_DISABLED:'Esta cuenta está desactivada.',
  NO_SESSION:'Tenés que entrar de nuevo con tu email.',NEED_CONFIRMATION:'Ese email ya tiene cuenta con contraseña: entrá con email y contraseña.',INVALID_IDP_RESPONSE:'Google no confirmó la cuenta. Probá de nuevo.',OPERATION_NOT_ALLOWED:'El ingreso con Google todavía no está activado.',PERMISSION_DENIED:'La nube todavía no tiene permisos (reglas de seguridad sin cargar).',TOO_BIG:'El progreso es demasiado grande para guardarlo.','Failed to fetch':'Sin internet. Probá de nuevo.'};
 if(/WEAK_PASSWORD/.test(c))return 'La contraseña tiene que tener al menos 6 caracteres.'; if(/permission/i.test(c))return M.PERMISSION_DENIED; return M[c]||('No se pudo ('+c+').'); }
function render(){ var el=document.getElementById('zkCard'); if(!el)return; var c=st(), h='<div class="pa-h">☁️ Cuenta de la familia<small>El progreso queda guardado en la nube y se puede seguir en cualquier dispositivo.</small></div>';
 if(msg)h+='<div class="zk-msg">'+esc(msg)+'</div>';
 if(!c.rt){
  if(GCID)h+='<div id="zkG" class="zk-g"></div><div class="zk-or">o con email y contraseña</div>';
  h+='<input class="zk-in" id="zkEm" type="email" autocomplete="username" placeholder="Email de mamá o papá" value="'+esc(c.email||'')+'">'
   +'<input class="zk-in" id="zkPw" type="password" autocomplete="current-password" placeholder="Contraseña (mínimo 6)">'
   +'<div class="zk-row"><button class="pa-pin" onclick="zkDo(\'in\')">Entrar</button><button class="pa-pin" onclick="zkDo(\'up\')">Crear cuenta</button></div>'
   +'<button class="pa-link" onclick="zkDo(\'reset\')">Me olvidé la contraseña</button>';
  el.innerHTML=h; if(GCID)gButton(); return; }
 h+='<div class="pa-note" style="margin:0 0 8px">Cuenta: <b>'+esc(c.email||'')+'</b></div>';
 var ks=kidsCache;
 if(!ks){ h+='<div class="pa-note">Cargando perfiles…</div>'; el.innerHTML=h; listKids().then(render).catch(function(e){ kidsCache=[]; msg=nice(e); render(); }); return; }
 if(!ks.length)h+='<div class="pa-note" style="margin:0 0 8px">Todavía no hay perfiles. Creá uno para cada chico que juega.</div>';
 ks.forEach(function(k){ var me=k.id===c.kid;
  h+='<div class="zk-kid'+(me?' on':'')+'"><span><b>'+esc(k.n)+'</b><small>'+(me?'✅ Juega en este dispositivo · ':'')+'guardado '+ago(k.u)+'</small></span>'
   +(me?'<button class="pa-pin" onclick="zkDo(\'save\')">Guardar ahora</button>':'<button class="pa-pin" onclick="zkDo(\'use\',\''+k.id+'\')">Jugar acá</button>')+'</div>'; });
 if(ks.length<6)h+='<button class="pa-pin" style="margin-top:8px" onclick="zkDo(\'add\')">➕ Agregar perfil</button>';
 h+='<div class="zk-row" style="margin-top:12px"><button class="pa-link" onclick="zkDo(\'out\')">Salir de la cuenta</button>'
  +(c.kid?'<button class="pa-link" onclick="zkDo(\'del\')">Borrar el perfil de '+esc(c.kidN||'')+'</button>':'')+'<button class="pa-link" onclick="zkDo(\'delacc\')">Borrar cuenta</button></div>';
 el.innerHTML=h; }
function busyUI(t){ var el=document.getElementById('zkCard'); if(el)el.innerHTML='<div class="pa-h">☁️ Cuenta de la familia</div><div class="pa-note">'+t+'</div>'; }
window.zkDo=function(a,arg){ try{ if(window.sTap)sTap(); }catch(e){} var c=st(); msg='';
 if(a==='in'||a==='up'){ var em=(document.getElementById('zkEm').value||'').trim(), pw=document.getElementById('zkPw').value||'';
  if(!/^\S+@\S+\.\S+$/.test(em))return say('Escribí un email válido.'); if(pw.length<6)return say('La contraseña tiene que tener al menos 6 caracteres.');
  busyUI('Conectando…'); (a==='up'?signUp(em,pw):signIn(em,pw)).then(function(){ kidsCache=null; say(a==='up'?'✅ Cuenta creada. Ahora agregá el perfil de tu hijo o hija.':'✅ Entraste.'); }).catch(function(e){ say(nice(e)); }); return; }
 if(a==='reset'){ var em2=(document.getElementById('zkEm').value||'').trim(); if(!/^\S+@\S+\.\S+$/.test(em2))return say('Escribí tu email arriba y tocá de nuevo.');
  resetPass(em2).then(function(){ say('📧 Te mandamos un mail para elegir una contraseña nueva.'); }).catch(function(e){ say(nice(e)); }); return; }
 if(a==='out'){ if(!confirm('¿Salir de la cuenta en este dispositivo? El progreso sigue guardado en la nube.'))return; sync(true).then(function(){ signOut(); say('Saliste de la cuenta.'); }); return; }
 if(a==='save'){ busyUI('Guardando…'); sync(true).then(function(ok){ kidsCache=null; say(ok?'✅ Guardado en la nube.':'No se pudo guardar'+(st().fail?' ('+nice(st().fail)+')':'')+'.'); }); return; }
 if(a==='add'){ var n=(prompt('Nombre o apodo del chico (lo ven solo ustedes):','')||'').trim().slice(0,20); if(!n)return;
  var local=localData(), mine=!c.kid&&hasProgress(local), useLocal=mine&&confirm('¿Este perfil se queda con el progreso que ya hay en este dispositivo?\n\nAceptar = sí (lo recomendado para el chico que ya juega acá)\nCancelar = empieza de cero');
  var kid='k'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  if(!useLocal&&hasProgress(local)&&!confirm('El perfil "'+n+'" empieza de cero y este dispositivo pasa a jugar con él. '+(c.kid?'El progreso actual queda guardado en su perfil.':'⚠️ El progreso que hay ahora en este dispositivo se va a perder.')+' ¿Seguir?'))return;
  busyUI('Creando perfil…');
  (c.kid?sync(true):Promise.resolve()).then(function(){
   var data=useLocal?local:JSON.stringify({name:n}); return upload(kid,n,data,true).then(function(t){ var cc=st(); cc.kid=kid; cc.kidN=n; kidsCache=null; put(cc);
    if(useLocal){ cc=st(); cc.h=hash(local); cc.u=t; put(cc); say('✅ Perfil "'+n+'" creado con el progreso de este dispositivo.'); }
    else applyData(data,t,'☁️ ¡Hola '+n+'! Empezamos de cero.'); }); }).catch(function(e){ say(nice(e)); }); return; }
 if(a==='use'){ var k=(kidsCache||[]).filter(function(x){return x.id===arg;})[0]; if(!k)return;
  var lp=localData(); if(!c.kid&&hasProgress(lp)&&!confirm('⚠️ El progreso que hay ahora en este dispositivo no está en ningún perfil y se va a reemplazar por el de '+k.n+'. ¿Seguir?'))return;
  busyUI('Cargando el progreso de '+esc(k.n)+'…');
  (c.kid?sync(true):Promise.resolve()).then(function(){ return download(k.id); }).then(function(r){ var cc=st(); cc.kid=k.id; cc.kidN=k.n; delete cc.conf; put(cc); applyData(r.data,r.kid.u,'☁️ Ahora juega '+k.n); }).catch(function(e){ say(nice(e)); }); return; }
 if(a==='del'){ var kn=c.kidN||'este perfil'; if(!confirm('¿Borrar el perfil "'+kn+'" y TODO su progreso de la nube? No se puede deshacer.'))return; if(prompt('Para confirmar escribí BORRAR')!=='BORRAR')return;
  busyUI('Borrando…'); delKid(c.kid).then(function(){ var cc=st(); delete cc.kid; delete cc.kidN; delete cc.h; delete cc.u; put(cc); kidsCache=null; say('Perfil borrado. Este dispositivo conserva su progreso, pero ya no se guarda en la nube.'); }).catch(function(e){ say(nice(e)); }); return; }
 if(a==='delacc'){ if(!confirm('¿Borrar la cuenta de la familia, todos los perfiles y todo el progreso guardado en la nube? No se puede deshacer.'))return; if(prompt('Para confirmar escribí BORRAR')!=='BORRAR')return;
  busyUI('Borrando la cuenta…'); delAccount().then(function(){ say('La cuenta y todos sus datos se borraron.'); }).catch(function(e){ say(nice(e)+' Si dice que tenés que entrar de nuevo: salí, entrá y repetí.'); }); return; }
};
window.zkRender=render;
window.zkUnlinkKid=function(){ var c=st(); delete c.kid; delete c.kidN; delete c.h; delete c.u; put(c); };
window.zkInfo=function(){ var c=st(); return {email:c.email||'',kid:c.kid||'',kidN:c.kidN||'',ok:c.ok||0,fail:c.fail||''}; };
window.zkApi={syncPin:syncPin,picker:picker,google:gIdp,pull:pull,getKid:getKid,signUp:signUp,signIn:signIn,listKids:listKids,upload:upload,download:download,sync:sync,checkNewer:checkNewer,delKid:delKid,delAccount:delAccount,hash:hash};

/* aviso después de cargar un progreso de la nube */
try{ var note=localStorage.getItem('zkNote'); if(note){ localStorage.removeItem('zkNote'); setTimeout(function(){ if(window.toast)toast(note); },1200); } }catch(e){}
setTimeout(function(){ checkNewer(); syncPin(); },4000);
/* ¿Quién juega? al abrir la app y al volver después de 20 minutos afuera */
setTimeout(function(){ var dn=''; try{ dn=sessionStorage.getItem('zkPicked'); }catch(e){} if(!dn)picker(); },700);
setInterval(function(){ if(document.visibilityState==='visible')sync(false); },EVERY);
document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='hidden'){ hiddenAt=Date.now(); sync(false); } else { checkNewer(); if(hiddenAt&&Date.now()-hiddenAt>20*60000)picker(); hiddenAt=0; } });
})();
