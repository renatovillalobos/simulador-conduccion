// ===== Conducir con la cámara y las manos (portado de «Volante al aire») =====
const HC=(()=>{
const C=Control.create(),now=()=>performance.now()/1000;
const store={get(k){try{return JSON.parse(localStorage.getItem('volante.'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('volante.'+k,JSON.stringify(v))}catch(e){}}};
const FV='https://cdn.jsdelivr.net/npm/@mediapipe/face_detection@0.4.1646425229/';
const BIN={'tflite_web_api_cc_simd.wasm':3689633,'mano_dedos.tflite':5478688,'palma.tflite':2341280,'face_detection_solution_simd_wasm_bin.wasm':5805893,'face_detection_short_range.tflite':229032,'face_detection_short.binarypb':208};
const OWN=[...Object.keys(BIN),'face_detection.js','face_detection_solution_simd_wasm_bin.js'];
const mine=f=>new URL('modelo/'+f,document.baseURI).href;
const vid=document.createElement('video');vid.muted=vid.playsInline=true;vid.setAttribute('playsinline','');
const pre=$('pre'),px=pre.getContext('2d'),offs=typeof OffscreenCanvas!=='undefined';
const mk=(w,h)=>offs?new OffscreenCanvas(w,h):Object.assign(document.createElement('canvas'),{width:w,height:h});
const fcv=mk(256,192),fx2=fcv.getContext('2d');
let hands=null,face=null,stream=null,run=0,frames=0,mode='off',nose=null,nose0=null,noseT=-9,headOn=store.get('head')??true,pos=null,pos0=null,done=null,hbWas=false,blinkPrev=0,prepT=0,starting=null;
const S={on:false,busy:false,gz:0,hx:0,hy:0,hz:0,C};
let book=false; // book: se conduce con un libro y los índices son los pedales
const calKey=()=>book?'cal4libro':'cal4',dedos=()=>book?'índices':'pulgares';
// ---------- Detector del libro ----------
const lcv=mk(416,416),lx=lcv.getContext('2d'),B={w:null,st:'no',v:0,n:0,box:null,boxT:-9,k:0,p:null};
const olvida=()=>{B.v=B.n=B.ant=0;B.box=null};
function cargaLibro(){if(B.st==='listo'||B.st==='carga')return;if(!offs||!window.Worker){B.st='mal';return}B.st='carga';const w=new Worker(new URL('libro.js',document.baseURI)),to=setTimeout(()=>mal('tarda demasiado'),90000);const mal=e=>{clearTimeout(to);console.warn('Detector del libro:',e);w.terminate();B.w=null;B.st='mal';if(B.p){B.p(null);B.p=null}};w.onerror=e=>mal(e.message);w.onmessage=({data:d})=>{if(d.ready){clearTimeout(to);B.w=w;B.st='listo';return}if(d.error){mal(d.error);return}const p=B.p;B.p=null;if(p)p(d.out)};w.postMessage({init:{base:mine('')}})}
async function mira(id){while(id===run){const auto=opt.vol==='auto',caza=mode==='busca',quiere=opt.vol!=='aire'&&(caza||mode==='cal'||mode==='prac'&&book||mode==='drive'&&!paused&&auto);
  if(B.st==='listo'&&quiere&&!document.hidden&&C.now&&(caza||C.now.L&&C.now.R)){try{const A=pre.width/pre.height,dos=C.L&&C.R&&now()-C.seen.both<.6,L=C.L,R=C.R,x=dos?(L.x+R.x)/2:C.face?C.face.x:A/2,y=dos?(L.y+R.y)/2:.66,sp=dos?Math.hypot(R.x-L.x,R.y-L.y):.42,a=dos?Math.atan2(R.y-L.y,R.x-L.x):0,lado=clamp(sp*(B.k++%2?2.1:1.5),.3,1.6);
      lx.setTransform(1,0,0,1,0,0);lx.fillStyle='#727272';lx.fillRect(0,0,416,416);lx.translate(208,208);lx.scale(416/lado,416/lado);lx.rotate(-a);lx.translate(-x,-y);lx.translate(A,0);lx.scale(-1,1);lx.drawImage(vid,0,0,A,1);
      const image=lcv.transferToImageBitmap(),o=S.fakeB?S.fakeB():await new Promise(ok=>{B.p=ok;B.w.postMessage({id:1,image},[image])});
      if(id===run&&o){const hit=Math.max(o.score,B.ant||0)>.05;B.ant=o.score;B.n++;B.v+=((hit?1:0)-B.v)*(B.n<3?.5:.35);if(o.score>.05){B.box=o.box&&{w:o.box[2]*lado,h:o.box[3]*lado};B.boxT=now()}if(mode==='drive')cambio()}}catch(e){console.error(e)}}
  await new Promise(r=>setTimeout(r,caza?120:mode==='drive'?(Math.abs(player.v)<.5?1200:3500):500))}}
// Conduciendo en automático: si aparece un libro (o lo sueltas) se cambia de mando con el coche parado.
let avisoT=-99;function cambio(){const quieto=Math.abs(player.v)<.4,dos=C.now.L&&C.now.R&&C.L.v&&C.R.v,g=dos?(C.L.v[4]+C.R.v[4])/2:.5;agarre+=(g-agarre)*.35;if(!book&&B.n>3&&B.v>.75&&agarre>.5||book&&B.n>7&&B.v<.2&&agarre<.15){if(quieto){msg(book?'Has soltado el libro: vuelves a los pulgares':'Libro detectado: ahora los pedales son los índices');msgT=5;elige(!book)}else if(now()-avisoT>25){avisoT=now();msg(book?'Para el coche para volver a los pulgares':'Libro detectado: para el coche y cambio los pedales a los índices');msgT=5}}}
const card=(h,p,n)=>{$('calib').hidden=false;$('ch').textContent=h;$('cp').textContent=p;$('cn').textContent=n||'';$('calib').classList.remove('ok')};
const bar=v=>$('cb').style.width=clamp(v,0,1)*100+'%';
const script=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('No se pudo cargar '+src));document.head.append(s)});
const noHead=()=>{face=null;S.noHead=true;$('ohead').disabled=true;$('ohead').parentElement.querySelector('span').textContent='No disponible'};
// Un detector con run(lienzo) → resultado. Primero en un proceso aparte; si el navegador no puede, en la propia página.
async function detector(kind,options){const cdn=FV;
  if(offs&&window.Worker)try{
    const w=new Worker(new URL('detector.js',document.baseURI)),wait=new Map();let n=0;
    await new Promise((ok,no)=>{const to=setTimeout(()=>no(new Error('tarda demasiado')),40000);
      w.onerror=e=>{clearTimeout(to);no(new Error(e.message||'proceso no disponible'))};
      w.onmessage=({data:m})=>{clearTimeout(to);m.ready?ok():no(new Error(m.error))};
      w.postMessage({init:{kind,base:mine(''),cdn,own:OWN,options}})}).catch(e=>{w.terminate();throw e});
    const fail=e=>{for(const p of wait.values())p.no(new Error(e));wait.clear()};
    w.onerror=e=>fail(e.message);w.onmessage=({data:m})=>{const p=wait.get(m.id);if(!p)return;wait.delete(m.id);m.error?p.no(new Error(m.error)):p.ok(m.out)};
    return{worker:true,run:c=>new Promise((ok,no)=>{const image=c.transferToImageBitmap(),id=++n,to=setTimeout(()=>{if(wait.delete(id))no(new Error('el detector no responde'))},id<3?30000:8000);wait.set(id,{ok:v=>{clearTimeout(to);ok(v)},no:e=>{clearTimeout(to);no(e)}});w.postMessage({id,image},[image])}),close(){w.terminate()}}
  }catch(e){console.warn('Detector en la página:',kind,e.message)}
  const file=f=>OWN.includes(f)?mine(f):cdn+f;await script(file('face_detection.js'));
  const d=new window.FaceDetection({locateFile:file});let res=null;d.setOptions(options);d.onResults(x=>res=x);await d.initialize();
  return{worker:false,close(){},async run(c){res=null;await d.send({image:c});return res||{}}}}
// Un motor por mano, cada uno en su proceso: las dos se analizan a la vez y ninguna espera a la otra.
function motorDe(k){return new Promise((ok,no)=>{if(!offs||!window.Worker){no(new Error('Este navegador no puede analizar las manos'));return}const w=new Worker(new URL('motor.js',document.baseURI)),wait=new Map(),c={sigue:mk(224,224),busca:mk(448,448)},g={sigue:c.sigue.getContext('2d'),busca:c.busca.getContext('2d')};let n=0;const to=setTimeout(()=>{w.terminate();no(new Error('tarda demasiado'))},60000);
  const cae=e=>{clearTimeout(to);for(const p of wait.values())p.no(new Error(e));wait.clear();no(new Error(e))};w.onerror=e=>cae(e.message||'proceso no disponible');
  w.onmessage=({data:m})=>{if(m.ready){clearTimeout(to);ok({close(){w.terminate()},ms:0,mira(q,A){const N=q.tipo==='sigue'?224:448;Control.drawRoi(g[q.tipo],vid,A,q.r,N,k==='R');const image=c[q.tipo].transferToImageBitmap(),id=++n;return new Promise((si,no2)=>{const t2=setTimeout(()=>{if(wait.delete(id))no2(new Error('el detector no responde'))},id<4?30000:8000);wait.set(id,{ok:v=>{clearTimeout(t2);si(v)},no:e=>{clearTimeout(t2);no2(e)}});w.postMessage({id,image,busca:q.giros},[image])})}});return}if(m.id===undefined){cae(m.error||'error');return}const p=wait.get(m.id);if(!p)return;wait.delete(m.id);if(m.error)p.no(new Error(m.error));else p.ok(m.out)};
  w.postMessage({init:{base:mine('')}})})}
let loading=null;
function loadModel(){if(hands)return Promise.resolve();return loading||=(async()=>{try{
  const tot=Object.values(BIN).reduce((a,b)=>a+b);let got=0;
  await Promise.all(Object.keys(BIN).map(async f=>{const r=await fetch(mine(f));if(!r.ok)throw new Error(f+' '+r.status);const rd=r.body.getReader();for(;;){const{done:d,value}=await rd.read();if(d)break;got+=value.length;if(mode==='load'){$('cp').textContent=`Solo la primera vez: ${Math.min(100,Math.round(got/tot*100))} % de 18 MB.`;bar(got/tot)}}}));
  if(mode==='load')$('cp').textContent='Arrancando el detector…';
  {const[L,R]=await Promise.all([motorDe('L'),motorDe('R')]);hands={L,R,close(){L.close();R.close()}}}
  try{face=await detector('face',{model:'short',selfieMode:false,minDetectionConfidence:.5})}catch(e){console.error(e);noHead()}
  }finally{loading=null}})()}
const WHY={NotAllowedError:'La cámara no está permitida aquí. Si acabas de aceptar, vuelve a activarla.',NotFoundError:'No encuentro ninguna webcam conectada.',NotReadableError:'Otra aplicación está usando la cámara. Ciérrala y prueba otra vez.'};
// Se llama desde un clic. Al terminar, cb(true) si se conduce con las manos o cb(false) si se sigue con el teclado.
async function start(cb){if(S.busy||S.on)return;done=cb;const id=++run;S.busy=true;mode='load';$('prep').style.visibility='hidden';card('Acepta el permiso de la cámara','El vídeo se analiza en tu navegador y no se envía a ningún sitio.');bar(0);$('cnext').hidden=true;$('cskip').hidden=true;
  try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw Object.assign(new Error(),{name:'NotAllowedError'});
    try{sessionStorage.setItem('volante.ask',1)}catch(e){}
    const st=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30},facingMode:'user'}});
    try{sessionStorage.removeItem('volante.ask')}catch(e){}
    if(id!==run){st.getTracks().forEach(t=>t.stop());return}
    stream=st;vid.srcObject=st;await vid.play();pre.height=360;pre.width=Math.round(360*vid.videoWidth/vid.videoHeight);st.getVideoTracks()[0].addEventListener('ended',()=>stop('Se ha desconectado la cámara. Sigues con el teclado.'));
    $('camv').hidden=false;$('say').textContent='Cámara encendida';px.save();px.translate(pre.width,0);px.scale(-1,1);px.drawImage(vid,0,0,pre.width,pre.height);px.restore();
    $('clibro').hidden=$('cvacio').hidden=true;card('Preparando el volante de manos','Cargando…');await loadModel();if(id!==run)return;
    S.on=true;nose0=pos0=null;watch(id);see(id);look4face(id);mira(id);if(opt.vol!=='aire')cargaLibro();busca()
  }catch(e){if(id!==run)return;console.error(e);stop((WHY[e.name]||'No se pudo arrancar el detector de manos.')+' Sigues con el teclado.')}}
// Elegir volante: en automático se espera a ver un libro o los puños cerrados.
let buscaT=0;const PIDE='Cierra los puños como si cogieras un volante, o coge un libro con una mano a cada lado.';
function busca(){olvida();agarre=.5;quieto=null;if(opt.vol!=='auto'){elige(opt.vol==='libro',true);return}S.busy=true;mode='busca';book=C.book=false;buscaT=now();C.gestures=false;C.resetGestures();$('prep').style.visibility='hidden';$('camv').classList.add('gran');$('cnext').hidden=$('cskip').hidden=true;$('clibro').hidden=$('cvacio').hidden=false;card('Coge tu volante',PIDE,'¿Volante de aire o libro?');bar(0)}
let quieto=null,puñoT=0,agarre=.5;function buscaSample(){const L=C.now.L&&C.L,R=C.now.R&&C.R;if(!L||!R){puñoT=0;const t=now();if(B.n>4&&B.v>.75){ding(3);elige(true,true);return}$('ch').textContent=B.v>.4?'Veo un libro: enseña las dos manos':'Enseña las dos manos';if(t-buscaT>14)$('cp').textContent=PIDE+' También puedes elegir con los botones.';return}const t=now(),q=[L.x,L.y,R.x,R.y],p=quieto&&q.every((v,i)=>Math.abs(v-quieto[i])<.05)&&Math.abs(L.y-R.y)<.35;if(!p)quieto=q;puñoT=p?puñoT||t:0; // manos quietas en su sitio: ya tiene el volante cogido
 
  // Dos pistas: cómo están puestos los dedos (libro o puño) y si se ve un libro entre las manos. Si no coinciden, se espera o se elige con los botones.
  const g=(L.v?L.v[4]:.5)/2+(R.v?R.v[4]:.5)/2;agarre+=(g-agarre)*.2;const ya=p&&t-puñoT>1.1,ve=B.n>2&&B.v>.6,no=B.st!=='listo'||B.n>3&&B.v<.2;$('ch').textContent=agarre>.7||B.v>.3?'Veo un libro…':'Coge tu volante';bar(p?(t-puñoT)/1.1:0);
  if(ya&&(ve&&agarre>.3||agarre>.8)){ding(3);elige(true);return}if(ya&&no&&agarre<.25){ding(3);elige(false);return}if(t-buscaT>10)$('cp').textContent='¿No lo reconozco? Pon la tapa hacia la cámara, o elígelo con los botones.'}
function elige(b,desde0=false){book=C.book=!!b;olvida();$('clibro').hidden=$('cvacio').hidden=true;const c=store.get(calKey());if(c)C.cal={...structuredClone(book?Control.DEFBOOK:Control.DEF),...c};C.freshPedals();calibrate(!!c,desde0);if(RAPIDO)drive()}
function stop(why){run++;if(B.p){B.p(null);B.p=null}$('clibro').hidden=$('cvacio').hidden=true;if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;vid.srcObject=null;const was=S.busy;S.on=S.busy=false;mode='off';S.gz=0;S.hx=S.hy=S.hz=0;input.horn=false;C.resetGestures();$('camv').hidden=$('calib').hidden=true;$('prep').style.visibility='';sync();if(why){msg(why);msgT=9}const f=done;done=null;if(was&&why&&f)f(false)}
function onFace(r){const D=r.detections&&r.detections[0],p=D&&D.landmarks;if(!p)return;const b=D.boundingBox,A=pre.width/pre.height;if(b){C.face={x:(1-b.xCenter)*A,y:b.yCenter-b.height*.12,rx:b.width*A*.62,ry:b.height*.8,t:now()};pos={x:(1-b.xCenter)*A,y:b.yCenter,s:b.height};if(!pos0)pos0={...pos};const k=mode==='cal'?.3:.004;for(const q in pos0)pos0[q]+=(pos[q]-pos0[q])*k}
  const d=Math.hypot((p[0].x-p[1].x)*4,(p[0].y-p[1].y)*3)/4||1;nose=-(p[2].x-(p[0].x+p[1].x)/2)/d;noseT=now();if(nose0===null)nose0=nose;else if(mode==='cal')nose0+=(nose-nose0)*.3;else if(Math.abs(nose-nose0)<.1)nose0+=(nose-nose0)*.01}
// Con el libro los índices son pedales: el intermitente se pone levantando el meñique de ese lado.
// Se compara con el corazón y el anular de la misma mano, así que no cambia al girar.
function menique(h){if(h.v)return[h.v[3],0,0];const p=h.p,D=(a,b)=>Math.hypot(p[a].x-p[b].x,p[a].y-p[b].y),w=D(5,17)||1e-6,ux=(p[5].x-p[17].x)/w,uy=(p[5].y-p[17].y)/w,s=Math.max(w,.75*D(0,9)),up=(a,b)=>((p[a].x-p[b].x)*ux+(p[a].y-p[b].y)*uy)/s;return[up(20,17)-(up(16,13)+up(12,9))/2,(D(17,20)-(D(13,16)+D(9,12))/2)/s,.5*(((p[16].z||0)+(p[12].z||0))/2-(p[20].z||0))/s]}
const MQ={L:{},R:{}};function meniques(t){for(const k of['L','R']){const q=MQ[k];if(!C.now[k]){q.t=0;q.f=null;continue}const f=menique(C[k]);q.f=q.f?q.f.map((v,i)=>v+(f[i]-v)*.55):f;const c=C.cal[k];c.mr??=[...q.f];const d=q.f.map((v,i)=>v-c.mr[i]);q.d=d;q.v=c.md?Control.dot(d,c.md):Math.hypot(...d);
    const u=c.mu||(C[k].v?.42:.28);if(mode!=='drive'||C.hb)continue;if(q.v>u){if(!q.t)q.t=t;if(!q.on&&t-q.t>.16){q.on=true;act(k==='L'?'KeyQ':'KeyE')}}else{q.t=0;if(q.v<u*.5){q.on=false;for(let i=0;i<3;i++)c.mr[i]+=(q.f[i]-c.mr[i])*.01}}}}
let shot=0,shotT=0,wake=null,lag=0,gapT=.033,lastT=0;
function watch(id){const got=t=>{shot++;shotT=t;if(wake)wake();wake=null};
  if(vid.requestVideoFrameCallback){const f=(n,m)=>{if(id!==run)return;const c=m&&m.captureTime;got(c&&n-c<300&&c<=n?c/1000:now());vid.requestVideoFrameCallback(f)};vid.requestVideoFrameCallback(f)}
  else{let l=-1;const f=()=>{if(id!==run)return;if(vid.currentTime!==l){l=vid.currentTime;got(now())}setTimeout(f,8)};f()}}
async function see(id){let last=0;while(id===run){if(shot===last||document.hidden){await new Promise(r=>{wake=r;setTimeout(r,250)});continue}last=shot;const t=shotT;
  try{const A=pre.width/pre.height,q={L:C.pide('L',A,t),R:C.pide('R',A,t)};const r=S.fake?S.fake(t,q):await Promise.all(['L','R'].map(k=>hands[k].mira(q[k],A).then(o=>o&&Object.assign(o,q[k])))).then(([L,R])=>({L,R}));if(id!==run)return;lag+=((now()-t)*1000-lag)*.1;gapT+=(Math.min(1,now()-lastT)-gapT)*.1;lastT=now();C.slack=clamp(lag/1000+gapT-.12,0,.6);onHands(r,t)}
  catch(e){console.error(e);if(id===run){if(hands)hands.close();if(face)face.close();hands=face=null;stop('El detector de manos se ha parado. Sigues con el teclado.')}return}}}
async function look4face(id){let bad=0;while(id===run&&face){if(!document.hidden)try{fx2.drawImage(vid,0,0,256,192);const r=await face.run(fcv);if(id===run){onFace(r);bad=0}}catch(e){console.error(e);if(++bad>2){noHead();return}}
  await new Promise(r=>setTimeout(r,mode==='prac'&&PL[pi]&&PL[pi].head?30:Math.max(headOn?45:400,lag>100?lag*2:0)))}}
function onHands(r,t){frames++;C.update(r,t);if(book&&(mode==='prac'||mode==='drive'&&!paused))meniques(t);if(mode==='busca')buscaSample();else if(mode==='cal')calSample();else if(mode==='prac')pracSample();else if(mode==='drive'&&!paused)C.adapt(player.v>8&&Math.abs(player.yr)<.06);paint()}
function paint(){const w=pre.width,h=pre.height,L=C.now.L&&C.L,R=C.now.R&&C.R,live=mode==='drive'||mode==='prac',F='px Overpass,Arial,sans-serif';
  px.save();px.translate(w,0);px.scale(-1,1);px.drawImage(vid,0,0,w,h);px.restore();px.lineCap='round';
  if(L&&R){const x=(L.x+R.x)/2*h,y=(L.y+R.y)/2*h,ra=Math.hypot(R.x-L.x,R.y-L.y)/2*h,a=Math.atan2(R.y-L.y,R.x-L.x);if(book){px.save();px.translate(x,y);px.rotate(a);const bw=ra*.96,bh=ra*.72;px.lineJoin='round';px.strokeStyle='#ffffffcc';px.lineWidth=h*.025;px.strokeRect(-bw,-bh,bw*2,bh*2);px.beginPath();px.moveTo(0,-bh);px.lineTo(0,bh);px.stroke();px.strokeStyle='#f2b705';px.lineWidth=h*.04;px.beginPath();px.moveTo(-ra*.1,-bh);px.lineTo(ra*.1,-bh);px.stroke();px.restore()}else{px.strokeStyle='#ffffffcc';px.lineWidth=h*.035;px.beginPath();px.arc(x,y,ra,0,7);px.stroke();px.lineWidth=h*.022;px.beginPath();for(const b of[0,Math.PI/2,Math.PI]){px.moveTo(x,y);px.lineTo(x+Math.cos(a+b)*ra,y+Math.sin(a+b)*ra)}px.stroke();px.strokeStyle='#f2b705';px.lineWidth=h*.04;px.beginPath();px.arc(x,y,ra,a-Math.PI/2-.12,a-Math.PI/2+.12);px.stroke()}if(B.box&&now()-B.boxT<1&&mode!=='drive'){px.save();px.translate(x,y);px.rotate(a);px.strokeStyle='#38e27c';px.lineWidth=h*.012;px.setLineDash([h*.04,h*.025]);px.strokeRect(-B.box.w/2*h,-B.box.h/2*h,B.box.w*h,B.box.h*h);px.restore()}}
  const q=C.read(now(),0);for(const[H,c,v]of[[L,'#ff5a4d',q.brake],[R,'#38e27c',q.gas]])if(H){const line=()=>{px.beginPath();for(const i of book?[5,6,7,8]:[2,3,4])px.lineTo(H.p[i].x*h,H.p[i].y*h);px.stroke()};px.strokeStyle='#fff';px.lineWidth=h*.034;line();px.strokeStyle=c;px.lineWidth=h*.02;line();
    if(live){const s=Math.round(v*100)+' %',x=clamp(H.x*h,50,w-50),y=clamp((H.y+H.size*1.5)*h,40,h-12);px.font='800 '+h*.08+F;px.textAlign='center';px.lineWidth=6;px.strokeStyle='#111518';px.strokeText(s,x,y);px.fillStyle='#fff';px.fillText(s,x,y)}}
  if(live)for(const[k,H]of[['L',L],['R',R]])if(H&&(book?MQ[k].on:H.index>.8&&H.others<.7)){px.strokeStyle='#f2b705';px.lineWidth=h*.025;px.beginPath();for(const i of book?[17,18,19,20]:[5,6,7,8])px.lineTo(H.p[i].x*h,H.p[i].y*h);px.stroke()}
  const long=now()-C.seen.both>1.5,miss=!L&&!R?'No veo tus manos':!L?'No veo la mano izquierda':!R?'No veo la mano derecha':'';let s=miss?miss+(long?!L&&!R?': súbelas para que salgan en la imagen':': súbela para que salga en la imagen':''):Math.min(L.size,R.size)<.09?'Acércate un poco':B.v>.6&&mode!=='drive'?'Libro detectado':book?'Libro cogido':mode==='busca'?'Manos localizadas':'Volante cogido';
  if(live&&C.hb){s='Freno de mano: sube la mano para soltarlo'}else if(live&&C.horn)s='Claxon';$('camv').classList.toggle('warn',!!miss&&!C.hb&&now()-C.seen.both>.3);$('say').textContent=s}
// ---------- Calibración ----------
const STEPS=[['Enseña las dos manos abiertas','Una a cada lado, con las palmas hacia la cámara.'],['Coge el volante recto','Puños cerrados, a la misma altura, con los pulgares doblados sobre los dedos.'],['Sube los dos pulgares al máximo','Sin mover los puños. Ese será el 100 % de gas y de freno.']];
const BSTEPS=[['Enseña las dos manos abiertas','Una a cada lado, un momento. Ten el libro a mano.'],['Coge el libro como un volante','Una mano a cada lado, con los dedos por fuera, hacia la cámara, y los índices apoyados junto a los demás.'],['Levanta los dos índices al máximo','Sin mover el resto de la mano. Ese será el 100 % de gas y de freno.']];
let cs=0,buf=[],wait=0,calN=null,quick=false;const med=a=>a.slice().sort((x,y)=>x-y)[a.length>>1],ding=i=>beep(780+i*130,.12,.12,'sine'),pracs=()=>PRAC.filter(p=>(p.book??book)===book&&!(p.head&&(!face||!headOn))),total=()=>2+pracs().length;
let desde1=false;function calStep(i){cs=i;buf=[];wait=now()+[.3,book?desde1?1.2:2.6:1.6,1.1][i];card(...(book?BSTEPS:STEPS)[i],quick?'Ajuste rápido':`Práctica guiada, paso ${i} de ${total()}`);bar(0);if(i)ding(i)}
function calibrate(q,desde0=true){quick=q;desde1=!desde0;C.book=book;S.busy=true;mode='cal';$('prep').style.visibility='hidden';$('cnext').hidden=true;$('cskip').hidden=false;$('camv').classList.add('gran');C.gestures=false;C.resetGestures();calN=structuredClone(q?C.cal:book?Control.DEFBOOK:Control.DEF);if(!q)C.cal=structuredClone(calN);calStep(1)}
function calSample(){if(!C.now.L||!C.now.R){buf=[];wait=Math.max(wait,now()+.5);bar(0);return}if(now()<wait)return;
  const f={t:now(),ix:(C.L.index+C.R.index)/2,a:C.raw.angle,L:C.raw.L,R:C.raw.R,FL:C.L.feat,FR:C.R.feat,ML:menique(C.L),MR:menique(C.R)};
  if(cs===2&&book&&!C.L.v){const far=k=>Math.hypot(...f['F'+k].map((v,i)=>v-calN[k].f0[i]))<.22,a=far('L'),b=far('R');if(a||b){buf=[];bar(0);$('cp').textContent=a&&b?'Levántalos hacia arriba, separándolos de los otros dedos.':`Falta el índice ${a?'izquierdo':'derecho'}: levántalo más.`;return}}
  if(cs===2&&(!book||C.L.v)&&(f.L-calN.L.rest<.25||f.R-calN.R.rest<.25)){buf=[];bar(0);const a=f.L-calN.L.rest<.25,b=f.R-calN.R.rest<.25;$('cp').textContent=a&&b?book?'Levanta los dos índices, separándolos de los otros dedos.':'Sube los dos pulgares bien estirados, como un «me gusta».':`Falta el ${book?'índice':'pulgar'} ${a?'izquierdo':'derecho'}: levántalo más.`;return}
  buf.push(f);buf=buf.filter(b=>f.t-b.t<Math.max(1.3,gapT*8));const sp=k=>{const v=buf.map(b=>b[k]);return Math.max(...v)-Math.min(...v)};if(cs&&(sp('a')>.16||sp('L')>.35||sp('R')>.35))buf=[f];
  const d=f.t-buf[0].t,need=cs?1.1:.5;bar(d/need);if(d<need||buf.length<4)return;const m=k=>med(buf.map(b=>b[k])),mf=(k,q='F')=>[0,1,2].map(i=>med(buf.map(b=>b[q+k][i])));
  if(cs===0)calStep(1);else if(cs===1){calN.neutral=clamp(m('a'),-.35,.35);delete calN.neutral0;calN.ixRest=m('ix');for(const k of['L','R']){const c=calN[k],span=c.max-c.rest;c.rest=m(k);if(book)c.mr=mf(k,'M');if(book)c.f0=mf(k);delete c.max0;delete c.dz}calStep(2)}
  else{if(book&&C.L.v){calN.L.max=m('L');calN.R.max=m('R')}else if(book){for(const k of['L','R']){const c=calN[k],a=c.f0,d=mf(k).map((v,i)=>v-a[i]),n=Math.hypot(...d);c.dir=d.map(v=>v/n);c.rest=Control.dot(a,c.dir);c.max=c.rest+n;delete c.f0}}else{calN.L.max=m('L');calN.R.max=m('R')}C.cal=calN;C.freshPedals();if(quick){drive();return}PL=pracs();mode='prac';C.resetGestures();C.gestures=true;$('cnext').hidden=false;pracStep(0)}}
const back=(s,v,lim)=>{s.pk=Math.max(s.pk||0,v);return s.pk>lim&&v<s.pk*.45};
const PRAC=[
 {h:'Prueba los pedales',p:'Acelera a fondo con la derecha y suelta. Después frena a fondo con la izquierda y suelta.',t:22,run(s){let n=0;for(const k of['R','L']){const c=C.cal[k],e=s[k]??={pk:-9};if(e.ok){n++;continue}if(!C.now[k]||k==='L'&&!s.R.ok)continue;const v=(C.raw[k]-c.rest)/Math.max(.2,c.max-c.rest);e.pk=Math.max(e.pk,v);s.bar=(k==='L'?.5:0)+clamp(v,0,1)*.45;
   if(e.pk>.55&&v<.2){const span=c.max-c.rest;c.max=c.rest+span*clamp(e.pk*.96,.6,1.25);e.ok=true;n++;if(k==='R'){ding(2);$('cp').textContent='Bien, el gas funciona. Ahora frena a fondo con la izquierda y suelta.'}}}if(n===2)return'Pedales listos'}},
 {h:'Gira a un lado y a otro',p:'Hasta donde te sea cómodo y vuelve al centro. Ese será el tope del volante.',run(s){const a=(C.raw.angle-C.cal.neutral)*57.3;s.hi=Math.max(s.hi||0,a);s.lo=Math.min(s.lo||0,a);const m=Math.min(s.hi,-s.lo);s.bar=m/35;for(const k of['L','R'])if(C.now.L&&C.now.R){const c=C.cal[k];(s[k]??=[]).push((C.raw[k]-c.rest)/Math.max(.2,c.max-c.rest))}if(m>25&&Math.abs(a)<10){for(const k of['L','R']){const v=(s[k]||[]).sort((x,y)=>x-y);if(v.length>10){const c=C.cal[k],md=v[v.length>>1],hi=v[Math.floor(v.length*.94)];if(Math.abs(md)<.3)c.rest+=md*.6*(c.max-c.rest);c.dz=clamp(hi-md*.6+.06,.1,.38)}}setLock(clamp(Math.round(m*.85/5)*5,30,100));return`Tope a ${C.lock}°`}}},
 {h:'Toca el claxon',p:'Empuja el libro hacia la cámara y vuelve a tu sitio.',book:true,run(s){if(!C.now.L||!C.now.R)return;const v=C.span/(s.b??=C.span)-1;if(v<.05)s.b+=(C.span-s.b)*.1;s.bar=Math.max(v,s.pk||0)/.25;if(back(s,v,.1)){C.cal.push=clamp(s.pk*.55,.08,.25);return'Claxon listo'}}},
 {h:'Pon un intermitente',p:'Levanta el meñique izquierdo, separándolo de los demás, y bájalo.',book:true,t:18,run(s){let n=0;for(const k of['L','R']){const q=MQ[k],e=s[k]??={pk:0};if(e.ok){n++;continue}if(!C.now[k]||!q.d||k==='R'&&!s.L.ok)continue;const v=Math.hypot(...q.d);if(v>e.pk){e.pk=v;e.d=[...q.d]}s.bar=(k==='R'?.5:0)+Math.min(.45,e.pk);if(e.pk>.2&&v<e.pk*.45){C.cal[k].md=e.d.map(x=>x/e.pk);C.cal[k].mu=clamp(e.pk*.5,.12,.6);e.ok=true;n++;if(k==='L'){ding(2);$('cp').textContent='Muy bien. Ahora el meñique derecho.'}}}if(n===2)return'Intermitentes listos'}},
 {book:false,h:'Toca el claxon',p:'Saca los dos índices a la vez, sin soltar el volante, y vuelve a doblarlos.',run(s){if(!C.now.L||!C.now.R)return;const rest=C.cal.ixRest??.4,v=Math.min(C.L.index,C.R.index),top=Math.max(C.L.index,C.R.index);s.bar=s.ok?1:(v-rest)/.4;if(v>rest+.3){s.t??=now();s.pk=Math.max(s.pk||0,v);if(now()-s.t>.15){s.ok=true;C.cal.index=clamp(rest+(s.pk-rest)*.6,.6,.9)}}else s.t=null;if(s.ok&&top<rest+.2)return'Claxon listo'}},
 {book:false,h:'Pon un intermitente',p:'Sin soltar el volante, saca un índice: se enciende. Dóblalo y sácalo otra vez: se apaga.',run(s){let v=0;for(const k of['L','R'])if(C.now[k]&&!C[k].open&&C[k].others<.75)v=Math.max(v,C[k].index);const rest=C.cal.ixRest??.4;s.n??=0;s.bar=s.n/2;if(v>rest+.3){s.t??=now();s.pk=Math.max(s.pk||0,v);if(!s.in&&now()-s.t>.2){s.in=true;s.n++;C.cal.index=clamp(rest+(s.pk-rest)*.6,.6,.9)}}else if(v<rest+.2){s.t=null;s.in=false;if(s.n>1){player.blink=0;return'Intermitente listo'}}}},
 {h:'Tira del freno de mano',p:'Baja la mano izquierda de golpe, como si tiraras de la palanca, y súbela otra vez.',run(s){if(!C.L||!C.R||!C.now.R)return;if(s.y===undefined){s.y=C.L.y;s.r=C.R.y}const d=(C.L.y-s.y)/C.L.size,o=Math.abs(C.R.y-s.r)/C.R.size;if(d<.3){s.y+=(C.L.y-s.y)*.15;s.r+=(C.R.y-s.r)*.15}if(o>.8){s.pk=0;s.y=undefined;return}s.bar=Math.max(d,s.pk||0)/1.6;if(C.now.L&&back(s,Math.max(0,d),.9)){C.cal.drop=clamp(s.pk*.6,.8,1.5);return'Freno de mano listo'}}},
 {h:'Mira a los lados',p:'Gira un poco la cabeza a la izquierda y a la derecha, sin dejar de ver la pantalla.',head:true,run(s){if(nose===null)return;const d=nose-nose0;s.hi=Math.max(s.hi||0,d);s.lo=Math.min(s.lo||0,d);const m=Math.min(s.hi,-s.lo);s.bar=m/.16;if(m>.12&&Math.abs(d)<.08){C.cal.head=clamp(.95/Math.max(.05,m*.85-.07),1.6,5.5);return'Mirada lista'}}}];
let PL=[],pi=0,ps={},pEnd=0,pDone=0;
function pracStep(i){if(i>=PL.length){drive();return}pi=i;ps={};pDone=0;pEnd=now()+(PL[i].t||11);card(PL[i].h,PL[i].p,`Práctica guiada, paso ${i+3} de ${total()}`);bar(0)}
function pracSample(){if(pDone)return;const ok=PL[pi].run(ps);bar(ps.bar||0);if(ok){pDone=now()+.9;$('calib').classList.add('ok');$('ch').textContent=ok;bar(1);ding(3)}}
function pracTick(){const t=now();if(pDone?t>pDone:t>pEnd){if(!pDone){$('ch').textContent='Seguimos con el ajuste normal';$('cp').textContent='Puedes repetir la práctica desde Pausa.';pDone=t+1.4}else pracStep(pi+1)}}
function setLock(l){C.lock=l;$('olock').value=l;$('olockv').textContent=l+'°';store.set('lock',l)}
function drive(){if(mode==='cal'&&!quick){const c=store.get(calKey());if(c){C.cal={...structuredClone(book?Control.DEFBOOK:Control.DEF),...c};C.freshPedals()}}if(mode==='prac'||mode==='cal'&&quick){C.cal.lock=C.lock;store.set(calKey(),C.cal)}olvida();for(const k of['L','R']){MQ[k].on=false;MQ[k].t=0}mode='drive';S.busy=false;C.resetGestures();C.gestures=true;hbWas=false;prepT=0;$('calib').hidden=true;$('camv').classList.remove('gran');$('prep').style.visibility='';sync();if(done){const f=done;done=null;f(true)}}
// ---------- Cada paso de la simulación: manos → mandos del coche ----------
function gestures(){for(const[w,k]of C.events.splice(0)){const p=player,s=k==='L'?-1:1;if(w==='blink'){blinkPrev=p.blink;act(s<0?'KeyQ':'KeyE')}else if(w==='undo'){p.blink=blinkPrev}else if(p.manual)shift(s)}}
function read(dt){if(!S.on||S.busy)return false;const p=player,r=C.read(now(),dt);C.manual=p.manual;gestures();
  input.mouse=r.steer;input.pw=1.25;if(!input.gas)input.kg=0;if(!input.brk)input.kb=0;input.gas=Math.max(input.gas,r.gas);input.brk=Math.max(input.brk,r.brake);input.horn=input.horn||C.horn;
  const hb=!!C.hb;if(hb!==hbWas){hbWas=hb;p.hand=hb}
  // embrague automático: con las dos manos en el volante no se puede pisar
  if(p.manual){const sp=Math.abs(p.v);if(sp<1.5&&(p.cl>.8||!r.gas)||p.gear>1&&sp<p.gear*1.9)input.clutch=true}
  if(!p.engine&&!p.dead&&Math.abs(p.v)<.2&&r.gas>.6&&r.brake>.6){prepT+=dt;if(prepT>.8){prepT=0;$('todo').click();beep(1100,.12,.12,'sine')}}else prepT=0;
  return true}
// Durante el ajuste el coche está parado, pero el volante y la mirada ya responden.
function idle(dt){if(mode==='prac'){pracTick();gestures()}if(S.on){const r=C.read(now(),dt);C.manual=false;input.horn=mode==='prac'&&C.horn;player.steer=r.steer*.45}}
function gaze(dt){let g=0,x=0,y=0,z=0;if(S.on&&headOn&&now()-noseT<.7&&nose!==null){const d=nose-nose0,m=Math.max(0,Math.abs(d)-.07);g=-Math.sign(d)*Math.min(.95,m*(C.cal.head||3.2))*1.3;if(pos&&pos0){const k=.16/Math.max(.12,pos0.s);x=clamp((pos.x-pos0.x)*k*1.1,-.17,.17);y=clamp(-(pos.y-pos0.y)*k,-.08,.08);z=clamp((pos.s/pos0.s-1)*-.35,-.13,.13)}}
  const k=1-Math.exp(-7*dt);S.gz+=(g-S.gz)*k;S.hx+=(x-S.hx)*k;S.hy+=(y-S.hy)*k;S.hz+=(z-S.hz)*k}
// ---------- Manos en el volante del coche ----------
let H=null;
function build(w){H=manosCab(w)}
function show(){if(!H)return;H.g.visible=S.on;if(!S.on)return;cock.wheel.rotation.z=-C.angle;const q=C;for(const[k,v]of[['R',q.gas],['L',q.brake]]){const o=H[k];o.th.rotation.z=o.s*(1.2-1.2*Math.min(1,v*1.6));o.th.scale.y=.92+.12*v;const out=C.now&&C.now[k]&&!book&&C[k].index>.8&&C[k].others<.7;o.ix.scale.x+=((out?1:.01)-o.ix.scale.x)*.4;o.ix.visible=o.ix.scale.x>.1;o.i0.visible=!o.ix.visible;o.h.visible=!(C.hb&&C.hb.k===k)}}
// ---------- Ajustes ----------
function sync(){$('ocam').checked=S.on;$('omanos').hidden=!S.on;$('ohead').checked=headOn&&!S.noHead;$('ktc').setAttribute('aria-pressed',S.on);$('ktc').dataset.lit=S.on?1:0;$('nc').textContent=S.on?book?'Libro':'Manos':'Teclado';for(const v of['auto','aire','libro'])$('v2'+v).checked=opt.vol===v}
{const l=store.get('lock');setLock(l>=30&&l<=100?l:60)}
$('olock').addEventListener('input',e=>setLock(+e.target.value));$('ohead').addEventListener('change',e=>{headOn=e.target.checked;store.set('head',headOn)});
$('clibro').onclick=()=>{if(mode==='busca')elige(true,!(C.now&&C.now.L&&C.now.R))};$('cvacio').onclick=()=>{if(mode==='busca')elige(false,!(C.now&&C.now.L&&C.now.R))};
for(const v of['auto','aire','libro'])$('v2'+v).addEventListener('change',()=>{opt.vol=v;save();if(S.on){if(v!=='aire')cargaLibro();setPause(false);busca()}});
$('cnext').onclick=()=>pracStep(pi+1);$('cskip').onclick=drive;$('ckeys').onclick=()=>{opt.mando='teclas';save();stop('Conduces con el teclado. Vuelve a la cámara con la tecla C.')};
let asked=null;try{asked=sessionStorage.getItem('volante.ask');sessionStorage.removeItem('volante.ask')}catch(e){}
return Object.defineProperties(S,Object.getOwnPropertyDescriptors({start,stop,calibrate,read,idle,gaze,build,show,sync,asked,onHands,onFace,drive,get mode(){return mode},get frames(){return frames},get lag(){return lag},get book(){return book},get dedos(){return dedos()},get lib(){return B},get workers(){return[!!hands,face&&face.worker]}}))})();
