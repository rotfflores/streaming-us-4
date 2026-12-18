/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Antonio
   Paquete Nuestra Temporada ($149): 8 películas, 2 series (3 episodios c/u) y 3 juegos
   como retos (Trivia, Código secreto, Ordena la historia). Sin juegos arcade.
   Envía: Betzabet. Recibe: Antonio (su novio; la clienta aclaró el 17/12 que ella regala). Aniversario: n/a. Contraseña: betzabet.
   Historia (literal, película 0): "Eres mi más linda coincidencia ❤️". El resto sale de sus
   fotos (noches de fiesta, el fútbol, paseos a la montaña, al lago y a la iglesia, selfies
   frente al espejo y en el muro de neón) y de sentimientos, agradecimientos y metas, sin
   inventar fechas, lugares ni anécdotas.
   Canciones del cliente, cada una desde su clímax: Mi Sorpresa Fuiste Tú y Salió a la
   Perfección (Calibre 50), No Te Esperaba (Grupo Arriesgado) y Vibra Perfecta (Julión Álvarez).
   42 fotos y 1 video del cliente (cada uno una sola vez; assets/fotos/o = foto completa sobre
   fondo difuminado) + fotos de relleno de Unsplash (licencia Unsplash) + animaciones del pedido.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Betzabet",
    nombreB: "Antonio",
    apodos: ["mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "",
    primeraCita: "",
    cancion: "Mi Sorpresa Fuiste Tú",
    artista: "Calibre 50",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus abrazos", "Tus besos", "Que seas mi mismo equipo"],
    suenos: ["Seguir creciendo juntos", "Conocer muchos lugares contigo", "Construir un futuro juntos"],
    mensajeFinal: "Antonio, eres mi más linda coincidencia. Gracias por llegar sin avisar y quedarte en mi corazón. Te amo. ❤️"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=2",
    perfilB: "assets/fotos/perfil-antonio-pareja.webp?v=1",
    perfilPareja: "assets/fotos/perfil-pareja.webp?v=2",
    t0: fo("p25"), t1: fo("p23"), t2: fo("p09"), t3: fo("p41"),
    t4: fo("p07"), t5: fo("p14"), t6: fo("p08"), t7: fo("p06"),
    final: fo("p40"),
    puzzle: fo("p11"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3";
  const tr = (n, c) => ({ musica: A(n), cancion: c });
  const SORP = "Mi Sorpresa Fuiste Tú", PERF = "Salió a la Perfección",
        ESP = "No Te Esperaba", VIB = "Vibra Perfecta";
  const T = {
    sorpresa: tr("sorpresa", SORP), sorpresa2: tr("sorpresa2", SORP), sorpresa3: tr("sorpresa3", SORP),
    perfeccion: tr("perfeccion", PERF), perfeccion2: tr("perfeccion2", PERF), perfeccion3: tr("perfeccion3", PERF),
    esperaba: tr("esperaba", ESP), esperaba2: tr("esperaba2", ESP), esperaba3: tr("esperaba3", ESP),
    vibra: tr("vibra", VIB), vibra2: tr("vibra2", VIB), vibra3: tr("vibra3", VIB)
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.sorpresa.musica, T.perfeccion.musica, T.esperaba.musica, T.vibra.musica],
    canciones: [SORP, PERF, ESP, VIB],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "betzabet",
    pistaPassword: "El nombre de quien te ama",
    estreno: ""
  };

  const notificacion = { whatsapp: "528128689580", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor",
    heroTag: "UNA PRODUCCIÓN DE BETZABET",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Eres mi más linda coincidencia ❤️ ` +
              `8 películas y 2 series de nuestra historia, solo para ti, ${P.nombreB}.`,
    estrenoTexto: `8 películas y 2 series originales para ti, ${P.nombreB}`,
    generos: ["Romance", "Basada en hechos reales"],
    filaRecomendada: "Para Antonio, con amor",
    perfilParejaNombre: "Betzabet"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const cred = (...extra) => [["Protagonizada por", "Antonio"], ...extra, ["Dirección", "Betzabet"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 4,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, descripcion, duracion: dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const ep = (titulo, track, descripcion, escenas, recompensa) => ({ titulo, descripcion, duracion: dur(escenas), escenas, ...track, recompensa });

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "Mi Más Linda Coincidencia", T.sorpresa, fo("p25"),
      "Eres mi más linda coincidencia ❤️ La historia de cómo la vida nos cruzó, contada como una película.",
      "Eres mi más linda coincidencia ❤️", [
        V("titulo", "Antonio:", "esta película es para ti."),
        Fv("p25", "De todas las casualidades de la vida,", "la más bonita fuiste tú."),
        V("coincidencia", "Eres mi más linda coincidencia ❤️"),
        Fv("p11", "No lo planeé, no lo busqué…", "y aun así llegaste tú."),
        Fv("st-pl-camina", "Dicen que nada pasa por casualidad;", "yo digo que la vida sabía lo que hacía."),
        Fv("p15", "Coincidir contigo", "es lo más bonito que me ha pasado."),
        V("sorpresa", "Mi sorpresa", "fuiste tú."),
        Fv("p36", "Desde que estás en mi vida,", "cada día tiene un motivo para sonreír."),
        Fv("p19", "Gracias por cruzarte en mi camino,", "Antonio."),
        V("teamo", "Te amo, Antonio.", "Con todo lo que soy.")
      ], {
        interaccion: {
          tipo: "quiz", titulo: "Trivia: lo que eres para mí",
          pregunta: "Según esta película, ¿qué eres para mí?",
          opciones: ["Mi más linda coincidencia", "Una casualidad más", "Es un secreto"], correcta: 0,
          ok: "¡Eso eres, Antonio! Mi más linda coincidencia. ❤️"
        },
        recompensa: "Cupón: una cita sorpresa, yo la planeo 💖"
      }),

    peli(1, "Salió a la Perfección", T.perfeccion, fo("p23"),
      "Noches especiales, abrazos y miradas. Contigo todo sale a la perfección.",
      "Contigo todo salió a la perfección.", [
        V("perfeccion", "Contigo todo", "salió a la perfección."),
        Fv("p23", "Tan guapo,", "que me robas el aliento."),
        Fv("st-ce-copas", "Brindo por ti", "y por todo lo que somos."),
        Fv("p40", "A tu lado,", "hasta los días comunes son perfectos."),
        Fv("p38", "Tu sonrisa", "es mi mejor plan."),
        Fv("st-e10", "Bajo las luces,", "solo te veo a ti."),
        Fv("p22", "Tus manos en las mías,", "justo donde deben estar."),
        V("unico", "Algo único", "y hermoso contigo."),
        Fv("p30", "Así de felices", "quiero vernos siempre."),
        Fv("st-pl-baile", "Si la vida es un baile,", "lo quiero bailar contigo.")
      ], { recompensa: "Cupón: una noche de baile, solo tú y yo 💃" }),

    peli(2, "No Te Esperaba", T.esperaba, fo("p09"),
      "Noches de fiesta, abrazos bajo el cielo y un amor que llegó sin avisar.",
      "No te esperaba, y llegaste a cambiarlo todo.", [
        V("esperaba", "No te esperaba,", "y llegaste a cambiarlo todo."),
        Fv("p01", "Noches de fiesta", "y tú, brillando más que todos."),
        Fv("p02", "Contigo cualquier noche", "se vuelve especial."),
        Fv("st-e11", "Bajo el cielo de la noche,", "abrazados."),
        Fv("p09", "Llegaste sin avisar", "y te quedaste en mi corazón."),
        V("vid-abrazo", "Abrazarte así,", "como si el mundo se detuviera."),
        Fv("p37", "Tus abrazos", "son mi lugar seguro."),
        V("noches", "Nuestras noches", "son las más bonitas."),
        Fv("p04", "Cada camino", "es mejor a tu lado."),
        Fv("st-st05", "No sabía que te buscaba", "hasta que te encontré.")
      ], { recompensa: "Cupón: una noche bajo las estrellas 🌙" }),

    peli(3, "Vibra Perfecta", T.vibra, fo("p41"),
      "Selfies frente al espejo, luces de colores y una conexión que se siente. Tú y yo: vibra perfecta.",
      "Tú y yo: vibra perfecta.", [
        V("vibra", "Tú y yo:", "vibra perfecta."),
        Fv("p41", "Entre luces de colores,", "tú eres mi favorito."),
        Fv("p10", "Nuestras fotos en el espejo", "dicen todo sin palabras."),
        Fv("p17", "Lado a lado,", "así me gusta estar."),
        Fv("p18", "Contigo hasta una foto sencilla", "se vuelve un recuerdo bonito."),
        Fv("p42", "Hacemos el mejor equipo,", "en todo."),
        Fv("p33", "Entre flores,", "el más guapo eres tú."),
        Fv("p34", "Tú y yo", "en el mismo cuadro, siempre."),
        Fv("st-pe-foquitos", "Lo nuestro tiene", "una luz especial."),
        V("juntos", "Juntos", "en todo.")
      ], {
        interaccion: {
          tipo: "codigo", modo: "texto", titulo: "Código secreto: lo que eres para mí",
          pregunta: "Escribe la palabra secreta: eres mi más linda…",
          placeholder: "Escribe la palabra", respuestas: ["coincidencia", "mi mas linda coincidencia", "mas linda coincidencia"],
          pista: "Está en la primera película.",
          ok: "¡Coincidencia! La más linda de mi vida. ❤️"
        },
        recompensa: "Cupón: una sesión de fotos juntos, tú eliges el lugar 📸"
      }),

    peli(4, "El Mismo Equipo", T.sorpresa2, fo("p07"),
      "Camisetas, partidos y celebraciones. Hasta en el fútbol, tú y yo somos el mismo equipo.",
      "Hasta en el fútbol, somos el mismo equipo.", [
        V("pasion", "Hasta en el fútbol", "somos el mismo equipo."),
        Fv("p03", "Cada quien con su camiseta,", "pero el corazón es uno solo."),
        Fv("p07", "Contigo cada partido", "se disfruta el doble."),
        Fv("st-e29", "Bajo las luces del estadio,", "tú eres mi mejor jugada."),
        Fv("p20", "Mi aficionado", "favorito."),
        Fv("p27", "Gane o pierda el equipo,", "contigo yo siempre gano."),
        V("cancha", "Bajo las luces,", "tú y yo."),
        Fv("p05", "Un beso tuyo", "vale más que cualquier campeonato."),
        Fv("p21", "Celebrar contigo", "es lo mejor."),
        V("cumple", "Cada año a tu lado", "es un regalo.")
      ], { recompensa: "Cupón: ir juntos al próximo partido ⚽" }),

    peli(5, "Mil Aventuras", T.perfeccion2, fo("p14"),
      "Montañas, el lago, caminos y lugares por conocer. Cualquier lugar se vuelve aventura si vamos juntos.",
      "Cualquier lugar contigo es aventura.", [
        V("aventuras", "Todas mis aventuras", "contigo."),
        Fv("p14", "Frente a la montaña,", "lo más grande es lo que siento."),
        Fv("p31", "Contigo cualquier camino", "vale la pena."),
        Fv("st-rd-arboles", "Que nunca nos falten", "kilómetros juntos."),
        Fv("p29", "A la orilla del lago,", "tomados de la mano."),
        Fv("p13", "Un día de sol", "y tu compañía: no necesito más."),
        Fv("p39", "Bajo el cielo azul,", "recargada en ti."),
        Fv("p24", "Cada lugar que visitamos", "se queda en mi corazón."),
        Fv("st-pe-bici", "Y todos los lugares que nos faltan,", "también."),
        V("viajes", "Contigo,", "a donde sea.")
      ], { recompensa: "Cupón: una escapada juntos, tú eliges el destino 🗺️" }),

    peli(6, "Tus Besos", T.esperaba2, fo("p08"),
      "Besos, flores y abrazos. Las cosas pequeñas que me hacen sentir que eres mi lugar.",
      "Tus besos son mi debilidad.", [
        V("beso", "Un beso tuyo", "y todo está bien."),
        Fv("p08", "Tus flores, tus detalles", "y un beso para sellarlo."),
        Fv("p12", "Tus besos", "son mi debilidad."),
        V("hombre", "Eres el hombre", "de mi vida."),
        Fv("p26", "Contigo aprendí", "que el amor se siente en lo sencillo."),
        Fv("st-pe-frente", "Frente con frente,", "corazón con corazón."),
        Fv("p32", "Te besaría", "mil veces más."),
        Fv("st-pl-beso", "Si me preguntan dónde quiero estar,", "la respuesta siempre eres tú."),
        Fv("p28", "Contigo hasta el descanso", "es más bonito."),
        V("mirada", "Tus ojos,", "mi lugar favorito.")
      ], { recompensa: "Cupón: un día de besos y abrazos sin límite 💋" }),

    peli(7, "Gracias", T.vibra2, fo("p06"),
      "Todo lo que te agradezco, Antonio: lo grande, lo pequeño y lo de todos los días.",
      "Todo lo que quiero agradecerte.", [
        V("gracias", "Gracias", "por llegar a mi vida."),
        Fv("p06", "Gracias por tu ternura", "y por tu alegría."),
        Fv("st-e22", "Gracias por tomar mi mano", "en los días buenos y en los difíciles."),
        Fv("p16", "Gracias por tu paciencia", "y por quererme como soy."),
        V("cuidar", "Quiero cuidarte", "toda la vida."),
        Fv("st-e34", "Gracias por los detalles,", "las pláticas y los abrazos."),
        Fv("p35", "Gracias por hacerme reír", "aun en los días grises."),
        Fv("st-e37", "Gracias por cada momento", "que me regalas."),
        Fv("st-e13", "Gracias por coincidir conmigo,", "Antonio."),
        V("regalo", "Cada día a tu lado", "es un regalo.")
      ], {
        interaccion: {
          tipo: "ordenar", titulo: "Ordena la historia",
          eventos: [
            "La vida nos hizo coincidir,",
            "llegaste sin que te esperara,",
            "todo salió a la perfección",
            "y hoy eres mi más linda coincidencia. ❤️"
          ],
          ok: "¡Historia completa! Así lo siento, Antonio."
        },
        recompensa: "Cupón: un desayuno preparado por mí ☕"
      }),

    /* =================== SERIES =================== */
    {
      num: 8, tipo: "serie", titulo: "Lo Que Siento", anio: 2026, clasificacion: "TP",
      imagen: fo("st-pe-abrazo"), ...T.sorpresa3, top10: false,
      sinopsis: "Tu sonrisa, lo que eres para mí y lo que somos juntos, en tres episodios.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [SORP, PERF, ESP].join(" · ")]),
      episodios: [
        ep("Tu Sonrisa", T.sorpresa3, "Todo lo que admiro de ti.", [
          V("sonrisa", "Tu sonrisa", "es mi lugar favorito."),
          Fv("st-pe-abrazo", "Me encanta cómo me abrazas", "y cómo me haces sentir."),
          Fv("st-e03", "Contigo el sol", "brilla diferente."),
          Fv("st-pe-flores", "Tu forma de ser,", "tan tuya y tan especial."),
          Fv("st-e20", "Contigo la vida", "florece."),
          V("hombre", "Eres el hombre", "de mi vida.")
        ], "Cupón: un día de consentirte, tú mandas 👑"),
        ep("Mi Compañero", T.perfeccion3, "Lo que eres para mí.", [
          V("companero", "Mi amor,", "mi compañero."),
          Fv("st-pl-abrazo2", "Tú y yo,", "siempre del mismo lado."),
          Fv("st-st02", "Las pláticas contigo", "son mis favoritas."),
          Fv("st-e04", "Recargada en ti,", "así quiero estar siempre."),
          V("elegiria", "Te volvería a elegir", "mil veces más."),
          Fv("st-pl-manos", "Bajo cualquier cielo,", "contigo.")
        ], "Cupón: una tarde de pláticas y café, sin prisa ☕"),
        ep("Tú y Yo", T.esperaba3, "Lo que somos juntos.", [
          V("tuyyo", "Tú", "y yo."),
          Fv("st-e14", "Ven conmigo,", "la vida es mejor juntos."),
          Fv("st-st16", "Lo nuestro se construye", "en los detalles."),
          Fv("st-ce-luces", "Contigo todo", "es más bonito."),
          V("vibra", "Tú y yo:", "vibra perfecta."),
          V("beso", "Y tus besos,", "mi lugar seguro.")
        ], "Cupón: una noche de película, tú eliges 🍿")
      ]
    },
    {
      num: 9, tipo: "serie", titulo: "Para Siempre", anio: 2026, clasificacion: "TP",
      imagen: fo("st-pe-campo"), ...T.vibra3, top10: false,
      sinopsis: "Lo que soñamos, lo que quiero construir contigo y lo que viene. El último capítulo antes del final.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [VIB, SORP, PERF].join(" · ")]),
      episodios: [
        ep("Lo Que Soñamos", T.vibra3, "Todo lo que soñamos juntos.", [
          V("metas", "Lo mejor", "está por venir."),
          Fv("st-pe-campo", "Caminar juntos", "paso a paso."),
          Fv("st-st04", "Conocer contigo", "muchos lugares más."),
          Fv("st-e09", "Ver juntos", "todos los atardeceres."),
          Fv("st-st12", "Cumplir cada meta", "tomados de la mano."),
          V("viajes", "Viajes nuevos", "y lugares por conocer.")
        ], "Cupón: escribir juntos nuestra lista de sueños 📝"),
        ep("Nuestro Futuro", T.sorpresa, "Lo que quiero construir contigo.", [
          V("hogar", "Contigo me siento", "en casa."),
          Fv("st-e31", "Que la vida nos siga llevando", "por el mismo camino."),
          Fv("st-ce-mesa", "Muchas cenas,", "muchas risas y muchos planes."),
          Fv("st-e24", "Construir un futuro", "día con día."),
          Fv("st-st17", "Apoyarnos en todo", "y crecer juntos."),
          Fv("st-e02", "Y seguir sumando", "recuerdos bonitos.")
        ], "Cupón: una cena para planear nuestro futuro 🍽️"),
        ep("Para Siempre", T.perfeccion, "El final de esta serie y el principio de lo que sigue.", [
          Fv("st-e01", "De todas las coincidencias,", "tú eres la que quiero para siempre."),
          Fv("st-ce-rosas", "Mi corazón", "es tuyo."),
          V("coincidencia", "Eres mi más linda coincidencia ❤️"),
          V("siempre", "Contigo", "siempre."),
          V("teamo", "Te amo,", "Antonio."),
          V("continuara", "Esta historia continúa…", "Ahora te toca a ti: ve a El Final. ❤️")
        ], "Ya puedes ver: EL FINAL 🔴")
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-antonio"), texto: "El papel protagónico siempre fue tuyo, Antonio." },
    { titulo: "Reparto", img: fo("p42"), texto: "Tú y yo: el mejor equipo que existe." },
    { titulo: "Locaciones", img: fo("p31"), texto: "Montañas, el lago, noches de fiesta, partidos de fútbol y cada lugar donde fuimos felices." },
    { titulo: "Banda sonora", img: fo("p32"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("p28"), texto: "Hay escenas que solo existen para nosotros. Y así se quedan." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: "Después de 8 películas y 2 series, el protagonista toma la palabra. En este final, tú escribes el guion.",
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Qué es lo que más te gusta de nosotros?",
      "¿Qué te gustaría que viviéramos juntos este año?",
      "¿A dónde te gustaría que fuera nuestra próxima aventura?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Antonio:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Lo que más te gusta de nosotros: ${r[1]}. A mí también.

Lo que quieres que vivamos este año: ${r[2]}. Trato hecho.
Y nuestra próxima aventura: ${r[3]}. Ahí nos vemos.

${P.mensajeFinal}

Con todo mi corazón,
Betzabet`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Betzabet"],
    ["Protagonizada por", "Antonio"],
    ["Dirección", "Betzabet"],
    ["Guion", "Escrito con todo el corazón"],
    ["Banda sonora", "Calibre 50 · Grupo Arriesgado · Julión Álvarez"],
    ["Canciones", M.canciones.join(" · ")],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Fotos adicionales", "Unsplash"],
    ["Agradecimientos especiales", "A ti, Antonio, por ser mi más linda coincidencia."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Antonio. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Antonio… nuestra historia acaba de ser renovada por muchas temporadas más.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: más aventuras, más partidos y más nosotros.",
    sorpresa: "Eres mi más linda coincidencia ❤️"
  };

  // Paquete de $149: los 3 juegos van como retos (Trivia, Código secreto, Ordena); sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
