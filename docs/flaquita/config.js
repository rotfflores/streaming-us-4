/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Flaquita
   Paquete Temporadas de Nosotros ($199): 12 películas, 3 series (3 episodios c/u)
   y 7 juegos como retos (Código secreto, 2 Trivias, Memorama, Adivinanza,
   Completa la frase, Ordena la historia). Sin juegos arcade.
   Envía: n/a (firma "Quien te ama"). Recibe: Flaquita. Aniversario: n/a. Contraseña: flaquita.
   Dedicatoria del cliente (textual, película 0): "Mi vida: Si nuestra historia fuera una serie…"
   Fotos con año (2017, 2018, 2019, 2020, 2021, 2022, 2023, 2025) = serie "Nuestras Temporadas".
   Canciones del cliente, cada una desde su clímax. Fotos de relleno: Unsplash (licencia Unsplash).
   La foto de los pasaportes NO se usa (datos personales).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Flaquita",
    apodos: ["Flaquita", "mi vida"],
    fechaInicio: "",
    aniosManual: 10,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Las Páginas de Mi Vida",
    artista: "",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu risa", "Tu paciencia", "Tu forma de hacer especial un día cualquiera"],
    suenos: ["Vivir juntos la próxima temporada", "Seguir sumando años a nuestro álbum", "Llegar a viejitos de la mano"],
    mensajeFinal: "Si nuestra historia fuera una serie, volvería a ver cada capítulo, hasta los difíciles, porque en todos estás tú. Gracias por tu risa, por tu paciencia y por hacer que un día cualquiera se sienta especial. No sé qué traiga la próxima temporada, pero sé con quién quiero vivirla. Te amo hoy, mañana y siempre. ❤️"
  };
  P.anioInicio = 2017;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-amor"),
    perfilPareja: fo("perfil-pareja"),
    t0: fo("p05"), t1: fo("p25"), t2: fo("p08"), t3: fo("p17"),
    t4: fo("p11"), t5: fo("p09"), t6: fo("p18"), t7: fo("p10"),
    final: fo("p24"),
    puzzle: fo("p24"),
    puzzle2: "",
    postCreditos: "assets/video/v/temporada.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3";
  const tr = (n, c) => ({ musica: A(n), cancion: c });
  const PAG = "Las Páginas de Mi Vida", TEAMO = "Te Amo · Alexander Acha", ANT = "A la Antigüita · Calibre 50",
        PEN = "Para Qué Pensarla Tanto · Calibre 50", PRI = "Primera Cita · Carín León", QUE = "Qué Más Puedo Pedir · Carín León",
        ENT = "Cómo Te Hago Entender", COMO = "Cómo Te Lo Digo", MAG = "La Magia de Conectar · Edén Muñoz", PECA = "Peca de Bonita · Edén Muñoz";
  const T = {
    paginas: tr("paginas", PAG), paginas2: tr("paginas-2", PAG),
    teamo: tr("teamo", TEAMO), teamo2: tr("teamo-2", TEAMO),
    antiguita: tr("antiguita", ANT), antiguita2: tr("antiguita-2", ANT),
    pensarla: tr("pensarla", PEN), pensarla2: tr("pensarla-2", PEN),
    primeracita: tr("primeracita", PRI), primeracita2: tr("primeracita-2", PRI),
    quemas: tr("quemas", QUE), quemas2: tr("quemas-2", QUE),
    entender: tr("entender", ENT), entender2: tr("entender-2", ENT),
    comotelodigo: tr("comotelodigo", COMO), comotelodigo2: tr("comotelodigo-2", COMO),
    magia: tr("magia", MAG), magia2: tr("magia-2", MAG),
    peca: tr("peca", PECA), peca2: tr("peca-2", PECA)
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.paginas.musica, T.teamo.musica, T.primeracita.musica, T.magia.musica, T.peca.musica, T.antiguita.musica, T.quemas.musica, T.entender.musica, T.comotelodigo.musica, T.pensarla.musica],
    canciones: [PAG, TEAMO, PRI, MAG, PECA, ANT, QUE, ENT, COMO, PEN],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "flaquita",
    pistaPassword: "Te la dio quien te ama 💖",
    estreno: ""
  };

  const notificacion = { whatsapp: "525582049937", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor verdadero",
    heroTag: "UNA PRODUCCIÓN DE QUIEN TE AMA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Si nuestra historia fuera una serie, volvería a ver cada capítulo, hasta los difíciles, porque en todos estás tú. ` +
              `12 películas y 3 series de nuestra historia, solo para ti, Flaquita.`,
    estrenoTexto: "12 películas y 3 series originales para Flaquita",
    generos: ["Romance", "Basada en hechos reales", "Para volver a ver"],
    filaRecomendada: "Para Flaquita, mi vida, con todo mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const cred = (...extra) => [["Protagonizada por", "Flaquita"], ...extra, ["Dirección", "Quien te ama"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 5,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, descripcion, duracion: dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const ep = (titulo, track, descripcion, escenas, recompensa) => ({ titulo, descripcion, duracion: dur(escenas), escenas, ...track, recompensa });

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "Si Fuera una Serie", T.paginas, fo("p05"),
      "Si nuestra historia fuera una serie, volvería a ver cada capítulo. Las palabras que te escribí, en una película.",
      "Mi dedicatoria para ti.", [
        V("titulo", "Esta película", "es para ti."),
        V("paginas", "Eres las páginas", "de mi vida."),
        V("serie", "Mi vida:"),
        Fv("p05", "Si nuestra historia fuera una serie,", "volvería a ver cada capítulo,"),
        Fv("p24", "hasta los difíciles,", "porque en todos estás tú."),
        Fv("p16", "Gracias por tu risa,", "por tu paciencia"),
        Fv("p23", "y por hacer que un día cualquiera", "se sienta especial."),
        Fv("p15", "No sé qué traiga la próxima temporada,", "pero sé con quién quiero vivirla."),
        Fv("p31", "Te amo hoy,", "mañana y siempre."),
        V("diez", "Gracias por estos 10 años.", "Feliz aniversario, mi vida.")
      ], {
        max: 116,
        interaccion: {
          tipo: "codigo", modo: "texto", titulo: "Código secreto: nuestro primer año",
          pregunta: "Nuestro álbum de fotos empieza en un año. ¿Cuál es? Escríbelo.",
          placeholder: "Año", respuestas: ["2017"],
          pista: "Es el primer año de nuestras temporadas… 2 0 1 _",
          ok: "¡2017! Ahí empieza el álbum de nuestra serie. ❤️"
        },
        recompensa: "Cupón: un maratón de series juntos, tú eliges cuál 🍿"
      }),

    peli(1, "Te Amo", T.teamo, fo("p25"),
      "Dos palabras que nunca me voy a cansar de decirte.",
      "Te amo, con todo lo que soy.", [
        V("teamomucho", "Te amo", "con todo lo que soy."),
        Fv("p25", "Te amo", "cuando me abrazas así."),
        Fv("p26", "Te amo", "en los días sencillos."),
        Fv("p28", "Te amo", "con tu sonrisa de todos los días."),
        Fv("st05", "Te amo", "en cada beso."),
        Fv("p06", "Y te voy a amar", "toda la vida."),
        V("teamo", "Te amo,", "Flaquita.")
      ], {
        max: 90,
        interaccion: {
          tipo: "adivinanza", titulo: "Adivinanza",
          texto: "Son dos palabras, cinco letras, y te las digo todos los días. ¿Qué son?",
          placeholder: "Tu respuesta", respuestas: ["te amo", "teamo", "te amo!", "te amo ❤️"],
          pista: "Empieza con T y termina con O. ❤️",
          ok: "¡Te amo! Hoy, mañana y siempre. ❤️"
        },
        recompensa: "Cupón: un día de consentirte, tú mandas 👑"
      }),

    peli(2, "Primera Cita", T.primeracita, fo("p08"),
      "Contigo cada salida se siente como la primera vez.",
      "Como en nuestra primera cita.", [
        V("primeracita", "Contigo cada día", "es nuestra primera cita."),
        Fv("p08", "Luces, música", "y tú a mi lado."),
        Fv("st17", "Una mesa para dos", "siempre es mi plan favorito."),
        Fv("p22", "Contigo cualquier noche", "se vuelve inolvidable."),
        Fv("st16", "Velas encendidas", "y el corazón también."),
        Fv("p13", "Me sigues poniendo nervioso", "como la primera vez."),
        V("beso", "Un beso tuyo", "y todo está bien.")
      ], {
        max: 90,
        interaccion: {
          tipo: "memory", titulo: "Memorama de nosotros",
          pares: [fo("p05"), fo("p24"), fo("p10"), fo("p08"), fo("p25"), fo("p23")]
        },
        recompensa: "Cupón: una cita como la primera, yo invito 🥂"
      }),

    peli(3, "La Magia de Conectar", T.magia, fo("p17"),
      "Hay personas con las que todo fluye. Tú eres la mía.",
      "La magia de conectar contigo.", [
        V("magia", "La magia", "de conectar contigo."),
        Fv("p17", "Contigo todo fluye,", "sin esfuerzo."),
        Fv("st08", "Un corazón que brilla", "cuando estás cerca."),
        Fv("p12", "Contigo hasta el frío", "se siente bonito."),
        Fv("st06", "Tu mano en la mía", "y el mundo en paz."),
        V("juntos", "Juntos", "en todo.")
      ], {
        max: 80,
        interaccion: {
          tipo: "quiz", titulo: "Trivia: lo que más amo de ti",
          pregunta: "¿Qué es lo que más amo de ti?",
          opciones: ["Tu risa", "Tu paciencia", "Cómo haces especial un día cualquiera"], correcta: "todas",
          ok: "¡Todas son correctas! Te amo completita. ❤️"
        },
        recompensa: "Cupón: una tarde de abrazos sin prisa 🤗"
      }),

    peli(4, "Peca de Bonita", T.peca, fo("p11"),
      "Una película solo para ti: la más bonita de todas.",
      "Pecas de bonita.", [
        V("peca", "Pecas", "de bonita."),
        Fv("p11", "Mírate:", "brillas en cualquier lugar."),
        Fv("p29", "Tu sonrisa", "le gana a cualquier flor."),
        Fv("st20", "Girasoles", "como tú: siempre buscando la luz."),
        Fv("st21", "Flores para la más bonita", "de todas."),
        V("sonrisa", "Tu sonrisa", "es mi lugar favorito.")
      ], {
        max: 80,
        interaccion: {
          tipo: "completar", titulo: "Completa la frase",
          frase: "Flaquita, eres la más ___ de todas.",
          opciones: ["bonita", "seria", "enojona"], correcta: 0,
          ok: "¡La más bonita! Y no lo digo yo, lo dice la canción. 🌻"
        },
        recompensa: "Cupón: un ramo de girasoles para ti 🌻"
      }),

    peli(5, "A la Antigüita", T.antiguita, fo("p09"),
      "Con detalles, con cartas, con flores. Como se quería antes.",
      "Te quiero a la antigüita.", [
        V("antiguita", "Te quiero", "a la antigüita."),
        Fv("st27", "Con cartas", "escritas con el corazón."),
        Fv("p09", "Bien arreglados", "y de tu mano."),
        Fv("st26", "Con una rosa", "y sin prisa."),
        Fv("st30", "Abrazándote fuerte", "como si fuera la primera vez."),
        V("cuidar", "Quiero cuidarte", "toda la vida.")
      ], {
        max: 80,
        interaccion: {
          tipo: "quiz", titulo: "Trivia: así te quiero",
          pregunta: "¿Cómo te quiero, según esta película?",
          opciones: ["A la antigüita", "Poquito", "Solo los domingos"], correcta: 0,
          ok: "¡A la antigüita! Con detalles, flores y todo mi corazón. 🌹"
        },
        recompensa: "Cupón: una carta escrita a mano, solo para ti ✉️"
      }),

    peli(6, "Paraíso a Tu Lado", T.quemas, fo("p18"),
      "Mar, arena, sol y tú. ¿Qué más puedo pedir?",
      "Contigo cualquier lugar es el paraíso.", [
        V("paraiso", "Contigo cualquier lugar", "es el paraíso."),
        Fv("p18", "Volando alto", "en Xcaret."),
        Fv("st22", "Agua turquesa", "y tú a mi lado."),
        Fv("p21", "Te llevo conmigo", "a donde vaya."),
        Fv("st15", "Flamencos, sol", "y tu mano en la mía."),
        Fv("p27", "Días de agua,", "risas y nosotros."),
        Fv("st23", "Si estoy contigo,", "ya estoy en el paraíso."),
        Fv("p37", "Aventuras", "que nunca voy a olvidar."),
        V("quemas", "Te tengo a ti,", "¿qué más puedo pedir?")
      ], { max: 110, recompensa: "Cupón: un día de playa o alberca juntos 🏖️" }),

    peli(7, "Hasta el Cielo", T.entender, fo("p10"),
      "Globos, cielo abierto y tu sonrisa. Contigo hasta volar es fácil.",
      "Contigo hasta el cielo.", [
        V("globo", "Contigo", "hasta el cielo."),
        Fv("p10", "Entre globos", "y con tu sonrisa."),
        Fv("st01", "Colores en el cielo", "y tú a mi lado."),
        Fv("p19", "Abres los brazos", "y el cielo se ve más bonito."),
        Fv("st03", "Así me siento contigo:", "flotando."),
        Fv("st02", "No me sueltes nunca", "de la mano."),
        V("entender", "¿Cómo te hago entender", "cuánto te amo?")
      ], { max: 90, recompensa: "Cupón: una salida al aire libre, tú eliges a dónde 🎈" }),

    peli(8, "Nuestro Hogar", T.comotelodigo, fo("p01"),
      "Un hogar no son paredes: eres tú.",
      "Contigo, en casa.", [
        V("hogar", "Contigo me siento", "en casa."),
        Fv("p01", "Hogar es donde", "me esperas tú."),
        Fv("p03", "Armar juntos", "cada rincón."),
        Fv("p04", "Contigo hasta cargar cajas", "se vuelve bonito."),
        Fv("st12", "Las llaves de lo nuestro", "las tienes tú."),
        Fv("p35", "Un espacio para los dos", "y para nuestros sueños."),
        Fv("st13", "Cada escalón", "lo subimos juntos."),
        Fv("p34", "Y en la mesa,", "siempre lugar para ti."),
        V("comotelodigo", "¿Cómo te lo digo?", "Así, de todo corazón: te amo.")
      ], { max: 106, recompensa: "Cupón: una noche de película en casa, yo preparo todo 🏠" }),

    peli(9, "Nuestros Logros", T.pensarla, fo("p14"),
      "Cada meta cumplida la celebramos juntos.",
      "Cada logro, juntos.", [
        V("logros", "Cada logro tuyo", "lo celebro como mío."),
        Fv("p14", "Noches de gala", "para celebrar lo que soñamos."),
        Fv("p20", "Cada esfuerzo", "valió la pena."),
        Fv("st19", "Aplausos para nosotros,", "que no nos rendimos."),
        Fv("st18", "Y las metas que vienen", "también las vamos a lograr."),
        V("pensarla", "¿Para qué pensarla tanto?", "Eres tú.")
      ], { max: 77, recompensa: "Cupón: una cena para celebrar la próxima meta 🎓" }),

    peli(10, "Nuestra Familia", T.magia2, fo("p07"),
      "Lo más bonito de la vida es compartirla con los que amamos.",
      "Nuestra familia.", [
        V("familia", "Nuestra", "familia."),
        Fv("p07", "Mesas llenas", "de risas y pastel."),
        Fv("p02", "Momentos que se quedan", "para siempre."),
        Fv("p38", "Abrazos que valen", "oro."),
        Fv("p30", "Y nuestra mascota", "también sale en la película."),
        V("bendicion", "Eres una bendición", "en mi vida.")
      ], { max: 80, recompensa: "Cupón: una comida en familia, yo me encargo 🍰" }),

    peli(11, "Para Siempre", T.teamo2, fo("p36"),
      "Todo lo que somos y todo lo que nos falta por vivir.",
      "Para siempre.", [
        V("hoysiempre", "Hoy", "y siempre."),
        Fv("p36", "Gracias a Dios", "por ponerte en mi camino."),
        Fv("p33", "Y por cuidarnos", "en cada paso."),
        Fv("p39", "Cada celebración contigo", "es especial."),
        Fv("p32", "Y todos los caminos", "que nos faltan por recorrer."),
        V("viejitos", "Quiero llegar", "a viejitos contigo."),
        V("teamo", "Te amo,", "Flaquita.")
      ], {
        max: 90,
        interaccion: {
          tipo: "ordenar", titulo: "Ordena nuestras temporadas",
          eventos: [
            "2017: empieza el álbum de nuestra serie,",
            "2018: volamos alto entre globos,",
            "2019: un paraíso juntos en Xcaret,",
            "2025: y seguimos sumando años. ❤️"
          ],
          ok: "¡Temporadas en orden! Y lo mejor está por venir."
        },
        recompensa: "Cupón: escoger juntos nuestra próxima aventura ✈️"
      }),

    /* =================== SERIES =================== */
    {
      num: 12, tipo: "serie", titulo: "Nuestras Temporadas", anio: 2026, clasificacion: "TP",
      imagen: fo("a18b"), ...T.comotelodigo2, top10: true,
      sinopsis: "2017, 2018, 2019, 2020, 2021, 2022, 2023, 2025… Año tras año, nuestra historia en tres episodios.",
      creditos: cred(["Banda sonora", "Cómo Te Lo Digo · Las Páginas de Mi Vida · Cómo Te Hago Entender"]),
      episodios: [
        ep("2017 y 2018", T.comotelodigo2, "Donde empieza nuestro álbum.", [
          V("capitulos", "Volvería a ver", "cada capítulo."),
          V("y2017", "2017:", "el año que guardo en el corazón."),
          Fv("a17a", "Así empezó", "nuestro álbum."),
          Fv("a17b", "Risas, amigos", "y tú."),
          Fv("a17c", "Tú y yo,", "sin soltarnos."),
          V("y2018", "2018:", "volamos alto juntos."),
          Fv("a18a", "Cada foto contigo", "es mi favorita."),
          Fv("a18b", "Entre globos", "y abrazos."),
          Fv("a18c", "Bien arreglados", "y bien enamorados."),
          Fv("a18d", "Momentos que se quedan", "para siempre.")
        ], "Cupón: armar juntos un álbum de fotos 📸"),
        ep("2019, 2020 y 2021", T.paginas2, "Un paraíso, una casa llena de amor y más unidos que nunca.", [
          V("y2019", "2019:", "un paraíso a tu lado."),
          Fv("a19", "Xcaret 2019:", "amo compartir cada momento a tu lado."),
          Fv("st14", "Hasta los flamencos", "nos vieron enamorados."),
          V("y2020", "2020:", "juntos en todo."),
          Fv("a20a", "Abrazos", "que valen oro."),
          Fv("a20b", "Y tu sonrisa", "iluminando todo."),
          V("y2021", "2021:", "más unidos que nunca."),
          Fv("a21a", "Familia,", "risas y amor."),
          Fv("a21b", "Nuestros días", "de pijama y abrazos."),
          Fv("a21c", "Y noches de luces", "contigo.")
        ], "Cupón: un viaje para regresar al paraíso 🌴"),
        ep("2022, 2023 y 2025", T.entender2, "Logros, nuevos comienzos y años que siguen sumando.", [
          V("y2022", "2022:", "celebrando tus logros."),
          Fv("a22a", "Brindamos", "por nosotros."),
          Fv("a22c", "Y por cada meta", "cumplida."),
          V("y2023", "2023:", "nuevos comienzos."),
          Fv("a23a", "Celebraciones", "que nos llenan el corazón."),
          V("y2025", "2025:", "y seguimos sumando años."),
          Fv("a25c", "Gracias por otro año más", "a mi lado.")
        ], "Cupón: celebrar el próximo año juntos 🥂")
      ]
    },
    {
      num: 13, tipo: "serie", titulo: "Gracias por Todo", anio: 2026, clasificacion: "TP",
      imagen: fo("a23b"), ...T.peca2, top10: false,
      sinopsis: "Tu risa, tu paciencia y cómo haces especial un día cualquiera. Todo lo que te agradezco, en tres episodios.",
      creditos: cred(["Banda sonora", "Peca de Bonita · Para Qué Pensarla Tanto · Qué Más Puedo Pedir"]),
      episodios: [
        ep("Tu Risa", T.peca2, "Gracias por tu risa.", [
          V("risa", "Gracias", "por tu risa."),
          Fv("a25b", "Tu risa", "es mi canción favorita."),
          Fv("st28", "Palomitas, una serie", "y tú riéndote a mi lado."),
          Fv("a23b", "Hasta en los días de flojera", "eres mi persona favorita."),
          V("sonrisa", "Tu sonrisa", "es mi lugar favorito.")
        ], "Cupón: una noche de comedia y palomitas 🍿"),
        ep("Tu Paciencia", T.pensarla2, "Gracias por tu paciencia.", [
          V("paciencia", "Gracias", "por tu paciencia."),
          Fv("st29", "Por caminar conmigo", "incluso en los capítulos difíciles."),
          Fv("a22b", "Por tu corazón tan grande", "con los que amamos."),
          Fv("st09", "Por leerme", "aunque no siempre sepa explicarme."),
          V("aquiestoy", "Aquí estoy", "para ti.")
        ], "Cupón: un día en que yo me encargo de todo 💆‍♀️"),
        ep("Un Día Cualquiera", T.quemas2, "Gracias por hacer especial un día cualquiera.", [
          V("especial", "Haces que un día cualquiera", "se sienta especial."),
          Fv("st24", "Contigo un martes", "parece fiesta."),
          Fv("a23c", "Cualquier lugar", "se llena de luz si llegas tú."),
          Fv("st25", "Fuegos artificiales", "en un día normal."),
          V("gracias", "Gracias", "por llegar a mi vida.")
        ], "Cupón: un día cualquiera convertido en sorpresa 🎉")
      ]
    },
    {
      num: 14, tipo: "serie", titulo: "La Próxima Temporada", anio: 2026, clasificacion: "TP",
      imagen: fo("st04"), ...T.antiguita2, top10: false,
      sinopsis: "No sé qué traiga la próxima temporada, pero sé con quién quiero vivirla.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", "A la Antigüita · Primera Cita · Te Amo"]),
      episodios: [
        ep("Lo Que Viene", T.antiguita2, "Nuevas aventuras para los dos.", [
          V("temporada", "No sé qué traiga la próxima temporada,", "pero sé con quién quiero vivirla."),
          Fv("st04", "Bailar contigo", "todas las canciones."),
          Fv("a25a", "Explorar el mundo", "de tu mano."),
          Fv("st07", "Ver todos los atardeceres", "abrazados."),
          V("metas", "Lo mejor", "está por venir.")
        ], "Cupón: planear juntos nuestra próxima aventura 🗺️"),
        ep("Con Quién Quiero Vivirla", T.primeracita2, "Contigo, todas las temporadas.", [
          V("anios", "Año tras año,", "te elijo a ti."),
          Fv("st10", "Escribir juntos", "las páginas que faltan."),
          Fv("st11", "Una historia", "que no quiero que se acabe."),
          V("juntos", "Juntos", "en todo."),
          V("viejitos", "Quiero llegar", "a viejitos contigo.")
        ], "Cupón: una noche para soñar juntos el futuro ✨"),
        ep("Hoy, Mañana y Siempre", T.teamo, "El final de esta serie y el principio de lo que sigue.", [
          V("hoymanana", "Te amo hoy,", "mañana y siempre."),
          Fv("p24", "En todos los capítulos", "estás tú."),
          V("teamo", "Te amo,", "Flaquita."),
          V("continuara", "Esta historia continúa…", "Ahora te toca a ti: ve a El Final. ❤️")
        ], "Ya puedes ver: EL FINAL 🔴")
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-pareja"), texto: "El papel protagónico siempre fue tuyo, Flaquita." },
    { titulo: "Temporadas", img: fo("a19"), texto: "2017, 2018, 2019, 2020, 2021, 2022, 2023, 2025… y las que faltan." },
    { titulo: "Banda sonora", img: fo("p05"), texto: M.canciones.join(" · ") },
    { titulo: "Locaciones", img: fo("p18"), texto: "Xcaret, el cielo lleno de globos, nuestra casa y donde estés tú." },
    { titulo: "Escenas eliminadas", img: fo("p26"), texto: "Hay escenas que solo existen para nosotros. Y así se quedan." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: "Después de 12 películas y 3 series, la protagonista toma la palabra. En este final, tú escribes el guion.",
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál ha sido tu año favorito de nuestras temporadas?",
      "¿Qué capítulo nuestro volverías a ver mil veces?",
      "¿Qué quieres que vivamos en la próxima temporada?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Flaquita:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu año favorito: ${r[1]}. Y el capítulo que volverías a ver: ${r[2]}. Yo también lo volvería a ver contigo.
Para la próxima temporada: ${r[3]}. Trato hecho.

${P.mensajeFinal}

Con todo mi corazón,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Flaquita"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Escrito con el corazón, temporada tras temporada"],
    ["Banda sonora", M.canciones.join(" · ")],
    ["Temporadas", "2017 · 2018 · 2019 · 2020 · 2021 · 2022 · 2023 · 2025"],
    ["Efectos especiales", "Tu risa"],
    ["Paciencia infinita", "Tú"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Fotografías adicionales", "Unsplash"],
    ["Agradecimientos especiales", "A ti, Flaquita, por estar en todos los capítulos."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Flaquita. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Flaquita… nuestra serie acaba de ser renovada por muchas temporadas más.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: todo lo que nos falta por vivir juntos.",
    sorpresa: "No sé qué traiga la próxima temporada, pero sé con quién quiero vivirla. Te amo hoy, mañana y siempre. ❤️"
  };

  // Paquete de $199: los 7 juegos van como retos dentro de las películas; sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
