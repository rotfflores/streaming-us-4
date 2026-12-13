(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
const tracks=[['Eres un Ángel','eres-un-angel'],['El Hombre Que Yo Amo — Myriam Hernández','el-hombre-que-yo-amo'],['Sin Ti Moriría','sin-ti-moriria'],["Can’t Help Falling in Love — Elvis Presley",'cant-help-falling-in-love'],['Just The Way You Are — Bruno Mars','just-the-way-you-are'],['Your Song — Rita Ora','your-song'],['You & I — One Direction','you-and-i'],['Lover — Taylor Swift','lover']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}-climax.mp3`}));
Object.assign(c.pareja,{nombreA:'José Abraham',nombreB:'Yolanda',nombreCompletoA:'José Abraham Sosa',nombreCompletoB:'Yolanda olivas',apodos:['Mi esposa amada','Mi amor'],apodo:'Mi esposa amada',fechaInicio:'2018-04-24',anioInicio:2018,aniosManual:0,fechaCodigo:'24042018',ciudad:'',primeraCita:'',cancion:'Eres un Ángel',artista:'',viajes:[],dificiles:[],anecdota:'Nos conocimos el 24 de abril de 2018. Disfrutamos películas de acción, terror, aventura y suspenso. A Yolanda le gusta viajar, las reuniones familiares y siempre avisa de su camino.',culpableAnecdota:2,gustosB:['Viajar','Películas','Series','Familia','Aventuras'],suenos:['Compartir nuevos caminos','Cuidar los momentos cotidianos','Seguir disfrutando películas juntos'],mensajeFinal:'Yolanda, mi esposa amada: eres mi lugar favorito. Gracias por compartir conmigo tus días, tus caminos y esa manera tan tuya de hacerme sentir cerca. Te amo. José Abraham.'});
Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(2),perfilPareja:foto(13),t0:foto(1),t1:foto(3),t2:foto(8),t3:foto(5),t4:foto(12),t5:foto(4),t6:foto(6),t7:foto(14),final:foto(13),puzzle:foto(13),puzzle2:foto(2),postCreditos:foto(6)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:tracks[0].src,videoFinal:'assets/video/mi-lugar-favorito.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'yolanda',passwordAliases:[],pistaPassword:'Tu nombre, en minúsculas.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'529231324527',email:'',endpoint:''});
Object.assign(c.sitio,{titulo:'Mi lugar favorito eres tú',url:'https://streaming-us-4.rotfstudio.com/yolanda/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, caminos y vida compartida',heroTag:'UNA HISTORIA SOLO PARA YOLANDA',heroTop:'Desde el 24 de abril de 2018',sinopsis:'Yolanda, mi esposa amada: entre películas, la ventana donde me esperas y tus ganas de conocer el mundo, encuentro mil maneras de quererte. Cuatro películas y una serie, de José Abraham para ti.',generos:['Romance','Nuestra historia','Aventuras'],filaRecomendada:'Los detalles que hacen nuestra historia'});
const scene=([n,...texto])=>typeof n==='number'?{img:foto(n),texto}:n.startsWith('video:')?{video:`assets/video/recuerdo-${n.slice(6)}.mp4`,poster:`assets/video/recuerdo-${n.slice(6)}-poster.webp`,texto}:{img:`assets/ambiente/${n}.webp`,texto};
const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:104,musica:track.src,cancion:track.titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','Yolanda olivas'],['De','José Abraham Sosa'],['Nuestra historia','Desde el 24 de abril de 2018'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
const medley={titulo:'Can’t Help Falling in Love · Lover',src:'assets/audio/suenos-medley.mp3'};
c.temporadas=[
film(0,'El día que empezó nuestro nosotros',1,tracks[0],'El 24 de abril de 2018 nos conocimos. Hoy celebro el cariño que vive en nuestros días sencillos.',[
['lago','Hay días que se quedan guardados','aunque la vida siga su camino.'],
[1,'El 24 de abril de 2018 nos conocimos.','Desde entonces, hay una historia que lleva nuestros nombres.'],
['bosque','Hoy quiero detenerme un momento','y dedicarte algo hecho con todo mi amor.'],
[2,'Yolanda, mi esposa amada.','Qué bonito poder llamarte así.'],
['montanas','Me gusta pensar en todo lo que compartimos.','Lo que vuelve especial un día cualquiera.'],
['estrellas','No necesito esperar una fecha marcada','para recordarte lo importante que eres para mí.'],
['niebla','Este regalo guarda mi gratitud,','mis ganas de cuidarte y mi ilusión por nosotros.'],
['cumbre','Desde aquel 24 de abril,','qué alegría que nuestros caminos se cruzaran.']]),
film(1,'La ventana y el camino a casa',3,tracks[1],'La ventana donde te asomas y los mensajes del camino: las pequeñas maneras de sentirnos cerca.',[
[3,'Esa ventana tiene algo especial:','ahí te asomas cuando llego.'],
['bosque','Hay detalles que parecen pequeños','y terminan significando muchísimo.'],
['video:01','Cuando vienes del trabajo me mandas tu camino.','Gracias por hacerme parte de tu regreso.'],
['lago','Me gusta saber de ti.','Sentir que estamos cerca incluso a la distancia.'],
[9,'También te veo frente a tu laptop,','en ese pequeño mundo que forma parte de tus días.'],
['niebla','Quiero aprender a acompañarte mejor.','Escucharte con tiempo y preguntarte cómo estás.'],
['cascada','Que volver a casa nos regale calma.','Que podamos encontrarnos con ternura.'],
['estrellas','Yolanda, en esa ventana y en tus mensajes','yo encuentro una forma cotidiana del amor.']]),
film(2,'Gracias por compartir tu mundo',8,tracks[2],'Tu familia, las reuniones y nuestra cercanía inspiran estas palabras de agradecimiento.',[
[8,'Te gustan las reuniones familiares.','Compartir la mesa y encontrarte con los tuyos.'],
['montanas','Me gusta que esta historia tenga espacio','para las personas que queremos.'],
[10,'Estas reuniones también forman parte de tu mundo.','Gracias por dejarme acompañarte.'],
['lago','Hoy quiero darte las gracias','por lo que vamos compartiendo en el camino.'],
['bosque','Quiero que te sientas valorada.','Que el cariño se note en mi forma de tratarte.'],
['cascada','Que sepamos decir lo que necesitamos','y escucharnos con respeto.'],
['niebla','No quiero acostumbrarme a los detalles','hasta dejar de agradecerlos.'],
['cumbre','Mi esposa amada, gracias por ser tú.','Por inspirarme estas ganas de quererte.']]),
film(3,'Todos los caminos que sueño contigo',5,medley,'Tus ganas de viajar y mis deseos de acompañarte: una película para imaginar nuevos horizontes.',[
[5,'A mi esposa le gusta mucho viajar.','Esa parte tuya también me enamora.'],
['montanas','Me ilusiona imaginar nuevas rutas contigo.','Lugares que todavía nos falta descubrir.'],
[7,'Tu auto es parte de tus aventuras.','Te lo compré pensando en tus caminos.'],
['video:02','Cuando viajas, siempre me avisas de tu camino.','Gracias por compartir conmigo ese pedacito del viaje.'],
['lago','Sueño con encontrar tiempo para salir juntos,','conocer lugares y hacer nuevas fotografías.'],
['bosque','Y también con cuidar lo que ya tenemos:','la confianza, la compañía y el cariño.'],
['estrellas','Estos paisajes son una forma de imaginar.','Todavía hay tantos horizontes por delante.'],
['cumbre','Quiero que sigas disfrutando tus aventuras.','Y ojalá compartamos muchas más, mi amor.']]),
{num:4,tipo:'serie',titulo:'La magia de nuestros días',anio:2026,clasificacion:'TP',imagen:foto(12),musica:tracks[4].src,cancion:tracks[4].titulo,sinopsis:'Tres episodios sobre la cercanía, los detalles y los sueños que quiero seguir compartiendo contigo.',creditos:[['Para','Yolanda'],['Con amor','José Abraham']],episodios:[
ep('Una película más a tu lado','Acción, terror, aventura o suspenso: lo que más disfruto es compartirlo contigo.',tracks[4],[
[12,'Nuestras fotos guardan esa cercanía','que me gusta volver a mirar.'],
['niebla','Nos gusta ver películas de todo:','acción, terror, aventura y suspenso.'],
['bosque','Me gusta imaginar otra tarde de películas,','sin prisa y con algo rico para compartir.'],
['lago','Elegir qué veremos, comentar una escena,','disfrutar el descanso y la compañía.'],
[13,'A veces la mejor parte del día','es simplemente estar cerquita de ti.'],
['cascada','Quiero seguir haciendo espacio','para esos ratitos que nos acercan.'],
['estrellas','No todo lo bonito necesita un gran plan.','También hay magia en lo cotidiano.'],
['cumbre','La próxima película puede ser cualquiera.','Mi parte favorita será verla contigo.']]),
ep('Las cosas que me acercan a ti','Una dedicatoria a tu manera de ser y a los detalles que deseo cuidar.',tracks[5],[
[4,'Yolanda, me gusta ver las fotografías','que forman parte de tu vida.'],
['bosque','Cada una me recuerda que hay mucho','que todavía quiero conocer de ti.'],
['montanas','Tus gustos, tus ideas, tus planes.','Lo que te alegra y lo que te preocupa.'],
[11,'Hasta los detalles de tus caminos','encuentran un lugar en este regalo.'],
['lago','Quiero acompañarte con atención.','Saber escuchar sin ir siempre de prisa.'],
['niebla','Que te sientas libre para ser tú.','Querida en tu propia manera de vivir.'],
['cascada','Me gustaría agradecerte más seguido','y demostrarte mi amor con hechos sencillos.'],
['estrellas','Estas palabras tienen una destinataria:','tú, mi esposa amada.']]),
ep('Nuestro próximo horizonte','Un cierre para decirte lo que deseo: más caminos, más películas y más vida a tu lado.',tracks[6],[
[6,'Qué bonito guardar nuestra cercanía','en una imagen como esta.'],
['cumbre','Cuando pienso en el futuro,','me ilusiona que sigamos construyendo juntos.'],
[14,'Que haya nuevos caminos por recorrer,','y tiempo para disfrutarlos.'],
['montanas','Deseo que podamos apoyarnos en nuestras metas.','Celebrar lo que nos haga felices.'],
['bosque','Que tengamos paciencia para entendernos','y ganas de cuidar lo que sentimos.'],
['lago','Me gustaría seguir sumando tardes de películas,','reuniones y conversaciones sin prisa.'],
['estrellas','Y que entre todos esos planes','no se nos olvide decirnos cuánto nos queremos.'],
['cascada','Yolanda, mi lugar favorito eres tú.','Con todo mi amor, José Abraham.']])]}];
c.extras=[{titulo:'24 de abril de 2018',img:foto(1),texto:'El día que nos conocimos.'},{titulo:'Mi esposa amada',img:foto(2),texto:'Un regalo de José Abraham para Yolanda.'},{titulo:'La ventana de tu cariño',img:foto(3),texto:'Donde te asomas cuando llego.'},{titulo:'Tus ganas de viajar',img:foto(5),texto:'Un mundo de aventuras y nuevos caminos.'}];
const carta=[
'Yolanda, mi esposa amada:',
'Quise regalarte este pequeño mundo de fotografías, canciones y palabras porque hay muchas formas de decirte que te amo. Hoy elegí esta: detener el tiempo un ratito y recordarte todo lo que me gusta de compartir mi vida contigo.',
'El 24 de abril de 2018 nos conocimos. Esa fecha tiene un lugar en nuestra historia, pero este regalo nace también de los días que parecen sencillos: de descansar, de ver películas y series, de acompañarnos sin que haga falta una ocasión especial. Acción, terror, aventura o suspenso; cualquier género se disfruta de otra manera cuando puedo compartirlo contigo.',
'Pienso en la ventana donde te asomas cuando llego. En lo que puede significar un gesto tan cotidiano. También pienso en los videos que me mandas cuando vienes del trabajo. Gracias por avisarme de tu camino, por encontrar esas maneras de hacerme sentir cerca de ti.',
'Sé cuánto te gusta viajar. Me gusta esa parte tuya que tiene ganas de salir, de conocer y de vivir aventuras. Tu auto forma parte de esos caminos; te lo compré pensando en tus aventuras y me alegra verlo entre las fotografías de este regalo. Quiero acompañar tus ilusiones y que sigas disfrutando lo que te hace feliz.',
'También están las reuniones familiares, el tiempo con los tuyos y tus momentos frente a la laptop. Son partes de tu mundo que quise guardar aquí porque quererte también significa prestar atención a lo que te gusta y a lo que llena tus días. Gracias por compartir conmigo esos pedacitos de tu vida.',
'Hay algo que deseo cuidar mucho: nuestra manera de tratarnos. Quiero escucharte con más atención, agradecerte los detalles y encontrar tiempo para estar presentes. Que podamos hablar de lo que sentimos con confianza y que el cariño se note en nuestras acciones.',
'Cuando miro los paisajes de este regalo, imagino posibilidades. No son recuerdos de lugares donde hayamos estado: son horizontes para soñar. Me ilusiona que compartamos nuevos caminos, más películas, más momentos con la familia y más fotografías que algún día podamos volver a mirar juntos.',
'Estos son mis deseos para lo que viene: acompañar tus metas, disfrutar nuestras aventuras y cuidar la calma de nuestros días. Seguir descubriendo qué nos hace bien y construir una vida en la que ambos nos sintamos queridos, escuchados y respetados.',
'Yolanda, gracias por inspirarme este regalo. Por la alegría que encuentro en nuestra cercanía y por todas esas cosas tuyas que hacen única nuestra historia. Mi lugar favorito eres tú. Te amo.\n\nCon todo mi amor,\nJosé Abraham Sosa'
].join('\n\n');
c.final={titulo:'Yolanda, con todo mi amor',imagen:foto(13),sinopsis:'Cinco preguntas, una carta y un montaje con tus catorce fotografías.',preguntas:['¿Qué sentiste al ver este regalo?','¿Qué recuerdo nuestro te gustaría volver a vivir?','¿Qué película o serie te gustaría que veamos juntos?','¿Qué lugar te ilusiona que conozcamos?','¿Qué te gustaría decirme después de recorrer nuestra historia?'],carta:()=>carta};
c.creditos=[['Para','Yolanda olivas'],['De','José Abraham Sosa'],['Nos conocimos','24 de abril de 2018'],['Banda sonora','Tres canciones especiales y cinco del original en inglés'],['Paisajes','Horizontes simbólicos para soñar'],['Con todo mi amor','José Abraham']];
c.postCreditos={imagen:foto(6),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Yolanda, todavía hay mucho por compartir.',anuncio:'Una película más. Un camino más. Contigo.',subtitulo:'Mi lugar favorito eres tú.',sorpresa:'Vuelve a este regalo cuando quieras sentirme cerca. Aquí están nuestras fotografías, tus canciones y mis ganas de seguir construyendo contigo.'};
})();
