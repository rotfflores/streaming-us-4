/* Regalo de Papá para su hija · Cumpleaños 18 · Paquete $79. */
(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`,portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
const tracks=[['Knee Socks — Arctic Monkeys','knee-socks'],['Hold Me Tight — BTS','hold-me-tight'],['Venus — Zoé','venus'],['So What — BTS','so-what']].map(([titulo,n])=>({titulo,src:`assets/audio/${n}.mp3`}));
const carta=`Mi hija:

Este 18 de diciembre cumples 18 años. Quise hacer una pausa y regalarte algo que pudieras volver a abrir cuando necesitaras recordar cuánto te quiero.

Ser tu papá ocupa un lugar enorme en mi corazón. Hoy miro estas fotografías con cariño y pienso en lo valioso que es tenerte en mi vida. Gracias por ser tú, por tu manera de mirar el mundo y por todo lo que todavía puedo aprender al escucharte.

Llegar a los 18 no significa tener todas las respuestas. Puedes cambiar de opinión, probar caminos y tomarte tiempo para descubrir qué quieres. Tu vida te pertenece. Deseo que la construyas con libertad, con curiosidad y con personas que respeten quien eres.

Me llena de orgullo verte comenzar esta etapa. Y quiero que sepas algo: mi cariño no depende de tus calificaciones, de un título ni de que cumplas las expectativas de nadie. No tienes que ganarte un lugar en mi corazón. Ese lugar ya es tuyo.

Deseo que encuentres metas que te entusiasmen y fuerzas para caminar hacia ellas. Que aprendas a reconocer lo que te hace bien, a descansar sin culpa y a pedir compañía cuando la necesites. Que conserves espacio para la música, la alegría y las cosas pequeñas que te hacen sonreír.

Yo también tengo una meta: escucharte mejor, acompañarte con respeto y recordarte con hechos que puedes contar conmigo. Quiero celebrar tus decisiones y seguir compartiendo momentos contigo, mientras escribes tu propia historia.

Si algún día dudas de ti, vuelve a estas palabras: te quiero por quien eres hoy. Confío en tu capacidad de aprender y de empezar de nuevo. Aquí tienes a tu papá, dispuesto a escucharte y a darte un abrazo.

Feliz cumpleaños 18, hija. Que esta nueva etapa tenga mucho de ti: de tus sueños, de tu voz y de tu manera única de vivir.

Con todo mi amor,
Papá`;
Object.assign(c.pareja,{nombreA:'Papá',nombreB:'Mi hija',nombreCompletoA:'Papá',nombreCompletoB:'Mi hija',apodo:'hija',apodos:['hija','mi hija'],fechaInicio:'',anioInicio:'',anios:18,aniosManual:18,fechaCodigo:'1812',aniversario:'',ciudad:'',primeraCita:'',cancion:tracks[3].titulo,artista:'BTS',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:[],suenos:['Que elijas tu propio camino','Que encuentres alegría en lo cotidiano','Que sepas que puedes contar conmigo'],mensajeFinal:carta});
Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(14),perfilPareja:foto(26),t0:foto(3),t1:foto(7),t2:foto(11),t3:foto(15),t4:foto(19),t5:foto(23),t6:foto(25),final:portada(26),puzzle:foto(1),puzzle2:foto(2),postCreditos:foto(26)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/felices-18.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'eb5af8ab99b55cda453f70e6a92c7b327bd8f76f49ff6a81c18ade4c26690057',pistaPassword:'El día y el mes de tu cumpleaños, en cuatro dígitos.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'525561208309',email:'',endpoint:''});
Object.assign(c.sitio,{titulo:'18 años de ti',url:'https://streaming-us-4.rotfstudio.com/hija-18-diciembre/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Un regalo de papá para su hija',heroTag:'FELICES 18 · 18 DE DICIEMBRE',heroTop:'Hoy, la protagonista eres tú',sinopsis:'Hija, hoy celebramos tus 18 años y todo lo que eres. Un regalo de papá con fotografías, música y palabras para acompañarte mientras eliges tu propio camino.',generos:['Familia','Cumpleaños','Sueños'],filaRecomendada:'18 años de ti'});
const ambiente=n=>({img:`assets/ambiente/${n}.mp4`,poster:`assets/ambiente/${n}.webp`});
const video=n=>({img:`assets/video/momento-${String(n).padStart(2,'0')}.mp4`,poster:`assets/fotos/video-${String(n).padStart(2,'0')}.webp`});
const scenes=rows=>rows.map(([m,...texto])=>m===null?{texto:texto.join('\n')}:typeof m==='number'?{img:foto(m),poster:foto(m),texto}:typeof m==='string'?{img:`assets/ambiente/${m}.webp`,texto}:{...m,texto});
const film=(num,titulo,n,tr,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:tr.src,cancion:tr.titulo,top10:num===0,sinopsis,creditos:[['De','Papá'],['Para','Mi hija, en sus 18 años'],['Banda sonora',tr.titulo]],episodios:[{titulo,duracion:88,descripcion:sinopsis,escenas:scenes(rows),interaccion:null,recompensa:''}]});
c.temporadas=[
film(0,'18 años de ti',1,tracks[0],'Una celebración de tu vida y del orgullo que siento de ser tu papá.',[
[null,'18 de diciembre. Hoy cumples 18 años.','Hija, este estreno lleva tu nombre en mi corazón.'],
[1,'Hoy quiero detener el tiempo un ratito.','Mirarte con cariño y celebrar que estás aquí.'],
[2,'Estas imágenes tienen un lugar especial','porque tú formas parte de ellas.'],
[3,'Me alegra poder reunirlas en este regalo.','Que puedas volver a mirarlas a tu ritmo.'],
[4,'No necesito una ocasión extraordinaria','para sentirme feliz de ser tu papá.'],
[video(1),'Pero hoy sí quiero decirlo en voz alta:','¡Qué alegría celebrar tus 18 años!'],
[ambiente('atardecer'),'Que este cumpleaños abra un horizonte bonito.','Uno que puedas descubrir a tu manera.'],
[null,'Feliz cumpleaños, hija.','Con todo mi amor, Papá.']]),
film(1,'Orgulloso de quien eres',5,tracks[1],'El cariño de un padre que no necesita logros ni condiciones para estar de tu lado.',[
[5,'Hija, me llena de orgullo verte crecer.','Y descubrir la persona que vas eligiendo ser.'],
[6,'No tienes que tener la vida resuelta','para merecer cariño y compañía.'],
[7,'Tu voz merece ser escuchada.','Tus ideas merecen espacio para crecer.'],
['cielo','Ojalá te mires con paciencia','incluso cuando algo no salga como esperabas.'],
[8,'Un tropiezo no resume tu historia.','Siempre puedes aprender y volver a intentar.'],
[9,'Mi cariño no se mide en resultados.','Te quiero por quien eres.'],
[null,'Hoy celebro tu vida entera.','También lo que todavía estás descubriendo de ti.'],
[null,'Que nunca se te olvide, hija:','no tienes que ganarte mi amor.']]),
film(2,'Gracias por ser mi hija',10,tracks[2],'Palabras que quiero decirte más seguido: gracias, te quiero y me alegra tenerte en mi vida.',[
[10,'Hoy también quiero darte las gracias.','Por ocupar un lugar tan grande en mi vida.'],
[11,'Gracias por ser tú.','Por tu manera única de estar en el mundo.'],
[12,'Ser tu papá me invita a seguir aprendiendo.','A escuchar con más calma y a mirar con más cariño.'],
[video(2),'Quiero hacer espacio para esos momentos','en los que podemos estar presentes.'],
[13,'Para preguntarte cómo estás','y quedarme a escuchar tu respuesta.'],
[ambiente('olas'),'A veces las palabras sencillas','son las que más necesitamos decir.'],
[14,'Así que hoy te las regalo sin prisa:','gracias, hija. Me alegra tenerte en mi vida.'],
[null,'Te quiero mucho.','Y quiero que lo sientas también en mis acciones.']]),
film(3,'El mundo que te espera',15,tracks[3],'Un deseo para tus 18: que tus sueños, tus decisiones y tu voz tengan un lugar propio.',[
[15,'A los 18 no hace falta saberlo todo.','Puedes comenzar con una pregunta y muchas ganas.'],
[16,'Deseo que encuentres algo que te entusiasme.','Algo que quieras aprender por ti misma.'],
['horizonte','Que elijas tus metas con libertad.','Y puedas cambiarlas cuando tú también cambies.'],
[17,'Ojalá camines cerca de personas','con quienes puedas ser tú sin hacerte pequeña.'],
[18,'Que celebres tus avances, aunque sean pequeños.','Que también sepas hacer una pausa.'],
[video(3),'Tu historia todavía tiene mucho por contar.','Y quiero escucharte mientras la escribes.'],
[null,'Mi deseo es acompañarte con respeto.','Darte apoyo y espacio para elegir.'],
[null,'Ve por lo que sueñas, hija.','Aquí tienes a tu papá para celebrar contigo.']]),
{num:4,tipo:'serie',titulo:'Tu historia apenas comienza',anio:2026,clasificacion:'TP',imagen:portada(19),musica:tracks[3].src,cancion:tracks[3].titulo,sinopsis:'Tres capítulos de papá para esta nueva etapa: tus sueños, tu voz y un abrazo al que siempre puedas volver.',creditos:[['De','Papá'],['Para','Mi hija'],['Dedicatoria','Por una vida que se parezca a ti']],episodios:[
{titulo:'Sueña a tu manera',duracion:66,descripcion:'No hay un solo camino correcto: deseo que encuentres el tuyo.',musica:tracks[3].src,cancion:tracks[3].titulo,interaccion:null,escenas:scenes([
[19,'Tus sueños no necesitan parecerse','a los sueños que alguien más eligió.'],
[20,'Pueden empezar pequeños.','Con una idea, una clase o una primera oportunidad.'],
[ambiente('atardecer'),'Deseo que te permitas explorar.','Que la curiosidad tenga espacio en tu vida.'],
[21,'Que no confundas ir despacio','con haberte quedado atrás.'],
[null,'La meta también puede ser estar bien.','Aprender a vivir con alegría y con calma.'],
[null,'Hija, quiero verte construir','una vida en la que te reconozcas.']])},
{titulo:'Tu voz también cuenta',duracion:66,descripcion:'Una invitación a confiar en ti y a decir lo que necesitas.',musica:tracks[0].src,cancion:tracks[0].titulo,interaccion:null,escenas:scenes([
[22,'Deseo que puedas decir lo que piensas','sin sentir que debes pedir permiso para ser tú.'],
['cielo','Que encuentres palabras para tus emociones.','También para las que todavía no entiendes del todo.'],
[23,'Puedes pedir ayuda.','Puedes decir que algo no te hace bien.'],
[null,'Yo quiero aprender a escucharte mejor.','Con atención y con respeto por tus decisiones.'],
[null,'No necesito que pienses igual que yo','para querer conversar contigo.'],
[null,'Tu voz tiene un lugar en esta familia.','Y quiero que lo sientas, hija.']])},
{titulo:'Un abrazo de papá',duracion:66,descripcion:'Un recordatorio para hoy y para cualquier día en que necesites compañía.',musica:tracks[1].src,cancion:tracks[1].titulo,interaccion:null,escenas:scenes([
[24,'Si algún día el mundo se siente enorme,','puedes buscar un momento de compañía.'],
[25,'No hace falta tener las palabras perfectas.','A veces basta decir: papá, quiero hablar.'],
[ambiente('olas'),'Yo quiero estar para escucharte.','Y ofrecerte un abrazo cuando lo necesites.'],
[26,'Cumplir 18 abre una etapa nueva.','Mi cariño va contigo mientras la descubres.'],
[null,'Ojalá vuelvas a este regalo y recuerdes','cuánto te quiero y cuánto deseo verte feliz.'],
[null,'Feliz cumpleaños 18, hija.','Tu historia continúa. Con amor, Papá.']])}
]}
];
c.extras=[{titulo:'Un cumpleaños para recordar',img:foto(3),texto:'18 de diciembre: una pausa para celebrar tu vida.'},{titulo:'Palabras de papá',img:foto(12),texto:'Orgullo, gratitud y mucho amor para mi hija.'},{titulo:'Tus próximos capítulos',img:foto(19),texto:'Deseos para que elijas tu propio camino.'}];
Object.assign(c.final,{titulo:'Una carta de papá',imagen:portada(26),sinopsis:'Para tus 18 años: unas palabras que puedes guardar y un espacio para expresar lo que sientes.',preguntas:['¿Qué imagen de este regalo te hizo sonreír más?','¿Qué te gustaría vivir o aprender en esta nueva etapa?','¿De qué te sientes orgullosa al cumplir 18 años?','¿Cómo te gustaría que te acompañara como papá?','¿Qué te gustaría decirme después de ver este regalo?'],carta:()=>carta});
c.creditos=[['De','Papá'],['Para','Mi hija, en su cumpleaños 18'],['Fecha especial','18 de diciembre'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Paisajes de apoyo','Pexels · imágenes simbólicas'],['','Que tu vida tenga mucho de ti.']];
c.postCreditos={imagen:foto(26),etiqueta:'UN ÚLTIMO ABRAZO',texto:'Hija, tus próximos capítulos te pertenecen.',anuncio:'Felices 18 años',subtitulo:'Con mucho orgullo y todo mi amor, Papá.',sorpresa:'Cuando quieras hablar, aquí tienes a tu papá.'};
})();
