// ===== El menú sale enseguida: lo demás se prepara mientras tanto, y si pulsas antes de tiempo se te espera =====
let PIC='';function pintaC(t,f){DAT.fase=t;DAT.fr=f;pintaPr()}
const mbT=n=>(n/1e6).toFixed(1).replace('.',',')+' MB';
// una sola barra: bajar (6 partes de 10), preparar (2) y levantar las calles (2)
function avance(){const q=DAT.tot?Math.min(1,DAT.got/DAT.tot):0;return DAT.listo?DAT.fr||0:DAT.fase?.8+.2*(DAT.fr||0):q*.6+(DAT.pre||0)*.2}
function pintaPr(){const f=avance(),p=Math.min(99,Math.floor(f*100)),fa=Math.max(0,DAT.tot-DAT.got),t=DAT.fase||(fa>2e5?`Bajando Madrid… faltan ${mbT(fa)}`:'Preparando Madrid'),k=t+p;if(k===PIC)return;PIC=k;for(const id of['carga','prog']){const e=$(id);if(!e||e.hidden)continue;let b=e.querySelector('.bp');if(!b){e.replaceChildren();b=document.createElement('div');b.className='bp';b.append(document.createElement('span'),document.createElement('i'));b.setAttribute('role','progressbar');b.setAttribute('aria-valuemin',0);b.setAttribute('aria-valuemax',100);e.append(b)}b.firstChild.textContent=`${t} · ${p} %`;b.lastChild.style.setProperty('--p',p+'%');b.setAttribute('aria-valuenow',p)}}
{const s=document.createElement('style');s.textContent=`.bp{width:min(420px,84vw);text-align:left;font-weight:600}.bp i{display:block;height:8px;margin-top:10px;border-radius:5px;background:linear-gradient(90deg,#ffc72c var(--p,0%),#ffffff2e var(--p,0%))}#prog{margin:2px 0 14px}#prog .bp{font-size:15px;width:min(420px,100%)}#prog .bp i{height:6px;margin-top:6px}html.sin3d #menu,html.sin3d body{background:#06203f}html.sin3d #c{visibility:hidden}#menu{transition:background .8s}`;document.head.append(s);
document.documentElement.classList.add('sin3d');const d=document.createElement('div');d.id='prog';$('rapnota').after(d);$('carga').hidden=true;pintaPr()}
let listoOK;DAT.fin=new Promise(r=>listoOK=r);const relP=setInterval(pintaPr,200);
async function espera(){if(DAT.listo)return;DAT.cola=1;$('carga').hidden=false;PIC='';pintaPr();await DAT.fin}
function pronto(){DAT.listo=true;DAT.pre=1;DAT.fase='';clearInterval(relP);$('carga').hidden=true;const p=$('prog');if(p)p.remove();document.documentElement.classList.remove('sin3d');DAT.ms=performance.now();listoOK();setTimeout(despues,1500)}
// lo que no hacía falta para empezar: los coches con todo su detalle, y limpiar lo viejo del almacén
async function despues(){const calma=()=>new Promise(r=>typeof requestIdleCallback==='function'?requestIdleCallback(()=>r(),{timeout:900}):setTimeout(r,120));
  try{const X=await traeP('vehx');for(const k in X){await calma();VEH[k]=X[k];const g=GEO[k];if(!g||!g.det)continue;const n=vehGeo(k);for(const q of['paint','glass','trim','int','hl','tl','drv']){const a=g[q],b=n[q];if(!a||!b||a===b)continue;a.dispose();for(const h in a.attributes)if(!b.attributes[h])a.deleteAttribute(h);for(const h in b.attributes)a.setAttribute(h,b.attributes[h]);a.setIndex(b.index);a.boundingSphere=a.boundingBox=null;a.computeBoundingSphere()}}}catch(e){console.warn('detalle',e)}
  try{const C=await almacen();if(C){const V=new Set(Object.keys(MANI).map(urlD));for(const r of await C.keys())if(!V.has(r.url))C.delete(r)}}catch(e){}}
begin=(b=>async(...a)=>{await espera();return b(...a)})(begin);
juega=(b=>async(...a)=>{await espera();return b(...a)})(juega);
window.LST=1;{const q=window.PRE&&$(window.PRE);if(q)setTimeout(()=>q.click(),0)}
