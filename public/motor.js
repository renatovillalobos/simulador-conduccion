// Proceso aparte que sigue UNA mano (hay uno por mano). La derecha llega en espejo: para el modelo todas son izquierdas. Usa directamente los modelos de palma y de mano de MediaPipe (Apache 2.0) con TensorFlow Lite para navegador (Apache 2.0).
// 'sigue': recorte de 224 ya derecho → 21 puntos. 'busca': trozo de 448 → se prueban varias inclinaciones hasta dar con la mano.
let SP=null,SM=null,g2=null,g1=null,gb=null,cb=null;const N2=224,N1=192,NB=448,AX=[],AY=[];
for(const[s,n]of[[8,2],[16,6]]){const q=N1/s;for(let y=0;y<q;y++)for(let x=0;x<q;x++)for(let k=0;k<n;k++){AX.push((x+.5)/q);AY.push((y+.5)/q)}}
function llena(g,n,b){const d=g.getImageData(0,0,n,n).data;for(let i=0,j=0;i<d.length;i+=4){b[j++]=d[i]/255;b[j++]=d[i+1]/255;b[j++]=d[i+2]/255}return b}
// un modelo listo para usar: se escribe en su entrada, se calcula y se lee por nombre
async function modelo(M,u){const r=await fetch(u);if(!r.ok)throw Error(u+' '+r.status);const b=new Uint8Array(await r.arrayBuffer()),q=M._malloc(b.length);M.HEAPU8.set(b,q);const v=M.TFLiteWebModelRunner.CreateFromBufferAndOptions(q,b.length,{numThreads:1,enableProfiling:false,maxProfilingBufferEntries:1024});if(!v.ok())throw Error(v.errorMessage());const m=v.value(),I=m.GetInputs().get(0),O=m.GetOutputs(),S={};for(let i=0;i<O.size();i++)S[O.get(i).name]=O.get(i);return{pon:g=>llena(g,I.shape.split(',')[1]|0,I.data()),va(){if(m.Infer()===false)throw Error('cálculo fallido');const o={};for(const k in S)o[k]=S[k].data();return o}}}
// Lector de dedos propio: el modelo entrega 63 resúmenes de la imagen (Identity_3) y esta red pequeña dice cuánto está levantado cada dedo:
// [pulgar en volante de aire, índice fuera en volante de aire, índice con libro, meñique con libro], de 0 a 1.
let RED=null;function dedos(z){let a=Array.from(z,v=>v>0?v:0);RED.forEach(([W,b],n)=>{a=b.map((c,j)=>{let s=c;const w=W[j];for(let i=0;i<w.length;i++)s+=w[i]*a[i];return n<RED.length-1?(s>0?s:0):s})});return a}
function mano(g){SM.pon(g);const r=SM.va();return{L:r.Identity,p:r.Identity_1[0],h:r.Identity_2[0],v:RED?dedos(r.Identity_3):null}}
// recorte girado: centro (x,y), lado y giro en unidades del trozo grande (0..1)
function corta(g,n,r){g.setTransform(1,0,0,1,0,0);g.fillStyle='#777';g.fillRect(0,0,n,n);g.translate(n/2,n/2);g.scale(n/(r.s*NB),n/(r.s*NB));g.rotate(-r.a);g.translate(-r.x*NB,-r.y*NB);g.drawImage(cb,0,0)}
// puntos del recorte (0..1, centrados) → trozo
const suelta=(L,r)=>{const c=Math.cos(r.a),s=Math.sin(r.a),o=new Float32Array(63);for(let i=0;i<21;i++){const x=(L[i*3]/N2-.5)*r.s,y=(L[i*3+1]/N2-.5)*r.s;o[i*3]=r.x-.5+x*c-y*s;o[i*3+1]=r.y-.5+x*s+y*c;o[i*3+2]=L[i*3+2]/N2*r.s}return o};
async function busca(giros){let mejor=null;for(const a of giros){const R={x:.5,y:.5,s:1,a};corta(g1,N1,R);SP.pon(g1);const r=SP.va(),B=r.Identity.slice(),S=r.Identity_1.slice(),C=[];
    for(let i=0;i<S.length;i++)if(S[i]>-.6)C.push([S[i],i]);C.sort((p,q)=>q[0]-p[0]);const el=[];
    for(const[s,i]of C){const k=i*18,cx=B[k]/N1+AX[i],cy=B[k+1]/N1+AY[i];if(el.some(q=>Math.abs(q.cx-cx)<.5*q.w&&Math.abs(q.cy-cy)<.5*q.w))continue;el.push({s,cx,cy,w:Math.max(B[k+2],B[k+3])/N1,k0:[B[k+4]/N1+AX[i],B[k+5]/N1+AY[i]],k2:[B[k+8]/N1+AX[i],B[k+9]/N1+AY[i]]});if(el.length>2)break}
    const c=Math.cos(a),s=Math.sin(a),T=(u,v)=>[.5+(u-.5)*c-(v-.5)*s,.5+(u-.5)*s+(v-.5)*c];
    for(const q of el){const[x,y]=T(q.cx,q.cy),A=T(...q.k0),D=T(...q.k2),t=Math.atan2(D[1]-A[1],D[0]-A[0])+Math.PI/2,z={x:x+.5*q.w*Math.sin(t),y:y-.5*q.w*Math.cos(t),s:q.w*2.6,a:t};corta(g2,N2,z);const m=mano(g2);
      const bien=m.h,v=m.p*(bien>.35?1:.25);if(!mejor||v>mejor.v)mejor={v,p:m.p,h:m.h,P:suelta(m.L,z),v5:m.v};if(v>.85)return mejor}}
  return mejor}
onmessage=async({data:m})=>{try{
  if(m.init){importScripts(m.init.base+'tflite_web_api_cc_simd.js');const M=await tflite_web_api_ModuleFactory({locateFile:f=>m.init.base+f,print:()=>{},printErr:()=>{}});SM=await modelo(M,m.init.base+'mano_dedos.tflite');RED=await(await fetch(m.init.base+'dedos.json')).json();SP=await modelo(M,m.init.base+'palma.tflite');const L=n=>new OffscreenCanvas(n,n).getContext('2d',{willReadFrequently:true});g2=L(N2);g1=L(N1);gb=L(NB);cb=gb.canvas;mano(g2);postMessage({ready:true});return}
  const t0=performance.now();let out=null;if(m.busca){gb.drawImage(m.image,0,0);m.image.close();out=await busca(m.busca)}
  else{g2.setTransform(1,0,0,1,0,0);g2.drawImage(m.image,0,0);m.image.close();const r=mano(g2),P=new Float32Array(63);for(let i=0;i<21;i++){P[i*3]=r.L[i*3]/N2-.5;P[i*3+1]=r.L[i*3+1]/N2-.5;P[i*3+2]=r.L[i*3+2]/N2}out={p:r.p,h:r.h,P,v5:r.v}}
  postMessage({id:m.id,out,ms:performance.now()-t0})
}catch(e){postMessage({id:m.id,error:String(e&&e.message||e)})}};
