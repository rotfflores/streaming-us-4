(() => {
 const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const tracks=[['Cuenta Conmigo — Río Roma','cuenta-conmigo'],['HERMANO — Tony García','hermano'],['Tal Como Eres — Gerardo Ortiz ft. Kevin Ortiz','tal-como-eres'],['Hermanos — Pimpinela','hermanos']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}-climax.mp3`}));
 Object.assign(c.pareja,{nombreA:'Tu hermana',nombreB:'Checo',nombreCompletoA:'',nombreCompletoB:'Sergio',apodos:['Enano','Checo','Hermanito'],apodo:'Enano',fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:'Cuenta Conmigo',artista:'Río Roma',viajes:[],dificiles:['Peleas y desacuerdos que no nos separan'],anecdota:'Me enseñaste a manejar aunque no tienes paciencia; a cambio yo te alimento. Y esos viajes con destinos equivocados salieron mejor de lo esperado.',culpableAnecdota:2,gustosB:[],suenos:['Seguir juntos como hermanos','Cuidar nuestra unión familiar','Crear más recuerdos y viajes juntos'],mensajeFinal:'Te llamo Enano aunque eres más alto que yo. Para mí siempre serás mi hermanito. Gracias por apoyarme en cada locura, por ser un papá para mis hijos y por ayudarme a verlos crecer. Te amo, hermano: aun cuando no esté de acuerdo contigo, siempre puedes contar conmigo.'});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(14),perfilPareja:foto(1),t0:foto(29),t1:foto(3),t2:foto(21),t3:foto(28),t4:foto(2),t5:foto(17),t6:foto(26),t7:foto(27),final:foto(1),puzzle:foto(1),puzzle2:foto(29),postCreditos:foto(27)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:[tracks[3].src,tracks[1].src,tracks[2].src,tracks[0].src,tracks[3].src],canciones:[tracks[3].titulo,tracks[1].titulo,tracks[2].titulo,tracks[0].titulo,tracks[3].titulo],musica:tracks[0].src,videoFinal:'assets/video/siempre-mi-hermanito.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,password:'checo',passwordAliases:[],pistaPassword:'El nombre con el que todos te conocemos, en minúsculas.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'525589891208',email:'',endpoint:''});
 Object.assign(c.sitio,{titulo:'Siempre mi hermanito',url:'https://streaming-us-4.rotfstudio.com/checo/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Hermanos, familia y recuerdos',heroTag:'UN REGALO DE TU HERMANA',heroTop:'Checo · Enano de cariño, gigante en mi vida',sinopsis:'Un vaso de leche, galletas y una vida de complicidad. Cuatro películas y una serie para agradecerte las risas, los viajes y todo lo que has hecho por mis hijos y por mí. Sergio, aunque seas más alto, siempre serás mi hermanito.',generos:['Hermanos','Familia','Basada en nuestros recuerdos'],filaRecomendada:'Leche, galletas y un Enano'});
 let ambiente=0;
 const scene=([n,...texto])=>{
  if(n)return {img:foto(n),poster:foto(n),texto};
  ambiente++;
  if(ambiente>25){const id=ambiente===26?'olas':'atardecer';return {video:`assets/ambiente/${id}.mp4`,poster:`assets/ambiente/${id}-poster.webp`,texto};}
  return {img:`assets/ambiente/paisaje-${String(ambiente).padStart(2,'0')}.webp`,texto};
 };
 const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:104,musica:track.src,cancion:track.titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','Checo · Sergio'],['De','Tu hermana'],['Nuestra historia','Una vida siendo hermanos'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
 c.temporadas=[
 film(0,'Leche, galletas y un Enano',29,tracks[3],'La infancia compartida y ese apodo que nunca te quedará grande: siempre serás mi hermanito.',[
 [1,'Te llamo Enano aunque eres más alto que yo.','Para mí siempre serás mi hermanito.'],
 [0,'Antes de todas estas palabras,','hubo un vaso de leche y unas galletas.'],
 [29,'Compartimos la infancia.','Y esos recuerdos pequeños siguen siendo enormes para mí.'],
 [0,'Eras el niño más latoso e inquieto.','También el más valiente.'],
 [14,'Me gusta pensar en todo lo que has crecido,','sin dejar de reconocer a aquel hermanito.'],
 [15,'No hay palabras para agradecerle a la vida','la fortuna de tenerte como hermano.'],
 [0,'El cariño también tiene apodos.','El tuyo guarda toda una vida de complicidad.'],
 [0,'Sergio, te digo Enano con todo mi amor.','Y así te voy a seguir diciendo.']]),
 film(1,'Un papá para mis hijos',3,tracks[1],'Gracias por acompañarme y por ayudarme a ver crecer a mis hijos. Tu presencia merece estas palabras.',[
 [3,'Hay un agradecimiento que llevo muy dentro:','gracias por estar para mis hijos.'],
 [12,'Por ser un papá para ellos.','Por ayudarme a verlos crecer.'],
 [0,'No sé cómo medir todo lo que eso significa.','Sí sé cuánto te lo agradezco.'],
 [19,'Cuando vuelvo a mirar nuestras fotografías,','me conmueve encontrarte en sus recuerdos.'],
 [20,'Tu lugar en nuestra familia es inmenso.','Eres mi hermano y alguien muy importante para ellos.'],
 [0,'Gracias por apoyarme en cada locura.','Por acompañarme también en esta de ser mamá.'],
 [23,'Sergio, quiero que lo sepas:','valoro de corazón todo lo que has hecho por nosotros.'],
 [0,'Ojalá la vida nos regale más tiempo juntos.','Más momentos para seguir viéndolos crecer.']]),
 film(2,'Tú manejas, yo te alimento',21,tracks[2],'Clases de manejo sin mucha paciencia, comida como recompensa y destinos equivocados que terminaron en buenos recuerdos.',[
 [21,'Gracias por la locura de enseñarme a manejar.','¡Y eso que no tienes paciencia!'],
 [0,'Solo de recordarlo me da risa.','Hay cosas que únicamente una hermana puede agradecer así.'],
 [6,'A cambio, yo te alimento.','Y mira que eso sale más caro, jajajaja.'],
 [0,'Tenemos nuestra propia forma de decirnos cariño.','Entre bromas, apoyo y una que otra ocurrencia.'],
 [16,'Gracias también por todos nuestros viajes.','Incluso los que tenían el destino equivocado.'],
 [0,'Esos terminaron saliendo mejor de lo esperado.','Y nos dejaron recuerdos que hoy agradezco.'],
 [24,'Contigo siempre hay algo para recordar.','Y alguna razón para volver a reírnos.'],
 [0,'Ojalá todavía nos falten muchas aventuras.','Con buen rumbo… o con una buena anécdota.']]),
 film(3,'Aunque no esté de acuerdo',28,tracks[0],'Podemos pelear, pensar distinto y volver a escucharnos. Mi apoyo como hermana sigue aquí.',[
 [7,'Hemos tenido peleas y desacuerdos.','Y aun así seguimos unidos.'],
 [0,'No tenemos que pensar igual en todo','para saber cuánto nos queremos.'],
 [8,'Nos mantenemos juntos.','Cuidándonos y protegiéndonos.'],
 [10,'Gracias por siempre escucharme.','Por darme un lugar cuando necesito hablar.'],
 [0,'Quiero que también encuentres eso en mí.','Una hermana dispuesta a escucharte.'],
 [28,'Aunque no esté de acuerdo contigo,','siempre puedes contar conmigo.'],
 [0,'Tu hermana está aquí, Enano.','Para celebrar contigo y acompañarte cuando cueste.'],
 [0,'Te amo, hermano.','Eso no cambia por una discusión.']]),
 {num:4,tipo:'serie',titulo:'Enano, una vida de hermanos',anio:2026,clasificacion:'TP',imagen:foto(2),musica:tracks[3].src,cancion:tracks[3].titulo,sinopsis:'Tres capítulos sobre lo que nos une: nuestras bromas, los viajes y las ganas de seguir compartiendo la vida como hermanos.',creditos:[['Para','Checo'],['Con cariño','Tu hermana'],['La historia continúa','Juntos, unidos y protegiéndonos']],episodios:[
 ep('El consentido de mi mamá','Una broma de hermana y una certeza: te amo, aunque seas el consentido.',tracks[2],[
 [2,'Te amo, hermano.','Aunque seas el consentido de mi mamá.'],
 [0,'Sí, también tenía que decirlo aquí.','¡Una hermana no deja pasar esa oportunidad!'],
 [4,'Entre bromas y recuerdos,','me sale recordarte lo mucho que te quiero.'],
 [0,'Eres inquieto, valiente y parte de mi historia.','Mi hermanito, incluso cuando me sacas de quicio.'],
 [5,'Nuestra familia guarda tantos momentos.','Algunos caben en una foto; otros, en una carcajada.'],
 [0,'No necesito esperar a una fecha especial','para darte las gracias por estar.'],
 [18,'Estas palabras tienen cariño de hermana.','Del que también se dice con bromas.'],
 [0,'Puedes ser el consentido, Sergio.','Yo sigo teniendo la suerte de ser tu hermana.']]),
 ep('Un destino equivocado, un gran recuerdo','Viajes que no salieron como pensábamos y aun así salieron mejor. Gracias por esas historias.',tracks[3],[
 [9,'Hay recuerdos que empiezan con un plan.','Y terminan siendo otra historia.'],
 [0,'Como esos viajes con destinos equivocados','que salieron mejor de lo esperado.'],
 [11,'Gracias por cada recuerdo que tenemos.','Por los que todavía nos hacen sonreír.'],
 [0,'No hace falta ponerle fecha a todo.','Hay momentos que reconocemos con solo mirarnos.'],
 [17,'Vuelvo a nuestras fotografías','y agradezco el tiempo que hemos compartido.'],
 [0,'Qué fortuna tener historias en común.','Y poder decir: ¿te acuerdas de aquella vez?'],
 [22,'Me gustaría seguir sumando recuerdos contigo.','Nuevos caminos y motivos para reírnos.'],
 [0,'Que el siguiente destino nos sorprenda.','Y que podamos volver a contarlo juntos.']]),
 ep('Que la vida nos encuentre juntos','Mis deseos para lo que viene: seguir cerca, escucharnos y cuidar nuestra unión.',tracks[0],[
 [13,'Hermanito, te amo.','Espero que la vida nos siga dando la fortuna de estar juntos.'],
 [0,'Quiero seguir escuchándote.','Y agradecerte más seguido lo que significas para mí.'],
 [25,'Que no nos falten momentos en familia.','Ni tiempo para acompañarnos.'],
 [0,'Que podamos hablar después de las diferencias.','Y seguir cuidando lo que nos une.'],
 [26,'Sueño con más risas, más recuerdos,','y con seguir viendo crecer a mis hijos contigo cerca.'],
 [0,'Que nunca te falte esta certeza:','tienes una hermana que te quiere muchísimo.'],
 [27,'Gracias por ser mi hermano, Sergio.','Por cada locura, cada apoyo y cada recuerdo.'],
 [0,'Para el mundo puedes ser Checo.','Para mí, siempre serás mi hermanito.']]) ]}
 ];
 c.extras=[{titulo:'Un vaso de leche y galletas',img:foto(29),texto:'Nuestros recuerdos pequeños tienen un lugar enorme en mi corazón.'},{titulo:'Gracias por mis hijos',img:foto(3),texto:'Por ser un papá para ellos y ayudarme a verlos crecer.'},{titulo:'Una clase inolvidable',img:foto(21),texto:'Tú me enseñas a manejar, yo te alimento. ¡Y eso sale más caro!'},{titulo:'Siempre puedes contar conmigo',img:foto(28),texto:'Aunque no esté de acuerdo contigo, aquí tienes a tu hermana.'}];
 const carta=['Checo, mi Enano:',
 'Te llamo Enano aunque eres más alto que yo, pero para mí siempre serás mi hermanito. El mismo con quien compartía un vaso de leche y galletas; el niño más latoso e inquieto, pero también el más valiente. Qué bonito poder mirar hacia atrás y encontrarte en tantos recuerdos de mi vida.',
 'No hay palabras para describir lo agradecida que estoy con la vida por tenerte como hermano. Hemos tenido peleas y desacuerdos, claro que sí. Aun así, nos mantenemos juntos, unidos y protegiéndonos. Eso significa muchísimo para mí: saber que podemos pensar distinto y seguir teniendo este cariño que nos une.',
 'Sergio, gracias por apoyarme en cada locura. Y, sobre todo, gracias por ser un papá para mis hijos y por ayudarme a verlos crecer. Hay agradecimientos que se sienten tan grandes que cuesta ponerlos en palabras. Este es uno de ellos. Quiero que sepas que valoro tu presencia y todo lo que has hecho por nosotros.',
 'Gracias por siempre escucharme. También por la locura de enseñarme a manejar, aun cuando no tienes paciencia, jajajaja. A cambio yo te alimento, ¡y mira que eso es más caro! Me gusta que entre nosotros también haya espacio para esas bromas que nos hacen reír y que son tan nuestras.',
 'Te amo, hermano, aun cuando eres el consentido de mi mamá. Sí, eso también tenía que quedar escrito. Pero por encima de cualquier broma quiero recordarte algo muy en serio: aun cuando no esté de acuerdo contigo, siempre puedes contar conmigo. Quiero que sientas en mí el apoyo que tantas veces me has dado.',
 'Gracias por todos los recuerdos que tenemos, incluidos esos viajes con destinos equivocados que salieron mejor de lo esperado. Qué fortuna poder guardar historias así y volver a ellas con una sonrisa. A veces una fotografía alcanza para recordarme cuánto hemos compartido y cuánto me alegra tenerte cerca.',
 'Para lo que viene, mi deseo es sencillo: que la vida nos siga brindando la fortuna de estar juntos. Que tengamos más tiempo en familia, más conversaciones y más recuerdos por hacer. Que sigamos acompañándonos, cuidando nuestra unión y encontrando la manera de escucharnos incluso cuando no pensemos igual.',
 'Hermanito, te amo. Este regalo es una forma de abrazarte y darte las gracias por ser quien eres en mi vida y en la de mis hijos. Podrás crecer, ser más alto y seguir siendo el consentido; para mí siempre vas a ser mi Enano.\n\nCon todo mi cariño,\nTu hermana.'].join('\n\n');
 c.final={titulo:'Enano, gracias por ser mi hermano',imagen:foto(1),sinopsis:'Cinco preguntas para ti, una carta de tu hermana y un montaje con nuestras fotografías.',preguntas:['¿Qué sentiste al ver este regalo de tu hermana?','¿Qué recuerdo de nuestra infancia te hizo sonreír?','¿Qué viaje o anécdota nuestra te gustaría volver a contar?','¿Qué te gustaría que compartiéramos como hermanos en los próximos años?','¿Qué quisieras decirme después de leer estas palabras?'],carta:()=>carta};
 c.creditos=[['Para','Checo · Sergio · Mi Enano'],['De','Tu hermana'],['Nuestra historia','Leche, galletas y una vida siendo hermanos'],['Gracias','Por mis hijos, por escucharme y por cada locura'],...tracks.map(t=>['Banda sonora',t.titulo]),['Mi deseo','Que la vida nos siga encontrando juntos']];
 c.postCreditos={imagen:foto(27),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Enano, todavía nos quedan muchos recuerdos por hacer.',anuncio:'Siempre mi hermanito',subtitulo:'Juntos, unidos y protegiéndonos.',sorpresa:'Aunque no esté de acuerdo contigo, siempre puedes contar conmigo. Te amo, hermano. Con todo mi cariño, tu hermana.'};
})();
