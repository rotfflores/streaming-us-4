/* Fonchito · Cumpleaños · Paquete 79 */
(() => {
 const c=window.TDN, tracks=window.FONCHITO_TRACKS;
 const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const paisaje=n=>`assets/ambiente/${n}.webp`;
 const video=n=>({img:`assets/ambiente/${n}.mp4`,poster:paisaje(n)});
 c.pareja={nombreA:'Mi amor',nombreB:'Fonchito',nombreCompletoB:'Fonchito',apodo:'Mi amor',apodos:['Fonchito','Mi amor','Mi vida'],fechaInicio:'',fechaCodigo:'',anioInicio:'',aniversario:'',anios:0,aniosManual:0,ciudad:'',primeraCita:'Bailando salsa',cancion:tracks[0].titulo,artista:'Alex Warren',viajes:[],dificiles:['Los días resfriados, calentitos en casa'],anecdota:'Nos conocimos bailando salsa',culpableAnecdota:2,gustosB:[],suenos:['Seguir creando recuerdos juntos','Cuidar nuestro hermoso jardín','Compartir nuevos viajes'],mensajeFinal:'Te amo hoy y siempre. Me ilusiona todo lo que ya construimos y mucho más lo que nos falta por vivir juntos.'};
 c.fotos={hero:'assets/fotos/hero.webp',perfilB:foto(6),perfilPareja:foto(27),t0:foto(1),t1:foto(7),t2:foto(13),t3:foto(19),t4:foto(25),t5:foto(27),t6:foto(29),t7:foto(30),final:foto(30),puzzle:foto(2),postCreditos:foto(30)};
 c.media={intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/feliz-cumple-fonchito.mp4',audioRemitente:''};
 c.acceso={demo:false,password:'b4b9982e7abab88a5e8959c9fa06e32af5723abbdb85180d4fa4456cc89acd7d',pistaPassword:'Tu apodo, escrito en minúsculas.',estreno:''};
 c.notificacion={whatsapp:'522286034172',email:'',endpoint:''};
 c.sitio={titulo:'Fonchito, hoy celebro tu vida',url:'https://streaming-us-4.rotfstudio.com/fonchito/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Un cumpleaños lleno de amor',heroTag:'FELIZ CUMPLEAÑOS, MI AMOR',heroTop:'Nuestra historia tiene mucho por vivir',sinopsis:'Nos conocimos bailando salsa y hoy compartimos recuerdos, viajes, un hermoso jardín y el calor de estar en casa. Fonchito, hoy celebro tu vida, tu risa y la suerte de coincidir contigo. Este estreno es para ti.',generos:['Cumpleaños','Nuestra historia','Te amo'],filaRecomendada:'Historias para volver a elegirnos'};
 const scenes=rows=>rows.map(([m,...texto])=>typeof m==='number'?{img:foto(m),texto}:typeof m==='string'?{img:paisaje(m),texto}:{...m,texto});
 const ep=(titulo,descripcion,tr,rows,duracion=96)=>({titulo,descripcion,duracion,musica:tracks[tr].src,cancion:tracks[tr].titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
 const film=(num,titulo,n,tr,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:tracks[tr].src,cancion:tracks[tr].titulo,top10:num===0,sinopsis,creditos:[['Para','Fonchito'],['Con todo mi amor','Hoy y siempre'],['Nuestra historia','De la salsa a una vida compartida']],episodios:[ep(titulo,sinopsis,tr,rows)]});
 c.temporadas=[
 film(0,'La suerte de coincidir',1,4,'Todo empezó bailando salsa. Hoy celebro la fortuna de compartir mi vida contigo.',[
 [1,'¡Feliz cumpleaños, mi amor!','Hoy celebro tu vida y la alegría de tenerte en la mía.'],
 [2,'Nos conocimos bailando salsa.','Qué bonito que aquel encuentro se convirtiera en tantos recuerdos.'],
 ['camino','La vida nos puso en el mismo camino.','Y a mí me sigue dando ilusión recorrerlo contigo.'],
 [3,'Hoy celebro tu risa.','Esa forma tuya de volver especiales mis días.'],
 [4,'A veces pienso en todo lo que hemos vivido.','Y me sorprende lo bien que me hace estar contigo.'],
 [5,'De aquel baile a todo lo que compartimos hoy.','Me emociona mirar lo que hemos construido.'],
 [video('atardecer'),'Gracias por coincidir conmigo en este mundo.','Hay encuentros que se vuelven un lugar al que siempre quieres regresar.'],
 [6,'Fonchito, qué suerte tenerte.','Te amo hoy y siempre.']]),
 film(1,'Mi refugio eres tú',7,2,'La complicidad de cuidarnos y el calor de los días tranquilos en casa.',[
 [7,'Gracias por ser mi refugio.','Por esa paz que encuentro cuando estoy a tu lado.'],
 [8,'Gracias por ser mi cómplice.','Me hace feliz saber que podemos compartir la vida.'],
 ['rosas','No todos los días necesitan un gran plan.','A tu lado, hasta los más tranquilos se sienten especiales.'],
 [9,'También están esos días resfriados.','Calentitos en casa, haciéndonos compañía.'],
 [10,'El amor vive en esa manera de cuidarnos.','En estar cerca cuando el cuerpo pide descanso.'],
 [11,'Me gusta lo que somos en lo cotidiano.','Ese nosotros que también existe sin festejos ni viajes.'],
 [video('atardecer'),'Mi vida, hoy te toca dejarte querer.','Recibir todo ese cariño que tú también das.'],
 [12,'Gracias por elegirnos cada día.','Yo sigo encontrando razones para elegirte a ti.']]),
 film(2,'Un jardín de recuerdos',13,1,'Viajes, amigos y ese hermoso jardín que también forma parte de nuestra historia.',[
 [13,'Ya compartimos muchos recuerdos.','Tantos momentos que me gusta volver a mirar contigo.'],
 [14,'Y viajes que se quedaron en nuestra historia.','Lo más bonito ha sido compartirlos contigo.'],
 ['camino','No necesito nombrar un destino.','Me basta pensar en todo lo que significa ir juntos.'],
 [15,'También compartimos un hermoso jardín.','Otro pedacito de la vida que hemos construido.'],
 [16,'Me gusta pensar que el amor también se cuida.','Con atención, con paciencia y con ganas de verlo crecer.'],
 ['jardin','Como ese jardín que ya es parte de nosotros.','Quiero seguir cuidando lo bonito que tenemos.'],
 [17,'Y están los festejos con amigos.','La alegría de compartir y guardar nuevas anécdotas.'],
 [18,'Nuestra historia tiene muchos escenarios.','En todos, lo que más agradezco es tenerte a mi lado.']]),
 film(3,'Hoy te toca dejarte querer',19,3,'Un cumpleaños para agradecer tu vida, consentirte y celebrar todo lo bueno que das.',[
 [19,'Hoy celebro tu cumpleaños, mi amor.','Porque celebrarte es agradecer cómo iluminas mis días.'],
 [20,'Que este nuevo año papá Dios te devuelva multiplicado','todo lo bueno que das.'],
 ['cielo','Que encuentres salud, paz y alegría.','Y muchos motivos para seguir sonriendo.'],
 [21,'Otro año más acumulando experiencia.','Anécdotas y pretextos para que te consienta.'],
 [22,'Hoy déjate querer sin prisas.','Quiero que sientas cuánto significa tu vida para mí.'],
 [23,'Gracias por tu compañía y tu complicidad.','Por hacerme tan bien con tu manera de estar.'],
 [video('olas'),'Mi deseo es seguir compartiendo contigo.','Sumar vida, cariño y nuevos recuerdos a lo que ya tenemos.'],
 [24,'¡Feliz cumpleaños, Fonchito!','Hoy la celebración lleva tu nombre y todo mi amor.']]),
 {num:4,tipo:'serie',titulo:'Lo que nos falta por vivir',anio:2026,clasificacion:'TP',imagen:foto(25),musica:tracks[0].src,cancion:tracks[0].titulo,sinopsis:'Tres capítulos para agradecer nuestro presente e imaginar los recuerdos que todavía podemos crear.',creditos:[['Para','Fonchito'],['El siguiente capítulo','Lo seguimos escribiendo juntos']],episodios:[
 ep('Elegirnos cada día','La decisión de seguir cerca y cuidar lo que nos hace bien.',0,[
 [25,'Mi vida, gracias por elegirnos cada día.','Por darle un lugar a esta historia en tu vida.'],
 ['rosas','Quiero seguir demostrando mi amor con atención.','Que se sienta en la forma de escucharte y acompañarte.'],
 [26,'A tu lado me siento en casa.','Me hace bien saber que podemos contar el uno con el otro.'],
 [video('atardecer'),'Hoy te celebro; mañana quiero seguir cuidándonos.','Con tiempo, complicidad y cariño.']],72),
 ep('Lo que ya construimos','Un baile, un jardín y muchos recuerdos que nos trajeron hasta aquí.',1,[
 [27,'De conocernos bailando salsa a compartir tanto.','Qué bonito todo lo que ha ido creciendo entre nosotros.'],
 ['jardin','Nuestro jardín me recuerda algo que quiero conservar:','las ganas de cuidar lo que hacemos juntos.'],
 [28,'Viajes, festejos y días tranquilos en casa.','La vida se ha llenado de recuerdos a tu lado.'],
 [video('olas'),'Gracias por todo lo que ya construimos.','Lo miro con cariño y con muchas ganas de seguir.']],72),
 ep('Mucho más por vivir','Ilusión por seguir viajando, cuidando nuestro jardín y guardando recuerdos.',3,[
 [29,'Me ilusiona todo lo que nos falta por vivir juntos.','Los planes que todavía podemos imaginar y compartir.'],
 ['camino','Que sigan llegando viajes, festejos y días de casa.','Nuevas historias para este nosotros que tanto quiero.'],
 [30,'Y que nunca nos falten las ganas de cuidarnos.','De bailar, reír y encontrar tiempo para los dos.'],
 [video('atardecer'),'Fonchito, te amo hoy y siempre.','Que este cumpleaños sea otro recuerdo bonito en nuestra historia.']],72)
 ]}
 ];
 c.extras=[{titulo:'Donde empezó todo',img:foto(2),texto:'De conocernos bailando salsa a elegirnos cada día.'},{titulo:'Lo que cuidamos',img:paisaje('jardin'),texto:'Un hermoso jardín y una historia que sigue creciendo.'},{titulo:'Mi lugar seguro',img:foto(12),texto:'Contigo, hasta los días más tranquilos se sienten especiales.'}];
 const carta=`Mi amor, Fonchito:

¡Feliz cumpleaños! Hoy celebro tu vida, tu risa y la suerte que tengo de coincidir contigo en este mundo. Celebro tu cumpleaños porque es celebrar la forma en que iluminas mis días. Quiero que hoy puedas detenerte un momento, dejarte querer y sentir todo el amor que tengo para ti.

Gracias por ser mi refugio y mi cómplice. A tu lado, hasta los días más tranquilos se sienten especiales. Hay algo muy bonito en saber que no necesitamos un gran acontecimiento para estar bien: también encontramos amor en la compañía, en el cuidado y en el calor de estar en casa.

A veces pienso en todo lo que hemos vivido y me sorprende lo bien que me hace estar contigo. De conocernos bailando salsa, hoy ya compartimos muchos recuerdos, viajes, un hermoso jardín, festejos de amigos y hasta días resfriados, calentitos en casa. Me da alegría mirar ese camino y saber que lo hemos compartido.

Gracias por elegirnos cada día. Por ser parte de ese nosotros que se construye con momentos grandes y pequeños. Los viajes tienen su emoción y los festejos su alegría, pero también quiero guardar esos días sin prisa, cuando simplemente estamos juntos. Ahí también vive mucho de lo que siento por ti.

Nuestro jardín forma parte de esta historia. Me gusta pensar en todo lo que cuidamos y en la atención que merece lo que queremos ver crecer. Yo quiero seguir cuidando este amor: darte tiempo, escucharte, acompañarte y encontrar formas de hacerte sentir querido.

Mi vida, hoy te toca dejarte querer. Otro año más acumulando experiencia, anécdotas y pretextos para que te consienta. Ojalá este cumpleaños te regale mucha alegría y te recuerde lo importante que eres para mí. Que este nuevo año papá Dios te devuelva multiplicado todo lo bueno que das.

Para ti deseo salud, tranquilidad y motivos para sonreír. Deseo que te sientas acompañado, que puedas disfrutar lo que te hace feliz y que tengas ilusión por lo que viene. Quiero celebrar tus alegrías contigo y seguir siendo compañía también cuando necesites descansar.

Me ilusiona todo lo que ya construimos y mucho más lo que nos falta por vivir juntos. Quiero que sigamos haciendo recuerdos, compartiendo viajes, cuidando nuestro jardín y disfrutando esos ratos de casa que también se vuelven especiales a tu lado. Que sigamos encontrando motivos para bailar y para reírnos juntos.

Hoy mi agradecimiento tiene tu nombre. Gracias por tu vida, por tu risa, por tu complicidad y por todo lo que me hace tan bien de estar contigo. Gracias por ese encuentro que empezó bailando salsa y por la historia que seguimos escribiendo.

¡Feliz cumpleaños, mi amor! Te amo hoy y siempre.`;
 c.final={titulo:'Para ti, mi amor',imagen:foto(30),sinopsis:'Cinco preguntas para compartir lo que sentimos, una carta y un cierre con nuestros recuerdos.',preguntas:['¿Qué recuerdo de nuestra historia te hizo sonreír más?','¿Qué te gustaría que compartiéramos en este nuevo año de tu vida?','¿Qué es lo que más disfrutas de nuestros días juntos?','¿Qué sueño te ilusiona que sigamos construyendo?','¿Qué sentiste al ver esta sorpresa de cumpleaños?'],carta:()=>carta};
 c.creditos=[['Para','Fonchito'],['Con todo mi amor','Te amo hoy y siempre'],['El comienzo','Bailando salsa'],['Nuestra historia','Viajes, jardín, amigos y días de casa'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Ambientación visual','Unsplash · Pexels'],['Lo que viene','Mucho más por vivir juntos']];
 c.postCreditos={imagen:foto(30),etiqueta:'UN ÚLTIMO TE AMO',texto:'Mi vida, gracias por elegirnos cada día. Hoy te toca dejarte querer.',anuncio:'¡Feliz cumpleaños, Fonchito!',subtitulo:'Me ilusiona todo lo que nos falta por vivir juntos.',sorpresa:'Otro año más de experiencia, anécdotas y pretextos para que te consienta. Te amo hoy y siempre.'};
})();
