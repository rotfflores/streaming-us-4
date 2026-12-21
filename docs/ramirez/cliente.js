(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
const tracks=[['Sé Que Te Amo — Los Temerarios','se-que-te-amo'],['Veinte años menos — Rómulo Caicedo','veinte-anos-menos'],['Lo Tienes Todo — Julión Álvarez y su Norteño Banda','lo-tienes-todo'],['Eso y Más — Joan Sebastian','eso-y-mas']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}-climax.mp3`}));
const original='Amor mío este año no fue como esperamos en muchos aspectos más sin embargo me enseñaste a ser más fuerte y quererte más eres una persona admirable y deseo de todo corazón que este año que finaliza quede atrás para empezar nuevamente, Historias y aventuras juntos no olvides que siempre cuentas conmigo Juntos hasta el final 🙏🏻🫶🏼❤️ Se te ama';
Object.assign(c.pareja,{nombreA:'Tu amor',nombreB:'Ramirez',nombreCompletoA:'Con todo mi amor',nombreCompletoB:'Ramirez',apodos:['Amor mío','Mi amor'],apodo:'Amor mío',fechaInicio:'',anioInicio:'',aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'Los Temerarios',viajes:[],dificiles:['Este año no fue como esperábamos en muchos aspectos.'],anecdota:'Me enseñaste a ser más fuerte y a quererte más.',culpableAnecdota:2,gustosB:['Amor','Compañía','Aventuras','Esperanza','Recuerdos'],suenos:['Empezar una nueva etapa juntos','Vivir nuevas historias y aventuras','Seguir apoyándonos hasta el final'],mensajeFinal:original});
Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(2),perfilPareja:foto(8),t0:foto(1),t1:foto(5),t2:foto(7),t3:foto(11),t4:foto(3),t5:foto(6),t6:foto(9),t7:foto(12),final:foto(10),puzzle:foto(8),puzzle2:foto(2),postCreditos:foto(12)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:tracks[0].src,videoFinal:'assets/video/juntos-hasta-el-final.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'ramirez',passwordAliases:[],pistaPassword:'Tu apellido, en minúsculas.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'522942830010',email:'',endpoint:''});
Object.assign(c.sitio,{titulo:'Juntos hasta el final',url:'https://streaming-us-4.rotfstudio.com/ramirez/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, fortaleza y nuevos comienzos',heroTag:'UNA HISTORIA SOLO PARA RAMIREZ',heroTop:'Por todo lo que viene juntos',sinopsis:'Amor mío: este año nos enseñó a ser más fuertes y a querernos más. Hoy quiero agradecerte, recordarte cuánto te admiro y soñar contigo las historias que todavía nos esperan.',generos:['Romance','Nuestra historia','Nuevos comienzos'],filaRecomendada:'Nuestra fuerza, nuestro amor'});
const scene=([n,...texto])=>typeof n==='number'?{img:foto(n),texto}:n.startsWith('video:')?{video:`assets/ambiente/${n.slice(6)}.mp4`,poster:`assets/ambiente/${n.slice(6)}-poster.webp`,texto}:{img:`assets/ambiente/${n}.webp`,texto};
const ep=(titulo,descripcion,t,rows)=>({titulo,descripcion,duracion:104,musica:tracks[t].src,cancion:tracks[t].titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
const film=(num,titulo,n,t,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:tracks[t].src,cancion:tracks[t].titulo,top10:num===0,sinopsis,creditos:[['Para','Ramirez'],['Con todo mi amor','Siempre cuentas conmigo'],['Nuestra promesa','Juntos hasta el final'],['Banda sonora',tracks[t].titulo]],episodios:[ep(titulo,sinopsis,t,rows)]});
c.temporadas=[
film(0,'El amor que nos hizo fuertes',1,0,'Este año no fue como esperábamos. Entre todo lo que pasó, me enseñaste a ser más fuerte y a quererte más.',[
['video:olas','Amor mío, este año no fue','como lo habíamos esperado.'],
[1,'Hubo mucho que aprender.','Y entre todo eso, aprendí a quererte más.'],
['bosque','Hoy quiero hacer una pausa','para decirte lo que llevo en el corazón.'],
[2,'Me enseñaste a ser más fuerte.','Eso tiene un valor inmenso para mí.'],
['montanas','Admiro a la persona que eres.','Quiero que lo recuerdes siempre.'],
['lago','No tengo todas las respuestas,','pero sí tengo ganas de seguir contigo.'],
['estrellas','Que lo difícil de este año quede atrás.','Que lo aprendido nos ayude a avanzar.'],
['amanecer','Aquí comienza este regalo:','con gratitud, esperanza y mucho amor.']]),
film(1,'Una persona admirable',5,2,'Una dedicatoria para agradecer tu compañía y reconocer la fortaleza que me has inspirado.',[
[5,'Ramirez, eres una persona admirable.','Quería que estas palabras fueran para ti.'],
['cascada','Gracias por lo que me has enseñado.','Por inspirarme a encontrar más fuerza.'],
['bosque','Hay aprendizajes que se quedan','porque nacen del cariño.'],
[8,'A tu lado he aprendido a quererte más.','Y quiero seguir demostrando ese amor.'],
['video:atardecer','Me gustaría agradecerte más seguido,','sin esperar una ocasión especial.'],
['lago','Escucharte con calma.','Preguntarte cómo estás de verdad.'],
['montanas','Que mi admiración se note','en la manera en que te acompaño.'],
['estrellas','Amor mío, gracias por ser tú.','Se te ama con todo el corazón.']]),
film(2,'Siempre cuentas conmigo',7,0,'Una promesa sencilla: acompañarte, escucharte y cuidar lo que estamos construyendo.',[
[7,'No olvides que siempre cuentas conmigo.','Quiero que estas palabras te abracen.'],
['bosque','Deseo ser compañía en tus días,','también cuando necesites descansar.'],
['lago','Quiero escuchar tus inquietudes','y celebrar contigo tus alegrías.'],
[10,'Hay cariño en todo lo que deseo para nosotros.','Y mucha ilusión por lo que viene.'],
['video:olas','Que podamos hablar con confianza,','sin dejar para después lo que sentimos.'],
['cascada','Que sepamos apoyarnos','y respetar los tiempos de cada uno.'],
['montanas','Mi deseo es seguir creciendo contigo.','Cuidar nuestro amor con hechos.'],
['amanecer','Juntos hasta el final.','No olvides que aquí estoy para ti.']]),
film(3,'Volver a empezar contigo',11,1,'Dejar atrás este año y mirar hacia adelante: nuevos comienzos, historias y aventuras juntos.',[
[11,'Deseo de todo corazón','que podamos empezar nuevamente.'],
['video:atardecer','Dejar atrás el peso de este año','y hacer espacio para lo que viene.'],
['bosque','Quiero que nuestra nueva etapa','tenga paciencia y mucho cariño.'],
[12,'Me ilusiona pensar en nuevas historias.','En todas las aventuras que podremos compartir.'],
['montanas','Sueño con apoyarte en tus metas','y encontrar caminos que nos hagan bien.'],
['lago','Hacer planes juntos.','Disfrutar también los días sencillos.'],
['cascada','Estos paisajes acompañan nuestros deseos.','Son horizontes para imaginar.'],
['estrellas','Amor mío, lo que viene me ilusiona.','Porque deseo vivirlo contigo.']]),
{num:4,tipo:'serie',titulo:'Historias que todavía nos esperan',anio:2026,clasificacion:'TP',imagen:foto(3),musica:tracks[2].src,cancion:tracks[2].titulo,sinopsis:'Tres capítulos para agradecer, cuidar nuestro presente y mirar con esperanza hacia una nueva etapa.',creditos:[['Para','Ramirez'],['Nuestra promesa','Juntos hasta el final']],episodios:[
ep('Guardar lo bonito','Entre los aprendizajes del año también hay cariño que merece quedarse.',2,[
[3,'Quiero guardar lo bonito de nosotros.','Volver a mirar lo que nos acerca.'],
['video:olas','Que estas fotografías sean una pausa,','una manera de sentirnos cerca.'],
['bosque','Quiero aprender a agradecer','los momentos que a veces pasan deprisa.'],
[4,'Estas imágenes tienen un lugar aquí,','junto a todo el amor que te tengo.'],
['lago','Mirarlas me invita a cuidar el presente.','A dar tiempo a lo que importa.'],
['montanas','Deseo que sigamos sumando recuerdos','que podamos mirar con cariño.'],
['cascada','Y cuando necesites una palabra bonita,','que encuentres estas.'],
['estrellas','Ramirez, se te ama.','Hoy y en cada nueva página.']]),
ep('Quererte también en lo cotidiano','El amor que deseo cuidar con tiempo, atención y pequeños gestos.',3,[
[6,'Quiero seguir encontrando maneras','de hacerte sentir mi cariño.'],
['bosque','Escucharte sin prisas.','Disfrutar una conversación contigo.'],
['lago','Preguntarte qué sueñas','y acompañarte en lo que te ilusiona.'],
['video:atardecer','Que podamos darnos calma','cuando el día sea difícil.'],
['montanas','Y compartir la alegría','cuando lleguen motivos para celebrar.'],
['cascada','Me enseñaste a ser más fuerte.','Quiero cuidar ese aprendizaje.'],
['estrellas','Que querernos más se convierta','en acciones de cada día.'],
['amanecer','Amor mío, siempre cuentas conmigo.','También en los días más sencillos.']]),
ep('Nuestro próximo capítulo','Nuevas aventuras y una promesa que quiero llevar conmigo: juntos hasta el final.',1,[
[9,'Hay historias que todavía nos esperan.','Me ilusiona escribirlas contigo.'],
['video:olas','Deseo que el año que termina','dé paso a una etapa con más calma.'],
['bosque','Que encontremos tiempo para nosotros,','para escucharnos y hacer planes.'],
['montanas','Que tus metas tengan mi apoyo.','Que sepamos animarnos a seguir.'],
['lago','Quiero que vengan nuevas aventuras.','Y nuevas razones para sonreír juntos.'],
['cascada','Que cada comienzo nos encuentre','con ganas de cuidarnos.'],
['estrellas','No olvides lo importante:','eres una persona admirable.'],
['amanecer','Juntos hasta el final. 🙏🏻🫶🏼❤️','Se te ama, Ramirez.']])]}];
c.extras=[{titulo:'Más fuertes juntos',img:foto(1),texto:'Me enseñaste a ser más fuerte y a quererte más.'},{titulo:'Mi admiración por ti',img:foto(5),texto:'Eres una persona admirable.'},{titulo:'Siempre cuentas conmigo',img:foto(7),texto:'Aquí estoy para acompañarte.'},{titulo:'Por lo que viene',img:foto(11),texto:'Nuevas historias y aventuras juntos.'}];
const carta=[
'Amor mío, Ramirez:',
'Este año no fue como esperábamos en muchos aspectos. Hay cosas que pesan cuando las miramos de cerca, y hoy no quiero dejar que ocupen todo el espacio de nuestra historia. Quiero detenerme también en lo que me has enseñado: a ser más fuerte y a quererte más.',
'Eres una persona admirable. Lo digo con todo el corazón. Mi deseo es que te sientas valorado, acompañado y querido; que mi cariño se note en cómo te escucho, en el tiempo que compartimos y en las ganas de seguir construyendo juntos.',
'Gracias por inspirarme esa fortaleza. Gracias por todo lo que este camino me ha permitido aprender de ti y de nosotros. Quiero cuidar ese aprendizaje, tener más paciencia y encontrar maneras de demostrarte lo importante que eres para mí.',
'Deseo de todo corazón que este año que finaliza quede atrás para empezar nuevamente. Que podamos llevarnos lo que nos ayude a crecer y soltar lo que ya no necesitamos cargar. Me ilusiona imaginar una etapa con más calma, más conversaciones y más espacio para disfrutar nuestra compañía.',
'Quiero nuevas historias y aventuras juntos. Hacer planes que nos emocionen, acompañar nuestras metas y disfrutar también los días que parecen sencillos. Que haya tiempo para una sonrisa, para una fotografía y para decirnos lo que sentimos.',
'No olvides que siempre cuentas conmigo. Quiero escucharte cuando necesites hablar, alegrarme contigo por tus logros y estar presente cuando haga falta un poco de apoyo. Deseo que podamos pedirnos ayuda con confianza y tratarnos con ternura.',
'Este regalo reúne nuestras fotografías, tus canciones y las palabras que quería dedicarte. Los paisajes acompañan lo que sueño para nosotros: caminos abiertos y oportunidades para comenzar. Cada vez que vuelvas aquí, ojalá sientas todo este cariño.',
'Y quiero dejarte también mi mensaje tal como nació:',
original,
'Con todo mi amor.\nJuntos hasta el final.'
].join('\n\n');
c.final={titulo:'Ramirez, juntos hasta el final',imagen:foto(10),sinopsis:'Una carta de corazón, cinco preguntas y nuestras doce fotografías en un montaje especial.',preguntas:['¿Qué sentiste al recorrer este regalo?','¿Qué aprendizaje de este año te gustaría conservar?','¿Qué te gustaría que cuidemos más en nuestra nueva etapa?','¿Qué historia o aventura sueñas con vivir juntos?','¿Qué quieres decirme después de leer estas palabras?'],carta:()=>carta};
c.creditos=[['Para','Ramirez'],['Con todo mi amor','Siempre cuentas conmigo'],['Nuestra fuerza','Aprender a querernos más'],['Banda sonora','Los Temerarios · Rómulo Caicedo · Julión Álvarez · Joan Sebastian'],['Nuestra promesa','Juntos hasta el final']];
c.postCreditos={imagen:foto(12),etiqueta:'NUESTRO PRÓXIMO CAPÍTULO',texto:'Amor mío, todavía hay mucho por vivir.',anuncio:'Nuevas historias. Nuevas aventuras. Juntos.',subtitulo:'Juntos hasta el final. 🙏🏻🫶🏼❤️',sorpresa:'Vuelve cuando quieras sentir este cariño cerca. Aquí están nuestras fotografías y mi deseo de empezar nuevamente contigo. Se te ama.'};
})();
