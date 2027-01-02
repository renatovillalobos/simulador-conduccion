// ===== Red: sala con código, estado suave de cada jugador, avisos que no se pierden y relevo del que manda =====
// Cada jugador publica un solo objeto (máx. 4 KB): v versión, o orden, t reloj, p estado, w mundo, e avisos, k acuses, m ficha.
const A91='#$%&()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwxyz{|}~! ',D91=(()=>{const a=new Int16Array(128).fill(0);for(let i=0;i<91;i++)a[A91.charCodeAt(i)]=i;return a})();
const e91=(n,l)=>{n=Math.max(0,Math.min(91**l-1,Math.round(n)));let s='';for(let i=0;i<l;i++){s=A91[n%91]+s;n=Math.floor(n/91)}return s},d91=(s,i,l)=>{let n=0;for(let k=0;k<l;k++)n=n*91+(D91[s.charCodeAt(i+k)]||0);return n};
const ex3=v=>e91((v+18000)*20,3),dx3=(s,i)=>d91(s,i,3)/20-18000,eh2=h=>e91(mod(h,TAU)/TAU*8280,2),dh2=(s,i)=>d91(s,i,2)/8280*TAU;
const HZ=15,MAXJ=8;
const RED={on:0,R:null,cod:'',P:new Map(),o:0,ev:[],n:0,k:{},m:null,yo:'',ult:-1,fin:null,caida:0,rx:{},est:0,bytes:0,hoy:()=>performance.now()};
const redMia=q=>q.isMe&&q.sameTab;
async function redEntra(cod,ficha,creo){RED.err='';let R=null;try{R=window.claude&&claude.use?await claude.use('room'):null}catch(e){}
  if(!R){RED.err=window.WEB?'No puedo conectar con el servidor. Prueba otra vez.':'Aquí no se puede jugar con otros. Abre el juego desde su enlace, con tu sesión de Claude iniciada.';return false}
  let r;try{r=await R.join('smadrid-'+cod.toLowerCase())}catch(e){RED.err='No he podido entrar en la sala. Prueba otra vez.';return false}
  Object.assign(RED,{R:r,G:R,cod,on:1,P:new Map(),ev:[],n:0,k:{},m:ficha,ult:-1,t0:RED.hoy(),o:creo?1:Date.now()%1e12+10,w:'',caida:0,est:0});
  RED.fin=r.onPeers?r.onPeers(()=>redLee(),()=>{RED.caida=1}):null;redLee();redManda(null,1);
  // se espera un momento para ver quién hay
  for(let i=0;i<(creo?12:40);i++){await new Promise(q=>setTimeout(q,150));redLee();if(RED.P.size&&i>3)break}
  const L=[...RED.P.values()];if(!creo&&!L.length){redSale();RED.err='No hay nadie en la sala '+cod+'. Comprueba el código.';return false}
  if(L.length>=MAXJ){redSale();RED.err='La sala '+cod+' ya tiene '+MAXJ+' personas.';return false}
  if(L.some(a=>a.v&&a.v!==VRED)){redSale();RED.err='Tu amigo tiene otra versión del juego. Recargad los dos la página.';return false}return true}
const VRED=3;
function redSale(){if(!RED.on)return;RED.on=0;try{RED.fin&&RED.fin()}catch(e){}try{const p=RED.R.leave();p&&p.catch&&p.catch(()=>{})}catch(e){}RED.R=null;RED.P.clear();RED.ev=[];RED.k={}}
// ----- recibir -----
function redLee(){if(!RED.R)return;let L=[];try{L=RED.R.peers()}catch(e){return}const n=RED.hoy(),viv=new Set();for(const q of L){if(redMia(q)){RED.yo=q.peer;continue}const d=q.presence;if(!d||!d.v||typeof d.t!=='number')continue;let A=RED.P.get(q.peer);if(!A&&RED.ido&&RED.ido.get(q.peer)===d.t)continue;viv.add(q.peer);
    if(!A){A={id:q.peer,B:[],ev:-1,off:1e18,dl:140,jit:0,ult:n,v:d.v,nac:n,of:[]};RED.P.set(q.peer,A)}if(d===A.d)continue;A.d=d;A.o=+d.o||1e13;A.h=d.h?1:0;if(d.m)A.m=d.m;if(d.t===A.t)continue;
    const vi=A.t!==undefined&&d.t<A.t-2000;if(vi){A.B.length=0;A.off=1e18;A.of.length=0}A.t=d.t;A.ult=n;
    // reloj del otro: la menor diferencia vista en los últimos segundos
    const o=n-d.t;A.of.push([n,o]);while(A.of.length>1&&n-A.of[0][0]>9000)A.of.shift();A.off=Math.min(...A.of.map(q=>q[1]));const ex=o-A.off;A.jit+=(ex-A.jit)*(ex>A.jit?.35:.03);A.dl+=(clamp(1000/HZ*1.6+A.jit*1.35,85,420)-A.dl)*.08;
    if(Array.isArray(d.p)&&d.p.length>5&&d.p.every(v=>typeof v!=="number"?v!==null:isFinite(v)&&Math.abs(v)<1e12)){A.B.push({t:d.t,p:d.p});if(A.B.length>12)A.B.shift()}
    if(d.s&&RED.alVoz)RED.alVoz(A,d.s);
    if(typeof d.w==='string'&&d.w&&d.w!==A.w){A.w=d.w;A.wt=n;if(RED.alMundo)RED.alMundo(A,d.w)}
    if(d.k&&RED.yo&&d.k[RED.yo]!==undefined)A.ac=+d.k[RED.yo];
    if(Array.isArray(d.e))for(const e of d.e){if(!Array.isArray(e)||!(+e[0]>A.ev))continue;if(A.ev<0&&!A.oye){}A.ev=+e[0];if(e[1]&&e[1]!==RED.yo)continue;if(RED.alAviso)try{RED.alAviso(A,String(e[2]),e.slice(3))}catch(x){console.warn('aviso',x)}}
    RED.k[q.peer]=A.ev}
  for(const[id,A]of RED.P)if(!viv.has(id)&&n-A.ult>700||n-A.ult>9000){RED.P.delete(id);delete RED.k[id];(RED.ido=RED.ido||new Map()).set(id,A.t);if(RED.alIrse)RED.alIrse(A)}}
// ----- quién manda: el que lleva más tiempo en la sala -----
const redVivo=(A,ms=RED.sp!==undefined&&RED.m&&RED.m.md==='p'?4200:2200)=>RED.hoy()-A.ult<ms;
function redOrden(){const L=[{id:RED.yo,o:RED.o,h:typeof document!=='undefined'&&document.hidden?1:0,yo:1}];for(const A of RED.P.values())if(redVivo(A))L.push(A);return L.sort((a,b)=>(a.h||0)-(b.h||0)||a.o-b.o||(a.id<b.id?-1:1))}
const redJefe=()=>redOrden()[0],redMando=()=>!RED.on||!!redJefe().yo;
// ----- avisos: se repiten hasta que todos dicen que los han visto -----
function redAvisa(tipo,...d){if(RED.on)RED.ev.push([++RED.n,0,tipo,...d]),RED.ev.length>60&&RED.ev.shift()}
function redA(id,tipo,...d){if(RED.on)RED.ev.push([++RED.n,id,tipo,...d]),RED.ev.length>60&&RED.ev.shift()}
function redManda(p,ya){if(!RED.on||!RED.R)return;const n=RED.hoy();if(!ya&&n-RED.ult<1000/HZ-4)return;RED.ult=n;
  for(let i=RED.ev.length-1;i>=0;i--){const e=RED.ev[i];if(!e.t)Object.defineProperty(e,'t',{value:n,enumerable:false});let ok=n-e.t>9000;if(!ok){ok=true;for(const A of RED.P.values())if(redVivo(A,8000)&&(!e[1]||e[1]===A.id)&&!((A.ac??-1)>=e[0])){ok=false;break}if(!RED.P.size)ok=n-e.t>400}if(ok)RED.ev.splice(i,1)}
  const e=[];let l=0;for(const q of RED.ev){const s=JSON.stringify(q).length;if(l+s>900)break;l+=s;e.push(q.slice())}
  const o={v:VRED,o:RED.o,t:Math.round(n),p:p||RED.p||[],w:RED.w||'',e,k:RED.k,m:RED.m,h:typeof document!=='undefined'&&document.hidden?1:0};const pesa=()=>{const s=JSON.stringify(o);return s.length+(s.match(/[^\x00-\x7f]/g)||[]).length*2},vz=RED.voz&&RED.voz();o.s=vz||null;RED.p=o.p;RED.bytes=pesa();
  if(RED.bytes>4000&&o.s){o.s=o.s.slice(-2);RED.bytes=pesa()}
  if(RED.bytes>4000){o.w='';RED.bytes=pesa()}
  try{const r=RED.R.presence(o);r&&r.catch&&r.catch(()=>{RED.fallo=(RED.fallo||0)+1})}catch(x){}}
// ----- posición suave: se dibuja un poco en el pasado, entre dos datos reales; si falta uno, se sigue la marcha un instante -----
function redMira(A,out,ix){const B=A.B;if(!B.length)return null;const t=(RED.rel||RED.hoy())-A.off-A.dl;let i=B.length-1;while(i>0&&B[i].t>t)i--;const a=B[i],b=B[i+1];if(b&&b.t>a.t){const k=clamp((t-a.t)/(b.t-a.t),0,1);return[a.p,b.p,k,0]}return[a.p,a.p,0,clamp((t-a.t)/1000,0,.35)]}
// ----- estado de la conexión: 0 bien, 1 floja, 2 cortada -----
function redEstado(){if(!RED.on)return 0;const G=RED.R;try{if(G.connected&&!G.connected()||RED.G&&RED.G.connected&&!RED.G.connected())return 2}catch(e){}const n=RED.hoy();let mal=0,tot=0;for(const A of RED.P.values()){tot++;if(n-A.ult>900)mal+=2;else if(A.jit>170)mal++}return tot&&mal>=tot*2?2:mal?1:0}
