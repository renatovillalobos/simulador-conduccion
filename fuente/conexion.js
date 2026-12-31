// ===== Salas fuera de Claude: un servidor pequeño para encontrarse y conexión directa entre navegadores cuando se puede =====
window.WEB=1;(()=>{const ID=Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>(b%36).toString(36)).join('')+Date.now().toString(36).slice(-6);
const ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}];
async function entra(nm){nm=String(nm).toLowerCase();const P=new Map(),cb=new Set();let ws=null,vivo=1,esp=400,n=0,mio={},avisa=0,tws=0,t0=Date.now(),snap=null;
  const peers=()=>snap||(snap=[{peer:ID,isMe:true,sameTab:true,kind:'viewer',presence:mio},...[...P.values()].filter(q=>q.p).map(q=>({peer:q.id,isMe:false,sameTab:false,kind:'viewer',guest:true,presence:q.p}))]);
  const cambio=()=>{snap=null;if(avisa||!vivo)return;avisa=1;setTimeout(()=>{avisa=0;if(vivo)for(const f of cb)try{f({peers:peers()})}catch(e){}},0)};
  const cuelga=q=>{try{q.dc&&q.dc.close()}catch(e){}try{q.pc&&q.pc.close()}catch(e){}q.dc=q.pc=null},fuera=q=>{cuelga(q);P.delete(q.id);cambio()};
  const va=q=>!!q.dc&&q.dc.readyState==='open',manda=o=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify(o))};
  const pon=id=>{let q=P.get(id);if(!q){if(P.size>12)return null;q={id,n:-1,v:Date.now(),p:null,pc:null,dc:null,re:0};P.set(id,q);if(Object.keys(mio).length)manda({n,p:mio});if(ID<id)llama(q)}return q};
  const llega=(id,m)=>{if(id===ID||!m)return;const q=pon(id);if(!q)return;q.v=Date.now();if(m.n<=q.n)return;q.n=m.n;if(m.p&&typeof m.p==='object'&&!Array.isArray(m.p)){q.p=m.p;cambio()}};
  // conexión directa: la inicia siempre el mismo de los dos
  const RTC=()=>window.RTCPeerConnection&&!window.SINRTC;
  function linea(q){cuelga(q);const pc=q.pc=new RTCPeerConnection({iceServers:ICE});q.ic=[];pc.onicecandidate=e=>{if(e.candidate)manda({a:q.id,d:{c:e.candidate.toJSON()}})};pc.ondatachannel=e=>canal(q,e.channel);pc.onconnectionstatechange=()=>{if(q.pc===pc&&pc.connectionState==='failed'){cuelga(q);if(ID<q.id&&++q.re<4)setTimeout(()=>{if(vivo&&P.get(q.id)===q&&!q.pc)llama(q)},4000*q.re)}};return pc}
  function canal(q,dc){q.dc=dc;dc.onmessage=e=>{try{llega(q.id,JSON.parse(e.data))}catch(x){}};dc.onclose=()=>{if(q.dc===dc)q.dc=null}}
  async function llama(q){if(!RTC())return;try{const pc=linea(q);canal(q,pc.createDataChannel('j',{ordered:false,maxRetransmits:0}));await pc.setLocalDescription(await pc.createOffer());manda({a:q.id,d:{s:pc.localDescription.toJSON()}})}catch(e){}}
  async function senal(id,d){const q=pon(id);if(!q||!RTC())return;try{if(d.s){const of=d.s.type==='offer',pc=of?linea(q):q.pc;if(!pc)return;await pc.setRemoteDescription(d.s);const L=q.ic||[];q.ic=null;for(const c of L)await pc.addIceCandidate(c).catch(()=>{});if(of){await pc.setLocalDescription(await pc.createAnswer());manda({a:id,d:{s:pc.localDescription.toJSON()}})}}else if(d.c&&q.pc){if(q.ic)q.ic.push(d.c);else await q.pc.addIceCandidate(d.c).catch(()=>{})}}catch(e){}}
  function abre(){if(!vivo)return;let w;try{w=ws=new WebSocket(`${location.protocol==='https:'?'wss':'ws'}://${location.host}/api/ws?s=${encodeURIComponent(nm)}&i=${ID}`)}catch(e){setTimeout(abre,2000);return}
    w.onopen=()=>{esp=400;if(Object.keys(mio).length)manda({n,p:mio})};
    w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}if(!m||typeof m.i!=='string')return;if(m.x){const q=P.get(m.i);if(q){if(m.x===2)fuera(q);else if(!va(q))q.v=Math.min(q.v,Date.now()-3500)}}else if(m.d)senal(m.i,m.d);else llega(m.i,m)};
    // Vercel corta cada 5 minutos: se vuelve a entrar solo
    w.onclose=()=>{if(ws===w&&vivo){ws=null;setTimeout(abre,esp);esp=Math.min(5000,esp*1.8)}}}
  abre();for(let i=0;i<100&&!(ws&&ws.readyState===1);i++)await new Promise(r=>setTimeout(r,100));
  if(!(ws&&ws.readyState===1)){vivo=0;try{ws&&ws.close()}catch(e){}throw Error('sin conexión')}
  let sol=0;const reloj=setInterval(()=>{const h=Date.now();for(const q of[...P.values()])if(h-q.v>7000)fuera(q);
    // si al entrar no aparece nadie, se prueba otra vez por si el servidor nos puso en otra máquina
    if(!P.size&&h-t0<9000&&++sol%4===3&&ws&&ws.readyState===1){const w=ws;w.onclose=null;w.close();abre()}},500);
  return{peers,connected:()=>!!(ws&&ws.readyState===1)||[...P.values()].some(va),directas:()=>[...P.values()].filter(va).length,
    onPeers:f=>{cb.add(f);cambio();return()=>cb.delete(f)},
    presence:async o=>{mio={...mio,...o};for(const k in mio)if(mio[k]===null)delete mio[k];snap=null;const t=JSON.stringify({n:++n,p:mio});const falta=[];for(const q of P.values()){if(va(q)&&q.dc.bufferedAmount<65536)try{q.dc.send(t);continue}catch(e){}falta.push(q.id)}
      const h=Date.now();if(ws&&ws.readyState===1&&ws.bufferedAmount<131072){if(falta.length===P.size&&P.size||h-tws>1000){tws=h;ws.send(t)}else for(const a of falta)manda({a,n,p:mio})}},
    leave:async()=>{manda({x:1});vivo=0;clearInterval(reloj);for(const q of P.values())cuelga(q);P.clear();cb.clear();try{ws&&ws.close()}catch(e){}}}}
const sala={join:async nm=>window.__r=await entra(nm),connected:()=>true};window.claude={use:async n=>n==='room'?sala:null}})();
