(() => {
const c=window.TDN,foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
const tracks=[['Regalo de Dios — Julión Álvarez y su Norteño Banda','regalo-de-dios'],['Someone You Loved — Lewis Capaldi','someone-you-loved'],['Kiss Me — Sixpence None the Richer','kiss-me'],['All of Me — John Legend','all-of-me'],['A Thousand Years — Christina Perri','a-thousand-years']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}-climax.mp3`}));
Object.assign(c.pareja,{nombreA:'Con cariño',nombreB:'Karla',nombreCompletoA:'',nombreCompletoB:'Karla Medina',apodos:['Karla','Karla'],apodo:'Karla',fechaInicio:'',anioInicio:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'',viajes:[],dificiles:[],anecdota:'Un regalo dedicado a Karla Medina y a los recuerdos de sus fotografías.',culpableAnecdota:2,gustosB:['Sonrisas','Recuerdos','Cariño','Ilusión','Sueños'],suenos:['Que puedas seguir tus sueños','Que encuentres alegría en lo cotidiano','Que lleguen nuevas memorias bonitas'],mensajeFinal:'Karla, que este regalo te recuerde cuánto cariño puede caber en los detalles. Que nunca te falten motivos para sonreír y seguir soñando.'});
Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(11),perfilPareja:foto(1),t0:foto(1),t1:foto(5),t2:foto(9),t3:foto(13),t4:foto(16),t5:foto(19),t6:foto(22),t7:foto(24),final:foto(24),puzzle:foto(11),puzzle2:foto(22),postCreditos:foto(24)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:tracks[0].src,videoFinal:'assets/video/para-karla.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'karla',passwordAliases:[],pistaPassword:'Tu primer nombre, en minúsculas.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'527225740352',email:'',endpoint:''});
Object.assign(c.sitio,{titulo:'La luz que llevas contigo',url:'https://streaming-us-4.rotfstudio.com/karla-medina/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Cariño, recuerdos y nuevos sueños',heroTag:'UN ORIGINAL PARA KARLA MEDINA',heroTop:'Tu sonrisa merece este estreno',sinopsis:'Karla, hay instantes que dan ganas de guardar para siempre. Este regalo reúne tus fotografías, cinco canciones y palabras de cariño: cuatro películas y una serie sobre la alegría de recordar, agradecer y seguir soñando.',generos:['Dedicatoria','Recuerdos','Sentimientos'],filaRecomendada:'Preparado especialmente para ti'});
const scene=([n,...texto])=>typeof n==='number'?{img:foto(n),texto}:n==='olas'?{video:'assets/ambiente/olas.mp4',poster:'assets/ambiente/olas.webp',texto}:{img:`assets/ambiente/${n}.webp`,texto};
const ep=(titulo,descripcion,k,rows)=>({titulo,descripcion,duracion:104,musica:tracks[k].src,cancion:tracks[k].titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
const film=(num,titulo,n,k,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:tracks[k].src,cancion:tracks[k].titulo,top10:num===0,sinopsis,creditos:[['Para','Karla Medina'],['Una dedicatoria','Con todo cariño'],['Banda sonora',tracks[k].titulo]],episodios:[ep(titulo,sinopsis,k,rows)]});
c.temporadas=[
film(0,'La luz que llevas contigo',1,0,'Una dedicatoria para detener el tiempo y celebrar lo especial que eres.',[
[1,'Karla, este estreno lleva tu nombre.','Es una forma de regalarte tiempo, atención y cariño.'],
[2,'Hay fotografías que invitan a quedarnos un poquito más.','A mirar los gestos y recordar lo que nos hacen sentir.'],
['lago','Ojalá encuentres aquí una pausa bonita.','Un momento que puedas disfrutar sin prisa.'],
[3,'No hace falta una fecha señalada','para dedicarte algo preparado con ilusión.'],
[4,'Que estas imágenes te devuelvan una sonrisa.','Y que las canciones te acompañen al recorrerlas.'],
['olas','La protagonista de este regalo eres tú.','Karla, que siempre haya cariño en tu camino.']]),
film(1,'Lo que guardan las fotografías',5,1,'Los recuerdos también se cuentan con miradas, compañía y pequeños detalles.',[
[5,'Una imagen guarda mucho más de lo que muestra.','Lo que significa este instante vive en ti.'],
[6,'Hay momentos de compañía que merecen su lugar.','Rostros, gestos y una escena para volver a mirar.'],
['bosque','A veces recordar es una manera de agradecer.','De darle valor a lo que un día nos hizo bien.'],
[7,'Esta fotografía tiene su propia textura y su propia luz.','Y un lugar entre los recuerdos de este regalo.'],
[8,'Que al mirar atrás encuentres razones para sonreír.','Y ternura para abrazar las distintas etapas de tu vida.'],
['olas','Ninguna pantalla conoce todo lo que significa un recuerdo.','Lo más valioso de estas imágenes lo llevas tú.']]),
film(2,'Las pequeñas alegrías',9,2,'Una película para las sonrisas espontáneas y el cariño de los días sencillos.',[
[9,'Hay sonrisas que no necesitan una gran explicación.','Basta mirarlas para sentir la alegría del instante.'],
[10,'También hay espacio para jugar, hacer caras y reír.','Qué bonito poder guardar ese lado de la vida.'],
['lago','Que no falten momentos ligeros en tus días.','Tiempo para respirar y disfrutar lo que tienes cerca.'],
[11,'Karla, ojalá siempre encuentres una razón para sonreír.','Incluso cuando el día parezca uno más.'],
[12,'Una fotografía puede cambiar de color','y conservar intacto el valor de lo que significa.'],
['olas','Que lleguen nuevas pequeñas alegrías.','De esas que un día también querrás guardar.']]),
film(3,'Gracias por inspirar este regalo',13,3,'Palabras de gratitud, atención y cariño dedicadas especialmente a ti.',[
[13,'Hoy quiero empezar con una palabra sencilla: gracias.','Gracias por inspirar un regalo con tu nombre.'],
['bosque','Que el cariño se sienta en los detalles.','En escuchar, acompañar y dar tiempo de verdad.'],
[14,'Estas imágenes tienen algo que ningún paisaje puede reemplazar:','las personas y los instantes que forman parte de tus recuerdos.'],
[15,'Ojalá al volver a este espacio te sientas querida.','Que cada escena sea una dedicatoria que puedas guardar.'],
['olas','Que nunca falten palabras amables en tu vida.','Y que el agradecimiento encuentre también forma en los hechos.']]),
{num:4,tipo:'serie',titulo:'Todo lo bonito que puede venir',anio:2026,clasificacion:'TP',imagen:foto(16),musica:tracks[4].src,cancion:tracks[4].titulo,sinopsis:'Tres episodios sobre cariño, gratitud y deseos para los capítulos que vienen.',creditos:[['Para','Karla Medina'],['El siguiente capítulo','Que tenga espacio para tus sueños']],episodios:[
ep('Un lugar para sentir', 'Una pausa para reconocer lo que te hace bien y lo que deseas cuidar.',4,[
[16,'Karla, que tengas espacio para sentir a tu manera.','Para decir lo que te alegra y lo que necesitas.'],
['lago','Que encuentres escucha cuando quieras hablar.','Y tranquilidad cuando necesites una pausa.'],
[17,'Estas fotografías vuelven a reunir pequeños instantes.','Cada uno tiene el significado que tú le das.'],
[18,'Que el cariño llegue con respeto y atención.','Que te sientas acompañada sin dejar de ser tú.'],
['olas','Tu voz también tiene un lugar en esta historia.','Tus palabras merecen tiempo, cuidado y escucha.']]),
ep('Agradecer lo que se queda','Una invitación a mirar los recuerdos con ternura y gratitud.',0,[
[19,'Hay imágenes a las que da gusto regresar.','Porque guardan una parte de lo que hemos vivido.'],
['bosque','Que puedas reconocer lo bueno de tu camino.','Lo que aprendiste, lo que disfrutaste y lo que quieres conservar.'],
[20,'No todos los recuerdos necesitan convertirse en grandes relatos.','A veces una imagen basta para decir: esto tuvo valor.'],
[21,'Que haya nuevas risas y gestos espontáneos.','Y muchas razones para agradecer lo cotidiano.'],
['olas','Lo que vale la pena puede empezar en algo pequeño.','Una conversación, una mirada, un rato de compañía.']]),
ep('Tu próximo capítulo','Buenos deseos para tus metas y para todas las memorias que faltan por crear.',4,[
[22,'Todavía hay espacio para nuevas ilusiones.','Para proyectos que hoy quizá apenas empiezan a tomar forma.'],
['lago','Que tus metas tengan tiempo para crecer.','Que cada paso, por pequeño que sea, cuente para ti.'],
[23,'Ojalá encuentres compañía que celebre tus avances.','Y confianza para elegir lo que quieres para tu vida.'],
[24,'Karla Medina, que lleguen momentos que quieras recordar.','Nuevas fotografías y motivos para volver a sonreír.'],
['olas','Este regalo termina aquí; tus posibilidades siguen abiertas.','Que el próximo capítulo te haga feliz. Con cariño.']])]}];
c.extras=[{titulo:'Tu gran estreno',img:foto(1),texto:'Un espacio preparado para Karla.'},{titulo:'Pequeñas alegrías',img:foto(10),texto:'Sonrisas que merecen quedarse.'},{titulo:'Un gracias para ti',img:foto(13),texto:'El cariño también vive en los detalles.'},{titulo:'Lo que viene',img:foto(24),texto:'Buenos deseos para tus próximos capítulos.'}];
const carta=[
'Karla:',
'Este regalo está pensado para ti. Para que puedas detenerte un momento, escuchar una canción y recorrer con calma las fotografías que has guardado. Hay muchas maneras de dedicar cariño; hoy toma la forma de estas películas, esta serie y unas palabras que llevan tu nombre.',
'Cada imagen guarda un instante diferente. Hay sonrisas, miradas, compañía y gestos espontáneos. Lo que sucedió alrededor de cada fotografía y lo que significa para ti pertenece a tu memoria. Ojalá al volver a mirarlas encuentres algo que te haga sonreír.',
'Quiero dedicarte una palabra sencilla: gracias. Gracias por inspirar este detalle y por darle un rostro a cada escena. Que el cariño con el que está preparado se sienta en el tiempo y la atención que hay detrás de él. Que puedas abrirlo cuando quieras disfrutar de un momento bonito.',
'Deseo que en tu vida haya espacio para las pequeñas alegrías. Para una conversación que te haga bien, para reír sin pensar demasiado, para descansar y mirar con calma lo que tienes cerca. A veces lo sencillo termina siendo lo que más nos gusta recordar.',
'También quiero que estas palabras te acompañen hacia adelante. Que puedas acercarte a tus metas con confianza y reconocer cada paso que logres dar. Que tus sueños tengan su lugar y su tiempo. Que encuentres personas que sepan escucharte, respetar tus decisiones y alegrarse por lo que consigues.',
'Que el cariño llegue a ti en hechos cotidianos: atención, respeto, palabras amables y compañía. Que te sientas libre de expresar lo que necesitas y de cuidar lo que te hace bien. Mereces relaciones en las que tu voz sea escuchada y tu presencia sea valorada.',
'Al mirar los recuerdos, ojalá puedas hacerlo con gratitud y ternura. Que lo bonito encuentre un lugar donde quedarse y que el futuro conserve espacio para sorprenderte. Todavía pueden llegar muchas fotografías, muchas risas y momentos que hoy no alcanzamos a imaginar.',
'Karla Medina, este pequeño estreno es una dedicatoria para ti. Aquí seguirán las imágenes y las canciones para cuando quieras volver. Que tu próximo capítulo tenga alegría, calma, cariño y razones para seguir soñando.\n\nCon todo cariño.'
].join('\n\n');
c.final={titulo:'Karla, unas palabras para ti',imagen:foto(24),sinopsis:'Cinco preguntas, una carta y un video con tus fotografías.',preguntas:['¿Qué sentiste al recorrer este regalo?','¿Qué fotografía te trae el recuerdo más bonito?','¿Qué pequeño momento te gustaría volver a vivir?','¿Qué meta o sueño te ilusiona para tu próximo capítulo?','¿Qué te gustaría decir después de ver estas historias?'],carta:()=>carta};
c.creditos=[['Para','Karla Medina'],['Fotografías','Tus recuerdos'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Dedicatoria','Con todo cariño'],['El siguiente capítulo','Que te regale motivos para sonreír']];
c.postCreditos={imagen:foto(24),etiqueta:'TU HISTORIA CONTINÚA',texto:'Karla, todavía quedan momentos por guardar.',anuncio:'Que tu próximo capítulo te haga feliz.',subtitulo:'La luz que llevas contigo.',sorpresa:'Vuelve cuando quieras disfrutar de tus fotografías, tus canciones y estas palabras de cariño. Este estreno siempre tendrá tu nombre.'};
})();
