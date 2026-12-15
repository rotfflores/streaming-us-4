// Ampliación aditiva: conserva todos los títulos, escenas, música y carta del pedido anterior.
(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
const track=i=>({musica:c.media.temporadas[i],cancion:c.media.canciones[i]});
const escena=([n,a,b])=>({img:foto(n),texto:[a,b]});
const ep=(titulo,descripcion,i,rows)=>({titulo,descripcion,duracion:88,...track(i),escenas:rows.map(escena),interaccion:null,recompensa:''});
const film=(num,titulo,n,i,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),...track(i),sinopsis,creditos:[['Para','Posha'],['Tu posho por siempre','Christian'],['Desde','23 de marzo de 2010']],episodios:[ep(titulo,sinopsis,i,rows)]});
const nuevos=[
film(5,'La mejor parte de mi día',18,0,'Una película para recordarte lo que ya siento: eres mi alegría y mi motivo para levantarme cada día.',[
[18,'A veces basta mirar tu sonrisa','para recordar lo bonito de compartir contigo.'],
[19,'Mi amor, eres la mejor parte de mi día.','Eso quería dejar escrito aquí, para ti.'],
[27,'En medio de lo cotidiano,','tu compañía tiene un lugar enorme en mi vida.'],
[31,'Eres mi motor para levantarme día a día.','Gracias por ser parte de mi camino.'],
[3,'Me gusta celebrar nuestra historia.','Y quiero seguir agradeciéndola también en los días sencillos.'],
[23,'Que tengamos tiempo para reír,','para mirarnos y disfrutar de estar cerca.'],
[38,'Mi posha, hay mucho que quiero seguir viviendo.','Y quiero compartirlo contigo.'],
[43,'La mejor parte de esta película','es poder decirte cuánto te amo.']]),
film(6,'Tus mil maneras de sonreír',17,1,'Un recorrido por nuestras sonrisas y por las ganas de seguir haciendo espacio para la alegría.',[
[17,'Tu sonrisa merece su propia película.','Hoy quiero dedicarte este pequeño homenaje.'],
[14,'Me gusta volver a estas fotografías','y encontrar la alegría que guardan.'],
[15,'Quiero seguir buscando momentos','en los que podamos disfrutar sin prisa.'],
[45,'No hace falta que un día sea perfecto','para guardar algo bonito de él.'],
[46,'A veces un gesto sencillo','es el recuerdo que más se queda.'],
[59,'Deseo que nos sigamos regalando','tiempo, atención y motivos para sonreír.'],
[34,'Me ilusiona seguir descubriendo','esas mil maneras tuyas de alegrarme la vida.'],
[8,'Mi chiqui, gracias por tu compañía.','Qué bonito que nuestra historia tenga tu sonrisa.']]),
film(7,'Gracias a Dios por ti',13,4,'La gratitud de Christian por la compañera, amiga y esposa que tanto anheló.',[
[13,'Le doy gracias a Dios por ti.','Por la compañera que puso en mi vida.'],
[54,'En ti encontré a una amiga,','una esposa y una mujer que admiro.'],
[2,'Estas fotografías me invitan','a detenerme un momento y agradecer.'],
[52,'Por nuestra historia y por tu compañía,','por el camino que hemos compartido.'],
[25,'Eres la mujer que siempre anhelé,','la que por muchos años le pedí a Dios.'],
[26,'Hoy quiero que sepas lo importante','que es tu presencia para mí.'],
[50,'Gracias por ser mi compañera de vida.','Por estar en tantos recuerdos que quiero guardar.'],
[58,'Mi posha, esta gratitud tiene tu nombre.','Y mi amor sigue siendo para ti.']]),
film(8,'Nuestro amor también se divierte',32,8,'Las fotos más juguetonas inspiran un deseo sencillo: que nunca se nos acaben las ganas de pasarla bien juntos.',[
[32,'Nuestras fotos también tienen','ese lado divertido que me gusta recordar.'],
[16,'Hay instantes que invitan a sonreír','cada vez que volvemos a mirarlos.'],
[11,'Gracias por las anécdotas que ya vivimos.','Y por todas las que todavía nos faltan.'],
[40,'Me gustaría seguir haciendo espacio','para planes que nos despierten curiosidad.'],
[42,'Para salir juntos,','para compartir un rato diferente.'],
[37,'Y también para disfrutar sin un gran plan,','con la alegría de tenernos cerca.'],
[7,'Que sigamos encontrando motivos','para celebrar lo que somos.'],
[22,'Mi chiqui, deseo más ratitos así:','de nosotros, de risa y de compañía.']]),
film(9,'Una casa llena de nosotros',39,6,'La casa que compramos y los recuerdos del hogar inspiran nuevas palabras de agradecimiento.',[
[1,'La compra de nuestra casa','ya forma parte de nuestra historia.'],
[39,'Pero también quiero agradecer','la compañía que hace especial un hogar.'],
[24,'Los ratitos de descanso,','el gusto de compartir un mismo espacio.'],
[49,'Los detalles que guardamos en fotos','y que nos invitan a recordar.'],
[48,'Que siempre haya un momento','para celebrar lo que vamos construyendo.'],
[28,'Un hogar también guarda','a quienes nos acompañan en el camino.'],
[36,'Quiero cuidar nuestra vida compartida','con ternura y con atención.'],
[51,'Mi amor, gracias por este nosotros.','Por lo que ya tiene un lugar en nuestra historia.']]),
film(10,'El tiempo es nuestro',47,5,'Una invitación a disfrutar la nueva etapa: ya no tenemos niños pequeños y quiero vivir cada instante contigo.',[
[47,'Ahora el tiempo es 100% nuestro.','Quiero disfrutar esta nueva etapa a tu lado.'],
[41,'Me ilusiona que encontremos','nuevas maneras de compartirlo.'],
[10,'Hacer lugar para salir,','para detenernos y estar presentes.'],
[9,'Ya no tenemos niños pequeños.','La vida nos abre otra forma de encontrarnos.'],
[20,'Me gustaría preguntarte más seguido','qué te ilusiona y qué deseas vivir.'],
[21,'Escuchar tus ideas','y hacer planes que disfrutemos los dos.'],
[57,'Seguir sumando fotografías,','instantes y anécdotas de nosotros.'],
[61,'La segunda temporada es nuestra.','Mi posha, quiero compartir contigo cada momento.']]),
film(11,'Nunca dejar de elegirte',35,7,'Palabras para el presente y deseos para el futuro: seguir acompañándonos y cuidando lo que sentimos.',[
[35,'Mi amor por ti también vive','en las ganas de seguir compartiendo.'],
[29,'Quiero que tengamos tiempo','para escucharnos con calma.'],
[33,'Preguntarte cómo te sientes,','conocer lo que llena tus días.'],
[44,'Recordar de dónde venimos','y agradecer lo que hemos vivido.'],
[4,'Mirar nuestros comienzos con cariño.','Y hacer lugar para lo que todavía nos falta.'],
[55,'Deseo acompañarte en tus metas,','celebrar lo que te haga feliz.'],
[56,'Que el cariño siga encontrando','formas de hacerse presente entre los dos.'],
[6,'Mi posha, quiero seguir eligiendo','la vida que compartimos contigo.']]),
film(12,'Tu posho por siempre',30,3,'Una dedicatoria de Christian para Posha: mi vida entera te pertenece y mi amor jamás cambiará.',[
[30,'Tu posho por siempre.','Así quiero firmarte esta película.'],
[12,'Porque eres mi posha, mi chiqui,','una parte inmensa de mi vida.'],
[5,'Gracias por los recuerdos','que hoy podemos volver a mirar.'],
[60,'Por tantos momentos y anécdotas.','Por la historia que seguimos escribiendo.'],
[8,'No imagino mi vida sin ti.','Eres el regalo que nunca supe que necesitaba.'],
[18,'Y ahora quiero que disfrutemos','de todo este tiempo que es nuestro.'],
[34,'Compartir nuestra segunda temporada.','Y soñar juntos con la que vendrá después.'],
[43,'Todo se reduce a TE AMO.','Eso jamás cambiará. Christian.']])
];
const juegos=[
{tipo:'quiz',pregunta:'¿Qué día empezó nuestra historia?',opciones:['23 de marzo de 2010','23 de abril de 2010','10 de marzo de 2023'],correcta:0,pista:'Es la fecha que aparece en el inicio del regalo.',ok:'23 de marzo de 2010: el comienzo de nuestro nosotros.'},
{tipo:'puzzle',titulo:'Reconstruye un recuerdo de nosotros',imagen:'assets/fotos/puzzle-199.webp'},
{tipo:'sopa',titulo:'Palabras de nuestra historia',palabras:['POSHA','CHRISTIAN','CHIQUI','AMOR','JUNTOS','HOGAR']},
{tipo:'completar',frase:'Quiero vivir nuestra segunda temporada ___ .',opciones:['contigo','sin compartir','sin escucharnos'],correcta:0,ok:'Contigo, mi posha. Siempre juntos.'},
{tipo:'adivinanza',texto:'Soy tu compañero y firmo esta historia con todo mi amor. Tú eres mi posha y yo soy tu…',respuestas:['posho','tu posho','mi posho'],pista:'Es el apodo con el que Christian firma su dedicatoria.',ok:'Tu posho por siempre, Christian.'},
{tipo:'ordenar',titulo:'Las temporadas que queremos vivir',eventos:['Empezar nuestra historia el 23 de marzo de 2010','Recordar los momentos que ya compartimos','Disfrutar ahora nuestra segunda temporada','Soñar con llegar a viejos juntos y disfrutar de nuestros nietos'],ok:'Lo vivido, el presente y nuestro sueño de futuro: siempre juntos.'}
];
nuevos.slice(0,6).forEach((t,i)=>t.episodios[0].interaccion=juegos[i]);
const series=[
{num:13,tipo:'serie',titulo:'El arte de acompañarnos',anio:2026,clasificacion:'TP',imagen:foto(19),...track(2),sinopsis:'Escucharte, agradecerte y cuidarnos: tres capítulos sobre el amor que deseo seguir demostrándote.',creditos:[['Para','Posha'],['Con amor','Christian']],episodios:[
ep('Escucharte sin prisa','El deseo de hacer espacio para tus ideas, tus sentimientos y tus ilusiones.',2,[
[19,'Quiero escucharte sin prisa.','Saber cómo estás y qué te ilusiona.'],[27,'Que nuestros días tengan espacio','para conversar de lo que sentimos.'],[38,'No dar por hecho tu compañía.','Agradecer que compartas tu vida conmigo.'],[23,'Disfrutar de la cercanía,','de poder estar juntos un rato.'],[15,'Que encontremos momentos','para hablar de nuestros planes.'],[31,'Y para preguntarnos cómo podemos','acompañarnos mejor en ellos.'],[3,'Escucharte también es una manera','de cuidar la historia que compartimos.'],[17,'Mi chiqui, deseo que te sientas querida.','Que se note en mi manera de estar contigo.']]),
ep('Agradecerte lo vivido','Una pausa para valorar las etapas que hemos compartido desde 2010.',4,[
[58,'Gracias por ser mi esposa,','por formar parte de tantos recuerdos.'],[1,'Por lo que hemos construido juntos','y por los pasos que ya dimos.'],[6,'Por aquella primera fotografía','que hoy guardamos con cariño.'],[4,'Por el recuerdo de nuestra primera salida.','Por todo lo que vino después.'],[48,'Por los momentos de celebración,','por detenernos a disfrutar de nosotros.'],[49,'Por las anécdotas que son nuestras.','Por cada instante que quedó en el corazón.'],[54,'Le doy gracias a Dios por ti,','mi amiga y compañera de vida.'],[13,'Y quiero seguir agradeciéndote','por ser esa mujer tan importante para mí.']]),
ep('Cuidar lo que sentimos','Pequeños deseos para seguir construyendo una vida con atención y cariño.',1,[
[24,'Que cuidemos también los días sencillos.','El descanso y la tranquilidad de estar juntos.'],[39,'Que el hogar tenga espacio','para la ternura y para escucharnos.'],[25,'Quiero demostrarte mi amor','con tiempo y con atención.'],[26,'Acompañarte en lo que te importe.','Preguntarte qué necesitas de mí.'],[28,'Disfrutar de lo que nos rodea','y de quienes comparten nuestros días.'],[36,'Que siempre haya motivos','para mirarnos con cariño.'],[50,'Deseo cuidar nuestra compañía','en cada etapa que venga.'],[52,'Mi posha, quiero seguir poniendo de mi parte.','Que este amor se note en nuestra vida.']])]},
{num:14,tipo:'serie',titulo:'Las temporadas que soñamos',anio:2026,clasificacion:'TP',imagen:foto(41),...track(9),sinopsis:'El presente que quiero disfrutar y el futuro que sueño contigo: nuestra segunda temporada y el deseo de envejecer juntos.',creditos:[['Nuestro sueño','Siempre juntos'],['Tu posho','Christian']],episodios:[
ep('La segunda empieza hoy','Encontrar tiempo para nosotros y disfrutar de esta nueva etapa.',5,[
[14,'Nuestra segunda temporada','tiene muchas páginas por escribir.'],[47,'Quiero que encontremos tiempo','para disfrutarlas contigo.'],[41,'Imaginar nuevas salidas,','nuevos lugares donde hacer recuerdos.'],[42,'Y seguir disfrutando','de lo que significa estar cerca.'],[20,'Ahora quiero compartir a tu lado','cada instante y cada momento.'],[21,'Que nuestros planes tengan espacio','para lo que nos ilusiona a los dos.'],[10,'No tenemos que resolverlo todo hoy.','Podemos disfrutar también el camino.'],[9,'Mi posha, me alegra pensar','en esta etapa que quiero vivir contigo.']]),
ep('Más momentos para nosotros','Las anécdotas que faltan por vivir y las ganas de seguir disfrutando juntos.',8,[
[32,'Todavía nos faltan anécdotas.','Motivos para reír y recuerdos por guardar.'],[16,'Que no perdamos esas ganas','de pasarla bien juntos.'],[40,'Me ilusiona descubrir nuevos planes','que podamos disfrutar los dos.'],[37,'Seguir encontrando tiempo','para salir y compartir.'],[11,'O para disfrutar sin prisa','de la compañía de siempre.'],[7,'Que los momentos de alegría','sigan encontrando un lugar en nuestra vida.'],[57,'Y que un día volvamos a estas fotos','con muchas historias nuevas que contar.'],[61,'Lo que viene todavía no está escrito.','Yo quiero vivirlo a tu lado.']]),
ep('Con canas y con nietos','El sueño de nuestra tercera temporada se cuenta como una ilusión de futuro.',11,[
[8,'Cuando pienso en llegar a viejos,','me ilusiona imaginarte a mi lado.'],[29,'Nuestra tercera temporada','es un sueño que quiero compartir contigo.'],[35,'Disfrutar de nuestros nietos,','seguir teniendo tiempo para nosotros.'],[33,'No conozco todos los capítulos que vienen.','Sí sé que quiero caminar contigo.'],[44,'Que podamos recordar nuestros comienzos','y todo lo que construimos desde entonces.'],[55,'Que tengamos más fotografías,','más anécdotas y motivos para agradecer.'],[56,'Mi chiqui, mi deseo es ese:','vivir las temporadas que vengan, siempre juntos.'],[34,'Te amo. Eso jamás cambiará.','Tu posho por siempre, Christian.']])]}];
c.temporadas.push(...nuevos,...series);
c.paquete=199;
})();
