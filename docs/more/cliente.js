(() => {
 const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const tracks=[['Yo voy contigo — Brisa Carrillo','yo-voy-contigo'],['Te regalo — Carla Morrison','te-regalo'],['Niña de mi corazón — La Arrolladora Banda El Limón','nina-de-mi-corazon']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}.mp3`}));
 const historia=`Querida hija,

Gracias por haber llegado a mi vida. Me has dado fuerza, valentía y motivación; me has enseñado muchas maneras de entender el amor. Has sido una gran compañera, una excelente maestra y me inspiras a ser mejor.

Nunca olvides que siempre estaré aquí para ti. Hoy quiero decirte: cree en ti. Eres demasiado talentosa, fuerte, hermosa; lo tienes todo para brillar.

Recuerda perseguir siempre tus sueños y buscar la felicidad. No hay manual, pero cree en ti: tú vas a poder llegar a donde quieras. Pídele a Dios sabiduría que guíe tus pasos.

Quiero una hija feliz, fuerte, independiente, que cuando caiga se levante y siempre con la frente en alto. Recuerda que Mamá estará para ayudarte siempre en lo que necesites.

No olvides que estaré delante de ti para animarte, detrás de ti para protegerte y al lado tuyo para que nunca te sientas sola.

A veces cometo errores y te pido perdón, pero recuerda: siempre estás en mi corazón y juntas vamos a enfrentar este mundo. Juntas aprenderemos de cada aventura y tropiezo; nos curaremos las heridas que salgan en el camino. No estás sola: tengo tu mano y no la soltaré nunca.

Con todo mi amor,
Tu mamá`;
 Object.assign(c.pareja,{nombreA:'Mamá',nombreB:'More',nombreCompletoA:'Mamá',nombreCompletoB:'More',apodos:['Mamá','Mi niña'],apodo:'Mi niña',fechaInicio:'',fechaBoda:'',anioInicio:'',anios:'',aniosManual:'',fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'Brisa Carrillo',viajes:[],dificiles:['Aprender juntas de cada aventura y tropiezo'],anecdota:'Gracias por enseñarme tantas maneras de entender el amor.',culpableAnecdota:2,gustosB:[],suenos:['Que seas feliz y creas en ti','Que persigas tus sueños con independencia','Que Dios guíe tus pasos'],mensajeFinal:historia});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(11),perfilPareja:foto(4),t0:foto(24),t1:foto(10),t2:foto(8),t3:foto(1),t4:foto(29),t5:foto(14),t6:foto(18),t7:foto(23),final:foto(27),puzzle:foto(15),puzzle2:foto(13),postCreditos:foto(1)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,password:'more',passwordAliases:[],pistaPassword:'El nombre con el que mamá te llama: cuatro letras.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'525575477504',email:'',endpoint:''});
 Object.assign(c.sitio,{titulo:'Siempre voy contigo',url:'https://streaming-us-4.rotfstudio.com/more/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'El amor de mamá, en cada capítulo',heroTag:'UN ORIGINAL PARA MORE',heroTop:'De mamá, con todo mi amor',sinopsis:'More, llegaste a mi vida y me enseñaste nuevas maneras de amar. Este regalo guarda nuestros recuerdos y algo que quiero que lleves siempre contigo: creo en ti, estoy orgullosa de ti y nunca estás sola.',generos:['Mamá e hija','Recuerdos','Sueños'],filaRecomendada:'Siempre voy contigo'});
 const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:96,musica:track.src,cancion:track.titulo,escenas:rows.map(([n,...texto])=>({img:foto(n),poster:foto(n),texto})),interaccion:null,recompensa:''});
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','More, mi hija'],['De','Mamá'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
 c.temporadas=[
 film(0,'Llegaste y me enseñaste a amar',24,tracks[2],'Gracias por llegar a mi vida y llenarla de fuerza, valentía y motivación. Una película sobre lo mucho que me has enseñado, mi niña.',[
 [24,'More, mirar esta foto es volver a sentir la ternura de tenerte cerca.','Gracias por haber llegado a mi vida.','Tu presencia me ha dado fuerza, valentía y motivación.','Ser tu mamá me ha enseñado maneras de amar que sigo descubriendo contigo.'],
 [27,'En esta imagen encuentro una parte de nuestro camino.','Has crecido, y yo también he aprendido a tu lado.','No existe un manual para hacerlo todo bien.','Pero sí existe este amor y mis ganas de cuidarlo cada día.'],
 [25,'Has sido mi compañera y también una gran maestra.','Me has enseñado que amar es escuchar y aprender.','Que puedo encontrar nuevas fuerzas en el cariño que siento por ti.','Y que siempre hay una oportunidad para ser una mejor mamá.'],
 [2,'A veces los recuerdos caben en una fotografía sencilla.','No hace falta una ocasión enorme para que un momento importe.','Estar cerca de ti es algo que agradezco de corazón.','Gracias por formar parte de tantas versiones de mi vida.'],
 [18,'More, contigo he aprendido muchas maneras de entender el amor.','Me inspiras a ser mejor y a seguir creciendo.','Quería hacerte este regalo para que pudieras volver a estas palabras.','Llegaste a mi vida, y te llevo siempre en mi corazón.']]),
 film(1,'Mi compañera de aventuras',10,tracks[1],'Un álbum de lo cotidiano y de las aventuras compartidas. Gracias por ser una compañía tan valiosa y por todos los recuerdos que guardamos juntas.',[
 [28,'Hay fotografías que me recuerdan cuánto disfruto compartir la vida contigo.','No necesito que todos los días sean extraordinarios.','También quiero agradecer los ratos sencillos que pasamos juntas.','La alegría de estar cerca y seguir creando recuerdos.'],
 [21,'Nuestro camino está hecho de momentos distintos.','Algunos se quedan en una imagen; otros solo en el corazón.','Hoy quiero detenerme a agradecer los que hemos compartido.','Y decirte lo mucho que significa tu compañía para mí.'],
 [30,'Me gusta pensar en todo lo que todavía podemos descubrir.','Que cada aventura nos deje algo bonito para recordar.','Que sigamos aprendiendo, incluso cuando algo no salga como esperábamos.','Y que nunca nos falten ganas de volver a intentarlo.'],
 [5,'También quiero guardar espacio para la alegría.','Para las fotos que miramos y nos hacen sonreír.','Para disfrutar de nuestra compañía sin tanta prisa.','Para recordar que el cariño también vive en lo sencillo.'],
 [6,'Gracias por ser una gran compañera, More.','Por todo lo que tu presencia me ha enseñado a valorar.','No sé cómo será cada nueva aventura de nuestra vida.','Sí sé que me ilusiona seguir compartiendo momentos contigo.']]),
 film(2,'Lo tienes todo para brillar',8,tracks[2],'Una dedicatoria a tu fuerza, tu talento y tu belleza. Quiero que te mires con confianza y que nunca olvides todo lo que puedes construir.',[
 [11,'Mi niña, hoy quiero pedirte algo: cree en ti.','Eres talentosa, fuerte y hermosa.','Hay tantas cosas buenas en ti que merecen ser reconocidas.','Lo tienes todo para brillar siendo tú misma.'],
 [12,'Me llena de ternura mirar estas fotografías de tu camino.','No hace falta tener todas las respuestas para seguir creciendo.','Puedes aprender, cambiar de idea y descubrir lo que deseas.','Tu vida merece ser vivida con confianza y con alegría.'],
 [8,'Quiero una hija feliz, fuerte e independiente.','Que pueda reconocer su valor también en los días difíciles.','Que recuerde que un tropiezo no borra todo lo que es.','Y que encuentre la fuerza para levantarse con la frente en alto.'],
 [7,'No hay un manual que te diga cómo vivir cada etapa.','Ojalá escuches tu corazón y cuides de ti en el camino.','Pídele a Dios sabiduría para que guíe tus pasos.','Y recuerda que puedes buscar apoyo cuando lo necesites.'],
 [14,'More, quiero que persigas tus sueños y busques la felicidad.','Que no olvides tu talento ni la fuerza que hay en ti.','Que aprendas a confiar en lo que puedes construir.','Mamá estará para animarte mientras encuentras tu propio camino.']]),
 film(3,'Tengo tu mano',1,tracks[0],'Delante para animarte, detrás para protegerte y a tu lado para que nunca te sientas sola. Esta es mi promesa de mamá.',[
 [1,'Esta imagen de nuestras manos dice algo que quiero que recuerdes.','No estás sola, More.','Tengo tu mano y no la soltaré nunca.','Mi amor por ti tiene un lugar en cada etapa de tu vida.'],
 [13,'A veces cometo errores, y quiero pedirte perdón.','También yo sigo aprendiendo en este camino.','Quiero tener la humildad de escucharte y reconocer lo que puedo mejorar.','Y que nunca dudes de lo importante que eres para mí.'],
 [20,'Si un día sientes que el camino se complica, recuerda estas palabras.','Mamá estará para ayudarte en lo que necesites.','No tienes que encontrar todas las respuestas de una sola vez.','Podemos respirar, hablar y aprender juntas.'],
 [26,'Quiero estar delante de ti para animarte.','Detrás de ti para protegerte.','Y al lado tuyo para que nunca te sientas sola.','Acompañarte con amor mientras creces y decides por ti misma.'],
 [15,'Juntas vamos a enfrentar este mundo.','Aprenderemos de cada aventura y de cada tropiezo.','Nos curaremos las heridas que salgan en el camino.','Siempre estás en mi corazón, mi niña.']]),
 {num:4,tipo:'serie',titulo:'Tu camino, mi compañía',anio:2026,clasificacion:'TP',imagen:foto(29),musica:tracks[0].src,cancion:tracks[0].titulo,sinopsis:'Tres episodios para el futuro: confiar en ti, levantarte cuando haga falta y seguir compartiendo la vida. Tus sueños son tuyos; mi amor te acompaña.',creditos:[['Protagonistas','Mamá y More'],['Nuestro deseo','Seguir aprendiendo juntas']],episodios:[
 ep('Atrévete a soñar','Quiero verte feliz, independiente y con confianza para perseguir lo que deseas.',tracks[1],[
 [3,'Me ilusiona pensar en todo lo que aún puedes descubrir de ti.','No quiero escribir tus sueños por ti.','Deseo que encuentres aquello que te haga feliz.','Y que sepas que tu mamá cree en ti.','Tu camino puede crecer a tu propio ritmo.'],
 [17,'Ojalá te des permiso de intentar cosas nuevas.','De aprender sin exigirte saberlo todo desde el principio.','De reconocer lo que disfrutas y lo que quieres cambiar.','Buscar la felicidad también es escucharte con cariño.','Lo que eres merece ese cuidado.'],
 [19,'Cuando mires hacia adelante, recuerda tu fuerza.','Persigue tus sueños y pide a Dios sabiduría para tus pasos.','No puedo prometerte un camino sin dificultades.','Sí quiero ofrecerte mi apoyo y mi amor en cada etapa.','More, confía en ti: tienes tanto por construir.']]),
 ep('Si caes, vuelve a levantarte','Los tropiezos también enseñan. Quiero acompañarte con paciencia y recordarte que siempre puedes volver a empezar.',tracks[0],[
 [9,'Hay días en los que las cosas no salen como una espera.','Eso no disminuye tu talento ni tu valor, mi niña.','Quiero que puedas mirarte con paciencia cuando algo te cueste.','Que encuentres una lección sin ser dura contigo.','Y que recuerdes que puedes volver a intentarlo.'],
 [16,'Deseo que seas fuerte y que también puedas pedir ayuda.','Que tu independencia tenga espacio para sentirte acompañada.','Que no confundas un tropiezo con el final de tus sueños.','A veces hace falta descansar antes de dar otro paso.','Mamá estará aquí para escucharte.'],
 [4,'Quiero verte levantarte con la frente en alto.','Aprenderemos juntas de lo que traiga cada etapa.','Y cuidaremos las heridas que aparezcan en el camino.','No estás sola, More; nunca lo olvides.','Mi mano y mi corazón siguen contigo.']]),
 ep('Nos quedan tantos capítulos','Un deseo de mamá: seguir escuchándonos, aprender juntas y hacer espacio para nuevos recuerdos.',tracks[1],[
 [22,'Quiero que nuestra historia siga teniendo tiempo para nosotras.','Para hablar con calma y escucharnos de verdad.','Para decir gracias sin esperar una fecha especial.','Para compartir también las pequeñas alegrías.'],
 [23,'Me gustaría que sigamos haciendo espacio para los recuerdos.','Que un día miremos nuevas fotografías con ternura.','Que cada una guarde algo de lo que hemos aprendido.','Y que el cariño siga acompañando nuestras distintas etapas.'],
 [29,'Deseo que recorras tu vida con confianza, mi niña.','Que encuentres felicidad y cuides de tus sueños.','Yo seguiré agradeciendo la oportunidad de ser tu mamá.','Y aprendiendo a acompañarte con el amor que mereces.'],
 [10,'Gracias por ser mi compañera y mi maestra, More.','Por darme fuerza y enseñarme tantas maneras de amar.','Que Dios guíe tus pasos y te ayude a reconocer tu luz.','Con todo mi amor, hoy y en cada capítulo: tu mamá.']]) ]}
 ];
 c.extras=[{titulo:'Gracias por llegar',img:foto(24),texto:'Me has dado fuerza, valentía y motivación.'},{titulo:'Creo en ti',img:foto(11),texto:'Eres talentosa, fuerte, hermosa. Lo tienes todo para brillar.'},{titulo:'Tu propia luz',img:foto(8),texto:'Quiero una hija feliz, fuerte e independiente.'},{titulo:'Nunca estás sola',img:foto(1),texto:'Tengo tu mano y no la soltaré nunca.'}];
 c.final={titulo:'More, de mi corazón al tuyo',imagen:foto(27),sinopsis:'Un espacio para lo que tú sientes y una carta con todo lo que mamá quiere que recuerdes.',preguntas:['¿Qué recuerdo con mamá te hizo sonreír al ver nuestras fotos?','¿Qué te gustaría que compartiéramos más seguido?','¿Qué sueño te ilusiona perseguir en esta etapa de tu vida?','¿Cómo te gustaría que mamá te acompañara cuando un día sea difícil?','¿Qué quisieras decirle hoy a mamá?'],carta:()=>historia};
 c.creditos=[['Para','More, mi hija'],['De','Tu mamá'],['Nuestra historia','Gracias por enseñarme tantas maneras de amar'],['Hecho de','Nuestros recuerdos, gratitud y amor incondicional'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Lo que deseo para ti','Una vida feliz, con fuerza e independencia']];
 c.postCreditos={imagen:foto(1),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'More, tengo tu mano y no la soltaré nunca.',anuncio:'Siempre voy contigo',subtitulo:'Con todo mi amor, tu mamá.',sorpresa:'Delante de ti para animarte, detrás de ti para protegerte y al lado tuyo para que nunca te sientas sola. Cree en ti, persigue tus sueños y recuerda cuánto te amo.'};
})();
