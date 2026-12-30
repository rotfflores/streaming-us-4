window.TDN = (() => {
  const foto = n => 'assets/fotos/'+n+'.webp';
  const temas = ['Can’t Help Falling in Love · Elvis Presley','Marry You · Bruno Mars','Lover · Taylor Swift','A Thousand Years · Christina Perri'];
  const musica = temas.map((_,i)=>'assets/audio/'+i+'.mp3');
  function pieza(titulo,descripcion,cancion,a,clip,b,paisaje,lineas){
    const recursos=[foto(a),'assets/video/'+clip+'.mp4',foto(paisaje),foto(b)];
    return {titulo,descripcion,imagen:foto(a),musica:musica[cancion],cancion:temas[cancion],duracion:36,
      escenas:lineas.map((texto,i)=>i===4?{texto}:{texto,img:recursos[i],poster:i===1?foto(clip):''})};
  }
  const peliculas=[
    pieza('Un beso de ida y vuelta','Dos fotos, un cambio de turno y la manera más bonita de interrumpir una pose.',0,9,'vinilo',2,'noche',[
      'Aarón, tú mandando un beso a la cámara y yo robándote la mejilla.',
      'Si pudiera ponerle música a esa foto, empezaría justo aquí.',
      'Hay besos que duran un segundo y dan ganas de volver a ellos toda la noche.',
      'En la de los suéteres verdes nos tocó uno a cada quien.',
      'Te debo el siguiente. ¿Me guardas esa sonrisa?']),
    pieza('En el mismo equipo','Una gorra, dos cómplices y una invitación a celebrar hasta los triunfos chiquitos.',1,12,'pizza',3,'post-creditos',[
      'Tú con la gorra del Toluca y yo buscando cómo salir contigo en la foto.',
      'Se me ocurre un trato. Tú eliges la cena y yo pongo la música.',
      'Quiero festejar contigo hasta esas victorias que nadie más ve.',
      'Y si hace falta uniforme, ya tenemos los suéteres.',
      'Aarón, de todos los equipos, mi favorito somos tú y yo.']),
    pieza('A la luz de la calle','Entre luces de colores, la mirada se me va siempre al mismo lugar.',2,18,'guadalajara',10,'cielo',[
      'Me da risa que esa luz tan grande apenas nos dejara espacio en la foto.',
      'Podríamos pasar horas viendo cómo se encienden las ventanas.',
      'Y si se nos hiciera de día, te pediría cinco minutos más.',
      'Porque aun con todo ese rosa detrás, lo primero que miro son tus ojos.',
      'Gracias por hacerme tan buena compañía, Aarón.']),
    pieza('Aquí cabe mi mano','Una foto sin caras guarda lo que más quiero decirte.',3,15,'lago',8,'t5',[
      'En casi todas las fotos juntamos las caras para caber en la pantalla.',
      'Pero cuando pienso en salir a caminar contigo, recuerdo otro gesto.',
      'Ese que me da calma cuando el día se pone gris.',
      'Tu mano alrededor de la mía. Esta foto la reconocería entre mil.',
      'Quiero darte esa misma calma cuando la necesites.'])
  ];
  const serie=[
    pieza('Tu media sonrisa','Lo que descubro al mirar de cerca.',0,7,'cafe',19,'cielo',[
      'Aarón, conozco esa carita de querer salir serio.',
      'Me encantaría sentarme contigo, café en mano, a revisar nuestras fotos.',
      'Te apostaría el último sorbo a que encuentro el instante en que te gana la risa.',
      '¿Ves? Aquí se te escapó por la comisura de los labios.',
      'Y ahora estoy sonriendo yo.']),
    pieza('Un ratito para dos','Una idea para nuestra próxima cita.',1,5,'atardecer',16,'noche',[
      'De tantas tomas con los suéteres iguales, me quedo con tus ojos en esta.',
      'Para la próxima cita te propongo salir a ver caer el sol.',
      'Luego guardamos el teléfono y nos contamos todo lo que se nos ocurra.',
      'Bueno, antes una foto así, con tu gorra blanca y un beso.',
      '¿Qué dices, Aarón? Esta vez tú eliges el lugar.']),
    pieza('La foto que nos falta','Un deseo para seguir llenando el álbum.',2,14,'playa',6,'hero',[
      'Miro esta foto y me dan ganas de preguntarte cómo nos veremos después.',
      'Tal vez algún día nos toque caminar descalzos junto al mar.',
      'Me gustaría llegar a la orilla y escribir nuestros planes en la arena.',
      'Aunque si me preguntas cómo quiero salir en la próxima foto, ya sé.',
      'Así de cerquita de ti. Te amo, Aarón.'])
  ];
  const temporadas=[...peliculas.map(e=>[e]),serie].map((episodios,num)=>{
    const e=episodios[0], film=num<4;
    return {num,tipo:film?'pelicula':'serie',titulo:film?e.titulo:'Tres planes contigo',sinopsis:film?e.descripcion:'Un café para mirar fotos, una cita al atardecer y un sueño junto al mar.',imagen:film?e.imagen:foto(13),anio:'Para ti',episodios,musica:e.musica,cancion:film?e.cancion:'Elvis Presley · Bruno Mars · Taylor Swift',creditos:[['Protagonistas','Tú y yo'],['Dedicada a','Aarón']]};
  });
  return {
    pareja:{nombreA:'',nombreB:'Aarón'},acceso:{password:'aaron',pistaPassword:'Tu nombre en minúsculas y sin acento.'},
    notificacion:{whatsapp:'527206625458'},arcades:['memory'],temporadas,
    fotos:{hero:foto(19),perfilB:foto(14),perfilPareja:foto(1),t0:foto(9),t1:foto(8),t2:foto(10),t3:foto(12),t4:foto(3),t5:foto(19),final:foto(8)},
    media:{temporadas:musica,videoFinal:'assets/video/montaje.mp4'},
    sitio:{url:'https://streaming-us-4.rotfstudio.com/aaron/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Para ver juntos',generos:['Romance','Recuerdos','Comedia romántica'],estrenoTexto:'4 películas y una serie para Aarón',heroTag:'Para Aarón',heroTop:'Mi persona favorita',sinopsis:'Aarón, entre todas nuestras fotos hay una en la que ni siquiera se nos ve la cara. La guardé para contarte qué siento cuando me tomas de la mano.',filaRecomendada:peliculas[0].titulo},
    extras:[{titulo:'Una más, por favor',img:foto(13),texto:'Siempre quiero otra toma. Así tengo una excusa para quedarme a tu lado un ratito más.'},{titulo:'Verde para dos',img:foto(1),texto:'Me encanta que hasta los dos gruñones de nuestros suéteres terminaran juntitos.'}],
    final:{titulo:'Una carta para Aarón',imagen:foto(8),sinopsis:'Cuéntame qué te hizo sonreír. Al final te esperan mi carta y un pequeño video.',preguntas:['¿Qué escena te hizo sonreír?','¿Cuál de nuestras fotos guardarías en tu cartera?','¿Qué te gusta de estar juntos?','¿Qué plan te gustaría hacer conmigo?','¿Qué me dirías ahora al oído?'],carta:r=>`Aarón,

Me quedé pensando en la foto que elegiste para tu cartera. Escribiste «${r[1]}». Yo llevaría la de nuestras manos. Me basta mirarla para acordarme de lo bonito que se siente tenerte cerca.

Gracias por prestarme tu mejilla para tantos besos, por esas sonrisas a medias y por hacerme un lugar a tu lado. Quiero seguir encontrando maneras de cuidarte, incluso en los días en que nos cueste decir qué necesitamos.

Me guardo tu idea para nuestra próxima cita. «${r[3]}». Cuando nos veamos, quiero que me cuentes cómo te la imaginas.

Y a eso que me dirías al oído, yo te respondería con un beso.

Te amo.`},
    creditos:[['Para','Aarón'],['En pantalla','Tú y yo'],['Vestuario','Dos suéteres verdes y un par de gorras'],['Banda sonora',temas.join(' • ')],['Gracias','Por cada foto y cada beso'],['','¿Nos tomamos otra?']],
    postCreditos:{imagen:foto(6),etiqueta:'Después de los créditos',texto:'Aarón, nos falta una escena.',anuncio:'El próximo beso',subtitulo:'Cuando nos veamos',sorpresa:'Esta vez sin cámara. ♥'}
  };
})();
