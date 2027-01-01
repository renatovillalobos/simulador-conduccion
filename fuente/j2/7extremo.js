// ===== Modo extremo: una vida, niveles por minuto, jefe cada tres, reglas que cambian =====
const esExt=()=>CA.mis==='extremo'||enRed()&&RED.m&&RED.m.md==='e';
const REGX={
 punos:{n:'Solo puños',d:'Las armas no funcionan. Los puños pegan el triple',T:34,paso(){if(CA.arma!==0){CA.armaA=CA.arma;CA.arma=0;pintaA();CA.rel=0}},fin(){if(CA.armaA!==undefined){CA.arma=CA.armaA;CA.armaA=undefined;pintaA()}}},
 quema:{n:'El suelo quema',d:'Sube a la acera o a un coche: la calzada abrasa',T:36,paso(dt,E){const p=player,en=onRoad(p.x,p.z)&&(CA.pie?CA.y-CA.g<.3:1)&&POD.vue<=0;E.qu=en?(E.qu||0)+dt:0;if(E.t<E.rT0+3)return;if(E.qu>1.1)hiereD((CA.pie?9:4)*dt);if(Math.random()<dt*34){const x=p.x+rnX(20,-20),z=p.z+rnX(20,-20);if(onRoad(x,z)&&!solido(x,z,.2))llamaP(x,alt(x,z)+.15,z,.9,.8)}for(const e of CA.en)if(!e.mu&&e.b!=='a'&&!e.D.vu&&!e.D.jefe&&!(e.que>0)&&Math.random()<dt*.12&&onRoad(e.x,e.z))quemar(e,1.2)},ini(){dice('Tienes tres segundos para salir de la calzada',3)},fin(){}},
 oscuro:{n:'Todo a oscuras',d:'Solo tu luz te protege: linterna con la L',T:40,si:()=>AM.on&&AM.d>.4,ini(E){E.h0=AM.h;E.v0=AM.vel;AM.vel=0;if(CA.pie)CA.lin=1},paso(dt,E){AM.h=23.3},fin(E){AM.h=E.h0??12;AM.vel=E.v0??60}},
 doble:{n:'Enemigos dobles',d:'Vienen el doble. Dan el doble de puntos',T:34,paso(){},fin(){}},
 cristal:{n:'De cristal',d:'Casi sin vida, pero con poderes sin límite',T:32,ini(E){E.hp0=CA.hp;CA.hp=Math.min(CA.hp,14);POD.inf=1;if(!PWK.some(tengoP)){POD.des.rayo=POD.des.onda=1;POD.sel='rayo';pintaPo(1)}},paso(){CA.hp=Math.min(CA.hp,14)},fin(E){POD.inf=0;if(!CA.muerto)CA.hp=Math.max(CA.hp,Math.min(100,E.hp0||50))}},
 luna:{n:'En la luna',d:'Todo pesa mucho menos',T:34,si:()=>!SOR.act.some(s=>s.k==='gravedad'),ini(){SOR.gra=1},paso(){SOR.gra=1},fin(){SOR.gra=0}}};
const REGK=Object.keys(REGX);
// daño por segundo: no te empuja ni hace saltar la pantalla
function hiereD(n){h0Nota(n,'el suelo ardiendo','el suelo ardiendo');if(CA.muerto||CA.inm>simT||POD.esc>0){if(POD.esc>0)POD.esc-=n;return}CA.hp-=n;CA.reg=0;CA.dan=Math.max(CA.dan,.4);if(SOR.ex)SOR.ex.mu=Math.max(1,SOR.ex.mu-n*.02);if(CA.hp<=0)cae()}
function nuevoEx(){const E={t:0,niv:1,mu:1,var:[],rT:34,re:null,rT0:0,tJ:180,tE:1,dur:1,best:{n:0,t:0,x:''},V:[],cV:0,nJ:0,pico:0,
 est(v,t){this.mu=Math.min(5,this.mu+v*.12);if(t){this.ut=t}},golpe(){this.mu=Math.max(1,1+(this.mu-1)*.45);this.sin=0}};E.pt0=0;return E}
const LVX=[['zombi','zombi','zcorre'],['zombi','zcorre','zsalta','zrep'],['zcorre','zsalta','zescupe','lobo','zgordo'],['zcorre','zsalta','zgordo','zescupe','zquema','lobo','arana','murci'],['zcorre','zsalta','zpol','zquema','arana','toro','hlobo','murci','mfusil'],['zcorre','zsalta','zpol','zquema','oso','toro','hlobo','sombra','mfusil','arana','murci']];
const JFX=['coloso','gusano','golem','agua','final'];
const mmss=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function pasoEx(dt){const E=SOR.ex;if(!E||CA.muerto&&!(enRed()&&AMI.nj>1))return;const r=dt/(POD.fac||1);E.t+=r;E.sin=(E.sin||0)+r;const m=Math.min(3,1+E.sin/16);if(E.mu<m)E.mu=Math.min(m,E.mu+r*.2);else E.mu=Math.max(m,E.mu-r*.045);
  const n=1+Math.floor(E.t/60);if(n>E.niv){E.niv=n;E.dur=Math.min(1.7,1+(n-1)*.07);grita('Nivel '+n);tonoC('triangle',440,880,.2,.3);tonoC('triangle',660,1320,.2,.4,.16);if(!CA.muerto)CA.hp=Math.min(100,CA.hp+20)}CA.ola=E.niv;
  objetivo('Nivel '+E.niv+' · '+mmss(E.t),E.tJ>0?'Jefe en '+mmss(E.tJ):'');
  if(E.re){const R=REGX[E.re];R.paso(r,E);if(E.t>E.rT0+R.T)finReg()}
  const h=$('jgmu');if(h){const t='×'+E.mu.toFixed(1).replace('.',',');if(h.firstChild.textContent!==t)h.firstChild.textContent=t;h.style.color=E.mu>3?'#ffd23e':'#fff';if(E.ut){h.lastChild.textContent=E.ut;E.ut='';E.uT=2.4}else if((E.uT-=r)<0)h.lastChild.textContent=''}
  const g=$('jgrg');if(g){g.hidden=!E.re;if(E.re){const t=REGX[E.re].n+': '+REGX[E.re].d+' · '+Math.ceil(E.rT0+REGX[E.re].T-E.t)+' s';if(g.textContent!==t)g.textContent=t}}
  // el mejor momento: más puntos en seis segundos
  E.V.push([E.t,JG.pt]);while(E.V.length&&E.V[0][0]<E.t-6)E.V.shift();const d=JG.pt-E.V[0][1];if(d>E.best.n*1.08&&d>200){E.best.n=d;E.best.t=E.t;E.best.x=E.cau||'';if(E.t>E.cV){E.cV=E.t+5;E.foto=1}}
  // siempre hay una salida: si vas mal, cae un botiquín cerca
  if(CA.hp<36&&E.re!=='cristal'&&E.t>(E.tB||0)&&!CA.cof.some(c=>c.t==='vida'&&disY(c.x,c.z)<30)){E.tB=E.t+22;const q=sitioE(5,15);if(q){cofre(q[0],q[1],'vida');dice('Botiquín cerca de ti',2.5)}}
  if(!mandoX())return;
  if(!E.re&&(E.rT-=r)<0){E.rT=rnX(26,14);const L=REGK.filter(k=>k!==E.uR&&(!REGX[k].si||REGX[k].si()));iniReg(elige_(L))}
  if((E.tJ-=r)<=0){E.tJ=180;const t=E.nJ<4?JFX[(E.nJ+(E.o0||0))%4]:E.nJ%2?elige_(JFX.slice(0,4)):'final';E.nJ++;const e=saca(t);if(e&&t!=='final')e.hp=e.hm=e.D.hp*(.8+E.niv*.04)}
  const nj=enRed()?1+(AMI.nj-1)*.6:1,tp=MOV?20:34;let v=0;for(const e of CA.en)if(e.b!=='a'&&!e.mu)v++;const N=Math.min(tp,(7+E.niv*2.6)*(E.re==='doble'?1.8:1)*(CA.jefe?.6:1)*nj);CA.tope=Math.max(CA.tope||46,60);if((E.tE-=r)<0){E.tE=Math.max(.3,1.5-E.niv*.12)*(E.re==='doble'?.5:1);if(v<N){let t=elige_(LVX[Math.min(LVX.length-1,Math.floor((E.niv+1)/2))]);if(t==='sombra'&&!oscuro())t='hlobo';if(['hlobo','murci','oso','mfusil'].includes(t)&&CA.en.filter(e=>e.t===t&&!e.mu).length>3)t='zcorre';const e=crea(t);if(e){if(e.b==='z')e.pri=Math.min(1.8,1+E.niv*.07)}}}
  if((E.tC=(E.tC??16)-r)<0){E.tC=rnX(26,16);if(CA.cof.length<6)Math.random()<.3?cofreP():cofre()}
  if(enRed()&&(E.tS=(E.tS||0)-r)<0){E.tS=4;redAvisa('ext',+E.t.toFixed(1),+E.tJ.toFixed(1),E.re||'',+(E.t-E.rT0).toFixed(1))}}
function iniReg(k,cl){const E=SOR.ex;if(!E||!REGX[k])return;if(E.re)finReg();E.re=E.uR=k;E.rT0=E.t;REGX[k].ini&&REGX[k].ini(E);grita(REGX[k].n);tonoC('square',300,600,.1,.2);tonoC('square',600,300,.1,.2,.22)}
function finReg(){const E=SOR.ex,k=E.re;E.re=null;REGX[k].fin(E);if(!CA.muerto){suma(300,'Regla superada');E.mu=Math.min(5,E.mu+.3)}}
// puntos: se multiplican por estilo
{const s0=suma;suma=(n,t)=>{const E=SOR.ex;if(E&&n>2){const b=n/2;n=b*E.mu*(E.re==='doble'?1.5:1);E.pB=(E.pB||0)+b;E.pE=(E.pE||0)+n-b;if(t)E.cau=t;n/=JG.comb}s0(n,t)}}
{const m0=muere;muere=(e,...a)=>{const E=SOR.ex;if(E&&e.b!=='a'&&!e.mu){const c=e.rayo===simT?'rayo':!CA.pie?'coche':e.que>0?'fuego':ARM[CA.arma]?'a'+CA.arma:'x';if(!E.var.includes(c))E.est(1.4,'Variedad');else E.est(.18);E.var.push(c);if(E.var.length>3)E.var.shift();if(CA.pie&&CA.y-CA.g>1.2)E.est(.8,'En el aire');if(simT-(E.uM||-9)<.5)E.est(.5,'Seguidas');E.uM=simT;if(CA.hp<20)E.est(.6,'Al límite')}m0(e,...a)}}
// ningún golpe suelto te quita más de media vida
{const h0=hiere;hiere=(n,x,z,em)=>h0(SOR.ex?Math.min(n,46):n,x,z,em)}
{const g0=bala;bala=(...a)=>g0(...a)}
{const d0=dana;dana=(e,n,...a)=>d0(e,SOR.ex&&SOR.ex.re==='punos'&&CA.arma===0&&e.b!=='a'?n*3:n,...a)}
{const o0=olas;olas=dt=>{if(SOR.ex)return;o0(dt)}}
// con amigos, el cartel de la oleada deja sitio al del nivel
{const o0=objetivo;objetivo=(t,s,obX)=>{const E=SOR.ex;if(E&&/^Oleada|^Sala/.test(t||'')){return}o0(t,s)}}
// foto del mejor momento, justo después de dibujar
{const t0=tick;tick=dt=>{t0(dt);const E=SOR.ex;if(E&&E.foto){E.foto=0;try{const c=ren.domElement,w=640,q=document.createElement('canvas');q.width=w;q.height=Math.round(w*Math.min(1.1,c.height/c.width));const g=q.getContext('2d'),h=q.height*c.width/w;g.drawImage(c,0,(c.height-h)/2,c.width,h,0,0,w,q.height);E.best.f=q}catch(e){}}}}
{const c0=cae;cae=()=>{const E=SOR.ex;if(E&&E.re){const k=E.re;E.re=null;REGX[k].fin(E)}c0();if(!E)return;const d=$('jgd');if(!d||!d.querySelector('p'))return;const r=lsX('ext2')||{pt:0,t:0},pt=Math.floor(JG.pt),rp=pt>r.pt,rt=E.t>r.t;lsX('ext2',{pt:Math.max(pt,r.pt),t:Math.max(E.t,r.t)});const D=d.firstChild,F=(a,b)=>{const t=document.createElement('tr'),x=document.createElement('td'),y=document.createElement('td');x.textContent=a;y.textContent=b;t.append(x,y);return t},T=document.createElement('table');T.append(F('Tiempo',mmss(E.t)+(rt?' · récord':'')),F('Puntos',pt.toLocaleString('es-ES')+(rp?' · récord':'')),F('Por vencer',Math.floor(E.pB||0).toLocaleString('es-ES')),F('Por estilo','+'+Math.floor(E.pE||0).toLocaleString('es-ES')),F('Nivel',E.niv),F('Enemigos',CA.baj),F('Tu récord',Math.max(pt,r.pt).toLocaleString('es-ES')+' en '+mmss(Math.max(E.t,r.t))));if(E.best.n)T.append(F('Mejor momento','+'+Math.floor(E.best.n).toLocaleString('es-ES')+' en seis segundos'));D.querySelector('h2').textContent=rp?'¡Nuevo récord!':'Fin del modo extremo';D.querySelector('p').replaceWith(T);if(E.best.f){E.best.f.className='mo';E.best.f.setAttribute('role','img');E.best.f.setAttribute('aria-label','Tu mejor momento, a los '+mmss(E.best.t));T.before(E.best.f)}}}
