(() => {
const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
const tracks=[{titulo:'Bendita Tu Luz — Maná',src:'assets/audio/bendita-tu-luz-climax.mp3'},{titulo:'Tu canción especial',src:'assets/audio/tu-cancion-especial-climax.mp3'}];
Object.assign(c.pareja,{nombreA:'Con todo mi corazón',nombreB:'Emauz',nombreCompletoA:'',nombreCompletoB:'Emauz',apodos:['Para ti','Chamaquito'],apodo:'Chamaquito',fechaInicio:'',anioInicio:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'Maná',viajes:[],dificiles:[],anecdota:'Conocerte ha sido uno de los regalos más bonitos. Gracias a Dios y a la vida por haberte puesto en mi camino.',culpableAnecdota:2,gustosB:[],suenos:['Seguir compartiendo momentos','Cuidar este cariño','Acompañar tus metas'],mensajeFinal:'Emauz, chamaquito: te quiero con todo mi corazón. Eres y siempre serás una persona sumamente especial para mí. Gracias por llenar de luz muchos de mis días.'});
Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(2),perfilPareja:foto(1),t0:foto(1),t1:foto(5),t2:foto(9),t3:foto(11),t4:foto(14),t5:foto(10),t6:foto(6),t7:foto(16),final:foto(6),puzzle:foto(1),puzzle2:foto(5),postCreditos:foto(6)});
Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:Array.from({length:8},(_,i)=>tracks[i%2].src),canciones:Array.from({length:8},(_,i)=>tracks[i%2].titulo),musica:tracks[0].src,videoFinal:'assets/video/bendita-luz.mp4',audioRemitente:''});
Object.assign(c.acceso,{demo:false,password:'chamaquito',passwordAliases:[],pistaPassword:'Ese apodo cariñoso con el que te digo.',estreno:''});
Object.assign(c.notificacion,{whatsapp:'525667781556',email:'',endpoint:''});
Object.assign(c.sitio,{titulo:'Bendita la luz de encontrarte',url:'https://streaming-us-4.rotfstudio.com/emauz/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Cariño, gratitud y luz',heroTag:'UNA DEDICATORIA PARA EMAUZ',heroTop:'Para ti, chamaquito',sinopsis:'Conocerte ha sido uno de los regalos más bonitos. Cuatro películas y una serie para decirte cuánto te quiero y agradecer la luz que trajiste a mis días.',generos:['Romance','Gratitud','Momentos especiales'],filaRecomendada:'Las pequeñas formas de quererte'});
const scene=([n,...texto])=>typeof n==='number'?{img:foto(n),texto}:['olas','atardecer'].includes(n)?{video:`assets/ambiente/${n}.mp4`,poster:`assets/ambiente/${n}.webp`,texto}:{img:`assets/ambiente/${n}.webp`,texto};
const ep=(titulo,descripcion,k,rows)=>({titulo,descripcion,duracion:104,musica:tracks[k].src,cancion:tracks[k].titulo,escenas:rows.map(scene),interaccion:null,recompensa:''});
const film=(num,titulo,n,k,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:tracks[k].src,cancion:tracks[k].titulo,top10:num===0,sinopsis,creditos:[['Para','Emauz, mi chamaquito'],['Con cariño','Con todo mi corazón'],['Banda sonora',tracks[k].titulo]],episodios:[ep(titulo,sinopsis,k,rows)]});
c.temporadas=[
film(0,'El regalo de encontrarte',1,0,'Hay personas que llegan y llenan de luz nuestros días. Tú eres una de ellas.',[
['atardecer','Hay encuentros que se vuelven un regalo.','El tuyo es uno de los más bonitos de mi vida.'],
[1,'Emauz, quiero decirte algo muy sencillo:','te quiero con todo mi corazón.'],
['bosque','A veces las palabras se quedan cortas','cuando alguien significa tanto.'],
[2,'Tú eres una persona sumamente especial para mí.','Quería que hoy pudieras sentirlo.'],
['estrellas','Doy gracias a Dios y a la vida','por haberte puesto en mi camino.'],
[3,'También en los detalles sencillos','encuentro motivos para sonreír.'],
['montanas','Este regalo nace de mi cariño,','de la gratitud de haberte conocido.'],
['cumbre','Chamaquito, qué bonito coincidir contigo.','Qué bonito poder dedicarte estas palabras.']]),
film(1,'La luz que trajiste a mis días',5,1,'Una dedicatoria a esa alegría que inspira tu presencia.',[
[4,'Quise guardar aquí pequeños detalles.','Cosas que vuelven cercanas nuestras fotografías.'],
['lago','Desde que llegaste, muchos de mis días','tienen una luz que agradezco.'],
[5,'Me alegra poder compartir contigo','este pedacito de lo que siento.'],
['cascada','Hay una ternura especial','en pensar en alguien con tanto cariño.'],
[6,'Chamaquito, estas imágenes tienen un lugar','en este regalo hecho para ti.'],
['bosque','Deseo que encuentres aquí un abrazo','cada vez que vuelvas a verlo.'],
['estrellas','Que recuerdes cuánto vales para mí.','Que sientas lo especial que eres.'],
['cumbre','Gracias por iluminar tantos días.','Gracias por ser tú, Emauz.']]),
film(2,'Gracias a Dios y a la vida',9,0,'Un agradecimiento por el regalo de haberte encontrado.',[
[7,'A veces una fotografía basta','para despertar una sonrisa.'],
['montanas','Hoy quiero detenerme un momento','y agradecer todo lo bonito que siento.'],
[8,'No hace falta una fecha marcada','para decirte que eres especial.'],
['bosque','Gracias a Dios por nuestros caminos.','Gracias a la vida por este encuentro.'],
[9,'Quiero cuidar los detalles','que hacen tan bonito este cariño.'],
['lago','No dar por hecho tu presencia.','Encontrar palabras para agradecerla.'],
['cascada','Que el cariño se note en mi atención,','en escuchar y en estar presente.'],
['estrellas','Conocerte ha sido un regalo precioso.','Eso es lo que hoy quería recordarte.']]),
film(3,'Lo que deseo para ti',11,1,'Deseos de calma, alegría y caminos que te acerquen a tus sueños.',[
[10,'Emauz, deseo que tengas muchos motivos','para sentirte feliz y orgulloso de ti.'],
['cumbre','Que tus metas encuentren su camino.','Que no te falten ganas de intentarlo.'],
[11,'Que puedas ser tú con tranquilidad,','con la certeza de que eres valioso.'],
['bosque','Me gustaría acompañarte con respeto,','escuchando lo que sueñas y necesitas.'],
[12,'Que haya espacio para disfrutar','los detalles sencillos de cada día.'],
['lago','Sueño con seguir compartiendo momentos,','con crear recuerdos que nos hagan sonreír.'],
['estrellas','Estos paisajes son horizontes para imaginar.','Deseos bonitos para lo que pueda venir.'],
['cascada','Chamaquito, deseo cosas lindas para ti.','Hoy y en todos los caminos que elijas.']]),
{num:4,tipo:'serie',titulo:'Chamaquito: pequeñas formas de quererte',anio:2026,clasificacion:'TP',imagen:foto(14),musica:tracks[0].src,cancion:tracks[0].titulo,sinopsis:'Tres episodios de ternura, gratitud y deseos para seguir cuidando este cariño.',creditos:[['Para','Emauz'],['Con todo mi corazón','Para mi chamaquito']],episodios:[
ep('Los detalles que guardo','Una mirada cariñosa a las pequeñas cosas.',0,[
[13,'Hay detalles que merecen quedarse','guardados con mucho cariño.'],
['bosque','No necesito explicar todo lo que siento','para saber que eres importante.'],
[14,'A veces una imagen dice algo sencillo:','qué bonito compartir un momento.'],
['lago','Quiero prestar atención a lo pequeño.','A lo que te alegra y a lo que te hace bien.'],
['cascada','Escucharte con tiempo.','Preguntarte cómo estás.'],
['montanas','Que estas palabras se vuelvan gestos,','y que esos gestos te hagan sentir querido.'],
['estrellas','Emauz, no olvides lo especial que eres.','Tienes un lugar muy bonito en mi corazón.'],
['cumbre','Este episodio guarda una idea sencilla:','quererte también es cuidar los detalles.']]),
ep('Gracias por ser parte de mi camino','La gratitud de habernos encontrado.',1,[
[15,'Hay caminos que miramos con cariño','por las personas que llegan a nuestra vida.'],
['montanas','El tuyo se cruzó con el mío.','Y eso es algo que agradezco profundamente.'],
['bosque','No necesito inventar una historia perfecta','para decirte cuánto valoro conocerte.'],
['lago','Me basta saber lo que siento hoy:','un cariño enorme y mucha gratitud.'],
['cascada','Gracias por inspirar estas palabras.','Por ser parte de tantos pensamientos bonitos.'],
['estrellas','Quisiera que siempre te sientas valorado.','Que tengas espacio para hablar y ser escuchado.'],
['cumbre','Gracias a Dios y a la vida por ti.','Por el regalo de coincidir contigo.'],
['bosque','Chamaquito, este pequeño mundo','está dedicado a ti con todo mi corazón.']]),
ep('Muchos días más de luz','Una invitación a seguir cuidando lo que sentimos.',0,[
[16,'Deseo que sigan llegando días bonitos.','Momentos que podamos guardar con una sonrisa.'],
['olas','Que encontremos tiempo para conversar,','para compartir y para escucharnos.'],
['bosque','Que el cariño tenga paciencia.','Que sepamos expresarlo con respeto.'],
['montanas','Que tus sueños tengan espacio.','Y que podamos celebrar tus pasos.'],
['cascada','Me ilusiona seguir creando recuerdos.','Darles un lugar en nuevas fotografías.'],
['estrellas','Y si algún día necesitas recordar','lo mucho que significas para mí...'],
['cumbre','Aquí estarán estas palabras:','eres y siempre serás alguien muy especial.'],
['lago','Emauz, chamaquito:','te quiero con todo mi corazón.']])]}];
c.extras=[{titulo:'Un regalo bonito',img:foto(1),texto:'Conocerte ha sido uno de los regalos más bonitos.'},{titulo:'Mi chamaquito',img:foto(2),texto:'Emauz, alguien sumamente especial para mí.'},{titulo:'Los pequeños detalles',img:foto(9),texto:'Cariño que quiero cuidar.'},{titulo:'Días de luz',img:foto(6),texto:'Gracias por iluminar muchos de mis días.'}];
const carta=['Emauz, mi chamaquito:',
'Quiero decirte que te quiero con todo mi corazón. Eres y siempre serás una persona sumamente especial para mí, y doy gracias a Dios y a la vida por haberte puesto en mi camino, porque llegaste para llenar de luz muchos de mis días. Conocerte ha sido uno de los regalos más bonitos. 💕',
'Quise preparar este regalo para que pudieras detenerte un ratito y sentir todo el cariño con el que pienso en ti. A veces la vida va deprisa y dejamos palabras bonitas para después. Hoy quería encontrar la manera de decirte lo importante que eres para mí.',
'Cuando miro estas fotografías, pienso en el valor de guardar los detalles. Las sonrisas, la cercanía y las cosas sencillas merecen un espacio. No necesito una ocasión especial para agradecer que estés en mi camino.',
'Gracias a Dios por este encuentro. Gracias a la vida por la oportunidad de conocerte. Me hace bien reconocer lo bonito que siento, detenerme a agradecerlo y compartirlo contigo con sinceridad.',
'Quiero que sepas que eres valioso por quien eres. Deseo que tengas días de calma, que encuentres motivos para sonreír y que puedas acercarte a lo que sueñas. Me gustaría acompañarte escuchando tus ideas y respetando tus propios caminos.',
'También deseo cuidar este cariño en lo cotidiano: preguntar cómo estás, escuchar con atención, tener paciencia y encontrar tiempo para compartir. Me ilusiona que podamos seguir creando momentos que después nos guste recordar.',
'Los paisajes de este regalo son una forma de imaginar horizontes. Son deseos: más días de luz, nuevas sonrisas, oportunidades para agradecer y espacio para todo lo bonito que todavía pueda llegar.',
'Chamaquito, cuando vuelvas a ver estas películas o escuches estas canciones, ojalá sientas un abrazo. Aquí queda guardado algo que quería decirte desde el corazón: conocerte ha sido uno de los regalos más bonitos de mi vida.',
'Emauz, gracias por ser alguien tan especial para mí. Te quiero con todo mi corazón. 💕'].join('\n\n');
c.final={titulo:'Para ti, con todo mi corazón',imagen:foto(6),sinopsis:'Cinco preguntas, una carta y tus fotografías acompañadas de música.',preguntas:['¿Qué sentiste al ver este regalo?','¿Qué momento te hizo sonreír más?','¿Qué detalle te gustaría que sigamos cuidando?','¿Qué sueño o meta te gustaría compartir conmigo?','¿Qué te gustaría decirme después de ver esta dedicatoria?'],carta:()=>carta};
c.creditos=[['Para','Emauz, mi chamaquito'],['Dedicatoria','Con todo mi corazón'],['Banda sonora','Las dos pistas que acompañan este regalo'],['Paisajes','Horizontes simbólicos para imaginar'],['Gracias','A Dios y a la vida por encontrarte']];
c.postCreditos={imagen:foto(6),etiqueta:'TODAVÍA HAY MÁS LUZ',texto:'Chamaquito, qué bonito haberte encontrado.',anuncio:'Más sonrisas. Más momentos. Más luz.',subtitulo:'Te quiero con todo mi corazón.',sorpresa:'Vuelve cuando quieras recordar lo especial que eres para mí. Este regalo guarda mis palabras, nuestras fotografías y el cariño con el que pienso en ti.'};
})();
