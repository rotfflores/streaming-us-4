(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
const tracks=[['No Te Cambiaría — Jary Franco','no-te-cambiaria'],["Can't Help Falling in Love — Elvis Presley",'cant-help-falling-in-love'],['Just The Way You Are — Bruno Mars','just-the-way-you-are'],['Your Song — Rita Ora','your-song'],['You & I — One Direction','you-and-i']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}-climax.mp3`}));
Object.assign(c.pareja,{nombreA:'Con amor',nombreB:'Fabiola',nombreCompletoA:'Con todo mi amor',nombreCompletoB:'Fabiola',apodos:['Mi amor','Fabiola'],apodo:'Mi amor',fechaInicio:'2020-04-22',anioInicio:2020,aniosManual:0,fechaCodigo:'220420',ciudad:'',primeraCita:'',cancion:'No Te Cambiaría',artista:'Jary Franco',viajes:[],dificiles:[],anecdota:'Desde el 22 de abril de 2020, conocerte fue lo mejor de mi vida.',culpableAnecdota:2,gustosB:['Amor','Respeto','Ternura','Complicidad','Recuerdos'],suenos:['Cuidar nuestro amor','Acompañar nuestras metas','Crear nuevos recuerdos'],mensajeFinal:'Fabiola, desde el 22 de abril de 2020, conocerte fue lo mejor de mi vida. Gracias por ser parte de mi historia. No te cambiaría por nada.'});
Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(2),perfilPareja:foto(30),t0:foto(1),t1:foto(5),t2:foto(9),t3:foto(13),t4:foto(17),t5:foto(22),t6:foto(27),t7:foto(30),final:foto(30),puzzle:foto(30),puzzle2:foto(2),postCreditos:foto(29)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:tracks[0].src,videoFinal:'assets/video/desde-que-te-conoci.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'220420',passwordAliases:[],pistaPassword:'Nuestra fecha especial: día, mes y las últimas dos cifras del año.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'529514551921',email:'',endpoint:''});
Object.assign(c.sitio,{titulo:'Desde que te conocí',url:'https://streaming-us-4.rotfstudio.com/fabiola/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor y recuerdos para Fabiola',heroTag:'UNA HISTORIA SOLO PARA FABIOLA',heroTop:'Desde el 22 de abril de 2020',sinopsis:'Fabiola, conocerte fue lo mejor de mi vida. Estas fotografías, canciones y palabras guardan mi gratitud por ti y mis ganas de seguir construyendo nuestra historia. Cuatro películas y una serie dedicadas a ti.',generos:['Romance','Nuestra historia','Para Fabiola'],filaRecomendada:'Lo bonito de haberte encontrado'});
const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:104,musica:track.src,cancion:track.titulo,escenas:rows.map(([n,...texto])=>({img:foto(n),texto})),interaccion:null,recompensa:''});
const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','Fabiola'],['Con todo mi amor','Para ti'],['Nuestra fecha','22 de abril de 2020'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
c.temporadas=[
film(0,'El día que cambió mi vida',1,tracks[0],'Hay una fecha que siempre quiero guardar: el 22 de abril de 2020, cuando conocerte se convirtió en lo mejor de mi vida.',[
[1,'Fabiola, hay una fecha que guardo con amor:','22 de abril de 2020. Desde entonces, estás en mi historia.'],
[2,'Conocerte fue lo mejor de mi vida.','Esa es la verdad que inspira cada palabra de este regalo.'],
[3,'Hoy miro estas fotografías y pienso en ti.','En la alegría que me da que nuestros caminos se hayan cruzado.'],
[4,'Si pudiera dedicarle una película a aquel comienzo,','su última frase sería esta: qué fortuna haberte conocido.']]),
film(1,'Lo bonito de quererte',5,tracks[1],'Una dedicatoria a lo que siento por ti y al cariño que quiero demostrarte cada día.',[
[5,'Quererte me inspira a mirar los detalles.','A encontrar tiempo para decirte cuánto significas para mí.'],
[6,'Me gusta que estas imágenes tengan un lugar aquí.','Son una forma de detener el tiempo y sentirte cerca.'],
[7,'Quiero que mi cariño se note en lo cotidiano:','en escucharte, respetarte y acompañarte con atención.'],
[8,'Fabiola, deseo que siempre puedas sentirte querida.','Que estas palabras te abracen cada vez que vuelvas a ellas.']]),
film(2,'Gracias por existir en mi historia',9,tracks[2],'Palabras de agradecimiento para quien hizo del 22 de abril una fecha inolvidable.',[
[9,'Gracias por formar parte de mi vida, Fabiola.','Por inspirar este regalo y todo el cariño que guarda.'],
[10,'No quiero dar por hecho lo que siento por ti.','Quiero recordarte, con palabras y acciones, lo importante que eres.'],
[11,'Cada fotografía me invita a valorar nuestra historia.','A hacer una pausa y agradecer que te conocí.'],
[12,'Ojalá este detalle te regale una sonrisa.','Hoy mi agradecimiento tiene tu nombre.']]),
film(3,'No te cambiaría',13,tracks[0],'La canción que acompaña este regalo se convierte en una promesa de cariño y cuidado.',[
[13,'No Te Cambiaría suena en esta película.','Yo la acompaño con mis propias palabras para ti.'],
[14,'Me importa quién eres, lo que sientes y lo que sueñas.','Quiero seguir conociéndote con paciencia y ternura.'],
[15,'Deseo que podamos hablar con confianza.','Que cuidemos nuestra manera de tratarnos y de escucharnos.'],
[16,'Fabiola, desde aquel 22 de abril de 2020,','qué bonito que seas parte de mi vida. No te cambiaría.']]),
{num:4,tipo:'serie',titulo:'Todo lo que quiero contigo',anio:2026,clasificacion:'TP',imagen:foto(17),musica:tracks[3].src,cancion:tracks[3].titulo,sinopsis:'Tres episodios para disfrutar nuestros recuerdos, agradecer el presente e imaginar lo que viene.',creditos:[['Para','Fabiola'],['Desde','22 de abril de 2020']],episodios:[
ep('Nuestros pequeños instantes','El cariño también vive en los momentos sencillos que quiero seguir compartiendo contigo.',tracks[3],[
[17,'Hay momentos que merecen mirarse despacio.','Estas fotos son mi invitación a detenernos un ratito.'],
[18,'Quiero seguir encontrando tiempo para nosotros.','Para conversar sin prisa y disfrutar nuestra compañía.'],
[19,'Me ilusiona compartir más risas contigo.','Sumar detalles que hagan de un día sencillo un bonito recuerdo.'],
[20,'Ojalá sepamos hacernos bien en lo cotidiano.','Con atención, cariño y ganas de entendernos.'],
[21,'Este episodio termina, pero queda un deseo:','seguir creando instantes que nos guste recordar.']]),
ep('Sueños que quiero acompañar','Mis deseos para lo que viene: apoyarnos, escucharnos y construir nuevos recuerdos.',tracks[4],[
[22,'Cuando pienso en el futuro, me ilusiona compartirlo contigo.','Descubrir juntos qué queremos construir.'],
[23,'Quiero acompañar tus metas y celebrar tus logros.','Que tengas espacio para crecer y ser tú misma.'],
[24,'Sueño con nuevos recuerdos y planes compartidos.','No hace falta conocer todavía todos sus nombres.'],
[25,'Deseo que podamos elegir nuestros pasos con calma.','Con respeto por lo que cada uno necesita.'],
[26,'Que lo que venga nos encuentre cuidando nuestro cariño.','Un día a la vez, con ganas de seguir aprendiendo.']]),
ep('Volvería a conocerte','Un cierre para volver a nuestra fecha y decirte cuánto significa que estés aquí.',tracks[0],[
[27,'Si vuelvo al comienzo de esta historia,','siempre encuentro el 22 de abril de 2020.'],
[28,'Y si busco las palabras para explicarlo,','vuelvo a lo mismo: conocerte fue lo mejor de mi vida.'],
[29,'Fabiola, gracias por inspirarme este detalle.','Aquí están mis sentimientos y mis deseos más bonitos para ti.'],
[30,'Que esta historia siga llenándose de momentos nuestros.','Con todo mi amor, para ti.']])]}];
c.extras=[{titulo:'Nuestra fecha',img:foto(1),texto:'22 de abril de 2020: el comienzo de esta dedicatoria.'},{titulo:'Para Fabiola',img:foto(2),texto:'Treinta fotografías y palabras llenas de cariño.'},{titulo:'No Te Cambiaría',img:foto(13),texto:'Jary Franco acompaña esta historia.'},{titulo:'Lo que viene',img:foto(27),texto:'Más recuerdos y sueños por construir.'}];
const carta=[
'Fabiola:',
'Hay una fecha que ocupa un lugar muy especial en mi vida: el 22 de abril de 2020. Desde ese día, conocerte fue lo mejor que me pudo pasar. Quería encontrar una forma de decírtelo que pudieras volver a mirar, escuchar y sentir; por eso preparé para ti este pequeño universo de fotografías, canciones y palabras.',
'Al recorrer estas imágenes, pienso en lo afortunado que me siento de que seas parte de mi historia. Cada una tiene aquí su lugar, y todas juntas me ayudan a expresar algo que a veces no digo con suficiente calma: eres muy importante para mí. Me da alegría dedicarte tiempo y convertir lo que siento en un detalle pensado para ti.',
'Gracias por existir en mi vida y por inspirarme este cariño. Quiero aprender a agradecerte más seguido y a demostrarte que te valoro. Deseo que mis palabras vayan acompañadas de atención, de respeto y de tiempo para escucharte. Que puedas hablarme de tus ideas, de lo que te alegra y de lo que necesitas, sintiéndote querida.',
'Me gustaría seguir compartiendo momentos sencillos contigo. Conversaciones sin prisa, risas que aparezcan de repente y ratitos en los que podamos disfrutar de estar cerca. Sueño con que hagamos espacio para nosotros entre todas las cosas del día y con que sigamos descubriendo maneras de hacernos felices.',
'También pienso en tus sueños. Quiero acompañar tus metas, celebrar contigo lo que consigas y respetar tu manera de crecer. Ojalá podamos hablar de lo que queremos para el futuro y elegir juntos los pasos que nos hagan bien. No necesito escribir aquí un destino que todavía no conocemos: me ilusiona que podamos descubrirlo con cariño y confianza.',
'La canción de este regalo, No Te Cambiaría, acompaña lo que quiero decirte. Mis palabras nacen de lo que siento por ti: del deseo de cuidar nuestra historia, de seguir conociéndote y de valorar que nuestros caminos se encontraron. Quiero que el amor se note en la manera en que nos tratamos, incluso en los detalles más pequeños.',
'Si alguna vez vuelves a abrir esta página, ojalá encuentres un recordatorio de todo ese cariño. Puedes regresar a las fotos, a las películas o a esta carta cuando quieras. Este detalle lleva tu nombre porque tú eres quien me inspiró a hacerlo.',
'Fabiola, desde el 22 de abril de 2020, conocerte fue lo mejor de mi vida. Gracias por ser parte de ella. Que nos queden muchos recuerdos por crear, sueños por compartir y motivos para sonreír.\n\nCon todo mi amor,\nPara ti.'
].join('\n\n');
c.final={titulo:'Fabiola, esta carta es para ti',imagen:foto(30),sinopsis:'Cinco preguntas, una carta de amor y un montaje con nuestras treinta fotografías.',preguntas:['¿Qué sentiste al recorrer este regalo?','¿Qué recuerdo te gustaría guardar para siempre?','¿Qué detalle te hace sentir más querida?','¿Qué sueño te gustaría que compartiéramos?','¿Qué te gustaría decirme al terminar nuestra historia?'],carta:()=>carta};
c.creditos=[['Para','Fabiola'],['Nuestra fecha','22 de abril de 2020'],['Canción especial','No Te Cambiaría — Jary Franco'],['Banda sonora','Cuatro canciones en inglés del proyecto original'],['Con todo mi amor','Para ti']];
c.postCreditos={imagen:foto(29),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Fabiola, todavía hay mucho por vivir.',anuncio:'Más recuerdos. Más sueños. Más nosotros.',subtitulo:'Conocerte fue lo mejor de mi vida.',sorpresa:'Vuelve cuando quieras sentir cerquita todo el cariño que guarda este regalo. Esta historia siempre tendrá un lugar para ti.'};
})();
