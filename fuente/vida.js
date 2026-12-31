// ===== Carácter, vista y reacciones de los demás =====
const rnd=Math.random,evt=(t,d)=>{if(typeof emit==='function')emit(t,d)};
const PER=[{n:'calma',bold:.87,T:1.9,a:.8,re:.55,pa:9,co:.88,am:.07},{n:'normal',bold:1,T:1.4,a:1,re:.35,pa:5,co:.5,am:.1},{n:'prisa',bold:1.13,T:.95,a:1.3,re:.2,pa:2.4,co:.1,am:.08},{n:'distraido',bold:.94,T:1.6,a:.9,re:.95,pa:7,co:.4,am:.2}];
const quieto=b=>b.fixed||!!(b.par&&b.par.on);
let pBl=0,pBlV=0,vidaT=4,libres=[],PARADAS=[];
// ¿Lo ve? Hacia delante o por los retrovisores, y sin edificios ni autobuses en medio.
function ve(a,x,z,cono=-.2){const dx=x-a.x,dz=z-a.z,d=hyp(dx,dz);if(d<3)return true;const fx=Math.sin(a.h),fz=-Math.cos(a.h);if((dx*fx+dz*fz)/d<cono&&d>10)return false;
  for(let s=4;s<d-2;s+=3.5){const X=a.x+dx*s/d,Z=a.z+dz*s/d;if(typeof grid!=='undefined')for(const o of grid.get(gk(X,Z))||[])if(o.hl>2.6&&o.hw>2.6&&!o.off){const u=X-o.x,w=Z-o.z;if(Math.abs(u*o.ux+w*o.uz)<o.hl&&Math.abs(-u*o.uz+w*o.ux)<o.hw)return false}
    for(const b of cars)if((b.kind==='bus'||b.kind==='truck')&&b!==a&&Math.abs(b.x-X)<6&&Math.abs(b.z-Z)<6){const u=X-b.x,w=Z-b.z;if(Math.abs(u*b.fx+w*b.fz)<b.L/2&&Math.abs(-u*b.fz+w*b.fx)<b.W/2)return false}}return true}
function pita(c,len){if(simT<(c.hn||0))return;c.hn=simT+1.6;evt('pita',{c,len})}
// Lo que cada conductor hace según lo que hace el alumno. Devuelve [velocidad deseada, aceleración]
function trato(c,L,v0,acc,dt){const p=player;if(!p.active)return[v0,acc];const dx=p.x-c.x,dz=p.z-c.z;if(Math.abs(dx)>45||Math.abs(dz)>45||otroNivel(p,c))return[v0,acc];
  const al=dx*c.fx+dz*c.fz,la=-dx*c.fz+dz*c.fx,cos=p.fx*c.fx+p.fz*c.fz,bl=L.who===p,sp=Math.abs(p.v),P=c.P;
  if(bl&&cos>.5&&c.v<1.2&&sp<.6&&L.g<9&&!p.dead&&!(p.dmg>2)){const ap=p.appr,jun=ap&&ap.d<14,verde=jun?!ap.n.sig||sig(ap.n,ap.a).c==='g':true,q=lead2();
    if(!verde||jun&&!ap.n.sig&&c.fru<4||q&&q.g<7&&q.c.v<1||zebras.some(z=>(z.on.length||z.wait.length)&&Math.abs(z.x-p.x)+Math.abs(z.z-p.z)<11)){if(!verde)c.fru=0}
    else{c.fru+=dt;if(c.fru>P.pa&&simT>(c.prox||0)){pita(c,c.fru>P.pa*2.2?1.3:.28+rnd()*.2);if(P.n==='prisa'||rnd()<.3)c.fl=.9;c.prox=simT+2.4+rnd()*4;evt('reac',{k:'verde',c})}}}
  else if(bl&&cos>.7&&sp>.6&&sp<Math.min(v0*.55,6.2)&&L.g<20){c.len=(c.len||0)+dt;if(c.len>P.pa*.9)c.quiere=true;if(c.len>P.pa*1.3&&P.co<.45&&simT>(c.prox||0)){c.fl=.9;if(rnd()<.4)pita(c,.25);c.prox=simT+6+rnd()*5;evt('reac',{k:'lento',c})}}
  else{c.fru=Math.max(0,(c.fru||0)-dt);c.len=Math.max(0,(c.len||0)-dt*.5);if(!c.len)c.quiere=false}
  // frenazo o cruce delante de él
  if((bl||c.reason==='player')&&acc<-3.6&&c.v>2.6&&simT>(c.prox2||0)){c.prox2=simT+5;pita(c,.7+rnd()*.6);if(P.co<.6)c.fl=1.1;evt('reac',{k:'susto',c})}
  // se le echa encima de lado: se aparta
  if(cos>.6&&al>-2.5&&al<11&&Math.abs(la)>1&&Math.abs(la)<2.9){const vl=(-p.fx*c.fz+p.fz*c.fx)*p.v;if(vl*-Math.sign(la)>.45){c.esq=1.3;c.esD=-Math.sign(la);if(simT>(c.prox2||0)){c.prox2=simT+4;pita(c,.6);evt('reac',{k:'esquiva',c})}}}
  // intermitente: unos dejan pasar y otros no
  if(p.blink&&cos>.85&&al>1.5&&al<22&&Math.abs(la)>2&&Math.abs(la)<5.4&&p.blink===-Math.sign(la)){if(c.cN!==pBl){c.cN=pBl;c.ced=rnd()<P.co&&ve(c,p.x,p.z);c.flc=0;evt('reac',{k:c.ced?'cede':'no cede',c})}if(c.ced){v0=Math.min(v0,Math.max(1.4,sp*.8));if(al<10&&!c.flc){c.flc=1;c.fl=.5}}else if(P.n==='prisa')v0*=1.12}
  // un choque cerca: se frena para mirar
  if(p.dmg>2&&Math.hypot(dx,dz)<26&&!bl)v0*=.45;return[v0,acc]}
const cercaS=(q,x,z,s)=>{let b=1e9,r=s;for(let i=Math.max(0,Math.floor(s/.8)-16);i<Math.min(q.pts.length,Math.floor(s/.8)+17);i++){const d=(q.pts[i][0]-x)**2+(q.pts[i][1]-z)**2;if(d<b){b=d;r=q.cum[i]}}return r};
function hueco(c,tl,ma=6){const n_=c.p&&c.p.e&&c.p.e.lanes?c.p.e.lanes[c.p.k-Math.sign(tl)]:null;for(const o of player.active?[...cars,player]:cars){if(o===c||otroNivel(o,c))continue;const dx=o.x-c.x,dz=o.z-c.z;if(Math.abs(dx)+Math.abs(dz)>150)continue;const al=dx*c.fx+dz*c.fz,la=-dx*c.fz+dz*c.fx;if(Math.abs(la-tl)>1.95&&!(n_&&(o===player?cur:o.p)===n_))continue;const v=Math.abs(o.v),dv=Math.max(0,c.v-v);if(al>-((c.L+o.L)/2+ma*.5+Math.max(0,v-c.v)*2.3)&&al<(c.L+o.L)/2+2.5+dv*1.1+dv*dv/7)return false}return true}
function carril(c,L,v0,dt){const p=c.p;if(p.kind!=='lane'){c.lc=null;return}const e=p.e;
  if(c.lc){const q=c.lc;q.t-=dt;if(q.ok){if(q.t<0)c.lc=null;return}if(q.t>0)return;if(p.len-c.s<34||q.t<-5){c.lc=null;return}if(!hueco(c,q.d*e.w))return;const n=e.lanes[q.k],f=at(p,c.s,o1);c.s=clamp(cercaS(n,f.x,f.z,c.s),c.wb+1,n.len-1);c.p=n;c.lat-=q.d*e.w;c.latT=0;c.prev=null;c.nx=pick(n,c);c.go=false;q.ok=1;q.t=3.2;evt('reac',{k:'carril',c});return}
  if(e.ap&&e.n>1){autovia(c,L,v0,dt);return}
  if(e.n<2||c.pass||c.par||c.sal||c.fil||c===amb||c.kind==='bike'||c.kind==='bus'||c.kind==='truck'||c.s<9||p.len-c.s<50||(c.lcT=(c.lcT||rnd()*2)-dt)>0)return;c.lcT=.6+rnd()*.8;
  const w=L.who,lento=w&&!w.fixed&&L.g<9+c.v*1.7&&L.v<v0-2.3&&(c.v>2||quieto(w)||c.quiere),busca=quieto(w||{})&&L.g<34;let d=0;const izq=p.k+1<e.n,der=p.k>0&&!e.lanes[p.k-1].bus;
  if(lento||busca){if(rnd()<(busca?1:c.P.n==='calma'?.25:c.P.n==='prisa'?.9:.5))d=izq?-1:der&&p.k>1?1:0}else if(der&&(c.lcU||0)<simT-14&&rnd()<.12)d=1;
  if(d&&hueco(c,d*e.w,9)){c.lc={k:p.k-d,d,t:.8+rnd()*.7};c.lcU=simT}}
// En la M-30: cada uno decide con tiempo si sale o sigue, adelanta por la izquierda y vuelve a la derecha
function autovia(c,L,v0,dt){const p=c.p,e=p.e,pes=c.kind==='truck'||c.kind==='bus';if(c.obE!==e){c.obE=e;c.quiereS=e.aux?rnd()<(p.k===0?.5:p.k===1?.28:.06):false;c.lcU=simT-6}
  if(c.pass||c.fil||c===amb||c.s<16||p.len-c.s<40||(c.lcT=(c.lcT||rnd()*1.5)-dt)>0)return;c.lcT=.4+rnd()*.7;const resta=p.len-c.s,mk=e.aux&&!c.quiereS?1:0;let d=0,ma=10;
  if(e.aux&&!c.quiereS&&p.k===0){d=-1;ma=resta<120?4:9}else if(c.quiereS&&p.k>0&&resta<420){d=1;ma=resta<120?4:9}
  else{const w=L.who,lento=w&&L.g<16+c.v*1.9&&L.v<v0-1.6;if(lento&&p.k+1<e.n&&!(pes&&p.k>0)){if(rnd()<(c.P.n==='prisa'?.95:c.P.n==='calma'?.35:.65))d=-1}else if(!lento&&p.k>mk&&simT-(c.lcU||0)>4.5&&rnd()<(c.P.n==='prisa'?.2:.4)&&!cerca(c,e.w,70))d=1}
  if(d&&hueco(c,d*e.w,ma)){c.lc={k:p.k-d,d,t:1+rnd()*.8};c.lcU=simT}}
// ¿hay alguien más lento delante en el carril de al lado?
function cerca(c,tl,D){for(const o of player.active?[...cars,player]:cars){if(o===c||otroNivel(o,c))continue;const dx=o.x-c.x,dz=o.z-c.z;if(Math.abs(dx)>D||Math.abs(dz)>D)continue;const al=dx*c.fx+dz*c.fz,la=-dx*c.fz+dz*c.fx;if(al>0&&al<D&&Math.abs(la-tl)<1.9&&o.v<c.v+1)return true}return false}
// paradas de autobús, en el centro de las avenidas largas
function iniParadas(){PARADAS=[];const ev=[['PLA','NEP',120],['FEL','MAU',62],['PNV','NEP',120],['ESX','MOY',150],['ATO','GOB',120],['CIB','PNV',95],['MOY','ESX',160]];for(const e of edges){const p=e.lanes[0];if(e.n<2||e.fw||p.len<120||e.park&&!e.bus)continue;let s=p.len*.42;for(const[a,b,q]of ev)if(e.A.k===a&&e.B.k===b&&Math.abs(q-s)<42)s=q>s?Math.max(24,q-48):q+48;if(s>p.len-32||s<22)continue;const a=at(p,s,{}),o=e.hw-(e.n-1)/2*e.w+1.9;const E={e,s,x:a.x-a.dz*o,z:a.z+a.dx*o,fx:a.dx,fz:a.dz,id:PARADAS.length};if(typeof onRoad==='function'&&onRoad(E.x,E.z))continue;e.parada=E;PARADAS.push(E)}}
// detenerse a propósito: autobús en su parada, taxi que recoge, doble fila
function parar(c,idm,acc,dt){const P=c.par;if(P.p!==c.p){c.par=null;return acc}const d=P.s-c.s;
  if(!P.on){if(d<-2.5){c.par=null;return acc}c.latT=d<24?P.lat:c.latT;if(d<30)acc=Math.min(acc,idm(Math.max(d,.05)+.15,0,1,.35));if(d<1.2&&c.v<.2){P.on=1;evt('para',{c});if(P.go)P.go(c)}return acc}
  P.t-=dt;if(P.t<0&&hueco(c,0,4)){c.ult=P.s;c.par=null;c.latT=0;c.salT=2.2;return acc}return Math.min(acc,-1)}
function planes(c,dt){const p=c.p;if(p.kind!=='lane'||p.e.fw||c.par||c.lc||c.pass||c.sal||c.fixed)return;
  if(c.kind==='bus'&&p.k===0&&p.e.parada&&c.ultP!==p.e.parada.id){const E=p.e.parada,d=E.s-c.s;if(d>12&&d<45){c.ultP=E.id;c.par={p,s:E.s+c.L*.1,lat:.35,t:7+rnd()*6,tipo:'bus',go:b=>{for(const q of peds)if(q.st==='espera'&&q.pa===E){q.st='ir';q.fin='fuera';q.tx=b.x+b.fx*(4.3-rnd()*.6)-b.fz*1.5;q.tz=b.z+b.fz*(4.3-rnd()*.6)+b.fx*1.5;q.dl=rnd()*3}for(let i=0;i<1+rnd()*3;i++)baja(b.x+b.fx*-.3-b.fz*1.5,b.z+b.fz*-.3+b.fx*1.5,b)}}}return}
  if(p.k!==0||p.bus||p.e.n<2||c.s<14||p.len-c.s<70)return;
  if(c.kind==='taxi'&&rnd()<dt*.03){const s=c.s+24+rnd()*10,a=at(p,s,o1),q=peds.find(q=>q.st==='walk'&&Math.abs(q.x-a.x)<11&&Math.abs(q.z-a.z)<11&&!q.kid);if(q){q.st='llama';q.hx=a.x;q.hz=a.z;q.lt=16;c.par={p,s,lat:.75,t:6+rnd()*3,tipo:'taxi',go:t=>{if(q.st==='llama'){q.st='ir';q.fin='fuera';q.tx=t.x-t.fx*.6-t.fz*1.15;q.tz=t.z-t.fz*.6+t.fx*1.15;q.dl=.4}}}}}
  else if((c.kind==='van'||c.kind==='car')&&rnd()<dt*.004)c.par={p,s:c.s+22,lat:.8,t:14+rnd()*14,tipo:'doble'}}
// una persona que aparece junto a un vehículo y se va por la acera
function baja(x,z,b){const q=mkPed(blocks[0],0);let bb=null,bd=20,bs=0;for(const B of blocks)for(let s=0;s<B.len;s+=3){pedAt(B,s,o1);const d=hyp(o1.x-x,o1.z-z);if(d<bd){bd=d;bb=B;bs=s}}if(!bb)return null;Object.assign(q,{b:bb,s:bs,x,z,h:b.h,cool:5,nacio:1});peds.push(q);return q}
// aparcar marcha atrás en un hueco que ha quedado libre, y salir de aparcar
const APK=3.3/2+1.42;const apk=c=>c.p&&c.p.e?c.p.e.w/2+1.1+.1:APK;
function maniobra(c,dt){const m=c.mb;m.t+=dt;if(m.f===0){c.v=0;if(m.t>.9){m.f=1;m.t=0;m.s0=c.s}return}
  const T=5.2,u=Math.min(1,m.t/T),e=u*u*(3-2*u),s1=c.s;c.s=lerp(m.s0,m.s,e);const w=clamp((u-.12)/.76,0,1),l0=c.lat;c.lat=lerp(m.l0,apk(c),w*w*(3-2*w));c.v=Math.abs(c.s-s1)/dt;c.dist-=c.v*dt;place(c);c.h+=clamp(Math.atan2(l0-c.lat,Math.max(.02,Math.abs(c.s-s1))),-.62,.62)*-1*-1;c.v=0;if(u>=1){c.mb=null;c.fixed=true;c.apk=1;c.hz=false;c.brk=0;c.blink=0;place(c);evt('reac',{k:'aparca',c})}}
function escena(dt){const p=player;if(p.blink!==pBlV){pBlV=p.blink;pBl++}if(!p.active||typeof statics==='undefined')return;vidaT-=dt;
  // conductores que bajan tras un choque
  for(const c of cars)if(c.p===XP&&!c.bajado&&!c.parked&&c.kind!=='works'&&c.kind!=='moto'&&c.kind!=='bike'&&c.kind!=='bus'){c.wtB=(c.wtB||0)+dt;if(c.wtB>2.6+c.id%4&&!c.dyn){c.bajado=1;const q=mkPed(blocks[0],0),x=c.x+c.fz*1.35,z=c.z-c.fx*1.35;Object.assign(q,{st:'queja',x,z,h:c.h,kid:false,old:false,lt:40,de:c});peds.push(q);evt('voz',{x,z,k:'queja'});evt('reac',{k:'baja',c})}}
  if(vidaT>0)return;vidaT=7+rnd()*8;
  if(rnd()<.6){const L=statics.filter(o=>o.pk&&!o.off&&!o.pk.bat&&o.pk.side>0&&o.pk.k!=='sport'&&(()=>{const dx=o.x-p.x,dz=o.z-p.z,al=dx*p.fx+dz*p.fz;return al>28&&al<120&&Math.abs(-dx*p.fz+dz*p.fx)<9})()&&![4.2,5.2,6.4].some(q=>[-.8,.8].some(w=>solido(o.x+o.ux*q-o.uz*w,o.z+o.uz*q+o.ux*w,.2))));const o=L[Math.floor(rnd()*L.length)];if(o){const l=o.pk;let P,S;for(const e of edges)if((e.park||e.ser)&&!P){const q=e.lanes[0];for(let i=0;i<q.pts.length;i+=4)if(hyp(q.pts[i][0]-l.x,q.pts[i][1]-l.z)<3.6){P=q;S=cercaS(q,l.x,l.z,q.cum[i]);break}}
    if(P&&P.len-S>30&&S>8){o.off=true;woken.push(o);evt('wake',{o});const c=mkCar(l.k==='suv'?'suv':'car',P,S+1.3);Object.assign(c,{vk:l.k,vcol:l.col,v:0,lat:P.e.w/2+1.2,latT:P.e.w/2+1.2,sal:1.2+rnd()*2,id:cars.length+500,L:o.hl*2});place(c);cars.push(c);libres.push({p:P,s:S+1.3});evt('reac',{k:'sale',c})}}}
  else if(libres.length){const h=libres[0],c=cars.find(c=>c.p===h.p&&(c.kind==='car'||c.kind==='suv')&&!c.par&&!c.fixed&&!c.sal&&h.s-c.s>18&&h.s-c.s<70);if(c&&!cars.some(b=>b!==c&&hyp(b.x-at(h.p,h.s,o1).x,b.z-o1.z)<4&&Math.abs(b.lat)>2)){libres.shift();c.par={p:h.p,s:Math.min(h.p.len-6,h.s+6.2),lat:.25,t:0,tipo:'aparca',go:b=>{b.par=null;b.mb={f:0,t:0,s:h.s,l0:b.lat}}}}}}
// amenaza del coche del alumno para un peatón: [distancia por delante, lateral]
function amenaza(q){const p=player;if(!p.active||Math.abs(p.v)<2||p.dy>2.4)return null;const dx=q.x-p.x,dz=q.z-p.z,al=dx*p.fx+dz*p.fz-p.L/2,la=-dx*p.fz+dz*p.fx;return al>-1&&al<p.v*1.75+2&&Math.abs(la)<4?[al,la]:null}
