/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Karla, de Ismael
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: Ismael. Recibe: Karla. Sin fecha de aniversario. Contraseña: karla.
   Sin historia escrita: textos de amor, gratitud y metas a partir de sus fotos
   (sus selfies, besos, girasoles, la camiseta de México, el pastel con chispas).
   14 fotos del cliente (cada una una sola vez en las escenas) + fotos de relleno de Unsplash
   (licencia Unsplash) + animaciones hechas para este pedido.
   4 canciones en inglés del proyecto original, desde su clímax: Can't Help Falling in Love,
   Just the Way You Are, Photograph y A Thousand Years.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Ismael",
    nombreB: "Karla",
    apodos: ["Karla", "mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Can't Help Falling in Love",
    artista: "Elvis Presley",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus besos", "Tus locuras"],
    suenos: ["Conocer muchos lugares contigo", "Celebrar juntos muchos cumpleaños más", "Llegar a viejitos contigo"],
    mensajeFinal: "Te amo, Karla. Desde que llegaste no pude evitar enamorarme de ti. Gracias por tu amor, por tus besos, por tus locuras y por celebrar la vida conmigo. Eres el mejor regalo que me dio la vida. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=2";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-karla"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p02"), t1: fo("p12"), t2: fo("p09"),
    t3: fo("p14"), t4: fo("p10"), t5: fo("p07"),
    t6: fo("p01"), t7: fo("p11"),
    final: fo("p05"),
    puzzle: fo("p12"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/falling.mp3",
      "assets/audio/justway.mp3",
      "assets/audio/photograph.mp3",
      "assets/audio/thousand.mp3",
      "assets/audio/falling2.mp3"
    ],
    canciones: [
      "Can't Help Falling in Love · Elvis Presley",
      "Just the Way You Are · Bruno Mars",
      "Photograph · Ed Sheeran",
      "A Thousand Years · Christina Perri",
      "Can't Help Falling in Love · Elvis Presley"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "karla",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "527227128091", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Desde que llegaste no pude evitar enamorarme de ti. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Karla.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Comedia", "Basada en una historia real"],
    filaRecomendada: "Para Karla, con todo mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Karla"], ...extra, ["Dirección", "Ismael"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "No Puedo Evitar Amarte", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Desde que llegaste a mi vida no pude evitar enamorarme de ti. Una película sobre lo que eres para mí. Basada en una historia real.",
      creditos: cred(["Guion", "Lo que siento por ti"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "No Puedo Evitar Amarte", duracion: 110,
        descripcion: "Lo que eres para mí.",
        escenas: [
          V("titulo", "Karla,", "esta historia es para ti."),
          Fv("p02", "Desde que llegaste,", "no pude evitar enamorarme de ti."),
          V("falling", "Como el río va hacia el mar,", "así mi corazón va hacia ti."),
          Fv("p01", "Tu cariño", "es mi lugar favorito."),
          Fv("st01", "Toma mi mano,", "toma también toda mi vida."),
          Fv("p05", "Contigo a mi lado", "todo está bien."),
          V("tuyyo", "Tú y yo,", "la mejor historia."),
          Fv("p06", "Tu mano en la mía", "es todo lo que necesito."),
          Fv("st02", "Cada día a tu lado", "me enamoro más de ti."),
          V("kb01", "Bailar contigo", "es mi plan favorito.")
        ],
        recompensa: "Cupón: una cena romántica, tú eliges el lugar 🥂"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Así Como Eres", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Tus besos, tus caras chistosas, tus locuras y tu forma de quererme. Así como eres, así te amo.",
      creditos: cred(["Guion", "Todo lo que amo de ti"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Así Como Eres", duracion: 110,
        descripcion: "Todo lo que amo de ti.",
        escenas: [
          V("justway", "Así como eres,", "así te amo."),
          Fv("p12", "Llenarte de besos", "es mi pasatiempo favorito."),
          Fv("p08", "Tus locuras", "me hacen el hombre más feliz."),
          Fv("st03", "Tu sonrisa", "ilumina todos mis días."),
          V("mirada", "Tus ojos,", "mi lugar favorito."),
          Fv("p03", "Contigo cualquier día", "se vuelve especial."),
          Fv("st04", "No cambiaría nada de ti,", "ni un solo detalle."),
          Fv("p04", "Hasta en la foto más sencilla", "te ves hermosa."),
          Fv("st05", "Eres perfecta", "tal y como eres."),
          V("yomismo", "A tu lado", "puedo ser yo mismo.")
        ],
        recompensa: "Cupón: una noche de antojos y películas 🍿"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Nuestras Fotografías", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Las flores, los partidos, los besos y las risas. Cada fotografía guarda un pedacito de lo que somos.",
      creditos: cred(["Guion", "Nuestros recuerdos"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Nuestras Fotografías", duracion: 110,
        descripcion: "Nuestros recuerdos más bonitos.",
        escenas: [
          V("photograph", "Te guardo", "en cada fotografía."),
          Fv("p07", "Flores para la mujer", "que llena mi vida de color."),
          V("girasol", "Eres mi girasol,", "la luz de mis días."),
          Fv("p09", "Con la misma camiseta", "y el mismo corazón."),
          V("equipo", "Juntos somos", "el mejor equipo."),
          Fv("p10", "Con un beso tuyo", "ya me siento campeón."),
          V("gol", "Mi mejor gol", "fuiste tú."),
          Fv("p11", "Tus besos", "son mi mejor recuerdo."),
          Fv("st06", "Cada recuerdo contigo", "lo guardo en el alma."),
          Fv("st07", "Y todavía nos faltan", "muchas fotos por tomar.")
        ],
        recompensa: "Cupón: un día de fotos juntos, donde tú quieras 📸"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Gracias", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Gracias por tu amor, por tu compañía y por celebrar la vida conmigo. Una película para darte las gracias por existir.",
      creditos: cred(["Guion", "Gratitud"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Gracias", duracion: 110,
        descripcion: "Todo lo que te agradezco.",
        escenas: [
          V("gracias", "Gracias", "por llegar a mi vida."),
          Fv("p13", "Gracias por cada detalle", "que haces con tanto amor."),
          Fv("p14", "Gracias por celebrar", "la vida conmigo."),
          Fv("st08", "Gracias por tus abrazos", "y por quedarte."),
          V("compania", "Tu compañía", "es el mejor regalo que me dio la vida."),
          Fv("st09", "Gracias por tu paciencia", "y tu ternura."),
          V("kb02", "Gracias por las noches", "que se vuelven inolvidables."),
          V("hogar", "Contigo", "me siento en casa."),
          Fv("st10", "Gracias por hacerme", "tan feliz."),
          V("thousand", "Te amaré", "mil años más.")
        ],
        recompensa: "Cupón: un día entero solo para nosotros 💞"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Para Siempre", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Lo que siento por ti, los sueños que tenemos y la promesa de seguir juntos. En 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Lo Que Siento", duracion: 80,
          descripcion: "Lo que provocas en mí.",
          escenas: [
            V("juntos", "Juntos", "en todo."),
            Fv("st11", "Me encanta abrazarte", "y no soltarte."),
            V("feel", "Quiero que sientas", "todo mi amor."),
            Fv("st12", "Mi persona favorita", "eres tú."),
            V("allofme", "Todo de mí", "ama todo de ti.")
          ],
          recompensa: "Cupón: un abrazo largo, sin prisa 🤗"
        },
        {
          titulo: "Nuestras Metas", duracion: 80,
          descripcion: "Todo lo que nos falta por vivir.",
          escenas: [
            V("metas", "Lo mejor", "está por venir."),
            Fv("st13", "Conocer muchos lugares", "de tu mano."),
            V("kb03", "Seguir sumando momentos", "que nunca olvidemos."),
            Fv("st14", "Cumplir juntos", "cada uno de nuestros sueños."),
            V("viejitos", "Quiero llegar", "a viejitos contigo.")
          ],
          recompensa: "Cupón: una tarde de café y plática ☕"
        },
        {
          titulo: "Para Siempre", duracion: 80,
          descripcion: "Mi promesa para ti.",
          escenas: [
            V("cuidar", "Te prometo cuidarte", "toda la vida."),
            V("siempre", "Contigo,", "hoy, mañana y siempre."),
            V("teamare", "Te amaré", "toda la vida."),
            V("teamo", "Te amo, Karla.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p05"), texto: "El papel principal siempre fue tuyo, Karla." },
    { titulo: "Locaciones", img: fo("p01"), texto: "El coche, la casa, la tiendita… y todos los lugares que nos faltan." },
    { titulo: "Banda sonora", img: fo("p07"), texto: "Can't Help Falling in Love · Just the Way You Are · Photograph · A Thousand Years" },
    { titulo: "Escenas eliminadas", img: fo("p08"), texto: "Ninguna. Cada momento contigo vale la pena. ✨" }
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
`Para Karla:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu momento favorito: ${r[1]}. Lo guardo en mi corazón.

El lugar al que quieres ir: ${r[2]}. Me encantaría llevarte.

Y el sueño que quieres cumplir: ${r[3]}. Lo cumpliremos juntos.

${P.mensajeFinal}

Con amor,
Ismael`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Ismael"],
    ["Protagonizada por", "Karla"],
    ["Dirección", "Ismael"],
    ["Guion", "No puedo evitar amarte"],
    ["Banda sonora", "Can't Help Falling in Love · Just the Way You Are · Photograph · A Thousand Years"],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Karla, por tu amor, por tu sonrisa y por caminar a mi lado."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Karla. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… todavía nos quedan muchos momentos por vivir juntos.",
    anuncio: "Nueva temporada",
    subtitulo: "Más besos, más risas, más amor. ✨",
    sorpresa: "Te amo, Karla ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
