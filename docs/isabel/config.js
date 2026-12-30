/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Isabel
   Paquete Temporadas de Nosotros ($199): 12 películas, 3 series y 7 juegos como retos
   (Trivia, Adivinanza, Memorama, Completa la frase, Trivia "todas", Código secreto, Ordena).
   Envía: Adrián Morales. Recibe: Isabel Pérez. Sin aniversario ni historia escritos.
   Contraseña: isabel.
   50 fotos del cliente (cada una una sola vez en las escenas) + 5 videos del cliente (clips mudos cv-*)
   + fotos de relleno de Unsplash (st-*, licencia Unsplash) + videos de relleno de Mixkit (vid-*, licencia Mixkit).
   Sin animaciones generadas. Canciones en inglés del proyecto original, cada corte desde su clímax.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Adrián",
    nombreB: "Isabel",
    apodos: ["Isabel", "mi amor"],
    fechaInicio: "",
    aniosManual: 0,
    ciudad: "",
    primeraCita: "",
    cancion: "Can't Help Falling in Love",
    artista: "Elvis Presley",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus besos", "Tu forma de cuidarme", "Lo bonita que eres"],
    suenos: ["Terminar la universidad y crecer en el despacho", "Darles a ti y a tu niña todo lo que merecen", "Muchas Navidades más juntos", "Llegar a viejitos, juntos"],
    mensajeFinal: "Isabel, mi amor: todo empezó con un raite al mediodía en mi Versa azul, y desde ahí no he dejado de pensar en ti. Te voy a amar y hacerte sentir que cada día te vuelvo a elegir. Gracias por tu paciencia mientras estudio la universidad y trabajo en el despacho, por tus besos, por tus abrazos y por darme tu amor sin medir. Admiro a la mujer trabajadora y a la mamá tan bonita que eres. Sé que no te he dado ni la mitad de lo que mereces, pero siempre voy a tratar de darte todo lo que tengo. Quiero vivir la vida entera junto a ti. Te amo. ❤️"
  };
  P.anioInicio = new Date().getFullYear();
  P.anios = 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=2",
    perfilB: fo("perfil-isabel"),
    perfilPareja: fo("perfil-pareja"),
    t0: fo("p05"), t1: fo("p14"), t2: fo("p09"), t3: fo("p03"),
    t4: fo("p15"), t5: fo("p16"), t6: fo("p21"), t7: fo("p48"),
    final: fo("p49"),
    puzzle: fo("p06"),
    puzzle2: "",
    postCreditos: fo("st-sol6")
  };

  /* 3. AUDIO (canciones en inglés del proyecto original, cada corte empieza en su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3?v=1";
  const tr = (n, c) => ({ musica: A(n), cancion: c });
  const EL = "Can't Help Falling in Love · Elvis Presley", BM = "Just the Way You Are · Bruno Mars",
        RO = "Your Song · Rita Ora", OD = "You & I · One Direction", LA = "you! · LANY",
        TS = "Lover · Taylor Swift", ES = "Photograph · Ed Sheeran", CP = "A Thousand Years · Christina Perri";
  const T = {
    falling: tr("falling", EL), falling3: tr("falling-3", EL),
    justway: tr("justway", BM), justway2: tr("justway-2", BM), justway3: tr("justway-3", BM),
    yoursong: tr("yoursong", RO), yoursong2: tr("yoursong-2", RO),
    youandi: tr("youandi", OD), youandi2: tr("youandi-2", OD), youandi3: tr("youandi-3", OD),
    you: tr("you", LA), you2: tr("you-2", LA), you3: tr("you-3", LA),
    lover: tr("lover", TS), lover2: tr("lover-2", TS), lover3: tr("lover-3", TS),
    photo: tr("photograph", ES), photo2: tr("photograph-2", ES), photo3: tr("photograph-3", ES),
    thousand: tr("thousand", CP), thousand2: tr("thousand-2", CP)
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.falling.musica, T.justway.musica, T.yoursong.musica, T.youandi.musica],
    canciones: [EL, BM, RO, OD, LA, TS, ES, CP],
    musica: "",
    videoFinal: "assets/video/v/vid-atardecer.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "isabel",
    pistaPassword: "Tu nombre, en minúsculas",
    estreno: ""
  };

  const notificacion = { whatsapp: "525649147748", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "UNA PRODUCCIÓN ORIGINAL",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Todo empezó con un raite al mediodía en un Versa azul. Hace 5 meses, y cada día te vuelvo a elegir: ` +
              `12 películas y 3 series de nuestra historia, solo para ti, Isabel.`,
    estrenoTexto: `12 películas y 3 series originales`,
    generos: ["Romance", "Navidad", "Basada en una historia real"],
    filaRecomendada: "Para Isabel, con todo mi amor",
    perfilParejaNombre: "Adrián",
    splashPara: "Isabel"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): video vertical en assets/video/v/ (cv-* = del cliente, vid-* = Mixkit) · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const cred = (...extra) => [["Protagonizada por", "Isabel"], ...extra, ["Dirección", "Adrián"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 5,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, imagen, descripcion, duracion: dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const fotoDe = (escenas) => { const fs = escenas.filter((x) => x.img && x.img.includes("assets/fotos/o/")), f = fs.find((x) => x.img.includes("/o/p")) || fs[0]; return f ? f.img.replace("assets/fotos/o/", "assets/fotos/") : ""; };
  const ep = (titulo, track, descripcion, escenas, recompensa) => ({ titulo, imagen: fotoDe(escenas), descripcion, duracion: dur(escenas), escenas, ...track, recompensa });

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "El Día Que Te Conocí", T.falling, fo("p24"),
      "Un mediodía cualquiera, un raite en un Versa azul… y desde ahí comenzó todo. Hace 5 meses. Basada en una historia real: la nuestra.",
      "Así comenzó todo.", [
        Fv("st-auto7", "Isabel,", "esta es nuestra historia."),
        Fv("st-sol8", "Todo empezó", "un día al mediodía…"),
        Fv("p24", "…cuando te di un raite", "en mi Versa azul."),
        Fv("st-llave1", "No sabía que ese viaje", "me iba a cambiar la vida."),
        Fv("p21", "Desde ahí", "comenzó esto."),
        Fv("p22", "Y desde entonces", "eres mi copiloto favorita."),
        Fv("st-auto1", "Hace 5 meses…", "y parece que te conozco de toda la vida."),
        Fv("p23", "Risas de camino", "a donde sea."),
        Fv("st-auto2", "Y quiero que este camino", "nunca se termine. 🚗💙")
      ], {
        interaccion: {
          tipo: "quiz", titulo: "Trivia: el día que te conocí",
          pregunta: "¿En qué te di raite el día que nos conocimos?",
          opciones: ["En un taxi", "En mi Versa azul", "En bicicleta"], correcta: 1,
          ok: "¡En mi Versa azul! Al mediodía, y desde ahí comenzó todo. 💙"
        },
        recompensa: "Cupón: un raite a donde tú quieras, como el primer día 🚗"
      }),

    peli(1, "Así Como Eres", T.justway, fo("p14"),
      "Tus ojos, tu sonrisa, tu forma de ser. No cambiaría nada de ti: eres perfecta así como eres.",
      "Perfecta, así como eres.", [
        V("cv-snoopy", "Así como eres,", "eres perfecta."),
        Fv("p12", "Hasta en una llamada", "te ves hermosa."),
        Fv("p13", "Esa mirada", "me tiene enamorado."),
        Fv("p14", "Cuando sonríes,", "todo el mundo se detiene."),
        V("cv-cocina", "Me encanta verte", "en lo de todos los días."),
        Fv("p29", "Tranquila, bonita,", "y siempre tú."),
        V("cv-snoopy2", "Eres mi persona", "favorita."),
        Fv("st-luz1", "No cambiaría", "nada de ti."),
        Fv("st-rosa1", "Isabel,", "eres preciosa. 🌹")
      ], {
        interaccion: {
          tipo: "adivinanza", titulo: "Adivinanza",
          texto: "Son dos palabras, cinco letras, y te las quiero decir todos los días. ¿Qué son?",
          placeholder: "Tu respuesta", respuestas: ["te amo", "teamo", "te amo!", "te amo ❤️"],
          pista: "Empieza con T y termina con O. ❤️",
          ok: "¡Te amo! Hoy, mañana y siempre. ❤️"
        },
        recompensa: "Cupón: una sesión de fotos donde tú eres la estrella 📸"
      }),

    peli(2, "Noches de Neón", T.yoursong, fo("p09"),
      "Luces rosas, música, amigos y besos robados. Las mejores noches son las que pasamos juntos.",
      "Luces, música y tú.", [
        Fv("st-fiesta1", "Noches de luces", "y música."),
        Fv("p07", "Con los amigos,", "siempre es mejor."),
        Fv("p08", "Pero mi lugar favorito", "es a tu lado."),
        Fv("p09", "Un beso tuyo", "y la fiesta se vuelve nuestra."),
        Fv("st-fiesta3", "Cantar contigo", "es lo máximo."),
        Fv("p10", "Mejilla con mejilla,", "así me gusta."),
        Fv("p11", "Entre luces y besos,", "eres mi canción favorita."),
        Fv("st-fiesta4", "Que nunca se acaben", "estas noches."),
        V("vid-baile", "Y que sigamos bailando", "juntos. 🎶")
      ], {
        interaccion: {
          tipo: "memory", titulo: "Memorama de nosotros",
          pares: [fo("p05"), fo("p14"), fo("p09"), fo("p21"), fo("p41"), fo("p48")]
        },
        recompensa: "Cupón: una noche de karaoke, tú eliges las canciones 🎤"
      }),

    peli(3, "Sabores Contigo", T.youandi, fo("p03"),
      "Una cena, una sopa calientita, una mesa para dos. Todo sabe mejor cuando lo comparto contigo.",
      "Todo sabe mejor contigo.", [
        Fv("st-cena1", "Una mesa", "para dos."),
        Fv("p03", "Salir contigo", "siempre es una fiesta."),
        Fv("p04", "Entre papel picado", "y sonrisas."),
        Fv("st-cena2", "Cada comida", "sabe mejor a tu lado."),
        Fv("p39", "Una sopa calientita", "y tu compañía."),
        Fv("st-cena4", "Brindo por ti", "y por todo lo que viene."),
        Fv("st-cafe1", "Hasta un cafecito", "es especial contigo."),
        Fv("st-cena5", "Y me quedo con todas", "nuestras sobremesas. 🥂")
      ], { recompensa: "Cupón: una cena romántica, tú eliges el lugar 🍽️" }),

    peli(4, "Entre Luces", T.you2, fo("p43"),
      "Túneles de luces azules, rosas y moradas. Ninguna brilla tanto como tú.",
      "Ninguna luz brilla como tú.", [
        Fv("st-nav4", "Caminar entre luces…", ""),
        Fv("p43", "…y que la más bonita", "seas tú."),
        Fv("p44", "Azul, rosa, morado:", "todos los colores contigo."),
        Fv("st-nav12", "Las luces se encienden", "y yo pienso en ti."),
        Fv("p45", "Juntitos,", "como debe ser."),
        Fv("p46", "Esta noche brillamos", "los dos."),
        Fv("st-nav13", "Que nunca se apague", "lo nuestro."),
        V("vid-estrellas", "Eres mi luz,", "Isabel. ✨")
      ], {
        interaccion: {
          tipo: "completar", titulo: "Completa la frase",
          frase: "Te voy a amar y hacerte sentir que cada día te vuelvo a ___.",
          opciones: ["elegir", "llamar", "despertar"], correcta: 0,
          ok: "¡Elegir! Hoy y todos los días. ❤️"
        },
        recompensa: "Cupón: un paseo de noche para ver luces, de tu mano ✨"
      }),

    peli(5, "Puebla de Noche", T.lover, fo("p16"),
      "Calles iluminadas, la catedral de noche y tú de mi brazo. Puebla es más bonita cuando la camino contigo.",
      "La ciudad es más bonita contigo.", [
        Fv("p15", "Arcos de luces", "en las calles de Puebla."),
        Fv("p16", "La catedral de noche,", "y tú a mi lado."),
        Fv("st-calle1", "Cada calle", "guarda un recuerdo nuestro."),
        Fv("p17", "Hay lugares bonitos…", "y lugares bonitos contigo."),
        Fv("p36", "Bajo la luz de la calle,", "tu sonrisa."),
        Fv("p37", "Abrazados", "en la noche fría."),
        Fv("st-calle3", "Quiero caminar contigo", "todas las calles."),
        Fv("p40", "De noche, de día:", "siempre contigo."),
        Fv("st-calle4", "Puebla es mi casa…", "y mi hogar eres tú. 🌙")
      ], { recompensa: "Cupón: una caminata nocturna por el centro, con chocolate caliente ☕" }),

    peli(6, "Cada Día Te Vuelvo a Elegir", T.photo2, fo("p05"),
      "Te voy a amar y hacerte sentir que cada día te vuelvo a elegir. Basada en una historia real: la nuestra.",
      "Cada día, te elijo a ti.", [
        V("cv-elegir", "Isabel,", "quiero decirte algo:"),
        Fv("p05", "Te voy a amar", "y hacerte sentir…"),
        Fv("p01", "…que cada día", "te vuelvo a elegir."),
        Fv("st-mano1", "Porque me das tu amor", "sin medir."),
        Fv("p02", "Contigo, hasta el frío", "se siente bonito."),
        Fv("p06", "Tu sonrisa", "ilumina cualquier día."),
        V("vid-manos", "Quiero vivir la vida entera", "junto a ti."),
        Fv("p25", "Tú y yo,", "siempre juntos."),
        Fv("st-abrazo3", "Te elijo hoy,", "mañana y siempre. ❤️")
      ], { recompensa: "Cupón: un día completo para consentirte, tú mandas 👑" }),

    peli(7, "Todo lo Que Tengo", T.thousand, fo("p50"),
      "No te he dado ni la mitad de lo que mereces, pero siempre voy a tratar de darte todo lo que tengo.",
      "Todo lo que tengo es para ti.", [
        V("cv-mitad", "Mi amor…", ""),
        Fv("st-carta5", "No te he dado ni la mitad", "de lo que mereces…"),
        Fv("p50", "…pero siempre voy a tratar", "de darte todo lo que tengo."),
        Fv("st-mano2", "Mis manos,", "mi tiempo, mi corazón."),
        Fv("p31", "Todo lo mío", "es tuyo."),
        Fv("st-abrazo1", "Mis abrazos", "son para ti."),
        Fv("p30", "Entre la universidad y el despacho", "mi tiempo es poco…"),
        Fv("st-mano5", "…pero cada minuto libre", "es para ti."),
        V("vid-abrazo", "Porque tú lo mereces", "todo. ❤️")
      ], {
        interaccion: {
          tipo: "quiz", titulo: "Trivia: ¿qué es tuyo?",
          pregunta: "¿Qué de todo esto es tuyo, Isabel?",
          opciones: ["Mi corazón", "Mis abrazos", "Mi tiempo"], correcta: "todas",
          ok: "¡Todas! Todo lo que tengo es para ti. ❤️"
        },
        recompensa: "Cupón: un abrazo largo cada vez que lo pidas 🤗"
      }),

    peli(8, "Navidad en Casa", T.justway2, fo("p48"),
      "Nochebuenas, cobijas, sillón y abrazos. La Navidad más bonita es la que pasamos juntos.",
      "La Navidad más bonita, contigo.", [
        Fv("st-nav14", "Las luces de la casa", "encendidas…"),
        Fv("p32", "…y tú,", "mi mejor regalo."),
        Fv("p33", "Flores de Nochebuena", "y tu sonrisa."),
        Fv("p34", "La foto navideña", "más bonita."),
        Fv("st-cafe3", "Cobijas, café", "y tú."),
        Fv("p47", "En casa, contigo,", "todo está bien."),
        Fv("p48", "Así se ve", "la felicidad."),
        Fv("st-nav9", "Que haya muchas Navidades", "más como esta."),
        Fv("p49", "Y un beso", "bajo las Nochebuenas. 🎄")
      ], {
        interaccion: {
          tipo: "codigo", modo: "texto", titulo: "Código secreto",
          pregunta: "¿Qué es lo que hago cada día contigo? Escribe las dos palabras.",
          placeholder: "Dos palabras", respuestas: ["te elijo", "teelijo", "elegirte", "te elijo a ti"],
          pista: "Lo dice el título de nuestra primera película: \"Cada día te vuelvo a…\" ✨",
          ok: "¡Te elijo! Cada día, Isabel. ❤️"
        },
        recompensa: "Cupón: una tarde de películas navideñas con cobija y chocolate 🎄"
      }),

    peli(9, "Tú y Yo", T.photo, fo("p19"),
      "Mezclilla, selfies y besos en cualquier esquina. Las fotos favoritas son las que salimos los dos.",
      "Tú y yo, en cada foto.", [
        Fv("st-abrazo4", "Hay fotos que", "se guardan en el corazón."),
        Fv("p18", "Tú y yo,", "en la misma foto."),
        Fv("p19", "Un beso", "y el mundo desaparece."),
        Fv("p20", "Contigo hasta las selfies", "salen más bonitas."),
        Fv("p26", "Siempre cerquita", "de ti."),
        Fv("p42", "Bajo las luces rojas,", "nosotros."),
        Fv("st-sol4", "Te quiero en todas", "mis fotos."),
        Fv("st-abrazo2", "Y en todos", "mis días. 📸")
      ], { recompensa: "Cupón: un álbum impreso con nuestras fotos favoritas 📷" }),

    peli(10, "Escrito en la Piel", T.thousand2, fo("p35"),
      "Hay cosas que se dicen, otras que se escriben, y otras que se quedan grabadas en la piel y en el corazón.",
      "Grabado en la piel y en el corazón.", [
        Fv("st-carta1", "Hay cosas", "que se escriben…"),
        Fv("p35", "…y otras", "que se quedan en la piel."),
        Fv("st-carta3", "Cada letra", "es para ti."),
        Fv("st-rosa3", "Mi amor por ti", "no se borra."),
        Fv("st-carta2", "Te escribiría", "mil cartas."),
        Fv("st-rosa2", "Y te regalaría", "todas las rosas."),
        Fv("st-carta4", "Porque mi corazón", "lleva tu nombre."),
        Fv("st-rosa5", "Isabel. 🌹", "")
      ], {
        interaccion: {
          tipo: "ordenar", titulo: "Ordena la historia",
          eventos: [
            "Un mediodía te di un raite en mi Versa azul,",
            "desde ahí comenzó todo,",
            "cada día te vuelvo a elegir,",
            "y quiero vivir la vida entera junto a ti. ❤️"
          ],
          ok: "¡Historia completa! Y lo mejor está por venir."
        },
        recompensa: "Cupón: una carta escrita a mano, solo para ti ✉️"
      }),

    peli(11, "Gracias, Isabel", T.you, fo("p41"),
      "Gracias por tu amor, por tu paciencia, por tus besos y por quedarte. Esta película es mi forma de decírtelo.",
      "Gracias por todo, mi amor.", [
        V("vid-sol", "Gracias,", "Isabel."),
        Fv("p41", "Gracias por cada beso", "y cada abrazo."),
        Fv("st-sol2", "Gracias por tu paciencia", "y tu cariño."),
        Fv("st-fam1", "Gracias por las risas", "y los días felices."),
        Fv("st-mano4", "Gracias por quedarte", "a mi lado."),
        Fv("st-sol1", "Gracias por darme tu amor", "sin medir."),
        Fv("st-mano7", "Contigo aprendí", "lo que es el amor bonito."),
        V("vid-atardecer", "Gracias por ser tú.", "Te amo. ❤️")
      ], { recompensa: "Cupón: un desayuno sorpresa, yo cocino 🍳" }),

    /* =================== SERIES =================== */
    {
      num: 12, tipo: "serie", titulo: "Diciembre Contigo", anio: 2026, clasificacion: "TP",
      imagen: fo("p28"), ...T.yoursong2, top10: false,
      sinopsis: "Santas, ferias, luces y abrazos: el mes más bonito del año, en tres episodios.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [RO, EL, BM].join(" · ")]),
      episodios: [
        ep("Pequeños Santas", T.yoursong2, "La magia de diciembre.", [
          Fv("st-fam3", "Diciembre", "tiene su magia…"),
          Fv("p27", "Pequeños Santas", "llenos de alegría."),
          Fv("p28", "Sonrisas", "de Navidad."),
          Fv("p38", "Una foto con Santa", "y la familia."),
          Fv("st-fam2", "Y tu niña, con sus 5 añitos,", "llena todo de alegría."),
          V("vid-arbol", "Y compartirlo", "contigo. 🎅")
        ], "Cupón: armar juntos el árbol el próximo año 🎄"),
        ep("Feria de Luces", T.falling3, "Una noche de feria, de tu mano.", [
          V("cv-feria", "Una noche", "de feria."),
          Fv("st-nav5", "Puestos, luces", "y antojitos."),
          V("cv-luces", "Contigo,", "todo brilla más."),
          Fv("st-nav3", "Caminar entre luces", "de tu mano."),
          Fv("st-nav1", "Y robarte un beso", "en cada esquina."),
          Fv("st-luz2", "Mi feria favorita", "eres tú. 🎡")
        ], "Cupón: una noche de feria, yo invito los antojitos 🍬"),
        ep("Feliz Navidad", T.justway3, "Mi mejor regalo eres tú.", [
          V("vid-esferas", "La época más bonita", "del año…"),
          V("cv-navidad", "…es más bonita", "contigo."),
          Fv("st-nav8", "Entre luces", "y abrazos."),
          Fv("st-nav2", "Mi mejor regalo", "eres tú."),
          V("cv-estrellas", "Que se repita", "cada diciembre."),
          Fv("st-nav10", "Feliz Navidad,", "mi amor. ❤️")
        ], "Cupón: un regalo sorpresa, cuando menos lo esperes 🎁")
      ]
    },
    {
      num: 13, tipo: "serie", titulo: "Lo Que Siento por Ti", anio: 2026, clasificacion: "TP",
      imagen: fo("st-abrazo5"), ...T.lover2, top10: false,
      sinopsis: "Lo que admiro de ti, lo que te agradezco y lo mucho que te amo. En tres episodios.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [TS, ES].join(" · ")]),
      episodios: [
        ep("Te Admiro", T.lover2, "La mujer que eres.", [
          Fv("st-sol3", "Te admiro,", "Isabel."),
          Fv("st-cafe2", "Por cómo trabajas cada día", "sin rendirte."),
          Fv("st-rosa4", "Detrás de esa caja,", "la mujer más trabajadora."),
          Fv("st-sol5", "Por la mamá tan bonita", "que eres con tu niña."),
          Fv("st-nav15", "Por tu forma de ser,", "única."),
          V("vid-palmera", "Eres mi orgullo. ✨", "")
        ], "Cupón: un día de spa en casa, te consiento yo 💆‍♀️"),
        ep("Gracias", T.lover3, "Por todo lo que me das.", [
          Fv("st-abrazo5", "Gracias por llegar", "a mi vida."),
          Fv("st-mano3", "Gracias por apoyarme", "mientras estudio la universidad."),
          Fv("st-cena3", "Gracias por los momentos", "sencillos y bonitos."),
          Fv("st-mano6", "Gracias por esperarme cuando salgo", "del despacho."),
          Fv("st-sol6", "Gracias por tu amor,", "que no se mide."),
          Fv("st-sol7", "Gracias, mi amor. ❤️", "")
        ], "Cupón: una tarde entera para lo que tú quieras 💝"),
        ep("Te Amo", T.photo3, "Lo más importante.", [
          Fv("st-estrella2", "Te amo", "más que a las estrellas."),
          Fv("st-abrazo7", "Te amo", "en cada detalle."),
          V("vid-playa", "Te amo", "en los días buenos y en los difíciles."),
          Fv("st-abrazo6", "Te amo", "como nunca imaginé."),
          Fv("st-mano8", "Te amo,", "y te lo diré siempre."),
          Fv("st-estrella4", "Te amo,", "Isabel. ❤️")
        ], "Cupón: un \"te amo\" escrito en un lugar sorpresa 💌")
      ]
    },
    {
      num: 14, tipo: "serie", titulo: "Nuestro Futuro", anio: 2026, clasificacion: "TP",
      imagen: fo("st-viejos3"), ...T.youandi2, top10: false,
      sinopsis: "Lo que soñamos, lo que nos prometemos y todo lo que nos falta por vivir. El último capítulo antes del final.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [OD, LA].join(" · ")]),
      episodios: [
        ep("Nuestras Metas", T.youandi2, "Todo lo que queremos lograr.", [
          Fv("st-auto5", "Terminar la universidad…", "y que estés ahí para verlo."),
          Fv("st-auto3", "Crecer en el despacho", "y en la vida, contigo."),
          Fv("st-calle2", "Darles a ti y a tu niña", "todo lo que merecen."),
          Fv("st-auto4", "Y tantos lugares", "por conocer juntos."),
          Fv("st-llave2", "Quiero construir", "una vida contigo."),
          V("vid-bosque", "Paso a paso,", "de tu mano. 🌲")
        ], "Cupón: planear juntos nuestra próxima aventura ✈️"),
        ep("Juntos Siempre", T.youandi3, "Lo que te prometo.", [
          Fv("st-fam5", "Te prometo", "estar en las buenas…"),
          Fv("st-auto6", "…y en las malas.", "Siempre contigo y con tu niña."),
          Fv("st-nav11", "Te prometo", "muchas Navidades más."),
          Fv("st-nav6", "Te prometo", "seguir eligiéndote."),
          Fv("st-estrella3", "Y quererte", "cada día más."),
          Fv("st-nav7", "Juntos,", "siempre. ✨")
        ], "Cupón: una promesa que tú elijas, cumplida 🤞"),
        ep("Para Siempre", T.you3, "Quiero vivir la vida entera junto a ti.", [
          Fv("st-viejos3", "Quiero llegar a viejitos", "contigo…"),
          Fv("st-viejos1", "…tomados de la mano.", ""),
          Fv("st-viejos2", "Toda la vida", "junto a ti."),
          Fv("st-estrella1", "Lo mejor", "está por venir."),
          Fv("st-estrella5", "Te amo,", "Isabel."),
          Fv("st-mano9", "❤️ Ahora te toca a ti:", "ve a El Final.")
        ], "Ya puedes ver: EL FINAL 🔴")
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-isabel"), texto: "Para el papel principal solo había una candidata: tú, Isabel." },
    { titulo: "Reparto", img: fo("perfil-pareja"), texto: "Isabel y Adrián: el reparto de esta historia." },
    { titulo: "Locaciones", img: fo("st-calle1"), texto: "Puebla: sus calles iluminadas, la catedral de noche, las ferias, el coche y la casa en Navidad." },
    { titulo: "Banda sonora", img: fo("st-luz1"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("st-nav10"), texto: "Las mil selfies que tomamos hasta que salió la buena 🤭." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: "Después de 12 películas y 3 series, la protagonista toma la palabra. En este final, tú escribes el guion.",
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Qué pensaste el día que te di raite en mi Versa azul?",
      "¿Qué canción de este regalo te recuerda más a mí?",
      "¿Qué sueño te gustaría que cumpliéramos juntos?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Isabel, mi amor:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

El día que te di raite pensaste: ${r[1]}. Yo solo pensé que no quería que ese viaje se terminara.

La canción que te recuerda a mí: ${r[2]}.
Y el sueño que quieres cumplir: ${r[3]}. Lo vamos a cumplir juntos.

${P.mensajeFinal}

Con amor,
Adrián`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Adrián"],
    ["Protagonizada por", "Isabel"],
    ["Dirección", "Adrián"],
    ["Guion", "Nuestra historia real"],
    ["Banda sonora", "Elvis Presley · Bruno Mars · Rita Ora · One Direction · LANY · Taylor Swift · Ed Sheeran · Christina Perri"],
    ["Locaciones", "Puebla y cada lugar donde fuimos felices"],
    ["Vestuario", "Gorros de Santa y chamarras para el frío 🎅"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Las luces de diciembre"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Isabel, por darme tu amor sin medir. Y a tu niña, por su alegría."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Isabel. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Todo empezó con un raite… y este viaje apenas comienza.",
    anuncio: "Próxima temporada",
    subtitulo: "Más Navidades, más caminos, más amor. ✨",
    sorpresa: "Te amo, Isabel ❤️"
  };

  // Paquete de $199: los 7 juegos van como retos dentro de las películas
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
