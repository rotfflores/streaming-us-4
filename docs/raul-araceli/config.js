/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Araceli, de Raúl
   Paquete Nuestra Temporada ($149): 8 películas, 2 series (3 episodios c/u) y 3 juegos
   como retos (Trivia, Código secreto, Ordena la historia). Sin juegos arcade.
   Pedido: Envía Raúl, recibe Araceli (su esposa). Aniversario: 23 de diciembre de 2000.
   Historia: "Cumplimos 26 años de casados". Contraseña: 231200.
   Canciones del cliente (desde su clímax): Unchained Melody (Ghost), Perfect (Ed Sheeran)
   y El Navajo Azul (instrumental). Relleno: canciones en inglés del proyecto original.
   19 fotos del cliente (cada una una vez) + fotos de Unsplash (st-*) y videos de relleno
   hechos con fotos de Unsplash (kb-*).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Raúl",
    nombreB: "Araceli",
    apodos: ["Mi esposa"],
    fechaInicio: "2000-12-23",
    aniosManual: 26,
    ciudad: "",
    primeraCita: "",
    cancion: "Unchained Melody",
    artista: "The Righteous Brothers",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu mirada", "Cómo cuidas de nuestro hogar", "Tus abrazos"],
    suenos: ["Seguir recorriendo caminos juntos", "Muchos aniversarios más", "Llegar a viejitos tomados de la mano"],
    mensajeFinal: "Cumplimos 26 años de casados, y te volvería a elegir mil veces más. Feliz aniversario, Araceli. Te amo. ❤️"
  };
  P.anioInicio = 2000;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "231200";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: "assets/fotos/perfil-araceli.webp?v=1",
    perfilPareja: "assets/fotos/perfil-pareja.webp?v=1",
    t0: fo("p01"), t1: fo("p10"), t2: fo("p17"), t3: fo("p04"),
    t4: fo("p13"), t5: fo("p07"), t6: fo("st-mayor8"), t7: fo("p11"),
    final: fo("p03"),
    puzzle: fo("p01"),
    puzzle2: "",
    postCreditos: "assets/video/v/corazon.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3";
  const tr = (n, c) => ({ musica: A(n), cancion: c });
  const UM = "Unchained Melody · The Righteous Brothers", PF = "Perfect · Ed Sheeran", NA = "El Navajo Azul (instrumental)",
        JW = "Just the Way You Are · Bruno Mars", PH = "Photograph · Ed Sheeran", LO = "Lover · Taylor Swift",
        TY = "A Thousand Years · Christina Perri", YI = "You & I · One Direction", CH = "Can't Help Falling in Love · Elvis Presley";
  const T = {
    unchained: tr("unchained", UM), unchained2: tr("unchained2", UM), unchained3: tr("unchained3", UM),
    perfect: tr("perfect", PF), perfect2: tr("perfect2", PF),
    navajo: tr("navajo", NA), navajo2: tr("navajo2", NA),
    justway: tr("justway", JW), justway2: tr("justway-2", JW),
    photograph: tr("photograph", PH), photograph2: tr("photograph-2", PH),
    lover: tr("lover", LO), thousand: tr("thousand", TY), thousand2: tr("thousand-2", TY),
    youandi: tr("youandi", YI), falling: tr("falling", CH)
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.unchained.musica, T.perfect.musica, T.navajo.musica, T.thousand.musica],
    canciones: [UM, PF, NA, TY, JW, PH, YI, CH, LO],
    musica: "",
    videoFinal: "assets/video/v/final.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "231200",
    pistaPassword: "El día de nuestra boda (DDMMAA)",
    estreno: ""
  };

  const notificacion = { whatsapp: "525535181691", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor",
    heroTag: "UNA PRODUCCIÓN DE RAÚL",
    heroTop: "26 años de casados",
    sinopsis: `Cumplimos 26 años de casados. ` +
              `8 películas y 2 series de nuestra historia, solo para ti, ${P.nombreB}.`,
    estrenoTexto: `8 películas y 2 series originales para ti, ${P.nombreB}`,
    generos: ["Romance", "Aniversario", "Basada en hechos reales"],
    filaRecomendada: "Para Araceli, con amor",
    perfilParejaNombre: "Raúl"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const cred = (...extra) => [["Protagonizada por", "Araceli"], ...extra, ["Dirección", "Raúl"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 4,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, descripcion, duracion: dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const ep = (titulo, track, descripcion, escenas, recompensa) => ({ titulo, descripcion, duracion: dur(escenas), escenas, ...track, recompensa });

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "26 Años de Casados", T.unchained, fo("p01"),
      "Un 23 de diciembre de 2000 nos casamos. Hoy cumplimos 26 años de casados y esta película es para ti, Araceli.",
      "Cumplimos 26 años de casados.", [
        V("titulo", "Araceli:", "esta película es para ti."),
        Fv("p01", "Cumplimos 26 años", "de casados."),
        V("anios", "26 años", "de casados."),
        Fv("p03", "R y A:", "dos iniciales, una sola historia."),
        Fv("st-anillo1", "Un anillo, una promesa,", "y la cumplimos cada día."),
        Fv("p02", "Desde el principio supe", "que eras tú."),
        V("fecha", "23 de diciembre de 2000:", "el día que dijimos sí."),
        Fv("p19", "26 años después", "sigues siendo mi lugar favorito."),
        Fv("st-manos1", "Tomados de la mano", "en cada paso."),
        V("teamo", "Te amo, Araceli. ❤️")
      ], {
        interaccion: {
          tipo: "quiz", titulo: "Trivia: nuestro aniversario",
          pregunta: "¿Cuántos años de casados cumplimos este 23 de diciembre?",
          opciones: ["26 años", "20 años", "30 años"], correcta: 0,
          ok: "¡Exacto, Araceli! 26 años de casados, y por muchos más. ❤️"
        },
        recompensa: "Una cena de aniversario, solo tú y yo 🥂"
      }),

    peli(1, "Perfecta", T.perfect, fo("p10"),
      "Después de 26 años te sigo viendo igual que el primer día: perfecta para mí.",
      "Eres perfecta para mí.", [
        V("perfecta", "Eres perfecta", "para mí."),
        Fv("p10", "Te miro", "y me sigo enamorando."),
        Fv("p05", "Cualquier comida contigo", "sabe mejor."),
        Fv("st-baile2", "Bailar contigo", "sigue siendo mi plan favorito."),
        Fv("p18", "Mi persona favorita", "en cada lugar."),
        V("mirada", "Tu mirada", "me sigue desarmando."),
        Fv("p09", "Contigo hasta un concierto", "se vuelve una aventura. 😂"),
        Fv("st-mayor4", "Así quiero seguir:", "riendo a tu lado."),
        Fv("st-rosa1", "Eres la flor", "más bonita de mi vida."),
        V("sonrisa", "Tu sonrisa", "es mi lugar favorito.")
      ], { recompensa: "Un ramo de flores, solo porque sí 🌹" }),

    peli(2, "Nuestro Baile", T.navajo, fo("p17"),
      "Hay melodías que se quedan para siempre. Como la nuestra, que llevamos 26 años bailando.",
      "Nuestro baile, nuestra canción.", [
        V("baile", "Nuestro baile,", "nuestra canción."),
        Fv("p17", "Siempre de gala", "para celebrar la vida."),
        Fv("st-baile1", "En cualquier rincón", "bailaría contigo."),
        Fv("p06", "Bajo las luces", "todo brilla más contigo."),
        Fv("st-baile3", "26 años", "y seguimos bailando."),
        Fv("st-cena1", "Nuestras cenas,", "nuestras pláticas."),
        V("kb-velas", "Las noches contigo", "son las más bonitas."),
        Fv("st-cena3", "Brindo por ti", "y por todo lo que somos."),
        V("noches", "Nuestras noches", "son las más bonitas.")
      ], { recompensa: "Un baile, aquí y ahora 💃" }),

    peli(3, "Contigo a Donde Sea", T.thousand, fo("p04"),
      "Cascadas, pueblos, calles empedradas y miradores: cada camino es mejor si vas conmigo.",
      "Contigo, a donde sea.", [
        V("viajes", "Contigo,", "a donde sea."),
        Fv("p04", "Abrazados frente a la cascada,", "el mundo se detuvo."),
        Fv("p08", "Cada calle que caminamos juntos", "es un recuerdo."),
        Fv("p11", "Abrazarte en cualquier lugar", "es volver a casa."),
        Fv("st-pueblo2", "Pueblos llenos de color", "como nuestra vida."),
        Fv("p16", "Lugares que nos dejan sin palabras,", "y tú a mi lado."),
        V("kb-pueblo", "Y muchos caminos", "más por recorrer."),
        Fv("p14", "Mirar el paisaje", "y saber que lo mejor eres tú."),
        Fv("st-atard3", "Contigo cada viaje", "es una historia."),
        V("juntos", "Juntos", "en todo.")
      ], {
        interaccion: {
          tipo: "codigo", modo: "fecha", titulo: "Código secreto: nuestra boda",
          pregunta: "¿Qué día nos casamos? Escribe la fecha (día, mes y año).",
          placeholder: "DDMMAA", respuestas: ["231200", "23122000"],
          pista: "Diciembre de 2000… a unos días de Navidad.",
          ok: "¡23 de diciembre de 2000! El día que dijimos sí. ❤️"
        },
        max: 110,
        recompensa: "Un viaje juntos, tú eliges el destino ✈️"
      }),

    peli(4, "La Vida Que Construimos", T.justway, fo("p13"),
      "26 años construyendo un hogar, un equipo y una vida juntos. Lo mejor que hice fue hacerlo contigo.",
      "Todo lo que hemos construido juntos.", [
        V("hogar", "Contigo me siento", "en casa."),
        Fv("p13", "Cada viaje en familia", "es un tesoro."),
        Fv("st-mayor2", "Un hogar se construye", "con paciencia y amor."),
        Fv("p12", "Hasta en el camino", "nos la pasamos bien."),
        Fv("st-manos3", "En las buenas y en las malas,", "siempre juntos."),
        V("familia", "Nuestra familia,", "mi mayor tesoro."),
        Fv("st-cena2", "Gracias por llenar la casa", "de amor."),
        Fv("st-mayor9", "Lo que tenemos", "lo construimos los dos."),
        V("esposa", "Mi esposa,", "mi compañera.")
      ], { recompensa: "Un día en familia, tú eliges el plan 🏡" }),

    peli(5, "Cada Diciembre Contigo", T.photograph, fo("p07"),
      "Diciembre es nuestro mes: luces, Navidad y el aniversario del día en que nos casamos.",
      "Diciembre es nuestro mes.", [
        V("navidad", "Cada Navidad", "es mejor contigo."),
        Fv("p07", "Las luces de diciembre", "brillan más a tu lado."),
        V("aniversario", "¡Feliz aniversario,", "mi amor!"),
        Fv("st-aniv2", "Brindo por nosotros", "y por todo lo que vivimos."),
        Fv("st-aniv3", "Flores para la mujer", "que llena mi vida de alegría."),
        V("kb-rosas", "26 diciembres", "contigo."),
        Fv("st-rosa3", "Y todos los diciembres", "que nos faltan."),
        V("fotos", "Cada foto contigo", "la guardo en el alma."),
        Fv("st-cena4", "Celebrar contigo", "es mi tradición favorita."),
        V("corazon", "Mi corazón", "es tuyo.")
      ], { max: 110, recompensa: "Una noche de pastel y recuerdos 🎂" }),

    peli(6, "Llegar a Viejitos", T.youandi, fo("st-mayor8"),
      "Nuestra meta más bonita: seguir juntos muchos años más y llegar a viejitos tomados de la mano.",
      "Quiero llegar a viejitos contigo.", [
        V("viejitos", "Y quiero llegar", "a viejitos contigo."),
        Fv("st-mayor1", "Sentarnos a ver el mar", "como el primer día."),
        V("kb-mayores", "Caminar juntos", "toda la vida."),
        Fv("st-mayor3", "Seguir paseando", "de tu brazo."),
        Fv("st-mayor5", "Reírnos de todo", "como siempre."),
        Fv("st-manos2", "Tu mano en la mía,", "siempre."),
        Fv("st-mayor8", "Abrazarte igual", "dentro de muchos años."),
        V("metas", "Lo mejor", "está por venir."),
        Fv("st-mayor11", "Tú y yo,", "contra todo."),
        V("siempre", "Contigo", "siempre.")
      ], { max: 105, recompensa: "Un paseo tomados de la mano 👫" }),

    peli(7, "Gracias", T.falling, fo("p11"),
      "Todo lo que te agradezco, Araceli: 26 años de amor, de paciencia y de vida juntos.",
      "Todo lo que quiero agradecerte.", [
        V("gracias", "Gracias", "por estos 26 años."),
        Fv("p15", "Gracias por tu fuerza", "y tu alegría."),
        Fv("st-manos4", "Gracias por caminar", "a mi lado."),
        Fv("st-mayor7", "Gracias por tu paciencia", "y tu cariño."),
        Fv("st-anillo2", "Gracias por decirme que sí", "aquel 23 de diciembre."),
        Fv("st-atard5", "Gracias por quedarte", "en lo bueno y en lo difícil."),
        V("eligiendo", "26 años después,", "te sigo eligiendo."),
        V("kb-atardecer", "No puedo evitar", "enamorarme de ti."),
        Fv("st-atard7", "Gracias por ser", "mi esposa.")
      ], {
        interaccion: {
          tipo: "ordenar", titulo: "Ordena la historia",
          eventos: [
            "Un 23 de diciembre de 2000 nos casamos,",
            "construimos un hogar juntos,",
            "recorrimos muchos caminos de la mano",
            "y hoy cumplimos 26 años de casados. ❤️"
          ],
          ok: "¡Historia completa! Así es nuestra historia, Araceli."
        },
        recompensa: "Un desayuno en la cama ☕"
      }),

    /* =================== SERIES =================== */
    {
      num: 8, tipo: "serie", titulo: "Lo Que Siento", anio: 2026, clasificacion: "TP",
      imagen: fo("st-abrazo1"), ...T.perfect2, top10: false,
      sinopsis: "Lo que eres para mí, lo que te necesito y la canción que es nuestra, en tres episodios.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [PF, UM, NA].join(" · ")]),
      episodios: [
        ep("Mi Esposa", T.perfect2, "Lo que significa para mí que seas mi esposa.", [
          V("esposa", "Mi esposa,", "mi compañera."),
          Fv("st-anillo4", "Dos anillos,", "una sola vida."),
          Fv("st-abrazo1", "Tus abrazos", "lo arreglan todo."),
          Fv("st-manos5", "Contigo todo", "tiene sentido."),
          Fv("st-aniv4", "26 años y mi corazón", "sigue siendo tuyo."),
          V("teamo", "Te amo,", "Araceli. ❤️")
        ], "Una playlist con nuestras canciones 🎧"),
        ep("Te Necesito", T.unchained2, "Lo que siento cuando estás cerca.", [
          V("necesito", "Te necesito,", "mi amor."),
          Fv("st-atard2", "El tiempo pasa", "y te quiero más."),
          Fv("st-abrazo2", "Cuando estás cerca,", "el mundo se detiene."),
          Fv("st-beso1", "Tus besos", "siguen siendo mi debilidad."),
          Fv("st-atard4", "No quiero estar", "en otro lugar."),
          V("beso", "Un beso tuyo", "y todo está bien.")
        ], "Un beso largo, sin prisa 💋"),
        ep("Nuestra Canción", T.navajo2, "Las cosas pequeñas que nos hacen felices.", [
          V("sonrisa", "Tu sonrisa", "es mi lugar favorito."),
          Fv("st-carta1", "Te escribiría", "una carta cada día."),
          Fv("st-pueblo3", "Pasear contigo", "sin prisa."),
          Fv("st-abrazo3", "Tu mano en mi brazo,", "mi lugar seguro."),
          Fv("st-carta3", "Mi corazón", "colgado de ti."),
          V("continuara", "Esta historia", "continúa…")
        ], "Una tarde de café y pláticas ☕")
      ]
    },
    {
      num: 9, tipo: "serie", titulo: "Para Toda la Vida", anio: 2026, clasificacion: "TP",
      imagen: fo("st-abrazo4"), ...T.thousand2, top10: false,
      sinopsis: "Lo que admiro de ti, lo que soñamos juntos y lo que siempre será. El último capítulo antes del final.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [TY, PH, UM].join(" · ")]),
      episodios: [
        ep("Lo Que Admiro de Ti", T.thousand2, "Todo lo que admiro de ti.", [
          V("mirada", "Tu mirada", "me desarma."),
          Fv("st-rosa4", "Admiro tu ternura", "y tu fuerza."),
          Fv("st-abrazo4", "Tu manera de cuidar", "a quienes amas."),
          Fv("st-carta4", "Tus detalles", "que nadie más ve."),
          Fv("st-pueblo4", "Y tu alegría,", "que llena cualquier lugar."),
          V("perfecta", "Eres perfecta", "para mí.")
        ], "Una tarde de risas, tú eliges el plan 😄"),
        ep("Nuestras Metas", T.photograph2, "Todo lo que soñamos juntos.", [
          V("metas", "Lo mejor", "está por venir."),
          Fv("st-anillo5", "Muchos aniversarios", "más a tu lado."),
          Fv("st-beso2", "Seguir enamorados", "como el primer día."),
          Fv("st-carta5", "Seguir escribiendo", "nuestra historia."),
          Fv("st-abrazo5", "Y abrazarte", "toda la vida."),
          V("viejitos", "Y quiero llegar", "a viejitos contigo.")
        ], "Una cena para planear nuestros sueños 🥂"),
        ep("Para Toda la Vida", T.unchained3, "El final de esta serie y lo que siempre será.", [
          Fv("st-anillo6", "26 años", "y te volvería a elegir."),
          Fv("st-carta6", "Mil veces", "te diría que sí."),
          V("mil", "Te amaré", "mil años más."),
          V("siempre", "Contigo", "siempre."),
          V("teamo", "Te amo,", "Araceli. ❤️"),
          V("final", "26 años contigo y por muchos más…", "Ahora te toca a ti: ve a El Final. ❤️")
        ], "Ya puedes ver: EL FINAL 🔴")
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-araceli"), texto: "El papel protagónico siempre fue tuyo, Araceli. Desde el 23 de diciembre de 2000." },
    { titulo: "Reparto", img: fo("p03"), texto: "Raúl y Araceli: el mejor elenco, 26 años juntos." },
    { titulo: "Locaciones", img: fo("p16"), texto: "Cascadas, pueblos, miradores, cenas y cada lugar donde fuimos felices." },
    { titulo: "Banda sonora", img: fo("st-atard5"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("st-carta6"), texto: "Hay escenas que solo existen para nosotros. Y así se quedan." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: "Después de 8 películas y 2 series, la protagonista toma la palabra. En este final, tú escribes el guion.",
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál es tu recuerdo favorito de estos 26 años?",
      "¿Qué canción de este regalo te recuerda más a mí?",
      "¿Qué sueño quieres que cumplamos juntos?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Araceli:

Llegaste al final del catálogo, pero no de lo que siento.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu recuerdo favorito de estos 26 años: ${r[1]}. Yo también lo guardo en el corazón.

La canción que te recuerda a mí: ${r[2]}.
Y el sueño que quieres cumplir: ${r[3]}. Lo vamos a cumplir juntos.

${P.mensajeFinal}

Con todo mi corazón,
Raúl`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Raúl"],
    ["Protagonizada por", "Araceli"],
    ["Dirección", "Raúl"],
    ["Guion", "Escrito con todo el corazón"],
    ["Banda sonora", "The Righteous Brothers · Ed Sheeran · El Navajo Azul · Christina Perri · Bruno Mars · One Direction · Elvis Presley"],
    ["Canciones", M.canciones.join(" · ")],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Araceli, por 26 años de casados."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Araceli. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Araceli… 26 años después, te sigo eligiendo.",
    anuncio: "Próximamente",
    subtitulo: "Muchos aniversarios más, juntos.",
    sorpresa: "Feliz aniversario. Te amo. ❤️"
  };

  // Paquete de $149: los 3 juegos van como retos (Trivia, Código secreto, Ordena); sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
