(() => {
 const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const tracks=[['Hilo Rojo — Río Roma','hilo-rojo'],['Just The Way You Are — Bruno Mars','just-the-way-you-are'],['Your Song — Rita Ora','your-song'],['You & I — One Direction','you-and-i'],['Lover — Taylor Swift','lover']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}-climax.mp3`}));
 Object.assign(c.pareja,{nombreA:'Con amor',nombreB:'Gaby',nombreCompletoA:'',nombreCompletoB:'Gaby',apodos:['Gaby','Mi amor'],apodo:'Gaby',fechaInicio:'',anioInicio:'',anios:1,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:'Hilo Rojo',artista:'Río Roma',viajes:[],dificiles:[],anecdota:'Nos conocemos desde hace 12 años. Nos reencontramos cuando ambas éramos libres y decidí pedirte que fueras mi novia.',culpableAnecdota:2,gustosB:[],suenos:['Seguir eligiéndonos con libertad','Cuidar nuestro amor con hechos','Construir más recuerdos juntas'],mensajeFinal:'Gaby, desde que te vi quedé encantada de tu belleza. Doce años después, qué bonito que la vida nos diera la oportunidad de elegirnos. El 21 de diciembre celebramos un año y cinco meses. Gracias por ser mi novia. Quiero seguir construyendo contigo una historia llena de amor, respeto y ternura.'});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(17),perfilPareja:foto(25),t0:foto(24),t1:foto(19),t2:foto(6),t3:foto(23),t4:foto(9),t5:foto(15),t6:foto(16),t7:foto(21),final:foto(12),puzzle:foto(25),puzzle2:foto(16),postCreditos:foto(23)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:tracks[0].src,videoFinal:'assets/video/nuestro-hilo-rojo.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,password:'gaby',passwordAliases:[],pistaPassword:'Tu nombre, en minúsculas.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'523329652955',email:'',endpoint:''});
 Object.assign(c.sitio,{titulo:'Nuestro hilo rojo',url:'https://streaming-us-4.rotfstudio.com/gaby/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, reencuentros y sueños juntas',heroTag:'UNA HISTORIA SOLO PARA GABY',heroTop:'12 años de conocernos · una nueva oportunidad',sinopsis:'Desde aquella primera mirada hasta la alegría de ser novias. Cuatro películas y una serie para celebrar nuestro reencuentro y ese año y cinco meses que cumplimos el 21 de diciembre. Gaby, esta historia es para ti.',generos:['Romance','Nuestra historia','Sueños juntas'],filaRecomendada:'La oportunidad de elegirnos'});
 const scene=([n,...texto])=>typeof n==='number'?{img:foto(n),poster:foto(n),texto}:n.startsWith('v:')?{video:`assets/ambiente/${n.slice(2)}.mp4`,poster:`assets/ambiente/${n.slice(2)}-poster.webp`,texto}:{img:`assets/ambiente/${n}.webp`,texto};
 const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:104,musica:track.src,cancion:track.titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','Gaby'],['Protagonistas','Tú y yo'],['Una historia de','Dos mujeres que se reencontraron'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
 c.temporadas=[
 film(0,'Doce años y una mirada',24,tracks[0],'Desde la primera vez que te vi hubo algo en ti que me encantó. Una película sobre el origen de lo que hoy siento por ti.',[
 [1,'Gaby, nos conocemos desde hace doce años.','Y todavía me emociona pensar en aquella primera mirada.'],
 [7,'Desde que te vi, quedé encantada de tu belleza.','Había algo en ti que me hacía mirarte de otra manera.'],
 ['cielo','Entonces nuestras vidas eran distintas.','Ambas teníamos pareja.'],
 [2,'Aquella admiración existía,','aunque nuestra historia de amor aún no empezaba.'],
 [3,'El tiempo siguió su camino.','Nosotras también seguimos con nuestras vidas.'],
 ['v:atardecer','No sabía que años después','volveríamos a encontrarnos de otra forma.'],
 [4,'Hoy miro nuestras fotografías','y me conmueve todo lo que cambió.'],
 [5,'La belleza que me cautivó sigue ahí.','Ahora puedo acompañarla con la alegría de tenerte cerca.'],
 [8,'Qué bonito poder decirte lo que siento.','Darle palabras a lo que nace cuando te miro.'],
 [14,'Doce años de conocernos','y una historia que encontró su momento.'],
 [24,'Gaby, hoy no solo admiro tu belleza.','También celebro la oportunidad de ser tu novia.'],
 [25,'Nuestro hilo rojo empieza con una mirada.','Y continúa con las ganas de elegirnos.']]),
 film(1,'La oportunidad de elegirnos',19,tracks[1],'Nos reencontramos cuando ambas éramos libres. Esta vez pude dar el paso y pedirte que fueras mi novia.',[
 ['v:olas','Hay reencuentros que abren una puerta.','El nuestro nos dio una nueva oportunidad.'],
 [6,'Volvimos a encontrarnos.','Y esta vez ambas éramos libres.'],
 [9,'Ya podíamos acercarnos desde otro lugar.','Con la libertad de decidir qué queríamos vivir.'],
 [10,'Yo tenía claro que quería intentarlo contigo.','Que quería darle una oportunidad a lo que sentía.'],
 [11,'Así que decidí preguntártelo:','quería que fueras mi novia.'],
 [12,'Qué bonito poder llamarte así, Gaby.','Mi novia. Mi amor. Mi compañera en esta historia.'],
 ['atardecer','Nuestro reencuentro me recuerda','que la vida todavía puede sorprenderme.'],
 [13,'Que una persona conocida desde hace años','puede convertirse en una nueva ilusión.'],
 [15,'No quiero dar por sentada esta oportunidad.','Quiero cuidarla con tiempo, atención y cariño.'],
 [19,'Me hace feliz pensar en nosotras.','En todo lo que hoy sí podemos compartir.'],
 [20,'Gracias por formar parte de este nuevo comienzo.','Por ser la persona a quien le dedico estas palabras.'],
 [21,'Después de tantos años, aquí estamos.','Escribiendo juntas nuestros propios capítulos.']]),
 film(2,'Gracias por ser mi novia',17,tracks[2],'Una dedicatoria para agradecer tu presencia y recordarte cuánto deseo que te sientas amada y valorada.',[
 [17,'Gaby, hoy quiero hacer una pausa','para decirte gracias.'],
 [18,'Gracias por esta oportunidad de estar juntas.','Por darle un lugar a nuestra historia.'],
 [22,'Gracias por los momentos que guardan estas fotos.','Por todo lo que me hacen sentir al volver a mirarlas.'],
 ['mar','Quiero que mi amor también sea calma.','Que te sientas escuchada y respetada conmigo.'],
 [16,'Que podamos reírnos y disfrutar la cercanía.','Hacer espacio para los detalles pequeños.'],
 [4,'Que nunca se nos olvide','preguntarnos cómo estamos de verdad.'],
 [6,'Me gustaría agradecerte más seguido.','Con palabras y con gestos que puedas sentir.'],
 [8,'No esperar a una fecha especial','para recordarte lo importante que eres para mí.'],
 ['v:atardecer','Deseo que nuestro amor tenga paciencia.','Y que sepamos hablar con sinceridad.'],
 [12,'Que haya ternura en nuestra manera de tratarnos.','Y libertad para ser quienes somos.'],
 [25,'Gracias por ser mi novia, Gaby.','Por inspirarme este regalo y tantas ganas de quererte.'],
 [9,'Hoy estas fotografías llevan una dedicatoria:','qué bonito poder vivir este amor contigo.']]),
 film(3,'Todo lo que sueño contigo',23,tracks[3],'Deseos para los capítulos que vienen: cuidarnos, apoyarnos y seguir creando recuerdos juntas.',[
 [23,'Cuando pienso en lo que viene,','me ilusiona imaginarte a mi lado.'],
 ['cielo','No tengo escrito cada capítulo.','Sí tengo ganas de seguir construyendo contigo.'],
 [7,'Quiero que cuidemos lo que sentimos.','Que tengamos tiempo para escucharnos.'],
 [10,'Que tus metas encuentren espacio.','Y que yo sepa acompañarte con respeto.'],
 [11,'Me gustaría compartir más días sencillos.','Conversaciones, sonrisas y tiempo sin prisa.'],
 ['v:olas','También imaginar nuevos lugares.','Como un deseo por descubrir, juntas.'],
 [14,'Que nuestras diferencias puedan conversarse.','Y que las palabras nos ayuden a comprendernos.'],
 [15,'Que celebremos cada pequeña alegría.','Sin olvidarnos de cuidar lo cotidiano.'],
 [18,'Que sigamos guardando fotografías,','mientras disfrutamos lo que pasa fuera de la pantalla.'],
 [21,'Quiero construir un amor que nos haga bien.','Con confianza, ternura y ganas de aprender.'],
 [22,'Gaby, estos son mis deseos para nosotras.','Metas que me ilusiona ir descubriendo contigo.'],
 [23,'Todavía quedan muchos capítulos.','Ojalá sigamos escribiéndolos juntas.']]),
 {num:4,tipo:'serie',titulo:'Nuestro hilo rojo',anio:2026,clasificacion:'TP',imagen:foto(16),musica:tracks[0].src,cancion:tracks[0].titulo,sinopsis:'Tres episodios para recorrer nuestra historia: la admiración de hace doce años, el reencuentro y ese año y cinco meses que celebramos el 21 de diciembre.',creditos:[['Para','Gaby'],['La historia continúa','Juntas, un día a la vez']],episodios:[
 ep('Antes de ser nosotras','Lo que sentí desde aquella primera mirada y la sorpresa de volver a encontrarte.',tracks[0],[
 [2,'Mucho antes de este regalo,','ya había una mirada que me había cautivado.'],[1,'La tuya, Gaby.','Desde que te vi quedé encantada de tu belleza.'],['cielo','Pero ambas teníamos pareja.','Nuestra historia todavía tenía otro rumbo.'],[3,'Pasaron los años.','Doce años de conocernos hasta este presente.'],[5,'Y llegó nuestro reencuentro.','Una nueva forma de mirarnos.'],['v:atardecer','Esta vez ambas éramos libres.','Había una oportunidad que antes no estaba.'],[7,'Entonces decidí dar el paso.','Pedirte que fueras mi novia.'],[9,'Hoy vuelvo a esa decisión con una sonrisa.','Me alegra haberme animado a preguntártelo.'],[25,'Así empezó este capítulo de nosotras.','Con libertad y con ganas de estar juntas.']]),
 ep('Un año y cinco meses','El 21 de diciembre celebramos el tiempo que llevamos juntas y la emoción de seguir eligiéndonos.',tracks[4],[
 [16,'El 21 de diciembre cumplimos','un año y cinco meses de novias.'],[17,'Quise preparar este detalle','para celebrar lo que significa estar contigo.'],[18,'No son solo meses que pasan.','Es la alegría de poder decir: estamos juntas.'],[19,'Es volver a nuestras fotos','y encontrar motivos para sonreír.'],[20,'Es saber que después de tantos años','nos dimos una nueva oportunidad.'],['v:olas','Quiero mirar este presente con gratitud.','Darle tiempo al amor que hoy compartimos.'],[21,'Celebrar lo vivido','y cuidar la manera de seguir adelante.'],[24,'Gaby, feliz año y cinco meses.','Qué bonito que este capítulo lleve tu nombre.'],[12,'Este regalo es una forma de abrazarte.','De decirte cuánto me alegra ser tu novia.']]),
 ep('Seguir eligiéndonos','Una promesa de intención: cuidar nuestro amor con atención, sinceridad y ternura.',tracks[0],[
 [23,'Si nuestro amor fuera un hilo rojo,','quisiera cuidarlo en los detalles.'],[4,'Con tiempo para escucharte.','Con palabras que acompañen.'],[6,'Con ganas de entendernos.','Con respeto por lo que siente cada una.'],['atardecer','Quiero seguir conociéndote.','No dejar que la costumbre apague la curiosidad.'],[8,'Compartir lo que nos alegra.','Hacernos espacio cuando algo cueste.'],[11,'Acompañar tus sueños','sin dejar de cuidar los míos.'],[13,'Seguir encontrando motivos','para acercarnos con ternura.'],[15,'Doce años después de conocerte,','me emociona todo lo que podemos vivir.'],[25,'Gaby, gracias por este presente.','Mi deseo es seguir eligiéndonos, juntas.']]) ]}
 ];
 c.extras=[{titulo:'Aquella primera mirada',img:foto(7),texto:'Desde que te vi, tu belleza me cautivó.'},{titulo:'Una nueva oportunidad',img:foto(19),texto:'Nos reencontramos cuando ambas éramos libres.'},{titulo:'21 de diciembre',img:foto(16),texto:'Un año y cinco meses de ser novias. Este detalle es para celebrarlo.'},{titulo:'Los capítulos que vienen',img:foto(23),texto:'Mi deseo: seguir construyendo juntas un amor lleno de respeto y ternura.'}];
 const carta=['Gaby:',
 'Hace doce años te conocí y, desde la primera vez que te vi, quedé encantada de tu belleza. Había algo en ti que me hacía mirarte con una admiración especial. En aquel momento ambas teníamos pareja y nuestras vidas seguían caminos distintos. Hoy me conmueve pensar en todo el tiempo que pasó antes de que pudiéramos vivir esta historia.',
 'Cuando nos reencontramos, las cosas habían cambiado. Ambas éramos libres y yo sentí que quería darme la oportunidad de estar contigo. Decidí pedirte que fueras mi novia. Me alegra haberme animado a dar ese paso y poder hablar ahora de nosotras con tanto cariño.',
 'El 21 de diciembre cumplimos un año y cinco meses. Por eso quise prepararte este detalle: para detener un poquito el tiempo, mirar nuestras fotografías y decirte lo que significas para mí. Quiero que encuentres aquí una forma de sentirme cerca, de escuchar una canción y saber que estas palabras están dedicadas a ti.',
 'Elegí Hilo Rojo para acompañar nuestra historia porque me hace pensar en el camino que nos trajo hasta este presente. No sé explicar todas las vueltas que da la vida, pero sí puedo decirte que me hace feliz esta oportunidad de ser tu novia. Después de tantos años de conocernos, qué bonito poder elegirnos desde la libertad.',
 'Gracias por ser parte de este capítulo de mi vida. Por los momentos que guardamos en nuestras fotos y por todo lo que siento al volver a mirarlas. Quiero agradecerte con más frecuencia y encontrar formas sencillas de que te sientas amada, valorada y escuchada. Que el cariño tenga un lugar en las palabras y también en lo que hacemos cada día.',
 'Cuando pienso en nuestro futuro, deseo que sigamos aprendiendo a cuidarnos. Que podamos decir lo que sentimos, escuchar lo que necesita cada una y hablar incluso cuando no sea fácil. Quiero un amor en el que tengamos espacio para crecer, para ser nosotras mismas y para acompañarnos con respeto.',
 'Me ilusiona imaginar más tiempo juntas, nuevas fotografías y conversaciones sin prisa. Deseo que podamos compartir alegrías, apoyarnos en nuestras metas y encontrar motivos para reír. Estos son deseos que nacen de mí, ganas de seguir descubriendo contigo cómo queremos escribir los próximos capítulos.',
 'Gaby, este regalo lleva mi admiración por aquella primera mirada, mi gratitud por nuestro reencuentro y mi ilusión por lo que viene. Feliz año y cinco meses este 21 de diciembre. Gracias por ser mi novia y por inspirarme tantas ganas de quererte.\n\nCon todo mi amor.'].join('\n\n');
 c.final={titulo:'Gaby, estas palabras son para ti',imagen:foto(12),sinopsis:'Cinco preguntas, una carta de amor y un montaje de nuestras fotografías.',preguntas:['¿Qué sentiste al recorrer nuestra historia?','¿Qué recuerdo de nuestro reencuentro te gustaría guardar aquí?','¿Qué fue lo más bonito de este año y cinco meses para ti?','¿Qué te ilusiona que construyamos juntas?','¿Qué te gustaría decirme después de ver este regalo?'],carta:()=>carta};
 c.creditos=[['Para','Gaby'],['Nuestra historia','12 años de conocernos · un reencuentro para elegirnos'],['Celebramos','Un año y cinco meses el 21 de diciembre'],['Banda sonora principal',tracks[0].titulo],['Con todo mi amor','Tu novia']];
 c.postCreditos={imagen:foto(23),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Gaby, todavía quedan muchas páginas para nosotras.',anuncio:'Seguir eligiéndonos',subtitulo:'Con libertad, respeto y todo mi amor.',sorpresa:'Este hilo rojo guarda una mirada, un reencuentro y mis ganas de seguir construyendo contigo. Vuelve cuando quieras: este regalo siempre será para ti.'};
})();
