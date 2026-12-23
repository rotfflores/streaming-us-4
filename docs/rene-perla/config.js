/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Perla (mi Cielo), de Rene
   Paquete Nuestra Temporada ($149): 8 películas, 2 series (3 episodios c/u) y 3 juegos
   como retos (Trivia, Código secreto, Ordena la historia). Sin juegos arcade.
   Pedido: Envía Rene, recibe Perla (Cielo). Sin aniversario ni historia escrita.
   Dedicatoria del cliente: palabra por palabra en la película 1. Contraseña: cielo.
   Canciones del cliente (desde su clímax): Ángel (Elefante), You're Beautiful (James Blunt),
   Razón (Los Caligaris), Y Si Te Quedas, ¿Qué? (Santiago Cruz), I Have Nothing (Whitney Houston).
   42 fotos del cliente (cada una una vez en las escenas) + fotos de Unsplash (st-*)
   y videos de relleno hechos con fotos de Unsplash (kb-*).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Rene",
    nombreB: "Perla",
    apodos: ["Mi Cielo"],
    fechaInicio: "",
    aniosManual: 0,
    ciudad: "",
    primeraCita: "",
    cancion: "Ángel",
    artista: "Elefante",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu risa", "Tu paciencia", "Tu mirada", "Cómo haces especial un día cualquiera"],
    suenos: ["Vivir juntos la próxima temporada", "Vernos todos los días", "Muchos viajes más, tú de copiloto"],
    mensajeFinal: "No sé qué traiga la próxima temporada, pero sé con quién quiero vivirla. Te amo mi Cielo hermoso hoy, mañana y siempre. ❤️"
  };
  P.anioInicio = 2026;
  P.anios = 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: "assets/fotos/perfil-perla.webp?v=1",
    perfilPareja: "assets/fotos/perfil-pareja.webp?v=1",
    t0: fo("p01"), t1: fo("p17"), t2: fo("p12"), t3: fo("p24"),
    t4: fo("p05"), t5: fo("p41"), t6: fo("p14"), t7: fo("p23"),
    final: fo("p18"),
    puzzle: fo("p01"),
    puzzle2: "",
    postCreditos: "assets/video/v/cielo.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3";
  const tr = (n, c) => ({ musica: A(n), cancion: c });
  const AN = "Ángel · Elefante", YB = "You're Beautiful · James Blunt", RZ = "Razón · Los Caligaris",
        YQ = "Y Si Te Quedas, ¿Qué? · Santiago Cruz", IN = "I Have Nothing · Whitney Houston";
  const T = {
    angel: tr("angel", AN), angel2: tr("angel2", AN), angel3: tr("angel3", AN),
    beautiful: tr("beautiful", YB), beautiful2: tr("beautiful2", YB),
    razon: tr("razon", RZ), razon2: tr("razon2", RZ), razon3: tr("razon3", RZ),
    tequedas: tr("tequedas", YQ), tequedas2: tr("tequedas2", YQ), tequedas3: tr("tequedas3", YQ),
    nothing: tr("nothing", IN), nothing2: tr("nothing2", IN), nothing3: tr("nothing3", IN)
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.angel.musica, T.beautiful.musica, T.tequedas.musica, T.nothing.musica],
    canciones: [AN, YB, RZ, YQ, IN],
    musica: "",
    videoFinal: "assets/video/v/final.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "cielo",
    pistaPassword: "Como te digo siempre (en minúsculas)",
    estreno: ""
  };

  const notificacion = { whatsapp: "529613179010", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor",
    heroTag: "UNA PRODUCCIÓN DE RENE",
    heroTop: "Para mi Cielo hermoso",
    sinopsis: `Si nuestra historia fuera una serie, volvería a ver cada capítulo. ` +
              `8 películas y 2 series de nuestra historia, solo para ti, ${P.nombreB}.`,
    estrenoTexto: `8 películas y 2 series originales para ti, ${P.nombreB}`,
    generos: ["Romance", "Drama romántico", "Basada en hechos reales"],
    filaRecomendada: "Para Perla, mi Cielo, con amor",
    perfilParejaNombre: "Rene"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const cred = (...extra) => [["Protagonizada por", "Perla"], ...extra, ["Dirección", "Rene"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 4,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, descripcion, duracion: dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const ep = (titulo, track, descripcion, escenas, recompensa) => ({ titulo, descripcion, duracion: dur(escenas), escenas, ...track, recompensa });

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "Si Nuestra Historia Fuera una Serie", T.angel, fo("p01"),
      "Mi amor: si nuestra historia fuera una serie, volvería a ver cada capítulo, hasta los difíciles, porque en todos estás tú. Basada en una historia real.",
      "Mi dedicatoria para ti.", [
        V("serie", "Si nuestra historia", "fuera una serie…"),
        Fv("p01", "Mi amor:", "si nuestra historia fuera una serie,"),
        V("capitulos", "volvería a ver", "cada capítulo,"),
        Fv("p18", "hasta los difíciles,", "porque en todos estás tú."),
        V("risa", "Gracias por tu risa,"),
        Fv("p19", "por tu paciencia", "y por hacer que un día cualquiera"),
        Fv("p16", "se sienta especial."),
        V("temporada", "No sé qué traiga", "la próxima temporada,"),
        Fv("p23", "pero sé con quién", "quiero vivirla."),
        Fv("p02", "Te amo mi Cielo hermoso", "hoy, mañana y siempre. ❤️")
      ], {
        interaccion: {
          tipo: "quiz", titulo: "Trivia: la próxima temporada",
          pregunta: "¿Con quién quiero vivir la próxima temporada?",
          opciones: ["Contigo, mi Cielo", "Con nadie más que contigo", "Las dos son correctas"], correcta: 2,
          ok: "¡Exacto, Perla! Contigo y con nadie más. ❤️"
        },
        recompensa: "Un maratón de series juntos, tú eliges cuál 🍿"
      }),

    peli(1, "Eres Hermosa", T.beautiful, fo("p17"),
      "Cada foto tuya me lo confirma: eres hermosa, por dentro y por fuera.",
      "Eres hermosa.", [
        V("hermosa", "Eres", "hermosa."),
        Fv("p17", "Tu cabello rojo,", "tu sonrisa, tu forma de mirar."),
        Fv("p11", "Hasta de noche", "brillas más que las luces."),
        Fv("p20", "Así, tranquila,", "eres mi paisaje favorito."),
        Fv("p24", "Elegante", "sin intentarlo."),
        Fv("p25", "Coqueta", "y preciosa."),
        Fv("st-rosa4", "La flor más bonita", "de mi vida."),
        V("sonrisa", "Tu sonrisa", "es mi lugar favorito.")
      ], { max: 88, recompensa: "Un ramo de flores, solo porque sí 🌹" }),

    peli(2, "Y Si Te Quedas", T.tequedas, fo("p12"),
      "Está claro que no poder verte todos los días es lo peor que me puede pasar… pero no tenerte en mi vida sería 100 veces peor.",
      "Quédate conmigo.", [
        V("quedate", "Y si te quedas…", "para siempre."),
        Fv("p12", "Está claro que no poder verte", "todos los días es lo peor que me puede pasar,"),
        V("dias", "No poder verte", "todos los días…"),
        V("peor", "pero no tenerte en mi vida", "sería 100 veces peor."),
        Fv("p32", "Por eso cada momento contigo", "lo guardo como un tesoro."),
        Fv("p39", "Cerquita de ti", "todo está bien."),
        Fv("st-par2", "Quédate", "en mis abrazos."),
        V("juntos", "Juntos", "en todo.")
      ], { max: 94, recompensa: "Un día entero juntos, sin prisas ⏳" }),

    peli(3, "Mi Razón", T.razon, fo("p24"),
      "Tú eres mi razón: para sonreír, para esforzarme y para esperar con ganas el día en que te vuelvo a ver.",
      "Eres mi razón.", [
        V("razon", "Eres mi razón", "para sonreír."),
        Fv("p22", "Admiro lo que haces", "y cómo lo haces."),
        Fv("p26", "Hasta hablando por teléfono", "te ves preciosa."),
        Fv("p42", "Cada mesa contigo", "es mi lugar favorito."),
        Fv("p06", "Me gusta verte", "así, siendo tú."),
        Fv("p10", "En lo cotidiano", "también te admiro."),
        V("mirada", "Tu mirada", "me desarma.")
      ], {
        interaccion: {
          tipo: "codigo", modo: "texto", titulo: "Código secreto: cómo te digo",
          pregunta: "Escribe la palabra secreta: ¿cómo te digo siempre? Mi ___ hermoso…",
          placeholder: "Escribe la palabra", respuestas: ["cielo", "mi cielo", "mi cielo hermoso", "cielo hermoso"],
          pista: "Mira hacia arriba… 🌙",
          ok: "¡Cielo! Mi Cielo hermoso. ❤️"
        },
        max: 80,
        recompensa: "Una cena para ti y para mí 🍽️"
      }),

    peli(4, "Sin Ti No Tengo Nada", T.nothing, fo("p05"),
      "El protagonista de esta película soy yo, pensando en ti. Porque sin ti no tengo nada.",
      "Todo lo que pienso cuando no estás.", [
        V("nada", "Sin ti", "no tengo nada."),
        Fv("p05", "Cada camino", "me lleva a pensar en ti."),
        Fv("p07", "Cuento las horas", "para volver a verte."),
        Fv("p08", "En casa, en la calle,", "en todas partes te pienso."),
        Fv("p09", "Manejo con una sola idea:", "llegar a ti."),
        Fv("p27", "Te extraño", "más de lo que te digo."),
        Fv("p28", "Contigo me siento", "el hombre más afortunado."),
        Fv("p29", "Y cada atardecer", "me recuerda lo que siento por ti."),
        V("corazon", "Mi corazón", "es tuyo.")
      ], { max: 108, recompensa: "Una llamada larga, sin colgar primero 📞" }),

    peli(5, "Lo Único Bonito Que Me Pasó Este Año", T.angel2, fo("p41"),
      "Lo único bonito que me pasó este año… fuiste tú. Una película para imaginar todos los escenarios contigo.",
      "Fuiste tú.", [
        V("unico", "Lo único bonito", "que me pasó este año… fuiste tú."),
        Fv("p41", "Te amo.", "Lo único bonito que me pasó este año fuiste tú."),
        Fv("p30", "Hay fotos", "que guardan el tiempo."),
        Fv("p04", "Contigo me imagino", "en mil escenarios."),
        Fv("p03", "Yo de gala,", "esperándote a ti."),
        Fv("p38", "Tú y yo", "frente al mar."),
        Fv("p40", "En la cima del mundo,", "pero a tu lado."),
        Fv("p35", "Tú, siempre", "la protagonista."),
        V("fotos", "Cada foto contigo", "la guardo en el alma."),
        V("kb-cielo", "Lo único bonito", "eres tú.")
      ], { max: 118, recompensa: "Una sesión de fotos juntos 📸" }),

    peli(6, "Mi Copiloto Favorita", T.tequedas2, fo("p14"),
      "Viajes en carro, botanas en el camino y la Navidad contigo: mi copiloto favorita.",
      "Kilómetros contigo.", [
        V("carretera", "Mi copiloto", "favorita."),
        Fv("p14", "Navidad en el carro", "y tú a mi lado."),
        Fv("p15", "Botanas, risas", "y tu diadema navideña."),
        V("navidad", "Cada Navidad", "es mejor contigo."),
        Fv("p36", "Al volante,", "contando los kilómetros para verte."),
        Fv("p13", "Tu cabello al viento", "me encanta."),
        Fv("p34", "Y en los días de ¡ay diosito!,", "contigo todo se puede. 😂"),
        Fv("st-auto2", "Cualquier camino", "es mejor contigo."),
        V("kb-camino", "Y muchos caminos", "más por recorrer.")
      ], { max: 110, recompensa: "Un paseo en carretera, tú eliges el destino 🚗" }),

    peli(7, "Gracias", T.razon2, fo("p23"),
      "Todo lo que te agradezco, Perla: tu risa, tu paciencia y cada día que haces especial.",
      "Todo lo que quiero agradecerte.", [
        V("gracias", "Gracias", "por llegar a mi vida."),
        Fv("p33", "Gracias por escucharme", "y por estar."),
        V("paciencia", "Gracias", "por tu paciencia."),
        Fv("p37", "Gracias por ser", "tal como eres."),
        Fv("p21", "Gracias por hacerme", "un hombre feliz."),
        Fv("st-manos4", "Gracias por tomar", "mi mano."),
        V("especial", "Contigo, un día cualquiera", "se siente especial."),
        Fv("p31", "Gracias por cada abrazo", "y cada selfie juntos."),
        V("eligiendo", "Sé con quién", "quiero vivir la próxima temporada.")
      ], {
        interaccion: {
          tipo: "ordenar", titulo: "Ordena la historia",
          eventos: [
            "Llegaste a mi vida,",
            "me regalaste tu risa y tu paciencia,",
            "hiciste especial cada día cualquiera",
            "y hoy sé con quién quiero vivir la próxima temporada. ❤️"
          ],
          ok: "¡Historia completa! Así es nuestra historia, mi Cielo."
        },
        recompensa: "Un desayuno juntos ☕"
      }),

    /* =================== SERIES =================== */
    {
      num: 8, tipo: "serie", titulo: "Contando los Días", anio: 2026, clasificacion: "TP",
      imagen: fo("st-cielo1"), ...T.nothing2, top10: false,
      sinopsis: "Lo que siento cuando no te veo, tu risa y los días cualquiera que contigo se vuelven especiales, en tres episodios.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [IN, YB, AN].join(" · ")]),
      episodios: [
        ep("No Poder Verte", T.nothing2, "Lo que siento cuando estás lejos.", [
          V("esperar", "Contaré los días,", "las semanas y los meses por estar contigo."),
          Fv("st-cielo1", "Miro el cielo", "y pienso en ti."),
          Fv("st-atard2", "Cada atardecer", "es un día menos para verte."),
          Fv("st-carta1", "Te escribiría", "una carta cada día."),
          V("kb-luna", "La misma luna", "nos cuida a los dos."),
          V("noches", "Nuestras noches", "son las más bonitas.")
        ], "Una videollamada hasta quedarnos dormidos 🌙"),
        ep("Tu Risa", T.beautiful2, "Lo que tu risa hace conmigo.", [
          V("risas", "Contigo me río", "como con nadie."),
          Fv("st-par3", "Tu risa", "es mi canción favorita."),
          Fv("st-abrazo5", "Tus abrazos", "lo arreglan todo."),
          Fv("st-nav1", "Contigo hasta las fotos", "son una fiesta."),
          Fv("st-par5", "Me haces", "muy feliz."),
          V("sonrisa", "Tu sonrisa", "es mi lugar favorito.")
        ], "Una tarde de risas, tú eliges el plan 😄"),
        ep("Un Día Cualquiera", T.angel3, "Cómo haces especial un día cualquiera.", [
          V("especial", "Contigo, un día cualquiera", "se siente especial."),
          Fv("st-cena1", "Una cena sencilla", "se vuelve una fiesta."),
          Fv("st-manos5", "Tomarte la mano", "es suficiente."),
          Fv("st-auto5", "Un paseo cualquiera", "se vuelve aventura."),
          Fv("st-nav5", "Y diciembre", "brilla más contigo."),
          V("beso", "Un beso tuyo", "y todo está bien.")
        ], "Un beso largo, sin prisa 💋")
      ]
    },
    {
      num: 9, tipo: "serie", titulo: "La Próxima Temporada", anio: 2026, clasificacion: "TP",
      imagen: fo("st-par1"), ...T.razon3, top10: false,
      sinopsis: "Lo que admiro de ti, lo que soñamos juntos y lo que siempre será. El último capítulo antes del final.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [RZ, YQ, IN].join(" · ")]),
      episodios: [
        ep("Lo Que Admiro de Ti", T.razon3, "Todo lo que admiro de ti.", [
          V("mirada", "Tu mirada", "me desarma."),
          Fv("st-rosa1", "Admiro tu ternura", "y tu fuerza."),
          Fv("st-par6", "Tu paciencia", "conmigo."),
          Fv("st-carta4", "Tus detalles", "que nadie más ve."),
          Fv("st-nav4", "Y tu alegría,", "que llena cualquier lugar."),
          V("hermosa", "Eres", "hermosa.")
        ], "Una carta escrita a mano para ti ✉️"),
        ep("Nuestras Metas", T.tequedas3, "Todo lo que soñamos juntos.", [
          V("metas", "Lo mejor", "está por venir."),
          Fv("st-auto6", "Muchos caminos", "por recorrer juntos."),
          Fv("st-par4", "Conocer el mar", "de tu mano."),
          Fv("st-nav7", "Muchas Navidades", "a tu lado."),
          V("kb-atardecer", "Y muchos atardeceres", "juntos."),
          V("viajes", "Contigo,", "a donde sea.")
        ], "Una cena para planear nuestros sueños 🥂"),
        ep("Hoy, Mañana y Siempre", T.nothing3, "El final de esta serie y lo que siempre será.", [
          V("cielo", "Mi Cielo", "hermoso."),
          Fv("st-par1", "Hoy te elijo,", "mañana también."),
          V("siempre", "Hoy, mañana", "y siempre."),
          V("kb-cielo", "No sé qué traiga la próxima temporada,", "pero sé con quién quiero vivirla."),
          V("teamo", "Te amo,", "mi Cielo. ❤️"),
          V("final", "Te amo mi Cielo hermoso, hoy, mañana y siempre…", "Ahora te toca a ti: ve a El Final. ❤️")
        ], "Ya puedes ver: EL FINAL 🔴")
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-perla"), texto: "El papel protagónico siempre fue tuyo, Perla. Mi Cielo hermoso." },
    { titulo: "Reparto", img: fo("p18"), texto: "Rene y Perla: el mejor elenco." },
    { titulo: "Locaciones", img: fo("p14"), texto: "El carro, la mesa de siempre, la calle y cada lugar donde fuimos felices." },
    { titulo: "Banda sonora", img: fo("st-cielo2"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("st-carta6"), texto: "Hay escenas que solo existen para nosotros. Y así se quedan." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: "Después de 8 películas y 2 series, la protagonista toma la palabra. En este final, tú escribes el guion.",
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál es tu recuerdo favorito de nosotros?",
      "¿Qué canción de este regalo te recuerda más a mí?",
      "¿Qué quieres que vivamos en la próxima temporada?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Perla, mi Cielo:

Llegaste al final del catálogo, pero no de lo que siento.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu recuerdo favorito: ${r[1]}. Yo también lo guardo en el corazón.

La canción que te recuerda a mí: ${r[2]}.
Y lo que quieres que vivamos en la próxima temporada: ${r[3]}. Lo vamos a vivir juntos.

${P.mensajeFinal}

Con todo mi corazón,
Rene`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Rene"],
    ["Protagonizada por", "Perla"],
    ["Dirección", "Rene"],
    ["Guion", "Escrito con todo el corazón"],
    ["Banda sonora", "Elefante · James Blunt · Los Caligaris · Santiago Cruz · Whitney Houston"],
    ["Canciones", M.canciones.join(" · ")],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu risa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Perla, por tu risa y tu paciencia."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Perla. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Perla… no sé qué traiga la próxima temporada, pero sé con quién quiero vivirla.",
    anuncio: "Próximamente",
    subtitulo: "La próxima temporada, juntos.",
    sorpresa: "Te amo mi Cielo hermoso, hoy, mañana y siempre. ❤️"
  };

  // Paquete de $149: los 3 juegos van como retos (Trivia, Código secreto, Ordena); sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
