// ===== Choque progresivo: la chapa absorbe la energía en centésimas de segundo; vuelcos, mobiliario arrancado y daños =====
const CTC=new Map();
// caja real del vehículo: se acorta por donde está aplastado [delante, detrás, izquierda, derecha]
const caj=b=>{const c=b.cr;if(!c)return b;const dl=(c[1]-c[0])/2,dw=(c[2]-c[3])/2;return{x:b.x+b.fx*dl-b.fz*dw,z:b.z+b.fz*dl+b.fx*dw,fx:b.fx,fz:b.fz,L:b.L-c[0]-c[1],W:b.W-c[2]-c[3]}};
const lado=(b,nx,nz)=>{const l=nx*b.fx+nz*b.fz,w=-nx*b.fz+nz*b.fx;return Math.abs(l)>.62?l<0?0:1:w>0?2:3},TOPE=[.78,.7,.34,.34];
const solape=(A,B)=>sat(caj(A),B.cr?caj(B):B);
// A contra B (nulo = fijo). estrecho = árbol, farola o poste
function golpe(A,B,C,who,own,estrecho){const k=(A.player?'p':A.id)+'|'+(B?B.player?'p':B.id:Math.round(C.cx*2)+','+Math.round(C.cz*2)),a=B?0:0;let r=CTC.get(k);if(!B&&!r)for(const[q,v]of CTC)if(v.A===A&&!v.B&&hyp(v.x-C.cx,v.z-C.cz)<1.1){r=v;break}
  const D=impulse(A,B,C,null,1);if(!r||simT-r.t>.35){if(D.vn>1.6){D.own=own===undefined?undefined:own(D);r={A,B,t:simT,x:C.cx,z:C.cz};if(D.vn>2.6)CTC.set(k,r);report(A,B,D,C,who);if(D.vn<=2.6)r=null}
    else{const R=impulse(A,B,C);R.own=own===undefined?undefined:own(R);if(R.vn>.35)report(A,B,R,C,who);roce(A,C,D);return R}}
  if(!r)return impulse(A,B,C);
  r.x=C.cx;r.z=C.cz;const sa=lado(A,C.nx,C.nz),sb=B?lado(B,-C.nx,-C.nz):0,ca=A.cr=A.cr||[0,0,0,0],cb=B?B.cr=B.cr||[0,0,0,0]:null,mz=estrecho?.62:1,cm=Math.max(ca[sa],cb?cb[sb]:0),lat=sa>1||B&&sb>1?.62:1;
  const lim=1250*(68+430*cm)*mz*lat/60,ma=massOf(A),pesa=B?massOf(B):1e9,ha=B?clamp(pesa/(ma+pesa)*(sa>1?1.5:1)/(sb>1?1.5:1),.12,.88):1;let fA=C.d*ha,fB=C.d*(1-ha);
  if(ca[sa]+fA>TOPE[sa]){fA=Math.max(0,TOPE[sa]-ca[sa])}if(cb&&cb[sb]+fB>TOPE[sb])fB=Math.max(0,TOPE[sb]-cb[sb]);
  if(D.vn>.6){ca[sa]+=fA;if(cb)cb[sb]+=fB;const tope=C.d-fA-(B?fB:0)>.03;const C2={...C,d:Math.max(0,C.d-fA-(B?fB:0))},R=impulse(A,B,C2,tope?null:lim);roce(A,C,D);return R}
  return impulse(A,B,C)}
// rozar chapa contra pared o contra otro coche: chispas y chirrido
let rozT=0;function roce(A,C,D){if((D.vt||0)>2.2&&simT>rozT){rozT=simT+.05;emit('roza',{x:C.cx,z:C.cz,v:D.vt,fx:D.tx,fz:D.tz})}}
// vuelco: giro sobre el costado con la geometría real del vehículo
const ALT={car:.56,taxi:.56,suv:.72,van:1.05,amb:1.1,truck:1.55,bus:1.35};
function vuelca(b,D,la,dt){const two=b.kind==='bike'||b.kind==='moto';if(two||b.kind==='works'||b.kind==='tanque')return;const H=ALT[b.kind]||.56,T=b.W/2;
  // el bordillo o el lateral clavan las ruedas y el techo sigue
  if(Math.abs(la)>4.2&&Math.abs(D.r)<.5){const s=Math.sign(la),x=b.x-b.fz*s*T,z=b.z+b.fx*s*T,w=!onRoad(x,z);if(w&&D.bo===0){D.sr-=s*Math.abs(la)*.42*H}D.bo=w?1:0}else D.bo=!onRoad(b.x,b.z)?1:0;
  if(Math.abs(D.r)<.13&&Math.abs(D.sr)<1.5&&!D.vol){D.sr+=(-90*D.r-9*D.sr)*dt;D.r+=D.sr*dt*2.4;D.alto=0;return}
  D.sr*=1-.25*dt;const s=Math.sign(D.r)||Math.sign(D.sr),q=Math.abs(D.r);D.sr-=s*GRAV*(T*Math.cos(q)-H*Math.sin(q))/(H*H+T*T+.45)*dt;D.r+=D.sr*dt;
  if(Math.abs(D.r)>=Math.PI/2){D.r=s*Math.PI/2;if(Math.abs(D.sr)>1.2)emit('volcado',{b,v:Math.abs(D.sr)});D.sr*=-.22;if(!D.vol){D.vol=1;b.vol=s;if(b.player&&!b.dead){b.dead=true;b.engine=false;emit('dead')}}}
  if(Math.abs(D.r)<.1&&D.sr*D.r<0&&!D.vol){D.sr*=.3}D.alto=Math.sin(Math.abs(D.r))*T;b.ro=D.r;b.al=D.alto}
// daños que se notan al conducir
function averia(p,C,da){if(da<2.6)return;const dx=C.cx-p.x,dz=C.cz-p.z,l=dx*p.fx+dz*p.fz,w=-dx*p.fz+dz*p.fx;if(l>.9&&Math.abs(w)>.3)p.alin=clamp((p.alin||0)+Math.sign(-w)*clamp((da-2.2)*.006,0,.03),-.045,.045);p.bamb=Math.min(1,(p.bamb||0)+(da-2.4)*.09);if(l>1.2&&da>4)p.pot=Math.max(.35,(p.pot||1)-(da-3)*.09)}
// ---------- Mobiliario que se arranca ----------
// energía para romper el anclaje (julios), masa y radio de lo que se lleva
const ROM={senal:{E:2600,m:24,R:.42},peat:{E:7000,m:55,R:.4},bolardo:{E:9000,m:38,R:.2},parquim:{E:6000,m:85,R:.32},buzon:{E:4500,m:70,R:.4},armario:{E:9000,m:130,R:.75},macetero:{E:2500,m:320,R:.95},valla:{E:2200,m:26},banco:{E:6500,m:75},parada:{E:26000,m:260},quiosco:null};
let _mi=null;let ARR=[];
function dentroSel(o,K,x,z){const q=o.sel||o,dx=x-q.x,dz=z-q.z;if(q.hl!==undefined){const m=o.sel?0:.12;return Math.abs(dx*q.ux+dz*q.uz)<q.hl+m&&Math.abs(-dx*q.uz+dz*q.ux)<q.hw+m+(o.t==='banco'?.25:0)}return dx*dx+dz*dz<K.R*K.R}
const SENI=[]; // discos de las señales
function arranca(o,p){const K=ROM[o.t];if(!K||!JO.ok||typeof RAP==='undefined')return false;const v=hyp(p.fx*p.v,p.fz*p.v),Ec=.5*massOf(p)*v*v;if(Ec<K.E*1.05)return false;
  const T=[],bb=[1e9,-1e9,1e9,-1e9,1e9,-1e9],inc=(x,y,z)=>{bb[0]=Math.min(bb[0],x);bb[1]=Math.max(bb[1],x);bb[2]=Math.min(bb[2],y);bb[3]=Math.max(bb[3],y);bb[4]=Math.min(bb[4],z);bb[5]=Math.max(bb[5],z)},und=[],X0=o.sel?o.sel.x:o.x,Z0=o.sel?o.sel.z:o.z,RR=o.sel?hyp(o.sel.hl,o.sel.hw):o.hl!==undefined?hyp(o.hl,o.hw)+.3:K.R;
  _mi=_mi||new M4();for(const m of[...RAP.est,...SENI]){const u=m.userData.b;if(u&&(X0<u[0]-RR||X0>u[1]+RR||Z0<u[2]-RR||Z0>u[3]+RR))continue;const g=m.geometry,P=g.attributes.position;if(!P||!P.array)continue;
    if(m.isInstancedMesh){if(P.count>4000)continue;for(let i=0;i<m.count;i++){m.getMatrixAt(i,_mi);const e=_mi.elements;if(e[0]===0&&e[5]===0||e[13]-alt(e[12],e[14])>3.4||e[13]-alt(e[12],e[14])<KH+.03||!dentroSel(o,K,e[12],e[14]))continue;const h=new T3.Mesh(g,m.material);h.applyMatrix4(_mi);h.position.x-=X0;h.position.z-=Z0;h.position.y-=KH+alt(e[12],e[14]);if(m.instanceColor){h.material=m.material.clone();const c=new T3.Color();m.getColorAt(i,c);h.material.color.multiply(c)}T.push(h);inc(e[12]-X0,e[13]-KH-alt(e[12],e[14]),e[14]-Z0);und.push([m,i,_mi.clone()]);_mi.makeScale(0,0,0);m.setMatrixAt(i,_mi);m.instanceMatrix.needsUpdate=true}continue}
    if(m.children.length||m.matrixWorld.elements[12]||m.matrixWorld.elements[14]||m.matrixWorld.elements[0]!==1)continue;const ix=g.index,n=ix?ix.count:P.count,L=[],A=P.array;for(let i=0;i<n;i+=3){const a=ix?ix.getX(i):i,x=A[a*3],z=A[a*3+2];if(!dentroSel(o,K,x,z))continue;const b=ix?ix.getX(i+1):i+1,c=ix?ix.getX(i+2):i+2;if(!dentroSel(o,K,A[b*3],A[b*3+2])||!dentroSel(o,K,A[c*3],A[c*3+2]))continue;const y0=Math.max(A[a*3+1],A[b*3+1],A[c*3+1])-alt(x,z);if(y0>3.6||y0<KH+.035)continue;L.push(a,b,c)}
    if(!L.length)continue;const ng=new T3.BufferGeometry();for(const k in g.attributes){const q=g.attributes[k],w=q.itemSize,s=new q.array.constructor(L.length*w);L.forEach((v,j)=>{for(let e=0;e<w;e++)s[j*w+e]=q.array[v*w+e]});ng.setAttribute(k,q.isFloat16BufferAttribute?new T3.Float16BufferAttribute(s,w):new T3.BufferAttribute(s,w,q.normalized))}const q=ng.attributes.position;for(let i=0;i<q.count;i++){q.setXYZ(i,q.getX(i)-X0,q.getY(i)-KH-alt(q.getX(i),q.getZ(i)),q.getZ(i)-Z0);inc(q.getX(i),q.getY(i),q.getZ(i))}const h=new T3.Mesh(ng,m.material);h.frustumCulled=false;T.push(h);
    if(ix){const old=ix.array.slice();for(let i=0;i<L.length;i++);const S=new Set(L);for(let i=0;i<n;i+=3)if(S.has(ix.array[i])&&S.has(ix.array[i+1])&&S.has(ix.array[i+2]))ix.array[i+1]=ix.array[i+2]=ix.array[i];ix.needsUpdate=true;und.push([m,-2,old])}else{const old=L.map(v=>[v,A[v*3],A[v*3+1],A[v*3+2]]);for(const v of L){A[v*3+1]=-999}P.needsUpdate=true;und.push([m,-1,old])}}
  if(!T.length||bb[3]<.1)return false;if(JO.act.length>=70){const q=JO.act.shift();JO.bi.RemoveBody(q.b.GetID());JO.bi.DestroyBody(q.b.GetID());scene.remove(q.m)}
  if(!JO.hf||hyp(o.x-JO.cx,o.z-JO.cz)>10)suelo(o.x,o.z);const hx=Math.max(.05,-bb[0],bb[1]),hz=Math.max(.05,-bb[4],bb[5]),hy=Math.max(.1,bb[3]/2),G=new T3.Group();for(const h of T){h.castShadow=h.receiveShadow=true;G.add(h)}G.ra=hy*2+1;scene.add(G);const b=cuerpo([Math.min(hx,2.2),hy,Math.min(hz,2.2)],K.m,'din',-.15);pon3(b,X0,KH+hy+.02,Z0,0);
  // sale despedido con parte del impulso, más por abajo que por arriba
  JO.u.Set(p.fx*p.v*.8,Math.min(3,Math.abs(p.v)*.12),p.fz*p.v*.8);JO.bi.SetLinearVelocity(b.GetID(),JO.u);JO.u.Set(p.fz*p.v*-.55/Math.max(.6,hy),(Math.random()-.5)*3,p.fx*p.v*.55/Math.max(.6,hy));JO.bi.SetAngularVelocity(b.GetID(),JO.u);
  JO.act.push({b,m:G,y:hy,ct:0,o:{x:o.x,z:o.z},mas:K.m,R:Math.min(1.2,Math.max(hx,hz))});o.off=true;ARR.push([o,und]);if(o.t==='parada'||o.t==='banco'&&o.gr)for(const q of statics)if(q!==o&&!q.off&&q.t==='parada'&&hyp(q.x-X0,q.z-Z0)<3.6){q.off=true;ARR.push([q,[]])}
  const v2=Math.sqrt(Math.max(.2,v*v-2*K.E/massOf(p)))*(massOf(p)/(massOf(p)+K.m*.8)),dv=v-v2;if(p.dyn){const f=v2/(v||1);p.dyn.vx*=f;p.dyn.vz*=f}p.v*=v2/(v||1);huCerca(o.x,o.z);lodF=1;
  const l=(o.x-p.x)*p.fx+(o.z-p.z)*p.fz>0?1:-1,w=clamp(-(o.x-p.x)*p.fz+(o.z-p.z)*p.fx,-p.W/2,p.W/2),cx=p.x+p.fx*l*p.L/2-p.fz*w,cz=p.z+p.fz*l*p.L/2+p.fx*w;emit('impact',{a:p,b:null,cx,cz,nx:-p.fx*l,nz:-p.fz*l,da:clamp(.7+dv*1.5,1,6),db:0,vn:v,wall:1});if(p.player){averia(p,{cx,cz},clamp(dv*1.6,0,6));p.dmg=Math.max(p.dmg||0,dv);p.hurt=(p.hurt||0)+dv;if(simT-(JO.fT||-9)>3){JO.fT=simT;emit('crash',{who:{senal:'una señal',bolardo:'un bolardo',parada:'la marquesina',valla:'una valla',banco:'un banco'}[o.t]||'el mobiliario de la acera',v,dv})}}
  if(o.t==='parada')emit('cristales',{x:X0,z:Z0,v});return true}
function rearma(){for(const[o,U]of ARR){o.off=false;for(const[m,i,d]of U){if(i>=0){m.setMatrixAt(i,d);m.instanceMatrix.needsUpdate=true}else if(i===-2){m.geometry.index.array.set(d);m.geometry.index.needsUpdate=true}else{const A=m.geometry.attributes.position;for(const[v,x,y,z]of d)A.setXYZ(v,x,y,z);A.needsUpdate=true}}}ARR=[];CTC.clear();HUV++}
// lo que queda tirado también estorba: el tráfico lo esquiva y la gente lo rodea
let tirT=0;function tirados(dt){if((tirT-=dt)>0)return;tirT=.4;for(let i=bodies.length-1;i>=0;i--)if(bodies[i].jo)bodies.splice(i,1);for(const q of JO.act){const x=q.px??q.o.x,z=q.pz??q.o.z,m=q.mas||(SPEC[q.o.k]||{}).m||10;if(m<9||(q.py??0)>1.6||!onRoad(x,z))continue;bodies.push({x,z,h:0,fx:0,fz:-1,v:0,L:1.5,W:1.2,wb:1,lat:0,fixed:true,p:XP,kind:'cuerpo',id:9998,jo:1})}}
