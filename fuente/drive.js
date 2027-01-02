// ===== Coche del alumno =====
const GEAR=[0,3.6,2.05,1.36,1.03,.82],FINAL=4.05,WR=.31;
const input={gas:0,brk:0,st:0,hand:false,clutch:false,mouse:null};
const statics=[]; // obstáculos {x,z,r} y cajas {x,z,ux,uz,hl,hw}
const grid=new Map(),gkn=(x,z)=>x*16411+z,gk=(x,z)=>Math.floor(x/8)*16411+Math.floor(z/8);
const gridD=new Map();function addStatic(o){if(!o.dk)statics.push(o);if(typeof TL!=='undefined'&&TL)TL.sta.push(o);const G=o.dk?gridD:grid;const r=(o.r||hyp(o.hl,o.hw))+.5;for(let x=Math.floor((o.x-r)/8);x<=Math.floor((o.x+r)/8);x++)for(let z=Math.floor((o.z-r)/8);z<=Math.floor((o.z+r)/8);z++){const k=gkn(x,z),L=G.get(k);L?L.push(o):G.set(k,[o])}}
let mu=1,cur=null;
function resetPlayer(p,s,opt={}){const q=at(p,s,o1);cur=null;NV=player.dk=dkAt(p,s);player.dy=NV?dyT(q.x,q.z,NV):0;Object.assign(player,{active:true,x:q.x,z:q.z,h:Math.atan2(q.dx,-q.dz),v:0,yr:0,steer:0,wheel:0,gear:opt.manual?0:1,rev:false,manual:!!opt.manual,dyn:null,cr:null,alin:0,bamb:0,pot:1,vol:0,al:0,ro:0,dmg:0,hurt:0,dead:false,hzp:0,rpm:0,espera:0,engine:false,belt:false,cl:1,lights:false,lm:0,high:false,hz:false,wip:0,blink:0,blinkArm:0,hand:true,gas:0,brake:0,kerb:false,pitch:0,roll:0,ax:0,odo:0,wsp:0,stallT:0,appr:null,vy:0,h0:0,pcb:0,bp:0,bo:0,fd:0,fdv:0,lu:0,sh:0,shT:0,r0:0,abs:0,esp:0,tcs:0,scr:0,ay:0,kick:0,stH:0,S:null});
  player.fx=q.dx;player.fz=q.dz}
const events=[];const emit=(t,d)=>events.push({t,...d});
// ===== Dónde está el alumno =====
const LG=new Map();for(const p of paths)if(p.kind==='lane'){const F=p.f;for(let i=0;i<F.length;i+=6){const k=Math.floor(F[i]/8)*16411+Math.floor(F[i+1]/8),L=LG.get(k);if(!L)LG.set(k,[p]);else if(L[L.length-1]!==p&&!L.includes(p))L.push(p)}}
const NGR=new Map();for(const n of nodes){const k=Math.floor(n.x/60)*4099+Math.floor(n.z/60);(NGR.get(k)||NGR.set(k,[]).get(k)).push(n)}
function proj(p,x,z){const F=p.f,m=(F.length>>1)-1;let b=1e9,s=0,la=0,cx=0,cz=0;for(let i=0;i<m;i++){const j=i*2,a0=F[j]-x,a1=F[j+1]-z;if(Math.abs(a0)+Math.abs(a1)>14)continue;const dx=F[j+2]-F[j],dz=F[j+3]-F[j+1],l=dx*dx+dz*dz||1e-6,t=-(a0*dx+a1*dz)/l;if((t<0&&i>0||t>1&&i<m-1)&&(t<-.5||t>1.5))continue;const tt=t<0?0:t>1?1:t,ux=a0+dx*tt,uz=a1+dz*tt,d=Math.sqrt(ux*ux+uz*uz);if(d<b){b=d;const q=Math.sqrt(l);s=p.cum[i]+t*q;la=(a0*dz-a1*dx)/q;cx=dx/q;cz=dz/q}}return{d:b,s,lat:la,dx:cx,dz:cz}}
const LS_=[];function locate(){const p=player,L={};const cx=Math.floor(p.x/8),cz=Math.floor(p.z/8),S=LS_;S.length=0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const G=LG.get((cx+i)*16411+cz+j);if(G)for(let h=0;h<G.length;h++)if(!S.includes(G[h]))S.push(G[h])}
  let best=1e9,wb=1e9,B,bo;for(const q of S){const o=proj(q,p.x,p.z);if(o.d>1e8||o.s<-.2||o.s>q.len+.4)continue;if(TABS.length){const k=dkAt(q,o.s);if(!k!==!p.dk&&Math.abs(dyT(p.x,p.z,p.dk||k))>1.3)continue;if(k&&p.dk&&k!==p.dk&&Math.abs(dyT(p.x,p.z,k)-(p.dy||0))>1.3)continue}const c=o.dx*p.fx+o.dz*p.fz,l=Math.abs(o.lat);if(c>.35||p.rev){const w=l-(q===cur?.45:0);if(w<best){best=w;B=q;bo=o;L.cos=c}}else if(c<-.6)wb=Math.min(wb,l)}
  if(B&&Math.abs(bo.lat)<4.2){L.p=B;L.e=B.e;L.s=bo.s;L.off=bo.lat;L.k=B.k;L.next=B.B;L.nextArm=B.ain;L.d=B.len-bo.s-p.L/2;cur=B;p.dk=dkAt(B,bo.s)}else cur=null;if(p.dk&&tabH(p.x,p.z)===null)p.dk=0;NV=p.dk||0;p.dy=NV?dyT(p.x,p.z):0;
  L.wrong=wb<1.75&&!(B&&Math.abs(bo.lat)<1.9);
  if(L.e)L.n=L.next;else{let b=1e9;const a=Math.floor(p.x/60),c=Math.floor(p.z/60);for(let r=2;!L.n&&r<200;r*=4)for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)for(const n of NGR.get((a+i)*4099+c+j)||[]){const d=hyp(p.x-n.x,p.z-n.z)-(n.Ro||0);if(d<b){b=d;L.n=n}}}L.inside=!L.e;return L}
// ===== Examinador =====
const FN={
 speed:['Exceso de velocidad','La velocidad máxima de esta calle','Mira el velocímetro después de cada señal y levanta el pie antes.'],
 red:['Semáforo en rojo','Una luz roja fija prohíbe el paso','Al acercarte a un semáforo, levanta el pie y prepárate para frenar.'],
 amber:['Pasar en ámbar pudiendo parar','El ámbar fijo obliga a parar si puedes hacerlo con seguridad','Decide pronto: si te da tiempo a frenar suave, para.'],
 lento:['Circular demasiado despacio en la M-30','Ir muy por debajo de los demás sin motivo es peligroso','Acelera en el carril de incorporación hasta ponerte a su ritmo.'],
 stop:['No detenerse en el STOP','Hay que parar del todo ante la línea, aunque no venga nadie','Para hasta 0 km/h, mira a los dos lados y sal.'],
 yield:['No ceder el paso','Tenía prioridad otro vehículo','Reduce antes de la línea y entra solo con hueco claro.'],
 ringy:['No ceder al entrar en la glorieta','Tiene prioridad quien ya circula dentro','Mira a la izquierda y espera un hueco suficiente.'],
 pedE:['No dejar pasar a un peatón que cruza','El peatón tiene prioridad en su paso','Reduce al ver el paso y para si alguien está cruzando.'],
 pedD:['No dejar pasar a un peatón que espera','Quien quiere cruzar tiene prioridad','Busca peatones en la acera antes de llegar al paso.'],
 wrong:['Circular en sentido contrario','Se circula por la derecha','Mantente a la derecha de la línea central.'],
 wrongr:['Glorieta en sentido contrario','La glorieta se rodea en sentido antihorario','Entra siempre hacia la derecha.'],
 inner:['Salir de la glorieta desde el carril interior','Se sale desde el carril exterior, salvo que la señalización diga otra cosa','Pásate al carril exterior antes de tu salida. Si no puedes, da otra vuelta.'],
 blinkT:['Girar sin señalizar','Todo giro se avisa con el intermitente','Pon el intermitente unos 30 metros antes.'],
 blinkL:['Cambiar de carril sin señalizar','El cambio de carril se avisa antes','Espejo, intermitente, ángulo muerto y cambio.'],
 blinkO:['Salir de la glorieta sin señalizar','La salida se avisa con el intermitente derecho','Ponlo al rebasar la salida anterior a la tuya.'],
 left:['Ocupar el carril izquierdo sin motivo','Se circula por el carril derecho si está libre','Vuelve a la derecha después de adelantar.'],
 near:['Distancia de seguridad insuficiente','Debes poder parar si el de delante frena','Deja unos dos segundos con el coche de delante.'],
 crash:['Colisión','Golpear a personas, vehículos u objetos','Reduce la velocidad y deja más espacio.'],
 kerbE:['Subirse al bordillo','Una rueda delantera ha subido a la acera','Abre un poco más el giro.'],
 kerbL:['Rozar el bordillo con la rueda trasera','La rueda trasera ha subido al bordillo','Avanza un poco más antes de girar.'],
 stall:['Calado del motor','Manejo del embrague','Pisa el embrague al parar y suéltalo despacio al salir.'],
 atras:['Irse hacia atrás al arrancar en cuesta','El coche no debe retroceder al salir','Sujeta con el freno de mano, acelera un poco, busca el punto del embrague y suéltalo.'],
 belt:['Circular sin cinturón','El cinturón es obligatorio','Póntelo antes de arrancar.'],
 light:['Circular sin luces','De noche o con lluvia intensa hay que llevar la luz de cruce','Enciéndelas antes de salir.'],
 high:['Usar las largas en ciudad','En vías urbanas iluminadas se usa la luz de cruce, porque las largas deslumbran','Quita las largas con la tecla K.'],
 hz:['Circular con las luces de emergencia sin motivo','La emergencia avisa de un peligro o de un vehículo parado','Apágalas con la tecla G al reanudar la marcha.'],
 hand:['Circular con el freno de mano puesto','Manejo de mandos','Quítalo antes de acelerar.'],
 green:['No reanudar la marcha en verde','Parado sin necesidad','Sal con suavidad cuando se ponga verde y esté libre.'],
 lane:['Carril equivocado para la maniobra','Hay que colocarse antes del cruce','Mira las flechas del suelo y colócate con tiempo.'],
 bus:['Circular por el carril bus','Está reservado para autobuses y taxis','Usa el carril de la izquierda hasta que la línea sea discontinua.'],
 amb:['No facilitar el paso a una ambulancia','Hay que apartarse o detenerse cuando lleva luces y sirena','Señaliza, échate a un lado y reduce. No te saltes un semáforo.'],
 side:['Pasar demasiado cerca de un ciclista','Hay que dejar al menos 1,5 metros','Ocupa parte del carril contiguo o espera detrás.']};
const ex={};
function resetExam(o){Object.assign(ex,{on:o.eval,mode:o.mode,night:o.night,rain:o.rain,faults:[],cool:{},t:0,T:{},appr:null,dPrev:null,inj:null,route:null,lanePrev:null,zPrev:{},trail:[],offRoute:0,done:false,mano:0})}
function fault(id,sev,extra){if(!ex.on||ex.done)return;const c=ex.cool[id]||-99;if(ex.t-c<(id==='amb'?90:id==='bus'?40:id==='near'||id==='left'?18:id==='speed'?7:4))return;ex.cool[id]=ex.t;const F={id,sev,t:ex.t,x:player.x,z:player.z,v:Math.round(Math.abs(player.v)*3.6),extra};ex.faults.push(F);emit('fault',{f:F})}
const tally=()=>{const c={E:0,D:0,L:0};for(const f of ex.faults)c[f.sev]++;return c};
const failed=c=>c.E>=1||c.D>=2||(c.D>=1&&c.L>=5)||c.L>=10;
function chooseRoute(n,a,p){if(n.type==='por')return{n,a,b:-1,d:2,corner:true,said:true,name:n.arms[a].inn.name};const opts=[];for(const c of n.conns)if(c.a===a&&!c.bad&&c.turn!=='U'&&!opts.includes(c.b))opts.push(c.b);let g=opts.filter(b=>n.arms[b].out.B.type!=='end'&&n.arms[b].out.B.type!=='por');if(!g.length)g=opts;let b=n.k==='FSM'?0:g[Math.floor(Math.random()*g.length)];if(b===undefined)return{n,a,b:a,d:0,uturn:true,corner:true,said:true};
  const c=n.conns.find(c=>c.a===a&&c.b===b&&!c.bad&&!c.to.bus)||n.conns.find(c=>c.a===a&&c.b===b&&!c.bad),d=dBr(n,a,b);return{n,a,b,d,exn:c.ord||0,ring:n.type==='ring',corner:n.type==='corner'||n.type==='pp'||g.length===1&&opts.length===1,c,said:false,name:n.arms[b].out.name}}
function routeText(r){const o=['','primera','segunda','tercera','cuarta','quinta','sexta'];if(r.n.k==='FSM')return'Manténgase a la izquierda, M-30 dirección Córdoba';if(r.n.type==='fw'){const m=(r.name||'M-30').replace(/^Salida /,'').replace(/ lateral$/,', calzada lateral'),L=/^(A-3|M-30|Avenida|Vía)/.test(m)?(/^(A-3|M-30|Vía)/.test(m)?'la '+m[0].toLowerCase().replace('a','A').replace('m','M')+m.slice(1):m):m;return r.d===1&&!r.corner?`Tome la salida de la derecha, ${/^Salida/.test(r.name)?m:L}`:/^(Enlace|Acceso|Bypass)/.test(m)?`Continúe por el ${m[0].toLowerCase()+m.slice(1)}`:`Continúe por ${L}`}if(r.uturn)return'Cambie de sentido';if(r.corner)return'Siga la calle';if(r.ring)return`En la glorieta, tome la ${o[r.exn]} salida, ${r.name}`;return r.d===2?`Siga recto por ${r.name}`:r.d===1?`Gire a la derecha por ${r.name}`:`Gire a la izquierda por ${r.name}`}
const n0sig=J=>J.n.type!=='ring';
function hold(k,c,dt,T){ex.T[k]=c?(ex.T[k]||0)+dt:0;if(ex.T[k]>T){ex.T[k]=0;return true}return false}
function stepExam(dt){const p=player,sp=Math.abs(p.v),kmh=sp*3.6;ex.t+=dt;const L=locate();ex.L=L;p.appr=null;
  if(ex.trailT===undefined||ex.t-ex.trailT>.5||ex.t<ex.trailT){ex.trailT=ex.t;ex.trail.push([p.x,p.z])}
  // velocidad: un registro por episodio, con el peor valor
  const lim=L.e?L.e.lim:ex.lastLim||50;if(L.e)ex.lastLim=L.e.lim;ex.lim=lim;const over=kmh-lim;
  if(over>10){ex.ovT=(ex.ovT||0)+dt;ex.ovM=Math.max(ex.ovM||0,over)}else if(ex.ovM){if(ex.ovT>.6||ex.ovM>30)fault('speed',ex.ovM>30?'E':ex.ovM>20?'D':'L',`${Math.round(lim+ex.ovM)} km/h con límite de ${lim}`);ex.ovM=0;ex.ovT=0}
  if(hold('belt',!p.belt&&sp>2,dt,1.5)&&!ex.cBelt){ex.cBelt=1;fault('belt','L')}
  if(hold('light',(ex.night||ex.rain)&&!p.lights&&sp>2,dt,3)&&!ex.cLight){ex.cLight=1;fault('light','L')}
  if(hold('high',p.high&&sp>2,dt,4)&&!ex.cHigh){ex.cHigh=1;fault('high','L')}if(!p.high)ex.cHigh=0;
  if(hold('hz',p.hz&&sp>4,dt,6)&&!ex.cHz){ex.cHz=1;fault('hz','L')}if(!p.hz)ex.cHz=0;
  if(hold('hand',p.hand&&sp>1.2,dt,1))fault('hand','L');
  // ruta
  if(L.e&&(!ex.route||ex.route.n!==L.next||ex.route.a!==L.nextArm)){ex.route=chooseRoute(L.next,L.nextArm,L.p);emit('route',{r:ex.route})}
  if(ex.route&&L.e&&!ex.route.said&&L.d<(L.e.ap?420:L.e.av?95:60)){ex.route.said=true;if(!ex.route.corner)emit('say',{s:routeText(ex.route)})}
  // salida del cruce anterior
  if(ex.inj&&L.e&&L.p.A===ex.inj.n&&L.s>1.5){const J=ex.inj,n=J.n,b=L.p.a0,d=mod(b-J.a,4),r=ex.oldRoute;
    if(n.type==='ring'){const pre=J.rad.slice(-Math.ceil(5/dt)).filter(q=>q[1]<n.Ro-.5).slice(-Math.ceil(1.2/dt)),m=(n.Ro+n.Ri)/2;if(pre.length>4&&J.turned>1.1&&pre.reduce((s,q)=>s+q[1],0)/pre.length<m-.5)fault('inner','D');if(p.blink!==1&&J.bl2!==1)fault('blinkO','L')}
    else if(n.type==='T'||n.type==='sig'){const alt=n.conns.some(c=>c.a===J.a&&c.b!==b),cg=n.conns.find(c=>c.a===J.a&&c.b===b&&!c.bad),d=cg?cg.turn==='R'?1:cg.turn==='L'?3:2:mod(b-J.a,4);if(alt&&d===1&&J.bl!==1&&J.bl2!==1)fault('blinkT','L');if(alt&&d===3&&J.bl!==-1&&J.bl2!==-1)fault('blinkT','L');if(J.p&&J.p.e.n>1&&d!==2&&!J.p.out.some(c=>c.b===b))fault('lane','D')}
    if(r&&r.n===n&&r.b!==b)emit('reroute');ex.inj=null;ex.lanePrev=null;ex.appr=null}
  // línea de entrada
  if(L.e){if(L.d<60)p.appr={n:L.next,a:L.nextArm,d:Math.max(0,L.d)};
    if(ex.appr!==L.next){ex.appr=L.next;ex.dPrev=L.d;ex.minV=99;ex.bl=0;ex.sigSeen=null;ex.cross=null}
    if(L.d<45&&p.blink)ex.bl=p.blink;if(L.d<4.5&&L.d>-1.4)ex.minV=Math.min(ex.minV,sp);
    if(L.next.sig){const g=sig(L.next,L.nextArm);if(g.c==='a'&&ex.sigSeen!=='a')ex.amb={d:L.d,v:sp};ex.sigSeen=g.c;
      if(ex.dPrev>0&&L.d<=0&&!ex.cross){ex.cross=g.c;if(g.c==='r')fault('red','E');else if(g.c==='a'&&ex.amb&&ex.amb.d>ex.amb.v*.9+ex.amb.v**2/(2*4*mu))fault('amber','D')}
      if(hold('green',g.c==='g'&&sp<.2&&L.d<8&&!lead2()&&g.left>2&&p.engine&&!(ex.route&&ex.route.d===3)&&!amb&&!zebras.some(z=>z.n===L.next&&z.on.length)&&!cars.some(c=>c.p.node===L.next),dt,6))fault('green','L')}
    ex.dPrev=L.d;if(Math.abs(L.off)<1.45||!ex.lastP||ex.lastP.e!==L.e)ex.lastP=L.p}
  const inside=L.inside;
  if(inside&&!ex.inj&&ex.lastP&&hyp(p.x-ex.lastP.B.x,p.z-ex.lastP.B.z)<(ex.lastP.B.Ro||0)+45){const n=ex.lastP.B,a=ex.lastP.ain;ex.inj={n,a,p:ex.lastP,bl:ex.bl,rad:[],cw:0,turned:0,t:ex.t};ex.oldRoute=ex.route;const J=ex.inj,rule=armRule(n,a);
    if(rule==='sig'&&ex.minV<.3&&ex.cross&&ex.cross!=='g'&&sig(n,a).c==='r')fault('red','E');
    if(n.type==='T'&&rule==='stop'&&ex.minV>.35)fault('stop','E');if(n.type==='ring'||rule==='stop'||rule==='yield')J.watch=4}
  if(ex.inj){const J=ex.inj,n=J.n;if(p.blink)J.bl2=p.blink;if(ex.t-J.t>90)ex.inj=null;
    if(J.watch>0){J.watch-=dt;for(const c of cars)if(c.reason==='player'&&c.v>1.5&&c.acc<-3.8&&(c.p.node===n?c.p.a!==J.a:c.p.kind==='lane'&&c.p.B===n&&c.p.ain!==J.a&&n.type!=='ring'&&J.watch>1)){J.watch=0;fault(n.type==='ring'?'ringy':'yield',c.acc<-6?'E':'D');break}}
    if(n.type==='ring'&&hyp(p.x-n.x,p.z-n.z)<n.Ro){const f=Math.atan2(-(p.z-n.z),p.x-n.x),r=hyp(p.x-n.x,p.z-n.z);if(J.f!==undefined){const df=wrap(f-J.f);J.turned+=df;J.cw=df<-.0005&&sp>1?J.cw+dt:Math.max(0,J.cw-dt);if(J.cw>1.1){J.cw=-99;fault('wrongr','E')}}J.f=f;J.rad.push([f,r]);if(J.rad.length>900)J.rad.shift()}}
  if(hold('wrong',L.wrong&&sp>1&&!p.rev&&!(ex.inj&&n0sig(ex.inj)),dt,1.3))fault('wrong','E');
  // tramo
  if(L.e&&!ex.inj){const N=L.e.n;if(p.blink)ex.blT=ex.t,ex.blD=p.blink;
    if(N>1){const ln=Math.abs(L.off)<1.3?L.k:ex.lanePrev;if(ex.lanePrev!==null&&ex.lanePrev!==undefined&&ln!==ex.lanePrev&&ex.laneE===L.e){const want=ln<ex.lanePrev?1:-1;if(!(ex.t-(ex.blT||-9)<2.5&&ex.blD===want))fault('blinkL','L')}ex.lanePrev=ln;ex.laneE=L.e;
      const r=ex.route,needL=r&&(r.corner?false:r.d===3||(r.ring&&r.d>1))&&L.d<130;const minC=L.e.aux?1:0,busy=cars.some(c=>{if(otroNivel(c,p))return false;const dx=c.x-p.x,dz=c.z-p.z,al=dx*p.fx+dz*p.fz,la=-dx*p.fz+dz*p.fx;return la>1.5&&la<5.5&&al>-9&&al<(c.fixed||L.e.ap?75:35)});
      if(hold('bus',L.e.bus&&L.k===0&&Math.abs(L.off)<1.2&&L.s>30&&L.p.len-L.s>28&&sp>2&&!amb,dt,1.3))fault('bus','D')
      if(hold('left',ln>minC&&!L.e.bus&&!needL&&!busy&&!amb&&kmh>12,dt,10))fault('left','L')}else ex.lanePrev=null;
    for(const c of cars){if(otroNivel(c,p))continue;const dx=c.x-p.x,dz=c.z-p.z,al=dx*p.fx+dz*p.fz,la=-dx*p.fz+dz*p.fx;if(c.kind==='bike'&&Math.abs(al)<2.4&&la>0&&la<p.W/2+c.W/2+.85&&sp>c.v+1)fault('side','D')}
    if(hold('lento',L.e.ap&&L.e.n>1&&kmh<Math.min(60,L.e.lim*.7)&&L.s>150&&!amb&&!(p.dmg>2)&&!(lead2()&&lead2().g<80),dt,7))fault('lento','L',`${Math.round(kmh)} km/h`);
    const g=lead2();if(hold('near',g&&g.g<Math.max(2,sp*(L.e.ap?.95:.75))&&sp>5.5&&g.c.v>2,dt,2.2))fault('near','D')}
  // ambulancia
  if(amb){const dx=p.x-amb.x,dz=p.z-amb.z,al=dx*amb.fx+dz*amb.fz,la=Math.abs(dx*-amb.fz+dz*amb.fx);if(hold('amb',al>3&&al<26&&la<1.95&&sp>1&&amb.fx*p.fx+amb.fz*p.fz>.8,dt,7))fault('amb','D')}
  // pasos de peatones
  for(const z of zebras){const dx=p.x-z.x,dz=p.z-z.z;if(Math.abs(dx)+Math.abs(dz)>26){ex.zPrev[z.id]=null;continue}const s=Math.sign(p.fx*z.fx+p.fz*z.fz)||1,u=(dx*z.fx+dz*z.fz)*s+p.L/2*Math.abs(p.fx*z.fx+p.fz*z.fz)+2.1,w=-dx*z.fz+dz*z.fx;const pv=ex.zPrev[z.id];
    if(pv!==null&&pv!==undefined&&pv<0&&u>=0&&pv>-3&&Math.abs(p.fx*z.fx+p.fz*z.fz)>.7&&Math.abs(w)<z.hw&&p.v>1.2){let sv=null;for(const q of z.on){const qw=-(q.x-z.x)*z.fz+(q.z-z.z)*z.fx,d=Math.abs(qw-w);const toward=(qw-w)*(q.E.side>0?-1:1);if(d<3.6||(d<5.2&&toward<0))sv='E';else if(d<6.5&&toward<0&&!sv)sv='D'}
      if(!sv&&!z.sig)for(const q of z.wait){const qw=-(q.x-z.x)*z.fz+(q.z-z.z)*z.fx;if(q.wt>1.6&&Math.abs(qw-w)<8)sv='D'}
      if(sv)fault(sv==='E'?'pedE':'pedD',sv)}
    ex.zPrev[z.id]=u}
}
function lead2(){const p=player;let b=null;for(const c of cars){if(otroNivel(c,p))continue;const dx=c.x-p.x,dz=c.z-p.z,al=dx*p.fx+dz*p.fz,la=Math.abs(-dx*p.fz+dz*p.fx);if(al>0&&la<1.7&&al<Math.max(40,p.v*2.5)){const g=al-p.L/2-c.L/2;if(!b||g<b.g)b={g,c}}}return b}
// ===== Imprevistos =====
let ambT=240,jayT=25,lastEv='';const parkedL=[]; // coches aparcados: {x,z,fx,fz,side}
function stepHazard(dt){jayT-=dt;ambT-=dt;const p=player,L=ex.L;if(jayT>0||!L||!L.e||L.inside||p.v<3.5||L.wrong)return;const T=Math.max(22,p.v*2.6+p.v*p.v/7);
  const opts=[];if(!L.e.av&&!L.e.fw&&L.d>T+14)opts.push('jay','door','door');if(L.e.n>1&&!amb&&L.s>45&&ambT<0)opts.push('amb'); // una ambulancia cada 7-12 minutos como mucho
  if(!opts.length)return;let o=opts[Math.floor(Math.random()*opts.length)];if(o===lastEv&&opts.length>1&&Math.random()<.6)return;
  if(o==='door'){const c=parkedL.map(c=>{const dx=c.x-p.x,dz=c.z-p.z;return{c,al:dx*p.fx+dz*p.fz,la:-dx*p.fz+dz*p.fx}}).filter(q=>q.al>T&&q.al<T+16&&Math.abs(q.la)<4.5&&q.c.side*q.la>0&&q.c.side>0).sort((a,b)=>a.al-b.al)[0];if(!c)return;const q=c.c,lx=q.fz,lz=-q.fx;doors.push({x:q.x+lx*.9+q.fx*.35,z:q.z+lz*.9+q.fz*.35,nx:lx,nz:lz,fx:q.fx,fz:q.fz,t:0,a:0,life:6,ox:q.x,oz:q.z})}
  else if(o==='amb'){const e=L.e,q=e.lanes[0];if(!spawnAmb(q,L.s-42>8?L.s-42:9))return;ambT=420+Math.random()*300}
  else{const f=at(L.p,Math.min(L.p.len,L.s+T),o1),rx=-f.dz,rz=f.dx,s0=L.e.hw+.4;const q=mkPed(blocks[0],0);Object.assign(q,{st:'jay',x:f.x+rx*s0,z:f.z+rz*s0,jx:-rx,jz:-rz,jd:s0*2+1,v:1.7,h:Math.atan2(-rx,rz),old:false});peds.push(q)}
  lastEv=o;jayT=20+Math.random()*25;emit('haz',{o})}
