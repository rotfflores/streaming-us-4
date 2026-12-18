/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Bubu (Daniela)
   Paquete Nuestra Temporada ($149): 8 películas, 2 series (3 episodios c/u) y 3 juegos
   como retos (Trivia, Código secreto, Ordena la historia). Sin juegos arcade.
   Envía: n/a ("Quien te ama"). Recibe: Daniela (Bubu). Aniversario: n/a. Contraseña: bubu.
   Historia (literal, película 0): "Lograste sacar la mejor versión de mí, despertaste
   sentimientos que creí que hacía mucho tiempo no volvería a sentir. Te amo demasiado y,
   aunque hoy no estemos juntas, siempre serás parte de mi historia perfecta. Gracias por
   coincidir conmigo, por cada momento, cada sonrisa y por escribir conmigo esta historia
   tan linda. Hay personas que llegan para quedarse en el corazón, y tú siempre tendrás un
   lugar muy especial en el mío. Te amo, Bubu. ❤️"
   Tono: gratitud y recuerdos (hoy no están juntas), sin planes a futuro.
   Notas del cliente en fotos: p09 "Ya sabía el destino que aquí quedarías jajaja",
   p34 "Hace un año y vamos por nuestro 2 día de independencia".
   Canciones del cliente, cada una desde su clímax: Entre Tú y Yo (Tito Double P), Siempre
   Juntos (Josi Cuen ft. Jorge Medina), Nombre y Apellido (Yubeili), Lo Tienes Todo (Julión
   Álvarez), Voy Queriéndote (Alfredo Olivas), Lo Que Importa (DAAZ, Charles Ans y más),
   Plan A, Plan B, Plan C (Tote, Lauta, Ruggero), El Beneficio de la Duda (Grupo Firme).
   40 fotos y 2 videos del cliente (assets/fotos/o = foto completa sobre fondo difuminado)
   + fotos de relleno de Unsplash (licencia Unsplash) + animaciones del pedido.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Bubu",
    apodos: ["Bubu"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "",
    primeraCita: "",
    cancion: "Entre Tú y Yo",
    artista: "Tito Double P",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu forma de ser", "Cada momento contigo", "Cómo me haces sentir"],
    suenos: ["Que siempre seas feliz", "Que nunca olvides lo especial que eres", "Que esta historia viva siempre en nosotras"],
    mensajeFinal: "Hay personas que llegan para quedarse en el corazón, y tú siempre tendrás un lugar muy especial en el mío. Te amo, Bubu. ❤️"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: "assets/fotos/perfil-bubu.webp?v=1",
    perfilPareja: "assets/fotos/perfil-pareja.webp?v=1",
    t0: fo("p23"), t1: fo("p01"), t2: fo("p08"), t3: fo("p19"),
    t4: fo("p27"), t5: fo("p34"), t6: fo("p35"), t7: fo("st27"),
    final: fo("p40"),
    puzzle: fo("p26"),
    puzzle2: "",
    postCreditos: "assets/video/v/corazon.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3";
  const tr = (n, c) => ({ musica: A(n), cancion: c });
  const ETY = "Entre Tú y Yo", SJ = "Siempre Juntos", NYA = "Nombre y Apellido", LTT = "Lo Tienes Todo",
        VQ = "Voy Queriéndote", LQI = "Lo Que Importa", PLAN = "Plan A, Plan B, Plan C", BEN = "El Beneficio de la Duda";
  const T = {
    entretuyyo: tr("entretuyyo", ETY), entretuyyo2: tr("entretuyyo2", ETY),
    juntos: tr("juntos", SJ), juntos2: tr("juntos2", SJ),
    nombre: tr("nombre", NYA), nombre2: tr("nombre2", NYA),
    todo: tr("todo", LTT), todo2: tr("todo2", LTT),
    voy: tr("voy", VQ),
    importa: tr("importa", LQI), importa2: tr("importa2", LQI),
    plan: tr("plan", PLAN),
    beneficio: tr("beneficio", BEN), beneficio2: tr("beneficio2", BEN)
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.entretuyyo.musica, T.juntos.musica, T.nombre.musica, T.todo.musica],
    canciones: [ETY, SJ, NYA, LTT, VQ, LQI, PLAN, BEN],
    musica: "",
    videoFinal: "assets/video/v/final.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "bubu",
    pistaPassword: "Tu apodo, en minúsculas",
    estreno: ""
  };

  const notificacion = { whatsapp: "529211028751", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor",
    heroTag: "UNA PRODUCCIÓN DE QUIEN TE AMA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Siempre serás parte de mi historia perfecta. ` +
              `8 películas y 2 series de nuestra historia, solo para ti, ${P.nombreB}.`,
    estrenoTexto: `8 películas y 2 series originales para ti, ${P.nombreB}`,
    generos: ["Romance", "Basada en hechos reales"],
    filaRecomendada: "Para Bubu, con amor",
    perfilParejaNombre: "Nosotras"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const cred = (...extra) => [["Protagonizada por", "Bubu"], ...extra, ["Dirección", "Quien te ama"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 4,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, descripcion, duracion: dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const ep = (titulo, track, descripcion, escenas, recompensa) => ({ titulo, descripcion, duracion: dur(escenas), escenas, ...track, recompensa });

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "Mi Historia Perfecta", T.entretuyyo, fo("p23"),
      "Lograste sacar la mejor versión de mí. Una carta convertida en película, solo para ti, Bubu.",
      "Siempre serás parte de mi historia perfecta.", [
        V("titulo", "Bubu:", "esta película es para ti."),
        Fv("p23", "Lograste sacar", "la mejor versión de mí,"),
        Fv("p05", "despertaste sentimientos que creí", "que hacía mucho tiempo no volvería a sentir."),
        Fv("p39", "Te amo demasiado y,", "aunque hoy no estemos juntas,"),
        Fv("p26", "siempre serás parte", "de mi historia perfecta."),
        Fv("p18", "Gracias por coincidir conmigo,", "por cada momento, cada sonrisa"),
        Fv("p37", "y por escribir conmigo", "esta historia tan linda."),
        Fv("p30", "Hay personas que llegan", "para quedarse en el corazón,"),
        Fv("p16", "y tú siempre tendrás un lugar", "muy especial en el mío."),
        V("teamo", "Te amo, Bubu. ❤️")
      ], {
        interaccion: {
          tipo: "quiz", titulo: "Trivia: lo que eres para mí",
          pregunta: "Según esta película, ¿qué serás siempre para mí?",
          opciones: ["Parte de mi historia perfecta", "Un recuerdo más", "Es un secreto"], correcta: 0,
          ok: "¡Eso, Bubu! Siempre serás parte de mi historia perfecta. ❤️"
        },
        recompensa: "Un abrazo guardado para ti, siempre 💖"
      }),

    peli(1, "Gracias por Coincidir", T.juntos, fo("p01"),
      "De todas las personas del mundo, coincidimos tú y yo. Gracias por eso.",
      "Gracias por coincidir conmigo.", [
        V("coincidir", "Gracias por", "coincidir conmigo."),
        Fv("p01", "De todas las personas del mundo,", "la vida me hizo coincidir contigo."),
        Fv("p02", "Contigo hasta una noche cualquiera", "se volvía especial."),
        Fv("st16", "Gracias por tenderme la mano", "cuando más lo necesitaba."),
        Fv("p03", "Tu sonrisa junto a la mía:", "mi foto favorita."),
        Fv("p04", "Gracias por cada plática,", "cada risa y cada abrazo."),
        Fv("st22", "Hay encuentros que cambian", "el rumbo de una vida."),
        Fv("p06", "El mío fue contigo,", "Bubu."),
        V("momento", "Cada momento", "contigo."),
        Fv("p07", "Gracias por coincidir conmigo.", "Siempre lo voy a agradecer.")
      ], { recompensa: "Una canción dedicada, solo para ti 🎶" }),

    peli(2, "Nombre y Apellido", T.nombre, fo("p08"),
      "Hay nombres que se quedan escritos para siempre. El tuyo está en mi historia.",
      "Tu nombre, escrito en mi historia.", [
        V("nombre", "Tu nombre", "en mi historia."),
        Fv("p08", "Hay nombres que se olvidan", "y nombres que se quedan para siempre."),
        Fv("p10", "El tuyo se quedó", "escrito en mi corazón."),
        Fv("st11", "Si te escribiera una carta,", "no me alcanzarían las hojas."),
        Fv("p11", "Un beso en la mejilla", "y el mundo se detenía."),
        Fv("p12", "Así de bonito era", "estar a tu lado."),
        Fv("st12", "Cada recuerdo contigo", "lo guardo con cariño."),
        Fv("p13", "Tu risa, tu mirada,", "tu forma de ser."),
        V("version", "Sacaste la mejor", "versión de mí."),
        Fv("p17", "Gracias por enseñarme", "a quererme más.")
      ], { recompensa: "Una carta escrita a mano, para ti 💌" }),

    peli(3, "Lo Tienes Todo", T.todo, fo("p19"),
      "Tu sonrisa, tu alegría y tu forma de ser. Lo tienes todo, Bubu.",
      "Lo tienes todo.", [
        V("todo", "Lo tienes", "todo."),
        Fv("p19", "Tu ternura", "y tu forma de hacerme reír."),
        Fv("p20", "Tu sonrisa", "ilumina cualquier lugar."),
        Fv("st18", "Brillas,", "aunque no te des cuenta."),
        Fv("p21", "Contigo aprendí", "lo bonito de lo sencillo."),
        Fv("p22", "Tus ojos,", "mi lugar favorito."),
        V("sonrisa", "Tu sonrisa", "es mi lugar favorito."),
        Fv("p24", "Nunca dejes", "de ser tú."),
        Fv("st21", "Tienes una luz", "que nadie puede apagar."),
        Fv("p25", "Eres increíble,", "Bubu. No lo olvides nunca.")
      ], {
        interaccion: {
          tipo: "codigo", modo: "texto", titulo: "Código secreto: mi historia",
          pregunta: "Escribe la palabra secreta: siempre serás parte de mi historia…",
          placeholder: "Escribe la palabra", respuestas: ["perfecta", "mi historia perfecta", "historia perfecta"],
          pista: "Está en la primera película.",
          ok: "¡Perfecta! Así fue y así será siempre en mi corazón. ❤️"
        },
        recompensa: "Una tarde de café y pláticas, sin prisa ☕"
      }),

    peli(4, "Voy Queriéndote", T.voy, fo("p27"),
      "Risas, luces y noches bonitas. Así fui queriéndote, poquito a poco.",
      "Así fui queriéndote.", [
        V("voy", "Voy queriéndote", "cada día más."),
        Fv("p27", "Entre luces de colores,", "solo te veía a ti."),
        Fv("p28", "Así, sin darme cuenta,", "te fuiste quedando."),
        Fv("st17", "Brindo por ti", "y por todo lo que vivimos."),
        Fv("p29", "Poquito a poco", "fuiste mi lugar favorito."),
        V("vid-beso", "Un beso tuyo", "y todo estaba bien."),
        Fv("p31", "Tus besos,", "mi debilidad."),
        Fv("p32", "Contigo cualquier noche", "valía la pena."),
        Fv("st20", "Rosas para ti,", "que tanto te las mereces."),
        Fv("p33", "Te quise, te quiero", "y te voy a querer siempre.")
      ], { recompensa: "Un ramo de flores, para ti 🌹" }),

    peli(5, "Lo Que Importa", T.importa, fo("p34"),
      "Lo que importa no son los lugares, sino con quién los vives. Y yo los viví contigo.",
      "Lo que importa eres tú.", [
        V("importa", "Lo que importa", "eres tú."),
        Fv("p34", "Hace un año…", "y vamos por nuestro 2.º día de independencia."),
        V("independencia", "Hace un año…", "y vamos por nuestro 2.º día de independencia."),
        Fv("p09", "Ya sabía el destino", "que aquí quedarías, jajaja."),
        V("navidad", "Luces de diciembre", "a tu lado."),
        Fv("st06", "Cenas, risas", "y pláticas que no se olvidan."),
        Fv("p15", "Un cumpleaños", "lleno de magia."),
        V("magia", "Un cumpleaños", "lleno de magia."),
        Fv("st35", "Cada vela,", "un deseo para ti."),
        Fv("st19", "Lo que importa", "es lo que se vive con el corazón.")
      ], { recompensa: "Un pastel para celebrarte 🎂" }),

    peli(6, "Noches Frente al Mar", T.plan, fo("p35"),
      "Noches junto al mar, luces a lo lejos y abrazos bajo el cielo.",
      "Plan A, plan B, plan C… siempre tú.", [
        V("mar", "Noches", "frente al mar."),
        Fv("p35", "Las luces a lo lejos", "y tú a mi lado."),
        Fv("p36", "Un beso bajo la noche", "que todavía recuerdo."),
        V("vid-noche", "Así se sentía", "estar contigo."),
        Fv("p38", "Tu sonrisa", "brillaba más que el puerto."),
        Fv("st01", "Hay noches", "que se quedan para siempre."),
        Fv("st15", "Mirar el agua contigo", "era mi forma de estar en paz."),
        Fv("st13", "Una luz encendida", "por todo lo que vivimos."),
        V("plan", "Plan A, plan B,", "plan C… siempre tú."),
        Fv("st29", "Bajo las estrellas,", "siempre pensaré en ti.")
      ], { recompensa: "Una noche viendo las estrellas 🌙" }),

    peli(7, "Gracias", T.beneficio, fo("st27"),
      "Todo lo que te agradezco, Bubu: lo grande, lo pequeño y lo de todos los días.",
      "Todo lo que quiero agradecerte.", [
        V("gracias", "Gracias", "por llegar a mi vida."),
        Fv("st02", "Gracias por tomar mi mano", "y enseñarme a confiar."),
        Fv("st09", "Gracias por cada café,", "cada plática y cada consejo."),
        Fv("st05", "Gracias por escucharme", "y quererme como soy."),
        V("beneficio", "Cada momento", "valió la pena."),
        Fv("st10", "Gracias por los detalles", "que nadie más veía."),
        Fv("st27", "Gracias por llenar mis días", "de luz."),
        Fv("st03", "Gracias por cada sonrisa", "que me regalaste."),
        Fv("st34", "Gracias por escribir conmigo", "esta historia tan linda."),
        V("corazon", "Siempre tendrás un lugar especial", "en mi corazón.")
      ], {
        interaccion: {
          tipo: "ordenar", titulo: "Ordena la historia",
          eventos: [
            "Lograste sacar la mejor versión de mí,",
            "despertaste sentimientos que creí no volver a sentir,",
            "escribimos juntas una historia tan linda",
            "y siempre tendrás un lugar muy especial en mi corazón. ❤️"
          ],
          ok: "¡Historia completa! Así lo siento, Bubu."
        },
        recompensa: "Un desayuno preparado con cariño ☕"
      }),

    /* =================== SERIES =================== */
    {
      num: 8, tipo: "serie", titulo: "Lo Que Despertaste", anio: 2026, clasificacion: "TP",
      imagen: fo("st26"), ...T.entretuyyo2, top10: false,
      sinopsis: "La mejor versión de mí, tu sonrisa y lo que fuimos entre tú y yo, en tres episodios.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [ETY, LTT, NYA].join(" · ")]),
      episodios: [
        ep("La Mejor Versión de Mí", T.entretuyyo2, "Lo que despertaste en mí.", [
          V("version", "Sacaste la mejor", "versión de mí."),
          Fv("st26", "Llegaste cuando creí", "que ya no volvería a sentir así."),
          Fv("st24", "Contigo volví a creer", "en lo bonito."),
          Fv("st25", "Me enseñaste a seguir adelante", "con el corazón abierto."),
          Fv("st14", "Lo que despertaste en mí", "no se va a apagar."),
          V("sentir", "Despertaste lo que creí", "no volver a sentir.")
        ], "Una playlist con nuestras canciones 🎧"),
        ep("Tu Sonrisa", T.todo2, "Todo lo que admiro de ti.", [
          V("risas", "Contigo me reí", "como con nadie."),
          Fv("st28", "Tu alegría", "era contagiosa."),
          Fv("st31", "Tu calma", "era mi lugar seguro."),
          Fv("st23", "Contigo cualquier calle", "era un paseo bonito."),
          Fv("st07", "Tu luz", "siempre me acompaña."),
          V("beso", "Y tus besos,", "mi lugar favorito.")
        ], "Una tarde de risas, tú eliges el plan 😄"),
        ep("Entre Tú y Yo", T.nombre2, "Lo que fuimos tú y yo.", [
          V("entretuyyo", "Entre tú", "y yo."),
          Fv("st32", "Lo nuestro fue", "un camino bonito."),
          Fv("st33", "Un camino que recorrimos", "juntas."),
          Fv("st04", "Entre flores", "y días de sol."),
          Fv("st08", "Bajo el mismo cielo,", "siempre."),
          V("noches", "Nuestras noches", "favoritas.")
        ], "Una noche de película, tú eliges 🍿")
      ]
    },
    {
      num: 9, tipo: "serie", titulo: "Siempre en Mi Corazón", anio: 2026, clasificacion: "TP",
      imagen: fo("st36"), ...T.juntos2, top10: false,
      sinopsis: "Cada momento, lo que aprendí contigo y el lugar que siempre tendrás en mí. El último capítulo antes del final.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [SJ, LQI, BEN].join(" · ")]),
      episodios: [
        ep("Cada Momento", T.juntos2, "Todo lo que vivimos.", [
          V("momento", "Cada momento", "contigo."),
          Fv("st30", "Cada momento contigo", "fue un regalo."),
          Fv("st36", "Los guardo todos", "con cariño."),
          Fv("p14", "Tu sonrisa junto a la mía,", "nuestro mejor recuerdo."),
          Fv("st37", "Y cuando miro atrás,", "sonrío."),
          V("beneficio", "Cada momento", "valió la pena.")
        ], "Un álbum con nuestras fotos 📸"),
        ep("Lo Que Aprendí Contigo", T.importa2, "Lo que me llevo de ti.", [
          V("sonrisa", "Tu sonrisa", "es mi lugar favorito."),
          Fv("st38", "Aprendí a ser valiente", "y a amar sin miedo."),
          Fv("st39", "Aprendí que el amor", "también es gratitud."),
          Fv("st40", "Aprendí a disfrutar", "cada instante."),
          Fv("st41", "Y aprendí que hay personas", "que llegan para quedarse en el corazón."),
          V("voy", "Te quise", "cada día más.")
        ], "Un abrazo largo, de los que curan 🤗"),
        ep("Siempre en Mi Corazón", T.beneficio2, "El final de esta serie y lo que siempre será.", [
          Fv("p40", "Aunque hoy no estemos juntas,", "siempre serás parte de mi historia perfecta."),
          Fv("st42", "Hay personas que llegan", "para quedarse en el corazón,"),
          Fv("st43", "y tú siempre tendrás un lugar", "muy especial en el mío."),
          V("corazon", "Siempre tendrás un lugar especial", "en mi corazón."),
          V("teamo", "Te amo,", "Bubu. ❤️"),
          V("final", "Siempre serás parte de mi historia…", "Ahora te toca a ti: ve a El Final. ❤️")
        ], "Ya puedes ver: EL FINAL 🔴")
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-bubu"), texto: "El papel protagónico siempre fue tuyo, Bubu." },
    { titulo: "Reparto", img: fo("p21"), texto: "Tú y yo: una historia tan linda." },
    { titulo: "Locaciones", img: fo("p35"), texto: "Noches frente al mar, cenas, fiestas, un cumpleaños lleno de magia y cada lugar donde fuimos felices." },
    { titulo: "Banda sonora", img: fo("p31"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("p32"), texto: "Hay escenas que solo existen para nosotras. Y así se quedan." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: "Después de 8 películas y 2 series, la protagonista toma la palabra. En este final, tú escribes el guion.",
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál es tu recuerdo favorito de nosotras?",
      "¿Qué canción de este regalo te recuerda más a mí?",
      "¿Qué momento no olvidarás nunca?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Bubu:

Llegaste al final del catálogo, pero no de lo que siento.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu recuerdo favorito de nosotras: ${r[1]}. Yo también lo guardo en el corazón.

La canción que te recuerda a mí: ${r[2]}.
Y el momento que no olvidarás: ${r[3]}. Yo tampoco.

${P.mensajeFinal}

Con todo mi corazón,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Bubu"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Escrito con todo el corazón"],
    ["Banda sonora", "Tito Double P · Josi Cuen · Yubeili · Julión Álvarez · Alfredo Olivas · DAAZ · Tote · Grupo Firme"],
    ["Canciones", M.canciones.join(" · ")],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos fue real."],
    ["Fotos adicionales", "Unsplash"],
    ["Agradecimientos especiales", "A ti, Bubu, por coincidir conmigo."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Bubu. Todos los derechos reservados (para nosotras).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Bubu… aunque hoy no estemos juntas, siempre serás parte de mi historia perfecta.",
    anuncio: "Un lugar especial",
    subtitulo: "Hay personas que llegan para quedarse en el corazón.",
    sorpresa: "Te amo, Bubu. ❤️"
  };

  // Paquete de $149: los 3 juegos van como retos (Trivia, Código secreto, Ordena); sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
