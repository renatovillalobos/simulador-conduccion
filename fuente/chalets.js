// ===== Getafe y Rivas: chalés con su forma del catastro, tejado, garaje, jardín y valla =====
let CHA=null,CHE=null;
function preChalets(D){CHA=new Map();if(!D)return;if(D.j&&GEOD.campo)for(const q of D.j)GEOD.campo.push(q);CHE=D.e.map(s=>{const[,m,c,o]=s.split(',');return{k:m==='k',c,t:o[0],v:o[1],g:o[2],x:o.slice(3)}});for(const q of D.c){const k=tk(q[0],q[1]);(CHA.get(k)||CHA.set(k,[]).get(k)).push(q)}}
const GDC=[[[.55,.62,.38]],[[1.15,.72,.52]],[[1.25,1.05,.85]],[[.60,.66,.42]]];
const CHP={b:[.80,.80,.78],v:[.10,.24,.15],n:[.26,.14,.08],g:[.42,.44,.46],r:[.42,.08,.06],o:[.52,.33,.17]};
function*gChales(X){const L=CHA&&CHA.get(TL.k);if(!L)return;const{WL,BK,SB,TRM,RF,IR,W,WU,SH,SU,slab,rail}=X,HE=new Batch(),RL=new Batch(),GD=new Batch(),V2=T3.Vector2;let n=0;
  const abr=(P,x0,z0)=>{const o=[];for(let i=0;i<P.length;i+=2)o.push([x0+P[i]/20,z0+P[i+1]/20]);return o},ar=P=>{let a=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];a+=p[0]*q[1]-q[0]*p[1]}return a};
  const tapa=(B,P,y,c,s=.42,nn=[0,1,0])=>{const v=P.map(p=>new V2(p[0],p[1]));let T;try{T=T3.ShapeUtils.triangulateShape(v,[])}catch(e){return}for(const t of T){const[a,b,d]=t.map(i=>[P[i][0],y(P[i][0],P[i][1]),P[i][1]]);B.quad(a,b,d,d,nn,c,s?t.concat(t[2]).flatMap(i=>s.length?s(P[i]):[P[i][0]*s,P[i][1]*s]):[0,0,0,0,0,0,0,0])}};
  const corta=(P,f)=>{const o=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],u=f(a),v=f(b);if(u>=0)o.push(a);if(u*v<0){const t=u/(u-v);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return o};
  for(const q of L){if(++n%2===0)yield;const[x0,z0,e,lv,ac,af,M_,T_,al,va,me,tc]=q,S=CHE[e],r=rng(HL(x0,z0,99991)+3),M=abr(M_,x0,z0),TJ=abr(T_,x0,z0);if(M.length<3||TJ.length<3)continue;
    if([M,...al.map(a=>abr(a[1],x0,z0))].some(P=>P.some(p=>pisaCarril(p[0],p[1],0,.1))))continue;
    anc(x0,z0);const g=Math.PI/180,cx=Math.cos(ac*g),cz=Math.sin(ac*g),fx=Math.cos(af*g),fz=Math.sin(af*g),vv=p=>-(p[0]-x0)*cz+(p[1]-z0)*cx;let v0=1e9,v1=-1e9;for(const p of M){const v=vv(p);v0=Math.min(v0,v);v1=Math.max(v1,v)}
    const vc=(v0+v1)/2,ha=Math.max(.5,(v1-v0)/2),H=lv===1?3.05:lv===2?5.75:6.15,ri=Math.min(3.1,ha*(lv===3?.62:.46)),plano=S.t==='p',hy=p=>plano?H+.55:H+ri*(1-Math.abs(vv(p)-vc)/ha);
    const B=S.k?BK:WL,uk=S.k?.88:.42,ton=.94+r()*.1,col=(S.k?ladX('#'+S.c):hex('#'+S.c).map(v=>v*1.42)).map(v=>v*ton),tr=S.k?[.84,.80,.72]:[.90,.88,.82],tl=tc?linH(tc).map((v,i)=>v*[.60,.55,.50][i]):null,te=tl?[tl[0]/.175,tl[1]/.051,tl[2]/.023]:S.t==='m'?[.62,.50,.44]:S.t==='g'?[.45,.47,.50]:[1,.92,.86],tb=tl?tl.map(v=>v*1.5):te,pu=CHP[S.g]||CHP.b;
    const muro=(P,h,vent,u0=r()*5)=>{const s=ar(P)>0?1:-1;let ac=u0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],l=hyp(b[0]-a[0],b[1]-a[1]);if(l<.06)continue;const nx=(b[1]-a[1])/l*s,nz=-(b[0]-a[0])/l*s,va=vv(a)-vc,vb=vv(b)-vc,pt=[a];if(h===hy&&!plano&&va*vb<-.01){const t=va/(va-vb);pt.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}pt.push(b);
        for(let k=0;k<pt.length-1;k++){const p=pt[k],w=pt[k+1],m=hyp(w[0]-p[0],w[1]-p[1]),hp=h(p),hw=h(w);B.quad([p[0],0,p[1]],[w[0],0,w[1]],[w[0],hw,w[1]],[p[0],hp,p[1]],[nx,0,nz],col,[ac,0,ac+m*uk,0,ac+m*uk,hw*uk,ac,hp*uk]);ac+=m*uk}
        if(vent)vent(a,b,l,nx,nz)}};
    let puerta=0,ala=al.length;const pisos=lv===1?1:2,alas=al.map(([h,P])=>[h,abr(P,x0,z0)]);
    const tapado=(x,z)=>enEdif(x,z)||alas.some(([h,P])=>dentroP(P,x,z));
    muro(M,hy,(a,b,l,nx,nz)=>{if(l<1.5)return;const ro=Math.atan2(nx,nz),fr=nx*fx+nz*fz,dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l,mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;if(casaV(L,q,mx+nx*.45,mz+nz*.45))return;const m=Math.max(1,Math.floor(l/(Math.abs(fr)>.7?2.7:4.2)));if(Math.abs(fr)<.7&&l<4)return;
      for(let i=0;i<m;i++){const s=l*(i+.5)/m,x=a[0]+dx*s,z=a[1]+dz*s,P=o=>[x+nx*o,z+nz*o],baja=alas.some(([h,A])=>dentroP(A,x+nx*.5,z+nz*.5));for(let k=0;k<pisos;k++){if(k===0&&baja)continue;const y=.1+k*2.85,w=P(.012),on=night&&r()<.34?1:0;
          if(k===0&&fr>.7&&!puerta){puerta=1;TRM.add(box(1.25,2.3,.1),TR(w[0],1.15,w[1],ro),tr);const p=P(.05);IR.add(box(.98,2.12,.08),TR(p[0],1.1,p[1],ro),S.g==='b'?[.30,.17,.09]:pu.map(v=>v*.9));const c=P(.55);RF.add(box(2.0,.12,1.15),TR(c[0],2.62,c[1],ro),te);continue}
          W.push(TR(w[0],y+1.55,w[1],ro,Math.min(1.9,l*.8),2.75,1));WU.push(cellUV(WC[r()<.6?'s4':'s2'],8,2,on));
          if(k===1&&fr>.7&&S.x.includes('B')&&i===(m>>1)){slab.push(TR(a[0]+dx*s,y,a[1]+dz*s,ro,1.2,1,1));rail.push(TR(a[0]+dx*s,y,a[1]+dz*s,ro,1.2,1,1))}}}});
    if(plano){tapa(WL,M,()=>H,[.62,.60,.56])}
    else{const uv=p=>[((p[0]-x0)*cx+(p[1]-z0)*cz)*.55,(vv(p)-vc)*.55];for(const s of[1,-1]){const P=corta(TJ,p=>(vv(p)-vc)*s);if(P.length>2){const k=ri/ha,m=hyp(1,k);const v=P.map(p=>new V2(p[0],p[1]));let T=[];try{T=T3.ShapeUtils.triangulateShape(v,[])}catch(_){}for(const t of T){const[a,b,d]=t.map(i=>[P[i][0],hy(P[i])+.10,P[i][1]]);RF.quad(a,b,d,d,[-cz*s*k/m,1/m,cx*s*k/m],te,[...uv(P[t[0]]),...uv(P[t[1]]),...uv(P[t[2]]),...uv(P[t[2]])])}}}
      const s=ar(TJ)>0?1:-1;for(let i=0;i<TJ.length;i++){const a=TJ[i],b=TJ[(i+1)%TJ.length],l=hyp(b[0]-a[0],b[1]-a[1]);if(l<.3)continue;const nx=(b[1]-a[1])/l*s,nz=-(b[0]-a[0])/l*s,va=vv(a)-vc,vb=vv(b)-vc,pt=[a];if(va*vb<-.01){const t=va/(va-vb);pt.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}pt.push(b);for(let k=0;k<pt.length-1;k++){const p=pt[k],w=pt[k+1],y0=hy(p)+.1,y1=hy(w)+.1;TRM.quad([p[0],y0-.2,p[1]],[w[0],y1-.2,w[1]],[w[0],y1,w[1]],[p[0],y0,p[1]],[nx,0,nz],tb.map(v=>v*.62))}
        if(Math.abs(nx*cz-nz*cx)>.8){const o=.36;TRM.quad([a[0],hy(a)-.1,a[1]],[b[0],hy(b)-.1,b[1]],[b[0]-nx*o,hy(b)-.1,b[1]-nz*o],[a[0]-nx*o,hy(a)-.1,a[1]-nz*o],[0,-1,0],tr)}}
      const c=[x0+cx*(r()-.5)*3-cz*(vc+ha*.25),z0+cz*(r()-.5)*3+cx*(vc+ha*.25)];if(dentroP(M,c[0],c[1])){B.add(box(.62,1.7,.5),TR(c[0],H+ri+.15,c[1],-Math.atan2(cz,cx)),col);TRM.add(box(.76,.1,.64),TR(c[0],H+ri+1.03,c[1],-Math.atan2(cz,cx)),tr)}
      if(lv===3&&r()<.75){const s=(-fx*cz+fz*cx)>0?1:-1,k=ri/ha,d=[x0-cz*(vc+s*ha*.5),z0+cx*(vc+s*ha*.5)];if(Math.abs(-fx*cz+fz*cx)>.7&&dentroP(M,d[0],d[1])){const y=hy(d)+.17,A=(u,v)=>[d[0]+cx*u-cz*v*s,y-v*k,d[1]+cz*u+cx*v*s];IR.quad(A(-.4,-.5),A(.4,-.5),A(.4,.5),A(-.4,.5),[-cz*s*k,1,cx*s*k],[.10,.13,.16])}}}
    let gar=0;for(const[h,P]of alas){if(P.length<3)continue;let fm=-1e9;for(const p of P)fm=Math.max(fm,p[0]*fx+p[1]*fz);const h0=h===1?2.6:5.3,hw=p=>h0+Math.min(1.1,(fm-p[0]*fx-p[1]*fz)*.24),te2=P.map(p=>[p[0],p[1]]);
      muro(P,hw,(a,b,l,nx,nz)=>{const fr=nx*fx+nz*fz;if(fr<.8||l<1.9)return;const ro=Math.atan2(nx,nz),mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;if(l>=2.25&&h===1){gar=1;const w=Math.min(2.6,l-.3);TRM.add(box(w+.2,2.32,.06),TR(mx+nx*.02,1.16,mz+nz*.02,ro),tr);for(let k=0;k<6;k++)IR.add(box(w,.335,.05),TR(mx+nx*(.05+(k%2)*.012),.2+k*.35,mz+nz*(.05+(k%2)*.012),ro),pu.map(v=>v*(k%2?1:.9)))}
        else{W.push(TR(mx+nx*.012,(h===1?0:2.95)+1.55,mz+nz*.012,ro,Math.min(1.7,l*.8),2.6,1));WU.push(cellUV(WC.s4,8,2,0))}});
      const c=.24,m=hyp(1,c);const v=P.map(p=>new V2(p[0],p[1]));let T=[];try{T=T3.ShapeUtils.triangulateShape(v,[])}catch(_){}for(const t of T){const Q=t.map(i=>P[i]),[a,b,d]=Q.map(p=>[p[0]+fx*.0,hw(p)+.09,p[1]]),u=p=>[(-(p[0]-x0)*fz+(p[1]-z0)*fx)*.55,((p[0]-x0)*fx+(p[1]-z0)*fz)*.55];RF.quad(a,b,d,d,[fx*c/m,1/m,fz*c/m],te,[...u(Q[0]),...u(Q[1]),...u(Q[2]),...u(Q[2])])}}
    // jardín: valla a la calle, puerta y medianeras
    const mc=S.k?col:col.map(v=>v*.97);let pg=0;
    for(const w of va){const t=w[0];if(t===4){const p=i=>[x0+w[i]/20,KH+.014,z0+w[i+1]/20],Q=[p(1),p(3),p(5),p(7)];if(Q.some(p=>onRoad(p[0],p[2])))continue;const c=GDC[(e*7+(r()*2|0))%GDC.length];GD.quad(...Q,[0,1,0],c[0],Q.flatMap(p=>[p[0]*.4,p[2]*.4]));continue}const a=[x0+w[1]/20,z0+w[2]/20],b=[x0+w[3]/20,z0+w[4]/20],l=hyp(b[0]-a[0],b[1]-a[1]);if(l<.5)continue;const dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l,ry=-Math.atan2(dz,dx),mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;{let mal=0;for(let u=0,m=Math.ceil(l/1.8);u<=m&&!mal;u++){const X=a[0]+(b[0]-a[0])*u/m,Z=a[1]+(b[1]-a[1])*u/m;if(onRoad(X,Z)||pisaCarril(X,Z,0,.4))mal=1}if(mal)continue}
      const tramo=(s0,s1,h,esp,B_,c,u)=>{if(s1-s0<.05)return;const m=(s0+s1)/2;const L_=s1-s0,o=esp/2;for(const s of[1,-1]){const p=[a[0]+dx*s0-dz*o*s,a[1]+dz*s0+dx*o*s],q=[a[0]+dx*s1-dz*o*s,a[1]+dz*s1+dx*o*s];B_.quad([p[0],0,p[1]],[q[0],0,q[1]],[q[0],h,q[1]],[p[0],h,p[1]],[-dz*s,0,dx*s],c,[s0*u,0,s1*u,0,s1*u,h*u,s0*u,h*u])}for(const[s,k]of[[s0,-1],[s1,1]]){const p=[a[0]+dx*s-dz*o,a[1]+dz*s+dx*o],q=[a[0]+dx*s+dz*o,a[1]+dz*s-dx*o];B_.quad([p[0],0,p[1]],[q[0],0,q[1]],[q[0],h,q[1]],[p[0],h,p[1]],[dx*k,0,dz*k],c,[0,0,esp*u,0,esp*u,h*u,0,h*u])}
          const p=[a[0]+dx*s0-dz*o,a[1]+dz*s0+dx*o],q=[a[0]+dx*s1-dz*o,a[1]+dz*s1+dx*o],q2=[a[0]+dx*s1+dz*o,a[1]+dz*s1-dx*o],p2=[a[0]+dx*s0+dz*o,a[1]+dz*s0-dx*o];B_.quad([p[0],h,p[1]],[q[0],h,q[1]],[q2[0],h,q2[1]],[p2[0],h,p2[1]],[0,1,0],c,[s0*u,0,s1*u,0,s1*u,esp*u,s0*u,esp*u])},
        seto=(s0,s1,y0,h,esp)=>{const N_=Math.max(1,Math.round((s1-s0)/.9));for(let i=0;i<N_;i++){const u=s0+(s1-s0)*(i+.5)/N_,k=.85+r()*.3,hh=h*(.92+r()*.14);HE.add(box((s1-s0)/N_+.06,hh,esp*(.85+r()*.3)),TR(a[0]+dx*u,y0+hh/2,a[1]+dz*u,ry+(r()-.5)*.08),[.62*k,.80*k,.45*k])}},
        reja=(s0,s1,y0,y1)=>{const p=[a[0]+dx*s0,a[1]+dz*s0],q=[a[0]+dx*s1,a[1]+dz*s1];RL.quad([p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]],[-dz,0,dx],[1,1,1],[0,0,(s1-s0)*.55,0,(s1-s0)*.55,1,0,1])};
      if(t===2){if(l>1.2)tramo(0,l,1.35,.12,B,mc,uk);if(S.v==='s'&&l>1.6)seto(.1,l-.1,1.1,.75,.4);continue}
      addStatic({x:mx,z:mz,ux:dx,uz:dz,hl:l/2,hw:.12});
      if(t===5){const h=S.v==='m'||S.v==='q';tramo(0,l,h?1.9:.9,.2,B,mc,uk);if(!h)seto(0,l,.8,1.25+r()*.2,.6);continue}if(t===3){tramo(0,l,1.7,.12,B,mc,uk);continue}if(t===1){if(S.v==='m'||r()<.5)tramo(0,l,1.9,.16,B,mc,uk);else{tramo(0,l,.8,.18,B,mc,uk);seto(0,l,.7,1.15,.55)}continue}
      const con=!pg&&l>1.9,i=r()<.5?0:l-1.1,s0=con&&i===0?1.35:0,s1=con&&i>0?l-1.35:l;
      if(con){pg=1;const g0=i===0?.15:l-1.2;for(const s of[g0-.1,g0+1.15])tramo(Math.max(0,s-.13),Math.min(l,s+.13),2.05,.28,B,mc,uk);const u=g0+.52;IR.add(box(.98,1.75,.05),TR(a[0]+dx*u,1.0,a[1]+dz*u,ry),pu.map(v=>v*.85))}
      if(S.v==='m'){tramo(s0,s1,1.85,.18,B,mc,uk);tramo(s0,s1,1.9,.24,TRM,tr,.4)}
      else if(S.v==='q'){tramo(s0,s1,1.5,.26,SB,[1.05,.82,.58],.417);tramo(s0,s1,1.55,.32,TRM,te,.4)}
      else if(S.v==='p'){tramo(s0,s1,.75,.2,B,mc,uk);tramo(s0,s1,1.75,.05,IR,pu===CHP.n?[.16,.09,.06]:[.10,.11,.12],0)}
      else if(S.v==='s'){tramo(s0,s1,.55,.2,B,mc,uk);seto(s0,s1,.45,1.35,.6)}
      else{tramo(s0,s1,.8,.2,B,mc,uk);reja(s0,s1,.8,1.75);if(r()<.55){const o=a.slice();a[0]-=fx*.35;a[1]-=fz*.35;seto(s0+.1,s1-.1,.3,1.25,.4);a[0]=o[0];a[1]=o[1]}}}
    ANC=null}
  ANC=null;yield;const mg=cm('jardM',()=>new T3.MeshStandardMaterial({vertexColors:true,roughness:1,map:ph('cesped_c',1,1)}));GD.suelo=1;const mh=cm('setoM',()=>new T3.MeshStandardMaterial({vertexColors:true,roughness:1,map:ph('cesped_c',1,1)}));
  scene.add(...yield*GD.mesh2(mg,false,true,300),...yield*HE.mesh2(mh,true,true,260),...yield*RL.mesh2(cm('rejaM',()=>gemelo(mats.rail)),false,true,140))}
const dentroP=(P,x,z)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
// ¿hay otra casa pegada a esta pared?
function casaV(L,q,x,z){for(const o of L){if(o===q||Math.abs(o[0]-x)>32||Math.abs(o[1]-z)>32)continue;const P=o.R||(o.R=[o[6],...o[8].filter(a=>a[0]===2).map(a=>a[1])].map(M=>{const w=[];for(let i=0;i<M.length;i+=2)w.push([o[0]+M[i]/20,o[1]+M[i+1]/20]);return w}));if(P.some(M=>dentroP(M,x,z)))return true}return false}
// ----- acera de baldosa a lo largo de todos los bordillos de calle (las autovías no llevan) -----
let FWC=null;const fwk=(x,z)=>Math.floor(x/9)*20011+Math.floor(z/9);
function iniFWC(){FWC=new Set();for(const e of edges){if(!e.fw)continue;for(const p of e.paths||[]){}const S=e.pts||e.S;if(!S)continue;for(let i=0;i<S.length-1;i++){const a=S[i],b=S[i+1],l=hyp(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l,m=Math.ceil(l/7);for(let j=0;j<=m;j++)for(let o=-e.hw-3;o<=e.hw+3;o+=3.5)FWC.add(fwk(a[0]+(b[0]-a[0])*j/m+nx*o,a[1]+(b[1]-a[1])*j/m+nz*o))}}}
const ANW=[.7,1.5,2.4,3.4,4.6,6,7.5];
function*aceras(B){if(!FWC)iniFWC();const y=KH-.004;let c=0;
  for(const[P0,sg,i0,i1]of TL.ker){const P=DPS(P0,i0,i1),n=P.length;const nr=(p,q)=>{const l=hyp(q[0]-p[0],q[1]-p[1])||1;return[-(q[1]-p[1])/l*sg,(q[0]-p[0])/l*sg]};
    const anch=(x,z,nx,nz)=>{let w=0;for(const o of ANW){if(onRoad(x+nx*(o+.35),z+nz*(o+.35)))break;w=o}return w};
    for(let i_=i0;i_<i1;i_++){if(++c%40===0)yield;const i=mod(i_,n),a=P[i],b=P[(i+1)%n],d=hyp(b[0]-a[0],b[1]-a[1]);if(!a||!b||d<.02)continue;if(FWC.has(fwk((a[0]+b[0])/2,(a[1]+b[1])/2)))continue;
      const n0=nr(a,b),na=nr(P[mod(i-1,n)],a),nb=nr(b,P[(i+2)%n]),mt=(p,q)=>{const x=p[0]+q[0],z=p[1]+q[1],l=hyp(x,z);if(l<.3)return[p[0],p[1],1];return[x/l,z/l,Math.min(1.35,2/l)]},A=mt(n0,na),C=mt(n0,nb),k=Math.max(1,Math.ceil(d/9));let pr=null;
      for(let j=0;j<=k;j++){const t=j/k,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,v=j===0?A:j===k?C:[n0[0],n0[1],1],w=anch(x,z,v[0],v[1])*(v[2]),q=[x+v[0]*.2,z+v[1]*.2,x+v[0]*w,z+v[1]*w,w];
        if(pr&&(pr[4]>.5||w>.5)){B.quad([pr[0],y,pr[1]],[q[0],y,q[1]],[q[2],y,q[3]],[pr[2],y,pr[3]],[0,1,0],[1,1,1],[pr[0]*.625,-pr[1]*.625,q[0]*.625,-q[1]*.625,q[2]*.625,-q[3]*.625,pr[2]*.625,-pr[3]*.625]);B.quad([pr[2],0,pr[3]],[q[2],0,q[3]],[q[2],y,q[3]],[pr[2],y,pr[3]],[n0[0],0,n0[1]],[.7,.7,.7])}pr=q}}}}
