(() => {
 const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const tracks=[['Amor de antes — Grupo Firme y Herencia de Grandes','amor-de-antes'],['Sé que te amo — Los Temerarios','se-que-te-amo'],['No es mi culpa (Remix) — Jessi Uribe y Anderson Raura','no-es-mi-culpa'],['Eres mi sueño — Septeto Acarey','eres-mi-sueno'],['Te amo — SHÉ','te-amo']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}-climax.mp3`}));
 Object.assign(c.pareja,{nombreA:'Con amor',nombreB:'Mi Reyna SCR',nombreCompletoA:'',nombreCompletoB:'Mi Reyna SCR',apodos:['Mi Reyna','Mi amor'],apodo:'Mi Reyna',fechaInicio:'',anioInicio:'',anios:1,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:'Amor de antes',artista:'Grupo Firme y Herencia de Grandes',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:[],suenos:['Cuidar nuestro amor con detalles','Acompañarnos en nuestras metas','Crear nuevos recuerdos'],mensajeFinal:'Mi Reyna, quiero que estas canciones y fotografías te recuerden cuánto te amo. Gracias por ser parte de mi vida. Deseo que sigamos construyendo un amor lleno de respeto, ternura y ganas de estar cerca.'});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(11),perfilPareja:foto(22),t0:foto(1),t1:foto(7),t2:foto(13),t3:foto(19),t4:foto(25),t5:foto(27),t6:foto(29),t7:foto(30),final:foto(16),puzzle:foto(22),postCreditos:foto(28)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:tracks[0].src,videoFinal:'assets/video/mi-reyna-mi-amor.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,password:'reyna',passwordAliases:[],pistaPassword:'La palabra con la que empieza tu dedicatoria, en minúsculas.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'527297590633',email:'',endpoint:''});
 Object.assign(c.sitio,{titulo:'Mi Reyna, mi amor',url:'https://streaming-us-4.rotfstudio.com/mi-reyna-scr/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, gratitud y sueños por compartir',heroTag:'UNA DEDICATORIA PARA MI REYNA SCR',heroTop:'Tú, yo y todo lo que siento',sinopsis:'Mi Reyna SCR: este rincón guarda nuestras fotografías, cinco canciones y muchas formas de decirte te amo. Cuatro películas y una serie para mirarte con cariño, agradecer tu presencia y soñar con lo que viene.',generos:['Romance','Recuerdos','Para ti'],filaRecomendada:'Cada capítulo lleva tu nombre'});
 const scene=([n,...texto])=>typeof n==='number'?{img:foto(n),poster:foto(n),texto}:n.startsWith('v:')?{video:`assets/ambiente/${n.slice(2)}.mp4`,poster:`assets/ambiente/${n.slice(2)}-poster.webp`,texto}:{img:`assets/ambiente/${n}.webp`,texto};
 const ep=(titulo,descripcion,track,rows,duracion=106)=>({titulo,descripcion,duracion,musica:track.src,cancion:track.titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','Mi Reyna SCR'],['Protagonistas','Tú y yo'],['Con todo mi cariño','Este regalo es para ti'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
 c.temporadas=[
 film(0,'Un amor para cuidarlo',1,tracks[0],'Una dedicatoria al cariño que se demuestra con tiempo, atención y pequeños detalles.',[
 [1,'Mi Reyna, hay palabras que quiero decirte','sin esperar a que llegue una fecha especial.'],
 [2,'Te amo.','Y quiero encontrar maneras de que puedas sentirlo.'],
 ['cielo','Deseo un amor que tenga tiempo para escucharnos.','Que encuentre espacio incluso en los días más ocupados.'],
 [3,'Al mirar estas fotografías pienso en lo valioso','que es compartir una parte de la vida contigo.'],
 [4,'Quiero cuidarte en los detalles.','Preguntarte cómo estás y escuchar tu respuesta.'],
 ['v:atardecer','Hacer del cariño algo cotidiano.','Una palabra amable, una llamada, un momento para acercarnos.'],
 [5,'Mi Reyna, deseo que podamos hablarnos con ternura.','Que el respeto acompañe siempre lo que sentimos.'],
 [6,'Este primer capítulo lleva una intención:','seguir dándole tiempo y cuidado a nuestro amor.']]),
 film(1,'Todo lo que siento por ti',7,tracks[1],'Fotografías y palabras para expresar lo que a veces cuesta decir en voz alta.',[
 [7,'A veces una fotografía me ayuda','a encontrar las palabras que me faltan.'],
 [8,'Vuelvo a mirarte y quiero decirte','que ocupas un lugar muy especial en mi vida.'],
 ['mar','Me gustaría que este amor también se sintiera como calma.','Un espacio para hablar con confianza.'],
 [9,'Que podamos compartir lo que nos ilusiona','y escuchar con paciencia lo que nos preocupa.'],
 [10,'Te amo, Mi Reyna.','Estas palabras son para ti, una vez más.'],
 ['v:olas','Hay sentimientos que merecen decirse despacio.','Sin prisas, con la atención puesta en la otra persona.'],
 [11,'Quiero que sepas cuánto te valoro.','Que mi cariño encuentre palabras y también acciones.'],
 [12,'Si una canción pudiera acercarme a ti,','dejaría aquí un abrazo entre cada nota.']]),
 film(2,'Gracias por estar en mi vida',13,tracks[2],'Un momento para agradecer tu presencia y expresar el deseo de acompañarte con cariño.',[
 [13,'Hoy quiero detenerme un momento','para dedicarte una palabra sencilla: gracias.'],
 [14,'Gracias por ser parte de mi vida.','Por inspirarme este detalle y estas ganas de escribirte.'],
 ['v:atardecer','Quiero aprender a agradecer más seguido.','A reconocer el valor de los gestos pequeños.'],
 [15,'Estas imágenes me invitan a mirar con cariño','lo que significa tenerte en mi corazón.'],
 [16,'Deseo que te sientas valorada.','Que nunca falte respeto en mi manera de quererte.'],
 ['cielo','Quiero acompañarte en lo que te ilusiona.','Escuchar tus metas y celebrar tus alegrías.'],
 [17,'Que podamos cuidarnos con paciencia,','sin dejar de ser quienes somos.'],
 [18,'Mi Reyna, recibe este regalo como una forma','de agradecer tu presencia y abrazarte con palabras.']]),
 film(3,'Lo que sueño contigo',19,tracks[3],'Deseos para el futuro: acompañarnos, crecer y seguir creando momentos que queramos recordar.',[
 [19,'Pensar en el futuro contigo','me llena de ganas de seguir construyendo.'],
 [20,'Me ilusiona imaginar más tiempo para compartir.','Más conversaciones y motivos para sonreír.'],
 ['v:olas','Quiero conocer lo que sueñas.','Escucharte y descubrir cómo puedo acompañarte.'],
 [21,'Que tus metas tengan un lugar importante.','Que podamos celebrar cada paso, por pequeño que parezca.'],
 [22,'Deseo que cuidemos la cercanía.','Que sigamos encontrando maneras de decirnos te amo.'],
 ['atardecer','Me gustaría descubrir nuevos lugares contigo.','Y disfrutar también de un día sencillo a tu lado.'],
 [23,'Que haya espacio para aprender y crecer.','Para conversar cuando pensemos diferente.'],
 [24,'Mi Reyna, estos son mis deseos para lo que viene:','un amor con respeto, ternura y ganas de seguir.']]),
 {num:4,tipo:'serie',titulo:'Mi Reyna: de corazón',anio:2026,clasificacion:'TP',imagen:foto(25),musica:tracks[4].src,cancion:tracks[4].titulo,sinopsis:'Tres capítulos breves: lo que quiero decirte, la manera en que deseo cuidarte y los recuerdos que me ilusiona crear contigo.',creditos:[['Para','Mi Reyna SCR'],['La historia continúa','Un día y un detalle a la vez']],episodios:[
 ep('Una canción para ti','Una pausa para decirte te amo y dedicarte estas imágenes con todo mi cariño.',tracks[4],[
 [25,'Mi Reyna SCR, esta canción es para ti.','Quiero que la escuches como una dedicatoria.'],
 ['cielo','Cada persona tiene su manera de expresar amor.','Hoy elegí fotografías, música y palabras.'],
 ['v:atardecer','Quise hacer un espacio donde puedas volver','cuando tengas ganas de sentir este abrazo.'],
 [26,'Un regalo que lleva tu nombre','y mis ganas de recordarte cuánto te amo.'],
 ['mar','Cierra los ojos un instante y escucha.','Hay mucho cariño esperando entre estas notas.'],
 ['atardecer','Ojalá este capítulo te regale una sonrisa.','Esa es la intención con la que lo dedico a ti.']],76),
 ep('Cuidarnos en lo pequeño','Intenciones para hacer del cariño una presencia cotidiana, atenta y respetuosa.',tracks[1],[
 [27,'Quiero que nuestro amor encuentre lugar','en los detalles de cada día.'],
 ['mar','En preguntarnos cómo estamos.','En escuchar sin apresurarnos a responder.'],
 ['v:olas','En hablar con sinceridad.','En darnos tiempo para entender lo que sentimos.'],
 [28,'En hacer espacio para nuestras alegrías','y acompañarnos cuando algo nos preocupe.'],
 ['cielo','Deseo que podamos ser un buen equipo,','respetando los sueños y el espacio de cada quien.'],
 ['atardecer','Mi Reyna, quiero cuidar lo que siento por ti.','Una palabra y un gesto a la vez.']],76),
 ep('Nuestros próximos recuerdos','Una invitación a seguir compartiendo tiempo, sueños y momentos por fotografiar.',tracks[3],[
 [29,'Todavía hay muchas fotografías por tomar.','Y momentos por disfrutar antes de guardarlos.'],
 ['v:atardecer','Me ilusiona imaginar lo que viene.','Sin escribir de antemano cada paso del camino.'],
 ['cielo','Quiero que podamos elegir nuestros planes juntos.','Escuchar lo que desea cada uno.'],
 [30,'Hacer tiempo para estar cerca.','Celebrar las pequeñas cosas que nos hagan felices.'],
 ['v:olas','Que el futuro tenga conversaciones, risas y ternura.','Y ganas de seguir aprendiendo a querernos.'],
 ['mar','Mi Reyna SCR, gracias por inspirar este regalo.','Te amo, y deseo seguir creando recuerdos contigo.']],76)]}
 ];
 c.extras=[{titulo:'Mi Reyna, te amo',img:foto(10),texto:'Una dedicatoria que nace del corazón.'},{titulo:'Gracias por tu presencia',img:foto(17),texto:'Quiero que te sientas valorada y querida.'},{titulo:'Cuidar los detalles',img:foto(22),texto:'Tiempo, atención y cariño para nuestro amor.'},{titulo:'Lo que viene',img:foto(28),texto:'Me ilusiona seguir creando recuerdos contigo.'}];
 const carta=['Mi Reyna SCR:',
 'Quise dedicarte este rincón para decirte algo que merece tiempo y atención: te amo. Entre nuestras fotografías y estas canciones hay una intención muy sencilla, que puedas sentir el cariño con el que preparé cada palabra. Ojalá al recorrerlo encuentres una sonrisa, una emoción bonita y una manera de sentirme cerca.',
 'A veces cuesta poner en palabras todo lo que una persona significa. Por eso elegí hacerlo de varias formas: con música, con imágenes y con pequeños capítulos. Cada uno guarda algo que quiero expresarte: cuánto te valoro, cuánto agradezco tu presencia y las ganas que tengo de cuidar nuestro amor.',
 'Gracias por ser parte de mi vida, Mi Reyna. Quiero aprender a agradecerte con más frecuencia. Que el cariño no se quede solamente en una pantalla, que también tenga lugar en una conversación, en el tiempo que nos dedicamos y en los gestos con los que nos acompañamos.',
 'Deseo que puedas sentirte escuchada y respetada. Que tengamos confianza para decir lo que nos alegra y lo que nos preocupa, para hablar con sinceridad y para entendernos con paciencia. Quiero seguir aprendiendo cómo quererte de una manera que te haga bien.',
 'Me ilusiona pensar en lo que podemos construir. Quiero conocer tus sueños y acompañarte en tus metas, celebrar tus pasos y hacer espacio para que ambos sigamos creciendo. Me gustaría que nuestros planes nacieran de escucharnos y de elegir juntos lo que deseamos vivir.',
 'También sueño con las cosas sencillas: tiempo sin prisa, una conversación que se alarga, una canción que queremos volver a escuchar, más fotografías por tomar. Deseo que sepamos disfrutar esos momentos y reconocer todo el cariño que cabe en ellos.',
 'Este regalo es una invitación a detenernos un poquito, mirar lo que sentimos y darle un lugar especial. Puedes volver a estas canciones cuando quieras. Aquí encontrarás una dedicatoria pensada para ti y las palabras que hoy quiero dejarte por escrito.',
 'Mi Reyna SCR, gracias por inspirarme este detalle. Te amo. Deseo que sigamos cuidándonos con respeto, ternura y ganas de compartir la vida. Que nunca nos falten palabras amables ni motivos para acercarnos.\n\nCon todo mi amor.'].join('\n\n');
 c.final={titulo:'Mi Reyna, una carta para ti',imagen:foto(16),sinopsis:'Tu turno de escribir: cinco preguntas, una carta de amor y un montaje de nuestras fotografías.',preguntas:['¿Qué sentiste al ver este regalo?','¿Qué fotografía te hizo sonreír y por qué?','¿Qué detalle te hace sentir más querida?','¿Qué sueño o plan te gustaría que compartiéramos?','¿Qué te gustaría decirme al terminar esta dedicatoria?'],carta:()=>carta};
 c.creditos=[['Para','Mi Reyna SCR'],['Protagonistas','Tú y yo'],['En cada capítulo','Amor, gratitud y ganas de cuidarnos'],['Banda sonora','Cinco canciones dedicadas a ti'],['Con todo mi amor','Este regalo es para ti']];
 c.postCreditos={imagen:foto(22),etiqueta:'LOS PRÓXIMOS CAPÍTULOS',texto:'Mi Reyna, todavía hay muchos recuerdos por crear.',anuncio:'Seguir compartiendo',subtitulo:'Con tiempo, respeto y todo mi cariño.',sorpresa:'Ojalá sigamos encontrando formas de acercarnos, de escucharnos y de disfrutar lo que construyamos juntos. Este regalo siempre será una manera de decirte: te amo.'};
})();
