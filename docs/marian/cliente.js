(() => {
const c=window.TDN, tracks=window.MARIAN_TRACKS, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
c.pareja={nombreA:'Tu amor',nombreB:'Marian',apodos:['Mi amor','Marian'],apodo:'Mi amor',fechaInicio:'',fechaCodigo:'',anioInicio:0,aniosManual:17,ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'Carlos Rivera',viajes:[],dificiles:[],anecdota:'Nuestro primer aniversario de bodas. Aunque nuestra historia lleva 17 años: media vida.',culpableAnecdota:2,gustosB:[],suenos:['Seguir cuidando nuestro matrimonio','Escucharnos y apoyarnos','Llenar de recuerdos los años que vienen'],mensajeFinal:'Marian, feliz primer aniversario de bodas. Gracias por estos 17 años, por media vida juntos. Quiero seguir eligiéndote.'};
c.fotos={hero:'assets/fotos/hero.webp',perfilB:foto(43),perfilPareja:foto(42),t0:foto(3),t1:foto(15),t2:foto(43),t3:foto(44),t4:foto(24),t5:foto(33),t6:foto(39),t7:foto(42),final:foto(43),puzzle:foto(43),puzzle2:foto(44),postCreditos:foto(44)};
c.media={intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/nuestro-primer-aniversario.mp4',audioRemitente:''};
c.acceso={demo:false,password:'marian',pistaPassword:'Tu nombre, en minúsculas.',estreno:''};
c.notificacion={whatsapp:'527712685915',email:'',endpoint:''};
c.sitio={titulo:'Media vida contigo',url:'https://streaming-us-4.rotfstudio.com/marian/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Nuestro primer aniversario de bodas',heroTag:'PARA MARIAN, CON TODO MI AMOR',heroTop:'17 años juntos · Nuestro primer aniversario de bodas',sinopsis:'Un año de casados. Diecisiete años de historia. Media vida compartida y muchas ganas de seguir escribiéndola contigo. Marian, este regalo celebra nuestro primer aniversario de bodas y todo lo que significas para mí.',generos:['Primer aniversario','17 años juntos','Nuestra historia'],filaRecomendada:'Media vida contigo'};
const videos={5:1,11:5,13:2,21:3,29:4,45:6,52:7};
const ambiente={10:'cielo.webp',24:'rosas.webp',34:'horizonte.webp',47:'atardecer.mp4',54:'olas.mp4'};
// 56 escenas: 44 fotos únicas, siete videos del cliente y cinco escenas de ambiente.
let sceneIndex=0,photoIndex=0;
const scenes=rows=>rows.map(texto=>{
 const i=sceneIndex++,v=videos[i],a=ambiente[i];
 if(v)return {img:v===5?'assets/video/nuestro-vals-melendi-v2.mp4':`assets/video/recuerdo-${String(v).padStart(2,'0')}.mp4`,poster:`assets/video/recuerdo-${String(v).padStart(2,'0')}.webp`,texto};
 if(a)return {img:`assets/ambiente/${a}`,...(a.endsWith('.mp4')?{poster:`assets/ambiente/${a.replace('.mp4','.webp')}`} :{}),texto};
 return {img:foto(++photoIndex),texto};
});
const ep=(titulo,descripcion,t,rows)=>({titulo,descripcion,duracion:80,musica:tracks[t].src,cancion:tracks[t].titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
const film=(num,titulo,n,t,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:tracks[t].src,cancion:tracks[t].titulo,top10:num<5,sinopsis,creditos:[['Para','Marian'],['Nuestra historia','17 años juntos'],['Celebramos','Nuestro primer aniversario de bodas'],['Banda sonora',tracks[t].titulo]],episodios:[ep(titulo,sinopsis,t,rows)]});
c.temporadas=[
film(0,'Diecisiete años de nosotros',3,0,'Media vida compartida merece una historia que se pueda volver a mirar.',[
 ['Marian, nuestra historia lleva 17 años.','Qué grande se vuelve ese número cuando pienso en todo lo que significa tenernos.'],
 ['Media vida contigo.','Hoy quiero detener el tiempo un momento y mirar con cariño lo que hemos construido.'],
 ['No caben tantos años en unas cuantas fotografías.','Pero cada una abre una pequeña ventana a ese nosotros que tanto quiero.'],
 ['Este regalo empieza con una certeza:','me alegra que mi historia tenga tanto de ti.']]),
film(1,'El amor en lo cotidiano',15,1,'Una dedicatoria a lo sencillo, a la compañía y a las ganas de estar cerca.',[
 ['Hay algo muy bonito en compartir la vida.','En que el amor encuentre un lugar entre los días de siempre.'],
 ['Quiero seguir haciendo tiempo para nosotros.','Para conversar sin prisa y preguntarte cómo estás de verdad.'],
 ['Me gusta pensar que todavía podemos sorprendernos.','Con un detalle, una palabra o las ganas de hacer sonreír al otro.'],
 ['Después de 17 años, sigo deseando eso:','que estar juntos sea algo que cuidemos con cariño.']]),
film(2,'Un año de nuestro sí',43,1,'Nuestro primer aniversario de bodas y nuestro vals: La promesa, de Melendi.',[
 ['Hoy celebramos nuestro primer aniversario de bodas.','Un año de casados dentro de una historia que ya lleva 17.'],
 ['Nuestro sí tiene un lugar especial en mi corazón.','Quiero que lo que sentimos ese día siga encontrando espacio en nuestra vida.'],
 ['Me emociona poder llamarte mi esposa.','Y recordar que nuestro matrimonio merece amor, atención y ternura.'],
 ['La promesa, de Melendi, fue nuestro vals.','Volver a vernos bailar es volver a celebrar nuestro sí, Marian.']]),
film(3,'Que lo nuestro se quede nuestro',44,0,'Una película para honrar el valor de nuestra historia y el cuidado que merece.',[
 ['Hay algo que solo nosotros conocemos del todo:','lo que significa haber compartido estos 17 años.'],
 ['Quiero guardar con cariño nuestros recuerdos.','Darles un lugar y volver a ellos cuando necesitemos una sonrisa.'],
 ['Deseo que sigamos hablando desde la confianza.','Con espacio para lo que cada uno siente y necesita.'],
 ['Marian, valoro profundamente nuestra historia.','Y quiero seguir cuidando lo que hemos elegido compartir.']]),
film(4,'Gracias por media vida',24,1,'Todo lo que quiero agradecerte en este primer aniversario de bodas.',[
 ['Gracias por estos 17 años.','Por ser parte de una porción tan grande y tan importante de mi vida.'],
 ['Gracias por compartir este nosotros conmigo.','Por la historia que hoy podemos mirar y celebrar.'],
 ['Quiero que mi gratitud también tenga acciones.','Escucharte, acompañarte y hacerte sentir querida.'],
 ['Hoy te lo digo con todo mi amor:','Marian, eres muy importante para mí.']]),
film(5,'La promesa que quiero cuidar',33,1,'El amor que deseo demostrarte con presencia, respeto y pequeños actos.',[
 ['Quiero seguir eligiéndote en lo cotidiano.','Con tiempo para ti y atención a lo que me cuentas.'],
 ['Deseo que podamos hablar con confianza.','Encontrar palabras que acerquen y gestos que nos hagan bien.'],
 ['Quiero apoyar lo que te ilusiona.','Escuchar tus sueños y preguntarte cómo puedo acompañarte.'],
 ['Mi promesa de hoy es seguir poniendo de mi parte.','Para que nuestro matrimonio sea un lugar donde los dos nos sintamos queridos.']]),
film(6,'Todo lo que viene',39,0,'Sueños abiertos para los años que todavía queremos compartir.',[
 ['Todavía hay mucho que me ilusiona vivir contigo.','Nuevos recuerdos que algún día también miraremos con cariño.'],
 ['Me gustaría que sigamos haciendo planes juntos.','Que lo que sueñas y lo que sueño encuentre lugar en nuestra vida.'],
 ['Deseo celebrar tus alegrías y acompañarte con paciencia.','Que podamos avanzar a nuestro ritmo, de la mano.'],
 ['Después de media vida compartida, miro adelante.','Y quiero que el futuro tenga más de nosotros.']]),
film(7,'Volvería a elegirte',42,1,'Una dedicatoria de aniversario para la persona con quien quiero seguir escribiendo mi historia.',[
 ['Diecisiete años caben en dos palabras:','gracias, Marian.'],
 ['Nuestro primer aniversario de bodas me invita a recordar.','Y también a renovar las ganas de cuidarnos.'],
 ['Quiero seguir encontrándote en mis planes.','En las conversaciones pendientes y en los abrazos que todavía nos esperan.'],
 ['Feliz aniversario, mi amor.','Media vida contigo… y el deseo de seguir eligiéndote.']]),
{num:8,tipo:'serie',titulo:'Media vida, capítulo a capítulo',anio:2026,clasificacion:'TP',imagen:foto(4),sinopsis:'Tres capítulos sobre nuestra historia, el valor de tenernos y el primer año de matrimonio.',creditos:[['Para','Marian'],['Nuestra historia','17 años']],episodios:[
 ep('La historia que compartimos','Un espacio para mirar con cariño estos 17 años.',0,[
  ['Hay una parte de mi vida que se entiende mejor contigo.','Porque nuestra historia lleva 17 años escribiéndose.'],
  ['Me conmueve pensar en todo el tiempo compartido.','En la cantidad de recuerdos que reúne un nosotros.'],
  ['Quiero mirar nuestras fotografías con gratitud.','Darle valor a lo que representan, sin darlo por sentado.'],
  ['Marian, gracias por ser parte de mi historia.','Por ese lugar tan grande que tienes en mi vida.']]),
 ep('Aprender a seguir cerca','Lo que deseo cuidar entre nosotros después de media vida.',1,[
  ['Quiero seguir descubriendo lo que te hace feliz.','Escucharte como si todavía quedara todo por conocer.'],
  ['Que tengamos tiempo para decirnos lo importante.','Para hablar de lo que soñamos y de lo que necesitamos.'],
  ['Deseo que podamos tratarnos con ternura.','Recordar que el amor también se siente en la manera de hablar.'],
  ['Que estos 17 años nos inspiren a seguir cerca.','Con curiosidad, respeto y ganas de compartir.']]),
 ep('Nuestro primer aniversario','La alegría de celebrar un año de casados y recordar nuestro vals con Melendi.',1,[
  ['Un año de matrimonio.','Diecisiete años de historia. Dos formas de mirar el mismo amor.'],
  ['Hoy quiero celebrar nuestro sí.','La ilusión de aquel paso y el cuidado que merece cada día.'],
  ['Deseo que nuestro aniversario sea un momento para acercarnos.','Para decir gracias y recordar por qué vale tanto este nosotros.'],
  ['Marian, feliz primer aniversario de bodas.','Quiero seguir construyendo una vida bonita a tu lado.']])]},
{num:9,tipo:'serie',titulo:'Las promesas del próximo capítulo',anio:2026,clasificacion:'TP',imagen:foto(44),sinopsis:'Tres capítulos de gratitud, metas compartidas y amor para lo que viene.',creditos:[['Para','Marian'],['Lo que viene','Más recuerdos juntos']],episodios:[
 ep('Hacer espacio para los dos','Una invitación a escucharnos y acompañarnos.',1,[
  ['Quiero que en nuestra vida haya espacio para los dos.','Para tus ideas, tus tiempos y lo que sientes.'],
  ['Deseo compartir también lo que llevo dentro.','Que la confianza nos ayude a encontrarnos.'],
  ['Me gustaría que sigamos buscando maneras de cuidarnos.','Pequeños acuerdos que nos hagan sentir un equipo.'],
  ['Que el amor tenga presencia.','En escucharnos, abrazarnos y elegir estar cerca.']]),
 ep('Sueños con nuestros nombres','Metas que quiero conversar y construir contigo.',0,[
  ['Me ilusiona preguntarte qué deseas para lo que viene.','Qué te emociona y qué te gustaría que intentáramos juntos.'],
  ['Quiero que nuestros planes nazcan de escucharnos.','Que podamos encontrar pasos posibles para acercarnos a ellos.'],
  ['Deseo que sepamos celebrar cada avance.','Y darnos ánimo cuando algo necesite más tiempo.'],
  ['Todavía hay páginas por escribir, Marian.','Quiero seguir llenándolas contigo.']]),
 ep('Un nosotros que continúa','El deseo de seguir eligiendo este amor.',1,[
  ['Este regalo guarda un poco de lo que siento.','Pero mi deseo es seguir demostrándotelo después de esta fecha.'],
  ['Que nos esperen conversaciones bonitas.','Más razones para reír y más recuerdos que guardar.'],
  ['Quiero seguir celebrando la alegría de tenerte.','Cuidar nuestro matrimonio y lo que cada uno aporta a él.'],
  ['Feliz primer aniversario de bodas, Marian.','Gracias por 17 años. Gracias por media vida. Vamos por nuestro próximo capítulo.']])]}];
c.extras=[{titulo:'Media vida',img:foto(3),texto:'17 años de una historia compartida.'},{titulo:'Nuestro sí',img:foto(43),texto:'Celebramos nuestro primer aniversario de bodas.'},{titulo:'Gracias, Marian',img:foto(15),texto:'Por el lugar tan grande que tienes en mi vida.'},{titulo:'Lo que viene',img:foto(44),texto:'Más recuerdos y sueños que quiero compartir contigo.'}];
const carta=['Marian, mi amor:',
'Hoy celebramos nuestro primer aniversario de bodas, pero cuando pienso en nosotros sé que esta historia es mucho más grande: llevamos 17 años compartiendo la vida. Media vida. Me conmueve decirlo y detenerme a pensar en todo el cariño que cabe en esas palabras.',
'Quise preparar este regalo para darte un momento nuestro. Para que mires estas fotografías, escuches estas canciones y sientas lo importante que eres para mí. No caben tantos años en una pantalla, pero sí caben mis ganas de recordarte cuánto valoro tenerte.',
'Este primer año de matrimonio tiene un lugar especial en nuestra historia. Me alegra poder llamarte mi esposa y celebrar ese sí que quiero seguir cuidando. Deseo que nuestra vida de casados tenga tiempo para nosotros, respeto en las palabras y ternura en los detalles.',
'Gracias por estos 17 años, Marian. Gracias por formar parte de una porción tan grande de mi vida. Quiero que mi agradecimiento se note también en lo cotidiano: en escucharte con atención, hacer espacio para lo que sientes y acompañarte de una manera que te haga bien.',
'Me gustaría que sigamos conociéndonos, incluso después de tanto tiempo. Que tengamos confianza para contarnos lo que nos ilusiona, lo que necesitamos y lo que queremos mejorar. Que podamos mirarnos con cariño y recordar que este nosotros merece el esfuerzo de los dos.',
'Me emociona pensar en lo que viene. Quiero escuchar tus sueños, compartir los míos y encontrar contigo planes que nos hagan ilusión. Deseo que podamos avanzar a nuestro ritmo, celebrar cada paso y apoyarnos con paciencia cuando algo tarde en llegar.',
'Mi promesa en este aniversario es seguir poniendo amor y presencia en nuestra vida. Hacer tiempo para ti. Cuidar mis palabras. Buscar maneras de acercarnos. Que lo que siento encuentre una forma de llegar hasta ti en las decisiones pequeñas de cada día.',
'Después de media vida, todavía quiero más capítulos contigo. Más conversaciones, más abrazos, más recuerdos que algún día podamos mirar con esta misma gratitud. Feliz primer aniversario de bodas, Marian. Gracias por estos 17 años. Hoy quiero seguir eligiéndote.\n\nCon todo mi amor.'].join('\n\n');
c.final={titulo:'Marian, te sigo eligiendo',imagen:foto(43),sinopsis:'Cinco preguntas, una carta de aniversario y un montaje de nuestros recuerdos.',preguntas:['¿Qué sentiste al recorrer estos 17 años en imágenes?','¿Qué recuerdo nuestro te gustaría volver a vivir?','¿Qué significa para ti nuestro primer aniversario de bodas?','¿Qué sueño te ilusiona que construyamos juntos?','¿Qué te gustaría que cuidáramos en nuestro próximo capítulo?'],carta:()=>carta};
c.creditos=[['Para','Marian'],['Nuestra historia','17 años · Media vida'],['Celebramos','Nuestro primer aniversario de bodas'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Con todo mi amor','Hoy y en nuestro próximo capítulo']];
c.postCreditos={imagen:foto(44),etiqueta:'NUESTRO PRÓXIMO CAPÍTULO',texto:'Marian, todavía quiero más historias contigo.',anuncio:'La historia continúa',subtitulo:'17 años juntos. Un año de casados. Más sueños por compartir.',sorpresa:'Feliz primer aniversario de bodas, mi amor.'};
// El vals lleva la canción indicada por el cliente; los demás recuerdos completos conservan su sonido original.
if(document.body.dataset.page==='home')document.addEventListener('DOMContentLoaded',()=>{
 const names=['Un recuerdo junto al mar','Un instante para guardar','Una mesa, un recuerdo','Nuestro sí, en imágenes','Nuestro vals · La promesa — Melendi','La alegría de ese día','Un momento de celebración'];
 const box=document.createElement('section');box.className='videos-recuerdo';box.innerHTML='<h2>Nuestros recuerdos en movimiento</h2><p>Siete videos de nuestro álbum. Nuestro vals lleva La promesa, de Melendi, la canción que bailamos en nuestra boda.</p><div class="videos-grid">'+names.map((name,i)=>`<article ${i===4?'id="nuestro-vals"':''}><video controls playsinline preload="none" poster="assets/video/recuerdo-${String(i+1).padStart(2,'0')}.webp" src="${i===4?'assets/video/nuestro-vals-melendi-v2.mp4':`assets/video/recuerdo-${String(i+1).padStart(2,'0')}.mp4`}"></video><h3>${name}</h3></article>`).join('')+'</div>';
 document.querySelector('#app').append(box);box.querySelectorAll('video').forEach(v=>v.addEventListener('play',()=>box.querySelectorAll('video').forEach(other=>{if(other!==v)other.pause();})));
});
})();
