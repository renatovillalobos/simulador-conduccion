// ===== Choques: impulsos entre cajas, coches que derrapan y personas articuladas =====
const MASS={car:1300,suv:1750,taxi:1450,van:2300,truck:9000,bus:13000,amb:3300,moto:290,bike:95,works:1e9},GRAV=9.81;
const XP={kind:'x',e:{n:0},zeb:[],out:[],len:0,pts:[],turn:'',lane:0};const bodies=[];
const massOf=b=>b.player?b.mas||1250:b.mas===0?9e3:MASS[b.kind]||1300;
const inertia=b=>b.I||(b.I=massOf(b)*(b.L*b.L+b.W*b.W)/12);
const corn=b=>{const o=[];for(const[l,w]of[[1,1],[1,-1],[-1,-1],[-1,1]])o.push([b.x+b.fx*l*b.L/2-b.fz*w*b.W/2,b.z+b.fz*l*b.L/2+b.fx*w*b.W/2]);return o};
const boxOf=o=>({x:o.x,z:o.z,fx:o.ux,fz:o.uz,L:o.hl*2,W:o.hw*2});
// solape de dos rectángulos: normal de B hacia A, profundidad y punto de contacto
function sat(A,B){const r=hyp(A.L,A.W)/2+hyp(B.L,B.W)/2,dx=A.x-B.x,dz=A.z-B.z;if(dx*dx+dz*dz>r*r)return null;let best=1e9,nx,nz;
  for(const[ax,az]of[[A.fx,A.fz],[-A.fz,A.fx],[B.fx,B.fz],[-B.fz,B.fx]]){const h=q=>Math.abs(q.fx*ax+q.fz*az)*q.L/2+Math.abs(-q.fz*ax+q.fx*az)*q.W/2,d=dx*ax+dz*az,o=h(A)+h(B)-Math.abs(d);if(o<=0)return null;if(o<best-.001){best=o;const s=d<0?-1:1;nx=ax*s;nz=az*s}}
  const P=[],inn=(p,q)=>{const x=p[0]-q.x,z=p[1]-q.z;return Math.abs(x*q.fx+z*q.fz)<q.L/2+.02&&Math.abs(-x*q.fz+z*q.fx)<q.W/2+.02};for(const p of corn(A))if(inn(p,B))P.push(p);for(const p of corn(B))if(inn(p,A))P.push(p);
  let cx=0,cz=0;if(P.length){for(const p of P){cx+=p[0]/P.length;cz+=p[1]/P.length}}else{cx=(A.x+B.x)/2;cz=(A.z+B.z)/2}return{nx,nz,d:best,cx,cz}}
function circ2(A,x,z,r){const dx=x-A.x,dz=z-A.z,l=dx*A.fx+dz*A.fz,w=-dx*A.fz+dz*A.fx,cl=clamp(l,-A.L/2,A.L/2),cw=clamp(w,-A.W/2,A.W/2);let ex=cl-l,ew=cw-w,d=hyp(ex,ew);if(d>=r)return null;
  if(d<1e-5){const a=A.L/2-Math.abs(l),b=A.W/2-Math.abs(w);if(a<b){ex=-Math.sign(l)||-1;ew=0;d=-a}else{ex=0;ew=-Math.sign(w)||-1;d=-b}const nx=A.fx*ex-A.fz*ew,nz=A.fz*ex+A.fx*ew;return{nx,nz,d:r-d,cx:x,cz:z}}
  ex/=d;ew/=d;return{nx:A.fx*ex-A.fz*ew,nz:A.fz*ex+A.fx*ew,d:r-d,cx:A.x+A.fx*cl-A.fz*cw,cz:A.z+A.fz*cl+A.fx*cw}}
const velOf=b=>b.dyn?[b.dyn.vx,b.dyn.vz,b.dyn.w]:b.player&&b.vy?[b.fx*b.v-b.fz*b.vy,b.fz*b.v+b.fx*b.vy,b.yr||0]:[b.fx*(b.v||0),b.fz*(b.v||0),b.player?(b.yr||0):0];
// B nulo = obstáculo fijo. Devuelve el cambio de velocidad de A
function impulse(A,B,C,lim,seco){const ma=1/massOf(A),fixB=!B||B.kind==='works',mb=fixB?0:1/massOf(B),ia=1/inertia(A),ib=fixB?0:1/inertia(B),[ax,az,aw]=velOf(A),[bx,bz,bw]=fixB?[0,0,0]:velOf(B);
  const rx=C.cx-A.x,rz=C.cz-A.z,sx=fixB?0:C.cx-B.x,sz=fixB?0:C.cz-B.z;const vx=ax-aw*rz-bx+bw*sz,vz=az+aw*rx-bz-bw*sx,vn=vx*C.nx+vz*C.nz;
  const tot=ma+mb,pa=C.d*ma/tot,pb=C.d*mb/tot;if(!seco){A.x+=C.nx*pa;A.z+=C.nz*pa;if(!fixB){B.x-=C.nx*pb;B.z-=C.nz*pb}}
  if(vn>=-.02)return{vn:0,da:0,db:0,vt:0};
  const cr2=(x,z,nx,nz)=>x*nz-z*nx,ra=cr2(rx,rz,C.nx,C.nz),rb=cr2(sx,sz,C.nx,C.nz),e=vn<-6?.08:vn<-2?.16:.05,J0=-(1+e)*vn/(ma+mb+ra*ra*ia+rb*rb*ib),J=lim?Math.min(J0,lim):J0;
  let tx=vx-vn*C.nx,tz=vz-vn*C.nz;const tl=hyp(tx,tz)||1;tx/=tl;tz/=tl;const ta=cr2(rx,rz,tx,tz),tb=cr2(sx,sz,tx,tz),F=Math.min(tl/(ma+mb+ta*ta*ia+tb*tb*ib),.38*J),Px=J*C.nx-F*tx,Pz=J*C.nz-F*tz;
  const ap=(b,m,i,px,pz,qx,qz,v)=>{const dx=px*m,dz=pz*m,dv=hyp(dx,dz);if(seco)return dv;const dw=(qx*pz-qz*px)*i,nv=[v[0]+dx,v[1]+dz,v[2]+dw],lat=-nv[0]*b.fz+nv[1]*b.fx,lon=nv[0]*b.fx+nv[1]*b.fz;
    if(b.dyn||dv>.7||Math.abs(lat)>.5){if(!b.dyn)b.dyn={t:0,sp:0,sr:0,p:0,r:0};const D=b.dyn;D.vx=nv[0];D.vz=nv[1];D.w=clamp(nv[2],-7,7);D.t=0;D.sp+=clamp((dx*b.fx+dz*b.fz)*.035,-.5,.5);const dl=-dx*b.fz+dz*b.fx;D.sr+=Math.abs(dl)>1.2?clamp(dl*.3*(ALT[b.kind]||.56),-3.4,3.4):clamp(dl*.05,-.6,.6)}else b.v=b.player?lon:Math.max(0,lon);return dv};
  const da=ap(A,ma,ia,Px,Pz,rx,rz,[ax,az,aw]),db=fixB?0:ap(B,mb,ib,-Px,-Pz,sx,sz,[bx,bz,bw]);return{vn:-vn,da,db,vt:tl,tx,tz}}
function wreck(c,dv){if(c.player||c.jug||c.kind==='works')return;c.wt=0;c.dmg=Math.max(c.dmg||0,dv);if(c.p!==XP){c.p0=c.p;c.p=XP}c.nx=null;c.pass=null;c.fixed=true;c.hz=c.kind!=='bike';c.brk=1;c.blink=0;if(c===amb)amb=null;
  if((c.kind==='bike'||c.kind==='moto')&&dv>1.2&&!c.down){c.down=1;c.fall=0;c.fs=Math.random()<.5?1:-1;const q=mkPed(blocks[0],0);Object.assign(q,{st:'down',x:c.x,z:c.z,h:c.h,rider:c,av:4+c.id%7,kid:false,rag:null,v0:velOf(c)});throwPed(q,c.dyn?.vx||0,c.dyn?.vz||0);peds.push(q)}}
function stepDyn(b,dt,brk){const D=b.dyn;D.t+=dt;let lo=D.vx*b.fx+D.vz*b.fz,la=-D.vx*b.fz+D.vz*b.fx;const two=b.kind==='bike'||b.kind==='moto',tum=Math.abs(D.r)>.6,al=(two?5:tum?4.2:brk)*mu*dt,at_=(two?5:tum?4.2:8.2)*mu*dt;lo-=clamp(lo,-al,al);la-=clamp(la,-at_,at_);D.w-=clamp(D.w,-5.2*mu*dt,5.2*mu*dt);b.h+=D.w*dt;b.fx=Math.sin(b.h);b.fz=-Math.cos(b.h);
  D.vx=lo*b.fx-la*b.fz;D.vz=lo*b.fz+la*b.fx;b.x+=D.vx*dt;b.z+=D.vz*dt;b.v=Math.abs(lo);D.la=la;D.lo=lo;
  D.sp+=(-90*D.p-9*D.sp)*dt;D.p+=D.sp*dt*2.4;if(two){D.sr+=(-90*D.r-9*D.sr)*dt;D.r+=D.sr*dt*2.4}else vuelca(b,D,la,dt);
  if((hyp(D.vx,D.vz)>2.2&&Math.abs(la)>1.1)||Math.abs(D.w)>1.6)emit('skid',{b});return hyp(D.vx,D.vz)<.12&&Math.abs(D.w)<.08&&D.t>.25&&(two||Math.abs(D.r)<.03||D.vol&&Math.abs(D.sr)<.05)}
let lastHit=new Map();
function report(A,B,R,C,who){const k=B||C.st||who,t=simT,l=lastHit.get(k)||-9,dv=Math.max(R.da,R.db);if(R.vn<.35)return;emit('impact',{a:A,b:B,cx:C.cx,cz:C.cz,nx:C.nx,nz:C.nz,da:R.da,db:R.db,vn:R.vn,wall:!B});if(A.player||B&&B.player){if(t-l>1.2)emit('crash',{who,v:R.vn,dv,own:R.own!==false});lastHit.set(k,t);const p=player;p.dmg=Math.max(p.dmg||0,R.da);p.hurt=(p.hurt||0)+R.da;averia(p,C,R.da);if(R.da>4.5){p.engine=false;p.rpm=0}if(R.da>2.5)p.hz=true;if(R.da>9&&!p.dead){p.dead=true;emit('dead')}}
  if(B)wreck(B,R.db);wreck(A,R.da);if(R.vn>1.5)alarm(C.cx,C.cz)}
// la gente cercana se para a mirar
function alarm(x,z){for(const p of peds)if(p.st==='walk'){const d=hyp(p.x-x,p.z-z);if(d<28){p.st='look';p.lx=x;p.lz=z;p.lt=14+Math.random()*16}}}
const whoIs=c=>c.kind==='works'?'la zona de obras':c.kind==='bike'?'un ciclista':c.kind==='moto'?'una moto':c.parked?'un coche aparcado':'otro vehículo';
function hitStatics(b){const S=new Set(),q=caj(b),ad=(x,z)=>{for(const o of(b.dk?gridD:grid).get(gk(x,z))||[])S.add(o)};ad(q.x,q.z);for(const[x,z]of corn(q))ad(x,z);if(q.L>7)for(const s of[-1,1])ad(q.x+q.fx*s*q.L*.25,q.z+q.fz*s*q.L*.25);
  for(const o of S){if(o.off||o.sl&&JO.ok)continue;const Q=caj(b),C=o.r?circ2(Q,o.x,o.z,o.r):sat(Q,boxOf(o));if(!C)continue;if(o.pk){const c=wakeParked(o);golpe(b,c,C,'un coche aparcado');continue}if(o.t&&arranca(o,b))continue;C.st=o;golpe(b,null,C,o.t==='arbol'?'un árbol':'un obstáculo',undefined,o.r&&o.r<.5)}}
// coche aparcado golpeado: pasa a ser un cuerpo móvil
function wakeParked(o){const l=o.pk,k=l.k==='suv'?'suv':'car',c=mkCar(k,paths[0],1);o.off=true;woken.push(o);Object.assign(c,{x:l.x,z:l.z,h:l.h,fx:Math.sin(l.h),fz:-Math.cos(l.h),v:0,L:o.hl*2,parked:true,vk:l.k,vcol:l.col,p:XP,p0:null,nx:null,fixed:true,hz:false,id:cars.length+500,pko:o});cars.push(c);emit('wake',{o});return c}
const woken=[];
function collide(dt){const p=player;
  for(let it=0;it<(Math.abs(p.v)>9?1:2);it++){for(const c of [...cars]){if(hyp(c.x-p.x,c.z-p.z)>(c.L+p.L)/2+1.2||otroNivel(c,p))continue;const C=solape(p,c);if(!C)continue;const[ux,uz]=velOf(p),own=-(ux*C.nx+uz*C.nz);golpe(p,c,C,whoIs(c),R=>R.vn<.35||own>R.vn*.35)}hitStatics(p)}
  for(const q of doors)if(q.a>.25&&!q.hit&&hyp(q.ox-p.x,q.oz-p.z)<5){const C=circ2(p,q.ox,q.oz,.36);if(C&&Math.abs(p.v)>.6){q.hit=1;q.sw=p.v>4;const v=Math.abs(p.v);p.v*=.9;emit('impact',{a:p,b:null,cx:C.cx,cz:C.cz,nx:C.nx,nz:C.nz,da:1.6+v*.12,db:0,vn:v,wall:1});emit('crash',{who:'la puerta de un coche',v,dv:2})}}
  p.fx=Math.sin(p.h);p.fz=-Math.cos(p.h);hitPeds(p)}
function hitPeds(b){if(b.dy>2.4)return;const[vx,vz]=velOf(b);for(const q of peds){if(q.st==='down'||Math.abs(q.x-b.x)>5||Math.abs(q.z-b.z)>5)continue;const C=circ2(caj(b),q.x,q.z,.24);if(!C)continue;const qv=[Math.sin(q.h)*q.cur,-Math.cos(q.h)*q.cur],vn=-( (vx-qv[0])*C.nx+(vz-qv[1])*C.nz);
    if(vn<1.3){q.x-=C.nx*(C.d+.02);q.z-=C.nz*(C.d+.02);if(b.player&&vn>.45&&simT-(lastHit.get(q)||-9)>2){lastHit.set(q,simT);emit('crash',{who:'un peatón',v:vn,dv:0,ped:1})}continue}
    q.st='down';throwPed(q,qv[0],qv[1]);emit('pedhit',{x:q.x,z:q.z,v:vn});alarm(q.x,q.z);const f=70/(massOf(b)+70);if(!b.dyn)b.v*=1-f;if(b.player){p1(q,vn)}}}
const p1=(q,v)=>{lastHit.set(q,simT);player.hzp=1;emit('crash',{who:'un peatón',v,dv:0,ped:1})};
// ---- persona articulada (Verlet): 18 articulaciones y coronilla ----
function throwPed(q,vx,vz){q.rag={init:0,vx,vz,t:0,P:null};q.cur=0;bodies.push({x:q.x,z:q.z,h:0,v:0,L:1.7,W:1.0,wb:1,lat:0,fixed:true,p:XP,kind:'cuerpo',id:9999,q})}
const RIG=[0,3,6,9,12,15],STK=[[4,5],[5,18],[3,4],[6,7],[7,8],[9,10],[10,11],[12,13],[13,14],[15,16],[16,17],[0,1],[1,2],[2,3],[4,6],[4,9],[4,18],[1,12],[1,15],[2,6],[2,9]];const RR=[.13,.13,.13,.14,.08,.1,.09,.06,.05,.09,.06,.05,.1,.07,.07,.1,.07,.07,.1];
function initRag(R,J){R.init=1;R.P=J.map(j=>({x:j[0],y:Math.max(j[1],.05),z:j[2]}));const h=1/240,w=(Math.random()-.5)*.8;R.P.forEach(p=>{p.ox=p.x-(R.vx+w*(p.y-1)*.3)*h;p.oy=p.y;p.oz=p.z-(R.vz)*h});const d=(a,b)=>hyp(R.P[a].x-R.P[b].x,R.P[a].y-R.P[b].y,R.P[a].z-R.P[b].z);R.C=[];for(let i=0;i<RIG.length;i++)for(let j=i+1;j<RIG.length;j++)R.C.push([RIG[i],RIG[j],d(RIG[i],RIG[j])]);for(const[a,b]of STK)R.C.push([a,b,d(a,b)]);R.lg=[[12,13,14],[15,16,17]].map(([a,b,c])=>[a,b,c,(d(a,b)+d(b,c))]);R.ar=[[6,7,8],[9,10,11]].map(([a,b,c])=>[a,b,c,(d(a,b)+d(b,c))])}
const prof=(b,l,w)=>{if(b.kind==='van'||b.kind==='amb')return l>b.L/2-1.0?1.2:2.45;if(b.kind==='truck'||b.kind==='bus')return 2.9;if(b.kind==='bike'||b.kind==='moto')return .5;const f=b.L/2-l,H=b.kind==='suv'?.14:0;return(f<1.12?.72+Math.min(f,.35)*.6:f<1.95?.93+(f-1.12)*.62:f<b.L-1.0?1.46:1.0)+H};
function stepRag(q,dt){const R=q.rag;if(!R||!R.init)return;if(R.done){if(Math.abs(player.v)>.4&&hyp(player.x-q.x,player.z-q.z)<3.4){R.done=0;R.t=Math.min(R.t,6)}else return}R.t+=dt;const h=dt/4,P=R.P,H=[player,...cars.filter(c=>c.fixed===undefined||c.dyn||c.fixed)].filter(b=>b!==q.rider&&(!b.player||b.active)&&!(b.dy>2.4)&&hyp(b.x-P[0].x,b.z-P[0].z)<b.L/2+2.5);
  for(let k=0;k<4;k++){for(const p of P){const vx=(p.x-p.ox)*.9995,vy=(p.y-p.oy)*.9995,vz=(p.z-p.oz)*.9995;p.ox=p.x;p.oy=p.y;p.oz=p.z;p.x+=vx;p.y+=vy-GRAV*h*h;p.z+=vz}
    for(let it=0;it<9;it++){for(const[a,b,d]of R.C){const A=P[a],B=P[b],x=B.x-A.x,y=B.y-A.y,z=B.z-A.z,l=hyp(x,y,z)||1e-4,f=(l-d)/l*.5;A.x+=x*f;A.y+=y*f;A.z+=z*f;B.x-=x*f;B.y-=y*f;B.z-=z*f}
      // articulaciones: sin plegarse del todo y sin doblar al revés
      const ux=P[4].x-P[0].x,uy=P[4].y-P[0].y,uz=P[4].z-P[0].z,rx=P[9].x-P[6].x,ry=P[9].y-P[6].y,rz=P[9].z-P[6].z;let fx=-(ry*uz-rz*uy),fy=-(rz*ux-rx*uz),fz=-(rx*uy-ry*ux);const fl=hyp(fx,fy,fz)||1;fx/=fl;fy/=fl;fz/=fl;
      for(const[S,sg]of[[R.lg,1],[R.ar,-1]])for(const[a,b,c,L]of S){const A=P[a],B=P[b],K=P[c],x=K.x-A.x,y=K.y-A.y,z=K.z-A.z,l=hyp(x,y,z)||1e-4;if(l<L*.52){const f=(l-L*.52)/l*.5;A.x+=x*f;A.y+=y*f;A.z+=z*f;K.x-=x*f;K.y-=y*f;K.z-=z*f}const o=((B.x-(A.x+K.x)/2)*fx+(B.y-(A.y+K.y)/2)*fy+(B.z-(A.z+K.z)/2)*fz)*sg;if(o<-.01){const m=(-.01-o)*.5*sg;B.x+=fx*m;B.y+=fy*m;B.z+=fz*m;A.x-=fx*m*.5;A.y-=fy*m*.5;A.z-=fz*m*.5;K.x-=fx*m*.5;K.y-=fy*m*.5;K.z-=fz*m*.5}}}
    for(let i=0;i<P.length;i++){const p=P[i],r=RR[i];
      for(const b of H){const[vx,vz,w]=velOf(b),bk=(3-k)*h,cx=b.x-vx*bk,cz=b.z-vz*bk,dx=p.x-cx,dz=p.z-cz,l=dx*b.fx+dz*b.fz,s=-dx*b.fz+dz*b.fx,A=b.L/2+r-Math.abs(l),B=b.W/2+r-Math.abs(s);if(A<=0||B<=0)continue;const top=prof(b,l,s)+r-p.y;if(top<=0)continue;const cvx=(vx-w*dz)*h,cvz=(vz+w*dx)*h;
        if(top<A*1.2&&top<B&&top<.4){p.y+=top;p.ox=p.x-lerp(p.x-p.ox,cvx,.05);p.oz=p.z-lerp(p.z-p.oz,cvz,.05);const vy=p.y-p.oy;if(vy>1.5*h)p.oy=p.y-1.5*h}
        else if(A<B){const sg=Math.sign(l);p.x+=b.fx*sg*A;p.z+=b.fz*sg*A;const q0=(p.x-p.ox-cvx)*b.fx+(p.z-p.oz-cvz)*b.fz,m=q0*sg>0?q0-0*sg:0;p.ox+=b.fx*m*.92;p.oz+=b.fz*m*.92}
        else{const sg=Math.sign(s);p.x-=b.fz*sg*B;p.z+=b.fx*sg*B;const q0=-(p.x-p.ox-cvx)*b.fz+(p.z-p.oz-cvz)*b.fx,m=q0*sg>0?q0:0;p.ox-=b.fz*m*.92;p.oz+=b.fx*m*.92}}
      const g=(R.gy||0)+r*.8;if(p.y<g){p.y=g;if(p.oy<p.y)p.oy=p.y;const x=p.x-p.ox,z=p.z-p.oz,l=hyp(x,z),f=.9*mu*GRAV*h*h*3;if(l>0){const m=Math.min(1,f/l);p.ox+=x*m;p.oz+=z*m}}
      const L=grid.get(gk(p.x,p.z));if(L)for(const o of L)if(!o.off){if(o.r){const x=p.x-o.x,z=p.z-o.z,d=hyp(x,z),m=o.r+r;if(d<m&&d>0){p.x+=x/d*(m-d);p.z+=z/d*(m-d)}}else if(p.y<(o.pk?1.3:9)){const x=p.x-o.x,z=p.z-o.z,l=x*o.ux+z*o.uz,s=-x*o.uz+z*o.ux,a=o.hl+r-Math.abs(l),b=o.hw+r-Math.abs(s);if(a>0&&b>0){if(a<b){const g=Math.sign(l)*a;p.x+=o.ux*g;p.z+=o.uz*g}else{const g=Math.sign(s)*b;p.x-=o.uz*g;p.z+=o.ux*g}}}}
      if(p.y-p.oy>3*h)p.oy=p.y-3*h;const vx=p.x-p.ox,vy=p.y-p.oy,vz=p.z-p.oz,l=hyp(vx,vy,vz),mx=24*h;if(l>mx){const f=mx/l;p.ox=p.x-vx*f;p.oy=p.y-vy*f;p.oz=p.z-vz*f}}}
  R.gy=onWalk(P[0].x,P[0].z)?.14:0;q.x=P[0].x;q.z=P[0].z;let e=0;for(const p of P)e+=hyp(p.x-p.ox,p.y-p.oy,p.z-p.oz);if(R.t>1.5&&e/P.length/h<.12&&P[0].y<.5||R.t>9)R.done=1;const b=bodies.find(b=>b.q===q);if(b){b.x=q.x;b.z=q.z}}
// ---- un paso del mundo accidentado ----
function stepPhys(dt){const p=player;for(const c of cars){if(c.dyn){const end=stepDyn(c,dt,c.parked?6:4.5);hitStatics(c);const sp=hyp(c.dyn.vx,c.dyn.vz);if(sp>.4){for(const o of [...cars]){if(o===c||hyp(o.x-c.x,o.z-c.z)>(o.L+c.L)/2+1||otroNivel(o,c))continue;const C=solape(c,o);if(C)golpe(c,o,C,'')}hitPeds(c)}if(end){if(c.dyn.vol){c.ro=c.dyn.r;c.al=c.dyn.alto}c.dyn=null;c.v=0}}
    if(c.down)c.fall=Math.min(1,(c.fall||0)+dt*2.6);
    if(c.p===XP&&!c.dyn){c.wt=(c.wt||0)+dt;const d=p.active?hyp(c.x-p.x,c.z-p.z):99;
      // golpe leve: el conductor espera y sigue
      if(c.p0&&!c.down&&!c.vol&&c.dmg<3.2&&c.wt>9&&d>7&&c.p0.kind==='lane'&&c.p0.e){const o=proj(c.p0,c.x,c.z);if(o.d<1.3&&o.dx*c.fx+o.dz*c.fz>.94&&o.s>2&&o.s<c.p0.len-3){Object.assign(c,{p:c.p0,s:Math.min(c.p0.len-.5,o.s+c.wb/2),lat:o.lat,fixed:undefined,hz:false,prev:null,go:false,stopOK:null,waitT:0});c.nx=pick(c.p,c);c.wt=0}}
      else if(c.wt>45&&d>130&&!c.parked)c.gone=1}}
  for(const c of cars)if(c.gone&&c.net){c.gone=0;c.wt=0;c.hundT=0}if(cars.some(c=>c.gone)){for(const c of cars)if(c.gone){emit('gone',{c});for(let i=0;i<40;i++){const q=paths[Math.floor(Math.random()*paths.length)];if(q.kind!=='lane'||q.len<50||q.k&&c.kind==='bike'||q.e.n<2&&c.L>7)continue;const s=14+Math.random()*(q.len-30);at(q,s,o1);if(hyp(o1.x-p.x,o1.z-p.z)<200||cars.some(b=>hyp(b.x-o1.x,b.z-o1.z)<(b.L+c.L)/2+10))continue;const n=mkCar(c.kind,q,s);n.id=c.id;cars[cars.indexOf(c)]=n;break}}cars=cars.filter(c=>!c.gone)}
  for(const q of peds)if(q.rag)stepRag(q,dt)}
function clearPhys(){rearma();bodies.length=0;lastHit=new Map();for(const o of woken){o.off=false;emit('sleep',{o})}woken.length=0}
