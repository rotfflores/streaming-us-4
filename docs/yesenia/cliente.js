(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
const tracks=[['Mi razón de ser — Banda MS','mi-razon-de-ser'],['La pareja ideal — Marisela y Marco Antonio Solís','la-pareja-ideal'],['Mi Preciosa Mujer','mi-preciosa-mujer']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}-climax.mp3`}));
Object.assign(c.pareja,{nombreA:'Tu compañero de vida',nombreB:'Yesenia',nombreCompletoA:'Con todo mi amor',nombreCompletoB:'Yesenia',apodos:['Mi amor','Mi preciosa mujer'],apodo:'Mi amor',fechaInicio:'',anioInicio:0,aniosManual:16,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:'Mi razón de ser',artista:'Banda MS',viajes:[],dificiles:[],anecdota:'Dieciséis años de relación y una hija de catorce años, Valentina.',culpableAnecdota:2,gustosB:['Familia','Compañía','Cariño','Recuerdos','Amor'],suenos:['Seguir cuidando nuestra relación','Acompañar a Valentina mientras crece','Construir más momentos juntos'],mensajeFinal:'Yesenia, gracias por estos dieciséis años juntos y por la familia que compartimos. Tú y Valentina tienen un lugar inmenso en mi corazón. Quiero seguir eligiéndote, escuchándote y cuidando lo que hemos construido. Te amo.'});
Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(20),perfilPareja:foto(5),t0:foto(1),t1:foto(3),t2:foto(15),t3:foto(18),t4:foto(11),t5:foto(14),t6:foto(16),t7:foto(20),final:foto(5),puzzle:foto(18),puzzle2:foto(20),postCreditos:foto(19)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:tracks[0].src,videoFinal:'assets/video/dieciseis-anos.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'yesenia',passwordAliases:[],pistaPassword:'Tu nombre, en minúsculas.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'524441792323',email:'',endpoint:''});
Object.assign(c.sitio,{titulo:'Dieciséis años eligiéndote',url:'https://streaming-us-4.rotfstudio.com/yesenia/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor y familia',heroTag:'UNA HISTORIA SOLO PARA YESENIA',heroTop:'16 años de amor · Una familia con Valentina',sinopsis:'Yesenia: dieciséis años de relación, una hija que nos llena el corazón y muchas páginas por escribir. Cuatro películas y una serie para agradecerte, abrazar nuestros recuerdos y soñar con lo que viene.',generos:['Romance','Familia','Nuestra historia'],filaRecomendada:'Lo bonito de seguir juntos'});
const scene=([n,...texto])=>typeof n==='number'?{img:foto(n),texto}:n.startsWith('video:')?{video:`assets/ambiente/${n.slice(6)}.mp4`,poster:`assets/ambiente/${n.slice(6)}-poster.webp`,texto}:{img:`assets/ambiente/${n}.webp`,texto};
const ep=(titulo,descripcion,t,rows)=>({titulo,descripcion,duracion:104,musica:tracks[t].src,cancion:tracks[t].titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
const film=(num,titulo,n,t,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:tracks[t].src,cancion:tracks[t].titulo,top10:num===0,sinopsis,creditos:[['Para','Yesenia'],['Nuestra historia','16 años de relación'],['Nuestra familia','Con Valentina'],['Banda sonora',tracks[t].titulo]],episodios:[ep(titulo,sinopsis,t,rows)]});
c.temporadas=[
film(0,'Dieciséis años eligiéndote',1,0,'Una dedicatoria a lo que hemos construido y al amor que quiero seguir cuidando.',[
[1,'Yesenia, llevamos dieciséis años juntos.','Y hoy quiero dedicarte un momento solo para nosotros.'],
['lago','No sé cómo guardar tantos años en unas palabras.','Pero sí sé por dónde empezar: gracias.'],
[2,'Gracias por compartir tu vida conmigo.','Por ser parte de tantos recuerdos que llevo dentro.'],
['video:atardecer','El tiempo sigue su camino.','Yo deseo que sigamos encontrándonos en él.'],
[4,'Estas imágenes guardan nuestra cercanía.','Me gusta volver a mirarlas y pensar en ti.'],
['bosque','Quiero que el cariño se note en los días sencillos.','En escucharte, acompañarte y hacerte sentir querida.'],
['estrellas','Dieciséis años merecen una pausa,','una canción y un abrazo sin prisa.'],
['cumbre','Este regalo lleva tu nombre, Yesenia.','Y mis ganas de seguir eligiéndote.']]),
film(1,'La familia que llevamos en el corazón',3,1,'Valentina, nuestros dieciséis años de relación y la alegría de compartir una familia.',[
[3,'Nuestra historia también tiene otro nombre precioso:','Valentina.'],
['lago','Tiene catorce años.','Y un lugar enorme en nuestra vida.'],
[6,'Miro nuestras fotos en familia','y siento que hay mucho por agradecer.'],
['bosque','Gracias por compartir conmigo','esta parte tan importante de nuestra historia.'],
[12,'Quiero que sigamos haciendo espacio para estar juntos.','Para escucharnos y disfrutar nuestra compañía.'],
['video:olas','Deseo que Valentina crezca sintiéndose querida.','Con confianza para contarnos sus sueños.'],
['estrellas','Y que entre las metas de cada uno','siempre encontremos tiempo para la familia.'],
['cumbre','Tú y Valentina son parte de lo más valioso de mi vida.','Qué bonito poder decir: nuestra familia.']]),
film(2,'Gracias por ser tú, Yesenia',5,2,'Una película de gratitud por tu compañía y por los detalles que deseo valorar cada día.',[
[5,'Yesenia, hoy quiero mirarte con calma.','Y recordarte lo importante que eres para mí.'],
['cascada','Después de tantos años,','quiero seguir encontrando maneras de agradecerte.'],
[8,'Me gusta vernos cerca en estas fotografías.','Guardar algo de lo que sentimos al estar juntos.'],
['video:atardecer','Gracias por compartir tus días conmigo.','Por todo lo que forma parte de nuestro nosotros.'],
[9,'Quiero que sepas que tu compañía importa.','Que tienes un lugar muy especial en mi corazón.'],
['bosque','Deseo aprender a escucharte mejor.','Preguntarte cómo estás y darte mi atención.'],
['lago','Que nunca nos falten palabras amables,','respeto y tiempo para abrazarnos.'],
['estrellas','Mi preciosa mujer, gracias por ser tú.','Este cariño también quiere convertirse en hechos.']]),
film(3,'Lo que todavía sueño contigo',15,0,'Más tiempo juntos, una familia unida y nuevas páginas para seguir escribiendo.',[
[15,'Cuando pienso en lo que viene,','me ilusiona seguir compartiéndolo contigo.'],
['montanas','No necesito tener todo resuelto','para saber qué deseo cuidar: a nosotros.'],
[18,'Seguir tomándonos de la mano.','Hacer espacio para acompañarnos de verdad.'],
['video:olas','Sueño con más momentos de calma,','conversaciones largas y planes que nos ilusionen.'],
[13,'Que podamos seguir celebrando la vida.','Y reconocer la alegría de tenernos cerca.'],
['cumbre','Deseo que apoyemos nuestras metas.','Que el crecimiento de uno también alegre al otro.'],
['lago','Y acompañar a Valentina en lo que viene,','respetando su voz y sus propios sueños.'],
['estrellas','Dieciséis años son una parte preciosa del camino.','Yo quiero seguir construyendo contigo.']]),
{num:4,tipo:'serie',titulo:'Nuestro amor, todos los días',anio:2026,clasificacion:'TP',imagen:foto(11),musica:tracks[1].src,cancion:tracks[1].titulo,sinopsis:'Tres episodios para celebrar la compañía, la familia y el amor que se cuida a diario.',creditos:[['Para','Yesenia'],['Con amor','Tu compañero de vida']],episodios:[
ep('Lo bonito de estar cerquita','Una dedicatoria a la compañía que vuelve especial el tiempo juntos.',1,[
[7,'Hay fotos que me invitan a detenerme.','A recordar lo bonito de compartir el mismo momento.'],
['bosque','Quiero que encontremos ratitos para nosotros.','Aunque el día venga lleno de pendientes.'],
[10,'Un beso, una sonrisa, estar cerca.','Pequeñas formas de decir: aquí estoy.'],
['video:atardecer','Que sigamos disfrutando la compañía.','Sin necesitar siempre una ocasión especial.'],
[11,'Me gusta vernos juntos, Yesenia.','Y pensar en todo lo que aún podemos compartir.'],
['lago','Una salida sencilla, una canción,','una conversación que se alarga porque estamos a gusto.'],
['cascada','Quiero agradecer esos momentos mientras pasan.','Estar presente y hacerte sentir mi cariño.'],
['estrellas','Entre todos los planes posibles,','también deseo este: un ratito más contigo.']]),
ep('Un hogar para nuestros sueños','Valentina y el deseo de seguir cuidando nuestra vida en familia.',2,[
[14,'Dieciséis años juntos nos han traído hasta aquí.','Hoy quiero mirar lo que tenemos con gratitud.'],
['lago','Nuestra hija Valentina tiene catorce años.','Y deseo acompañarla con amor mientras crece.'],
['bosque','Que encuentre en nosotros escucha y confianza.','Que sepa que sus ideas tienen un lugar.'],
[16,'Yesenia, también quiero cuidar nuestro espacio de pareja.','Seguir conociéndote y escuchando tus ilusiones.'],
['video:olas','Sueño con un hogar donde podamos hablar.','Donde el respeto acompañe nuestras diferencias.'],
['montanas','Que celebremos los pasos de Valentina.','Y también los sueños que cada uno quiere alcanzar.'],
['cascada','Quiero aprender a acompañarte mejor.','Con paciencia, atención y mucho cariño.'],
['estrellas','Nuestra familia merece ese cuidado cotidiano.','Y yo quiero poner de mi parte.']]),
ep('Te volvería a elegir','Un cierre para decirte gracias y dejar abierta la siguiente página de nuestra historia.',0,[
[19,'Yesenia, estas palabras son para ti.','Para la mujer con quien comparto dieciséis años de vida.'],
['bosque','Gracias por nuestra historia.','Por la familia y por los recuerdos que guardamos.'],
['video:atardecer','No conozco todas las páginas que vienen.','Pero me ilusiona escribirlas con cariño.'],
[20,'Quiero seguir mirándote con ternura.','Y encontrar más formas de demostrarte mi amor.'],
['lago','Que nos escuchemos incluso cuando cueste.','Que sepamos pedir lo que necesitamos con respeto.'],
['montanas','Que haya nuevos momentos para nosotros','y muchas alegrías junto a Valentina.'],
['estrellas','Hoy celebro lo que somos.','Y agradezco que esta historia tenga tu nombre.'],
['cumbre','Dieciséis años eligiéndote.','Con todo mi amor, para ti, Yesenia.']])]}];
c.extras=[{titulo:'Dieciséis años juntos',img:foto(1),texto:'Una historia que sigue creciendo.'},{titulo:'Nuestra familia',img:foto(3),texto:'Con Valentina en el corazón.'},{titulo:'Siempre cerquita',img:foto(18),texto:'El cariño en los pequeños gestos.'},{titulo:'Lo que viene',img:foto(15),texto:'Más páginas por escribir juntos.'}];
const carta=[
'Yesenia, mi amor:',
'Quise regalarte algo que pudieras recorrer con calma: nuestras fotografías, tres canciones especiales y estas palabras. A veces la vida va tan deprisa que dejamos para después lo que merece decirse hoy. Por eso hoy quiero detenerme y decirte cuánto significa para mí compartir mi vida contigo.',
'Llevamos dieciséis años en esta relación. Al escribirlo siento gratitud por la historia que hemos construido. No quiero que el paso del tiempo haga que deje de valorar tu compañía. Deseo seguir mirándote con atención y encontrar nuevas maneras de recordarte lo importante que eres para mí.',
'Nuestra historia también vive en Valentina, nuestra hija de catorce años. Pensar en nuestra familia me llena el corazón. Gracias por compartir conmigo esta parte de nuestra vida. Quiero que sigamos acompañándola mientras crece, que pueda contarnos sus ideas y que encuentre en nosotros amor, respeto y confianza.',
'Las fotografías de este regalo guardan nuestra cercanía: las imágenes en familia, los momentos juntos y esas manos que se encuentran. Me gusta mirarlas porque me invitan a agradecer. No necesito ponerle una fecha a cada imagen para sentir lo valioso que es tener estos recuerdos contigo.',
'También quiero hablarte de lo que deseo cuidar. Quiero escucharte con más calma, preguntarte por tus sueños y dedicarte tiempo de verdad. Que mi cariño se note en mi manera de tratarte, en respetar lo que sientes y en hacer espacio para estar presentes el uno para el otro.',
'Me ilusiona que sigamos disfrutando los momentos sencillos. Una conversación sin prisa, una salida, una canción compartida o un abrazo al terminar el día. Deseo que encontremos esas pequeñas oportunidades de acercarnos y que nunca nos parezcan demasiado pequeñas para agradecerlas.',
'Cuando pienso en el futuro, deseo más vida compartida. Apoyarnos en nuestras metas, acompañar a Valentina en sus propias ilusiones y seguir construyendo un hogar en el que podamos hablar con confianza. Los paisajes de este regalo son una forma de imaginar lo que viene: calma, posibilidades y un camino abierto para nosotros.',
'Sé que cuidar una relación se hace todos los días. Por eso, además de estas palabras, quiero tener la intención de acompañarte con hechos: escuchar, agradecer, respetar y buscar tiempo para nosotros. Quiero que tengas espacio para ser tú y que sientas cuánto te valoro.',
'Yesenia, gracias por estos dieciséis años juntos, por nuestra familia y por todo lo que forma parte de nuestra historia. Tú y Valentina tienen un lugar inmenso en mi corazón. Hoy te dedico este regalo con ternura y con la ilusión de seguir sumando recuerdos a tu lado.',
'Te amo. Y quiero seguir eligiéndote.\n\nCon todo mi amor,\nTu compañero de vida.'
].join('\n\n');
c.final={titulo:'Yesenia, esta carta es para ti',imagen:foto(5),sinopsis:'Cinco preguntas, una carta y un montaje de nuestros recuerdos.',preguntas:['¿Qué sentiste al recorrer este regalo?','¿Qué recuerdo de nuestros dieciséis años guardarías para siempre?','¿Qué te gustaría que sigamos cuidando como pareja?','¿Qué sueño te ilusiona compartir conmigo y con Valentina?','¿Qué te gustaría decirme al terminar esta historia?'],carta:()=>carta};
c.creditos=[['Para','Yesenia'],['Nuestra historia','16 años de relación'],['Nuestra familia','Con Valentina, nuestra hija de 14 años'],['Banda sonora','Mi razón de ser · La pareja ideal · Mi Preciosa Mujer'],['Paisajes','Horizontes para imaginar'],['Con todo mi amor','Tu compañero de vida']];
c.postCreditos={imagen:foto(18),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Yesenia, todavía hay mucho por compartir.',anuncio:'La siguiente página la seguimos escribiendo juntos.',subtitulo:'Dieciséis años eligiéndote.',sorpresa:'Vuelve cuando quieras a nuestras fotografías, a estas canciones y a estas palabras. Aquí queda guardado un pedacito de todo lo que siento por ti.'};
})();
