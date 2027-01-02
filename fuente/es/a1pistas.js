// ===== Pistas de prácticas: geometría pura. x a la derecha, y hacia delante, h en el sentido de las agujas =====
const PI2=Math.PI/2,caj4=(x,y,h,L,W,t)=>({x,y,h,L,W,t});
const TIPOS={
 linea_d:{n:'En línea, a la derecha',g:'aparcar',d:'El clásico: entre dos coches, marcha atrás.',fam:'linea',lado:1},
 linea_i:{n:'En línea, a la izquierda',g:'aparcar',d:'Lo mismo al otro lado, en una calle de sentido único.',fam:'linea',lado:-1},
 bat_d:{n:'En batería, entrando de frente',g:'aparcar',d:'Plaza perpendicular. Entras con el morro.',fam:'bat',at:0},
 bat_a:{n:'En batería, marcha atrás',g:'aparcar',d:'La forma más segura: luego sales viendo.',fam:'bat',at:1},
 diag:{n:'En diagonal',g:'aparcar',d:'Plazas inclinadas 45 grados.',fam:'diag'},
 cuesta:{n:'En línea y en cuesta',g:'aparcar',d:'Hacia arriba. El coche se quiere ir hacia atrás.',fam:'linea',lado:1,pe:[.05,.08,.11]},
 pegado:{n:'Entre dos coches muy pegados',g:'aparcar',d:'Casi no cabes. Harán falta varias maniobras.',fam:'linea',lado:1,hu:[1.3,1.15,1]},
 garaje:{n:'Garaje con columnas',g:'aparcar',d:'Techo bajo, columnas y poco sitio para girar.',fam:'bat',at:1,gar:1}};
const NIV=['Hueco grande','Hueco normal','Hueco justo, con coches esperando'];
// devuelve la pista de un tipo y un nivel: inicio, plaza, obstáculos, aceras y pintura
function pistaDe(k,nv){const T=TIPOS[k]||{},P={k,nv,T,ob:[],ac:[],pin:[],mu:[],ve:[],s:{x:0,y:-14,h:0},my:4.3,mw:1.8};
 if(k==='vuelta'){const w=[4.9,4.5,4.1][nv];P.g={x:-w/2,y:0,h:-Math.PI};P.s={x:w/2,y:-8,h:0};P.an=[-w,w];P.v0=[-9,9];P.ga=.1;P.bor=null;return P}
 const car=(x,y,h,i)=>{const q={x,y,h,L:4.3,W:1.8,t:'coche',i};P.ob.push(q);return q},mu=(x,y,L,W,H,t='muro',h=0)=>{const q={x,y,h,L,W,t,H};P.ob.push(q);P.mu.push(q)};
 if(T.fam==='linea'){const S=T.lado,g=(T.hu||[2.9,2,1.45])[nv],kx=3.9*S,cx=2.75*S,Le=4.3+g;P.bor={x:kx,s:S};P.g={x:2.8*S,y:0,h:0};P.pl={x:2.78*S,y:0,h:0,L:Le,W:2.2};P.pe=(T.pe||[0,0,0])[nv];P.ga=.17-.04*nv;if(T.hu)P.ga=.1;
  for(let i=0;i<5;i++){car(cx,Le/2+2.15+i*5.35,0,i);car(cx,-Le/2-2.15-i*5.35,0,i+5)}
  P.ac.push([S>0?3.9:-9.9,-60,S>0?9.9:-3.9,60],[S>0?-11:5.2,-60,S>0?-5.2:11,60]);
  for(const s of[-1,1]){P.pin.push([1.72*S,s*Le/2,.1,.9,'t'])}for(let i=-9;i<10;i++)if(S>0)P.pin.push([-1.75,i*6,2.4,.11]);P.an=[-5.2*S,3.9*S];P.calle=1;P.v0=[2.5,Le+6.5];P.sen=S>0?2:1;
  P.ref={x:0,y:Le/2+2.15}}
 else if(T.fam==='bat'){const w=(T.gar?[2.9,2.6,2.45]:[2.95,2.6,2.45])[nv],x0=T.gar?3.5:3.9,xc=x0+.25+2.15;P.pl={x:x0+2.5,y:0,h:PI2,L:5,W:w};P.g={x:xc,y:0,h:T.at?-PI2:PI2};P.ga=.2-.04*nv;P.s.x=T.at?.9:-.35;if(!T.at)P.s.x=-1.1;P.v0=T.at?[1,14]:[-14,-3];P.an=[-3.1,x0];
  for(let i=-5;i<=5;i++){if(!i)continue;const libre=nv===0&&Math.abs(i)===1&&T.gar?0:0;if(!libre&&(Math.abs(i)<3||i%3))car(xc+.05,i*w,i%2?PI2:-PI2,i+5)}
  for(let i=-6;i<=5;i++)P.pin.push([x0+2.5,(i+.5)*w,.1,5]);
  if(T.gar){for(const y of[-1.5*w-.0,1.5*w])for(const x of[x0+.45])mu(x,y,.5,.42,2.7,'columna');mu(x0+5.35,0,40,.3,2.7);mu(-3.3,0,40,.3,2.7);for(let y=-15;y<16;y+=6)mu(-2.95,y,.42,.42,2.7,'columna');P.techo=2.7}
  else{P.ac.push([x0+5.1,-60,x0+11,60],[-9.5,-60,-3.1,60]);P.calle=1}P.bor={x:x0+5.1,s:1,b:1}}
 else{const w=[3,2.65,2.4][nv],x0=3.4,a=Math.PI/4,pa=w/Math.sin(a),c=x0+1.05+2.15*Math.cos(a)+.35;P.pl={x:c,y:0,h:a,L:5,W:w};P.g={x:c,y:0,h:a};P.ga=.17-.03*nv;P.s.x=-.6;P.v0=[-16,-2];P.an=[-3.4,x0];for(let i=-5;i<=5;i++){if(!i)continue;if(Math.abs(i)<3||i%3)car(c,i*pa,a,i+5)}for(let i=-6;i<=5;i++)P.pin.push([c,(i+.5)*pa,.1,5,'d']);P.ac.push([c+2.55,-60,c+9,60],[-9.5,-60,-3.4,60]);P.bor={x:c+2.55,s:1,b:1};P.calle=1}
 return P}
const esq=(q,m=0)=>{const s=Math.sin(q.h),c=Math.cos(q.h),a=q.L/2+m,b=q.W/2+m;return[[1,1],[1,-1],[-1,-1],[-1,1]].map(([u,v])=>[q.x+s*a*u+c*b*v,q.y+c*a*u-s*b*v])};
// distancia entre dos cajas giradas: negativa si se tocan
function sepa(A,B){let m=-1e9;const dx=B.x-A.x,dy=B.y-A.y;for(const q of[A,B]){const s=Math.sin(q.h),c=Math.cos(q.h);for(const[ax,ay]of[[s,c],[c,-s]]){const r=o=>{const S=Math.sin(o.h),C=Math.cos(o.h);return Math.abs(S*ax+C*ay)*o.L/2+Math.abs(C*ax-S*ay)*o.W/2};m=Math.max(m,Math.abs(dx*ax+dy*ay)-r(A)-r(B))}}return m}
