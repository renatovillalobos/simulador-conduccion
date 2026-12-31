// ===== Gente con carácter (solo modo juego): rasgos, oído y vista, miedo, enfado, memoria, escondites y fama =====
const ALTI={mie:[.10,.2,.4,.2,.2],val:[.92,.5,.7,.4,.8],chu:[.72,.95,.15,.4,.4],ayu:[.6,.25,.95,.4,.7],cot:[.4,.4,.3,.95,.6],blo:[.15,.1,.5,.2,.1],lid:[.86,.4,.8,.4,.9]},ALK=['mie','val','chu','ayu','cot','blo','lid','mie','cot','ayu','mie','chu','cot'];
function alma(p){if(p.al)return p.al;const h=k=>{const x=Math.sin(p.seed*9973.7+k*78.233)*43758.5453;return x-Math.floor(x)},t=p.kid?'mie':ALK[Math.floor(h(1)*ALK.length)],B=ALTI[t],q=B.map((v,i)=>clamp(v+(h(i+2)-.5)*.24,0,1));return p.al={t,va:q[0],ge:q[1],em:q[2],cu:q[3],ca:q[4],mi:0,ir:0,rec:0,gra:0,hp:100,uO:SUC.n}}
// ---------- lo que se dice ----------
const FRA={
 raro:['¿Qué ha sido eso?','¿Has oído?','Eso no era un petardo','Uy, qué raro','¿Eso ha sonado cerca?'],
 zom:['¡Corred!','¡Que muerden!','¡Ay, madre!','¡Socorro!','¡Ese no está vivo!','¡Fuera, fuera!'],
 blo:['No… no puedo moverme','No, no, no…','Esto no está pasando'],
 lid:['¡Por aquí, todos conmigo!','¡A los portales, rápido!','¡No os separéis!','¡Seguidme, que conozco un sitio!'],
 esc:['Shhh, calla','Que no nos vean','Agáchate, agáchate','No hagas ruido'],
 ayu:['¡Ven, dame la mano!','¡Te tengo, vamos!','¡Arriba, que tú puedes!','¡No te dejo aquí!'],
 gra2:['Esto lo subo ahora mismo','Madre mía, qué fuerte','No me lo puedo creer','Que nadie se mueva, que grabo'],
 pel:['¡Ven aquí, bicho!','¡A mi barrio no vienes tú!','¡Toma!','¡Quita, asqueroso!'],
 que:['¡Eh, mira por dónde vas!','Oye, un poco de cuidado','¡Que me pisas, hombre!','¿Tú de qué vas?','Vaya modales'],
 ins:['¡Estás fatal de la cabeza!','¡Menudo caradura!','¡Payaso!','¡Anda a la porra!','¡Tu madre estará contenta!'],
 emp:['¡Que te apartes!','¡A mí no me toques!','¡Tira para allá!'],
 ata:['¡Te vas a enterar!','¡Ven aquí, valiente!','¡Se acabó la broma!','¡Hasta aquí hemos llegado!'],
 ami:['¡Eh, que ese es mi amigo!','¡Con él no te metas!','¡Somos dos, listo!'],
 man:['¡No dispares, por favor!','¡Tranquilo, tranquilo!','¡Llévate la cartera!','¡Que tengo familia!','¡Yo no he hecho nada!'],
 enc:['¿Y ahora qué, eh?','Baja eso, anda','No te tengo miedo','Dispara si te atreves'],
 rin:['¡Vale, vale, me rindo!','¡Ya está, ganas tú!','¡Para, por favor!'],
 pol:['¿Policía? Hay un loco armado','¡Vengan rápido, por favor!','Sí, lo tengo delante, corran'],
 gra:['¡Gracias! Me has salvado la vida','Te debo una, de verdad','¡Eres un crack!','No sé cómo pagártelo'],
 reg:['Toma, te hará falta','Llévate esto, corre','Es poco, pero es lo que tengo'],
 avi:['¡Detrás de ti!','¡Cuidado, a tu espalda!','¡Que te vienen por detrás!'],
 cal:['Ya está, ya pasó','Vaya susto','Me tiemblan las piernas','Yo me voy a casa'],
 sho:['No me quito esa cara de la cabeza…','Necesito sentarme','Déjame un minuto…'],
 con:['Respira, que ya se han ido','Estoy aquí contigo','Venga, bebe un poco de agua'],
 her:['¡Olé tú!','Contigo voy más tranquilo','¡Ahí va el que nos ayudó!','¡Gracias por lo del otro día!'],
 mal:['Es ese, es ese…','Cruza, que es ese','No quiero líos','Vámonos, que viene'],
 rec:['Tú otra vez…','De ti me acuerdo','Ni te me acerques'],
 tra:['¡Que me has dado, hombre!','¿Y los papeles del seguro?','¡Pero si estaba en verde!','¡Mira cómo me lo has dejado!'],
 rob:['¡Mi coche! ¡Ladrón!','¡Eh, que ese coche es mío!','¡Baja de ahí ahora mismo!'],
 cur:['¿Qué ha pasado aquí?','Madre mía, cómo está eso','No mires, no mires']};
const BOC={L:[],u:{},t:0};
function decir(p,k,f){const L=FRA[k];if(!L)return;const d=hyp(p.x-player.x,p.z-player.z);if(d>26||!f&&((p.tDe||0)>simT||BOC.L.filter(b=>b.t>0).length>=4))return;p.tDe=simT+3.5+Math.random()*2;let i=Math.floor(Math.random()*L.length);if(i===BOC.u[k])i=(i+1)%L.length;BOC.u[k]=i;const t=L[i];let b=BOC.L.find(b=>b.p===p)||BOC.L.find(b=>b.t<=0);if(!b){if(BOC.L.length>=5)b=BOC.L.sort((a,c)=>a.t-c.t)[0];else BOC.L.push(b={})}b.p=p;b.x=t;b.t=1.5+t.length*.055;b.n=1;
  if(d<16&&!mute&&BOC.t<simT){BOC.t=simT+1.6;try{const S=window.speechSynthesis;if(S&&!S.speaking&&!(HI.on)){const u=new SpeechSynthesisUtterance(t.replace(/…/g,'')),V=S.getVoices().filter(v=>/^es/i.test(v.lang)),E=V.filter(v=>/ES$/i.test(v.lang)),W=E.length?E:V;u.lang='es-ES';if(W.length)u.voice=W[Math.floor(p.seed*97)%W.length];u.pitch=p.kid?1.7:.75+(p.seed*7%1)*.6;u.rate=1.08+(p.al?p.al.mi*.25:0);u.volume=clamp(1.15-d/16,.15,.9);S.speak(u);BOC.s=u}else throw 0}catch(e){}}return t}
function bocas(dt){const h=$('jgh');if(!h)return;const O=[];for(const b of BOC.L){if(!b.e){b.e=document.createElement('div');b.e.style.cssText='position:absolute;left:0;top:0;font:700 15px/1.2 Overpass,Arial,sans-serif;color:#14161a;background:#fffffff0;border-radius:10px;padding:6px 10px 5px;max-width:230px;text-shadow:none;white-space:normal;text-align:center;will-change:transform;box-shadow:0 1px 6px #0006'}if(b.e.parentNode!==h)h.append(b.e);b.t-=dt;const p=b.p;let v=b.t>0&&p&&!p.rag&&((CIVT||peds).includes(p)||CA.en.includes(p));if(v){vq.set(p.x,alt(p.x,p.z)+KH+(p.kid?1.5:2.05)*(p.zc&&(p.zc.oc||p.zc.m==='shock')?.68:1),p.z).project(cam);v=vq.z<1&&Math.abs(vq.x)<.98&&Math.abs(vq.y)<1.1}if(v&&!b.vi&&!libreV(player.x,player.z,p.x,p.z)&&hyp(p.x-player.x,p.z-player.z)>5)v=false;b.e.hidden=!v;if(v){if(b.n){b.e.textContent=b.x;b.n=0}const X=(vq.x*.5+.5)*innerWidth;let Y=clamp((.5-vq.y*.5)*innerHeight,60,innerHeight-160);for(let i=0;i<4;i++){const q=O.find(q=>Math.abs(q[0]-X)<190&&Math.abs(q[1]-Y)<38);if(!q)break;Y=q[1]-40}O.push([X,Y]);b.e.style.transform=`translate(${X}px,${Y}px) translate(-50%,-100%)`;b.e.style.opacity=Math.min(1,b.t*3)}}}
// ---------- sucesos que se oyen ----------
const SUC={L:[],n:0},SUI={tiro:.75,bum:1.1,grito:.42,frenazo:.22,cristal:.34,choque:.42};
function suceso(k,x,z,r,yo){if(!JG.on)return;const u=SUC.L.find(s=>s.k===k&&simT-s.t<.35&&hyp(s.x-x,s.z-z)<6);if(u){u.r=Math.max(u.r,r);return}SUC.L.push({k,x,z,r,yo,t:simT,n:++SUC.n});if(SUC.L.length>24)SUC.L.shift()}
// ---------- fama por barrio ----------
const FMA={B:{},av:{}};
function fama(n,x=player.x,z=player.z){const k=zonaDe(x,z),v=FMA.B[k]=clamp((FMA.B[k]||0)+n,-100,100),q=v>=40?1:v<=-40?-1:0;if(q!==(FMA.av[k]||0)){FMA.av[k]=q;if(BAR[k])dice(q>0?'En '+BAR[k][0]+' te ven como un héroe':q<0?'En '+BAR[k][0]+' ya te tienen miedo':'En '+BAR[k][0]+' vuelves a ser uno más',5)}return v}
const famaDe=(x,z)=>FMA.B[zonaDe(x,z)]||0;
// ---------- sentidos ----------
const mirP=(p,x,z)=>Math.abs(wrap(Math.atan2(x-p.x,-(z-p.z))-p.h));
function veA(p,x,z,R=24){const d=hyp(x-p.x,z-p.z);return d<R&&(d<2.2||mirP(p,x,z)<1.3)&&(d<3||libreV(p.x,p.z,x,z))}
const armado=()=>CA.pie&&!CA.muerto&&!ARM[CA.arma].me;
{const a0=amenC;amenC=p=>{const r=a0(p);if(!(p.yT>simT)||CA.muerto)return r;const dx=p.x-player.x,dz=p.z-player.z,d=hyp(dx,dz)||.1;if(d>40)return r;const w=1/(d*d+1);if(!r)return[player,d,dx/d*w,dz/d*w,1];r[2]+=dx/d*w;r[3]+=dz/d*w;if(d<r[1]){r[0]=player;r[1]=d}return r}}
const gira=(p,x,z,dt,v=6)=>{const a=Math.atan2(x-p.x,-(z-p.z));p.h+=clamp(wrap(a-p.h),-v*dt,v*dt)};
// avanza en línea recta sorteando; si lleva un rato sin acercarse avisa con true
function vaA(p,X,Z,v,dt){const z=p.zc,d=hyp(X-p.x,Z-p.z);anda(p,X,Z,v,dt);p.cv_=p.vr;if((z.pt=(z.pt??1.6)-dt)<0){z.pt=1.6;if((z.pd??1e9)-d<.35)z.pn=(z.pn||0)+1;else z.pn=0;z.pd=d}return z.pn>1}
// ---------- escondites ----------
function escondite(p,e){const L=[],ex=e?e.x:p.x,ez=e?e.z:p.z,D=hyp(p.x-ex,p.z-ez)||1,K=new Set();
  for(const a of[-24,0,24])for(const b of[-24,0,24])K.add(tk(p.x+a,p.z+b));for(const k of K)for(const l of LOCT.get(k)||[]){if(l[5]<0||l[5]===7||l[4]<1.2)continue;const n=hyp(l[2],l[3])||1,R=SA.C.get(idSala(l)),ac=R&&SA.act.includes(R),sd=ac?R.sd:0,q=ac?munS(R,sd,-.75):[l[0]+l[2]/n*.75,l[1]+l[3]/n*.75],d=hyp(q[0]-p.x,q[1]-p.z),de=hyp(q[0]-ex,q[1]-ez);if(d>28||e&&de<d*.85&&d>3||PSI.C.has(idSala(l))&&!ac)continue;L.push({s:d-de*.25,x:q[0],z:q[1],l,R:ac?R:null})}
  const V=new Set();for(let a=-12;a<=12;a+=3)for(let b=-12;b<=12;b+=3)for(const o of grid.get(gk(p.x+a,p.z+b))||[]){if(V.has(o)||o.off)continue;V.add(o);let r=0;if(o.pk)r=1.45;else if(o.t==='quiosco')r=2.1;else if(o.t==='armario')r=.75;else if(o.r>.55&&o.r<2.5&&o.t!=='arbol')r=o.r+.4;else continue;const dx=o.x-ex,dz=o.z-ez,l=hyp(dx,dz)||1;let x=o.x+dx/l*r,z=o.z+dz/l*r;if(o.pk){const u=Math.abs(dx*o.ux+dz*o.uz)/l;const n=Math.sign(-dx*o.uz+dz*o.ux)||1;if(u<.8){x=o.x-o.uz*n*1.35;z=o.z+o.ux*n*1.35}else{const m=Math.sign(dx*o.ux+dz*o.uz)||1;x=o.x+o.ux*m*(o.hl+.5);z=o.z+o.uz*m*(o.hl+.5)}}
    const d=hyp(x-p.x,z-p.z);if(d>15||l<4||hyp(x-ex,z-ez)<d*.8)continue;L.push({s:d-l*.12+2.5,x,z,o})}
  L.sort((a,b)=>a.s-b.s);let n=0;for(const q of L){if(++n>7)break;if(solido(q.x,q.z,.26)||cocheC(q.x,q.z,.15)||peds.some(o=>o!==p&&o.zc&&o.zc.Q&&hyp(o.zc.Q.x-q.x,o.zc.Q.z-q.z)<.7&&q.o)||!recto(p.x,p.z,q.x,q.z))continue;return q}return null}
function aEsconder(p,e){if((p.noE||0)>simT)return false;const Q=escondite(p,e);if(!Q){p.noE=simT+3;return false}civ(p,'esconde',{Q,f:0});return true}
// ---------- persianas ----------
const PSI={C:new Map(),t:0,m:null,esc:null};
function persianas(dt){if(PSI.esc!==scene){PSI.esc=scene;PSI.C.clear();const t=tex(cv(64,256,g=>{for(let y=0;y<256;y+=16){const q=g.createLinearGradient(0,y,0,y+16);q.addColorStop(0,'#5c6064');q.addColorStop(.35,'#c3c7ca');q.addColorStop(.8,'#8d9195');q.addColorStop(1,'#33363a');g.fillStyle=q;g.fillRect(0,y,64,16)}}),1);PSI.m=new T3.MeshStandardMaterial({map:t,roughness:.5,metalness:.55});if(night)farola(PSI.m);PSI.g=new T3.BoxGeometry(1,1,.05).translate(0,-.5,0)}
  if((PSI.t-=dt)<0){PSI.t=.6;if(CA.en.some(e=>e.b!=='a'&&!e.mu))for(const a of[-24,0,24])for(const b of[-24,0,24])for(const l of LOCT.get(tk(player.x+a,player.z+b))||[]){if(PSI.C.size>=14||l[5]<0||l[5]===7||l[4]<1.8)continue;const id=idSala(l);if(PSI.C.has(id)||SA.act.some(R=>R.id===id)||hyp(l[0]-player.x,l[1]-player.z)<5)continue;let c=0;for(const e of CA.en)if(e.b!=='a'&&!e.mu&&hyp(e.x-l[0],e.z-l[1])<13){c=1;break}if(!c)continue;const n=hyp(l[2],l[3])||1,m=new T3.Mesh(PSI.g,PSI.m);m.position.set(l[0]+l[2]/n*.13,alt(l[0]+l[2]/n,l[1]+l[3]/n)+KH+2.75,l[1]+l[3]/n*.13);m.rotation.y=Math.atan2(l[2],l[3]);m.scale.set(l[4]-.1,.02,1);m.castShadow=false;m.receiveShadow=true;scene.add(m);PSI.C.set(id,{m,l,k:0,s:20+Math.random()*12,v:.9+Math.random()*.6});if(hyp(l[0]-player.x,l[1]-player.z)<26)ruidoC('bandpass',1500,700,.12,1.1)}}
  for(const[id,q]of PSI.C){let c=0;if(PSI.t>.55-dt*1.5||q.c===undefined){for(const e of CA.en)if(e.b!=='a'&&!e.mu&&hyp(e.x-q.l[0],e.z-q.l[1])<16){c=1;break}q.c=c}if(q.c)q.s=Math.max(q.s,12);else q.s-=dt;const ab=q.s<=0||hyp(q.l[0]-player.x,q.l[1]-player.z)<4.5||SA.act.some(R=>R.id===id);q.k=clamp(q.k+(ab?-1:1)*dt*q.v,0,1);q.m.scale.y=Math.max(.02,q.k*2.72);if(ab&&q.k<=0){scene.remove(q.m);PSI.C.delete(id)}}}
// ---------- decisiones ----------
function tutor(p){const A=alma(p);if(A.tu&&peds.includes(A.tu)&&!A.tu.rag&&A.tu.st!=='down')return A.tu;let B=null,m=7;for(const q of peds){if(q===p||q.kid||q.ene||q.rag||q.st==='down'||q.rider)continue;const d=hyp(q.x-p.x,q.z-p.z);if(d<m){m=d;B=q}}if(B){A.tu=B;alma(B).hijo=p;B.lentC=.86}return B}
function decideZ(p,e,d){const A=alma(p),r=Math.random(),zo=e&&e.D;A.mi=Math.max(A.mi,.85);if(p.kid){const t=tutor(p);if(t){if(!t.zc)civ(t,'susto',{T:.1});return civ(p,'sigue')}return civ(p,'huye')}
  if(A.hijo&&peds.includes(A.hijo)&&hyp(A.hijo.x-p.x,A.hijo.z-p.z)<9&&!A.hijo.zc)civ(A.hijo,'sigue');
  if(d<30)suceso('grito',p.x,p.z,15);
  if(d<3.2&&A.va<.6){chillaC(p);decir(p,'zom');return civ(p,'huye')}
  switch(A.t){
   case'val':if(zo&&!e.D.jefe&&d<13&&!p.old){decir(p,'pel');return civ(p,'pelea',{ob:p.seed*7%1<.55?1:0})}break;
   case'chu':if(zo&&!e.D.jefe&&d<9&&r<.55&&!p.old){decir(p,'pel');return civ(p,'pelea')}break;
   case'cot':if(d>8){decir(p,'gra2');return civ(p,'graba')}break;
   case'blo':if(d>2.6){decir(p,'blo');return civ(p,'paral')}break;
   case'ayu':{const q=aQuien(p);if(q){decir(p,'ayu');return civ(p,'ayuda',{q})}break}
   case'lid':{const Q=escondite(p,e);decir(p,'lid',1);if(Q){civ(p,'esconde',{Q,f:0,gr:1});for(const q of peds){if(q===p||q.kid||q.ene||q.rag||q.st==='down'||q.rider||hyp(q.x-p.x,q.z-p.z)>11)continue;const m=q.zc&&q.zc.m;if(m&&m!=='huye'&&m!=='susto'&&m!=='paral'||alma(q).t==='val')continue;if((p.nLi=(p.nLi||0)+1)>5){p.nLi=0;break}civ(q,'sigue',{li:p})}p.nLi=0;return}}}
  if(r<(A.t==='mie'?.75:A.t==='lid'?.9:.5)&&aEsconder(p,e))return;chillaC(p);if(r<.6)decir(p,'zom');civ(p,'huye')}
// alguien a quien echar una mano
function aQuien(p){let B=null,m=15;for(const q of peds){if(q===p||q.ene||q.yoM||q.rider)continue;const c=q.zc&&q.zc.m,ok=c==='paral'||c==='tro'||c==='shock'||q.st==='down'&&q.rag&&!q.dead||q.kid&&c==='huye';if(!ok||q.ayu_&&q.ayu_!==p&&q.ayu_.zc&&q.ayu_.zc.q===q)continue;const d=hyp(q.x-p.x,q.z-p.z);if(d<m&&libreV(p.x,p.z,q.x,q.z)){m=d;B=q}}if(B)B.ayu_=p;return B}
// te han molestado: sube el enfado por pasos
function molesta(p,n,k){if(p.kid||p.ene||p.rag||p.st==='down'||p.rider)return;const A=alma(p);A.ir=Math.min(120,A.ir+n*(.45+A.ge*.9));A.rec=Math.max(A.rec,A.ir*.6);const z=p.zc&&p.zc.m;if(z==='ataca'||z==='mord'||z==='cae')return;
  if(A.va<.3&&armado()||A.va<.18){p.yT=simT+7;decir(p,A.ir>40?'man':'que');civ(p,'huye');return}
  const am=armado()&&A.va<.75;if(A.ir<30){decir(p,k||'que');civ(p,'queja',{T:1.6+A.ge})}else if(A.ir<60||am){decir(p,k||'ins');if(A.t==='cot')civ(p,'graba',{yo:1});else if(A.ge<.45&&Math.random()<.5)civ(p,'llama');else civ(p,'insulta',{T:2.4+A.ge*2})}else if(A.ir<82){decir(p,'emp');civ(p,'empuja')}else aPelear(p)}
function aPelear(p,ami){const A=alma(p);decir(p,ami?'ami':'ata',1);A.ir=Math.max(A.ir,90);civ(p,'ataca',{ob:A.t==='val'||p.seed*11%1<.3?1:0,hp0:A.hp});if(ami)return;let n=0;for(const q of peds){if(q===p||q.kid||q.old||q.ene||q.rag||q.st==='down'||q.rider||n>1||hyp(q.x-p.x,q.z-p.z)>8)continue;const B=alma(q);if(q.zc&&!['queja','insulta','extra','curiosea'].includes(q.zc.m))continue;if(q===A.am||B.t==='chu'||B.va>.8&&B.ge>.45){n++;aPelear(q,1)}else if(B.t==='cot')civ(q,'graba',{yo:1});else if(B.em>.5&&Math.random()<.5)civ(q,'llama')}}
// golpe o disparo a una persona: cae sin sangre, y luego se levanta
function dolor(p,n,dx,dz,bala_){if(p.kid||p.ene||p.rag||p.st==='down'||p.rider)return;const A=alma(p);A.hp-=n;A.rec=100;A.mi=1;humoA(p.x,alt(p.x,p.z)+1.25,p.z,.22,.35,dx,.3,dz,.45,0xd8d2c4);golpeC(.7);if(A.hp<=0||bala_){fama(bala_?-22:-10);for(const q of peds){if(q!==p&&!q.kid&&!q.zc&&!q.ene&&veA(q,p.x,p.z,26)){const B=alma(q);B.mi=1;q.yT=simT+12;civ(q,'susto',{T:.15+Math.random()*.4})}}p.zc=null;p.st='down';p.tSu=0;throwPed(p,dx*(bala_?3.4:2.6),dz*(bala_?3.4:2.6));return}
  fama(-5);if(A.hp<42&&A.va<.9||A.va<.3){p.yT=simT+12;if(Math.random()<.6){decir(p,'rin',1);civ(p,'rinde')}else civ(p,'huye')}else if(!p.zc||p.zc.m!=='ataca')aPelear(p);else{p.zc.tam=.35;p.kx_=dx;p.kz_=dz}}
// ---------- policía ----------
const PLC={L:[],t:-99,pe:0};
function pidePoli(){if(PLC.pe||PLC.L.length||simT-PLC.t<45||HI.on||CA.mis==='amigos')return;PLC.pe=simT+6+Math.random()*5}
function pasoPoli(dt){if(PLC.pe&&simT>PLC.pe){PLC.pe=0;PLC.t=simT;PLC.ho=0;PLC.av=0;for(let i=0;i<2;i++){const q=sitioE(26,44),e=q&&crea('poli',q[0]+i,q[1]);if(e){e.vig=1;e.cv=1;PLC.L.push(e)}}if(PLC.L.length){tonoC('sine',880,620,.14,.5);tonoC('sine',880,620,.14,.5,.6)}}
  if(!PLC.L.length)return;PLC.L=PLC.L.filter(e=>CA.en.includes(e)&&!e.mu);let c=1e9;for(const e of PLC.L)c=Math.min(c,hyp(e.x-player.x,e.z-player.z));if(!PLC.L.length)return;const n=PLC.L[0],T=simT-PLC.t;
  if(!PLC.ho){if(c<14&&!PLC.av){PLC.av=simT;const b={x:'¡Alto, policía! Baje el arma'};bocaE(n,'¡Alto, policía! Baje el arma');dice('La policía te ha visto. Guarda el arma y espera',5)}if((CA.tDis||-9)>simT-1.2&&c<40&&!CA.en.some(e=>e.b!=='a'&&!e.mu&&hyp(e.x-player.x,e.z-player.z)<30)||(PLC.gol||-9)>simT-1){PLC.ho=1;for(const e of PLC.L){e.b='m';e.D={...e.D,b:'m'};e.tB=0}fama(-12);grita('La policía va a por ti')}else if(PLC.av&&simT-PLC.av>13&&!PLC.ok){PLC.ok=1;bocaE(n,'Circule. Le estamos vigilando')}}
  if(CA.muerto||c>95||PLC.ok&&simT-PLC.av>22||T>150)for(const e of[...PLC.L])if(CA.muerto||oculto(e.x,e.z,30)){quita(e);PLC.L.splice(PLC.L.indexOf(e),1);PLC.ok=0}}
function bocaE(e,t){let b=BOC.L.find(b=>b.t<=0);if(!b){b={};BOC.L.push(b)}Object.assign(b,{p:e,x:t,t:3.2,n:1})}
// ---------- pasos de cada conducta ----------
const ALM={
 // algo raro: se para y mira de dónde viene
 extra(p,z,dt,A){gira(p,z.x,z.z,dt,5);if(A.mi>.62)return civ(p,'susto',{T:.1+Math.random()*.3});if(z.t>z.T){if(A.cu>.62&&A.mi<.55&&hyp(z.x-p.x,z.z-p.z)>8)return civ(p,'curiosea',{x:z.x,z:z.z});return calma(p)}},
 curiosea(p,z,dt,A){const d=hyp(z.x-p.x,z.z-p.z);if(A.mi>.62||z.am)return civ(p,'susto',{T:.1});if(d>7.5&&z.t<14){if(vaA(p,z.x,z.z,1.35,dt))z.t=14;return}gira(p,z.x,z.z,dt,4);z.gr=A.t==='cot'||A.cu>.8;if(!z.di){z.di=1;decir(p,z.gr?'gra2':'cur')}if(z.t>19+p.seed*9)calma(p)},
 manos(p,z,dt,A){gira(p,player.x,player.z,dt,7);if(!z.di&&z.t>.25){z.di=1;decir(p,'man')}if(apuntado(p))z.li=simT;const d=hyp(p.x-player.x,p.z-player.z);if(simT-(z.li||0)>1.6+A.mi||d>17){p.yT=simT+9;if(A.t==='cot'||A.em>.6)A.lla=1;fama(-2);civ(p,'huye')}else if(!z.ro&&A.t!=='blo'&&d>9&&Math.random()<dt*.35){p.yT=simT+9;chillaC(p);civ(p,'huye')}},
 encara(p,z,dt,A){gira(p,player.x,player.z,dt,7);const d=hyp(p.x-player.x,p.z-player.z);if(!z.di){z.di=1;decir(p,'enc',1)}if(d>2.1&&d<14)vaA(p,player.x,player.z,1.5,dt);if((CA.tDis||-9)>simT-.3){p.yT=simT+8;return civ(p,'huye')}if(z.t>3.2){A.ir=Math.max(A.ir,70+A.ge*30);A.ir>88?aPelear(p):civ(p,'empuja')}},
 queja(p,z,dt,A){gira(p,player.x,player.z,dt,6);if(z.t>z.T)calma(p)},
 insulta(p,z,dt,A){gira(p,player.x,player.z,dt,6);const d=hyp(p.x-player.x,p.z-player.z);if(d>3&&d<11&&z.t<z.T*.7)vaA(p,player.x,player.z,1.6,dt);if(z.t>z.T||d>16)calma(p)},
 empuja(p,z,dt,A){const d=hyp(p.x-player.x,p.z-player.z);if(!CA.pie||d>13||z.t>6)return calma(p);if(z.pa>0){z.pa-=dt;gira(p,player.x,player.z,dt,9);if(z.pa<.22&&!z.da){z.da=1;if(d<1.7){hiere(1,p.x,p.z,5);golpeC(.5)}}if(z.pa<=0){A.ir+=6;civ(p,'insulta',{T:2.2})}return}if(d<1.15)z.pa=.5;else vaA(p,player.x,player.z,3.1,dt)},
 ataca(p,z,dt,A){const d=hyp(p.x-player.x,p.z-player.z);if(CA.muerto||!CA.pie&&d>7||d>26||z.t>40||A.ir<20)return calma(p);if(z.am&&z.am[0]!==player&&z.am[1]<7)return civ(p,'huye');if(z.tam>0){z.tam-=dt;const x=p.x+(p.kx_||0)*dt*2.4,q=p.z+(p.kz_||0)*dt*2.4;if(!solido(x,q,.25)){p.x=x;p.z=q}return}if(armado()&&(CA.tDis||-9)>simT-.4&&A.va<.86){p.yT=simT+10;return civ(p,'huye')}A.ir-=dt*1.2;z.cg=(z.cg??.35)-dt;
  if(z.pa>0){z.pa-=dt;gira(p,player.x,player.z,dt,9);if(z.pa<.24&&!z.da){z.da=1;if(d<(z.ob?1.85:1.5)&&CA.pie){hiere(z.ob?9:5,p.x,p.z,2.2);golpeC(.8)}}return}
  if(d<1.2){gira(p,player.x,player.z,dt,8);if(z.cg<0){z.cg=.75+Math.random()*.6;z.pa=.45;z.da=0;z.la=-(z.la||1);if(Math.random()<.2)decir(p,'ata')}}else if(d<9&&recto(p.x,p.z,player.x,player.z))vaA(p,player.x,player.z,d<2.2?2.2:4.4,dt);else{irA(p,{x:player.x,z:player.z,yo:1},4.4,dt);p.cv_=p.vr}},
 rinde(p,z,dt,A){gira(p,player.x,player.z,dt,5);if(z.t>4.5+A.mi*2||hyp(p.x-player.x,p.z-player.z)>12){p.yT=simT+10;civ(p,'huye')}},
 llama(p,z,dt,A){const d=hyp(p.x-player.x,p.z-player.z);if(z.am&&z.am[1]<7)return civ(p,'huye');gira(p,player.x,player.z,dt,3);if(d<8){const a=p.h;anda(p,p.x-Math.sin(a)*3,p.z+Math.cos(a)*3,1.2,dt);p.h=a;p.cv_=1.2;z.at=1}else z.at=0;if(!z.di&&z.t>1){z.di=1;decir(p,'pol',1)}if(z.t>5.5){A.lla=0;fama(-4);pidePoli();calma(p)}},
 ayuda(p,z,dt,A){const q=z.q;if(!q||!peds.includes(q)||q.dead||q.zc&&(q.zc.m==='mord'||q.zc.m==='cae')||z.t>16)return z.am?civ(p,'huye'):calma(p);const c=q.st==='down'&&q.rag,x=c&&q.rag.P?q.rag.P[0].x:q.x,k=c&&q.rag.P?q.rag.P[0].z:q.z,d=hyp(x-p.x,k-p.z);if(z.am&&z.am[1]<2.6)return civ(p,'huye');if(d>1.15){if(vaA(p,x,k,z.am?5:2.6,dt)&&z.pn>2)calma(p);return}gira(p,x,k,dt,7);z.ag=(z.ag||0)+dt;if(!z.di){z.di=1;decir(p,z.am?'ayu':'con')}if(z.ag>(c?2.4:1.1)){if(c){alza(q);q.zc.con=p}const am=z.am;if(am){civ(p,'huye');if(q.zc||!q.kid)civ(q,q.kid?'sigue':'huye',{li:p})}else{civ(p,'consuela',{q})}}},
 consuela(p,z,dt,A){const q=z.q;if(z.am)return civ(p,'susto',{T:.1});if(!q||!peds.includes(q)||z.t>7+p.seed*5)return calma(p);gira(p,q.x,q.z,dt,4)},
 sigue(p,z,dt,A){const t=z.li||tutor(p);if(!t||!peds.includes(t)||t.rag||t.st==='down')return civ(p,'huye');const d=hyp(t.x-p.x,t.z-p.z),m=t.zc&&t.zc.m,Q=t.zc&&t.zc.Q;if(m==='esconde'&&t.zc.f&&d<4){if(t.zc.den){if(d<1.3||z.t>9)return civ(p,'esconde',{Q,f:1,den:1,re:t});vaA(p,Q.x,Q.z,4,dt);return}if(d<1.6){z.oc=1;z.ag=1;gira(p,t.x,t.z,dt,3);return}}z.ag=z.oc=0;if(!t.zc&&z.t>2){return calma(p)}if(m==='huye'&&!p.kid&&z.t>9)return civ(p,'huye');if(d>1){if(vaA(p,t.x,t.z,Math.min(p.kid?4.3:5,1.4+d*1.6),dt)&&z.pn>3)civ(p,'huye')}},
 esconde(p,z,dt,A){const Q=z.Q,e=z.am;z.oc=z.f?1:0;if(!z.f){const d=hyp(Q.x-p.x,Q.z-p.z);if(z.gr)p.lentC=.8;if(d<.55){z.f=1;z.t=0;if(Q.l&&!Q.R){z.den=1}else if(Q.R&&SA.act.includes(Q.R)){z.f=.5;z.i=0;z.C=[munS(Q.R,Q.R.sd,.9)];for(let i=0;i<14;i++){const q=munS(Q.R,(Math.random()-.5)*(Q.R.w-1),1.6+Math.random()*(Q.R.D-2.4));if(!solido(q[0],q[1],.3)){z.C.push(q);break}}}else decir(p,'esc');return}if(vaA(p,Q.x,Q.z,(p.kid?4.2:p.old?3.1:4.3+p.k)*(p.lentC||1),dt)||z.t>11||e&&e[1]<1.8){p.noE=simT+8;chillaC(p);civ(p,'huye')}return}
  if(z.f===.5){const q=z.C[z.i];if(!q){z.f=1;z.t=0;decir(p,'esc');return}if(hyp(q[0]-p.x,q[1]-p.z)<.4||z.t>7){z.i++;return}vaA(p,q[0],q[1],2.6,dt);return}
  if(z.den){if(e){z.li=0}else z.li=(z.li||0)+dt;if(z.li>7+p.seed*6&&(!z.re||!z.re.zc||!z.re.zc.den)){z.den=0;z.oc=0;p.x=Q.x;p.z=Q.z;const l=Q.l;p.h=Math.atan2(l[2],-l[3]);calma(p,1)}return}
  if(e){z.li=0;z.mi=(z.mi??1+Math.random()*2)-dt;if(z.mi<-.9)z.mi=1.8+Math.random()*2.5;gira(p,e[0].x,e[0].z,dt,3);if(e[1]<(Q.R?2:3.2)&&libreV(p.x,p.z,e[0].x,e[0].z)){p.noE=simT+7;chillaC(p);civ(p,'huye')}}else{z.li=(z.li||0)+dt;z.mi=-.3;if(z.li>4.5+p.seed*4){z.oc=0;if(Q.R&&SA.act.includes(Q.R)&&!z.sa){z.sa=1;p.x+=0}calma(p,1)}}},
 sale(p,z,dt,A){const q=z.C[z.i||0];if(!q||z.t>9)return calma(p);if(hyp(q[0]-p.x,q[1]-p.z)<.45){z.i=(z.i||0)+1;return}vaA(p,q[0],q[1],1.5,dt)},
 gracias(p,z,dt,A){const d=hyp(p.x-player.x,p.z-player.z);if(z.am&&z.am[0]!==player&&z.am[1]<9&&!z.di)return civ(p,'sigueY');if(!CA.pie&&d>9||z.t>13)return calma(p);if(d>2.3&&!z.di){irA(p,{x:player.x,z:player.z,yo:1},3.6,dt);p.cv_=p.vr;return}gira(p,player.x,player.z,dt,6);if(!z.di){z.di=1;z.t=0;decir(p,'gra',1);A.gra=1;A.ir=A.rec=0}if(z.t>1.7&&!z.re){z.re=1;if(A.em>.35||Math.random()<.4){const a=p.h;cofre(p.x+Math.sin(a)*1.1,p.z-Math.cos(a)*1.1,CA.hp<60?'vida':'balas');p.tDe=0;decir(p,'reg',1)}}if(z.t>3)civ(p,A.t==='mie'||p.old?'huye':'sigueY')},
 sigueY(p,z,dt,A){const d=hyp(p.x-player.x,p.z-player.z);if(z.t>26||d>32||CA.muerto)return calma(p);if(z.am&&z.am[0]!==player&&z.am[1]<2.4)return civ(p,'huye');if(d>3.4){irA(p,{x:player.x,z:player.z,yo:1},Math.min(6,1.6+d*.8),dt);p.cv_=p.vr}else if(z.am)gira(p,z.am[0].x,z.am[0].z,dt,5);else gira(p,player.x+Math.sin(CA.yaw)*9,player.z-Math.cos(CA.yaw)*9,dt,3);if((ALM.tA||0)<simT)for(const e of CA.en){if(e.b==='a'||e.mu)continue;const q=hyp(e.x-player.x,e.z-player.z);if(q<9&&Math.abs(wrap(Math.atan2(e.x-player.x,-(e.z-player.z))-CA.yaw))>1.5){ALM.tA=simT+6;p.tDe=0;decir(p,'avi',1);break}}},
 levanta(p,z,dt,A){if(z.t>1.7){if(z.am)return civ(p,'huye');if(p.yT>simT)return civ(p,'huye');z.con?civ(p,'shock',{T:5}):A.rec>60&&A.va>.8?molesta(p,20):civ(p,'shock',{T:5+p.seed*8})}},
 shock(p,z,dt,A){if(z.am)return civ(p,'susto',{T:.2});if(!z.di){z.di=1;decir(p,'sho')}if(z.t>z.T)calma(p)},
 discute(p,z,dt,A){const c=z.c,o=z.o,yo=!o||o===player,X=yo?player.x:o.x,Z=yo?player.z:o.z,d=hyp(X-p.x,Z-p.z);if(z.am)return deja(p,c),civ(p,'huye');if(z.vu){const q=z.vu;if(hyp(q[0]-p.x,q[1]-p.z)<.7||z.t>26){if(c&&cars.includes(c)){c.fixed=false;c.apk=0;c.dis=0}p.dead=true;return}vaA(p,q[0],q[1],1.7,dt);return}if(d>(yo&&!CA.pie?3:1.6)&&d<14&&z.t<9)vaA(p,X,Z,1.9,dt);else gira(p,X,Z,dt,6);if((z.di=(z.di??.3)-dt)<0){z.di=3.4+Math.random()*2;p.tDe=0;decir(p,'tra')}if(yo&&CA.pie&&z.t>5&&A.ge>.7&&d<3&&!z.em){z.em=1;hiere(1,p.x,p.z,4);A.ir+=20}if(A.ir>85){deja(p,c);return aPelear(p)}if(z.t>11+A.ge*7||d>18)z.vu=z.p0}};
const deja=(p,c)=>{if(c){c.aband=1;c.dis=0}};
const apuntado=p=>{if(!armado()||!(keys.mb||keys.mf)||CA.rel>0)return false;const dx=p.x-player.x,dz=p.z-player.z,d=hyp(dx,dz);return d<16&&Math.abs(wrap(Math.atan2(dx,-dz)-CA.yaw))<Math.max(.05,.42/d)&&libreV(player.x,player.z,p.x,p.z)};
// se acaba: cada uno vuelve a su vida a su manera
function calma(p,mi){const A=alma(p),z=p.zc;if(!z)return;p.lentC=1;if(z.Q&&z.Q.R&&!z.sq&&SA.act.includes(z.Q.R)){const R=z.Q.R;locS(R,p.x,p.z);if(SA.o>.2)return civ(p,'sale',{C:[munS(R,R.sd,.9),munS(R,R.sd,-1.2)],i:0})}
  if(A.lla&&hyp(p.x-player.x,p.z-player.z)<45&&!z.am){A.lla=0;return civ(p,'llama')}
  if((mi||A.mi>.6)&&!p.post){p.post=1;A.mi=.4;const r=p.seed*41%1;if(A.t==='ayu'){const q=aQuien(p);if(q)return civ(p,'ayuda',{q})}if(A.t==='blo'||A.t==='mie'&&r<.4)return civ(p,'shock',{T:12+r*14});if(A.cu>.62){const c=peds.find(q=>q.ene&&hyp(q.x-p.x,q.z-p.z)<26);if(c)return civ(p,'curiosea',{x:c.x,z:c.z})}decir(p,'cal')}
  p.post=0;if(!vuelveC(p)){if(z.m!=='jad')civ(p,'jad',{t:-2-Math.random()*4})}}
function alza(q){const P=q.rag&&q.rag.P;if(P){q.x=P[0].x;q.z=P[0].z}for(let i=bodies.length-1;i>=0;i--)if(bodies[i].q===q)bodies.splice(i,1);q.rag=null;q.zc=null;q.st='walk';q.tSu=0;q.salt=0;for(let r=.0;r<2.5&&(solido(q.x,q.z,.25)||cocheC(q.x,q.z,.15));r+=.3){for(let a=0;a<8;a++){const x=q.x+Math.cos(a*.785)*r,z=q.z+Math.sin(a*.785)*r;if(!solido(x,z,.28)&&!cocheC(x,z,.2)){q.x=x;q.z=z;break}}}civ(q,'levanta')}
{const c0=pasoCiv;pasoCiv=(p,dt)=>{const z=p.zc,A=alma(p),d2=hyp(p.x-player.x,p.z-player.z);
  if(z.m==='susto'&&z.t+dt>z.T){z.t+=dt;const am=amenC(p);if(!am&&!(A.mi>.6))return calma(p);const e=am?am[0]:null;return void decideZ(p,e,am?hyp(p.x-e.x,p.z-e.z):12)}
  if(z.m==='graba'&&z.yo){z.t+=dt;gira(p,player.x,player.z,dt,5);z.at=0;p.cur=0;if(z.t>8+p.seed*6){A.lla=A.em>.25?1:0;calma(p)}else if(d2<4&&A.va<.5){const a=p.h;anda(p,p.x-Math.sin(a)*3,p.z+Math.cos(a)*3,1.1,dt);p.h=a;p.cur=1.1;z.at=1;p.ph-=1.1*dt*3.1}p.th=p.h;return}
  if(z.m==='jad'&&z.t>2.5+p.seed*2&&!z.am){z.t+=dt;if(!p.post){calma(p,1);return}}
  if(z.m==='huye'){if(z.ce===undefined)z.ce=1.5+Math.random()*2.5;if((z.ce-=dt)<0){z.ce=3+Math.random()*3;if(z.am&&z.am[1]>7&&A.t!=='val'&&aEsconder(p,z.am[0]))return}}
  const f=ALM[z.m];if(!f)return c0(p,dt);z.t+=dt;if((z.ta=(z.ta??0)-dt)<=0){z.ta=(d2<25?.18:d2<60?.4:.8)+Math.random()*.1;z.am=amenC(p);if(z.am&&z.am[0]!==player&&!z.f&&['queja','insulta','empuja','manos','encara','extra','curiosea','llama','rinde','shock'].includes(z.m)&&(z.am[1]<9||veA(p,z.am[0].x,z.am[0].z)))return void civ(p,'susto',{T:.12+Math.random()*.25})}
  p.cv_=0;f(p,z,dt,A);if(!p.zc)return;const v=p.cv_||0;p.cur=v;p.vr=v?p.vr:p.vr*.8;p.th=p.h;p.ph+=v*dt*(v>2.5?2.35:3.1)*(z.at?-1:1)}}
// ---------- posturas ----------
function posAlma(p,z,P,w,a){const A=alma(p),t=z.t,q=PDEF,ph=Math.sin(simT*3.1+p.seed*20);switch(z.m){
  case'extra':return mezP({...q,down:1.12},{...q,down:1.08,lean:.03,sh:[.15,.25],el:[.5,.6],nod:-.1,look:Math.sin(simT*2+p.seed*9)*.35},suv(0,.25,t));
  case'curiosea':return a>.1?{...P,sh:[P.th[1]*.8,-P.th[1]*.8],el:[.4,.4],lean:-.05}:z.gr?{...q,sh:[1.45,1.5],el:[.55,.6],down:.92,lean:.03}:{...q,sh:[.2,1.1],el:[.3,2.1],lean:-.06,look:ph*.3,down:1.1};
  case'manos':{const k=suv(0,.35,t),M={...q,sh:[2.55+w*.03,2.5-w*.03],el:[.35,.4],down:.75,lean:.05,nod:.05,kn:[.12,.12]};if(A.t==='mie'||A.t==='blo')Object.assign(M,{hip:.5,th:[.15,1.35],kn:[1.7,1.45],lean:-.08+w*.01,nod:.15,sh:[2.3+w*.06,2.35-w*.06]});return mezP(q,M,k)}
  case'encara':return a>.1?{...P,sh:[P.th[1]*.6+.1,-P.th[1]*.6+.1],el:[.7,.7],lean:.04,down:.98}:{...q,sh:[.75+ph*.12,.8-ph*.12],el:[.35,.35],down:.62,lean:.05,nod:-.15};
  case'queja':return{...q,sh:[1.1+w*.2,1.25-w*.16],el:[1.0,1.0],down:.9,lean:-.03,look:0,nod:-.05+ph*.06};
  case'insulta':return{...P,sh:[.3,1.75+w*.16],el:[.6,.25+Math.abs(w)*.3],down:.98,lean:-.1,tw:.12+w*.05,nod:-.1};
  case'empuja':{const k=z.pa>0?Math.sin((1-z.pa/.5)*Math.PI):0;return{...P,sh:[1.15+k*.35,1.15+k*.35],el:[1.35-k*1.3,1.35-k*1.3],down:1.02,lean:-.08-k*.25}}
  case'ataca':{if(z.tam>0)return{...q,lean:.2,sh:[1,.9],el:[1.5,1.4],nod:-.3,th:[.2,-.2],kn:[.2,.2]};const k=z.pa>0?Math.sin((1-z.pa/.45)*Math.PI):0,L=z.la>0;return z.ob?{...P,sh:[.9,1.2+k*1.35],el:[.9,1.1-k*.95],down:.95,lean:-.08-k*.15,tw:.25-k*.75}:{...P,sh:L?[1.15+k*.35,1.05]:[1.05,1.15+k*.35],el:L?[1.95-k*1.85,2.0]:[2.0,1.95-k*1.85],down:.95,lean:-.1-k*.12,tw:(L?-1:1)*k*.45}}
  case'rinde':return mezP(q,{...q,hip:.48,th:[.1,1.3],kn:[1.75,1.4],sh:[2.4+w*.05,2.45-w*.05],el:[.5,.5],down:.8,nod:.25,lean:-.1},suv(0,.4,t));
  case'llama':return{...P,sh:[.2,.8],el:[.4,2.4],down:1.05,lean:-.03,look:ph*.4,tw:0};
  case'ayuda':case'consuela':if(a>.1)return P;return z.q&&(z.q.rag||z.q.zc&&['shock','levanta'].includes(z.q.zc.m))?{...q,hip:.52,th:[.25,1.4],kn:[1.7,1.5],sh:[.85,1.1+ph*.08],el:[.5,.4],lean:-.3,nod:.2}:{...q,sh:[.3,1.25],el:[.3,.35+ph*.1],lean:-.1};
  case'sigue':if(z.ag)return{...q,hip:.44,th:[1.55,1.45],kn:[2.0,1.95],ft:[.3,.3],lean:-.42,sh:[.9,.95],el:[1.7,1.7],nod:.1,look:ph*.4};return P;
  case'esconde':case'sale':{if(z.m==='sale'||!z.f||z.f===.5)return z.f===.5||z.m==='sale'?{...P,lean:-.22,nod:-.1}:P;const pe=z.mi<0?suv(0,.3,-z.mi)*(1-suv(.6,.9,-z.mi)):0;return mezP({...q,hip:.40,th:[1.75,1.6],kn:[2.15,2.05],ft:[.35,.35],lean:-.55,sh:[1.0+w*.02,1.05-w*.02],el:[1.75,1.8],down:.95,nod:.25,look:0},{...q,hip:.60,th:[1.2,1.0],kn:[1.55,1.4],ft:[.3,.3],lean:-.35,sh:[.8,.9],el:[1.4,1.5],nod:-.25,look:Math.sin(simT*3)*.5},pe)}
  case'gracias':return z.di?{...q,sh:[.2,z.t<1.5?2.2:1.05],el:[.3,z.t<1.5?.6+w*.18:.35],lean:-.04}:P;
  case'sigueY':return a>.1?P:{...q,look:Math.sin(simT*1.1+p.seed*7)*.7,sh:[.2,.25],el:[.5,.55]};
  case'levanta':return mezP(PBOCA,q,suv(.15,1.6,t));
  case'shock':return mezP(q,{...q,hip:.16,sp:.1,th:[1.35+ph*.01,1.25],kn:[1.85,1.75],sh:[.95,1.0],el:[1.3,1.35],down:.95,lean:-.35+ph*.015,nod:.4,look:0},suv(0,.9,t)*(1-suv((z.T||9)-.8,z.T||9,t)));
  case'discute':return a>.1&&P.th?{...P,sh:[.4,1.2+w*.2],el:[.7,.7]}:{...q,sh:[.9+ph*.35,1.2+w*.22],el:[.9,.8],lean:-.07,nod:-.05,tw:ph*.1,down:.95};
}return null}
// quien anda tan tranquilo también enseña cómo es
{const a0=posAc;posAc=(p,s,c,amp,P)=>{P=a0(p,s,c,amp,P);if(!JG.on||p.kid||p.ac||p.gT>0)return P;const A=alma(p),k=amp;switch(A.t){case'chu':P.down=.92;P.lean=(P.lean||0)+.07;P.nod=(P.nod||0)-.1;P.tw=(P.tw||0)*1.9;break;case'mie':P.lean=(P.lean||0)-.09;P.nod=(P.nod||0)+.1;if(!p.mov&&!p.tel){P.sh=[.45,.5];P.el=[1.5,1.55]}break;case'lid':P.lean=(P.lean||0)+.03;P.nod=(P.nod||0)-.05;break;case'val':P.down=1.0;break;case'cot':P.look=(P.look||0)+Math.sin(simT*.8+p.seed*30)*.5;break;case'blo':P.nod=(P.nod||0)+.16;break}return P}}
// ---------- lo que cada uno percibe ----------
let tVi=0;
function pasoAlmas(dt){const P=player,pie=CA.pie&&!CA.muerto,fz=famaDe(P.x,P.z);SUC.L=SUC.L.filter(s=>simT-s.t<1.6);
  for(const p of peds){if(p.ene||p.yoM||p.rider)continue;const dx=p.x-P.x,dz=p.z-P.z;if(Math.abs(dx)>95||Math.abs(dz)>95)continue;const d=hyp(dx,dz);
    if(p.st==='down'){if(p.rag&&!p.kid){p.tSu=(p.tSu||0)+dt;if(p.tSu>7+p.seed*7&&!CA.en.some(e=>e.b!=='a'&&!e.mu&&hyp(e.x-p.x,e.z-p.z)<9))alza(p)}continue}if(p.rag)continue;
    const A=alma(p),z=p.zc;
    // choque de hombros contigo
    if(pie&&d<.56&&Math.abs(CA.y-alt(P.x,P.z))<1.2&&!(z&&(z.m==='mord'||z.m==='cae'))){const k=(.56-d)/(d||1),x=p.x+dx*k+(d?0:.05),q=p.z+dz*k;if(!solido(x,q,.22)&&!cocheC(x,q,.1)){p.x=x;p.z=q}else{P.x-=dx*k*.6;P.z-=dz*k*.6}if(P.v>1.6&&(p.tCo||0)<simT){p.tCo=simT+1.3;molesta(p,P.v>5.5?34:17)}}
    A.ir=Math.max(0,A.ir-dt*(1+A.ca*2)*(z&&z.m==='ataca'?.3:1));A.mi=Math.max(0,A.mi-dt*(.02+A.ca*.06));if(!z&&A.mi<.1)p.post=0;
    if((p.tAl=(p.tAl??Math.random()*.4)-dt)>0)continue;p.tAl=d<25?.16:d<60?.42:.9;
    // oír
    for(const s of SUC.L){if(s.n<=A.uO)continue;A.uO=Math.max(A.uO,s.n);if(s.k==='grito'&&s.x===p.x&&s.z===p.z)continue;const e=hyp(s.x-p.x,s.z-p.z);if(e>s.r)continue;let n=SUI[s.k]*(1.15-e/s.r*.75)*(1.35-A.ca*.55);if(e>5&&!libreV(p.x,p.z,s.x,s.z))n*=.6;A.mi=Math.min(1.2,A.mi+n);if(s.yo&&(s.k==='tiro'||s.k==='bum')&&e<30&&veA(p,s.x,s.z,30)){p.yT=simT+8;if(A.t==='cot'||A.em>.7)A.lla=1;if(e<14)A.rec=Math.max(A.rec,30)}if(z&&!['extra','curiosea','queja','consuela','shock','sigueY','gracias'].includes(z.m))continue;
      if(A.mi>.62){if(z&&(z.m==='sigueY'||z.m==='gracias')&&s.yo)continue;if(s.k==='grito'&&A.mi<.95&&!z)civ(p,'extra',{x:s.x,z:s.z,T:.4+Math.random()*.6});else civ(p,'susto',{T:.08+p.seed*.4});p.oS=s}else if(!z&&A.mi>.2){civ(p,'extra',{x:s.x,z:s.z,T:1.1+p.seed*1.8});if(Math.random()<.4)decir(p,'raro')}}
    if(p.zc&&p.zc!==z)continue;const zm=p.zc&&p.zc.m;
    // te ve apuntarle
    if(pie&&d<16&&(!zm||['extra','curiosea','queja','insulta','graba','consuela','llama'].includes(zm))&&apuntado(p)&&(d<7||mirP(p,P.x,P.z)<1.9)){p.apT=(p.apT||0)+.16;if(p.apT>.3){p.apT=0;p.yT=simT+3;A.rec=Math.max(A.rec,40);if(p.kid){civ(p,'sigue');continue}if(A.va>.78&&A.ge>.35&&Math.random()<.6||A.t==='chu'&&Math.random()<.5)civ(p,'encara');else if(A.t==='cot'&&d>7||Math.random()<.16){chillaC(p);p.yT=simT+9;civ(p,'huye')}else civ(p,'manos')}continue}else p.apT=0;
    if(zm)continue;if(A.lla&&d>9&&!CA.en.some(e=>e.b!=='a'&&!e.mu)&&d<50){A.lla=0;civ(p,'llama');continue}
    if(d>15||!pie)continue;const cv=(p.tSa||0)<simT&&veA(p,P.x,P.z,13);if(!cv)continue;p.tSa=simT+7+Math.random()*14;
    if(A.rec>35&&!A.gra){if(A.va>.6){A.ir=Math.max(A.ir,A.rec*.55);p.tDe=0;decir(p,'rec');civ(p,A.ir>40?'insulta':'queja',{T:2})}else{p.yT=simT+6;decir(p,'mal');civ(p,'huye')}continue}
    if(fz<=-40){if(A.va<.55){p.yT=simT+6;decir(p,'mal');civ(p,'huye')}else if(Math.random()<.4)decir(p,'mal');if(A.em>.6&&Math.random()<.25)A.lla=1}
    else if((fz>=40||A.gra)&&Math.random()<.6){decir(p,'her');p.gT=1.8;p.g='gracias';p.th2=Math.atan2(P.x-p.x,-(P.z-p.z));if(fz>=70&&A.em>.7&&(FMA.re||0)<simT&&d<6){FMA.re=simT+60;civ(p,'gracias')}}
    else if(p.ac!=='perro'&&A.em>.5&&!p.mov&&(tVi<simT)){const q=aQuien(p);if(q){tVi=simT+1;civ(p,'ayuda',{q})}}}
  // la gente ayuda aunque tú no estés cerca
  if(tVi<simT){tVi=simT+1.2;for(const q of peds)if(q.st==='down'&&q.rag&&!q.ene&&!q.yoM&&hyp(q.x-P.x,q.z-P.z)<60){let n=0;for(const p of peds){if(p.zc||p.kid||p.ene||p.rag||p.st==='down'||p.rider||n>2)continue;const e=hyp(p.x-q.x,p.z-q.z);if(e>16||!veA(p,q.x,q.z,16))continue;const A=alma(p);if(A.em>.62&&!(q.ayu_&&q.ayu_.zc&&q.ayu_.zc.q===q)&&!(p.yT>simT)){q.ayu_=p;civ(p,'ayuda',{q});n++}else if(A.cu>.6||Math.random()<.2){civ(p,'curiosea',{x:q.x,z:q.z});n++}}}}
  // conductores: pisan a fondo si tienen zombis cerca
  if((ALM.tC=(ALM.tC||0)-dt)<0){ALM.tC=.5;for(const c of cars){if(c.fixed||c.parked)continue;let k=0;if(Math.abs(c.x-P.x)<80&&Math.abs(c.z-P.z)<80)for(const e of CA.en)if(e.b!=='a'&&!e.mu&&Math.abs(e.x-c.x)<16&&Math.abs(e.z-c.z)<16){k=1;break}if(k){if(c.b0_===undefined)c.b0_=c.bold;c.bold=c.b0_*1.6;c.tBo=simT+4}else if(c.b0_!==undefined&&c.tBo<simT){c.bold=c.b0_;c.b0_=undefined}}}
  persianas(dt);pasoPoli(dt)}
{const s0=stepPeds;stepPeds=dt=>{s0(dt);if(JG.on&&CA.en&&!player.dk){const n0=NV;NV=0;pasoAlmas(dt);NV=n0;if(peds.some(p=>p.dead))peds=peds.filter(p=>!p.dead)}}}
// ---------- enganches ----------
{const a0=asusta;asusta=(x,z,R)=>{if(!JG.on)return a0(x,z,R);const yo=hyp(x-player.x,z-player.z)<1.5;if(R===38){CA.tDis=simT;suceso('tiro',x,z,55,yo)}else if(R>=60)suceso('bum',x,z,85,hyp(x-player.x,z-player.z)<60)}}
{const c0=chillaC;chillaC=(p,f)=>{c0(p,f);suceso('grito',p.x,p.z,18)}}
{const d0=drainEvents;drainEvents=()=>{if(JG.on)for(const e of events){if(e.t==='skid'&&e.b&&Math.abs(e.b.v||0)>5)suceso('frenazo',e.b.x,e.b.z,26,e.b===player);else if(e.t==='cristales')suceso('cristal',e.x,e.z,24);else if(e.t==='pedhit'){suceso('choque',e.x,e.z,30);if(hyp(e.x-player.x,e.z-player.z)<4&&!CA.pie){fama(-14);for(const p of peds)if(!p.kid&&!p.ene&&hyp(p.x-e.x,p.z-e.z)<20&&alma(p).em>.55)p.al.lla=1}}else if(e.t==='impact'&&!e.wall){if(e.da+e.db>3)suceso('choque',e.cx,e.cz,30);if(e.b&&e.vn>.8&&e.vn<8)bronca(e.a,e.b)}}d0()}}
function sacaCond(c){const w=c.W/2+.55;for(const u of[-1,1]){const x=c.x+c.fz*u*w,z=c.z-c.fx*u*w;if(solido(x,z,.3)||cocheC(x,z,.15))continue;const p={...mkPed(blocks[0],0),st:'jay',x,z,h:c.h,jx:0,jz:0,jd:20,kid:false,ac:null};peds.push(p);c.fixed=true;c.v=0;c.apk=1;c.dis=1;puertaS(null);return p}return null}
function bronca(a,b){if((ALM.tB||0)>simT||CA.en.some(e=>e.b!=='a'&&!e.mu&&hyp(e.x-b.x,e.z-b.z)<30))return;const N=[a,b].filter(c=>c&&!c.player&&NOMV[c.kind]&&c.kind!=='bus'&&c.kind!=='moto'&&!c.parked&&!c.fixed&&!c.aband&&!c.arde);if(!N.length||hyp(b.x-player.x,b.z-player.z)>70)return;ALM.tB=simT+9;const S=N.map(c=>[sacaCond(c),c]).filter(q=>q[0]);S.forEach(([p,c],i)=>{const A=alma(p);A.ir=25+A.ge*30;civ(p,'discute',{c,o:S[1-i]?S[1-i][0]:player,p0:[p.x,p.z]})})}
{const m0=monta_;monta_=()=>{const n=peds.length,c=CA.ce&&CA.ce.q,ro=c&&!c.parked&&!c.aPk&&c.kind&&!c.dis&&!c.aband&&cars.includes(c),di=c&&c.dis;m0();if(CA.pie)return;if(di)for(const p of peds)if(p.zc&&p.zc.m==='discute'&&p.zc.c===c){p.zc.c=null;fama(-9);const A=alma(p);A.rec=90;decir(p,'rob',1);A.va>.5?aPelear(p):(A.lla=1,p.yT=simT+8,civ(p,'huye'))}if(!ro||peds.length<=n)return;fama(-9);for(let i=n;i<peds.length;i++){const p=peds[i],A=alma(p);A.rec=90;p.pr=0;p.tDe=0;if(i===n)decir(p,'rob',1);if(A.va>.62&&!p.old)aPelear(p);else if(A.ge>.4||A.cu>.6){A.lla=1;civ(p,'insulta',{T:3})}else{A.lla=A.em>.3?1:0;p.yT=simT+8;civ(p,'huye')}}}}
{const u0=usaArma;usaArma=dt=>{const g=CA.gi;u0(dt);if(CA.gi===g||!ARM[CA.arma].me)return;const A=ARM[CA.arma],s=Math.sin(CA.yaw),c=-Math.cos(CA.yaw);let B=null,m=A.al+.15;for(const p of peds){if(p.kid||p.ene||p.rag||p.st==='down'||p.rider)continue;const dx=p.x-player.x,dz=p.z-player.z,d=hyp(dx,dz);if(d<m&&(dx*s+dz*c)/(d||1)>.6){m=d;B=p}}if(B){CA.tDis=CA.arma?simT:CA.tDis;if(CA.arma)PLC.gol=PLC.L.length?simT:-9;dolor(B,CA.arma?70:26,s,c)}}}
{const b0=bala;bala=(o,d,n,b,tr)=>{let B=null,m=90;for(const p of peds){if(p.ene||p.rag||p.st==='down'||p.rider)continue;const dx=p.x-o.x,dz=p.z-o.z,l=dx*d.x+dz*d.z;if(l<0||l>m+1||dx*dx+dz*dz-l*l>9)continue;const y=alt(p.x,p.z)+KH,q=p.zc&&p.zc.oc?.55:1;for(const[h,r]of[[1.55,.16],[1.2,.26],[.8,.25]]){const t=bola(o,d,p.x,y+h*q*(p.kid?.7:1),p.z,r);if(t<m){m=t;B=p}}}if(B){const t0=choca(o,d,150)[0],[e,te]=apunta(o,d,t0,1);if(m>t0||e&&te<m)B=null}if(!B){b0(o,d,n,b,tr);if(PLC.L.length){const[e]=apunta(o,d,60);if(e&&e.vig)PLC.gol=simT}return}if(B.kid){B.yT=simT+9;civ(B,'sigue');b0(o,d,n,b,tr);return}if(tr){const f=vE.copy(o).addScaledVector(d,m).sub(b),L=f.length();traza(b,f.divideScalar(L||1),L,0)}dolor(B,n*3,d.x,d.z,1)}}
{const h0=hitPeds;hitPeds=b=>{if(!JG.on||!b.player||CA.pie)return h0(b);const S=peds.filter(q=>q.st!=='down'&&Math.abs(q.x-b.x)<4&&Math.abs(q.z-b.z)<5).map(q=>[q,q.salt||0]);h0(b);for(const[q,s]of S)if(q.st!=='down'&&q.salt===.35&&(q.tRo||0)<simT){q.tRo=simT+2;q.zc||molesta(q,24)}}}
{const s0=suma;suma=(n,t)=>{s0(n,t);if(t==='Persona salvada'&&JG.on)fama(13)}}
// si matas al zombi que iba a por alguien, lo recuerda
{const m0=muere;muere=(e,dx,dz,f)=>{const v=e.b==='z'&&!e.mu;m0(e,dx,dz,f);if(!v||!JG.on||!e.mu&&CA.en.includes(e)||hyp(e.x-player.x,e.z-player.z)>45)return;let n=0;for(const p of peds){if(n||p.ene||p.kid||p.rag||!p.zc||(p.grT||0)>simT||hyp(p.x-e.x,p.z-e.z)>9||!['huye','paral','esconde','pelea','tro','graba','ayuda','shock'].includes(p.zc.m))continue;if(e.B&&e.B.ci===p||hyp(p.x-e.x,p.z-e.z)<8){n=1;p.grT=simT+50;fama(6);const A=alma(p);A.rec=0;A.gra=1;p.yT=0;if(p.zc.m!=='esconde'&&!(p.inf>0))setTimeout(()=>{if(peds.includes(p)&&p.zc&&!p.rag&&CA.pie&&p.zc.m!=='mord'&&p.zc.m!=='cae')civ(p,'gracias')},700)}}}}
{const b0=blanco;blanco=e=>{if(e.b!=='z')return b0(e);const O=peds.filter(q=>q.zc&&q.zc.oc&&hyp(q.x-e.x,q.z-e.z)>1.9);if(!O.length)return b0(e);for(const q of O){q.r0_=q.rag;q.rag=1}const r=b0(e);for(const q of O)q.rag=q.r0_;return r}}
{const l0=limpiaC;limpiaC=()=>{l0();SUC.L=[];BOC.L.forEach(b=>{b.t=0;b.e&&(b.e.hidden=true)});for(const[,q]of PSI.C)scene.remove(q.m);PSI.C.clear();PLC.L=[];PLC.pe=0;for(const c of cars){if(c.dis){c.fixed=false;c.apk=0;c.dis=0}if(c.b0_!==undefined){c.bold=c.b0_;c.b0_=undefined}}FMA.B={};FMA.av={}}}
// objetos en la mano
const OBM=[];
{const d0=dibCiv;dibCiv=()=>{OBM.length=0;d0()}}
{const h0=human;human=function(){const r=h0.apply(this,arguments);if(human.p&&human.p.zc&&human.p.zc.ob){const h=BM[11].elements,z=human.p.zc,g=z.pa>0?Math.sin((1-z.pa/.45)*Math.PI):0;OBM.push([h[12],h[13]+lastDy,h[14],human.p.h,1.1-g*1.7])}human.p=null;return r}}
{const h0=CA.humanos;CA.humanos=()=>{h0();const I=CA.gm&&CA.gm.bate;if(I)for(const o of OBM){if(I.count>=I.instanceMatrix.count)break;aM.makeRotationFromEuler(eR.set(o[4],-o[3],0));aM.setPosition(o[0],o[1],o[2]);I.setMatrixAt(I.count++,aM);I.visible=true;I.instanceMatrix.needsUpdate=true}OBM.length=0;bocas(clamp(simT-(BOC.s_??simT),0,.1));BOC.s_=simT}}
