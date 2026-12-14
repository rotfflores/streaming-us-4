(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
const tracks=[['Eres mi oración contestada — Edson Nuñez','oracion'],['Enamorados — Tercer Cielo','enamorados'],['Le pido a Dios más vida — Herlinda Baten','mas-vida'],['Siempre te voy a querer — Navita y su violín','siempre'],['Sonrisa del Cielo','sonrisa'],['Tu canción especial · I','dedicatoria-1'],['Tu canción especial · II','dedicatoria-2'],['Tu canción especial · III','dedicatoria-3']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}-climax.mp3`}));
Object.assign(c.pareja,{nombreA:'Con amor',nombreB:'MI BONITO ❣️',nombreCompletoA:'Con amor',nombreCompletoB:'MI BONITO ❣️',apodos:['Mi bonito','Mi amor'],apodo:'Mi bonito',fechaInicio:'',anioInicio:2026,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:'Eres mi oración contestada',artista:'Edson Nuñez',viajes:[],dificiles:[],anecdota:'Un regalo para agradecer tu compañía y celebrar lo bonito de quererte.',culpableAnecdota:2,gustosB:['Amor','Ternura','Compañía','Gratitud','Esperanza'],suenos:['Cuidar nuestro cariño','Apoyar nuestros sueños','Compartir más momentos'],mensajeFinal:'Mi bonito, gracias por inspirarme tanto cariño. Le pido a Dios más vida para seguir compartiendo contigo, cuidarnos y construir nuevos sueños. Te quiero muchísimo.'});
Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(5),perfilPareja:foto(15),t0:foto(1),t1:foto(6),t2:foto(10),t3:foto(14),t4:foto(18),t5:foto(22),t6:foto(26),t7:foto(30),final:foto(16),puzzle:foto(15),puzzle2:foto(5),postCreditos:foto(30)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:tracks[0].src,videoFinal:'assets/video/mi-bonito.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'bonito',passwordAliases:[],pistaPassword:'La palabra cariñosa que va después de «mi».',estreno:''});
Object.assign(c.notificacion,{whatsapp:'528122112564',email:'',endpoint:''});
Object.assign(c.sitio,{titulo:'Mi bonito, mi oración contestada',url:'https://streaming-us-4.rotfstudio.com/mi-bonito/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, gratitud y esperanza',heroTag:'UN REGALO SOLO PARA TI',heroTop:'MI BONITO ❣️',sinopsis:'Hay canciones que dicen lo que siente el corazón y fotografías que invitan a detener el tiempo. Mi bonito, estas cuatro películas y esta serie son una manera de agradecerte, quererte y soñar contigo.',generos:['Romance','Gratitud','Nuestros sueños'],filaRecomendada:'Todo lo bonito que me inspiras'});
const scene=([n,...texto])=>({img:typeof n==='number'?foto(n):`assets/ambiente/${n}.webp`,texto});
const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:104,musica:track.src,cancion:track.titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','MI BONITO ❣️'],['Hecho con','Mucho amor'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
const medley={titulo:'Sonrisa del Cielo · Tu canción especial I',src:'assets/audio/cielo-medley.mp3'};
c.temporadas=[
film(0,'Mi oración más bonita',1,tracks[0],'Una dedicatoria para decirte cuánto agradezco que formes parte de mi vida.',[
[1,'Mi bonito, este pequeño mundo es para ti.','Para que puedas mirar cuánto cariño me inspiras.'],
['lago','Hay sentimientos que merecen tiempo.','Hoy quiero regalarte el mío, convertido en palabras.'],
[2,'Me gusta detenerme en nuestras fotografías.','Volver a encontrar esa cercanía entre los dos.'],
[3,'En esta imagen compartimos el horizonte.','Así me gusta imaginar lo que viene: acompañándonos.'],
['estrellas','Le doy gracias a Dios por tu vida.','Por la oportunidad de quererte y desearte cosas buenas.'],
[4,'No necesito una fecha especial','para recordarte el lugar que tienes en mi corazón.'],
['cumbre','Si esta película pudiera guardar una sola frase,','sería esta: qué bonito que seas tú.']]),
film(1,'Gracias por ser tú',6,tracks[1],'Las palabras que quiero dedicarte: gratitud por tu compañía y cariño por quien eres.',[
[5,'Me gusta vernos así, cerquita.','Esta fotografía merece un lugar entre mis favoritas.'],
[6,'Quiero agradecer lo que compartimos.','Y aprender a cuidar mejor cada detalle.'],
['bosque','Gracias por inspirarme ternura.','Por despertar estas ganas de hacerte sonreír.'],
[7,'No hace falta que todo sea perfecto','para que un momento tenga un valor enorme.'],
['cascada','Deseo que te sientas escuchado.','Que mis palabras también se conviertan en atención.'],
[8,'Mi bonito, me alegra guardar estas imágenes.','Hay mucho cariño detrás de este regalo.'],
['niebla','Quiero seguir encontrando maneras sencillas','de decirte gracias y demostrarte que te quiero.']]),
film(2,'Le pido a Dios más vida contigo',10,tracks[2],'Una película de esperanza: más tiempo para querernos, cuidarnos y construir.',[
[9,'Cuando pienso en lo que viene,','me ilusiona compartir más momentos contigo.'],
['montanas','Le pido a Dios que cuide tu camino.','Que tengas paz, salud y motivos para sonreír.'],
[10,'Deseo que nuestros sueños tengan espacio.','Los tuyos, los míos y los que imaginemos juntos.'],
[11,'Que sepamos apoyarnos con respeto.','Celebrar lo que a cada uno le haga feliz.'],
['lago','Quiero hacer tiempo para escucharte.','Para saber qué necesitas y qué te ilusiona.'],
[12,'Que haya más fotografías por tomar,','más conversaciones y más ganas de coincidir.'],
['estrellas','Más vida para agradecer. Más vida para aprender.','Más vida para seguir queriéndote, mi bonito.']]),
film(3,'Siempre te voy a querer',14,tracks[3],'El cariño también se escribe en deseos: presencia, paciencia y ganas de seguir eligiéndonos.',[
[13,'Me gusta esta imagen de los dos.','La cercanía que guarda, la calma que me inspira.'],
['bosque','Quiero que nuestro cariño encuentre','un lugar tranquilo donde seguir creciendo.'],
[14,'Deseo acompañarte sin apagar tus sueños.','Que puedas ser tú y sentirte querido.'],
[15,'Hay fotografías que invitan a sonreír.','Esta es una de las que quiero guardar contigo.'],
['cumbre','Que tengamos paciencia para entendernos.','Y humildad para aprender a cuidarnos mejor.'],
[16,'Tomarnos de la mano también puede ser un deseo:','seguir acompañándonos con ternura.'],
['estrellas','Mi bonito, hoy te dedico estas palabras','y las ganas de demostrarte mi cariño cada día.']]),
{num:4,tipo:'serie',titulo:'Lo bonito de compartir contigo',anio:2026,clasificacion:'TP',imagen:foto(18),musica:medley.src,cancion:medley.titulo,sinopsis:'Tres episodios para detenernos en las sonrisas, cuidar los detalles e imaginar nuevos sueños.',creditos:[['Para','MI BONITO ❣️'],['Con','Todo mi cariño']],episodios:[
ep('Tu sonrisa, mi alegría','Un episodio para dedicarte alegría, cercanía y buenos deseos.',medley,[
[17,'Mi bonito, deseo verte sonreír.','Que tengas días con motivos para sentirte bien.'],
[18,'Me gusta la alegría que encuentro','al volver a mirar nuestras fotografías.'],
['lago','Quiero sumar calma a tus días.','Acompañarte con cariño y saber escucharte.'],
[19,'Esta imagen tiene forma de corazón.','Y aquí encuentra un lugar todo lo que quiero decirte.'],
['cascada','Deseo que haya más ratitos sin prisa,','más conversación y más tiempo para los dos.'],
[20,'Gracias por inspirarme este regalo.','Por darle un destinatario a tantas palabras bonitas.'],
['aurora','Ojalá estas canciones te abracen un poquito.','Ojalá te hagan sentir lo importante que eres.']]),
ep('El amor en los detalles','Una invitación a expresar el cariño con atención y pequeños gestos.',tracks[6],[
[21,'Hay imágenes que merecen volver a verse.','Quise reunirlas para compartirlas contigo.'],
['bosque','Deseo cuidar los detalles pequeños:','preguntar cómo estás y escuchar la respuesta.'],
[22,'Que encontremos tiempo para acompañarnos.','Para compartir lo que llevamos dentro.'],
[23,'Que podamos hablar de lo que soñamos,','de lo que nos alegra y de lo que necesitamos.'],
['niebla','Quiero que el respeto sea parte del cariño.','Y que la confianza tenga espacio para crecer.'],
[24,'Mi bonito, cada fotografía tiene su lugar.','Como cada gesto amable puede tenerlo en el día.'],
['estrellas','No quiero dejar todo lo bonito en palabras.','Deseo que también puedas sentirlo en mi compañía.']]),
ep('Todo lo que nos queda por soñar','Un último episodio para imaginar más momentos, más apoyo y más vida compartida.',tracks[7],[
[25,'Me ilusiona pensar en nuevos momentos contigo.','En las fotos que todavía no hemos tomado.'],
[26,'Que conservemos la curiosidad','y las ganas de compartir lo que nos gusta.'],
[27,'Deseo celebrar tus metas.','Acompañar tus pasos y alegrarme por tus logros.'],
['montanas','Que podamos construir a nuestro ritmo.','Sin olvidar la ternura en el camino.'],
[28,'También sueño con planes sencillos:','una conversación, una película, un rato juntos.'],
[29,'Que sepamos agradecer lo que tenemos','mientras imaginamos lo que queremos construir.'],
[30,'Mi bonito, aquí termina el episodio.','Mis ganas de compartir contigo siguen. ❣️']])]}];
c.extras=[{titulo:'Mi bonito ❣️',img:foto(5),texto:'Un regalo pensado para ti.'},{titulo:'Gracias por tu compañía',img:foto(16),texto:'Cariño que quiero cuidar.'},{titulo:'Nuestra alegría',img:foto(19),texto:'Fotografías para volver a sonreír.'},{titulo:'Más vida contigo',img:foto(30),texto:'Sueños que me ilusiona compartir.'}];
const carta=[
'MI BONITO ❣️:',
'Quise preparar este regalo porque a veces una sola frase se queda pequeña para todo el cariño que queremos expresar. Aquí hay fotografías, canciones y palabras que tienen un mismo destino: llegar a ti y regalarte un momento bonito.',
'Me gusta volver a mirar nuestras fotos. Detenerme en una sonrisa, en una mirada, en nuestras manos juntas. Cada imagen tiene su propia forma de acercarme a ti. Quise darles un lugar donde podamos volver a encontrarlas con calma.',
'Hoy quiero decirte gracias. Gracias por inspirarme ternura, por formar parte de mi vida y por despertar estas ganas de compartir. Quiero aprender a agradecer también los detalles sencillos, esos que a veces pasan de largo cuando vamos con prisa.',
'Le doy gracias a Dios por tu vida y le pido que cuide tus pasos. Deseo que encuentres paz, salud, alegría y fuerza para tus sueños. Que siempre tengas razones para seguir adelante y personas que sepan acompañarte con respeto y cariño.',
'Mi bonito, quiero que puedas sentirte escuchado. Que tengamos tiempo para preguntarnos cómo estamos, para hablar de lo que nos ilusiona y para decir lo que necesitamos. Deseo que la confianza y la paciencia tengan un lugar en nuestra manera de querernos.',
'Cuando pienso en el futuro, me ilusionan los planes grandes y también los pequeños: compartir una película, conversar sin mirar el reloj, hacernos compañía y encontrar nuevas razones para sonreír. Me gustaría seguir llenando la vida de esos momentos.',
'Deseo acompañar tus metas, celebrar lo que te haga feliz y cuidar también nuestros propios sueños. Que podamos crecer sin dejar de ser quienes somos, apoyarnos con libertad y construir algo que nos haga bien a los dos.',
'Estas canciones son otra forma de dedicarte mi cariño. Quise que sonaran mientras miras las fotografías y lees estas palabras. Ojalá alguna te haga sonreír, alguna te abrace y alguna se quede contigo después de cerrar esta página.',
'Le pido a Dios más vida: más oportunidades de agradecer, de aprender, de cuidarnos y de compartir. Más tiempo para demostrar con hechos sencillos todo lo bonito que hoy intento decirte.',
'Mi bonito, gracias por inspirar este pequeño mundo. Vuelve a él cuando quieras regalarte un ratito de calma. Aquí están nuestras fotografías y una dedicatoria preparada con muchísimo cariño para ti.\n\nTe quiero muchísimo. ❣️\nCon amor'
].join('\n\n');
c.final={titulo:'Mi bonito, con todo mi cariño',imagen:foto(16),sinopsis:'Cinco preguntas, una carta para ti y un montaje con nuestras treinta fotografías.',preguntas:['¿Qué sentiste al ver este regalo?','¿Qué fotografía te hizo sonreír más?','¿Qué detalle te hace sentir querido?','¿Qué sueño te gustaría que compartamos?','¿Qué te gustaría decirme después de este regalo?'],carta:()=>carta};
c.creditos=[['Para','MI BONITO ❣️'],['Preparado con','Todo mi cariño'],['Banda sonora','Tus ocho audios especiales'],['Fotografías','Treinta momentos para guardar'],['Mi deseo','Más vida para compartir contigo']];
c.postCreditos={imagen:foto(30),etiqueta:'TODAVÍA HAY MUCHO POR SOÑAR',texto:'Mi bonito, qué alegría poder dedicarte esto.',anuncio:'Más sonrisas. Más sueños. Más vida contigo.',subtitulo:'Un regalo para volver a sentirnos cerca.',sorpresa:'Guarda este pequeño mundo y vuelve cuando quieras: nuestras fotos, tus canciones y estas palabras siempre tendrán un lugar para ti. ❣️'};
})();
