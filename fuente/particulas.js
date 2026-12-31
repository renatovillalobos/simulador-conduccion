// ===== Partículas: humo, fuego, chispas, agua y polvo en un solo dibujo =====
// Mezcla premultiplicada: la misma lista vale para humo (tapa) y fuego (suma luz).
const PTC={N:900,I:null,L:[],k:0};
// láminas de 128 px: 0-3 humo con luz propia, 4-7 llamas, 8 mota suave, 9 chispa, 10 salpicadura, 11 anillo, 12 polvo con grumos, 13 destello
let ATP=null;function atlasPart(){if(ATP)return ATP;const S=128,W=S*4,q=rng(77),T=[];for(let i=0;i<4096;i++)T.push(q());const h=(i,j)=>T[(i&63)*64+(j&63)],n1=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return lerp(lerp(h(i,j),h(i+1,j),a),lerp(h(i,j+1),h(i+1,j+1),a),b)},fb=(x,y)=>n1(x,y)*.5+n1(x*2.1+7,y*2.1+3)*.27+n1(x*4.3+1,y*4.3+9)*.15+n1(x*8.7+5,y*8.7+2)*.08;
  const c=cv(W,W,g=>{const im=g.createImageData(W,W),d=im.data,sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
    const dens=(k,x,y)=>{const o=k*13.7,wx=fb(x*2.2+o,y*2.2+o)-.5,wy=fb(x*2.2+o+31,y*2.2+o+17)-.5,X=x+wx*.55,Y=y+wy*.55,r=hyp(X,Y);return clamp((1-r*1.12)*1.25+(fb(X*3.1+o,Y*3.1+o*2)-.5)*1.5,0,1)*sm(1,.72,hyp(x,y))};
    for(let k=0;k<15;k++)for(let py=0;py<S;py++)for(let px=0;px<S;px++){const x=(px+.5)/S*2-1,y=(py+.5)/S*2-1,r=hyp(x,y),i=(((k>>2)*S+py)*W+(k&3)*S+px)*4;let v=255,a=0;
      if(k<4||k===12){const D=dens(k,x,y),e=.09,s=(dens(k,x+e*.7,y+e)-dens(k,x-e*.7,y-e))*1.1;v=255*clamp(.76+s-D*.10,.42,1);a=k===12?sm(.18,.75,D):sm(.03,.8,D)*.92}
      else if(k<8){const o=k*9.1,w=(fb(x*2.6+o,y*2.6+o)-.5)*.8,w2=(fb(x*2.6+o+20,y*2.6-o)-.5)*.8,R=hyp(x+w,y+w2);a=clamp((1-R*1.05)*1.15+(fb(x*4+o,y*4+o)-.5)*1.1,0,1)*sm(1,.75,r)}
      else if(k===8)a=sm(1,0,r)*sm(1,0,r);
      else if(k===9)a=Math.exp(-((x/.16)**2))*sm(1,.55,Math.abs(y))*(.35+.65*sm(1,-1,y));
      else if(k===10){a=0;for(let j=0;j<26;j++){const A=h(j,5)*TAU,l=Math.sqrt(h(j,9))*.86,X=Math.cos(A)*l,Y=Math.sin(A)*l,s=.03+.07*h(j,13)*(1.1-l);a=Math.max(a,sm(s,s*.35,hyp(x-X,(y-Y)*.7)))}a=Math.max(a*.9,sm(.8,0,r)*.28*(.5+fb(x*5,y*5)))}
      else if(k===11)a=sm(.13,0,Math.abs(r-.82))*(.55+.75*(fb(x*4+3,y*4+8)-.3));
      else if(k===14){const X=Math.abs(x),A=Math.atan2(X,y+.15),R=hyp(x,y+.15),L=.42+.36*Math.pow(Math.abs(Math.cos(A*2.5)),.8)*(1-.25*Math.max(0,-Math.cos(A)))+.04*Math.sin(A*22);a=Math.max(sm(L+.03,L-.03,R),X<.035&&y<-.1&&y>-.95?1:0);v=255*clamp(.8+.2*fb(x*6,y*6)+.22*sm(.03,0,Math.abs(Math.sin(A*2.5))*R)-.15*R,0,1)}
      else if(k===13){const A=Math.atan2(y,x);a=clamp(.055/(r*r+.05)-.05,0,1)+sm(1,.1,r)*.5*Math.pow(Math.abs(Math.sin(A*3.5+fb(x*2,y*2)*2)),14);a*=sm(1,.6,r)}
      d[i]=d[i+1]=d[i+2]=v;d[i+3]=255*clamp(a,0,1)}g.putImageData(im,0,0)});return ATP=c}
function iniParticulas(){const N=PTC.N,g=new T3.InstancedBufferGeometry(),A=(n,k)=>{const a=new T3.InstancedBufferAttribute(new Float32Array(N*k),k);a.setUsage(T3.DynamicDrawUsage);g.setAttribute(n,a);return PTC[n]=a};g.setAttribute('position',new T3.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));g.setIndex([0,1,2,0,2,3]);A('pp',3);A('ej',4);A('co',3);A('al',4);
  const t=new T3.CanvasTexture(atlasPart());t.premultiplyAlpha=false;t.colorSpace=T3.NoColorSpace;t.generateMipmaps=true;t.minFilter=T3.LinearMipmapLinearFilter;
  const m=new T3.ShaderMaterial({transparent:true,depthWrite:false,blending:T3.CustomBlending,blendEquation:T3.AddEquation,blendSrc:T3.OneFactor,blendDst:T3.OneMinusSrcAlphaFactor,premultipliedAlpha:true,uniforms:{t:{value:t},nf:{value:new T3.Vector2()},fc:{value:new T3.Color()},giT:GI.u.t,giH:GI.u.h,giO:GI.u.o,giS:GI.u.s,S:{value:new V3()},SC:{value:new V3()}},
    // ej: ejes del cuadro en pantalla; al: opacidad, cuánto suma, lámina, desgaste
    vertexShader:'uniform highp sampler3D giT;uniform highp sampler2D giH;uniform vec4 giO,giS;uniform vec3 S,SC;attribute vec3 pp,co;attribute vec4 ej,al;varying vec2 vU;varying vec3 vC;varying vec4 vA;varying float vZ;void main(){vec4 p=viewMatrix*vec4(pp,1.);p.xy+=position.x*ej.xy+position.y*ej.zw;vZ=-p.z;p.z+=min(.35,.25*length(ej.zw));vU=position.xy+.5;vC=co;if(al.y<.5){float sk=.72,vs=1.;vec2 u=(pp.xz-giO.xy)*giO.z;if(giO.w>.5&&max(abs(u.x-.5),abs(u.y-.5))<.48){float g=textureLod(giH,u,0.).g+giS.w,l=min(sqrt(max(pp.y-g-.8,0.)/.55),7.);sk=textureLod(giT,vec3(u,(l+.5)/32.),0.).a;vs=smoothstep(.2,.8,textureLod(giT,vec3(u,(l+16.5)/32.),0.).a);}float ph=.18+.95*pow(max(dot(normalize(pp-cameraPosition),S),0.),6.);vC=co*((.62+.42*sk)+SC*ph*vs);}vA=al;gl_Position=projectionMatrix*p;}',
    fragmentShader:`uniform sampler2D t;uniform vec2 nf;uniform vec3 fc;varying vec2 vU;varying vec3 vC;varying vec4 vA;varying float vZ;
void main(){float k=floor(vA.z+.5);vec2 u=(vec2(mod(k,4.),3.-floor(k/4.))+clamp(vU,.012,.988))*.25;vec4 q=texture2D(t,u);float a=q.a;vec3 c=vC*q.r;
if(k>3.5&&k<7.5){float h=clamp(q.a*1.5-vA.w*.95,0.,1.);a=smoothstep(.02,.35,h);c=vC*(h<.5?mix(vec3(.55,.05,.01),vec3(1.5,.42,.05),h*2.):mix(vec3(1.5,.42,.05),vec3(1.9,.95,.3),h*2.-1.));}
else if(vA.w>0.)a=clamp(a*(1.+vA.w)-vA.w,0.,1.);
a*=vA.x*smoothstep(.35,1.3,vZ);if(a<.004)discard;float fg=smoothstep(nf.x,nf.y,vZ);c=mix(c,fc*(1.-vA.y),fg);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*a,a*(1.-vA.y));}`});
  const I=new T3.Mesh(g,m);g.instanceCount=0;I.frustumCulled=false;I.renderOrder=6;scene.add(I);PTC.I=I;PTC.L=[]}
// part({x,y,z,vx,vy,vz,s0,s1,l,a,c:[r,g,b],g,k lámina,ad suma,ro giro,vr,er desgaste final,st estela,ab altura absoluta,fr freno,su subida})
function part(p){if(!PTC.I)return;if(PTC.L.length>=PTC.N)PTC.L.splice(0,30);p.t=0;p.g=p.g||0;p.k=p.k??8;p.ad=p.ad||0;p.ro=p.ro??Math.random()*TAU;p.vr=p.vr||0;p.fr=p.fr??1.6;if(!p.ab)p.y+=alt(p.x,p.z);PTC.L.push(p);return p}
const gris=c=>[c,c,c],luzP=()=>night?.2:rain?.62:.95,hu4=()=>Math.random()*4|0;
function chispa(x,y,z,vx,vy,vz,s0,s1,l,a,c,g=0){part({x,y,z,vx,vy,vz,s0,s1,l,a,c:gris(c),g,k:8})}
const cPT={};function rgbP(c){let q=cPT[c];if(!q){const k=new T3.Color(c);q=cPT[c]=[k.r,k.g,k.b]}const l=luzP();return[q[0]*l,q[1]*l,q[2]*l]}
// bocanada de humo con volumen
function humoP(x,y,z,s,l,vx,vy,vz,a,c,ab){return part({x,y,z,vx,vy,vz,s0:s*.45,s1:s*2.15,l,a,c:rgbP(c),k:hu4(),ro:(Math.random()-.5)*1.1,vr:(Math.random()-.5)*.5,er:.55,fr:1.4,su:.35,ab})}
function llamaP(x,y,z,s,l,ab=1){part({x,y,z,vx:(Math.random()-.5)*.6,vy:.9+Math.random()*.9,vz:(Math.random()-.5)*.6,s0:s*.6,s1:s*1.3,l,a:1,c:[1,1,1],k:4+hu4(),ad:.92,er:1,vr:(Math.random()-.5)*2,fr:1,ab})}
function destelloP(x,y,z,s,l,c=[3,2,1]){part({x,y,z,vx:0,vy:0,vz:0,s0:s,s1:s*.7,l,a:1,c,k:13,ad:1,ab:1})}
// chispa que deja estela en la dirección en la que va
function centella(x,y,z,vx,vy,vz,l,w=.03,c=[4,2.4,.9]){part({x,y,z,vx,vy,vz,s0:w,s1:w*.6,l,a:1,c,k:9,ad:1,st:.03,g:-9.8,fr:.5,ab:1})}
// humo de neumático, o agua si llueve
function humoRueda(b,f=1){if(rain)return;const v=Math.abs(b.v||0),h=(b.L||4.3)/2-.85,w=(b.W||1.8)/2-.15,ki=b.kind;if(ki==='bike')return;for(const s of[-1,1]){if(Math.random()>.55*f)continue;const x=b.x-b.fx*h-b.fz*s*w,z=b.z-b.fz*h+b.fx*s*w;humoP(x,.22,z,.75+Math.random()*.5,1.1+Math.random()*.9,b.fx*v*.22+(Math.random()-.5)*.8,.35+Math.random()*.4,b.fz*v*.22+(Math.random()-.5)*.8,.42,0xd6d6d8)}}
const LP=[];function tickParticulas(dt){const I=PTC.I;if(!I)return;const L=PTC.L,cx=cam.position.x,cz=cam.position.z,luz=luzP();
  if(playing&&!paused){PTC.k+=dt;if(PTC.k>1/40){const n=Math.min(3,PTC.k*40|0);PTC.k=0;for(let q=0;q<n;q++){
      if(rain)for(let i=0;i<6;i++){const a=Math.random()*TAU,r=1.5+Math.random()*16,x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r;part({x,y:.05,z,vx:0,vy:.35,vz:0,s0:.04,s1:.16+Math.random()*.1,l:.17,a:.6,c:gris(luz*1.1),k:10,g:-3})}
      // agua que levantan las ruedas, humo del escape en frío y polvo en la acera
      for(const c of[player,...cars]){const p=c===player;if(c.fixed||!p&&!c.o||p&&typeof CA!=='undefined'&&CA.pie&&JG.on)continue;const dx=c.x-cx,dz=c.z-cz;if(dx*dx+dz*dz>4200)continue;const v=Math.abs(c.v),h=c.L/2-.5;
        if(rain&&v>4&&Math.random()<Math.min(.95,v*.06))for(const s of[-1,1]){const x=c.x-c.fx*h-c.fz*s*.72,z=c.z-c.fz*h+c.fx*s*.72,r=Math.random;part({x,y:.16,z,vx:c.fx*v*.5+(r()-.5)*1.4-c.fz*s*.5,vy:.9+v*.075,vz:c.fz*v*.5+(r()-.5)*1.4+c.fx*s*.5,s0:.3,s1:.8+v*.05,l:.42,a:Math.min(.55,.12+v*.022),c:gris(luz*1.05),g:-5,k:10});if(r()<.7)part({x,y:.35,z,vx:c.fx*v*.4,vy:.5+v*.03,vz:c.fz*v*.4,s0:.5,s1:1.5+v*.09,l:1.0,a:Math.min(.3,.03+v*.012),c:gris(luz*.95),k:hu4(),ro:(r()-.5),er:.3,g:-.4})}
        else if((night||rain)&&v<4&&(!p||p&&player.engine)&&c.kind!=='bike'&&Math.random()<.10)humoP(c.x-c.fx*(h+.6)+c.fz*-.5,.32,c.z-c.fz*(h+.6)+c.fx*.5,.4,1.4,-c.fx*.6,.12,-c.fz*.6,.2,0xe4e6ea);
        if(p&&c.kerb&&v>3&&!rain&&Math.random()<.5)part({x:c.x-c.fx*h,y:.2,z:c.z-c.fz*h,vx:(Math.random()-.5),vy:.5,vz:(Math.random()-.5),s0:.3,s1:1.5,l:1.0,a:.22,c:rgbP(0xb5a78e),k:12,er:.3})}}}}
  for(let i=L.length-1;i>=0;i--){const p=L[i];p.t+=dt;if(p.t>=p.l){L[i]=L[L.length-1];L.pop()}}
  // de lejos a cerca, para que se tapen bien
  const e=cam.matrixWorld.elements,fx=-e[8],fy=-e[9],fz=-e[10],px=cam.position.x,py=cam.position.y,pz=cam.position.z;LP.length=0;
  for(const p of L){p.vy+=p.g*dt+(p.su||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;const f=Math.max(0,1-dt*p.fr);p.vx*=f;p.vz*=f;if(p.su)p.vy*=1-dt*.8;p.ro+=p.vr*dt;if(p.g<-5&&p.st){const y=alt(p.x,p.z)+.02;if(p.y<y){p.y=y;p.vy*=-.35;p.vx*=.6;p.vz*=.6}}if(p.ho){const y=alt(p.x,p.z)+.035;if(p.y<=y){p.y=y;p.vx*=.9;p.vz*=.9;p.vr*=.8;p.vy=0;p.pl=1;if(p.t<p.l-2.5)p.t=p.l-2.5}else{p.vy+=((p.vy>0?-3:-.75-.25*Math.sin(p.t*p.ho*3))-p.vy)*Math.min(1,dt*2.4);p.x+=Math.sin(p.t*2.3*p.ho)*dt*.5;p.z+=Math.cos(p.t*1.9*p.ho)*dt*.5}}p.d=(p.x-px)*fx+(p.y-py)*fy+(p.z-pz)*fz;if(p.d>.1&&p.d<260)LP.push(p)}
  LP.sort((a,b)=>b.d-a.d);const P=PTC.pp.array,E=PTC.ej.array,C=PTC.co.array,A=PTC.al.array;let n=0;
  for(const p of LP){const k=p.t/p.l,s=p.s0+(p.s1-p.s0)*Math.sqrt(k),i=n*3,j=n*4;P[i]=p.x;P[i+1]=p.y;P[i+2]=p.z;C[i]=p.c[0];C[i+1]=p.c[1];C[i+2]=p.c[2];
    if(p.st){let vx=p.vx*e[0]+p.vy*e[1]+p.vz*e[2],vy=p.vx*e[4]+p.vy*e[5]+p.vz*e[6];const l=hyp(vx,vy)||1,q=Math.max(s*1.5,l*p.st);vx/=l;vy/=l;E[j]=vy*s;E[j+1]=-vx*s;E[j+2]=vx*q;E[j+3]=vy*q}
    else{const c=Math.cos(p.ro)*s,q=Math.sin(p.ro)*s,w=p.ho?p.pl?1:.2+.8*Math.abs(Math.cos(p.t*p.ho*3.1)):1,h=p.pl?.35:1;E[j]=c*w;E[j+1]=q*w*h;E[j+2]=-q;E[j+3]=c*h}
    A[j]=p.a*(p.ho?Math.min(1,k*20)*Math.min(1,(1-k)*8):p.ad?(k<.5?1:2-2*k):Math.min(1,k*9)*(1-k*k));A[j+1]=p.ad;A[j+2]=p.k;A[j+3]=(p.er||0)*k;n++}
  I.geometry.instanceCount=n;I.visible=n>0;if(n){for(const q of['pp','ej','co','al']){const a=PTC[q];a.clearUpdateRanges();a.addUpdateRange(0,n*a.itemSize);a.needsUpdate=true}const u=I.material.uniforms;u.nf.value.set(scene.fog.near,scene.fog.far);u.fc.value.copy(scene.fog.color);u.S.value.copy(sun.userData);const si=Math.min(.42,sun.intensity*.12);u.SC.value.set(sun.color.r*si,sun.color.g*si,sun.color.b*si)}}
