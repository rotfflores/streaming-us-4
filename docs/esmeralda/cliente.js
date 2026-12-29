(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
const tracks=[1,2,3,4].map(n=>({titulo:`Nuestra canción ${n}`,src:`assets/audio/cancion-${n}-climax.mp3`}));
const historia='En esta historia somos los protagonistas. Dios, el universo y el destino nos unieron; hagamos el resto de este capítulo. Confío en que tendremos una historia única y distinguida. Es nuestra película: tengamos una historia de mucho romance, acción, drama, suspenso, terror y comedia. ¡Vamos en el mismo barco! Nuestro destino: la felicidad. ¿Me acompañas?';
Object.assign(c.pareja,{nombreA:'',nombreB:'Esmeralda',nombreCompletoA:'',nombreCompletoB:'Esmeralda',apodos:['Mi amor','Esmeralda'],apodo:'Mi amor',fechaInicio:'',anioInicio:'',aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:'Nuestras canciones',artista:'',viajes:[],dificiles:[],anecdota:historia,culpableAnecdota:2,gustosB:[],suenos:['Construir una historia única','Acompañarnos en cada capítulo','Buscar juntos la felicidad'],mensajeFinal:historia});
Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(4),perfilPareja:foto(1),t0:foto(1),t1:foto(3),t2:foto(5),t3:foto(7),t4:foto(9),t5:foto(11),t6:foto(13),t7:foto(12),final:foto(13),puzzle:foto(1),puzzle2:foto(2),postCreditos:foto(4)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:tracks[0].src,videoFinal:'assets/video/nuestro-destino.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'esmeralda',passwordAliases:[],pistaPassword:'El nombre de la protagonista, en minúsculas.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'524496388399',email:'',endpoint:''});
Object.assign(c.sitio,{titulo:'En el mismo barco',url:'https://streaming-us-4.rotfstudio.com/esmeralda/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Romance y un destino compartido',heroTag:'UNA HISTORIA ORIGINAL PARA ESMERALDA',heroTop:'Nuestro destino: la felicidad',sinopsis:'Dios, el universo y el destino nos unieron. Lo que sigue lo escribimos juntos: romance, aventura, risas y la ilusión de construir una historia única. Esmeralda, vamos en el mismo barco. ¿Me acompañas?',generos:['Romance','Destino','Nuestra película'],filaRecomendada:'Los capítulos que quiero vivir contigo'});
const scene=([n,...texto])=>typeof n==='number'?{img:foto(n),texto}:n==='personal'?{video:'assets/video/recuerdo-01.mp4',poster:'assets/video/recuerdo-01-poster.webp',texto}:n.startsWith('clip:')?{video:`assets/ambiente/${n.slice(5)}.mp4`,poster:`assets/ambiente/${n.slice(5)}-poster.webp`,texto}:{img:`assets/ambiente/${n}.webp`,texto};
const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,imagen:foto(rows.find(r=>typeof r[0]==='number')[0]),duracion:104,musica:track.src,cancion:track.titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','Esmeralda'],['Protagonistas','Tú y yo'],['Nuestro destino','La felicidad'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
c.temporadas=[
film(0,'Dios, el universo y tú',1,tracks[0],'Una coincidencia que inspira gratitud y las ganas de escribir juntos lo que viene.',[
[1,'Esmeralda, en esta historia','los protagonistas somos tú y yo.'],
['estrellas','Me gusta pensar que Dios, el universo','y el destino nos unieron.'],
['montanas','Entre tantos caminos posibles,','qué alegría que el nuestro se haya cruzado.'],
[2,'Tu presencia me inspira esta ilusión:','hacer de lo nuestro una historia única.'],
['lago','Gracias por ser parte de estas páginas.','Por darle tu nombre a esta película.'],
['bosque','Hay algo que quiero poner de mi parte:','atención, cariño y tiempo para conocerte.'],
['clip:atardecer','El encuentro fue un regalo del destino.','Lo que sigue merece nuestro cuidado.'],
['cumbre','Hagamos el resto de este capítulo.','Tengo mucha ilusión por vivirlo contigo.']]),
film(1,'Nuestra película de romance',3,tracks[1],'Una dedicatoria sobre el amor que deseo darte, en palabras y en los detalles de cada día.',[
[3,'Si nuestra historia fuera una película,','quiero que tenga mucho romance.'],
['lago','Del que se siente en una mirada,','en una palabra oportuna y en la atención.'],
['bosque','Quiero aprender qué te hace sonreír','y encontrar maneras de hacerte sentir querida.'],
[4,'Esmeralda, me ilusiona seguir descubriéndote.','Escuchar tus ideas y compartir las mías.'],
['cascada','Que haya espacio para decir lo que sentimos','y confianza para hablar de lo que necesitamos.'],
['estrellas','Sueño con una historia distinguida','por la forma en que nos tratamos.'],
['montanas','Con respeto en las palabras,','ternura en los gestos y ganas de estar presentes.'],
['clip:olas','Ojalá cada capítulo te haga sentir','el cariño con el que quiero acompañarte.']]),
film(2,'De la mano en cada género',5,tracks[2],'Acción, drama, suspenso, terror y comedia: una invitación a acompañarnos en lo que venga.',[
[5,'Quiero que nuestra película tenga aventura,','ganas de vivir y mucho por descubrir.'],
['montanas','Acción para atrevernos a dar nuevos pasos.','Para pasar de los sueños a los pequeños hechos.'],
['bosque','Si llega el drama, deseo que conversemos','y sepamos pedirnos apoyo con confianza.'],
[6,'Si el futuro trae suspenso,','me gustaría que lo descubramos de la mano.'],
['estrellas','Y cuando algo nos dé miedo,','que podamos decirlo sin sentirnos solos.'],
['cascada','Que haya mucha comedia:','risas espontáneas y ganas de disfrutar lo sencillo.'],
['lago','No sé cada escena que vendrá.','Sí sé que quiero poner cariño en nuestra historia.'],
['cumbre','En todos sus géneros,','me ilusiona que la película sea nuestra.']]),
film(3,'Nuestro destino: la felicidad',7,tracks[3],'Sueños que miran hacia adelante: cuidar el amor, crecer y disfrutar del camino juntos.',[
[7,'Vamos en el mismo barco, Esmeralda.','Nuestro destino: la felicidad.'],
['clip:olas','Me gusta imaginar un rumbo compartido','donde tu voz también marque el camino.'],
['lago','Sueño con tiempo para conversar,','con calma para escucharnos y disfrutar la compañía.'],
[8,'Con acompañar tus metas','y celebrar cada paso que te acerque a ellas.'],
['montanas','Con conocer nuevos lugares cuando podamos','y construir recuerdos que todavía no existen.'],
['bosque','Quiero que nuestros planes tengan espacio','para lo que ambos necesitamos y deseamos.'],
['cascada','Que la felicidad viva también en lo cotidiano:','una charla, una risa, un gesto de cariño.'],
['clip:atardecer','Me ilusiona navegar este capítulo contigo.','Con paciencia, confianza y amor.']]),
{num:4,tipo:'serie',titulo:'El resto del capítulo',anio:2026,clasificacion:'TP',imagen:foto(9),musica:tracks[0].src,cancion:tracks[0].titulo,sinopsis:'Tres episodios para agradecer el encuentro, cuidar lo que sentimos y abrir juntos la siguiente página.',creditos:[['Para','Esmeralda'],['Por escribir','Nuestra siguiente página']],episodios:[
ep('Gracias por coincidir','Un agradecimiento por encontrarte y por la ilusión de compartir esta historia.',tracks[0],[
[9,'Gracias por coincidir conmigo, Esmeralda.','Por inspirar esta forma de decirte lo que siento.'],
['estrellas','A Dios, al universo y al destino,','les agradezco que nuestros caminos se unieran.'],
['lago','Y a ti quiero dedicarte algo muy mío:','estas ganas de construir una historia contigo.'],
[10,'No quiero dar por hecha tu presencia.','Quiero aprender a valorarla cada día.'],
['bosque','Agradecer también con tiempo,','con atención y con disposición para escucharte.'],
['cascada','Que este regalo te recuerde','lo especial que eres en este capítulo.'],
['montanas','Todavía hay muchas páginas por escribir.','Me ilusiona que podamos darles vida juntos.'],
['cumbre','Gracias por ser tú.','Por tener un lugar tan bonito en mi ilusión.']]),
ep('Lo que quiero cuidar','Propósitos de cariño, confianza y respeto para nuestra vida de protagonistas.',tracks[1],[
[11,'Una historia única se construye','con lo que hacemos por ella cada día.'],
['bosque','Quiero cuidar nuestra manera de hablar.','Que la honestidad encuentre un lugar amable.'],
['lago','Aprender a escuchar lo que te preocupa','y alegrarme contigo por lo que te entusiasma.'],
[12,'Deseo que podamos reconocer los errores','y tener voluntad para hacerlo mejor.'],
['montanas','Que sigamos siendo un equipo','sin dejar de respetar nuestros propios sueños.'],
['cascada','Me gustaría que nunca falten los detalles,','la ternura y el gusto por pasar tiempo juntos.'],
['estrellas','Estas palabras son un propósito','que quiero llevar a mi forma de acompañarte.'],
['clip:olas','Que navegar en el mismo barco','se sienta como apoyo, confianza y cariño.']]),
ep('¿Me acompañas?','La última escena de este regalo abre una invitación para seguir escribiendo juntos.',tracks[3],[
[13,'Llegamos al final de este regalo.','Nuestra película todavía tiene mucho por contar.'],
['personal','Aquí están nuestras imágenes,','y detrás de ellas, mis ganas de seguir contigo.'],
['estrellas','Confío en que tendremos','una historia única y distinguida.'],
['bosque','Con romance para querernos,','aventuras para descubrir y comedia para reír.'],
['montanas','Con confianza para lo incierto','y cariño para acompañarnos cuando algo cueste.'],
['cascada','Hagamos el resto de este capítulo.','Pongamos los dos nuestra voz en la historia.'],
['clip:atardecer','Vamos en el mismo barco, Esmeralda.','Nuestro destino: la felicidad.'],
['lago','La siguiente página empieza','con una pregunta: ¿me acompañas?']])]}];
c.extras=[{titulo:'Los protagonistas',img:foto(1),texto:'Esta historia tiene nuestros nombres.'},{titulo:'Nuestro romance',img:foto(3),texto:'Amor que quiero cuidar en los detalles.'},{titulo:'En el mismo barco',img:foto(7),texto:'Un rumbo que deseo compartir contigo.'},{titulo:'¿Me acompañas?',img:foto(13),texto:'La siguiente página la escribimos juntos.'}];
const carta=[
'Esmeralda:',
'En esta historia somos los protagonistas. Me gusta pensar que Dios, el universo y el destino nos unieron, y me emociona saber que ahora tenemos la oportunidad de poner de nuestra parte. Este regalo nace de esa ilusión: convertir lo que siento en palabras, imágenes y canciones que puedas volver a recorrer cuando quieras.',
'Confío en que tendremos una historia única y distinguida. Quiero que lo sea por nuestra manera de tratarnos, por el cariño que pongamos en los detalles y por las ganas de seguir descubriéndonos. Que tenga tu voz y la mía, tus sueños y los míos, y espacio para todo lo que podamos construir juntos.',
'Deseo mucho romance en nuestra película. Del que se expresa al prestar atención, al escuchar con calma y al buscar un momento para estar cerca. Quiero aprender qué te alegra, qué te importa y cómo te gusta sentirte acompañada. Que el amor se note también cuando esta pantalla esté apagada.',
'También quiero aventura y acción: ilusión para hacer planes y decisión para dar los pasos que nos correspondan. Sueño con nuevos recuerdos, con lugares que quizá podamos conocer y con momentos sencillos que se vuelvan especiales por compartirlos contigo. Son deseos que me gustaría ir construyendo a tu lado.',
'Si algún capítulo tiene drama, quiero que sepamos conversar. Si el futuro trae suspenso, deseo que podamos descubrirlo con confianza. Si aparece el miedo, me gustaría que tengamos la libertad de decirlo y pedirnos apoyo. No conozco cada escena que vendrá; me ilusiona aprender a acompañarte con respeto y cariño.',
'Y que haya mucha comedia, Esmeralda. Que encontremos motivos para reír, tiempo para disfrutar y ganas de celebrar lo pequeño. Me gustaría que nuestra historia tenga ligereza, ternura y esas pausas que permiten mirar al otro y agradecer que está ahí.',
'Gracias por coincidir conmigo. Por inspirarme esta ilusión y por darle un lugar a tu nombre en mis planes. Quiero agradecer con hechos: con tiempo, atención y disposición para escucharte. También quiero acompañar tus metas, celebrar tus avances y respetar lo que deseas para tu vida.',
'Vamos en el mismo barco. Para mí, esa imagen habla de un rumbo compartido y de dos personas que pueden escucharse al decidir hacia dónde navegar. Deseo que construyamos confianza para hablar de lo que necesitamos, paciencia para aprender y cariño para cuidar lo que vayamos creando.',
'Nuestro destino: la felicidad. Me gusta imaginarla presente desde el camino, en una conversación, en una sonrisa, en la tranquilidad de sentirnos queridos. Ojalá hagamos de nuestra película un lugar al que siempre nos dé gusto volver.',
'Hagamos el resto de este capítulo. Con mucho romance, acción, drama, suspenso, terror y comedia; con todo lo que la vida nos permita descubrir y con las ganas de aportar lo mejor de nosotros. Es nuestra película, Esmeralda. La siguiente página tiene una pregunta que quiero hacerte con todo mi cariño:\n\n¿Me acompañas?'
].join('\n\n');
c.final={titulo:'Esmeralda, ¿me acompañas?',imagen:foto(13),sinopsis:'Cinco preguntas, una carta para ti y un video con nuestras trece fotografías.',preguntas:['¿Qué sentiste al ver nuestra película?','¿Qué parte de esta historia te hizo sonreír?','¿Qué te gustaría que cuidemos en nuestro próximo capítulo?','¿Qué sueño te ilusiona que construyamos juntos?','Vamos en el mismo barco, rumbo a la felicidad… ¿me acompañas?'],carta:()=>carta};
c.creditos=[['Para','Esmeralda'],['Protagonistas','Tú y yo'],['Nuestro encuentro','Dios, el universo y el destino'],['Nuestro rumbo','La felicidad'],['El siguiente capítulo','Lo escribimos juntos']];
c.postCreditos={imagen:foto(4),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Esmeralda, vamos en el mismo barco.',anuncio:'Nuestro destino: la felicidad.',subtitulo:'¿Me acompañas?',sorpresa:'Esta película tiene mucho por contar. Hagamos el resto de este capítulo, con todo mi cariño.'};
})();
