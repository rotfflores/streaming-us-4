/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Michell
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a (Quien te ama). Recibe: Michell. Sin fecha de aniversario. Contraseña: michell.
   Historia del cliente (literal en la película "Gracias por Existir"): gracias por existir,
   bendición, cada instante vale la pena, nunca estarás sola, aquí estoy para ti, hoy y siempre.
   2 fotos del cliente (cada una una sola vez en las escenas) + fotos de relleno de Unsplash
   (licencia Unsplash) + animaciones hechas para este pedido.
   Canciones del cliente, desde su clímax: Perfecta (Banda Los Recoditos), Como Este Loco
   (Julio Preciado), Mi Bonita Casualidad (Grupo Firme ft. Yuridia), Perfecta (Los Alameños de la Sierra).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Michell",
    apodos: ["Michell", "mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Mi Bonita Casualidad",
    artista: "Grupo Firme ft. Yuridia",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus ojos", "Tu forma de ser"],
    suenos: ["Estar siempre para ti", "Vivir muchas Navidades juntos", "Llegar a viejitos contigo"],
    mensajeFinal: "Michell, gracias por existir y por ser una bendición en mi vida. Cada instante vale la pena a tu lado, y quiero que nunca olvides algo: nunca estarás sola. Aquí estoy para ti, hoy y siempre. Te amo. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-michell"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p01"), t1: fo("st12"), t2: fo("st17"),
    t3: fo("st15"), t4: fo("st09"), t5: fo("st11"),
    t6: fo("st06"), t7: fo("st14"),
    final: fo("st18"),
    puzzle: fo("st13"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/perfecta.mp3",
      "assets/audio/loco.mp3",
      "assets/audio/casualidad.mp3",
      "assets/audio/perfecta2.mp3",
      "assets/audio/casualidad2.mp3"
    ],
    canciones: [
      "Perfecta · Banda Los Recoditos",
      "Como Este Loco · Julio Preciado",
      "Mi Bonita Casualidad · Grupo Firme ft. Yuridia",
      "Perfecta · Los Alameños de la Sierra",
      "Mi Bonita Casualidad · Grupo Firme ft. Yuridia"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "michell",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "525578474519", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Gracias por existir y por ser una bendición en mi vida. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Michell.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Drama", "Basada en una historia real"],
    filaRecomendada: "Para Michell, con todo mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Michell"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Eres Perfecta", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Tus ojos, tu sonrisa y tu forma de ser. Una película sobre la mujer más perfecta que conozco. Basada en una historia real.",
      creditos: cred(["Guion", "Todo lo que amo de ti"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Eres Perfecta", duracion: 110,
        descripcion: "Todo lo que amo de ti.",
        escenas: [
          V("titulo", "Michell,", "esta historia es para ti."),
          Fv("p01", "Eres tan perfecta", "que no encuentro las palabras."),
          V("perfecta", "Así como eres,", "eres perfecta para mí."),
          Fv("st12", "Tus ojos y tu sonrisa", "me roban el aliento."),
          Fv("st19", "Cuando te miro,", "hasta el aire se me va."),
          V("sonrisa", "Tu sonrisa", "es mi lugar favorito."),
          Fv("st20", "Tu forma de ser", "es lo que más amo de ti."),
          Fv("st22", "Mereces todas las flores", "del mundo."),
          V("allofme", "Todo de mí", "ama todo de ti."),
          V("kb04", "Por ti", "caigo rendido a tus pies.")
        ],
        recompensa: "Cupón: una cena romántica, tú eliges el lugar 🥂"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Como Este Loco", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Nadie te va a querer como este loco. Una película sobre todo lo que siento por ti.",
      creditos: cred(["Guion", "Loco por ti"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Como Este Loco", duracion: 110,
        descripcion: "Lo que siento por ti.",
        escenas: [
          V("loco", "Nadie te va a querer", "como este loco."),
          Fv("p02", "Desde que llegaste,", "no dejo de pensar en ti."),
          Fv("st01", "Mi corazón", "es todo tuyo."),
          V("beso", "Un beso tuyo", "y todo está bien."),
          Fv("st07", "Estoy loco", "por ti."),
          Fv("st14", "Contigo quiero bailar", "toda la vida."),
          V("feel", "Quiero que sientas", "todo mi amor."),
          Fv("st08", "Tú me haces", "el hombre más feliz."),
          Fv("st13", "Abrazarte", "es mi lugar seguro."),
          V("yomismo", "A tu lado", "puedo ser yo mismo.")
        ],
        recompensa: "Cupón: una noche de antojos y películas 🍿"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Mi Bonita Casualidad", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Entre tantas personas en el mundo, la vida me llevó hacia ti. Qué bonita suerte coincidir contigo.",
      creditos: cred(["Guion", "La suerte de coincidir"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Mi Bonita Casualidad", duracion: 110,
        descripcion: "La suerte de coincidir contigo.",
        escenas: [
          V("casualidad", "Mi bonita casualidad,", "lo más lindo que me pudo suceder."),
          Fv("st02", "Entre tantas personas en el mundo,", "la vida me llevó hacia ti."),
          Fv("st06", "Qué bonita suerte", "coincidir contigo."),
          V("juntos", "Juntos", "en todo."),
          Fv("st04", "Contigo quiero seguir", "este camino."),
          Fv("st16", "Nuestras noches", "son mis favoritas."),
          V("hogar", "Contigo", "me siento en casa."),
          Fv("st21", "Cada momento contigo", "es especial."),
          V("kb01", "Quedarme contigo", "es mi elección."),
          Fv("st17", "Eres mi destino", "y mi decisión.")
        ],
        recompensa: "Cupón: una tarde de café y plática ☕"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Gracias por Existir", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Gracias por existir y por ser una bendición en mi vida. Una película para decirte que nunca estarás sola.",
      creditos: cred(["Guion", "Mis palabras para ti"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Gracias por Existir", duracion: 110,
        descripcion: "Mis palabras para ti.",
        escenas: [
          V("existir", "Michell,", "gracias por existir"),
          Fv("st03", "y por ser una bendición", "en mi vida."),
          V("bendicion", "Eres lo más bonito", "que me ha pasado."),
          Fv("st15", "Cada instante", "vale la pena a tu lado,"),
          V("instante", "y quiero que nunca olvides", "algo:"),
          V("sola", "nunca estarás sola."),
          Fv("st09", "Aquí estoy para ti,", "hoy y siempre."),
          V("aquiestoy", "Te amo."),
          Fv("st10", "Gracias por tu amor", "y por tu ternura."),
          V("gracias", "Gracias", "por llegar a mi vida.")
        ],
        recompensa: "Cupón: un día entero solo para nosotros 💞"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Nunca Estarás Sola", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Mi compañía, nuestros sueños y la promesa de estar siempre para ti. En 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Aquí Estoy Para Ti", duracion: 80,
          descripcion: "Siempre vas a contar conmigo.",
          escenas: [
            V("compania", "Tu compañía", "es el mejor regalo que me dio la vida."),
            Fv("st05", "Siempre voy a tomar", "tu mano."),
            V("cuidar", "Quiero cuidarte", "toda la vida."),
            Fv("st11", "Quiero verte", "siempre así de feliz."),
            V("kb02", "Cuenta conmigo", "en todo momento.")
          ],
          recompensa: "Cupón: un abrazo largo, sin prisa 🤗"
        },
        {
          titulo: "Nuestras Metas", duracion: 80,
          descripcion: "Todo lo que nos falta por vivir.",
          escenas: [
            V("metas", "Lo mejor", "está por venir."),
            Fv("st23", "Muchas Navidades", "juntos."),
            V("navidad", "Luces de diciembre", "a tu lado."),
            Fv("st24", "Muchos abrazos", "y muchos besos más."),
            Fv("st25", "Brindar juntos", "por todo lo que viene."),
            V("kb03", "Seguir sumando momentos", "que nunca olvidemos.")
          ],
          recompensa: "Cupón: un paseo juntos, donde tú quieras 🌅"
        },
        {
          titulo: "Hoy y Siempre", duracion: 80,
          descripcion: "Mi promesa para ti.",
          escenas: [
            V("siempre", "Contigo,", "hoy, mañana y siempre."),
            Fv("st18", "Mi promesa:", "amarte cada día."),
            V("viejitos", "Quiero llegar", "a viejitos contigo."),
            V("hoysiempre", "Aquí estoy para ti,", "hoy y siempre."),
            V("teamo", "Te amo, Michell.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-michell"), texto: "El papel principal siempre fue tuyo, Michell." },
    { titulo: "Locaciones", img: fo("st19"), texto: "Cada lugar donde estás tú, y todos los que nos faltan por conocer." },
    { titulo: "Banda sonora", img: fo("st22"), texto: "Perfecta · Como Este Loco · Mi Bonita Casualidad · Perfecta" },
    { titulo: "Escenas eliminadas", img: fo("st16"), texto: "Ninguna. Cada instante a tu lado vale la pena. ✨" }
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
`Para Michell:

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
    ["Protagonizada por", "Michell"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Gracias por existir"],
    ["Banda sonora", "Perfecta · Como Este Loco · Mi Bonita Casualidad · Perfecta"],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Michell, por existir y por ser una bendición en mi vida."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Michell. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… todavía nos quedan muchos momentos por vivir juntos.",
    anuncio: "Nueva temporada",
    subtitulo: "Más abrazos, más instantes, más amor. ✨",
    sorpresa: "Te amo, Michell ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
