/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Lili
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a ("Quien te ama"). Recibe: Lili. Sin fecha de aniversario. Contraseña: lili.
   Sin historia escrita: textos de amor, gratitud y metas a partir de sus fotos
   (río, mirador en la montaña, campamento, fiesta, girasol) y de la frase que enviaron.
   18 fotos y 2 videos del cliente (cada uno una sola vez en las escenas) + 18 fotos de
   relleno de Unsplash (licencia Unsplash) + animaciones hechas para este pedido.
   Canción del cliente: I Don't Want to Miss a Thing (Aerosmith). Más 3 canciones en inglés
   del proyecto original (Bruno Mars, Taylor Swift, Christina Perri), cada una desde su clímax.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Lili",
    apodos: ["Lili", "mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "I Don't Want to Miss a Thing",
    artista: "Aerosmith",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus besitos", "Tu mirada"],
    suenos: ["Conocer muchos lugares contigo", "Ver mil atardeceres juntos", "Construir algo único y hermoso contigo"],
    mensajeFinal: "Te amo, Lili. No quiero perderme ni un solo momento a tu lado. Gracias por tu amor, por cada aventura y por hacer mi vida más bonita. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-lili"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p06"), t1: fo("p11"), t2: fo("p14"),
    t3: fo("p04"), t4: fo("p05"), t5: fo("p12"),
    t6: fo("p10"), t7: fo("p09"),
    final: fo("p17"),
    puzzle: fo("p10"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/aero.mp3",
      "assets/audio/justway.mp3",
      "assets/audio/lover.mp3",
      "assets/audio/thousand.mp3",
      "assets/audio/aero2.mp3"
    ],
    canciones: [
      "I Don't Want to Miss a Thing · Aerosmith",
      "Just the Way You Are · Bruno Mars",
      "Lover · Taylor Swift",
      "A Thousand Years · Christina Perri",
      "I Don't Want to Miss a Thing · Aerosmith"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "lili",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "524811025266", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `No quiero perderme nada contigo. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Lili.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Aventura", "Basada en una historia real"],
    filaRecomendada: "Para Lili, con todo mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Lili"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "No Quiero Perderme Nada", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Desde que estás en mi vida no quiero cerrar los ojos: no quiero perderme ni un solo momento contigo. Basada en una historia real.",
      creditos: cred(["Guion", "Lo que siento por ti"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "No Quiero Perderme Nada", duracion: 100,
        descripcion: "Lo que eres para mí.",
        escenas: [
          V("titulo", "Lili,", "esta historia es para ti."),
          Fv("p10", "Contigo, hasta el paisaje", "se ve más bonito."),
          Fv("p09", "Esa carita", "me roba el corazón."),
          V("nomiss", "No quiero perderme", "ni un solo momento contigo."),
          Fv("p06", "Abrazados así,", "el mundo puede esperar."),
          Fv("s-st01", "Si pudiera, te llevaría en brazos", "a donde fueras."),
          V("vid-lili", "Hasta en un video", "me sigues enamorando."),
          Fv("p12", "Un beso tuyo", "y todo está bien."),
          Fv("s-st16", "Contigo aprendí", "a sonreír de verdad."),
          V("teamo", "Te amo, Lili.", "Gracias por llegar a mi vida.")
        ],
        recompensa: "Cupón: una cena romántica, tú eliges el lugar 🥂"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Todas Mis Aventuras", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "El río, la montaña, una noche de campamento y un mar de nubes: cada aventura es mejor si es contigo.",
      creditos: cred(["Guion", "Nuestras aventuras"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Todas Mis Aventuras", duracion: 110,
        descripcion: "Los lugares que vivimos juntos.",
        escenas: [
          V("aventuras", "Todas mis aventuras", "las quiero contigo."),
          Fv("p01", "En el río, contigo,", "todo es más divertido."),
          Fv("p02", "Y hasta haciendo nuevos amigos", "te ves hermosa."),
          Fv("p13", "Noches de campamento", "bajo las estrellas."),
          Fv("s-st18", "Contigo, cualquier noche", "es mágica."),
          Fv("p11", "Subir juntos", "y mirar el mundo desde arriba."),
          V("vid-mirador", "Un mar de nubes", "y tú a mi lado."),
          V("nubes", "Contigo me siento", "sobre las nubes."),
          Fv("s-st03", "Las cimas más altas", "las quiero subir contigo."),
          Fv("s-st04", "Y todos los lugares que nos faltan,", "también.")
        ],
        recompensa: "Cupón: una escapada juntos, tú eliges el destino ⛰️"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Mi Girasol", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Como el girasol busca al sol, yo te busco a ti. Una película sobre tu sonrisa, tu mirada y todo lo que me encanta de ti.",
      creditos: cred(["Guion", "Todo lo que me encanta de ti"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Mi Girasol", duracion: 110,
        descripcion: "Todo lo que me encanta de ti.",
        escenas: [
          V("girasol", "Eres mi girasol,", "mi luz de todos los días."),
          Fv("p08", "Un girasol para ti,", "que siempre iluminas todo."),
          Fv("s-st14", "Así como el girasol sigue al sol,", "yo te sigo a ti."),
          Fv("p14", "Tan bonita", "que no me canso de mirarte."),
          Fv("p15", "Tus besitos", "son mis favoritos."),
          V("sonrisa", "Tu sonrisa", "sigue iluminando mi vida."),
          Fv("s-st15", "Tú iluminas", "hasta mis días más grises."),
          V("mirada", "Tus ojos,", "mi lugar favorito."),
          Fv("p07", "Y contigo, hasta las locuras", "tienen sentido."),
          V("reina", "Para mí siempre serás", "mi reina.")
        ],
        recompensa: "Cupón: un ramo de flores, el que tú quieras 🌻"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Algo Único y Hermoso", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Si tengo que esperar para estar contigo, contaré los días, las semanas y los meses, porque quiero algo único y hermoso contigo.",
      creditos: cred(["Guion", "Gratitud y sueños"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Algo Único y Hermoso", duracion: 110,
        descripcion: "Lo que quiero construir contigo.",
        escenas: [
          V("unico", "Quiero algo único", "y hermoso contigo."),
          Fv("p16", "Esto que siento por ti", "no tiene comparación."),
          V("esperar", "Contaré los días,", "las semanas y los meses por estar contigo."),
          Fv("p03", "De fiesta contigo,", "la noche es nuestra."),
          Fv("p04", "Un beso robado", "en medio de la celebración."),
          Fv("s-st07", "Sombrero, botas", "y tú: mi plan perfecto."),
          Fv("p17", "Hasta con frío,", "tu abrazo me calienta."),
          V("gracias", "Gracias", "por tanto amor."),
          Fv("s-st10", "Gracias por cada abrazo", "y por cada momento."),
          V("elegiria", "Te volvería a elegir", "mil veces más.")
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
            Fv("p05", "Cachete con cachete,", "así quiero estar siempre."),
            Fv("s-st08", "Tu mano en la mía", "es todo lo que necesito."),
            Fv("s-st06", "Contigo, cualquier lugar", "se siente como hogar."),
            V("companera", "Mi amor,", "mi compañera."),
            Fv("s-st12", "Me encanta abrazarte", "y no soltarte.")
          ],
          recompensa: "Cupón: un abrazo largo, sin prisa 🤗"
        },
        {
          titulo: "Nuestros Sueños", duracion: 80,
          descripcion: "Todo lo que nos falta por vivir.",
          escenas: [
            V("metas", "Lo que viene", "lo quiero contigo."),
            Fv("p18", "Caminar contigo de noche,", "sin miedo a nada."),
            Fv("s-st09", "Seguir tomados de la mano", "en cada paso."),
            Fv("s-st05", "Soñar en grande,", "pero siempre contigo."),
            Fv("s-st02", "Y ver juntos", "mil atardeceres más."),
            V("regalo", "Cada día a tu lado", "es un regalo.")
          ],
          recompensa: "Cupón: una tarde de café y plática ☕"
        },
        {
          titulo: "Para Siempre", duracion: 80,
          descripcion: "Mi promesa para ti.",
          escenas: [
            Fv("s-st11", "Te prometo cuidarte", "y hacerte sonreír."),
            Fv("s-st13", "Llegar juntos", "tan alto como soñemos."),
            V("siempre", "Contigo,", "hoy, mañana y siempre."),
            Fv("s-st17", "Caminar a tu lado", "toda la vida."),
            V("teamare", "Te amaré", "toda la vida."),
            V("esposa", "Lili,", "quiero que seas mi esposa. 💍"),
            V("teamo", "Te amo, Lili.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p09"), texto: "El papel principal siempre fue tuyo, Lili." },
    { titulo: "Locaciones", img: fo("p11"), texto: "El río, la montaña, el campamento, la fiesta… y todos los lugares que nos faltan." },
    { titulo: "Banda sonora", img: fo("p12"), texto: "I Don't Want to Miss a Thing · Just the Way You Are · Lover · A Thousand Years" },
    { titulo: "Escenas eliminadas", img: fo("p03"), texto: "Ninguna. Cada momento contigo vale la pena. ✨" }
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
`Para Lili:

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
    ["Protagonizada por", "Lili"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Algo único y hermoso"],
    ["Banda sonora", "I Don't Want to Miss a Thing · Just the Way You Are · Lover · A Thousand Years"],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Lili, por tu amor, por tu sonrisa y por caminar a mi lado."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Lili. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… todavía nos quedan muchos momentos por vivir juntos.",
    anuncio: "Nueva temporada",
    subtitulo: "Más aventuras, más amor. ✨",
    sorpresa: "Te amo, Lili ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
