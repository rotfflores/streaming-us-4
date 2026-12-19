(() => {
 const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const tracks=[['40 y 20 — José José','40-y-20'],["I Didn't Know — Sofia Carson",'i-didnt-know'],['Él Lo Tiene Todo — Yuridia','el-lo-tiene-todo'],['Cursi — Chucho Rivas','cursi']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}-climax.mp3`}));
 const mensaje='La vida a tu lado ha sido el mejor viaje que he hecho, lleno de paisajes emocionantes, noches con y sin estrellas, ríos y mareas, unas veces siendo piloto y otras el copiloto pero siempre a tu lado, como todo viaje hemos encontrado baches, lluvias y hasta huracanes pero juntos logramos salir y continuar nuestro camino hacia nuestros sueños ❤️\n\nSomos dos almas rotas que se encontraron en este camino y como me lo dijiste un día "Estás hecho especialmente para mí"\n\nTe amo "Pinche Mono" 🫰🏾💞';
 Object.assign(c.pareja,{nombreA:'Tu amor',nombreB:'Iván',nombreCompletoA:'',nombreCompletoB:'Iván',apodos:['Pinche Mono','Mi esposo'],apodo:'Pinche Mono',fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'José José',viajes:[],dificiles:['Los altibajos que hemos atravesado juntos','La pérdida reciente de tus padres'],anecdota:'Casi seis años remando juntos y un hijo de cuatro años: nuestra familia.',culpableAnecdota:2,gustosB:[],suenos:['Seguir remando juntos','Cuidar de nuestra familia','Construir nuestros sueños paso a paso'],mensajeFinal:mensaje});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(21),perfilPareja:foto(1),t0:foto(10),t1:foto(13),t2:foto(18),t3:foto(25),t4:foto(28),t5:foto(9),t6:foto(7),t7:foto(29),final:foto(29),puzzle:foto(14),puzzle2:foto(19),postCreditos:foto(5)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:tracks[3].src,videoFinal:'assets/video/nuestro-viaje.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,password:'ivan',passwordAliases:[],pistaPassword:'Tu nombre, sin acento y en minúsculas.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'525589891208',email:'',endpoint:''});
 Object.assign(c.sitio,{titulo:'El mejor viaje es contigo',url:'https://streaming-us-4.rotfstudio.com/ivan-viaje/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, familia y nuevos caminos',heroTag:'UNA HISTORIA PARA IVÁN',heroTop:'Casi seis años remando juntos',sinopsis:'Iván, la vida a tu lado ha sido el mejor viaje. Cuatro películas y una serie sobre el amor que nos encontró, nuestra familia y las ganas de seguir eligiéndonos, incluso después de la tormenta.',generos:['Nuestra historia','Familia','Amor que permanece'],filaRecomendada:'Los capítulos de nuestro viaje'});
 const scene=([n,...texto])=>typeof n==='number'?{img:foto(n),poster:foto(n),texto}:n.startsWith('v:')?{video:`assets/ambiente/${n.slice(2)}.mp4`,poster:`assets/ambiente/${n.slice(2)}-poster.webp`,texto}:{img:`assets/ambiente/${n}.webp`,texto};
 const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:112,musica:track.src,cancion:track.titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','Iván, mi Pinche Mono'],['Nuestra historia','Casi seis años juntos'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
 c.temporadas=[
 film(0,'Especialmente para mí',10,tracks[0],'Tú tenías 21 y yo 36 cuando empezó este camino. Quince años de diferencia y una historia que seguimos escribiendo juntos.',[
 [2,'Iván, nuestra historia empezó con quince años de diferencia.','Tú tenías 21 y yo 36.'],
 [10,'No podíamos conocer todo lo que venía.','Y aun así empezamos a caminar juntos.'],
 ['cielo','Hoy llevamos casi seis años compartiendo el camino.','Con alegrías, aprendizajes y ganas de continuar.'],
 [4,'Un día me dijiste algo que guardé en el corazón:','"Estás hecho especialmente para mí".'],
 [8,'Somos dos almas rotas que se encontraron.','Y que han aprendido a hacerse compañía.'],
 [26,'Gracias por formar parte de mi vida.','Por este amor que también se construye en lo cotidiano.'],
 ['v:atardecer','No sé cada curva que nos espera.','Sí sé que quiero seguir recorriéndola contigo.'],
 ['mar','Te amo, Pinche Mono.','Este viaje lleva tu nombre.']]),
 film(1,'El mejor viaje de mi vida',13,tracks[1],'Paisajes, noches con y sin estrellas, baches y huracanes: un viaje contado desde lo que sentimos, siempre al lado del otro.',[
 [1,'La vida a tu lado ha sido el mejor viaje que he hecho.','Y no hablo solo de los lugares.'],
 [3,'Hablo de la emoción de tenerte cerca.','De encontrar un nosotros entre tantas cosas.'],
 ['v:olas','Hemos conocido ríos y mareas.','Días tranquilos y otros que nos movieron todo.'],
 [5,'Unas veces siendo piloto.','Otras veces, el copiloto.'],
 [11,'Pero siempre a tu lado.','Buscando cómo seguir, incluso sin tener todas las respuestas.'],
 [27,'Gracias por los paisajes emocionantes.','También por las pequeñas pausas compartidas.'],
 ['atardecer','Por las noches con y sin estrellas.','Y por las ganas de volver a intentarlo.'],
 ['cielo','Si vuelvo la vista atrás, encuentro una certeza:','ha valido la pena viajar contigo.']]),
 film(2,'El hogar que somos',18,tracks[2],'Nuestro hijo de cuatro años y el amor de nuestra familia: una dedicatoria al hombre, al papá y al compañero que eres.',[
 [13,'Hay una parte de este viaje que nos cambió la vida:','nuestro hijo, que hoy tiene cuatro años.'],
 [14,'Nuestra historia también vive en él.','En su crecimiento y en lo que compartimos como familia.'],
 [17,'Iván, me emociona mirarte como papá.','Verte a su lado mientras él descubre el mundo.'],
 [18,'Hay fotografías que parecen decirlo todo.','Una mano pequeña y un camino por recorrer.'],
 [20,'Quiero agradecerte el lugar que tienes en nuestra familia.','Lo que eres para nuestro hijo y para mí.'],
 [21,'Que nuestro hogar sea un sitio para sentirnos queridos.','Para escuchar, aprender y abrazarnos.'],
 [22,'No necesitamos tener resuelto todo el futuro.','Podemos construirlo paso a paso, juntos.'],
 [23,'Ustedes son mi familia.','Uno de los regalos más grandes de este viaje.']]),
 film(3,'También puedes descansar',25,tracks[3],'Una carta en imágenes para tu valentía y tu corazón: reconocer lo vivido, acompañar tu dolor y recordarte que aquí tienes un hogar.',[
 [6,'Iván, admiro al hombre fuerte y valiente que eres.','Al que ha seguido de pie cuando la vida lo ha golpeado.'],
 ['cielo','Sé que perder a tus padres hace poco','ha dejado una ausencia enorme.'],
 [9,'No quiero pedirte que escondas lo que sientes.','Conmigo también puedes estar triste y descansar.'],
 [12,'Nuestro hijo y yo estamos aquí.','Queremos acompañarte con el amor de nuestra familia.'],
 ['v:atardecer','No hay palabras que reemplacen a quienes amas.','Sí puede haber un abrazo que te acompañe.'],
 [16,'Me gustaría que cuidáramos lo sencillo.','Compartir tiempo, escucharnos, hacernos espacio.'],
 [19,'Gracias por seguir compartiendo tu camino con nosotros.','También cuando ese camino pesa.'],
 ['mar','Te amo por todo lo que eres.','También en los días en que necesitas apoyo.']]),
 {num:4,tipo:'serie',titulo:'Seguimos remando',anio:2026,clasificacion:'TP',imagen:foto(28),musica:tracks[3].src,cancion:tracks[3].titulo,sinopsis:'Tres episodios sobre nuestros altibajos, la gratitud de encontrarnos y los sueños que queremos seguir construyendo.',creditos:[['Para','Iván'],['Nuestra promesa','Seguir cuidando este amor']],episodios:[
 ep('Después de la tormenta','Reconocer los baches sin olvidar las ganas de seguir juntos.',tracks[1],[
 [7,'Hemos tenido altibajos.','Hay partes de nuestro viaje que no han sido fáciles.'],
 ['v:olas','Hemos encontrado baches, lluvias y hasta huracanes.','Pero juntos hemos logrado salir y continuar.'],
 ['atardecer','Seguimos en pie de lucha.','Seguimos remando juntos.'],
 ['cielo','Quiero que aprendamos a escucharnos mejor.','Y que cuidemos lo que nos une con acciones pequeñas.'],
 ['mar','Que podamos hablar de lo que duele','con respeto y con ganas de comprendernos.'],
 ['v:atardecer','Nuestro amor merece cuidado.','Quiero seguir poniéndole el corazón.']]),
 ep('Gracias por encontrarnos','Casi seis años y tantas maneras de agradecer el lugar que tienes en mi vida.',tracks[2],[
 [24,'Gracias por estos casi seis años a tu lado.','Por la familia que hoy somos.'],
 ['cielo','Gracias por las veces que has sido piloto.','Y por dejarme acompañarte como copiloto.'],
 ['v:atardecer','Por cada paso que hemos dado','para salir adelante y continuar nuestro camino.'],
 ['mar','Por aquella frase que todavía guardo:','"Estás hecho especialmente para mí".'],
 ['atardecer','Encontrarnos no borró nuestras heridas.','Nos dio la oportunidad de acompañarnos.'],
 ['v:olas','Gracias por ser tú, Iván.','Te amo, mi Pinche Mono.']]),
 ep('Lo que todavía nos espera','Seguir soñando como pareja y familia, sin ponerle fecha al amor.',tracks[3],[
 [15,'Todavía quiero muchos capítulos contigo.','De esos que se construyen un día a la vez.'],
 [25,'Me ilusiona que sigamos cuidando nuestro matrimonio.','Con tiempo, escucha y ganas de estar presentes.'],
 ['v:olas','Quiero ver crecer a nuestro hijo a tu lado.','Acompañarlo y darle un hogar lleno de cariño.'],
 [28,'Que nuestros sueños encuentren camino.','Y que sepamos celebrar cada pequeño avance.'],
 ['cielo','Habrá nuevas rutas y paisajes por descubrir.','Quiero seguir compartiendo el volante contigo.'],
 [29,'Te amo "Pinche Mono" 🫰🏾💞','El mejor viaje sigue siendo a tu lado.']]) ]}
 ];
 c.extras=[{titulo:'Nuestro comienzo',img:foto(10),texto:'Quince años de diferencia y un camino en común.'},{titulo:'La familia que somos',img:foto(14),texto:'Nuestro hijo y nosotros: un hogar para cuidarnos.'},{titulo:'Seguir remando',img:'assets/ambiente/mar.webp',texto:'Un paisaje para acompañar nuestros sueños.'},{titulo:'Especialmente para mí',img:foto(29),texto:'La frase que guardo en el corazón.'}];
 const carta=['Iván, mi Pinche Mono:',mensaje,
 'Hoy miro nuestra historia y pienso en lo mucho que cabe en casi seis años. Tú tenías 21 y yo 36 cuando comenzamos; había quince años entre nosotros y toda una vida por descubrir. No sabíamos cada cosa que vendría. Lo que sí hemos hecho es seguir construyendo este nosotros, con todo lo que hemos ido aprendiendo en el camino.',
 'Tenemos un hijo de cuatro años, y cuando pienso en él también pienso en la familia que somos. Me emociona verte como papá y acompañarte en esta parte de nuestra vida. Quiero que él crezca sintiendo que tiene un hogar donde puede ser escuchado, abrazado y querido. Deseo que sigamos aprendiendo juntos a darle ese lugar.',
 'Hemos tenido altibajos. No quiero borrar los días complicados de nuestra historia, porque también forman parte de lo que hemos vivido. Pero quiero cuidar lo que nos ha permitido seguir remando: volver a hablar, intentar comprendernos y encontrar la manera de continuar. Me gustaría que sigamos eligiendo el respeto, incluso cuando no pensemos igual.',
 'Admiro tu fuerza y tu valentía. Sé que la vida te ha golpeado y que perder a tus padres hace poco ha dejado una ausencia que ninguna frase puede resolver. No quiero pedirte que seas fuerte todo el tiempo. También puedes extrañarlos, sentir tristeza y necesitar compañía. Nuestro hijo y yo estamos aquí, y quiero que sientas nuestro cariño también en esos días.',
 'Gracias por compartir tu vida conmigo. Gracias por ser parte de esta familia, por las veces que has sido piloto y por las veces que hemos cambiado de lugar para seguir adelante. Hay algo muy valioso en saber que podemos acompañarnos sin tener todas las respuestas. Quiero aprender a hacerlo cada vez mejor contigo.',
 'Cuando pienso en nuestras metas, me ilusiona lo que todavía podemos construir: cuidar nuestro matrimonio, ver crecer a nuestro hijo, apoyarnos en nuestros sueños y encontrar tiempo para disfrutar lo que ya tenemos. No hace falta que todo ocurra de golpe. Podemos seguir paso a paso, celebrando lo que avancemos y dándonos la mano cuando toque esperar.',
 'Aquello que me dijiste, "Estás hecho especialmente para mí", sigue siendo una de las frases que más cariño guardo. Somos dos almas rotas que se encontraron en este camino. Ojalá sepamos hacer de nuestro amor un lugar de cuidado, de paciencia y de libertad para ser nosotros mismos.',
 'Mi esposo, mi compañero, mi Pinche Mono: gracias por este viaje. Por los paisajes emocionantes y por seguir a mi lado cuando el cielo se nubla. Te amo. Que sigamos remando juntos hacia nuestros sueños, con nuestro hijo, con nuestra historia y con muchas ganas de escribir lo que viene. 🫰🏾💞'].join('\n\n');
 c.final={titulo:'Iván, el viaje sigue contigo',imagen:foto(29),sinopsis:'Cinco preguntas para escucharte, una carta y nuestros recuerdos en imágenes.',preguntas:['¿Qué momento de nuestra historia te emocionó más?','¿Qué te hace sentir querido y acompañado por mí?','¿Qué te gustaría que cuidáramos más como pareja?','¿Qué sueño te ilusiona construir en familia?','¿Qué quieres decirme después de este viaje?'],carta:()=>carta};
 c.creditos=[['Para','Iván, mi esposo'],['Nuestra historia','Casi seis años remando juntos'],['Nuestra familia','Tú, nuestro hijo y yo'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['La frase que guardo','Estás hecho especialmente para mí'],['Con todo mi amor','Te amo, Pinche Mono 🫰🏾💞']];
 c.postCreditos={imagen:foto(5),etiqueta:'NUESTRO VIAJE CONTINÚA',texto:'Unas veces piloto, otras copiloto… pero siempre a tu lado.',anuncio:'Seguimos remando juntos',subtitulo:'Por nuestra familia y por los sueños que vienen.',sorpresa:'Te amo, Pinche Mono. Vuelve cuando quieras recordar que este viaje también es nuestro hogar. 🫰🏾💞'};
})();
