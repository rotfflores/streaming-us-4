(() => {
 const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const tracks=[['Brillas — León Larregui','brillas'],["Can't Help Falling In Love — Elvis Presley",'elvis'],['Photograph — Ed Sheeran','photograph'],['Lover — Taylor Swift','lover'],['Joana — canción personalizada','joana']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}-climax.mp3`}));
 Object.assign(c.pareja,{nombreA:'Con amor',nombreB:'Joana',nombreCompletoA:'',nombreCompletoB:'Joana',apodos:['Joana','Mi amor'],apodo:'Joana',fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:'Brillas',artista:'León Larregui',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:[],suenos:['Cuidar nuestro cariño cada día','Compartir tiempo de calidad','Acompañar nuestras metas con respeto'],mensajeFinal:'Joana, este regalo es una forma de decirte lo importante que eres para mí. Quiero que encuentres aquí cariño, gratitud y la ilusión de seguir compartiendo momentos contigo. Gracias por inspirarme estas palabras. Deseo que sigamos construyendo un amor con tiempo para escucharnos y libertad para crecer.'});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(1),perfilPareja:foto(2),t0:foto(3),t1:foto(4),t2:foto(7),t3:foto(10),t4:foto(13),t5:foto(16),t6:foto(19),t7:foto(21),final:foto(20),puzzle:foto(8),puzzle2:foto(15),postCreditos:foto(21)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:tracks[0].src,videoFinal:'assets/video/para-joana.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,password:'joana',passwordAliases:[],pistaPassword:'Tu nombre, en minúsculas.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'527291149309',email:'',endpoint:''});
 Object.assign(c.sitio,{titulo:'Brillas en mi vida',url:'https://streaming-us-4.rotfstudio.com/joana-brillas/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, gratitud y sueños por compartir',heroTag:'UN REGALO SOLO PARA JOANA',heroTop:'Fotografías, canciones y palabras para ti',sinopsis:'Joana, hay sentimientos que merecen su propia película. Este regalo reúne tus fotografías, cinco canciones y palabras de amor para recordarte lo importante que eres. Cuatro películas y una serie para disfrutar sin prisa.',generos:['Romance','Dedicatorias','Sueños'],filaRecomendada:'Palabras que quiero regalarte'});
 const scene=([n,...texto])=>typeof n==='number'?{img:foto(n),poster:foto(n),texto}:n.startsWith('v:')?{video:`assets/ambiente/${n.slice(2)}.mp4`,poster:`assets/ambiente/${n.slice(2)}-poster.webp`,texto}:{img:`assets/ambiente/${n}.webp`,texto};
 const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:104,musica:track.src,cancion:track.titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','Joana'],['Con cariño','Tú y yo'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
 c.temporadas=[
 film(0,'Brillas en mi vida',3,tracks[0],'Una dedicatoria para ti: para tu luz, para tu manera de ser y para todo el cariño que inspiras.',[
 [1,'Joana, este espacio lleva tu nombre.','Quiero regalarte un momento para sentirte querida.'],
 ['paisaje-01','Hay sentimientos que buscan una canción.','Otros encuentran su lugar en unas palabras sencillas.'],
 [2,'Hoy quiero decirte que eres importante para mí.','Que pensar en ti le da sentido a este detalle.'],
 ['v:atardecer','Me gustaría que al mirar esta pantalla','sintieras un poquito de la ternura con que la imaginé.'],
 ['paisaje-06','Quiero mirarte con atención.','Seguir descubriendo lo que te hace ser tú.'],
 [3,'Admiro tu luz, Joana.','Y deseo que nunca sientas que necesitas apagarla.'],
 ['paisaje-12','Que encuentres espacio para tus sueños.','Y cariño para acompañar cada nuevo paso.'],
 ['v:olas','Si estas palabras pudieran abrazarte,','lo harían despacito, mientras suena Brillas.']]),
 film(1,'Elegirte con ternura',4,tracks[1],'El amor también vive en la forma de escuchar, en la paciencia y en los detalles que elegimos cuidar.',[
 [4,'Joana, me ilusiona cuidar lo que siento por ti.','Darle un lugar en los pequeños gestos.'],
 ['paisaje-14','Quiero hacer tiempo para escucharte.','Saber cómo estás, sin prisas por responder.'],
 ['paisaje-02','Que podamos compartir lo que nos alegra','y hablar de lo que necesitamos con sinceridad.'],
 [5,'Me gustaría que el cariño se sintiera cercano.','En una conversación, una mirada, un mensaje.'],
 ['paisaje-23','Deseo que tengamos paciencia para entendernos.','Y curiosidad para seguir conociéndonos.'],
 ['paisaje-27','Que respetemos nuestros espacios.','Que acercarnos sea siempre una elección bonita.'],
 [6,'Quiero ofrecerte un amor atento, Joana.','Uno que aprenda a cuidarte mientras crece.'],
 ['paisaje-15','Esta película guarda esa intención:','elegirte con ternura, un día a la vez.']]),
 film(2,'Gracias por inspirarme',7,tracks[2],'Una pausa para agradecer, mirar tus fotografías y darle palabras al cariño.',[
 [7,'Hoy quiero empezar por una palabra sencilla:','gracias, Joana.'],
 ['paisaje-03','Gracias por inspirarme este regalo.','Por despertar mis ganas de decirte lo que siento.'],
 ['paisaje-24','A veces hace falta detener el día','para dejar que el cariño tenga su propio momento.'],
 [8,'Estas fotografías son el corazón de esta pantalla.','Quiero mirarlas con atención, sin pasar de largo.'],
 ['paisaje-16','Me gustaría agradecer más seguido.','Encontrar palabras y gestos que te hagan bien.'],
 ['paisaje-10','Que sepas que tu voz merece ser escuchada.','Que lo que sientes tiene un lugar conmigo.'],
 [9,'Deseo que te sientas valorada por quien eres.','Por tu manera única de estar en el mundo.'],
 ['paisaje-04','Joana, gracias por inspirar esta dedicatoria.','Ojalá te acompañe cada vez que vuelvas a verla.']]),
 film(3,'Lo que sueño contigo',10,tracks[3],'Deseos para el futuro: compartir tiempo, apoyar nuestras metas y construir un cariño que nos haga bien.',[
 [10,'Cuando pienso en lo que viene,','me ilusiona imaginar más momentos contigo.'],
 ['paisaje-25','Deseo que tengamos tiempo de calidad.','Conversaciones largas y días sin tanta prisa.'],
 ['paisaje-13','Me gustaría descubrir nuevos lugares a tu lado.','Como un sueño que podemos imaginar juntos.'],
 [11,'Quiero que tus metas tengan espacio.','Acompañarte con respeto, sin decidir por ti.'],
 ['paisaje-07','Que podamos celebrar los pequeños avances.','Y descansar cuando el camino lo pida.'],
 ['paisaje-26','Sueño con un cariño que se cuide.','Con honestidad para hablar y voluntad para aprender.'],
 [12,'Me gustaría seguir guardando fotografías.','Y disfrutar todavía más lo que sucede fuera de ellas.'],
 ['paisaje-17','Estos son deseos que me nacen contigo, Joana.','Ojalá encontremos nuestra forma de hacerlos crecer.']]),
 {num:4,tipo:'serie',titulo:'Un detalle llamado Joana',anio:2026,clasificacion:'TP',imagen:foto(13),musica:tracks[4].src,cancion:tracks[4].titulo,sinopsis:'Tres episodios de cariño, gratitud e ilusión, acompañados por una canción que lleva tu nombre.',creditos:[['Para','Joana'],['Con amor','Una dedicatoria para volver a ver']],episodios:[
 ep('Tu nombre en una canción','Un episodio para dedicarte tiempo y decirte que eres importante.',tracks[4],[
 [13,'Joana, hay algo especial en escuchar tu nombre','dentro de una canción dedicada a ti.'],['paisaje-05','Quise darle un espacio en este regalo.','Un lugar para detenernos y escuchar.'],[14,'Que cada imagen te recuerde','que este detalle fue pensado para ti.'],['paisaje-28','Con ganas de regalarte una sonrisa.','De acompañar un ratito tu día.'],['paisaje-18','No necesitas una fecha especial','para merecer palabras de cariño.'],[15,'Hoy te las regalo así:','con música, fotografías y ternura.'],['paisaje-11','Eres importante para mí, Joana.','Quiero que puedas sentirlo en este momento.'],['paisaje-29','Vuelve cuando quieras a esta canción.','Este pequeño espacio siempre lleva tu nombre.']]),
 ep('Cuidar lo que sentimos','La intención de hablar con cariño, escucharnos y darnos tiempo.',tracks[4],[
 [16,'Me gustaría cuidar lo que sentimos','en la forma de tratarnos cada día.'],['paisaje-19','Hacernos preguntas con interés.','Escuchar las respuestas con calma.'],['paisaje-08','Decir lo que necesitamos','sin olvidar la ternura.'],[17,'Encontrar tiempo para compartir.','Y respetar el tiempo que cada quien necesita.'],['paisaje-30','Que el cariño se traduzca en atención.','En esos detalles que hacen sentir compañía.'],['paisaje-20','Aprender a comprendernos mejor.','Hacer espacio para nuestras diferencias.'],[18,'Quiero que este amor nos haga bien.','Que podamos crecer sintiéndonos libres.'],['paisaje-09','Esa es mi intención contigo, Joana:','cuidar el cariño con palabras y con hechos.']]),
 ep('Los capítulos por venir','Una invitación a imaginar nuevas alegrías y seguir compartiendo.',tracks[4],[
 [19,'Todavía hay canciones por dedicar.','Fotografías por tomar y planes por imaginar.'],['paisaje-31','Me emociona pensar en las posibilidades.','En lo bonito que podemos construir con tiempo.'],['paisaje-21','Deseo que compartamos nuevas alegrías.','Y que sepamos acompañar nuestras metas.'],[20,'Que nunca nos falten motivos','para regalarnos una sonrisa sincera.'],['paisaje-32','Quiero seguir conociendo tus sueños.','Y contarte también los míos.'],['paisaje-22','Hacer lugar para lo sencillo.','Para la calma, para la risa, para estar.'],[21,'Joana, este regalo termina aquí.','Mis ganas de dedicarte cariño continúan.'],['paisaje-33','Ojalá el próximo capítulo nos encuentre','con ilusión y ternura para seguir compartiendo.']]) ]}
 ];
 c.extras=[{titulo:'Una luz propia',img:foto(3),texto:'Joana, deseo que siempre tengas espacio para ser tú.'},{titulo:'Amor en los detalles',img:foto(6),texto:'Escucharnos con atención y tratarnos con ternura.'},{titulo:'Gracias',img:foto(9),texto:'Por inspirarme estas palabras y este regalo.'},{titulo:'Lo que viene',img:foto(12),texto:'Sueños por imaginar, con respeto y cariño.'}];
 const carta=['Joana:',
 'Quise preparar este regalo para decirte, con calma, que eres importante para mí. A veces una canción o una fotografía encuentra la manera de expresar lo que cuesta resumir en un mensaje. Por eso reuní aquí imágenes y palabras que pudieras recorrer a tu ritmo, como un pequeño espacio de cariño dedicado a ti.',
 'Me gustaría que al verlo te sintieras querida. Que encontraras ternura en cada dedicatoria y que pudieras hacer una pausa para disfrutarla. Tu nombre tiene su lugar en esta pantalla y también en las ganas con las que imaginé este detalle.',
 'Quiero darte las gracias por inspirarme estas palabras. Por hacer que nazca en mí la intención de acercarme, de decir lo que siento y de regalarte algo que puedas volver a abrir. Ojalá estas fotografías te traigan una sonrisa y estas canciones te acompañen de una forma bonita.',
 'Deseo que el cariño también se note en lo cotidiano. En prestar atención cuando hablas, en preguntar cómo estás y escuchar de verdad. En encontrar tiempo para compartir y en respetar tus espacios. Me gustaría aprender cada día cómo acompañarte mejor, desde la paciencia y la honestidad.',
 'Quiero que tus sueños tengan espacio. Que puedas crecer, descubrir lo que deseas y avanzar hacia tus metas sintiéndote libre. Me ilusiona imaginar que podamos apoyarnos, celebrar los pequeños avances y comprendernos también cuando haga falta bajar el ritmo.',
 'Cuando pienso en lo que viene, deseo más conversaciones sin prisa, más motivos para reír y más momentos que nos haga ilusión guardar. Quizá nuevos lugares por descubrir o planes sencillos que se vuelvan especiales al compartirlos. Son deseos que me gustaría ir construyendo contigo, sin dejar de disfrutar el presente.',
 'Joana, quiero cuidar este sentimiento con palabras y con hechos. Que podamos hablar con sinceridad, tratarnos con respeto y mantener viva la curiosidad por conocernos. Que la ternura encuentre sitio incluso en los días ocupados y que tengamos voluntad para seguir aprendiendo.',
 'Si vuelves a este regalo otro día, ojalá encuentres el mismo mensaje: eres importante para mí y mereces cariño, atención y espacio para brillar. Gracias por inspirar esta dedicatoria. Hoy te regalo estas canciones, estas imágenes y la ilusión de seguir compartiendo contigo.\n\nCon amor.'].join('\n\n');
 c.final={titulo:'Joana, estas palabras son para ti',imagen:foto(20),sinopsis:'Cinco preguntas, una carta y un montaje con tus fotografías.',preguntas:['¿Qué sentiste al ver este regalo?','¿Qué fotografía te hizo sonreír más?','¿Qué canción te gustó escuchar aquí?','¿Qué te ilusiona que compartamos en el futuro?','¿Qué te gustaría decirme después de ver estas dedicatorias?'],carta:()=>carta};
 c.creditos=[['Para','Joana'],['Una dedicatoria','Amor, gratitud y sueños por compartir'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Con cariño','Para volver a ver cuando quieras']];
 c.postCreditos={imagen:foto(21),etiqueta:'LOS CAPÍTULOS CONTINÚAN',texto:'Joana, todavía hay mucho bonito por imaginar.',anuncio:'Que sigas brillando',subtitulo:'Con espacio para tus sueños y cariño para acompañarlos.',sorpresa:'Este regalo se queda aquí para ti. Vuelve a tus fotografías, escucha una canción y recuerda cuánto cariño llevan estas palabras.'};
})();
