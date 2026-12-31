// ===== Cuestas: alturas reales del terreno (Terrain Tiles, datos abiertos de elevación) en triángulos de 20 m =====
const AL={ok:0,nx:0,nz:0,x0:0,z0:0,s:20,h:null};
function iniAlturas(g){const b=atob(g.d),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const q=new Int16Array(u.buffer),h=new Float32Array(q.length);for(let i=0;i<q.length;i++)h[i]=q[i]/50;Object.assign(AL,{ok:1,nx:g.nx,nz:g.nz,x0:g.x0,z0:g.z0,s:g.s,h})}
// altura del suelo; en gr deja la pendiente [hacia x, hacia z]
// tableros de puentes y viaductos: NV=1 cuando quien pregunta va por arriba
// NV puede ser 1 (cualquier tablero) o el conjunto de tableros por los que va quien pregunta: así, donde se cruzan dos puentes, cada uno pisa el suyo
let NV=0;const TBG=new Map(),TABS=[];
function iniTableros(L){for(const[e,s0,s1,hw,P,via,est]of L){const t={e:edges[e],s0,s1,hw,P,via,est,c:[0]};TABS.push(t);for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);t.c.push(t.c[i]+l);const g={t,a,b,l,hw,x:(b[0]-a[0])/l,z:(b[1]-a[1])/l,ini:!i,fin:i===P.length-2};for(let x=Math.floor((Math.min(a[0],b[0])-hw-1)/12);x<=Math.floor((Math.max(a[0],b[0])+hw+1)/12);x++)for(let z=Math.floor((Math.min(a[1],b[1])-hw-1)/12);z<=Math.floor((Math.max(a[1],b[1])+hw+1)/12);z++){const k=x*8192+z;(TBG.get(k)||TBG.set(k,[]).get(k)).push(g)}}}
  // giros que cruzarían por encima de una rampa hundida y abierta: en la calle no existen
  {const Z=[];for(const t of TABS)if(t.via===2)for(let i=0;i<t.P.length-1;i++)if(!t.P[i][7]&&!t.P[i+1][7])Z.push([t.P[i],t.P[i+1],t.e]);const X=(a,b,c,d)=>{const o=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0};
    for(const p of paths){if(p.kind!=='conn')continue;const F=p.f,m=F.length/2,b=[F[0],F[1]],g=[F[m*2-2],F[m*2-1]];if(!Z.some(z=>p.from.e!==z[2]&&p.to.e!==z[2]&&Math.abs(z[0][0]-b[0])+Math.abs(z[0][1]-b[1])<120&&(()=>{for(let i=0;i<m-4;i+=4)if(X([F[i*2],F[i*2+1]],[F[i*2+8],F[i*2+9]],z[0],z[1]))return true;return false})()))continue;for(const L of[p.from.out,p.node.conns]){const i=L.indexOf(p);if(i>=0&&(L!==p.from.out||L.length>1))L.splice(i,1)}p.nula=1}}
  // qué puntos de cada trayectoria van por el tablero
  for(const p of paths){const es=p.kind==='lane'?[p.e]:[p.from.e,p.to.e],n=p.kind==='lane'?null:p.node,T=TABS.filter(t=>es.includes(t.e)||n&&(t.e.A===n||t.e.B===n));if(!T.length)continue;if(n){const a=p.pts[0],b=p.pts[p.pts.length-1],o=T.find(t=>t.via===3&&Math.hypot(t.P[0][0]-a[0],t.P[0][1]-a[1])<.8&&Math.hypot(t.P[t.P.length-1][0]-b[0],t.P[t.P.length-1][1]-b[1])<.8);if(o){p.dk=new Uint8Array(p.pts.length).fill(1);p.ts=new Set([o]);continue}for(let i=T.length;i--;)if(T[i].via===3)T.splice(i,1);if(!T.length)continue}else for(let i=T.length;i--;)if(T[i].via===3)T.splice(i,1);let any=0;const d=new Uint8Array(p.pts.length);const kS=n?0:p.e.S.reduce((a,q,i,L)=>i?a+Math.hypot(q[0]-L[i-1][0],q[1]-L[i-1][1]):0,0)/p.len;p.pts.forEach((q,i)=>{for(const g of TBG.get(Math.floor(q[0]/12)*8192+Math.floor(q[1]/12))||[])if(T.includes(g.t)&&(n||i*.8*kS>g.t.s0-70&&i*.8*kS<g.t.s1+70)){const u=(q[0]-g.a[0])*g.x+(q[1]-g.a[1])*g.z,w=Math.abs(-(q[0]-g.a[0])*g.z+(q[1]-g.a[1])*g.x);if(u>(g.ini?-.6:-g.hw*.8)&&u<g.l+(g.fin?.6:g.hw*.8)&&w<g.hw){d[i]=1;any=1;break}}});if(any){p.dk=d;p.ts=new Set(T)}}}
function tabH(x,z,gr,ts=NV){const mio=ts&&ts.has?ts:null,L=TBG.get(Math.floor(x/12)*8192+Math.floor(z/12));if(!L)return null;let b=1e9,H=null;for(const g of L){const u=(x-g.a[0])*g.x+(z-g.a[1])*g.z,w=Math.abs(-(x-g.a[0])*g.z+(z-g.a[1])*g.x);if(w>g.hw+.6||u<(g.ini?-.8:-1.6-g.hw*.8)||u>g.l+(g.fin?.8:1.6+g.hw*.8))continue;const v=u<0?0:u>g.l?g.l:u,d=w+Math.abs(u-v)*3+(mio&&!mio.has(g.t)?1e3:0);if(d<b){b=d;H=g.a[2]+(g.b[2]-g.a[2])*v/g.l;if(gr){const m=(g.b[2]-g.a[2])/g.l;gr[0]=m*g.x;gr[1]=m*g.z}}}return H}
const dkAt=(p,s)=>p.dk&&p.dk[clamp(Math.floor(s/.8),0,p.dk.length-1)]?p.ts:0;
const dyT=(x,z,ts)=>{const h=tabH(x,z,0,ts);return h===null?0:h-altT(x,z)},dyAt=(p,s,x,z)=>dkAt(p,s)?dyT(x,z,p.ts):0;
// distinto nivel: uno va por el puente y el otro por debajo (o por otro puente a otra cota)
const otroNivel=(a,b)=>{if(!a.dk&&!b.dk)return false;if(a.dk&&b.dk)return Math.abs(altT(a.x,a.z)+(a.dy||0)-altT(b.x,b.z)-(b.dy||0))>5;return Math.abs((a.dy||0)-(b.dy||0))>2.4};
function alt(x,z,gr){if(NV){const h=tabH(x,z,gr);if(h!==null)return h}return altT(x,z,gr)}
function altT(x,z,gr){if(!AL.ok){if(gr)gr[0]=gr[1]=0;return 0}let u=(x-AL.x0)/AL.s,v=(z-AL.z0)/AL.s;u=u<0?0:u>AL.nx-1.001?AL.nx-1.001:u;v=v<0?0:v>AL.nz-1.001?AL.nz-1.001:v;const i=u|0,j=v|0,k=j*AL.nx+i,h=AL.h,a=h[k],b=h[k+1],c=h[k+AL.nx],d=h[k+AL.nx+1];u-=i;v-=j;
  if(u+v<=1){if(gr){gr[0]=(b-a)/AL.s;gr[1]=(c-a)/AL.s}return a+(b-a)*u+(c-a)*v}if(gr){gr[0]=(d-c)/AL.s;gr[1]=(d-b)/AL.s}return d+(c-d)*(1-u)+(b-d)*(1-v)}
// pendiente en la dirección f, medida entre los ejes (positiva = cuesta arriba)
const pend=(x,z,fx,fz,d=2.6)=>(alt(x+fx*d/2,z+fz*d/2)-alt(x-fx*d/2,z-fz*d/2))/d;
// edificios: el bloque se queda a nivel aunque la calle suba
let ANC=null;const anc=(x,z)=>{ANC=alt(x,z)};
// coloca un objeto que se mueve sobre la cuesta: altura e inclinación
const _tq={};function inclina(o,x,z,fx,fz,L,W){const q=_tq.q||(_tq.q=new T3.Quaternion(),_tq.n=new T3.Vector3(),_tq.q),p=pend(x,z,fx,fz,L),r=pend(x,z,-fz,fx,W);_tq.n.set(-(fx*p-fz*r),1,-(fz*p+fx*r)).normalize();q.setFromUnitVectors(UP,_tq.n);o.quaternion.premultiply(q);return q}
// corta un triángulo por la malla del terreno para que calzada, acera y pintura encajen sin huecos
const CZN=11;function corta(V,ax,az,c,neg,pos){let a=[],b=[];const n=V.length;for(let i=0;i<n;i++){const p=V[i],q=V[(i+1)%n],d=p[0]*ax+p[2]*az-c,e=q[0]*ax+q[2]*az-c;if(d<=1e-6)a.push(p);if(d>=-1e-6)b.push(p);if(d<-1e-6&&e>1e-6||d>1e-6&&e<-1e-6){const t=d/(d-e),m=new Array(CZN);for(let k=0;k<CZN;k++)m[k]=p[k]+(q[k]-p[k])*t;a.push(m);b.push(m)}}if(a.length>2)neg(a);if(b.length>2)pos(b)}
function*trocea(B){const P=B.p.a,N=B.n.a,U=B.u.a,C=B.c.a,nt=B.p.length/9,S=AL.s,o={p:new Num(),n:new Num(),u:new Num(),c:new Num()},sale=V=>{for(let i=1;i<V.length-1;i++)for(const v of[V[0],V[i],V[i+1]]){o.p.push(v[0],v[1],v[2]);o.n.push(v[3],v[4],v[5]);o.u.push(v[6],v[7]);o.c.push(v[8],v[9],v[10])}};
  const cel=(x,z)=>{const u=(x-AL.x0)/S,v=(z-AL.z0)/S,i=Math.floor(u),j=Math.floor(v);return[i,j,u-i+v-j>1?1:0]};
  const diag=V=>{let x=0,z=0;for(const v of V){x+=v[0]/V.length;z+=v[2]/V.length}const i=Math.floor((x-AL.x0)/S),j=Math.floor((z-AL.z0)/S);corta(V,1,1,AL.x0+AL.z0+(i+j+1)*S,sale,sale)};
  const filas=V=>{let a=1e9,b=-1e9;for(const v of V){a=Math.min(a,v[2]);b=Math.max(b,v[2])}let R=V;for(let j=Math.floor((a-AL.z0)/S)+1;j<=Math.floor((b-AL.z0)/S+1-1e-6)-0&&R;j++){let q=null;const c=AL.z0+j*S;if(c>=b-1e-6)break;corta(R,0,1,c,diag,w=>q=w);R=q}if(R)diag(R)};
  for(let t=0;t<nt;t++){if(t%300===299)yield;const a=t*9,k=cel(P[a],P[a+2]),l=cel(P[a+3],P[a+5]),m=cel(P[a+6],P[a+8]);const V=[0,1,2].map(i=>{const v=t*3+i,p=v*3,u=v*2;return[P[p],P[p+1],P[p+2],N[p],N[p+1],N[p+2],U[u],U[u+1],C[p],C[p+1],C[p+2]]});
    if(k[0]===l[0]&&l[0]===m[0]&&k[1]===l[1]&&l[1]===m[1]&&k[2]===l[2]&&l[2]===m[2]){sale(V);continue}
    let x0=1e9,x1=-1e9;for(const v of V){x0=Math.min(x0,v[0]);x1=Math.max(x1,v[0])}let R=V;for(let i=Math.floor((x0-AL.x0)/S)+1;R;i++){const c=AL.x0+i*S;if(c>=x1-1e-6)break;let q=null;corta(R,1,0,c,filas,w=>q=w);R=q}if(R)filas(R)}
  B.p=o.p;B.n=o.n;B.u=o.u;B.c=o.c}
// sube a su altura todos los vértices de un lote
function*subeG(B){if(!AL.ok)return;const P=B.p.a,k=B.dk?1:0;NV=k;for(let i=0,n=B.p.length;i<n;i+=3){P[i+1]+=alt(P[i],P[i+2]);if(i%12288===12285){NV=0;yield;NV=k}}NV=0}
function sube(B){if(!AL.ok)return;const P=B.p.a;for(let i=0,n=B.p.length;i<n;i+=3)P[i+1]+=alt(P[i],P[i+2])}
// matrices de objetos repetidos: siguen la cuesta, salvo las piezas de un edificio, que van a su nivel
const _g=[0,0];function subeM(m){if(m.up)return m;m.up=1;const e=m.elements;if(m.hy!==undefined){e[13]+=m.hy;m.hy=undefined;return m}const h=alt(e[12],e[14],_g);for(const c of[0,4,8])e[c+1]+=_g[0]*e[c]+_g[1]*e[c+2];e[13]+=h;return m}
// lo que se haya añadido suelto a la escena
function subeEscena(n){if(!AL.ok)return;const m=new M4();scene.children.slice(0,n).forEach(o=>{const u=o.userData;if(u.hy||o.isLight||o===sky)return;u.hy=1;if(!o.geometry||o.children.length){if(o.position.x||o.position.z)o.position.y+=alt(o.position.x,o.position.z);return}if(o.isInstancedMesh){if(!o.frustumCulled)return;for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);subeM(m);o.setMatrixAt(i,m)}o.computeBoundingSphere();return}if(!o.isMesh&&!o.isPoints&&!o.isLineSegments)return;if(!o.frustumCulled)return;
    o.updateMatrix();const e=o.matrix.elements;if(e[12]||e[14]){if(u.anc!=null)o.matrix.hy=u.anc;subeM(o.matrix);o.matrixAutoUpdate=false;o.position.y+=alt(e[12],e[14]);return}const P=o.geometry.attributes.position;if(!P||!P.array)return;for(let i=0;i<P.count;i++)P.setY(i,P.getY(i)+alt(P.getX(i),P.getZ(i)));P.needsUpdate=true;o.geometry.computeBoundingSphere();o.geometry.computeBoundingBox()});
  for(const k in lamps)for(const L of lamps[k])if(!L.hy){L.hy=1;const q=new M4().fromArray(L.m);subeM(q);L.m.set(q.elements)}}
let alTx=null;function texAlt(){if(alTx)return alTx;const n=AL.nx*AL.nz,d=new Uint16Array(n);for(let i=0;i<n;i++)d[i]=T3.DataUtils.toHalfFloat(AL.h[i]);alTx=new T3.DataTexture(d,AL.nx,AL.nz,T3.RedFormat,T3.HalfFloatType);alTx.minFilter=alTx.magFilter=T3.LinearFilter;alTx.needsUpdate=true;return alTx}
const ALTG=()=>`texture2D(altT,(vLP.xz-vec2(${AL.x0}.,${AL.z0}.))/${AL.s}./vec2(${AL.nx}.,${AL.nz}.)+.5/vec2(${AL.nx}.,${AL.nz}.)).r`;
