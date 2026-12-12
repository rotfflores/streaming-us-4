(() => {
 const c=window.TDN,tracks=window.ANA_TRACKS;
 const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const paisaje=n=>`assets/ambiente/${n}.webp`;
 const sol={img:'assets/ambiente/atardecer.mp4',poster:paisaje('atardecer')};
 const mar={img:'assets/ambiente/olas.mp4',poster:paisaje('olas')};
 c.pareja={nombreA:'Tu compañero de vida',nombreB:'Ana Lizeth',nombreCompletoB:'Ana Lizeth Jabalera Campos',apodos:['Ana Lizeth','Ana'],apodo:'Ana Lizeth',fechaInicio:'',fechaCodigo:'',anioInicio:'',anios:0,aniosManual:0,ciudad:'',primeraCita:'',cancion:'Que Me Alcance La Vida',artista:'Sin Bandera',viajes:[],dificiles:[],anecdota:'A pesar de tus dos trabajos, te diste tiempo para invitarnos a cenar y regalarnos un rato inolvidable.',culpableAnecdota:2,gustosB:[],suenos:['Renovar nuestros votos','Compartir lo mejor de nosotros con nuestros hijos','Lograr nuestras metas de la mano de Dios'],mensajeFinal:'Quiero seguir compartiendo la vida contigo, con nuestros hijos y de la mano de Dios.'};
 c.fotos={hero:'assets/fotos/hero.webp',perfilB:foto(13),perfilPareja:foto(18),t0:foto(4),t1:foto(30),t2:foto(6),t3:foto(11),t4:foto(1),t5:foto(48),t6:foto(24),t7:foto(54),final:foto(18),puzzle:foto(18),puzzle2:foto(11),postCreditos:foto(54)};
 c.media={intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/nuestros-votos.mp4',audioRemitente:''};
 c.acceso={demo:false,password:'ana',pistaPassword:'Tu primer nombre, en minúsculas.',estreno:''};
 c.notificacion={whatsapp:'526271047029',email:'',endpoint:''};
 c.sitio={titulo:'De la mano de Dios',url:'https://streaming-us-4.rotfstudio.com/ana-lizeth/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, familia y fe',heroTag:'PARA ANA LIZETH',heroTop:'La mujer que saca lo mejor de mí',sinopsis:'Ana Lizeth, me haces sentir amado y respetado. En este mes de aniversario quiero renovar nuestros votos, seguir compartiendo lo mejor de nosotros con nuestros hijos y cumplir nuestros sueños, de la mano de Dios.',generos:['Nuestra historia','Familia','Un amor que se renueva'],filaRecomendada:'Todo lo que significas para mí'};
 const scenes=rows=>rows.map(([m,...texto])=>typeof m==='number'?{img:foto(m),texto}:typeof m==='string'?{img:paisaje(m),texto}:{...m,texto});
 const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:80,musica:tracks[track].src,cancion:tracks[track].titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:tracks[track].src,cancion:tracks[track].titulo,top10:num<5,sinopsis,creditos:[['Protagonista','Ana Lizeth'],['Una dedicatoria','Con todo mi amor'],['Banda sonora',tracks[track].titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
 c.temporadas=[
 film(0,'Ana Lizeth, mi razón',4,0,'Tu belleza me enamora. Tu forma de amar, respetar y acompañarme hace que quiera ser mejor cada día.',[
 [4,'Ana Lizeth, hay una persona incomparable en mi vida.','Esa persona eres tú.'],
 [13,'Me encanta tu belleza al natural.','Pero lo que despiertas en mí va mucho más allá de una fotografía.'],
 [14,'Me haces sentir amado y respetado.','Contigo encuentro motivos para sacar lo mejor de mí.'],
 [31,'Hasta una canción tiene tu nombre.','Y yo tengo mil razones para agradecer que estés en mi vida.']]),
 film(1,'El tiempo que nos regalas',30,1,'Una dedicatoria a tu esfuerzo y al cariño que nos das incluso en medio de tus dos trabajos.',[
 [30,'Veo el esfuerzo que haces cada día.','Tus dos trabajos, tu entrega y todo lo que llevas contigo.'],
 [8,'Por eso valoro tanto el tiempo que nos regalas.','Sé que detrás de cada encuentro hay una decisión de estar.'],
 ['cielo','Quiero que tú también encuentres descanso y cuidado.','Que mi compañía te abrace cuando el día pese.'],
 [39,'Gracias por hacer espacio para nosotros.','Quiero que sientas cuánto significas para mí.']]),
 film(2,'Una cena inolvidable',6,1,'A pesar de tus dos trabajos, nos invitaste a cenar. El mejor regalo fue el rato que compartimos.',[
 [3,'Hay un recuerdo al que quiero volver:','la cena a la que nos invitaste.'],
 [6,'A pesar de tus dos trabajos, te diste tiempo para nosotros.','Y nos regalaste un rato inolvidable.'],
 [16,'Lo que guardo no es solamente una mesa compartida.','Es el cariño que pusiste en reunirnos.'],
 [56,'Ese detalle me hizo sentir importante en tu vida.','Gracias, Ana Lizeth, por ese recuerdo tan bonito.']]),
 film(3,'Así me haces sentir',11,0,'Amado, respetado y con ganas de crecer: lo que tu presencia despierta en mí.',[
 [11,'A tu lado me siento amado.','Y quiero que tú también te sientas amada conmigo.'],
 [18,'Me haces sentir respetado.','Ese regalo tuyo merece mi atención y mi gratitud.'],
 [24,'Sacas lo mejor de mí.','Me inspiras a cuidar mis palabras, mis decisiones y nuestra compañía.'],
 [54,'Quiero seguir eligiéndote en lo cotidiano.','Con hechos que estén a la altura de lo que siento por ti.']]),
 film(4,'Lo mejor de nosotros',1,3,'Nuestros hijos forman parte del futuro que quiero seguir construyendo contigo.',[
 [1,'Cuando pienso en lo mejor de nosotros,','también pienso en nuestros hijos.'],
 [7,'Quiero que sigamos compartiendo la vida en su compañía.','Que encuentren amor en nuestra manera de tratarnos.'],
 [9,'Que cuidemos el tiempo que pasamos juntos.','Las conversaciones, las risas y los pequeños detalles.'],
 [15,'Nuestra familia merece lo mejor de los dos.','Me ilusiona seguir construyendo ese hogar contigo.']]),
 film(5,'Te volvería a elegir',48,2,'En este mes de aniversario tengo un deseo: renovar nuestros votos y elegirnos otra vez.',[
 [43,'En este mes de aniversario,','hay algo que quiero decirte con el corazón.'],
 [48,'Me encantaría renovar nuestros votos.','Volver a elegirnos con la vida que hoy compartimos.'],
 ['rosas','Que nuestras palabras se conviertan en cuidado.','En respeto, atención y ganas de seguir creciendo juntos.'],
 [sol,'Quiero seguir compartiendo lo mejor de los dos.','Contigo, con nuestros hijos y de la mano de Dios.']]),
 film(6,'Los sueños que nos esperan',24,1,'Una invitación a hablar de nuestras metas, apoyarnos y dar juntos el siguiente paso.',[
 [28,'Me ilusiona pensar en las metas que queremos lograr.','Y en los sueños que todavía podemos cumplir.'],
 [19,'Quiero escucharte y saber qué te hace ilusión.','Encontrar contigo la manera de acercarnos a eso.'],
 ['horizonte','Que cada paso tenga apoyo y paciencia.','Que podamos celebrar los avances y acompañar los días difíciles.'],
 [mar,'No necesito saber hoy todo lo que viene.','Quiero caminarlo contigo, con amor y con fe.']]),
 film(7,'Que Dios te bendiga siempre',54,3,'Mi agradecimiento por tu vida y mi deseo de seguir caminando contigo bajo la guía de Dios.',[
 [38,'Ana Lizeth, significas mucho para mí.','Eres una persona incomparable.'],
 [44,'Quiero que Dios te bendiga hoy y siempre.','Que encuentres paz, salud y motivos para sonreír.'],
 ['cielo','Le pido que nos dé sabiduría para cuidarnos.','Para hablar con amor y sostener lo que estamos construyendo.'],
 [sol,'Y que sigamos caminando de Su mano.','Con nuestros hijos, nuestras metas y este amor que quiero renovar.']]),
 {num:8,tipo:'serie',titulo:'Nuestra familia, nuestro lugar',anio:2026,clasificacion:'TP',imagen:foto(46),sinopsis:'Tres capítulos sobre el cariño que quiero cuidar contigo y la alegría de compartirlo con nuestros hijos.',creditos:[['Para','Ana Lizeth'],['Con amor','Tu compañero de vida']],episodios:[
 ep('El amor también cuida','El futuro que deseo para nosotros empieza por los cuidados pequeños de cada día.',3,[
 [25,'El amor también vive en cuidar.','En hacer espacio para lo que el otro necesita.'],
 [26,'Quiero que nuestra familia encuentre ternura.','Y que nosotros sigamos aprendiendo a dárnosla.'],
 [42,'Que haya tiempo para acompañar a nuestros hijos.','Para escucharlos y disfrutar lo que compartimos.'],
 [50,'Deseo que el cariño se sienta en casa.','En nuestra presencia y en la manera de hablarnos.']]),
 ep('En compañía de nuestros hijos','Quiero seguir compartiendo lo mejor de los dos con ellos.',1,[
 [35,'Nuestros hijos tienen un lugar en lo que sueño contigo.','Son parte de este camino que quiero cuidar.'],
 [40,'Me gustaría que sigamos creando momentos en familia.','Sin esperar a una ocasión extraordinaria.'],
 [46,'Que nuestra compañía tenga atención y alegría.','Que podamos disfrutar de estar presentes.'],
 [47,'Y que, al mirarnos, encuentren una razón para confiar en el amor.','Eso quiero construir a tu lado, Ana Lizeth.']]),
 ep('Recuerdos para volver','El álbum reúne imágenes distintas; mi deseo es que todavía nos queden muchas más.',2,[
 [49,'Cada imagen guarda algo que merece su lugar.','Me gusta poder volver a mirar este álbum contigo.'],
 [51,'El tiempo sigue y las fotografías se quedan.','Quiero que sigamos llenándolas de cariño.'],
 [52,'Que no se nos olvide compartir lo que sentimos.','Decir gracias, acercarnos y escucharnos.'],
 [55,'Todavía nos quedan páginas por escribir.','Deseo que las llenemos de tiempo juntos.']])]},
 {num:9,tipo:'serie',titulo:'Volver a decir sí',anio:2026,clasificacion:'TP',imagen:foto(18),sinopsis:'Gratitud, metas y fe: tres capítulos para renovar lo que quiero vivir contigo.',creditos:[['Para','Ana Lizeth'],['Nuestro camino','De la mano de Dios']],episodios:[
 ep('Gracias por elegirnos','Quiero detenerme a agradecer tu tiempo y lo que tu presencia significa para mí.',0,[
 [2,'Gracias por hacer un espacio para nosotros.','Por los momentos que nos acercan y nos hacen sonreír.'],
 [5,'Por poner cariño en los detalles.','Por las maneras en que me haces sentir amado.'],
 [12,'Quiero aprender a agradecerte también con hechos.','Con tiempo, atención y respeto.'],
 [17,'Que nunca tengas que adivinar lo mucho que vales para mí.','Quiero que puedas sentirlo a mi lado.']]),
 ep('También quiero dar lo mejor de mí','Lo que despiertas en mí merece convertirse en acciones que cuiden nuestra relación.',0,[
 [33,'Significas mucho en mi vida, Ana Lizeth.','Me haces querer sacar lo mejor de mí.'],
 [41,'Quiero asumir mi parte en lo que construimos.','Cuidar mi forma de escucharte y de acompañarte.'],
 [45,'Que podamos hablar de nuestras metas con confianza.','Y ayudarnos a dar los pasos que hagan falta.'],
 [37,'Que mi amor también sea una compañía que te haga bien.','Una presencia con la que puedas contar.']]),
 ep('Nuestro próximo sí','Quiero renovar nuestros votos y seguir viviendo lo mejor de nosotros con nuestros hijos y con Dios.',1,[
 ['rosas','Si hoy volvemos a decir sí,','quiero que sea con toda la gratitud de lo que siento.'],
 ['horizonte','Sí a seguir soñando contigo.','A escucharnos y trabajar por nuestras metas.'],
 [mar,'Sí a cuidar a nuestra familia.','A compartir lo mejor de los dos con nuestros hijos.'],
 [sol,'Y sí a seguir de la mano de Dios.','Ana Lizeth, me encantaría renovar nuestros votos contigo.']]) ]}
 ];
 c.extras=[{titulo:'Tu belleza al natural',img:foto(13),texto:'Me enamora mirarte y me conmueve lo que haces sentir.'},{titulo:'El regalo de tu tiempo',img:foto(6),texto:'Aquella cena significó mucho para mí.'},{titulo:'Nuestra familia',img:foto(46),texto:'Quiero seguir compartiendo lo mejor de nosotros con nuestros hijos.'},{titulo:'Un amor que se renueva',img:foto(54),texto:'Mis ganas de elegirte siguen aquí.'}];
 const carta=['Ana Lizeth:',
 'Hay una persona en mi vida que me hace sentir amado, respetado y capaz de sacar lo mejor de mí. Esa persona eres tú. Eres una mujer incomparable y quiero que este regalo te recuerde lo mucho que significas para mí.',
 'Me encanta tu belleza al natural. Hasta una canción tiene tu nombre, tan bella como tú. Pero hay algo que me llega todavía más hondo: tu manera de hacerme sentir querido y el lugar que nos das en tu vida.',
 'Pienso en aquella cena a la que nos invitaste. A pesar de tus dos trabajos, te diste tiempo para reunirnos y compartir un rato inolvidable. Ese detalle me hizo sentir importante para ti. Gracias por el esfuerzo, por tu compañía y por el cariño que pusiste en ese momento.',
 'También quiero reconocer todo lo que haces cada día. Deseo que encuentres descanso y cuidado, y quiero poner de mi parte para que mi compañía te haga bien. Que el amor que siento por ti se note en mi forma de escucharte, respetarte y estar presente.',
 'En este mes de aniversario me encantaría renovar nuestros votos. Volver a elegirnos con lo que somos hoy y con las ganas de seguir construyendo. Quiero que compartamos lo mejor de los dos en compañía de nuestros hijos, que cuidemos nuestra familia y hagamos espacio para disfrutarla.',
 'Me ilusiona pensar en nuestras metas y nuestros sueños. Quiero que podamos hablar de ellos con confianza, apoyarnos y celebrar cada paso. Y cuando algo cueste, deseo que recordemos que podemos escucharnos, tener paciencia y buscar juntos la manera de seguir.',
 'Sobre todo, quiero que sigamos caminando de la mano de Dios. Le pido que te bendiga hoy y siempre, que cuide tu vida y que nos dé sabiduría para amar con respeto y gratitud. Que nunca nos falten las ganas de cuidar lo que compartimos.',
 'Ana Lizeth Jabalera Campos, significas muchísimo para mí. Gracias por hacerme sentir amado. Gracias por sacar lo mejor de mí. Mi deseo es seguir compartiendo la vida contigo, con nuestros hijos y con Dios en nuestro camino.\n\nCon todo mi amor.'].join('\n\n');
 c.final={titulo:'Ana Lizeth, te volvería a elegir',imagen:foto(18),sinopsis:'Una carta para ti, cinco preguntas para escucharte y un montaje de nuestros recuerdos.',preguntas:['¿Qué sentiste al ver este regalo?','¿Qué recuerdo de nuestra familia te gustaría volver a vivir?','¿Cómo te gustaría que renováramos nuestros votos?','¿Qué meta o sueño te ilusiona compartir conmigo?','¿Qué quieres que cuidemos juntos, de la mano de Dios?'],carta:()=>carta};
 c.creditos=[['Para','Ana Lizeth Jabalera Campos'],['Con amor','Tu compañero de vida'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Nuestro motivo','El amor, nuestros hijos y la fe'],['Lo que viene','Renovar nuestros votos y seguir soñando juntos']];
 c.postCreditos={imagen:foto(54),etiqueta:'NUESTRO PRÓXIMO CAPÍTULO',texto:'Ana Lizeth, quiero seguir compartiendo lo mejor de nosotros.',anuncio:'Volver a decir sí',subtitulo:'Con nuestros hijos y de la mano de Dios.',sorpresa:'¿Renovamos nuestros votos? Me encantaría volver a elegirte.'};
})();
