// ===== Señales: catálogo del Real Decreto 465/2025 (BOE de 17 de junio de 2025) =====
// Dibujos recortados del propio BOE. Cada explicación está escrita con el texto oficial delante.
const ATL_='P1 P1a P1b P1c P1d P1e P2 P3 P4 P5 P6 P7 P8 P9a P11a P12 P13a P13b P14a P14b P15 P15a P15b P16a P16b P17 P17a P17b P18 P19 P20a P20b P20c P21a P21b P22a P22b P23 P24 P24a P25 P26 P27 P28 P29 P30 P31 P32 P33 P34 P35 P50 R1 R2 R3 R4 R5 R6 R100 R101 R102 R103 R104 R105 R106 R107 R108 R109 R110 R111 R112 R113 R114 R115 R116 R117 R118 R119 R120 R200 R201 R202 R203 R204 R205 R300 R301 R302 R303 R304 R305 R306 R307 R307a R307b R307c R308 R308c R308d R308e R308f R308g R308h R309 R400a R400b R400c R400d R400e R401a R401b R401c R402 R403a R403b R403c R404 R405 R406 R407a R407b R408 R409 R410 R411 R412 R412b R413 R414 R415 R416 R417 R418 R419 R420 R421 R422 R500 R501 R502 R503 R504 R505 R506 S1 S1a S1b S1c S2 S2a S2b S2c S3 S4 S5 S7 S8 S9 S10 S11 S11a S11b S12a S12b S13 S14a S14b S14c S14d S14e S14f S15a S15b S15c S15d S15e S16 S17'.split(' ');
const GS=[['peligro','Peligro','Triángulo con borde rojo: avisa de lo que viene. Levanta el pie.'],['prohibicion','Prohibición','Círculo con borde rojo: dice lo que no puedes hacer.'],['obligacion','Obligación','Círculo azul: dice lo que tienes que hacer.'],['prioridad','Prioridad','Dicen quién pasa primero.'],['indicacion','Indicación','Rectángulos azules o blancos: te informan.'],['semaforos','Semáforos','Mandan más que las señales de los postes.'],['suelo','Marcas del suelo','Lo que está pintado también obliga.'],['agentes','Agentes','Mandan más que cualquier otra señal.']];
// código | nombre | qué significa para ti | * = de las que más verás
const SEN={};{const mete=(g,t)=>t.trim().split('\n').forEach(l=>{const[c,n,x,b]=l.split('|');SEN[c]={c,g,n,x,b:!!b}});
mete('peligro',`P1|Cruce con prioridad|Viene un cruce y los de la otra calle te tienen que ceder el paso, pero estate atento por si no lo hacen.|*
P1a|Cruce con prioridad, calle a la derecha|Se une una calle por la derecha y quien viene por ella te cede el paso.
P1b|Cruce con prioridad, calle a la izquierda|Se une una calle por la izquierda y quien viene por ella te cede el paso.
P1c|Incorporación por la derecha|Van a entrar coches por la derecha y deben cederte el paso.|*
P1d|Incorporación por la izquierda|Van a entrar coches por la izquierda y deben cederte el paso.
P1e|Tramo con accesos directos|Hay varias salidas de fincas o locales seguidas y los que salen te ceden el paso.
P2|Cruce con prioridad de la derecha|Viene un cruce sin señales de paso: pasa antes quien llega por tu derecha.|*
P3|Semáforos|Cerca hay un cruce o un tramo con semáforos: prepárate por si está en rojo.|*
P4|Glorieta|Viene una glorieta y se gira en el sentido de las flechas.|*
P5|Puente móvil|Viene un puente que puede levantarse o girar y cortar el paso.
P6|Cruce de tranvía|Vas a cruzar las vías del tranvía y él pasa primero.
P7|Paso a nivel con barreras|Viene un cruce con las vías del tren que tiene barreras.|*
P8|Paso a nivel sin barreras|Viene un cruce con las vías del tren sin barreras: mira y escucha antes de cruzar.|*
P11a|Paso a nivel sin barreras con varias vías|El paso a nivel está aquí mismo y hay más de una vía: puede venir otro tren detrás del primero.
P12|Aeropuerto|Los aviones pasan bajos y pueden asustarte con un ruido fuerte.
P13a|Curva peligrosa a la derecha|Viene una curva difícil hacia la derecha: frena antes de entrar.|*
P13b|Curva peligrosa a la izquierda|Viene una curva difícil hacia la izquierda: frena antes de entrar.|*
P14a|Curvas peligrosas, la primera a la derecha|Vienen varias curvas seguidas y la primera va a la derecha.|*
P14b|Curvas peligrosas, la primera a la izquierda|Vienen varias curvas seguidas y la primera va a la izquierda.
P15|Perfil irregular|El suelo está mal o hay un resalte o un badén: ve más despacio.|*
P15a|Resalte|Viene un bulto en el suelo para que reduzcas.|*
P15b|Badén|Viene un hundimiento en el suelo: pásalo despacio.
P16a|Bajada con fuerte pendiente|Bajada fuerte: usa una marcha corta y no vivas del freno. El número es la inclinación.
P16b|Subida con fuerte pendiente|Subida fuerte: coge una marcha corta a tiempo. El número es la inclinación.
P17|Estrechamiento de calzada|La calzada se hace más estrecha por los dos lados.|*
P17a|Estrechamiento por la derecha|La calzada se hace más estrecha por el lado derecho.
P17b|Estrechamiento por la izquierda|La calzada se hace más estrecha por el lado izquierdo.
P18|Obras|Hay obras cerca: reduce y fíjate en las señales amarillas.|*
P19|Pavimento deslizante|El suelo puede resbalar: nada de frenazos ni volantazos.|*
P20a|Paso para peatones|Viene uno o varios pasos de cebra: levanta el pie y mira las aceras.|*
P20b|Peatones|Zona con mucha gente andando: pueden cruzar.
P20c|Paso para peatones y ciclistas|Viene un paso por el que cruzan personas a pie y en bici.
P21a|Niños|Hay un colegio o un parque cerca: un niño puede salir sin mirar.|*
P21b|Personas con dificultades motrices|Por aquí pasan personas que se mueven, ven u oyen con dificultad: dales tiempo.
P22a|Paso para ciclistas|Viene uno o varios pasos por donde cruzan bicis.
P22b|Ciclistas|En este tramo suele haber bicis: deja espacio al pasarlas.|*
P23|Animales domésticos o ganado|Vacas, ovejas u otros animales de granja pueden cruzar la vía.
P24|Animales en libertad|Pueden cruzar animales salvajes, sobre todo al amanecer y al anochecer.
P24a|Animales en libertad: jabalíes|Pueden cruzar animales salvajes y muchos son jabalíes.
P25|Circulación en los dos sentidos|Empieza un tramo con coches de frente: quédate a tu derecha.|*
P26|Desprendimiento|Pueden caer piedras y haber alguna en la calzada.
P27|Muelle|La vía termina en el agua: un muelle o una corriente.
P28|Proyección de gravilla|Las ruedas pueden lanzar piedrecitas: más despacio y más lejos del de delante.
P29|Viento transversal|Sopla viento fuerte de lado: sujeta bien el volante.
P30|Escalón lateral|Hay un desnivel en el borde de la vía: no te salgas.
P31|Congestión|Aquí suele haber atasco: puedes encontrarte coches parados.|*
P32|Obstrucción en la calzada|Hay vehículos que tapan la vía por una avería o un accidente.
P33|Visibilidad reducida|Aquí suele haber niebla, lluvia, nieve o humo que no dejan ver.
P34|Hielo o nieve|En invierno aquí suele haber hielo o nieve: muy suave con todo.|*
P35|Trenzado|Unos entran y otros salen en poco espacio y los caminos se cruzan: ojo con los cambios de carril.
P50|Otros peligros|Hay un peligro que no tiene señal propia.|*`);
mete('prioridad',`R1|Ceda el paso|Deja pasar a los de la otra vía: reduce y, si viene alguien, para.|*
R2|STOP|Para siempre del todo, aunque no venga nadie, y cede el paso.|*
R3|Calzada con prioridad|En los cruces de esta calle pasas tú primero.|*
R4|Fin de prioridad|Tu calle deja de tener prioridad: prepárate para ceder.|*
R5|Prioridad del sentido contrario|Paso estrecho: si viene alguien de frente, pasa él primero.|*
R6|Prioridad respecto al sentido contrario|Paso estrecho: tú pasas antes que los que vienen de frente.|*`);
mete('prohibicion',`R100|Circulación prohibida|No puede pasar ningún vehículo, ni en un sentido ni en el otro.|*
R101|Entrada prohibida|No puedes entrar por aquí con ningún vehículo.|*
R102|Prohibida a vehículos de motor|No puede entrar nada que lleve motor.
R103|Prohibida a vehículos de motor, excepto motos|No entran los vehículos de motor, pero las motos de dos ruedas sí.
R104|Prohibida a motocicletas|No pueden entrar motos.
R105|Prohibida a ciclomotores|No pueden entrar ciclomotores.
R106|Prohibida a vehículos de mercancías|No entran camiones ni furgonetas de carga, pesen lo que pesen.|*
R107|Prohibida a mercancías de más masa|No entran camiones ni furgonetas cuya masa máxima autorizada pase del número, ni vacíos.
R108|Prohibida a mercancías peligrosas|No entran vehículos que llevan mercancías peligrosas.
R109|Prohibida a explosivos o inflamables|No entran vehículos con carga que explota o arde con facilidad.
R110|Prohibida a contaminantes del agua|No entran vehículos con más de 1.000 litros de productos que ensucian el agua.
R111|Prohibida a vehículos agrícolas|No entran tractores ni otras máquinas del campo.
R112|Prohibida a vehículos con remolque|No entran vehículos con remolque, salvo los remolques de un solo eje.
R113|Prohibida a tracción animal|No entran carros tirados por animales.
R114|Prohibida a ciclos|No pueden entrar bicis.
R115|Prohibida a carros de mano|No pueden entrar carros empujados a mano.
R116|Prohibida a peatones|No se puede entrar andando.
R117|Prohibida a animales de montura|No se puede entrar a caballo.
R118|Prohibida a patinetes eléctricos|No pueden entrar vehículos de movilidad personal, como los patinetes.
R119|Prohibida a bicis y patinetes|No pueden entrar ni bicis ni vehículos de movilidad personal.
R120|Prohibida según distintivo ambiental|No entran los vehículos que no cumplan lo que pida el cartel sobre la etiqueta ambiental.|*
R200|Prohibido pasar sin detenerse|Tienes que parar en el puesto que se indica: peaje, aduana o policía.
R201|Limitación de masa|No pasan vehículos que pesen, con su carga, más de lo que pone.
R202|Limitación de masa por eje|No pasan vehículos que apoyen en un eje más peso del que pone.
R203|Limitación de longitud|No pasan vehículos más largos de lo que pone, contando la carga.
R204|Limitación de anchura|No pasan vehículos más anchos de lo que pone, contando la carga.
R205|Limitación de altura|No pasan vehículos más altos de lo que pone, contando la carga.|*
R300|Separación mínima|Deja con el de delante al menos los metros que pone, salvo si vas a adelantar.
R301|Velocidad máxima|No pases de ese número de kilómetros por hora.|*
R302|Giro a la derecha prohibido|No puedes girar a la derecha.|*
R303|Giro a la izquierda prohibido|No puedes girar a la izquierda ni dar la vuelta.|*
R304|Cambio de sentido prohibido|No puedes dar la vuelta para volver por donde venías.|*
R305|Adelantamiento prohibido|No adelantes a vehículos de motor si tienes que invadir el sentido contrario.|*
R306|Adelantamiento prohibido para camiones|Los camiones de más de 3.500 kilos no pueden adelantar.
R307|Parada y estacionamiento prohibidos|En este lado no puedes ni parar un momento ni aparcar, hasta el próximo cruce.|*
R307a|Parada y estacionamiento prohibidos a los dos lados|La prohibición de parar y aparcar vale hacia los dos lados de la señal.
R307b|Parada y estacionamiento prohibidos hacia la derecha|La prohibición de parar y aparcar va de la señal hacia donde mira la flecha, a la derecha.
R307c|Parada y estacionamiento prohibidos hacia la izquierda|La prohibición de parar y aparcar va de la señal hacia donde mira la flecha, a la izquierda.
R308|Estacionamiento prohibido|No puedes aparcar en este lado hasta el próximo cruce, pero sí parar un momento.|*
R308c|Estacionamiento prohibido la primera quincena|No aparques aquí desde las 9 del día 1 hasta las 9 del día 16.
R308d|Estacionamiento prohibido la segunda quincena|No aparques aquí desde las 9 del día 16 hasta las 9 del día 1.
R308e|Vado|No aparques delante: por aquí entran y salen vehículos.|*
R308f|Estacionamiento prohibido a los dos lados|La prohibición de aparcar vale hacia los dos lados de la señal. Parar sí puedes.
R308g|Estacionamiento prohibido hacia la derecha|La prohibición de aparcar va de la señal hacia donde mira la flecha, a la derecha.
R308h|Estacionamiento prohibido hacia la izquierda|La prohibición de aparcar va de la señal hacia donde mira la flecha, a la izquierda.
R309|Estacionamiento limitado|Puedes aparcar solo un tiempo y tienes que marcar la hora a la que llegas.|*
R500|Fin de prohibiciones|Se acaban las prohibiciones de antes para los vehículos en marcha.|*
R501|Fin de la limitación de velocidad|El límite de velocidad de antes ya no cuenta.|*
R502|Fin de la prohibición de adelantar|La prohibición de adelantar de antes ya no cuenta.|*
R503|Fin de la prohibición de adelantar para camiones|Los camiones ya no tienen prohibido adelantar.
R504|Fin del estacionamiento limitado|Aquí acaba la zona de aparcar por tiempo.`);
mete('obligacion',`R400a|Sentido obligatorio: derecha|Solo puedes seguir hacia la derecha.|*
R400b|Sentido obligatorio: izquierda|Solo puedes seguir hacia la izquierda.
R400c|Sentido obligatorio: recto|Solo puedes seguir recto.|*
R400d|Sentido obligatorio: girar a la derecha|Tienes que girar a la derecha.
R400e|Sentido obligatorio: girar a la izquierda|Tienes que girar a la izquierda.
R401a|Paso obligatorio por la derecha|Pasa por la derecha de la isleta o del obstáculo.|*
R401b|Paso obligatorio por la izquierda|Pasa por la izquierda de la isleta o del obstáculo.|*
R401c|Paso obligatorio por un lado u otro|Puedes pasar la isleta por el lado que quieras, pero por uno de los dos.
R402|Sentido obligatorio en glorieta|Gira en la glorieta en el sentido de las flechas.|*
R403a|Solo recto o a la derecha|Solo puedes ir recto o a la derecha.|*
R403b|Solo recto o a la izquierda|Solo puedes ir recto o a la izquierda.|*
R403c|Solo a la derecha o a la izquierda|Tienes que girar, a un lado o al otro: recto no se puede.
R404|Calzada obligatoria para automóviles|Los coches tienen que ir por esta calzada. Las motos de dos ruedas no están obligadas.
R405|Calzada obligatoria para motos|Las motos de dos ruedas tienen que ir por esta calzada.
R406|Calzada obligatoria para camiones y furgonetas|Los camiones y las furgonetas de carga tienen que ir por esta calzada.
R407a|Vía solo para bicis|Las bicis tienen que ir por aquí y nadie más puede usarla.|*
R407b|Vía solo para ciclomotores|Los ciclomotores tienen que ir por aquí y nadie más puede usarla.
R408|Camino para carros con animales|Los carros tirados por animales tienen que ir por este camino.
R409|Camino solo para jinetes|Quien va a caballo tiene que ir por aquí y nadie más puede usarlo.
R410|Camino solo para peatones|Quien va andando tiene que ir por aquí y nadie más puede usarlo.|*
R411|Velocidad mínima|No vayas más despacio de ese número de kilómetros por hora.|*
R412|Cadenas para la nieve|Para seguir necesitas cadenas u otro sistema autorizado para nieve, o neumáticos especiales.|*
R412b|Neumáticos de invierno|Para seguir necesitas neumáticos especiales de invierno.
R413|Luz de cruce|Lleva encendida al menos la luz de cruce, aunque veas bien.|*
R414|Calzada para mercancías peligrosas|Los vehículos con mercancías peligrosas tienen que ir por esta calzada.
R415|Calzada para contaminantes del agua|Quien lleve más de 1.000 litros de productos que ensucian el agua tiene que ir por aquí.
R416|Calzada para explosivos o inflamables|Los vehículos con carga que explota o arde con facilidad tienen que ir por aquí.
R417|Cinturón obligatorio|Te recuerda que hay que llevar el cinturón puesto.|*
R418|Telepeaje obligatorio|Solo pueden ir por este carril los que llevan telepeaje y les funciona.
R419|Camino para tractores|Los tractores tienen que ir por este camino.
R420|Vía solo para patinetes eléctricos|Los vehículos de movilidad personal tienen que ir por aquí y nadie más puede usarla.
R421|Vía solo para bicis y patinetes|Las bicis y los vehículos de movilidad personal tienen que ir por aquí y nadie más puede usarla.
R422|Bájate y sigue a pie|Los ciclistas tienen que bajarse y seguir andando.
R505|Fin de la vía para bicis|Aquí acaba la vía solo para bicis.
R506|Fin de velocidad mínima|La velocidad mínima de antes ya no cuenta.`);
mete('indicacion',`S1|Autopista|Empieza una autopista y valen sus normas.|*
S1a|Autovía|Empieza una autovía y valen sus normas.|*
S1b|Carretera multicarril|Empieza una carretera con varios carriles por sentido y valen sus normas.
S1c|Carretera 2+1|Empieza una carretera de tres carriles: el del centro sirve para adelantar, un rato a un sentido y otro rato al otro.
S2|Fin de autopista|Se acaba la autopista.
S2a|Fin de autovía|Se acaba la autovía: cambian la velocidad y las normas.|*
S2b|Fin de carretera multicarril|Se acaba la carretera multicarril.
S2c|Fin de carretera 2+1|Se acaba la carretera 2+1.
S3|Vía para automóviles|Empieza una vía reservada a los automóviles.|*
S4|Fin de la vía para automóviles|Se acaba la vía reservada a los automóviles.
S5|Túnel|Empieza un túnel: pon la luz de cruce.|*
S7|Velocidad máxima aconsejada|Te aconsejan no pasar de esa velocidad aunque todo esté bien.|*
S8|Fin de la velocidad aconsejada|Ya no cuenta la velocidad que te aconsejaban.
S9|Intervalo de velocidad aconsejado|Te aconsejan ir entre esas dos velocidades.
S10|Fin del intervalo aconsejado|Ya no cuenta el intervalo de velocidad aconsejado.
S11|Calle de un carril y sentido único|La calle tiene un carril y todos van hacia donde mira la flecha.|*
S11a|Calle de dos carriles y sentido único|La calle tiene dos carriles y todos van en el mismo sentido.|*
S11b|Calle de tres carriles y sentido único|La calle tiene tres carriles y todos van en el mismo sentido.
S12a|Sentido único hacia la derecha|En la calle que cruza solo se circula hacia la derecha.|*
S12b|Sentido único hacia la izquierda|En la calle que cruza solo se circula hacia la izquierda.
S13|Situación de un paso de peatones|El paso de cebra está justo aquí: cede a quien cruza.|*
S14a|Paso elevado para peatones|Aquí hay un puente para cruzar andando.
S14b|Paso subterráneo para peatones|Aquí hay un paso por debajo para cruzar andando.
S14c|Paso elevado con rampa|Puente para peatones que tiene rampa.
S14d|Paso subterráneo con rampa|Paso por debajo para peatones que tiene rampa.
S14e|Paso elevado con raíl para bicis|Puente para peatones con raíl o rampa para llevar la bici.
S14f|Paso subterráneo con raíl para bicis|Paso por debajo con raíl o rampa para llevar la bici.
S15a|Calle sin salida|Esta calle no tiene salida.|*
S15b|Calle lateral sin salida|La calle de la barra roja, a un lado, no tiene salida.
S15c|Desvío sin salida|El desvío de la barra roja no tiene salida.
S15d|Después del cruce, sin salida|Pasado el cruce, la calle de la barra roja no tiene salida.
S15e|Sin salida, excepto a pie o en bici|En coche no hay salida, pero andando o en bici sí.
S16|Zona de frenado de emergencia|Salida con suelo preparado para detener un vehículo que se queda sin frenos.
S17|Estacionamiento|Aquí se puede aparcar. Si lleva un dibujo o unas horas, solo para ese vehículo o ese tiempo.|*`);
mete('semaforos',`SE1|Rojo fijo|No pases. Para antes de la línea.|*
SE2|Rojo intermitente|No pases por ahora. Se usa en pasos a nivel, puentes móviles y salidas de bomberos.|*
SE3|Amarillo fijo|Para, salvo que ya estés tan cerca que no puedas parar sin peligro.|*
SE4|Amarillo intermitente|Puedes pasar con mucho cuidado y cediendo el paso a quien lo tenga.|*
SE5|Verde fijo|Puedes pasar, pero no entres si te vas a quedar parado en medio del cruce.|*
SE6|Flecha verde|Puedes ir solo hacia donde dice la flecha, aunque haya otra luz roja encendida.|*
SE7|Flecha negra sobre la luz|Esa luz solo manda en la dirección de la flecha.
SE8|Aspa roja sobre el carril|Ese carril está cerrado: no entres.|*
SE9|Flecha verde hacia abajo|Ese carril está abierto: puedes usarlo.
SE10|Flecha blanca o amarilla inclinada|Tu carril se va a cerrar: cámbiate al lado que dice la flecha.`);
mete('suelo',`MA1|Línea continua|No la cruces ni circules encima de ella.|*
MA2|Línea discontinua|Separa carriles y puedes cruzarla si hay sitio y avisas.|*
MA3|Continua y discontinua juntas|Mira solo la que tienes a tu lado: si es la discontinua, puedes cruzar.|*
MA4|Línea de detención|Línea gruesa de lado a lado: aquí se para por un STOP, un semáforo o un agente.|*
MA5|Línea de ceda el paso|Línea a trozos de lado a lado: no la pases si tienes que ceder.|*
MA6|Paso de peatones|Las personas que cruzan pasan antes que tú.|*
MA7|Paso para ciclistas|Dos líneas a trozos de lado a lado: por aquí cruzan las bicis y pasan primero.
MA8|Cebreado|Zona pintada con rayas inclinadas dentro de una línea continua: no se entra.|*
MA9|Flechas de carril|Si tu carril tiene flecha, sigue hacia donde dice o cámbiate antes donde se pueda.|*
MA10|Amarilla discontinua en el bordillo|No puedes aparcar en ese lado. Parar un momento sí.|*
MA11|Amarilla continua en el bordillo|No puedes parar ni aparcar en ese lado.|*
MA12|Zigzag amarillo|Aquí no se puede aparcar. Suele estar en paradas o colegios.
MA13|Cuadrícula amarilla|No entres si te puedes quedar parado encima.|*
MA14|Cuadros rojos y blancos|Marca el comienzo de una zona de frenado de emergencia: no pares ahí.
MA15|Azul en el suelo|Aquí el tiempo para aparcar está limitado a algunas horas.|*`);
mete('agentes',`AG1|Brazo levantado en vertical|Paran todos los que se acercan al agente. Si ya no puedes parar sin peligro, sigue.|*
AG2|Brazo o brazos estirados en horizontal|Paran los que vienen de cara a donde cortan los brazos, aunque el agente los baje después.|*
AG3|Luz roja o amarilla que se mueve|Para la persona a la que apunta el agente con la luz.|*
AG4|Brazo arriba y abajo|Reduce la velocidad.|*
AG5|Silbato: toques cortos y seguidos|Para.
AG6|Silbato: un toque largo|Sigue.
AG7|¿Agente o semáforo?|Si no dicen lo mismo, haz caso al agente.|*`)}
const CODS=Object.keys(SEN),enG=g=>CODS.filter(c=>SEN[c].g===g);
// ----- dibujo de cada señal -----
let atl_=null;const atlas=()=>atl_||(atl_=new Promise((ok,no)=>{const i=new Image();i.onload=()=>{ES.atl=i;ok(i)};i.onerror=()=>{atl_=null;no()};i.src=new URL("senales.webp",document.baseURI).href}));
// dibuja la señal c centrada en (x,y) con lado s
function dibS(g,c,x,y,s){const k=ATL_.indexOf(c);if(k>=0){if(ES.atl)g.drawImage(ES.atl,k%14*132,Math.floor(k/14)*132,132,132,x-s/2,y-s/2,s,s);return}g.save();g.translate(x-s/2,y-s/2);g.scale(s/100,s/100);(c[0]==='M'?dMa:c[0]==='A'?dAg:dSm)(g,+c.slice(2));g.restore()}
const rr=(g,x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()},ci=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()},tz=(g,P,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='butt';g.lineJoin='round';g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()};
const fle=(g,x,y,a,l,c,w)=>{g.save();g.translate(x,y);g.rotate(a);tz(g,[[0,l/2],[0,-l/2+w]],c,w);g.fillStyle=c;g.beginPath();g.moveTo(0,-l/2-w*.5);g.lineTo(w*1.5,-l/2+w*1.6);g.lineTo(-w*1.5,-l/2+w*1.6);g.fill();g.restore()};
const RO='#e5141b',AM='#ffb000',VE='#12b25a',NE='#15191d';
function dSm(g,n){if(n>=8){rr(g,14,14,72,72,6,NE);if(n===8){tz(g,[[28,28],[72,72]],RO,11);tz(g,[[72,28],[28,72]],RO,11)}else if(n===9)fle(g,50,50,Math.PI,48,VE,11);else fle(g,50,50,Math.PI*.75,50,'#fff',10);return}
 rr(g,32,4,36,92,9,NE);const on={1:0,2:0,3:1,4:1,5:2,6:2,7:0}[n],C=[RO,AM,VE];for(let i=0;i<3;i++)ci(g,50,20+i*30,12,i===on?C[i]:'#3b4248');if(n===2||n===4){for(const r of[17,22])for(const k of[-.5,Math.PI-.5]){g.strokeStyle=C[on];g.lineWidth=2.5;g.beginPath();g.arc(50,20+on*30,r+3,k,k+1);g.stroke()}}if(n===6){ci(g,50,20,12,RO);ci(g,50,80,12,'#0b0d0f');fle(g,50,80,Math.PI/2,17,VE,4)}if(n===7)fle(g,50,20,-Math.PI/2,16,'#000',4)}
function dMa(g,n){const B='#f3f3ee',Y='#f2b705';rr(g,2,2,96,96,7,'#4b5054');g.save();g.beginPath();g.roundRect(2,2,96,96,7);g.clip();const ac=()=>{g.fillStyle='#a9a59b';g.fillRect(68,0,32,100);g.fillStyle='#d9d5ca';g.fillRect(66,0,5,100)},di=(x,w=4,c=B,l=18,h=14)=>{for(let y=4;y<100;y+=l+h)tz(g,[[x,y],[x,y+l]],c,w)},hz=(y,w,l,h)=>{for(let x=4;x<100;x+=l+h)tz(g,[[x,y],[x+l,y]],B,w)};
 if(n===1)tz(g,[[50,0],[50,100]],B,5);if(n===2)di(50,5);if(n===3){tz(g,[[44,0],[44,100]],B,4.5);di(56,4.5)}if(n===4){tz(g,[[0,30],[100,30]],B,13);tz(g,[[50,37],[50,100]],B,4)}if(n===5){hz(30,10,15,9);di(50,4)}if(n===6)for(let x=6;x<100;x+=18){g.fillStyle=B;g.fillRect(x,28,10,44)}if(n===7){hz(32,7,9,9);hz(68,7,9,9)}
 if(n===8){g.save();g.beginPath();g.moveTo(50,8);g.lineTo(84,96);g.lineTo(16,96);g.closePath();g.clip();for(let y=-40;y<160;y+=20)tz(g,[[0,y],[100,y+48]],B,8);g.restore();tz(g,[[50,8],[84,96],[16,96],[50,8],[84,96]],B,4)}
 if(n===9){di(50,4);fle(g,26,50,0,62,B,6);tz(g,[[73,82],[73,46],[82,40]],B,6);fle(g,84,38,Math.PI/3,16,B,5)}if(n===10){ac();di(62,6,Y,20,12)}if(n===11){ac();tz(g,[[62,0],[62,100]],Y,6)}if(n===12){ac();const P=[];for(let i=0;i<9;i++)P.push([i%2?60:46,-6+i*14]);tz(g,P,Y,4.5)}
 if(n===13){g.save();g.beginPath();g.rect(14,14,72,72);g.clip();for(let i=-100;i<200;i+=17){tz(g,[[i,0],[i+100,100]],Y,3.4);tz(g,[[i,100],[i+100,0]],Y,3.4)}g.restore();g.strokeStyle=Y;g.lineWidth=4;g.strokeRect(14,14,72,72)}if(n===14)for(let i=0;i<6;i++)for(let j=0;j<5;j++){g.fillStyle=(i+j)%2?'#d6222a':B;g.fillRect(14+i*12,20+j*12,12,12)}
 if(n===15){ac();tz(g,[[36,2],[62,2]],'#2f7de0',4);tz(g,[[36,0],[36,100]],'#2f7de0',5);tz(g,[[36,52],[66,52]],'#2f7de0',5)}g.restore()}
function dAg(g,n){const C='#1f3f7a',P='#e0ac86',R='#d8ee2b';if(n===5||n===6){rr(g,4,4,92,92,8,'#dfe7ea');rr(g,16,42,42,12,3,'#8c979e');ci(g,60,52,16,'#a9b3b9');ci(g,60,52,6,'#5d686f');for(let i=0;i<(n===5?4:1);i++)n===5?tz(g,[[20+i*16,22],[28+i*16,22]],RO,7):tz(g,[[20,22],[82,22]],VE,7);return}
 rr(g,4,4,92,92,8,'#dfe7ea');if(n===7)g.translate(-16,0);rr(g,40,62,8,32,3,'#26303a');rr(g,52,62,8,32,3,'#26303a');rr(g,36,32,28,33,6,R);g.fillStyle='#c6ccd0';g.fillRect(36,46,28,4);ci(g,50,22,8.5,P);rr(g,40,10,20,7,3,C);rr(g,38,15,24,3.5,1,'#111');const br=(a,b,c)=>{tz(g,[[a,37],b,c],C,7);ci(g,c[0],c[1],4.4,P)};
 if(n===1||n===7){br(38,[30,30],[30,8]);br(62,[68,48],[67,62])}if(n===2){br(38,[24,37],[10,37]);br(62,[76,37],[90,37])}if(n===3){br(38,[32,48],[33,62]);br(62,[74,42],[80,34]);ci(g,82,26,7,RO);tz(g,[[70,14],[92,14]],RO,2.5);g.fillStyle=RO;for(const s of[-1,1]){g.beginPath();g.moveTo(81+s*15,14);g.lineTo(81+s*8,10);g.lineTo(81+s*8,18);g.fill()}}if(n===4){br(38,[32,48],[33,62]);br(62,[74,40],[84,40]);fle(g,86,22,0,18,'#333',4);fle(g,86,62,Math.PI,18,'#333',4)}
 if(n===7){g.translate(16,0);rr(g,68,20,22,54,6,NE);ci(g,79,30,7,'#3b4248');ci(g,79,47,7,'#3b4248');ci(g,79,64,7,VE)}}
// dibujo para las señales de poste de la pista: sustituye al provisional
function dibSe(k){const M={stop:'R2',ceda:'R1'};const c=SEN[k]?k:M[k];if(!c||!ES.atl)return null;const v=document.createElement('canvas');v.width=v.height=256;dibS(v.getContext('2d'),c,128,128,256);return v}
