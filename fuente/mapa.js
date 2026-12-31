// mapa del menú: barrios hechos y por construir, y puntos de salida
const MAPA=(()=>{const svg=$('mapa'),info=$('mapinfo'),NS='http://www.w3.org/2000/svg',esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.append(e);return e};
const VS={sim:[-7400,-8100,16200,15300],todo:[-16400,-25400,14800,11300]};let W=0,H=0,k=.1,cx=0,cy=0,vista='sim',sel=null,hov=null,sug=0;
const defs=el('defs',{},svg),pat=el('pattern',{id:'mray',width:9,height:9,patternUnits:'userSpaceOnUse'},defs);el('path',{d:'M-2 11L11 -2M-2 2L2 -2M7 11L11 7',class:'mr'},pat);
const G=el('g',{},svg),gd=el('g',{},G),gb=el('g',{},G);
for(const d of MAPD.d)el('path',{d:d[4],class:'mb'},gd);
for(const b of MAPD.b)b.p=el('path',{d:b[7],class:'mb'},gb);
el('path',{d:MAPD.c,class:'mc'},G);el('path',{d:MAPD.v,class:'mv'},G);
let r1='',r2='';for(const e of edges){const s=e.S;let p='M'+Math.round(s[0][0])+' '+Math.round(s[0][1])+'L';for(let i=1;i<s.length;i++)p+=Math.round(s[i][0])+' '+Math.round(s[i][1])+' ';if(e.lim>50)r2+=p;else r1+=p}
const c1=el('path',{d:r1,class:'ms'},G),c2=el('path',{d:r2,class:'ms m30'},G),lim=el('path',{d:MAPD.b.map(b=>b[7]).join(''),class:'ml'},G),limd=el('path',{d:MAPD.d.map(b=>b[4]).join(''),class:'ml md'},G),L=el('g',{},svg);
const pins=[...document.querySelectorAll('#menu input[name=sitio]')].map(i=>{const[e,n,s]=salida(START[i.value]);if(!e)return null;const l=e.lanes[n],q=s<0?Math.max(6,l.len+s):s;let j=0;while(j<l.cum.length-1&&l.cum[j]<q)j++;return{i,k:i.value,n:i.nextElementSibling.textContent,x:l.pts[j][0],y:l.pts[j][1]}}).filter(Boolean);
for(const p of pins)p.i.addEventListener('change',()=>elige(p.k));
const X=x=>(x-cx)*k+W/2,Y=y=>(y-cy)*k+H/2,ancho=(t,f)=>t.length*f*.56;
const fit=v=>{const b=VS[v];cx=(b[0]+b[2])/2;cy=(b[1]+b[3])/2;return Math.min(W/(b[2]-b[0]),H/(b[3]-b[1]))};
function pinta(){if(!W)return;G.setAttribute('transform',`translate(${W/2-cx*k} ${H/2-cy*k}) scale(${k})`);pat.setAttribute('patternTransform',`scale(${1/k})`);
  const lejos=k<.036,muy=k<.03;gd.style.display=limd.style.display=lejos?'':'none';gb.style.display=lim.style.display=lejos?'none':'';c1.style.strokeWidth=muy?.6:Math.min(5,Math.max(1,k*13));c2.style.strokeWidth=muy?1.6:Math.min(9,Math.max(2,k*22));
  const caja=[],f=W<520?12:14;let h='';const libre=(x,y,w,a)=>{const b=[x-w/2-3,y-a/2-1,x+w/2+3,y+a/2+1];if(b[0]<2||b[2]>W-2||b[1]<2||b[3]>H-2)return 0;for(const c of caja)if(b[0]<c[2]&&b[2]>c[0]&&b[1]<c[3]&&b[3]>c[1])return 0;caja.push(b);return 1};
  const rot=(n,x,y,c,r,ff)=>{const pal=n.split(' '),ops=[[n]];if(pal.length>1){let m=1,be=1e9;for(let i=1;i<pal.length;i++){const d=Math.max(pal.slice(0,i).join(' ').length,pal.slice(i).join(' ').length);if(d<be){be=d;m=i}}ops.push([pal.slice(0,m).join(' '),pal.slice(m).join(' ')])}if(r&&ancho(n,ff)>r*2.1)ops.reverse();
    for(const o of ops){const w=Math.max(...o.map(t=>ancho(t,ff)));if(r&&w>r*2.9)continue;for(const dy of[0,ff,-ff]){if(libre(x,y+dy,w,o.length*ff*1.08)){h+=`<text class="${c}" style="font-size:${ff}px" x="${x}" y="${y+dy-(o.length-1)*ff*.54+ff*.36}">${o.map((t,i)=>`<tspan x="${x}" dy="${i?ff*1.08:0}">${esc(t)}</tspan>`).join('')}</text>`;return}}}};
  const s=pins.find(p=>p.k===sel),vivo=hov||s;
  if(vivo){const w=ancho(vivo.n,15)+22,x=Math.max(w/2+4,Math.min(W-w/2-4,X(vivo.x))),y0=Y(vivo.y),y=y0<46?y0+30:y0-28;if(y0>-9&&y0<H+9&&X(vivo.x)>-9&&X(vivo.x)<W+9){caja.push([x-w/2,y-14,x+w/2,y+14]);vivo.t=[x,y,w]}else vivo.t=0}
  if(s)caja.push([X(s.x)-12,Y(s.y)-12,X(s.x)+12,Y(s.y)+12]);
  if(!muy)for(const p of pins)if(p!==s)h+=`<circle class="mp" cx="${X(p.x)}" cy="${Y(p.y)}" r="${W<520?3.6:5}"/>`;
  if(!muy)for(const[n,x,y]of[['M-30',2560,-300],['M-30',760,2760],['A-3',2950,1330]]){const a=X(x),b=Y(y),w=n.length*8+10;if(libre(a,b,w,18))h+=`<rect class="mt" x="${a-w/2}" y="${b-10}" width="${w}" height="20" rx="4"/><text class="mtt" x="${a}" y="${b+5}">${n}</text>`}
  if(muy){const y=Y(1000),x=X(700);caja.push([x-48,y-44,x+48,y+44])}
  if(lejos)for(const d of[...MAPD.d].sort((a,b)=>b[3]-a[3]))rot(d[0],X(d[1]),Y(d[2]),'mx',d[3]*k*1.7,f-1);
  else for(const b of[...MAPD.b].sort((a,b)=>b[2]-a[2]||b[6]-a[6]))rot(b[0],X(b[4]),Y(b[5]),b[3]?'mh':'mx',b[6]*k*(b[3]?2:1.35),b[2]===2?f:f-1);
  if(s)h+=`<circle class="mp on" cx="${X(s.x)}" cy="${Y(s.y)}" r="9"/>`;
  if(vivo&&vivo.t){const[x,y,w]=vivo.t;h+=`<rect class="mg" x="${x-w/2}" y="${y-14}" width="${w}" height="28" rx="7"/><text class="mgt" x="${x}" y="${y+5.5}">${esc(vivo.n)}</text>`}
  L.innerHTML=h}
function elige(v,di=1){sel=v;const p=pins.find(q=>q.k===v);if(!p)return;hov=null;if(di)info.textContent='Empiezas en '+p.n+'.';if(W&&(X(p.x)<20||X(p.x)>W-20||Y(p.y)<20||Y(p.y)>H-20)){cx=p.x;cy=p.y}pinta()}
const EST=['por construir','empezado, falta una parte','hecho'];
const cerca=(x,y,r)=>{let b=r,q=null;if(k>=.03)for(const p of pins){const d=Math.hypot(X(p.x)-x,Y(p.y)-y);if(d<b){b=d;q=p}}return q};
const en=(x,y,A,f)=>{const m=G.getScreenCTM().inverse(),r=svg.getBoundingClientRect(),q=new DOMPoint(x+r.left,y+r.top).matrixTransform(m);return[...f.children].findIndex(p=>p.isPointInFill(q))};
const pos=e=>{const r=svg.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
let dr=null,mv=0;const zoom=(f,x=W/2,y=H/2)=>{const n=Math.max(Math.min(fit0('todo'),.02),Math.min(.9,k*f)),a=(x-W/2)/k+cx,b=(y-H/2)/k+cy;k=n;cx=a-(x-W/2)/k;cy=b-(y-H/2)/k;vista='';boton();pinta()},fit0=v=>{const b=VS[v];return Math.min(W/(b[2]-b[0]),H/(b[3]-b[1]))};
const boton=()=>{for(const b of document.querySelectorAll('[data-vista]'))b.setAttribute('aria-pressed',b.dataset.vista===vista);svg.style.touchAction=vista?'pan-y':'none'};
svg.addEventListener('pointerdown',e=>{dr=[e.clientX,e.clientY,cx,cy];mv=0});
svg.addEventListener('pointermove',e=>{if(dr){const a=e.clientX-dr[0],b=e.clientY-dr[1];if(mv||Math.hypot(a,b)>6){if(!mv)try{svg.setPointerCapture(e.pointerId)}catch(_){}mv=1;cx=dr[2]-a/k;cy=dr[3]-b/k;if(e.pointerType==='mouse'){vista='';boton()}pinta()}return}if(e.pointerType==='mouse'){const h=cerca(...pos(e),14);if(h!==hov){hov=h;svg.style.cursor=h?'pointer':'grab';pinta()}}});
svg.addEventListener('pointerup',e=>{const m=mv,d=dr;dr=null;mv=0;if(m||!d)return;const[x,y]=pos(e),p=cerca(x,y,e.pointerType==='mouse'?14:26);if(p){p.i.checked=true;p.i.dispatchEvent(new Event('change',{bubbles:true}));return}
  if(k<.036){const i=en(x,y,0,gd);if(i>=0){const n=MAPD.d[i][0],b=MAPD.b.filter(q=>q[1]===n),a=b.filter(q=>q[2]).length;info.textContent=n+': '+(a?'hay zonas hechas. Acércate para verlas.':'por construir.')}}
  else{const i=en(x,y,0,gb);if(i>=0){const b=MAPD.b[i];info.textContent=`${b[0]} (${b[1]}): ${EST[b[2]]}.`}}});
svg.addEventListener('pointercancel',()=>{dr=null;mv=0});svg.addEventListener('pointerleave',()=>{if(hov){hov=null;pinta()}});
svg.addEventListener('wheel',e=>{if(!e.ctrlKey&&vista==='todo'&&e.deltaY>0)return;e.preventDefault();zoom(Math.exp(-e.deltaY*.0016),...pos(e))},{passive:false});
for(const b of document.querySelectorAll('[data-vista]'))b.onclick=()=>{vista=b.dataset.vista;k=fit(vista);boton();pinta()};
$('mmas').onclick=()=>zoom(1.6);$('mmen').onclick=()=>zoom(1/1.6);
new ResizeObserver(()=>{const w=svg.clientWidth,h=svg.clientHeight;if(!w||w===W&&h===H)return;W=w;H=h;if(vista)k=fit(vista);pinta()}).observe(svg);boton();
{const n=q=>MAPD.b.filter(b=>b[2]===q).length;$('mapcuenta').textContent=`${n(2)} barrios hechos y ${n(1)} empezados. El resto de Madrid está por construir.`}
elige(opt.sitio);return{elige}})();
