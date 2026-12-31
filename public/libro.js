// Proceso aparte que busca un libro entre las manos. Modelo YOLOX-Tiny (Apache 2.0) con ONNX Runtime Web (MIT).
let ses=null,g=null;const N=416,GX=[],GY=[],ST=[];for(const s of[8,16,32])for(let y=0;y<N/s;y++)for(let x=0;x<N/s;x++){GX.push(x);GY.push(y);ST.push(s)}
// libro y otros objetos rectangulares con los que el modelo lo confunde (portátil, tele, mando, teclado, móvil, maleta, mochila)
const CL=[73,63,62,65,66,67,28,24];
onmessage=async({data:m})=>{try{
  if(m.init){importScripts(m.init.base+'ort.wasm.min.js');ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=m.init.base;const r=await fetch(m.init.base+'libro.onnx');if(!r.ok)throw Error('libro.onnx '+r.status);ses=await ort.InferenceSession.create(await r.arrayBuffer(),{executionProviders:['wasm']});g=new OffscreenCanvas(N,N).getContext('2d',{willReadFrequently:true});postMessage({ready:true});return}
  g.drawImage(m.image,0,0);m.image.close();const d=g.getImageData(0,0,N,N).data,t=new Float32Array(3*N*N),A=N*N;for(let i=0;i<A;i++){t[i]=d[i*4+2];t[A+i]=d[i*4+1];t[2*A+i]=d[i*4]}
  const o=(await ses.run({images:new ort.Tensor('float32',t,[1,3,N,N])})).output.data;let best=0,box=null;
  for(let i=0;i<ST.length;i++){const k=i*85,ob=o[k+4];if(ob<.03)continue;const s=ST[i],x=(o[k]+GX[i])*s/N,y=(o[k+1]+GY[i])*s/N;if(Math.abs(x-.5)>.2||Math.abs(y-.5)>.2)continue;const w=Math.exp(o[k+2])*s/N,h=Math.exp(o[k+3])*s/N;if(w<.3||w>1.05||h<.2)continue;for(const c of CL){const v=ob*o[k+5+c];if(v>best){best=v;box=[x,y,w,h]}}}
  postMessage({id:m.id,out:{score:best,box}})
}catch(e){postMessage({id:m.id,error:String(e&&e.message||e)})}};
