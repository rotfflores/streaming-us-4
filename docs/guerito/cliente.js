(() => {
 const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const tracks=[['Ahí Estabas Tú — Carín León','ahi-estabas-tu'],['Tú De Qué Vas — Franco de Vita','tu-de-que-vas'],['Adore You — Harry Styles','adore-you'],['Lo Tienes Todo — Julión Álvarez','lo-tienes-todo'],['Brillas — León Larregui','brillas']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}-climax.mp3`}));
 Object.assign(c.pareja,{nombreA:'Con amor',nombreB:'Mi amor',nombreCompletoA:'',nombreCompletoB:'Mi amor',apodos:['Mi vida','Precioso'],apodo:'Precioso',fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[3].titulo,artista:'Julión Álvarez',viajes:[],dificiles:[],anecdota:'Una dedicatoria para mi vida, mi amor y mi precioso.',culpableAnecdota:2,gustosB:[],suenos:['Seguir haciendo espacio para nosotros','Acompañarte en tus metas','Crear más recuerdos con amor'],mensajeFinal:'Mi vida, deseo seguir cuidando lo nuestro con ternura, tiempo y ganas. Gracias por ser tú. Te quiero muchísimo, precioso.'});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(19),perfilPareja:foto(8),t0:foto(3),t1:foto(8),t2:foto(16),t3:foto(21),t4:foto(18),t5:foto(22),t6:foto(12),t7:foto(23),final:foto(9),puzzle:foto(8),puzzle2:foto(18),postCreditos:foto(14)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/momento-01.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,password:'güerito',passwordAliases:[],pistaPassword:'Ese apodo cariñoso que empieza con gü…',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'524422851779',email:'',endpoint:''});
 Object.assign(c.sitio,{titulo:'Mi vida, tú lo tienes todo',url:'https://streaming-us-4.rotfstudio.com/guerito/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, ternura y ganas de seguir',heroTag:'UN ORIGINAL PARA MI PRECIOSO',heroTop:'Tú eres mi dedicatoria favorita',sinopsis:'Mi amor, aquí caben nuestras sonrisas, lo que siento por ti y todas las ganas de seguir sumando momentos. Cuatro películas, una serie y una carta para abrazarte con palabras.',generos:['Amor','Gratitud','Nuestro futuro'],filaRecomendada:'Para ti, mi vida'});
 const scene=([n,...texto])=> typeof n==='number'?{img:foto(n),poster:foto(n),texto}:n.startsWith('personal')?{img:`assets/video/momento-0${n.slice(-1)}.mp4`,poster:`assets/fotos/video-0${n.slice(-1)}.webp`,texto}:n.endsWith('.mp4')?{img:`assets/ambiente/${n}`,poster:`assets/ambiente/${n.replace('.mp4','-poster.webp')}`,texto}:{img:`assets/ambiente/${n}.webp`,texto};
 const ep=(titulo,descripcion,t,rows)=>({titulo,descripcion,duracion:96,musica:tracks[t].src,cancion:tracks[t].titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
 const film=(num,titulo,n,t,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:tracks[t].src,cancion:tracks[t].titulo,top10:num===0,sinopsis,creditos:[['Para','Mi vida, mi amor, mi precioso'],['De','Alguien que te quiere muchísimo'],['Banda sonora',tracks[t].titulo]],episodios:[ep(titulo,sinopsis,t,rows)]});
 c.temporadas=[
 film(0,'Ahí estás tú, mi vida',3,0,'Hay una persona detrás de todas estas palabras bonitas: tú. Una película para decirte lo mucho que te quiero.',[
 [3,'Mi vida, esta pantalla es para ti.','Para regalarte un ratito de todo mi amor.'],
 [1,'Puedo llamarte de muchas formas.','Mi amor. Mi precioso. Mi vida.'],
 [2,'Pero detrás de cada apodo','hay lo mismo: unas ganas enormes de quererte.'],
 [4,'Me gusta mirarte en nuestras fotos.','Descubrir otra vez lo bonito de estar cerca.'],
 ['personal1','Y cuando la imagen se mueve,','me dan más ganas de volver a ese instante.'],
 [5,'No necesito una ocasión especial','para hacerte saber lo importante que eres.'],
 ['cielo','Quiero que estas palabras te abracen.','Como un cielo tranquilo después de un día largo.'],
 [8,'Mi amor, entre tantas cosas que podría decir,','hoy empiezo por esta: qué bonito quererte.']]),
 film(1,'Precioso, lo tienes todo',8,3,'Una dedicatoria a esa mezcla de sonrisas, detalles y ternura que hace que quiera llamarte mi precioso.',[
 [8,'Precioso, no hablo de ser perfecto.','Hablo de lo especial que eres para mí.'],
 [11,'De mirarte en una foto','y sentir que quiero guardarla un poquito más.'],
 [12,'De esa sonrisa que me dan ganas','de acompañar con otra sonrisa.'],
 [19,'De los momentos sencillos,','los que también merecen un lugar bonito.'],
 [18,'Hasta lo cotidiano tiene su encanto','cuando lo miro con cariño contigo.'],
 ['olas.mp4','El amor también puede ser calma.','Una pausa para estar presentes.'],
 [20,'Quiero seguir descubriendo detalles tuyos.','Seguir encontrando razones para agradecerte.'],
 [23,'Mi precioso, si hoy dudas de algo,','que no sea de cuánto cariño hay aquí para ti.']]),
 film(2,'Gracias por ser tú',16,1,'Un gracias escrito con fotos, música y mucho cariño. Por tu compañía y por lo que me inspira tenerte en mi vida.',[
 [16,'Mi amor, esta película tiene una palabra','que quiero decirte sin ninguna prisa: gracias.'],
 [17,'Gracias por los ratitos de cercanía.','Por lo bonito que me hace sentir mirarnos así.'],
 [9,'Por la ternura que encuentro en estas imágenes.','Por esas ganas de quedarme cerquita.'],
 [10,'Por inspirarme un regalo','que diga con tiempo lo que siento.'],
 ['personal2','Hay momentos que no necesitan explicación.','Solo volver a mirarlos con amor.'],
 [7,'Quiero aprender a agradecer también','lo sencillo, lo que a veces pasa deprisa.'],
 ['mar','Y que lo que doy por hecho','se convierta en algo que sé cuidar.'],
 [14,'Mi vida, gracias por ser tú.','Hoy quería que lo vieras escrito y acompañado de música.']]),
 film(3,'Tú haces más bonita mi vida',21,2,'Un poquito cursi, un poquito juguetona y llena de amor. Porque también quiero quererte con alegría.',[
 [21,'Mi amor, sí: me pongo cursi contigo.','Y este regalo es una prueba bastante grande.'],
 [22,'Me dan ganas de decirte precioso','aunque ya te lo haya dicho muchas veces.'],
 [23,'De dedicarte canciones','y buscar una foto que me haga sonreír.'],
 [6,'De hacerle espacio a lo divertido.','A las ganas de disfrutar un rato juntos.'],
 [13,'De encontrar cariño en los detalles','y alegría en las cosas pequeñas.'],
 [15,'De mirarnos con ternura,','sin exigirle perfección a cada momento.'],
 ['atardecer.mp4','Ojalá haya muchas pausas bonitas.','Muchas ocasiones para volver a elegir la compañía.'],
 [3,'Mi vida, tú inspiras todo esto.','Y todavía me quedan muchas formas de decirte te quiero.']]),
 {num:4,tipo:'serie',titulo:'Lo bonito sigue contigo',anio:2026,clasificacion:'TP',imagen:foto(18),musica:tracks[4].src,cancion:tracks[4].titulo,sinopsis:'Tres capítulos sobre lo que quiero cuidar: nuestra ternura, tus sueños y las ganas de seguir construyendo momentos juntos.',creditos:[['Para','Mi precioso'],['Con','Todo mi amor']],episodios:[
 ep('La luz de lo sencillo','Lo pequeño también tiene una manera muy bonita de quedarse en el corazón.',4,[
 [18,'A veces lo bonito cabe','en un momento completamente cotidiano.'],[19,'En estar cerca.','En compartir tiempo sin tener que hacer algo enorme.'],[16,'En sentir que hay espacio','para descansar y recibir cariño.'],['cielo','Deseo que el amor te dé calma.','Que puedas sentirte querido siendo tú.'],[22,'Que una sonrisa siga teniendo lugar','incluso en los días más ocupados.'],[9,'Que nunca me falte ternura','para acercarme a ti.'],[10,'Que aprendamos a mirar lo pequeño','con la atención que merece.'],[8,'Mi vida, quiero seguir encontrando luz','en lo sencillo de compartir contigo.']]),
 ep('Quiero cuidar lo nuestro','Una intención de amor: escuchar, agradecer y hacer espacio para los dos.',0,[
 [7,'Mi amor, querer también es cuidar.','Y quiero que se note en lo que hago.'],[12,'En escuchar con atención.','En darte tiempo para decir lo que sientes.'],['olas.mp4','En hacer una pausa','cuando haga falta entendernos mejor.'],[17,'En cuidar las palabras','para que el cariño pueda sentirse en ellas.'],[4,'En celebrar lo bonito','sin esperar una fecha en el calendario.'],[14,'En recordar que los detalles','también son una forma de elegirnos.'],['personal1','En mirar con amor lo que compartimos.','Y seguir dándole un lugar.'],[21,'Precioso, ese es mi deseo:','que lo nuestro se sienta cuidado.']]),
 ep('Todo lo que deseo contigo','Ganas de más recuerdos y de acompañarte mientras persigues lo que te ilusiona.',4,[
 [11,'Hay muchas cosas que deseo para ti.','Y ninguna necesita una fecha para empezar.'],['mar','Que tus metas tengan espacio.','Que encuentres ánimo para ir por ellas.'],[20,'Que podamos celebrar tus pasos','y disfrutar también del camino.'],[5,'Que haya más conversaciones.','Más tiempo para conocernos y escucharnos.'],['atardecer.mp4','Más oportunidades para hacer recuerdos.','Sin tener que decidir hoy cómo serán todos.'],[13,'Que sepamos darnos compañía','y respetar lo que cada uno sueña.'],[23,'Mi precioso, me ilusiona pensar','en todo lo bonito que todavía puede venir.'],[8,'Y mientras llegan nuevos capítulos,','hoy te dejo este: te quiero, mi vida.']]) ]}
 ];
 c.extras=[{titulo:'Una sonrisa contigo',img:foto(3),texto:'Mi amor, aquí empieza otro motivo para sonreír.'},{titulo:'La ternura de estar cerca',img:foto(16),texto:'Una dedicatoria para mirar sin prisa.'},{titulo:'Así de cursi contigo',img:foto(18),texto:'Mi precioso, hasta lo cotidiano merece su propia película.'},{titulo:'Lo que viene',img:foto(12),texto:'Deseos de más tiempo, cariño y recuerdos juntos.'}];
 const carta=['Mi vida, mi amor, mi precioso:',
 'Mira nada más todo lo que me haces escribir, jeje. Quise hacerte un regalo que pudieras abrir con calma, con nuestras fotos y estas canciones que hoy te dedico. Un lugar para decirte bonito lo que siento y recordarte cuánto te quiero.',
 'Cuando te digo mi vida o mi precioso, no son palabras puestas porque sí. Son mi forma de acercarme a ti, de llenarte de cariño y de hacerte saber que ocupas un lugar muy especial en mí. A veces me sale lo cursi y la verdad es que contigo me gusta que me salga.',
 'Me encanta volver a estas fotografías. Hay sonrisas, cercanía y momentos cotidianos que quiero mirar con ternura. También hay algo mío en cada imagen elegida: las ganas de compartir contigo un poquito de lo que me pasa cuando pienso en nosotros.',
 'Gracias por tu compañía. Por inspirarme a dedicarte tiempo y palabras. Por ser la persona a quien quiero regalarle estas películas y estas canciones. Quiero aprender a agradecerte también en los días normales, cuando las cosas pequeñas pueden pasar desapercibidas.',
 'Deseo que conmigo te sientas escuchado, querido y valorado. Que podamos hablar con confianza y hacernos bien con los detalles. Quiero cuidar el cariño que te doy, poner atención a lo que sientes y tener presentes las cosas que son importantes para ti.',
 'Me ilusiona imaginar más momentos juntos. Más sonrisas que guardar, más ratitos sin prisa y más oportunidades para conocernos. Deseo que tengas espacio para tus metas, ánimo para perseguirlas y alegría para disfrutar tus logros. Me gustaría acompañarte con amor en ese camino.',
 'No sé cómo se verá cada capítulo que sigue. Sí sé cómo me gustaría escribirlo: con paciencia, ternura y ganas de cuidar lo bonito. Que sigamos encontrando tiempo para nosotros y motivos para agradecer estar cerca.',
 'Este regalo termina, pero puedes volver a él cuando quieras. Aquí quedan nuestras fotos, estas melodías y todas las ganas de hacerte sonreír. Mi amor, qué bonito poder dedicarte algo así. Te quiero muchísimo, precioso.\n\nCon todo mi amor.'].join('\n\n');
 c.final={titulo:'Una carta para mi precioso',imagen:foto(9),sinopsis:'Cinco preguntas para ti, una carta con todo mi amor y nuestros videos.',preguntas:['¿Qué sentiste al ver este regalo, mi amor?','¿Cuál de nuestras fotos o videos te hizo sonreír más?','¿Qué detalle te hace sentir más querido?','¿Qué sueño te ilusiona y cómo te gustaría que te acompañara?','¿Qué te gustaría que viviéramos en los siguientes capítulos?'],carta:()=>carta};
 c.creditos=[['Para','Mi vida, mi amor, mi precioso'],['Hecho con','Fotos, canciones y mucho cariño'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['El deseo','Seguir haciendo espacio para nosotros'],['Con amor','Este regalo es para ti']];
 c.postCreditos={imagen:foto(14),etiqueta:'LO BONITO SIGUE CONTIGO',texto:'Mi vida, todavía nos quedan muchas sonrisas.',anuncio:'Continuará… con mucho amor',subtitulo:'Y sí, seguramente con más palabras cursis.',sorpresa:'Vuelve cuando quieras, precioso. Aquí siempre habrá una dedicatoria para ti.'};
})();
// Keep the second personal video complete, with its original audio, after the letter.
document.addEventListener('DOMContentLoaded',()=>{
 if(document.body.dataset.page!=='final')return;
 const observer=new MutationObserver(()=>{
  const box=document.querySelector('#videoBox');
  if(!box||!box.querySelector('video')||box.dataset.secondVideo)return;
  box.dataset.secondVideo='1';
  const label=document.createElement('p');label.textContent='Otro ratito contigo, mi amor';
  const v=document.createElement('video');v.controls=true;v.playsInline=true;v.preload='metadata';v.src='assets/video/momento-02.mp4';v.poster='assets/fotos/video-02.webp';v.style.cssText='width:100%;max-height:70vh;object-fit:contain;background:#080808';
  box.append(label,v);observer.disconnect();
 });observer.observe(document.body,{childList:true,subtree:true});
});
