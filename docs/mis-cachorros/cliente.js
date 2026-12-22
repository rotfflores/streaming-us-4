/* Mi póker de reyes · Mamá para sus hijos · Paquete $79. */
(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`, portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
const tracks=[['Mi Persona Favorita — Río Roma','mi-persona-favorita'],['HIJO MÍO — archivo proporcionado','hijo-mio'],['Latidos — Anahí','latidos'],['Índigo — Camilo y Evaluna Montaner','indigo']].map(([titulo,n])=>({titulo,src:`assets/audio/${n}.mp3`}));
const carta=`Mi póker de reyes:

Ustedes han sido el motor que guía mi camino, la paz en cada tormenta que vivo. No solo son mis hijos: son mis compañeros de vida, tan diferentes entre sí, cada uno con su propia personalidad, pero tan similares a mí.

Cada uno ha vivido de diferente forma cada camino recorrido conmigo. Se han vuelto mis aliados en cada proyecto, mis guardianes en cada batalla, mis confidentes en cada sueño. Le doy gracias a la vida por permitirme la dicha de ser su mamá.

Sé que no soy la mejor, que tengo millones de defectos, que hay momentos en los que les parezco intolerante; pero lo único que busco es que su camino sea menos complicado.

Cada uno de ustedes representa una parte de mí: OsDa, tú eres mi mente; Le'Mole, tú eres mi fuerza; Ganzito, tú eres mi corazón; y Emichango es mi alegría. Cada uno, en sus diferentes etapas, ha sido lo mejor que tengo, y con cada uno he construido lazos y recuerdos inolvidables. Los amo, chicos.

Ustedes son mi inspiración. Aunque cada uno ha tomado decisiones diferentes, ha vivido caminos por su cuenta y aun cuando no siempre estén de acuerdo, espero que recuerden lo que siempre les he dicho:

«Al final del camino solo se tienen a ustedes». Espero que nunca lo olviden; que permanezcan juntos aun en la distancia. Aunque cada uno tome su camino y siga su destino, nunca se alejen. Recuerden que a ustedes no solo los une la sangre, sino todo lo que han vivido y que han logrado sobrevivir a esta mamá loca, tan llena de defectos y con un inmenso amor por ustedes.

Chicos, gracias por ser no solo mis hijos, sino la razón de que hoy siga de pie.

Los amo, cachorros.

Mamá`;
Object.assign(c.pareja,{nombreA:'Mamá',nombreB:'Mis hijos',nombreCompletoA:'Mamá',nombreCompletoB:'Mis hijos',apodo:'cachorros',apodos:['OsDa',"Le'Mole",'Ganzito','Emichango'],fechaInicio:'',anioInicio:'',anios:'',aniosManual:'',fechaCodigo:'',aniversario:'',ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'Río Roma',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:[],suenos:['Que permanezcan unidos aun en la distancia','Que cada uno encuentre su camino','Que nunca olviden cuánto los ama mamá'],mensajeFinal:carta});
Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(1),perfilPareja:foto(30),t0:foto(2),t1:foto(7),t2:foto(12),t3:foto(17),t4:foto(23),t5:foto(26),t6:foto(29),final:portada(30),puzzle:foto(4),puzzle2:foto(9),postCreditos:foto(30)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/los-amo-cachorros.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'e8ecc2be07024e43f0b558bd3b276445f245a34af7adcdd8c5799bb8a92b05f6',pistaPassword:'El apodo cariñoso con el que mamá se dirige a los cuatro.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'525589891208',email:'',endpoint:''});
Object.assign(c.sitio,{titulo:'Mi póker de reyes',url:'https://streaming-us-4.rotfstudio.com/mis-cachorros/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'De mamá para sus cuatro hijos',heroTag:'UNA HISTORIA ORIGINAL DE MAMÁ',heroTop:'Cuatro hijos. Un amor inmenso.',sinopsis:'OsDa, Le\'Mole, Ganzito y Emichango: mi mente, mi fuerza, mi corazón y mi alegría. Un regalo para recordarles que son mis compañeros de vida y que, aunque cada uno siga su camino, siempre deseo verlos unidos.',generos:['Familia','Gratitud','Hermanos'],filaRecomendada:'Mi póker de reyes'});
const ambiente=n=>({img:`assets/ambiente/${n}.mp4`,poster:`assets/ambiente/${n}.webp`});
const scenes=rows=>rows.map(([m,...texto])=>m===null?{texto:texto.join('\n')}:typeof m==='number'?{img:foto(m),poster:foto(m),texto}:typeof m==='string'?{img:`assets/ambiente/${m}.webp`,texto}:{...m,texto});
const film=(num,titulo,n,tr,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:tr.src,cancion:tr.titulo,top10:num===0,sinopsis,creditos:[['De','Mamá'],['Para','OsDa, Le\'Mole, Ganzito y Emichango'],['Banda sonora',tr.titulo]],episodios:[{titulo,duracion:88,descripcion:sinopsis,escenas:scenes(rows),interaccion:null,recompensa:''}]});
c.temporadas=[
film(0,'Mi póker de reyes',1,tracks[0],'Cuatro formas de ser, cuatro partes de mí y un amor que no cabe en estas palabras.',[
[null,'Mi póker de reyes.','Este regalo es para ustedes, mis cachorros.'],
[1,'Ustedes han sido el motor','que guía mi camino.'],
[2,'La paz en cada tormenta que vivo.','El cariño que me ayuda a seguir.'],
[3,'Tan diferentes entre sí,','cada uno con su propia personalidad.'],
['cielo','Y al mismo tiempo, tan similares a mí.','En ustedes reconozco partes de mi vida.'],
[4,'Cada uno ha recorrido conmigo','su propio camino y su propia etapa.'],
[5,'Con cada uno he construido lazos','y recuerdos inolvidables.'],
[ambiente('atardecer'),'Hoy quiero reunir ese amor','y dejarlo aquí para ustedes.'],
[null,'OsDa. Le\'Mole. Ganzito. Emichango.','Lo mejor que tengo. Los amo, chicos.']]),
film(1,'Mis compañeros de vida',6,tracks[1],'Mis aliados, mis guardianes y mis confidentes: gracias por caminar conmigo.',[
[6,'No solo son mis hijos.','Son mis compañeros de vida.'],
[7,'Cada uno ha vivido de diferente forma','los caminos que hemos recorrido juntos.'],
[ambiente('olas'),'Hay etapas tranquilas','y otras que se sienten como una tormenta.'],
[8,'Y ustedes se han vuelto mis aliados','en cada proyecto.'],
[9,'Mis guardianes en cada batalla.','Mi compañía cuando hace falta fuerza.'],
['horizonte','Mis confidentes en cada sueño.','Gracias por compartir tanto conmigo.'],
[10,'No olvido lo que hemos vivido.','Lo llevo conmigo, como los llevo a ustedes.'],
[null,'Le doy gracias a la vida','por permitirme la dicha de ser su mamá.'],
[null,'Mis cuatro compañeros de vida.','Mi familia. Mi póker de reyes.']]),
film(2,'La razón de seguir de pie',11,tracks[2],'Una mamá con defectos, mucha gratitud y un inmenso amor por sus hijos.',[
[11,'Sé que no soy la mejor mamá.','Sé que tengo millones de defectos.'],
[12,'Hay momentos en los que','les parezco intolerante.'],
['cielo','A veces cuesta encontrar las palabras','para explicar todo lo que siento.'],
[13,'Lo único que busco','es que su camino sea menos complicado.'],
[14,'Mi amor por ustedes es inmenso.','Incluso cuando no sé expresarlo bien.'],
[ambiente('atardecer'),'Quiero seguir aprendiendo a acompañarlos.','A escuchar lo que cada uno necesita.'],
[15,'Gracias por ser no solo mis hijos,','sino la razón de que hoy siga de pie.'],
[null,'Han sobrevivido a esta mamá loca,','tan llena de defectos y de amor por ustedes.'],
[null,'Gracias, chicos.','Los amo, cachorros.']]),
film(3,'Cada camino, un mismo hogar',16,tracks[3],'Mi deseo para ustedes: que sigan su destino sin perder el vínculo que los une.',[
[16,'Cada uno ha tomado decisiones diferentes.','Cada uno ha vivido caminos por su cuenta.'],
[17,'Y aunque no siempre estén de acuerdo,','espero que recuerden lo que les he dicho.'],
[null,'«Al final del camino','solo se tienen a ustedes».'],
[18,'Espero que nunca lo olviden.','Que permanezcan juntos aun en la distancia.'],
[ambiente('olas'),'Aunque cada uno tome su camino','y siga su destino, nunca se alejen.'],
[19,'A ustedes no solo los une la sangre.','También todo lo que han vivido.'],
['horizonte','Deseo que se busquen y se escuchen.','Que siempre haya espacio para un hermano.'],
[20,'Que puedan celebrar sus alegrías','y darse compañía cuando haga falta.'],
[null,'Ustedes son mi inspiración.','Y verlos unidos es uno de mis mayores deseos.']]),
{num:4,tipo:'serie',titulo:'Siempre serán mis cachorros',anio:2026,clasificacion:'TP',imagen:portada(23),musica:tracks[2].src,cancion:tracks[2].titulo,sinopsis:'Tres capítulos sobre lo que representan para mí, el lazo entre hermanos y los sueños que deseo verlos cumplir.',creditos:[['De','Mamá'],['Para','Mis cuatro hijos'],['Un deseo','Que permanezcan unidos aun en la distancia']],episodios:[
{titulo:'Cuatro partes de mí',duracion:66,descripcion:'OsDa, Le\'Mole, Ganzito y Emichango: mi mente, mi fuerza, mi corazón y mi alegría.',musica:tracks[2].src,cancion:tracks[2].titulo,interaccion:null,escenas:scenes([
[null,'Cada uno de ustedes','representa una parte de mí.'],
[null,'OsDa, tú eres mi mente.','Le\'Mole, tú eres mi fuerza.'],
[21,'Cuatro formas de ver la vida.','Cuatro partes de mí.'],
[22,'Con cada uno he construido','un vínculo único e inolvidable.'],
[null,'Ganzito, tú eres mi corazón.','Emichango, tú eres mi alegría.'],
[23,'Con sus diferencias y sus etapas,','son mi inspiración.'],
[24,'Y cuando pienso en lo mejor que tengo,','siempre pienso en ustedes.'],
[null,'Cada uno, en sus diferentes etapas,','ha sido lo mejor que tengo.'],
[null,'Cuatro personalidades. Cuatro caminos.','Mis cuatro reyes. Un amor inmenso.']])},
{titulo:'Hermanos aun en la distancia',duracion:66,descripcion:'Un recordatorio de mamá: no dejen que sus distintos caminos los alejen.',musica:tracks[1].src,cancion:tracks[1].titulo,interaccion:null,escenas:scenes([
[25,'Ser diferentes no borra','todo lo que han vivido juntos.'],
[ambiente('olas'),'La distancia puede cambiar las rutinas.','Ojalá nunca cambie el cariño entre ustedes.'],
[26,'Pueden pensar distinto','y aun así escucharse con amor.'],
[null,'Mi deseo es que una llamada o un abrazo','sigan siendo un puente entre hermanos.'],
[27,'Que se recuerden lo mucho que valen','y lo importante que es tenerse.'],
[null,'Cachorros, permanezcan juntos.','Aunque cada uno siga su propio destino.']])},
{titulo:'Lo que sueño para ustedes',duracion:66,descripcion:'Que puedan seguir su camino, sentirse queridos y construir más recuerdos juntos.',musica:tracks[3].src,cancion:tracks[3].titulo,interaccion:null,escenas:scenes([
[28,'Sueño con verlos construir una vida','que tenga mucho de cada uno.'],
['horizonte','Que encuentren metas que los ilusionen.','Y paciencia cuando el camino se complique.'],
[29,'Que conserven su propia personalidad.','Eso también los hace tan especiales para mí.'],
[ambiente('atardecer'),'Yo deseo seguir acompañándolos.','Con amor y con ganas de aprender de ustedes.'],
[30,'Que todavía nos esperen lazos más fuertes','y muchos recuerdos por construir.'],
[null,'Ustedes son mi inspiración.','Gracias por ser mis compañeros de vida.'],
[null,'Los amo, cachorros.','Con todo mi amor, Mamá.']])}
]}
];
c.extras=[{titulo:'Mi mente, mi fuerza',img:foto(7),texto:'Cuatro formas distintas de ser parte de mi vida.'},{titulo:'Mi corazón, mi alegría',img:foto(17),texto:'Mis hijos, mis compañeros y mi inspiración.'},{titulo:'Unidos aun en la distancia',img:foto(26),texto:'El deseo de mamá para sus próximos capítulos.'}];
Object.assign(c.final,{titulo:'Los amo, cachorros',imagen:portada(30),sinopsis:'La carta de mamá y un espacio para contarle lo que sintieron al recorrer esta historia.',preguntas:['¿Qué recuerdo de esta historia les hizo sonreír más?','¿Qué le agradecen hoy a mamá?','¿Qué significa para ustedes tenerse como hermanos?','¿Qué sueño o meta les gustaría compartir con la familia?','¿Qué les gustaría decirle a mamá después de este regalo?'],carta:()=>carta});
c.creditos=[['De','Mamá'],['Para','OsDa · Le\'Mole · Ganzito · Emichango'],['Nuestra historia','Mi póker de reyes'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Paisajes de apoyo','Pexels · imágenes simbólicas'],['Dedicatoria','Gracias por ser la razón de que hoy siga de pie.']];
c.postCreditos={imagen:foto(30),etiqueta:'UN ÚLTIMO ABRAZO DE MAMÁ',texto:'Aunque cada uno siga su camino, permanezcan unidos.',anuncio:'Los amo, cachorros',subtitulo:'Mi mente. Mi fuerza. Mi corazón. Mi alegría.',sorpresa:'Gracias por ser mis hijos y mis compañeros de vida. Con amor, Mamá.'};
})();
