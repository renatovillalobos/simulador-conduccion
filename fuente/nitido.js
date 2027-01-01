// ===== Escalado nítido: se pinta a menos resolución y se reconstruye con bordes limpios =====
// Adaptación a WebGL de FidelityFX Super Resolution 1.0 (EASU + RCAS), (c) 2021 Advanced Micro Devices, licencia MIT; tomado de Wicked Engine.
const NIT={on:false,rt:null,rs:null,W:0,H:0,w:0,h:0};
const NVS='void main(){gl_Position=vec4(position.xy,0.,1.);}';
const EASU=`uniform sampler2D t;uniform vec2 a,r;out vec4 o;
void tap(inout vec3 C,inout float W,vec2 off,vec2 d,vec2 l,float lob,float clp,vec3 c){vec2 v=vec2(dot(off,d),dot(off,vec2(-d.y,d.x)))*l;float q=min(dot(v,v),clp),B=.4*q-1.,A=lob*q-1.;B*=B;A*=A;B=1.5625*B-.5625;float w=B*A;C+=c*w;W+=w;}
void set(inout vec2 d,inout float L,float w,float A,float B,float C,float D,float E){float dc=D-C,cb=C-B,x=D-B,lx=clamp(abs(x)/max(max(abs(dc),abs(cb)),1e-5),0.,1.);d.x+=x*w;L+=lx*lx*w;float ec=E-C,ca=C-A,y=E-A,ly=clamp(abs(y)/max(max(abs(ec),abs(ca)),1e-5),0.,1.);d.y+=y*w;L+=ly*ly*w;}
#define G(x,y) texelFetch(t,clamp(f+ivec2(x,y),ivec2(0),ivec2(a)-1),0).rgb
float lu(vec3 c){return c.b*.5+(c.r*.5+c.g);}
void main(){vec2 p=gl_FragCoord.xy*a/r-.5,fp=floor(p);p-=fp;ivec2 f=ivec2(fp);
vec3 b=G(0,-1),c=G(1,-1),e=G(-1,0),F=G(0,0),g=G(1,0),h=G(2,0),i=G(-1,1),j=G(0,1),k=G(1,1),l=G(2,1),n=G(0,2),q=G(1,2);
float bL=lu(b),cL=lu(c),eL=lu(e),fL=lu(F),gL=lu(g),hL=lu(h),iL=lu(i),jL=lu(j),kL=lu(k),lL=lu(l),nL=lu(n),oL=lu(q);
vec2 d=vec2(0.);float L=0.;set(d,L,(1.-p.x)*(1.-p.y),bL,eL,fL,gL,jL);set(d,L,p.x*(1.-p.y),cL,fL,gL,hL,kL);set(d,L,(1.-p.x)*p.y,fL,iL,jL,kL,nL);set(d,L,p.x*p.y,gL,jL,kL,lL,oL);
float R=dot(d,d);if(R<1./32768.)d=vec2(1.,0.);else d*=inversesqrt(R);L*=.5;L*=L;float st=dot(d,d)/max(abs(d.x),abs(d.y));vec2 l2=vec2(1.+(st-1.)*L,1.-.5*L);float lob=.5-.29*L,clp=1./lob;
vec3 m4=min(min(F,g),min(j,k)),x4=max(max(F,g),max(j,k)),C=vec3(0.);float W=0.;
tap(C,W,vec2(0.,-1.)-p,d,l2,lob,clp,b);tap(C,W,vec2(1.,-1.)-p,d,l2,lob,clp,c);tap(C,W,vec2(-1.,1.)-p,d,l2,lob,clp,i);tap(C,W,vec2(0.,1.)-p,d,l2,lob,clp,j);tap(C,W,-p,d,l2,lob,clp,F);tap(C,W,vec2(-1.,0.)-p,d,l2,lob,clp,e);tap(C,W,vec2(1.,1.)-p,d,l2,lob,clp,k);tap(C,W,vec2(2.,1.)-p,d,l2,lob,clp,l);tap(C,W,vec2(2.,0.)-p,d,l2,lob,clp,h);tap(C,W,vec2(1.,0.)-p,d,l2,lob,clp,g);tap(C,W,vec2(1.,2.)-p,d,l2,lob,clp,q);tap(C,W,vec2(0.,2.)-p,d,l2,lob,clp,n);
o=vec4(min(x4,max(m4,C/W)),1.);}`;
const RCAS=`uniform sampler2D t;uniform float s;out vec4 o;
void main(){ivec2 p=ivec2(gl_FragCoord.xy),z=textureSize(t,0)-1;
#define Q(x,y) texelFetch(t,clamp(p+ivec2(x,y),ivec2(0),z),0).rgb
vec3 b=Q(0,-1),d=Q(-1,0),e=Q(0,0),f=Q(1,0),h=Q(0,1),mn=min(min(b,d),min(f,h)),mx=max(max(b,d),max(f,h));
vec3 a=min(mn,e)/max(4.*mx,vec3(1e-4)),c=(1.-max(mx,e))/min(4.*mn-4.,vec3(-1e-4));vec3 k=max(-a,c);float l=max(-.1875,min(max(k.r,max(k.g,k.b)),0.))*s;o=vec4((l*(b+d+f+h)+e)/(4.*l+1.),1.);}`;
function iniNitido(){const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));const mk=(f,u)=>new T3.ShaderMaterial({glslVersion:T3.GLSL3,vertexShader:NVS,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false,toneMapped:false});NIT.e=mk(EASU,{t:{value:null},a:{value:new T3.Vector2()},r:{value:new T3.Vector2()}});NIT.c=mk(RCAS,{t:{value:null},s:{value:.62}});NIT.q=new T3.Mesh(g,NIT.e);NIT.q.frustumCulled=false;NIT.s=new T3.Scene();NIT.s.add(NIT.q);NIT.cam=new T3.Camera()}
// tamaño de la pantalla y del cuadro interno
function medidas(){let sal;const d=devicePixelRatio||1,alta=opt.calidad==='alta',tope=Math.sqrt((alta?3.9e6:LIG?LIG>1?.6e6:.95e6:MOV?1.75e6:2.4e6)/(W3*H3));sal=Math.max(.6,Math.min(d,2,tope));const base=Math.min(sal,alta?(d>1.4?1.3:1):LIG?[0,1.35,1.1][LIG]:MOV?2:1),int=Math.max(MOV?.75:.5,base*pr);if(MOV)sal=int;NIT.on=int<sal*.97;ren.setPixelRatio(sal);ren.setSize(W3,H3,false);const W=ren.domElement.width,H=ren.domElement.height;NIT.W=W;NIT.H=H;
  const w=NIT.on?Math.round(W3*int):W,h=NIT.on?Math.round(H3*int):H;if(NIT.rt&&(!NIT.on||NIT.w!==w||NIT.h!==h||NIT.rs.width!==W||NIT.rs.height!==H)){NIT.rt.dispose();NIT.rs.dispose();NIT.rt=null}NIT.w=w;NIT.h=h;
  if(NIT.on&&!NIT.rt){const o={type:T3.UnsignedByteType,depthBuffer:true,stencilBuffer:true,samples:4,minFilter:T3.NearestFilter,magFilter:T3.NearestFilter};NIT.rt=comoPantalla(new T3.WebGLRenderTarget(w,h,o));NIT.rt.texture.internalFormat='RGBA8';NIT.rs=new T3.WebGLRenderTarget(W,H,{...o,depthBuffer:false,samples:0});NIT.rs.texture.internalFormat='RGBA8'}
  RESU.value.set(w,h)}
function pintaPrincipal(c){if(!NIT.q)iniNitido();LF.on=opt.calidad==='alta'&&LF.ok&&playing;if(LF.on)lfPrepara(NIT.w,NIT.h);else if(LF.rt)lfSuelta();if(!NIT.on){if(LF.on){lfPinta(c,null);ren.setRenderTarget(null)}else pinta(c);return}if(LF.on)lfPinta(c,LF.rc);else{ren.setRenderTarget(NIT.rt);pinta(c)}const au=ren.shadowMap.needsUpdate;ren.shadowMap.needsUpdate=false;const E=NIT.e.uniforms;E.t.value=LF.on?LF.rc.texture:NIT.rt.texture;E.a.value.set(NIT.w,NIT.h);E.r.value.set(NIT.W,NIT.H);NIT.q.material=NIT.e;ren.setRenderTarget(NIT.rs);ren.render(NIT.s,NIT.cam);NIT.c.uniforms.t.value=NIT.rs.texture;NIT.q.material=NIT.c;ren.setRenderTarget(null);ren.render(NIT.s,NIT.cam);ren.shadowMap.needsUpdate=au}
