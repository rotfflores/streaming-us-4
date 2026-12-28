(() => {
const c=window.TDN,tracks=window.MARTINEZ_TRACKS,foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
c.pareja={nombreA:'Con cariño',nombreB:'Familia Martínez Moreno',apodos:['Familia','Marco y Katy'],apodo:'Familia',fechaInicio:'',fechaCodigo:'',anioInicio:0,aniosManual:0,ciudad:'México',primeraCita:'',cancion:tracks[0].titulo,artista:'Banda Los Sebastianes',viajes:[],dificiles:[],anecdota:'Marco regresó a México con toda su familia después de alrededor de 21 años fuera. Allá conoció a Rosario, de cariño Katy.',culpableAnecdota:2,gustosB:[],suenos:['Cuidar la unión familiar','Acompañar los sueños de cada integrante','Crear nuevos recuerdos en México'],mensajeFinal:'Familia Martínez Moreno: que esta nueva etapa en México esté llena de unión, cariño y motivos para seguir adelante.'};
c.fotos={hero:'assets/fotos/hero.webp',perfilB:foto(1),perfilPareja:foto(2),t0:foto(1),t1:foto(7),t2:foto(13),t3:foto(19),t4:foto(22),t5:foto(26),t6:foto(32),t7:foto(37),final:foto(1),puzzle:foto(2),puzzle2:foto(1),postCreditos:foto(40)};
c.media={intro:'',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/siempre-familia.mp4',audioRemitente:''};
c.acceso={demo:false,password:'marmor',pistaPassword:'La clave especial que recibieron con este regalo.',estreno:''};
c.notificacion={whatsapp:'525540512848',email:'',endpoint:''};
c.sitio={titulo:'De vuelta, en familia',url:'https://streaming-us-4.rotfstudio.com/familia-martinez-moreno/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Una historia para toda la familia',heroTag:'FAMILIA MARTÍNEZ MORENO',heroTop:'Marco · Katy · Un nuevo capítulo en México',sinopsis:'Después de alrededor de 21 años fuera, Marco regresó a México con toda su familia. Allá conoció a Rosario, nuestra Katy. Hoy celebramos la historia que traen consigo, el cariño que los une y todo lo que todavía pueden construir juntos.',generos:['Familia','Raíces','Nuevos comienzos'],filaRecomendada:'Nuestra historia merece una temporada'};
const backgrounds=['camino.webp','cielo.webp','atardecer.mp4','horizonte.webp','olas.mp4'];let sceneIndex=0,photoIndex=0,ambientIndex=0;
const scenes=rows=>rows.map(texto=>{const i=sceneIndex++;if(i%4===3||i===1||i===49){const name=backgrounds[ambientIndex++%backgrounds.length];return {img:'assets/ambiente/'+name,...(name.endsWith('.mp4')?{poster:'assets/ambiente/'+name.replace('.mp4','.webp')}:{}),texto};}return {img:foto(++photoIndex),texto};});
const ep=(titulo,descripcion,t,rows)=>({titulo,descripcion,duracion:80,musica:tracks[t].src,cancion:tracks[t].titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
const film=(num,titulo,n,t,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:tracks[t].src,cancion:tracks[t].titulo,top10:num<5,sinopsis,creditos:[['Protagonistas','Familia Martínez Moreno'],['Nuestra historia','Marco y Rosario, de cariño Katy'],['Nuevo capítulo','México'],['Banda sonora',tracks[t].titulo]],episodios:[ep(titulo,sinopsis,t,rows)]});
c.temporadas=[
film(0,'De vuelta, en familia',1,0,'El regreso a México después de alrededor de 21 años fuera: una historia que continúa.',[
 ['Hay regresos que reúnen muchas historias.','El de Marco a México llegó después de alrededor de 21 años fuera.'],
 ['Y esta vez volvió con toda su familia.','Con las personas que forman parte de su presente y de lo que viene.'],
 ['Familia Martínez Moreno: este espacio es para ustedes.','Para mirar con cariño su camino y celebrar que hoy siguen juntos.'],
 ['La historia sigue adelante.','México abre el escenario de un nuevo capítulo familiar.']]),
film(1,'Allá comenzó un nosotros',7,1,'Marco y Katy: el encuentro que forma parte de las raíces de esta familia.',[
 ['Entre los años que Marco vivió fuera de México,','hay un encuentro que tiene un lugar especial: allá conoció a Rosario.'],
 ['Rosario, de cariño Katy.','Un nombre que hoy forma parte de esta historia familiar.'],
 ['Marco y Katy: qué bonito poder mirar lo que hoy comparten.','Que nunca falten las palabras para agradecerse y los gestos para cuidarse.'],
 ['El deseo para ustedes es sencillo y grande a la vez:','seguir encontrando motivos para caminar del mismo lado.']]),
film(2,'Lo que nos hace familia',13,2,'Una dedicatoria a la unión, la presencia y el valor de tenerse.',[
 ['Una familia reúne distintas maneras de mirar la vida.','Cada voz merece un lugar y cada sueño merece ser escuchado.'],
 ['Qué valioso es poder contar con los nuestros.','Sentir que hay espacio para hablar, pedir un abrazo y compartir una alegría.'],
 ['Que la familia Martínez Moreno siga cuidando su unión.','Con respeto en las palabras y cariño en los detalles de cada día.'],
 ['El mejor recuerdo también puede empezar hoy:','hacer tiempo para estar presentes los unos para los otros.']]),
film(3,'Gracias por estar',19,3,'Gratitud por las personas y los recuerdos que dan sentido a esta historia.',[
 ['Hay personas cuya presencia vuelve más valiosa la vida.','Esta película invita a mirar a los suyos y decirles gracias.'],
 ['Gracias por el lugar que cada uno ocupa en esta familia.','Por todo el cariño que todavía pueden darse y recibir.'],
 ['Que los recuerdos encuentren un lugar bonito en el corazón.','Y que lo importante pueda decirse mientras están juntos.'],
 ['Familia Martínez Moreno, merecen celebrar su historia.','Con ternura por lo vivido y gratitud por tenerse hoy.']]),
film(4,'Raíces que viajan con nosotros',22,4,'Una pausa para reconocer el valor de la historia y mirar adelante.',[
 ['Alrededor de 21 años fuera forman parte del camino de Marco.','El regreso no borra esa etapa: la integra a lo que viene.'],
 ['Allá conoció a Katy. Hoy han regresado a México en familia.','Dos partes de una historia que ahora se pueden mirar juntas.'],
 ['Que sus recuerdos les ayuden a reconocer lo valioso de su camino.','Y que cada integrante encuentre libertad para contar lo que siente.'],
 ['Las raíces también se cuidan con presencia.','Escuchando a los nuestros y dando lugar a nuevas experiencias.']]),
film(5,'Valentía para un nuevo comienzo',26,1,'Buenos deseos para adaptarse, acompañarse y avanzar a su propio ritmo.',[
 ['Una nueva etapa puede traer muchas emociones.','Que en esta familia haya confianza para nombrarlas.'],
 ['El deseo es que nadie tenga que resolverlo todo a solas.','Que sepan pedir apoyo y ofrecer compañía con paciencia.'],
 ['Cada paso puede ser una oportunidad de acercarse.','Conversar, organizarse y encontrar juntos lo que les hace bien.'],
 ['Que el valor de seguir adelante tenga también ternura.','Para tratarse con cariño mientras construyen su vida en México.']]),
film(6,'Los sueños que vienen',32,2,'Metas abiertas para una familia que tiene más historia por escribir.',[
 ['¿Qué les gustaría vivir en esta nueva etapa?','Vale la pena hacerse esa pregunta y escuchar las respuestas de todos.'],
 ['Que haya espacio para los sueños de cada integrante.','Para las metas compartidas y para aquello que hace brillar a cada persona.'],
 ['Ojalá puedan convertir sus ilusiones en pasos posibles.','Celebrar los avances y darse ánimo cuando algo tome más tiempo.'],
 ['La familia Martínez Moreno tiene páginas por escribir.','Que las llenen de decisiones que los acerquen a la vida que desean.']]),
film(7,'Siempre familia',37,5,'Un cierre que celebra el cariño y abre la puerta a nuevos recuerdos.',[
 ['Marco, Katy y toda la familia Martínez Moreno:','este regalo guarda un pequeño retrato del cariño que merece su historia.'],
 ['Que puedan mirar sus fotografías y sonreír.','Que cada imagen les recuerde el valor de estar presentes.'],
 ['El regreso a México abre una nueva etapa.','Ojalá esté llena de conversaciones bonitas y tiempo para compartir.'],
 ['Que nunca les falten razones para seguir adelante.','Con amor por sus raíces y confianza en lo que pueden construir juntos.']]),
{num:8,tipo:'serie',titulo:'El camino de regreso',anio:2026,clasificacion:'TP',imagen:foto(4),sinopsis:'Tres capítulos: los años fuera, el encuentro de Marco y Katy y el regreso en familia.',creditos:[['Para','Familia Martínez Moreno']],episodios:[
 ep('Veintiún años de camino','Alrededor de 21 años fuera de México forman parte de la historia de Marco.',0,[
 ['A veces una cifra guarda una etapa entera.','Para Marco, alrededor de 21 años fuera de México forman parte de su historia.'],
 ['Este capítulo invita a escuchar lo que esa etapa significa para él.','Sus recuerdos merecen contarse con sus propias palabras.'],
 ['Que esta familia encuentre momentos para conversar sobre su camino.','Sin prisa, con curiosidad y con cariño por lo que cada uno recuerda.'],
 ['Mirar atrás también puede ayudar a reconocer lo que quieren cuidar.','La compañía, el respeto y las ganas de seguir unidos.']]),
 ep('Rosario, nuestra Katy','El encuentro que hoy forma parte del relato familiar.',3,[
 ['Allá, durante su vida fuera de México, Marco conoció a Rosario.','De cariño le dicen Katy.'],
 ['Su historia tiene un lugar propio dentro de esta familia.','Qué bonito sería seguir dándose tiempo para escucharla.'],
 ['Para Marco y Katy, un deseo de cariño y compañía.','Que cada día encuentren maneras de hacerse sentir valorados.'],
 ['Y para toda la familia, un deseo de unión.','Que los vínculos se cuiden con palabras sinceras y presencia.']]),
 ep('México, un capítulo nuevo','Marco ha regresado con toda su familia; la historia continúa aquí.',2,[
 ['El regreso ya forma parte de su historia.','Marco volvió a México junto con toda su familia.'],
 ['Cada integrante puede vivir esta etapa a su manera.','Que haya espacio para escucharse y acompañarse con paciencia.'],
 ['Ojalá encuentren nuevas razones para disfrutar el tiempo juntos.','Una conversación, una comida o un plan sencillo por compartir.'],
 ['México es el escenario de este nuevo capítulo.','Ustedes siguen siendo quienes le dan sentido a la historia.']])]},
{num:9,tipo:'serie',titulo:'Lo que queremos construir',anio:2026,clasificacion:'TP',imagen:foto(36),sinopsis:'Tres capítulos sobre gratitud, cuidado y sueños para esta nueva etapa.',creditos:[['Protagonistas','Familia Martínez Moreno']],episodios:[
 ep('Cuidarnos en lo cotidiano','Pequeños gestos para seguir sintiéndose un equipo.',5,[
 ['Que el cariño tenga una forma de sentirse cada día.','En preguntar cómo están y escuchar de verdad la respuesta.'],
 ['Que en casa haya palabras que acerquen.','Y confianza para expresar lo que cada persona necesita.'],
 ['Que los desacuerdos encuentren respeto.','Y que nadie pierda su lugar por pensar o sentir distinto.'],
 ['El deseo es que sigan cuidando su unión.','Con tiempo, atención y ganas de hacerse bien.']]),
 ep('Agradecer y recordar','Una invitación a compartir los recuerdos que ustedes elijan.',4,[
 ['Estas fotografías abren una conversación.','¿Qué recuerdan al mirarlas? ¿Qué les gustaría guardar de esos momentos?'],
 ['Cada uno puede descubrir algo diferente en la misma imagen.','Escuchar esas miradas también puede acercarlos.'],
 ['Que puedan agradecer lo que les hace bien de su familia.','Decirlo con claridad y demostrarlo con cariño.'],
 ['Su álbum puede seguir creciendo.','Con nuevos momentos que algún día también querrán volver a mirar.']]),
 ep('Nuestro próximo capítulo','Sueños compartidos y buenos deseos para seguir adelante.',0,[
 ['Que esta nueva etapa les permita conocerse un poco más.','Preguntarse qué sueñan y cómo pueden apoyarse.'],
 ['Que las metas de la familia incluyan a todos.','Y que haya alegría en cada pequeño avance.'],
 ['Que México sea el lugar de muchos recuerdos nuevos.','Y que encuentren tiempo para vivirlos con quienes quieren.'],
 ['Familia Martínez Moreno: la historia continúa.','Que el siguiente capítulo los encuentre unidos y con ganas de seguir adelante.']])]}];
c.extras=[{titulo:'Nuestro regreso',img:foto(1),texto:'Una nueva etapa en México.'},{titulo:'Marco y Katy',img:foto(7),texto:'Un encuentro que forma parte de nuestras raíces.'},{titulo:'Gracias, familia',img:foto(22),texto:'Por el valor de tenernos.'},{titulo:'Lo que viene',img:foto(40),texto:'Sueños y recuerdos que todavía podemos compartir.'}];
const carta=['Familia Martínez Moreno:',
'Este regalo es una invitación a detenerse un momento, mirar sus fotografías y reconocer el valor de su historia. Después de alrededor de 21 años fuera, Marco ha regresado a México con toda su familia. Ese regreso merece un espacio para recordar, agradecer y mirar con ilusión lo que viene.',
'Allá Marco conoció a Rosario, de cariño Katy. Ese encuentro forma parte de las raíces de esta familia. Hoy, al mirar el camino que los trae hasta aquí, el deseo es que puedan valorar lo que comparten y seguir encontrando maneras de cuidarlo.',
'Marco y Katy: que nunca les falte tiempo para escucharse. Que puedan agradecerse lo importante, acompañar lo que cada uno sueña y darse un lugar donde sus emociones sean recibidas con cariño. Ojalá esta nueva etapa les regale muchas razones para acercarse.',
'Para toda la familia, un deseo de unión y de respeto. Cada integrante trae su propia manera de sentir este regreso. Que haya confianza para hablar de ello, paciencia para adaptarse y disposición para ofrecer compañía cuando alguien la necesite.',
'Que la gratitud encuentre palabras y también acciones. Preguntarse cómo están, compartir tiempo sin prisa y celebrar las alegrías de los demás puede hacer más cálidos los días. Ojalá cada uno sepa lo valioso que es dentro de esta familia.',
'Sus fotografías guardan instantes que solo ustedes pueden contar por completo. Que al recorrerlas aparezcan conversaciones, sonrisas y recuerdos que quieran compartir. Y que haya espacio para seguir creando un álbum con todo lo que está por venir.',
'México abre ahora un nuevo capítulo. El deseo es que puedan construirlo escuchando los sueños de todos, buscando pasos posibles para sus metas y celebrando cada avance. Que nadie sienta que tiene que caminar solo.',
'Familia Martínez Moreno: que el cariño por sus raíces y la alegría de tenerse les den fuerza para seguir adelante. Que este regreso traiga oportunidades para estar cerca, cuidarse y llenar de sentido su nueva etapa. Su historia continúa. Que la escriban con unión, esperanza y mucho amor.\n\nCon cariño, para toda la familia.'].join('\n\n');
c.final={titulo:'Una carta para nuestra familia',imagen:foto(1),sinopsis:'Cinco preguntas para conversar, una carta y un montaje del álbum familiar.',preguntas:['¿Qué sintieron al recorrer estas imágenes de la familia?','¿Qué recuerdo del tiempo fuera de México les gustaría compartir?','¿Qué significa para ustedes este regreso en familia?','¿Qué sueños quieren construir en esta nueva etapa?','¿Qué les gustaría cuidar más entre ustedes a partir de hoy?'],carta:()=>carta};
c.creditos=[['Para','Familia Martínez Moreno'],['Protagonistas','Marco · Rosario, de cariño Katy · Toda la familia'],['Nuestra historia','Alrededor de 21 años fuera y un regreso a México'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Paisajes','Ambiente simbólico de Pexels'],['El próximo capítulo','Lo escriben ustedes']];
c.postCreditos={imagen:foto(40),etiqueta:'SIEMPRE FAMILIA',texto:'El mejor capítulo puede empezar hoy.',anuncio:'La historia continúa',subtitulo:'Marco, Katy y toda la familia Martínez Moreno.',sorpresa:'Que nunca falten motivos para seguir adelante, juntos.'};
})();
