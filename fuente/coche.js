// ===== Dinámica del coche: utilitario de tracción delantera, 1.290 kg, 1.0 turbo de 110 CV =====
// Cuatro ruedas con agarre propio, suspensión, transferencia de peso, motor, embrague, convertidor, ABS, control de tracción y ESP.
const CO={m:1290,Iz:1950,Ix:430,Iy:1700,a:1.06,b:1.54,t:1.5,h:.54,hs:.44,cg:.24,L:2.6,kf:27500,kr:23500,cf:2300,cr:1950,bf:19000,br:9000,anti:.3,Je:.14};
const RX=[CO.a,CO.a,-CO.b,-CO.b],RS=[1,-1,1,-1],FZ0=[0,1,2,3].map(i=>CO.m*GRAV0()*(i<2?CO.b:CO.a)/CO.L/2);function GRAV0(){return 9.81}
const suave=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
// par máximo con el turbo cargado, en Nm
const TQ=[[600,84],[1000,122],[1500,165],[1900,196],[3800,196],[4800,170],[5600,140],[6300,108],[7000,40]];
function torque(r){for(let i=1;i<TQ.length;i++)if(r<TQ[i][0]){const a=TQ[i-1],b=TQ[i];return lerp(a[1],b[1],clamp((r-a[0])/(b[0]-a[0]),0,1))}return 40}
// relieve del asfalto: ondulación, grano y los parches y tapas que se ven pintados
const BACHES=new Map();function bache(x,z,r,h){const k=gk(x,z);const b=[x,z,r,h];(BACHES.get(k)||BACHES.set(k,[]).get(k)).push(b);if(typeof TL!=='undefined'&&TL)TL.bk.push([k,b])}
const rh=(i,j)=>{const s=Math.sin(i*127.1+j*311.7)*43758.5453;return s-Math.floor(s)};
const rn=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),u=x-i,w=z-j,a=u*u*(3-2*u),b=w*w*(3-2*w);return lerp(lerp(rh(i,j),rh(i+1,j),a),lerp(rh(i,j+1),rh(i+1,j+1),a),b)-.5};
function relieve(x,z){let y=rn(x*.21,z*.21)*.022+rn(x*.8,z*.8)*.0105+rn(x*2.9,z*2.9)*.0036;const cx=Math.floor(x/8),cz=Math.floor(z/8);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const L=BACHES.get((cx+i)+','+(cz+j));if(L)for(const b of L){const d=hyp(x-b[0],z-b[1]);if(d<b[2]+.14)y+=b[3]*(1-suave(b[2]-.05,b[2]+.14,d))}}return y}
function susp0(){return{z:0,vz:0,th:0,vth:0,ph:0,vph:0,kb:[0,0,0,0],hw:[0,0,0,0],r0:null,Fz:[...FZ0],al:[0,0,0,0],hd:[0,0,0],hv:[0,0,0],az:0}}
function stepPlayer(dt){const p=player,I=input;if(!p.S)p.S=susp0();const S=p.S;let sp=Math.abs(p.v);if(p.vy===undefined)p.vy=0;
  // ---- volante: el brazo tiene una velocidad máxima y, al soltarlo, es la rueda la que lo endereza ----
  const adm=g=>Math.min(.61,Math.atan(g*mu*CO.L/Math.max(sp*sp,1))+g*mu*.0035*suave(3,9,sp));let tgt,rate;
  if(I.mouse!==null){const q=Math.abs(I.mouse),b=adm(5.6),t=adm(10.5);tgt=Math.sign(I.mouse)*(Math.pow(q,I.pw||1.5)*b+(t-b)*suave(.72,1,q));rate=1.7}
  else{p.stH=I.st&&Math.sign(I.st)===Math.sign(p.steer||I.st)?Math.min(1.4,(p.stH||0)+dt):0;tgt=I.st*lerp(adm(5),adm(8.4),suave(.4,1.1,p.stH));rate=I.st===0?.3+Math.min(1.3,sp*.2):Math.sign(tgt)!==Math.sign(p.steer)?1.4:.72;
    // casi parado, las ruedas se quedan donde las dejas; y al deshacer el giro, el volante se para un instante en el centro
    if(!JG.on){if(I.st===0)rate=Math.min(rate,Math.max(0,sp-(ES.on?2.4:.5))*.45);else if(p.det>0){p.det-=dt;tgt=0}else if(sp<3&&Math.abs(p.steer)>.02&&Math.sign(I.st)!==Math.sign(p.steer)){tgt=0;if(Math.abs(p.steer)<rate*dt*1.5+.004){p.steer=0;p.det=.3}}}}
  p.steer+=clamp((tgt-p.steer)*Math.min(1,dt*22),-rate*dt,rate*dt);
  // ---- pedales: con tecla el pie entra progresivo; con las manos sigue al gesto ----
  const pie=(x,t,teclas,s,a,b)=>{if(t<=x)return Math.max(t,x-dt*s);return Math.min(t,x+dt*(teclas?(x<.42?a:b):6))};
  p.gas=pie(p.gas||0,I.gas,I.gas>=1&&I.kg!==0,6.5,2.4,.75);p.brake=pie(p.brake||0,I.brk,I.brk>=1&&I.kb!==0,7,3.4,2.2);
  // frenada automática tras un choque, como en los coches actuales
  if((p.hurt||0)>(p.h0||0)+1)p.pcb=1;p.h0=p.hurt||0;if(p.pcb){if(I.gas>.1&&sp<.3)p.pcb=0;else p.brake=Math.max(p.brake,.55)}
  if(p.dead)p.engine=false;const dirR=p.manual?(p.gear<0?-1:1):(p.rev?-1:1);
  if(p.manual)p.cl=clamp(p.cl+clamp((I.clutch?0:1)-p.cl,-dt*7,dt*(p.cl<.35?2.4:p.des>15?(p.gas>.12&&p.rpm<1200?-.35:Math.max(.26,.8-p.gas*1.7)):1.6)),0,1);
  cambio(p,dt,sp);
  // ---- apoyo de cada rueda ----
  const kT=[],px=[],pz=[];let k=0;for(let i=0;i<4;i++){const l=(i<2?1:-1)*1.3,w=RS[i]*.75;px[i]=p.x+p.fx*l-p.fz*w;pz[i]=p.z+p.fz*l+p.fx*w;kT[i]=onWalk(px[i],pz[i])?.14:0;if(kT[i])k|=i<2?1:2}
  const R1=px.map((x,i)=>relieve(x,pz[i])*(kT[i]?.6:1)),R0=S.r0||R1;S.r0=R1;
  p.abs=Math.max(0,(p.abs||0)-dt);p.esp=Math.max(0,(p.esp||0)-dt);p.tcs=Math.max(0,(p.tcs||0)-dt);let scr=0,lock=0;const N=4,h=dt/N;
  if(p.dyn){const D=p.dyn,end=stepDyn(p,dt,1.2+p.brake*7+(p.hand?3:0)+(p.dmg>5?2.5:0));p.v=D.lo;p.vy=D.la;p.yr=D.w;S.th=D.p;S.ph=D.r;S.vth=S.vph=0;p.al=D.alto||0;p.ax=p.ay=0;scr=Math.abs(D.la)>.8?1:0;motor(p,dt,0,I);if(end||D.t>.3&&Math.abs(D.la)<1.6&&Math.abs(D.w)<.9)p.dyn=null}
  else{const cu=pend(p.x,p.z,p.fx,p.fz),cl=pend(p.x,p.z,-p.fz,p.fx,1.5)*.3;p.cuesta=cu;
    // ayuda de salida en cuesta: solo en automático y durante un par de segundos
    if(p.brake>.12&&sp<.06)p.ayu=p.manual?0:2.2;else if(p.ayu>0){p.ayu-=dt;if(sp>.3||p.gas>.05&&p.fd*dirR>CO.m*9.81*Math.abs(cu)*1.05)p.ayu=0}
    if(p.v<-.08&&!p.rev&&cu>.012&&!(p.gear<0)){p.retro=(p.retro||0)-p.v*dt;if(p.retro>.6&&!p.reA){p.reA=1;emit('atras',{d:p.retro})}}else if(p.v>.5||sp<.02&&p.brake>.2){p.retro=0;p.reA=0}
    let aX=0,aY=0;for(let n=0;n<N;n++){let u=p.v,v=p.vy,r=p.yr;sp=Math.abs(u);
    p.bp+=(Math.pow(p.brake,1.3)-p.bp)*Math.min(1,h*20);const td=Math.tan(p.steer+(p.alin||0)+(p.bamb?Math.sin(p.wsp*1)*p.bamb*.006:0)),Fd0=motor(p,h,u,I)*(p.pot||1);
    // semiejes elásticos: el tirón al soltar o pisar de golpe
    const om=p.manual?27:24,ze=p.manual?.36:.75;p.fdv+=((Fd0-p.fd)*om*om-2*ze*om*p.fdv)*h;p.fd+=p.fdv*h;if(!p.engine&&!p.manual)p.fd=p.fdv=0;
    let Fd=p.fd,Fr=.4*u*u,Fy=-CO.m*9.81*cl,Mz=0,Fxl=-CO.m*9.81*cu,kr=0;const D=[],pd=.86*CO.m*9.81*1.28*p.bp;
    for(let i=0;i<4;i++){const q=S.Fz[i];D[i]=mu*q*(1.03-.07*(q/3300-1))*(kT[i]?.93:1)}
    // frenos con ABS
    const fr=[];for(let i=0;i<4;i++){let f=pd*(i<2?.355:.145)*1.165;const lim=D[i]*.96;if(f>lim){if(sp>1.8){p.abs=.12;f=D[i]*(.9+.06*Math.sin(simT*82+n*.5+i))}else f=lim}if(p.hand&&i>1){f=Math.max(f,D[i]*.86);if(sp>1){lock=1;if(p.dead)f*=.6}}if(p.dmg>5&&i===0)f+=700;fr[i]=f;Fr+=f+.0115*S.Fz[i]}
    if(p.ayu>0&&cu*dirR>.012)Fr+=9000;
    // tracción
    const ft=D[0]+D[1];if(Math.abs(Fd)>ft*.9){if(sp<14||p.gas>.2){p.tcs=.18;scr=Math.max(scr,.55*mu)}Fd=Math.sign(Fd)*ft*.9}
    for(let i=0;i<4;i++){const y=RS[i]*CO.t/2,vx=u-r*y,vyw=v+r*RX[i];let d=0;if(i<2&&td)d=Math.atan(CO.L*td/(CO.L-y*td));const c=Math.cos(d),s=Math.sin(d),vl=vx*c+vyw*s,vt=-vx*s+vyw*c,al=-Math.atan(vt/Math.max(Math.abs(vl),1.1));S.al[i]=al;
      const fx=(i<2?Fd/2:0),use=clamp((Math.abs(fx)+fr[i])/Math.max(D[i],1),0,1),lk=p.hand&&i>1&&sp>1,B=i<2?10.2:14.2;let f=D[i]*Math.sin(1.36*Math.atan(B*al))*(lk?.32:Math.sqrt(Math.max(.1,1-use*use*.86)));
      Fy+=f*c+fx*s;Fxl+=fx*c-f*s;Mz+=RX[i]*(f*c+fx*s)-y*(fx*c-f*s);if(sp>3)scr=Math.max(scr,suave(.105,.21,Math.abs(al))*(lk?1.3:1));
      // subir o bajar un bordillo cuesta de verdad
      const dk=clamp(kT[i]-S.kb[i],-(sp*.62+.02)*h,(sp*.62+.02)*h);if(dk){S.kb[i]+=dk;if(dk>0)kr+=S.Fz[i]*.6;else kr-=S.Fz[i]*.35}S.hw[i]=S.kb[i]+lerp(R0[i],R1[i],(n+1)/N)}
    Fr+=Math.max(0,kr);if(kr<0)Fxl-=kr*Math.sign(u)*.6;
    // ESP
    if(sp>5&&!p.hand){const rl=.93*mu*9.81/sp,rf=clamp(u*td/(CO.L+.0021*u*u),-rl,rl),er=r-rf,be=Math.atan(v/sp);if(Math.abs(er)>.11||Math.abs(be)>.11){Mz-=clamp(er*15000,-5200,5200);p.esp=.35;Fr+=600;if(Fd>0)Fd*=.5}}
    let u1=u+(Fxl/CO.m+v*r)*h;const dv=Fr/CO.m*h;u1=Math.abs(u1)<=dv?0:u1-Math.sign(u1)*dv;const ax=(u1-u)/h-v*r;let v1=v+(Fy/CO.m-u*r)*h,r1=r+Mz/CO.Iz*h;
    // a paso de peatón las ruedas ruedan sin deslizar
    const w=suave(1.2,3.4,sp);if(w<1){const rk=u1*td/CO.L,g=(1-w)*Math.min(1,h*60);r1+=(rk-r1)*g;v1+=(rk*CO.b-v1)*g;if(u1===0){r1=v1=0}}
    const ay=w<1?lerp(u1*r1,Fy/CO.m,w):Fy/CO.m;p.v=u1;p.vy=v1;p.yr=r1;aX+=ax/N;aY+=ay/N;
    // ---- suspensión: muelles, amortiguadores y barras ----
    let Fs=0,Mt=CO.m*ax*CO.h*(1-CO.anti),Mr=CO.m*ay*CO.hs;for(let i=0;i<4;i++){const f=i<2,y=RS[i]*CO.t/2,hh=S.hw[i],hv=(hh-(S.hp?S.hp[i]:hh))/h,ze=S.z+RX[i]*S.th+y*S.ph,zv=S.vz+RX[i]*S.vth+y*S.vph,cd=hv-zv;let q=(f?CO.kf:CO.kr)*(hh-ze)+(f?CO.cf:CO.cr)*clamp(cd,-1.6,1.6)*(cd>0?.75:1.25)-RS[i]*(f?CO.bf:CO.br)/CO.t*S.ph;const cp=hh-ze;if(cp>.075)q+=(cp-.075)*160000;Fs+=q;Mt+=RX[i]*q;Mr+=y*q;
      S.Fz[i]=clamp(FZ0[i]+q-(f?1:-1)*CO.m*ax*CO.h*CO.anti/CO.L/2-RS[i]*CO.m*ay*(CO.h-CO.hs)/CO.t/2,0,14000)}
    S.hp=[...S.hw];S.az=Fs/1130;S.vz+=S.az*h;S.vth+=Mt/CO.Iy*h;S.vph+=Mr/CO.Ix*h;S.z+=S.vz*h;S.th+=S.vth*h;S.ph+=S.vph*h;
    // ---- movimiento ----
    p.h+=p.yr*h;p.fx=Math.sin(p.h);p.fz=-Math.cos(p.h);const vc=p.vy-CO.cg*p.yr;p.x+=(p.fx*p.v-p.fz*vc)*h;p.z+=(p.fz*p.v+p.fx*vc)*h}
    p.ax=aX;p.ay=aY}
  if(p.bamb&&sp>1)S.vth+=Math.sin(p.wsp)*p.bamb*.011;p.slide=scr>.75;p.scr=scr;p.pitch=S.th;p.roll=S.ph;sp=Math.abs(p.v);
  // la cabeza del conductor va con retraso respecto al coche
  const ac=[-p.ay,-S.az,p.ax],wn=[13,20,14];for(let j=0;j<3;j++){S.hv[j]+=(ac[j]*(j===1?.55:1)-wn[j]*wn[j]*S.hd[j]-2*.55*wn[j]*S.hv[j])*dt;S.hd[j]=clamp(S.hd[j]+S.hv[j]*dt,-.07,.07)}
  if(p.dead||!p.engine&&p.dmg>4.5)p.hz=true;p.odo+=sp*dt;p.wsp+=p.v*dt/WR;p.wspR=(p.wspR||0)+(p.hand&&sp>1?0:p.v*dt/WR);p.wspF=(p.wspF||0)+(p.v+(p.tcs>.1?dirR*3*p.gas:0))*dt/WR;
  if(sp>4&&(p.slide||lock||p.abs>.1&&p.brake>.97&&mu>.8))emit('skid',{b:p});
  if(k&&!p.kerb&&!p.dyn&&!(p.dmg>3))emit('kerb',{front:!!(k&1)});p.kerb=k;p.lift=0;
  collide(dt);
  // autoanulación del intermitente
  if(p.blink){if(p.blink*p.steer>.12)p.blinkArm=1;else if(p.blinkArm&&Math.abs(p.steer)<.03){p.blink=0;p.blinkArm=0}}
}
// cambio automático: sube pronto si vas suave, estira si pisas y reduce si hace falta
function cambio(p,dt,sp){p.shT=Math.max(0,(p.shT||0)-dt);p.sh=Math.max(0,(p.sh||0)-dt);if(p.manual||p.rev||!p.engine)return;const at=g=>sp/WR*GEAR[g]*FINAL*60/TAU,g=p.gear,up=1950+Math.pow(p.gas,1.7)*3900,dn=1080+(p.gas>.35?(p.gas-.35)*2100:0)+p.brake*250;
  let n=g;if(g<5&&at(g)>up&&at(g+1)>1150&&p.brake<.1)n=g+1;else if(g>1&&at(g)<dn&&at(g-1)<5400)n=g-1;if(n!==g&&(!p.shT||sp<2.5||n<g&&p.gas>.8&&p.shT<.5)){p.r0=GEAR[g];p.gear=n;p.sh=.24;p.shT=.9}}
// motor, embrague o convertidor: devuelve la fuerza en las ruedas delanteras
function motor(p,h,u,I){const w0=p.rpm*TAU/60;if(!p.engine){p.rpm=Math.max(0,p.rpm-p.rpm*h*5-h*60);p.bo=0;if(p.manual&&p.gear&&p.cl>.8)return-Math.sign(u)*Math.min(900,Math.abs(u)*900);return 0}
  let gas=1-Math.pow(1-p.gas,1.75);const r=p.rpm;if(r>6350||p.esp>.3||p.tcs>.15)gas*=r>6350?0:.45;if(p.sh>0)gas*=.45;
  p.bo+=(clamp((r-1100)/900,0,1)*gas-p.bo)*Math.min(1,h/(p.bo<gas?.34:.12));
  const Tm=torque(r)*(.64+.36*(gas>.02?clamp(p.bo/gas,0,1):0)),Tf=13+r*.0032+(1-gas)*(8+r*.004),id=p.manual?830:790;let Te=gas*(Tm+Tf)-Tf;if(r<id+160)Te+=clamp((id-r)*.35+Tf*(1-gas),0,p.manual?Tf+24:75);
  let Td=0,N=0,we=w0;
  if(p.manual){const g=p.gear;N=g?(g<0?3.4:GEAR[g])*FINAL:0;const wg=Math.abs(u)/WR*N*(g<0?(u<=0?1:-1):(u>=0?1:-1)),cap=N?Math.min(330*suave(.3,1,p.cl)**1.3,Math.max(60,(p.S?p.S.Fz[0]+p.S.Fz[1]:7000)*mu*WR/N*1.05)):0;p.des=N?Math.abs(we-wg):0;
    if(cap>0){Td=clamp(Te+(we-wg)*CO.Je/h*.45,-cap,cap)}we+=(Te-Td)/CO.Je*h;
    if(N&&p.cl>.5&&we*60/TAU<430){p.engine=false;p.rpm=0;p.S&&(p.S.vth+=.05);emit('stall');return 0}
    p.rpm=Math.max(0,we*60/TAU);return Td*N*.92/WR*(g<0?-1:1)}
  const R=p.rev?3.4:p.sh>0?lerp(GEAR[p.gear],p.r0,p.sh/.24):GEAR[p.gear];N=R*FINAL;const wt=Math.max(0,p.rev?-u:u)/WR*N,sr=wt/Math.max(we,20),K=.0025*(p.gas<.03?(p.brake>.05&&Math.abs(u)<.3?.25:.5):1);
  const Tp=sr<1?K*we*we*Math.min(1,(1-sr)*5):-K*wt*wt*Math.min(1,(sr-1)*5),TR=sr<1?1+.95*Math.max(0,1-sr/.86):1;
  p.lu+=clamp((p.gear>1&&!p.rev&&sr>.84&&wt*60/TAU>1080&&!(p.sh>0)?1:0)-p.lu,-h*9,h*2.4);const cap=235*p.lu,Tl=cap?clamp(Te-Tp+(we-wt)*CO.Je/h*.4,-cap,cap):0;
  we+=(Te-Tp-Tl)/CO.Je*h;p.rpm=Math.max(500,we*60/TAU);return(Tp*TR+Tl)*N*.9/WR*(p.rev?-1:1)}
