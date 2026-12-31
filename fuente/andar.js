// ===== Andar de verdad: nadie atraviesa casas, bicis, marquesinas, coches ni a otras personas =====
let HUV=0,CH=new Map(),PH=new Map();const NO=25,oj=j=>(j-12)*.3,ck=(x,z)=>Math.floor(x/16)*4096+Math.floor(z/16),pk2=(x,z)=>Math.floor(x/2)*8192+Math.floor(z/2);
// ¿hay algo fijo a menos de r de este punto?
function solido(x,z,r){for(const o of(NV?gridD:grid).get(gk(x,z))||[]){if(o.off)continue;const dx=x-o.x,dz=z-o.z;if(o.r){if(dx*dx+dz*dz<(o.r+r)*(o.r+r))return o}else{const a=Math.abs(dx*o.ux+dz*o.uz)-o.hl,b=Math.abs(-dx*o.uz+dz*o.ux)-o.hw;if(a<r&&b<r&&(a<=0||b<=0||a*a+b*b<r*r))return o}}if(!NV&&JO.act.length)for(const q of JO.act){const dx=x-(q.px??q.o.x),dz=z-(q.pz??q.o.z),R=(q.R||.35)+r;if(dx*dx+dz*dz<R*R&&(q.py??0)<2)return q}return null}
const enCoche=(c,x,z,r)=>{const dx=x-c.x,dz=z-c.z;return Math.abs(dx*c.fx+dz*c.fz)<c.L/2+r&&Math.abs(-dx*c.fz+dz*c.fx)<c.W/2+r};
function cocheEn(x,z,r){const L=CH.get(ck(x,z));if(L)for(const c of L)if(!(c.dy>2.4)&&enCoche(c,x,z,r))return c;return null}
// el recorrido de la acera, con las esquinas redondeadas
const sA={},sB={};function pedSu(b,s,o){pedAt(b,s-.9,sA);pedAt(b,s+.9,sB);pedAt(b,s,o);o.x=o.x*.4+(sA.x+sB.x)*.3;o.z=o.z*.4+(sA.z+sB.z)*.3;const dx=sB.x-sA.x,dz=sB.z-sA.z,l=hyp(dx,dz);if(l>.05){o.dx=dx/l;o.dz=dz/l}return o}
// para cada medio metro de acera, qué anchos están libres (se calcula una vez)
const oM={};function huecos(b,i){const n=Math.max(1,Math.ceil(b.len/.5));if(b.huv!==HUV){b.huv=HUV;b.hu=new Int32Array(n).fill(-1)}i=((i%n)+n)%n;let m=b.hu[i];if(m!==-1)return m;m=0;pedSu(b,i*.5,oM);const{x,z,dx,dz}=oM;for(let j=0;j<NO;j++){const o=oj(j),X=x-dz*o,Z=z+dx*o;if(onRoad(X,Z)||onRoad(X-dz*.28,Z+dx*.28)||onRoad(X+dz*.28,Z-dx*.28)||solido(X,Z,.37))continue;m|=1<<j}return b.hu[i]=m}
const cerO=(m,o)=>{let b=-1,d=9;for(let j=0;j<NO;j++)if(m>>j&1){const e=Math.abs(oj(j)-o);if(e<d){d=e;b=j}}return b};
// camino de los próximos 6 m: rodea lo fijo y a la gente. Devuelve lo que puede avanzar
const LP_=13,cst=new Float32Array(NO),cs2=new Float32Array(NO),prv=new Int8Array(NO*LP_),oP={};
function plan(p){const b=p.b,sp=Math.max(.6,p.v),i0=Math.round(p.s/.5),m0=huecos(b,i0),base=p.o0??(p.o0=p.off);if(!m0)return 0;const V=[];
  const gx=Math.floor(p.x/2),gz=Math.floor(p.z/2);for(let a=-3;a<4;a++)for(let c=-3;c<4;c++){const L=PH.get((gx+a)*8192+gz+c);if(L)for(const q of L)if(q!==p)V.push(q)}
  const c0=cerO(m0,p.off);cst.fill(1e9);cst[c0]=0;let k=1;for(;k<LP_;k++){const m=huecos(b,i0+p.dir*k);let any=0;if(V.length)pedSu(b,(i0+p.dir*k)*.5,oP);const t=k*.5/sp;
    for(let j=0;j<NO;j++){cs2[j]=1e9;if(!(m>>j&1))continue;let B=1e9,w=j;for(let d=-2;d<3;d++){const q=j+d;if(q<0||q>=NO||cst[q]>1e8||(d===2||d===-2)&&!(m>>(j+d/2)&1))continue;const c=cst[q]+Math.abs(d)*(Math.abs(d)>1?.2:.12);if(c<B){B=c;w=q}}if(B>1e8)continue;B+=Math.abs(oj(j)-base)*.045;
      if(V.length){const o=oj(j),X=oP.x-oP.dz*o,Z=oP.z+oP.dx*o;for(const q of V){const mv=q.cur>.3&&q.st!=='down'?t:0,dx=q.x+Math.sin(q.h)*q.cur*mv-X,dz=q.z-Math.cos(q.h)*q.cur*mv-Z,R=q.st==='down'?1.1:.72,d2=dx*dx+dz*dz;if(d2<R*R)B+=(R-Math.sqrt(d2))*(q.st==='down'?6:2.6)}if(CH.size&&cocheEn(X,Z,.3))B+=5}
      // en los cruces de frente, cada uno por su derecha
      if(V.length)B-=o0d(p,j)*.006;cs2[j]=B;prv[k*NO+j]=w;any=1}
    if(!any)break;cst.set(cs2)}
  const n=k-1;if(n<1)return 0;let bj=-1,bc=1e9;for(let j=0;j<NO;j++)if(cst[j]<bc){bc=cst[j];bj=j}let j1=bj,j2=bj;for(let q=n;q>1;q--){j2=bj;bj=prv[q*NO+bj]}j1=bj;p.oT=n>1?oj(j1)*.55+oj(j2)*.45:oj(j1);return n}
const o0d=(p,j)=>p.dir*oj(j);
// ir hacia un punto suelto esquivando lo que haya
const GA=[0,.35,-.35,.75,-.75,1.15,-1.15,1.6,-1.6,2.2,-2.2];
function guia(p,tx,tz,sp,dt,rc=.28){const dx=tx-p.x,dz=tz-p.z,d=hyp(dx,dz);if(d<.02)return d;if((p.gu=(p.gu||0)-dt)<0){p.gu=.12;const a0=Math.atan2(dx,-dz);let B=1e9,ba=null;for(const g of GA){const a=a0+g,sx=Math.sin(a),sz=-Math.cos(a);let ok=1;for(const r of[.4,.85]){const q=Math.min(r,d);if(solido(p.x+sx*q,p.z+sz*q,.3)||cocheEn(p.x+sx*q,p.z+sz*q,rc)){ok=0;break}}if(!ok)continue;const c=Math.abs(g)+(p.ga===undefined?0:Math.abs(wrap(a-p.ga))*.45);if(c<B){B=c;ba=a}}p.gb=ba}
  if(p.gb===null){p.atas=(p.atas||0)+dt;p.ga=undefined;return d}p.ga=p.gb;const q=Math.min(d,sp*dt);p.x+=Math.sin(p.gb)*q;p.z-=Math.cos(p.gb)*q;return d}
// sitio libre para quedarse de pie sin estorbar el paso
function rincon(b,s,o){const i=Math.round(s/.5),m=huecos(b,i)&huecos(b,i+1)&huecos(b,i-1)&huecos(b,i+2);let B=-1,j0=-1;for(let j=1;j<NO-1;j++)if((m>>(j-1)&7)===7){const q=Math.abs(oj(j));if(q<2.8&&q>B){B=q;j0=j}}if(j0<0)return null;pedSu(b,i*.5,o);const f=oj(j0);o.x-=o.dz*f;o.z+=o.dx*f;return o}
// al final de cada paso: fuera de paredes, coches y personas, y las piernas van a la velocidad real
function indices(){CH.clear();for(const c of player.active?[...cars,player]:cars){const r=c.L/2+1.4;for(let a=Math.floor((c.x-r)/16);a<=Math.floor((c.x+r)/16);a++)for(let b=Math.floor((c.z-r)/16);b<=Math.floor((c.z+r)/16);b++){const k=a*4096+b,L=CH.get(k);L?L.push(c):CH.set(k,[c])}}
  PH.clear();for(const p of peds){if(p.sent)continue;const k=pk2(p.x,p.z),L=PH.get(k);L?L.push(p):PH.set(k,[p])}}
const QUI={charla:1,espera:1,queja:1,llama:1,look:1};
function separa(dt){for(const p of peds){if(p.st==='down'||!p.cerca)continue;const qu=QUI[p.st]||p.quieto;
    for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const L=PH.get((Math.floor(p.x/2)+a)*8192+Math.floor(p.z/2)+b);if(L)for(const q of L){if(q===p||q.st==='down')continue;let dx=p.x-q.x,dz=p.z-q.z,d=hyp(dx,dz);const m=p.kid||q.kid?.42:.5;if(d>=m)continue;if(d<.01){dx=Math.sin(p.ph+p.k*9);dz=Math.cos(p.ph+p.k*9);d=1}const w=qu&&!(QUI[q.st]||q.quieto)?.04:.5,f=Math.min((m-Math.min(d,m))*w,1.5*dt);p.x+=dx/d*f;p.z+=dz/d*f}}
    for(let k=0;k<2;k++)for(const o of grid.get(gk(p.x,p.z))||[]){if(o.off)continue;const dx=p.x-o.x,dz=p.z-o.z,r=.25;if(o.r){const d=hyp(dx,dz),m=o.r+r-d;if(m>0&&d>1e-4){p.x+=dx/d*m;p.z+=dz/d*m}}else{const l=dx*o.ux+dz*o.uz,w=-dx*o.uz+dz*o.ux,a=o.hl+r-Math.abs(l),b=o.hw+r-Math.abs(w);if(a<=0||b<=0)continue;if(a<b){const g=Math.sign(l)*a;p.x+=o.ux*g;p.z+=o.uz*g}else{const g=Math.sign(w)*b;p.x-=o.uz*g;p.z+=o.ux*g}}}
    // encajonado sin salida: se recoloca en un punto libre de la acera
    if((p.rv=(p.rv||0)-dt)<0){p.rv=.5;p.enc=solido(p.x,p.z,.12)?(p.enc||0)+1:0;if(p.enc>3&&p.st==='walk'){p.enc=0;for(let i=1;i<60;i++){const s=p.s+p.dir*i*.5,m=huecos(p.b,Math.round(s/.5));if(m){p.s=s;p.x=p.z=0;p.x0=undefined;p.oT=oj(cerO(m,0));break}}}}
    const L=CH.get(ck(p.x,p.z));if(L)for(const c of L){if(c.player&&Math.abs(c.v)>.45||p.de===c&&p.st==='queja'&&0)continue;const C=circ2(c,p.x,p.z,.22);if(C){p.x-=C.nx*C.d;p.z-=C.nz*C.d}}}
  for(const p of peds){if(p.st==='down')continue;if(p.x0!==undefined&&p.cerca){const vx=(p.x-p.x0)/dt,vz=(p.z-p.z0)/dt,v=Math.min(hyp(vx,vz),4);if(v<9){p.cur+=((v<.12?0:v)-p.cur)*Math.min(1,dt*9);if(p.cur<.06)p.cur=0}if(!QUI[p.st]&&v>.35&&!p.atr)p.th=Math.atan2(vx,-vz)}
    p.x0=p.x;p.z0=p.z;if(!QUI[p.st]||p.cur){p.h+=wrap((p.th??p.h)-p.h)*Math.min(1,dt*6);p.ph+=(p.atr?-1:1)*pasoF(p)*dt}p.atr=0}}
// algo se ha movido: solo se revisa la acera de alrededor
function huCerca(x,z){for(const b of blocks){if(b.huv!==HUV||x<b.bb[0]-5||x>b.bb[1]+5||z<b.bb[2]-5||z>b.bb[3]+5)continue;const H=b.hu;for(let i=0;i<H.length;i+=4){pedAt(b,i*.5,oM);if(Math.abs(oM.x-x)<9&&Math.abs(oM.z-z)<9)H.fill(-1,Math.max(0,i-4),i+5)}}}
