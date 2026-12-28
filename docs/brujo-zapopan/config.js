/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para mi Brujo de Zapopan
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a (ella, "Quien te ama"). Recibe: Brujo de Zapopan. Sin aniversario ni historia.
   Contraseña: zapopan. 23 fotos + 3 videos del cliente (cada uno una sola vez en las escenas),
   fotos de relleno de Unsplash (licencia Unsplash) + animaciones hechas para este pedido.
   Canciones del cliente, desde su clímax: Can't Help Falling in Love (Kina Grannis) y el corrido
   del cliente ("Canción especial", hecho con Suno) + Just the Way You Are (Bruno Mars, del proyecto original).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Brujo de Zapopan",
    apodos: ["mi Brujo", "mi amor"],
    fechaInicio: "",
    aniosManual: 0,
    ciudad: "Zapopan",
    primeraCita: "",
    cancion: "Can't Help Falling in Love",
    artista: "Kina Grannis",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu corazón sincero", "Tu lealtad", "Cómo me haces reír"],
    suenos: ["Muchos años más juntos", "Seguir viajando y rodando juntos", "Llegar a viejitos juntos"],
    mensajeFinal: "Mi Brujo de Zapopan: contigo entendí lo que es una persona leal, cariñosa, respetuosa y empática. Gracias por tu corazón sincero, por ayudar siempre a quien lo necesita, por hacerme reír y por cada aventura a tu lado. Eres mi bendición. Te amo. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-brujo"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p01"), t1: fo("p12"), t2: fo("p03"),
    t3: fo("p18"), t4: fo("p14"), t5: fo("p08"),
    t6: fo("p21"), t7: fo("p06"),
    final: fo("p10"),
    puzzle: fo("p17"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/falling.mp3",
      "assets/audio/brujo.mp3",
      "assets/audio/justway.mp3",
      "assets/audio/falling-2.mp3",
      "assets/audio/brujo-2.mp3"
    ],
    canciones: [
      "Can't Help Falling in Love · Kina Grannis",
      "Canción especial · El Brujo de Zapopan",
      "Just the Way You Are · Bruno Mars",
      "Can't Help Falling in Love · Kina Grannis",
      "Canción especial · El Brujo de Zapopan"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

/* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "zapopan",
    pistaPassword: "Tu lugar",
    estreno: ""
  };

  const notificacion = { whatsapp: "528118884628", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Un corazón sincero, mil aventuras y un amor que no puedo evitar. ` +
              `4 películas y 1 serie de nuestra historia, para ti, mi Brujo de Zapopan.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Basada en una historia real", "Aventura"],
    filaRecomendada: "Para mi Brujo de Zapopan, con todo mi amor"
  };

/* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Mi Brujo de Zapopan"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "No Puedo Evitar Enamorarme", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Hay amores que no se pueden evitar. El mío por ti es uno de ellos.",
      creditos: cred(["Guion", "Nuestra historia real"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "No Puedo Evitar Enamorarme", duracion: 110,
        descripcion: "Así me enamoras.",
        escenas: [
          V("titulo", "Mi Brujo de Zapopan,", "esta es nuestra historia."),
          Fv("p01", "Esta foto es de mis favoritas…", "tú y yo, elegantes y felices."),
          Fv("p02", "Contigo cualquier lugar", "se vuelve una aventura."),
          V("falling", "No puedo evitar", "enamorarme de ti."),
          Fv("p05", "A tu lado", "todo es más bonito."),
          Fv("st03", "Tomados de la mano", "es como quiero recorrer la vida."),
          Fv("p06", "Sol, playa y tú:", "mi combinación favorita. ☀️"),
          Fv("p08", "Tu sonrisa", "me alegra cualquier día."),
          Fv("st12", "Contigo me siento", "segura y en paz."),
          V("sonrisa", "Tu sonrisa", "es mi lugar favorito.")
        ],
        recompensa: "Cupón: una cita elegante, tú y yo de gala 🥂"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "El Brujo de Zapopan", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Leal, sincero y con un corazón enorme. Así es el hombre que amo.",
      creditos: cred(["Guion", "Todo lo que admiro de ti"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "El Brujo de Zapopan", duracion: 110,
        descripcion: "Todo lo que admiro de ti.",
        escenas: [
          V("brujo", "Para el único", "Brujo de Zapopan."),
          Fv("p12", "Tienes una energía", "que nadie más tiene."),
          Fv("st05", "Iluminas todo", "a tu alrededor."),
          V("sincero", "Tienes un corazón", "sincero."),
          Fv("p13", "Leal con los tuyos,", "siempre de frente."),
          V("ayuda", "Ayudas con gusto", "a quien lo necesita."),
          Fv("p17", "Y lo haces", "sin esperar nada a cambio."),
          Fv("st15", "Compartes tus bendiciones", "con los demás."),
          V("humilde", "Siempre humilde", "y con respeto."),
          Fv("p09", "Nunca cambias, sigues siendo tú…", "y eso es lo que más admiro."),
          Fv("st10", "Orgullosa de ti,", "mi Brujo de Zapopan.")
        ],
        recompensa: "Cupón: un día entero dedicado a consentirte 👑"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Así Como Eres", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Viajes, motos, risas y locuras. Te amo así como eres.",
      creditos: cred(["Guion", "Nuestras aventuras"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Así Como Eres", duracion: 110,
        descripcion: "Te amo tal como eres.",
        escenas: [
          V("justway", "Te amo", "así como eres."),
          Fv("p03", "Entre agaves y flores,", "contigo todo es mejor. 🌵"),
          Fv("st06", "Por los caminos", "de nuestra tierra."),
          Fv("p04", "Nuestras escapadas", "son mis favoritas."),
          Fv("p07", "Paseos de noche,", "de la mano contigo."),
          V("moto", "A toda velocidad,", "pero siempre contigo."),
          Fv("p16", "Mi motociclista favorito…", "con todo y su estilo. 😂🏍️"),
          V("vid-moto", "Tú y tu moto,", "tu otra gran pasión."),
          Fv("p19", "Contigo quiero recorrer", "todos los caminos."),
          V("kb01", "Rodando juntos", "bajo las estrellas."),
          Fv("p20", "Y gracias por hacerme reír", "como nadie. 🤣")
        ],
        recompensa: "Cupón: una rodada juntos, tú eliges el destino 🏍️"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Mi Promesa", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Lo que te dije con el corazón, y lo que te sigo prometiendo cada día.",
      creditos: cred(["Guion", "Mis palabras para ti"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Mi Promesa", duracion: 110,
        descripcion: "Mis palabras para ti.",
        escenas: [
          V("promesa", "Mi promesa", "para ti."),
          Fv("p18", "Mi Brujo,", "quiero decirte algo con todo mi corazón:"),
          V("vid-promesa", "\"Estoy completamente contigo…\"", "y lo sigo estando."),
          V("leal", "Contigo entendí lo que es una persona", "leal, cariñosa, respetuosa y empática."),
          Fv("st08", "Eres una gran persona,", "y quiero pasar mi vida contigo."),
          Fv("p21", "Gracias por cada día", "a tu lado."),
          V("bendicion", "Eres", "mi bendición."),
          Fv("p23", "Gracias por las comidas, las risas", "y hasta las serenatas. 🎶"),
          Fv("st01", "Contigo quiero", "todas las aventuras."),
          V("kb02", "Y caminar juntos", "toda la vida.")
        ],
        recompensa: "Cupón: una cena especial, solo tú y yo 🕯️"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Como Hierro", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Lo que siento, nuestros sueños y la promesa de seguir juntos, firmes como hierro. En 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Lo Que Siento", duracion: 80,
          descripcion: "Lo que guardo en el corazón.",
          escenas: [
            V("beso", "Un beso tuyo", "y todo está bien."),
            Fv("p14", "Cuando me sacas a bailar,", "el mundo desaparece."),
            V("vid-baile", "Tú y yo,", "bailando juntos. 💃"),
            V("baile", "Contigo hasta", "el baile sabe mejor."),
            Fv("st07", "Cada momento contigo", "es un regalo."),
            Fv("p15", "Y celebrarte", "es mi parte favorita. 🎂")
          ],
          recompensa: "Cupón: un baile lento cuando tú quieras 💃"
        },
        {
          titulo: "Nuestros Sueños", duracion: 80,
          descripcion: "Todo lo que nos falta por vivir.",
          escenas: [
            V("metas", "Lo mejor", "está por venir."),
            Fv("p10", "Quiero seguir viviendo", "aventuras contigo."),
            Fv("st11", "Conocer más lugares", "de tu mano."),
            V("hierro", "Nuestra familia es lo primero,", "y seguimos como hierro."),
            Fv("st04", "Construir juntos", "todo lo que soñamos."),
            V("viejitos", "Quiero llegar", "a viejitos contigo."),
            V("hogar", "Contigo me siento", "en casa.")
          ],
          recompensa: "Cupón: una tarde para planear juntos nuestros sueños ✨"
        },
        {
          titulo: "Para Siempre", duracion: 80,
          descripcion: "Mi promesa para ti.",
          escenas: [
            V("siempre", "Contigo,", "siempre."),
            Fv("p11", "En cada trayecto", "quiero ir a tu lado."),
            V("kb03", "Te elijo hoy,", "mañana y siempre."),
            Fv("p22", "Gracias por llenar mi vida", "de alegría y de música."),
            V("cuidar", "Quiero cuidarte", "toda la vida."),
            V("gracias", "Gracias", "por existir."),
            V("teamo", "Te amo, mi Brujo.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-brujo"), texto: "Solo había un candidato para el papel principal: mi Brujo de Zapopan." },
    { titulo: "Locaciones", img: fo("st06"), texto: "Los agaves, la playa, las rodadas, las fiestas y todos los lugares que nos faltan." },
    { titulo: "Banda sonora", img: fo("st05"), texto: "Can't Help Falling in Love · Canción especial · Just the Way You Are" },
    { titulo: "Escenas eliminadas", img: fo("st03"), texto: "Todas las locuras que no cupieron en estas películas 😂." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál es tu recuerdo favorito conmigo?",
      "¿A dónde quieres que vayamos en nuestra próxima rodada?",
      "¿Qué sueño te gustaría que cumpliéramos juntos?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Para mi Brujo de Zapopan:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu recuerdo favorito conmigo: ${r[1]}. También lo guardo en mi corazón.

Nuestra próxima rodada: ${r[2]}. Ahí te espero.

Y el sueño que quieres cumplir: ${r[3]}. Lo cumpliremos juntos.

${P.mensajeFinal}

Con amor,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Mi Brujo de Zapopan"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Nuestra historia real"],
    ["Banda sonora", "Can't Help Falling in Love · Canción especial · Just the Way You Are"],
    ["Escenas de acción", "Tu moto 🏍️"],
    ["Vestuario", "Tú, con todo y tus locuras 😂"],
    ["Efectos especiales", "Tu energía"],
    ["Coreografía", "Nuestros bailes"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, mi Brujo, por ser mi bendición."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para mi Brujo de Zapopan. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… nos quedan muchos caminos por recorrer.",
    anuncio: "Temporada 5",
    subtitulo: "Más rodadas, más bailes, más amor. ✨",
    sorpresa: "Te amo, mi Brujo de Zapopan ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
