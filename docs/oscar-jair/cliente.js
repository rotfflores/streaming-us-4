/* Oscar Jair · Nuestro capítulo · Paquete 79 */
(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`, portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
const tracks=[['Invierno — Reik','invierno'],['Sabes — Reik','sabes'],['El color de tus ojos — Banda MS','color-ojos'],['Es que me gustas — Los 2 de la S','me-gustas']].map(([titulo,s])=>({titulo,src:`assets/audio/${s}.mp3`}));
const carta=`Oscar Jair:\n\nEl 22 de noviembre nos hicimos novios. Desde entonces, esa fecha tiene un lugar propio en nuestra historia: es el día al que quiero volver para recordar que elegimos estar juntos.\n\nLos dos somos enfermeros. Compartimos una profesión que nos recuerda cuánto vale cuidar, escuchar y estar presentes. Y contigo quiero que esas palabras también tengan un lugar fuera del trabajo: que podamos preguntarnos cómo estamos, escucharnos sin prisa y encontrar descanso en un abrazo.\n\nGracias por los momentos que hemos podido guardar. Por estar en estas fotografías y en esta historia que hoy quiero dedicarte. No hace falta que cada día tenga algo extraordinario para que yo quiera compartirlo contigo. A veces me basta imaginar una conversación tranquila, una sonrisa y un ratito para nosotros.\n\nAdmiro esa parte de ti que sabe cuidar. También quiero que encuentres cariño y atención en lo que construyamos juntos. Que podamos decir cuando algo nos pesa, acompañarnos con respeto y celebrar las cosas buenas sin dejarlas pasar.\n\nMe ilusiona que tengamos más recuerdos por crear. Quiero hacer espacio para nuestros planes, conocerte cada vez mejor y aprender contigo a cuidar lo nuestro. No sé cómo será cada capítulo, pero sí sé el cariño con el que quiero escribir mi parte.\n\nOjalá al mirar estas imágenes recuerdes lo bonito que hemos compartido y sientas todo el amor que hay en esta dedicatoria.\n\nOscar Jair, mis momentos favoritos contigo también me dan ganas de vivir los que vienen.\n\nCon todo mi amor.`;
Object.assign(c.pareja,{nombreA:'',nombreB:'Oscar Jair',nombreCompletoA:'',nombreCompletoB:'Oscar Jair',apodo:'Oscar Jair',apodos:['Oscar Jair'],fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'2211',aniversario:'22 de noviembre',ciudad:'',primeraCita:'',cancion:tracks[1].titulo,artista:'Reik',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:[],suenos:['Cuidar lo que construimos juntos','Hacer tiempo para nosotros','Seguir creando recuerdos'],mensajeFinal:carta});
Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(26),perfilPareja:foto(2),t0:foto(3),t1:foto(6),t2:foto(11),t3:foto(16),t4:foto(19),t5:foto(22),t6:foto(25),final:portada(2),puzzle:foto(1),puzzle2:foto(2),postCreditos:foto(2)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/para-oscar-jair.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'ac1964eb089654e01f7bfb4871e0cd31ea4d2aa6e6e48774b6b9917b1341dbf6',pistaPassword:'El día y el mes en que nos hicimos novios, con dos cifras cada uno.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'527772661155',email:'',endpoint:''});
Object.assign(c.sitio,{titulo:'Mis momentos favoritos contigo',url:'https://streaming-us-4.rotfstudio.com/oscar-jair/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Nuestra historia de amor',heroTag:'EXCLUSIVO PARA OSCAR JAIR',heroTop:'Desde aquel 22 de noviembre',sinopsis:'Un 22 de noviembre elegimos ser novios. Hoy nuestras fotos, nuestras canciones y las ganas de seguir cuidándonos se encuentran en una historia hecha para ti, Oscar Jair.',generos:['Amor','Recuerdos','Nuestro futuro'],filaRecomendada:'Historias para ti'});
const ambient=n=>({img:`assets/ambiente/${n}.mp4`,poster:`assets/ambiente/${n}.webp`});
const scenes=rows=>rows.map(([m,...texto])=>m==null?{texto:texto.join('\n')}:typeof m==='number'?{img:foto(m),poster:foto(m),texto}:typeof m==='string'?{img:`assets/ambiente/${m}.webp`,texto}:{...m,texto});
const film=(num,titulo,n,tr,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:tr.src,cancion:tr.titulo,top10:num===0,sinopsis,creditos:[['Para','Oscar Jair'],['Una fecha nuestra','22 de noviembre'],['Banda sonora',tr.titulo]],episodios:[{titulo,duracion:88,descripcion:sinopsis,escenas:scenes(rows),interaccion:null,recompensa:''}]});
c.temporadas=[
film(0,'Mis momentos favoritos contigo',1,tracks[1],'Una colección de imágenes y pequeños instantes que me dan ganas de seguir eligiéndote.',[
[null,'Oscar Jair, esta película es para ti.','Para mirar despacio todo lo bonito que guardamos.'],
[1,'Si pudiera detener un instante,','elegiría uno en el que pudiera estar cerca de ti.'],
[2,'Hay fotos que guardan mucho más','de lo que alcanzamos a ver en una pantalla.'],
[3,'Quien estuvo ahí recuerda los detalles.','Lo que se dijo. Lo que sintió. Las ganas de quedarse.'],
[{img:'assets/video/momento-01.mp4',poster:'assets/fotos/video-01.webp'},'Y hay recuerdos que siguen moviéndose.','Un pedacito de nosotros que podemos volver a mirar.'],
[4,'Me alegra tener estas imágenes.','Y poder dedicarte el cariño que me despiertan.'],
[5,'Mis momentos favoritos contigo','me hacen querer vivir muchos más.'],
[null,'Oscar Jair, gracias por estar','en esta parte tan bonita de mi historia.']]),
film(1,'El día que comenzó nosotros',6,tracks[3],'El 22 de noviembre dejó de ser una fecha cualquiera: nos hicimos novios.',[
[null,'22 DE NOVIEMBRE','El día en que elegimos ser novios.'],
[6,'Hay fechas que se quedan en el calendario.','La nuestra también se quedó en mi corazón.'],
[7,'Cada vez que pienso en ese día,','me gusta recordar que aquí empezó nuestro nosotros.'],
[8,'Este regalo nace de esas ganas','de darle un lugar a lo que compartimos.'],
['cielo','No hace falta saber todo lo que vendrá','para ilusionarme con lo que podemos construir.'],
[9,'Me gusta que seas tú, Oscar Jair.','La persona a quien hoy quiero dedicarle estas palabras.'],
[10,'Quiero que cada 22 de noviembre','nos encuentre con algo bonito que agradecer.'],
[null,'Nuestra fecha. Nuestros recuerdos.','Y tantas páginas que todavía podemos escribir.']]),
film(2,'También quiero cuidarte a ti',11,tracks[0],'Dos enfermeros y un deseo: hacer del cariño un lugar donde también podamos descansar.',[
[11,'Los dos somos enfermeros.','Sabemos lo valioso que puede ser estar presentes.'],
[12,'En esta historia también quiero cuidar:','escucharte con atención y tratarte con ternura.'],
[13,'Quiero saber cómo estuvo tu día.','Y que puedas contarme lo que tengas ganas de compartir.'],
[ambient('olas'),'Deseo que entre tantas cosas por hacer','sepamos encontrar un momento para respirar juntos.'],
[14,'Admiro esa parte de ti que cuida.','Y quiero que también te sientas acompañado.'],
[15,'Que nuestro cariño tenga gestos sencillos:','preguntar, escuchar y hacer tiempo para estar cerca.'],
[null,'Oscar Jair, también quiero cuidarte a ti.','Que encuentres amor en lo que vamos construyendo.'],
[null,'Y que aprendamos a cuidarnos juntos,','con respeto, paciencia y ganas de seguir.']]),
film(3,'Los recuerdos que nos esperan',16,tracks[2],'Una película sobre mis ganas de seguir contigo: más tiempo, más escucha y más sueños compartidos.',[
[16,'Todavía hay fotos que no hemos tomado.','Conversaciones y planes que podemos elegir juntos.'],
['horizonte','Me ilusiona pensar en lo que viene.','Sin prisa, a nuestro ritmo, con cariño.'],
[17,'Quiero que nos demos tiempo.','Que lo nuestro tenga un lugar entre los pendientes.'],
[null,'Que podamos hablar de nuestros sueños','y escuchar lo que cada uno desea de verdad.'],
[18,'Quiero celebrar tus alegrías contigo.','Y aprender a acompañarte cuando necesites compañía.'],
[ambient('atardecer'),'Ojalá tengamos muchos días sencillos','que después se vuelvan nuestros recuerdos favoritos.'],
[null,'Más que prometer un futuro perfecto,','quiero poner cariño en mi parte de nuestra historia.'],
[null,'Oscar Jair, el siguiente momento favorito','todavía podemos vivirlo juntos.']]),
{num:4,tipo:'serie',titulo:'Lo bonito de elegirnos',anio:2026,clasificacion:'TP',imagen:portada(19),musica:tracks[1].src,cancion:tracks[1].titulo,sinopsis:'Tres capítulos para agradecer, admirar y seguir soñando contigo.',creditos:[['Para','Oscar Jair'],['Nuestra fecha','22 de noviembre']],episodios:[
{titulo:'Gracias por lo que compartimos',duracion:66,musica:tracks[2].src,cancion:tracks[2].titulo,descripcion:'Una pausa para darle las gracias a los recuerdos que ya forman parte de nosotros.',interaccion:null,escenas:scenes([
[19,'Gracias por ser parte de estos recuerdos.','Por estar en las imágenes que hoy miro con cariño.'],
[20,'A veces guardamos una fotografía','sin imaginar lo bonito que será volver a ella.'],
['cielo','Hoy quiero detenerme en lo bueno.','En las ganas de decirte cuánto significas para mí.'],
[21,'Gracias por esta historia que compartimos.','Me alegra poder dedicarte este ratito.'],
[null,'Oscar Jair, hay cosas que merecen decirse.','Y esta es mi manera de decirte: te quiero.']])},
{titulo:'El cariño también se aprende',duracion:66,musica:tracks[0].src,cancion:tracks[0].titulo,descripcion:'Nuestro deseo de cuidarnos con escucha, respeto y atención.',interaccion:null,escenas:scenes([
[22,'Cuidar también puede ser escuchar','sin tener una respuesta para todo.'],
[23,'Quiero aprender lo que te hace sentir querido.','Y encontrar maneras de hacértelo saber.'],
[ambient('olas'),'Que podamos descansar un momento.','Que no todo tenga que resolverse de inmediato.'],
[24,'Los dos sabemos de cuidados.','Ojalá el nuestro también se sienta en lo cotidiano.'],
[null,'Me gustaría que siempre pudiéramos hablar.','Con respeto por lo que siente cada uno.']])},
{titulo:'Nuestro próximo capítulo',duracion:66,musica:tracks[3].src,cancion:tracks[3].titulo,descripcion:'Todo lo que me ilusiona seguir construyendo contigo.',interaccion:null,escenas:scenes([
[25,'Si hoy pudiéramos elegir un nuevo recuerdo,','me gustaría saber cuál te ilusionaría a ti.'],
['horizonte','Tal vez sea un gran plan.','Tal vez una tarde para estar juntos.'],
[26,'Quiero que nuestros sueños tengan espacio.','Los tuyos, los míos y los que nazcan entre los dos.'],
[27,'Que cada nuevo capítulo tenga algo de esto:','cariño, compañía y ganas de conocernos mejor.'],
[null,'Desde aquel 22 de noviembre,','me gusta pensar en todo lo que aún podemos vivir.'],
[null,'Oscar Jair, nuestra historia continúa.','Con todo mi amor.']])}
]}
];
c.extras=[{titulo:'Nuestra fecha',img:foto(6),texto:'22 de noviembre: el día que nos hicimos novios.'},{titulo:'Cuidarnos también a nosotros',img:foto(11),texto:'Dos enfermeros y las ganas de acompañarnos con cariño.'},{titulo:'Por lo que viene',img:foto(16),texto:'Mi deseo de seguir creando recuerdos contigo.'}];
Object.assign(c.final,{titulo:'Oscar Jair, esta carta es para ti',imagen:portada(2),sinopsis:'Mis palabras para ti y un espacio para saber qué sentiste.',preguntas:['¿Qué recuerdo te vino a la mente al ver nuestras fotos?','¿Qué significa para ti nuestro 22 de noviembre?','¿Qué canción te hizo pensar más en nosotros?','¿Cómo te gustaría que nos cuidáramos en lo cotidiano?','¿Qué te ilusiona vivir en nuestro próximo capítulo?'],carta:()=>carta});
c.creditos=[['Para','Oscar Jair'],['Nuestra fecha','22 de noviembre'],['Protagonistas','Nosotros y nuestros recuerdos'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Paisajes de apoyo','Pexels · imágenes simbólicas'],['','Con todo mi amor.']];
c.postCreditos={imagen:'assets/ambiente/horizonte.webp',etiqueta:'NUESTRO PRÓXIMO CAPÍTULO',texto:'Oscar Jair, todavía nos esperan momentos bonitos.',anuncio:'Nuestra historia continúa',subtitulo:'Lo que viene podemos elegirlo juntos.',sorpresa:'Quiero seguir creando mis momentos favoritos contigo.'};
})();
