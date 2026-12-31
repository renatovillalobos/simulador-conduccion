// ===== La ciudad se construye por trozos de 450 m alrededor del coche y se suelta al alejarse =====
const TZ={dbg:{},S:450,L:new Map(),on:new Map(),q:[],cur:null,R0:LIG?[0,330,270][LIG]:MOV?420:640,R1:LIG?[0,450,370][LIG]:MOV?560:830,n:0,ms:0,max:0,pico:18,ent:null,lx:1e9,lz:1e9,lamx:1e9,lamz:1e9};
let EE=[],PP=[],ZZ=[],NDS=[],BLS=[],PARS=[],PARC=[],TL=null;const CM={},WOK=[],EDF=new Map();
const cm=(k,f)=>CM[k]||(CM[k]=f()),comp=g=>{g.userData.comp=1;return g};
const tk=(x,z)=>Math.floor((x+400)/450)+','+Math.floor((z+300)/450);
const luz=k=>{if(!TL.lk.has(k)){TL.lk.add(k);lamps[k]=[]}return lamps[k]};
// carriles y giros cerca de un punto, por cuadrículas de 40 m
const PQ=new Map();function cercaP(x,z){return PQ.get(Math.floor(x/40)*4099+Math.floor(z/40))||WOK}
// calzada: misma prueba de siempre, pero con una lista corta por cuadro de 24 m
const CZ2=new Map();function celdaC(i,j){const q=i*100003+j,C=24,x0=i*C,x1=x0+C,z0=j*C,z1=z0+C,K=[],V=[],zq=z0+1e-7,c=CZH.get(q)===1,L=EG.get(q);
  if(L)for(let k=0;k<L.length;k+=4){const a=L[k],b=L[k+1],d=L[k+2],e=L[k+3];if((a>x1)!==(d>x1)){const z=b+(e-b)*(x1-a)/(d-a);if(z>=zq&&z<=z1)V.push(z)}if(b!==e)K.push([a,b,d,e])}const o={x1,c,V,K};CZ2.set(q,o);return o}
// donde aún no se han bajado los datos contesta la lista de puntos que ya se sabe que son calzada
onRoad=function(x,z){if(NV){if(tabH(x,z)!==null)return true}else if(enZ(x,z)===1)return true;const i=Math.floor(x/24),j=Math.floor(z/24),q=i*100003+j;let o=CZ2.get(q);if(!o){if(!CZH.has(q))return SIR.has(cSI(x,z));o=celdaC(i,j)}let c=o.c;for(const v of o.V)if(v<z)c=!c;for(const[a,b,d,e]of o.K)if((b>z)!==(e>z)){const X=(d-a)*(z-b)/(e-b)+a;if(x<X&&X<=o.x1)c=!c}return c};
function trozo(i,j){const k=i+','+j;let t=TZ.L.get(k);if(!t){const r=[i*450-400,i*450+50,j*450-300,j*450+150];TZ.L.set(k,t={k,i,j,r,bb:[...r],e:[],p:[],z:[],n:[],b:[],pa:[],lots:[],tr:[],walk:[],grass:[],sand:[],campo:[],ker:[],fon:[],pk:[],sen:[],st:0})}return t}
const enT=(x,z)=>trozo(Math.floor((x+400)/450),Math.floor((z+300)/450)),crece=(t,x0,x1,z0,z1)=>{const b=t.bb;b[0]=Math.min(b[0],x0);b[1]=Math.max(b[1],x1);b[2]=Math.min(b[2],z0);b[3]=Math.max(b[3],z1)};
// los contornos se guardan apretados y solo se abren al construir su trozo
const PK1=P=>{const f=new Float32Array(P.length*2);for(let i=0;i<P.length;i++){f[i*2]=P[i][0];f[i*2+1]=P[i][1]}return f},PKQ=q=>q.map(PK1),DP1=f=>{const o=new Array(f.length>>1);for(let i=0;i<o.length;i++)o[i]=[f[i*2],f[i*2+1]];return o},DPQ=q=>q.map(DP1);
const DPS=(q,a,b)=>{const n=q.n,f=q.f,o=new Array(n);for(let i=0;i<f.length;i+=2){const k=(((a-2+i/2)%n)+n)%n;o[k]=[f[i],f[i+1]]}return o};
function indexaTrozos(){const t0=performance.now();
  for(const p of paths)for(let i=Math.floor((p.bb[0]-6)/40);i<=Math.floor((p.bb[1]+6)/40);i++)for(let j=Math.floor((p.bb[2]-6)/40);j<=Math.floor((p.bb[3]+6)/40);j++){const k=i*4099+j;(PQ.get(k)||PQ.set(k,[]).get(k)).push(p)}
  PCC.clear();TBOK=1;
  for(const e of edges){const m=e.S[e.S.length>>1],t=enT(m[0],m[1]);t.e.push(e);for(const p of e.lanes){t.p.push(p);crece(t,...p.bb)}}
  for(const p of paths)if(p.kind!=='lane')enT(p.node.x,p.node.z).p.push(p);
  for(const z of zebras)enT(z.x,z.z).z.push(z);for(const n of nodes)enT(n.x,n.z).n.push(n);
  const o={};for(const b of blocks){let ct=null,a=0;for(let s=0;s<b.len;s+=20){pedAt(b,s,o);const t=enT(o.x,o.z);if(t!==ct){if(ct)ct.b.push([b,a,s]);ct=t;a=s}}if(ct)ct.b.push([b,a,b.len])}
  if(!PARADAS.length)iniParadas();for(const p of PARADAS)enT(p.x,p.z).pa.push(p);
  preCercanos();TZ.ti=performance.now()-t0}
// paredes de los edificios: solo las de alrededor (900 m), se ponen y se quitan por trozos
function muroT(t){const S=[];for(const[x0,z0,d0,d1,len,,,fo,sd]of t.lots)if(fo){const x=sd?x0:x0+d0*len,z=sd?z0:z0+d1*len,dx=sd?d0:-d0,dz=sd?d1:-d1;let q=Math.min(fo,5.6)/2;const mal=q=>[.2,.5,.8].some(k=>[.45,1,1.7].some(j=>pisaCarril(x+dx*len*k-dz*q*j,z+dz*len*k+dx*q*j,0,.3)));if(mal(q)){q=-q;if(mal(q))continue}S.push({x:x+dx*len/2-dz*q,z:z+dz*len/2+dx*q,ux:dx,uz:dz,hl:Math.max(.2,len/2-.4),hw:Math.abs(q)})};for(const o of S){addStatic(o);o.mur=1}t.mur=S}
function quitaSt(L){const T=new Set(L);let w=0;for(const o of statics)if(!T.has(o))statics[w++]=o;statics.length=w;for(const o of L)gridQ(o)}
const gridQ=o=>{const r=(o.r||hyp(o.hl,o.hw))+.5,G=o.dk?gridD:grid;for(let x=Math.floor((o.x-r)/8);x<=Math.floor((o.x+r)/8);x++)for(let z=Math.floor((o.z-r)/8);z<=Math.floor((o.z+r)/8);z++){const k=gkn(x,z),L=G.get(k);if(!L)continue;const i=L.indexOf(o);if(i>=0){L[i]=L[L.length-1];L.pop()}if(!L.length)G.delete(k)}};
function murosFijos(){for(const t of TZ.L.values())t.mur=null}
function murosCerca(x,z,n){let q=null;for(const t of TZ.L.values()){const d=dT(t,x,z);if(!t.mur&&d<700&&t.lots.length){if(d<320){muroT(t)}else(q||(q=[])).push([d,t])}else if(t.mur&&d>950){const L=t.mur;t.mur=null;quitaSt(L)}}if(q){q.sort((a,b)=>a[0]-b[0]);for(const e of q.slice(0,n))muroT(e[1])}}
const vacia=t=>{t.st=0;t.o=t.sta=t.par=t.sil=t.por=t.suc=t.lam=t.bk=t.sue=t.M=t.esc=t.gen=t.lk=t.oc=null};
function tzLimpia(){for(const t of TZ.on.values())vacia(t);if(TZ.cur)vacia(TZ.cur);TZ.on.clear();TZ.q.length=0;TZ.cur=TZ.ent=null;TZ.lx=TZ.lamx=1e9;for(const k in CM)delete CM[k];BACHES.clear();EDF.clear();murosFijos()}
function*haz(){const t=TL;for(const[k,f]of[['casas',gCity],['locales',gLoc],['suelo',gGround],['señales',gFurn],['autovia',gAuto],['aparc',gPark],['desgaste',gDesg],['mobil',gMob],['arb',gArb],['fondo',gFondo]]){t.fase=k;yield*f();yield}
  // lo pequeño que haya caído dentro de un carril no puede parar a nadie
  t.fase='libra';let n=0;for(const o of t.sta){if(o.pk||o.mur||o.dk||(o.r?o.r>1:o.hl>3||o.hw>1.4))continue;if(++n%50===0)yield;if(pisaCarril(o.x,o.z,0,-.35+(o.r||Math.min(o.hl,o.hw))))o.off=true}}
function abre(t){t.st=1;t.o=[];t.sta=[];t.par=[];t.sil=[];t.por=[];t.suc=null;t.lam=[];t.bk=[];t.lk=new Set();t.sue={};for(const k in SUE)t.sue[k]=[];t.esc={add(...L){for(const o of L){o.fs=t.fase;t.o.push(o)}},children:t.o};t.G=rng(1000+t.i*911+t.j*37);t.anc=null;TZ.cur=t;TL=t;t.gen=haz();TL=null;t.T=0}
// un rato de obra dentro de un fotograma; el resto del programa no nota el cambio de contexto
function obra(ms){const t=TZ.cur,s0=scene,g0=G,a0=ANC,n0=NV;scene=t.esc;G=t.G;ANC=t.anc;NV=0;TL=t;EE=t.e;PP=t.p;ZZ=t.z;NDS=t.n;BLS=t.b;PARS=t.pa;PARC=PARADAS.filter(p=>p.x>t.bb[0]-20&&p.x<t.bb[1]+20&&p.z>t.bb[2]-20&&p.z<t.bb[3]+20);const c0=performance.now();let r;
  try{do{const q0=performance.now();r=t.gen.next();const q1=performance.now()-q0;if(q1>TZ.pico){TZ.dbg[TL.fase+'']=Math.max(TZ.dbg[TL.fase+'']||0,q1|0)}}while(!r.done&&performance.now()-c0<ms)}finally{t.G=G;t.anc=ANC;scene=s0;G=g0;ANC=a0;NV=n0;TL=null}
  const d=performance.now()-c0;t.T+=d;TZ.max=Math.max(TZ.max,d-ms);if(r.done){t.gen=null;TZ.cur=null;const q0=performance.now();cierra(t);TZ.dbg.cierra=Math.max(TZ.dbg.cierra||0,performance.now()-q0|0)}return r.done}
function cierra(t){const s=scene;scene={children:t.o};try{subeEscena(t.o.length)}finally{scene=s}
  sueloZ(SUELO);if(night)for(const o of t.o)for(const m of[].concat(o.material))farola(m);t.M=new Map();for(const o of t.o){unaCara(o);rapMete(o,t.M)}for(const b of t.M.values()){b.t=t;rapCierra(b)}
  t.st=2;TZ.on.set(t.k,t);TZ.n++;TZ.ent=(TZ.ent||[]).concat([...t.M.values()]);reparte();TZ.lamx=1e9;TZ.ultimo=t.T}
// los bloques entran poco a poco para repartir la subida a la tarjeta gráfica
function entra(n){const E=TZ.ent;if(!E)return;const P=player.active?player:cam.position;if(E.length>1)E.sort((a,b)=>hyp(b.s.center.x-P.x,b.s.center.z-P.z)-hyp(a.s.center.x-P.x,a.s.center.z-P.z));if(n>1e8){while(E.length)RAP.B.push(E.pop());lodF=1;RAP.nB=(RAP.nB||0)+1;TZ.ent=null;return}let q=n*1e5,h=0;const L=[];while(q>0&&E.length&&L.length<40){const b=E[E.length-1];b.ci=b.ci||0;while(b.ci<b.L.length&&q>0&&L.length<40){const o=b.L[b.ci++];q-=pesoG(o)+9e3;L.push(o)}if(b.ci>=b.L.length){RAP.B.push(E.pop());h=1}}calientaGPU(L);if(h){lodF=1;RAP.nB=(RAP.nB||0)+1}if(!E.length)TZ.ent=null}
function tzSuelta(t){TZ.on.delete(t.k);t.st=0;const S=new Set(t.o),ST=new Set(t.sta);RAP.B=RAP.B.filter(b=>b.t!==t);RAP.act=RAP.act.filter(b=>b.t!==t);if(TZ.ent)TZ.ent=TZ.ent.filter(b=>b.t!==t);RAP.est=RAP.est.filter(o=>!S.has(o));SUELO=SUELO.filter(o=>!S.has(o));
  for(const o of t.o){const g=o.geometry;if(o.userData.tx){o.userData.tx.dispose();o.material.dispose()}if(o.isInstancedMesh){if(g.attributes.uo||!g.userData.comp)g.dispose();o.dispose()}else if(!g.userData.comp)g.dispose()}
  quitaSt(t.sta);
  for(const[k,b]of t.bk){const L=BACHES.get(k),i=L?L.indexOf(b):-1;if(i>=0)L.splice(i,1)}
  vacia(t);TZ.bajas=(TZ.bajas||0)+1}
const dT=(t,x,z)=>{const b=t.bb;return Math.hypot(Math.max(b[0]-x,0,x-b[1]),Math.max(b[2]-z,0,z-b[3]))};
function tzMira(x,z){TZ.lx=x;TZ.lz=z;miraZonas(x,z);estCerca(x,z,1300);murosCerca(x,z,playing&&TZ.on.size?1:99);TZ.q=[];for(const t of TZ.L.values()){const d=dT(t,x,z);if(!t.st&&d<TZ.R0)TZ.q.push([d,t]);else if(t.st===2&&d>TZ.R1){if(playing&&TZ.on.size&&d<TZ.R1+500)(TZ.baja||(TZ.baja=[])).includes(t)||TZ.baja.push(t);else{tzSuelta(t);TZ.sucio=1}}}
  if(TZ.sucio){TZ.sucio=0;reparte()}{const p=player,v=p.active?Math.abs(p.v):0;if(v>30&&hyp(p.x-x,p.z-z)<60){const X=x+p.fx*p.v*2.2,Z=z+p.fz*p.v*2.2;for(const q of TZ.q)q[2]=Math.min(q[0],dT(q[1],X,Z)*.8+40);TZ.q.sort((a,b)=>b[2]-a[2])}else TZ.q.sort((a,b)=>b[0]-a[0])}}
const luces=(x,z)=>{if(night&&Math.abs(x-TZ.lamx)+Math.abs(z-TZ.lamz)>260){TZ.lamx=x;TZ.lamz=z;mapaFarolas(nightLamps,x,z)}};
function tzTick(){const p=playing?player:null;if(!p||camO)return;if(TZ.cur||TZ.q.length||TZ.ent||TZ.rp||TZ.baja&&TZ.baja.length){}else if(Math.abs(p.x-TZ.lx)+Math.abs(p.z-TZ.lz)<30)return;
  if(Math.abs(p.x-TZ.lx)+Math.abs(p.z-TZ.lz)>=30){tzMira(p.x,p.z);return}
  // las zonas que quedan atrás se sueltan de una en una
  if(TZ.baja&&TZ.baja.length){const t=TZ.baja.pop();if(t.st===2&&dT(t,p.x,p.z)>TZ.R1){tzSuelta(t);TZ.sucio=1;return}}
  if(TZ.rp){if(TZ.rp.next().done)TZ.rp=null;return}
  if(TZ.ent){entra(ahorro?5:8);return}
  if(!TZ.cur){let n=TZ.q.length-1;while(n>=0&&!listaZ(TZ.q[n][1]))n--;if(n<0){if(TZ.q.length&&performance.now()-(TZ.rv||0)>700){TZ.rv=performance.now();miraZonas(p.x,p.z)}luces(p.x,p.z);return}const q=TZ.q.splice(n,1)[0];if(q[1].st)return;abre(q[1])}
  const d=dT(TZ.cur,p.x,p.z);if(d<25){while(!obra(40));entra(1e9);return}obra(d<(p.v>45?430:200)?11:Math.max(3,TZ.pre||(performance.now()<TZ.arr?8.5:4.5)));if(!TZ.cur)luces(p.x,p.z)}
const tzSalida=()=>{const[e,k,s]=salida(START[opt.sitio]),l=e.lanes[k],q=at(l,s<0?Math.max(6,l.len+s):s,{});TZ.mir=[q.dx,q.dz];return[q.x,q.z]};
// carga completa del entorno, con la barra de espera
// primero lo que se ve desde la salida (cerca y hacia delante); lo demás se levanta mientras ya se conduce
async function tzCarga(x,z){while(TZ.cur)if(obra(50))break;const p=player,F=p.active&&hyp(p.x-x,p.z-z)<5?[p.fx,p.fz]:TZ.mir||[0,-1];tzMira(x,z);const fuera=DAT.listo||DAT.cola,c=$('carga'),v=c.hidden,urg=([d,t])=>{if(d<170)return true;const a=(t.r[0]+t.r[1])/2-x,b=(t.r[2]+t.r[3])/2-z,l=hyp(a,b);return a*F[0]+b*F[1]>l*.55||d<330&&a*F[0]+b*F[1]>-l*.2},Q=TZ.q.filter(urg).map(q=>q[1]).filter(t=>!t.st),n=Q.length;TZ.arr=performance.now()+25e3;
  if(!n){entra(1e9);luces(x,z);return}const ver=()=>{if(DAT.listo||DAT.cola)c.hidden=false};if(fuera&&(n>2||Q.some(t=>!listaZ(t))||Q.some(t=>dT(t,x,z)<150)))ver();const Zs=[...new Set(Q.flatMap(t=>t.zs))].filter(z=>z.st!==2);
  for(let k=0;Zs.some(z=>z.st!==2);k++){pintaC('Bajando tus calles',.0);const r=setInterval(()=>pintaC('Bajando tus calles',Zs.filter(z=>z.st===2).length/Zs.length*.5),150);await Promise.all(Zs.map(z=>pideZona(z,!DAT.listo).catch(()=>0)));clearInterval(r);if(Zs.some(z=>z.st!==2)){pintaC(navigator.onLine===false?'Sin internet: reintentando':'Internet va lento: reintentando',0);await new Promise(r=>setTimeout(r,1000))}}
  let k=0;while(Q.length){const t=Q.pop();if(t.st)continue;abre(t);for(;;){const f=obra(DAT.listo||DAT.cola?60:12);pintaC('Construyendo tus calles',.5+(k+.5)/n*.5);if(f)break;await nextF0()}k++;await nextF0()}
  NUP.length=0;while(TZ.ent){entra(playing?12:40);await nextF0()}entra(1e9);if(DAT.listo||DAT.cola)c.hidden=v;luces(x,z);TZ.lx=1e9;lodF=1}
const nextF0=()=>new Promise(r=>{const m=new MessageChannel();m.port1.onmessage=()=>r();m.port2.postMessage(0)});
