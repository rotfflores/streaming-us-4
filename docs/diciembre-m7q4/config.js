window.TDN=(()=>{
const url="https://streaming-us-4.rotfstudio.com/diciembre-m7q4/";
const img=n=>"assets/"+n+".webp";
const tracks=["","Como yo te amo · Gloria Trevi","Piel Canela · Kika Edgar","El hombre que yo amo · Myriam Hernández","Somos novios · Luis Miguel"];
function episodio(titulo,descripcion,portada,m,medios,lineas){
 return {titulo,descripcion,imagen:img(portada),musica:"assets/m"+m+".mp3",cancion:tracks[m],duracion:38,
 escenas:medios.map((n,i)=>({texto:lineas[i],...(!n?{}:String(n).startsWith("c")?{video:"assets/"+n+".mp4"}:{img:img(n)})}))}
}
const peliculas=[
episodio("Dos años y medio","Una velita con un dos y seis meses más de ganas de verte.",3,4,[15,16,12,1,3],[
"Me encontré esta foto y me quedé mirando el dos.",
"Qué fácil se dice que ya pasaron dos años.",
"Y mira, ya llevamos medio año más.",
"Hay fotos donde hasta las luces dicen lo que siento.",
"Pero mi parte favorita sigue siendo vernos así, juntitos."]),
episodio("Gracias, Mario","Lo que quiero que sepas antes de que termine el año.",19,3,[6,17,20,18,19],[
"Mario, hay algo que quiero decirte con calma.",
"A veces te doy las gracias de pasadita y sigo con mi día.",
"Hoy quiero detenerme un poquito.",
"Tu apoyo ha hecho que me sienta acompañada.",
"Y quiero que tú también sepas que puedes contar conmigo."]),
episodio("Esa mirada","Una mesa para dos, un beso y la foto que elegiría guardar.",14,2,[5,22,13,14,"c1"],[
"Te voy a confesar algo, Chocoretito.",
"Me sigue dando ilusión arreglarme para verte.",
"Si me preguntas cuál de estas fotos guardaría…",
"…diría que la del beso.",
"Aunque si me das a escoger, prefiero que me des otro."]),
episodio("Antes de las doce","Un brindis por lo que vivimos y por lo que todavía quiero vivir contigo.",7,1,[11,"s1",9,7,0],[
"Si me toca hacer un brindis, voy a empezar por ti.",
"Por esa alegría que me da saber que te voy a ver.",
"Por cada ratito que sí pudimos compartir.",
"Por otro año de tenernos cerca, mi amor.",
"Y por todas las veces que todavía nos falta decir «un ratito más»."])
];
const capitulos=[
episodio("Una tarde sin reloj","Mi primer deseo para el año que viene es una tarde entera contigo.",8,2,["c4",8,"c3",10,21],[
"Me gustaría que un día dejáramos el reloj en casa.",
"Que hubiera tiempo hasta para escribir en la arena.",
"Y si lo borra el agua, lo volvemos a escribir.",
"Después saldríamos a caminar sin mirar la hora.",
"¿Te imaginas despedirnos hasta que se nos cansen los pies?"]),
episodio("También estoy para ti","Quiero devolverte un poco de todo ese apoyo que me has dado.",2,3,[23,24,"c2",25,2],[
"Me gusta pensar en el año que viene y encontrarte en mis planes.",
"También quiero hacer espacio para los tuyos.",
"Quiero preguntarte cómo te fue y escuchar la respuesta completa.",
"Si un día te pesa algo, déjame estar ahí.",
"De este lado también hay un abrazo para ti, Mario."]),
episodio("Aparta una fecha","Un plan sencillo para empezar a pasar más tiempo juntos.",4,1,["c5",0,"s2",4,0],[
"Podría pedir doce deseos esta noche.",
"Pero sé que se me repetiría uno.",
"Quiero más días contigo, de esos que empiezan sin ningún plan.",
"Así que aquí va mi propuesta, Chocoretito.",
"Escoge un día. Yo aparto la tarde y tú me guardas un beso."])
];
const creditos=[["Para","Chocoretito"],["Nuestra historia","Dos años y medio juntos"]];
const temporadas=[...peliculas.map(p=>({tipo:"pelicula",titulo:p.titulo,sinopsis:p.descripcion,imagen:p.imagen,cancion:p.cancion,episodios:[p]})),
{tipo:"serie",titulo:"Más tiempo contigo",sinopsis:"Tres deseos para el año que empieza. El último necesita una respuesta tuya.",imagen:img(4),episodios:capitulos,cancion:capitulos.map(e=>e.cancion).join(" · ")}].map((s,i)=>({...s,num:i+1,anio:"Fin de año",creditos}));
return {pareja:{nombreB:"Chocoretito",nombreA:"",ciudad:"",viajes:[]},temporadas,creditos:[...creditos,...tracks.slice(1).map(t=>["Banda sonora",t]),["","Mario, gracias por estar a mi lado."]],
fotos:{hero:img(3),perfilB:img(19),perfilPareja:img(2),t0:img(1),t1:img(7),t2:img(4),t3:img(14),t4:img(19),t5:img(3)},
acceso:{password:"chocoretito",pistaPassword:"El apodo con el que te dedico este regalo."},notificacion:{whatsapp:"522224874900"},arcades:["memory"],
media:{videoFinal:"assets/final.mp4",temporadas:{3:"assets/m4.mp3"}},
sitio:{url,estrenoTexto:"4 películas y una serie para Chocoretito",clasificacion:"TP",clasificacionTexto:"Para ver juntos",coincidencia:100,generos:["Romance","Recuerdos"],heroTag:"Especial de fin de año",heroTop:"Dos años y medio",sinopsis:"Chocoretito, antes de las doce quiero darte las gracias por todo tu apoyo y pedirte algo para el año que viene.",filaRecomendada:peliculas[0].titulo},
extras:["Un beso","Un ratito más","En la arena"].map((titulo,i)=>({titulo,img:img("v"+(i+1)),video:"assets/full"+(i+1)+".mp4",texto:"Video completo"})),
final:{titulo:"Ahora te toca a ti",imagen:img(1),sinopsis:"Yo ya te conté mi deseo. ¿Qué te gustaría vivir conmigo?",preguntas:["¿Qué foto de los dos te hace sonreír?","¿Qué momento de estos dos años y medio repetirías?","¿Cómo puedo apoyarte mejor este año?","¿Qué tarde nos apartamos para vernos?","¿Qué pedirías para nosotros a medianoche?"],
carta:r=>"Mi Chocoretito,\n\nMe quedo con tu deseo para los dos, «"+r[4]+"». Me encantaría que dentro de un año volviéramos a leerlo juntos.\n\nMario, gracias por todo el apoyo que me has dado. No sé si alcanzas a imaginar lo mucho que significa para mí saber que cuento contigo. Quiero que sientas esa misma tranquilidad conmigo.\n\nYa son dos años y medio y todavía me quedo con ganas de verte otro ratito. Ojalá este año nos regalemos más de esos ratitos, incluso un martes cualquiera.\n\nFeliz Año Nuevo, mi amor. Te amo."},
postCreditos:{imagen:img(7),etiqueta:"Después de medianoche",texto:"Chocoretito, me queda un deseo…",anuncio:"Otra tarde juntos",subtitulo:"Tú eliges el día.",sorpresa:"Vale por un abrazo que dure todo lo que tú quieras."}};
})();
