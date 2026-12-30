/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Didier
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a (ella, "Quien te ama"). Recibe: Didier. Sin aniversario ni historia.
   Contraseña: didier.
   26 fotos del cliente (cada una una sola vez en las escenas) + fotos de relleno de Unsplash
   (licencia Unsplash) + videos de relleno de Mixkit (licencia Mixkit). Sin animaciones generadas.
   Te Esperaba (Carlos Rivera, canción del cliente, película 3) y canciones del proyecto original, desde su clímax: Can't Help Falling in Love (Elvis Presley),
   Just the Way You Are (Bruno Mars), Lover (Taylor Swift) y A Thousand Years (Christina Perri).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Didier",
    apodos: ["Didier", "mi amor"],
    fechaInicio: "",
    aniosManual: 0,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Can't Help Falling in Love",
    artista: "Elvis Presley",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus abrazos", "Tu forma de cuidarme"],
    suenos: ["Seguir conociendo lugares juntos", "Muchas Navidades más a tu lado", "Envejecer juntos, tomados de la mano"],
    mensajeFinal: "Didier, gracias por cada día a tu lado, por tus abrazos, por tu paciencia y por hacerme sentir en casa donde sea que estemos. Eres mi lugar favorito, mi compañero y mi orgullo. Quiero seguir viviendo contigo atardeceres, viajes, fiestas y Navidades, y llegar a viejitos tomados de la mano. Te amo con todo mi corazón. ❤"
  };
  P.anioInicio = new Date().getFullYear();
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-didier"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p02"), t1: fo("p01"), t2: fo("p04"),
    t3: fo("p18"), t4: fo("p20"), t5: fo("p24"),
    t6: fo("p11"), t7: fo("p03"),
    final: fo("p13"),
    puzzle: fo("p05"),
    puzzle2: "",
    postCreditos: fo("st09")
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/falling.mp3",
      "assets/audio/justway.mp3",
      "assets/audio/lover.mp3",
      "assets/audio/teesperaba.mp3",
      "assets/audio/thousand.mp3"
    ],
    canciones: [
      "Can't Help Falling in Love · Elvis Presley",
      "Just the Way You Are · Bruno Mars",
      "Lover · Taylor Swift",
      "Te Esperaba · Carlos Rivera",
      "A Thousand Years · Christina Perri"
    ],
    musica: "",
    videoFinal: "assets/video/v/vid-atardecer.mp4?v=1",
    audioRemitente: ""
  };

/* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "didier",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "529711806671", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Selfies, fiestas, atardeceres, montañas y luces de Navidad. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Didier.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Amor verdadero", "Basada en una historia real"],
    filaRecomendada: "Para Didier, con todo mi amor"
  };

/* 5. PELÍCULAS Y SERIES */
  // V(n): video de relleno en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Didier"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Mi Lugar Favorito", anio: 2026, clasificacion: "TP",
      imagen: fo("p02"), ...son(0), top10: true,
      sinopsis: "Selfies, sonrisas y abrazos. Porque mi lugar favorito siempre es a tu lado.",
      creditos: cred(["Guion", "Nuestra historia real"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Mi Lugar Favorito", duracion: 110, imagen: fo("p02"),
        descripcion: "Así se ve la felicidad.",
        escenas: [
          Fv("st17", "Didier,", "esta es nuestra historia."),
          Fv("p02", "Cada foto contigo", "guarda un pedacito de felicidad."),
          V("vid-manos", "Tomados de la mano,", "todo es más fácil."),
          Fv("p09", "Tu sonrisa", "me alegra cualquier día."),
          Fv("p15", "Contigo hasta un día normal", "se vuelve especial."),
          Fv("p07", "Mi lugar favorito", "es a tu lado."),
          Fv("st15", "Gracias por estar", "siempre conmigo."),
          Fv("p17", "No puedo evitar", "enamorarme de ti."),
          V("vid-abrazo", "Tus abrazos", "son mi hogar."),
          Fv("st16", "Y así quiero seguir:", "contigo, siempre.")
        ],
        recompensa: "Cupón: una tarde de selfies y abrazos, solo tú y yo 📸❤"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Orgullo y Tradición", anio: 2026, clasificacion: "TP",
      imagen: fo("p03"), ...son(1), top10: true,
      sinopsis: "Trajes de gala, color, música y fiesta. Nuestras raíces se ven más bonitas cuando bailamos juntos.",
      creditos: cred(["Guion", "Nuestras fiestas y tradiciones"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Orgullo y Tradición", duracion: 110, imagen: fo("p03"),
        descripcion: "Color, fiesta y amor.",
        escenas: [
          Fv("st05", "Color, música", "y tradición."),
          Fv("p01", "Contigo, cada fiesta", "es una celebración del corazón."),
          Fv("p03", "Qué orgullo", "ir de tu brazo."),
          V("vid-baile", "Bailar contigo", "es mi parte favorita."),
          Fv("p08", "Así como eres,", "así te amo."),
          Fv("st07", "Nuestras raíces", "nos hacen más fuertes."),
          Fv("p10", "Tú y yo,", "elegantes y felices."),
          Fv("st06", "En cada calle de fiesta,", "quiero ir contigo."),
          Fv("st22", "Y que nunca nos falten", "motivos para celebrar.")
        ],
        recompensa: "Cupón: una pieza de baile cuando tú quieras 💃🕺"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Atardecer Contigo", anio: 2026, clasificacion: "TP",
      imagen: fo("p11"), ...son(2), top10: true,
      sinopsis: "El mar, la arena y el sol despidiéndose. Nada se compara con un atardecer a tu lado.",
      creditos: cred(["Guion", "Una tarde frente al mar"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Atardecer Contigo", duracion: 110, imagen: fo("p11"),
        descripcion: "Tú, yo y el mar.",
        escenas: [
          V("vid-playa", "Tú, yo", "y el mar."),
          Fv("p04", "Frente al mar", "te abrazo y el mundo se detiene."),
          Fv("p05", "Contigo me siento", "segura y feliz."),
          Fv("st01", "Quiero muchas tardes así,", "contigo."),
          Fv("p06", "Juntos,", "como siempre."),
          Fv("p11", "Frente con frente,", "corazón con corazón."),
          V("vid-sol", "Ningún atardecer", "brilla como tú."),
          Fv("p12", "A tu lado,", "todo está en calma."),
          Fv("p13", "Te abrazo", "y me siento en casa."),
          Fv("p14", "Y así quiero caminar la vida:", "de tu mano.")
        ],
        recompensa: "Cupón: un paseo frente al mar para ver el atardecer 🌅"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Te Esperaba", anio: 2026, clasificacion: "TP",
      imagen: fo("p21"), ...son(3), top10: true,
      sinopsis: "Te esperaba, y llegaste. Lo que mi corazón quiere decirte: gracias, te admiro y te amo.",
      creditos: cred(["Guion", "Mi carta para ti"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Te Esperaba", duracion: 110, imagen: fo("p21"),
        descripcion: "Mi carta para ti.",
        escenas: [
          Fv("st19", "Didier, quiero decirte algo", "con todo mi corazón:"),
          Fv("p18", "Gracias", "por llegar a mi vida."),
          Fv("st02", "Gracias por tu paciencia,", "tu cariño y tu compañía."),
          Fv("p19", "Gracias por cuidarme", "y por estar en las buenas y en las malas."),
          Fv("st14", "Admiro al hombre", "que eres."),
          V("vid-palmera", "Contigo aprendí", "lo que es el amor bonito."),
          Fv("p21", "Un beso tuyo", "y todo está bien."),
          Fv("st03", "Te esperaba…", "y llegaste tú."),
          Fv("st20", "Eres mi compañero,", "mi orgullo y mi amor."),
          V("vid-atardecer", "Te amo,", "Didier.")
        ],
        recompensa: "Cupón: una cena romántica, tú eliges el lugar 🥂"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Para Siempre", anio: 2026, clasificacion: "TP",
      imagen: fo("p20"), ...son(4), top10: true,
      sinopsis: "Montañas, luces de Navidad y la promesa de seguir juntos. En 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Entre Montañas", duracion: 80, imagen: fo("p20"),
          descripcion: "Aventuras entre bosques y nubes.",
          escenas: [
            V("vid-bosque", "Entre montañas", "y bosques."),
            Fv("p20", "Contigo quiero", "conocer cada rincón."),
            Fv("st08", "Hasta la neblina", "se ve bonita a tu lado."),
            Fv("p22", "Aire fresco,", "abrazos calientitos."),
            Fv("st09", "Nos faltan muchos caminos", "por recorrer."),
            Fv("p23", "Y quiero recorrerlos todos", "contigo."),
            Fv("st10", "A donde sea,", "pero juntos.")
          ],
          recompensa: "Cupón: una escapada a la montaña, tú y yo 🌲"
        },
        {
          titulo: "Luces de Navidad", duracion: 80, imagen: fo("p24"),
          descripcion: "La época más bonita, a tu lado.",
          escenas: [
            V("vid-esferas", "La época más bonita", "del año…"),
            Fv("p24", "es más bonita", "contigo."),
            Fv("st11", "Tú iluminas", "mis días."),
            Fv("p25", "Entre luces y abrazos,", "eres mi mejor regalo."),
            V("vid-arbol", "Quiero muchas Navidades más", "a tu lado."),
            Fv("st13", "Que nunca se apague", "esta luz que tenemos."),
            Fv("p26", "Tú y yo,", "siempre juntos."),
            Fv("st12", "Feliz Navidad,", "mi amor.")
          ],
          recompensa: "Cupón: una noche para ver luces de Navidad juntos 🎄"
        },
        {
          titulo: "Para Siempre", duracion: 80, imagen: fo("p16"),
          descripcion: "Mi promesa para ti.",
          escenas: [
            V("vid-estrellas", "Lo mejor", "está por venir."),
            Fv("st04", "Quiero llegar a viejitos", "tomados de la mano."),
            Fv("p16", "Te elijo hoy,", "mañana y siempre."),
            Fv("st18", "Gracias por todo,", "mi amor."),
            Fv("st21", "Te amo, Didier.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-didier"), texto: "Para el papel principal solo había un candidato: tú, Didier." },
    { titulo: "Locaciones", img: fo("st05"), texto: "Fiestas de gala, una playa al atardecer, montañas con neblina y luces de Navidad." },
    { titulo: "Banda sonora", img: fo("st17"), texto: "Can't Help Falling in Love · Just the Way You Are · Lover · Te Esperaba · A Thousand Years" },
    { titulo: "Escenas eliminadas", img: fo("st13"), texto: "Las mil selfies que tomamos hasta que salió la buena 🤭." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál ha sido tu momento favorito conmigo?",
      "¿A qué lugar te gustaría que fuéramos juntos?",
      "¿Qué sueño te gustaría que cumpliéramos juntos?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Para Didier:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu momento favorito conmigo: ${r[1]}. También lo guardo en mi corazón.

Quieres que vayamos a: ${r[2]}. Ahí nos vemos, de la mano.

Y el sueño que quieres cumplir: ${r[3]}. Lo cumpliremos juntos.

${P.mensajeFinal}

Con amor,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Didier"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Nuestra historia real"],
    ["Banda sonora", "Can't Help Falling in Love · Just the Way You Are · Lover · Te Esperaba · A Thousand Years"],
    ["Locaciones", "Fiestas, playas, montañas y cada lugar donde fuimos felices"],
    ["Vestuario", "Nuestros trajes de gala 💃🕺"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Los atardeceres y las luces de Navidad"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Didier, por cada día a mi lado."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Didier. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… nos quedan muchos caminos por recorrer.",
    anuncio: "Próxima temporada",
    subtitulo: "Más viajes, más fiestas, más amor. ✨",
    sorpresa: "Te amo, Didier ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
