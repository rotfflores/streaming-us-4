/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Eli
   Paquete Nuestra Temporada ($149): 8 películas, 2 series (3 episodios c/u) y 3 juegos
   como retos (Trivia, Código secreto, Ordena la historia). Sin juegos arcade.
   Envía: n/a (firma "Quien te ama"). Recibe: Eli Román. Aniversario: n/a. Contraseña: eli.
   Historia: n/a; el contenido sale de sus fotos (noches en la cancha, salidas, cascadas,
   campo de rosas, luces de Navidad, cumpleaños, nuestra familia) y de sentimientos,
   agradecimientos y metas, sin inventar fechas, lugares ni parentescos.
   Canciones del cliente, cada una desde su clímax: Elizabeth Román de Acatlán,
   El Juego del Amor y 3 canciones enviadas por WhatsApp (Canción especial 1, 2 y 3).
   38 fotos del cliente (cada una una sola vez; assets/fotos/o = foto completa sobre fondo
   difuminado) + 43 fotos de relleno de Unsplash (licencia Unsplash) + animaciones del pedido.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Eli",
    apodos: ["mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "",
    primeraCita: "",
    cancion: "Elizabeth Román de Acatlán",
    artista: "Canción especial",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu forma de cuidar a nuestra familia", "Tus besos", "Tu alegría"],
    suenos: ["Seguir creciendo juntos", "Muchas aventuras más en familia", "Conocer muchos lugares contigo"],
    mensajeFinal: "Eli, en el juego del amor contigo gané todo. Gracias por tu amor, por nuestra familia y por cada momento a tu lado. Te amo. ❤️"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=2",
    perfilB: fo("perfil-eli"),
    perfilPareja: fo("perfil-pareja"),
    t0: fo("p16"), t1: fo("p04"), t2: fo("p12"), t3: fo("p21"),
    t4: fo("p33"), t5: fo("p28"), t6: fo("p40"), t7: fo("p02"),
    final: fo("p01"),
    puzzle: fo("p14"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3";
  const tr = (n, c) => ({ musica: A(n), cancion: c });
  const ELIZ = "Elizabeth Román de Acatlán", JUEGO = "El Juego del Amor",
        WA1 = "Canción especial 1", WA2 = "Canción especial 2", WA3 = "Canción especial 3";
  const T = {
    eliz: tr("eliz", ELIZ), eliz2: tr("eliz2", ELIZ), eliz3: tr("eliz3", ELIZ),
    juego: tr("juego", JUEGO), juego2: tr("juego2", JUEGO), juego3: tr("juego3", JUEGO),
    wa1: tr("wa1", WA1), wa1b: tr("wa1b", WA1),
    wa2: tr("wa2", WA2), wa2b: tr("wa2b", WA2),
    wa3: tr("wa3", WA3), wa3b: tr("wa3b", WA3)
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.eliz.musica, T.juego.musica, T.wa1.musica, T.wa2.musica, T.wa3.musica],
    canciones: [ELIZ, JUEGO, WA1, WA2, WA3],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "eli",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "522221998449", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor y familia",
    heroTag: "UNA PRODUCCIÓN DE QUIEN TE AMA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `En el juego del amor, contigo gané. ` +
              `8 películas y 2 series de nuestra historia y de nuestra familia, solo para ti, ${P.nombreB}.`,
    estrenoTexto: `8 películas y 2 series originales para ti, ${P.nombreB}`,
    generos: ["Romance", "Familia", "Basada en hechos reales"],
    filaRecomendada: "Para Eli, con amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const cred = (...extra) => [["Protagonizada por", "Eli Román"], ...extra, ["Dirección", "Quien te ama"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 4,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, descripcion, duracion: dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const ep = (titulo, track, descripcion, escenas, recompensa) => ({ titulo, descripcion, duracion: dur(escenas), escenas, ...track, recompensa });

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "Elizabeth Román de Acatlán", T.eliz, fo("p16"),
      "Una carta para Eli: todo lo que siento cuando la miro, contado como una película.",
      "Todo lo que siento por ti, en una sola película.", [
        V("titulo", "Eli:", "esta película es para ti."),
        Fv("p01", "Quise juntar nuestras fotos", "para decirte lo que a veces no me sale en palabras."),
        V("eliz", "Elizabeth Román,", "la dueña de mi corazón."),
        Fv("p16", "Desde que estás en mi vida,", "todo tiene otro color."),
        Fv("s03", "Contigo aprendí", "que el amor se siente en lo sencillo."),
        Fv("p23", "Tu sonrisa bajo el sol", "me ilumina el día."),
        V("sonrisa", "Tu sonrisa", "es mi lugar favorito."),
        Fv("p14", "Me encanta cómo me miras", "y cómo me haces sentir."),
        Fv("s13", "Tomados de la mano,", "a donde la vida nos lleve."),
        V("teamo", "Te amo, Eli.", "Con todo lo que soy.")
      ], {
        interaccion: {
          tipo: "quiz", titulo: "Trivia: la dueña de mi corazón",
          pregunta: "Según esta película, ¿quién es la dueña de mi corazón?",
          opciones: ["Elizabeth Román", "Nadie", "Es un secreto"], correcta: 0,
          ok: "¡Tú, Eli! Hoy, mañana y siempre. ❤️"
        },
        recompensa: "Cupón: una cita solo tú y yo, yo la planeo 💖"
      }),

    peli(1, "El Juego del Amor", T.juego, fo("p04"),
      "Noches en la cancha, bajo las luces, entre besos y risas. En el juego del amor, contigo gané.",
      "En el juego del amor, contigo gané.", [
        V("juego", "En el juego del amor,", "contigo gané."),
        Fv("p03", "Bajo las luces de la cancha", "solo te veo a ti."),
        Fv("p04", "Un beso en la mejilla", "y el mundo se detiene."),
        Fv("s29", "El mejor partido", "lo juego contigo."),
        V("cancha", "Bajo las luces,", "tú y yo."),
        Fv("p05", "Contigo cualquier noche", "se vuelve especial."),
        Fv("p06", "Juntitos,", "así quiero estar siempre."),
        Fv("s10", "Tus besos", "son mi debilidad."),
        Fv("s20", "Contigo la vida", "florece."),
        V("beso", "Un beso tuyo", "y todo está bien.")
      ], { recompensa: "Cupón: una noche de paseo bajo las estrellas 🌙" }),

    peli(2, "Noches Contigo", T.wa1, fo("p12"),
      "Luces de la ciudad, noches de fiesta y abrazos bajo el cielo. Las noches más bonitas son a tu lado.",
      "Las noches más bonitas son a tu lado.", [
        V("noches", "Nuestras noches", "son las más bonitas."),
        Fv("p12", "Las luces de la ciudad", "y tú, brillando más."),
        Fv("s09", "Contigo quiero ver", "todos los atardeceres."),
        Fv("p11", "Noches de fiesta", "y sonrisas sin fin."),
        Fv("s17", "Contigo todo", "brilla diferente."),
        Fv("p08", "En blanco y negro", "o a todo color: contigo."),
        Fv("s11", "Bajo el cielo estrellado,", "abrazados."),
        V("juntos", "Juntos", "en todo."),
        Fv("p07", "Un beso tuyo", "y la noche se ilumina."),
        V("mirada", "Tus ojos,", "mi lugar favorito.")
      ], { recompensa: "Cupón: una cena a la luz de las velas 🕯️" }),

    peli(3, "Nuestra Familia", T.wa2, fo("p21"),
      "Lo más bonito que tenemos: nuestra familia, los paseos, las risas y los momentos juntos.",
      "Nuestra familia es mi mayor tesoro.", [
        V("familia", "Nuestra familia,", "mi mayor tesoro."),
        Fv("p21", "Todos juntos,", "así se ve la felicidad."),
        Fv("p25", "Cada paseo", "es mejor en familia."),
        Fv("s05", "Contigo aprendí", "que el amor también se cuida en lo pequeño."),
        Fv("p31", "Las risas", "que llenan nuestros días."),
        Fv("s27", "Los momentos sencillos", "son los que más valen."),
        Fv("p15", "Gracias por cuidar", "a nuestra familia con tanto amor."),
        Fv("s35", "Tomados de la mano,", "siempre juntos."),
        Fv("s07", "Con ustedes", "lo tengo todo."),
        V("regalo", "Cada día a tu lado", "es un regalo.")
      ], {
        interaccion: {
          tipo: "codigo", modo: "texto", titulo: "Código secreto: mi mayor tesoro",
          pregunta: "Escribe la palabra secreta: ¿cuál es mi mayor tesoro?",
          placeholder: "Escribe la palabra", respuestas: ["familia", "nuestra familia", "mi familia"],
          pista: "Está en el título de esta película.",
          ok: "¡Nuestra familia! Lo más valioso que tengo. 🏡"
        },
        recompensa: "Cupón: un paseo en familia, tú eliges a dónde 🌳"
      }),

    peli(4, "Mil Aventuras", T.wa3, fo("p33"),
      "Cascadas, campos de rosas y caminos por descubrir. Cualquier lugar se vuelve aventura si vamos juntos.",
      "Cualquier lugar contigo es aventura.", [
        V("aventuras", "Todas mis aventuras", "contigo."),
        Fv("p33", "Frente a la cascada,", "todos juntos."),
        Fv("s18", "Lugares que nos dejan", "sin palabras."),
        Fv("p35", "Contigo hasta el agua", "suena más bonito."),
        Fv("p27", "Entre rosas,", "tú eres la más bonita."),
        Fv("s21", "Un camino de flores", "para ti."),
        V("viajes", "Contigo,", "a donde sea."),
        Fv("p10", "Cada viaje en carretera", "es mejor a tu lado."),
        Fv("s31", "Que nunca nos falten", "kilómetros juntos."),
        Fv("s44", "Y todos los lugares que nos faltan,", "también.")
      ], { recompensa: "Cupón: una escapada juntos, tú eliges el destino 🗺️" }),

    peli(5, "Luces de Diciembre", T.eliz2, fo("p28"),
      "Árboles gigantes, calles llenas de luces y abrazos de invierno. La Navidad es mejor contigo.",
      "La Navidad es mejor contigo.", [
        V("navidad", "Cada Navidad", "es mejor contigo."),
        Fv("p28", "Luces de colores", "y tú a mi lado."),
        Fv("p29", "Frente al árbol más grande,", "lo más grande es lo que siento."),
        Fv("s16", "Caminar entre luces", "contigo es magia."),
        Fv("p34", "Tu sonrisa", "brilla más que las luces."),
        Fv("p36", "Paseos de diciembre", "en familia."),
        Fv("s15", "Abrazos que calientan", "cualquier invierno."),
        V("siempre", "Contigo", "siempre."),
        Fv("s02", "Que cada diciembre", "nos encuentre juntos."),
        V("tuyyo", "Tú", "y yo.")
      ], { recompensa: "Cupón: armar juntos el árbol y ver una película navideña 🎄" }),

    peli(6, "Cada Año Contigo", T.juego2, fo("p40"),
      "Pasteles, velas, globos y fiestas. Cada año a tu lado es una celebración.",
      "Cada año a tu lado es un regalo.", [
        V("cumple", "Cada año a tu lado", "es un regalo."),
        Fv("p40", "Que se cumplan", "todos tus deseos, Eli."),
        Fv("s25", "Mi deseo de cada año:", "seguir a tu lado."),
        Fv("p38", "Un detalle para ti,", "porque te lo mereces todo."),
        Fv("p19", "Celebrar contigo", "es lo mejor."),
        Fv("s26", "Más velas,", "más años, más nosotros."),
        Fv("p39", "Música, mesa y alegría", "con los que queremos."),
        Fv("s23", "Cualquier mesa", "se vuelve fiesta contigo."),
        Fv("p26", "Cantar a tu lado", "es mi canción favorita."),
        V("unico", "Algo único", "y hermoso contigo.")
      ], { recompensa: "Cupón: una fiesta solo para ti 🎂" }),

    peli(7, "Gracias", T.wa1b, fo("p02"),
      "Todo lo que te agradezco, Eli: lo grande, lo pequeño y lo de todos los días.",
      "Todo lo que quiero agradecerte.", [
        V("gracias", "Gracias", "por llegar a mi vida."),
        Fv("p02", "Gracias por cada comida,", "cada plática y cada risa."),
        Fv("s22", "Gracias por tomar mi mano", "en los días buenos y en los difíciles."),
        Fv("p24", "Gracias por tu paciencia", "y por tu alegría."),
        V("cuidar", "Quiero cuidarte", "toda la vida."),
        Fv("p32", "Gracias por creer en mí", "y quererme como soy."),
        Fv("s34", "Gracias por los cafés,", "los detalles y los abrazos."),
        Fv("p30", "Gracias por nuestra familia", "y por todo lo que hemos construido."),
        Fv("s37", "Gracias por existir,", "Eli."),
        V("teamo", "Te amo,", "hoy y siempre.")
      ], {
        interaccion: {
          tipo: "ordenar", titulo: "Ordena la historia",
          eventos: [
            "Llegaste a mi vida,",
            "formamos nuestra familia,",
            "vivimos mil aventuras",
            "y en el juego del amor, contigo gané. ❤️"
          ],
          ok: "¡Historia completa! Así lo siento, Eli."
        },
        recompensa: "Cupón: un desayuno preparado por mí ☕"
      }),

    /* =================== SERIES =================== */
    {
      num: 8, tipo: "serie", titulo: "Lo Que Siento", anio: 2026, clasificacion: "TP",
      imagen: fo("p13"), ...T.wa2b, top10: false,
      sinopsis: "Tu sonrisa, lo que eres para mí y lo que somos juntos, en tres episodios.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [WA2, ELIZ, WA3].join(" · ")]),
      episodios: [
        ep("Mi Flor Más Bonita", T.wa2b, "Todo lo que admiro de ti.", [
          V("flor", "Eres mi flor", "más bonita."),
          Fv("p09", "Hasta jugando en la cancha", "me haces reír."),
          Fv("s43", "Contigo cualquier lugar", "es mágico."),
          Fv("s04", "Quiero ver contigo", "mil atardeceres."),
          Fv("s01", "Tu forma de ser,", "tan tuya y tan bonita."),
          V("sonrisa", "Tu sonrisa", "lo es todo.")
        ], "Cupón: un día de consentirte, tú mandas 👑"),
        ep("Mi Compañera", T.eliz3, "Lo que eres para mí.", [
          V("companera", "Mi amor,", "mi compañera."),
          Fv("p13", "Tú y yo,", "siempre del mismo lado."),
          Fv("s12", "Recargada en mí,", "así quiero tenerte siempre."),
          Fv("s24", "Las pláticas contigo", "son mis favoritas."),
          V("elegiria", "Te volvería a elegir", "mil veces más."),
          Fv("s30", "Bajo cualquier cielo,", "contigo.")
        ], "Cupón: una tarde de pláticas y café, sin prisa ☕"),
        ep("Tú y Yo", T.wa3b, "Lo que somos juntos.", [
          V("tuyyo", "Tú", "y yo."),
          Fv("p22", "Contigo todo", "es más bonito."),
          Fv("s14", "Ven conmigo,", "la vida es mejor juntos."),
          Fv("s33", "Lo nuestro se construye", "en los detalles."),
          V("juntos", "Juntos", "en todo."),
          V("beso", "Y tus besos,", "mi lugar seguro.")
        ], "Cupón: una noche de película, tú eliges 🍿")
      ]
    },
    {
      num: 9, tipo: "serie", titulo: "Para Siempre", anio: 2026, clasificacion: "TP",
      imagen: fo("p37"), ...T.juego3, top10: false,
      sinopsis: "Lo que soñamos, nuestro hogar y lo que viene. El último capítulo antes del final.",
      creditos: cred(["Reparto", "Nuestra familia"], ["Banda sonora", [JUEGO, WA2, ELIZ].join(" · ")]),
      episodios: [
        ep("Lo Que Soñamos", T.juego3, "Todo lo que soñamos juntos.", [
          V("metas", "Lo mejor", "está por venir."),
          Fv("p37", "Más paseos", "en familia."),
          Fv("s06", "Ver crecer nuestros sueños,", "juntos."),
          Fv("s36", "Más atardeceres", "todos juntos."),
          Fv("s28", "Más risas", "y más días de sol."),
          V("viajes", "Viajes nuevos", "y lugares por conocer.")
        ], "Cupón: escribir juntos nuestra lista de sueños 📝"),
        ep("Nuestro Hogar", T.wa2, "Donde está nuestra familia, está mi hogar.", [
          V("hogar", "Contigo me siento", "en casa."),
          Fv("p20", "Nuestra familia", "es mi lugar en el mundo."),
          Fv("s08", "Caminar juntos", "paso a paso."),
          Fv("s40", "Construir nuestro hogar", "día con día."),
          Fv("s41", "Cuidar cada momento", "como un tesoro."),
          Fv("s42", "Y seguir sumando", "recuerdos bonitos.")
        ], "Cupón: un día de campo en familia 🧺"),
        ep("Para Siempre", T.eliz, "El final de esta serie y el principio de lo que sigue.", [
          Fv("s19", "Como el agua que nunca se detiene,", "así mi amor por ti."),
          Fv("s39", "Mi corazón", "es tuyo."),
          Fv("s38", "Y cada beso", "lo confirma."),
          V("siempre", "Contigo", "siempre."),
          V("casar", "Eli, quiero pasar el resto de mi vida contigo.", "¿Te quieres casar conmigo? 💍"),
          V("teamo", "Te amo,", "Eli."),
          V("continuara", "Esta historia continúa…", "Ahora te toca a ti: ve a El Final. ❤️")
        ], "Ya puedes ver: EL FINAL 🔴")
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-pareja"), texto: "El papel protagónico siempre fue tuyo, Eli." },
    { titulo: "Reparto", img: fo("p21"), texto: "Nuestra familia: el mejor elenco que existe." },
    { titulo: "Locaciones", img: fo("p33"), texto: "Cascadas, campos de rosas, canchas iluminadas, calles de diciembre y cada lugar donde fuimos felices." },
    { titulo: "Banda sonora", img: fo("p26"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("p09"), texto: "Hay escenas que solo existen para nosotros. Y así se quedan." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: "Después de 8 películas y 2 series, la protagonista toma la palabra. En este final, tú escribes el guion.",
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Qué es lo que más te gusta de nosotros?",
      "¿Qué te gustaría que viviéramos juntos en familia este año?",
      "¿A dónde te gustaría que fuera nuestra próxima aventura?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Eli:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Lo que más te gusta de nosotros: ${r[1]}. A mí también.

Lo que quieres que vivamos en familia: ${r[2]}. Trato hecho.
Y nuestra próxima aventura: ${r[3]}. Ahí nos vemos.

${P.mensajeFinal}

Con todo mi corazón,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Eli Román"],
    ["Reparto", "Nuestra familia"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Escrito con todo el corazón"],
    ["Banda sonora", M.canciones.join(" · ")],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Fotos adicionales", "Unsplash"],
    ["Agradecimientos especiales", "A ti, Eli, por cuidar de nuestra familia y de mí."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Eli. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Eli… nuestra historia acaba de ser renovada por muchas temporadas más.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: más aventuras, más diciembres y más nosotros.",
    sorpresa: "Eli, ¿te quieres casar conmigo? 💍"
  };

  // Paquete de $149: los 3 juegos van como retos (Trivia, Código secreto, Ordena); sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
