(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`,base='assets/audio/';
const nombres=["Me Cambiaste la Vida — Río Roma", "Sabes Una Cosa — Luis Miguel", "Soy yo", "No Hace Falta — Mijares", "Vida Bendita — Rulo Soul", "Por Una Mujer Bonita — Pepe Aguilar", "Motivos", "No Hace Falta — Cristian", "Nadie Como Ella — Marc Anthony", "Unchained Melody", "I Will Always Love You — Whitney Houston", "I Have Nothing — Whitney Houston"];
const tracks=nombres.map((titulo,i)=>({titulo,src:`assets/audio/cancion-${String(i).padStart(2,"0")}.mp3`}));
const historia=`Mi amor, eres el regalo que nunca supe que necesitaba, pero sin él ahora no imagino mi vida. Eres la mejor parte de mi día, el motivo de mi sonrisa, mi motor para levantarme día a día y la respuesta a todas mis preguntas.

Eres mi posha, mi chiqui, mi vida entera te pertenece. En ti encontré una compañera, una amiga, una esposa y la mejor mujer que Dios me pudo dar. Muchas gracias por todo este tiempo que hemos estado juntos, tantos momentos y anécdotas que hemos vivido y las que nos faltan por vivir.

Ahora el tiempo es 100% nuestro. Ya no tenemos niños pequeños y ahora más que nunca quiero compartir a tu lado cada instante y cada momento, empezar nuestra segunda temporada y, al llegar a viejos, vivir esa tercera temporada con nuestros nietos, pero siempre juntos.

Le doy gracias a Dios por esta compañera que me dio, la mujer que siempre anhelé y la que por muchos años le pedí. Pero todo esto se reduce a TE AMO, y eso jamás cambiará.

Tu posho por siempre,
Christian`;
Object.assign(c.pareja,{nombreA:'Christian',nombreB:'Posha',apodos:['Posha','Chiqui','Mi amor'],apodo:'Posha',fechaInicio:'2010-03-23',anioInicio:2010,fechaCodigo:'23032010',aniosManual:0,ciudad:'',primeraCita:'Nuestra primera salida',cancion:'Nuestra banda sonora',artista:'',viajes:[],dificiles:[],anecdota:'Nuestra historia comenzó el 23 de marzo de 2010.',culpableAnecdota:2,gustosB:[],suenos:['Disfrutar nuestra segunda temporada','Compartir cada instante','Envejecer juntos y disfrutar de nuestros nietos'],mensajeFinal:historia});
Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(33),perfilPareja:foto(8),t0:foto(6),t1:foto(58),t2:foto(1),t3:foto(14),t4:foto(48),t5:foto(28),t6:foto(36),t7:foto(47),final:foto(8),puzzle:foto(34),postCreditos:foto(61)});
Object.assign(c.media,{intro:base+'intro.mp3',temporadas:tracks.map(x=>x.src),canciones:nombres,musica:tracks[0].src,videoFinal:'assets/video/por-siempre.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'230310',passwordAliases:[],pistaPassword:'El día en que empezó nuestra historia: día, mes y año en dos dígitos.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'525564900338',email:'',endpoint:''});
Object.assign(c.sitio,{titulo:'Nuestra segunda temporada',url:'https://streaming-us-4.rotfstudio.com/posha/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, gratitud y un futuro juntos',heroTag:'UNA HISTORIA ORIGINAL PARA POSHA',heroTop:'Juntos desde el 23 de marzo de 2010',sinopsis:'Mi posha, mi chiqui: eres el regalo que nunca supe que necesitaba. Esta es nuestra historia, la vida que construimos y la segunda temporada que quiero vivir contigo. Tu posho por siempre, Christian.',generos:['Nuestra historia','Romance','Siempre juntos'],filaRecomendada:'Los capítulos de nuestra vida'});
const scene=([n,...texto])=>({img:foto(n),texto});
const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:104,musica:track.src,cancion:track.titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
const medley=i=>({titulo:nombres[i*2]+' · '+nombres[i*2+1],src:`assets/audio/pelicula-${i}.mp3`});
const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','Posha'],['Tu posho por siempre','Christian'],['Nuestra historia','23 de marzo de 2010'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
c.temporadas=[
film(0,'El regalo que no sabía que necesitaba',6,medley(0),'Desde el 23 de marzo de 2010, mi vida tiene una compañera que se volvió indispensable.',[
[6,'Nuestra primera foto juntos.','Qué bonito guardar una imagen de nuestros comienzos.'],
[4,'La primera vez que salimos.','Ese recuerdo hoy tiene su propio lugar en nuestra historia.'],
[44,'Empezamos el 23 de marzo de 2010.','Una fecha que siempre será nuestra.'],
[51,'Mi amor, llegaste a ser ese regalo','que ni siquiera sabía que necesitaba.'],
[12,'Ahora no imagino mi vida sin ti.','Me gusta mirar cuánto hemos compartido.'],
[30,'Eres el motivo de mi sonrisa,','la mejor parte de mi día.'],
[37,'Con cada momento y cada anécdota,','fuimos escribiendo nuestro nosotros.'],
[59,'Gracias por todo este tiempo juntos.','Este regalo empieza donde mi corazón siempre vuelve: a ti.']]),
film(1,'Compañera, amiga y esposa',58,medley(1),'En ti encontré amistad, compañía y a la mujer que tanto le pedí a Dios.',[
[58,'Nuestra boda: las manos unidas','y una historia que seguimos eligiendo compartir.'],
[50,'Un beso de aquel día.','Un recuerdo de nuestra boda para volver a mirar.'],
[52,'Hay fotografías que guardan mucho más','de lo que cabe en una imagen.'],
[2,'Otra fotografía de nuestra boda.','Gracias por ser mi compañera de vida.'],
[5,'La boda de mi hermana.','También nuestras celebraciones merecen un capítulo.'],
[54,'En ti encontré una amiga, una esposa','y una compañera para caminar la vida.'],
[13,'Le doy gracias a Dios por ti,','por la mujer que siempre anhelé.'],
[25,'Te pedí por muchos años sin conocerte así.','Hoy agradezco poder compartir la vida contigo.']]),
film(2,'El hogar que construimos',1,medley(2),'La compra de nuestra casa, los días sencillos y todo aquello que hemos aprendido a compartir.',[
[1,'La compra de nuestra casa.','Un recuerdo de lo que hemos construido juntos.'],
[39,'El hogar también se encuentra','en un abrazo como este.'],
[24,'En el descanso y en la compañía,','hay una parte muy bonita de nuestra vida.'],
[28,'Nuestras fotografías también guardan','a esos compañeros de cuatro patas.'],
[36,'Me gusta mirar tu sonrisa','en los pequeños momentos que nos rodean.'],
[27,'En los ratitos de un día cualquiera,','sigues siendo la mejor parte del mío.'],
[20,'Gracias por acompañarme','en tantas etapas de nuestra historia.'],
[31,'Eres mi motor para levantarme día a día.','Qué fortuna caminar esta vida contigo.']]),
film(3,'La segunda temporada es nuestra',14,medley(3),'Ya no tenemos niños pequeños. Ahora quiero compartir contigo cada instante de esta nueva etapa.',[
[14,'Mi posha, quiero empezar','nuestra segunda temporada a tu lado.'],
[15,'Ahora el tiempo es 100% nuestro.','Quiero que encontremos maneras de disfrutarlo juntos.'],
[41,'Me ilusiona seguir compartiendo caminos,','sin dejar para después nuestras ganas de vivir.'],
[47,'Que encontremos tiempo para detenernos,','mirarnos y disfrutar la compañía.'],
[42,'Seguir saliendo juntos,','seguir sintiéndote cerca.'],
[40,'Todavía nos faltan tantas anécdotas,','tantos instantes por guardar.'],
[10,'Quiero vivir cada momento contigo.','Escucharte, acompañarte, disfrutar de nosotros.'],
[9,'Esta etapa me ilusiona porque estás tú.','Mi chiqui, la segunda temporada apenas comienza.']]),
{num:4,tipo:'serie',titulo:'Siempre juntos: tres temporadas',anio:2026,clasificacion:'TP',imagen:foto(8),musica:tracks[8].src,cancion:tracks[8].titulo,sinopsis:'Tres episodios para celebrar lo vivido, disfrutar el presente y soñar con envejecer juntos.',creditos:[['Para','Posha'],['Con todo mi amor','Christian']],episodios:[
ep('Todo lo que ya vivimos','Nuestros aniversarios, celebraciones y recuerdos hacen única esta historia.',tracks[8],[
[3,'Nuestro aniversario.','Un momento para celebrar la historia que empezó en 2010.'],
[48,'Brindo por ti y por nosotros,','por lo que hemos vivido juntos.'],
[49,'Por los detalles y los momentos','que hoy guardamos con tanto cariño.'],
[17,'Tu sonrisa es uno de mis motivos','para agradecer esta vida compartida.'],
[7,'Las fotografías conservan instantes;','yo guardo lo que siento por ti.'],
[11,'Gracias por tantas anécdotas,','por todos esos ratos que son nuestros.'],
[45,'Me gusta recordar nuestra cercanía,','la alegría de compartir contigo.'],
[55,'Todo lo vivido tiene un lugar aquí.','Y todavía nos falta mucho por vivir.']]),
ep('Mi posha, mi chiqui','Una dedicatoria a quien es mi alegría, mi amiga y la mejor parte de mi día.',tracks[9],[
[33,'Mi posha. Mi chiqui.','Hay tanto cariño en cada forma de llamarte.'],
[18,'Eres la mejor parte de mi día,','la respuesta a todas mis preguntas.'],
[19,'Gracias por ser mi compañera','y por compartir tu vida conmigo.'],
[21,'Por estar a mi lado','mientras vamos escribiendo nuestra historia.'],
[22,'Quiero seguir encontrando tiempo para ti,','para nosotros, para lo que nos hace bien.'],
[23,'Que nunca nos falten esos ratitos','en que podemos ser simplemente nosotros.'],
[26,'Mi vida entera te pertenece.','Eso es lo que hoy quiero decirte.'],
[34,'Te amo por la mujer que eres,','por la amiga y esposa que encontré en ti.']]),
ep('Nuestra tercera temporada','El deseo de llegar a viejos, disfrutar de nuestros nietos y permanecer juntos.',tracks[10],[
[8,'Cuando imagino lo que viene,','quiero seguir encontrándote a mi lado.'],
[29,'Me ilusiona llegar a viejos contigo,','con más recuerdos para contar.'],
[35,'Vivir nuestra tercera temporada,','disfrutar de nuestros nietos, siempre juntos.'],
[38,'Ese futuro todavía es un sueño,','y quiero construirlo contigo día a día.'],
[43,'Seguir agradeciendo tu compañía,','seguir eligiendo compartir cada instante.'],
[46,'Que el paso del tiempo nos encuentre','con ganas de mirarnos y sonreír.'],
[16,'Incluso nuestras fotos más divertidas','me recuerdan cuánto disfruto estar contigo.'],
[32,'Todo se reduce a TE AMO.','Y eso jamás cambiará. Tu posho por siempre, Christian.']])]}];
c.extras=[{titulo:'Desde 2010',img:foto(56),texto:'Nuestra historia empezó el 23 de marzo.'},{titulo:'Instantes compartidos',img:foto(57),texto:'Gracias por tantas anécdotas y momentos juntos.'},{titulo:'Un álbum de nosotros',img:foto(60),texto:'Una vida llena de recuerdos para volver a mirar.'},{titulo:'La historia continúa',img:foto(61),texto:'Ahora quiero compartir contigo cada instante.'}];
c.final={titulo:'Mi posha, te amo',imagen:foto(8),sinopsis:'Cinco preguntas, mis palabras para ti y un montaje de nuestras 61 fotografías.',preguntas:['¿Qué sentiste al recorrer nuestra historia?','¿Qué recuerdo nuestro te gustaría volver a vivir?','¿Qué te ilusiona de nuestra segunda temporada?','¿Qué sueñas para nuestra tercera temporada juntos?','¿Qué te gustaría decirle a tu posho?'],carta:()=>historia};
c.creditos=[['Para','Posha'],['Tu posho por siempre','Christian'],['Juntos desde','23 de marzo de 2010'],['Nuestra promesa','Siempre juntos'],['Banda sonora','Las doce canciones elegidas para Posha']];
c.postCreditos={imagen:foto(61),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Mi posha, lo mejor es seguir juntos.',anuncio:'Nuestra segunda temporada empieza contigo.',subtitulo:'Y en la tercera, juntos también.',sorpresa:'Te amo. Eso jamás cambiará. Tu posho por siempre, Christian.'};
// La colección completa acompaña los fragmentos de las películas y episodios.
if(document.body.dataset.page==='home') document.addEventListener('DOMContentLoaded',()=>{
 const section=document.createElement('section');section.className='soundtrack';section.innerHTML='<details><summary>Nuestra banda sonora · 12 canciones</summary><p>Doce canciones para volver a nuestra historia.</p>'+tracks.map(t=>`<div><h3>${t.titulo}</h3><audio controls preload="none" src="${t.src}"></audio></div>`).join('')+'</details>';(document.querySelector('main')||document.body).append(section);section.addEventListener('play',e=>{for(const audio of section.querySelectorAll('audio'))if(audio!==e.target)audio.pause();},true);
});
})();
