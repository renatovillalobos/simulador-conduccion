// ===== Este: viaducto de la M-30, puentes de la A-3 y medianas =====
function buildEste(){buildHitos();if(!GEOD.tab)return;const AS=new Batch(),HO=new Batch(),IR=new Batch(),hor=[.70,.69,.65],osc=[.40,.39,.37],gal=[.60,.62,.63];
  const Y=(x,z,H)=>H-altT(x,z); // lo que falta desde el terreno hasta la cota H
  const otro=(t,x,z,H)=>{const L=TBG.get(Math.floor(x/12)*8192+Math.floor(z/12));if(L)for(const g of L){if(g.t===t)continue;const u=(x-g.a[0])*g.x+(z-g.a[1])*g.z,w=Math.abs(-(x-g.a[0])*g.z+(z-g.a[1])*g.x);if(u>-.8&&u<g.l+.8&&w<g.hw&&Math.abs(g.a[2]-H)<1.5)return true}return false};
  // ¿pasa algún carril (del puente, dk=1, o del suelo, dk=0) por donde iría el muro?
  const pasa=(x,z,dk,m)=>{for(const p of cercaP(x,z)){if(x<p.bb[0]-m||x>p.bb[1]+m||z<p.bb[2]-m||z>p.bb[3]+m)continue;const f=p.f;for(let i=0;i<f.length;i+=2)if((p.dk?p.dk[i>>1]:0)===dk&&Math.abs(f[i]-x)<m&&Math.abs(f[i+1]-z)<m)return true}return false};
  for(const t of TABS){if(t.via===2)continue;const P=t.P,n=P.length,W=t.hw,azul=/Toledo|Capuchinos/.test(t.e.name)&&P[0][1]>2300,gal=azul?[.13,.24,.55]:[.60,.62,.63],N=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],l=hyp(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]});
    const V=(i,o,h)=>{const x=P[i][0]-N[i][1]*o,z=P[i][1]+N[i][0]*o;return[x,Y(x,z,P[i][2]+h),z]},cl=i=>P[i][2]-altT(P[i][0],P[i][1]),uv=(...q)=>q.flatMap(v=>[v[0]/3.2,v[2]/3.2]);let ac=0,bajo=null;
    for(let i=0;i<n-1;i++){const l=hyp(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]),c=Math.min(cl(i),cl(i+1)),up=c>3.3,m=[(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2,(P[i][2]+P[i+1][2])/2],[dx,dz]=N[i];
      {const a=V(i,-W,.004),b=V(i+1,-W,.004),e=V(i+1,W,.004),f=V(i,W,.004);AS.quad(a,b,e,f,[0,1,0],[1,1,1],uv(a,b,e,f))}
      if(up){HO.quad(V(i,-W,-1.45),V(i+1,-W,-1.45),V(i+1,W,-1.45),V(i,W,-1.45),[0,-1,0],osc,[ac/4,0,(ac+l)/4,0,(ac+l)/4,W/2,ac/4,W/2]);if(bajo===0||bajo===null&&i>0)HO.quad(V(i,-W,-9),V(i,W,-9),V(i,W,0),V(i,-W,0),[dx,0,dz],hor,[0,0,W/2,0,W/2,2,0,2]);
        for(const o of[-W*.42,W*.42]){for(const s of[-1,1])HO.quad(V(i,o+s*1.1,-1.45),V(i+1,o+s*1.1,-1.45),V(i+1,o+s*1.1,-2.0),V(i,o+s*1.1,-2.0),[-dz*s,0,dx*s],osc);HO.quad(V(i,o-1.1,-2.0),V(i+1,o-1.1,-2.0),V(i+1,o+1.1,-2.0),V(i,o+1.1,-2.0),[0,-1,0],osc)}}
      else if(bajo===1)HO.quad(V(i,-W,-9),V(i,W,-9),V(i,W,0),V(i,-W,0),[-dx,0,-dz],hor,[0,0,W/2,0,W/2,2,0,2]);
      for(const s of[-1,1]){const px=m[0]-dz*s*(W+.45),pz=m[1]+dx*s*(W+.45),ju=t.via===1&&s<0||otro(t,px,pz,m[2])||t.via!==1&&pasa(m[0]-dz*s*W,m[1]+dx*s*W,1,i<2||i>n-4?3.4:2.2);const h0=up?-1.45:-Math.max(cl(i),cl(i+1))-1.2;
        if(!ju){HO.quad(V(i,s*(W+.12),h0),V(i+1,s*(W+.12),h0),V(i+1,s*(W+.12),.86),V(i,s*(W+.12),.86),[-dz*s,0,dx*s],hor,[ac/5,0,(ac+l)/5,0,(ac+l)/5,(.86-h0)/5,ac/5,(.86-h0)/5]);
          HO.quad(V(i,s*(W-.22),0),V(i+1,s*(W-.22),0),V(i+1,s*(W-.06),.86),V(i,s*(W-.06),.86),[dz*s,.15,-dx*s],hor,[ac/5,0,(ac+l)/5,0,(ac+l)/5,.2,ac/5,.2]);HO.quad(V(i,s*(W-.06),.86),V(i+1,s*(W-.06),.86),V(i+1,s*(W+.12),.86),V(i,s*(W+.12),.86),[0,1,0],hor);
          for(const y of[1.12,1.36])for(const q of[-.03,.03])IR.quad(V(i,s*W+q,y),V(i+1,s*W+q,y),V(i+1,s*W+q,y+.07),V(i,s*W+q,y+.07),[-dz*Math.sign(q),0,dx*Math.sign(q)],gal);const v=V(i,s*W,.86);IR.add(box(.07,.6,.1),TR(v[0],v[1]+.3,v[2]),gal);
          const a=V(i,s*(W+.02),0),b=V(i+1,s*(W+.02),0),L=hyp(b[0]-a[0],b[2]-a[2]);addStatic({x:(a[0]+b[0])/2,z:(a[2]+b[2])/2,ux:(b[0]-a[0])/L,uz:(b[2]-a[2])/L,hl:L/2+.05,hw:.2,dk:1})}
        if(!up&&c>.7&&!pasa(m[0]-dz*s*W,m[1]+dx*s*W,0,2.1)){const a=V(i,s*W,0),b=V(i+1,s*W,0),L=hyp(b[0]-a[0],b[2]-a[2]);addStatic({x:(a[0]+b[0])/2,z:(a[2]+b[2])/2,ux:(b[0]-a[0])/L,uz:(b[2]-a[2])/L,hl:L/2,hw:.35})}}
      ac+=l;bajo=up?1:0}
    if(t.via===1){viaducto(t,N,HO,hor,V);continue}
    // pilas
    let k=0;for(let i=2;i<n-2;i++){if(cl(i)<3.5||(k=k||0,i%6!==2))continue;for(const o of W>6?[-W*.45,W*.45]:[0]){const v=V(i,o,0),R=.62;if(onRoad(v[0],v[2])||onRoad(v[0]+1.3,v[2])||onRoad(v[0]-1.3,v[2])||onRoad(v[0],v[2]+1.3)||onRoad(v[0],v[2]-1.3))continue;const h=v[1]-1.5;HO.add(cyl(R,R,h+.6,18),TR(v[0],h/2-.3,v[2]),hor);addStatic({x:v[0],z:v[2],r:R+.05})}if(W>6){const a=V(i,-W*.8,-1.98),b=V(i,W*.8,-1.98);const on=o=>{const v=V(i,o,0);return onRoad(v[0],v[2])};if(!on(-W*.45)||!on(W*.45))HO.add(box(W*1.6,.9,1.3),TR((a[0]+b[0])/2,(a[1]+b[1])/2-.45,(a[2]+b[2])/2,-Math.atan2(N[i][0],-N[i][1])),hor)}}}
  // medianas de hormigón (New Jersey)
  for(const L of GEOD.med||[]){let ac=0;for(let i=0;i<L.length-1;i++){const a0=L[i],b0=L[i+1],T=hyp(b0[0]-a0[0],b0[1]-a0[1]),q=Math.max(1,Math.ceil(T/9));for(let k=0;k<q;k++){const a=[lerp(a0[0],b0[0],k/q),lerp(a0[1],b0[1],k/q)],b=[lerp(a0[0],b0[0],(k+1)/q),lerp(a0[1],b0[1],(k+1)/q)],l=T/q,dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l,V=(p,o,y)=>[p[0]-dz*o,y,p[1]+dx*o];
    for(const s of[-1,1])for(const[o0,y0,o1,y1]of[[.31,-.1,.31,.08],[.31,.08,.14,.34],[.14,.34,.08,.84]])HO.quad(V(a,s*o0,y0),V(b,s*o0,y0),V(b,s*o1,y1),V(a,s*o1,y1),[-dz*s,.25,dx*s],hor,[ac/3,y0/3,(ac+l)/3,y0/3,(ac+l)/3,y1/3,ac/3,y1/3]);HO.quad(V(a,-.08,.84),V(b,-.08,.84),V(b,.08,.84),V(a,.08,.84),[0,1,0],hor);
    if(!k){for(const[p,s]of[[a,-1],[b,1]])HO.quad(V(p,-.31,-.1),V(p,.31,-.1),V(p,.08,.84),V(p,-.08,.84),[dx*s,0,dz*s],hor)}
    addStatic({x:(a[0]+b[0])/2,z:(a[1]+b[1])/2,ux:dx,uz:dz,hl:l/2,hw:.28});ac+=l}}}
  {const M=AS.meshes(mats.asph,false,true,0,300);scene.add(...M)}
  scene.add(...HO.meshes(mats.wall,true,true),...IR.meshes(mats.metal,false,true,240))}

// ----- Viaducto de Segovia: tres arcos de hormigón con pilares sobre la bóveda, acera y mampara de vidrio -----
function viaducto(t,N,HO,cc,V){const P=t.P,W=t.hw,sg=P[P.length-1][1]>P[0][1]?1:-1,col=[.74,.72,.67],E=[-10,30,71,109],n=P.length;
  const en=z=>{let i=0;while(i<n-2&&(sg>0?P[i+1][1]<z:P[i+1][1]>z))i++;const a=P[i],b=P[i+1],u=clamp((z-a[1])/(b[1]-a[1]),0,1);return[lerp(a[0],b[0],u),z,lerp(a[2],b[2],u),N[i]]};
  const pt=(z,o,y)=>{const q=en(z),x=q[0]-q[3][1]*o,zz=z+q[3][0]*o;return[x,y-altT(x,zz),zz]};
  for(let k=0;k<3;k++){const z0=E[k]+1.6,z1=E[k+1]-1.6,L=z1-z0,H=en((z0+z1)/2)[2],b0=altT(en(z0)[0],z0),b1=altT(en(z1)[0],z1),Y=u=>{const c=H-3.1,s=lerp(b0,b1,u)+2.2,q=2*u-1;return Math.min(c,c-(c-Math.min(s,c-.6))*q*q)},M=18;
    for(const o of[-W*.62,W*.62]){const w=1.15;for(let i=0;i<M;i++){const a=i/M,b=(i+1)/M,za=z0+L*a,zb=z0+L*b,ya=Y(a),yb=Y(b),g=u=>1.0+.7*Math.abs(2*u-1),A=(z,oo,y)=>pt(z,o+oo,y);
        HO.quad(A(za,-w,ya),A(zb,-w,yb),A(zb,w,yb),A(za,w,ya),[0,-1,0],[.52,.50,.46]);HO.quad(A(za,-w,ya+g(a)),A(zb,-w,yb+g(b)),A(zb,w,yb+g(b)),A(za,w,ya+g(a)),[0,1,0],col);
        for(const s of[-1,1]){const d=en(za)[3];HO.quad(A(za,s*w,ya),A(zb,s*w,yb),A(zb,s*w,yb+g(b)),A(za,s*w,ya+g(a)),[-d[1]*s,0,d[0]*s],col,[za/3,ya/3,zb/3,yb/3,zb/3,(yb+1)/3,za/3,(ya+1)/3])}
        if(i%3===0){const y0=ya+.9,y1=en(za)[2]-1.4;if(y1-y0>.5)for(const s of[-1,1]){const m=A(za,s*(w-.3),0);HO.add(box(.55,y1-y0,.7),TR(m[0],(y0+y1)/2-altT(m[0],m[2]),m[2]),col)}}}}}
  for(const z of E){const q=en(z),h=q[2]-1.4-altT(q[0],z);if(h<2)continue;for(const o of[-W*.62,W*.62]){const m=pt(z,o,0),b=altT(m[0],m[2]),hh=q[2]-1.4-b;HO.add(box(3.0,hh+.8,3.6),TR(m[0],hh/2-.4,m[2]),col);HO.add(box(3.5,1.8,4.3),TR(m[0],.5,m[2]),[.62,.60,.55]);addStatic({x:m[0],z:m[2],r:1.9})}}
  // acera elevada y mampara en el borde exterior
  const GL=new Batch(),fx=N[0];for(let i=0;i<n-1;i++){for(const s of[-1,1]){if(s<0)continue;
      const a0=s*(W-2.1),a1=s*(W-.1);HO.quad(V(i,a0,.15),V(i+1,a0,.15),V(i+1,a1,.15),V(i,a1,.15),[0,1,0],[.66,.65,.62]);HO.quad(V(i,a0,0),V(i+1,a0,0),V(i+1,a0,.15),V(i,a0,.15),[N[i][1]*s,0,-N[i][0]*s],[.72,.70,.66]);
      GL.quad(V(i,s*(W-.14),.9),V(i+1,s*(W-.14),.9),V(i+1,s*(W-.14),2.5),V(i,s*(W-.14),2.5),[-N[i][1]*s,0,N[i][0]*s],[.75,.88,.86]);const m=V(i,s*(W-.14),0);HO.add(box(.07,2.55,.07),TR(m[0],m[1]+1.27,m[2]),[.35,.37,.38])}}
  const mg=new T3.MeshStandardMaterial({vertexColors:true,transparent:true,opacity:.26,roughness:.08,metalness:.2,side:T3.DoubleSide,depthWrite:false});scene.add(...GL.meshes(mg,false))}

// ----- torres y cúpulas del centro que asoman sobre los tejados (plantas de OpenStreetMap, volúmenes aproximados) -----
function buildHitos(){const WL=new Batch(),BK=new Batch(),SL=new Batch(),CL=new Batch(),pi=[.86,.82,.74],la=[.80,.52,.40],pz=[.42,.45,.50],bl=[.93,.91,.86],os=[.12,.12,.13];
  const torre=(x,y,w,h,ry,B,c,o={})=>{const z=-y;anc(x,z);B.add(box(w,h,w),TR(x,h/2,z,ry),c);for(const q of[h*.62,h-.4])WL.add(box(w+.7,.5,w+.7),TR(x,q,z,ry),pi);const s=Math.sin(ry),k=Math.cos(ry);for(let i=0;i<4;i++){const a=ry+i*Math.PI/2,d=w/2+.02;for(const q of o.dos?[-w*.2,w*.2]:[0]){SL.add(box(w*(o.dos?.2:.34),h*.17,.12),TR(x+Math.sin(a)*d+Math.cos(a)*q,h*.8,z+Math.cos(a)*d-Math.sin(a)*q,a),os)}}
    const t=o.ch||7;SL.add(new T3.ConeGeometry(w*.72,t*.45,4),TR(x,h+t*.22,z,ry+Math.PI/4),pz);SL.add(cyl(w*.16,w*.2,t*.3,8),TR(x,h+t*.5,z),pz);SL.add(new T3.ConeGeometry(w*.2,t*.6,8),TR(x,h+t*.85,z),pz);SL.add(cyl(.05,.05,1.8,5),TR(x,h+t*1.2+.6,z),os);ANC=null};
  const cupula=(x,y,r,h0,h1,B,c)=>{const z=-y;anc(x,z);B.add(cyl(r,r,h1-h0,8),TR(x,(h0+h1)/2,z,Math.PI/8),c);WL.add(cyl(r*1.08,r*1.08,.7,8),TR(x,h1,z,Math.PI/8),pi);for(let i=0;i<8;i++){const a=i*Math.PI/4;SL.add(box(r*.26,(h1-h0)*.5,.15),TR(x+Math.sin(a)*r*.925,(h0+h1)/2+.3,z+Math.cos(a)*r*.925,a),os)}
    SL.add(new T3.LatheGeometry(Array.from({length:11},(_,i)=>{const a=i/10*Math.PI/2;return new T3.Vector2(Math.max(.02,Math.cos(a)*r),Math.sin(a)*r*.95)}),16),TR(x,h1+.3,z),pz);WL.add(cyl(r*.17,r*.17,r*.42,8),TR(x,h1+r*1.12,z),pi);SL.add(new T3.ConeGeometry(r*.21,r*.4,8),TR(x,h1+r*1.52,z),pz);SL.add(cyl(.05,.05,1.8,5),TR(x,h1+r*1.7+.7,z),os);ANC=null};
  // Colegiata de San Isidro, San Andrés, San Cayetano, Santa Cruz, Castrense y Casa de la Villa
  torre(-1317,-171,7,29,.36,WL,pi,{ch:6});torre(-1306,-143,7,29,.36,WL,pi,{ch:6});cupula(-1268,-176,8.5,19,27,WL,pi);
  cupula(-1652,-232,8,20,31,BK,la);torre(-1674,-222,4.6,27,.28,BK,la,{ch:6});
  cupula(-1166,-540,7.5,18,25,BK,la);torre(-1190,-541,5,22,.62,BK,la,{ch:4});torre(-1171,-566,5,22,.62,BK,la,{ch:4});
  torre(-1155,-30,8,58,-.38,BK,la,{ch:10,dos:1});cupula(-1727,18,6.5,18,24,WL,pi);
  for(const q of[[-1593,109],[-1585,62],[-1628,54],[-1636,100]])torre(q[0],q[1],5.4,21,.17,BK,la,{ch:9});
  // Casa de Correos: torrecilla del reloj sobre la Puerta del Sol
  {const x=-1010,z=-229,ry=.1;anc(x,z);WL.add(box(8.6,7,6.4),TR(x,21,z+2,ry),bl);WL.add(box(9.4,.6,7.2),TR(x,24.6,z+2,ry),pi);WL.add(box(6,4.2,5),TR(x,26.8,z+2,ry),bl);WL.add(box(6.6,.5,5.6),TR(x,29.1,z+2,ry),pi);for(const s of[-1,1]){const zz=z+2-s*2.56;CL.add(cyl(1.45,1.45,.12,28).rotateX(Math.PI/2),TR(x,26.9,zz,ry),[1,1,.97]);CL.add(box(.13,1.15,.16),TR(x,27.4,zz-s*.03,ry),os);CL.add(box(.85,.13,.16),TR(x+.36,26.9,zz-s*.03,ry),os)}
    for(const a of[-1,1])for(const b of[-1,1])SL.add(cyl(.07,.07,4,6),TR(x+a*1.5,31.2,z+2+b*1.5),os);SL.add(new T3.SphereGeometry(1.7,14,7,0,TAU,0,Math.PI/2),TR(x,33.1,z+2),os);SL.add(new T3.SphereGeometry(.62,12,10),TR(x,34.9,z+2),[.72,.56,.16]);SL.add(cyl(.05,.05,2.2,5),TR(x,36.2,z+2),os);ANC=null}
  scene.add(...WL.meshes(mats.wall,true,true),...BK.meshes(mats.brick,true,true),...SL.meshes(mats.slate,true,true),...CL.meshes(mats.vc,false,true))}
