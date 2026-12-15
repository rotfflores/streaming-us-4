(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
const tracks=[['positions — Ariana Grande','positions'],['pov — Ariana Grande','pov'],['The Way — Ariana Grande ft. Mac Miller','the-way'],['Stuck with U — Ariana Grande & Justin Bieber','stuck-with-u']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}-climax.mp3`}));
Object.assign(c.pareja,{nombreA:'Con todo mi amor',nombreB:'Bebesaurio',nombreCompletoA:'',nombreCompletoB:'Bebesaurio',apodos:['Bebesaurio','Mi amor'],apodo:'Bebesaurio',fechaInicio:'2026-03-08',anioInicio:2026,aniosManual:0,fechaCodigo:'0803',ciudad:'',primeraCita:'',cancion:'pov',artista:'Ariana Grande',viajes:[],dificiles:[],anecdota:'Nos conocimos el 8 de marzo de 2026.',culpableAnecdota:2,gustosB:[],suenos:['Seguir conociéndonos','Acompañar nuestras metas','Crear nuevos recuerdos juntos'],mensajeFinal:'Bebesaurio, qué bonito que nuestros caminos se cruzaran aquel 8 de marzo. Quiero seguir construyendo contigo, con cariño, escucha y ganas de cuidarnos.'});
Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(2),perfilPareja:foto(10),t0:foto(2),t1:foto(5),t2:foto(9),t3:foto(16),t4:foto(18),t5:foto(20),t6:foto(23),t7:foto(12),final:foto(12),puzzle:foto(10),puzzle2:foto(2),postCreditos:foto(7)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:tracks[1].src,videoFinal:'assets/video/nuestro-capitulo.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'0803',passwordAliases:[],pistaPassword:'El día y el mes en que nos conocimos, con cuatro dígitos.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'526566560262',email:'',endpoint:''});
Object.assign(c.sitio,{titulo:'Desde aquel 8 de marzo',url:'https://streaming-us-4.rotfstudio.com/bebesaurio/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Cariño, recuerdos y un futuro por escribir',heroTag:'UN REGALO SOLO PARA BEBESAURIO',heroTop:'Nos conocimos el 8 de marzo de 2026',sinopsis:'Bebesaurio: hay fechas que se vuelven el comienzo de algo muy bonito. Cuatro películas y una serie para celebrar lo que compartimos y todo lo que me ilusiona construir contigo.',generos:['Romance','Nuestros recuerdos','Contigo'],filaRecomendada:'Pequeñas razones para sonreír'});
const scene=([n,...texto])=>typeof n==='number'?{img:foto(n),texto}:n==='video'?{video:'assets/video/recuerdo-01.mp4',poster:'assets/video/recuerdo-01-poster.webp',texto}:{img:`assets/ambiente/${n}.webp`,texto};
const ep=(titulo,descripcion,t,rows)=>({titulo,descripcion,duracion:104,musica:tracks[t].src,cancion:tracks[t].titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
const film=(num,titulo,n,t,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:tracks[t].src,cancion:tracks[t].titulo,top10:num===0,sinopsis,creditos:[['Para','Bebesaurio'],['Nos conocimos','8 de marzo de 2026'],['Banda sonora',tracks[t].titulo]],episodios:[ep(titulo,sinopsis,t,rows)]});
c.temporadas=[
film(0,'El día que nuestros caminos se cruzaron',2,2,'El 8 de marzo de 2026 nos conocimos. Esta película guarda la alegría de que nuestra historia haya comenzado.',[
 ['estrellas','A veces una fecha empieza siendo un día cualquiera.','Después se convierte en una de nuestras favoritas.'],
 [1,'Bebesaurio, este regalo es para ti.','Para detenernos un ratito y mirar lo bonito.'],
 [2,'El 8 de marzo de 2026 nos conocimos.','Ese es el comienzo que quiero guardar aquí.'],
 ['lago','No hace falta saber desde el principio adónde vamos.','A veces basta con querer seguir descubriéndonos.'],
 [3,'Me gusta que estas fotografías existan.','Son pequeñas ventanas a lo que hemos compartido.'],
 ['bosque','Quiero seguir encontrando razones para buscarte,','escucharte y hacerte un espacio en mis días.'],
 [4,'Hoy elijo regalarte tiempo, canciones y palabras.','Un pedacito de lo que siento por ti.'],
 ['montanas','Desde aquel 8 de marzo,','qué bonito que nuestros caminos se cruzaran.']]),
film(1,'Las formas bonitas de estar contigo',5,0,'Una dedicatoria a la cercanía y a esos detalles que hacen especial compartir el tiempo.',[
 [5,'Hay fotografías que dan ganas de volver a mirar.','Esta es una de esas pequeñas maneras de sentirte cerca.'],
 ['lago','Me gusta pensar que el cariño también se construye','con atención, con tiempo y con curiosidad por el otro.'],
 [6,'Quiero seguir conociendo lo que te hace sonreír.','Lo que disfrutas y lo que te ilusiona.'],
 ['bosque','Que podamos hablar de cualquier cosa','y sentir que hay alguien dispuesto a escuchar.'],
 [7,'Entre todas las cosas que podemos compartir,','me quedo con las que nos hacen bien.'],
 ['estrellas','Deseo que nunca nos falten los detalles sencillos:','una pregunta sincera, un abrazo, un aquí estoy.'],
 [8,'También hay belleza en detenernos.','En darnos tiempo para disfrutar el presente.'],
 ['montanas','Bebesaurio, quiero que mi cariño se note','en la manera en que te acompaño.']]),
film(2,'Gracias por este nosotros',9,1,'Palabras para agradecer la compañía y expresar el deseo de cuidar nuestra manera de querernos.',[
 [9,'Hoy quiero decirte gracias.','Por los momentos que han encontrado lugar entre estas fotos.'],
 ['bosque','Gracias por compartir algo de tu mundo conmigo.','Quiero seguir mirándolo con atención.'],
 [10,'Hay mucho cariño en querer guardar una imagen.','En pensar: esto me gustaría recordarlo.'],
 ['lago','Quiero aprender a agradecer también lo cotidiano.','Que los detalles nunca se vuelvan invisibles.'],
 [11,'Me ilusiona que podamos seguir sumando recuerdos.','Cada uno a nuestro ritmo, sin dejar de ser quienes somos.'],
 ['estrellas','Deseo que podamos sentirnos queridos','incluso en los días que no salen como esperábamos.'],
 [13,'Gracias por inspirarme este regalo.','Por darle un destinatario a estas canciones y palabras.'],
 ['montanas','Bebesaurio, ojalá al verlo sientas','todo el cariño con el que está hecho.']]),
film(3,'A donde sea, pero juntos',16,3,'Inspirada en la dedicatoria de una de nuestras fotografías: acompañarnos, hablar y seguir aprendiendo.',[
 [14,'Cuando pienso en lo que viene,','me ilusiona que podamos seguir compartiendo el camino.'],
 ['montanas','No necesito tener todas las respuestas hoy.','Quiero que tengamos ganas de buscarlas juntos.'],
 [15,'Deseo acompañar tus metas,','celebrar tus avances y respetar tus tiempos.'],
 ['lago','Que cada uno tenga espacio para crecer','y que el cariño sea un lugar al que podamos volver.'],
 [16,'Que sigamos encontrando motivos para reír.','Y para hacer algo bonito con el tiempo que compartimos.'],
 ['bosque','Si aparecen dudas, quiero que podamos hablarlas.','Si nos equivocamos, aprender y hacerlo mejor.'],
 ['estrellas','No como una promesa de perfección,','sino como ganas de cuidarnos con hechos.'],
 ['montanas','A donde sea, pero juntos.','Con paciencia, con respeto y con amor.']]),
{num:4,tipo:'serie',titulo:'Todavía nos quedan muchos capítulos',anio:2026,clasificacion:'TP',imagen:foto(18),musica:tracks[2].src,cancion:tracks[2].titulo,sinopsis:'Tres episodios sobre lo cotidiano, el cariño que quiero cuidar y los recuerdos que todavía podemos crear.',creditos:[['Para','Bebesaurio'],['El comienzo','8 de marzo de 2026']],episodios:[
ep('La magia de lo cotidiano','Lo sencillo también merece un lugar en nuestra historia.',2,[
 [17,'No todos los recuerdos necesitan un gran escenario.','A veces basta con estar ahí, compartiendo el momento.'],
 ['lago','Me gusta imaginar más ratitos sin prisa.','Más conversaciones y más ganas de escucharnos.'],
 [18,'Que no nos falten motivos para sonreír juntos.','Ni libertad para ser nosotros mismos.'],
 ['video','Un pequeño instante guardado en video.','También lo cotidiano merece volver a verse.'],
 ['bosque','Quiero hacer espacio para lo sencillo:','preguntarte cómo estás y escuchar de verdad.'],
 [19,'Las fotos guardan una parte.','Lo que sentimos les da su significado.'],
 ['estrellas','Ojalá sigamos encontrando alegría','en los detalles que parecen pequeños.'],
 ['montanas','Bebesaurio, la vida también se vuelve bonita','en esos momentos que no planeamos.']]),
ep('Quererte con atención','Una intención para nuestros días: escucharnos, respetarnos y demostrar el cariño.',1,[
 [20,'Quiero seguir descubriendo tu forma de mirar el mundo.','Escuchar tus ideas y conocer tus ilusiones.'],
 ['bosque','Que podamos decir lo que sentimos','sin miedo a que nos falte atención.'],
 [21,'También deseo que haya calma.','Tiempo para descansar y sentirnos acompañados.'],
 ['lago','Que aprendamos a preguntar qué necesita el otro','y a respetar cuando necesita su espacio.'],
 [22,'Mi cariño quiere parecerse a eso:','presencia, ternura y ganas de entenderte.'],
 ['estrellas','No dar por hecho lo que compartimos.','Elegir cuidarlo una y otra vez.'],
 ['montanas','Que nuestras palabras y nuestras acciones','caminen en la misma dirección.'],
 ['bosque','Bebesaurio, deseo que encuentres en mí','alguien con quien puedas sentirte tú.']]),
ep('Nuestro próximo capítulo','Más recuerdos por crear y una intención muy bonita: seguir construyendo juntos.',3,[
 [23,'Todavía hay fotos que no hemos tomado.','Conversaciones y momentos que aún no existen.'],
 ['montanas','Me ilusiona imaginar lo que podemos construir.','Sin prisa, con ganas de estar presentes.'],
 [24,'Que haya metas propias y sueños compartidos.','Y espacio para celebrar los de cada uno.'],
 ['lago','Deseo que podamos resolver las dudas hablando,','acompañarnos en los miedos y aprender de los errores.'],
 ['bosque','Cuidar lo que compartimos también es elegir','escucharnos cuando más lo necesitamos.'],
 [12,'',''],
 ['estrellas','Nos conocimos el 8 de marzo de 2026.','Lo que viene todavía lo podemos escribir.'],
 ['montanas','Bebesaurio: a donde sea, pero juntos.','Con todo mi amor.']])]}];
c.extras=[{titulo:'8 de marzo de 2026',img:foto(2),texto:'El día en que nos conocimos.'},{titulo:'Para Bebesaurio',img:foto(10),texto:'Un regalo hecho con todo mi cariño.'},{titulo:'Lo que compartimos',img:foto(7),texto:'Instantes que merecen volver a mirarse.'},{titulo:'A donde sea, pero juntos',img:foto(12),texto:'Todavía nos quedan muchos capítulos.'}];
const carta=[
 'Bebesaurio:',
 'Quise hacerte este regalo porque a veces una fotografía o una canción nos ayudan a decir lo que cuesta poner en palabras. Aquí hay un poquito de todo: recuerdos que me gusta mirar, música para acompañarlos y muchas ganas de que sepas cuánto cariño hay detrás de cada detalle.',
 'El 8 de marzo de 2026 nos conocimos. Esa fecha tiene un lugar muy especial en este regalo porque fue cuando nuestros caminos se cruzaron. No quiero que se pierda entre los días: quiero guardarla como el inicio de esta historia que seguimos descubriendo.',
 'Al mirar nuestras fotografías pienso en lo bonito que es poder compartir tiempo. Hay imágenes de distintos momentos y pequeños instantes que quizá pasaron rápido, pero que hoy podemos volver a mirar. Gracias por formar parte de esos recuerdos y por inspirarme las ganas de guardarlos de esta manera.',
 'Me gustaría que mi cariño se sintiera en las cosas sencillas: en escucharte sin prisa, en interesarme por lo que te importa, en preguntarte cómo estás y quedarme a escuchar la respuesta. Quiero seguir conociendo lo que te hace sonreír y aprender a acompañarte de una forma que te haga bien.',
 'También quiero agradecer lo que vamos compartiendo. Que los detalles no se nos vuelvan invisibles, que no olvidemos decir gracias y que podamos reconocer lo bonito de estar cerca. Me ilusiona seguir creando momentos que algún día queramos convertir en nuevas fotografías.',
 'Una de las imágenes que guardamos habla de ir juntos, de abrazarnos si aparecen miedos y de aclarar las dudas hablando. Esa idea inspira lo que deseo para nosotros: paciencia para entendernos, respeto por lo que siente cada uno y disposición para aprender cuando nos equivoquemos.',
 'Cuando pienso en el futuro, deseo que haya espacio para tus metas y para las mías. Que podamos celebrar lo que nos haga felices, apoyarnos sin dejar de ser nosotros mismos y construir sueños que nazcan de los dos. No necesito dibujar una vida perfecta; me ilusiona una vida en la que sepamos cuidarnos.',
 'Ojalá este regalo te regale una sonrisa y te haga sentir cerca todo el cariño con el que lo preparé. Puedes volver a estas canciones, a estas fotografías y a estas palabras cuando quieras. Aquí queda guardada una intención muy bonita: seguir compartiendo el camino contigo.',
 'Bebesaurio, qué bonito que nos conociéramos aquel 8 de marzo. Todavía hay muchos capítulos que podemos escribir. A donde sea, pero juntos.\n\nCon todo mi amor.'
].join('\n\n');
c.final={titulo:'Bebesaurio, esto es para ti',imagen:foto(12),sinopsis:'Cinco preguntas, una carta y un montaje de nuestras 24 fotografías.',preguntas:['¿Qué sentiste al recorrer este regalo?','¿Qué recuerdas del día en que nos conocimos?','¿Qué momento nuestro te gustaría volver a vivir?','¿Qué te ilusiona que construyamos juntos?','¿Qué te gustaría decirme al terminar este capítulo?'],carta:()=>carta};
c.creditos=[['Para','Bebesaurio'],['Nos conocimos','8 de marzo de 2026'],['Banda sonora','Ariana Grande · Mac Miller · Justin Bieber'],['Imágenes','Nuestros recuerdos y paisajes para imaginar'],['Dedicatoria','Con todo mi amor']];
c.postCreditos={imagen:foto(7),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Todavía nos quedan muchos capítulos, Bebesaurio.',anuncio:'Más momentos. Más canciones. Más nosotros.',subtitulo:'Desde aquel 8 de marzo de 2026.',sorpresa:'Vuelve cuando quieras sentir cerquita este cariño. Aquí están nuestros recuerdos y mis ganas de seguir construyendo contigo.'};
})();
