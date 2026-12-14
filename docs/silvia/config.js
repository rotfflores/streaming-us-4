/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Silvia
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a ("Quien te ama", su esposo). Recibe: Silvia. 32 aniversario de bodas: 16 de diciembre.
   Contraseña: 1612. Sin historia escrita: textos de amor, gratitud, la vida construida y metas,
   a partir de sus fotos (sesión de estudio, playa al atardecer, foto antigua, familia).
   16 fotos del cliente + 12 clips Ken Burns de sus fotos + 26 animaciones hechas para este pedido
   + 6 clips de stock (en vertical).
   Canciones del cliente, cada una desde su punto alto:
   Te Amo (Franco De Vita), Te Amaré (Miguel Bosé, MTV Unplugged), Tú de Que Vas (Franco De Vita).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Silvia",
    apodos: ["Silvia", "mi amor"],
    fechaInicio: "1994-12-16",
    aniosManual: 32,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Te Amo",
    artista: "Franco De Vita",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu mirada", "Tu forma de amar"],
    suenos: ["Seguir envejeciendo juntos", "Muchos atardeceres más contigo", "Disfrutar a nuestra familia"],
    mensajeFinal: "Te amo, Silvia. Gracias por estos 32 años de casados; te volvería a decir que sí una y mil veces. Feliz aniversario. ❤"
  };
  P.anioInicio = 1994;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: fo("perfil-silvia"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p03"), t1: fo("p04"), t2: fo("p11"),
    t3: fo("p06"), t4: fo("p05"), t5: fo("p13"),
    t6: fo("p02"), t7: fo("p14"),
    final: fo("p12"),
    puzzle: fo("p01"),
    puzzle2: "",
    postCreditos: "assets/video/v/envejecer.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/teamo.mp3",
      "assets/audio/teamare.mp3",
      "assets/audio/tudequevas.mp3",
      "assets/audio/teamo2.mp3",
      "assets/audio/teamare2.mp3"
    ],
    canciones: [
      "Te Amo · Franco De Vita",
      "Te Amaré · Miguel Bosé",
      "Tú de Que Vas · Franco De Vita",
      "Te Amo · Franco De Vita",
      "Te Amaré · Miguel Bosé"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "1612",
    pistaPassword: "Nuestro día: día y mes (DDMM)",
    estreno: ""
  };

  const notificacion = { whatsapp: "524776702082", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "32 AÑOS DE CASADOS",
    heroTop: "N.º 1 en mi corazón desde hace 32 años",
    sinopsis: `Feliz 32 aniversario de bodas. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Silvia.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Drama romántico", "Basada en una historia real"],
    filaRecomendada: "Para Silvia, con todo mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Silvia"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Treinta y Dos Años", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Un 16 de diciembre nos dijimos que sí. 32 años después, te lo sigo diciendo cada día. Basada en una historia real.",
      creditos: cred(["Guion", "32 años de amor"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Treinta y Dos Años", duracion: 106,
        descripcion: "Nuestro aniversario de bodas.",
        escenas: [
          V("titulo", "Silvia,", "esta historia es para ti."),
          V("treinta", "Hoy cumplimos 32 años", "de casados."),
          Fv("p02", "Han pasado los años", "y te sigo mirando igual."),
          V("anillos", "Un 16 de diciembre", "unimos nuestras vidas."),
          Fv("p03", "Y desde ese día", "mi lugar es a tu lado."),
          V("promesa", "Te prometí amarte", "y lo sigo cumpliendo."),
          V("kb12", "32 años de risas, de retos,", "de caminar juntos."),
          V("vida", "Una vida", "escrita entre los dos."),
          Fv("p04", "Gracias por elegirme", "todos los días."),
          V("teamo", "Te amo.", "Feliz aniversario.")
        ],
        recompensa: "Cupón: una cena de aniversario, tú eliges el lugar 🥂"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Te Amaré", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Tu sonrisa, tu mirada, tu forma de amar. Todo lo que amo de ti, Silvia, después de 32 años.",
      creditos: cred(["Guion", "Todo lo que amo de ti"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Te Amaré", duracion: 116,
        descripcion: "Lo que amo de ti.",
        escenas: [
          V("teamare", "Te amé ayer, te amo hoy", "y te amaré siempre."),
          V("kb01", "Después de tantos años,", "me sigues enamorando."),
          V("sonrisa", "Tu sonrisa", "sigue siendo mi alegría."),
          V("kb04", "Un beso en la frente", "para decirte: aquí estoy."),
          V("mirada", "Tu mirada", "me sigue robando el corazón."),
          Fv("p05", "Brindo por ti,", "por nosotros y por lo que viene."),
          V("reina", "Para mí siempre serás", "la reina de esta historia."),
          V("kb03", "Abrazarte sigue siendo", "mi lugar favorito."),
          V("companera", "Mi esposa, mi compañera,", "mi mejor decisión."),
          Fv("p01", "Así, tal como eres,", "te amaré toda la vida.")
        ],
        recompensa: "Cupón: un día de consentirte, sin pretextos 👑"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Nuestros Atardeceres", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "El mar, la arena y el sol cayendo: caminar de tu mano sigue siendo el mejor de los viajes.",
      creditos: cred(["Guion", "Nuestros paseos juntos"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Nuestros Atardeceres", duracion: 116,
        descripcion: "De tu mano, frente al mar.",
        escenas: [
          V("camino", "Un largo camino", "de tu mano."),
          V("kb11", "Contigo, caminar descalzos", "es el mejor plan."),
          Fv("p15", "Paso a paso,", "siempre juntos."),
          V("kb13", "Contigo me siento libre,", "como si pudiera volar."),
          Fv("p12", "Mis manos en tus hombros:", "aquí estoy, siempre."),
          V("kb14", "Aunque llegue la marea,", "seguimos de pie, juntos."),
          V("flores", "Contigo todo", "florece."),
          V("kb16", "El sol se esconde,", "pero tú sigues brillando."),
          V("luna", "Y cuando llega la noche,", "te sigo queriendo más."),
          V("kb15", "Quiero muchos atardeceres más", "a tu lado.")
        ],
        recompensa: "Cupón: un viaje juntos a la playa 🌅"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Lo Que Hemos Construido", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Un hogar, una familia y miles de momentos juntos. Gracias por todo lo que hemos construido en 32 años.",
      creditos: cred(["Guion", "Gracias y sueños"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Lo Que Hemos Construido", duracion: 116,
        descripcion: "Familia, gratitud y sueños.",
        escenas: [
          V("hogar", "El hogar", "que construimos juntos."),
          Fv("p10", "Lo más bonito que tenemos", "es nuestra familia."),
          Fv("p09", "Y la familia sigue creciendo", "con amor."),
          V("gracias", "Gracias por tu paciencia,", "tu cariño y tu fuerza."),
          Fv("p06", "Gracias por estar en cada etapa,", "en las buenas y en las difíciles."),
          V("kb08", "Hasta un viaje en carretera", "es mejor contigo."),
          Fv("p07", "Y en la fiesta,", "la que más brilla eres tú."),
          V("metas", "Todavía nos quedan muchos sueños", "por cumplir."),
          V("envejecer", "Mi meta más bonita:", "seguir envejeciendo a tu lado."),
          V("elegiria", "Te volvería a elegir", "mil veces más.")
        ],
        recompensa: "Cupón: un día en familia, tú eliges el plan 🏡"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Para Toda la Vida", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Lo que siento por ti, la vida que compartimos y la promesa de seguir juntos. 32 años en 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Lo Que Siento", duracion: 80,
          descripcion: "Lo que provocas en mí.",
          escenas: [
            V("tuyyo", "Tú y yo,", "desde hace 32 años."),
            V("kb05", "Cada brindis contigo", "es una celebración."),
            V("beso", "Tus besos", "siguen siendo mis favoritos."),
            Fv("p08", "Contigo me siento", "el hombre más afortunado."),
            V("manos", "Tu mano en la mía", "es todo lo que necesito."),
            V("bodas", "32 años", "de amor y complicidad.")
          ],
          recompensa: "Cupón: un abrazo largo, sin prisa 🤗"
        },
        {
          titulo: "Nuestra Vida", duracion: 80,
          descripcion: "La vida que compartimos.",
          escenas: [
            V("fecha", "16 de diciembre,", "nuestro día."),
            V("kb06", "Compartiendo la vida,", "día tras día."),
            V("cena", "Cenas, risas", "y pláticas sin fin."),
            V("mesa", "Un café contigo", "sabe a hogar."),
            V("paseo", "Caminando de tu mano,", "sin prisa."),
            V("regalo", "Cada día a tu lado", "es un regalo.")
          ],
          recompensa: "Cupón: una tarde de café y plática ☕"
        },
        {
          titulo: "Para Siempre", duracion: 80,
          descripcion: "Mi promesa para ti.",
          escenas: [
            V("siluetas", "Lo que hemos construido", "vale la pena."),
            Fv("p16", "Te prometo seguir cuidándote", "y haciéndote sonreír."),
            V("festejo", "Por muchos aniversarios más", "juntos."),
            V("siempre", "Contigo,", "hoy, mañana y siempre."),
            Fv("p14", "Mi lugar favorito en el mundo", "es a tu lado."),
            V("teamo", "Te amo, Silvia.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p02"), texto: "El papel principal siempre fue tuyo, Silvia. Desde hace 32 años." },
    { titulo: "Locación", img: fo("p13"), texto: "Cada lugar donde hemos sido felices juntos." },
    { titulo: "Banda sonora", img: fo("p01"), texto: "Te Amo · Te Amaré · Tú de Que Vas" },
    { titulo: "Escenas eliminadas", img: fo("p04"), texto: "Ninguna. Cada momento contigo vale la pena. ✨" }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Qué momento de nuestros 32 años recuerdas con más cariño?",
      "¿A qué lugar te gustaría que fuéramos juntos?",
      "¿Qué sueño te gustaría que cumpliéramos juntos?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Para Silvia:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

El momento que recuerdas con más cariño: ${r[1]}. Lo guardo en mi corazón.

El lugar al que quieres ir: ${r[2]}. Me encantaría llevarte.

Y el sueño que quieres cumplir: ${r[3]}. Lo cumpliremos juntos.

${P.mensajeFinal}

Con amor,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Silvia"],
    ["Dirección", "Quien te ama"],
    ["Guion", "32 años de amor"],
    ["Banda sonora", "Te Amo · Te Amaré · Tú de Que Vas"],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Silvia, por 32 años de amor y por caminar a mi lado."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© 1994–${new Date().getFullYear()} Para Silvia. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… todavía nos quedan muchos aniversarios por celebrar.",
    anuncio: "Nueva temporada",
    subtitulo: "Seguir envejeciendo juntos. ✨",
    sorpresa: "Feliz 32 aniversario, Silvia ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
