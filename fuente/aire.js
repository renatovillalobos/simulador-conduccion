// ===== Aire vivo: motas al sol, pelusa, hojas que caen y polvo que levantan los coches =====
const AIRE={m:null,k:0,arb:[],ta:0,esc:null};
function iniAire(){const n=opt.calidad==='alta'?900:350,g=new T3.BufferGeometry(),p=new Float32Array(n*3),q=new Float32Array(n);for(let i=0;i<n;i++){p[i*3]=Math.random()*22;p[i*3+1]=Math.random()*7;p[i*3+2]=Math.random()*22;q[i]=Math.random()}g.setAttribute('position',new T3.BufferAttribute(p,3));g.setAttribute('q',new T3.BufferAttribute(q,1));
  const m=new T3.ShaderMaterial({transparent:true,depthWrite:false,blending:T3.AdditiveBlending,uniforms:{T:{value:0},su:{value:0},alt_:{value:720},S:{value:new V3()},C:{value:new V3()},giT:GI.u.t,giH:GI.u.h,giO:GI.u.o,giS:GI.u.s},
    vertexShader:`attribute float q;uniform float T,su,alt_;uniform vec3 S,C;uniform highp sampler3D giT;uniform highp sampler2D giH;uniform vec4 giO,giS;varying vec4 vC;
void main(){vec3 B=vec3(22.,7.,22.),b=vec3(cameraPosition.x,su+3.3,cameraPosition.z)-B*.5;vec3 w=vec3(.35,-.03,.22)*T+vec3(sin(T*.6+q*40.),sin(T*.43+q*70.)*.7,cos(T*.5+q*55.))*.35;vec3 P=b+mod(position+w-b,B);
vec4 v=viewMatrix*vec4(P,1.);float d=-v.z,pel=step(.93,q),vis=1.;vec2 u=(P.xz-giO.xy)*giO.z;if(giO.w>.5&&max(abs(u.x-.5),abs(u.y-.5))<.48){float g=textureLod(giH,u,0.).g+giS.w;float l=sqrt(max(P.y-g-.8,0.)/.55);vis=smoothstep(.2,.8,textureLod(giT,vec3(u,(min(l,7.)+16.5)/32.),0.).a);}
float f=pow(max(dot(normalize(P-cameraPosition),S),0.),5.);float a=(.10+f*1.5)*vis*(pel>.5?1.5:1.)*smoothstep(1.7,3.2,d)*smoothstep(12.,7.,d)*(.6+.4*sin(T*2.+q*90.));vC=vec4(C*a,1.);gl_Position=a<.004?vec4(2.,2.,2.,1.):projectionMatrix*v;gl_PointSize=clamp((pel>.5?.026:.008)*alt_/max(d,.5),1.5,9.);}`,
    fragmentShader:`varying vec4 vC;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.15,r);gl_FragColor=vec4(vC.rgb*a,1.);
#include <colorspace_fragment>
}`});const I=new T3.Points(g,m);I.frustumCulled=false;I.renderOrder=7;I.visible=false;AIRE.m=I;AIRE.esc=scene;scene.add(I)}
function tickAire(dt){if(AIRE.esc!==scene)iniAire();const I=AIRE.m,U=I.material.uniforms,bajo=typeof SUB!=='undefined'&&SUB.k||player.dk,si=sun.intensity,on=playing&&!rain&&!night&&!bajo&&si>.9;I.visible=on;U.T.value+=paused?0:dt;if(on){const cx=cam.position.x,cz=cam.position.z;U.su.value=alt(cx,cz);U.S.value.copy(sun.userData);U.C.value.set(sun.color.r,sun.color.g,sun.color.b).multiplyScalar(Math.min(.62,si*.17));U.alt_.value=innerHeight*.9}
  if(!playing||paused||bajo)return;const cx=cam.position.x,cz=cam.position.z,R=Math.random;
  // árboles de alrededor, repasados cada segundo
  if((AIRE.ta-=dt)<0){AIRE.ta=1;AIRE.arb=[];for(const t of TZ.L.values()){if(t.bb[0]>cx+45||t.bb[1]<cx-45||t.bb[2]>cz+45||t.bb[3]<cz-45)continue;for(const a of t.tr)if(hyp(a[0]-cx,a[1]-cz)<42)AIRE.arb.push(a)}}
  const A=AIRE.arb;if(A.length&&!rain&&R()<dt*Math.min(3.2,.4+A.length*.16)){const a=A[R()*A.length|0],s=a[2]||1,x=a[0]+(R()-.5)*4*s,z=a[1]+(R()-.5)*4*s;hojaP(x,3.2+R()*2.6*s,z,.35+R()*.3,0,.2)}
  if(rain)return;
  // hojas y polvo al paso de los coches
  for(const c of[player,...cars]){const v=Math.abs(c.v||0);if(v<8||c.fixed||c!==player&&!c.o||R()>dt*v*.35)continue;const dx=c.x-cx,dz=c.z-cz;if(dx*dx+dz*dz>1600)continue;const h=(c.L||4.3)/2,s=R()<.5?-1:1,x=c.x-c.fx*h-c.fz*s*.7,z=c.z-c.fz*h+c.fx*s*.7;
    if(R()<.55)part({x,y:.12,z,vx:c.fx*v*.22+(R()-.5),vy:.25+R()*.3,vz:c.fz*v*.22+(R()-.5),s0:.35,s1:1.6+v*.04,l:.9+R()*.5,a:Math.min(.10,.02+v*.004),c:rgbP(0xb3a792),k:12,er:.35});
    else if(A.length>2)hojaP(x,.08,z,c.fx*v*.3+(R()-.5)*1.5,1.6+R()*1.6,c.fz*v*.3+(R()-.5)*1.5)}}
const HOJC=[0x8a6a2c,0x9c7a34,0x6f5a26,0x7d7a35,0xa0622a];
function hojaP(x,y,z,vx,vy,vz){const s=.075+Math.random()*.05;return part({x,y,z,vx,vy,vz,s0:s,s1:s,l:7+Math.random()*3,a:1,c:rgbP(HOJC[Math.random()*5|0]),k:14,ho:1+Math.random()*2,vr:(Math.random()-.5)*4,fr:.25})}
{const t0=tickParticulas;tickParticulas=dt=>{tickAire(dt);t0(dt)}}
