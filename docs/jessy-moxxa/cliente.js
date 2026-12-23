(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
const tracks=[['Perfect — Ed Sheeran','perfect'],['Someone You Loved — Lewis Capaldi','someone-you-loved'],['Careless Whisper — George Michael','careless-whisper'],['Creep — Radiohead','creep']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}-climax.mp3`}));
Object.assign(c.pareja,{nombreA:'',nombreB:'Jessy moxxa',nombreCompletoA:'',nombreCompletoB:'Jessy moxxa',apodos:['Mi amor','Moxxa'],apodo:'Mi amor',fechaInicio:'',anioInicio:'',aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:'Perfect',artista:'Ed Sheeran',viajes:[],dificiles:['Meses de altas y bajas, firmes ante todo'],anecdota:'Llevamos más de medio año juntos. Me vine a vivir a tu estado y este es nuestro primer diciembre, nuestra primera Navidad y nuestro primer Año Nuevo juntos.',culpableAnecdota:2,gustosB:[],suenos:['Compartir muchos diciembres','Cuidar lo que estamos construyendo','Seguir adelante juntos'],mensajeFinal:'Jessy moxxa, este primer diciembre contigo significa mucho para mí. Hemos vivido altas y bajas, pero aquí seguimos, firmes. Quiero cuidar nuestro amor y que vengan muchas Navidades y nuevos comienzos a tu lado. Te amo.'});
Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(6),perfilPareja:foto(1),t0:foto(1),t1:foto(7),t2:foto(11),t3:foto(15),t4:foto(19),t5:foto(23),t6:foto(27),t7:foto(30),final:foto(30),puzzle:foto(3),puzzle2:foto(8),postCreditos:foto(30)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:tracks[0].src,videoFinal:'assets/video/nuestro-primer-diciembre.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'moxxa',passwordAliases:[],pistaPassword:'Tu apodo especial, en minúsculas.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'528448455919',email:'',endpoint:''});
Object.assign(c.sitio,{titulo:'NUESTRO PRIMER DICIEMBRE',url:'https://streaming-us-4.rotfstudio.com/jessy-moxxa/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, diciembre y nuevos comienzos',heroTag:'UNA HISTORIA PARA JESSY MOXXA',heroTop:'El primero de muchos',sinopsis:'Más de medio año juntos. Una mudanza para estar cerca y meses de altas y bajas en los que seguimos firmes. Jessy moxxa, este primer diciembre guarda nuestra primera Navidad, la ilusión del Año Nuevo y todo lo que quiero seguir construyendo contigo.',generos:['Romance','Nuestra historia','Diciembre juntos'],filaRecomendada:'Lo que quiero vivir contigo'});
const scene=([n,...texto])=>typeof n==='number'?{img:foto(n),texto}:n==='video:olas'?{img:'assets/ambiente/horizonte.webp',texto}:n.startsWith('video:')?{video:`assets/video/${n.slice(6)}.mp4`,poster:`assets/video/${n.slice(6)}-poster.webp`,texto}:{img:`assets/ambiente/${n}.webp`,texto};
const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,imagen:foto(rows.find(r=>typeof r[0]==='number')[0]),duracion:110,musica:track.src,cancion:track.titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','Jessy moxxa'],['Nuestra historia','Más de medio año juntos'],['Con todo mi amor','Nuestro primer diciembre'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
c.temporadas=[
film(0,'NUESTRO PRIMER DICIEMBRE',1,tracks[0],'Nuestra primera Navidad, la ilusión de recibir un nuevo año y un amor que sigue firme.',[
[1,'Jessy moxxa, este diciembre tiene algo distinto.','Por primera vez lo estamos viviendo juntos.'],
[2,'Más de medio año compartiendo nuestra historia.','Y todavía me emociona pensar en nosotros.'],
['luces','Entre las luces de estas fechas,','lo que más me ilusiona es tenerte cerca.'],
[3,'Me vine a vivir a tu estado.','Estar cerca de ti abrió una nueva etapa en mi vida.'],
[4,'Hemos tenido meses de altas y bajas.','Aun así, aquí seguimos, firmes ante todo.'],
[5,'Esta primera Navidad contigo','merece un lugar especial entre nuestros recuerdos.'],
['diciembre','Quiero guardar la ilusión de estos días,','lo que sentimos y lo que nos falta vivir.'],
[6,'Nuestro primer diciembre, mi amor.','Ojalá sea el primero de muchos contigo.']]),
film(1,'Más cerca de ti',7,tracks[1],'La decisión de acercarme a tu vida y las ganas de seguir encontrando nuestro lugar juntos.',[
[7,'Hay decisiones que abren una etapa nueva.','La mía me llevó a vivir en tu estado.'],
['camino','Cambiar de lugar también es aprender:','otros caminos, otros días, un nuevo comienzo.'],
[8,'Entre todos esos cambios, estabas tú.','Y mis ganas de compartir más de mi vida contigo.'],
['horizonte','Quiero que esta cercanía se sienta en mi atención,','en escucharte y en darte tiempo de verdad.'],
[9,'No hace falta un plan extraordinario','para que me alegre estar a tu lado.'],
['video:olas','Me ilusionan los ratos sencillos,','una conversación y la tranquilidad de acompañarnos.'],
['noche','Quiero seguir haciendo espacio para nosotros,','respetando también lo que cada uno necesita.'],
[10,'Jessy, estar más cerca de ti','me da ganas de seguir construyendo esta historia.']]),
film(2,'Firmes ante todo',11,tracks[3],'Los meses difíciles también forman parte de una historia que queremos cuidar.',[
[11,'Nuestra historia ha tenido altas y bajas.','No todo ha sido fácil en estos meses.'],
['camino','Hay días en que toca detenerse,','escuchar y encontrar mejores maneras de hablar.'],
[12,'Seguir firmes tiene mucho valor para mí.','Quiero que lo sostengamos con cariño y respeto.'],
['video:olas','Que podamos decir lo que sentimos','sin olvidar que estamos del mismo lado.'],
[13,'Quiero aprender de lo que nos cuesta,','reconocer mis errores y cuidar mis acciones.'],
['horizonte','Mi deseo es que el amor se sienta como apoyo,','como confianza y ganas de hacerlo mejor.'],
['luces','Las altas y bajas no borran mi ilusión.','Me recuerdan cuánto quiero cuidar lo nuestro.'],
[14,'Jessy moxxa, aquí seguimos.','Con el deseo de seguir adelante juntos.']]),
film(3,'Que vengan muchos diciembres',15,tracks[2],'Una película sobre las metas que me ilusiona construir contigo, paso a paso.',[
[15,'Este es nuestro primer diciembre juntos.','Y ya me ilusiona pensar en los que vendrán.'],
['diciembre','Sueño con más Navidades a tu lado,','con nuevas tradiciones que hagamos nuestras.'],
[16,'Con recibir un nuevo año compartiendo ilusiones','y dándonos ánimo para cumplir nuestras metas.'],
['video:flores','Quiero que crezcamos sin perder la ternura,','celebrando también cada pequeño avance.'],
[17,'Me gustaría sumar lugares, risas y fotografías,','pero sobre todo tiempo de calidad contigo.'],
['noche','No necesito conocer todo lo que vendrá','para querer cuidar lo que tenemos hoy.'],
['horizonte','Deseo que nuestros planes encuentren su momento','y que sepamos acompañarnos en el camino.'],
[18,'Que vengan muchos diciembres, Jessy.','Y que nos encuentren queriéndonos bonito.']]),
{num:4,tipo:'serie',titulo:'Lo que seguimos construyendo',anio:2026,clasificacion:'TP',imagen:foto(19),musica:tracks[0].src,cancion:tracks[0].titulo,sinopsis:'Tres episodios de agradecimiento, sentimientos y propósitos para nuestro siguiente capítulo.',creditos:[['Para','Jessy moxxa'],['Una historia que continúa','Con todo mi amor']],episodios:[
ep('Gracias por este camino','Lo que agradezco de estos meses y de tenerte en mi vida.',tracks[0],[
[19,'Gracias por compartir conmigo estos meses,','por formar parte de esta etapa de mi vida.'],
['luces','Hoy quiero detenerme en lo que sí valoro:','la oportunidad de seguir escribiendo nuestra historia.'],
[20,'Gracias por los recuerdos que ya tenemos.','Cada imagen guarda un momento que compartimos.'],
['video:flores','Quiero aprender a agradecer con hechos,','con tiempo, atención y cariño cotidiano.'],
[21,'Me alegra poder mirar estas fotografías','y reconocer todo lo que hemos vivido.'],
['camino','También agradezco lo que hemos aprendido.','Quiero que nos ayude a tratarnos cada vez mejor.'],
['diciembre','Este primer diciembre me da un motivo más','para decirte cuánto significa estar contigo.'],
[22,'Gracias, Jessy moxxa.','Quiero seguir sumando recuerdos a tu lado.']]),
ep('Lo que quiero cuidar','Un episodio para decirte lo que siento y cómo deseo acompañarte.',tracks[1],[
[23,'A veces las palabras se quedan cortas.','Hoy quiero decirte que te amo y que me importas.'],
['noche','Que quiero conocer lo que sientes,','lo que sueñas y lo que necesitas compartir.'],
[24,'Deseo que podamos hablar con confianza','y escucharnos sin dar por hecho al otro.'],
['video:olas','Quiero cuidar los detalles pequeños,','los que hacen más amable un día cualquiera.'],
[25,'Que encontremos tiempo para reírnos,','para descansar y disfrutar la compañía.'],
['camino','Y cuando algo nos cueste,','que sepamos pedir ayuda y hablar con respeto.'],
['luces','Lo que siento merece cuidado cada día.','Quiero que mi cariño también se note en mis acciones.'],
[26,'Moxxa, me ilusiona seguir cerca de ti.','Y aprender a quererte cada vez mejor.']]),
ep('Nuestro siguiente comienzo','La ilusión del primer Año Nuevo y los propósitos que quiero compartir contigo.',tracks[0],[
[27,'Un año nuevo abre muchas posibilidades.','Me emociona pensar en las que podemos compartir.'],
['diciembre','Esta primera Navidad y nuestro primer Año Nuevo','son parte de un comienzo que quiero recordar.'],
[28,'Mi propósito es cuidar nuestra forma de estar juntos.','Más presencia, más escucha y más cariño.'],
['video:flores','Que tengamos metas que nos entusiasmen','y paciencia para construirlas paso a paso.'],
[29,'Sueño con celebrar tus logros','y compartir contigo también mis ilusiones.'],
['horizonte','Que sigamos creando recuerdos propios,','de esos a los que da gusto volver.'],
['luces','Después de las altas y bajas, aquí estamos.','Con mucho por aprender y mucho amor por cuidar.'],
[30,'Jessy moxxa: nuestro primer diciembre.','Y mis ganas de vivir muchos más contigo. Te amo.']])]}];
c.extras=[{titulo:'El comienzo de una nueva etapa',img:foto(1),texto:'Más de medio año juntos.'},{titulo:'Más cerca de ti',img:foto(7),texto:'Me vine a vivir a tu estado.'},{titulo:'Firmes ante todo',img:foto(11),texto:'Lo que quiero cuidar después de las altas y bajas.'},{titulo:'Nuestro siguiente diciembre',img:foto(15),texto:'Todo lo que sueño construir contigo.'}];
const carta=[
'Jessy moxxa:',
'Este diciembre tiene un lugar muy especial en mi vida. Es nuestro primero juntos, la primera Navidad que compartimos y la ilusión de nuestro primer Año Nuevo. Quise guardar todo eso en un regalo al que puedas volver cuando quieras recordar cuánto significas para mí.',
'Llevamos más de medio año juntos. Al mirar nuestras fotografías, pienso en todo lo que cabe en esos meses: los momentos compartidos, lo que hemos sentido y las cosas que seguimos aprendiendo. Hay una historia nuestra en cada imagen, y me alegra poder reunirlas aquí para ti.',
'Me vine a vivir a tu estado y comenzó una nueva etapa. Acercarme a tu vida también trajo cambios y aprendizajes. Hoy quiero mirar ese camino con cariño y con la ilusión de seguir encontrando tiempo y maneras de estar presentes el uno para el otro.',
'Hemos vivido altas y bajas. No quiero borrar esa parte de lo nuestro ni convertirla en palabras perfectas. Quiero reconocerla con honestidad y recordar que seguimos aquí, firmes ante todo, con la oportunidad de aprender, escucharnos y cuidar mejor lo que sentimos.',
'Gracias por estos meses y por los recuerdos que ya compartimos. Quiero aprender a agradecerte también en lo cotidiano: prestando atención, dando tiempo y hablando con respeto. Que este regalo sea una forma de decirte lo que siento y que mi manera de estar contigo también lo demuestre.',
'Deseo que podamos hablar de lo que nos alegra y de lo que nos cuesta. Que tengamos confianza para decir lo que necesitamos, para reconocer errores y para buscar juntos una mejor manera de seguir. Me importa tu voz, tus metas y lo que tú deseas para tu vida.',
'Cuando pienso en nuestro primer Año Nuevo, me ilusiona imaginar posibilidades. Sueño con más momentos juntos, nuevas fotografías, conversaciones tranquilas y motivos para celebrar. Quiero acompañar tus avances y compartir mis ilusiones contigo, construyendo nuestros planes sin dejar de disfrutar el presente.',
'Ojalá este sea el primero de muchos diciembres. Que podamos crear nuestras propias tradiciones y volver a estas imágenes con una sonrisa. Que lo que venga nos encuentre con ganas de cuidarnos, de crecer y de seguir eligiendo esta historia.',
'Jessy moxxa, gracias por formar parte de mi vida. Aquí queda nuestro primer diciembre: con nuestras fotografías, con canciones y con todo el amor que puse en estas palabras. Hemos tenido altas y bajas, pero seguimos firmes. Mi deseo es que sigamos adelante juntos, con ternura, respeto y muchos nuevos comienzos.\n\nTe amo.\nCon todo mi amor.'
].join('\n\n');
c.final={titulo:'Moxxa, el primero de muchos',imagen:foto(30),sinopsis:'Cinco preguntas para ti, una carta y nuestras treinta fotografías en el orden en que llegaron.',preguntas:['¿Qué sentiste al ver nuestro primer diciembre?','¿Qué recuerdo de estos meses guardas con más cariño?','¿Qué te gustaría que cuidáramos más en nuestra relación?','¿Qué ilusión quieres compartir conmigo en este nuevo año?','¿Qué te gustaría decirme después de ver este regalo?'],carta:()=>carta};
c.creditos=[['Para','Jessy moxxa'],['Nuestra historia','Más de medio año juntos, firmes ante todo'],['Banda sonora','Perfect · Someone You Loved · Careless Whisper · Creep'],['Nuestro siguiente capítulo','Muchos diciembres por compartir'],['Una dedicatoria','Con todo mi amor']];
c.postCreditos={imagen:foto(30),etiqueta:'CONTINUARÁ A TU LADO',texto:'Nuestro primer diciembre, Jessy moxxa.',anuncio:'Que sea el primero de muchos.',subtitulo:'Y que vengan nuevos comienzos contigo.',sorpresa:'Vuelve a este regalo cuando quieras recordar lo mucho que significas para mí. Nuestra historia todavía tiene mucho por vivir. Te amo.'};
})();
