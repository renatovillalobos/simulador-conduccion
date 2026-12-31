// ===== Móvil: se detecta por la pantalla táctil y todo pesa menos =====
const MOV=typeof matchMedia!=='undefined'&&matchMedia('(pointer:coarse)').matches;if(MOV)document.documentElement.classList.add('mov');

// Si el juego se cierra solo (el móvil se queda sin memoria), la siguiente vez arranca más ligero: 1, ligero; 2, muy ligero
let LIG=0,CAIDO=0;const lsM=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k)||'';localStorage.setItem(k,v)}catch(e){}return''};
if(MOV){LIG=clampL(+lsM('mvLig')||0);if(lsM('mvVivo')){CAIDO=1;LIG=clampL(LIG+1);lsM('mvLig',LIG)}const v=()=>lsM('mvVivo',document.hidden?'':'1');v();document.addEventListener('visibilitychange',v);addEventListener('pagehide',()=>lsM('mvVivo',''));addEventListener('pageshow',v)}
function clampL(n){return Math.max(0,Math.min(2,n|0))}
// un fallo del juego en el móvil se enseña con sus palabras, en vez de dejar la pantalla parada
if(MOV){let n=0;const ve=t=>{t=String(t||'').slice(0,220);if(!t||/ResizeObserver|Script error|AbortError|NotAllowed|play\(\)|fetch|Load failed/i.test(t)||++n>1)return;const d=document.createElement('div');d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:99;background:#7d1613;color:#fff;border-radius:12px;padding:12px 14px;font:600 14px/1.35 Arial;display:flex;gap:12px;align-items:center';const p=document.createElement('span');p.style.flex='1';p.textContent='Algo ha fallado en este móvil. Haz una captura y mándala: '+t;const b=document.createElement('button');b.type='button';b.textContent='Cerrar';b.style.cssText='min-height:44px;padding:0 14px;border-radius:10px;border:1px solid #fff;background:none;color:#fff;font:inherit';b.onclick=()=>d.remove();d.append(p,b);document.body.append(d)};
addEventListener('error',e=>e.message&&ve(e.message+' ('+(e.lineno||0)+':'+(e.colno||0)+')'));addEventListener('unhandledrejection',e=>ve(e.reason&&(e.reason.message||e.reason)))}
