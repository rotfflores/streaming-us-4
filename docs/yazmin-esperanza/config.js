/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Yazmin, de su esposo
   Paquete Nuestra Temporada ($149): 8 películas, 2 series (3 episodios c/u) y 3 juegos
   como retos (Trivia, Código secreto, Ordena la historia). Sin juegos arcade.
   Historia: le detectaron cáncer a tiempo y ya casi termina su tratamiento, gracias a Dios.
   Canción principal: La Magia de Conectar (Eden Muñoz) + 7 canciones en inglés del original.
   58 fotos del cliente (cada una una vez) + 2 videos del cliente + relleno de Unsplash (st-*, kb-*).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Tu esposo",
    nombreB: "Yazmin",
    apodos: ["Mi guerrera"],
    fechaInicio: "",
    aniosManual: 0,
    ciudad: "",
    primeraCita: "",
    cancion: "La Magia de Conectar",
    artista: "Eden Muñoz",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu fuerza", "Tu sonrisa", "Tu fe", "Cómo nunca te rendiste"],
    suenos: ["Celebrar juntos el final de tu tratamiento", "Volver al mar contigo", "Muchos cumpleaños más a tu lado"],
    mensajeFinal: "Gracias a Dios llegó a tiempo, y gracias a ti por ser tan valiente. Ya casi terminas, mi amor, y aquí voy a estar, de tu mano, hoy, mañana y siempre. Te amo, Yazmin. ❤️"
  };
  P.anioInicio = 2026;
  P.anios = 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: "assets/fotos/perfil-yazmin.webp?v=1",
    perfilPareja: "assets/fotos/perfil-pareja.webp?v=1",
    t0: fo("p39"), t1: fo("p57"), t2: fo("p23"), t3: fo("p11"),
    t4: fo("p50"), t5: fo("p13"), t6: fo("p34"), t7: fo("p31"),
    final: fo("p55"),
    puzzle: fo("p39"),
    puzzle2: "",
    postCreditos: "assets/video/v/esperanza.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3";
  const tr = (n, c) => ({ musica: A(n), cancion: c });
  const MG = "La Magia de Conectar · Eden Muñoz", FL = "Can't Help Falling in Love · Elvis Presley",
        JW = "Just the Way You Are · Bruno Mars", PH = "Photograph · Ed Sheeran", LV = "Lover · Taylor Swift",
        TH = "A Thousand Years · Christina Perri", YI = "You & I · One Direction", YO = "you! · LANY";
  const T = {
    magia: tr("magia", MG), magia2: tr("magia-2", MG), magia3: tr("magia-3", MG),
    falling: tr("falling", FL), falling2: tr("falling-2", FL),
    justway: tr("justway", JW), justway2: tr("justway-2", JW),
    photograph: tr("photograph", PH),
    lover: tr("lover", LV), lover2: tr("lover-2", LV),
    thousand: tr("thousand", TH), thousand2: tr("thousand-2", TH),
    youandi: tr("youandi", YI),
    you: tr("you", YO)
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.magia.musica, T.thousand.musica, T.justway.musica, T.youandi.musica],
    canciones: [MG, FL, JW, PH, LV, TH, YI, YO],
    musica: "",
    videoFinal: "assets/video/v/final.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "yazmin",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "526692953088", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor",
    heroTag: "UNA PRODUCCIÓN DE TU ESPOSO",
    heroTop: "Para mi guerrera",
    sinopsis: `Una historia de amor, fe y esperanza: la de una mujer valiente que nunca se rindió. ` +
              `8 películas y 2 series de nuestra historia, solo para ti, ${P.nombreB}.`,
    estrenoTexto: `8 películas y 2 series originales para ti, ${P.nombreB}`,
    generos: ["Romance", "Drama de esperanza", "Basada en hechos reales"],
    filaRecomendada: "Para Yazmin, mi guerrera, con amor",
    perfilParejaNombre: "Tu esposo",
    splashPara: "Yazmin"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o video vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const cred = (...extra) => [["Protagonizada por", "Yazmin"], ...extra, ["Dirección", "Tu esposo"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 4,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, descripcion, duracion: dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const ep = (titulo, track, descripcion, escenas, recompensa) => ({ titulo, descripcion, duracion: dur(escenas), escenas, ...track, recompensa });

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "Esperanza", T.magia, fo("p39"),
      "Este año nos tocó vivir la prueba más difícil. Gracias a Dios llegó a tiempo, y hoy ya casi terminas tu tratamiento. Basada en una historia real.",
      "Nuestra historia de fe y esperanza.", [
        V("magia", "Desde el principio", "sentí la magia de conectar contigo."),
        Fv("p02", "Contigo aprendí", "lo que es tener un hogar en una persona."),
        Fv("p39", "Juntos hemos vivido", "de todo, de la mano."),
        Fv("p52", "Este año nos tocó", "un proceso muy difícil."),
        Fv("p60", "Te detectaron cáncer,", "y el mundo se nos detuvo un momento."),
        V("atiempo", "Pero llegó a tiempo,", "gracias a Dios."),
        Fv("p57", "Y hoy, mi amor,", "ya casi terminas tu tratamiento."),
        V("esperanza", "Nunca perdimos", "la esperanza."),
        Fv("p55", "Aquí estás, sonriendo,", "más fuerte que nunca."),
        V("teamo", "Te amo,", "Yazmin. ❤️")
      ], {
        interaccion: {
          tipo: "quiz", titulo: "Trivia: lo que nunca perdimos",
          pregunta: "¿Qué fue lo que nunca perdimos en este proceso?",
          opciones: ["La fe", "La esperanza", "Las dos, juntos"], correcta: 2,
          ok: "¡Exacto, mi amor! La fe y la esperanza, siempre juntos. ❤️"
        },
        recompensa: "Una cena para celebrar lo fuerte que eres 🍽️"
      }),

    peli(1, "Mi Guerrera", T.thousand, fo("p57"),
      "Cada sesión, cada espera, cada día de cansancio: los enfrentaste con un valor que admiro con todo mi corazón.",
      "La mujer más valiente que conozco.", [
        V("guerrera", "Mi guerrera,", "la más valiente."),
        Fv("p53", "Cada sesión,", "cada espera…"),
        Fv("p58", "la enfrentaste", "con un valor enorme."),
        Fv("p54", "Y yo, a tu lado,", "pidiéndole a Dios por ti."),
        Fv("p59", "Aun cansada,", "nunca te rendiste."),
        V("fuerza", "Tu fuerza", "me inspira."),
        Fv("p06", "Y cuando descansabas,", "yo cuidaba tus sueños."),
        V("casi", "Ya casi", "terminas, mi amor."),
        V("kb-vela", "Cada oración", "fue por ti.")
      ], {
        interaccion: {
          tipo: "codigo", modo: "texto", titulo: "Código secreto: lo que nos sostuvo",
          pregunta: "Escribe la palabra secreta: lo que nunca perdimos. E _ _ _ _ _ _ _ _",
          placeholder: "Escribe la palabra", respuestas: ["esperanza", "la esperanza"],
          pista: "Es el título de la primera película 🌅",
          ok: "¡Esperanza! Nunca la perdimos. ❤️"
        },
        max: 104,
        recompensa: "Un día entero de descanso y apapachos 🤗"
      }),

    peli(2, "Así Como Eres", T.justway, fo("p23"),
      "Para mí siempre has sido hermosa, y en este tiempo lo eres más que nunca: por fuera y por dentro.",
      "Así como eres, así te amo.", [
        V("justway", "Así como eres,", "así te amo."),
        Fv("p01", "Con esa sonrisa", "que ilumina cualquier lugar."),
        Fv("p03", "Tu mirada", "me sigue enamorando."),
        Fv("p23", "Hermosa,", "siempre hermosa."),
        V("vid-rojo", "Elegante", "y preciosa."),
        Fv("p41", "Así, sin intentarlo,", "me robas el aliento."),
        Fv("p28", "Contigo cada día", "es mejor."),
        Fv("p22", "Y tus besos", "siguen siendo mi lugar favorito."),
        V("sonrisa", "Tu sonrisa", "nunca se apagó.")
      ], { max: 104, recompensa: "Un ramo de flores, solo porque sí 🌹" }),

    peli(3, "El Mar y Tú", T.youandi, fo("p11"),
      "Atardeceres, playa y selfies con el mar de fondo: los días en los que solo existíamos tú y yo.",
      "Tú, yo y el mar.", [
        V("mar", "El mar", "y tú."),
        Fv("p05", "Los atardeceres", "más bonitos los vi contigo."),
        Fv("p07", "Tú y yo,", "con los pies en la arena."),
        Fv("p09", "Cada viaje contigo", "es una aventura."),
        Fv("p10", "Hasta en las rocas", "contigo estoy en paz."),
        Fv("p11", "Tu sonrisa", "le gana al sol."),
        Fv("p26", "Días de playa", "y de risas."),
        Fv("p27", "Bajo la sombrilla,", "solo nosotros."),
        Fv("p40", "Brazos arriba:", "la vida es bonita contigo."),
        V("youandi", "Tú y yo", "contra todo.")
      ], { max: 104, recompensa: "Un día de playa juntos 🏖️" }),

    peli(4, "Cancún Contigo", T.lover, fo("p50"),
      "Agua turquesa, gorras iguales y mil selfies: el viaje en el que el Caribe fue testigo de lo nuestro.",
      "El Caribe, tú y yo.", [
        V("cancun", "Cancún", "contigo."),
        Fv("p42", "Un beso", "frente al Caribe."),
        Fv("p43", "Tú y yo,", "con las mismas gorras."),
        Fv("p44", "Contigo", "todo es paraíso."),
        Fv("p45", "Pegaditos,", "como siempre."),
        Fv("p46", "Agua turquesa", "y tu sonrisa."),
        Fv("p47", "Mi persona", "favorita."),
        Fv("p48", "Frente al mar,", "abrazados."),
        Fv("p49", "Lentes de sol", "y el amor de mi vida."),
        Fv("p50", "Cancún", "nunca se vio tan bonito.")
      ], { max: 116, recompensa: "Planear juntos el próximo viaje ✈️" }),

    peli(5, "Cada Foto Contigo", T.photograph, fo("p13"),
      "La ciudad, el lago, el carrusel y la noche en el Ángel: cada foto contigo la guardo en el alma.",
      "Recuerdos que guardo en el alma.", [
        V("photograph", "Cada foto contigo", "la guardo en el alma."),
        Fv("p13", "Paseando", "de tu mano."),
        Fv("p15", "Abrazados", "frente al lago."),
        Fv("p16", "Cada lugar", "es mejor contigo."),
        Fv("p17", "Remando juntos,", "como en la vida."),
        Fv("p18", "Contigo vuelvo", "a ser niño."),
        V("vid-angel", "Noches", "que no se olvidan."),
        Fv("p12", "A donde sea,", "pero contigo."),
        Fv("p37", "Cada camino", "lo quiero recorrer a tu lado."),
        V("cdmx", "Cada lugar", "es mejor de tu mano.")
      ], { max: 116, recompensa: "Un paseo juntos, tú eliges a dónde 🎠" }),

    peli(6, "Gracias a Dios", T.falling, fo("p34"),
      "Gracias a Dios por tu vida, por cada Navidad y cada cumpleaños que hemos celebrado juntos, y por los que vienen.",
      "Todo lo que le agradezco a Dios.", [
        V("fe", "Dios", "estuvo con nosotros."),
        Fv("p56", "Gracias por otra Navidad", "a tu lado."),
        Fv("p20", "Por las luces de diciembre", "contigo."),
        Fv("p33", "Por cada fiesta", "y cada baile."),
        Fv("p34", "Por cada cumpleaños", "que celebramos juntos."),
        V("cumple", "Y por los que", "vamos a celebrar."),
        Fv("p25", "Por las tardes sencillas", "que valen oro."),
        Fv("p24", "Por cada abrazo", "y cada beso."),
        V("gracias", "Gracias, Dios,", "por tenerte aquí.")
      ], { max: 104, recompensa: "Una tarde juntos, sin prisas ☕" }),

    peli(7, "Lo Que Viene", T.you, fo("p31"),
      "Lo peor ya casi pasa. Ahora vienen los viajes, las celebraciones y todo lo que soñamos juntos.",
      "Todo lo que nos espera.", [
        V("metas", "Lo mejor", "está por venir."),
        Fv("p29", "Nuevas alturas", "que subir juntos."),
        Fv("p30", "Más paisajes", "contigo."),
        Fv("p31", "Más selfies", "frente al mar."),
        Fv("p51", "Más lugares", "por conocer."),
        V("celebrar", "Muy pronto", "lo vamos a celebrar."),
        Fv("p36", "Más noches", "bonitas."),
        Fv("p38", "Con los que", "más queremos."),
        V("eligiendo", "Te elegiría", "mil veces más.")
      ], {
        interaccion: {
          tipo: "ordenar", titulo: "Ordena la historia",
          eventos: [
            "Nos conectamos y empezamos nuestra historia,",
            "te detectaron cáncer, pero llegó a tiempo,",
            "enfrentaste tu tratamiento como una guerrera",
            "y muy pronto lo vamos a celebrar juntos. ❤️"
          ],
          ok: "¡Historia completa! Y lo mejor está por venir."
        },
        recompensa: "Un viaje para celebrar el final del tratamiento 🎉"
      }),

    /* =================== SERIES =================== */
    {
      num: 8, tipo: "serie", titulo: "Lo Que Siento", anio: 2026, clasificacion: "TP",
      imagen: fo("st-amanecer1"), ...T.magia2, top10: false,
      sinopsis: "Tu fuerza, tu sonrisa y nuestra fe: lo que siento por ti en tres episodios.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [MG, JW, FL].join(" · ")]),
      episodios: [
        ep("Tu Fuerza", T.magia2, "Lo que admiro de ti.", [
          V("guerrera", "Mi guerrera", "la más valiente."),
          Fv("st-amanecer1", "Después de cada noche", "siempre sale el sol."),
          Fv("p19", "Y tú fuiste", "mi sol."),
          Fv("st-flor1", "Fuerte y delicada", "como una flor."),
          V("kb-amanecer", "Cada día", "un paso más."),
          V("esperanza", "Esperanza,", "siempre.")
        ], "Un desayuno en la cama ☕"),
        ep("Tu Sonrisa", T.justway2, "Lo que tu sonrisa hace conmigo.", [
          V("risas", "Contigo me río", "como con nadie."),
          Fv("p21", "Tus besos", "lo arreglan todo."),
          Fv("p35", "Tu alegría", "llena cualquier lugar."),
          Fv("st-abrazo3", "Tus abrazos", "son mi lugar seguro."),
          Fv("st-flor4", "Para ti,", "todas las flores."),
          V("sonrisa", "Tu sonrisa", "nunca se apagó.")
        ], "Una tarde de risas, tú eliges el plan 😄"),
        ep("Nuestra Fe", T.falling2, "Lo que nos sostuvo.", [
          V("fe", "Dios", "estuvo con nosotros."),
          Fv("st-fe1", "En los días difíciles", "buscamos su luz."),
          Fv("st-fe4", "Cada oración", "tenía tu nombre."),
          Fv("st-vela1", "Una luz encendida", "que nunca se apagó."),
          Fv("st-amanecer3", "Y la respuesta", "llegó a tiempo."),
          V("gracias", "Gracias, Dios,", "por tenerte aquí.")
        ], "Ir juntos a dar gracias 🙏")
      ]
    },
    {
      num: 9, tipo: "serie", titulo: "Para Siempre", anio: 2026, clasificacion: "TP",
      imagen: fo("st-manos4"), ...T.thousand2, top10: false,
      sinopsis: "Mi promesa, lo que viene y lo que siempre será. El último capítulo antes del final.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [TH, LV, MG].join(" · ")]),
      episodios: [
        ep("Mi Promesa", T.thousand2, "Lo que te prometí y te vuelvo a prometer.", [
          V("promesa", "En la salud", "y en la enfermedad."),
          Fv("p08", "Siempre", "a tu lado."),
          Fv("p32", "Pegadito a ti,", "en lo bueno y en lo difícil."),
          Fv("st-manos3", "Nunca voy a soltar", "tu mano."),
          Fv("st-manos4", "Te lo prometí", "y te lo vuelvo a prometer."),
          V("kb-manos", "Juntos,", "siempre juntos.")
        ], "Una carta escrita a mano para ti ✉️"),
        ep("Lo Que Viene", T.lover2, "Todo lo que soñamos juntos.", [
          V("celebrar", "Muy pronto", "lo vamos a celebrar."),
          Fv("st-amanecer2", "Nuevos amaneceres", "nos esperan."),
          Fv("st-abrazo6", "Más días de playa", "abrazados."),
          Fv("st-flor5", "Flores", "para celebrar tu vida."),
          Fv("st-abrazo2", "Y muchos atardeceres", "juntos."),
          V("paso", "Un día a la vez,", "siempre juntos.")
        ], "Una cena para planear lo que viene 🥂"),
        ep("Hoy, Mañana y Siempre", T.magia3, "El final de esta serie y lo que siempre será.", [
          V("siempre", "Hoy, mañana", "y siempre."),
          Fv("st-abrazo1", "Tú y yo,", "contra todo."),
          V("kb-flor", "Gracias por ser", "tan valiente."),
          V("teamo", "Te amo,", "Yazmin. ❤️"),
          V("final", "Te amo, Yazmin, hoy, mañana y siempre…", "Ahora te toca a ti: ve a El Final. ❤️")
        ], "Ya puedes ver: EL FINAL 🔴")
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-yazmin"), texto: "El papel protagónico siempre fue tuyo, Yazmin. Mi guerrera." },
    { titulo: "Reparto", img: fo("perfil-pareja"), texto: "Yazmin y su esposo: el mejor equipo." },
    { titulo: "Locaciones", img: fo("st-amanecer5"), texto: "El mar, la ciudad, el Caribe y cada lugar donde fuimos felices." },
    { titulo: "Banda sonora", img: fo("st-flor2"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("st-vela4"), texto: "Hay escenas que solo existen para nosotros. Y así se quedan." }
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
      "¿Qué quieres que hagamos para celebrar cuando termines tu tratamiento?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Yazmin, mi guerrera:

Llegaste al final del catálogo, pero no de lo que siento.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu recuerdo favorito: ${r[1]}. Yo también lo guardo en el corazón.

La canción que te recuerda a mí: ${r[2]}.
Y para celebrar el final de tu tratamiento: ${r[3]}. Lo vamos a hacer juntos.

${P.mensajeFinal}

Con todo mi corazón,
Tu esposo`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Tu esposo"],
    ["Protagonizada por", "Yazmin"],
    ["Dirección", "Tu esposo"],
    ["Guion", "Escrito con todo el corazón"],
    ["Banda sonora", "Eden Muñoz · Elvis Presley · Bruno Mars · Ed Sheeran · Taylor Swift · Christina Perri · One Direction · LANY"],
    ["Canciones", M.canciones.join(" · ")],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Valentía", "Tú, siempre tú"],
    ["Dobles de riesgo", "Ninguno. Todo lo que vivimos es real."],
    ["Agradecimientos especiales", "A Dios, porque llegó a tiempo. Y a ti, Yazmin, por nunca rendirte."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Yazmin. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Yazmin… lo peor ya casi pasa. Lo mejor está por venir.",
    anuncio: "Próximamente",
    subtitulo: "La celebración, juntos.",
    sorpresa: "Te amo, mi guerrera, hoy, mañana y siempre. ❤️"
  };

  // Paquete de $149: los 3 juegos van como retos (Trivia, Código secreto, Ordena); sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
