// ===== Con amigos: los mismos monstruos, poderes y sorpresas para todos =====
const num=(d,i,a=-4e4,b=4e4)=>clamp(+d[i]||0,a,b);
const espN=(d,cr)=>{let e=ESX.L.find(e=>e.net&&e.id===+d[0]);return e};
Object.assign(AVJ,{
 esn:(A,d)=>{if(!EQ()||AMI.host||!ESPX[d[1]]||espN(d)||ESX.L.length>3)return;const e=aparece(d[1],{id:+d[0],s:num(d,2,0,1),x:num(d,3),z:num(d,4),pq:clamp(d[5]|0,0,60)});if(e){e.p.nE={x:e.p.x,z:e.p.z,h:0};e.ta=simT}},
 esm:(A,d)=>{if(!EQ()||AMI.host)return;let e=espN(d);if(!e){AVJ.esn(A,[d[0],d[4],d[5],d[1],d[2],d[6]]);e=espN(d)}if(e){e.p.nE={x:num(d,1),z:num(d,2),h:num(d,3,-99,99)};e.ta=simT}},
 esd:(A,d)=>{if(!EQ()||AMI.host)return;const e=espN(d);if(e)dilo(e.p,String(d[1]).slice(0,90))},
 peg:(A,d)=>{if(EQ()&&!AMI.host)pegaZ(num(d,0),num(d,1),num(d,2),num(d,3,0,12),num(d,4,0,90),{up:num(d,5,0,14),coches:0})},
 avz:(A,d)=>{if(EQ()&&!AMI.host)marcaS(num(d,0),num(d,1),num(d,2,.5,14),num(d,3,.1,4))},
 ond:(A,d)=>{if(EQ()&&!AMI.host)ondaS(num(d,0),num(d,1),num(d,2,1,40),num(d,3,0,50),num(d,4,4,24))},
 tru:(A,d)=>{if(EQ())caeRayo(num(d,0),num(d,1))},
 bea:(A,d)=>{if(EQ()&&!AMI.host)rayoB(+d[0],num(d,1),num(d,2),num(d,3),num(d,4),num(d,5,.2,5))},
 gol:(A,d)=>{if(EQ())hiere(num(d,0,0,60),num(d,1),num(d,2),6)},
 lle:(A,d)=>{if(EQ()&&!AMI.host)llega(clamp(d[0]|0,1,3))},
 sor:(A,d)=>{if(EQ()&&!AMI.host&&SP[d[0]])sorX(d[0],num(d,1),num(d,2),1,num(d,3,-10,10))},
 reg:(A,d)=>{if(EQ()&&!AMI.host)iniReg(String(d[0]),1)},
 ext:(A,d)=>{const E=SOR.ex;if(!EQ()||AMI.host||!E)return;E.t=num(d,0,0,36e3);E.tJ=num(d,1,-9,999);const k=String(d[2]||'');if(k&&E.re!==k&&REGX[k]){iniReg(k,1);E.rT0=E.t-num(d,3,0,60)}else if(!k&&E.re)finReg()},
 lan:(A,d)=>{if(!EQ())return;const k=String(d[0]);let O;if(k==='roca')O=rocaX(1.1);else if(k==='gota')O=gotaX();else{const m=makeVehicle(KIND[k]?k:'car',COLS[Math.floor(Math.random()*COLS.length)],3,true),g=new T3.Group();g.add(m);m.position.y=-.75;scene.add(g);O={g,L:4.3,k,co:1,m:1300}}O.g.position.set(num(d,1),num(d,2,-50,300),num(d,3));lanzaX(O,V3n(num(d,4,-80,80),num(d,5,-80,80),num(d,6,-80,80)),{yo:A.id!==(jefeZ()||{}).id?undefined:undefined})},
 pod:(A,d)=>{if(!EQ()||!PWX[d[0]])return;const k=d[0],n=clamp(d[1]|0,1,3),x=num(d,2),z=num(d,3),h=+d[4]||0,y=alt(x,z);POD.ami={k,t:simT,x,z,n:nomJ(A)};
  // si tú también acabas de usar uno cerca, se juntan
  const u=POD.ult[POD.ult.length-1];if(u&&simT-u[1]<3.5&&u[0]!==k&&disY(x,z)<26){conAmigo(u[0])}
  if(k==='onda')ondaX(x,y,z,9+n*3,0,{ver:1});else if(k==='rayo'){const a=V3n(x,y+1.3,z);for(let i=0;i<3;i++)rayoX(a,V3n(x+Math.sin(h+rnX(.5,-.5))*rnX(18,8),y+rnX(2,.5),z-Math.cos(h+rnX(.5,-.5))*rnX(18,8)),.05,undefined,.26);SNX.trueno(volX(x,z))}else if(k==='lento'){pulsoX(x,y+1,z,30,[.4,1.2,2.4],.9);if(AMI.host)for(const e of CA.en)if(e.b!=='a'&&hyp(e.x-x,e.z-z)<30)e.len=simT+5+n*1.6}else if(k==='escudo'){A.escX=simT+9+n*3}else pulsoX(x,y+1,z,4,[1.5,1.5,1.5],.4);const p=A.escX}});
// estado de cada monstruo: gesto, altura y piezas
{const w0=RED.alMundoZ;RED.alMundoZ=(A,w)=>{w0(A,w);if(!EQ()||AMI.host||jefeZ().id!==A.id)return;const T=TIZ(),n=d91(w,3,2);for(let k=0,i=9;k<n&&i+15<=w.length;k++,i+=15){const t=T[d91(w,i+3,1)];if(!t||!ENE[t].x)continue;const e=AMI.vis[d91(w,i,3)];if(!e||e.mu)continue;const m=d91(w,i+13,2),s=m&15,y=Math.floor(m/16)/4;if(s!==e.es){e.es=s;e.et=0;if(s===1||s===2)voz(e)}if(t==='golem')e.np=Math.round(y);else if(t==='final')e.fa=clamp(Math.round(y),1,3);else e.yR=y-13}}}
{const e0=estadoZ;estadoZ=(e,dt)=>{const r=e0(e,dt);if(e.D.x&&e.net!==undefined&&EQ()&&!AMI.host){if(e.yR!==undefined){if(e.D.vu)e.y=suaX(e.y,alt(e.x,e.z)+e.yR,dt*9);else e.ky=suaX(e.ky||0,e.yR,dt*11)}return true}return r}}
// la regla nueva llega a todos
{const i0=iniReg;iniReg=(k,cl)=>{i0(k,cl);if(!cl&&enRed()&&AMI.host)redAvisa('reg',k)}}
// opción en el menú de amigos
{const m0=menuAmi;menuAmi=(x,L)=>{m0(x,L);const s=x.querySelector('#amm');if(s&&!s.querySelector('[value=e]')){const o=document.createElement('option');o.value='e';o.textContent='Modo extremo';s.append(o)}}}
