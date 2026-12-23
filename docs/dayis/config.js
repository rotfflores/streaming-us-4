/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Dayis
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a ("Quien te ama"). Recibe: Dayis. Sin fecha de aniversario. Contraseña: dayis.
   Sin historia escrita: textos de amor, gratitud y metas a partir de sus fotos y videos
   (luces de diciembre, la cascada, picnic, sus besos y sus filtros chistosos).
   18 fotos y 6 videos del cliente (cada uno una sola vez en las escenas) + fotos de relleno
   de Unsplash (licencia Unsplash) + animaciones hechas para este pedido.
   Canciones del cliente, desde su clímax: Estar Contigo (Alex Ubago ft. La Oreja de Van Gogh),
   Amé (Christian Nodal). Relleno: Just the Way You Are y A Thousand Years (proyecto original).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Dayis",
    apodos: ["Dayis", "mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Estar Contigo",
    artista: "Alex Ubago ft. La Oreja de Van Gogh",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus besos", "Tus abrazos"],
    suenos: ["Conocer muchos lugares contigo", "Ver juntos muchas luces de diciembre", "Llegar a viejitos contigo"],
    mensajeFinal: "Te amo, Dayis. Estar contigo es como un sueño del que no quiero despertar. Gracias por tu amor, por tus besos, por tus locuras y por hacer mi vida más bonita. Tu compañía es el mejor regalo que me dio la vida. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-dayis"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p01"), t1: fo("p03"), t2: fo("p16"),
    t3: fo("p14"), t4: fo("p15"), t5: fo("p10"),
    t6: fo("p08"), t7: fo("p13"),
    final: fo("p09"),
    puzzle: fo("p10"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/estar.mp3",
      "assets/audio/ame.mp3",
      "assets/audio/justway.mp3",
      "assets/audio/thousand.mp3",
      "assets/audio/estar2.mp3"
    ],
    canciones: [
      "Estar Contigo · Alex Ubago ft. La Oreja de Van Gogh",
      "Amé · Christian Nodal",
      "Just the Way You Are · Bruno Mars",
      "A Thousand Years · Christina Perri",
      "Estar Contigo · Alex Ubago ft. La Oreja de Van Gogh"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "dayis",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "522312335400", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Estar contigo es como un sueño del que no quiero despertar. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Dayis.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Comedia", "Basada en una historia real"],
    filaRecomendada: "Para Dayis, con todo mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Dayis"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Estar Contigo", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Estar contigo es como tocar el cielo con las manos. Una película sobre lo que eres para mí. Basada en una historia real.",
      creditos: cred(["Guion", "Lo que siento por ti"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Estar Contigo", duracion: 108,
        descripcion: "Lo que eres para mí.",
        escenas: [
          V("titulo", "Dayis,", "esta historia es para ti."),
          Fv("p01", "Estar contigo", "es como tocar el cielo con las manos."),
          V("estar", "Estar contigo", "es como un sueño del que no quiero despertar."),
          Fv("p10", "Tu sonrisa", "ilumina todos mis días."),
          Fv("st01", "Contigo todo", "es más bonito."),
          Fv("p15", "Abrazados así,", "no necesito nada más."),
          V("vid-juntos", "Tú y yo,", "así de simple, así de bonito."),
          Fv("p08", "Contigo, cualquier calle", "se vuelve mi lugar favorito."),
          Fv("st02", "Tu mano en la mía", "es todo lo que necesito."),
          V("yomismo", "A tu lado", "puedo ser yo mismo.")
        ],
        recompensa: "Cupón: una cena romántica, tú eliges el lugar 🥂"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Si Te Olvido", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Las luces de diciembre, la cascada, las tardes en el pasto… Todo lo que vivimos y que nunca quiero olvidar.",
      creditos: cred(["Guion", "Nuestros recuerdos"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Si Te Olvido", duracion: 110,
        descripcion: "Nuestros recuerdos más bonitos.",
        escenas: [
          V("siteolvido", "Si te olvido,", "nunca olvides que te amé."),
          V("vid-amor", "Que se me olvide todo,", "menos que tú eres mía."),
          Fv("p02", "Luces de diciembre", "y tú a mi lado."),
          Fv("p03", "Un beso entre luces", "que nunca voy a olvidar."),
          V("navidad", "Diciembre", "sabe mejor contigo."),
          Fv("p04", "Tú y yo,", "frente a todas las luces."),
          Fv("st03", "Cada abrazo tuyo", "me calienta el corazón."),
          Fv("p05", "Aquella cascada,", "aquel día contigo."),
          Fv("p09", "Una tarde en el pasto contigo", "vale más que cualquier lujo."),
          Fv("st04", "Cada recuerdo contigo", "lo guardo en el alma.")
        ],
        recompensa: "Cupón: una salida a ver luces, tú eliges a dónde ✨"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Así Como Eres", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Tus besos, tus caras chistosas, nuestras locuras y nuestras risas. Así como eres, así te amo.",
      creditos: cred(["Guion", "Nuestras locuras"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Así Como Eres", duracion: 110,
        descripcion: "Nuestras locuras y nuestras risas.",
        escenas: [
          V("justway", "Así como eres,", "así te amo."),
          Fv("p16", "Llenarte de besos", "es mi pasatiempo favorito."),
          V("vid-risa", "Contigo hasta las caras más chistosas", "son perfectas."),
          Fv("p11", "Tus besitos, tus detalles,", "tu forma de quererme."),
          V("vid-perrito", "Nuestras locuras", "son lo mejor del día."),
          Fv("p13", "Contigo cada salida", "es una fiesta."),
          Fv("p07", "Hasta una hamburguesa", "sabe mejor contigo."),
          Fv("st05", "Correr, reír, vivir…", "todo contigo."),
          V("vid-dayis", "Tú me vuelves loco,", "loco, loco."),
          Fv("p18", "Hasta en dibujo", "somos la pareja más bonita.")
        ],
        recompensa: "Cupón: una noche de antojos y películas 🍔"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Gracias", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Gracias por tu amor, por tu compañía y por cada momento. Una película para darte las gracias por existir.",
      creditos: cred(["Guion", "Gratitud"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Gracias", duracion: 110,
        descripcion: "Todo lo que te agradezco.",
        escenas: [
          V("gracias", "Gracias", "por tanto amor."),
          Fv("p14", "Gracias por tus abrazos", "y por quedarte."),
          Fv("p06", "Gracias por cada día", "a tu lado."),
          Fv("st06", "Gracias por las noches", "que se vuelven inolvidables."),
          Fv("p12", "Gracias por tu ternura", "y tu forma de quererme."),
          V("compania", "Tu compañía", "es el mejor regalo que me dio la vida."),
          Fv("p19", "Gracias por ser tú,", "tan hermosa y tan auténtica."),
          Fv("st07", "Gracias por hacerme", "tan feliz."),
          V("vid-recuerdos", "Gracias por cada aventura", "que vivimos juntos."),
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
            V("tuyyo", "Tú y yo,", "la mejor historia."),
            Fv("st08", "Me encanta abrazarte", "y no soltarte."),
            V("mirada", "Tus ojos,", "mi lugar favorito."),
            Fv("st09", "Contigo, los planes sencillos", "son los mejores."),
            Fv("st10", "Mi persona favorita", "eres tú."),
            V("hogar", "Contigo", "me siento en casa.")
          ],
          recompensa: "Cupón: un abrazo largo, sin prisa 🤗"
        },
        {
          titulo: "Nuestros Sueños", duracion: 80,
          descripcion: "Todo lo que nos falta por vivir.",
          escenas: [
            V("metas", "Lo que viene", "lo quiero contigo."),
            Fv("st11", "Conocer muchos lugares", "de tu mano."),
            V("kb01", "Bailar contigo", "toda la vida."),
            Fv("st12", "Seguir sumando momentos", "que nunca olvidemos."),
            V("viejitos", "Quiero llegar", "a viejitos contigo."),
            Fv("st13", "Cumplir juntos", "cada uno de nuestros sueños.")
          ],
          recompensa: "Cupón: una tarde de café y plática ☕"
        },
        {
          titulo: "Para Siempre", duracion: 80,
          descripcion: "Mi promesa para ti.",
          escenas: [
            Fv("st14", "Te prometo cuidarte", "y hacerte sonreír."),
            V("siempre", "Contigo,", "hoy, mañana y siempre."),
            V("kb02", "Caminar a tu lado", "en cada diciembre que venga."),
            V("teamare", "Te amaré", "toda la vida."),
            V("kb03", "Estar contigo", "es para siempre."),
            V("teamo", "Te amo, Dayis.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p10"), texto: "El papel principal siempre fue tuyo, Dayis." },
    { titulo: "Locaciones", img: fo("p04"), texto: "Las luces de diciembre, la cascada, el pasto… y todos los lugares que nos faltan." },
    { titulo: "Banda sonora", img: fo("p15"), texto: "Estar Contigo · Amé · Just the Way You Are · A Thousand Years" },
    { titulo: "Escenas eliminadas", img: fo("p16"), texto: "Ninguna. Cada momento contigo vale la pena. ✨" }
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
`Para Dayis:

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
    ["Protagonizada por", "Dayis"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Estar contigo"],
    ["Banda sonora", "Estar Contigo · Amé · Just the Way You Are · A Thousand Years"],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Dayis, por tu amor, por tu sonrisa y por caminar a mi lado."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Dayis. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… todavía nos quedan muchos momentos por vivir juntos.",
    anuncio: "Nueva temporada",
    subtitulo: "Más luces, más besos, más amor. ✨",
    sorpresa: "Te amo, Dayis ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
