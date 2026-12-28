/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Fernando
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a (ella, "Quien te ama"). Recibe: Fernando. Sin aniversario ni historia.
   Contraseña: fernando. 8 fotos del cliente (cada una una sola vez en las escenas; no llegaron videos),
   fotos de relleno de Unsplash (licencia Unsplash) + animaciones hechas para este pedido.
   Canciones del cliente, desde su clímax: Lo Tienes Todo (Julión Álvarez y su Norteño Banda) y
   Ya Borracho (Herencia de Grandes) + Just the Way You Are (Bruno Mars) y A Thousand Years
   (Christina Perri), del proyecto original.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Fernando",
    apodos: ["mi Fernando", "mi amor"],
    fechaInicio: "",
    aniosManual: 0,
    ciudad: "",
    primeraCita: "",
    cancion: "Lo Tienes Todo",
    artista: "Julión Álvarez y su Norteño Banda",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Cómo me cuidas", "Que lo tienes todo"],
    suenos: ["Muchos años más juntos", "Conocer más playas de tu mano", "Llegar a viejitos juntos"],
    mensajeFinal: "Fernando: Dios tenía otros planes para mí, y hasta que llegaste lo entendí. Gracias por tu sonrisa, por cada día a tu lado, por hacerme tan feliz y por ser mi mejor equipo. ¿Qué más puedo pedir, si tú lo tienes todo? Te amo. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=4",
    perfilB: fo("perfil-fernando"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p04"), t1: fo("p05"), t2: fo("p02"),
    t3: fo("p08"), t4: fo("p07"), t5: fo("p01"),
    t6: fo("p06"), t7: fo("p03"),
    final: fo("p06"),
    puzzle: fo("p04"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/todo.mp3",
      "assets/audio/borracho.mp3",
      "assets/audio/justway.mp3",
      "assets/audio/thousand.mp3",
      "assets/audio/todo-2.mp3"
    ],
    canciones: [
      "Lo Tienes Todo · Julión Álvarez y su Norteño Banda",
      "Ya Borracho · Herencia de Grandes",
      "Just the Way You Are · Bruno Mars",
      "A Thousand Years · Christina Perri",
      "Lo Tienes Todo · Julión Álvarez y su Norteño Banda"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

/* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "fernando",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "527443572036", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Dios tenía otros planes para mí… y eras tú. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Fernando.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Basada en una historia real", "Aventura"],
    filaRecomendada: "Para Fernando, con todo mi amor"
  };

/* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Fernando"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Lo Tienes Todo", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "¿Qué más puedo pedir, si tú lo tienes todo?",
      creditos: cred(["Guion", "Nuestra historia real"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Lo Tienes Todo", duracion: 110,
        descripcion: "Todo lo que eres para mí.",
        escenas: [
          V("titulo", "Fernando,", "esta es nuestra historia."),
          Fv("p04", "Desde que llegaste,", "todo tiene sentido."),
          V("planes", "Dios tenía otros planes para mí…", "y hasta que llegaste lo entendí."),
          Fv("st13", "Era nuestro momento,", "y ya nos tocaba ser felices."),
          V("todo", "¿Qué más puedo pedir", "si tú lo tienes todo?"),
          Fv("p06", "Tu sonrisa", "me alegra cualquier día."),
          Fv("st15", "Me gusta andar contigo", "bien tomados de la mano."),
          V("corazon", "Por ti, mi corazón", "ya no me cabe en el pecho."),
          Fv("st11", "Contigo aprendí", "a amar como nunca."),
          V("sonrisa", "Que todo el mundo sepa", "que me tienes enamorada.")
        ],
        recompensa: "Cupón: una cita a solas, tú eliges el lugar 🥂"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Ya Borracho", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Una canción, una llamada y todas las palabras bonitas que tengo para ti.",
      creditos: cred(["Guion", "Todo lo que me enamora de ti"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Ya Borracho", duracion: 110,
        descripcion: "Todo lo que me enamora de ti.",
        escenas: [
          V("borracho", "Una canción", "que me hace pensar en ti."),
          Fv("st10", "Canciones bajo la ventana…", "y todas me hablan de ti. 🎶"),
          Fv("p05", "Me encanta", "lo feliz que me haces."),
          V("llamada", "Contéstame la llamada…", "que te quiero decir algo bonito."),
          Fv("st12", "Las flores no son tan caras…", "pero llevan todo mi cariño. 🌹"),
          Fv("st08", "Si me preguntas qué me enamora,", "necesito horas para contarte."),
          V("enamora", "Me enamora", "todo de ti."),
          Fv("st21", "Contigo me siento", "muy feliz."),
          Fv("st09", "Emocionada", "por tenerte a ti."),
          V("mirandome", "Y que me sigas mirando así,", "como solo tú lo haces. ❤")
        ],
        recompensa: "Cupón: una serenata (o una canción dedicada) cuando tú quieras 🎸"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Frente al Mar", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Sol, arena y tú. Te amo así como eres.",
      creditos: cred(["Guion", "Nuestras escapadas"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Frente al Mar", duracion: 110,
        descripcion: "Tú, yo y el mar.",
        escenas: [
          V("mar", "Tú, yo", "y el mar."),
          Fv("p02", "Nuestra escapada", "frente al mar. 🌊"),
          Fv("st16", "Hay lugares que se vuelven especiales…", "porque estás tú."),
          Fv("p01", "Sol, mar y tú:", "mi combinación favorita. ☀️"),
          V("kb01", "Contigo cualquier lugar", "se vuelve un paraíso."),
          Fv("st18", "Palmeras, arena", "y tu mano en la mía."),
          V("justway", "Te amo", "así como eres."),
          Fv("st01", "Bailar contigo,", "aunque sea en la orilla."),
          Fv("p03", "Quiero muchas fotos más", "como esta, contigo."),
          Fv("st17", "Y ver juntos", "todos los atardeceres.")
        ],
        recompensa: "Cupón: un día de playa, tú y yo 🏖️"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Contigo Hasta el Cielo", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Entre llegadas, salidas y jornadas largas, tú eres mi lugar seguro.",
      creditos: cred(["Guion", "Nuestros días juntos"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Contigo Hasta el Cielo", duracion: 110,
        descripcion: "Nuestros días juntos.",
        escenas: [
          V("avion", "Contigo,", "hasta el cielo."),
          Fv("st06", "Entre llegadas y salidas…", "tú eres mi lugar seguro."),
          Fv("p08", "Hasta en el aeropuerto,", "contigo todo es mejor. ✈️"),
          V("equipo", "Tú y yo", "somos el mejor equipo."),
          Fv("st05", "A donde vaya,", "te llevo conmigo."),
          V("kb03", "Contigo, hasta los días más largos", "valen la pena."),
          Fv("st07", "Arriba de las nubes", "también pienso en ti."),
          V("thousand", "Te amaré", "mil años más."),
          Fv("st14", "Y quiero que esta historia", "dure para siempre."),
          V("gracias", "Gracias", "por llegar a mi vida.")
        ],
        recompensa: "Cupón: un viaje juntos, tú eliges el destino ✈️"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Nuestro Momento", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Lo que siento, nuestros sueños y la promesa de seguir juntos. En 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Lo Que Siento", duracion: 80,
          descripcion: "Lo que guardo en el corazón.",
          escenas: [
            V("beso", "Un beso tuyo", "y todo está bien."),
            Fv("p07", "Tu mirada", "me desarma. 😍"),
            Fv("st02", "Cada abrazo tuyo", "es mi lugar favorito."),
            V("hogar", "Contigo me siento", "en casa."),
            Fv("st04", "Y cada beso", "me enamora más."),
            V("siempre", "Me tienes", "completamente enamorada.")
          ],
          recompensa: "Cupón: un abrazo largo cuando tú quieras 🤗"
        },
        {
          titulo: "Nuestros Sueños", duracion: 80,
          descripcion: "Todo lo que nos falta por vivir.",
          escenas: [
            V("metas", "Lo mejor", "está por venir."),
            Fv("st03", "Quiero seguir viviendo", "aventuras contigo."),
            V("kb02", "Conocer más playas", "de tu mano."),
            Fv("st19", "Más atardeceres", "juntos."),
            V("dias", "Quiero gastar los días de mi vida", "a tu lado."),
            Fv("st20", "Construir juntos", "todo lo que soñamos."),
            V("viejitos", "Quiero llegar", "a viejitos contigo.")
          ],
          recompensa: "Cupón: una tarde para planear juntos nuestros sueños ✨"
        },
        {
          titulo: "Para Siempre", duracion: 80,
          descripcion: "Mi promesa para ti.",
          escenas: [
            V("promesa", "Mi promesa:", "amarte cada día."),
            Fv("st22", "Te elijo hoy,", "mañana y siempre."),
            V("cuidar", "Quiero cuidarte", "toda la vida."),
            V("orgullo", "Orgullosa de ti", "y de todo lo que eres."),
            V("teamo", "Te amo, Fernando.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-fernando"), texto: "Solo había un candidato para el papel principal: Fernando." },
    { titulo: "Locaciones", img: fo("st16"), texto: "El mar, el aeropuerto, nuestras salidas y todos los lugares que nos faltan." },
    { titulo: "Banda sonora", img: fo("st08"), texto: "Lo Tienes Todo · Ya Borracho · Just the Way You Are · A Thousand Years" },
    { titulo: "Escenas eliminadas", img: fo("st18"), texto: "Todas las risas que no cupieron en estas películas 😂." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál es tu recuerdo favorito conmigo?",
      "¿A dónde quieres que vayamos en nuestra próxima escapada?",
      "¿Qué sueño te gustaría que cumpliéramos juntos?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Para Fernando:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu recuerdo favorito conmigo: ${r[1]}. También lo guardo en mi corazón.

Nuestra próxima escapada: ${r[2]}. Ahí te espero.

Y el sueño que quieres cumplir: ${r[3]}. Lo cumpliremos juntos.

${P.mensajeFinal}

Con amor,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Fernando"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Nuestra historia real"],
    ["Banda sonora", "Lo Tienes Todo · Ya Borracho · Just the Way You Are · A Thousand Years"],
    ["Escenas de acción", "Nuestros días de trabajo ✈️"],
    ["Vestuario", "Tú, guapo hasta con uniforme 😎"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Locación favorita", "Frente al mar 🌊"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Fernando, por tenerlo todo."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Fernando. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… nos quedan muchos momentos por vivir.",
    anuncio: "Temporada 5",
    subtitulo: "Más playas, más viajes, más amor. ✨",
    sorpresa: "Te amo, Fernando ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
