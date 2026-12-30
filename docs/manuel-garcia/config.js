/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Manuel García
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a (ella, "Quien te ama"). Recibe: Manuel García. Sin fecha de aniversario.
   Historia: "un año más juntos y los que faltan" + "esta historia continuará……".
   Contraseña: manuel.
   28 fotos y 2 videos del cliente (cada uno una sola vez en las escenas) + fotos de relleno de
   Unsplash (licencia Unsplash) + videos de relleno de Mixkit (licencia Mixkit). Sin animaciones generadas.
   Canciones del cliente, desde su clímax: Making Love Out of Nothing at All (Air Supply),
   Without You (Mariah Carey), Stand By Me (Ben E. King), How Deep Is Your Love (Bee Gees).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Manuel",
    apodos: ["Manuel", "mi amor"],
    fechaInicio: "",
    aniosManual: 0,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Making Love Out of Nothing at All",
    artista: "Air Supply",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus abrazos", "Tu forma de cuidarme"],
    suenos: ["Recibir juntos a nuestro bebé", "Muchos años más a tu lado", "Seguir escribiendo nuestra historia"],
    mensajeFinal: "Manuel, hoy celebramos un año más juntos… y los que faltan. Gracias por cada abrazo, cada domingo, cada atardecer y por el amor tan bonito que me das. Ahora nuestro mayor amor está en camino y no hay nadie con quien quisiera vivirlo más que contigo. Te amo con todo mi corazón. Esta historia continuará…… ❤"
  };
  P.anioInicio = new Date().getFullYear();
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-manuel"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p02"), t1: fo("p23"), t2: fo("p03"),
    t3: fo("p19"), t4: fo("p24"), t5: fo("p14"),
    t6: fo("p17"), t7: fo("p13"),
    final: fo("p16"),
    puzzle: fo("p05"),
    puzzle2: "",
    postCreditos: fo("p24")
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/air.mp3",
      "assets/audio/withoutyou.mp3",
      "assets/audio/standbyme.mp3",
      "assets/audio/howdeep.mp3",
      "assets/audio/air2.mp3"
    ],
    canciones: [
      "Making Love Out of Nothing at All · Air Supply",
      "Without You · Mariah Carey",
      "Stand By Me · Ben E. King",
      "How Deep Is Your Love · Bee Gees",
      "Making Love Out of Nothing at All · Air Supply"
    ],
    musica: "",
    videoFinal: "assets/video/v/vid-atardecer.mp4?v=1",
    audioRemitente: ""
  };

/* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "manuel",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "524651622170", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Un año más juntos… y los que faltan. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Manuel.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Amor verdadero", "Basada en una historia real"],
    filaRecomendada: "Para Manuel, con todo mi amor"
  };

/* 5. PELÍCULAS Y SERIES */
  // V(n): video en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Manuel García"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Un Año Más Juntos", anio: 2026, clasificacion: "TP",
      imagen: fo("p02"), ...son(0), top10: true,
      sinopsis: "Un año de risas, salidas y abrazos. Un año más juntos… y los que faltan.",
      creditos: cred(["Guion", "Nuestra historia real"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Un Año Más Juntos", duracion: 110, imagen: fo("p02"),
        descripcion: "Celebramos un año más.",
        escenas: [
          Fv("st14", "Manuel,", "hoy celebramos un año más juntos."),
          Fv("p01", "Un año de risas,", "de salidas y de abrazos."),
          Fv("p02", "Un año eligiéndonos", "todos los días."),
          V("cv-camino", "Contigo, cualquier camino", "es mi favorito."),
          Fv("p05", "Cada salida contigo", "se vuelve un recuerdo bonito."),
          Fv("p06", "Tus besos", "son mi lugar seguro."),
          Fv("st17", "Brindo por nosotros:", "por un año más…"),
          Fv("p07", "…y por todos", "los que faltan."),
          Fv("p08", "Gracias por cada momento", "a tu lado."),
          Fv("st16", "Un año más juntos,", "y los que faltan. ❤")
        ],
        recompensa: "Cupón: una salida a donde tú quieras para celebrar nuestro año 🥂"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Domingos Contigo", anio: 2026, clasificacion: "TP",
      imagen: fo("p09"), ...son(1), top10: true,
      sinopsis: "Domingos, cumpleaños, San Valentín y días normales que contigo se vuelven especiales.",
      creditos: cred(["Guion", "Nuestros días favoritos"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Domingos Contigo", duracion: 110, imagen: fo("p09"),
        descripcion: "Cualquier día es especial contigo.",
        escenas: [
          Fv("p09", "Los domingos", "saben mejor contigo."),
          Fv("p18", "Tú y yo,", "cualquier día de la semana."),
          Fv("p03", "Eres mi fuerza,", "mi orgullo y mi amor."),
          Fv("p04", "Cada celebración", "es más bonita a tu lado."),
          Fv("st15", "Celebrar la vida contigo", "es mi mejor regalo."),
          Fv("p19", "En cada San Valentín", "te elegiría otra vez."),
          Fv("p20", "Tu cariño", "me hace sentir en casa."),
          Fv("st18", "Gracias por amarme", "como lo haces."),
          Fv("p21", "No sé qué haría", "sin ti."),
          V("cv-recuerdos", "Cada recuerdo contigo", "lo guardo en mi corazón.")
        ],
        recompensa: "Cupón: un domingo completo solo para nosotros dos ☀️"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Frente al Mar", anio: 2026, clasificacion: "TP",
      imagen: fo("p23"), ...son(2), top10: true,
      sinopsis: "El sol, la arena, las velas y tu abrazo. Nada se compara con el mar a tu lado.",
      creditos: cred(["Guion", "Nuestros días de playa"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Frente al Mar", duracion: 110, imagen: fo("p23"),
        descripcion: "Tú, yo y el mar.",
        escenas: [
          V("vid-playa", "Tú, yo", "y el mar."),
          Fv("p11", "Días de sol", "y descanso a tu lado."),
          Fv("p13", "De tu mano,", "frente al mar."),
          Fv("st10", "El mar es inmenso…", "pero no tanto como lo que siento por ti."),
          Fv("p16", "Juntos", "por siempre."),
          V("vid-sol", "Ningún atardecer", "brilla como tú."),
          Fv("p22", "Contigo hasta descansar", "es una aventura."),
          Fv("st11", "Quiero muchas tardes así,", "contigo."),
          Fv("p23", "Atardeceres, velas", "y tu abrazo."),
          Fv("st19", "Quédate conmigo,", "siempre.")
        ],
        recompensa: "Cupón: un atardecer frente al mar, tú y yo 🌅"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Nuestro Mayor Amor", anio: 2026, clasificacion: "TP",
      imagen: fo("p24"), ...son(3), top10: true,
      sinopsis: "La noticia más bonita de nuestras vidas: nuestro mayor amor está en camino.",
      creditos: cred(["Guion", "Lo más bonito que nos ha pasado"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Nuestro Mayor Amor", duracion: 110, imagen: fo("p24"),
        descripcion: "Nuestra familia está creciendo.",
        escenas: [
          Fv("st01", "Y entonces llegó la noticia", "más bonita de nuestras vidas…"),
          Fv("p24", "Nuestro mayor amor", "está en camino."),
          Fv("st02", "Una vida nueva", "nacida de nuestro amor."),
          Fv("st03", "Ya lo amamos", "sin conocerlo."),
          Fv("p25", "¿Niña o niño?", "Lo que sea, será muy amado."),
          Fv("st05", "Manuel, gracias", "por vivir esto conmigo."),
          Fv("p26", "Rodeados de cariño,", "esperando a nuestro bebé."),
          Fv("st07", "Vas a ser", "el mejor papá del mundo."),
          Fv("st06", "Nuestra familia", "está creciendo."),
          Fv("st04", "Y lo mejor", "está por venir.")
        ],
        recompensa: "Cupón: un día para consentirnos y soñar con nuestro bebé 👶"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Esta Historia Continuará…", anio: 2026, clasificacion: "TP",
      imagen: fo("p27"), ...son(4), top10: true,
      sinopsis: "Luces de Navidad, los años que faltan y una historia que apenas comienza. En 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Luces de Navidad", duracion: 80, imagen: fo("p27"),
          descripcion: "La época más bonita, a tu lado.",
          escenas: [
            V("vid-esferas", "La época más bonita", "del año…"),
            Fv("p14", "es más bonita", "contigo."),
            Fv("st22", "Tú iluminas", "mis días."),
            Fv("p27", "Entre luces y abrazos,", "eres mi mejor regalo."),
            V("vid-arbol", "Quiero muchas Navidades más", "a tu lado."),
            Fv("st23", "Que nunca se apague", "esta luz que tenemos."),
            Fv("p10", "Feliz Navidad,", "mi amor.")
          ],
          recompensa: "Cupón: una noche para ver luces de Navidad juntos 🎄"
        },
        {
          titulo: "Los Que Faltan", duracion: 80, imagen: fo("p12"),
          descripcion: "Un año más… y todos los que faltan.",
          escenas: [
            V("vid-manos", "Este es solo", "nuestro primer capítulo."),
            Fv("p12", "Nos faltan muchas noches", "como esta."),
            Fv("st09", "Muchos caminos", "por recorrer de la mano."),
            Fv("p15", "Muchas risas", "por compartir."),
            Fv("st12", "Muchos sueños", "por cumplir juntos."),
            Fv("p17", "Y muchos besos", "por darte."),
            Fv("st20", "Un año más juntos…", "y los que faltan."),
            V("vid-abrazo", "Quiero vivirlos todos", "contigo.")
          ],
          recompensa: "Cupón: planear juntos nuestro próximo año 📅"
        },
        {
          titulo: "Continuará…", duracion: 80, imagen: fo("p28"),
          descripcion: "Mi promesa para ti.",
          escenas: [
            Fv("st13", "Manuel,", "gracias por este año."),
            Fv("p28", "Por cada abrazo,", "cada beso y cada domingo."),
            Fv("st08", "Te amo hoy", "y siempre."),
            V("vid-atardecer", "Un año más juntos…", "y los que faltan."),
            V("vid-palmera", "Esta historia continuará……", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

/* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-manuel"), texto: "Para el papel principal solo había un candidato: tú, Manuel." },
    { titulo: "Locaciones", img: fo("st11"), texto: "Domingos de paseo, playas al atardecer, luces de Navidad y la noticia más bonita." },
    { titulo: "Banda sonora", img: fo("st18"), texto: "Making Love Out of Nothing at All · Without You · Stand By Me · How Deep Is Your Love" },
    { titulo: "Escenas eliminadas", img: fo("st17"), texto: "Las mil selfies que tomamos hasta que salió la buena 🤭." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia continúa. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál ha sido tu momento favorito conmigo en este año?",
      "¿A qué lugar te gustaría que fuéramos juntos?",
      "¿Qué sueño te gustaría que cumpliéramos juntos?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Para Manuel:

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
    ["Protagonizada por", "Manuel García"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Nuestra historia real"],
    ["Banda sonora", "Making Love Out of Nothing at All · Without You · Stand By Me · How Deep Is Your Love"],
    ["Locaciones", "Playas, domingos de paseo y cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Los atardeceres y las luces de Navidad"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Manuel, por un año más a mi lado."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Manuel. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Un año más juntos… y los que faltan.",
    anuncio: "Esta historia continuará……",
    subtitulo: "Próximamente: nuestro mayor amor. ✨",
    sorpresa: "Te amo, Manuel ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
