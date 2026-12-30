/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Edson
   Paquete $199: 12 películas, 3 series y 7 juegos como retos (Trivia, Código secreto,
   Adivinanza, Memorama, Completa la frase, Trivia "todas", Ordena). Sin juegos arcade.
   Envía: n/a (ella) → "Quien te ama". Recibe: Edson A. Sin historia ni aniversario escritos.
   Frases pedidas por la clienta: "Dueños del tiempo…" y "Veritas, honoris y amares".
   Su canción especial "Alejandro" (película 0 y serie Veritas) + 11 canciones del cliente,
   cada una cortada desde el clímax. 67 fotos del cliente (cada una una vez), 3 videos del cliente
   (clips mudos) + relleno de Unsplash (st-*) y videos Ken Burns (kb-*).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Edson",
    apodos: ["Mi amor"],
    fechaInicio: "",
    aniosManual: 0,
    ciudad: "",
    primeraCita: "",
    cancion: "Mi Alejandro",
    artista: "Canción especial",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu paz", "Tu verdad", "Tu sonrisa", "Tu música"],
    suenos: ["Seguir siendo dueños del tiempo", "Más viajes, conciertos y atardeceres", "Llegar a viejitos juntos"],
    mensajeFinal: "Edson, mi amor: gracias por estos días y por los que están por venir. Somos dueños del tiempo, y lo nuestro siempre será veritas, honoris y amares: verdad, honor y amor. Te elijo cada día. Te amo. ❤️"
  };
  P.anioInicio = 2019;
  P.anios = 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=2";
  const F = {
    hero: "assets/fotos/hero.webp?v=2",
    perfilB: "assets/fotos/perfil-edson.webp?v=2",
    perfilPareja: "assets/fotos/perfil-pareja.webp?v=2",
    t0: fo("p12"), t1: fo("p04"), t2: fo("p06"), t3: fo("p17"),
    t4: fo("p44"), t5: fo("p30"), t6: fo("p37"), t7: fo("p48"),
    final: fo("p61"),
    puzzle: fo("p39"),
    puzzle2: "",
    postCreditos: "assets/video/v/tiempo3.webp?v=2"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3?v=2";
  const tr = (n, c) => ({ musica: A(n), cancion: c });
  const AL = "Mi Alejandro · Canción especial", AD = "Adoro · Bronco ft. Julieta Venegas",
        AV = "Amar y Vivir · La Santa Cecilia", CO = "Estar Contigo",
        CC = "El Color de Tus Ojos · Carolina Ross", ET = "Entre Tú y Yo · José Luis Perales",
        PS = "Por Siempre · Harold y Elena", VA = "Vámonos · La Santa Cecilia",
        AM = "Ámame · Los Ángeles Negros", DM = "Dime Mi Amor · Pedro Fernández",
        QC = "Quédate Conmigo · Chema y Su Grupo Talento de Pueblo", CM = "Cuando Manda el Corazón · Vicente Fernández";
  const T = {
    alejandro: tr("alejandro", AL), alejandro2: tr("alejandro-2", AL),
    adoro: tr("adoro", AD), adoro2: tr("adoro-2", AD),
    amaryvivir: tr("amaryvivir", AV),
    contigo: tr("contigo", CO), contigo2: tr("contigo-2", CO),
    colorojos: tr("colorojos", CC), colorojos2: tr("colorojos-2", CC),
    entretuyyo: tr("entretuyyo", ET), entretuyyo2: tr("entretuyyo-2", ET),
    porsiempre: tr("porsiempre", PS), porsiempre2: tr("porsiempre-2", PS),
    vamonos: tr("vamonos", VA), vamonos2: tr("vamonos-2", VA),
    amame: tr("amame", AM), amame2: tr("amame-2", AM),
    dimemiamor: tr("dimemiamor", DM), dimemiamor2: tr("dimemiamor-2", DM),
    quedate: tr("quedate", QC),
    cuandomanda: tr("cuandomanda", CM)
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.alejandro.musica, T.entretuyyo.musica, T.porsiempre.musica, T.adoro.musica],
    canciones: [AL, ET, PS, AD, AV, VA, CC, DM, AM, QC, CM, CO],
    musica: "",
    videoFinal: "assets/video/v/final.mp4?v=2",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "edson",
    pistaPassword: "Tu nombre, en minúsculas",
    estreno: ""
  };

  const notificacion = { whatsapp: "525551844305", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor",
    heroTag: "UNA PRODUCCIÓN ORIGINAL",
    heroTop: "Dueños del Tiempo",
    sinopsis: `Veritas, honoris y amares: verdad, honor y amor. ` +
              `12 películas y 3 series de nuestra historia, solo para ti, Edson.`,
    estrenoTexto: `12 películas y 3 series originales`,
    generos: ["Romance", "Música", "Basada en hechos reales"],
    filaRecomendada: "Para Edson, mi amor",
    perfilParejaNombre: "Quien te ama",
    splashPara: "Edson"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o video vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=2", poster: "assets/video/v/" + n + ".webp?v=2", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=2", texto: t });
  const cred = (...extra) => [["Protagonizada por", "Edson"], ...extra, ["Dirección", "Quien te ama"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 5,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, imagen, descripcion, duracion: dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const fotoDe = (escenas) => { const fs = escenas.filter((x) => x.img && x.img.includes("assets/fotos/o/")), f = fs.find((x) => x.img.includes("/o/p")) || fs[0]; return f ? f.img.replace("assets/fotos/o/", "assets/fotos/") : ""; };
  const ep = (titulo, track, descripcion, escenas, recompensa) => ({ titulo, imagen: fotoDe(escenas), descripcion, duracion: dur(escenas), escenas, ...track, recompensa });
  const vp = (n) => "assets/video/v/" + n + ".webp?v=2";

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "Mi Alejandro", T.alejandro, fo("p12"),
      "Un brillo en la mirada, un instante en que el tiempo se detuvo, y una canción que lo cuenta todo. Basada en una historia real.",
      "La canción de nuestra historia.", [
        V("titulo", "Para Edson,", "con todo mi amor."),
        Fv("p12", "\"Porque somos el uno para el otro…", "Te amo.\" 14·02·2019"),
        V("alejandro", "Y así me enamoré,", "de tu paz y tu verdad."),
        Fv("p03", "Recuerdo aquel instante,", "un brillo en la mirada."),
        Fv("p08", "Fuimos más que amigos,", "cómplices sin temor."),
        V("anillo", "Un anillo en mi mano,", "promesa de tu amor."),
        Fv("p10", "En tus ojos hermosos", "encontré mi hogar."),
        Fv("p11", "El eco de tus latidos,", "mi más dulce canción."),
        V("elijo", "Mi amor, yo te elijo", "cada día en libertad."),
        V("teamo", "Te amo, mi Alejandro,", "te amo hasta el final. ❤️")
      ], {
        interaccion: {
          tipo: "quiz", titulo: "Trivia: nuestra nota",
          pregunta: "¿Qué decía nuestra nota del 14 de febrero de 2019?",
          opciones: ["\"Feliz cumpleaños\"", "\"Porque somos el uno para el otro… Te amo\"", "\"Nos vemos mañana\""], correcta: 1,
          ok: "¡Exacto! Somos el uno para el otro. ❤️"
        },
        recompensa: "Cupón: una carta escrita a mano, como aquella ✉️"
      }),

    peli(1, "Dueños del Tiempo", T.entretuyyo, fo("p04"),
      "Hay horas que pasan volando y momentos que se quedan para siempre. Contigo aprendí que el tiempo es nuestro.",
      "Dueños del tiempo…", [
        V("duenos", "Dueños del tiempo…", "tú y yo."),
        Fv("p04", "Cada lugar contigo", "se vuelve eterno."),
        Fv("st-reloj1", "Que el reloj corra,", "nosotros no tenemos prisa."),
        Fv("p05", "Tu sonrisa", "detiene las horas."),
        V("detuvo", "El tiempo se detuvo", "cuando llegaste tú."),
        Fv("p07", "Entre piedras antiguas,", "nuestra historia nueva."),
        Fv("p13", "Esa mirada", "vale toda una vida."),
        V("kb-reloj", "Minuto a minuto,", "te elijo."),
        Fv("p01", "Flores, sonrisas", "y tiempo para nosotros."),
        V("nuestro", "Nuestro tiempo", "no se mide en horas.")
      ], {
        interaccion: {
          tipo: "codigo", modo: "fecha", titulo: "Código secreto: nuestra nota",
          pregunta: "¿Qué fecha tiene la nota que dice \"Porque somos el uno para el otro\"? Escribe día, mes y año.",
          placeholder: "DDMMAA", respuestas: ["140219", "14022019"],
          pista: "Fue un día de San Valentín… de 2019. 💌",
          ok: "¡14 de febrero de 2019! Desde entonces, dueños del tiempo. ⏳"
        },
        recompensa: "Cupón: un día entero sin relojes, solo tú y yo ⏳"
      }),

    peli(2, "Por Siempre", T.porsiempre, fo("p06"),
      "El hombre que admiro, el que trabaja, el que canta y el que me hace sentir segura. Por siempre, tú.",
      "Por siempre, tú.", [
        V("eternidad", "Una dulce", "eternidad."),
        Fv("p02", "Te admiro", "en todo lo que haces."),
        Fv("p06", "Tu esfuerzo", "me inspira cada día."),
        V("orgullo", "Qué orgullo", "ser tu compañera."),
        Fv("p09", "Y cuando tomas la guitarra…", "el mundo se detiene."),
        V("guitarra", "Tu música,", "mi más dulce canción."),
        Fv("p57", "Tu voz", "me hace volar."),
        Fv("p65", "Elegante,", "noble y sincero."),
        Fv("st-guitarra3", "Cada acorde", "suena a nosotros."),
        V("siempre", "Hoy, mañana", "y por siempre.")
      ], {
        interaccion: {
          tipo: "adivinanza", titulo: "Adivinanza",
          texto: "Tiene cuerdas y no es columpio, tiene cuello y no es persona, y cuando tú la tocas, mi corazón entona. ¿Qué es?",
          placeholder: "Tu respuesta", respuestas: ["guitarra", "la guitarra", "una guitarra", "tu guitarra"],
          pista: "Sales con ella en una de las fotos de esta película. 🎸",
          ok: "¡La guitarra! Tócame una canción pronto. 🎸"
        },
        recompensa: "Cupón: una serenata tuya, solo para mí 🎸"
      }),

    peli(3, "Te Adoro", T.adoro, fo("p17"),
      "Abrigo amarillo, luces de diciembre y tu abrazo: el invierno más cálido de mi vida.",
      "Te adoro, en cada estación.", [
        V("adoro", "Te adoro", "con todo lo que soy."),
        Fv("p14", "Las calles llenas de luces", "y yo llena de ti."),
        Fv("p15", "Bajo el árbol más grande,", "el regalo eras tú."),
        Fv("p16", "Ni el frío", "nos podía separar."),
        V("navidad", "Cada Navidad", "a tu lado."),
        Fv("p17", "Bajo el Ángel,", "abrazados."),
        Fv("p18", "Tu abrazo,", "mi lugar favorito."),
        Fv("p19", "Esa noche", "brillaba más que las luces."),
        Fv("p20", "Contigo hasta el frío", "se siente bonito."),
        Fv("p21", "Te adoro,", "hoy y siempre. ❤️")
      ], { recompensa: "Cupón: un chocolate caliente y un abrazo largo ☕" }),

    peli(4, "Amar y Vivir", T.amaryvivir, fo("p44"),
      "Conciertos, gritos, canciones a todo pulmón y tu mano en la mía. Amar y vivir, contigo.",
      "Amar y vivir, contigo.", [
        V("amaryvivir", "Amar y vivir", "contigo."),
        V("vid-cecilia", "Aquella noche", "de música en vivo."),
        Fv("p44", "Cada concierto", "es nuestro."),
        Fv("p45", "Entre miles de personas,", "solo te veo a ti."),
        V("conciertos", "Cada canción", "la canto contigo."),
        V("vid-cecilia2", "Y cada canción", "nos la dedicamos."),
        Fv("p51", "Las luces del escenario", "y tu sonrisa."),
        Fv("p53", "Esa noche", "fue de los dos."),
        Fv("st-concierto1", "Que nunca se apague", "nuestra música.")
      ], {
        max: 105,
        interaccion: {
          tipo: "memory", titulo: "Memorama de nosotros",
          pares: [fo("p03"), fo("p17"), fo("p30"), fo("p44"), fo("p56"), fo("p08")]
        },
        recompensa: "Cupón: boletos para nuestro próximo concierto 🎤"
      }),

    peli(5, "Vámonos", T.vamonos, fo("p30"),
      "Maletas, sol, mar y tú. Vámonos a donde sea, mientras sea contigo.",
      "Vámonos a donde sea, contigo.", [
        V("vamonos", "Vámonos", "a donde sea, contigo."),
        Fv("p28", "Despertar con esta vista", "y contigo al lado."),
        Fv("p29", "Noches de mar", "y de risas."),
        Fv("p30", "Tú, yo", "y el mar de testigo."),
        Fv("p31", "Contigo, cada viaje", "es una aventura."),
        V("mar", "El mar", "y tú."),
        Fv("p32", "Mi copiloto", "favorito."),
        Fv("p33", "El viento, la arena", "y mis ganas de quedarme."),
        Fv("p34", "Comer, reír", "y volver a reír."),
        Fv("p35", "Y cada atardecer", "más bonito que el anterior.")
      ], { recompensa: "Cupón: nuestra próxima escapada a la playa 🏖️" }),

    peli(6, "El Color de Tus Ojos", T.colorojos, fo("p37"),
      "El azul del mar no se compara con lo que veo cuando me miras.",
      "El color de tus ojos.", [
        V("ojos", "El color", "de tus ojos."),
        Fv("p36", "Bajo el sol,", "la más feliz."),
        Fv("p37", "Tus pies en la arena", "y mi corazón contigo."),
        Fv("p38", "Las noches de luces", "a tu lado."),
        Fv("p39", "Desde lo alto,", "todo se ve mejor contigo."),
        Fv("p40", "Caminando hacia el mar", "y hacia lo nuestro."),
        Fv("p41", "Mejilla con mejilla,", "así me gusta."),
        Fv("p42", "Abrazados", "frente al mar."),
        Fv("p43", "Siempre a tu espalda,", "cuidándote."),
        V("kb-mar", "Y en tus ojos", "todo el mar.")
      ], { recompensa: "Cupón: un atardecer frente al mar, juntos 🌅" }),

    peli(7, "Dime Mi Amor", T.dimemiamor, fo("p48"),
      "Sombreros, estadios, canciones rancheras y gritos de gol: dime, mi amor, que esto es para siempre.",
      "Dime, mi amor, que es para siempre.", [
        V("dime", "Dime, mi amor,", "que es para siempre."),
        V("vid-concierto", "Canciones que se cantan", "con el corazón."),
        Fv("p46", "Sombrero puesto", "y a cantar contigo."),
        Fv("p47", "Contigo, hasta lo ranchero", "suena a amor."),
        Fv("p48", "Mi pareja favorita", "de concierto."),
        Fv("p49", "En el estadio", "y en la vida, mismo equipo."),
        Fv("p50", "Bajo las luces del estadio,", "tú y yo."),
        V("vid-concierto2", "Cantando a todo pulmón,", "de tu mano."),
        Fv("p52", "Ni el cubrebocas", "escondía esta felicidad."),
        V("kb-estrellas", "Dime que sí,", "mi amor.")
      ], {
        interaccion: {
          tipo: "completar", titulo: "Completa la frase",
          frase: "Somos dueños del ___.",
          opciones: ["tiempo", "control remoto", "estadio"], correcta: 0,
          ok: "¡Dueños del tiempo! Tú y yo. ⏳"
        },
        recompensa: "Cupón: un partido o un concierto, tú eliges 🏟️"
      }),

    peli(8, "Ámame", T.amame, fo("p26"),
      "Noches elegantes, rosas en la cama y un \"te amo\" escrito con pétalos. Ámame como yo te amo a ti.",
      "Ámame como yo te amo a ti.", [
        V("amame", "Ámame", "como yo te amo a ti."),
        Fv("p22", "Te amo,", "escrito con pétalos."),
        Fv("p23", "Noches de fiesta,", "noches nuestras."),
        Fv("p24", "Me arreglo", "pensando en ti."),
        Fv("p25", "Tú y yo,", "elegantes y enamorados."),
        Fv("p26", "Cerquita,", "como debe ser."),
        Fv("p27", "Mi caballero,", "siempre impecable."),
        Fv("p61", "De negro", "y de la mano."),
        Fv("p62", "Toda tuya,", "en azul."),
        Fv("p63", "Y bailar contigo", "es mi lugar favorito.")
      ], {
        interaccion: {
          tipo: "quiz", titulo: "Trivia: Veritas, honoris y amares",
          pregunta: "¿Qué significa para nosotros \"Veritas, honoris y amares\"?",
          opciones: ["Verdad", "Honor", "Amor"], correcta: "todas",
          ok: "¡Todas! Verdad, honor y amor: así es lo nuestro. ❤️"
        },
        recompensa: "Cupón: una cena elegante, solo tú y yo 🥂"
      }),

    peli(9, "Quédate Conmigo", T.quedate, fo("p56"),
      "Lo cotidiano también es nuestro: el coche, el estadio, la cena, las luces. Quédate conmigo, siempre.",
      "Quédate conmigo, para siempre.", [
        V("quedate", "Quédate conmigo", "para siempre."),
        Fv("p54", "Te pienso", "a cada rato."),
        Fv("p55", "Gorra puesta", "y listos para todo."),
        Fv("p56", "Bajo las luces,", "de tu brazo."),
        Fv("p58", "Lista", "para verte."),
        Fv("p59", "Mi conductor", "favorito."),
        Fv("p60", "Una comida contigo", "sabe a fiesta."),
        Fv("p64", "Juntos,", "en cada aventura."),
        Fv("p66", "Celebrar contigo", "es lo mejor."),
        V("hogar", "En tus ojos", "encontré mi hogar.")
      ], { recompensa: "Cupón: una tarde de lo que tú quieras 🏡" }),

    peli(10, "Cuando Manda el Corazón", T.cuandomanda, fo("st-rosa3"),
      "Cuando manda el corazón no hay distancia, ni prisa, ni duda. Solo tú.",
      "Cuando manda el corazón.", [
        V("corazon", "Cuando manda", "el corazón."),
        V("vid-juntos", "Tú y yo,", "siempre juntitos."),
        Fv("st-rosa3", "Mi corazón", "es tuyo."),
        V("unoparaotro", "Porque somos", "el uno para el otro."),
        V("vid-juntos2", "Hasta con cubrebocas", "se nota el amor."),
        Fv("st-carta1", "Cada palabra", "escrita para ti."),
        V("kb-rosa", "Una rosa", "por cada día contigo."),
        Fv("st-rosa1", "Y otra", "por los que vienen."),
        V("libre", "Hoy decido", "amarte libre."),
        Fv("st-carta2", "Te amo,", "con todo el corazón. ❤️")
      ], {
        interaccion: {
          tipo: "ordenar", titulo: "Ordena la historia",
          eventos: [
            "Un brillo en la mirada y el tiempo se detuvo,",
            "nos escribimos: \"somos el uno para el otro\",",
            "vivimos viajes, conciertos y atardeceres,",
            "y hoy somos dueños del tiempo. ⏳"
          ],
          ok: "¡Historia completa! Y lo mejor está por venir."
        },
        recompensa: "Cupón: un ramo de rosas para ti, porque tú también mereces flores 🌹"
      }),

    peli(11, "Gracias por Todo, Mi Amor", T.contigo, fo("p67"),
      "Gracias por estos días y por los que están por venir. Estar contigo es todo lo que quiero.",
      "Gracias por todo, mi amor.", [
        V("gracias", "Gracias", "por estos días."),
        Fv("p67", "Y por los que están por venir…", "gracias por todo, mi amor."),
        V("kb-sol", "Tú iluminas", "cada uno de mis días."),
        Fv("st-sol1", "Mi amor,", "mi luz."),
        V("luz", "Eres la luz", "de mis días."),
        Fv("st-sol3", "Gracias por cuidarme", "y por quedarte."),
        V("contigo", "Estar contigo", "es todo lo que quiero."),
        Fv("st-mar1", "Gracias por cada abrazo", "y cada promesa cumplida."),
        V("kb-amanecer", "Contigo, cada amanecer", "es un regalo."),
        V("puerto", "En ti mi alma", "encontró su lugar. ❤️")
      ], { recompensa: "Cupón: un desayuno al amanecer, yo invito ☀️" }),

    /* =================== SERIES =================== */
    {
      num: 12, tipo: "serie", titulo: "Veritas, Honoris y Amares", anio: 2026, clasificacion: "TP",
      imagen: fo("st-rosa2"), ...T.alejandro2, top10: false,
      sinopsis: "Verdad, honor y amor: los tres pilares de lo nuestro, en tres episodios.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [AL, PS, AM].join(" · ")]),
      episodios: [
        ep("Veritas", T.alejandro2, "La verdad: tu paz y tu verdad.", [
          V("veritas", "Veritas:", "la verdad."),
          Fv("st-carta4", "Contigo no hay máscaras,", "solo verdad."),
          V("verdad", "Me enamoré", "de tu paz y tu verdad."),
          Fv("st-estrellas3", "Charlas que nos abrieron", "el corazón."),
          Fv("st-reloj6", "Siempre honesto,", "siempre tú."),
          V("madrugada", "En charlas de madrugada", "tu voz me hizo volar.")
        ], "Cupón: una noche de pláticas hasta la madrugada 🌙"),
        ep("Honoris", T.porsiempre2, "El honor: un hombre de palabra.", [
          V("honoris", "Honoris:", "el honor."),
          Fv("st-ciudad2", "Admiro cómo enfrentas", "cada día."),
          V("honor", "Un hombre", "de palabra."),
          Fv("st-reloj5", "Siempre a tiempo", "para los que amas."),
          Fv("st-ciudad3", "Cumples lo que prometes,", "y eso vale oro."),
          V("promesas", "Tus promesas, en lo grande", "y en lo pequeño, cada día.")
        ], "Cupón: un reconocimiento oficial al mejor hombre 🏅"),
        ep("Amares", T.amame2, "El amor: lo que nos une.", [
          V("amares", "Amares:", "el amor."),
          Fv("st-rosa2", "Un jardín entero", "no alcanza para decirte cuánto te amo."),
          Fv("st-cena1", "Cenas, risas", "y miradas."),
          V("vha", "Veritas, honoris", "y amares."),
          Fv("st-rosa4", "Verdad, honor y amor:", "eso somos."),
          Fv("st-cena4", "Y así,", "para siempre. ❤️")
        ], "Cupón: una cena con velas, preparada con amor 🕯️")
      ]
    },
    {
      num: 13, tipo: "serie", titulo: "Mi Amor", anio: 2026, clasificacion: "TP",
      imagen: fo("st-rosa4"), ...T.contigo2, top10: false,
      sinopsis: "Lo que me das cada día: luz, calma, risas y canciones.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [CO, ET, AD].join(" · ")]),
      episodios: [
        ep("Tu Luz", T.contigo2, "Cómo iluminas mis días.", [
          V("sol", "Gracias por todo,", "mi amor."),
          Fv("st-sol2", "Cuando sales tú,", "se despeja todo."),
          Fv("st-sol4", "Tu calma", "me da paz."),
          V("segura", "Contigo", "me siento segura."),
          Fv("st-sol6", "Mi lugar seguro", "eres tú."),
          V("kb-vela", "Una luz", "que nunca se apaga.")
        ], "Cupón: un día de consentirte 🌞"),
        ep("Cada Amanecer", T.entretuyyo2, "Lo que viene con cada nuevo día.", [
          V("amanecer", "Cada amanecer", "es un nuevo destino."),
          Fv("st-sol5", "Despertar", "pensando en ti."),
          Fv("st-mar3", "Cada día,", "una nueva aventura."),
          V("risas", "Cómplices,", "compartiendo risas."),
          Fv("st-mar4", "Borrando todo dolor", "con tu sonrisa."),
          Fv("st-mar6", "Y mirando juntos", "el horizonte.")
        ], "Cupón: ver el amanecer juntos 🌅"),
        ep("Nuestras Canciones", T.adoro2, "La banda sonora de lo nuestro.", [
          Fv("st-guitarra1", "Nuestra historia", "tiene banda sonora."),
          Fv("st-concierto2", "Cada canción", "nos encuentra."),
          Fv("st-concierto3", "Cantarte al oído", "es mi parte favorita."),
          Fv("st-guitarra2", "Y que suenen", "las que vienen."),
          Fv("st-concierto4", "Muchos conciertos más,", "de tu mano."),
          Fv("st-concierto5", "Porque contigo,", "todo suena a amor. 🎶")
        ], "Cupón: una playlist hecha solo para ti 🎶")
      ]
    },
    {
      num: 14, tipo: "serie", titulo: "Dueños del Tiempo: Lo Que Viene", anio: 2026, clasificacion: "TP",
      imagen: fo("st-reloj3"), ...T.dimemiamor2, top10: false,
      sinopsis: "Lo que soñamos, lo que nos prometimos y todo el tiempo que nos queda. El último capítulo antes del final.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [DM, CC, VA].join(" · ")]),
      episodios: [
        ep("Nuestro Tiempo", T.dimemiamor2, "Somos dueños del tiempo.", [
          V("tiempo3", "Que el tiempo", "sea siempre nuestro."),
          Fv("st-reloj2", "Sin prisa,", "contigo."),
          Fv("st-reloj3", "Cada grano de arena,", "un recuerdo nuestro."),
          Fv("st-reloj4", "Y cada hora,", "una flor más."),
          V("kb-reloj2", "Dueños del tiempo…", "tú y yo."),
          Fv("st-reloj7", "Ningún reloj", "manda en lo nuestro.")
        ], "Cupón: una tarde sin teléfonos, solo nosotros ⏳"),
        ep("Lo Que Soñamos", T.colorojos2, "Todo lo que viene.", [
          V("metas", "Lo mejor", "está por venir."),
          Fv("st-mar2", "Más playas", "por conocer."),
          Fv("st-mar5", "Más atardeceres", "juntos."),
          Fv("st-navidad1", "Más diciembres", "llenos de luces."),
          Fv("st-navidad3", "Más Navidades", "a tu lado."),
          V("viejitos", "Y quiero llegar", "a viejitos contigo.")
        ], "Cupón: planear juntos nuestro próximo viaje ✈️"),
        ep("Hoy y Siempre", T.vamonos2, "El final de esta serie y lo que siempre será.", [
          V("siempre", "Hoy, mañana", "y siempre."),
          Fv("st-navidad2", "Gracias por elegirme", "cada día."),
          Fv("st-navidad4", "Gracias por ser", "mi amor."),
          Fv("st-reloj8", "Seguiremos siendo", "dueños del tiempo."),
          V("teamo", "Te amo,", "Edson. ❤️"),
          V("final", "Te amo, Edson…", "Ahora te toca a ti: ve a El Final. ❤️")
        ], "Ya puedes ver: EL FINAL 🔴")
      ]
    }
  ];
  function assetsVid(n) { return "assets/video/v/" + n + ".webp?v=2"; }

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-edson"), texto: "El papel protagónico siempre fue tuyo, Edson." },
    { titulo: "Reparto", img: fo("perfil-pareja"), texto: "Edson y quien te ama: el uno para el otro." },
    { titulo: "Locaciones", img: fo("st-mar1"), texto: "El mar, las calles iluminadas, los estadios, los conciertos y cada lugar donde fuimos felices." },
    { titulo: "Banda sonora", img: fo("st-guitarra1"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("st-cena2"), texto: "Hay escenas que solo existen para nosotros. Y así se quedan." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: "Después de 12 películas y 3 series, el protagonista toma la palabra. En este final, tú escribes el guion.",
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál es tu recuerdo favorito de nosotros?",
      "¿Qué canción de este regalo te recuerda más a mí?",
      "¿Qué significa para ti \"Guárdame en tu corazón y entiérrame en él\"?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Edson, mi amor:

Llegaste al final del catálogo, pero no de lo que siento.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu recuerdo favorito: ${r[1]}. Yo también lo guardo en el corazón.

La canción que te recuerda a mí: ${r[2]}.
Y para ti, "Guárdame en tu corazón y entiérrame en él" significa: ${r[3]}. Para mí significa que mi lugar siempre será contigo.

${P.mensajeFinal}

Veritas, honoris y amares.
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Edson"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Escrito con todo el corazón"],
    ["Banda sonora", "Bronco · Julieta Venegas · La Santa Cecilia · Carolina Ross · José Luis Perales · Harold y Elena · Los Ángeles Negros · Pedro Fernández · Chema y Su Grupo Talento de Pueblo · Vicente Fernández"],
    ["Canciones", M.canciones.join(" · ")],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Lema de la producción", "Veritas, honoris y amares"],
    ["Dobles de riesgo", "Ninguno. Todo lo que vivimos es real."],
    ["Agradecimientos especiales", "A ti, mi amor, por estos días y por los que están por venir."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Edson. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Edson… somos dueños del tiempo, y esto apenas comienza.",
    anuncio: "Próximamente",
    subtitulo: "Muchos capítulos más, juntos.",
    sorpresa: "Veritas, honoris y amares. Te amo hoy, mañana y siempre. ❤️"
  };

  // Paquete de $199: los 7 juegos van como retos dentro de las películas; sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
