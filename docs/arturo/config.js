/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Arturo
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a ("Quien te ama"). Recibe: Arturo. Sin aniversario ni historia. Contraseña: arturo.
   10 fotos del cliente (cada una una sola vez en las escenas) + fotos de relleno de Unsplash
   (licencia Unsplash) + animaciones hechas para este pedido.
   Canciones principales del cliente, desde su clímax: Me Hace Tanto Bien (Yuridia, Eden Muñoz) y
   Te Regalo (Carla Morrison). Del proyecto original: Can't Help Falling in Love (Elvis Presley)
   y A Thousand Years (Christina Perri).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Arturo",
    apodos: ["Arturo", "mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Me Hace Tanto Bien",
    artista: "Yuridia, Eden Muñoz",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus abrazos", "Tu forma de cuidarme"],
    suenos: ["Conocer muchos lugares más de tu mano", "Seguir celebrando juntos cada Navidad", "Llegar a viejitos juntos"],
    mensajeFinal: "Arturo, me haces tanto bien. Gracias por cada viaje, cada cena, cada abrazo y cada Navidad a tu lado. Mis momentos favoritos siempre tienen algo en común: tú. Te regalo mi corazón hoy y siempre. Te amo. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-arturo"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p02"), t1: fo("p05"), t2: fo("p07"),
    t3: fo("p08"), t4: fo("p03"), t5: fo("p10"),
    t6: fo("p09"), t7: fo("p01"),
    final: fo("p04"),
    puzzle: fo("p09"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/tantobien.mp3",
      "assets/audio/regalo.mp3",
      "assets/audio/falling.mp3",
      "assets/audio/thousand.mp3",
      "assets/audio/regalo2.mp3"
    ],
    canciones: [
      "Me Hace Tanto Bien · Yuridia, Eden Muñoz",
      "Te Regalo · Carla Morrison",
      "Can't Help Falling in Love · Elvis Presley",
      "A Thousand Years · Christina Perri",
      "Te Regalo · Carla Morrison"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "arturo",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "523333022505", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Mis momentos favoritos son contigo. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Arturo.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Viajes", "Basada en una historia real"],
    filaRecomendada: "Para Arturo, con todo mi amor"
  };

/* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Arturo"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Mis Momentos Favoritos", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Todos mis momentos favoritos tienen algo en común: tú. Una película sobre lo bonito que es vivir la vida a tu lado.",
      creditos: cred(["Guion", "Mis momentos favoritos"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Mis Momentos Favoritos", duracion: 110,
        descripcion: "Todos tienen algo en común: tú.",
        escenas: [
          V("titulo", "Arturo,", "esta historia es para ti."),
          Fv("p02", "Cada aventura empieza igual:", "tú y yo, juntos."),
          V("favoritos", "Mis momentos favoritos", "siempre son contigo."),
          Fv("st01", "Contigo, cualquier camino", "se vuelve mi favorito."),
          V("sonrisa", "Tu sonrisa", "es mi lugar favorito."),
          Fv("p09", "Me encanta estar así,", "cerquita de ti."),
          V("tantobien", "Me haces", "tanto bien."),
          Fv("st20", "Contigo aprendí", "lo que es ser feliz.")
        ],
        recompensa: "Cupón: un día entero para crear un nuevo momento favorito 💛"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Te Regalo", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Si pudiera regalarte algo, te regalaría mi vida entera. Una película sobre todo lo que quiero darte.",
      creditos: cred(["Guion", "Todo lo que te quiero dar"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Te Regalo", duracion: 100,
        descripcion: "Todo lo que quiero darte.",
        escenas: [
          V("regalo", "Te regalo", "mi corazón."),
          Fv("p05", "Te regalo mi tiempo,", "mis risas y mis días."),
          Fv("st13", "Cada brindis contigo", "es una celebración."),
          V("beso", "Un beso tuyo", "y todo está bien."),
          Fv("p01", "A tu lado,", "cualquier noche es especial."),
          Fv("st12", "Te regalo mis noches", "y mis mañanas."),
          V("gracias", "Gracias", "por llegar a mi vida."),
          Fv("st11", "Y te regalo mi promesa:", "estar siempre contigo.")
        ],
        recompensa: "Cupón: una cena romántica, tú eliges el lugar 🥂"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "No Puedo Evitar Enamorarme", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Entre luces de diciembre me vuelvo a enamorar de ti. Una película sobre la magia de estar juntos.",
      creditos: cred(["Guion", "Luces de diciembre"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "No Puedo Evitar Enamorarme", duracion: 110,
        descripcion: "Me enamoro de ti una y otra vez.",
        escenas: [
          V("falling", "No puedo evitar", "enamorarme de ti."),
          Fv("p07", "Entre mil luces,", "tú brillas más."),
          V("navidad", "Luces de diciembre", "a tu lado."),
          Fv("st07", "Mi regalo favorito", "es abrazarte."),
          Fv("p06", "Contigo, la Navidad", "se siente de verdad."),
          Fv("st09", "Quiero vivir contigo", "todas las Navidades."),
          V("noches", "Nuestras noches", "favoritas."),
          V("kb02", "Caminar a tu lado", "es mi lugar seguro."),
          Fv("st10", "Tú iluminas", "mi vida entera.")
        ],
        recompensa: "Cupón: una noche de paseo para ver luces juntos ✨"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Mil Años Más", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Te he amado siempre y te amaré mil años más. Una película para darte las gracias por cuidarme y quererme.",
      creditos: cred(["Guion", "Gracias por ser tú"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Mil Años Más", duracion: 110,
        descripcion: "Te amaré mil años más.",
        escenas: [
          V("thousand", "Te amaré", "mil años más."),
          Fv("p08", "Contigo, hasta el fondo del mar", "se vuelve mágico."),
          V("acuario", "Contigo todo", "es mágico."),
          Fv("st18", "Quiero descubrir el mundo", "contigo."),
          V("kb03", "Mirarlo todo", "a tu lado."),
          Fv("p04", "Cada celebración contigo", "sabe más dulce."),
          V("cuidar", "Quiero cuidarte", "toda la vida."),
          Fv("st14", "Gracias por tomar mi mano", "y nunca soltarla.")
        ],
        recompensa: "Cupón: un postre a tu elección, solo para ti 🍰"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Para Siempre", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Nuestros viajes, nuestras metas y la promesa de seguir juntos. En 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Nuestros Viajes", duracion: 80,
          descripcion: "El mundo es más bonito contigo.",
          escenas: [
            V("vuelo", "Contigo quiero", "conocer el mundo."),
            Fv("p03", "Mi asiento favorito", "es junto a ti."),
            Fv("st04", "Por encima de las nubes", "y siempre contigo."),
            V("kb01", "Cada viaje contigo", "es un sueño cumplido."),
            Fv("st02", "Tu mano en la mía", "en cada despegue."),
            Fv("st03", "Muchos destinos", "nos esperan.")
          ],
          recompensa: "Cupón: un viaje juntos, tú eliges el destino ✈"
        },
        {
          titulo: "Nuestras Metas", duracion: 80,
          descripcion: "Todo lo que nos falta por vivir.",
          escenas: [
            V("metas", "Lo mejor", "está por venir."),
            Fv("st16", "Quiero cumplir", "cada sueño contigo."),
            V("viejitos", "Quiero llegar", "a viejitos contigo."),
            Fv("st19", "Más mesas compartidas,", "más atardeceres juntos."),
            V("hogar", "Contigo me siento", "en casa."),
            Fv("st15", "Mi meta", "es hacerte feliz.")
          ],
          recompensa: "Cupón: una tarde para planear juntos nuestros sueños ✨"
        },
        {
          titulo: "Para Siempre", duracion: 80,
          descripcion: "Mi promesa para ti.",
          escenas: [
            V("siempre", "Contigo,", "siempre."),
            Fv("p10", "Gracias por ser", "mi compañero de vida."),
            Fv("st05", "Cada atardecer", "quiero vivirlo contigo."),
            V("teamo", "Te amo, Arturo.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-arturo"), texto: "El papel principal siempre fue tuyo, Arturo." },
    { titulo: "Locaciones", img: fo("st04"), texto: "Aeropuertos, cenas, luces de Navidad… y todos los lugares que nos faltan por conocer." },
    { titulo: "Banda sonora", img: fo("st12"), texto: "Me Hace Tanto Bien · Te Regalo · Can't Help Falling in Love · A Thousand Years" },
    { titulo: "Escenas eliminadas", img: fo("st20"), texto: "Ninguna. Cada momento a tu lado vale la pena. ✨" }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál ha sido tu momento favorito juntos?",
      "¿A qué lugar te gustaría que viajáramos la próxima vez?",
      "¿Qué sueño te gustaría que cumpliéramos juntos?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Para Arturo:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu momento favorito: ${r[1]}. También lo guardo en mi corazón.

El lugar al que quieres viajar: ${r[2]}. Allá nos vemos, de la mano.

Y el sueño que quieres cumplir: ${r[3]}. Lo cumpliremos juntos.

${P.mensajeFinal}

Con amor,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Arturo"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Mis momentos favoritos"],
    ["Banda sonora", "Me Hace Tanto Bien · Te Regalo · Can't Help Falling in Love · A Thousand Years"],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Arturo, por llenar mi vida de amor."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Arturo. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… todavía nos quedan muchos viajes y momentos favoritos por vivir juntos.",
    anuncio: "Nueva temporada",
    subtitulo: "Más viajes, más abrazos, más amor. ✨",
    sorpresa: "Te amo, Arturo ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
