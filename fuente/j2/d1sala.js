// ===== Partidas con amigos: sala de espera, «Listo», cuenta atrás para todos a la vez, resultado y revancha =====
// S es el estado de la sala. Lo escribe quien manda; todos guardan una copia para poder seguir si se va.
const MODX={},PTD={on:0,S:null,tapa:0,jn:0,de:0,OF:{},pvp:0,at:null,gp:new Map(),ag:null,es:null,mu:0,C:null,au:0,ev:[]};
const HORAS={m:['Mañana',10.5],t:['Atardecer',19.6],n:['Noche',20.35],l:['Lluvia',15]},DIFP={f:['Fácil',.7],n:['Normal',1],d:['Difícil',1.35]};
const ZONAS={delicias:'Delicias',atocha:'Atocha',cibeles:'Cibeles',goya:'Goya',prosperidad:'Prosperidad',lavapies:'Lavapiés',latina:'La Latina',azca:'Azca',bernabeu:'Bernabéu',bilbao:'Bilbao'};for(const k in ZONAS)if(!START[k])delete ZONAS[k];
const CARAS=[5,6,7,8,9,10,22,23,24,25].filter(k=>crowd[k]||!crowd.length);
const pidN=()=>Array.from({length:8},()=>'abcdefghijkmnpqrstuvwxyz23456789'[Math.random()*32|0]).join('');
PTD.pid=(()=>{let p;try{p=sessionStorage.getItem('simMadrid.pid')}catch(e){}if(!p){p=pidN();try{sessionStorage.setItem('simMadrid.pid',p)}catch(e){}}return p})();
const enPar=()=>PTD.on&&RED.on,jugP=()=>enPar()&&PTD.jn>0&&!PTD.tapa,M_=()=>MODX[PTD.S&&PTD.S.md]||null;
const ahoraH=()=>RED.hoy()-desH(),desH=()=>{const h=PTD.S&&PTD.S.hc;return!h||h===RED.yo?0:PTD.OF[h]||0}; // reloj de quien manda y su diferencia con el mío
const vivosP=(ms=6000)=>[{id:RED.yo,m:RED.m,yo:1,o:RED.o},...[...RED.P.values()].filter(A=>redVivo(A,ms)&&A.m&&A.m.pid&&!PTD.fue_[A.m.pid])];PTD.fue_={};
const porPid=p=>p===PTD.pid?{id:RED.yo,m:RED.m,yo:1}:[...RED.P.values()].find(A=>A.m&&A.m.pid===p),nomP=p=>{if(!p)return'';if(p[0]==='#')return PTD.S&&PTD.S.md==='duo'?'Pau':'Bot '+(['Pepa','Curro','Chelo','Goyo','Trini','Paco','Mari'][+p[1]]||'');const A=porPid(p);return String(A&&A.m&&A.m.n||PTD.S&&PTD.S.J[p]&&PTD.S.J[p].n||'Jugador').slice(0,14)},colP=p=>{if(p&&p[0]!=='#'){const A=porPid(p),v=A&&A.m&&A.m.vi;if(Array.isArray(v)&&COLX[v[1]])return COLX[v[1]][1]}return colP0(p)},colP0=p=>p&&p[0]==='#'?'#8a8f96':(JCO[(porPid(p)||{m:PTD.S&&PTD.S.J[p]||{}}).m.c]||JCO[7])[1];
const mandaP=()=>!!AMI.host,ponS=f=>{if(!mandaP()||!PTD.S)return;f(PTD.S);PTD.S.v++;PTD.S.hc=RED.yo;pintaSala()};
const nuevaS=()=>({v:1,st:'s',n:1,md:'duelo',zo:ZONAS[opt.sitio]?opt.sitio:'delicias',ho:'t',du:0,di:'n',bo:1,t0:0,hc:RED.yo,J:{},ban:[],p:{},re:null,sin:[]});
// ---------- entrar y salir ----------
async function entraP(cod,creo){if(AMI.ocup)return false;AMI.ocup=1;try{const y=redLSg('yo')||{};const u=redLSg('salp');if(!creo&&u&&u.cod===cod&&u.pid&&Date.now()-u.t<36e5)PTD.pid=u.pid;
  const ok=await salaAmi(cod,creo,'j','p');if(!ok){PTD.err=AMI.err;return false}if(RED.m.md!=='p'){PTD.err='';return'vieja'}
  if([...RED.P.values()].some(A=>redVivo(A,3000)&&A.m&&A.m.pid===PTD.pid))PTD.pid=pidN();
  Object.assign(RED.m,{pid:PTD.pid,pe:y.pe??0,li:0,ca:0,de:0,sv:0,sl:null});Object.assign(PTD,{on:1,S:creo?nuevaS():null,tapa:1,jn:0,OF:{},C:null,cod,lin:0,zl:'',fue_:{},tj:RED.hoy(),sec:null});RED.sp=1;{const u=new Set([...RED.P.values()].map(A=>A.m&&A.m.c));if(u.has(RED.m.c)){const k=JCO.findIndex((_,i)=>!u.has(i));if(k>=0)RED.m.c=k}}if(creo)RED.m.sl=PTD.S;clearInterval(PTD.ka);PTD.ka=setInterval(pasoSala,90);redManda([],1);CA.noL=1;document.body.classList.add('sala');abreSala();cargaP();return true}finally{AMI.ocup=0}}
function saleP(t){if(!PTD.on)return;clearInterval(PTD.ka);clearInterval(AMI.ka);redLSg('salp',null);finModo();PTD.on=0;PTD.jn=0;PTD.tapa=0;RED.sp=0;CA.noL=0;document.body.classList.remove('sala');PTD.S=null;const d=$('pas');d&&d.remove();if(JG.on){CA.mis='libre';goMenu()}else{AMI.on=0;redSale();casaJ()}CA.mis='libre';const c=$('casa');if(c&&t)c.querySelector('.es').textContent=t}
// la ciudad se prepara debajo de la sala: así nadie espera cuando acaba la cuenta atrás
async function cargaP(){const gen=PTD.ge=(PTD.ge||0)+1;const vale=()=>PTD.on&&PTD.ge===gen;RED.m.ca=1;while(vale()&&(!DAT.listo||!PTD.S)){RED.m.ca=Math.max(1,Math.round(avance()*70));await new Promise(r=>setTimeout(r,200))}if(!vale())return;RED.m.ca=72;
  try{if(!JG.on){opt.sitio=PTD.S.zo;CA.mis='amigos';const s0=opt.sitio;await juega('pie');if(!vale())return;PTD.zl=s0;RED.m.ca=90;paused=false;if(document.pointerLockElement){CA.sinP=1;document.exitPointerLock()}const am=CA.mis;CA.mis='libre';try{await calienta()}finally{CA.mis=am}velo('')}
    while(vale()&&PTD.zl!==PTD.S.zo){RED.m.ca=80;const z=PTD.S.zo;await vaZona(z);PTD.zl=z}
    if(!vale())return;if(MODX[PTD.S.md].g==='c'||MODX[PTD.S.md].ru){await new Promise(r=>setTimeout(r,30));const R=circR(PTD.S.cir),q=enR(R,24);player.x=q[0];player.z=q[1];player.dk=0;player.fx=q[2];player.fz=q[3];PTD.zl=PTD.S.zo;await tzCarga(q[0],q[1]);locate()}if(mandaP()&&(!PTD.S.c||PTD.S.cz!==PTD.S.zo)){const M=MODX[PTD.S.md],q=M.g==='c'||M.ru?null:salida(START[PTD.S.zo]);let c;if(q){const lp=q[0].lanes[q[1]];at(lp,q[2]<0?Math.max(6,lp.len+q[2]):q[2],o1);c=centroZ(o1.x,o1.z)}else c=centroZ();ponS(S=>{S.c=c;S.cz=S.zo})}if(MODX[PTD.S.md].g!=='c'&&!MODX[PTD.S.md].ru){RED.m.ca=92;for(let i=0;i<40&&vale()&&PTD.S&&!PTD.S.c;i++)await new Promise(r=>setTimeout(r,150));if(!vale())return;const c=PTD.S.c;if(c&&hyp(player.x-c[0],player.z-c[1])>25){const q=libreC(c[0],c[1],12);player.x=q[0];player.z=q[1];player.dk=0;CA.y=CA.g=sueloC(q[0],q[1]);await tzCarga(q[0],q[1]);locate();if(!vale())return}}RED.m.ca=100;pintaSala()}catch(e){console.warn('carga sala',e);RED.m.ca=-1;pintaSala()}}
async function vaZona(z){const[e,k,s]=salida(START[z]),lp=e.lanes[k];at(lp,s<0?Math.max(6,lp.len+s):s,o1);const x=o1.x,zz=o1.z;player.dk=0;player.x=x;player.z=zz;player.active=true;await tzCarga(x,zz);locate();resetTraffic(+opt.trafico,Math.floor(Math.random()*1e6));CA.y=CA.g=sueloC(x,zz);guardaPaso()}
// el sitio más abierto cerca de la salida: ahí se juega
function centroZ(x0=player.x,z0=player.z){let B=[x0,z0],m=-1e9;const lib=(x,z)=>{let t=0;for(let i=0;i<20;i++){const a=i/20*TAU,s=Math.sin(a),c=-Math.cos(a);for(let d=3;d<42;d+=3){if(casaEn(x+s*d,z+c*d))break;t+=1}}return t};for(let i=-15;i<=15;i++)for(let j=-15;j<=15;j++){const x=x0+i*9,z=z0+j*9;if(solido(x,z,.5)||!onRoad(x,z)&&!onWalk(x,z))continue;if(!onRoad(x,z)){let ca=0;for(let q=0;q<12&&!ca;q++){const s=Math.sin(q/12*TAU),k=-Math.cos(q/12*TAU);for(let d=3;d<11;d+=2){if(casaEn(x+s*d,z+k*d))break;if(onRoad(x+s*d,z+k*d)){ca=1;break}}}if(!ca)continue}let ro=0;for(let q=0;q<16;q++){const s=Math.sin(q/8*TAU),k=-Math.cos(q/8*TAU),d=q<8?10:20;if(onRoad(x+s*d,z+k*d))ro++}const v=Math.min(170,lib(x,z))-hyp(i,j)*4+ro*9;if(v>m){m=v;B=[x,z]}}return B.map(v=>Math.round(v))}
function casaEn(x,z){for(const o of grid.get(gk(x,z))||[]){if(o.off||o.r||o.pk||o.hw<1.2||o.hl<1.2)continue;const a=x-o.x,b=z-o.z;if(Math.abs(a*o.ux+b*o.uz)<o.hl&&Math.abs(-a*o.uz+b*o.ux)<o.hw)return true}return false}
// un sitio libre, a cierta distancia del centro y en la dirección pedida
function sitioP(c,r,a){const co=M_()&&M_().co;for(let k=0;k<(co?140:60);k++){const b=a+(k%2?1:-1)*Math.floor(k/2)*.09,d=r*(1-.012*(k%60)+(k>60?.3:0)),x=c[0]+Math.sin(b)*d,z=c[1]-Math.cos(b)*d;if(co?onRoad(x,z)&&onRoad(x+2.5,z)&&onRoad(x-2.5,z)&&!solido(x,z,2.2)&&!cocheC(x,z,2):!solido(x,z,.5)&&!cocheC(x,z,.4)&&(onRoad(x,z)||onWalk(x,z)))return[x,z]}return libreC(c[0]+Math.sin(a)*r*.5,c[1]-Math.cos(a)*r*.5,14)}
function ponP(x,z,mira){if(!CA.pie){if(JG.k!=='pie'){player.v=0;try{bajaC()}catch(e){}CA.pie=1}}player.x=x;player.z=z;player.v=0;player.dk=0;CA.vx=CA.vz=CA.vy=CA.ex=CA.ez=0;CA.y=CA.g=sueloC(x,z);if(mira)CA.yaw=Math.atan2(mira[0]-x,-(mira[1]-z));CA.pit=0;tzMira(x,z);if(typeof SA!=='undefined')SA.t=0;guardaPaso()}
// ---------- el reloj: 11 veces por segundo, aunque la pestaña no dibuje ----------
function pasoSala(){if(!PTD.on||!RED.on)return;redLee();redJuntaS();const S=PTD.S,n=RED.hoy(),H=jefeZ();if(PTD.tapa||!JG.on||document.hidden)redManda(PTD.tapa?[]:null,0);
  if(H&&!H.yo&&n-(PTD.tp||0)>900){PTD.tp=n;redA(H.id,'pin',Math.round(n*10)/10)}for(const A of RED.P.values())PTD.OF[A.id]=A.off-(A.rt||0)/2;
  RED.m.sv=S?S.v:0;if(!S){RED.m.sl=null;pintaSala();if(n-PTD.tj>12000)saleP('La sala no responde. Prueba otra vez.');return}
  if((PTD.tg=(PTD.tg||0)-1)<0){PTD.tg=30;redLSg('salp',{cod:RED.cod,t:Date.now(),pid:PTD.pid})}
  if(S.ban.includes(PTD.pid))return saleP('Te han sacado de la sala.');
  RED.m.sl=mandaP()||H&&(H.m&&H.m.sv||0)<S.v?S:null;if(mandaP())mandaS(S,n);if(!PTD.S)return;
  if(PTD.zl&&(PTD.zl!==S.zo||PTD.mdl!==S.md+S.cir||!S.c&&mandaP()&&S.st!=='j'&&S.st!=='c')&&RED.m.ca===100){PTD.mdl=S.md+S.cir;cargaP()}
  const t=ahoraH();
  if(S.st==='c'&&PTD.tapa){const q=S.t0-t;if(q>0&&q<190&&RED.m.li===S.n&&!PTD.tt)PTD.tt=setTimeout(()=>{PTD.tt=0;if(PTD.on&&PTD.S&&/[cj]/.test(PTD.S.st)&&PTD.tapa&&PTD.S.t0===S.t0&&RED.m.li===PTD.S.n&&PTD.jn!==PTD.S.n)iniciaP()},q);if(q<=0&&RED.m.li===S.n&&PTD.jn!==S.n&&!S.ban.includes(PTD.pid))iniciaP();else{const s=Math.ceil(q/1000);if(s!==PTD.cs&&s>0&&s<4){PTD.cs=s;if(RED.m.li===S.n){initAudio();beep(s===1?740:560,.14,.1)}}}}else PTD.cs=0;
  if(S.st==='j'&&PTD.tapa&&RED.m.li===S.n&&PTD.jn!==S.n)iniciaP();
  if(S.st==='f'&&!PTD.tapa)acabaP();if(S.st==='s'&&!PTD.tapa)acabaP();
  if(PTD.tapa){pasoVoz();pintaSala()}}
// se queda siempre la copia más nueva
function redJuntaS(){const H=jefeZ();for(const A of RED.P.values()){const s=A.m&&A.m.sl;if(!s||typeof s!=='object'||!(s.v>=1)||!s.J||!Array.isArray(s.ban))continue;if(!PTD.S||s.v>PTD.S.v||H&&A.id===H.id&&s.v===PTD.S.v&&s.hc!==PTD.S.hc&&!mandaP()){PTD.S=JSON.parse(JSON.stringify(s));if(!MODX[PTD.S.md])PTD.S.md='duelo'}}}
function mandaS(S,n){if(S.hc!==RED.yo){const d=PTD.OF[S.hc];if(d!==undefined){if(S.t0)S.t0+=d;for(const k in S.p)if(/^t\d?$/.test(k)&&S.p[k])S.p[k]+=d;const z=S.p.z;for(const k in z||{})if(/^t[bp]?$/.test(k)&&z[k])z[k]+=d;if(S.p.pa)S.p.pa+=d;for(const k in S.p.inf||{})S.p.inf[k]+=d}S.hc=RED.yo;S.v++;if(S.st==='c'){S.st='s';S.v++}if(PTD.jn===S.n&&M_()&&M_().relevo)M_().relevo(S)}
  const V=vivosP(),t=n;let cb=0;
  for(const A of V){const p=A.m.pid;if(!p||S.ban.includes(p))continue;let J=S.J[p];if(!J){J=S.J[p]={n:A.m.n,c:A.m.c,p:0,g:0};cb=1}if(J.n!==A.m.n||J.c!==A.m.c){J.n=A.m.n;J.c=A.m.c;cb=1}if(J.x){delete J.x;cb=1}J_u[p]=n}
  for(const p in S.J)if(!V.some(A=>A.m.pid===p)){if(!S.J[p].x){S.J[p].x=1;cb=1}if(n-(J_u[p]||(J_u[p]=n))>60000){delete S.J[p];cb=1}}
  if(S.so&&V.length>1&&S.st!=='j'){S.so=0;cb=1}
  const L=V.filter(A=>!S.ban.includes(A.m.pid)&&!S.sin.includes(A.m.pid)),li=L.filter(A=>A.m.li===S.n),min=S.so?1:2;
  if(S.st==='s'||S.st==='f'){if(li.length>=min&&li.length===L.length&&S.c){S.st='c';S.qu=li.map(A=>A.m.pid);S.t0=t+3200;S.re=null;cb=1;PTD.es_=0}else if(li.length&&L.length>1){if(!PTD.es_)PTD.es_=n}else PTD.es_=0}
  else if(S.st==='c'){if(t<S.t0-150){if(S.qu.some(p=>!li.some(A=>A.m.pid===p))||L.length>li.length){S.st='s';S.t0=0;cb=1}}else if(t>=S.t0){S.st='j';S.t1=S.t0;cb=1}}
  else if(S.st==='j'&&!V.some(A=>A.m.de===S.n)&&t-S.t0>20000){S.st='s';S.n++;S.sin=[];cb=1}
  if(cb)S.v++}
const J_u={};
Object.assign(AVJ,{pin:(A,d)=>{redA(A.id,'pon',d[0])},pon:(A,d)=>{const r=RED.hoy()-(+d[0]||0);if(r>0&&r<4000){(A.rs=A.rs||[]).push(r);if(A.rs.length>8)A.rs.shift();A.rt=Math.min(...A.rs)}}});
// ---------- empezar y acabar ----------
function iniciaP(){const S=PTD.S,M=M_();if(!JG.on||!M)return;PTD.jn=S.n;RED.m.de=S.n;PTD.tapa=0;RED.sp=0;PTD.tr=RED.hoy();PTD.ini_=[S.t0,ahoraH(),Date.now()];const d=$('pas');if(d)d.hidden=true;CA.noL=0;document.body.classList.remove('sala');
  const po=PTD.po||{d:POD.des,u:POD.uso,m:POD.mej,s:POD.sel};PTD.po=po;PTD.C=null;PTD.pvp=0;PTD.gp.clear();PTD.ag=null;PTD.at=null;PTD.fi=0;PTD.es={b:0,m:0,d:0,v:100,r:'',l:0,pw:0};
  CA.mis='amigos';for(const e of[...CA.en])if(!e.ami)quita(e);AMI.vis={};empieza();COLA.length=0;CA.cola=[];CA.tOa=1e9;CA.tO=1e9;SOR.t=ESX.t=SEVX.t=1e9;CONS.q=[];if(APR.on)aprFin(1);
  const h=HORAS[S.ho]||HORAS.t;AM.on=1;AM.h=h[1];AM.vel=0;AM.llu=AM.lluO=S.ho==='l'?.8:0;CA.tope=70;CA.lin=S.ho==='n'?1:0;CA.muerto=0;player.dead=false;paused=false;setPause(false);const q=$('jgpz');q&&q.remove();
  for(const P of AMI.P.values()){if(P.e){quita(P.e);P.e=null}}M.ini(S);pintaPo(1);pintaA();initAudio();if(AC&&AC.state==='suspended')AC.resume();beep(1100,.35,.14);engancha();msgT=0;$('msg').hidden=true;document.body.classList.add('part');document.body.classList.toggle('pvp',!!PTD.pvp);
  // de copia en copia, los puntos de quien vuelve no se pierden
}
function finModo(){const M=M_();if(PTD.jn&&M&&M.fin)try{M.fin()}catch(e){console.warn(e)}PTD.jn=0;RED.m&&(RED.m.de=0);PTD.pvp=0;document.body.classList.remove('part','pvp','sinv');ponCir(null);if(PTD.po){POD.des=PTD.po.d;POD.uso=PTD.po.u;POD.mej=PTD.po.m;POD.sel=PTD.po.s;PTD.po=null}for(const i of['pah','pag','pak'])$(i)&&$(i).remove()}
function acabaP(){if(CA.muerto)levantaYo();const re=PTD.S.st==='f';CA.inm=simT+1e9;finModo();for(const e of[...CA.en])if(!e.ami)quita(e);AMI.vis={};if(!CA.pie)try{player.v=0;bajaC();CA.coche&&(scene.remove(CA.coche.g),CA.coche=null)}catch(e){}RED.m.li=0;PTD.tapa=1;RED.sp=1;for(const k in keys)keys[k]=0;CA.noL=1;if(document.pointerLockElement){CA.sinP=1;document.exitPointerLock()}document.body.classList.add('sala');const d=$('jgpz');d&&d.remove();$('pausa').hidden=true;abreSala();if(re&&(PTD.S.re||{}).g)beep(PTD.S.re.g.includes(PTD.pid)?990:420,.5,.14);cargaP()}
// quien manda da la partida por terminada: clasificación [[pid,puntos],…] y ganadores
function ganaPar(o,g,ti){if(!mandaP()||PTD.S.st!=='j'||PTD.fi)return;PTD.fi=1;redAvisa('fip');finP();COLA.push({t:1.6,f:()=>ponS(S=>{const E=momentos();for(const p of g)if(S.J[p])S.J[p].g=(S.J[p].g||0)+1;S.re={o:o.slice(0,10),g,ti:ti||'',mo:E,md:S.md,...(PTD.ex_||{})};PTD.ex_=null;S.st='f';S.n++;S.sin=[];S.p={}})})}
AVJ.fip=()=>{if(jugP())finP()};function finP(){if(PTD.fin_===PTD.jn)return;PTD.fin_=PTD.jn;CA.inm=simT+1e9;RED.m.es=PTD.es;granP('¡Fin!','',2);if(MODX[PTD.S.md].cuenta)0}
// el más valiente, el más gracioso y el desastre
function momentos(){const L=vivosP().filter(A=>A.m.es).map(A=>({n:A.m.n,...A.m.es})),o=[];if(!L.length)return o;const mx=(f,c)=>L.filter(c).sort((a,b)=>f(b)-f(a))[0];
  const v=mx(a=>-a.v,a=>a.b>0&&a.v<45);if(v)o.push(['El más valiente',v.n+' ganó un duelo con '+Math.max(1,Math.round(v.v))+' de vida']);else{const d=mx(a=>a.d,a=>a.d>20);if(d)o.push(['El más valiente',d.n+' hizo '+Math.round(d.d)+' de daño'])}
  const g=mx(a=>a.m,a=>a.r);if(g)o.push(['El momento más gracioso',g.n+': '+g.r]);const l=mx(a=>a.l,a=>a.l>24);if(l)o.push(['El tiro más largo',l.n+', a '+Math.round(l.l)+' metros']);const m=mx(a=>a.m,a=>a.m>0);if(m)o.push(['El mayor desastre',m.n+' cayó '+m.m+(m.m===1?' vez':' veces')]);return o.slice(0,3)}
// ---------- el mundo se para mientras hay sala; con partida, los avisos de oleadas no salen ----------
{const s0=sim;sim=dt=>{if(PTD.on&&PTD.tapa){for(let i=COLA.length-1;i>=0;i--)0;return}s0(dt)}}
{const t0=tick;tick=dt=>{if(PTD.on&&PTD.tapa)return;t0(dt);if(PTD.on)pintaPar(dt)}}
{const o0=objetivo;objetivo=(t,s)=>{if(PTD.on&&/^Oleada|^Sala |^Diriges/.test(t||'')){if(M_()&&M_().olas)return o0(t,s);return o0('')}o0(t,s)}}
{const o0=olas;olas=dt=>{if(PTD.on){const M=M_();if(M&&M.olas)o0(dt);return}o0(dt)}}
{const s0=saleJ;saleJ=()=>{const p=PTD.on;if(p){clearInterval(PTD.ka);finModo();PTD.on=0;PTD.jn=PTD.tapa=0;RED.sp=0;CA.noL=0;redLSg('salp',null);document.body.classList.remove('sala');const d=$('pas');d&&d.remove()}s0();if(p)CA.mis='libre'}}
{const g0=guardaP;guardaP=()=>{if(PTD.po)return;g0()}}{const c0=cofreP;cofreP=(...a)=>{if(PTD.on&&!(M_()&&M_().sor))return;return c0(...a)}}
// quien no está en esta partida no se ve en la calle
{const f0=figuraZ;figuraZ=(A,P,q,x,z,h,v,dt)=>{if(PTD.on&&A.m.de!==PTD.S.n){if(P.e){quita(P.e);P.e=null}if(P.m)P.m.visible=false;if(P.cu){fueraZ(P.cu);P.cu=null}A.X=undefined;return}const c=P.cu;f0(A,P,q,x,z,h,v,dt);if(PTD.on&&P.e){const e=P.e,k=CARAS[A.m.pe|0];if(k!==undefined&&crowd[k])e.pq=k;e.seed=.137*((A.m.c|0)+1)%1;e.b=PTD.pvp&&rivalP(A.m.pid)?'j':'a'}}}
const rivalP=p=>{const S=PTD.S,a=S.J[p],b=S.J[PTD.pid];return!(S.p.eq&&a&&b&&S.p.eq[p]!==undefined&&S.p.eq[p]===S.p.eq[PTD.pid])};
{const g0=grita;grita=t=>{if(PTD.on&&/^(Ha entrado|.* ha caído\. Acércate)/.test(t)&&(PTD.pvp||PTD.tapa))return;g0(t)}}
// ---------- golpes entre jugadores: se notan al momento aquí y allí ----------
const fuente=()=>PTD.at||{pid:PTD.pid,x:player.x,z:player.z};
function pegaJ(e,n){const A=e.ami;if(!PTD.pvp||e.b!=='j'&&!PTD.at||!(n>0)||A.q&&A.q[0]===9)return;const F=fuente(),yo=!PTD.at;if(yo&&!GO.yo)return;let d=yo?GO.pw?Math.min(n*.24,34):ARM[CA.arma].me?Math.min(n*.42,40):Math.min(n*.52,ARM[CA.arma].pe?16:72):n;if(M_().mul)d*=M_().mul;e.tD=.18;if(yo){CA.mar=.12;if(GO.yo&&d>2)tocaG(GO.yo,e,d*2,GO.h&&GO.h[0]===e&&GO.h[6]===simT&&GO.h[4]);PTD.es.d+=d;PTD.es.l=Math.max(PTD.es.l,disY(e.x,e.z));part({x:e.x,y:altE(e)+1.1,z:e.z,vx:0,vy:1,vz:0,s0:.25,s1:.7,l:.25,a:.8,c:[1.6,1.4,1],k:12,er:.4})}
  const k=A.id+F.pid,g=PTD.gp.get(k)||{id:A.id,d:0,p:F.pid,x:F.x,z:F.z,f:0};g.d+=d;if(GO.pw)g.f=1;PTD.gp.set(k,g)}
function sueltaG(){for(const g of PTD.gp.values())redA(g.id,'dpv',+g.d.toFixed(1),+g.x.toFixed(1),+g.z.toFixed(1),g.p,g.f);PTD.gp.clear()}
AVJ.dpv=(A,d)=>{if(!jugP()||!PTD.pvp||CA.muerto)return;const p=String(d[3]||A.m.pid);recibeP(num(d,0,0,90),num(d,1),num(d,2),p,+d[4]?8:1)};
function recibeP(n,x,z,p,em){PTD.ag={p,t:simT};CAU.x=nomP(p);try{hiere(n,x,z,em)}finally{CAU.x=''}}
{const d0=dana;dana=(e,n,...a)=>{if(e.ami){if(PTD.on)pegaJ(e,n);return}if(PTD.on&&e.D.bot&&!e.mu){e.uat=PTD.at?PTD.at.pid:PTD.pid;if(!PTD.at&&!e.net)PTD.es.d+=Math.min(n,e.hp);if(PTD.pvp&&!PTD.at)n=GO.pw?Math.min(n*.24,34):Math.min(n*.52,72)}return d0(e,n,...a)}}
{const z0=AVJ.daz;AVJ.daz=(A,d)=>{const a=PTD.at;if(PTD.on)PTD.at={pid:A.m.pid,x:A.X||0,z:A.Z||0};try{z0(A,d)}finally{PTD.at=a}}}
{const t0=tiraE;tiraE=(e,B,d)=>{const a=PTD.at;if(PTD.on&&e.D.bot)PTD.at={pid:e.bp,x:e.x,z:e.z};if(PTD.on&&e.D.bot&&B.yo)PTD.ag={p:e.bp,t:simT};try{t0(e,B,d)}finally{PTD.at=a}}}
{const c0=cae;cae=()=>{if(!PTD.on)return c0();if(PTD.tapa||CA.muerto)return;const x=document.exitPointerLock;document.exitPointerLock=()=>{};try{c0()}finally{delete document.exitPointerLock;CA.sinP=0}const d=$('jgd');d&&d.remove();const S=PTD.S,g=PTD.ag&&simT-PTD.ag.t<7?PTD.ag.p:'',u=CAU.u||['',''];PTD.ag=null;PTD.mu=simT;PTD.es.m++;if(!g)PTD.es.r='lo tumbó '+(u[0]||'su propia prisa');redAvisa('mue',PTD.pid,g,String(u[0]||'').slice(0,24));muereP(PTD.pid,g,u[0])}}
AVJ.mue=(A,d)=>{if(jugP())muereP(String(d[0]),String(d[1]||''),String(d[2]||''))};
function muereP(v,k,c){const S=PTD.S,M=M_();if(k===PTD.pid&&v!==PTD.pid){PTD.es.b++;PTD.es.v=Math.min(PTD.es.v,CA.hp);tonoC('triangle',660,1320,.25,.22);tonoC('triangle',990,1760,.18,.3,.1);GO.f=Math.max(GO.f,1.6)}lineaP(k&&k!==v?k:'',v,c);if(M.mu)M.mu(S,v,k&&k!==v?k:'')}
{const m0=muere;muere=(e,...a)=>{const b=PTD.on&&e.D.bot&&!e.mu&&e.net===undefined&&mandaP();m0(e,...a);if(b){redAvisa('mue',e.bp,e.uat||'','');muereP(e.bp,e.uat||'','')}}}
function reviveP(x,z,mira){if(CA.muerto)levantaYo();CA.hp=100;CA.es=0;CA.inm=simT+1.8;POD.en=100;ponP(x,z,mira);PTD.mu=0;msgT=0;$('msg').hidden=true;engancha()}
{const o0=otra;otra=()=>{if(PTD.on)return;o0()}}
// ---------- bots: los lleva quien manda ----------
ENE.bot={g:1,b:'m',hp:100,v:4.4,r:.3,di:17,da:6,ca:.34,ra:4,pt:0,s:1,sem:7,ar:'fus',bot:1};AMI.tid=null;BOL.bot=[];NOMX.bot='un bot';
function creaBot(i,x,z){const t=CA.tope;CA.tope=1e3;const e=crea('bot',x,z);CA.tope=t;if(!e)return null;const f=(DIFP[PTD.S.di]||DIFP.n)[1];e.D={...ENE.bot,da:6*f,di:13+4*f};e.hp=e.hm=100;e.bp='#'+i;e.nac=0;e.sy=0;e.pq=CARAS[(i*3+4)%CARAS.length];return e}
{const b0=blanco;blanco=e=>{if(!(PTD.on&&e.D.bot))return b0(e);const M=M_();if(M.obj){const o=M.obj(e);if(o)return o}let B=null,m=1e9;const v=(q,x,z)=>{const d=hyp(x-e.x,z-e.z);if(d<m){m=d;B=q}};if(!CA.muerto&&(!M.eqB||M.eqB(e,PTD.pid)))v({x:player.x,z:player.z,yo:1},player.x,player.z);for(const q of CA.en)if(q!==e&&!q.mu&&(q.ami&&q.ami.q&&q.ami.q[0]<8&&(!M.eqB||M.eqB(e,q.ami.m.pid))||q.D.bot&&PTD.pvp&&(!M.eqB||M.eqB(e,q.bp))))v(q,q.x,q.z);return B}}
{const e0=estadoZ;estadoZ=(e,dt)=>{if(PTD.on&&e.D.bot&&e.net===undefined){if(PTD.hie){e.vr=0;return true}const C=PTD.C;if(C&&hyp(e.x-C.x,e.z-C.z)>C.r*.82){irA(e,{x:C.x,z:C.z},e.D.v*1.1,dt);if(hyp(e.x-C.x,e.z-C.z)>C.r){e.tc=(e.tc||0)+dt;if(e.tc>.5){e.tc=0;PTD.at={pid:''};dana(e,5,0,0,1);PTD.at=null}}return true}}return e0(e,dt)}}
// ---------- la zona que se cierra ----------
function ponCir(c){if(PTD.cm){scene.remove(PTD.cm);PTD.cm=null}PTD.C=c;if(!c)return;const m=new T3.Mesh(GB.cirP||(GB.cirP=new T3.CylinderGeometry(1,1,1,72,1,true).translate(0,.5,0)),new T3.ShaderMaterial({transparent:true,depthWrite:false,side:T3.DoubleSide,blending:T3.AdditiveBlending,uniforms:{t:{value:0},k:{value:new T3.Color(2.2,.35,1.5)},p:{value:0}},vertexShader:'varying vec2 u;void main(){u=vec2(atan(position.z,position.x),position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float t,p;uniform vec3 k;void main(){float l=.5+.5*sin(u.x*60.+u.y*14.-t*2.5);float a=pow(1.-u.y,1.7)*(.10+.26*smoothstep(.72,1.,l))+smoothstep(.035,0.,u.y)*.9;gl_FragColor=vec4(k*a*(1.+p),a);}'}));m.frustumCulled=false;m.renderOrder=4;scene.add(m);PTD.cm=m}
function pasoCir(dt){const C=PTD.C;if(!C)return;const fu=hyp(player.x-C.x,player.z-C.z)>C.r;PTD.fu=fu;if(fu&&!CA.muerto&&!PTD.hie&&(C.td=(C.td||0)-dt)<0){C.td=.5;CAU.x='la zona';const a=CA.inm,e=POD.esc;CA.inm=0;POD.esc=0;hiere(C.da||5,player.x,player.z,0);POD.esc=e;CA.inm=Math.max(a,CA.inm);CAU.x='';beep(300,.08,.06)}const m=PTD.cm;if(m){if(m.parent!==scene)scene.add(m);m.position.set(C.x,Math.min(alt(C.x,C.z),alt(player.x,player.z))-1.2,C.z);m.scale.set(C.r,16,C.r);m.material.uniforms.t.value+=dt;m.material.uniforms.p.value=fu?1:0}}
{const d0=drawMap;drawMap=(g,S,cx,cz,sc,o={})=>{d0(g,S,cx,cz,sc,o);const C=jugP()&&PTD.C;if(!C)return;g.save();g.translate(S/2,S/2);if(o.rot)g.rotate(-player.h);g.strokeStyle='#ff4fb0';g.lineWidth=5;g.beginPath();g.arc((C.x-cx)*sc,(C.z-cz)*sc,C.r*sc,0,TAU);g.stroke();g.restore()}}
// ---------- cada paso de la partida ----------
{const p0=pasoE;pasoE=dt=>{p0(dt);if(!jugP())return;CA.tOa=M_().olas?CA.tOa:1e9;pasoCir(dt);const M=M_();if(M.paso)M.paso(PTD.S,dt,mandaP(),ahoraH());if((PTD.tf=(PTD.tf||0)-dt)<0){PTD.tf=.06;sueltaG()}}}
{const r0=readInput;readInput=()=>{r0();if(jugP()&&PTD.hie){for(const k of['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'])keys[k]=0;keys.mf=0;input.gas=0;input.brk=1;CA.vx=CA.vz=0}}}
{const u0=usaP;usaP=k=>{if(jugP()&&PTD.hie)return;const n=POD.ult.length,t=POD.tu;u0(k);if(PTD.on&&PTD.es&&POD.tu!==t)PTD.es.pw++}}
// tiempo lento contra rivales: los frena a ellos, no al mundo
{const v0=AVJ.pod;AVJ.pod=(A,d)=>{if(PTD.on&&PTD.tapa)return;const ri=PTD.pvp&&rivalP(A.m.pid),a=POD.ami;const u=POD.ult;if(ri)POD.ult=[];v0(A,d);if(ri){POD.ult=u;POD.ami=a;if(d[0]==='lento'&&disY(num(d,2),num(d,3))<32&&!CA.muerto){PTD.len=simT+3.2;msg('¡'+nomJ(A)+' te ha frenado!');msgT=1.5;SNX.lento()}}}}
{const p0=pasoPie;pasoPie=dt=>{if(!(PTD.on&&PTD.len>simT))return p0(dt);const x=player.x,z=player.z;p0(dt);const k=.45;player.x=lerp(x,player.x,k);player.z=lerp(z,player.z,k)}}
