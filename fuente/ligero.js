// ===== Móvil: los mismos materiales con mucho menos trabajo por píxel =====
if(MOV){const C=T3.ShaderChunk,cam_=(k,a,b)=>{if(!C[k].includes(a))console.warn('ligero: falta',k);C[k]=C[k].replace(a,b)};
// luz del cielo: lo mate no necesita un reflejo aparte
cam_('lights_fragment_maps','radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );','if(material.roughness<.5)radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);else radiance+=iblIrradiance*RECIPROCAL_PI;');
// sombra: cuatro lecturas en vez de diecisiete
cam_('shadowmap_pars_fragment','#elif defined( SHADOWMAP_TYPE_PCF_SOFT )','#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n{vec2 ts=.75/shadowMapSize;return(texture2DCompare(shadowMap,shadowCoord.xy+ts*vec2(-1.,-.4),shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy+ts*vec2(.4,-1.),shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy+ts*vec2(1.,.4),shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy+ts*vec2(-.4,1.),shadowCoord.z))*.25;}\n');
// relieve: solo dentro del coche, que es lo que se ve de cerca
const p0=ph;ph=(n,...a)=>{const t=p0(n,...a);t.name=n;return t};
Object.defineProperty(T3.MeshStandardMaterial.prototype,'normalMap',{configurable:true,get(){return this._nm||null},set(v){this._nm=v&&/^cab/.test(v.name||'')?v:null}})}

// Ajuste automático del móvil: cambia una cosa, mide y se queda con ella solo si sirve de algo.
// Con el ahorro de batería el iPhone se queda en 30 imágenes: bajar la nitidez no ayuda, así que no se baja.
if(MOV){const NV=[1,.86,.74,.63,.52,.42],M={i:2,n:0,t:0,js:0,ok:0,mal:0,pr:null,quieto:0,techo:0,sal:0,cap:0},pon=i=>{M.i=clamp(i,0,NV.length-1);pr=NV[M.i];AUT.rs=1;M.sal=.35;M.n=M.t=M.js=0};
  Promise.resolve().then(()=>{const q=lsM('mvAj3').split(',').map(Number);if(q.length===3&&q[2]===LIG){M.i=clamp(q[0]|0,0,5);ahorro=clamp(q[1]|0,0,3)}pr=NV[M.i]});
  const guarda=()=>lsM('mvAj3',[M.i,ahorro,LIG].join());
  autoCalidad=(dt,js)=>{if(!playing||paused||document.hidden){M.n=M.t=M.js=0;M.sal=.5;return}if(M.sal>0){M.sal-=dt;return}if(dt>.09)return;M.n++;M.t+=dt;M.js+=js;if(M.t<1.2)return;const ms=M.t/M.n*1000,j=M.js/M.n;M.n=M.t=M.js=0;AUT.ms=ms;AUT.jms=j;if(M.quieto>0)M.quieto--;if(M.tq>0)M.tq--;
    $('ritmo').textContent=`${Math.round(1000/ms)} imágenes/s · cálculo ${j.toFixed(1)} ms · ${NIT.w}×${NIT.h} · ahorro ${ahorro}${M.cap?' · límite del móvil':''}${LIG?' · ligero '+LIG:''}`;
    // ¿ha servido el último cambio?
    if(M.pr){const p=M.pr;M.pr=null;if(p.sube){if(ms>p.ms*1.07){M.techo=p.i;M.tq=50;pon(p.i)}guarda();return}if(ms>p.ms*.9){M.cap=1;M.quieto=40;ahorro=p.a;lodF=1;pon(p.i);guarda();return}M.cap=0;guarda()}
    const lento=ms>(M.cap?36.5:19.2);
    if(lento){M.ok=0;if(++M.mal<2)return;M.mal=0;const p={ms,i:M.i,a:ahorro};if(M.quieto&&ms<36.5)return;if(j>ms*.6&&ahorro<3){ahorro++;lodF=1;M.sal=.3;M.pr=p}else if(M.i<(ms>36.5?5:4)){pon(M.i+2);M.pr=p}else if(ahorro<3){ahorro++;lodF=1;M.sal=.3;M.pr=p}return}
    M.mal=0;if(++M.ok<3)return;M.ok=0;if(ahorro>0&&j<9){ahorro--;lodF=1;M.sal=.3;return}if(M.i>M.techo){M.pr={sube:1,ms,i:M.i};pon(M.i-1)}else if(M.techo&&!M.tq)M.techo=0}}

// los coches en marcha que van lejos se pintan juntos, una sola vez por modelo
if(MOV){let F={},es=null;const col=new T3.Color(),s0=syncCars;syncCars=dt=>{s0(dt);if(es!==scene){es=scene;F={}}for(const k in F)F[k].count=0;if(!playing||camO)return;const x=cam.position.x,z=cam.position.z;
  for(const c of cars){const o=c.o;if(!o||!o.visible||!o.low||o.dep||c.jug||c.down||c.kind==='works')continue;const d=hyp(c.x-x,c.z-z);if(d<55)continue;const H=o.low.children,g=H[0].geometry,k=g.uuid;let I=F[k];if(I===undefined){const q=new T3.InstancedMesh(unida(g.lj||(g.lj=[[g],[H[1]&&H[1].geometry],[H[2]&&H[2].geometry],[o.low.tl&&o.low.tl.geometry]])),matLejos(),40);{q.frustumCulled=false;q.setColorAt(0,col.set('#fff'));q.instanceMatrix.setUsage(T3.DynamicDrawUsage);q.count=0;q.castShadow=false;scene.add(q)}I=F[k]=q}
    if(!I||I.count>=40)continue;o.updateMatrix();I.setMatrixAt(I.count,o.matrix);I.setColorAt(I.count,o.body[0].material.color);I.count++;o.visible=false}
  for(const k in F){const I=F[k];if(I){I.visible=I.count>0;if(I.count){I.instanceMatrix.needsUpdate=true;I.instanceColor.needsUpdate=true}}}}}
