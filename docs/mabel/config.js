/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Mabel, de Victor
   Paquete Nuestra Temporada ($149): 8 películas, 2 series (3 episodios c/u) y 3 juegos
   como retos (Trivia, Código secreto, Ordena la historia). Sin juegos arcade.
   Historia: se conocieron en un convivio en 2020; ella dijo "no puede ser lo nuestro", él nunca dejó
   de insistir (mensajes por Facebook) y el 28 de agosto de 2022 llegó el sí. Girasoles y chocolates.
   Canción principal: "Mabel, Mi Vida" (su historia hecha canción, película 0 completa con la letra)
   + "Mi Chaparrita Hermosa" (2 versiones) + "Gracias por Quedarte" + Bruno Mars, Elvis y Christina Perri.
   50 fotos del cliente (cada una una vez) + serenata en video (Hermoso Cariño) + relleno de Unsplash (st-*).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Victor",
    nombreB: "Mabel",
    apodos: ["Mi chaparrita hermosa"],
    fechaInicio: "2022-08-28",
    aniosManual: 0,
    ciudad: "",
    primeraCita: "",
    cancion: "Mabel, Mi Vida",
    artista: "Canción especial",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu mirada", "Tu alegría", "Tu sonrisa", "Tu forma tan bonita de ser"],
    suenos: ["Seguir regalándote girasoles toda la vida", "Muchos años más a tu lado", "Que nunca te falte mi amor"],
    mensajeFinal: "Desde aquel convivio hasta este presente, eres mi sueño hecho realidad. No estás sola: me tienes a mí, para llorar, para reír, para todo. Mabel, mi amor, mi sol permanente: contigo todo es eternidad. 😘🌻"
  };
  P.anioInicio = 2020;
  P.anios = 4;
  P.fechaCodigo = "280822";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: "assets/fotos/perfil-mabel.webp?v=1",
    perfilPareja: "assets/fotos/perfil-pareja.webp?v=1",
    t0: fo("p25"), t1: fo("p42"), t2: fo("p19"), t3: fo("p41"),
    t4: fo("p11"), t5: fo("p07"), t6: fo("p26"), t7: fo("p23"),
    final: fo("p46"),
    puzzle: fo("p39"),
    puzzle2: "",
    postCreditos: "assets/video/v/eternidad.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3";
  const tr = (n, c) => ({ musica: A(n), cancion: c });
  const MV = "Mabel, Mi Vida · Canción especial", CH = "Mi Chaparrita Hermosa · Canción especial",
        GQ = "Gracias por Quedarte · Canción especial",
        JW = "Just the Way You Are · Bruno Mars", FL = "Can't Help Falling in Love · Elvis Presley",
        TH = "A Thousand Years · Christina Perri";
  const T = {
    mabel: tr("mabel", MV), mabel2: tr("mabel-2", MV), mabel3: tr("mabel-3", MV),
    chap: tr("chaparrita", CH), chap2: tr("chaparrita-2", CH),
    chapv: tr("chaparrita-v2", CH), chapv2: tr("chaparrita-v2-2", CH),
    quedarte: tr("quedarte", GQ), quedarte2: tr("quedarte-2", GQ),
    justway: tr("justway", JW), justway2: tr("justway-2", JW),
    falling: tr("falling", FL), falling2: tr("falling-2", FL),
    thousand: tr("thousand", TH), thousand2: tr("thousand-2", TH)
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.mabel2.musica, T.chap.musica, T.quedarte.musica, T.chapv.musica],
    canciones: [MV, CH, GQ, "Hermoso Cariño · serenata para Mabel", JW, FL, TH],
    musica: "",
    videoFinal: "assets/video/v/serenata-completa.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "mabel",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "525586956402", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor",
    heroTag: "UNA PRODUCCIÓN DE VICTOR",
    heroTop: "Para mi chaparrita hermosa",
    sinopsis: `Fue en un día cualquiera del 2020, entre risas y un simple convivio. Ella dijo que no podía ser; él nunca dejó de insistir. ` +
              `8 películas y 2 series de nuestra historia, solo para ti, ${P.nombreB}. 🌻`,
    estrenoTexto: `8 películas y 2 series originales para ti, ${P.nombreB}`,
    generos: ["Romance", "Girasoles", "Basada en hechos reales"],
    filaRecomendada: "Para Mabel, mi chaparrita hermosa, con amor",
    perfilParejaNombre: "Victor",
    splashPara: "Mabel"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o video vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  // Escena con la letra sincronizada: m = segundos (desde que empieza la canción) en que aparece cada línea
  const L = (o, m) => Object.assign(o, { m });
  const cred = (...extra) => [["Protagonizada por", "Mabel"], ...extra, ["Dirección", "Victor"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 4,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, descripcion, duracion: extra.duracion || dur(escenas, extra.max), escenas,
      ...(extra.marcas ? { marcas: extra.marcas } : {}),
      ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const ep = (titulo, track, descripcion, escenas, recompensa) => ({ titulo, descripcion, duracion: dur(escenas), escenas, ...track, recompensa });

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    // 0: su historia, palabra por palabra: es la letra de la canción principal (completa)
    peli(0, "Mabel, Mi Vida", T.mabel, fo("p25"),
      "Fue en un día cualquiera del 2020, entre risas y un simple convivio, cuando el mundo se detuvo en un segundo. Nuestra historia, hecha canción.",
      "Nuestra historia, palabra por palabra.", [
        L(Fv("p25", "Fue en un día cualquiera del 2020", "entre risas y un simple convivio", "cuando el mundo se detuvo en un segundo", "y tus ojos se volvieron mi destino."), [1.7, 6.7, 10.7, 14.7]),
        L(Fv("p05", "Tu mirada iluminó todo mi cielo,", "tu alegría me atrapó sin avisar", "y esa forma tan bonita de ser tuya", "me enseñó lo que es de verdad amar."), [19.7, 28.7, 33.7, 42.7]),
        L(Fv("p01", "Y aunque dijiste: «no puede ser lo nuestro»,", "yo nunca dejé de insistir,", "porque el amor, cuando es verdadero,", "siempre encuentra cómo vivir."), [52.7, 58.7, 62.7, 67.7]),
        L(Fv("p47", "Hoy te regalo girasoles al alma", "y chocolates con todo mi querer.", "MABEL MI VIDA, mi dulce esperanza,", "contigo aprendí a no retroceder."), [71.7, 76.7, 80.7, 84.7]),
        L(Fv("p48", "Un mensaje cambió nuestra historia,", "por Facebook empezó este sentir.", "Te confesé lo que provocabas", "y no me cansé de decirlo por ti."), [95.7, 99.7, 102.7, 107.7]),
        L(V("si", "Fueron años de espera y paciencia,", "los inviernos soñando tu amor,", "hasta que agosto 2022", "nos regaló el sí que esperó el corazón."), [112.7, 117.7, 121.7, 125.7]),
        L(Fv("p41", "Y aunque dijiste: «no puede ser lo nuestro»,", "el destino supo responder", "que lo imposible se vuelve eterno", "cuando se ama de verdad sin temer."), [131.7, 136.7, 140.7, 144.7]),
        L(Fv("p03", "Hoy te regalo girasoles al alma", "y chocolates con todo mi querer.", "MABEL MI VIDA, mi dulce esperanza,", "eres lo mejor que me pudo suceder."), [149.7, 153.7, 157.7, 162.7]),
        L(Fv("p46", "Tu sonrisa es mi paz infinita,", "tu mirada me vio sin parar,", "y en tus brazos encontré la vida", "que no sabía que iba a encontrar."), [171.7, 176.7, 180.7, 185.7]),
        L(Fv("p28", "Desde aquel convivio hasta este presente,", "eres mi sueño hecho realidad.", "MABEL MI AMOR, mi sol permanente,", "contigo todo es eternidad. 😘"), [190.7, 195.7, 199.7, 204.7])
      ], {
        duracion: 232,
        marcas: [0, 19.5, 52.5, 71.5, 95, 112.5, 131.5, 149.5, 171.5, 190.5],
        interaccion: {
          tipo: "quiz", titulo: "Trivia: donde empezó todo",
          pregunta: "¿Dónde se detuvo el mundo cuando nos conocimos en 2020?",
          opciones: ["En una fiesta de cumpleaños", "Entre risas, en un simple convivio", "En el trabajo"], correcta: 1,
          ok: "¡Exacto! Entre risas y un simple convivio. 🌻"
        },
        recompensa: "Un ramo de girasoles y chocolates 🌻🍫"
      }),

    peli(1, "Girasoles al Alma", T.mabel2, fo("p42"),
      "Porque sé cuánto te gustan: cada girasol que te regalo lleva un pedacito de mi corazón.",
      "Hoy te regalo girasoles al alma.", [
        V("girasoles", "Hoy te regalo", "girasoles al alma."),
        Fv("p09", "Un campo entero", "no alcanza para decirte cuánto te quiero."),
        Fv("p42", "Tu sonrisa", "con tus girasoles."),
        Fv("p20", "Hasta en el trabajo", "te alcanza mi cariño."),
        Fv("p43", "Siempre", "con flores para ti."),
        Fv("p33", "Girasoles y rosas", "para la más bonita."),
        Fv("st-ramo1", "Cada ramo", "es un «te amo»."),
        Fv("p16", "Que hoy te pase de todo,", "y que todo sea bonito."),
        V("chocolates", "Y chocolates", "con todo mi querer."),
        Fv("st-choco1", "Algo dulce", "para mi dulce esperanza.")
      ], { max: 116, recompensa: "Un ramo de girasoles, solo porque sí 🌻" }),

    peli(2, "Mi Chaparrita Hermosa", T.chap, fo("p19"),
      "Cuando te vi por primera vez, algo en mi corazón cambió. Y en aquel beso que nos dimos, mi mundo entero se iluminó.",
      "Eres lo mejor que me pasó.", [
        V("chaparrita", "Mi chaparrita", "hermosa."),
        Fv("p19", "Cuando te vi por primera vez,", "algo en mi corazón cambió."),
        Fv("p08", "Tú y yo,", "abrazaditos."),
        Fv("p13", "Tus abrazos", "son mi lugar favorito."),
        Fv("p44", "Tus besos", "me siguen enamorando."),
        Fv("p49", "Hasta un helado", "sabe mejor contigo."),
        Fv("p40", "Contigo", "todo es alegría."),
        Fv("p37", "Te amo demasiado,", "mi vida."),
        Fv("p12", "Eres el amor de mi vida", "y mi corazón."),
        V("teamo", "Te amo,", "Mabel. ❤️")
      ], { max: 116, recompensa: "Una cita sorpresa, tú y yo 💕" }),

    peli(3, "El Sí Que Esperé", T.quedarte, fo("p41"),
      "Dijiste que no podía ser. Fueron años de espera y paciencia, hasta que el 28 de agosto de 2022 llegó el sí que esperó el corazón.",
      "Lo imposible se volvió eterno.", [
        V("insistir", "Nunca dejé", "de insistir."),
        Fv("st-msg1", "Un mensaje", "cambió nuestra historia."),
        Fv("p02", "Eres la mejor decisión", "que he tomado en mi vida."),
        Fv("st-invierno1", "Fueron inviernos", "soñando tu amor."),
        V("si", "Hasta que llegó", "el sí que esperó el corazón."),
        Fv("p29", "Gracias por quedarte", "junto a mí."),
        Fv("p31", "Lo que empezó con un «no»", "hoy es nuestra historia."),
        Fv("p04", "Te escogí a ti", "para caminar juntos."),
        V("kb-manos", "Y jamás", "te voy a soltar.")
      ], {
        interaccion: {
          tipo: "codigo", modo: "fecha", titulo: "Código secreto: el día del sí",
          pregunta: "¿Qué día me diste el sí? Escribe la fecha (día, mes y año).",
          placeholder: "DDMMAA", respuestas: ["280822", "28082022"],
          pista: "Fue en agosto de 2022 🌻",
          ok: "¡28 de agosto de 2022! El día que lo imposible se volvió eterno. ❤️"
        },
        max: 104,
        recompensa: "Una cena para celebrar nuestro sí 🍽️"
      }),

    peli(4, "Tu Mirada", T.chapv, fo("p11"),
      "Tu mirada iluminó todo mi cielo. Esta película es solo para admirarte, como yo te admiro cada día.",
      "Tu mirada me vio sin parar.", [
        V("mirada", "Tu mirada", "iluminó todo mi cielo."),
        Fv("p06", "Esos ojos", "que se volvieron mi destino."),
        Fv("p10", "Tan bonita", "como siempre."),
        Fv("p11", "Hermosa", "con tus colores."),
        Fv("p14", "Elegante", "y preciosa."),
        Fv("p17", "Tu sonrisa", "es mi paz infinita."),
        Fv("p18", "Cada foto tuya", "me vuelve a enamorar."),
        Fv("p21", "Mi persona", "favorita."),
        Fv("p34", "Bonita", "de día y de noche."),
        V("sueno", "Eres mi sueño", "hecho realidad.")
      ], { max: 116, recompensa: "Una sesión de fotos juntos 📸" }),

    peli(5, "Así Como Eres", T.justway, fo("p07"),
      "Sencilla, honrada, buena y trabajadora. Así como eres, así te amo.",
      "Así como eres, así te amo.", [
        V("justway", "Así como eres,", "así te amo."),
        Fv("p07", "Tu forma tan bonita de ser", "me enseñó lo que es amar."),
        Fv("p15", "Linda", "por fuera y por dentro."),
        Fv("p22", "Contigo hasta los días sencillos", "son especiales."),
        Fv("p32", "Tu alegría", "me atrapó sin avisar."),
        Fv("p30", "Trabajadora", "y siempre con una sonrisa."),
        V("trabajadora", "Sencilla, honrada,", "buena y trabajadora."),
        Fv("p35", "Mi girasol", "favorito."),
        Fv("p45", "Así, natural,", "me robas el aliento."),
        Fv("p38", "Así como eres", "eres perfecta para mí.")
      ], { max: 116, recompensa: "Un día de consentirte de pies a cabeza 💆‍♀️" }),

    peli(6, "Hermoso Cariño", T.falling, fo("p26"),
      "Una serenata para ti: Hermoso Cariño, de parte de Victor. Precioso regalo que del cielo ha llegado.",
      "Una serenata para ti.", [
        V("serenata", "Hermoso cariño,", "una serenata para ti."),
        V("vid-serenata", "Precioso regalo", "que del cielo ha llegado."),
        V("vid-mabel", "Jamás pensé encontrar a alguien tan linda y hermosa como tú,", "tan sencilla y honrada, buena y trabajadora."),
        Fv("p26", "Contigo hasta los paseos", "son una aventura."),
        Fv("p36", "Pegaditos,", "como siempre."),
        Fv("p27", "Con los que", "más queremos."),
        Fv("p24", "Feliz Navidad,", "mi amor."),
        Fv("p39", "Iniciar una vida bonita a tu lado", "es lo más hermoso que me ha sucedido."),
        V("teamo", "La serenata completa", "te espera en El Final. ❤️")
      ], { max: 104, recompensa: "Una serenata en persona 🎶" }),

    peli(7, "Contigo Todo Es Eternidad", T.thousand, fo("p23"),
      "No estás sola: me tienes a mí. Lo mejor de nuestra historia todavía está por escribirse.",
      "Todo lo que nos espera.", [
        V("eternidad", "Contigo todo", "es eternidad."),
        Fv("p50", "No sé cuántas veces te lo he dicho,", "pero hoy te lo repito:"),
        V("nosola", "No estás sola,", "me tienes a mí."),
        Fv("st-girasol7", "Eres mi vida, mi mundo,", "mi cielo."),
        Fv("p23", "Que este 2027", "nos encuentre juntos."),
        Fv("st-amanecer2", "Muchos amaneceres más", "a tu lado."),
        V("sol", "Mi sol", "permanente."),
        V("thousand", "Te he amado", "por mil años."),
        V("siempre", "Hoy, mañana", "y siempre.")
      ], {
        interaccion: {
          tipo: "ordenar", titulo: "Ordena la historia",
          eventos: [
            "En 2020, entre risas y un simple convivio, nos conocimos,",
            "dijiste que no podía ser, pero yo nunca dejé de insistir,",
            "un mensaje por Facebook cambió nuestra historia,",
            "y el 28 de agosto de 2022 llegó el sí. ❤️"
          ],
          ok: "¡Historia completa! Y lo mejor está por venir. 🌻"
        },
        recompensa: "Planear juntos nuestra próxima aventura ✈️"
      }),

    /* =================== SERIES =================== */
    {
      num: 8, tipo: "serie", titulo: "Lo Que Siento", anio: 2026, clasificacion: "TP",
      imagen: fo("st-girasol2"), ...T.mabel3, top10: false,
      sinopsis: "Tu esperanza, tu alegría y todo lo que te agradezco, en tres episodios.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [MV, CH, JW].join(" · ")]),
      episodios: [
        ep("Mi Dulce Esperanza", T.mabel3, "Lo que eres para mí.", [
          V("esperanza", "Mi dulce", "esperanza."),
          Fv("st-girasol2", "Contigo aprendí", "a no retroceder."),
          Fv("st-ramo3", "Lo imposible se vuelve eterno", "cuando se ama de verdad."),
          Fv("st-girasol6", "Siempre mirando al sol,", "como tú."),
          V("kb-flor", "Eres lo mejor", "que me pudo suceder."),
          V("teamo", "Te amo,", "Mabel.")
        ], "Un desayuno sorpresa ☕"),
        ep("Tu Alegría", T.chap2, "Lo que tu alegría hace conmigo.", [
          V("risas", "Contigo me río", "como con nadie."),
          Fv("st-girasol8", "Tu alegría", "ilumina cualquier lugar."),
          Fv("st-ramo5", "Siempre te regalo girasoles", "porque sé cuánto te gustan."),
          Fv("st-choco2", "Dulce", "como tú."),
          Fv("st-abrazo1", "Tus abrazos", "son mi lugar seguro."),
          V("chaparrita", "Mi chaparrita", "hermosa.")
        ], "Una tarde de risas, tú eliges el plan 😄"),
        ep("Gracias", T.justway2, "Todo lo que te agradezco.", [
          V("gracias", "Gracias", "por existir."),
          Fv("st-manos3", "Por tu paciencia", "y tu cariño."),
          Fv("st-girasol4", "Por llenar mi vida", "de color."),
          Fv("st-ramo2", "Por darme el sí", "que tanto esperé."),
          Fv("st-choco3", "Por cada momento", "dulce a tu lado."),
          V("kb-amanecer", "Por cada día", "contigo.")
        ], "Una carta escrita a mano para ti ✉️")
      ]
    },
    {
      num: 9, tipo: "serie", titulo: "Para Siempre", anio: 2026, clasificacion: "TP",
      imagen: fo("st-manos4"), ...T.chapv2, top10: false,
      sinopsis: "Mi promesa, lo que viene y lo que siempre será. El último capítulo antes del final.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [CH, GQ, TH].join(" · ")]),
      episodios: [
        ep("Mi Promesa", T.chapv2, "Lo que te prometo.", [
          V("promesa", "Para llorar, para reír,", "siempre conmigo."),
          Fv("st-manos4", "Puedes contar conmigo", "siempre que me necesites."),
          Fv("st-msg3", "Quiero recordarte cada día", "lo mucho que te amo."),
          Fv("st-ramo4", "Mi amor", "no ha dejado de crecer."),
          Fv("st-girasol5", "Y nunca", "va a dejar de crecer."),
          V("kb-manos", "Juntos,", "siempre juntos.")
        ], "Un abrazo largo, sin prisas 🤗"),
        ep("Lo Que Viene", T.quedarte2, "Todo lo que soñamos juntos.", [
          V("sueno", "Eres mi sueño", "hecho realidad."),
          Fv("st-amanecer3", "Nuevos amaneceres", "nos esperan."),
          Fv("st-girasol9", "Más campos de girasoles", "por recorrer."),
          Fv("st-ramo6", "Más ramos", "para ti."),
          Fv("st-abrazo2", "Y muchos atardeceres", "juntos."),
          V("sol", "Mi sol", "permanente.")
        ], "Una cena para planear lo que viene 🥂"),
        ep("Mi Sol Permanente", T.thousand2, "El final de esta serie y lo que siempre será.", [
          V("siempre", "Hoy, mañana", "y siempre."),
          Fv("st-girasol1", "Mabel, mi amor,", "mi sol permanente."),
          Fv("st-girasol3", "Contigo todo", "es eternidad."),
          Fv("st-invierno3", "Una luz", "que nunca se apaga."),
          V("teamo", "Te amo,", "Mabel. ❤️"),
          V("final", "Te amo, Mabel. Contigo todo es eternidad…", "Ahora te toca a ti: ve a El Final. ❤️")
        ], "Ya puedes ver: EL FINAL 🔴")
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-mabel"), texto: "El papel protagónico siempre fue tuyo, Mabel. Mi chaparrita hermosa." },
    { titulo: "Reparto", img: fo("perfil-pareja"), texto: "Mabel y Victor: lo imposible que se volvió eterno." },
    { titulo: "Locaciones", img: fo("st-girasol9"), texto: "Desde aquel convivio de 2020 hasta cada lugar donde fuimos felices." },
    { titulo: "Banda sonora", img: fo("st-ramo4"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("st-choco3"), texto: "Hay escenas que solo existen para nosotros. Y así se quedan." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: "Después de 8 películas y 2 series, la protagonista toma la palabra. Al terminar te espera una escena oculta: una serenata.",
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Qué pensaste la primera vez que te escribí por Facebook?",
      "¿Qué canción de este regalo te recuerda más a mí?",
      "¿Qué quieres que hagamos juntos este 2027?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Mabel, mi chaparrita hermosa:

Llegaste al final del catálogo, pero no de lo que siento.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

De aquel primer mensaje: ${r[1]}. Qué bueno que nunca dejé de insistir.

La canción que te recuerda a mí: ${r[2]}.
Y este 2027 vamos a ${r[3]}. Juntos.

${P.mensajeFinal}

Con todo mi corazón,
Victor`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Victor"],
    ["Protagonizada por", "Mabel"],
    ["Dirección", "Victor"],
    ["Guion", "Nuestra historia, escrita con todo el corazón"],
    ["Banda sonora", "Mabel, Mi Vida · Mi Chaparrita Hermosa · Gracias por Quedarte · Hermoso Cariño · Bruno Mars · Elvis Presley · Christina Perri"],
    ["Locaciones", "Desde aquel convivio hasta este presente"],
    ["Efectos especiales", "Tu mirada"],
    ["Girasoles", "Todos los que te he regalado y los que faltan"],
    ["Paciencia", "Años de espera que valieron la pena"],
    ["Dobles de riesgo", "Ninguno. Todo lo que vivimos es real."],
    ["Agradecimientos especiales", "A ti, Mabel, por el sí que esperó el corazón."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Mabel. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Mabel… lo imposible se volvió eterno. Y esto apenas empieza.",
    anuncio: "Próximamente",
    subtitulo: "Más girasoles, juntos.",
    sorpresa: "Te amo, mi sol permanente, hoy, mañana y siempre. 🌻❤️"
  };

  // Paquete de $149: los 3 juegos van como retos (Trivia, Código secreto, Ordena); sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
