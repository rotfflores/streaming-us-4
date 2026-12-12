(() => {
 const c=window.TDN, f=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`, vp=n=>`assets/fotos/video-${String(n).padStart(2,'0')}.webp`;
 const tracks=[['Can’t Help Falling in Love — Elvis Presley','cant-help-falling-in-love'],['Just The Way You Are — Bruno Mars','just-the-way-you-are'],['Your Song — Rita Ora','your-song'],['You & I — One Direction','you-and-i'],['Lover — Taylor Swift','lover']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}.mp3`}));
 Object.assign(c.pareja,{nombreA:'Mario',nombreB:'Laura',nombreCompletoA:'Mario González',nombreCompletoB:'Laura Fajardo',apodos:['Laura','Mi amor'],apodo:'Laura',fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:'Can’t Help Falling in Love',artista:'Elvis Presley',viajes:[],dificiles:[],anecdota:'Nuestra pedida de mano, la boda y los recuerdos que seguimos guardando.',culpableAnecdota:2,gustosB:[],suenos:['Cuidar nuestro amor con hechos','Escucharte y acompañarte mejor','Compartir la vida contigo'],mensajeFinal:'Laura, te amo muchísimo. Perdóname si he fallado en algo. Eres el amor de mi vida y quiero estar contigo para siempre. Quiero escucharte, aprender y demostrarte con hechos lo importante que eres para mí.'});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:f(10),perfilPareja:f(9),t0:vp(1),t1:vp(2),t2:f(7),t3:f(8),t4:vp(16),t5:f(11),t6:vp(17),t7:f(5),final:f(9),puzzle:f(7),puzzle2:f(9),postCreditos:f(10)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:tracks[0].src,videoFinal:'assets/video/cierre.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,password:'laura',passwordAliases:[],pistaPassword:'Tu nombre, en minúsculas.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'529711608348',email:'',endpoint:''});
 Object.assign(c.sitio,{titulo:'Siempre contigo',url:'https://streaming-us-4.rotfstudio.com/mario-laura/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, recuerdos y una vida por compartir',heroTag:'DE MARIO PARA LAURA',heroTop:'Eres el amor de mi vida',sinopsis:'Nuestra pedida de mano, la boda, las vacaciones y los momentos que merecen volver a sentirse. Laura, te amo muchísimo. Este regalo guarda mis recuerdos contigo y mis ganas de seguir a tu lado para siempre.',generos:['Romance','Nuestra historia','Para siempre'],filaRecomendada:'Los recuerdos que nos unen'});
 const text=(...texto)=>({texto:texto.join('\n')}), photo=(n,...texto)=>({img:f(n),texto}), video=(n,...texto)=>({video:`assets/video/video-${String(n).padStart(2,'0')}.mp4`,poster:vp(n),texto});
 const ep=(titulo,descripcion,track,duracion,escenas)=>({titulo,descripcion,duracion,musica:track.src,cancion:track.titulo,escenas,interaccion:null,recompensa:''});
 const film=(num,titulo,imagen,track,sinopsis,duracion,escenas)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen,musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','Laura Fajardo'],['Con todo mi amor','Mario González'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,duracion,escenas)]});
 c.temporadas=[
 film(0,'La promesa de estar contigo',vp(1),tracks[0],'Nuestra pedida de mano: un recuerdo que guarda la emoción de elegir una vida juntos.',96,[
 text('Laura, hay recuerdos que me hacen volver','a lo más profundo de lo que siento por ti.'),
 text('Nuestra pedida de mano es uno de ellos.','La emoción de querer compartir la vida contigo.'),
 video(1,'Cuando miro este momento, recuerdo lo que deseo:','caminar a tu lado y cuidar nuestro amor.'),
 text('Ese deseo sigue vivo en mí.','Quiero estar contigo para siempre.'),
 text('Sé que una promesa necesita hechos.','Atención, paciencia y ganas de escucharte.'),
 text('Por eso hoy quiero decirte algo sencillo:','eres el amor de mi vida, Laura.'),
 text('Gracias por ser parte de esta historia.','Por todo lo que significa para mí tenerte cerca.'),
 text('Que esta promesa siga encontrando su lugar','en la manera en que te quiero cada día.')]),
 film(1,'El sí que llevo en el corazón',vp(2),tracks[4],'La boda y los recuerdos que la acompañan. Una dedicatoria a nuestro compromiso y a las ganas de cuidarlo.',104,[
 text('Nuestra boda tiene un lugar especial','entre los recuerdos que guardo contigo.'),
 video(2,'Hay instantes que pasan muy rápido','y se quedan para siempre en el corazón.'),
 text('Hoy quiero mirar lo vivido con gratitud.','Recordar por qué me ilusiona compartir la vida contigo.'),
 video(3,'Estos recuerdos tienen tu nombre, Laura.','Y mi cariño al volver a vernos juntos.'),
 text('Quiero que nuestro compromiso se sienta','en los detalles de todos los días.'),
 video(4,'En el tiempo que nos dedicamos.','En la forma en que aprendemos a cuidarnos.'),
 text('Si he fallado en algo, quiero pedirte perdón.','Y estar dispuesto a escuchar lo que necesites decirme.'),
 text('Te amo muchísimo.','Deseo seguir construyendo una vida contigo.')]),
 film(2,'Contigo, cualquier destino',f(7),tracks[1],'Nuestras vacaciones: el mar, los paseos y las sonrisas que guardamos. Mi lugar favorito sigue siendo cerca de ti.',166,[
 photo(1,'Laura, estas vacaciones guardan algo muy bonito:','el tiempo que pudimos compartir.'),
 video(5,'El mar se vuelve un recuerdo distinto','cuando puedo vivirlo contigo.'),
 photo(2,'Me gusta volver a estas fotografías','y pensar en lo valioso de estar juntos.'),
 video(6,'Hay momentos para divertirnos,','para soltarnos y disfrutar lo que tenemos enfrente.'),
 video(7,'Quiero seguir descubriendo contigo','motivos para sorprendernos.'),
 photo(3,'Gracias por los paseos y las sonrisas.','Por formar parte de estos recuerdos.'),
 video(8,'A veces una pausa, el agua y tu compañía','son suficientes para guardar un día bonito.'),
 photo(4,'Estas fotos conservan a quienes nos acompañaron.','Y un pedacito de lo que vivimos.'),
 video(9,'Me gusta pensar en todo lo que aún podemos conocer.','Como un deseo que me ilusiona compartir contigo.'),
 video(10,'Quiero que tengamos más momentos así:','tiempo para disfrutar y sentirnos cerca.'),
 photo(5,'Sin prisas por llegar a otro lugar.','Con ganas de estar presentes.'),
 video(11,'Me quedo con la alegría de vivir cosas juntos.','Con la emoción de seguir creando recuerdos.'),
 photo(6,'Las fotografías guardan un instante.','Lo que siento por ti va mucho más allá de ellas.'),
 video(12,'Quisiera regalarte más días felices.','Más conversaciones y más tiempo para nosotros.'),
 video(13,'Porque estar cerca de ti','sigue siendo una de mis mayores alegrías.'),
 video(14,'Que el camino nos encuentre con ganas','de acompañarnos y cuidarnos mejor.'),
 photo(7,'Laura, gracias por estas vacaciones.','Mi lugar favorito sigue siendo a tu lado.')]),
 film(3,'Celebrar lo nuestro',f(8),tracks[2],'Nuestro aniversario, los detalles y el cariño que merece celebrarse. Un recordatorio de cuánto significas para mí.',96,[
 text('No necesito contar los días','para saber lo importante que eres en mi vida.'),
 photo(8,'Nuestro aniversario guarda detalles','que hoy me gusta volver a mirar.'),
 text('Quiero celebrar lo que sentimos.','Hacerle espacio al cariño y a la gratitud.'),
 video(15,'Un detalle puede decir muchas cosas.','Hoy el mío quiere decirte: te amo muchísimo.'),
 photo(9,'Gracias por compartir tu vida conmigo.','Por todo lo que despierta en mí estar cerca de ti.'),
 text('No quiero esperar una ocasión especial','para hacerte sentir querida y valorada.'),
 photo(10,'Laura, eres el amor de mi vida.','Deseo acompañarte con más atención y más ternura.'),
 text('Que siempre encontremos razones para celebrar','y maneras de cuidar lo que nos une.')]),
 {num:4,tipo:'serie',titulo:'Lo que quiero cuidar contigo',anio:2026,clasificacion:'TP',imagen:vp(16),musica:tracks[3].src,cancion:tracks[3].titulo,sinopsis:'Tres capítulos para nuestros recuerdos, lo que adoras y la alegría de celebrar tu vida. Una serie sobre agradecer, aprender y seguir juntos.',creditos:[['Una dedicatoria de','Mario González'],['Para','Laura Fajardo']],episodios:[
 ep('Recuerdos que me acercan a ti','Los momentos que guardamos y las palabras que quiero acompañar con hechos.',tracks[3],96,[
 text('Hay recuerdos que me hacen sonreír','y otros que me invitan a pensar en lo que quiero cuidar.'),
 video(16,'Laura, volver a mirarnos juntos','me recuerda cuánto significa para mí nuestra historia.'),
 text('Te amo muchísimo.','Y quiero que puedas sentirlo en mi manera de tratarte.'),
 text('Perdóname si he fallado en algo.','Quiero escuchar cómo te has sentido y aprender de ello.'),
 text('No quiero que estas palabras se queden en una pantalla.','Quiero acompañarlas con atención y con hechos.'),
 text('Gracias por los recuerdos que hemos compartido.','Por cada momento que hoy vuelve a mi corazón.'),
 text('Deseo que podamos hablar con sinceridad.','Con paciencia para comprendernos.'),
 text('Eres el amor de mi vida.','Quiero seguir creando recuerdos contigo.')]),
 ep('Lo que adoras también importa','Una dedicatoria a lo que ocupa un lugar especial en tu corazón y a mi deseo de acompañarte.',tracks[2],86,[
 text('Laura, amar también es poner atención','a lo que hace brillar los ojos de la otra persona.'),
 photo(11,'Esta imagen guarda algo de lo que adoras.','Quiero darle un lugar especial en este regalo.'),
 text('Me importa lo que te alegra.','Lo que te conmueve y lo que deseas cuidar.'),
 text('Quiero escucharte con más calma.','Conocer mejor lo que necesitas y lo que sueñas.'),
 text('Que tus metas tengan su propio espacio.','Y que encuentres en mí ganas de acompañarte.'),
 text('Quiero aprender a demostrarte mi amor','de maneras que también sean importantes para ti.'),
 text('Mi deseo es construir contigo','una vida con cariño, confianza y respeto.'),
 text('Porque te amo a ti, Laura.','Y quiero cuidar lo que es valioso para tu corazón.')]),
 ep('Celebrar tu vida','Tu cumpleaños y mi deseo de verte feliz, acompañarte y compartir muchos capítulos más.',tracks[4],96,[
 text('Hay una celebración que siempre merece cariño:','la de tu vida, Laura.'),
 text('Tu cumpleaños me da otro motivo','para agradecer que estés en la mía.'),
 video(17,'Este recuerdo guarda la alegría de celebrarte.','Hoy quiero acompañarlo con todo mi amor.'),
 text('Deseo que tengas motivos para sonreír.','Tiempo para ti y para lo que te hace bien.'),
 text('Que puedas seguir descubriendo tus propias metas.','Y sentirte acompañada mientras las persigues.'),
 text('Me ilusiona compartir más celebraciones contigo.','Más días sencillos y más momentos que recordar.'),
 text('Quiero estar a tu lado para siempre.','Y cuidar con hechos el lugar que tengo en tu vida.'),
 text('Laura, eres el amor de mi vida.','Con todo mi amor, Mario.')]) ]}
 ];
 c.temporadas[0].episodios[0].videoCompleto={src:'assets/video/pedida-completa.mp4',poster:vp(1),duracion:188.290612};
 c.temporadas[2].episodios[0].videoCompleto={src:'assets/video/vacaciones-completas.mp4',poster:vp(10),duracion:356.403878};
 c.media.videoFinal='assets/video/pedida-completa.mp4';
 c.extras=[{titulo:'Una promesa',img:vp(1),texto:'La pedida de mano y mis ganas de compartir la vida contigo.'},{titulo:'Nuestra boda',img:vp(2),texto:'El compromiso que deseo cuidar todos los días.'},{titulo:'Nuestros viajes',img:f(7),texto:'Los recuerdos de nuestras vacaciones.'},{titulo:'Celebrarte',img:vp(17),texto:'Tu vida merece todo mi cariño.'}];
 const carta=['Laura:',
 'Quise reunir nuestra pedida de mano, la boda, las vacaciones y esos recuerdos que nos devuelven un pedacito de nuestra historia. Al verlos, hay algo que siento con mucha claridad: te amo muchísimo. Eres el amor de mi vida y quiero estar contigo para siempre.',
 'La pedida de mano me hace pensar en la ilusión de compartir una vida contigo. Nuestra boda me recuerda que esa ilusión también necesita compromiso, atención y cuidado. Quiero que lo que un día expresamos encuentre su lugar en los detalles de cada día, en el tiempo que nos dedicamos y en la forma en que nos escuchamos.',
 'También quiero pedirte perdón si he fallado en algo. Si alguna de mis palabras o acciones te ha dolido, quiero escucharte y entenderlo. Tus sentimientos merecen respeto. Deseo aprender de mis errores y demostrarte con hechos que me importa cuidar nuestra relación. No te pido que respondas de una forma determinada: quiero que puedas decirme lo que sientes con libertad.',
 'Gracias por lo que hemos compartido. Por los recuerdos de nuestras vacaciones, por las fotografías que guardan sonrisas y por esos instantes que vuelven a emocionarme cuando los miro. Me gusta pensar que detrás de cada imagen hubo un tiempo que vivimos y que hoy forma parte de lo que llevo en el corazón.',
 'Quiero hacer espacio para lo que adoras, para lo que te preocupa y para lo que te ilusiona. Deseo escucharte con más calma, conocer mejor tus metas y encontrar maneras de acompañarte que te hagan bien. Quiero que te sientas querida, valorada y respetada a mi lado.',
 'Cuando pienso en nuestro futuro, me ilusionan las cosas grandes y también las pequeñas: compartir más recuerdos, tener conversaciones sinceras, celebrar tus alegrías y aprender a atravesar los días difíciles con paciencia. Son deseos que nacen de mí, ganas de construir una vida contigo y de seguir descubriendo juntos cómo queremos vivirla.',
 'Tu cumpleaños, nuestro aniversario y cada recuerdo de este regalo tienen algo en común: me dan otra oportunidad de agradecer que seas parte de mi vida. No quiero esperar una fecha para recordarte cuánto te amo. Quiero que puedas encontrar ese cariño también en lo cotidiano.',
 'Laura, gracias por leer estas palabras y recorrer nuestra historia. Te amo muchísimo. Perdóname si he fallado en algo. Eres el amor de mi vida y mi deseo es estar contigo para siempre, cuidando nuestro amor un día a la vez.\n\nCon todo mi amor,\nMario González.'].join('\n\n');
 c.final={titulo:'Laura, de mi corazón al tuyo',imagen:f(9),sinopsis:'Cinco preguntas para escucharte, una carta de amor y un recuerdo especial de nuestra pedida de mano.',preguntas:['¿Qué sentiste al recorrer nuestros recuerdos?','¿Qué momento de nuestra historia guardas con más cariño?','¿Qué te gustaría que escuchara y comprendiera mejor de ti?','¿Qué te ilusiona que construyamos juntos?','¿Qué quisieras decirme después de ver este regalo?'],carta:()=>carta};
 c.creditos=[['Para','Laura Fajardo'],['Con todo mi amor','Mario González'],['Nuestra historia','Una promesa, recuerdos y ganas de seguir juntos'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Mi deseo','Estar contigo para siempre']];
 c.postCreditos={imagen:f(10),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Laura, eres el amor de mi vida.',anuncio:'Siempre contigo',subtitulo:'Con cariño, paciencia y ganas de cuidarnos.',sorpresa:'Te amo muchísimo. Quiero seguir compartiendo la vida contigo y demostrarte mi amor con hechos. Con todo mi amor, Mario.'};
})();
