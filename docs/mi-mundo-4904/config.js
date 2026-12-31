window.TDN = (() => {
 const img = n => 'assets/'+n+'.webp';
 const tracks = ['assets/perfume.mp3','assets/memoria.mp3'];
 const songs = ['Tu Perfume — Banda MS','Secretos De Mi Memoria — La Arrolladora Banda El Limón'];
 const ep = (titulo,descripcion,k,ids,lines) => ({
   titulo,descripcion,musica:tracks[k],cancion:songs[k],duracion:6+ids.length*8,
   escenas:ids.map((id,i)=>({
    ...(id>100 ? {video:'assets/'+id+'.mp4',poster:img(id)} : {img:img(id)}),
    texto:lines[i].split('|')
   }))
 });
 const films=[
 ep('Mi mundo eres tu','Quise escoger una sola foto para decirte lo que siento. Terminé haciéndote una película.',0,[4,3,16,6,14,31],[
 'mi Mundo, tenía una idea muy sencilla.|Escoger mi foto favorita de ti.',
 'Iba a ser esta, por el rojo y por esa mirada.|Hasta pensé qué te iba a escribir.',
 'Luego apareció esta, con todo ese cielo.|Y me dieron ganas de salir a pasear contigo.',
 'En esta me detuve un buen rato.|Me encanta cómo te queda el pelo así.',
 '¿Ves mi problema? Cada vez que digo «esta es»…|me vuelvo a enamorar de otra.',
 'Así que aquí van todas. Y lo que quería escribirte…|Mi mundo eres tú.'
 ]),
 ep('La que guardaría','Si pudiera guardar algo más que imágenes, empezaría por el sonido de tu risa.',1,[8,9,19,20,25],[
 'Hay un detalle que le falta a esta foto.|Me gustaría poder oírte.',
 'Escuchar cómo empiezas a contar algo…|y cómo cambia tu voz si te da risa.',
 'Hasta le daría un papel a ese peluche.|Seguro que sabe un montón de ti.',
 'Si pudiera guardar un sonido para un día gris…|sería tu risa justo antes de poder hablar.',
 'Esa sería mi favorita.|La foto que tendría que escuchar con los ojos cerrados.'
 ]),
 ep('Café para dos','Una invitación para una mañana sin prisa, con un café y una pregunta pendiente.',0,[4991,27,26,2,22],[
 'Quiero invitarte a desayunar.|Yo pongo el café y tú eliges el pan.',
 'Me gustaría sentarme frente a ti…|y dejar el teléfono boca abajo.',
 'Tengo una pregunta que quiero hacerte con calma.|¿Qué te hace ilusión últimamente?',
 'Quiero saber hasta los detalles.|Sobre todo esos que crees que a nadie le interesan.',
 'Y si se nos enfría el café de tanto platicar…|yo preparo otro.'
 ]),
 ep('Gracias por el color','Un recorrido por los colores de tus fotos y las pequeñas cosas que te agradezco.',1,[15,17,10,28,30],[
 'El azul me recordó algo que quiero agradecerte.|La calma que me da pensar en ti.',
 'Y este rosa tan vivo me hizo sonreír.|Gracias por alegrarme hasta desde una pantalla.',
 'Me gusta esa forma tan tuya de mirar.|Gracias por dejarme conocer un poquito de tu mundo.',
 'Hasta en negro se te nota la luz.|Ojalá te veas así cuando dudes de ti.',
 'Y entre tantas flores, mira dónde acabé mirando.|A ti, como siempre. Gracias por ser tú.'
 ])];
 const series=[
 ep('Una canción en el camino','Mi propuesta para el primer tramo de un paseo juntos.',0,[29,21,13,'lago'],[
 'Tengo un plan para los dos.|Tú eliges la primera canción.',
 'Yo me encargo de aprenderme el coro.|Aunque me salga un poquito desafinado.',
 'Podríamos bajar la ventana y cantar fuerte.|A ver quién se ríe primero.',
 'Y si llegamos a un lugar así…|¿nos quedamos hasta que se esconda el sol?'
 ]),
 ep('Al otro lado del espejo','Unas palabras para esos días en que cuesta reconocer lo que uno vale.',1,[11,1,18,7,5],[
 'Si pudiera dejarte una nota en el espejo…|la pondría justo a la altura de tus ojos.',
 'Diría algo así…|Hoy también mereces que te traten bonito.',
 'Incluso si te falta energía.|Incluso si algo no salió como querías.',
 'Ojalá pueda escucharte esos días…|y preguntarte qué necesitas antes de dar consejos.',
 'Y abajo, en letra chiquita, te dejaría un recordatorio.|Me encantas, mi Mundo.'
 ]),
 ep('A la misma hora mañana','Un deseo para cuando se acabe esta serie y volvamos a la vida de todos los días.',0,['cielo',12,23,4664,24],[
 'Podría pedir un amanecer así de bonito.|Pero tengo un deseo más sencillo.',
 'Quiero tener tiempo para ti.|Y hacerte sentir que me importa cómo te fue.',
 'Quiero celebrar contigo cada paso que des.|Hasta los que solo tú sabes cuánto costaron.',
 'Y cuando caiga la tarde, me encantaría abrazarte…|de esos abrazos que duran un ratito más.',
 'Si me preguntas qué quiero para mañana…|otro ratito contigo, mi Mundo.'
 ])];
 const temporadas=[...films,[...series]].map((x,num)=>{
  const serie=Array.isArray(x), first=serie?x[0]:x;
  return {num,tipo:serie?'serie':'pelicula',titulo:serie?'Planes contigo':x.titulo,
   sinopsis:serie?'Tres deseos para compartir contigo. Un paseo, una nota en el espejo y un abrazo al caer la tarde.':x.descripcion,
   imagen:img([4,9,22,30,24][num]),anio:'',clasificacion:'A',top10:num===0,
   musica:first.musica,cancion:first.cancion,creditos:[['Protagonista','mi Mundo'],['Guion','Con todo mi cariño']],episodios:serie?x:[x]};
 });
 return {
 paquete:{precio:79,peliculas:4,series:1,episodios:3,juegos:1},
 pareja:{nombreA:'',nombreB:'mi Mundo',apodos:['mi Mundo'],apodo:'mi Mundo',viajes:[],anioInicio:'♥'},
 fotos:{hero:img(4),perfilB:img(6),perfilPareja:img(4664),...Object.fromEntries([3,16,19,28,30,8,24,31].map((n,i)=>['t'+i,img(n)])),final:img(31),puzzle:img(9),postCreditos:img(14)},
 media:{intro:'',temporadas:tracks.concat(tracks),canciones:songs.concat(songs),musica:'',videoFinal:'assets/montaje.mp4',audioRemitente:''},
 acceso:{demo:false,password:'mundo',pistaPassword:'La segunda palabra de la película principal.',estreno:''},
 notificacion:{whatsapp:'528713634904',email:'',endpoint:''},
 sitio:{url:'https://streaming-us-4.rotfstudio.com/mi-mundo-4904/',coincidencia:100,clasificacion:'A',clasificacionTexto:'Para todo público',heroTag:'Película original',heroTop:'N.º 1 en mi corazón',sinopsis:films[0].descripcion,estrenoTexto:'4 películas y una serie para mi Mundo',generos:['Romance','Retratos','Dedicatorias'],filaRecomendada:films[0].titulo},
 temporadas,arcades:['memory'],
 extras:[['El título',4,'Dos palabras que me gusta decirte y una frase que quería regalarte.'],['La banda sonora',28,'Dos canciones para escuchar pensando en ti. Una para sonreír y otra para cerrar los ojos.'],['La última toma',31,'Dejé esta sonrisa para el brindis. Por todo lo bonito que te deseo.']].map(([titulo,n,texto])=>({titulo,img:img(n),texto})),
 final:{titulo:'Una carta para mi Mundo',sinopsis:'Antes de abrirla, me encantaría saber qué guardarías de esta historia.',imagen:img(31),
 preguntas:['¿Con qué foto te quedarías?','¿Qué canción pondrías en nuestro paseo?','¿Cuál sería tu desayuno perfecto?','¿Qué sueño te gustaría contarme?','¿Cómo te gustaría que siguiera esta historia?'],
 carta:()=> 'mi Mundo,\n\nEmpecé buscando una foto y acabé imaginando una mañana contigo. Hasta pensé en el pan que escogerías y en todas las cosas que me gustaría preguntarte. Me hace feliz saber que todavía tengo tanto por descubrir de ti.\n\nGracias por inspirarme estas ganas de hacerte sonreír. Quiero aprender a quererte como tú necesitas, a escuchar sin prisa y a hacerte espacio en mis días.\n\nCuando cierres esta pantalla, me encantaría saber qué foto elegiste. Yo todavía no me decido.\n\nTe quiero, mi Mundo.'},
 creditos:[['Protagonista','mi Mundo'],['Música',songs[0]],['Música',songs[1]],['','Gracias por llegar hasta aquí.']],
 postCreditos:{imagen:img(14),etiqueta:'Una última escena',texto:'Me faltó decirte algo…',anuncio:'Te debo un café',subtitulo:'Tú eliges el día.',sorpresa:'Y esta vez quiero guardar una foto de los dos.'}
 };
})();

