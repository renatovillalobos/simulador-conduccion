// ===== Recorrido ideal y conductor automático: lo usa el profesor para enseñar, y las pruebas =====
const KMAX=Math.tan(.58)/2.6;
// puntos cada 5 cm del eje de atrás: x,y,h,k (curva), d (sentido), sg (tramo)
function idealDe(P){const I=IDEAL[P.k]&&IDEAL[P.k][P.nv];if(!I)return null;const R=[];let[x,y,h]=I.i;const N=Math.round(9/.05);for(let i=N;i>0;i--)R.push({x:x-Math.sin(h)*i*.05,y:y-Math.cos(h)*i*.05,h,k:0,d:1,sg:-1});
 I.m.forEach(([l,s],j)=>{const d=Math.sign(l),n=Math.round(Math.abs(l)/.05),k=s*KMAX;for(let i=0;i<n;i++){const hm=h+k*d*.025;R.push({x,y,h,k,d,sg:j});x+=Math.sin(hm)*d*.05;y+=Math.cos(hm)*d*.05;h+=k*d*.05}});const u=I.m[I.m.length-1];R.push({x,y,h,k:0,d:Math.sign(u[0]),sg:I.m.length-1});R.seg=I.m;return R}
const eje=(x,y,h)=>[x-Math.sin(h)*1.3,y-Math.cos(h)*1.3];
// qué punto del recorrido toca: busca hacia delante sin saltarse los cambios de sentido
function avanza(R,i,me,at=.3){const[x,y]=eje(me.x,me.y,me.h);let b=1e9,j=i;for(let k=Math.max(0,i-16);k<Math.min(R.length,i+90);k++){if(k>i&&R[k].d!==R[i].d)break;const q=R[k],d=hyp(q.x-x,q.y-y)+Math.abs(wrap(q.h-me.h))*.9;if(d<b){b=d;j=k}}return[j,b]}
const cuspide=(R,i)=>{let k=i;while(k<R.length-1&&R[k+1].d===R[i].d)k++;return k};
// piloto: pone volante, gas y freno para seguir el recorrido
function piloto(R,o={}){const B={i:0,I:0,fin:0,esp:0,v:o.v||.85};B.paso=(dt)=>{const p=player,me=yoL(),v=Math.abs(p.v);input.gas=input.brk=0;input.st=0;input.pw=1;input.kg=input.kb=0;if(B.fin){input.clutch=p.manual;input.brk=1;input.mouse=0;if(v<.02)p.hand=true;return}
  const[j]=avanza(R,B.i,me);B.i=Math.max(B.i,j);let c=cuspide(R,B.i),re=(c-B.i)*.05,q=R[B.i];
  const[ex_,ey]=eje(me.x,me.y,me.h);{const u=R[c],s=Math.sin(u.h),k=Math.cos(u.h);re=Math.max(0,((u.x-ex_)*s+(u.y-ey)*k)*u.d)}
  if(re<.045&&v<.12||B.par){B.par=1;input.brk=1;input.clutch=p.manual;input.mouse=null;if(v<.02){B.par=0;if(c>=R.length-1){B.fin=1;return}B.i=c+1}return}
  const D=R[Math.min(c,B.i+Math.round((.1+v*.34)/.05))],e=-((ex_-q.x)*Math.cos(q.h)-(ey-q.y)*Math.sin(q.h)),te=-wrap(me.h-q.h)*1,kk=D.k+(o.len?Math.min(.55,1.4/(v*v+.1)):.55)*e+(o.len?Math.min(1.5,2.4/(v+.1)):1.5)*q.d*te,st=clamp(Math.atan(kk*2.6*(o.len?1+v*v*.0016:1))+(o.len?(B.ie=clamp((B.ie||0)+e*dt*.004,-.03,.03)):0)+(o.err?o.err(B,q):0),-.61,.61);input.mouse=o.len?clamp(st/Math.min(.61,Math.atan(5.6*mu*CO.L/Math.max(v*v,1))+5.6*mu*.0035*suave(3,9,v)),-1,1):st/.61;
  if(!p.manual&&p.rev!==(q.d<0)){if(v<.05)p.rev=q.d<0;input.brk=1;return}if(p.manual){if(q.d<0!==p.gear<0||p.gear===0||p.gear>1){input.brk=1;input.clutch=true;if(v<.05)p.gear=q.d<0?-1:1;return}if(!p.engine){p.engine=true;p.rpm=1000}}
  if(p.hand&&!p.espera)p.hand=false;if(p.espera){p.espera=0;p.hand=false}
  if(Math.abs(st-p.steer)>.11&&v<.1){input.brk=.5;input.clutch=p.manual;return}
  const pa=o.para&&o.para(B,me);if(pa){input.brk=pa===2?1:v>1?.45:.7;input.clutch=p.manual;B.I=0;return}const bv=typeof B.v==='function'?B.v(q,me,B):B.v,vt=Math.min(q.sg<0&&!o.len?2.2:bv,Math.sqrt(2*.9*re)+.06)*(Math.abs(st-p.steer)>.2?.35:1),er=vt-v;B.I=clamp(B.I+er*dt*.9,-.45,.5);const u=er*.9+B.I;if(u>0)input.gas=Math.min(o.len&&v>8?1:.55,u);else input.brk=Math.min(.7,-u*.9);if(p.manual){const vt=Math.min(q.sg<0&&!o.len?1.6:typeof B.v==='function'?B.v(q,me,B):B.v,Math.sqrt(re)+.06);if(v>vt*.95){input.clutch=true;input.gas=0;if(v>vt*1.25)input.brk=.25}else{input.clutch=false;input.gas=.32;input.brk=0}}if(o.mira)look.glance=q.d<0?(Math.floor(simT/1.3)%2?2:P2s(q)):0};return B}
const P2s=q=>q.k>0?1:-1;
// recorrido a medida: [metros (− atrás), curva en 1/radio, a la derecha positivo]
function rutaC(x,y,h,L){const R=[];L.forEach(([l,k],j)=>{const d=Math.sign(l),n=Math.round(Math.abs(l)/.05);for(let i=0;i<n;i++){const hm=h+k*d*.025;R.push({x,y,h,k,d,sg:j});x+=Math.sin(hm)*d*.05;y+=Math.cos(hm)*d*.05;h+=k*d*.05}});R.push({x,y,h,k:0,d:Math.sign(L[L.length-1][0]),sg:L.length-1});R.seg=L.map(q=>[q[0],q[1]/KMAX]);return R}
