/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Karen (amori), de parte de Kryss
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: Kryss. Recibe: Karen (amori, "mi cielo bello"). Aniversario: 22/05/2021.
   Contraseña: 220521.
   Sin historia escrita: dedicatoria pedida por el cliente (con "amori" y "mi cielo bello")
   + textos de amor, gratitud y metas a partir de sus fotos.
   29 fotos del cliente (cada una una sola vez en las escenas) + fotos y videos de relleno
   de Unsplash (licencia Unsplash) + animaciones hechas para este pedido.
   Canciones: Lo Tienes Todo (Julión Álvarez, canción del cliente, suena hasta el final),
   Can't Help Falling in Love, Just the Way You Are, A Thousand Years (desde el clímax).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Kryss",
    nombreB: "Karen",
    apodos: ["amori", "mi cielo bello"],
    fechaInicio: "2021-05-22",
    aniosManual: 5,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Lo Tienes Todo",
    artista: "Julión Álvarez y su Norteño Banda",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus ocurrencias", "Tus abrazos"],
    suenos: ["Conocer muchos lugares juntas", "Ver mil atardeceres más", "Seguir eligiéndonos cada día"],
    mensajeFinal: "Amori, mi cielo bello: desde el 22 de mayo de 2021 mi vida tiene otro color. Gracias por cada abrazo, cada risa, cada viaje y cada día a mi lado. Contigo aprendí que el amor es calma, es risa y es hogar. Eres mi persona favorita y lo mejor que me ha pasado. Te amo hoy y te voy a amar siempre. ❤"
  };

  P.anioInicio = 2021;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = "amori";

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero").replace("v=1","v=2"),
    perfilB: fo("perfil-karen"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("b1"), t1: fo("p03"), t2: fo("p15"),
    t3: fo("p24"), t4: fo("p28"), t5: fo("p20"),
    t6: fo("p22"), t7: fo("p08"),
    final: fo("p04"),
    puzzle: fo("p21"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (Lo Tienes Todo suena hasta el final; las demás desde el clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/lotienes.mp3",
      "assets/audio/falling.mp3",
      "assets/audio/justway.mp3",
      "assets/audio/thousand.mp3",
      "assets/audio/lotienes2.mp3"
    ],
    canciones: [
      "Lo Tienes Todo · Julión Álvarez",
      "Can't Help Falling in Love · Elvis Presley",
      "Just the Way You Are · Bruno Mars",
      "A Thousand Years · Christina Perri",
      "Lo Tienes Todo · Julión Álvarez"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "220521",
    pistaPassword: "El día que empezó todo (DDMMAA)",
    estreno: ""
  };

  const notificacion = { whatsapp: "525625846927", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Amori, mi cielo bello: lo tienes todo, y todo lo que eres me enamora. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Karen.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Comedia", "Basada en una historia real"],
    filaRecomendada: "Para Karen, con todo mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Karen y Kryss"], ...extra, ["Dirección", "Kryss"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Lo Tienes Todo", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Amori, mi cielo bello: esta es mi dedicatoria para ti, con la canción que dice lo que siento. Basada en una historia real.",
      creditos: cred(["Guion", "Mi dedicatoria para ti"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Lo Tienes Todo", duracion: 110,
        descripcion: "Mi dedicatoria para ti.",
        escenas: [
          Fv("b1", "Amori, mi cielo bello,", "esta historia es para ti. 🦇"),
          Fv("p21", "Desde el 22 de mayo de 2021", "mi vida tiene otro color."),
          V("lotienes", "Lo tienes todo,", "y todo lo que eres me enamora."),
          Fv("p28", "Gracias por cada abrazo, cada risa", "y cada día a mi lado."),
          V("tequiero", "Te quiero en mi cama, en mis días,", "en mis sueños y en mi vida."),
          Fv("p04", "Contigo aprendí que el amor", "es calma, es risa y es hogar."),
          Fv("st01", "Eres mi persona favorita", "y lo mejor que me ha pasado."),
          Fv("p08", "Amori,", "contigo todo brilla más."),
          V("titulo", "Te quiero, Karen,", "hoy y siempre."),
          V("cielo", "Te amo, mi cielo bello,", "y te voy a amar siempre.")
        ],
        recompensa: "Cupón: una cena romántica, tú eliges el lugar 🥂"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "No Puedo Evitar Enamorarme", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "El 22 de mayo de 2021 empezó todo. Las primeras salidas, los primeros recuerdos y un amor que crece cada día.",
      creditos: cred(["Guion", "Cómo me enamoré de ti"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "No Puedo Evitar Enamorarme", duracion: 110,
        descripcion: "Nuestros primeros recuerdos.",
        escenas: [
          V("aniv", "22 de mayo de 2021,", "el día que empezó todo."),
          Fv("p03", "Una tarde en el parque", "y tu mirada en la mía."),
          Fv("p11", "Contigo, cualquier día", "se vuelve un buen recuerdo."),
          Fv("p06", "Desde entonces", "no he dejado de elegirte."),
          V("falling", "No puedo evitar", "enamorarme de ti."),
          Fv("p10", "Noches de luces", "que se vuelven nuestras."),
          Fv("p09", "Hasta un antojito", "sabe mejor contigo."),
          Fv("st04", "Te quiero más", "que a la luna."),
          Fv("p07", "Gracias por tanto amor,", "amori."),
          Fv("p13", "Y cada día te quiero", "un poquito más.")
        ],
        recompensa: "Cupón: una salida a donde tú quieras 🌙"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Así Como Eres", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Tu risa, tus ocurrencias, tus abrazos y tu forma de ser. Así como eres, así te amo.",
      creditos: cred(["Guion", "Todo lo que me encanta de ti"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Así Como Eres", duracion: 110,
        descripcion: "Todo lo que me encanta de ti.",
        escenas: [
          V("justway", "Así como eres,", "así te amo."),
          Fv("p17", "Ni con tu mole pienso discutir,", "eso es amor. 😄"),
          Fv("p12", "Tus ocurrencias", "me sacan siempre una sonrisa."),
          V("risas", "Contigo me río", "como con nadie."),
          Fv("p14", "Bajo cualquier luz,", "tú eres lo más bonito."),
          Fv("p15", "Tus cachetitos junto a los míos,", "mi lugar favorito."),
          Fv("st09", "Un cafecito contigo", "y el día ya es perfecto."),
          Fv("p29", "Las noches contigo", "son las mejores."),
          Fv("p30", "Mi compañera", "en todo."),
          V("sonrisa", "Tu sonrisa", "es mi lugar favorito.")
        ],
        recompensa: "Cupón: una tarde de café y plática ☕"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Mil Años Más", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Caminos, plazas, lunas y luces de diciembre. Todos los lugares a los que hemos ido juntas, y todos los que faltan.",
      creditos: cred(["Guion", "Nuestros viajes"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Mil Años Más", duracion: 110,
        descripcion: "Nuestros viajes y aventuras.",
        escenas: [
          V("thousand", "Te amaré", "mil años más."),
          Fv("st06", "Contigo, cualquier camino", "es el correcto."),
          Fv("p25", "De viaje contigo,", "mi copiloto favorita."),
          Fv("p24", "Un corazón enorme,", "como el que siento por ti."),
          Fv("p23", "Contigo hasta la luna", "y de regreso."),
          V("colores", "Contigo, la vida", "tiene todos los colores."),
          Fv("p20", "Siempre juntas,", "con la frente en alto."),
          Fv("p26", "Aunque llueva,", "contigo siempre sale el sol."),
          V("kb01", "Quiero ver contigo", "mil atardeceres más."),
          Fv("p19", "Y todos los lugares que faltan,", "los quiero contigo.")
        ],
        recompensa: "Cupón: un viaje juntas, tú eliges el destino 🚗"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Mi Cielo Bello", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Lo que siento por ti, lo que te agradezco y la promesa de seguir juntas. En 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Lo Que Siento", duracion: 80,
          descripcion: "Lo que provocas en mí.",
          escenas: [
            V("amori", "Amori,", "eres mi persona favorita."),
            V("bati", "Tu héroe favorito es Batman…", "y tú eres mi heroína."),
            Fv("p01", "Tú y yo,", "el mejor dúo del universo."),
            Fv("p02", "Abrazarte así", "es lo que más me gusta."),
            Fv("st02", "Me haces sentir", "que todo vale la pena."),
            V("hogar", "Contigo me siento", "en casa."),
            Fv("p05", "A tu lado", "todo es más bonito.")
          ],
          recompensa: "Cupón: un abrazo largo, sin prisa 🤗"
        },
        {
          titulo: "Gracias", duracion: 80,
          descripcion: "Todo lo que te agradezco.",
          escenas: [
            V("gracias", "Gracias", "por llegar a mi vida."),
            Fv("p16", "Gracias por tu paciencia,", "por tu cariño y por tu apoyo."),
            Fv("p18", "Gracias por cada", "momento compartido."),
            Fv("b2", "Cada detalle de Batman que te doy", "lleva todo mi amor."),
            Fv("b3", "Y cada cumpleaños tuyo", "quiero celebrarlo contigo. 🦇"),
            V("navidad", "Gracias por estas fiestas", "a tu lado."),
            Fv("st03", "Gracias por hacerme", "tan feliz.")
          ],
          recompensa: "Cupón: un día de consentirte en todo 💐"
        },
        {
          titulo: "Para Siempre", duracion: 80,
          descripcion: "Mi promesa para ti.",
          escenas: [
            V("metas", "Lo que viene", "lo quiero contigo."),
            Fv("p22", "Más fiestas, más viajes", "y más momentos juntas."),
            V("cuidar", "Quiero cuidarte", "toda la vida."),
            V("siempre", "Contigo,", "hoy, mañana y siempre."),
            V("firma", "Con todo mi amor,", "Kryss."),
            V("teamo", "Te amo, amori.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p21"), texto: "El papel principal siempre fue tuyo, amori." },
    { titulo: "Locaciones", img: fo("p24"), texto: "Plazas, carreteras, lunas, luces de diciembre… y todos los lugares que nos faltan." },
    { titulo: "Banda sonora", img: fo("p14"), texto: "Lo Tienes Todo · Can't Help Falling in Love · Just the Way You Are · A Thousand Years" },
    { titulo: "Escenas eliminadas", img: fo("b1"), texto: "Ninguna. Cada momento contigo vale la pena. ✨" }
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
`Para Karen, mi amori:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu momento favorito: ${r[1]}. Lo guardo en mi corazón.

El lugar al que quieres ir: ${r[2]}. Me encantaría llevarte.

Y el sueño que quieres cumplir: ${r[3]}. Lo cumpliremos juntas.

${P.mensajeFinal}

Con amor,
Kryss`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Kryss"],
    ["Protagonizada por", "Karen y Kryss"],
    ["Dirección", "Kryss"],
    ["Guion", "Lo tienes todo"],
    ["Banda sonora", "Lo Tienes Todo · Can't Help Falling in Love · Just the Way You Are · A Thousand Years"],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, amori, mi cielo bello, por tu amor, por tu sonrisa y por caminar a mi lado."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Karen. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… todavía nos quedan muchos momentos por vivir juntos.",
    anuncio: "Nueva temporada",
    subtitulo: "Más viajes, más risas, más amor. ✨",
    sorpresa: "Te amo, amori, mi cielo bello ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
