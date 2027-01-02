// ===== Duelo de poderes: al mejor de cinco, con las mismas armas, en una zona que se cierra =====
const PARCO=[['onda','escudo'],['rayo','escudo'],['vel','onda']],ARD=[4,3,13,12,21,16].filter(i=>ARM[i]),PARES=[['onda','rayo'],['salto','rayo'],['escudo','onda'],['vel','rayo'],['vuelo','onda'],['mente','escudo'],['lento','onda'],['vel','escudo']];
{const p0=pasoEl;pasoEl=dt=>{if(PTD.po){cierraEl();return}p0(dt)}}
// reparto igual para todos: un arma, pistola de sobra y dos poderes
function repartoP(w,P,n=2){CA.am=ARM.map(()=>0);CA.mu=ARM.map(()=>0);for(const i of[2,...[].concat(w)]){const A=ARM[i];if(!A)continue;CA.am[i]=A.ca||0;CA.mu[i]=A.inf?0:(A.mx||A.mu||60)}CA.arma=[].concat(w)[0]??0;CA.rel=0;CA.cd=0;if(P){POD.des={};POD.uso={};POD.mej={};for(const k of PWK){POD.uso[k]=0;POD.mej[k]=[]}for(const k of P){POD.des[k]=1;POD.uso[k]=n>1?14:0;POD.mej[k]=[]}POD.sel=P[0]||'onda';POD.hk=''}Object.assign(POD,{en:100,cd:{},esc:0,tie:0,vel:0,vue:0,ult:[],ul:0,ulT:0});if(POD.co){scene.remove(POD.co.g);POD.co=null}pintaA();pintaPo(1)}
// quién juega: las personas, y bots si sobran huecos
const genteP=S=>vivosP().filter(A=>A.m.li===S.n||A.m.de===S.n).map(A=>A.m.pid);
MODX.duelo={g:'1',n:'Duelo de poderes',c:'Mismas armas, mismos poderes. El mejor de cinco',bots:1,tarde:1,f:['En cada ronda todos tenéis la misma arma y los mismos dos poderes.','La zona rosa se cierra. Fuera de ella pierdes vida.','Gana la ronda el último en pie. Gana el duelo quien llegue antes a tres.'],op:['Rondas',['Al mejor de 5','Al mejor de 3','Al mejor de 7']],
 ini(S){PTD.pvp=1;PTD.hie=1;this.rv=0;if(mandaP()){const L=genteP(S),nb=S.bo?Math.max(0,(S.so?1:L.length<2?1:0)):0;for(let i=0;i<nb;i++)L.push('#'+i);ponS(S=>{S.p={L,r:0,f:'',g:Object.fromEntries(L.map(p=>[p,0])),u:-1};this.sig(S)})}},
 sig(S){const p=S.p;p.r++;p.f='p';p.t1=ahoraH()+3600;p.b={};p.m={};p.an=rnX(TAU);let w;do w=elige_(ARD);while(w===p.u);p.u=p.w=w;p.q=Math.floor(Math.random()*(M_().co?PARCO:PARES).length);p.e=null;PTD.bl=0},
 fin(){PTD.hie=0},relevo(S){for(const e of CA.en)if(e.D.bot)quita(e)},
 mu(S,v,k){if(!mandaP()||S.p.f!=='x')return;ponS(S=>{const p=S.p;p.m[v]=ahoraH();if(k)p.b[k]=(p.b[k]||0)+1})},
 paso(S,dt,ma,t){const p=S.p;if(!p.L)return;const yo=p.L.includes(PTD.pid),dos=p.L.length<3,n=[3,2,4][S.du]||3;
  // cada uno se coloca al empezar la ronda
  if(p.r!==this.rv){this.rv=p.r;PTD.hie=1;repartoP(p.w,(M_().co?PARCO:PARES)[p.q]);for(const a of CA.pro)scene.remove(a.m);CA.pro.length=0;ponCir({x:S.c[0],z:S.c[1],r:46,da:5});const i=Math.max(0,p.L.indexOf(PTD.pid)),q=sitioP(S.c,26,p.an+i/Math.max(2,p.L.length)*TAU);reviveP(q[0],q[1],S.c);CA.inm=simT+3;if(ma){for(const e of[...CA.en])if(e.D.bot)quita(e);p.L.forEach((k,j)=>{if(k[0]==='#'){const q=sitioP(S.c,26,p.an+j/p.L.length*TAU);creaBot(+k[1],q[0],q[1])}})}granP('Ronda '+p.r,(this.co?'':ARM[p.w].n+'. ')+(M_().co?PARCO:PARES)[p.q].map(k=>PWX[k].n).join(' y '),2.4)}
  if(p.f==='p'){const s=Math.ceil((p.t1-t)/1000);if(s!==this.s&&s>0&&s<4){this.s=s;beep(560,.1,.1);if(s<3)granP(String(s),(this.co?'':ARM[p.w].n+'. ')+(M_().co?PARCO:PARES)[p.q].map(k=>PWX[k].n).join(' y '),1)}if(t>=p.t1){if(PTD.hie){PTD.hie=0;CA.inm=simT+.4;granP('¡Ya!','',.7);beep(1100,.3,.14)}if(ma)ponS(S=>{S.p.f='x';S.p.t1+=S.p.L.length<3?75000:60000})}return}
  this.s=0;if(PTD.hie&&p.f==='x')PTD.hie=0;const C=PTD.C;if(p.f==='x'&&C){const k=clamp(1-(p.t1-t)/(dos?75000:60000),0,1.4);C.r=Math.max(2,46-44*Math.pow(clamp((k-.08)/.84,0,1),.9));C.da=k>1?14:5+k*4}
  if(p.f==='x'&&!dos&&CA.muerto&&simT-PTD.mu>5){const q=sitioP(S.c,Math.max(5,C.r*.6),rnX(TAU));reviveP(q[0],q[1],S.c)}
  if(!ma)return;
  if(p.f==='x'){const V=vivosP().map(A=>A.m.pid),en=p.L.filter(k=>k[0]==='#'||V.includes(k)&&!(S.sin||[]).includes(k)&&(porPid(k).yo||porPid(k).m.de===S.n));
   for(const k of V)if(!p.L.includes(k)&&porPid(k).m.de===S.n)ponS(S=>{S.p.L.push(k);S.p.g[k]=S.p.g[k]||0;S.p.m[k]=1});
   if(!dos)for(const k of p.L)if(k[0]==='#'&&p.m[k]&&t-p.m[k]>5000){delete p.m[k];const q=sitioP(S.c,Math.max(5,C.r*.6),rnX(TAU));creaBot(+k[1],q[0],q[1])}
   let g;if(dos){const L=en.filter(k=>!p.m[k]);if(L.length<=1){this.te=(this.te||0)+dt;if(this.te>.5)g=L}}else if(t>p.t1){const m=Math.max(0,...Object.values(p.b));g=m?p.L.filter(k=>p.b[k]===m):[];if(g.length>1)g=[]}
   if(!en.some(k=>k[0]!=='#'))return;if(en.length<2&&!S.so&&en.length<p.L.length){g=en}
   if(g){this.te=0;ponS(S=>{const p=S.p;p.f='e';p.e=g[0]||'';p.t1=ahoraH()+3400;if(g[0])p.g[g[0]]=(p.g[g[0]]||0)+1})}}
  else if(p.f==='e'&&t>p.t1){const mg=Math.max(...p.L.map(k=>p.g[k]||0)),W=p.L.filter(k=>p.g[k]>=n||p.r>=n*2-1&&!dos&&p.g[k]===mg),solo=p.L.filter(k=>k[0]==='#'||porPid(k)).length<2&&!S.so;if(W.length||solo){const o=p.L.map(k=>[k,p.g[k]||0]).sort((a,b)=>b[1]-a[1]);ganaPar(o,W.length?W:[o[0][0]])}else ponS(S=>this.sig(S))}},
 pinta(S,dt,t){const p=S.p;if(!p.L)return;const n=[3,2,4][S.du]||3,dos=p.L.length<3;if(p.f==='e'&&this.er!==p.r){this.er=p.r;PTD.hie=0;CA.inm=simT+9;const g=p.e;granP(g?g===PTD.pid?'¡Ronda tuya!':'Ronda para '+nomP(g):'Empate',g===PTD.pid?'':'',2.4);beep(g===PTD.pid?880:330,.35,.12)}if(p.f!=='e')this.er=0;
  const L=p.L.map(k=>[k,dos?p.g[k]||0:(p.g[k]||0)+(p.b[k]?' · '+p.b[k]:''),dos&&p.m[k]?1:0]);marP(p.f==='x'?tiP((p.t1-t)/1000):'','Ronda '+p.r+', gana quien llegue a '+n+(PTD.fu&&!CA.muerto&&p.f==='x'?'. ¡Vuelve a la zona!':''),L,PTD.fu&&p.f==='x')}};
