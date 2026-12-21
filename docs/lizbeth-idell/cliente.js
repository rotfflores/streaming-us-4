(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
const tracks=[['Can’t Help Falling in Love — Elvis Presley','cant-help-falling-in-love'],['Just The Way You Are — Bruno Mars','just-the-way-you-are'],['You & I — One Direction','you-and-i'],['Lover — Taylor Swift','lover']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}-climax.mp3`}));
Object.assign(c.pareja,{nombreA:'Idell',nombreB:'Lizbeth',nombreCompletoA:'Idell Castro',nombreCompletoB:'Lizbeth I. Moreira',apodos:['Mi amor','Mi lugar favorito'],apodo:'Mi amor',fechaInicio:'',anioInicio:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'',viajes:[],dificiles:[],anecdota:'Cada mirada, cada risa compartida y cada momento nos trajeron hasta aquí. Eres mi hogar, mi paz y mi lugar favorito en el mundo.',culpableAnecdota:2,gustosB:['Recuerdos','Abrazos','Navidades','Sueños','Vida juntas'],suenos:['Compartir el resto de la vida','Celebrar incontables Navidades y Años Nuevos','Acompañarnos en cada cumpleaños'],mensajeFinal:'Eres mi presente y el único futuro que imagino. Te amo con toda mi alma, hoy y siempre. Idell Castro'});
Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(10),perfilPareja:foto(23),t0:foto(1),t1:foto(10),t2:foto(12),t3:foto(28),t4:foto(3),t5:foto(20),t6:foto(26),t7:foto(15),final:foto(23),puzzle:foto(10),puzzle2:foto(23),postCreditos:foto(15)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:tracks[0].src,videoFinal:'assets/video/nosotras.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'amor',passwordAliases:[],pistaPassword:'Lo que guardo en mi pecho por ti. Cuatro letras.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'525627013850',email:'',endpoint:''});
Object.assign(c.sitio,{titulo:'El único futuro que imagino',url:'https://streaming-us-4.rotfstudio.com/lizbeth-idell/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, ternura y una vida juntas',heroTag:'UNA HISTORIA SOLO PARA LIZBETH',heroTop:'Mi presente. Mi futuro. Tú.',sinopsis:'Lizbeth, eres mi hogar, mi paz y mi lugar favorito en el mundo. Cada mirada nos trajo hasta aquí; hoy quiero compartirlo todo contigo. Cuatro películas y una serie con todo mi amor. — Idell',generos:['Romance','Nuestra historia','Para siempre'],filaRecomendada:'Recuerdos que quiero guardar contigo'});
const scene=([n,...texto])=>typeof n==='number'?{img:foto(n),texto}:n.startsWith('video:')?{video:`assets/video/recuerdo-${n.slice(6)}.mp4`,poster:`assets/video/recuerdo-${n.slice(6)}-poster.webp`,texto}:n.startsWith('v:')?{video:`assets/ambiente/${n.slice(2)}.mp4`,poster:`assets/ambiente/${n.slice(2)}-poster.webp`,texto}:{img:`assets/ambiente/${n}.webp`,texto};
const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:104,musica:track.src,cancion:track.titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','Lizbeth I. Moreira'],['Con todo mi amor','Idell Castro'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
c.temporadas=[
film(0,'Cada mirada nos trajo hasta aquí',1,tracks[0],'La dulce nostalgia de mirar atrás: nuestras risas, los abrazos y el camino que hoy lleva tu nombre.',[
 [1,'A veces me detengo a mirar hacia atrás.','Y una dulce nostalgia me llena el pecho.'],
 ['bosque','Pienso en cómo empezamos.','En cada mirada que fue acercándonos.'],
 [4,'En cada risa compartida.','En esos instantes que todavía me hacen sonreír.'],
 ['lago','No hace falta recordar una fecha','para sentir lo mucho que significas para mí.'],
 [8,'Cada momento nos trajo hasta aquí.','A este presente que me emociona compartir contigo.'],
 ['v:olas','Quise hacerle un lugar a lo que siento.','Convertir mi ternura en un regalo para ti.'],
 [13,'Lizbeth, mira cuánto cariño cabe','en una fotografía de nosotras.'],
 ['estrellas','Esta historia empieza con una certeza:','me hace feliz que seas parte de mi vida.']]),
film(1,'Mi hogar tiene tu nombre',10,tracks[1],'Has transformado mis días. Una película para agradecer la paz, la cercanía y la alegría de estar contigo.',[
 [10,'Has transformado mis días, Lizbeth.','Te has vuelto mi lugar favorito en el mundo.'],
 ['lago','Cuando digo hogar, pienso en ti.','En la paz que encuentro a tu lado.'],
 [16,'En el cariño que vive en lo sencillo.','En una mirada que me hace sentir cerca.'],
 ['bosque','Gracias por formar parte de mis días.','Por inspirar esta ternura que llevo dentro.'],
 [24,'Quiero que te sientas amada','también cuando no encuentre las palabras.'],
 ['video:02','Hasta los ratitos de descanso juntas','se convierten en recuerdos que quiero guardar.'],
 [2,'Quiero agradecerte sin esperar una ocasión.','Decirte que compartir contigo me importa.'],
 ['atardecer','Si estas palabras pudieran abrazarte,','te quedarías un momento entre mis brazos.']]),
film(2,'Todas las Navidades contigo',12,tracks[2],'Navidades, Años Nuevos y cumpleaños: mi deseo de estar presente en cada celebración de tu vida.',[
 [12,'Quiero que celebremos juntas','incontables Navidades.'],
 ['estrellas','Que las luces de diciembre nos encuentren','con motivos para volver a abrazarnos.'],
 [21,'Que brindemos por muchos Años Nuevos.','Que cada comienzo tenga un poquito de nosotras.'],
 ['v:puesta-de-sol','No sé cuántas vueltas dará la vida.','Sí sé con quién deseo compartirlas.'],
 [11,'Que no haya un cumpleaños','en el que falte mi cariño para ti.'],
 ['cumbre','Quiero recordarte lo maravillosa que eres.','Celebrar tu vida, tus alegrías y tus sueños.'],
 [23,'Y que también los días sin festejo','nos encuentren cuidando lo que sentimos.'],
 ['lago','Porque mi deseo no cabe en una fecha.','Quiero una vida entera para quererte.']]),
film(3,'El único futuro que imagino',28,tracks[3],'No quiero guardarme nada: de los días cotidianos a nuestros sueños más grandes, lo deseo todo contigo.',[
 [28,'Hoy tengo la certeza de lo que quiero:','pasar el resto de mi vida a tu lado.'],
 ['montanas','Deseo compartirlo absolutamente todo.','Lo cotidiano y lo que todavía soñamos.'],
 [27,'Lo sencillo de una tarde juntas.','La emoción de descubrir un paisaje.'],
 ['video:01','Quiero más caminos contigo.','Más recuerdos que algún día volvamos a mirar.'],
 [18,'Que nuestras metas tengan compañía.','Que sepamos escucharnos al imaginar el mañana.'],
 ['v:olas','Que no nos falten ganas de cuidarnos.','Ni ternura cuando el día se vuelva largo.'],
 [15,'Mi mayor anhelo es caminar juntas por siempre.','Que tu corazón sienta este mismo deseo.'],
 ['estrellas','Eres mi presente, Lizbeth.','Y el único futuro que imagino.']]),
{num:4,tipo:'serie',titulo:'Todo lo que quiero vivir contigo',anio:2026,clasificacion:'TP',imagen:foto(3),musica:tracks[0].src,cancion:tracks[0].titulo,sinopsis:'Tres episodios de ternura, gratitud y deseos: las palabras que quiero que siempre encuentres al volver a este regalo.',creditos:[['Para','Lizbeth I. Moreira'],['De','Idell Castro'],['Nuestra historia continúa','Juntas, hoy y siempre']],episodios:[
 ep('La ternura que guardo en mi pecho','Una forma de decirte lo que siento y de hacerte llegar todo mi cariño.',tracks[0],[
  [3,'Lizbeth, el amor con quien quiero','y deseo pasar el resto de mi vida.'],
  ['bosque','Si estás leyendo estas palabras,','es porque quiero que sientas cuánto te amo.'],
  [9,'Que encuentres ternura en cada línea.','Un pedacito de lo que guardo en mi pecho.'],
  ['cascada','Quiero aprender a expresarlo más seguido.','Que mi amor se note en cómo te acompaño.'],
  [14,'Escuchar tus alegrías, tus ideas, tus días.','Darte tiempo y atención de verdad.'],
  ['atardecer','No quiero guardarme nada de este cariño.','Hoy deseo compartirlo contigo.'],
  [17,'Este regalo tiene una destinataria: tú.','Y un deseo: que te sientas profundamente amada.']]),
 ep('Gracias por este presente','La gratitud por lo vivido y el deseo de seguir cuidando los detalles que nos acercan.',tracks[1],[
  [5,'Gracias por los momentos que compartimos.','Por la historia que hoy puedo mirar con ternura.'],
  ['lago','No quiero acostumbrarme a lo bonito','hasta dejar de agradecerlo.'],
  [19,'Quiero seguir riendo contigo.','Hacer espacio para lo que nos alegra.'],
  ['montanas','Y cuando algo nos cueste,','deseo que sepamos hablar con paciencia.'],
  [20,'Que encontremos refugio en el respeto.','En escucharnos sin dejar de ser nosotras.'],
  ['v:puesta-de-sol','Que el amor también viva en los detalles.','En estar presentes, en preguntarnos cómo estamos.'],
  [25,'Gracias por ser mi hogar y mi paz.','Gracias por inspirar mis ganas de un mañana juntas.']]),
 ep('Un para siempre, un día a la vez','Nuestros sueños más grandes empiezan con el deseo de compartir el siguiente día.',tracks[3],[
  [6,'Cuando imagino una vida contigo,','pienso en mucho más que grandes momentos.'],
  ['bosque','Pienso en compartir los días sencillos.','En elegirnos con cariño en lo cotidiano.'],
  [7,'En cuidar lo que nos hace bien.','En acompañar el crecimiento de cada una.'],
  ['cumbre','Sueño con metas que podamos conversar,','con planes que construyamos entre las dos.'],
  [22,'Con más abrazos, nuevas fotografías','y muchas razones para celebrar tu vida.'],
  ['estrellas','Ojalá tu corazón lata al ritmo del mío.','Ojalá compartamos este deseo de caminar juntas.'],
  [26,'Te amo con toda mi alma.','Hoy y siempre. — Idell Castro']])]}];
c.extras=[{titulo:'Nuestra dulce nostalgia',img:foto(1),texto:'Cada mirada, cada risa, cada momento que nos trajo hasta aquí.'},{titulo:'Mi hogar, mi paz',img:foto(10),texto:'Te has convertido en mi lugar favorito en el mundo.'},{titulo:'Incontables Navidades',img:foto(12),texto:'Deseo que sigamos celebrando juntas.'},{titulo:'Una vida contigo',img:foto(28),texto:'De los días sencillos a nuestros sueños más grandes.'}];
const carta=[
 'Lizbeth I. Moreira, el amor con quien quiero y deseo pasar el resto de mi vida:',
 'Si estás leyendo estas líneas y recibiendo este presente es porque quiero que sientas en cada palabra todo el amor y la ternura que guardo en mi pecho por ti.',
 'A veces me detengo a mirar hacia atrás y me invade una dulce nostalgia al recordar cómo empezamos, cada mirada, cada risa compartida y cada momento que nos trajo hasta aquí.',
 'Has transformado mis días y te has convertido en mi hogar, en mi paz y en mi lugar favorito en el mundo.',
 'Hoy, más que nunca, tengo la certeza de lo que quiero para mi futuro: deseo pasar el resto de mi vida a tu lado. Quiero que celebremos juntas incontables Navidades, que brindemos por muchos Años Nuevos abrazadas y que no haya un solo cumpleaños en el que yo no esté ahí para recordarte lo maravillosa que eres. No quiero guardarme nada; deseo compartirlo absolutamente todo contigo, desde los días más simples y cotidianos hasta nuestros sueños más grandes.',
 'Mi mayor anhelo es que, al leer esto, tu corazón lata al mismo ritmo que el mío y sientas exactamente este mismo deseo de caminar juntas por siempre.',
 'Eres mi presente y el único futuro que imagino.',
 'Te amo con toda mi alma, hoy y siempre.',
 'Idell Castro'
].join('\n\n');
c.final={titulo:'Lizbeth, hoy y siempre',imagen:foto(23),sinopsis:'Cinco preguntas para ti, la carta de Idell y nuestros dos videos completos.',preguntas:['¿Qué sentiste al recorrer este regalo?','¿Qué recuerdo nuestro te hace sonreír al mirar atrás?','¿Qué es lo que más te gusta de compartir nuestros días?','¿Qué sueño te ilusiona que construyamos juntas?','¿Qué te gustaría decirme después de leer mi carta?'],carta:()=>carta};
c.creditos=[['Para','Lizbeth I. Moreira'],['Con todo mi amor','Idell Castro'],['Nuestra banda sonora','Elvis Presley · Bruno Mars · One Direction · Taylor Swift'],['Nuestra historia','Las miradas, las risas y todos los momentos compartidos'],['Nuestro próximo capítulo','Una vida juntas']];
c.postCreditos={imagen:foto(15),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Mi presente y el único futuro que imagino.',anuncio:'Lizbeth, quiero compartirlo todo contigo.',subtitulo:'Te amo con toda mi alma, hoy y siempre.',sorpresa:'Que vengan más Navidades, más Años Nuevos, más cumpleaños y muchos días sencillos. Mi deseo es caminar juntas por siempre. Con todo mi amor, Idell.'};
})();
