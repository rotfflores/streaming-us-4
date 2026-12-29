(() => {
 const c=window.TDN,tracks=window.ADRY_TRACKS;
 const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const cierre='«Un año nuevo, dos años de amor y toda una vida de sueños por cumplir juntos. Si volviera a empezar mi historia, volvería a elegirte a ti». ❤️';
 c.pareja={nombreA:'Tania',nombreB:'Tania Lizbeth',apodos:['Tania Lizbeth','Tania'],apodo:'mi amor',fechaInicio:'',fechaCodigo:'',anioInicio:'',anios:2,aniosManual:2,ciudad:'',primeraCita:'',cancion:'Te Quiero',artista:'',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:[],suenos:['Seguir creciendo juntos','Cumplir sueños y superar obstáculos','Crear muchos más recuerdos'],mensajeFinal:cierre};
 c.fotos={hero:'assets/fotos/hero.webp',perfilB:foto(49),perfilPareja:foto(42),t0:foto(1),t1:foto(5),t2:foto(9),t3:foto(13),t4:foto(17),t5:foto(21),t6:foto(25),t7:foto(29),final:foto(49),puzzle:foto(1),puzzle2:foto(13),postCreditos:foto(49)};
 c.media={intro:'',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/volveria-a-elegirte.mp4',audioRemitente:''};
 c.acceso={demo:false,password:'tania',pistaPassword:'El nombre que te compartieron, en minúsculas.',estreno:''};
 c.notificacion={whatsapp:'523112541412',email:'',endpoint:''};
 c.sitio={titulo:'Volvería a elegirte',url:'https://streaming-us-4.rotfstudio.com/adry-tania/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Dos años de amor',heroTag:'PARA TI, MI AMOR',heroTop:'Nuestra historia sigue',sinopsis:'Un año nuevo, dos años de amor y muchas páginas por escribir. Tania Lizbeth, gracias por tu amor, tu paciencia y cada detalle que hace mis días mejores. Quiero seguir eligiéndote.',generos:['Nuestra historia','Amor','Sueños por cumplir'],filaRecomendada:'Dos años contigo'};
 const scenes=rows=>rows.map(([n,...texto])=>n===50?{img:'assets/video/recuerdo.mp4',poster:'assets/video/recuerdo.webp',texto}:{img:foto(n),texto});
 const ep=(titulo,track,rows)=>({titulo,descripcion:rows[0][1],duracion:80,musica:tracks[track].src,cancion:tracks[track].titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
 const film=(num,titulo,track,rows)=>({num,tipo:'pelicula',titulo,anio:'',clasificacion:'TP',imagen:foto(num*4+1),musica:tracks[track].src,cancion:tracks[track].titulo,top10:num<5,sinopsis:rows[0][1]+' '+rows.at(-1)[2],creditos:[['Para','Tania Lizbeth'],['Con amor','Tania'],['Banda sonora',tracks[track].titulo]],episodios:[ep(titulo,track,rows)]});
 c.temporadas=[
 film(0,'Dos años contigo',0,[
 [1,'Dos años de una historia que guardo con todo mi corazón.','Nuestra historia de amor.'],
 [2,'Hemos compartido risas, abrazos y besos.','Instantes que siguen viviendo en mí.'],
 [3,'También hemos aprendido en el camino.','Me gusta que sigamos construyendo juntos.'],
 [4,'Hoy miro lo que hemos vivido con gratitud.','Y me ilusiona todo lo que todavía nos espera.']]),
 film(1,'La felicidad tiene tu compañía',1,[
 [5,'Cada fotografía representa un instante en el que fui feliz contigo.','Un pedacito de lo que somos.'],
 [6,'Los momentos especiales no dependen del lugar.','Dependen de la persona con quien los compartes.'],
 [7,'Y yo agradezco compartirlos contigo.','Tu compañía vuelve valioso lo cotidiano.'],
 [8,'Quiero muchas más fotografías a tu lado.','Más vida para recordar juntos.']]),
 film(2,'Gracias por tu amor',2,[
 [9,'Gracias por tu amor, por tu paciencia y por tu compañía.','Por estar en esta historia conmigo.'],
 [10,'Gracias por cada detalle que mejora mis días.','A veces lo pequeño se vuelve inmenso en el corazón.'],
 [11,'Quiero que sepas cuánto valoro lo que compartimos.','Que mi gratitud se sienta también en mi manera de cuidarte.'],
 [12,'Eres mi presente y una parte hermosa de mi felicidad.','Gracias por ser tú, mi amor.']]),
 film(3,'Me encanta que seamos nosotros',3,[
 [13,'No somos perfectos.','Pero me encanta que seamos nosotros.'],
 [14,'Que sigamos eligiéndonos.','Que todavía tengamos tantas historias por vivir.'],
 [15,'Quiero seguir aprendiendo contigo.','Escucharte, acompañarte y cuidar nuestro amor.'],
 [16,'Lo bonito está en nuestras ganas de seguir.','En elegirnos también en cada nuevo capítulo.']]),
 film(4,'Un año nuevo a tu lado',4,[
 [17,'Un año más comienza y me siento agradecido por tenerte a mi lado.','La llegada de un nuevo año también abraza nuestra historia.'],
 [18,'Hoy celebramos dos años de amor.','Y la ilusión de seguir caminando juntos.'],
 [19,'Deseo que este nuevo año nos encuentre creciendo.','Aprendiendo a querernos cada vez mejor.'],
 [20,'Felices dos años de noviazgo y feliz Año Nuevo, mi amor.','Que nunca nos falten las ganas de compartir la vida.']]),
 film(5,'Sueños por cumplir',5,[
 [21,'Mi deseo es que sigamos creciendo juntos.','Que nuestros sueños encuentren compañía.'],
 [22,'Que podamos superar los obstáculos con paciencia.','Y celebrar cada paso que demos juntos.'],
 [23,'Deseo que coleccionemos sonrisas y nuevos recuerdos.','Sin dejar de cuidar lo que hoy tenemos.'],
 [24,'Quiero que un día miremos atrás y podamos decir:','«Qué bonito ha sido caminar juntos».']]),
 film(6,'Muchos abrazos más',3,[
 [25,'Quiero más fotografías, más abrazos y más besos.','Más momentos que se conviertan en nuestros.'],
 [26,'Más aventuras para compartir.','Y tiempo para disfrutar la compañía.'],
 [27,'Quiero muchísimos aniversarios a tu lado.','Nuevas razones para agradecer nuestra historia.'],
 [28,'No sé qué nos tenga preparado el futuro.','Sí sé que quiero seguir compartiéndolo contigo.']]),
 film(7,'Volvería a elegirte',1,[
 [29,'Si pudiera comenzar de nuevo mi historia,','volvería a elegirte a ti.'],
 [30,'Te amo hoy y te amaré mañana.','Espero tener la fortuna de amarte durante muchísimos años más.'],
 [31,'Gracias por ser esa persona con la que quiero seguir escribiendo.','Una historia sin final.'],
 [32,'Un año nuevo, dos años de amor.','Y toda una vida de sueños por cumplir juntos. ❤️']]),
 {num:8,tipo:'serie',titulo:'Lo que guardo en el corazón',anio:'',clasificacion:'TP',imagen:foto(33),sinopsis:'Tres capítulos para volver a las risas, agradecer la compañía y cuidar lo que hemos aprendido.',creditos:[['Para','Tania Lizbeth'],['Con amor','Tania']],episodios:[
 ep('Risas que se quedan',0,[[33,'Dos años de risas y momentos inolvidables.','Me gusta volver a ellos contigo.'],[34,'Cada fotografía tiene un lugar en mi corazón.','Lo que siento al mirarlas nace de tu compañía.'],[35,'Deseo que sigamos coleccionando sonrisas.','Que el próximo recuerdo también nos encuentre juntos.']]),
 ep('Tu paciencia, mi gratitud',2,[[36,'Gracias por la paciencia con la que compartes este camino.','Por tu amor y por tu compañía.'],[37,'Quiero aprender a cuidarte también en los detalles.','Escucharte y agradecer lo que significas para mí.'],[38,'Que no se nos olvide decir lo que sentimos.','Hoy quiero empezar por decirte gracias.']]),
 ep('Seguir eligiéndonos',4,[[39,'En estos dos años también ha habido aprendizajes.','Y me emociona que sigamos eligiéndonos.'],[40,'Deseo que sepamos acompañarnos cuando algo cueste.','Y que siempre encontremos espacio para escucharnos.'],[41,'Tenemos muchas historias por vivir.','Quiero seguir escribiéndolas contigo.']])]},
 {num:9,tipo:'serie',titulo:'Todo lo que viene',anio:'',clasificacion:'TP',imagen:foto(42),sinopsis:'Un nuevo año para crecer, soñar y seguir compartiendo el futuro.',creditos:[['Para','Tania Lizbeth'],['Nuestro deseo','Seguir caminando juntos']],episodios:[
 ep('Crecer contigo',5,[[42,'Este nuevo año deseo que sigamos creciendo juntos.','Con amor, paciencia y ganas de aprender.'],[43,'Quiero celebrar los pasos que nos acerquen a nuestros sueños.','Y acompañarte cuando el camino cueste.'],[44,'No necesito conocer hoy todas las respuestas.','Me ilusiona buscarlas contigo.']]),
 ep('Nuestra próxima fotografía',3,[[45,'Quiero más fotografías a tu lado.','Más recuerdos que algún día volvamos a mirar.'],[46,'Que sigamos haciendo espacio para compartir la vida.','Para los besos, los abrazos y las aventuras por venir.'],[47,'Y al mirar atrás podamos sonreír y decir:','«Qué bonito ha sido caminar juntos».']]),
 ep('Una historia sin final',1,[[48,'Gracias por ser mi presente y mi felicidad.','Por formar parte de esta historia de amor.'],[49,'Te amo hoy, te amaré mañana.','Y espero amarte durante muchísimos años más.'],[50,'Si volviera a empezar mi historia,','volvería a elegirte a ti. ❤️']]) ]}
 ];
 c.extras=[{titulo:'Dos años de amor',img:foto(1),texto:'Lo vivido tiene un lugar en mi corazón.'},{titulo:'Gracias por estar',img:foto(13),texto:'Tu amor y tu compañía hacen mis días mejores.'},{titulo:'Un año nuevo',img:foto(33),texto:'Deseo que sigamos creciendo juntos.'},{titulo:'Toda una vida de sueños',img:foto(49),texto:'Quiero seguir compartiendo el futuro contigo.'}];
 const carta=['❤️ Para el amor de mujer de mi vida…',
 'Un año más comienza, y no puedo evitar sentirme agradecido por tenerte a mi lado. Hoy no solo celebramos la llegada de un nuevo año, también celebramos dos años de una historia que se ha convertido en una de las partes más bonitas de mi vida: nuestra historia de amor.',
 'Dos años de risas, abrazos, besos, aventuras, momentos inolvidables y también de aprendizajes. Dos años en los que hemos ido construyendo recuerdos que guardo con todo mi corazón. Cada fotografía de este video representa un instante en el que fui feliz contigo, porque si algo he aprendido en este tiempo es que los momentos más especiales no dependen del lugar, sino de la persona con quien los compartes.',
 'Gracias por tu amor, por tu paciencia, por tu compañía y por cada detalle que hace que mis días sean mejores. No somos perfectos, pero me encanta que seamos nosotros, que sigamos eligiéndonos y que tengamos tantas historias por vivir.',
 'Mi deseo para este nuevo año es que sigamos creciendo juntos, cumpliendo sueños, superando obstáculos, coleccionando sonrisas y creando recuerdos que algún día podamos mirar y decir: «Qué bonito ha sido caminar juntos».',
 'No sé qué nos tenga preparado el futuro, pero sí sé algo: quiero seguir compartiéndolo contigo. Quiero más fotografías, más abrazos, más besos, más aventuras y muchísimos aniversarios a tu lado.',
 'Felices dos años de noviazgo y feliz Año Nuevo, mi amor. 🥹❤️',
 'Gracias por ser mi presente, mi felicidad y esa persona con la que quiero seguir escribiendo una historia sin final.',
 'Te amo hoy, te amaré mañana y espero tener la fortuna de amarte durante muchísimos años más. ❤️',cierre,'Con amor, Tania.'].join('\n\n');
 c.final={titulo:'Nuestro siguiente capítulo',imagen:foto(49),sinopsis:'Una carta de amor, cinco preguntas para escucharte y un montaje para seguir eligiéndonos.',preguntas:['¿Qué sentiste al volver a mirar nuestra historia?','¿Qué recuerdo de estos dos años guardas con más cariño?','¿Qué te gustaría que cuidáramos en este nuevo año?','¿Qué sueño te ilusiona cumplir juntos?','¿Qué le dirías a nuestro próximo capítulo?'],carta:()=>carta};
 c.recuerdos={src:'assets/video/recuerdo.mp4',poster:'assets/video/recuerdo.webp'};
 c.creditos=[['Para','Tania Lizbeth'],['Con amor','Tania'],['Nuestra historia','Dos años de amor'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Lo que viene','Un año nuevo y muchos sueños por cumplir']];
 c.postCreditos={imagen:foto(49),etiqueta:'CONTINUARÁ',texto:'Gracias por ser mi presente y mi felicidad.',anuncio:'Volvería a elegirte',subtitulo:'Un año nuevo, dos años de amor.',sorpresa:cierre};
})();
