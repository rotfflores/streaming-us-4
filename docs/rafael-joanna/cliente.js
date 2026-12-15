(() => {
const c=window.TDN,tracks=window.RJ_TRACKS, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
c.pareja={nombreA:'Rafael',nombreB:'Joanna',apodos:['Rafael','Joanna'],apodo:'Mi amor',fechaInicio:'2021-12-18',fechaCodigo:'181221',anioInicio:2021,aniosManual:0,ciudad:'',primeraCita:'',cancion:'Disfruto',artista:'Carla Morrison',viajes:[],dificiles:[],anecdota:'Y pensar que todo comenzó con un ¡Hola!, con una mirada, con una sonrisa… Poco a poco te fuiste convirtiendo en alguien muy importante para mí y ahora eres mi amor.',culpableAnecdota:2,gustosB:[],suenos:['Seguir eligiéndonos cada día','Cuidar nuestro matrimonio','Construir nuevos recuerdos juntos'],mensajeFinal:'Joanna, gracias por ser mi esposa y mi amor. Te elegiría otra vez. Con todo mi amor, Rafael.'};
c.fotos={hero:'assets/fotos/hero.webp',perfilB:foto(27),perfilPareja:foto(1),t0:foto(1),t1:foto(2),t2:foto(7),t3:foto(14),t4:foto(22),t5:foto(32),t6:foto(42),t7:foto(48),final:foto(1),puzzle:foto(1),puzzle2:foto(27),postCreditos:foto(51)};
c.media={intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/nuestro-si.mp4',audioRemitente:''};
c.acceso={demo:false,password:'181221',pistaPassword:'La fecha de nuestra boda: día, mes y año, en seis dígitos.',estreno:''};
c.notificacion={whatsapp:'525611734937',email:'',endpoint:''};
c.sitio={titulo:'De un hola a nuestro sí',url:'https://streaming-us-4.rotfstudio.com/rafael-joanna/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor y aniversario de bodas',heroTag:'DE RAFAEL PARA JOANNA',heroTop:'Nuestro sí · 18 de diciembre de 2021',sinopsis:'Un hola, una mirada, una sonrisa… y poco a poco te convertiste en mi amor. Joanna, este aniversario de bodas celebra nuestra historia y mis ganas de seguir eligiéndote. Ocho películas, dos series y todo lo que quiero decirte.',generos:['Nuestra historia','Aniversario de bodas','Romance'],filaRecomendada:'Las razones por las que te elijo'};
const photoOrder=Array.from({length:52},(_,i)=>i+1).filter(i=>![16,52].includes(i));let next=0;
const ambience={6:'cielo',14:'rosas',23:'horizonte',31:'atardecer',42:'olas',53:'cielo'};let count=0;
const scenes=rows=>rows.map(texto=>{const stock=ambience[count++];if(stock){const video=['olas','atardecer'].includes(stock);return {img:`assets/ambiente/${stock}.${video?'mp4':'webp'}`,...(video?{poster:`assets/ambiente/${stock}.webp`}:{}),texto};}return {img:foto(photoOrder[next++]),texto};});
const ep=(titulo,descripcion,t,rows)=>({titulo,descripcion,duracion:80,musica:tracks[t].src,cancion:tracks[t].titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
const film=(num,titulo,n,t,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:tracks[t].src,cancion:tracks[t].titulo,top10:num<5,sinopsis,creditos:[['Para mi esposa','Joanna'],['Con todo mi amor','Rafael'],['Nuestro sí','18 de diciembre de 2021'],['Banda sonora',tracks[t].titulo]],episodios:[ep(titulo,sinopsis,t,rows)]});
c.temporadas=[
film(0,'Todo comenzó con un hola',1,0,'La historia de un saludo que poco a poco se volvió amor.',[
['Y pensar que todo comenzó con un ¡Hola!','Con algo tan pequeño empezó una historia tan importante.'],
['Con una mirada, con una sonrisa…','Hay comienzos que uno aprende a querer todavía más con el tiempo.'],
['Poco a poco te fuiste convirtiendo','en alguien muy importante para mí.'],
['Y ahora eres mi amor, Joanna.','Qué bonito mirar atrás y saber que ese hola nos trajo hasta aquí.']]),
film(1,'La sonrisa que se quedó',2,1,'Una dedicatoria a esa sonrisa que forma parte del inicio de lo nuestro.',[
['En nuestra historia hay una sonrisa','que merece su propio lugar.'],
['Me gusta recordar que lo nuestro fue creciendo.','Sin tener que saber desde el primer día todo lo que vendría.'],
['Hoy quiero seguir buscando motivos para verte sonreír.','Hacer espacio para lo sencillo y para la alegría de estar juntos.'],
['Joanna, ojalá sientas en este regalo','todo el cariño que me despierta pensar en ti.']]),
film(2,'Poco a poco, todo',7,2,'Así fuiste ocupando un lugar cada vez más importante en mi vida.',[
['No hizo falta que todo sucediera de golpe.','Lo nuestro encontró su manera de crecer.'],
['Poco a poco, tu presencia empezó a significar más.','Y mi vida empezó a tener un nosotros.'],
['Me conmueve pensar en ese camino.','En cómo alguien se vuelve una persona que uno quiere cuidar.'],
['Hoy eres mi esposa y mi amor.','Y quiero seguir dándole a ese lugar lo mejor de mí.']]),
film(3,'El día de nuestro sí',1,3,'18 de diciembre de 2021: la fecha de nuestra boda y una elección que quiero seguir cuidando.',[
['18 de diciembre de 2021.','La fecha de nuestra boda tiene un lugar especial en esta historia.'],
['Decir sí fue abrir una vida compartida.','Hoy quiero honrarla con cariño, respeto y atención.'],
['Este aniversario me recuerda lo valioso de tenernos.','Y las ganas que tengo de seguir eligiéndote.'],
['Joanna, te elegiría otra vez.','Con la ilusión de seguir construyendo nuestro matrimonio.']]),
film(4,'Gracias por ser tú',22,0,'Una pausa para decirte cuánto significas para mí.',[
['Gracias por formar parte de mi vida.','Por ese lugar que fuiste construyendo poco a poco en mi corazón.'],
['Gracias por compartir conmigo este nosotros.','Quiero cuidar el tiempo que tenemos y lo que sentimos.'],
['Quiero que mi gratitud se convierta en presencia.','En escucharte, prestarte atención y hablarte con amor.'],
['No quiero esperar otra fecha para decírtelo.','Joanna, eres muy importante para mí.']]),
film(5,'Mi forma de elegirte',32,1,'El amor que deseo mostrarte en las decisiones de cada día.',[
['Elegirte también puede ser algo sencillo.','Hacer tiempo para escucharte de verdad.'],
['Preguntarte cómo estás y querer saber la respuesta.','Recordar que tu mundo merece mi atención.'],
['Quiero hablarte con respeto y cuidar mis palabras.','Que lo que siento por ti encuentre una forma bonita de llegar.'],
['Deseo que mi amor sea una compañía que te haga bien.','Eso quiero seguir aprendiendo contigo.']]),
film(6,'Lo que aún nos espera',42,2,'Sueños abiertos para una vida que quiero seguir compartiendo contigo.',[
['Todavía hay recuerdos que no hemos vivido.','Conversaciones, planes y días que pueden llevar nuestros nombres.'],
['Me ilusiona que sigamos hablando de nuestros sueños.','De lo que te hace feliz y de lo que queremos construir.'],
['Quiero que podamos apoyarnos paso a paso.','Celebrar cada avance y tener paciencia con lo que tarde.'],
['No necesito conocer todo el futuro para desearlo contigo.','Me basta saber que quiero seguir poniendo de mi parte.']]),
film(7,'Te elegiría otra vez',48,3,'Mi dedicatoria de aniversario para la mujer que se convirtió en mi amor.',[
['Si pienso en aquel hola,','siento gratitud por el camino que empezó ahí.'],
['Si pienso en nuestra boda,','recuerdo la elección que hoy quiero seguir cuidando.'],
['Si pienso en lo que viene,','deseo encontrar tu mano y caminar a tu lado.'],
['Feliz aniversario de bodas, Joanna.','Te elegiría otra vez. Con todo mi amor, Rafael.']]),
{num:8,tipo:'serie',titulo:'De un hola a un nosotros',anio:2026,clasificacion:'TP',imagen:foto(27),sinopsis:'Tres capítulos para recorrer el comienzo, el amor que creció y nuestro matrimonio.',creditos:[['Para','Joanna'],['De','Rafael']],episodios:[
ep('Una mirada, una sonrisa','Volver al principio también es una forma de celebrar.',0,[
['Una mirada puede parecer un instante cualquiera.','En nuestra historia forma parte del comienzo.'],
['Y aquella sonrisa también se quedó en las palabras','con las que hoy quiero contarte lo que siento.'],
['Me gusta que nuestro amor tenga un inicio tan sencillo.','Un hola capaz de abrir tanto espacio en mi vida.'],
['Quiero que sigamos mirándonos con cariño.','Que siempre haya algo de ese comienzo entre nosotros.']]),
ep('Cuando te volviste importante','El cariño que encontró un lugar cada vez mayor.',2,[
['Poco a poco dejaste de ser solamente alguien que conocí.','Te convertiste en alguien muy importante para mí.'],
['Pensar en eso me recuerda que el amor se va construyendo.','Y que merece atención incluso cuando ya está aquí.'],
['Deseo seguir conociendo lo que piensas y lo que sueñas.','Que tengamos confianza para decirnos lo que sentimos.'],
['Que nuestro nosotros siga creciendo con cuidado.','Con la certeza de que los dos merecemos amor.']]),
ep('Mi esposa, mi amor','La alegría de celebrar nuestra vida de casados.',3,[
['Hoy puedo llamarte mi esposa.','Y sigue siendo muy bonito llamarte mi amor.'],
['Nuestra boda tiene una fecha: 18 de diciembre de 2021.','Lo que quiero cuidar contigo se renueva cada día.'],
['Que este aniversario sea un momento para acercarnos.','Para recordar, agradecer y volver a ilusionarnos.'],
['Joanna, me alegra compartir esta historia contigo.','Quiero seguir escribiéndola con amor.']])]},
{num:9,tipo:'serie',titulo:'Los capítulos que quiero contigo',anio:2026,clasificacion:'TP',imagen:foto(51),sinopsis:'Gratitud, promesas y sueños para el matrimonio que quiero cuidar a tu lado.',creditos:[['Para mi esposa','Joanna'],['Con amor','Rafael']],episodios:[
ep('Un amor que escucha','El cuidado que deseo poner en lo nuestro.',1,[
['Quiero que tengamos espacio para escucharnos.','Para hablar de lo que nos alegra y de lo que necesitamos.'],
['Que podamos acercarnos con respeto.','Sin olvidar que estamos cuidando algo valioso para los dos.'],
['Deseo aprender a acompañarte mejor.','Encontrar contigo maneras de hacernos bien.'],
['Que nuestro matrimonio tenga ternura en sus detalles.','Y amor en la manera de encontrarnos cada día.']]),
ep('Sueños de los dos','Una invitación a construir lo que nos ilusiona.',2,[
['Me gustaría que sigamos haciendo planes.','Que los sueños de los dos encuentren lugar en nuestra vida.'],
['Quiero saber qué te emociona del futuro.','Y compartir contigo lo que también me hace ilusión.'],
['Que podamos dar pasos juntos, a nuestro ritmo.','Sin dejar de reconocer el esfuerzo que cada uno pone.'],
['Deseo que el futuro nos encuentre presentes.','Con ganas de cuidarnos y de celebrar lo que logremos.']]),
ep('Nuestro próximo capítulo','Mi promesa de seguir eligiendo este amor.',3,[
['Este aniversario no termina nuestra historia.','Nos invita a mirar con cariño lo que sigue.'],
['Quiero seguir diciéndote gracias.','Seguir encontrando motivos para abrazarte y escucharte.'],
['Que nunca perdamos las ganas de cuidar nuestro sí.','El que comenzó una vida compartida aquel 18 de diciembre.'],
['De un hola a nuestro sí…','Joanna, hoy y en lo que viene, te sigo eligiendo.']])]}];
c.extras=[{titulo:'Nuestro sí',img:foto(1),texto:'18 de diciembre de 2021: nuestra boda.'},{titulo:'Una sonrisa',img:foto(14),texto:'Parte del comienzo de algo muy importante.'},{titulo:'Mi amor',img:foto(32),texto:'Poco a poco te convertiste en mi persona especial.'},{titulo:'Lo que viene',img:foto(51),texto:'Quiero seguir construyendo recuerdos contigo.'}];
const carta=['Joanna, mi amor:',
'Y pensar que todo comenzó con un ¡Hola!, con una mirada, con una sonrisa… A veces vuelvo a esas palabras y me conmueve todo lo que significan. Algo tan sencillo abrió un camino que hoy forma parte de lo más importante de mi vida.',
'Poco a poco te fuiste convirtiendo en alguien muy importante para mí. Y ahora eres mi amor. Me gusta pensar en ese cariño que encontró su lugar, en cómo nuestra historia llegó a tener un nosotros y en lo bonito que es poder llamarte mi esposa.',
'El 18 de diciembre de 2021 nos casamos. En este aniversario de bodas quiero detenerme a agradecer nuestra vida compartida y decirte que valoro lo que estamos construyendo. Quiero que este regalo sea una manera de acercarme a ti y recordarte cuánto significas para mí.',
'Gracias por ser parte de mi historia. Quiero que mi agradecimiento se note también en lo cotidiano: en darte tiempo, escucharte con atención y cuidar la manera en que te hablo. Que mis ganas de quererte se conviertan en acciones que te hagan sentir acompañada.',
'Deseo que sigamos encontrando motivos para sonreír juntos. Que tengamos confianza para decir lo que sentimos, paciencia para entendernos y ternura para cuidar nuestro matrimonio. Quiero poner de mi parte para que nuestra compañía sea un lugar de cariño y respeto.',
'Me ilusiona pensar en los sueños que podemos compartir. Quiero escuchar lo que te emociona, hablarte de lo que deseo y encontrar contigo los pasos que nos acerquen a nuestras metas. Que podamos celebrar los avances y apoyarnos cuando el camino necesite más paciencia.',
'Si hoy vuelvo a mirar nuestra historia, me quedo con la alegría de que aquel hola nos haya traído hasta aquí. Y si miro hacia adelante, encuentro el deseo de seguir eligiéndote. Quiero que todavía nos esperen muchas conversaciones, muchos abrazos y recuerdos que podamos guardar con amor.',
'Feliz aniversario de bodas, Joanna. Gracias por convertirte, poco a poco, en mi amor. Te elegiría otra vez.\n\nCon todo mi amor,\nRafael'].join('\n\n');
c.final={titulo:'Joanna, te elegiría otra vez',imagen:foto(1),sinopsis:'Una carta de Rafael, cinco preguntas para ti y un montaje de nuestros recuerdos.',preguntas:['¿Qué sentiste al recorrer nuestra historia?','¿Qué recuerdo nuestro te gustaría volver a vivir?','¿Qué es lo que más te gusta de nuestro matrimonio?','¿Qué sueño te ilusiona que construyamos juntos?','¿Qué te gustaría que cuidáramos en nuestro próximo capítulo?'],carta:()=>carta};
c.creditos=[['Para mi esposa','Joanna'],['Con todo mi amor','Rafael'],['Nuestra boda','18 de diciembre de 2021'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Nuestra historia','Todo comenzó con un hola']];
c.postCreditos={imagen:foto(51),etiqueta:'NUESTRO PRÓXIMO CAPÍTULO',texto:'Joanna, quiero seguir eligiéndote.',anuncio:'La historia continúa',subtitulo:'Con amor, gratitud y sueños compartidos.',sorpresa:'Feliz aniversario de bodas, mi amor. Rafael.'};
})();
