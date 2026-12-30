/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Hannia
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a (él, "Quien te ama"). Recibe: su novia, Hannia Idalid Hernandez Nuñez. Sin aniversario ni historia.
   Contraseña: hannia.
   17 fotos y 11 videos del cliente (cada uno una sola vez en las escenas) + fotos de relleno de
   Unsplash (licencia Unsplash) + videos de relleno de Mixkit (licencia Mixkit). Sin animaciones generadas.
   Canciones del cliente, desde su clímax: Perfect (Ed Sheeran), I Think They Call This Love (cover),
   Stand By Me (Ben E. King), Heaven (Bryan Adams).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Hannia",
    apodos: ["Hannia", "mi reina", "mi amor"],
    fechaInicio: "",
    aniosManual: 0,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Perfect",
    artista: "Ed Sheeran",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus besos", "Tu forma de llenar todo de color"],
    suenos: ["Muchas aventuras más juntos", "Cumplir cada meta de la mano", "Estar contigo para siempre"],
    mensajeFinal: "Hannia, eres mi novia, mi reina y la persona más bonita que me ha pasado. Gracias por cada risa, cada beso, cada salida y por llenar mi vida de color. Contigo estoy en el cielo. Te amo hoy, mañana y siempre. ❤"
  };
  P.anioInicio = new Date().getFullYear();
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-hannia"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p02"), t1: fo("p13"), t2: fo("p07"),
    t3: fo("p14"), t4: fo("p17"), t5: fo("p16"),
    t6: fo("p11"), t7: fo("p01"),
    final: fo("p02"),
    puzzle: fo("p13"),
    puzzle2: "",
    postCreditos: fo("p07")
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/perfect.mp3",
      "assets/audio/ithink.mp3",
      "assets/audio/standbyme.mp3",
      "assets/audio/heaven.mp3",
      "assets/audio/perfect2.mp3"
    ],
    canciones: [
      "Perfect · Ed Sheeran",
      "I Think They Call This Love",
      "Stand By Me · Ben E. King",
      "Heaven · Bryan Adams",
      "Perfect · Ed Sheeran"
    ],
    musica: "",
    videoFinal: "assets/video/v/vid-atardecer.mp4?v=1",
    audioRemitente: ""
  };

/* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "hannia",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "528999451874", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Para mi novia, Hannia Idalid. ` +
              `4 películas y 1 serie de nuestra historia, hechas con todo mi amor.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Amor verdadero", "Basada en una historia real"],
    filaRecomendada: "Para Hannia, con todo mi amor"
  };

/* 5. PELÍCULAS Y SERIES */
  // V(n): video en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Hannia Idalid Hernandez Nuñez"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Perfecta Para Mí", anio: 2026, clasificacion: "TP",
      imagen: fo("p02"), ...son(0), top10: true,
      sinopsis: "Luces de feria, salidas, flores y besos. Para mí, tú eres perfecta.",
      creditos: cred(["Guion", "Nuestra historia real"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Perfecta Para Mí", duracion: 110, imagen: fo("p02"),
        descripcion: "Para mí, eres perfecta.",
        escenas: [
          Fv("st18", "Hannia,", "esta historia es para ti."),
          Fv("p02", "Tú y yo,", "bajo las luces de la feria."),
          Fv("st02", "Contigo, todo brilla", "un poquito más."),
          Fv("p01", "Cada salida contigo", "se vuelve mi favorita."),
          Fv("p07", "Tu sonrisa", "ilumina mis días."),
          Fv("p08", "Para mi reina,", "hecho con amor."),
          Fv("st26", "Eres lo más bonito", "que me ha pasado."),
          Fv("p16", "Cada foto contigo", "es un recuerdo que atesoro."),
          V("cv-beso", "Tus besos", "son mi lugar favorito."),
          Fv("st19", "Hannia, para mí", "eres perfecta. ❤")
        ],
        recompensa: "Cupón: una cita a donde tú quieras, mi reina 🌹"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Esto Se Llama Amor", anio: 2026, clasificacion: "TP",
      imagen: fo("p13"), ...son(1), top10: true,
      sinopsis: "Citas, antojos, selfies y risas. Dicen que esto se llama amor… y yo lo encontré contigo.",
      creditos: cred(["Guion", "Nuestros días favoritos"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Esto Se Llama Amor", duracion: 110, imagen: fo("p13"),
        descripcion: "Dicen que esto se llama amor.",
        escenas: [
          Fv("st24", "Dicen que esto", "se llama amor…"),
          Fv("p13", "y yo lo encontré", "a tu lado."),
          V("cv-selfie", "Cualquier momento contigo", "es especial."),
          Fv("p09", "Citas, antojos", "y pláticas sin fin."),
          Fv("p10", "Me encanta verte", "disfrutar cada momento."),
          Fv("st16", "Tacos, risas y tú:", "mi combinación favorita."),
          V("cv-juntos", "Juntos todo", "es más divertido."),
          Fv("p18", "Tú y yo,", "el mejor equipo."),
          V("cv-escaleras", "Contigo me río", "como con nadie."),
          Fv("st17", "Esto se llama amor,", "y es contigo. ❤")
        ],
        recompensa: "Cupón: una cena de tacos, invito yo 🌮"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Llenos de Color", anio: 2026, clasificacion: "TP",
      imagen: fo("p06"), ...son(2), top10: true,
      sinopsis: "Pintura, bailes y carcajadas. Contigo, la vida se llena de color.",
      creditos: cred(["Guion", "Nuestras locuras juntos"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Llenos de Color", duracion: 110, imagen: fo("p06"),
        descripcion: "Contigo, la vida se llena de color.",
        escenas: [
          Fv("st01", "Contigo, la vida", "se llena de color."),
          V("cv-pintura1", "Noches de pintura", "y locuras juntos."),
          Fv("p05", "Aunque terminemos", "llenos de pintura…"),
          V("cv-pintura3", "tu sonrisa", "es mi color favorito."),
          Fv("p06", "Contigo me atrevo", "a todo."),
          V("cv-baile", "Bailar contigo", "es mi plan favorito."),
          Fv("p14", "Y entre tanto color,", "un beso tuyo."),
          Fv("st13", "Contigo cada día", "es una fiesta."),
          V("cv-risas", "Tus risas", "son mi canción favorita."),
          Fv("st25", "Quédate conmigo,", "siempre. ❤")
        ],
        recompensa: "Cupón: un día de locuras juntos, tú eliges el plan 🎨"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Contigo Estoy en el Cielo", anio: 2026, clasificacion: "TP",
      imagen: fo("p11"), ...son(3), top10: true,
      sinopsis: "Tu mano en la mía, tus abrazos y cada celebración a tu lado. Contigo estoy en el cielo.",
      creditos: cred(["Guion", "Lo que siento por ti"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Contigo Estoy en el Cielo", duracion: 110, imagen: fo("p11"),
        descripcion: "Contigo estoy en el cielo.",
        escenas: [
          Fv("st21", "Hannia,", "contigo estoy en el cielo."),
          Fv("p04", "Tu mano", "en la mía."),
          V("cv-manos", "Caminar de tu mano", "es lo que más quiero."),
          Fv("p11", "Tus abrazos", "son mi hogar."),
          Fv("st14", "Celebrar tu vida", "es celebrar la mía."),
          Fv("p17", "Mereces todo", "lo bonito del mundo."),
          Fv("st15", "Que cada año a tu lado", "sea más feliz."),
          Fv("p12", "Contigo quiero", "construir un futuro."),
          V("cv-sonrisa", "Tú eres todo", "lo que quiero."),
          Fv("st09", "Contigo", "estoy en el cielo. ❤")
        ],
        recompensa: "Cupón: un abrazo largo cada vez que lo pidas 🤗"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Para Siempre", anio: 2026, clasificacion: "TP",
      imagen: fo("p03"), ...son(4), top10: true,
      sinopsis: "Nuestros sueños, todo lo que te agradezco y una promesa. En 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Nuestros Sueños", duracion: 80, imagen: fo("st22"),
          descripcion: "Todo lo que quiero vivir contigo.",
          escenas: [
            V("vid-estrellas", "Tengo muchos sueños…", "y en todos estás tú."),
            Fv("st22", "Quiero ver contigo", "muchas noches de estrellas."),
            Fv("st03", "Más aventuras", "a tu lado."),
            Fv("st04", "Más noches", "llenas de luces."),
            V("vid-playa", "Conocer nuevos lugares", "juntos."),
            Fv("st11", "Caminar juntos", "por la vida."),
            Fv("st20", "Y cumplir cada meta", "de la mano.")
          ],
          recompensa: "Cupón: planear juntos nuestra próxima aventura ✨"
        },
        {
          titulo: "Gracias", duracion: 80, imagen: fo("p03"),
          descripcion: "Todo lo que te agradezco.",
          escenas: [
            V("vid-manos", "Gracias, Hannia…", ""),
            Fv("st08", "por elegirme", "cada día."),
            Fv("p03", "por cada momento", "a mi lado."),
            Fv("st07", "por tu cariño", "y tu paciencia."),
            V("cv-beso2", "por tus besos", "y tus abrazos."),
            Fv("st10", "por hacerme", "tan feliz."),
            V("vid-abrazo", "Gracias por existir,", "mi amor.")
          ],
          recompensa: "Cupón: un día para consentirte 💐"
        },
        {
          titulo: "Para Siempre", duracion: 80, imagen: fo("st06"),
          descripcion: "Mi promesa para ti.",
          escenas: [
            Fv("st06", "Hannia Idalid,", "mi novia, mi reina…"),
            Fv("st12", "la persona con la que", "quiero estar siempre."),
            V("vid-atardecer", "Te amo hoy,", "mañana y siempre."),
            Fv("st23", "Esta historia", "apenas comienza."),
            V("vid-sol", "Te amo, Hannia. ❤", "Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

/* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-hannia"), texto: "Para el papel principal solo había una candidata: tú, Hannia." },
    { titulo: "Locaciones", img: fo("st02"), texto: "Ferias, citas, noches de pintura y cada lugar donde fuimos felices." },
    { titulo: "Banda sonora", img: fo("st26"), texto: "Perfect · I Think They Call This Love · Stand By Me · Heaven" },
    { titulo: "Escenas eliminadas", img: fo("st13"), texto: "Las mil selfies que tomamos hasta que salió la buena 🤭." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia continúa. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál ha sido tu momento favorito conmigo?",
      "¿A qué lugar te gustaría que fuéramos juntos?",
      "¿Qué sueño te gustaría que cumpliéramos juntos?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Para Hannia:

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
    ["Protagonizada por", "Hannia Idalid Hernandez Nuñez"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Nuestra historia real"],
    ["Banda sonora", "Perfect · I Think They Call This Love · Stand By Me · Heaven"],
    ["Locaciones", "Ferias, citas, noches de pintura y cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Las luces de la feria y tus ojos"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Hannia, por ser mi novia."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Hannia. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Hannia, para mí eres perfecta.",
    anuncio: "Esta historia continuará…",
    subtitulo: "Próximamente: muchos capítulos más, juntos. ✨",
    sorpresa: "Te amo, Hannia ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
