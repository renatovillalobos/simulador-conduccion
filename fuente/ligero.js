// ===== Móvil: los mismos materiales con mucho menos trabajo por píxel =====
if(MOV){const C=T3.ShaderChunk,cam_=(k,a,b)=>{if(!C[k].includes(a))console.warn('ligero: falta',k);C[k]=C[k].replace(a,b)};
// luz del cielo: lo mate no necesita un reflejo aparte
cam_('lights_fragment_maps','radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );','if(material.roughness<.5)radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);else radiance+=iblIrradiance*RECIPROCAL_PI;');
// sombra: cuatro lecturas en vez de diecisiete
cam_('shadowmap_pars_fragment','#elif defined( SHADOWMAP_TYPE_PCF_SOFT )','#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n{vec2 ts=.75/shadowMapSize;return(texture2DCompare(shadowMap,shadowCoord.xy+ts*vec2(-1.,-.4),shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy+ts*vec2(.4,-1.),shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy+ts*vec2(1.,.4),shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy+ts*vec2(-.4,1.),shadowCoord.z))*.25;}\n');
// relieve: solo dentro del coche, que es lo que se ve de cerca
const p0=ph;ph=(n,...a)=>{const t=p0(n,...a);t.name=n;return t};
Object.defineProperty(T3.MeshStandardMaterial.prototype,'normalMap',{configurable:true,get(){return this._nm||null},set(v){this._nm=v&&/^cab/.test(v.name||'')?v:null}})}

// el ajuste automático recuerda lo que este móvil aguanta, y si ni al mínimo va fino, la próxima vez arranca más ligero
if(MOV){let ini=0,t=0;const a0=autoCalidad;autoCalidad=(dt,js)=>{if(!ini){ini=1;const q=lsM('mvAj').split(',').map(Number);if(q[0]>=.55&&q[0]<=1&&q[2]===LIG){pr=q[0];ahorro=Math.max(0,Math.min(3,q[1]|0));AUT.rs=1;lodF=1}}
  a0(dt,js);if(!playing||paused||(t+=dt)<4)return;t=0;lsM('mvAj',[pr.toFixed(2),ahorro,LIG].join());if(ahorro>2&&pr<.57&&AUT.ms>30&&!AUT.cap){if((AUT.lig=(AUT.lig||0)+1)>4&&LIG<2)lsM('mvLig',LIG+1)}else AUT.lig=0}}

// los coches en marcha que van lejos se pintan juntos, una sola vez por modelo
if(MOV){let F={},es=null;const col=new T3.Color(),s0=syncCars;syncCars=dt=>{s0(dt);if(es!==scene){es=scene;F={}}for(const k in F)F[k].count=0;if(!playing||camO)return;const x=cam.position.x,z=cam.position.z;
  for(const c of cars){const o=c.o;if(!o||!o.visible||!o.low||o.dep||c.jug||c.down||c.kind==='works')continue;const d=hyp(c.x-x,c.z-z);if(d<55)continue;const H=o.low.children,g=H[0].geometry,k=g.uuid;let I=F[k];if(I===undefined){const q=new T3.InstancedMesh(unida(g.lj||(g.lj=[[g],[H[1]&&H[1].geometry],[H[2]&&H[2].geometry],[o.low.tl&&o.low.tl.geometry]])),matLejos(),40);{q.frustumCulled=false;q.setColorAt(0,col.set('#fff'));q.instanceMatrix.setUsage(T3.DynamicDrawUsage);q.count=0;q.castShadow=false;scene.add(q)}I=F[k]=q}
    if(!I||I.count>=40)continue;o.updateMatrix();I.setMatrixAt(I.count,o.matrix);I.setColorAt(I.count,o.body[0].material.color);I.count++;o.visible=false}
  for(const k in F){const I=F[k];if(I){I.visible=I.count>0;if(I.count){I.instanceMatrix.needsUpdate=true;I.instanceColor.needsUpdate=true}}}}}
