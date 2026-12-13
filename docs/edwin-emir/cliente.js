(() => {
 const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const tracks=[['Hablemos — Ariel Camacho','hablemos'],['Te Metiste — Ariel Camacho y Los Plebes del Rancho','te-metiste'],['Escondidos — La Adictiva','escondidos'],['Ahí Estabas Tú — Carín León','ahi-estabas-tu'],['Calidad — Grupo Firme y Luis Mexia','calidad']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}-climax.mp3`}));
 Object.assign(c.pareja,{nombreA:'Con cariño',nombreB:'Edwin Emir',nombreCompletoA:'',nombreCompletoB:'Edwin Emir',apodos:['Edwin','Mi persona especial'],apodo:'Edwin',fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[3].titulo,artista:'Carín León',viajes:[],dificiles:[],anecdota:'Fotografías y canciones reunidas en una dedicatoria para Edwin Emir.',culpableAnecdota:2,gustosB:[],suenos:['Dar tiempo a lo que nos hace bien','Apoyar tus metas con cariño','Crear nuevos recuerdos'],mensajeFinal:'Edwin Emir, este regalo lleva tu nombre porque hoy quiero dedicarte tiempo y palabras bonitas. Deseo que te sientas querido, que tus metas encuentren camino y que siempre tengas motivos para sonreír. Aquí queda un abrazo hecho de fotografías, música y cariño.'});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(4),perfilPareja:foto(1),t0:foto(1),t1:foto(2),t2:foto(3),t3:foto(4),t4:foto(5),t5:foto(6),t6:foto(7),t7:foto(8),final:foto(15),puzzle:foto(10),puzzle2:foto(11),postCreditos:foto(14)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:tracks[3].src,videoFinal:'assets/video/para-edwin.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,password:'edwin',passwordAliases:[],pistaPassword:'Tu primer nombre, en minúsculas.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'529901960084',email:'',endpoint:''});
 Object.assign(c.sitio,{titulo:'Para ti, Edwin',url:'https://streaming-us-4.rotfstudio.com/edwin-emir/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Cariño, gratitud y sueños',heroTag:'UN REGALO PARA EDWIN EMIR',heroTop:'Tu sonrisa merece una película',sinopsis:'Edwin, hay canciones que acercan y fotografías que invitan a sonreír. Cuatro películas y una serie dedicadas a ti: palabras de cariño, gratitud y deseos para todo lo bonito que está por venir.',generos:['Dedicatoria','Sentimientos','Nuevos sueños'],filaRecomendada:'Palabras que quiero dedicarte'});
 const scene=([n,...texto])=>typeof n==='number'?{img:foto(n),poster:foto(n),texto}:n.startsWith('v:')?{video:`assets/ambiente/${n.slice(2)}.mp4`,poster:`assets/ambiente/${n.slice(2)}-poster.webp`,texto}:{img:`assets/ambiente/${n}.webp`,texto};
 const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:104,musica:track.src,cancion:track.titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','Edwin Emir'],['Una dedicatoria','Con mucho cariño'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
 c.temporadas=[
 film(0,'Tengo algo que decirte',1,tracks[0],'Una conversación convertida en película: el deseo de acercarme a ti y darle palabras al cariño.',[
 [1,'Edwin, hoy quiero hablarte con cariño.','Sin esperar una fecha especial.'],
 ['cielo','A veces guardamos las palabras bonitas','como si siempre hubiera tiempo después.'],
 [4,'Por eso quise hacerte este regalo.','Para que una sonrisa tuya tenga su propia pantalla.'],
 ['v:atardecer','Hablar también es detener la prisa.','Darle espacio a lo que sentimos.'],
 [7,'Quiero que sepas que eres importante.','Que mereces atención, respeto y ternura.'],
 ['mar','Que esta canción acerque las palabras.','Y que esta película se sienta como un abrazo.']]),
 film(1,'Un lugar en lo que siento',2,tracks[1],'Fotografías, música y palabras para expresar lo especial que resulta dedicarte este momento.',[
 [2,'Hay personas que inspiran una canción.','Hoy estas cinco canciones llevan tu nombre.'],
 ['v:olas','No hace falta explicar cada emoción.','A veces basta darle un momento para sentirse.'],
 [5,'Edwin, me gusta mirar estas fotografías','y pensar en palabras que te hagan bien.'],
 ['atardecer','Que te recuerden que mereces cariño.','Que tu presencia tiene valor.'],
 [10,'Quiero dedicarte algo que puedas volver a abrir.','Un pequeño espacio para sonreír.'],
 ['cielo','Aquí queda lo que hoy quiero expresarte:','hay ternura en cada imagen y cada canción.']]),
 film(2,'Lo que guardo para ti',3,tracks[2],'Un rincón íntimo para las emociones: decir con calma lo que a veces cuesta poner en palabras.',[
 [3,'Este capítulo guarda palabras sencillas.','De esas que se dicen desde el corazón.'],
 ['mar','Hay sentimientos que piden calma.','Un espacio donde no haga falta correr.'],
 [8,'Deseo que puedas ser tú mismo.','Que encuentres compañía que te escuche.'],
 ['v:atardecer','Que nunca tengas que hacer pequeño lo que sientes.','Que hablar también te dé tranquilidad.'],
 [11,'Edwin, ojalá este regalo te haga sentir querido.','Con libertad, con respeto y con cuidado.'],
 ['cielo','Hoy dejo estas palabras a tu alcance.','Para que encuentres cariño al volver a ellas.']]),
 film(3,'Gracias por inspirar esto',4,tracks[3],'Una dedicatoria de gratitud para Edwin, por la emoción de regalarle fotografías, canciones y buenos deseos.',[
 [6,'Esta película empieza con un gracias.','Gracias por inspirar un regalo hecho para ti.'],
 ['atardecer','Agradecer es hacer una pausa.','Mirar con atención lo que nos importa.'],
 [9,'Hoy quiero dedicarte tiempo.','Elegir palabras que acompañen tu sonrisa.'],
 ['v:olas','Que el cariño encuentre maneras de verse.','En un mensaje, en la escucha, en un detalle.'],
 [12,'Edwin, deseo que te sientas valorado.','Que siempre haya espacio para tus emociones.'],
 ['mar','Y que al terminar esta canción','te quede algo bonito para llevar contigo.']]),
 {num:4,tipo:'serie',titulo:'Que venga lo bonito',anio:2026,clasificacion:'TP',imagen:foto(15),musica:tracks[4].src,cancion:tracks[4].titulo,sinopsis:'Tres episodios para mirar el presente con cariño, apoyar tus metas y desear nuevos motivos para sonreír.',creditos:[['Para','Edwin Emir'],['El deseo','Más motivos para sonreír']],episodios:[
 ep('Una pausa para ti','Un capítulo para respirar, mirarte con cariño y recordar cuánto vales.',tracks[4],[
 [13,'Edwin, este momento es para ti.','Para hacer una pausa y recibir algo bonito.'],
 ['cielo','No todo tiene que resolverse hoy.','También mereces tiempo para disfrutar.'],
 ['v:olas','Que haya calma entre tus planes.','Y espacio para las cosas que te hacen bien.'],
 ['atardecer','Que no se pierda tu sonrisa en la prisa.','Que encuentres motivos pequeños para cuidarla.'],
 ['mar','Ojalá estas imágenes te dejen una sensación:','la de recibir cariño sin tener que pedirlo.'],
 ['v:atardecer','Este capítulo termina con un deseo.','Que nunca olvides el valor de tu presencia.']]),
 ep('Tus sueños tienen lugar','Deseos de ánimo, confianza y compañía para las metas que quieras construir.',tracks[0],[
 [14,'Deseo cosas bonitas para ti.','También para los sueños que todavía estás imaginando.'],
 ['mar','Que tengas confianza para empezar.','Y paciencia para aprender en el camino.'],
 ['v:atardecer','Que tus metas encuentren espacio.','Sin dejar atrás tu tranquilidad.'],
 ['cielo','Quiero que el cariño se parezca al apoyo.','A escuchar tus ideas y celebrar tus pasos.'],
 ['atardecer','Que sepas reconocer lo que has avanzado.','Incluso cuando el resultado tarde en llegar.'],
 ['v:olas','Edwin, ojalá lo que viene te encuentre con ilusión.','Y con personas que quieran verte bien.']]),
 ep('Más motivos para sonreír','El futuro como una ilusión abierta: buenos momentos, conversaciones y nuevas fotografías.',tracks[1],[
 [15,'Todavía hay muchas fotografías por tomar.','Y muchas razones para volver a sonreír.'],
 ['v:olas','Me ilusiona desearte nuevos momentos.','Sin ponerle prisa a lo que está por venir.'],
 ['cielo','Que haya conversaciones con calma.','Risas sinceras y tiempo para compartir.'],
 ['mar','Que el cariño se cuide con hechos pequeños.','Con respeto, atención y palabras honestas.'],
 ['v:atardecer','No sé cómo será cada próximo capítulo.','Pero hoy quiero desearte cosas buenas.'],
 ['atardecer','Edwin Emir, aquí terminan los créditos.','Que sigan la música, los sueños y tu sonrisa.']]) ]}
 ];
 c.extras=[{titulo:'Tu sonrisa',img:foto(4),texto:'Un motivo para hacerte este regalo.'},{titulo:'Un momento de calma',img:'assets/ambiente/mar.webp',texto:'Un paisaje simbólico para acompañar estas palabras.'},{titulo:'Lo que viene',img:'assets/ambiente/cielo.webp',texto:'Deseos de confianza e ilusión para tus metas.'},{titulo:'Para volver a mirar',img:foto(15),texto:'Fotografías y música reunidas para ti.'}];
 const carta=['Edwin Emir:',
 'Hoy quise dedicarte algo que pudieras abrir con calma. Un lugar con tus fotografías, cinco canciones y palabras elegidas para hacerte sentir querido. Hay regalos que se guardan en una caja; este se guarda en la posibilidad de volver a él y encontrar un poquito de cariño.',
 'No hace falta esperar una fecha especial para decir algo bonito. Quiero que sepas que eres importante, que tu presencia merece atención y que tu sonrisa inspira este pequeño mundo de películas. Cada capítulo es una manera distinta de acercarte esa intención.',
 'Gracias por inspirar este detalle. Por ser la persona a quien hoy quiero dedicarle tiempo, música y palabras. Ojalá al mirarlo encuentres una sensación cálida: la de saber que alguien pensó en ti y quiso regalarte un momento bonito.',
 'Deseo que te sientas escuchado y valorado. Que puedas expresar tus emociones con confianza y encontrar respeto al hacerlo. Que el cariño tenga formas sencillas: preguntar cómo estás, prestar atención a tu respuesta y cuidar la manera de hablarte.',
 'También quiero desearte cosas buenas para tus metas. Que tengas ánimo para empezar, paciencia cuando algo lleve tiempo y confianza para reconocer tus avances. Ojalá tus sueños encuentren espacio sin que tengas que olvidarte de tu propia tranquilidad.',
 'Cuando pienso en lo que viene, me gusta imaginar nuevos motivos para sonreír. Conversaciones sin prisa, alegrías que se puedan compartir y fotografías que todavía no existen. Son deseos que hoy te dedico con ilusión, dejando que la vida encuentre su propio ritmo.',
 'Que nunca falten el respeto, la ternura y las ganas de cuidarte. Que tengas tiempo para disfrutar lo sencillo y personas que celebren lo que eres. Y que estas canciones te recuerden, cada vez que vuelvas, que este regalo fue pensado especialmente para ti.',
 'Edwin, aquí queda un abrazo en forma de pantalla. Gracias por darle tu nombre a estas películas. Que sigan tus sueños, los buenos momentos y esa sonrisa que merece muchos capítulos más.\n\nCon mucho cariño.'].join('\n\n');
 c.final={titulo:'Edwin, estas palabras son para ti',imagen:foto(15),sinopsis:'Cinco preguntas, una carta y un montaje con tus quince fotografías.',preguntas:['¿Qué sentiste al ver este regalo?','¿Qué fotografía o canción te hizo sonreír más?','¿Qué detalle te hace sentir querido?','¿Qué meta te ilusiona para los próximos capítulos?','¿Qué te gustaría decir después de ver estas películas?'],carta:()=>carta};
 c.creditos=[['Para','Edwin Emir'],['Hecho de','Fotografías, canciones y cariño'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['El deseo','Que venga lo bonito'],['Con cariño','Un regalo pensado para ti']];
 c.postCreditos={imagen:foto(14),etiqueta:'TODAVÍA QUEDAN MUCHOS CAPÍTULOS',texto:'Edwin, que nunca te falten motivos para sonreír.',anuncio:'Lo bonito continúa',subtitulo:'Con calma, cariño e ilusión.',sorpresa:'Vuelve cuando quieras escuchar estas canciones y recibir otra vez este abrazo.'};
})();
