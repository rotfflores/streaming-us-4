/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Anel, de Frank
   Paquete Nuestra Temporada ($149): 8 películas, 2 series (3 episodios c/u) y 3 juegos
   como retos (Trivia, Código secreto, Ordena la historia). Sin juegos arcade.
   Pedido: Recibe "Anel & Frank", envía n/a, aniversario n/a, historia n/a. Contraseña: anel.
   Lo armamos como regalo de Frank para Anel (canción "Un Hombre con Suerte" y la foto/video
   "Te amo esposita mía"). Canciones del cliente (principales, desde su clímax): Un Hombre con
   Suerte (Duelo) y una canción enviada por WhatsApp ("Canción especial"). Relleno: 6 canciones
   en inglés del proyecto original. 41 fotos + 1 video del cliente (cada uno una vez) + fotos de
   Unsplash (st-*) y videos de relleno hechos con fotos de Unsplash (kb-*).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Frank",
    nombreB: "Anel",
    apodos: ["Esposita"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "",
    primeraCita: "",
    cancion: "Un Hombre con Suerte",
    artista: "Duelo",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu mirada", "Cómo cuidas a nuestra familia", "Tus besos"],
    suenos: ["Verte vestida de blanco algún día", "Una casa llena de amor y risas", "Envejecer a tu lado"],
    mensajeFinal: "Contigo soy un hombre con suerte. Gracias por elegirme cada día. Te amo, esposita mía. ❤️"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: "assets/fotos/perfil-anel.webp?v=1",
    perfilPareja: "assets/fotos/perfil-pareja.webp?v=1",
    t0: fo("p26"), t1: fo("p05"), t2: fo("p13"), t3: fo("p21"),
    t4: fo("p24"), t5: fo("p31"), t6: fo("p28"), t7: fo("p40"),
    final: fo("p40"),
    puzzle: fo("p16"),
    puzzle2: "",
    postCreditos: "assets/video/v/corazon.webp?v=2"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3";
  const tr = (n, c) => ({ musica: A(n), cancion: c });
  const HCS = "Un Hombre con Suerte · Duelo", ESP = "Canción especial",
        JW = "Just the Way You Are · Bruno Mars", PH = "Photograph · Ed Sheeran", LO = "Lover · Taylor Swift",
        TY = "A Thousand Years · Christina Perri", YI = "You & I · One Direction", CH = "Can't Help Falling in Love · Elvis Presley";
  const T = {
    duelo: tr("duelo", HCS), duelo2: tr("duelo2", HCS), duelo3: tr("duelo3", HCS),
    especial: tr("especial", ESP), especial2: tr("especial2", ESP), especial3: tr("especial3", ESP),
    justway: tr("justway", JW), justway2: tr("justway-2", JW),
    photograph: tr("photograph", PH), photograph2: tr("photograph-2", PH),
    lover: tr("lover", LO), thousand: tr("thousand", TY), thousand2: tr("thousand-2", TY),
    youandi: tr("youandi", YI), falling: tr("falling", CH)
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.duelo.musica, T.especial.musica, T.thousand.musica, T.justway.musica],
    canciones: [HCS, ESP, JW, PH, LO, TY, YI, CH],
    musica: "",
    videoFinal: "assets/video/v/final.mp4?v=2",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "anel",
    pistaPassword: "Tu nombre, en minúsculas",
    estreno: ""
  };

  const notificacion = { whatsapp: "529615569630", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor",
    heroTag: "UNA PRODUCCIÓN DE FRANK",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Contigo soy un hombre con suerte. ` +
              `8 películas y 2 series de nuestra historia, solo para ti, ${P.nombreB}.`,
    estrenoTexto: `8 películas y 2 series originales para ti, ${P.nombreB}`,
    generos: ["Romance", "Familia", "Basada en hechos reales"],
    filaRecomendada: "Para Anel, con amor",
    perfilParejaNombre: "Frank"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=2", poster: "assets/video/v/" + n + ".webp?v=2", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=2", texto: t });
  const cred = (...extra) => [["Protagonizada por", "Anel"], ...extra, ["Dirección", "Frank"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 4,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, descripcion, duracion: dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const ep = (titulo, track, descripcion, escenas, recompensa) => ({ titulo, descripcion, duracion: dur(escenas), escenas, ...track, recompensa });


  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "Un Hombre con Suerte", T.duelo, fo("p26"),
      "Desde que llegaste, me siento el hombre con más suerte del mundo. Esta película es para ti, Anel.",
      "Contigo soy un hombre con suerte.", [
        V("titulo", "Anel:", "esta película es para ti."),
        Fv("p26", "Desde que llegaste a mi vida,", "me siento un hombre con suerte."),
        Fv("p05", "De todas las personas del mundo,", "la vida me regaló a ti."),
        V("vid-esposita", "Te amo,", "esposita mía."),
        Fv("p10", "Tu sonrisa", "es mi mejor premio."),
        Fv("st-atard2", "Contigo los días comunes", "se vuelven especiales."),
        Fv("p16", "Me haces mejor hombre", "cada día."),
        V("suerte", "Soy un hombre", "con suerte."),
        Fv("p21", "Y no lo cambiaría", "por nada del mundo."),
        V("teamo", "Te amo, Anel. ❤️")
      ], {
        interaccion: {
          tipo: "quiz", titulo: "Trivia: lo que siento",
          pregunta: "Según esta película, ¿cómo me siento desde que llegaste a mi vida?",
          opciones: ["Un hombre con suerte", "Igual que siempre", "Es un secreto"], correcta: 0,
          ok: "¡Exacto, Anel! Contigo soy el hombre con más suerte del mundo. ❤️"
        },
        recompensa: "Un abrazo de los que no se acaban ❤️"
      }),

    peli(1, "Esposita Mía", T.especial, fo("p01"),
      "Te digo esposita con todo el amor del mundo, porque eres mi compañera de vida.",
      "Mi esposita, mi compañera.", [
        V("esposita", "Te amo,", "esposita mía."),
        Fv("p01", "Te amo, esposita mía.", "Hoy, mañana y siempre."),
        Fv("p14", "Eres mi compañera,", "mi cómplice y mi paz."),
        Fv("st-manos2", "Tomar tu mano", "es mi lugar seguro."),
        Fv("p19", "Contigo aprendí", "lo que es tener un hogar."),
        Fv("p40", "Tu ternura", "me desarma."),
        Fv("st-abrazo3", "Tus abrazos", "lo arreglan todo."),
        Fv("p29", "Eres lo más bonito", "que me ha pasado."),
        V("hogar", "Contigo me siento", "en casa."),
        Fv("p35", "Gracias por ser mía,", "esposita.")
      ], { recompensa: "Una cena preparada con amor 🍝" }),

    peli(2, "Nuestra Familia", T.thousand, fo("p13"),
      "Lo más valioso que tengo cabe en una foto: tú, nuestra princesa y yo.",
      "Nuestra familia, mi mayor tesoro.", [
        V("familia", "Nuestra familia,", "mi mayor tesoro."),
        Fv("p13", "Tú, nuestra princesa y yo:", "mi foto favorita."),
        Fv("p08", "Verte con ella en brazos", "es ver al amor de cerca."),
        Fv("st-fsun2", "Juntos somos", "más fuertes."),
        Fv("p06", "Cada paseo con ustedes", "es un regalo."),
        Fv("p36", "Nuestra princesa,", "la alegría de la casa."),
        Fv("st-papa3", "Por ustedes", "doy todo."),
        Fv("p23", "Mis dos amores", "en un solo lugar."),
        V("kb-familia", "Caminar la vida", "juntos."),
        Fv("p38", "Gracias por la familia", "que estamos formando.")
      ], { recompensa: "Un día en familia, tú eliges el plan 👨‍👩‍👧" }),

    peli(3, "Así Como Eres", T.justway, fo("p21"),
      "Tu sonrisa, tu mirada y tu forma de ser. No cambiaría nada de ti.",
      "Así como eres, así te amo.", [
        V("sonrisa", "Tu sonrisa", "es mi lugar favorito."),
        Fv("p02", "Así como eres,", "eres perfecta para mí."),
        Fv("p34", "Tu ternura", "ilumina cualquier lugar."),
        Fv("st-luz2", "Brillas", "aunque no te des cuenta."),
        Fv("p30", "Hasta en un domingo cualquiera", "te ves hermosa."),
        V("mirada", "Tu mirada", "me desarma."),
        Fv("st-abrazo4", "Nunca dejes", "de ser tú."),
        Fv("st-rosa2", "Eres la flor", "más bonita de mi jardín."),
        Fv("p20", "Eres increíble,", "Anel. No lo olvides nunca.")
      ], {
        interaccion: {
          tipo: "codigo", modo: "texto", titulo: "Código secreto: lo que soy contigo",
          pregunta: "Escribe la palabra secreta: contigo soy un hombre con…",
          placeholder: "Escribe la palabra", respuestas: ["suerte", "con suerte", "mucha suerte"],
          pista: "Está en el título de la primera película.",
          ok: "¡Suerte! Eso es lo que tengo desde que te conocí. ❤️"
        },
        recompensa: "Una tarde de café y pláticas, sin prisa ☕"
      }),

    peli(4, "Tus Besos", T.lover, fo("p24"),
      "Hay besos que se sienten como volver a casa. Los tuyos son así.",
      "Un beso tuyo y todo está bien.", [
        V("beso", "Un beso tuyo", "y todo está bien."),
        Fv("p09", "Un beso junto al lago", "y el mundo se detuvo."),
        Fv("p11", "Tus besos", "son mi lugar favorito."),
        Fv("st-beso4", "Contigo cada beso", "se siente como el primero."),
        Fv("p12", "Me robas el aliento", "cada vez."),
        Fv("p22", "Y me robas el corazón", "todos los días."),
        Fv("st-beso3", "Nunca me cansaré", "de besarte."),
        Fv("p24", "Mi persona favorita", "para todo."),
        Fv("p41", "Y tus besos en mi mejilla,", "mi debilidad."),
        V("corazon", "Mi corazón", "es tuyo.")
      ], { recompensa: "Un beso largo, sin prisa 💋" }),

    peli(5, "Cada Foto Contigo", T.photograph, fo("p31"),
      "Las fotos guardan momentos; tú los vuelves recuerdos que no se borran.",
      "Cada foto contigo la guardo en el alma.", [
        V("fotos", "Cada foto contigo", "la guardo en el alma."),
        Fv("p04", "Un día bonito", "que quiero recordar siempre."),
        Fv("p31", "Hasta en el carro", "contigo todo es mejor."),
        Fv("p32", "Cualquier calle", "es un paseo bonito si vas conmigo."),
        Fv("st-risa2", "Contigo me río", "como con nadie."),
        Fv("p03", "Hasta con mascarilla", "eres la más bonita. 😂"),
        V("vid-mascarilla", "Nuestras locuras", "son mis favoritas. 😂"),
        Fv("p33", "Rosas para la mujer", "que me llena de alegría."),
        Fv("p37", "Cada salida juntos,", "un recuerdo nuevo."),
        V("kb-rosas", "Y muchos recuerdos más", "por hacer.")
      ], { recompensa: "Un ramo de flores, solo porque sí 🌹" }),

    peli(6, "Nuestro Sueño", T.youandi, fo("p28"),
      "Tú y yo, contra todo. Y un sueño que quiero cumplir contigo.",
      "Sueño con ese día a tu lado.", [
        V("sueno", "Sueño con ese día", "a tu lado."),
        Fv("p28", "Así te imagino:", "de blanco, tomada de mi mano."),
        Fv("st-boda3", "Prometerte frente a todos", "lo que ya te prometo cada día."),
        V("kb-anillos", "Dos anillos,", "una sola historia."),
        Fv("st-anillo3", "Tu mano en la mía", "para siempre."),
        Fv("p18", "Bailar contigo", "nuestra canción."),
        Fv("st-baile2", "Y seguir bailando", "toda la vida."),
        Fv("st-cena1", "Construir juntos", "todo lo que soñamos."),
        V("metas", "Lo mejor", "está por venir."),
        Fv("p39", "Tú y yo,", "contra todo.")
      ], { recompensa: "Una cita sorpresa, yo la planeo 💍" }),

    peli(7, "Gracias", T.falling, fo("p40"),
      "Todo lo que te agradezco, Anel: lo grande, lo pequeño y lo de todos los días.",
      "Todo lo que quiero agradecerte.", [
        V("gracias", "Gracias", "por elegirme."),
        Fv("p15", "Gracias por elegirme", "cada día."),
        Fv("p07", "Gracias por cuidar", "de nuestra familia."),
        Fv("st-manos3", "Gracias por tu paciencia", "y tu cariño."),
        Fv("p17", "Gracias por quererme", "como soy."),
        Fv("st-cena3", "Gracias por los detalles", "que nadie más ve."),
        Fv("p25", "Gracias por estar a mi lado", "en lo bueno y en lo difícil."),
        Fv("st-atard1", "Gracias por caminar", "conmigo."),
        Fv("p27", "Gracias por hacerme", "un hombre con suerte."),
        V("kb-atardecer", "No puedo evitar", "enamorarme de ti.")
      ], {
        interaccion: {
          tipo: "ordenar", titulo: "Ordena la historia",
          eventos: [
            "Llegaste a mi vida",
            "y me convertiste en un hombre con suerte,",
            "formamos una familia hermosa",
            "y sueño con toda una vida a tu lado. ❤️"
          ],
          ok: "¡Historia completa! Así es nuestra historia, Anel."
        },
        recompensa: "Un desayuno en la cama ☕"
      }),

    /* =================== SERIES =================== */
    {
      num: 8, tipo: "serie", titulo: "Lo Que Siento", anio: 2026, clasificacion: "TP",
      imagen: fo("p17"), ...T.duelo2, top10: false,
      sinopsis: "Lo que despiertas en mí, lo que admiro de ti y lo que siento cuando estás cerca, en tres episodios.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [HCS, JW, ESP].join(" · ")]),
      episodios: [
        ep("Mi Suerte", T.duelo2, "Por qué me siento el hombre con más suerte.", [
          V("suerte", "Soy un hombre", "con suerte."),
          Fv("st-abrazo1", "Tenerte cerca", "es mi mayor suerte."),
          Fv("st-luz4", "Tu amor", "ilumina mis días."),
          Fv("st-manos1", "Contigo todo", "tiene sentido."),
          Fv("st-atard3", "Y cada día a tu lado", "es un regalo."),
          V("teamo", "Te amo,", "Anel. ❤️")
        ], "Una playlist con nuestras canciones 🎧"),
        ep("Lo Que Admiro de Ti", T.justway2, "Todo lo que admiro de ti.", [
          V("mirada", "Tu mirada", "me desarma."),
          Fv("st-mama1", "Admiro tu ternura", "y tu fuerza."),
          Fv("st-fam3", "Tu manera de cuidar", "a quienes amas."),
          Fv("st-rosa1", "Tu forma de llenar", "la casa de vida."),
          Fv("st-risa3", "Y tu risa,", "que me alegra el día."),
          V("sonrisa", "Tu sonrisa", "es mi lugar favorito.")
        ], "Una tarde de risas, tú eliges el plan 😄"),
        ep("Cuando Estás Cerca", T.especial2, "Lo que siento cuando estás conmigo.", [
          V("noches", "Nuestras noches", "son las más bonitas."),
          Fv("st-cena2", "Cuando estás cerca,", "el tiempo se detiene."),
          Fv("st-baile3", "Todo se vuelve", "más bonito."),
          Fv("st-beso2", "Y no quiero", "estar en otro lugar."),
          Fv("st-luz3", "Mi corazón", "late por ti."),
          V("kb-luces", "Esta historia", "continúa…")
        ], "Una noche de película, tú eliges 🍿")
      ]
    },
    {
      num: 9, tipo: "serie", titulo: "Para Toda la Vida", anio: 2026, clasificacion: "TP",
      imagen: fo("st-boda2"), ...T.thousand2, top10: false,
      sinopsis: "Nuestra familia, nuestras metas y lo que quiero contigo para siempre. El último capítulo antes del final.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [TY, PH, HCS].join(" · ")]),
      episodios: [
        ep("Nuestro Hogar", T.thousand2, "La familia que estamos construyendo.", [
          V("familia", "Nuestra familia,", "mi mayor tesoro."),
          Fv("st-fam2", "Un hogar lleno", "de risas."),
          Fv("st-papa2", "Pasos pequeños", "que llenan la casa de amor."),
          Fv("st-fsun3", "Aventuras", "los tres juntos."),
          Fv("st-fam4", "Y muchos abrazos", "en familia."),
          V("kb-familia2", "Juntos,", "siempre.")
        ], "Un álbum con nuestras fotos 📸"),
        ep("Nuestras Metas", T.photograph2, "Todo lo que soñamos juntos.", [
          V("sueno", "Sueño con ese día", "a tu lado."),
          Fv("st-boda1", "Verte vestida de blanco", "algún día."),
          Fv("st-anillo1", "Ponerte un anillo", "y prometerte para siempre."),
          Fv("st-fam5", "Ver crecer a nuestra familia", "feliz y unida."),
          Fv("st-boda2", "Envejecer a tu lado,", "de la mano."),
          V("mil", "Te amaré", "mil años más.")
        ], "Una cena para planear nuestros sueños 🥂"),
        ep("Para Toda la Vida", T.duelo3, "El final de esta serie y lo que siempre será.", [
          Fv("st-boda4", "Quiero todas mis mañanas", "contigo."),
          Fv("st-fsun4", "Todos mis atardeceres", "contigo."),
          Fv("st-anillo2", "Y toda mi vida", "contigo."),
          V("siempre", "Contigo", "siempre."),
          V("teamo", "Te amo,", "Anel. ❤️"),
          V("final", "Contigo soy un hombre con suerte…", "Ahora te toca a ti: ve a El Final. ❤️")
        ], "Ya puedes ver: EL FINAL 🔴")
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-anel"), texto: "El papel protagónico siempre fue tuyo, Anel." },
    { titulo: "Reparto", img: fo("p38"), texto: "Tú, yo y nuestra princesa: el mejor elenco." },
    { titulo: "Locaciones", img: fo("p26"), texto: "El lago, el kiosco, el carro, la calle y cada lugar donde fuimos felices." },
    { titulo: "Banda sonora", img: fo("st-fsun1"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("st-boda5"), texto: "Hay escenas que solo existen para nosotros. Y así se quedan." }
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
      "¿Qué sueño quieres que cumplamos juntos?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Anel:

Llegaste al final del catálogo, pero no de lo que siento.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu recuerdo favorito de nosotros: ${r[1]}. Yo también lo guardo en el corazón.

La canción que te recuerda a mí: ${r[2]}.
Y el sueño que quieres cumplir: ${r[3]}. Lo vamos a cumplir juntos.

${P.mensajeFinal}

Con todo mi corazón,
Frank`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Frank"],
    ["Protagonizada por", "Anel"],
    ["Dirección", "Frank"],
    ["Guion", "Escrito con todo el corazón"],
    ["Banda sonora", "Duelo · Bruno Mars · Ed Sheeran · Taylor Swift · Christina Perri · One Direction · Elvis Presley"],
    ["Canciones", M.canciones.join(" · ")],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Anel, por hacerme un hombre con suerte."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Anel. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Anel… contigo soy el hombre con más suerte del mundo.",
    anuncio: "Próximamente",
    subtitulo: "Nuestro sueño: toda una vida juntos.",
    sorpresa: "Te amo, esposita mía. ❤️"
  };

  // Paquete de $149: los 3 juegos van como retos (Trivia, Código secreto, Ordena); sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
