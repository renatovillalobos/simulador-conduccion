// ===== Historia: diez capítulos, personajes con voz, jefes y tres finales. El mismo motor mueve los retos y las misiones propias =====
const PJ={nad:['Nadia','#8fd3ff',1.12,1.05],rob:['Sargento Robles','#a9d18e',.72,.98],tom:['Tomás','#f2c14e',.82,.92],sal:['Doctora Salas','#e6b3ff',1.0,.95],var:['Varela','#ff8a65',.6,.9],yo:['Tú','#ffffff',.95,1]};
Object.assign(ENE,{jcel:{...ENE.zpol,hp:1500,s:1.5,v:2.6,r:.5,al:1.9,da:26,pt:1500,jefe:'El Celador'},jnov:{...ENE.zcorre,hp:1100,s:1.3,v:5.4,al:1.7,da:15,pt:1500,jefe:'La Novia'},jvar:{...ENE.mfusil,hp:900,s:1.08,di:20,da:9,pt:1800,jefe:'Varela'},jcol:{...ENE.zgig,hp:2800,pt:2500,jefe:'El Coloso'},jbar:{...ENE.zgordo,hp:1600,s:1.75,r:.7,v:1.9,al:2.3,da:30,pt:1500,jefe:'El Panadero'}});
const LUG={casa:[-219,1860],atocha:[-128,850],retiro:[1203,-50],legazpi:[-279,2390],conde:[1560,856],a3:[1905,918],a3m:[3740,1700],metro:[-198,1610],ferro:[-560,1507],lago:[1290,-60],cibeles:[-108,-413]};
const tiendaC=(t,p)=>{let B=null,m=1e9;for(const L of LOCT.values())for(const l of L){if(l[5]!==t||l[4]<3.3)continue;const d=hyp(l[0]-p[0],l[1]-p[1]);if(d<m){m=d;B=l}}if(!B)return{x:p[0],z:p[1]};const k=hyp(B[2],B[3])||1;return{x:B[0]+B[2]/k*1.6,z:B[1]+B[3]/k*1.6,l:B,dentro:[B[0]-B[2]/k*2.6,B[1]-B[3]/k*2.6]}};
const acera=(p,r=60)=>{let B=null,m=1e9;for(const b of blocks){if(!b.ped||!b.len)continue;const q=b.ped[0];if(Math.abs(q[0]-p[0])>320||Math.abs(q[1]-p[1])>320)continue;for(let s=0;s<b.len;s+=4){pedAt(b,s,o1);const d=hyp(o1.x-p[0],o1.z-p[1]);if(d<m&&!onRoad(o1.x,o1.z)){m=d;B=[o1.x,o1.z]}}}return B||p};
const Z1=['zombi','zombi','zrep','zcorre'],Z2=['zombi','zcorre','zcorre','zsalta','zescupe','zrep'],Z3=['zcorre','zsalta','zescupe','zgordo','zpol','zquema','zombi'];
const CAPI=[
{n:'Se va la luz',h:17.5,p:LUG.casa,P:[
 {t:'voz',L:[['nad','¿Me oyes? Soy Nadia, la médica del portal de al lado. La ciudad se ha quedado sin luz y la gente está mordiendo a la gente.'],['nad','Hay una farmacia cerca. Necesito vendas y antibióticos. Ve tú, yo no puedo dejar a los heridos.']]},
 {t:'ir',x:'Llega a la farmacia',p:()=>{const q=tiendaC(0,LUG.casa);HI.far=q;return[q.x,q.z]},r:4,z:[Z1,5]},
 {t:'coge',x:'Coge las medicinas',q:'las medicinas',n:3,p:()=>{const R=HI.far.l&&SA.C.get(idSala(HI.far.l));return R?R.bot.slice(0,3).map(b=>munS(R,b.s,b.o)):[[HI.far.x,HI.far.z]]}},
 {t:'voz',L:[['nad','Bien. Te están oliendo desde la calle. Aguanta ahí dentro y tapa la puerta con lo que encuentres.']]},
 {t:'aguanta',x:'Aguanta en la farmacia',s:50,r:26,z:[Z1,11],i(){pon_('mad',10)}},
 {t:'ir',x:'Vuelve al portal de Nadia',p:()=>acera([-260,1800]),r:4,z:[Z1,6]},
 {t:'voz',L:[['nad','Has vuelto. Eres la primera persona que vuelve. Quédate con esta comida y descansa un poco.']]}]},
{n:'El taller de Tomás',h:10,p:LUG.casa,P:[
 {t:'voz',L:[['nad','Conozco a un mecánico, Tomás. Tiene el taller lleno de coches y de miedo. Si le ayudas, tendremos con qué movernos.']]},
 {t:'ir',x:'Encuentra el taller',p:()=>{const q=tiendaC(12,LUG.casa);HI.tal=q;return[q.x,q.z]},r:6,z:[Z1,8]},
 {t:'voz',L:[['tom','¡No dispares! Soy viejo, no estoy muerto. Vienen detrás de ti, chaval. Cúbreme mientras sueldo.']]},
 {t:'aguanta',x:'Protege el taller',s:75,r:32,z:[Z2,15],i(){tropa('tomas',HI.tal,1)}},
 {t:'jefe',x:'Acaba con El Panadero',k:'jbar',z:[Z1,5]},
 {t:'voz',L:[['tom','Ese hacía el mejor pan de Delicias. Que descanse. Toma: parachoques de acero, para que no te paren.']]},
 {t:'f',f(){SV.coc.def=1;pon_('pie',8)}}]},
{n:'La avenida',h:19.2,p:LUG.casa,P:[
 {t:'coche',k:'suv',x:'Sube al coche blindado'},
 {t:'voz',L:[['tom','Atocha está toda recta, Paseo de las Delicias arriba. No pares. Si uno se te sube al capó, gira fuerte.'],['nad','Los militares han montado un puesto allí. Si llegas, diles que aquí hay veinte personas vivas.']]},
 {t:'conduce',x:'Conduce hasta Atocha',p:()=>LUG.atocha,r:26,z:[Z2,22,55]},
 {t:'voz',L:[['rob','¡Alto! ¿Conduces o atropellas? Sargento Robles. Baja y ponte detrás de la barricada.']]}]},
{n:'Veinte minutos de paz',h:21.4,p:LUG.atocha,P:[
 {t:'voz',L:[['rob','Aquí hay paz cada veinte minutos. Los otros cuarenta, no. Coge munición.']]},
 {t:'f',f(){tropa('soldado',LUG.atocha,6);for(const i of[2,3,4])if(!SV.arm.includes(i))SV.arm.push(i);CA.mu[4]=(CA.mu[4]||0)+150;CA.mu[3]=(CA.mu[3]||0)+30;pintaA()}},
 {t:'mata',x:'Primera oleada',n:16,z:[Z2,15]},{t:'mata',x:'Segunda oleada',n:24,z:[Z2,20]},
 {t:'jefe',x:'Acaba con El Coloso',k:'jcol',z:[Z1,7],i(){for(const i of[5])if(!SV.arm.includes(i))SV.arm.push(i);CA.mu[5]=(CA.mu[5]||0)+8;pintaA();dice('Los soldados te dejan un lanzacohetes (tecla '+(['1','2','3','4','5','6','7','8','9','0','Z','X'][famDe(5)])+')',7)}},
 {t:'voz',L:[['rob','He visto caer edificios con menos ruido. Escucha: una doctora, Salas, sabe qué es esto. Está en el hospital del Retiro.'],['rob','Pero la radio del hospital se alimenta desde el metro de Delicias. Sin luz allí, no la encontramos.']]}]},
{n:'Bajo tierra',h:22,p:LUG.metro,P:[
 {t:'ir',x:'Ve a la boca de metro de Delicias',p:()=>acera([-198,1625]),r:5,z:[Z1,4]},
 {t:'sub',k:'metro'},
 {t:'voz',L:[['nad','Te oigo muy mal. Enciende la linterna con la L. Necesitas tres fusibles: siempre hay en la taquilla, en el tren y en el andén.']]},
 {t:'coge',x:'Encuentra los fusibles',q:'el fusible',n:3,p:()=>[tS(-4.6,3.2),tS(-11.5,36.5),tS(-24,31.8)],z:[Z1,7],sp:()=>[[24,33],[-28,32.5],[1,37],[30,32],[-12,36.6],[0,25]]},
 {t:'usa',x:'Pon los fusibles en el cuarto eléctrico',a:'Dar la luz',p:()=>tS(39.1,33),z:[Z1,7],sp:()=>[[-28,33],[-10,32.5],[2,36.8],[0,20]],f(){SUB.lz=1;tonoC('sine',60,60,.5,1.4);ruidoC('lowpass',900,100,.8,.3);grita('Vuelve la luz')}},
 {t:'voz',L:[['yo','Ahora sí se ve. Casi prefería que no.']]},
 {t:'jefe',x:'Acaba con La Novia',k:'jnov',p:()=>tS(-24,33),z:[Z2,5],sp:()=>[[-28,33],[-10,32.5],[0,20]]},
 {t:'usa',x:'Sal por la puerta de emergencia',a:'Abrir la salida',p:()=>tS(37.2,-9.2),f(){}},
 {t:'sub',k:null},
 {t:'voz',L:[['sal','Aquí Salas, planta baja del hospital. Si alguien me oye, traigan luz y traigan prisa.']]}]},
{n:'Planta baja',h:23,p:LUG.retiro,P:[
 {t:'ir',x:'Entra en el hospital',p:()=>acera([1250,-60]),r:6,z:[Z2,8]},
 {t:'sub',k:'hospital'},
 {t:'voz',L:[['sal','No mates por matar. Necesito cuatro muestras de las habitaciones. Yo estoy encerrada en el quirófano, al fondo.']]},
 {t:'coge',x:'Recoge las muestras',q:'la muestra',n:4,p:()=>[tS(-7,17.6),tS(7,25.2),tS(-7,33.4),tS(7,49.4)],z:[Z2,8],sp:()=>[[-5,24.5],[5,31],[-5,40],[5,40.5],[0,56],[5,16],[-5,47.5]]},
 {t:'jefe',x:'Acaba con El Celador',k:'jcel',p:()=>tS(3,70),z:[Z1,4],sp:()=>[[0,50],[-5,40],[5,31]]},
 {t:'usa',x:'Saca a la doctora',a:'Ayudar a la doctora Salas',p:()=>tS(-3.4,70.5),f(){}},
 {t:'voz',L:[['sal','Era el celador más amable del mundo. Escucha: el virus vive en los nidos. Si quemamos dos seguidos, puedo leer cómo se defiende.']]},
 {t:'sub',k:null}]},
{n:'Los nidos',h:12,p:LUG.retiro,P:[
 {t:'f',f(){for(const i of[8,17,5])if(!SV.arm.includes(i))SV.arm.push(i);CA.mu[8]=(CA.mu[8]||0)+200;CA.mu[17]=(CA.mu[17]||0)+6;CA.mu[5]=(CA.mu[5]||0)+4;pintaA()}},
 {t:'nido',x:'Destruye el nido del Retiro',p:()=>acera([1330,-150]),z:[Z2,9]},
 {t:'nido',x:'Destruye el nido de Menéndez Pelayo',p:()=>acera([1215,180]),z:[Z2,12]},
 {t:'voz',L:[['sal','Lo tengo. Hay cura. Una sola dosis madre, y cabe en un camión frigorífico. Robles lo envía a Legazpi.'],['nad','¿A Legazpi? Ahí manda Varela. Esa gente vende hasta el agua de lluvia.']]}]},
{n:'La guarida',h:18,p:[-279,2280],P:[
 {t:'voz',L:[['rob','Nos han robado el camión. Varela pide dinero o balas. Dale balas.']]},
 {t:'f',f(){tropa('soldado',[-279,2290],3)}},
 {t:'mata',x:'Limpia la guarida',n:12,en:1,z:[['malo','mfusil','mbate','mfusil'],8],p:()=>[-300,2330]},
 {t:'jefe',x:'Acaba con Varela',k:'jvar',z:[['mfusil','malo'],4],en:1},
 {t:'voz',L:[['var','Ya... ya no la vendía. Me mordieron ayer. La quería para mí.'],['nad','El camión está entero. Pero esta noche viene todo lo que queda en el sur. Vuelve a casa.']]}]},
{n:'La noche larga',h:22.5,p:LUG.casa,llu:1,P:[
 {t:'voz',L:[['tom','He puesto minas, alambre y mi peor humor. Que vengan.'],['nad','Aguanta hasta que cargue el camión. Si esto sale mal, ha sido un honor conocerte.']]},
 {t:'aguanta',x:'Defiende el camión',s:170,r:60,z:[Z3,46,2.2],i(){tropa('soldado',LUG.casa,3);tropa('tomas',{x:LUG.casa[0],z:LUG.casa[1]},1);for(let i=0;i<8;i++){const a=i/8*TAU,q=libreC(player.x+Math.cos(a)*13,player.z+Math.sin(a)*13,3);creaT(i%2?'mina':'alam',q[0],q[1],a)}SV.inv.pie+=6;SV.inv.mad+=8}},
 {t:'jefe',x:'Acaba con El Coloso',k:'jcol',z:[Z3,12],i(){CA.mu[5]=(CA.mu[5]||0)+6;if(!SV.arm.includes(5))SV.arm.push(5)}},
 {t:'voz',L:[['nad','Está amaneciendo. Mira el cielo. Nunca había mirado el cielo desde aquí.']]}]},
{n:'La A-3',h:7.2,p:LUG.conde,nie:.35,P:[
 {t:'coche',k:'camion',x:'Sube al camión'},
 {t:'voz',L:[['sal','La dosis va detrás de ti. En Valencia hay un laboratorio con luz. Todo recto por la A-3.'],['rob','El ejército abrirá el paso en el kilómetro cuatro. No frenes por nada.']]},
 {t:'conduce',x:'Sal de Madrid por la A-3',p:()=>LUG.a3m,r:40,z:[Z3,30,70]},
 {t:'voz',L:[['rob','Aquí el control. Te vemos. Antes de abrir, dime una cosa: ¿para quién es la cura?']]},
 {t:'elige',T:'¿Qué haces con la cura?',s:'Es lo último que decides en esta historia.',L:[['Llevarla a Valencia','La gente de Madrid tendrá que esperar',null,()=>{HI.fin='val'}],['Volver y repartirla en Madrid','Sin laboratorio puede fallar',null,()=>{HI.fin='mad'}],['Dársela al sargento Robles','El ejército decide quién la recibe',null,()=>{HI.fin='rob'}]]},
 {t:'fin'}]}];
const FINA={val:['Valencia','Tres semanas después llegan los primeros camiones de vuelta. Delicias enciende las luces portal a portal. En el de Nadia hay una nota en la puerta: «Volvió».'],mad:['Madrid resiste','La primera dosis falla. La segunda no. No se cura toda la ciudad, pero un barrio entero vuelve a abrir las ventanas, y luego otro. Nadie se va de Madrid.'],rob:['El orden','La cura llega, con lista. Primero unos, luego otros. Hay luz, hay pan y hay controles en cada esquina. Nadia nunca vuelve a hablarte por la radio.']};
// ---------- motor ----------
const HI={on:0};
function tropa(k,p,n){const x=p.x??p[0],z=p.z??p[1];for(let i=0;i<n;i++){const q=libreC(x+Math.cos(i*1.7)*5,z+Math.sin(i*1.7)*5,5),e=crea(k==='soldado'?'guar':'comp',q[0],q[1]);if(e){if(k==='tomas')e.hp=e.hm=900;e.gu=k==='soldado'?q:null;e.hi=1;if(k!=='soldado')e.esp=q}}}
function subt(q,t){let d=$('jgsub');if(!d){d=document.createElement('div');d.id='jgsub';d.setAttribute('role','status');$('jgh').append(d)}d.replaceChildren();if(!t){d.hidden=true;return}d.hidden=false;const b=document.createElement('b');b.textContent=PJ[q]?PJ[q][0]:q;b.style.color=PJ[q]?PJ[q][1]:'#fff';const s=document.createElement('span');s.textContent=t;d.append(b,s)}
let VOC=null;function habla(q,t){if(mute||q==='yo')return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t),P=PJ[q]||PJ.nad,V=speechSynthesis.getVoices().filter(v=>/^es/i.test(v.lang)).sort((a,b)=>(/ES$/i.test(b.lang)?1:0)-(/ES$/i.test(a.lang)?1:0));u.lang='es-ES';const muj=/M[oó]nica|Marisol|Elvira|Helena|Laura|Paulina|female|mujer|Google español/i,hom=/Jorge|Pablo|Álvaro|Alvaro|Juan|Diego|male|hombre/i,w=V.find(v=>(P[2]>.9?muj:hom).test(v.name))||V[0];if(w)u.voice=w;u.pitch=P[2];u.rate=P[3];u.volume=1;speechSynthesis.speak(u);HI.u=u}catch(e){}}
function objetivo(t,s){let d=$('jgob');if(!d){const h=$('jgh');if(!h)return;d=document.createElement('div');d.id='jgob';d.innerHTML='<b></b><span></span>';h.append(d)}d.hidden=!t;if(t){if(d.firstChild.textContent!==t)d.firstChild.textContent=t;if(d.lastChild.textContent!==s)d.lastChild.textContent=s||''}}
let FARO=null;function faro(p){if(!p){if(FARO)FARO.visible=false;return}if(!FARO||FARO.parent!==scene){const m=new T3.ShaderMaterial({transparent:true,depthWrite:false,side:T3.DoubleSide,uniforms:{t:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float t;void main(){float a=pow(1.-u.y,1.6)*.34*(.8+.2*sin(u.y*40.-t*5.));gl_FragColor=vec4(vec3(1.,.82,.35)*1.6,a);}'});FARO=new T3.Mesh(new T3.CylinderGeometry(.9,.9,1,28,1,true),m);FARO.frustumCulled=false;FARO.renderOrder=906;scene.add(FARO)}const h=SUB.k?3:26,d=hyp(p[0]-player.x,p[1]-player.z),s=SUB.k?.45:clamp(d/60,.5,3);FARO.visible=true;FARO.scale.set(s,h,s);FARO.position.set(p[0],sueloC(p[0],p[1])+h/2,p[1]);FARO.material.uniforms.t.value=simT}
const puntosH=()=>{const L=[];if(HI.on&&!SUB.k)for(const p of HI.pt||[])L.push([p[0],p[1],HI.s&&HI.s.x||'Objetivo']);return L};
function empH(cap,i=0){HI.on=1;HI.cap=cap;HI.i=i-1;HI.cp=i;HI.s=null;HI.pt=[];HI.kill=0;sigP()}
function sigP(){for(const m of HI.ob||[])scene.remove(m);HI.ob=[];HI.i++;const S=HI.s=HI.cap.P[HI.i];HI.pt=[];HI.T=0;HI.k=0;HI.li=-1;HI.tz=0;HI.e=null;faro(null);objetivo('');if(!S)return finCap();if(['ir','coge','aguanta','mata','jefe','conduce','nido','coche'].includes(S.t)&&!SUB.k){HI.cp=HI.i;HI.cpp=[player.x,player.z]}if(S.i)S.i();
  if(S.p&&S.t!=='coge'&&S.t!=='jefe'&&S.t!=='mata')HI.pt=[S.p()];if(S.t==='coge'){HI.pt=S.p().slice();HI.tot=HI.pt.length;HI.ob=HI.pt.map(p=>{const B=new Batch();B.add(box(.26,.16,.18),TR(0,0,0),[.75,.72,.66]);B.add(box(.27,.05,.06),TR(0,.03,0),[.6,.05,.04]);B.add(box(.06,.05,.19),TR(0,.03,0),[.6,.05,.04]);const m=new T3.Mesh(B.geo(),mats.vcar);m.position.set(p[0],sueloC(p[0],p[1])+1.1,p[1]);m.renderOrder=904;scene.add(m);return m})}
  if(S.t==='f'){S.f();return sigP()}if(S.t==='sub'){HI.es=1;fundido(async()=>{try{if(S.k)await entraSub(S.k);else await saleSub();pasoAM(.01)}finally{HI.es=0;sigP()}});return}
  if(S.t==='jefe'){const p=S.p?S.p():sitioE(24,40)||libreC(player.x+20,player.z,14);HI.e=crea(S.k,p[0],p[1]);if(HI.e)HI.e.hi=1;if(!CAM.v[S.k])cine(HI.e)}
  if(S.t==='coche'){const p=libreCalle();HI.pt=[p];ponCo(S.k,p)}if(S.t==='elige')setTimeout(()=>panelJ(S.T,S.s,S.L.map(l=>[l[0],l[1],l[2],()=>{l[3]();HI.ok=1}]),'Pensarlo un poco más'),600);HI.ok=0}
const libreCalle=()=>{const p=player;if(!HI.cap.co)return[p.x,p.z];return HI.cap.co};
function ponCo(k,p){const V={suv:'suv',camion:'truck'}[k]||k;HI.es=1;fundido(()=>{try{if(k==='super'||k==='coche'||k==='moto'){subeC(k,p[0],p[1],CA.yaw)}else{fichaV({kind:V,L:V==='truck'?8.4:4.7,W:V==='truck'?2.45:1.9,id:3,wb:V==='truck'?4.6:2.8,vcol:V==='truck'?'#d8d6cf':'#2f3b35'});subeC('robo',p[0],p[1],CA.yaw)}rescate();player.v=0;vistec()}catch(e){console.log('ponCo rror:',e.message)}finally{HI.es=0;sigP()}})}
function masZ(S,dt){const z=S.z;if(!z)return;HI.tz-=dt;if(HI.tz>0)return;HI.tz=(z[2]&&z[2]<5?.28:.7);const L=CA.en.filter(e=>e.b!=='a'&&!e.mu&&!e.D.jefe&&!e.D.nid).length;if(L>=z[1])return;const t=z[0][Math.floor(Math.random()*z[0].length)];if(S.sp){const Q=S.sp().map(q=>tS(...q)).filter(q=>hyp(q[0]-player.x,q[1]-player.z)>8&&!libreV(q[0],q[1],player.x,player.z));if(Q.length){const q=Q[Math.floor(Math.random()*Q.length)];crea(t,q[0],q[1])}return}if(SUB.k)return;if(z[2]>5&&!CA.pie){const p=player,d=z[2]+Math.random()*50,x=p.x+p.fx*d+(Math.random()-.5)*16,q=p.z+p.fz*d+(Math.random()-.5)*16;if((onRoad(x,q)||onWalk(x,q))&&!solido(x,q,.6))crea(t,x,q);return}crea(t)}
function evH(k,e){if(!HI.on||!HI.s)return;if(HI.s.t==='mata'&&k==='muere'&&e.b!=='a')HI.k++;if(e===HI.e)HI.ok=1}
function pasoH(dt){if(!HI.on||CA.muerto||HI.es)return;const S=HI.s,p=player;if(!S)return;HI.T+=dt;if(S.z&&S.t!=='voz')masZ(S,dt);HI.ob&&HI.ob.forEach((m,i)=>{m.rotation.y=simT*1.4;});
  // el punto más cercano
  let B=null,m=1e9;for(const q of HI.pt){const d=hyp(q[0]-p.x,q[1]-p.z);if(d<m){m=d;B=q}}const di=B?(m>950?(m/1000).toFixed(1).replace('.',',')+' km':Math.round(m)+' m'):'';faro(B&&S.t!=='nido'&&m>2.4?B:null);
  switch(S.t){
   case'voz':{HI.lt=(HI.lt||0)-dt;if(HI.li<0||HI.lt<=0){HI.li++;const l=S.L[HI.li];if(!l){subt();sigP();return}subt(...l);habla(...l);HI.lt=1.6+l[1].length*.064}break}
   case'ir':case'conduce':objetivo(S.x,di);if(m<S.r&&(S.t==='ir'||Math.abs(p.v)<60)){pitaC();sigP()}break;
   case'coge':objetivo(S.x,(HI.tot-HI.pt.length)+' de '+HI.tot+(di?' · '+di:''));if(!HI.pt.length)sigP();break;
   case'usa':objetivo(S.x,di);if(HI.ok){S.f&&S.f();pitaC();sigP()}break;
   case'mata':objetivo(S.x,Math.min(HI.k,S.n)+' de '+S.n);if(HI.k>=S.n)sigP();break;
   case'aguanta':{const c=HI.c0=HI.c0&&HI.c0.s===S?HI.c0:{s:S,x:p.x,z:p.z},d=hyp(p.x-c.x,p.z-c.z);if(d<S.r)HI.k+=dt;objetivo(S.x,d<S.r?Math.ceil(S.s-HI.k)+' s':'Vuelve: te has alejado');if(HI.k>=S.s){grita('Lo has conseguido');sigP()}break}
   case'jefe':case'nido':if(!HI.e&&!HI.ok&&(S.t!=='nido'||m<130)){const q=S.t==='nido'?HI.pt[0]:S.p?S.p():sitioE(20,45);if(q&&(CA.tope=Math.max(CA.tope,CA.en.length+2)))HI.e=crea(S.t==='nido'?'nido':S.k,q[0],q[1])}CA.jefe&&HI.e===CA.jefe?objetivo(''):objetivo(S.x,HI.e?Math.max(0,Math.ceil(HI.e.hp/HI.e.hm*100))+' %'+(S.t==='nido'?' · '+di:''):di);if(HI.e&&!CA.en.includes(HI.e)&&!HI.ok)HI.e=null;if(HI.ok)sigP();break;
   case'elige':if(HI.ok)sigP();else if(!PAN&&HI.T>2.5){HI.T=0;panelJ(S.T,S.s,S.L.map(l=>[l[0],l[1],l[2],()=>{l[3]();HI.ok=1}]),'Pensarlo un poco más')}break;
   case'x':{const r=S.f(dt);if(r)sigP();break}
   case'fin':sigP();break}}
PROV.push(()=>{if(!HI.on||!HI.s||CA.muerto)return;const S=HI.s;if(S.t==='coge')HI.pt.forEach((q,i)=>accion('Coger '+S.q,q[0],q[1],()=>{HI.pt.splice(i,1);const m=HI.ob.splice(i,1)[0];scene.remove(m);pitaC();ruido(.3)},{r:2.2,pe:-1}));if(S.t==='usa'&&!HI.ok)accion(S.a,HI.pt[0][0],HI.pt[0][1],()=>{HI.ok=1},{r:2.6,pe:-1})});
// ---------- cine ----------
const CAM={v:{},s:null};function cine(e){if(!e)return;CAM.v[e.t]=1;CAM.s={e,t:0}}
{const s0=setCam;setCam=dt=>{const c=CAM.s;if(c&&JG.on){c.t+=dt;if(c.t>2.8||CA.muerto||c.e&&!CA.en.includes(c.e)){CAM.s=null;camO=null;document.body.classList.remove('cine')}else{document.body.classList.add('cine');if(c.e){const e=c.e,s=e.D.s||1,a=(c.a??(c.a=[.5,-.5,.1,1.2,-1.2,2.4,-2.4,3.1].map(k=>[k,choca(vE.set(e.x,altE(e)+s*1.35,e.z).clone(),vC.set(Math.sin(e.h+k),0,-Math.cos(e.h+k)).clone(),8)[0]]).sort((p,q)=>Math.min(q[1],5)-Math.min(p[1],5))[0][0]+e.h))-c.t*.12,y=altE(e),d=Math.max(1.1,Math.min(2.2+s*1.7,choca(vE.set(e.x,y+s*1.35,e.z).clone(),vC.set(Math.sin(a),0,-Math.cos(a)).clone(),8)[0]-.3)),x=e.x+Math.sin(a)*d,z=e.z-Math.cos(a)*d;camO=[[x,y+s*1.1,z],[e.x,y+s*1.35,e.z],46,1]}else{const u=c.t/2.8,a=CA.yaw+.6-u*.5;camO=[[player.x-Math.sin(a)*(26-u*18),player.x*0+alt(player.x,player.z)+16-u*12,player.z+Math.cos(a)*(26-u*18)],[player.x,alt(player.x,player.z)+1.5,player.z],52,1]}}}s0(dt)}}
// ---------- final de capítulo ----------
function finCap(){HI.on=0;faro(null);objetivo('');subt();if(HI.cap.res)return HI.cap.res();const n=CAPI.indexOf(HI.cap);if(n<0){tarjeta('Misión terminada','Has completado «'+HI.cap.n+'».',[['Repetirla',()=>otraH(0)],['Salir al menú',salMenu]]);return}SV.hist=Math.max(SV.hist,n+1);guarda();pitaC();
  if(HI.fin&&n===CAPI.length-1){const F=FINA[HI.fin];if(!SV.fin.includes(HI.fin))SV.fin.push(HI.fin);guarda();tarjeta('Final: '+F[0],F[1]+' Has visto '+SV.fin.length+' de 3 finales.',[['Repetir el capítulo',()=>otraH(0)],['Salir al menú',salMenu]]);HI.fin=null;return}
  tarjeta('Capítulo '+(n+1)+' completado','Siguiente: '+CAPI[n+1].n+'.',[['Seguir',()=>{HI.n=n+1;fundido(()=>capit(n+1))}],['Salir al menú',salMenu]])}
const salMenu=()=>{saleJ();const b=$('acabar');b&&b.click()};
function tarjeta(t,s,B){cierraPan();if(document.pointerLockElement){CA.sinP=1;document.exitPointerLock()}CA.inm=simT+1e6;const d=document.createElement('div');d.id='jgpan';d.className='gr';d.setAttribute('role','dialog');d.setAttribute('aria-label',t);const h=document.createElement('h3');h.textContent=t;const p=document.createElement('p');p.textContent=s;d.append(h,p);for(const[n,f]of B){const b=document.createElement('button');b.type='button';b.className=B[0][0]===n?'x':'';b.textContent=n;b.onclick=()=>{CA.inm=simT+2;cierraPan();f()};d.append(b)}$('jgh').append(d);PAN=d;d.fijo=1;d.L=[...d.querySelectorAll('button')];d.L[0].focus()}
async function capit(n){const C=CAPI[n];for(const e of[...CA.en])quita(e);if(SUB.k)await saleSub();if(!CA.pie){try{const c=CA.coche;player.v=0;bajaC();if(CA.coche){scene.remove(CA.coche.g);CA.coche=c&&null}}catch(e){}}const q=C.p;player.x=q[0];player.z=q[1];await tzCarga(q[0],q[1]);const l=acera(q),w=libreC(l[0],l[1],5);player.x=w[0];player.z=w[1];player.dk=0;CA.y=CA.g=sueloC(w[0],w[1]);CA.vx=CA.vz=CA.vy=0;CA.hp=100;AM.h=C.h;AM.vel=0;AM.lluO=AM.llu=C.llu||0;AM.nieO=AM.nie=C.nie||0;AM.uS=99;NAV.t=-9;NAV.ok=0;SA.t=0;for(const i of[2,3])if(n>1&&!SV.arm.includes(i))SV.arm.push(i);CAM.s={t:0};grita((n+1)+'. '+C.n);pintaA();empH(C,0)}
function otraH(i){const C=HI.cap;fundido(async()=>{const n=CAPI.indexOf(C);if(n>=0)await capit(n);else if(C.ini)await C.ini();else empH(C,0);if(i&&C.P[i]){HI.i=i-1;for(let k=0;k<i;k++)if(C.P[k].t==='f')C.P[k].f();if(HI.cpp){player.x=HI.cpp[0];player.z=HI.cpp[1];CA.y=CA.g=sueloC(player.x,player.z);SA.t=0;pasoSalas(1)}sigP()}})}
{const o0=otra;otra=()=>{if(!HI.on&&!(HI.cap&&['historia','propia','reto'].includes(CA.mis))||!['historia','propia','reto'].includes(CA.mis))return o0();const m=CA.mu,a=CA.am,sub=SUB.k,i=HI.cp||0,C=HI.cap;HI.on=0;o0();CA.mu=m.map((n,k)=>Math.max(n,SV&&SV.arm.includes(k)&&ARM[k].mu?Math.ceil(ARM[k].mu*.4):n));CA.am=a;CA.inm=simT+5;let j=i;if(sub){for(j=i;j>0&&C.P[j].t!=='sub';j--);}otraH(CA.mis==='historia'?j:0)}}
// las salidas y lo que se ve
{const s0=saleJ;saleJ=()=>{HI.on=0;HI.s=null;for(const m of HI.ob||[])scene.remove(m);HI.ob=[];if(FARO){scene.remove(FARO);FARO=null}CAM.s=null;camO=null;document.body.classList.remove('cine');if(SUB.k){scene.remove(SUB.R.m);SUB.k=null;SUB.R=null;const v=SUB.vu;player.x=v[0];player.z=v[1]}try{speechSynthesis.cancel()}catch(e){}s0()}}
{const s0=stepPlayer;stepPlayer=dt=>{s0(dt);if(JG.on)pasoH(dt)}}
{const h0=hud;hud=()=>{h0();const f=$('jgf');if(f)f.style.display=cerrado_()?'none':''}}
const cerrado_=()=>JG.on&&['historia','propia','reto','sobrevive','amigos'].includes(CA.mis);{const a0=act;act=k=>{if(cerrado_()&&!CA.pie&&/^(Digit|Numpad)\d$/.test(k)&&!PAN)return;if(JG.on&&PAN&&PAN.fijo){if(k==='Enter')PAN.L[0].click();return}if(JG.on&&!CA.muerto&&k==='Enter'&&HI.on&&HI.s&&HI.s.t==='voz'){HI.lt=0;return}a0(k)}}
{const j0=juega;juega=async k=>{const h=CA.mis==='historia'||CA.mis==='propia'||CA.mis==='reto';if(h)k='pie';await j0(k);if(!h)return;CA.tope=90;if(CA.mis==='historia'){SV.arm=[...new Set([0,1,2,...SV.arm])];CA.mu=ARM.map((a,i)=>SV.arm.includes(i)?Math.max(SV.mu&&SV.mu[i]||0,Math.ceil((a.mu||0)*.6)):0);await capit(HI.n??Math.min(SV.hist,CAPI.length-1))}else if(HI.prox){await HI.prox.ini()}pintaA()}}
{const c0=cambiaF;cambiaF=n=>{if(CA.mis!=='historia'||!JG.on)return c0(n);const f=(FAM[n]||[]).filter(i=>SV.arm.includes(i));if(!f.length)return dice('Aún no tienes esa arma',2);const k=f.indexOf(CA.arma);cambia(k>=0?f[(k+1)%f.length]:f[0])};const p0=pintaA;pintaA=()=>{p0();const g=$('jga');if(g&&CA.mis==='historia')[...g.children].forEach((b,n)=>{b.hidden=!FAM[n].some(i=>SV.arm.includes(i))})}}
{const s=document.createElement('style');s.textContent=`#jgob{position:absolute;left:50%;top:max(18px,env(safe-area-inset-top));transform:translateX(-50%);text-align:center;font-weight:700;font-size:20px;max-width:46vw}#jgob span{display:block;font-size:17px;font-weight:600;color:#ffd977}#jgsub{position:absolute;left:50%;bottom:112px;transform:translateX(-50%);width:min(720px,88vw);text-align:center;font-size:21px;line-height:1.35;background:#0009;border-radius:12px;padding:10px 18px 8px;font-weight:500}#jgsub b{display:block;font-size:16px;font-weight:700}#jgpan.gr h3{font-size:32px}#jgpan.gr p{font-size:18px;line-height:1.5}body.cine #jgh>*:not(#jgsub):not(#jgo){opacity:0}body.cine::before,body.cine::after{content:"";position:fixed;left:0;right:0;height:9vh;background:#000;z-index:4}body.cine::before{top:0}body.cine::after{bottom:0}@media(max-height:560px){#jgob{font-size:16px}#jgsub{font-size:16px;bottom:74px}}`;document.head.append(s)}
