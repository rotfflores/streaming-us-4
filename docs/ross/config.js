/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Ross
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a ("Quien te ama"). Recibe: Ross. Sin fecha de aniversario ni historia. Contraseña: ross.
   16 fotos + 1 video del cliente (cada uno una sola vez en las escenas) + fotos de relleno de Unsplash
   (licencia Unsplash) + animaciones hechas para este pedido. Textos neutros en género.
   Canciones del cliente, desde su clímax: Nada es como tú (Ricardo Arjona), Mi Meta Contigo
   (Banda Los Sebastianes). Relleno: canciones en inglés del proyecto original.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Ross",
    apodos: ["Ross", "mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Nada es como tú",
    artista: "Ricardo Arjona",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu mirada", "Tu forma de ser"],
    suenos: ["Cumplir juntos cada una de nuestras metas", "Seguir riendo contigo todos los días", "Llegar a viejitos de la mano"],
    mensajeFinal: "Ross, nada es como tú. Gracias por cada risa, por cada abrazo y por llenar mis días de amor. Mi meta es contigo: seguir construyendo juntos nuestros sueños, celebrar cada momento y tomar tu mano hoy y siempre. Te amo. 🖤💛"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-ross"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p08"), t1: fo("p13"), t2: fo("p02"),
    t3: fo("p03"), t4: fo("p10"), t5: fo("p14"),
    t6: fo("p11"), t7: fo("p16"),
    final: fo("p12"),
    puzzle: fo("p09"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/nadaescomotu.mp3",
      "assets/audio/mimeta.mp3",
      "assets/audio/justway.mp3",
      "assets/audio/thousand.mp3",
      "assets/audio/nadaescomotu2.mp3"
    ],
    canciones: [
      "Nada es como tú · Ricardo Arjona",
      "Mi Meta Contigo · Banda Los Sebastianes",
      "Just the Way You Are · Bruno Mars",
      "A Thousand Years · Christina Perri",
      "Nada es como tú · Ricardo Arjona"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "ross",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "529992790703", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Nada es como tú. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Ross.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Comedia", "Basada en una historia real"],
    filaRecomendada: "Para Ross, con todo mi amor"
  };

/* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=2", poster: "assets/video/v/" + n + ".webp?v=2", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Ross"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Nada es Como Tú", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Hay muchas cosas bonitas en el mundo, pero nada se compara contigo. Una película sobre la persona que llena mi vida de amor.",
      creditos: cred(["Guion", "Nada es como tú"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Nada es Como Tú", duracion: 110,
        descripcion: "Nadie se compara contigo.",
        escenas: [
          V("titulo", "Ross,", "esta historia es para ti."),
          Fv("p08", "Contigo, cada día", "se siente como Navidad."),
          V("nada", "Nada es como tú,", "nada se te compara."),
          Fv("st01", "Contigo hasta los días comunes", "se vuelven especiales."),
          Fv("p09", "Tu sonrisa", "es lo más bonito de mis días."),
          V("sonrisa", "Tu sonrisa", "es mi lugar favorito."),
          Fv("st02", "No hay nadie en el mundo", "como tú."),
          Fv("p11", "A tu lado", "soy feliz de verdad."),
          Fv("p12", "Contigo, mi corazón", "se llena de amor."),
          V("allofme", "Todo de mí", "ama todo de ti.")
        ],
        recompensa: "Cupón: una cita sorpresa, solo tú y yo 🖤"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Mi Meta Contigo", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Todo lo que sueño tiene tu nombre. Una película sobre las metas que quiero cumplir a tu lado.",
      creditos: cred(["Guion", "Nuestras metas"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Mi Meta Contigo", duracion: 110,
        descripcion: "Los sueños que quiero cumplir a tu lado.",
        escenas: [
          V("meta", "Mi meta", "es contigo."),
          Fv("p06", "Verte feliz", "es mi meta de cada día."),
          Fv("st03", "Quiero construir contigo", "una vida bonita."),
          Fv("p07", "Paso a paso,", "siempre juntos."),
          Fv("st04", "Cada sueño tuyo", "también es mío."),
          Fv("p16", "Contigo todo", "es más divertido."),
          V("kb01", "Quiero abrazarte", "en cada logro."),
          Fv("st05", "Y en cada caída,", "tomarte de la mano."),
          Fv("p13", "Compartir la vida contigo", "y con los nuestros."),
          V("juntos", "Juntos", "en todo.")
        ],
        recompensa: "Cupón: una tarde para planear juntos nuestros sueños ✨"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Mi Lugar Favorito", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "No es un lugar en el mapa, eres tú. Una película sobre los pequeños momentos que hacen grande nuestro amor.",
      creditos: cred(["Guion", "Los pequeños momentos"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Mi Lugar Favorito", duracion: 110,
        descripcion: "Los pequeños momentos contigo.",
        escenas: [
          V("lugar", "Mi lugar favorito", "eres tú."),
          Fv("p02", "Bajo las luces de la noche,", "solo pienso en ti."),
          Fv("st06", "Cualquier atardecer", "es más bonito contigo."),
          Fv("p05", "Hasta verte descansar", "me llena de ternura."),
          Fv("st07", "Tú enciendes", "mi corazón."),
          Fv("p15", "Quiero celebrar contigo", "cada momento."),
          V("hogar", "Contigo", "me siento en casa."),
          Fv("st08", "Contigo todo", "se siente en calma."),
          Fv("p01", "Eres mi persona", "favorita."),
          V("cuidar", "Quiero cuidarte", "toda la vida.")
        ],
        recompensa: "Cupón: un día de descanso juntos, tú eliges el plan 🏡"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Gracias por Todo", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Por las risas, los abrazos y el amor de cada día. Una película para darte las gracias.",
      creditos: cred(["Guion", "Gracias por todo"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Gracias por Todo", duracion: 110,
        descripcion: "Gracias por llegar a mi vida.",
        escenas: [
          V("gracias", "Gracias", "por llegar a mi vida."),
          Fv("p03", "Gracias por cada risa", "que me regalas."),
          V("risas", "Contigo", "todo es risa."),
          Fv("p14", "Gracias por compartir", "tus locuras conmigo."),
          Fv("st09", "Gracias por tu cariño", "y por tu paciencia."),
          V("vid-ross", "Gracias por cada recuerdo", "que hemos creado."),
          Fv("st10", "Gracias por caminar", "a mi lado."),
          V("kb02", "Gracias por darme", "tu amor."),
          Fv("st11", "Eres lo más bonito", "que me ha pasado."),
          V("feel", "Para que sientas", "todo mi amor.")
        ],
        recompensa: "Cupón: una cena romántica, tú eliges el lugar 🥂"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Para Siempre", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Tu mano en la mía, nuestros sueños y la promesa de seguir juntos. En 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Tu Mano en la Mía", duracion: 80,
          descripcion: "Una promesa.",
          escenas: [
            V("kb03", "Tu mano en la mía,", "una promesa."),
            Fv("p04", "Tomarte de la mano", "es mi lugar favorito."),
            Fv("st14", "Nunca te voy a soltar."),
            Fv("p10", "Contigo quiero", "construir un futuro."),
            Fv("st15", "Mi promesa:", "amarte cada día.")
          ],
          recompensa: "Cupón: un abrazo largo, sin prisa 🤗"
        },
        {
          titulo: "Nuestras Metas", duracion: 80,
          descripcion: "Todo lo que nos falta por vivir.",
          escenas: [
            V("metas", "Lo mejor", "está por venir."),
            Fv("st16", "Muchos caminos", "por recorrer juntos."),
            V("navidad", "Muchas Navidades", "a tu lado."),
            Fv("st17", "Muchos atardeceres", "de la mano."),
            V("viejitos", "Quiero llegar", "a viejitos contigo.")
          ],
          recompensa: "Cupón: un día entero solo para nosotros 💞"
        },
        {
          titulo: "Para Siempre", duracion: 80,
          descripcion: "Mi promesa para ti.",
          escenas: [
            V("siempre", "Contigo,", "hoy, mañana y siempre."),
            Fv("st13", "Nada es como tú,", "y nada lo será."),
            V("beso", "Un beso tuyo", "y todo está bien."),
            Fv("st12", "Gracias por ser", "mi persona favorita."),
            V("teamo", "Te amo, Ross.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-ross"), texto: "El papel principal siempre fue tuyo, Ross." },
    { titulo: "Locaciones", img: fo("st01"), texto: "Cada lugar donde reímos juntos, y todos los que nos faltan por conocer." },
    { titulo: "Banda sonora", img: fo("st11"), texto: "Nada es como tú · Mi Meta Contigo · Just the Way You Are · A Thousand Years" },
    { titulo: "Escenas eliminadas", img: fo("st16"), texto: "Ninguna. Cada momento a tu lado vale la pena. ✨" }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál ha sido tu momento favorito juntos?",
      "¿A qué lugar te gustaría que fuéramos la próxima vez?",
      "¿Qué sueño te gustaría que cumpliéramos juntos?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Para Ross:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu momento favorito: ${r[1]}. Lo guardo en mi corazón.

El lugar al que quieres ir: ${r[2]}. Me encantaría llevarte.

Y el sueño que quieres cumplir: ${r[3]}. Lo cumpliremos juntos.

${P.mensajeFinal}

Con amor,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Ross"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Nada es como tú"],
    ["Banda sonora", "Nada es como tú · Mi Meta Contigo · Just the Way You Are · A Thousand Years"],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Ross, por llenar mi vida de amor."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Ross. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… todavía nos quedan muchos momentos por vivir juntos.",
    anuncio: "Nueva temporada",
    subtitulo: "Más risas, más abrazos, más amor. ✨",
    sorpresa: "Te amo, Ross ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
