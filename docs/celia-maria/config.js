/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Celia María
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a ("Quien te ama"). Recibe: Celia María Acosta. Sin aniversario ni historia. Contraseña: maria.
   26 fotos + 4 videos del cliente (cada uno una sola vez en las escenas) + fotos de relleno de Unsplash
   (licencia Unsplash) + animaciones hechas para este pedido.
   Canciones del cliente, desde su clímax: Tu Perfume y Mi Razón de Ser (Banda MS),
   Yo Te Lo Estoy Afirmando y Lo Tienes Todo (Julión Álvarez).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Celia María",
    apodos: ["Celia María", "mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Mi Razón de Ser",
    artista: "Banda MS",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu forma de ser", "Tu alegría"],
    suenos: ["Conocer muchos mares más de tu mano", "Celebrar contigo cada cumpleaños", "Llegar a viejitos juntos"],
    mensajeFinal: "Celia María, eres mi razón de ser. Gracias por cada sonrisa, por cada abrazo y por cada aventura a tu lado. Lo tienes todo, y yo te lo estoy afirmando: te amo. Quiero seguir cumpliendo contigo cada sueño, celebrar cada momento y tomar tu mano hoy y siempre. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-celia"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p02"), t1: fo("p10"), t2: fo("p15"),
    t3: fo("p26"), t4: fo("p05"), t5: fo("p11"),
    t6: fo("p21"), t7: fo("p03"),
    final: fo("p09"),
    puzzle: fo("p24"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/perfume.mp3",
      "assets/audio/razon.mp3",
      "assets/audio/afirmando.mp3",
      "assets/audio/tienestodo.mp3",
      "assets/audio/razon2.mp3"
    ],
    canciones: [
      "Tu Perfume · Banda MS",
      "Mi Razón de Ser · Banda MS",
      "Yo Te Lo Estoy Afirmando · Julión Álvarez",
      "Lo Tienes Todo · Julión Álvarez y su Norteño Banda",
      "Mi Razón de Ser · Banda MS"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "maria",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "529861032867", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Eres mi razón de ser. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Celia María.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Aventura", "Basada en una historia real"],
    filaRecomendada: "Para Celia María, con todo mi amor"
  };

/* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Celia María"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Tu Perfume", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Tu esencia se queda conmigo a donde vaya. Una película sobre la mujer que llena de alegría cada lugar al que llega.",
      creditos: cred(["Guion", "Tu esencia"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Tu Perfume", duracion: 110,
        descripcion: "Tu esencia se queda en mí.",
        escenas: [
          V("titulo", "Celia María,", "esta historia es para ti."),
          Fv("p02", "Frente al mar,", "tú brillas más que el sol."),
          V("perfume", "Tu perfume", "se queda en mi alma."),
          Fv("p03", "Me encanta verte", "disfrutar cada momento."),
          Fv("st15", "Eres la flor", "más bonita de mi vida."),
          Fv("p04", "Contigo cada paseo", "se vuelve un recuerdo."),
          Fv("p06", "Tu alegría", "ilumina cualquier lugar."),
          V("vid-playa", "Arena, sol y mar…", "y tú, lo más bonito."),
          Fv("st01", "Quiero conocer el mundo", "a tu lado."),
          Fv("p14", "Hasta tus gestos", "me enamoran.")
        ],
        recompensa: "Cupón: un día de paseo, tú eliges a dónde 🌴"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Mi Razón de Ser", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Todo lo que hago tiene sentido porque estás tú. Una película sobre la persona que le da sentido a mi vida.",
      creditos: cred(["Guion", "Mi razón de ser"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Mi Razón de Ser", duracion: 110,
        descripcion: "Tú le das sentido a todo.",
        escenas: [
          V("razon", "Eres mi", "razón de ser."),
          Fv("p10", "En tus brazos", "encontré mi lugar."),
          Fv("st05", "Caminar contigo", "es mi felicidad."),
          Fv("p07", "Contigo, hasta el mar", "se siente más bonito."),
          Fv("p08", "Juntos,", "como siempre."),
          Fv("st06", "Tu mano en la mía", "es todo lo que necesito."),
          Fv("p09", "Me gusta verte feliz", "y libre."),
          V("vid-mar", "Te miro", "y me vuelvo a enamorar."),
          Fv("p11", "Abrazarte", "es mi momento favorito."),
          Fv("st04", "Cada atardecer", "quiero vivirlo contigo.")
        ],
        recompensa: "Cupón: un abrazo largo y una tarde solo para nosotros 💞"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Te Lo Estoy Afirmando", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Lo digo fuerte y sin dudar: te amo. Una película para afirmarte todo lo que siento por ti.",
      creditos: cred(["Guion", "Lo que siento"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Te Lo Estoy Afirmando", duracion: 110,
        descripcion: "Todo lo que siento por ti.",
        escenas: [
          V("afirmando", "Te lo estoy afirmando:", "te amo."),
          Fv("p12", "Aquí estoy,", "para ti siempre."),
          Fv("st07", "Te prometo", "estar en cada momento."),
          Fv("p13", "Quiero hacerte feliz", "todos los días."),
          Fv("p15", "Contigo hasta las locuras", "son divertidas."),
          Fv("st08", "Te sigo a donde vayas."),
          Fv("p17", "Cada aventura", "es mejor contigo."),
          V("kb01", "Lo que siento por ti", "no tiene fin."),
          Fv("p18", "Me encanta", "tu sonrisa."),
          Fv("p01", "Hasta en la noche,", "tú eres mi luz.")
        ],
        recompensa: "Cupón: una cena romántica, tú eliges el lugar 🥂"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Lo Tienes Todo", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Belleza, alegría y un corazón enorme. Una película para darte las gracias por ser como eres.",
      creditos: cred(["Guion", "Gracias por ser tú"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Lo Tienes Todo", duracion: 110,
        descripcion: "Gracias por ser como eres.",
        escenas: [
          V("tienestodo", "Lo tienes", "todo."),
          Fv("p26", "Celebrar tu vida", "es celebrar mi felicidad."),
          V("cumple", "Gracias por existir,", "Celia María."),
          V("vid-cumple", "Que todos tus deseos", "se cumplan."),
          Fv("st12", "Quiero celebrar contigo", "muchos años más."),
          Fv("p19", "Gracias por tu cariño", "y tu paciencia."),
          V("deseos", "Todos mis deseos", "tienen tu nombre."),
          V("vid-deseos", "Mi deseo más grande", "eres tú."),
          Fv("p20", "Gracias por caminar", "a mi lado."),
          Fv("st13", "Eres lo más bonito", "que me ha pasado.")
        ],
        recompensa: "Cupón: un pastel y un deseo extra, solo para ti 🎂"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Para Siempre", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Nuestro paraíso, nuestras metas y la promesa de seguir juntos. En 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Nuestro Paraíso", duracion: 80,
          descripcion: "Donde estás tú, está mi paraíso.",
          escenas: [
            V("playa", "Contigo,", "el mar es más bonito."),
            Fv("p05", "Mi paraíso", "es donde estás tú."),
            Fv("st02", "Quiero muchos viajes", "más contigo."),
            Fv("p21", "Cada camino", "lo quiero recorrer contigo."),
            Fv("st03", "Tú y yo,", "frente al mar.")
          ],
          recompensa: "Cupón: un viaje juntos, tú eliges el destino ✈"
        },
        {
          titulo: "Nuestras Metas", duracion: 80,
          descripcion: "Todo lo que nos falta por vivir.",
          escenas: [
            V("metas", "Lo mejor", "está por venir."),
            Fv("p22", "Quiero cumplir", "cada sueño contigo."),
            Fv("st09", "Paso a paso,", "siempre juntos."),
            Fv("p16", "Construir una vida", "bonita a tu lado."),
            V("kb03", "Muchos lugares", "por conocer juntos."),
            Fv("p23", "Mi meta", "es hacerte feliz.")
          ],
          recompensa: "Cupón: una tarde para planear juntos nuestros sueños ✨"
        },
        {
          titulo: "Para Siempre", duracion: 80,
          descripcion: "Mi promesa para ti.",
          escenas: [
            V("siempre", "Contigo,", "hoy, mañana y siempre."),
            Fv("p24", "Gracias por ser", "mi compañera de vida."),
            V("kb02", "Quiero llegar", "a viejitos contigo."),
            Fv("p25", "Siempre voy a estar", "para ti."),
            Fv("st17", "Mi promesa:", "amarte cada día."),
            V("teamo", "Te amo, Celia María.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-celia"), texto: "El papel principal siempre fue tuyo, Celia María." },
    { titulo: "Locaciones", img: fo("st10"), texto: "Cada lugar donde reímos juntos, y todos los que nos faltan por conocer." },
    { titulo: "Banda sonora", img: fo("st18"), texto: "Tu Perfume · Mi Razón de Ser · Yo Te Lo Estoy Afirmando · Lo Tienes Todo" },
    { titulo: "Escenas eliminadas", img: fo("st14"), texto: "Ninguna. Cada momento a tu lado vale la pena. ✨" }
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
`Para Celia María:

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
    ["Protagonizada por", "Celia María"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Mi razón de ser"],
    ["Banda sonora", "Tu Perfume · Mi Razón de Ser · Yo Te Lo Estoy Afirmando · Lo Tienes Todo"],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Celia María, por llenar mi vida de amor."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Celia María. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… todavía nos quedan muchos momentos por vivir juntos.",
    anuncio: "Nueva temporada",
    subtitulo: "Más risas, más abrazos, más amor. ✨",
    sorpresa: "Te amo, Celia María ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
