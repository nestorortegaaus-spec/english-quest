/* 🌀 PORTAL RUSH — motor de física (compartido por el juego y por el generador de niveles).
   Todo en unidades de casilla. Paso fijo 1/240 s → el resultado es idéntico en el celular y en el generador,
   así cada nivel tiene una solución garantizada (lvl.sol). */
(function(root){
var COLS=7, ROWS=11, BR=0.28, G=20, DT=1/240, SPRV=12.6, BOOSTV=7, E=0.25;
function seg(a,b,c2,d,k,dir){ return {x1:a,y1:b,x2:c2,y2:d,k:k||'wall',dir:dir||0,mnx:Math.min(a,c2),mxx:Math.max(a,c2),mny:Math.min(b,d),mxy:Math.max(b,d)}; }
function build(L,placed){ var S=[], W={};
 (L.w||[]).forEach(function(q){ W[q[0]+','+q[1]]=1; });
 (L.w||[]).forEach(function(q){ var c=q[0], r=q[1];
  if(!W[c+','+(r-1)])S.push(seg(c,r,c+1,r)); if(!W[c+','+(r+1)])S.push(seg(c,r+1,c+1,r+1));
  if(!W[(c-1)+','+r])S.push(seg(c,r,c,r+1)); if(!W[(c+1)+','+r])S.push(seg(c+1,r,c+1,r+1)); });
 S.push(seg(0,-4,0,ROWS+2)); S.push(seg(COLS,-4,COLS,ROWS+2));
 (placed||[]).forEach(function(t){ var c=t[0], r=t[1], k=t[2];
  if(k==='rampR')S.push(seg(c+0.02,r+0.08,c+0.98,r+0.92));
  else if(k==='rampL')S.push(seg(c+0.98,r+0.08,c+0.02,r+0.92));
  else if(k==='spring'){ S.push(seg(c+0.1,r+0.62,c+0.9,r+0.62,'spring')); S.push(seg(c+0.1,r+0.62,c+0.1,r+1)); S.push(seg(c+0.9,r+0.62,c+0.9,r+1)); S.push(seg(c+0.1,r+1,c+0.9,r+1)); }
  else if(k==='boostR'||k==='boostL'){ var d=k==='boostR'?1:-1; S.push(seg(c,r+0.8,c+1,r+0.8,'boost',d)); S.push(seg(c,r+0.8,c,r+1)); S.push(seg(c+1,r+0.8,c+1,r+1)); S.push(seg(c,r+1,c+1,r+1)); } });
 return S; }
/* simulación: devuelve un objeto con step() para el juego, o run() para el generador */
function sim(L,placed){ var S=build(L,placed), b={x:L.s[0]+0.5,y:L.s[1]+0.5,vx:(L.s[2]||1)*2.5,vy:0}, t=0, still=0, st={}, out=null, Z={};
 (L.z||[]).forEach(function(q){ Z[q[0]+','+q[1]]=1; });
 var o={b:b,S:S,got:st,ev:[],t:0,
  step:function(){ if(out)return out; b.vy+=G*DT; b.x+=b.vx*DT; b.y+=b.vy*DT; t+=DT; o.t=t;
   for(var i=0;i<S.length;i++){ var s=S[i]; if(b.x+BR<s.mnx||b.x-BR>s.mxx||b.y+BR<s.mny||b.y-BR>s.mxy)continue;
    var dx=s.x2-s.x1, dy=s.y2-s.y1, l2=dx*dx+dy*dy, u=((b.x-s.x1)*dx+(b.y-s.y1)*dy)/l2; u=u<0?0:u>1?1:u;
    var px=s.x1+u*dx, py=s.y1+u*dy, nx=b.x-px, ny=b.y-py, d=Math.sqrt(nx*nx+ny*ny); if(d>=BR||d<1e-9)continue;
    nx/=d; ny/=d; b.x+=nx*(BR-d); b.y+=ny*(BR-d); var vn=b.vx*nx+b.vy*ny;
    if(s.k==='spring'&&ny<-0.5){ b.vy=-SPRV; o.ev.push('spring'); continue; }
    if(s.k==='boost'&&ny<-0.5){ b.vx=s.dir*BOOSTV; if(b.vy>0)b.vy=0; if(!o._bz||t-o._bz>0.3){o.ev.push('boost');} o._bz=t; continue; }
    if(vn<0){ b.vx-=(1+E)*vn*nx; b.vy-=(1+E)*vn*ny; if(vn<-3)o.ev.push('hit'); }
    var tx=-ny, ty=nx, vt=b.vx*tx+b.vy*ty; b.vx-=vt*tx*0.0015; b.vy-=vt*ty*0.0015; }
   (L.st||[]).forEach(function(q,i){ if(!st[i]&&(b.x-q[0])*(b.x-q[0])+(b.y-q[1])*(b.y-q[1])<0.2){ st[i]=1; o.ev.push('star:'+i); } });
   if((b.x-L.p[0]-0.5)*(b.x-L.p[0]-0.5)+(b.y-L.p[1]-0.5)*(b.y-L.p[1]-0.5)<0.3)return out='win';
   if(Z[Math.floor(b.x)+','+Math.floor(b.y)])return out='zap';
   if(b.y>ROWS+0.8)return out='fall';
   if(b.vx*b.vx+b.vy*b.vy<0.06){ still+=DT; if(still>0.8)return out='stuck'; } else still=0;
   if(t>20)return out='time'; return null; },
  run:function(){ var path=[], n=0; while(!o.step()){ if(++n%12===0)path.push([b.x,b.y]); } path.push([b.x,b.y]); return {r:out,path:path,got:st}; } };
 return o; }
root.PRCORE={COLS:COLS,ROWS:ROWS,BR:BR,DT:DT,build:build,sim:sim,KINDS:['rampR','rampL','spring','boostR','boostL']};
})(typeof window!=='undefined'?window:globalThis);
