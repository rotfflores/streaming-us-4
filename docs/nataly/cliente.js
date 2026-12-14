(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
const tracks=[['La Incondicional — Luis Miguel','la-incondicional'],['Te Amaré','te-amare'],['Un te amo','un-te-amo'],['El Uno Para El Otro — DKDA','el-uno-para-el-otro']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}-climax.mp3`}));
Object.assign(c.pareja,{nombreA:'',nombreB:'Nataly',nombreCompletoA:'',nombreCompletoB:'Nataly',apodos:['Mi amor','Nataly'],apodo:'Mi amor',fechaInicio:'',anioInicio:'',aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:'La Incondicional',artista:'Luis Miguel',viajes:[],dificiles:[],anecdota:'Nunca me voy a arrepentir de haber llegado a esa tienda donde te vi por primera vez y en donde todo le dio sentido a mi vida porque te conocí.',culpableAnecdota:2,gustosB:[],suenos:['Cuidar nuestro amor cada día','Escucharnos y acompañarnos','Construir nuevos recuerdos juntos'],mensajeFinal:'Nataly, nunca me voy a arrepentir de haber llegado a aquella tienda. Ahí te vi por primera vez y conocerte le dio un nuevo sentido a mi vida. Quiero seguir eligiéndote con cariño, atención y hechos. Te amo.'});
Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(2),perfilPareja:foto(1),t0:foto(1),t1:foto(2),t2:foto(3),t3:foto(4),t4:foto(5),t5:foto(6),t6:foto(7),t7:foto(7),final:foto(7),puzzle:foto(1),puzzle2:foto(2),postCreditos:foto(3)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:tracks[0].src,videoFinal:'assets/video/desde-que-te-vi.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'nataly',passwordAliases:[],pistaPassword:'Tu nombre, en minúsculas.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'523921069814',email:'',endpoint:''});
Object.assign(c.sitio,{titulo:'Desde que te vi',url:'https://streaming-us-4.rotfstudio.com/nataly/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor y un encuentro inolvidable',heroTag:'UNA HISTORIA SOLO PARA NATALY',heroTop:'Todo comenzó al verte',sinopsis:'Llegué a una tienda y terminé encontrando a alguien que le dio un nuevo sentido a mi vida. Nataly, estas cuatro películas y esta serie guardan lo que siento por ti, lo que agradezco y todo lo que sueño compartir contigo.',generos:['Romance','Nuestra historia','Para Nataly'],filaRecomendada:'Lo que siento desde que te conocí'});
const scene=([n,...texto])=>typeof n==='number'?{img:foto(n),texto}:n.startsWith('video:')?{video:`assets/video/recuerdo-${n.slice(6)}.mp4`,poster:`assets/video/recuerdo-${n.slice(6)}-poster.webp`,texto}:{img:`assets/ambiente/${n}.webp`,texto};
const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,imagen:foto(rows.find(r=>typeof r[0]==='number')[0]),duracion:104,musica:track.src,cancion:track.titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','Nataly'],['El comienzo','Aquella tienda donde te vi'],['Una dedicatoria','Con todo mi amor'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
c.temporadas=[
film(0,'Aquella tienda, aquella primera mirada',1,tracks[0],'Nunca me voy a arrepentir de haber llegado a ese lugar. Ahí empezó lo más bonito: conocerte.',[
['lago','Hay lugares que dejan de ser un punto en el camino','y se convierten en parte de nuestra historia.'],
[1,'Nataly, nunca me voy a arrepentir','de haber llegado a aquella tienda.'],
['bosque','Ahí te vi por primera vez.','Hoy vuelvo a ese recuerdo con todo mi cariño.'],
['montanas','No sabía lo que iba a significar conocerte.','No imaginaba cuánto ibas a importarme.'],
['cascada','Aquel encuentro le dio un nuevo sentido a mi vida.','Por eso quise convertirlo en estas palabras.'],
['estrellas','Me gusta pensar que, entre tantos caminos,','hubo uno que me llevó hasta ti.'],
['cumbre','Si pudiera volver a ese momento,','volvería a llegar a esa tienda.'],
['lago','Porque ahí estabas tú.','Y conocerte es algo que siempre voy a agradecer.']]),
film(1,'El sentido que encontré en ti',2,tracks[1],'Una película para decirte cuánto significas para mí y por qué ese primer encuentro sigue tan presente.',[
[2,'Nataly, hay una parte de mi vida','que miro de otra manera desde que te conocí.'],
['estrellas','A veces cuesta explicar algo tan grande.','Por eso hoy lo digo con calma, a mi manera.'],
['video:01','Me gusta detenerme en tu mirada,','en esos gestos que hacen que seas tan tú.'],
['lago','Conocerte me dio una nueva ilusión.','Una razón más para mirar adelante con alegría.'],
['bosque','No quiero guardar lo que siento solo para mí.','Quiero que sepas lo importante que eres.'],
['montanas','Deseo que mi cariño se sienta en lo cotidiano:','en mi atención, en mi tiempo, en mis palabras.'],
['cascada','Que esta historia tenga espacio para tu voz,','para lo que sueñas y para lo que necesitas.'],
['cumbre','Gracias por existir en mi camino, Nataly.','Qué bonito que aquella vez pude conocerte.']]),
film(2,'Gracias por cruzarte en mi camino',3,tracks[2],'Un agradecimiento por aquel encuentro y por todo el cariño que me inspira tu presencia.',[
[3,'Hoy quiero empezar con una palabra sencilla:','gracias, Nataly.'],
['bosque','Gracias por aquel encuentro','que hoy tiene tanto valor para mí.'],
['lago','Por inspirarme estas ganas de escribirte,','de dedicarte canciones y de hacerte sonreír.'],
['cascada','Quiero aprender a agradecer también con hechos.','Con atención y cariño en nuestra forma de tratarnos.'],
['montanas','Deseo escucharte cuando quieras hablar','y acompañarte sin apagar tu propia luz.'],
['estrellas','Me ilusiona seguir conociendo tus ideas,','lo que te alegra y lo que quieres para tu vida.'],
['cumbre','Que nunca dé por hecho tenerte cerca.','Que sepa valorar lo que compartimos.'],
['lago','Si algo quiero que te lleves de esta película,','es la certeza de lo mucho que significas para mí.']]),
film(3,'Todo lo que sueño contigo',4,tracks[3],'Un futuro escrito como deseo: más tiempo juntos, nuevas memorias y un amor que se cuide cada día.',[
[4,'Cuando pienso en lo que viene,','me ilusiona imaginarte a mi lado.'],
['montanas','Sueño con sumar momentos sencillos.','Conversaciones largas y tiempo para nosotros.'],
['lago','Con descubrir nuevos lugares cuando podamos','y guardar fotografías que aún no existen.'],
['bosque','Estos paisajes son una invitación a imaginar','todo lo bonito que todavía podemos construir.'],
['cascada','Quiero acompañar tus metas,','celebrar tus avances y respetar tus decisiones.'],
['estrellas','Me gustaría que el amor se parezca a eso:','apoyo, confianza y ganas de crecer juntos.'],
['cumbre','No hace falta tener resuelto todo el futuro','para querer dar un buen paso hoy.'],
['lago','Mi deseo es seguir eligiendo esta historia,','con ternura, paciencia y mucho amor por ti.']]),
{num:4,tipo:'serie',titulo:'Las razones para seguir eligiéndote',anio:2026,clasificacion:'TP',imagen:foto(5),musica:tracks[1].src,cancion:tracks[1].titulo,sinopsis:'Tres episodios sobre lo que siento, lo que quiero cuidar y lo que deseo construir contigo, Nataly.',creditos:[['Para','Nataly'],['Con todo mi amor','Desde que te conocí']],episodios:[
ep('Lo que a veces no sé decir','Un episodio para poner en palabras el cariño que me inspira conocerte.',tracks[1],[
[5,'Nataly, este episodio es para las palabras','que a veces se quedan esperando el momento.'],
['estrellas','Quiero que sepas que te amo','y que tu presencia tiene un valor enorme para mí.'],
['lago','Que recuerdo aquella tienda con cariño,','porque ahí pude verte por primera vez.'],
['bosque','Me gusta encontrar maneras de acercarme a ti.','Hoy elegí canciones, imágenes y estas líneas.'],
['cascada','Ojalá este regalo te saque una sonrisa','y te haga sentir todo el amor con que lo preparé.'],
['montanas','También quiero aprender a preguntarte','cómo te sientes y qué necesitas de mí.'],
['cumbre','Porque decirte que te amo','también es hacer espacio para escucharte.'],
['estrellas','Aquí hay una dedicatoria con tu nombre.','Y en cada palabra, mis ganas de quererte bien.']]),
ep('El amor que quiero cuidar','Pequeños propósitos para que el cariño se sienta en nuestra vida diaria.',tracks[2],[
[6,'Lo bonito que siento por ti','me inspira a pensar en cómo quiero cuidarlo.'],
['bosque','Quiero que podamos hablar con confianza,','sin tener que adivinar lo que el otro siente.'],
['lago','Que encontremos tiempo para estar presentes,','con atención y sin ir siempre de prisa.'],
['montanas','Deseo reconocer mis errores','y tener la disposición de hacerlo mejor.'],
['cascada','Que el respeto acompañe nuestras palabras','y la ternura también viva en los detalles.'],
['estrellas','Me gustaría celebrar contigo lo pequeño:','una buena noticia, una idea, una tarde tranquila.'],
['cumbre','No quiero dejar todo el cariño en esta pantalla.','Quiero llevarlo a mi manera de estar contigo.'],
['lago','Nataly, mi propósito es sencillo de decir','y merece esfuerzo cada día: quererte bien.']]),
ep('Volvería a encontrarte','Un cierre que vuelve al comienzo y abre espacio para todo lo que viene.',tracks[3],[
[7,'Hay algo que quiero repetir al llegar al final:','qué alegría haber coincidido contigo.'],
['lago','La historia empezó en aquella tienda.','Este regalo nació de lo que siento al recordarlo.'],
['video:02','Tu manera de mirar, tus gestos, tu sonrisa.','Me gusta guardar estos pequeños momentos tuyos.'],
['bosque','Hoy me llevo la ilusión de seguir descubriéndote.','De conocer mejor tus sueños y compartir los míos.'],
['montanas','Deseo que tengamos nuevas historias para contar,','nuevas fotografías y más motivos para agradecer.'],
['cascada','Y que, cuando volvamos a mirar este regalo,','nos dé alegría recordar lo que lo inspiró.'],
['estrellas','Nunca me voy a arrepentir de haber llegado ahí.','Conocerte le dio un nuevo sentido a mi vida.'],
['cumbre','Nataly, volvería a recorrer aquel camino.','Volvería a encontrarte. Te amo.']])]}];
c.extras=[{titulo:'Aquella primera mirada',img:foto(1),texto:'La tienda donde empezó esta historia.'},{titulo:'Lo que significas para mí',img:foto(2),texto:'Conocerte le dio un nuevo sentido a mi vida.'},{titulo:'Mi agradecimiento',img:foto(3),texto:'Qué alegría que nuestros caminos se cruzaran.'},{titulo:'Nuestro siguiente capítulo',img:foto(4),texto:'Todo lo que sueño construir contigo.'}];
const carta=[
'Nataly:',
'Nunca me voy a arrepentir de haber llegado a esa tienda donde te vi por primera vez. Ese es el recuerdo al que vuelvo cuando pienso en cómo comenzó todo. Un lugar al que llegué sin saber cuánto iba a significar y que hoy guardo con un cariño enorme, porque ahí pude conocerte.',
'Conocerte le dio un nuevo sentido a mi vida. Quise decirte eso de una forma que pudieras recorrer despacito: con fotografías, con canciones y con palabras que hablan de ti y de lo que siento. Ojalá en cada parte de este regalo puedas reconocer el amor con el que está hecho.',
'Gracias por haberte cruzado en mi camino. Por inspirarme esta ilusión y estas ganas de encontrar maneras de hacerte sentir querida. Me gusta pensar en aquel primer encuentro y en todo lo que despertó en mí. Hay recuerdos que se vuelven importantes precisamente porque tienen el nombre de alguien, y este tiene el tuyo.',
'Quiero seguir conociéndote. Escuchar tus ideas, saber qué te alegra, qué te preocupa y qué sueñas para tu vida. Me gustaría que sintieras la confianza de hablar conmigo y que yo sepa darte tiempo, atención y respeto. Quererte también significa hacer espacio para tu mundo.',
'Deseo cuidar la forma en la que nos tratamos. Que sepamos hablar con cariño, reconocer lo que necesitamos mejorar y agradecer los detalles. Que el amor no se quede solo en las canciones que escuchas aquí, sino que se sienta en los gestos de cada día.',
'Cuando pienso en el futuro, imagino posibilidades: nuevos momentos juntos, lugares que quizá podamos conocer y fotografías que algún día nos recordarán otras etapas. Son deseos que me ilusionan. Quiero acompañar tus metas y compartir contigo las mías, con la libertad de ir construyendo nuestro camino paso a paso.',
'También sueño con lo sencillo. Con tener tiempo para conversar, reírnos, descansar y disfrutar la compañía. Con celebrar una buena noticia y encontrar maneras de apoyarnos cuando algo nos cueste. Me gustaría que nuestra historia siga teniendo ternura, confianza y motivos para sonreír.',
'Si pudiera volver al instante anterior a conocerte, volvería a llegar a esa tienda. Volvería a elegir el camino que me permitió verte por primera vez. No porque supiera de antemano todo lo que vendría, sino por la alegría que hoy me da saber que pude encontrarte.',
'Nataly, gracias por darle a aquel encuentro un lugar tan especial en mi vida. Este regalo es una forma de decirte que te amo y que deseo seguir construyendo cosas bonitas contigo. Cuando quieras volver a estas palabras, aquí estarán: con tu nombre, con nuestras imágenes y con todo mi cariño.\n\nTe amo.\nCon todo mi amor.'
].join('\n\n');
c.final={titulo:'Nataly, volvería a encontrarte',imagen:foto(7),sinopsis:'Cinco preguntas para ti, una carta con todo mi amor y un video con tus siete fotografías.',preguntas:['¿Qué sentiste al recorrer este regalo?','¿Cómo recuerdas aquella primera vez que nos vimos?','¿Qué pequeño momento te gustaría compartir conmigo?','¿Qué sueño te ilusiona que construyamos juntos?','¿Qué te gustaría decirme después de ver nuestra historia?'],carta:()=>carta};
c.creditos=[['Para','Nataly'],['El comienzo','Aquella tienda donde te vi por primera vez'],['Banda sonora','La Incondicional · Te Amaré · Un te amo · El Uno Para El Otro'],['Nuestra próxima historia','Todo lo bonito que nos falta construir'],['Una dedicatoria','Con todo mi amor']];
c.postCreditos={imagen:foto(3),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Nataly, todo comenzó al verte.',anuncio:'Volvería a llegar a aquella tienda.',subtitulo:'Volvería a encontrarte.',sorpresa:'Este regalo siempre tendrá un lugar para ti. Vuelve cuando quieras recordar lo mucho que significas para mí. Te amo.'};
})();
