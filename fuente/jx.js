// ===== La segunda parte se baja solo al abrir la ventana del juego =====
const J2={st:0,p:null};
MIS.extremo={n:'Modo extremo',d:'Una sola vida. Cada minuto, más difícil. Un jefe cada tres'};
function cargaJ2(){return J2.p||(J2.p=(async()=>{const u=new URL('j2.js',document.baseURI).href;for(let i=0;i<3&&!J2.ini;i++)try{const r=await fetch(u);if(!r.ok)throw 0;const s=document.createElement('script');s.textContent=await r.text();document.head.append(s)}catch(e){await new Promise(q=>setTimeout(q,500))}if(!J2.ini)await new Promise(q=>{const s=document.createElement('script');s.src=u;s.onload=s.onerror=q;document.head.append(s)});if(!J2.ini){J2.p=null;return 0}J2.st=1;return 1})())}
{const p0=portadaJ;portadaJ=()=>{p0();cargaJ2().then(()=>{if(J2.menu&&$('jgm'))J2.menu()})}}
{const j0=juega;let oc=0;juega=async k=>{if(!J2.st){if(oc)return;oc=1;msg('Preparando…');const r=await cargaJ2();oc=0;if(!r&&CA.mis==='extremo')CA.mis='locura'}return juega2(k,j0)}}
async function juega2(k,j0){await j0(k);if(J2.ini)J2.ini()}
