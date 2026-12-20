/* Cumpleaños de Alexa · De mamá · Paquete 79 */
(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`, portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
const tracks=[['Neo Roneo — Rusowsky, LATIN MAFIA','neo-roneo'],['bby romeo — rusowsky y ralphie choo','bby-romeo'],['K — Eslabon Armado','k']].map(([titulo,n])=>({titulo,src:`assets/audio/${n}.mp3`}));
const carta=`Alexa, mi princesa:

¡Feliz cumpleaños! Hoy quiero regalarte un ratito para ti: para mirar tus fotografías, escuchar tu música y sentir todo el amor con el que mamá preparó esta sorpresa.

Ver tus imágenes desde pequeña me llena de ternura. Hay tanto cariño en poder mirar distintas etapas de tu vida y reconocer en ellas a mi hija. No caben todos mis sentimientos en una pantalla, pero sí mis ganas de decirte que eres muy importante para mí.

Gracias por ser mi hija. Gracias por traer a mi vida la oportunidad de amar así, de aprender y de seguir descubriéndote. Quiero escucharte con atención, conocer lo que te ilusiona y hacer espacio para lo que sientes. Ser tu mamá también significa seguir aprendiendo a acompañarte.

Me gusta que tengas tus propios favoritos: el payaso, las Chivas, Avatar y estas canciones que acompañan el regalo. Quiero celebrar esas cosas que te hacen sonreír. No necesito entender cada gusto exactamente igual que tú para interesarme por tu mundo y disfrutar de escucharte hablar de él.

Mi princesa, mi amor no depende de que todo te salga bien. No tienes que ser perfecta ni tener todas las respuestas. Deseo que puedas equivocarte sin dejar de confiar en ti, descansar cuando lo necesites y pedir apoyo cuando algo se sienta difícil.

Para este nuevo año de tu vida deseo que encuentres motivos para reír, personas que te traten con respeto y metas que nazcan de ti. Que puedas aprender algo que te emocione, descubrir nuevos lugares y sentir orgullo de los pasos que vayas dando, por pequeños que parezcan.

Yo también tengo deseos que quiero convertir en acciones: dedicarte tiempo, escucharte sin tanta prisa y recordarte con hechos que cuentas conmigo. Quiero celebrar tus alegrías y acompañarte con cariño mientras eliges tu camino.

Cuando vuelvas a este regalo, ojalá sientas un abrazo mío. Uno que te recuerde que tienes un lugar enorme en mi corazón y que me alegra muchísimo ser tu mamá.

Feliz cumpleaños, Alexa, mi princesa. Que tu próximo capítulo tenga mucho de ti y muchas razones para ser feliz.

Con todo mi amor,
Mamá`;
c.pareja={nombreA:'Mamá',nombreB:'Alexa',nombreCompletoA:'Mamá',nombreCompletoB:'Alexa, mi princesa',apodo:'mi princesa',apodos:['mi princesa','Alexa'],fechaInicio:'',anioInicio:'',fechaCodigo:'',aniversario:'',ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'Rusowsky, LATIN MAFIA',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:['El payaso','Las Chivas','Avatar'],suenos:['Que seas feliz siendo tú','Que te animes a descubrir lo que te ilusiona','Que siempre sepas que puedes contar con mamá'],mensajeFinal:carta};
c.fotos={hero:'assets/fotos/hero.webp',perfilB:foto(1),perfilPareja:foto(18),t0:foto(7),t1:foto(18),t2:foto(11),t3:foto(2),t4:foto(26),t5:foto(14),t6:foto(12),t7:foto(24),final:portada(24),puzzle:foto(12),puzzle2:foto(14),postCreditos:foto(24)};
c.media={intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/feliz-cumple-alexa.mp4',audioRemitente:''};
c.acceso={demo:false,password:'649a507b53359ecd0e0d662ad4261bfe255ec06b40f0dbb7ac74818d9e93dd19',pistaPassword:'Ese apodo de cuento con el que mamá te llama, en una palabra.',estreno:''};
c.notificacion={whatsapp:'523141029168',email:'',endpoint:''};
c.sitio={titulo:'Alexa, mi princesa',url:'https://streaming-us-4.rotfstudio.com/alexa-princesa/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'De mamá para su hija',heroTag:'FELIZ CUMPLEAÑOS, MI PRINCESA',heroTop:'Alexa · Hoy la protagonista eres tú',sinopsis:'Alexa, hoy celebramos tu vida. Mamá reunió tus fotografías, tus canciones y muchas palabras de cariño para regalarte un cumpleaños al que puedas volver siempre que quieras sentir un abrazo.',generos:['Familia','Cumpleaños','Para Alexa'],filaRecomendada:'Un regalo de mamá'};
const ambiente=n=>({img:`assets/ambiente/${n}.mp4`,poster:`assets/ambiente/${n}.webp`});
const scenes=rows=>rows.map(([m,...texto])=>m===null?{texto:texto.join('\n')}:typeof m==='number'?{img:foto(m),poster:foto(m),texto}:typeof m==='string'?{img:`assets/ambiente/${m}.webp`,texto}:{...m,texto});
const ep=(titulo,tr,rows,duracion=88)=>({titulo,duracion,descripcion:titulo,musica:tr.src,cancion:tr.titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
const film=(num,titulo,n,tr,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:tr.src,cancion:tr.titulo,top10:num===0,sinopsis,creditos:[['De','Mamá'],['Para','Alexa, mi princesa'],['Banda sonora',tr.titulo]],episodios:[ep(titulo,tr,rows)]});
c.temporadas=[
film(0,'El estreno de mi princesa',1,tracks[0],'Tus fotografías, desde pequeña hasta hoy, y la alegría de celebrar tu cumpleaños.',[
[7,'Alexa, esta historia comienza con muchísimo amor.','Hoy miro tus primeras fotos con una ternura enorme.'],
[13,'Qué bonito poder volver a verte así.','Guardar una imagen también es darle un lugar al cariño.'],
[8,'Cada etapa tuya merece su propio capítulo.','Cada versión de ti tiene un lugar en mi corazón.'],
[9,'No hay que detener el tiempo para querer un recuerdo.','Basta mirarlo con calma y dejar que nos haga sonreír.'],
[10,'Hoy reuní algunas de esas imágenes para ti.','Para que puedas recorrerlas a tu manera.'],
[ambiente('atardecer'),'Y entre una foto y la siguiente, un deseo:','que la vida te regale muchos días bonitos.'],
[1,'Hoy la protagonista eres tú, Alexa.','Mi hija, mi princesa, la cumpleañera de esta historia.'],
[null,'¡Feliz cumpleaños!','Este estreno va con todo mi amor. Mamá.']]),
film(1,'El abrazo de mamá',18,tracks[2],'Un recordatorio de cuánto te quiero y del lugar que tienes en mi vida.',[
[3,'Alexa, quiero decirte algo sencillo:','me alegra muchísimo ser tu mamá.'],
[4,'Gracias por ocupar un lugar tan grande en mi vida.','Por darme tantas razones para mirar con cariño.'],
[5,'Quiero seguir haciendo tiempo para ti.','Para conversar, escucharte y compartir.'],
['cielo','Mi cariño también quiere convertirse en acciones.','En paciencia, atención y ganas de comprenderte.'],
[6,'No tienes que tener un día perfecto','para poder contarme cómo te sientes.'],
[18,'Quiero que encuentres en mí a alguien que te escuche.','Que puedas acercarte con tus alegrías y tus dudas.'],
[24,'Esta película guarda un abrazo de mamá.','Uno que puedes volver a buscar cuando quieras.'],
[null,'Te quiero mucho, mi princesa.','Hoy y en todos tus próximos capítulos.']]),
film(2,'Un universo muy Alexa',11,tracks[1],'El payaso, las Chivas, Avatar y esas pequeñas cosas que hacen tu mundo tan tuyo.',[
[11,'Hay cosas que te hacen sonreír de una forma especial.','El payaso tiene su lugar entre tus favoritos.'],
[14,'Las Chivas también entran en esta historia.','Porque celebrar tus gustos es otra manera de celebrarte a ti.'],
[12,'Y Avatar abre la puerta a otros mundos.','A la imaginación y a las historias que te gusta descubrir.'],
[19,'Que nunca falten historias que te emocionen.','Ni curiosidad para encontrar una nueva favorita.'],
[27,'También hay alegría en los planes sencillos.','En detenerse un momento y disfrutar.'],
[28,'Quiero conocer lo que te gusta hoy.','Y seguir escuchándote cuando descubras cosas nuevas.'],
[ambiente('olas'),'Que este año tenga música, risas y sorpresas bonitas.','Cosas pequeñas que lo hagan sentirse tuyo.'],
[null,'Alexa, me encanta que tengas tu propio mundo.','Ojalá siempre te sientas libre de ser tú.']]),
film(3,'Todo lo bonito que viene',2,tracks[0],'Los deseos de mamá para tu nuevo año: alegría, confianza y sueños a tu manera.',[
[2,'Hoy comienza otro año de tu vida.','No hace falta tenerlo todo planeado para disfrutarlo.'],
[15,'Deseo que encuentres algo que te ilusione.','Una idea, una canción, algo nuevo que aprender.'],
[16,'Que camines cerca de personas que te quieran bien.','Con respeto por lo que eres y por lo que sientes.'],
['horizonte','Que tus metas nazcan de ti.','Y puedas darles tiempo para crecer.'],
[17,'Ojalá celebres tus pasos pequeños.','También los que solo tú sabes cuánto costaron.'],
[20,'Que conserves espacio para descubrir.','Para hacer preguntas y mirar el mundo con curiosidad.'],
[25,'Yo quiero acompañarte con cariño.','Darte ánimo y alegrarme contigo cuando algo te salga bien.'],
[null,'Por un nuevo año muy tuyo, Alexa.','Que te encuentres muchas razones para ser feliz.']]),
{num:4,tipo:'serie',titulo:'Cartas para tus próximos capítulos',anio:2026,clasificacion:'TP',imagen:portada(26),musica:tracks[2].src,cancion:tracks[2].titulo,sinopsis:'Tres capítulos de mamá para Alexa: celebrar, confiar en ti y recordar que cuentas conmigo.',creditos:[['De','Mamá'],['Para','Alexa, mi princesa']],episodios:[
ep('Hoy toca celebrarte',tracks[1],[
[21,'Un cumpleaños merece una pausa.','Para recordar lo bonito que es tenerte aquí.'],
[26,'Hoy el deseo más grande es para ti:','que tengas un año con alegría y mucho cariño.'],
[ambiente('atardecer'),'Que puedas disfrutar de lo sencillo.','Una canción, una charla, una tarde que se sienta bonita.'],
[null,'No hace falta que este día sea perfecto.','Lo especial es que celebra tu vida.'],
[null,'Alexa, gracias por ser mi hija.','Hoy quiero decírtelo con tiempo y con todo mi corazón.'],
[null,'¡Feliz cumpleaños, mi princesa!','Esta historia te celebra a ti.'] ],66),
ep('Confía en lo que eres',tracks[0],[
[22,'Cada etapa guarda algo valioso de ti.','Y todavía hay mucho que puedes descubrir.'],
[23,'Tu valor no depende de compararte con nadie.','Tienes tu propio ritmo y tu propia voz.'],
['cielo','Puedes cambiar de idea y volver a intentar.','Aprender también tiene espacio para los errores.'],
[null,'Deseo que te hables con cariño.','Que reconozcas lo que haces y lo que vas aprendiendo.'],
[null,'No necesitas ser perfecta para que te quiera.','Mi cariño no es un premio: ya lo tienes.'],
[null,'Confío en tus ganas de descubrir tu camino.','Y quiero escucharte mientras lo encuentras.'] ],66),
ep('Aquí está mamá',tracks[2],[
[29,'Hay días para reír y días para pedir un abrazo.','En todos, quiero que sepas que cuentas conmigo.'],
[30,'Quiero seguir compartiendo momentos contigo.','De esos que después da gusto volver a mirar.'],
[ambiente('olas'),'Mi meta como mamá es seguir aprendiendo a acompañarte.','Con más escucha, paciencia y tiempo para ti.'],
[null,'Si alguna vez no sabes cómo empezar,','puedes decirme: mamá, quiero hablar.'],
[null,'Ojalá este regalo te deje esa certeza:','tienes un lugar enorme en mi corazón.'],
[null,'Feliz cumpleaños, Alexa, mi princesa.','Con todo mi amor, Mamá.'] ],66)
]}
];
c.extras=[{titulo:'Mi princesa',img:foto(1),texto:'Hoy celebramos tu vida, Alexa.'},{titulo:'Tu universo',img:foto(12),texto:'Avatar, el payaso y las Chivas: un espacio para tus favoritos.'},{titulo:'Con amor, mamá',img:foto(18),texto:'Un abrazo para este cumpleaños y los días que vienen.'}];
c.final={titulo:'Una carta de mamá',imagen:portada(24),sinopsis:'Palabras para mi princesa y un espacio para que me cuentes lo que sueñas.',preguntas:['¿Qué imagen de este regalo te hizo sonreír más?','¿Qué te gustaría hacer o aprender en este nuevo año de tu vida?','¿Qué cosa de ti te hace sentir orgullosa?','¿Cómo te gustaría que te acompañara como mamá?','¿Qué te gustaría decirme después de ver este regalo?'],carta:()=>carta};
c.creditos=[['De','Mamá'],['Para','Alexa, mi princesa'],['Celebramos','Tu cumpleaños'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Paisajes','Pexels'],['','Tu próximo capítulo empieza contigo.']];
c.postCreditos={imagen:foto(24),etiqueta:'UN ÚLTIMO ABRAZO',texto:'Alexa, mi princesa, qué alegría tenerte en mi vida.',anuncio:'¡Feliz cumpleaños!',subtitulo:'Con todo mi amor, Mamá.',sorpresa:'Vuelve cuando quieras recordar cuánto te quiero.'};
})();
