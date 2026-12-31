// ===== Reflejos vivos: la calle de verdad, tomada en seis vistas, en chapas, cristales y charcos (solo en «Altos») =====
const RFL={rt:null,out:null,pm:null,i:-1,x:1e9,z:1e9,t:9,esc:null,ci:-1,u:{t:{value:null},k:{value:0},e:{value:1}}};
{const C=T3.ShaderChunk;C.lights_physical_pars_fragment+='\nuniform sampler2D rflT;uniform float rflK,rflE;\n';
C.lights_fragment_maps+=`
#if defined(GI_ON)&&defined(USE_ENVMAP)&&defined(RE_IndirectSpecular)&&defined(ENVMAP_TYPE_CUBE_UV)
{float rk=rflK*smoothstep(.62,.26,material.roughness);if(rk>.01){vec3 rd=inverseTransformDirection(reflect(-geometryViewDir,normalize(mix(geometryNormal,normal,.5))),viewMatrix);vec3 q=textureCubeUV(rflT,rd,material.roughness).rgb;q=pow(q,vec3(2.2));q=q*1.15/(1.03-min(q,vec3(.97))*.80)*rflE*envMapIntensity;radiance=mix(radiance,q,rk);
#ifdef USE_CLEARCOAT
vec3 q2=pow(textureCubeUV(rflT,inverseTransformDirection(reflect(-geometryViewDir,geometryClearcoatNormal),viewMatrix),material.clearcoatRoughness).rgb,vec3(2.2));clearcoatRadiance=mix(clearcoatRadiance,q2*1.15/(1.03-min(q2,vec3(.97))*.80)*rflE*envMapIntensity,rflK);
#endif
}}
#endif
`}
{const P=T3.MeshStandardMaterial.prototype,d=Object.getOwnPropertyDescriptor(P,'onBeforeCompile'),g=d.get;Object.defineProperty(P,'onBeforeCompile',{configurable:true,set:d.set,get(){const w=g.call(this);if(w.rf)return w.rf;const f=function(s,r){w.call(this,s,r);s.uniforms.rflT=RFL.u.t;s.uniforms.rflK=RFL.u.k;s.uniforms.rflE=RFL.u.e};w.rf=f;return f}})}
{const t=new T3.DataTexture(new Uint8Array(4),1,1);t.needsUpdate=true;RFL.u.t.value=t}
function pasoRfl(){const alta=opt.calidad==='alta'&&playing&&!ahorro&&!AUT.ec&&!(typeof SUB!=='undefined'&&SUB.k);if(!alta||player.dk){RFL.u.k.value=0;RFL.i=-1;RFL.x=1e9;return}
  if(!RFL.rt){const r=new T3.WebGLCubeRenderTarget(256,{type:T3.UnsignedByteType,generateMipmaps:false,minFilter:T3.LinearFilter,magFilter:T3.LinearFilter,stencilBuffer:true});r.isXRRenderTarget=true;r.texture.colorSpace=T3.SRGBColorSpace;r.texture.internalFormat='RGBA8';RFL.rt=r;RFL.cc=new T3.CubeCamera(.5,170,r);RFL.cc.coordinateSystem=ren.coordinateSystem;RFL.cc.updateCoordinateSystem();RFL.pm=new T3.PMREMGenerator(ren)}
  RFL.t+=1/60;if(RFL.esc!==scene){RFL.esc=scene;RFL.i=0;RFL.u.k.value=0;RFL.ya=0}
  if(RFL.i<0){const m=hyp(player.x-RFL.x,player.z-RFL.z);if(m<9&&RFL.t<2.5)return;RFL.i=0}
  if(RFL.ya&&frame%3)return;
  if(RFL.i===0){RFL.x=player.x;RFL.z=player.z;RFL.t=0;RFL.cc.position.set(player.x,alt(player.x,player.z)+1.7,player.z);RFL.cc.updateMatrixWorld(true)}
  const rt0=ren.getRenderTarget(),au=ren.shadowMap.needsUpdate,mv=my.visible,pv=PTC.I&&PTC.I.visible,vm=CA.vm,vv=vm&&vm.visible,k0=RFL.u.k.value;ren.shadowMap.needsUpdate=false;my.visible=false;if(PTC.I)PTC.I.visible=false;if(vm)vm.visible=false;RFL.u.k.value=0;
  do{const c=RFL.cc.children[RFL.i];ren.setRenderTarget(RFL.rt,RFL.i);pinta(c);RFL.i++}while(!RFL.ya&&RFL.i<6);
  my.visible=mv;if(PTC.I)PTC.I.visible=pv;if(vm)vm.visible=vv;RFL.u.k.value=k0;
  if(RFL.i>=6){RFL.i=-1;RFL.ya=1;RFL.out=RFL.pm.fromCubemap(RFL.rt.texture,RFL.out);RFL.u.t.value=RFL.out.texture;RFL.u.k.value=.92;RFL.u.e.value=1/Math.max(.3,ren.toneMappingExposure)}
  ren.setRenderTarget(rt0);ren.shadowMap.needsUpdate=au;dentroVista(cam)}
{const p0=pintaPrincipal;pintaPrincipal=c=>{pasoRfl();p0(c)}}
// ===== Sombras con penumbra: nítidas junto al objeto, blandas lejos =====
{const C=T3.ShaderChunk;C.shadowmap_pars_fragment=C.shadowmap_pars_fragment.replace('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )',`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
if(shadowMapSize.x>2000.){vec2 ts=1./shadowMapSize;float z=shadowCoord.z,sb=0.,nb=0.;ivec2 iq=ivec2(gl_FragCoord.xy)&3;float an=float((iq.x*5+iq.y*3+((iq.x^iq.y)&1)*7)&15)*.3927;mat2 M=mat2(cos(an),sin(an),-sin(an),cos(an));
for(int i=0;i<5;i++){float r=sqrt((float(i)+.5)/5.)*7.,a=float(i)*2.39996;float d=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+M*vec2(cos(a),sin(a))*r*ts));if(d<z){sb+=d;nb+=1.;}}
if(nb>0.){float w=clamp((z-sb/nb)*shadowMapSize.x*.052,1.15,8.);for(int i=0;i<11;i++){float r=sqrt((float(i)+.5)/11.)*w,a=float(i)*2.39996;shadow+=texture2DCompare(shadowMap,shadowCoord.xy+M*vec2(cos(a),sin(a))*r*ts,z);}shadow=(shadow-1.)/11.;}
return shadow;}
`);if(!C.shadowmap_pars_fragment.includes('ivec2 iq'))console.warn('sin penumbra')}
// ===== Cielo HDR de foto como luz ambiente =====
const HDR_V={dia:.59,tarde:.60,lluvia:.36};
function cieloHDR(s,b,K,kind){const n='hdr_'+kind;if(!TXI[n])return false;const t=new T3.Texture(TXI[n]);t.colorSpace=T3.NoColorSpace;t.wrapS=T3.RepeatWrapping;t.generateMipmaps=false;t.minFilter=t.magFilter=T3.LinearFilter;t.needsUpdate=true;
  const m={dia:.52,tarde:.70,lluvia:1.21}[kind],u=b.material.uniforms,a=u.top.value,h=u.hor.value,L=(a.r*.3+a.g*.6+a.b*.1)*.45+(h.r*.3+h.g*.6+h.b*.1)*.55,k=L*1.12/m,az=Math.atan2(K.sun[2],K.sun[0]);
  b.material=new T3.ShaderMaterial({side:T3.BackSide,depthWrite:false,fog:false,toneMapped:false,uniforms:{t:{value:t},k:{value:k},ro:{value:HDR_V[kind]-az/TAU},ti:{value:kind==='tarde'?new T3.Color(1.16,.93,.72):kind==='dia'?new T3.Color(1.1,1,.84):new T3.Color(1,1,1)}},vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.)).xyww;}',fragmentShader:'varying vec3 d;uniform sampler2D t;uniform float k,ro;uniform vec3 ti;void main(){vec3 v=normalize(d);float y=acos(clamp(v.y,-1.,1.))/3.14159265*256./136.;vec2 u=vec2(atan(v.z,v.x)/6.2831853+ro,1.-min(y,.93));vec3 c=textureLod(t,u,0.).rgb;c=c*c*c*40.;gl_FragColor=vec4(c*k*ti,1.);}'});return true}
