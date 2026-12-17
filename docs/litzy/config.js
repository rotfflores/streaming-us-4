/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Litzy
   Paquete Temporadas de Nosotros ($199): 12 películas, 3 series (3 episodios c/u)
   y 7 juegos como retos (Código secreto, 2 Trivias, Memorama, Adivinanza,
   Completa la frase, Ordena la historia). Sin juegos arcade.
   Envía: n/a (firma "Quien te ama"). Recibe: Litzy.
   Aniversario: 12/12/26 (día del compromiso). Contraseña: lltzy (tal cual la dio Obed).
   Historia: "Me comprometí el 12 de diciembre del 2026. Tuve salidas a Tulancingo,
   a Tecolutla, Papantla, Chicontepec y próximamente Veracruz".
   Canciones: 4 del cliente (All of Me, Make You Feel My Love, Thinking Out Loud,
   Until I Found You) + las canciones en inglés del proyecto original. Cada una desde su clímax.
   Fotos de relleno: Unsplash (licencia Unsplash).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Litzy",
    apodos: ["mi prometida"],
    fechaInicio: "2026-12-12",
    aniosManual: 1,
    ciudad: "",
    primeraCita: "",
    cancion: "All of Me",
    artista: "John Legend",
    viajes: ["Tulancingo", "Tecolutla", "Papantla", "Chicontepec", "Veracruz"],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu forma de abrazarme", "Tu mirada", "Que me dijiste que sí"],
    suenos: ["Conocer Veracruz juntos", "Planear nuestra boda", "Llegar a viejitos de la mano"],
    mensajeFinal: "El 12 de diciembre de 2026 me dijiste que sí, y desde ese día soy el hombre más feliz del mundo. Te amo, Litzy. Hoy, mañana y siempre. ❤️"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual;
  P.fechaCodigo = "121226";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-amor"),
    perfilPareja: fo("perfil-pareja"),
    t0: fo("p03"), t1: fo("p11"), t2: fo("p13"), t3: fo("p15"),
    t4: fo("p04"), t5: fo("p24"), t6: fo("s-te-mar"), t7: fo("s-pa-voladores"),
    final: fo("p01"),
    puzzle: fo("p03"),
    puzzle2: "",
    postCreditos: "assets/video/v/boda.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3";
  const tr = (n, c) => ({ musica: A(n), cancion: c });
  const ALL = "All of Me · John Legend", FEEL = "Make You Feel My Love · Adele",
        THINK = "Thinking Out Loud · Ed Sheeran", UNTIL = "Until I Found You · Stephen Sanchez";
  const T = {
    allofme: tr("allofme", ALL), allofme2: tr("allofme-2", ALL), allofme3: tr("allofme-3", ALL),
    feel: tr("feel", FEEL), feel2: tr("feel-2", FEEL), feel3: tr("feel-3", FEEL),
    thinking: tr("thinking", THINK), thinking2: tr("thinking-2", THINK), thinking3: tr("thinking-3", THINK),
    until: tr("untilfound", UNTIL), until2: tr("untilfound-2", UNTIL), until3: tr("untilfound-3", UNTIL),
    falling: tr("falling", "Can't Help Falling in Love · Elvis Presley"),
    falling2: tr("falling-2", "Can't Help Falling in Love · Elvis Presley"),
    justway: tr("justway", "Just the Way You Are · Bruno Mars"),
    photograph: tr("photograph", "Photograph · Ed Sheeran"),
    lover: tr("lover", "Lover · Taylor Swift"),
    thousand: tr("thousand", "A Thousand Years · Christina Perri"),
    youandi: tr("youandi", "You & I · One Direction"),
    youandi2: tr("youandi-2", "You & I · One Direction"),
    you: tr("you", "you! · LANY")
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.allofme.musica, T.until.musica, T.thinking.musica, T.feel.musica, T.falling.musica, T.youandi.musica, T.photograph.musica, T.lover.musica, T.justway.musica, T.thousand.musica, T.you.musica],
    canciones: [ALL, UNTIL, THINK, FEEL, T.falling.cancion, T.youandi.cancion, T.photograph.cancion, T.lover.cancion, T.justway.cancion, T.thousand.cancion, T.you.cancion],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "lltzy",
    pistaPassword: "Te la dio quien te ama 💖",
    estreno: ""
  };

  const notificacion = { whatsapp: "527823820836", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor verdadero",
    heroTag: "UNA PRODUCCIÓN DE QUIEN TE AMA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `El 12 de diciembre de 2026 dijiste que sí. Tulancingo, Tecolutla, Papantla, Chicontepec… y próximamente Veracruz. ` +
              `12 películas y 3 series de nuestra historia, solo para ti, Litzy.`,
    estrenoTexto: "12 películas y 3 series originales para Litzy",
    generos: ["Romance", "Viajes", "Basada en hechos reales"],
    filaRecomendada: "Para Litzy, mi prometida, con todo mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const cred = (...extra) => [["Protagonizada por", "Litzy"], ...extra, ["Dirección", "Quien te ama"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 5,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, descripcion, duracion: dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const ep = (titulo, track, descripcion, escenas, recompensa) => ({ titulo, descripcion, duracion: dur(escenas), escenas, ...track, recompensa });

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "Dijiste que Sí", T.allofme, fo("p03"),
      "12 de diciembre de 2026. Una mesa con velas, un corazón de luz, un anillo… y tu respuesta: sí.",
      "La noche en que dijiste que sí.", [
        V("titulo", "Esta película", "es para ti."),
        V("anio", "12 de diciembre de 2026:", "el día que dijiste que sí."),
        Fv("p07", "Esa noche todo estaba listo", "para pedirte lo más importante."),
        Fv("p06", "Y en tu mano,", "el anillo que guarda mi promesa."),
        Fv("p01", "Me comprometí contigo", "y no podría ser más feliz."),
        Fv("p03", "Tu sonrisa esa noche", "la voy a recordar toda la vida."),
        V("teamo", "Te amo,", "Litzy.")
      ], {
        max: 90,
        interaccion: {
          tipo: "codigo", modo: "fecha", titulo: "Código secreto: nuestra fecha",
          pregunta: "¿Qué día dijiste que sí? Escribe la fecha (día, mes y año).",
          placeholder: "DDMMAA", respuestas: ["121226", "12122026"],
          pista: "Diciembre de 2026… ¿qué día?",
          ok: "¡12 de diciembre! El día más feliz de mi vida. 💍"
        },
        recompensa: "Cupón: una cena para celebrar nuestro compromiso 🥂"
      }),

    peli(1, "Hasta que te Encontré", T.until, fo("p11"),
      "Antes de ti no sabía lo que era amar así. Hasta que te encontré.",
      "Hasta que te encontré.", [
        V("untilfound", "Hasta que", "te encontré."),
        Fv("p11", "Llegaste a mi vida", "y todo cambió."),
        Fv("p12", "Contigo aprendí", "lo que es amar de verdad."),
        Fv("s-pe-frente", "Un beso en la frente", "y el mundo se detiene."),
        Fv("p19", "No sabía que me faltabas", "hasta que te encontré."),
        Fv("s-pe-manos", "Ahora no te suelto", "nunca."),
        V("hogar", "Contigo me siento", "en casa.")
      ], {
        max: 90,
        interaccion: {
          tipo: "adivinanza", titulo: "Adivinanza",
          texto: "Brilla en tu mano desde el 12 de diciembre y guarda una promesa para toda la vida. ¿Qué es?",
          placeholder: "Tu respuesta", respuestas: ["anillo", "el anillo", "tu anillo", "anillo de compromiso"],
          pista: "Lo llevas en un dedo. 💍",
          ok: "¡Tu anillo! La promesa de que vamos a estar juntos para siempre. 💍"
        },
        recompensa: "Cupón: un día de consentirte, tú mandas 👑"
      }),

    peli(2, "Hasta los 70", T.thinking, fo("p13"),
      "Cuando tus piernas ya no funcionen como antes, yo voy a seguir aquí, amándote.",
      "Te voy a amar hasta los 70… y más.", [
        V("thinking", "Te voy a amar", "hasta los 70."),
        Fv("p13", "Y cuando pasen los años,", "te voy a seguir mirando así."),
        Fv("p14", "Con la misma sonrisa", "y el mismo amor."),
        Fv("s-pe-atard", "Quiero envejecer", "a tu lado."),
        Fv("p28", "Y enamorarme de ti", "todos los días."),
        Fv("s-pe-sil2", "Tú y yo,", "hasta el final."),
        V("viejitos", "Quiero llegar", "a viejitos contigo.")
      ], {
        max: 90,
        interaccion: {
          tipo: "memory", titulo: "Memorama de nosotros",
          pares: [fo("p03"), fo("p11"), fo("p15"), fo("p26"), fo("p17"), fo("p28")]
        },
        recompensa: "Cupón: una tarde de abrazos sin prisa 🤗"
      }),

    peli(3, "Para que Sientas mi Amor", T.feel, fo("p15"),
      "Haría cualquier cosa para que sientas todo lo que siento por ti.",
      "Para que sientas todo mi amor.", [
        V("feel", "Para que sientas", "todo mi amor."),
        Fv("p15", "Entre flores", "y con tu sonrisa."),
        Fv("p16", "Eres lo más bonito", "que tengo."),
        Fv("s-ce-rosas", "Rosas rojas", "para la reina de mi vida."),
        Fv("p17", "Un beso en tu mejilla", "y todo está bien."),
        Fv("s-pe-flores", "Contigo todo", "florece."),
        V("beso", "Un beso tuyo", "y todo está bien.")
      ], {
        max: 90,
        interaccion: {
          tipo: "quiz", titulo: "Trivia: lo que más me gusta de ti",
          pregunta: "¿Qué es lo que más me gusta de ti?",
          opciones: ["Tu sonrisa", "Tu forma de abrazarme", "Todo"], correcta: "todas",
          ok: "¡Todas son correctas! Me gustas completita. ❤️"
        },
        recompensa: "Cupón: un ramo de flores para ti 💐"
      }),

    peli(4, "Mi Prometida", T.falling, fo("p04"),
      "Ya no eres solo mi novia: ahora eres mi prometida, y muy pronto, mi esposa.",
      "Mi prometida, mi futura esposa.", [
        V("prometida", "Mi prometida,", "mi futura esposa."),
        Fv("p04", "Qué bonito suena:", "mi prometida."),
        Fv("s-an-rosas", "Un anillo", "entre rosas rojas."),
        Fv("s-an-caja", "Lo guardé", "esperando el momento perfecto."),
        Fv("s-an-mano", "Y ahora brilla", "en tu mano."),
        V("anillo", "Un anillo,", "una promesa.")
      ], {
        max: 80,
        interaccion: {
          tipo: "completar", titulo: "Completa la frase",
          frase: "—¿Te quieres casar conmigo? —___",
          opciones: ["¡Sí!", "Déjame pensarlo", "Mañana te digo"], correcta: 0,
          ok: "¡Sí! La mejor respuesta que he escuchado en mi vida. 💍"
        },
        recompensa: "Cupón: escoger juntos la fecha de la boda 📅"
      }),

    peli(5, "Kilómetros Contigo", T.youandi, fo("p24"),
      "Tulancingo, Tecolutla, Papantla, Chicontepec… y próximamente Veracruz. Contigo, a donde sea.",
      "Nuestros viajes juntos.", [
        V("picnic", "Kilómetros", "contigo."),
        V("tulancingo", "Hemos salido a Tulancingo,", "a Tecolutla, Papantla, Chicontepec…"),
        Fv("p23", "Y próximamente,", "Veracruz."),
        Fv("s-rd-arboles", "Cada carretera", "es mejor si vas a mi lado."),
        Fv("p24", "Mi copiloto", "favorita."),
        Fv("s-rd-mapa", "No importa el destino", "si es contigo."),
        Fv("p25", "Besos", "en el camino."),
        V("viajes", "Contigo,", "a donde sea.")
      ], {
        max: 96,
        interaccion: {
          tipo: "quiz", titulo: "Trivia: nuestros viajes",
          pregunta: "¿A qué lugar vamos a ir próximamente?",
          opciones: ["Veracruz", "Cancún", "Acapulco"], correcta: 0,
          ok: "¡Veracruz! Nuestra próxima aventura. 🌊"
        },
        recompensa: "Cupón: un viaje juntos, tú eliges el plan 🚗"
      }),

    peli(6, "Tecolutla: El Mar y Tú", T.photograph, fo("s-te-mar"),
      "El mar, la arena y tú. Una salida que se quedó en mi corazón.",
      "El mar y tú.", [
        V("rio", "Tecolutla,", "el mar y tú."),
        V("kb-te-mar", "Fuimos a Tecolutla", "y el mar nunca se vio tan bonito."),
        Fv("s-te-rio", "Agua, verde", "y tu mano en la mía."),
        Fv("p18", "Contigo cualquier lugar", "es un paraíso."),
        Fv("s-pl-camina", "Caminar contigo", "es mi plan favorito."),
        Fv("p29", "Cada salida contigo", "se vuelve un recuerdo."),
        V("juntos", "Juntos", "en todo.")
      ], { max: 90, recompensa: "Cupón: un día de playa juntos 🏖️" }),

    peli(7, "Papantla y Chicontepec", T.lover, fo("s-pa-voladores"),
      "Voladores, pueblos, calles y caminos. Todo es más bonito contigo.",
      "Nuestras salidas.", [
        V("voladores", "Papantla", "y Chicontepec."),
        V("kb-pa-voladores2", "Fuimos a Papantla,", "tierra de los voladores."),
        Fv("s-pa-grupo", "Volando alto,", "como me siento contigo."),
        Fv("p20", "Corazón con corazón,", "así somos."),
        Fv("s-pu-sendero", "Y fuimos a Chicontepec,", "un rincón más para los dos."),
        Fv("p21", "Contigo cada salida", "es una aventura."),
        Fv("s-pu-calle", "Calles nuevas,", "recuerdos nuevos."),
        V("lover", "Mi persona", "favorita.")
      ], { max: 96, recompensa: "Cupón: un paseo a un pueblo, tú eliges cuál 🌄" }),

    peli(8, "Así Como Eres", T.justway, fo("p08"),
      "Una película solo para ti: tu sonrisa, tu mirada y todo lo que te hace única.",
      "Así como eres, así te amo.", [
        V("justway", "Así como eres,", "así te amo."),
        Fv("p08", "Esa sonrisa", "me sigue enamorando."),
        Fv("p09", "Hasta en la foto del celular", "eres preciosa."),
        Fv("p10", "Contigo hasta el sol", "brilla más."),
        Fv("p22", "Cada foto contigo", "es mi favorita."),
        V("sonrisa", "Tu sonrisa", "es mi lugar favorito.")
      ], { max: 80, recompensa: "Cupón: una sesión de fotos juntos 📸" }),

    peli(9, "Gracias por Todo", T.thousand, fo("p26"),
      "Todo lo que te agradezco, en una película.",
      "Gracias por llegar a mi vida.", [
        V("gracias", "Gracias", "por llegar a mi vida."),
        Fv("p26", "Gracias por cada sonrisa", "y cada abrazo."),
        Fv("p27", "Gracias por tu paciencia", "y por tu cariño."),
        Fv("s-pe-bici", "Gracias por acompañarme", "en cada camino."),
        Fv("p30", "Gracias por elegirme", "y por decirme que sí."),
        Fv("s-ce-luces", "Gracias por llenar mi vida", "de luz."),
        V("cuidar", "Quiero cuidarte", "toda la vida.")
      ], { max: 90, recompensa: "Cupón: un desayuno en la cama ☕" }),

    peli(10, "Próximamente: Veracruz", T.you, fo("s-vz-barco"),
      "Lo que sigue: Veracruz, más viajes, nuestra boda y toda una vida juntos.",
      "Lo que viene.", [
        V("veracruz", "Próximamente:", "Veracruz."),
        V("kb-vz-barco", "Nuestro próximo destino", "ya está en el mapa."),
        Fv("s-vz-reloj", "Pasear por el malecón", "de tu mano."),
        Fv("s-vz-roca", "Conocer el mar", "de Veracruz contigo."),
        Fv("p31", "Y llenar nuestro álbum", "de fotos nuevas."),
        Fv("s-vz-playa", "Un atardecer", "frente al mar."),
        V("metas", "Lo mejor", "está por venir.")
      ], {
        max: 90,
        interaccion: {
          tipo: "ordenar", titulo: "Ordena la historia",
          eventos: [
            "Te encontré y me enamoré de ti,",
            "salimos a Tulancingo, Tecolutla, Papantla y Chicontepec,",
            "el 12 de diciembre de 2026 dijiste que sí",
            "y próximamente… ¡Veracruz! ❤️"
          ],
          ok: "¡Historia completa! Y lo mejor está por venir."
        },
        recompensa: "Cupón: planear juntos el viaje a Veracruz ✈️"
      }),

    peli(11, "Para Toda la Vida", T.allofme2, fo("p02"),
      "Todo de mí ama todo de ti. El último capítulo de las películas y el principio de todo lo que viene.",
      "Para toda la vida.", [
        V("allofme", "Todo de mí", "ama todo de ti."),
        Fv("p02", "Tú eres", "el amor de mi vida."),
        Fv("s-pl-baile", "Quiero bailar contigo", "todas las canciones."),
        Fv("s-pe-silueta", "Abrazarte", "en cada atardecer."),
        Fv("s-pe-campo", "Y caminar contigo", "toda la vida."),
        V("siempre", "Contigo", "siempre.")
      ], { max: 80, recompensa: "Cupón: una noche de baile, solo tú y yo 💃" }),

    /* =================== SERIES =================== */
    {
      num: 12, tipo: "serie", titulo: "La Noche del Sí", anio: 2026, clasificacion: "TP",
      imagen: fo("p07"), ...T.until2, top10: false,
      sinopsis: "Velas, rosas, un corazón de luz y un anillo. La noche del 12 de diciembre, en tres episodios.",
      creditos: cred(["Banda sonora", "Until I Found You · Thinking Out Loud · Make You Feel My Love"]),
      episodios: [
        ep("La Sorpresa", T.until2, "Todo listo para pedirte lo más importante.", [
          V("flores", "Una noche", "inolvidable."),
          V("kb-ce-velas", "Velas,", "luces y nervios."),
          Fv("s-ce-orilla", "Quería que todo", "fuera perfecto para ti."),
          Fv("p05", "Y tú, sin saber", "lo que estaba por pasar."),
          Fv("s-ce-copas", "Un brindis", "por nosotros.")
        ], "Cupón: una cena a la luz de las velas 🕯️"),
        ep("La Pregunta", T.thinking2, "Una pregunta, un anillo y una respuesta.", [
          V("anillo", "Un anillo,", "una promesa."),
          Fv("s-an-manos2", "Llegó el momento", "de hacerte la pregunta."),
          Fv("s-an-manos", "¿Te quieres casar", "conmigo?"),
          V("anio", "Y dijiste", "que sí."),
          Fv("s-an-atard", "Desde ese momento", "somos para siempre.")
        ], "Cupón: repetir la cena de esa noche 🍷"),
        ep("Comprometidos", T.feel2, "El principio de nuestra vida juntos.", [
          V("prometida", "Mi prometida,", "mi futura esposa."),
          Fv("s-pe-foquitos", "Un corazón de luz", "como el de esa noche."),
          Fv("s-ce-mesa", "Esa cena", "la vamos a contar siempre."),
          Fv("s-pl-beso", "El primer beso", "como prometidos."),
          V("teamo", "Te amo,", "Litzy.")
        ], "Cupón: una noche de canciones, tú eliges la lista 🎶")
      ]
    },
    {
      num: 13, tipo: "serie", titulo: "Viajes de Dos", anio: 2026, clasificacion: "TP",
      imagen: fo("s-hu-agua"), ...T.youandi2, top10: false,
      sinopsis: "Tulancingo, Tecolutla, Papantla y Chicontepec. Nuestras salidas, en tres episodios.",
      creditos: cred(["Banda sonora", "You & I · Until I Found You · Can't Help Falling in Love"]),
      episodios: [
        ep("Rumbo a Tulancingo", T.youandi2, "Carretera, música y tú de copiloto.", [
          V("tulancingo", "Tulancingo, Tecolutla,", "Papantla, Chicontepec…"),
          Fv("s-pu-callejon", "Calles por recorrer", "de tu mano."),
          Fv("s-vz-camino", "Cada camino", "nos lleva a algo nuevo."),
          V("kb-hu-rio", "Ríos, montes", "y nosotros."),
          Fv("s-hu-agua", "Paisajes que nunca", "voy a olvidar.")
        ], "Cupón: un día de carretera, tú pones la música 🎵"),
        ep("Días de Mar", T.until3, "Arena, olas y tu sonrisa.", [
          V("rio", "Tecolutla,", "el mar y tú."),
          V("kb-pl-camina", "Caminar contigo", "a la orilla del mar."),
          Fv("s-pl-abrazo2", "Abrazados", "frente a las olas."),
          Fv("s-pl-manos", "De la mano", "hasta el atardecer."),
          Fv("s-pl-abrazo", "Y un beso", "con el cielo encendido.")
        ], "Cupón: un atardecer juntos frente al mar 🌅"),
        ep("Pueblos y Voladores", T.falling2, "Papantla, Chicontepec y nosotros.", [
          V("voladores", "Papantla", "y Chicontepec."),
          Fv("s-pa-voladores", "Los voladores", "y tú a mi lado."),
          Fv("s-pa-poste", "Tan alto", "como lo que siento por ti."),
          Fv("s-pa-voladores2", "Recuerdos", "que me llevo en el alma."),
          V("viajes", "Contigo,", "a donde sea.")
        ], "Cupón: una salida sorpresa, yo la planeo 💖")
      ]
    },
    {
      num: 14, tipo: "serie", titulo: "Lo Que Viene", anio: 2026, clasificacion: "TP",
      imagen: fo("s-vz-torre"), ...T.thinking3, top10: false,
      sinopsis: "Veracruz, nuestra boda y toda una vida juntos. El último capítulo antes del final.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", "Thinking Out Loud · Make You Feel My Love · All of Me"]),
      episodios: [
        ep("Próximamente Veracruz", T.thinking3, "Nuestro próximo viaje.", [
          V("veracruz", "Próximamente:", "Veracruz."),
          Fv("s-vz-torre", "Nuevas calles", "para recorrer juntos."),
          Fv("s-vz-sombr", "Antojitos,", "sol y tú."),
          Fv("s-ce-orilla", "Una cena", "frente al mar."),
          V("metas", "Lo mejor", "está por venir.")
        ], "Cupón: soñar juntos nuestro próximo viaje ✈️"),
        ep("Nuestra Boda", T.feel3, "Lo que sigue después del sí.", [
          V("boda", "Lo que sigue:", "nuestra boda."),
          Fv("s-an-manos2", "Planear juntos", "cada detalle."),
          Fv("s-pe-abrazo", "Elegirte", "frente a todos."),
          V("cuidar", "Quiero cuidarte", "toda la vida."),
          V("thinking", "Te voy a amar", "hasta los 70.")
        ], "Cupón: una tarde para planear nuestra boda 💒"),
        ep("Para Siempre", T.allofme3, "El final de esta serie y el principio de lo que sigue.", [
          V("allofme", "Todo de mí", "ama todo de ti."),
          Fv("p01", "Dijiste que sí", "y mi vida cambió para siempre."),
          Fv("p03", "Eres lo más bonito", "que me ha pasado."),
          V("teamo", "Te amo,", "Litzy."),
          V("continuara", "Esta historia continúa…", "Ahora te toca a ti: ve a El Final. ❤️")
        ], "Ya puedes ver: EL FINAL 🔴")
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-pareja"), texto: "El papel protagónico siempre fue tuyo, Litzy." },
    { titulo: "Locaciones", img: fo("s-pa-voladores"), texto: "Tulancingo, Tecolutla, Papantla, Chicontepec… y próximamente Veracruz." },
    { titulo: "Banda sonora", img: fo("p03"), texto: M.canciones.join(" · ") },
    { titulo: "Utilería", img: fo("p06"), texto: "Un anillo. La pieza más importante de toda la producción. 💍" },
    { titulo: "Escenas eliminadas", img: fo("p27"), texto: "Hay escenas que solo existen para nosotros. Y así se quedan." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: "Después de 12 películas y 3 series, la protagonista toma la palabra. En este final, tú escribes el guion.",
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Qué sentiste cuando te pedí que te casaras conmigo?",
      "¿Cuál ha sido tu salida favorita conmigo?",
      "¿Qué quieres que hagamos en Veracruz?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Litzy:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Lo que sentiste cuando te lo pedí: ${r[1]}. Yo sentí que el corazón se me salía.

Tu salida favorita: ${r[2]}. La repetimos cuando quieras.
Y en Veracruz: ${r[3]}. Trato hecho.

${P.mensajeFinal}

Con todo mi corazón,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Litzy"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Escrito con el corazón desde el 12 de diciembre de 2026"],
    ["Banda sonora", M.canciones.join(" · ")],
    ["Locaciones", "Tulancingo, Tecolutla, Papantla, Chicontepec y próximamente Veracruz"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Utilería", "Un anillo 💍"],
    ["Iluminación", "Un corazón de luz y muchas velas"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Fotografías adicionales", "Unsplash"],
    ["Agradecimientos especiales", "A ti, Litzy, por decirme que sí."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Litzy. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Litzy… nuestra historia acaba de ser renovada por muchas temporadas más.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: Veracruz, nuestra boda y toda una vida juntos.",
    sorpresa: "Dijiste que sí, y yo te voy a elegir todos los días. Te amo. ❤️"
  };

  // Paquete de $199: los 7 juegos van como retos dentro de las películas; sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
