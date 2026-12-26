/* Cynthia · cumpleaños · paquete 79 · pedido independiente */
(() => {
 const c=window.TDN, tracks=window.CYNTHIA_TRACKS;
 const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const paisaje=n=>`assets/ambiente/${n}.webp`;
 const ambiente=n=>({img:`assets/ambiente/${n}.mp4`,poster:paisaje(n)});
 const video={img:'assets/video/recuerdo.mp4',poster:'assets/fotos/video.webp'};
 c.pareja={nombreA:'Con mucho cariño',nombreB:'Cynthia',nombreCompletoB:'Cynthia',apodo:'Cynthia',apodos:['Cynthia'],fechaInicio:'',fechaCodigo:'',anioInicio:'',aniversario:'',anios:0,aniosManual:0,ciudad:'',primeraCita:'',cancion:tracks[1].titulo,artista:'Julión Álvarez y su Norteño Banda',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:[],suenos:[],mensajeFinal:'Que tu nuevo año tenga alegría, salud, cariño y espacio para lo que sueñas.'};
 c.fotos={hero:'assets/fotos/hero.webp',perfilB:foto(7),perfilPareja:foto(4),t0:foto(7),t1:foto(2),t2:foto(10),t3:foto(14),t4:foto(20),t5:foto(6),t6:foto(11),t7:foto(17),final:foto(7),puzzle:foto(4),postCreditos:foto(7)};
 c.media={intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/feliz-cumple-cynthia.mp4',audioRemitente:''};
 c.acceso={demo:false,password:'3910df2fbded45107cc2e45237d1b0270374d7ccc0d48de2c986885aa162e38b',pistaPassword:'El nombre de la cumpleañera, en minúsculas.',estreno:''};
 c.notificacion={whatsapp:'528715019811',email:'',endpoint:''};
 c.sitio={titulo:'Cynthia, celebra la vida',url:'https://streaming-us-4.rotfstudio.com/cynthia/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Una celebración para ti',heroTag:'FELIZ CUMPLEAÑOS, CYNTHIA',heroTop:'Hoy la protagonista eres tú',sinopsis:'Un cumpleaños merece su propio estreno. Cynthia, este regalo reúne fotografías, música y palabras de cariño para celebrar tu vida y desearte un nuevo año lleno de motivos para sonreír.',generos:['Cumpleaños','Recuerdos','Nuevos sueños'],filaRecomendada:'Una celebración hecha para ti'};
 const scenes=rows=>rows.map(([m,...texto])=>typeof m==='number'?{img:foto(m),texto}:typeof m==='string'?{img:paisaje(m),texto}:{...m,texto});
 const ep=(titulo,descripcion,tr,rows,duracion=90)=>({titulo,descripcion,duracion,musica:tracks[tr].src,cancion:tracks[tr].titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
 const film=(num,titulo,n,tr,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:tracks[tr].src,cancion:tracks[tr].titulo,top10:num===0,sinopsis,creditos:[['Para','Cynthia'],['Celebramos','Tu cumpleaños'],['Un deseo','Que la vida te abrace bonito']],episodios:[ep(titulo,sinopsis,tr,rows)]});
 c.temporadas=[
 film(0,'Hoy el estreno eres tú',7,1,'Un cumpleaños, un álbum y una dedicatoria: hoy celebramos lo bonito de tenerte aquí.',[
 [7,'¡Feliz cumpleaños, Cynthia!','Hoy esta pantalla tiene una protagonista: tú.'],
 [6,'Que este regalo sea una pausa bonita.','Un momento para mirar tus fotos, escuchar música y disfrutar.'],
 ['cumpleanos','Un deseo antes de empezar:','que te sientas querida y celebrada, a tu manera.'],
 [1,'Hay imágenes que invitan a sonreír otra vez.','Hoy les damos un espacio en tu propio estreno.'],
 [4,'Tu vida merece tiempo, atención y cariño.','Ojalá este cumpleaños te deje un recuerdo muy bonito.'],
 [ambiente('atardecer'),'Por lo vivido y por todo lo que todavía puede llegar.','Cynthia, que tengas un cumpleaños lleno de alegría.']]),
 film(1,'Que nunca te falten motivos',2,0,'Una celebración con fuerza y alegría, y buenos deseos para el camino que eliges.',[
 [2,'Hoy toca subirle a la música y celebrar.','Cynthia, este momento es para ti.'],
 [3,'Que nunca te falten motivos para reír.','Ni personas con quienes compartir una buena noticia.'],
 ['horizonte','Deseo que puedas confiar en tu propia voz.','Que tus decisiones también tengan espacio para lo que tú quieres.'],
 [5,'Que celebres cada paso que te haga bien.','Incluso esos avances pequeños que solo tú sabes cuánto cuestan.'],
 [8,'Que la alegría encuentre un lugar en tus días.','En una charla, una canción o un rato sin prisa.'],
 [ambiente('olas'),'Y cuando llegue una nueva oportunidad,','que tengas ilusión para descubrirla a tu ritmo.']]),
 film(2,'Lo bonito de compartir',10,4,'Fotografías y gratitud para recordar cuánto puede significar la compañía.',[
 [9,'A veces basta una fotografía','para detenernos un instante y mirar con cariño.'],
 [10,'Gracias por los momentos que quedan en este álbum.','Por todo lo que estas imágenes pueden significar para ti.'],
 ['rosas','Que hoy recibas palabras bonitas.','De esas que se sienten sinceras y se guardan cerca.'],
 [11,'Que tengas cerca a quienes te escuchen con atención.','Y te hagan sentir cómoda siendo tú.'],
 [12,'Ojalá sigan llegando momentos para compartir.','Conversaciones, encuentros y motivos para hacer otra foto.'],
 [ambiente('atardecer'),'Que el cariño se note en los detalles.','En el tiempo que se comparte y en la forma de acompañarse.']]),
 film(3,'Un año para soñar',14,3,'Una dedicatoria para el futuro: bienestar, nuevos propósitos y tiempo para disfrutar.',[
 [13,'Otro cumpleaños abre una página nueva.','No hace falta tener todo resuelto para empezar a escribirla.'],
 [14,'Deseo que este año te regale bienestar.','Salud, tranquilidad y muchas razones para sonreír.'],
 ['cielo','Que haya espacio para tus propios sueños.','Los que ya conoces y los que descubrirás después.'],
 [15,'Que puedas elegir una meta que te emocione.','Y acercarte a ella con paciencia, un paso a la vez.'],
 [16,'Que también sepas darte descanso.','Disfrutar lo que tienes hoy mientras imaginas lo que viene.'],
 [ambiente('olas'),'Por un año que se sienta tuyo, Cynthia.','Con nuevos motivos para estar orgullosa de tu camino.']]),
 {num:4,tipo:'serie',titulo:'Tu próximo capítulo',anio:2026,clasificacion:'TP',imagen:foto(20),musica:tracks[1].src,cancion:tracks[1].titulo,sinopsis:'Tres capítulos para celebrar el presente, guardar lo bonito y recibir un nuevo año con ilusión.',creditos:[['Para','Cynthia'],['Con cariño','En tu cumpleaños']],episodios:[
 ep('Una pausa para ti','Un recordatorio de que también mereces tiempo para disfrutar.',1,[
 [17,'Cynthia, hoy puedes hacer una pausa.','Escuchar una canción completa y disfrutar este momento.'],
 [18,'Que tu cumpleaños tenga algo que te haga ilusión.','Algo sencillo, algo tuyo, algo que te deje sonriendo.'],
 ['cumpleanos','No hay una sola manera de celebrar.','Ojalá encuentres la que hoy te haga sentir mejor.'],
 [ambiente('atardecer'),'Que este día te recuerde algo bonito:','mereces tiempo, cuidado y cariño.']],72),
 ep('Lo que vale la pena guardar','Un espacio para las imágenes y los sentimientos que quieres conservar.',0,[
 [19,'Las fotografías guardan instantes.','Tú eliges qué significado tienen en tu historia.'],
 [20,'Que este álbum te invite a recordar con cariño.','Y a hacer espacio para nuevas imágenes.'],
 ['rosas','Gracias por las sonrisas que acompañan estas fotos.','Hoy son parte de una celebración preparada para ti.'],
 [video,'También hay recuerdos que se mueven.','Un instante de tu video, para volver a mirarlo con calma.']],72),
 ep('Un deseo para mañana','Buenos deseos para el año que comienza y las metas que tú decidas.',1,[
 ['horizonte','Para tu nuevo año, un deseo:','que encuentres caminos que te entusiasmen.'],
 ['cielo','Que tengas paciencia con tus procesos.','Y libertad para cambiar de idea cuando lo necesites.'],
 [ambiente('olas'),'Que tus metas también dejen espacio para vivir.','Para reír, descansar y compartir tiempo de calidad.'],
 ['cumpleanos','Cynthia, hoy celebramos tu vida.','¡Feliz cumpleaños y que vengan muchos momentos bonitos!']],72)
 ]}
 ];
 c.extras=[{titulo:'Tu propio estreno',img:foto(7),texto:'Hoy celebramos tu cumpleaños, Cynthia.'},{titulo:'Imágenes que se quedan',img:foto(4),texto:'Un álbum para recorrer a tu ritmo.'},{titulo:'El año que viene',img:paisaje('horizonte'),texto:'Un deseo de alegría y nuevos motivos para sonreír.'}];
 const carta=`Cynthia:

¡Feliz cumpleaños! Hoy este regalo tiene tu nombre. Hay fotografías para mirar con calma, canciones para acompañar el momento y una dedicatoria que quiere dejarte algo sencillo: cariño y buenos deseos para el año que comienza.

Un cumpleaños es una oportunidad para detenerse y celebrar la vida. Para reconocer lo que significa estar aquí, mirar las imágenes que has querido compartir y hacer espacio para lo que sientes hoy. Ojalá puedas disfrutar este día a tu manera, sin que tenga que ser perfecto para ser bonito.

Gracias por las sonrisas que acompañan este álbum y por los momentos que estas fotografías guardan. Cada imagen tiene un significado que tú conoces mejor que nadie. Este regalo les da un lugar para que puedas volver a ellas cuando te apetezca y encontrar, quizá, una razón más para sonreír.

Para tu nuevo año deseo salud, tranquilidad y cariño. Que tengas cerca a personas que te escuchen, respeten tus decisiones y disfruten de tu compañía. Que las palabras bonitas también lleguen acompañadas de tiempo, atención y pequeños detalles.

Deseo que encuentres algo que te ilusione: una meta, un aprendizaje, un lugar que quieras conocer o un plan que nazca de ti. Que puedas acercarte a eso con paciencia y celebrar tus avances, incluso los más discretos. No todos los pasos se ven desde fuera, pero también merecen reconocimiento.

Que haya espacio para descansar y disfrutar lo que ya tienes. Para escuchar una canción, conversar sin prisa o hacer algo que te guste. Ojalá no tengas que esperar a una ocasión especial para darte esos momentos de cuidado.

Hoy la música y las imágenes se reúnen para celebrarte. Que al terminar este recorrido te quede una sensación bonita y las ganas de escribir nuevos capítulos a tu ritmo. Todavía puede haber mucho por descubrir, y ojalá lo que venga te encuentre con ilusión y buena compañía.

Feliz cumpleaños, Cynthia. Que este nuevo año de tu vida tenga muchos motivos para agradecer, sueños que te entusiasmen y momentos que quieras volver a guardar.

Con mucho cariño.`;
 c.final={titulo:'Un deseo para Cynthia',imagen:foto(7),sinopsis:'Una carta de cumpleaños, cinco preguntas para ti y un cierre con tus fotografías.',preguntas:['¿Qué imagen de este regalo te hizo sonreír más?','¿Qué te gustaría hacer o aprender en este nuevo año?','¿Qué te gustaría agradecer hoy?','¿Qué deseo quieres guardar para tu próximo cumpleaños?','¿Qué sentiste al ver esta sorpresa?'],carta:()=>carta};
 c.creditos=[['Para','Cynthia'],['Celebramos','Tu cumpleaños'],['Una dedicatoria','Con mucho cariño'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Imágenes de ambiente','Pexels'],['Un deseo','Que vengan muchos momentos bonitos.']];
 c.postCreditos={imagen:foto(7),etiqueta:'UN ÚLTIMO DESEO',texto:'Cynthia, que tengas un cumpleaños tan bonito como los deseos que hoy recibes.',anuncio:'¡Feliz cumpleaños!',subtitulo:'Tu próximo capítulo empieza contigo.',sorpresa:'Pide un deseo, guarda una sonrisa y vuelve a este regalo cuando quieras.'};
})();
