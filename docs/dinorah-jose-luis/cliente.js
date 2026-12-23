/* Dinorah para José Luis · Nuestro capítulo, paquete 79 · Cumpleaños. */
(() => {
 const c=window.TDN,A='Dinorah',B='José Luis';
 const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
 const ambiente=n=>({img:`assets/ambiente/${n}.mp4`,poster:`assets/ambiente/${n}.webp`});
 const tracks=[['Llegaste tú — Adriana Lucía','llegaste-tu'],['Te Amo','te-amo'],['Desde Hoy — Duelo','desde-hoy'],['El Amor Más Grande del Planeta — Fievre Looka','el-amor-mas-grande']].map(([titulo,slug])=>({titulo,src:`assets/audio/${slug}-climax.mp3`}));
 const historia='Feliz cumpleaños, mi amor. Que Diosito te cuide y bendiga muchos años más a mi lado, mi príncipe.';
 const familia='Nuestro matrimonio, nuestros hijos y nuestro nieto: el amor que hemos hecho familia.';
 Object.assign(c.pareja,{nombreA:A,nombreB:B,nombreCompletoA:A,nombreCompletoB:B,apodo:'Mi príncipe',apodos:['Mi amor','Mi príncipe'],fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',aniversario:'',ciudad:'',primeraCita:'',cancion:tracks[3].titulo,artista:'Fievre Looka',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:[],suenos:['Compartir muchos años más juntos','Cuidar nuestro matrimonio con amor y paciencia','Disfrutar de nuestros hijos y nuestro nieto'],mensajeFinal:`${historia}\n\n${familia}`});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(24),perfilPareja:foto(1),t0:foto(1),t1:foto(21),t2:foto(22),t3:foto(16),t4:foto(28),t5:foto(20),t6:foto(23),t7:foto(30),final:portada(1),puzzle:foto(21),puzzle2:foto(1),postCreditos:foto(16)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/feliz-cumple-jose-luis.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,password:'1ec4ed037766aa181d8840ad04b9fc6e195fd37dedc04c98a5767a67d3758ece',pistaPassword:'Tu primer nombre, sin acento.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'528135702341',email:'',endpoint:''});
 Object.assign(c.sitio,{titulo:'Muchos años más a tu lado',url:'https://streaming-us-4.rotfstudio.com/dinorah-jose-luis/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor y familia',heroTag:'EXCLUSIVO PARA JOSÉ LUIS',heroTop:'Dinorah presenta · Feliz cumpleaños, mi príncipe',sinopsis:'Hoy celebro tu vida y el amor que hemos hecho familia. Nuestro matrimonio, nuestros hijos y nuestro nieto tienen un lugar en esta historia. Que Diosito te cuide y nos regale muchos años más juntos, mi príncipe.',generos:['Tu cumpleaños','Nuestro matrimonio','Nuestra familia'],filaRecomendada:'Todo lo que quiero decirte'});
 const scene=(m,texto)=>m===null?{texto:texto.join('\n')}:typeof m==='number'?{img:foto(m),poster:foto(m),texto}:typeof m==='string'?{img:`assets/ambiente/${m}.webp`,texto}:{...m,texto};
 const scenes=rows=>rows.map(([m,...t])=>scene(m,t));
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para',B],['Con todo mi amor',A],['Celebramos','Tu cumpleaños'],['Banda sonora',track.titulo]],episodios:[{titulo,duracion:88,descripcion:sinopsis,escenas:scenes(rows),interaccion:null,recompensa:''}]});
 c.temporadas=[
  film(0,'Feliz cumpleaños, mi príncipe',1,tracks[0],'Una celebración de tu vida y de la alegría de compartirla contigo. Dinorah tiene un deseo: muchos años más a tu lado.',[
   [1,'José Luis, hoy celebro tu vida.','Feliz cumpleaños, mi amor.'],
   [3,'Quiero que sientas en cada recuerdo','lo mucho que significas para mí.'],
   ['cielo','Que Diosito te cuide y te bendiga.','Que nunca te falten salud, paz y amor.'],
   [4,'Me alegra compartir mi camino contigo.','Seguir pudiendo decirte: mi príncipe.'],
   [6,'Hoy quiero darte las gracias','por ser parte de mi vida.'],
   [ambiente('atardecer'),'Mi deseo para ti en tu cumpleaños es sencillo:','muchos años más contigo, a mi lado.'],
   [9,'Que sigamos encontrando razones','para sonreír y abrazarnos.'],
   [null,'Esta historia es mi forma de decirte:','te amo y me alegra que existas. — Dinorah']]),
  film(1,'El sí que seguimos eligiendo',21,tracks[1],'Nuestro matrimonio contado desde el cariño: agradecer lo que compartimos y desear seguir cuidando este nosotros.',[
   [21,'Nuestro matrimonio es parte','de la historia que llevo en el corazón.'],
   [8,'Hoy celebro al hombre que amo','y la vida que compartimos.'],
   [null,'Quiero seguir eligiéndote','con ternura, respeto y compañía.'],
   [13,'Que nunca nos falten las ganas','de escucharnos y estar cerca.'],
   [17,'Gracias por compartir conmigo','este camino que llamamos nosotros.'],
   [ambiente('olas'),'Deseo cuidar nuestro amor en lo sencillo:','en las palabras y en los pequeños gestos.'],
   [27,'No quiero dejar para después','lo que hoy puedo decirte: te amo.'],
   [null,'José Luis, mi príncipe,','quiero seguir caminando a tu lado.']]),
  film(2,'El amor que hicimos familia',22,tracks[3],'Matrimonio, hijos y nieto. La familia que ocupa un lugar tan grande en el corazón de Dinorah y José Luis.',[
   [20,'Nuestro amor también tiene','un nombre precioso: familia.'],
   [22,'Nuestro matrimonio, nuestros hijos','y nuestro nieto son parte de lo que celebro.'],
   [null,'Gracias por ser parte de esta historia','que compartimos con tanto cariño.'],
   [23,'Nuestro nieto nos regala','otra manera de sentir el amor.'],
   [24,'Deseo que nuestros hijos siempre encuentren','cariño y compañía en nosotros.'],
   ['horizonte','Quiero seguir cuidando los momentos','que nos reúnen y nos acercan.'],
   [30,'Que la salud nos permita disfrutar','muchos días más con nuestra familia.'],
   [null,'Mi amor, qué bonito poder celebrar tu vida','y todo este amor que nos une.']]),
  film(3,'Muchos años más a tu lado',16,tracks[2],'Un deseo de cumpleaños que mira hacia adelante: salud, compañía y tiempo para seguir amándonos.',[
   [16,'Mi príncipe, hoy quiero pedirle a Diosito','que te cuide siempre.'],
   [2,'Que nos regale tiempo para compartir','y motivos nuevos para sonreír.'],
   [7,'Me ilusiona seguir haciendo planes contigo.','Disfrutar del presente, sin dejar de soñar.'],
   [ambiente('atardecer'),'Deseo que nos acompañemos con paciencia,','también cuando un día sea complicado.'],
   [11,'Quiero que sigamos buscando momentos','para nosotros y para nuestra familia.'],
   [28,'Que cada cumpleaños nos encuentre','con ganas de seguir eligiéndonos.'],
   [null,'No necesito saber todo lo que vendrá.','Hoy sé cuánto deseo vivirlo a tu lado.'],
   [null,historia,'Con todo mi amor, Dinorah.']]),
  {num:4,tipo:'serie',titulo:'Mi vida contigo',anio:2026,clasificacion:'TP',imagen:portada(28),musica:tracks[1].src,cancion:tracks[1].titulo,sinopsis:'Tres capítulos de gratitud, cariño y sueños para seguir escribiendo nuestra historia en familia.',creditos:[['Para',B],['Con todo mi amor',A]],episodios:[
   {titulo:'Gracias por nuestro nosotros',descripcion:'Lo que quiero agradecerte en este cumpleaños.',duracion:66,musica:tracks[0].src,cancion:tracks[0].titulo,interaccion:null,escenas:scenes([
    [5,'Gracias por los momentos compartidos,','por cada recuerdo que hoy puedo mirar.'],
    [10,'Por formar parte de mi vida','y de esta historia que tanto quiero.'],
    [12,'Por las ocasiones en que podemos','sentarnos juntos y disfrutar de estar cerca.'],
    [ambiente('olas'),'Quiero aprender a agradecerte cada día,','sin esperar una ocasión especial.'],
    [19,'Que mi cariño se note','en mi manera de acompañarte.'],
    [null,'Hoy, en tu cumpleaños, te lo digo otra vez:','gracias por nuestro nosotros.']])},
   {titulo:'Te amo en lo cotidiano',descripcion:'El amor que quiero expresar con presencia y pequeños detalles.',duracion:66,musica:tracks[1].src,cancion:tracks[1].titulo,interaccion:null,escenas:scenes([
    [14,'Te amo también en los días sencillos,','cuando solo quiero tenerte cerca.'],
    [18,'Deseo que siempre podamos hablarnos','con cariño y escucharnos de verdad.'],
    [null,'Que un abrazo sea una forma','de recordarte que cuentas conmigo.'],
    [29,'Quiero que mi amor sea compañía,','tiempo para ti y ganas de cuidarnos.'],
    ['cielo','Que lo que sentimos encuentre','un lugar en nuestros gestos de cada día.'],
    [null,'José Luis, mi amor,','qué bonito seguir diciéndote: mi príncipe.']])},
   {titulo:'Lo que aún sueño contigo',descripcion:'Muchos años más, nuestro matrimonio y tiempo con nuestros hijos y nuestro nieto.',duracion:66,musica:tracks[3].src,cancion:tracks[3].titulo,interaccion:null,escenas:scenes([
    [15,'Sueño con muchos años más','compartiendo la vida contigo.'],
    [25,'Con seguir disfrutando de nuestra familia,','de nuestros hijos y nuestro nieto.'],
    [ambiente('atardecer'),'Quiero que hagamos espacio','para nuevos planes y momentos juntos.'],
    [26,'Que sigamos celebrando cumpleaños','con amor, salud y compañía.'],
    [null,'Mi deseo es cuidar lo que tenemos','y seguir construyendo un futuro compartido.'],
    [null,'Que Diosito te bendiga muchos años más','a mi lado, mi príncipe. — Dinorah']])}
  ]}
 ];
 c.extras=[{titulo:'Mi deseo para ti',img:foto(1),texto:historia},{titulo:'Nuestra familia',img:foto(22),texto:familia},{titulo:'Lo que sueño contigo',img:foto(28),texto:'Cuidar nuestro matrimonio y disfrutar de muchos años más con nuestros hijos y nuestro nieto.'}];
 Object.assign(c.final,{titulo:'Mi príncipe, esta carta es para ti',imagen:portada(1),sinopsis:'Una carta de cumpleaños de Dinorah y un espacio para compartir lo que sientes.',preguntas:['¿Qué sentiste al ver este regalo de cumpleaños?','¿Qué recuerdo de nuestro matrimonio guardas con más cariño?','¿Qué disfrutas más de nuestra familia, nuestros hijos y nuestro nieto?','¿Qué sueño te gustaría que compartiéramos en esta nueva vuelta al sol?','¿Qué te gustaría decirme después de ver nuestra historia?'],carta:()=>`José Luis, mi amor:\n\n${historia}\n\nHoy quiero celebrar tu vida y recordarte lo mucho que significas para mí. Mirar estas fotos es volver a sentir cariño por nuestro nosotros, por nuestro matrimonio y por la familia que compartimos. Nuestros hijos y nuestro nieto tienen un lugar enorme en mi corazón, igual que tú.\n\nGracias por los momentos que forman nuestra historia. Quiero seguir agradeciendo tu presencia con palabras, pero también con tiempo, atención y pequeños gestos de amor. Que nunca se me olvide decirte cuánto te amo.\n\nLe pido a Diosito que te dé salud, paz y muchas alegrías. Que nos permita seguir disfrutando de nuestra familia y nos regale muchos años más para acompañarnos.\n\nMe ilusiona seguir cuidando nuestro matrimonio, hacer planes contigo y encontrar momentos para escucharnos, abrazarnos y sonreír. Mi deseo es que sigamos construyendo un futuro con cariño y paciencia.\n\nFeliz cumpleaños, mi príncipe. Que esta nueva vuelta al sol te recuerde cuánto amor hay para ti. Yo quiero seguir aquí, a tu lado.\n\nCon todo mi amor,\nDinorah`});
 c.creditos=[['Para',B],['Con todo mi amor',A],['Celebramos','Tu cumpleaños, mi príncipe'],['Nuestra historia','Matrimonio, hijos y nieto'],['Mi deseo','Que Diosito te cuide y bendiga muchos años más a mi lado'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['','Nuestro amor sigue escribiendo su historia']];
 c.postCreditos={imagen:foto(16),etiqueta:'MUCHOS AÑOS MÁS JUNTOS',texto:'José Luis, mi príncipe, quiero seguir celebrando la vida contigo.',anuncio:'Feliz cumpleaños, mi amor.',subtitulo:'Nuestro matrimonio, nuestros hijos y nuestro nieto: todo un mundo de amor.',sorpresa:historia};
})();
