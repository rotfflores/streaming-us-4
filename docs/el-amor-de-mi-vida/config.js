/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para el amor de mi vida
   Paquete Temporadas de Nosotros ($199): 12 películas, 3 series (3 episodios c/u)
   y 7 juegos como retos (Código secreto, 2 Trivias, Memorama, Adivinanza,
   Completa la frase, Ordena la historia). Sin juegos arcade.
   Envía: n/a (firma "Quien te ama"). Recibe: El amor de mi vida.
   Aniversario: 14/10/25 (1 año y 2 meses). Contraseña: 141025.
   Historia: n/a. Textos escritos a partir de sus fotos (Feria del Mezcal Oaxaca,
   campo de flores con luces, río, picnic, luces de diciembre, selfies).
   7 canciones en inglés del proyecto original, cada una desde su clímax.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "El amor de mi vida",
    apodos: ["mi amor"],
    fechaInicio: "2025-10-14",
    aniosManual: 1,
    ciudad: "Oaxaca",
    primeraCita: "",
    cancion: "Can't Help Falling in Love",
    artista: "Elvis Presley",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu forma de abrazarme", "Tus locuras", "Tu mirada"],
    suenos: ["Seguir eligiéndonos cada día", "Conocer muchos lugares juntos", "Llegar a viejitos de la mano"],
    mensajeFinal: "1 año y 2 meses contigo, y apenas es el comienzo. Eres el amor de mi vida. Hoy, mañana y siempre. ❤️"
  };
  P.anioInicio = 2025;
  P.anios = P.aniosManual;
  P.fechaCodigo = "141025";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const pf = (n) => fo("p" + n);
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-amor"),
    perfilPareja: fo("perfil-pareja"),
    t0: pf("43"), t1: pf("06"), t2: pf("03"), t3: pf("14"),
    t4: pf("44"), t5: pf("30"), t6: pf("40"), t7: pf("08"),
    final: pf("09"),
    puzzle: pf("43"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3";
  const T = {
    falling:     { musica: A("falling"),      cancion: "Can't Help Falling in Love · Elvis Presley" },
    falling2:    { musica: A("falling-2"),    cancion: "Can't Help Falling in Love · Elvis Presley" },
    falling3:    { musica: A("falling-3"),    cancion: "Can't Help Falling in Love · Elvis Presley" },
    justway:     { musica: A("justway"),      cancion: "Just the Way You Are · Bruno Mars" },
    justway2:    { musica: A("justway-2"),    cancion: "Just the Way You Are · Bruno Mars" },
    justway3:    { musica: A("justway-3"),    cancion: "Just the Way You Are · Bruno Mars" },
    photograph:  { musica: A("photograph"),   cancion: "Photograph · Ed Sheeran" },
    photograph2: { musica: A("photograph-2"), cancion: "Photograph · Ed Sheeran" },
    photograph3: { musica: A("photograph-3"), cancion: "Photograph · Ed Sheeran" },
    lover:       { musica: A("lover"),        cancion: "Lover · Taylor Swift" },
    lover2:      { musica: A("lover-2"),      cancion: "Lover · Taylor Swift" },
    lover3:      { musica: A("lover-3"),      cancion: "Lover · Taylor Swift" },
    thousand:    { musica: A("thousand"),     cancion: "A Thousand Years · Christina Perri" },
    thousand2:   { musica: A("thousand-2"),   cancion: "A Thousand Years · Christina Perri" },
    thousand3:   { musica: A("thousand-3"),   cancion: "A Thousand Years · Christina Perri" },
    youandi:     { musica: A("youandi"),      cancion: "You & I · One Direction" },
    youandi2:    { musica: A("youandi-2"),    cancion: "You & I · One Direction" },
    youandi3:    { musica: A("youandi-3"),    cancion: "You & I · One Direction" },
    you:         { musica: A("you"),          cancion: "you! · LANY" },
    you2:        { musica: A("you-2"),        cancion: "you! · LANY" },
    you3:        { musica: A("you-3"),        cancion: "you! · LANY" }
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.falling.musica, T.justway.musica, T.photograph.musica, T.lover.musica, T.thousand.musica, T.youandi.musica, T.you.musica],
    canciones: [T.falling.cancion, T.justway.cancion, T.photograph.cancion, T.lover.cancion, T.thousand.cancion, T.youandi.cancion, T.you.cancion],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "141025",
    pistaPassword: "Nuestra fecha: día, mes y año (DDMMAA)",
    estreno: ""
  };

  const notificacion = { whatsapp: "529513910740", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor verdadero",
    heroTag: "UNA PRODUCCIÓN DE QUIEN TE AMA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `1 año y 2 meses de flores, luces, aventuras y risas. ` +
              `12 películas y 3 series de nuestra historia, solo para ti, amor de mi vida.`,
    estrenoTexto: "12 películas y 3 series originales para el amor de mi vida",
    generos: ["Romance", "Aventura", "Basada en hechos reales"],
    filaRecomendada: "Para el amor de mi vida, con todo mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/p" + n + ".webp?v=1", texto: t });
  const cred = (...extra) => [["Protagonizada por", "El amor de mi vida"], ...extra, ["Dirección", "Quien te ama"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 5,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, descripcion, duracion: dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const ep = (titulo, track, descripcion, escenas, recompensa) => ({ titulo, descripcion, duracion: dur(escenas), escenas, ...track, recompensa });

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "El Amor de Mi Vida", T.falling, pf("43"),
      "Un 14 de octubre empezó todo. 1 año y 2 meses después, te lo digo en una película: eres el amor de mi vida.",
      "Donde empieza nuestra historia.", [
        V("titulo", "Esta película", "es para ti."),
        V("anio", "14 de octubre de 2025:", "el día que empezó lo nuestro."),
        Fv("09", "Desde ese día", "mi vida tiene otro color."),
        Fv("01", "Llegaste con todo:", "con tu risa, tu cariño y tu luz."),
        Fv("37", "No pude evitarlo:", "me enamoré de ti."),
        Fv("23", "Cada día contigo", "me enamoro un poquito más."),
        Fv("43", "Hoy cumplimos 1 año y 2 meses", "y te sigo eligiendo."),
        Fv("40", "Gracias por quedarte,", "por cuidarme y por quererme así."),
        V("teamo", "Te amo,", "amor de mi vida.")
      ], {
        max: 110,
        interaccion: {
          tipo: "codigo", modo: "fecha", titulo: "Código secreto: nuestra fecha",
          pregunta: "¿Qué día empezó nuestra historia? Escribe la fecha (día, mes y año).",
          placeholder: "DDMMAA", respuestas: ["141025", "14102025"],
          pista: "Octubre de 2025… ¿qué día?",
          ok: "¡14 de octubre! El mejor día de mi vida. ❤️"
        },
        recompensa: "Cupón: una cita sorpresa, yo la planeo 💖"
      }),

    peli(1, "Así Como Eres", T.justway, pf("06"),
      "Una película solo para ti: tu sonrisa, tu mirada y todo lo que te hace única.",
      "Así como eres, así te amo.", [
        V("justway", "Así como eres,", "así te amo."),
        Fv("06", "Esa sonrisa", "me sigue enamorando."),
        Fv("02", "No hay día", "en que no me encantes."),
        Fv("12", "Tu mirada", "es mi lugar seguro."),
        Fv("13", "Hasta tus caras chistosas", "me encantan."),
        V("sonrisa", "Tu sonrisa", "es mi lugar favorito."),
        Fv("35", "Admiro lo mucho que te esfuerzas", "y todo lo que haces."),
        Fv("36", "Me llena de orgullo", "todo lo que eres."),
        Fv("42", "No cambies nunca:", "así eres perfecta para mí. ❤️")
      ], {
        max: 106,
        interaccion: {
          tipo: "adivinanza", titulo: "Adivinanza",
          texto: "Se dibuja en tu cara, ilumina mis días y es mi lugar favorito. ¿Qué es?",
          placeholder: "Tu respuesta", respuestas: ["sonrisa", "tu sonrisa"],
          pista: "Aparece cuando estás feliz.",
          ok: "¡Tu sonrisa! Lo más bonito que conozco. 😊"
        },
        recompensa: "Cupón: un día de consentirte, tú mandas 👑"
      }),

    peli(2, "Cada Foto Contigo", T.photograph, pf("03"),
      "Selfies, abrazos y caras juntas. Cada foto guarda un pedacito de nosotros.",
      "Cada foto contigo la guardo en el alma.", [
        V("photograph", "Cada foto contigo", "la guardo en el alma."),
        Fv("03", "Tu cara junto a la mía,", "mi foto favorita."),
        Fv("04", "Contigo cualquier momento", "merece una foto."),
        Fv("05", "Nuestras sonrisas", "lo dicen todo."),
        Fv("07", "Hasta acostados", "salimos bonitos."),
        Fv("26", "Cuando no estoy contigo,", "veo nuestras fotos y sonrío."),
        Fv("27", "Ojalá pudiera guardar", "cada segundo a tu lado."),
        Fv("21", "Abrazados,", "como debe ser."),
        V("beso", "Un beso tuyo", "y todo está bien.")
      ], {
        max: 106,
        interaccion: {
          tipo: "memory", titulo: "Memorama de nosotros",
          pares: [pf("43"), pf("31"), pf("30"), pf("40"), pf("09"), pf("01")]
        },
        recompensa: "Cupón: una sesión de fotos juntos 📸"
      }),

    peli(3, "Mi Persona Favorita", T.lover, pf("14"),
      "De todas las personas del mundo, tú eres mi favorita.",
      "Mi persona favorita eres tú.", [
        V("lover", "Mi persona", "favorita."),
        Fv("14", "De todas las personas,", "te elijo a ti."),
        Fv("15", "En la feria,", "en la casa o donde sea."),
        Fv("25", "Mi lugar favorito", "es a tu lado."),
        Fv("33", "Contigo hasta una salida sencilla", "se vuelve especial."),
        Fv("29", "Contigo puedo ser", "como soy."),
        Fv("19", "Mis besos", "son todos tuyos."),
        Fv("32", "Contigo todo", "es más bonito."),
        V("hogar", "Contigo me siento", "en casa.")
      ], {
        max: 106,
        interaccion: {
          tipo: "quiz", titulo: "Trivia: lo que más me gusta de ti",
          pregunta: "¿Qué es lo que más me gusta de ti?",
          opciones: ["Tu sonrisa", "Tu forma de abrazarme", "Todo"], correcta: "todas",
          ok: "¡Todas son correctas! Me gustas completita. ❤️"
        },
        recompensa: "Cupón: una tarde de abrazos sin prisa 🤗"
      }),

    peli(4, "Mil Años Más", T.thousand, pf("44"),
      "Un campo de flores, luces por todas partes y una promesa: te amaré mil años más.",
      "Te amaré mil años más.", [
        V("thousand", "Te amaré", "mil años más."),
        Fv("44", "Entre flores y luces", "te vi más hermosa que nunca."),
        Fv("45", "Un columpio de flores", "y tú a mi lado."),
        Fv("46", "Flores en la bici,", "flores en mi corazón."),
        Fv("47", "Tu sonrisa entre las flores,", "lo más bonito de la noche."),
        Fv("48", "Esa noche", "no la voy a olvidar."),
        V("flores", "Entre flores", "y luces."),
        Fv("43", "Rodeados de corazones,", "como lo nuestro."),
        V("teamo", "Te amo,", "amor de mi vida.")
      ], {
        max: 106,
        interaccion: {
          tipo: "completar", titulo: "Completa la frase",
          frase: "Te amaré ___ años más.",
          opciones: ["mil", "dos", "cinco"], correcta: 0,
          ok: "¡Mil años más! Y me van a parecer pocos. ❤️"
        },
        recompensa: "Cupón: un ramo de flores para ti 💐"
      }),

    peli(5, "Tú y Yo", T.youandi, pf("30"),
      "Ríos, ferias y planes sencillos. Tú y yo, juntos a donde sea.",
      "Tú y yo, contra todo.", [
        V("youandi", "Tú y yo", "contra todo."),
        Fv("30", "Con los pies en el río", "y el corazón contigo."),
        Fv("34", "Un beso", "entre el agua y los árboles."),
        Fv("31", "En la Feria del Mezcal", "de Oaxaca."),
        Fv("32", "Una tarde en el pasto", "y no necesito nada más."),
        Fv("28", "Contigo los días", "se pasan volando."),
        Fv("24", "Un brindis", "por nosotros."),
        V("viajes", "Contigo,", "a donde sea."),
        Fv("09", "Tú y yo,", "siempre.")
      ], {
        max: 104,
        interaccion: {
          tipo: "quiz", titulo: "Trivia: nuestro paseo",
          pregunta: "¿Dónde nos tomamos la foto en el marco de colores?",
          opciones: ["En la Feria del Mezcal", "En la playa", "En el cine"], correcta: 0,
          ok: "¡En la Feria del Mezcal, en Oaxaca! Qué bonito día. 🌵"
        },
        recompensa: "Cupón: un paseo juntos, tú eliges a dónde 🚗"
      }),

    peli(6, "Siempre Fuiste Tú", T.you, pf("40"),
      "Luces de diciembre, abrazos y la certeza de que siempre fuiste tú.",
      "Siempre fuiste tú.", [
        V("you", "Siempre", "fuiste tú."),
        Fv("38", "Bajo mil luces,", "tú brillas más."),
        Fv("39", "Hasta con caras chistosas", "eres mi favorita."),
        Fv("40", "Tu mejilla junto a la mía,", "mi lugar en el mundo."),
        Fv("41", "Luces de diciembre", "a tu lado."),
        V("navidad", "Luces de diciembre", "a tu lado."),
        Fv("37", "Lo supe desde el principio:", "eras tú."),
        Fv("25", "Y lo sigo sabiendo", "cada día."),
        Fv("23", "Siempre fuiste tú,", "y siempre serás tú.")
      ], { max: 106, recompensa: "Cupón: ver juntos las luces de Navidad 🎄" }),

    peli(7, "Entre Flores y Luces", T.justway2, pf("08"),
      "Una noche entre cempasúchiles, foquitos y tu sonrisa.",
      "La noche de las flores.", [
        V("flores", "Entre flores", "y luces."),
        Fv("08", "Un mar de flores", "y tú en medio."),
        Fv("10", "Foquitos, flores", "y tú tomando la foto."),
        Fv("11", "Abrazados", "bajo las flores."),
        Fv("49", "Contigo cualquier lugar", "parece de película."),
        Fv("47", "Esa noche", "todo brillaba."),
        Fv("48", "Pero lo que más brillaba", "era tu sonrisa."),
        Fv("09", "Tu mejilla con la mía,", "mi foto favorita."),
        V("sonrisa", "Tu sonrisa", "es mi lugar favorito.")
      ], { max: 106, recompensa: "Cupón: una noche de paseo bajo las luces ✨" }),

    peli(8, "Nuestras Locuras", T.photograph2, pf("17"),
      "Maquillaje de payaso, lenguas de fuera y risas sin fin. Así somos.",
      "Contigo me río como con nadie.", [
        V("risas", "Contigo me río", "como con nadie."),
        Fv("16", "Una fiesta,", "un brindis y tú."),
        Fv("17", "Hasta de payasos", "hacemos el mejor equipo."),
        Fv("20", "Que nunca se nos quite", "lo locos."),
        Fv("18", "Contigo no me da pena", "nada."),
        Fv("22", "Abrazos apretados", "y risas."),
        Fv("19", "Y un beso en el cachete", "para cerrar la noche."),
        Fv("29", "Caras chistosas", "y mucho amor."),
        V("beso", "Y tus besos,", "mi debilidad.")
      ], { max: 106, recompensa: "Cupón: una noche de risas, tú eliges la película 🍿" }),

    peli(9, "Gracias por Llegar", T.thousand2, pf("01"),
      "Todo lo que te agradezco, en una película.",
      "Gracias por llegar a mi vida.", [
        V("gracias", "Gracias", "por llegar a mi vida."),
        Fv("01", "Gracias por cada detalle", "y cada sonrisa."),
        Fv("21", "Gracias por tus abrazos,", "que me calman el alma."),
        Fv("05", "Gracias por tu paciencia", "y por tu cariño."),
        Fv("33", "Gracias por cada salida,", "cada plan y cada risa."),
        Fv("28", "Gracias por quererme", "así como soy."),
        Fv("14", "Gracias por elegirme", "todos los días."),
        V("cuidar", "Quiero cuidarte", "toda la vida."),
        Fv("09", "Gracias, amor de mi vida. ❤️")
      ], { max: 106, recompensa: "Cupón: un desayuno en la cama ☕" }),

    peli(10, "Lo Mejor Está por Venir", T.you2, pf("31"),
      "Nuestras metas: más viajes, más fotos, más aventuras y toda una vida juntos.",
      "Lo que sueño contigo.", [
        V("metas", "Lo mejor", "está por venir."),
        Fv("31", "Quiero conocer contigo", "muchas ferias y muchos pueblos."),
        Fv("30", "Muchos ríos", "y muchas aventuras."),
        Fv("44", "Muchas noches", "entre flores y luces."),
        Fv("24", "Muchos brindis", "por nosotros."),
        V("juntos", "Juntos", "en todo."),
        Fv("32", "Crecer juntos", "y cumplir nuestros sueños."),
        V("viejitos", "Quiero llegar", "a viejitos contigo."),
        Fv("43", "Y que cada año", "te ame más que el anterior.")
      ], {
        max: 106,
        interaccion: {
          tipo: "ordenar", titulo: "Ordena la historia",
          eventos: [
            "Un 14 de octubre empezó lo nuestro,",
            "llenamos el año de flores, luces y aventuras,",
            "cumplimos 1 año y 2 meses juntos",
            "y quiero elegirte toda la vida. ❤️"
          ],
          ok: "¡Historia completa! Y lo mejor está por venir."
        },
        recompensa: "Cupón: escribir juntos nuestra lista de sueños 📝"
      }),

    peli(11, "Contigo Siempre", T.falling3, pf("09"),
      "El último capítulo de las películas y el principio de todo lo que viene.",
      "Contigo siempre.", [
        V("siempre", "Contigo", "siempre."),
        Fv("43", "Rodeados de corazones,", "como lo nuestro."),
        Fv("40", "1 año y 2 meses", "y lo que nos falta."),
        Fv("37", "Contigo quiero", "todos mis días."),
        Fv("01", "Eres el amor", "de mi vida."),
        V("teamo", "Te amo,", "amor de mi vida.")
      ], { max: 76, recompensa: "Cupón: una cena romántica para celebrarnos 🥂" }),

    /* =================== SERIES =================== */
    {
      num: 12, tipo: "serie", titulo: "Noches de Luces", anio: 2026, clasificacion: "TP",
      imagen: pf("47"), ...T.falling2, top10: false,
      sinopsis: "Campos de flores, corazones de luz y luces de diciembre. Nuestras noches favoritas, en tres episodios.",
      creditos: cred(["Banda sonora", "Can't Help Falling in Love · Lover · You & I"]),
      episodios: [
        ep("Campo de Flores", T.falling2, "Cempasúchiles, foquitos y tú.", [
          V("noches", "Nuestras noches", "favoritas."),
          Fv("08", "Flores amarillas", "hasta donde llega la vista."),
          Fv("47", "Tú entre las flores,", "lo más bonito del campo."),
          Fv("48", "Juntitos", "y felices."),
          Fv("45", "Un columpio", "para los dos."),
          Fv("46", "Una bici con flores", "y nosotros.")
        ], "Cupón: una noche de paseo, tú eliges a dónde 🌼"),
        ep("Corazones de Luz", T.lover2, "Corazones encendidos y un amor que brilla.", [
          Fv("43", "Corazones de luz", "como el nuestro."),
          Fv("44", "Subiendo juntos", "cada escalón."),
          Fv("10", "Flores rojas,", "foquitos y tú."),
          Fv("11", "Abrazados", "bajo las flores."),
          Fv("09", "Tu cara junto a la mía.", "Mi lugar favorito."),
          V("teamo", "Te amo,", "amor de mi vida.")
        ], "Cupón: una cena a la luz de las velas 🕯️"),
        ep("Luces de Diciembre", T.youandi2, "Esferas de luces y abrazos de invierno.", [
          V("navidad", "Luces de diciembre", "a tu lado."),
          Fv("38", "Bajo las luces", "contigo."),
          Fv("39", "Haciendo caras", "como siempre."),
          Fv("40", "Mi foto favorita", "de diciembre."),
          Fv("41", "Que vengan muchas Navidades", "juntos."),
          Fv("15", "Contigo cada noche", "es una feria.")
        ], "Cupón: una noche de chocolate y películas navideñas ☕")
      ]
    },
    {
      num: 13, tipo: "serie", titulo: "Aventuras de los Dos", anio: 2026, clasificacion: "TP",
      imagen: pf("30"), ...T.justway3, top10: false,
      sinopsis: "El río, un picnic y la Feria del Mezcal. Nuestras aventuras, en tres episodios.",
      creditos: cred(["Banda sonora", "Just the Way You Are · Photograph · Lover"]),
      episodios: [
        ep("El Río", T.justway3, "Agua fresca, árboles y tu mano en la mía.", [
          V("rio", "Aventuras", "de los dos."),
          Fv("30", "Con los pies en el agua", "y tú a mi lado."),
          Fv("34", "Un beso", "junto al río."),
          Fv("32", "Una tarde de sol", "y pasto."),
          Fv("28", "Tu sonrisa", "con la luz de la tarde."),
          V("viajes", "Contigo,", "a donde sea.")
        ], "Cupón: un día de río juntos 🌊"),
        ep("Nuestro Picnic", T.photograph3, "Fresas, un brindis y una tarde perfecta.", [
          V("picnic", "Planes sencillos,", "momentos perfectos."),
          Fv("24", "Fresas, botanas", "y un brindis."),
          Fv("28", "Una tarde perfecta", "contigo."),
          Fv("26", "Acostados,", "sin prisa."),
          Fv("27", "Solo tú y yo", "y nada más."),
          Fv("29", "Y besos", "de postre.")
        ], "Cupón: un picnic, yo llevo todo 🍓"),
        ep("Feria del Mezcal", T.lover3, "Oaxaca, colores y nosotros.", [
          Fv("31", "Feria del Mezcal,", "Oaxaca 2026."),
          Fv("14", "Contigo cualquier salida", "es especial."),
          Fv("33", "Un brindis", "por lo que somos."),
          Fv("23", "Las noches", "contigo."),
          Fv("25", "De regreso,", "abrazados."),
          V("metas", "Lo mejor", "está por venir.")
        ], "Cupón: una salida a una feria, tú eliges cuál 🎡")
      ]
    },
    {
      num: 14, tipo: "serie", titulo: "Tú y Yo, Siempre", anio: 2026, clasificacion: "TP",
      imagen: pf("37"), ...T.thousand3, top10: false,
      sinopsis: "Lo que somos, lo que viene y una promesa. El último capítulo antes del final.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", "A Thousand Years · You & I · you!"]),
      episodios: [
        ep("Lo Que Somos", T.thousand3, "Dos personas que se eligen todos los días.", [
          Fv("03", "Tú y yo,", "así de simple."),
          Fv("05", "Dos que se eligen", "todos los días."),
          Fv("21", "Tu abrazo,", "mi lugar favorito."),
          Fv("37", "Lo nuestro", "es de verdad."),
          Fv("07", "Contigo soy", "más feliz."),
          V("hogar", "Contigo me siento", "en casa.")
        ], "Cupón: una noche de canciones, tú eliges la lista 🎶"),
        ep("Lo Que Viene", T.youandi3, "Todo lo que soñamos juntos.", [
          V("metas", "Lo mejor", "está por venir."),
          Fv("31", "Más paseos,", "más ferias."),
          Fv("44", "Más noches", "de luces."),
          Fv("09", "Más fotos", "juntos."),
          V("viejitos", "Quiero llegar", "a viejitos contigo."),
          V("cuidar", "Quiero cuidarte", "toda la vida.")
        ], "Cupón: soñar juntos nuestro próximo viaje ✈️"),
        ep("Para Siempre", T.you3, "El final de esta serie y el principio de lo que sigue.", [
          V("anio", "1 año y 2 meses", "y lo que falta."),
          Fv("43", "Rodeados de corazones,", "como lo nuestro."),
          Fv("01", "Eres lo más bonito", "que me ha pasado."),
          Fv("40", "Te sigo eligiendo", "hoy y siempre."),
          V("teamo", "Te amo,", "amor de mi vida."),
          V("continuara", "Esta historia continúa…", "Ahora te toca a ti: ve a El Final. ❤️")
        ], "Ya puedes ver: EL FINAL 🔴")
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-pareja"), texto: "El papel protagónico siempre fue tuyo, amor de mi vida." },
    { titulo: "Locaciones", img: pf("31"), texto: "La Feria del Mezcal, el río, el campo de flores, las luces de diciembre y cada lugar donde fuimos felices." },
    { titulo: "Banda sonora", img: pf("43"), texto: M.canciones.join(" · ") },
    { titulo: "Vestuario", img: pf("17"), texto: "Incluye maquillaje de payaso. Sin comentarios. 🤡" },
    { titulo: "Escenas eliminadas", img: pf("29"), texto: "Hay escenas que solo existen para nosotros. Y así se quedan." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: "Después de 12 películas y 3 series, la protagonista toma la palabra. En este final, tú escribes el guion.",
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál es tu recuerdo favorito de este año juntos?",
      "¿Qué te gustaría que viviéramos juntos este año?",
      "¿A qué lugar te gustaría que fuéramos juntos?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Amor de mi vida:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu recuerdo favorito de este año: ${r[1]}. Lo guardo conmigo.

Lo que quieres que vivamos este año: ${r[2]}. Trato hecho.
Y el lugar al que quieres ir: ${r[3]}. Ahí nos vemos.

${P.mensajeFinal}

Con todo mi corazón,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "El amor de mi vida"],
    ["Dirección", "Quien te ama"],
    ["Guion", "1 año y 2 meses escritos con el corazón"],
    ["Banda sonora", M.canciones.join(" · ")],
    ["Locaciones", "Oaxaca y cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada (y muchos foquitos)"],
    ["Maquillaje", "Payasos profesionales 🤡"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, amor de mi vida, por llegar y por quedarte."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para el amor de mi vida. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Amor de mi vida… nuestra historia acaba de ser renovada por muchas temporadas más.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: más aventuras, más flores y toda una vida juntos.",
    sorpresa: "Eres el amor de mi vida. Hoy y siempre. ❤️"
  };

  // Paquete de $199: los 7 juegos van como retos dentro de las películas; sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
