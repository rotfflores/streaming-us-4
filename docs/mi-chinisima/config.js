/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Mi Chinísima, en su cumpleaños
   Paquete $199 (ampliado desde $149 el 27/12/2026): 12 películas, 3 series y 7 juegos
   como retos (Trivia, Código secreto, Adivinanza, Memorama, Completa la frase, Trivia "todas", Ordena).
   Sin juegos arcade. Sus símbolos: gerberas, gardenias y cerezos (sin girasoles, a petición de la clienta).
   Sin historia escrita: nota del cliente "Será el cumpleaños de mi pareja" (pareja de dos mujeres).
   Canciones del cliente (cortadas desde el clímax): Me Cambiaste la Vida, Que Me Alcance la Vida,
   Perfume de Gardenias, Hasta Dónde Te Quiero, Te Quiero, Die With A Smile, El Próximo Viernes,
   Cerezo Rosa + 5 canciones en inglés del proyecto original.
   61 fotos del cliente (cada una una vez) + 2 videos del cliente + relleno de Unsplash (st-*, kb-*).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Mi Chinísima",
    apodos: ["Mi Chinísima"],
    fechaInicio: "",
    aniosManual: 0,
    ciudad: "",
    primeraCita: "",
    cancion: "Me Cambiaste la Vida",
    artista: "Río Roma",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus rizos", "Tus besos", "Cómo me cuidas"],
    suenos: ["Muchos cumpleaños más juntas", "Más viajes y aventuras", "Envejecer a tu lado"],
    mensajeFinal: "Feliz cumpleaños, mi Chinísima. Gracias por cada año, cada viaje, cada risa y cada beso. Me cambiaste la vida, y que me alcance para seguir amándote. Te amo. ❤️"
  };
  P.anioInicio = 2026;
  P.anios = 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=3";
  const F = {
    hero: "assets/fotos/hero.webp?v=3",
    perfilB: "assets/fotos/perfil-chinisima.webp?v=3",
    perfilPareja: "assets/fotos/perfil-pareja.webp?v=3",
    t0: fo("p01"), t1: fo("p06"), t2: fo("p39"), t3: fo("p42"),
    t4: fo("p09"), t5: fo("p16"), t6: fo("p28"), t7: fo("p20"),
    final: fo("p24"),
    puzzle: fo("p30"),
    puzzle2: "",
    postCreditos: "assets/video/v/celebrar.webp?v=3"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3";
  const tr = (n, c) => ({ musica: A(n), cancion: c });
  const CV = "Me Cambiaste la Vida · Río Roma", AV = "Que Me Alcance la Vida · Sin Bandera",
        PG = "Perfume de Gardenias · Sonora Santanera", HQ = "Hasta Dónde Te Quiero · La Rondalla de Saltillo",
        FL = "Can't Help Falling in Love · Elvis Presley", JW = "Just the Way You Are · Bruno Mars",
        PH = "Photograph · Ed Sheeran", LV = "Lover · Taylor Swift", TH = "A Thousand Years · Christina Perri",
        TQ = "Te Quiero · Hombres G", DS = "Die With A Smile · Lady Gaga & Bruno Mars",
        PV = "El Próximo Viernes", CR = "Cerezo Rosa · Carlos Cuevas";
  const T = {
    cambiaste: tr("cambiaste", CV), cambiaste2: tr("cambiaste-2", CV),
    alcance: tr("alcance", AV), alcance2: tr("alcance-2", AV),
    perfume: tr("perfume", PG), perfume2: tr("perfume-2", PG),
    hasta: tr("hasta", HQ), hasta2: tr("hasta-2", HQ),
    falling: tr("falling", FL),
    justway2: tr("justway-2", JW),
    photograph: tr("photograph", PH),
    lover: tr("lover", LV),
    thousand: tr("thousand", TH), thousand2: tr("thousand-2", TH),
    tequiero: tr("tequiero", TQ), tequiero2: tr("tequiero-2", TQ),
    smile: tr("smile", DS), smile2: tr("smile-2", DS),
    viernes: tr("viernes", PV), viernes2: tr("viernes-2", PV), smile3: tr("smile-3", DS),
    cerezo: tr("cerezo", CR), cerezo2: tr("cerezo-2", CR)
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.cambiaste.musica, T.alcance.musica, T.perfume.musica, T.hasta.musica],
    canciones: [CV, AV, PG, HQ, TQ, DS, PV, CR, FL, JW, PH, LV, TH],
    musica: "",
    videoFinal: "assets/video/v/final.mp4?v=3",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "chinita",
    pistaPassword: "Como te digo de cariño, en chiquito",
    estreno: ""
  };

  const notificacion = { whatsapp: "525536646557", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor",
    heroTag: "UNA PRODUCCIÓN ESPECIAL DE CUMPLEAÑOS",
    heroTop: "Para Mi Chinísima",
    sinopsis: `Hoy es tu cumpleaños y el mundo tiene que saber lo mucho que te amo. ` +
              `12 películas y 3 series de nuestra historia, solo para ti, mi Chinísima.`,
    estrenoTexto: `12 películas y 3 series originales para tu cumpleaños`,
    generos: ["Romance", "Cumpleaños", "Basada en hechos reales"],
    filaRecomendada: "Para Mi Chinísima, en su cumpleaños",
    perfilParejaNombre: "Quien te ama",
    splashPara: "Mi Chinísima"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o video vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=3", poster: "assets/video/v/" + n + ".webp?v=3", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=3", texto: t });
  const cred = (...extra) => [["Protagonizada por", "Mi Chinísima"], ...extra, ["Dirección", "Quien te ama"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 5,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, descripcion, duracion: dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const ep = (titulo, track, descripcion, escenas, recompensa) => ({ titulo, descripcion, duracion: dur(escenas), escenas, ...track, recompensa });

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "Feliz Cumpleaños, Mi Chinísima", T.cambiaste, fo("p01"),
      "Hoy es tu día, y quiero celebrarte como te mereces: con nuestra historia convertida en películas. Basada en una historia real.",
      "Tu cumpleaños, nuestra historia.", [
        V("titulo", "Feliz cumpleaños,", "mi Chinísima."),
        Fv("p01", "Hoy celebro", "que existes."),
        V("cumple", "Hoy es tu día", "y quiero que lo sepa el mundo."),
        Fv("p37", "Cada cumpleaños contigo", "es una fiesta."),
        V("vid-cumple", "Como el año pasado,", "entre trajineras y pastel."),
        Fv("st-pastel2", "Velitas, pastel", "y mil deseos."),
        Fv("p24", "Y mi deseo", "siempre eres tú."),
        Fv("p50", "Me cambiaste", "la vida."),
        V("deseo", "Pide un deseo…", "yo ya tengo el mío."),
        V("teamo", "Te amo,", "mi Chinísima. ❤️")
      ], {
        interaccion: {
          tipo: "quiz", titulo: "Trivia: ¿qué celebramos hoy?",
          pregunta: "¿Qué celebramos hoy, mi Chinísima?",
          opciones: ["Un martes cualquiera", "Tu cumpleaños", "Navidad"], correcta: 1,
          ok: "¡Exacto! Hoy celebramos tu vida. ¡Feliz cumpleaños! 🎂"
        },
        recompensa: "Un pastel solo para ti 🎂"
      }),

    peli(1, "Que Me Alcance la Vida", T.alcance, fo("p06"),
      "Han pasado los años, han cambiado los peinados y las fotos, pero hay algo que nunca cambia: lo que siento por ti.",
      "Los años a tu lado.", [
        V("alcance", "Que me alcance la vida", "para amarte."),
        Fv("p06", "Estuve a tu lado", "en cada logro."),
        Fv("p08", "Desde hace tanto,", "tú y yo."),
        Fv("p23", "Pasan los años", "y te sigo eligiendo."),
        Fv("p35", "Cada atardecer", "es más bonito contigo."),
        Fv("p04", "Cada tarde a tu lado", "vale oro."),
        V("anios", "Tantos años", "y te sigo eligiendo."),
        Fv("p45", "Contigo aprendí", "lo que es un hogar."),
        Fv("p46", "Abrazadas,", "como siempre."),
        Fv("p30", "Y lo que me quede de vida", "la quiero contigo.")
      ], {
        interaccion: {
          tipo: "codigo", modo: "texto", titulo: "Código secreto: tu apodo",
          pregunta: "Escribe la palabra secreta: cómo te digo de cariño. C _ _ _ _ _ _ _ _",
          placeholder: "Escribe la palabra", respuestas: ["chinisima", "chinísima", "mi chinisima", "mi chinísima"],
          pista: "Está en el título de la primera película 🌀",
          ok: "¡Chinísima! Mi Chinísima, la única. ❤️"
        },
        recompensa: "Una cena para celebrarte 🍽️"
      }),

    peli(2, "Perfume de Gardenias", T.perfume, fo("p39"),
      "Flores, perfume y tu sonrisa: todo lo bonito del mundo me recuerda a ti.",
      "Todo lo bonito me recuerda a ti.", [
        V("gardenias", "Tu perfume,", "mi lugar favorito."),
        Fv("st-gardenia1", "Como una gardenia,", "así de bonita eres."),
        Fv("p07", "Para ti,", "todas las flores."),
        Fv("p39", "Mereces", "todos los ramos del mundo."),
        Fv("p38", "Con esa sonrisa", "que ilumina todo."),
        Fv("p21", "Tu mejilla,", "mi lugar favorito."),
        Fv("p32", "De día o de noche,", "eres preciosa."),
        Fv("p47", "Tu mirada", "me sigue enamorando."),
        Fv("st-gardenia2", "Delicada y fuerte,", "como tú."),
        V("sonrisa", "Tu sonrisa", "ilumina mi vida.")
      ], { recompensa: "Un ramo de flores, solo porque sí 💐" }),

    peli(3, "Hasta Dónde Te Quiero", T.hasta, fo("p42"),
      "¿Hasta dónde te quiero? Hasta el cielo y más. Y cada beso tuyo me lo recuerda.",
      "Hasta el cielo y más.", [
        V("hasta", "¿Hasta dónde te quiero?", "Hasta el cielo y más."),
        Fv("p42", "Cada beso tuyo", "me sabe a gloria."),
        Fv("p44", "Contigo", "el tiempo se detiene."),
        Fv("p48", "Bajo el sol", "o bajo la lluvia."),
        Fv("p49", "Así,", "pegadita a ti."),
        Fv("p15", "Hasta en el avión", "te robo besos."),
        Fv("p10", "Tú y yo,", "con el mar de fondo."),
        Fv("st-rosa1", "Para la más hermosa,", "una rosa."),
        V("beso", "Tus besos", "lo arreglan todo.")
      ], { max: 104, recompensa: "Un día entero de besos y apapachos 🤗" }),

    peli(4, "Nuestras Aventuras", T.lover, fo("p09"),
      "Globos aerostáticos, aviones, lanchas y caminos en el bosque: contigo cada viaje es una aventura.",
      "Contigo, cada viaje es una aventura.", [
        V("viajes", "Contigo, cada viaje", "es una aventura."),
        Fv("p09", "Hasta las nubes", "subimos juntas."),
        Fv("p18", "Despegar contigo", "es mi plan favorito."),
        Fv("p19", "A donde sea,", "pero contigo."),
        Fv("p14", "Columpios, risas", "y sol."),
        Fv("p26", "Cada camino", "lo quiero recorrer contigo."),
        Fv("p34", "Entre ríos y piedras,", "abrazadas."),
        V("vid-lancha", "Y tú, riéndote,", "mi paisaje favorito."),
        Fv("p13", "Brindo por ti", "y por lo que viene.")
      ], { max: 104, recompensa: "Planear juntas el próximo viaje ✈️" }),

    peli(5, "Cada Rincón Contigo", T.photograph, fo("p16"),
      "Pueblos, iglesias, cascadas y trajineras: cada rincón es mejor de tu mano.",
      "Cada rincón es mejor contigo.", [
        V("rincon", "Cada rincón", "es mejor contigo."),
        Fv("p16", "Sombreros de colores", "y un beso tuyo."),
        Fv("p25", "Paseando", "de tu mano."),
        Fv("p31", "Frente a la cascada,", "abrazadas."),
        Fv("p33", "El agua cae", "y yo me sigo enamorando."),
        Fv("p02", "Hasta bajo la lluvia", "contigo es bonito."),
        Fv("p43", "En trajinera,", "tú y yo."),
        Fv("p11", "Cada lugar", "lo hacemos nuestro."),
        Fv("p36", "Y nuestras caras chistosas", "también."),
      ], { max: 104, recompensa: "Un paseo juntas, tú eliges a dónde 🗺️" }),

    peli(6, "Nuestra Promesa", T.thousand, fo("p28"),
      "Dos manos, dos anillos y un corazón en la arena: nuestra promesa de seguir juntas.",
      "Una promesa en nuestras manos.", [
        V("promesa", "Una promesa", "en nuestras manos."),
        Fv("p03", "Tu mano", "en la mía."),
        Fv("p28", "Frente al mar,", "nuestra promesa."),
        Fv("p29", "Nunca voy a soltar", "tu mano."),
        Fv("p12", "Escrito en la arena", "y en mi corazón."),
        Fv("p27", "Pedimos", "el mismo deseo."),
        Fv("st-mar1", "Como el mar,", "lo nuestro no se acaba."),
        V("kb-mar", "Cada atardecer", "contigo."),
        V("juntas", "Tú y yo,", "siempre juntas.")
      ], { max: 104, recompensa: "Una tarde frente al mar 🌅" }),

    peli(7, "Gracias por Tanto", T.falling, fo("p20"),
      "Gracias por cada brindis, cada risa, cada abrazo y cada día. Gracias por ser tú.",
      "Todo lo que te agradezco.", [
        V("gracias", "Gracias", "por tanto amor."),
        Fv("p17", "Gracias por cada brindis", "a tu lado."),
        Fv("p20", "Por cada comida", "que se vuelve fiesta."),
        Fv("p22", "Por las risas", "de cada día."),
        Fv("p40", "Por compartirlo todo", "conmigo."),
        Fv("p05", "Por tus besos", "en el momento justo."),
        Fv("p51", "Por ser mi compañera", "de vida."),
        V("metas", "Lo mejor", "está por venir.")
      ], {
        interaccion: {
          tipo: "ordenar", titulo: "Ordena la historia",
          eventos: [
            "Nos encontramos y empezó nuestra historia,",
            "vivimos viajes, risas y aventuras juntas,",
            "nos prometimos no soltarnos la mano",
            "y hoy celebramos tu cumpleaños. 🎂"
          ],
          ok: "¡Historia completa! Y lo mejor está por venir."
        },
        max: 94,
        recompensa: "Un brindis por ti 🥂"
      }),

    peli(8, "Te Quiero", T.tequiero, fo("p53"),
      "Te quiero, te quiero, te quiero. Así de simple y así de grande.",
      "Te quiero con todo lo que soy.", [
        V("tequiero", "Te quiero,", "te quiero, te quiero."),
        Fv("p53", "Tu sonrisa junto a la mía", "es mi foto favorita."),
        Fv("st-luces1", "Eres la luz", "que me guía."),
        Fv("p52", "Entre luces y abrazos", "te quiero más."),
        Fv("st-love", "Si alguien me pregunta qué es el amor,", "digo tu nombre."),
        Fv("p59", "Tú y yo,", "como estos ositos: siempre juntas.")
      ], {
        max: 90,
        interaccion: {
          tipo: "adivinanza", titulo: "Adivinanza",
          texto: "Son dos palabras, ocho letras, y esta canción las repite una y otra vez. ¿Qué son?",
          placeholder: "Tu respuesta", respuestas: ["te quiero", "tequiero", "te quiero!", "te quiero ❤️"],
          pista: "Empieza con T y termina con O. ❤️",
          ok: "¡Te quiero! Hoy, mañana y siempre. ❤️"
        },
        recompensa: "Cupón: un abrazo largo cada vez que lo pidas 🤗"
      }),

    peli(9, "Die With a Smile", T.smile, fo("p55"),
      "Si el mundo se acabara mañana, querría pasar la última noche a tu lado.",
      "Hasta el final, contigo.", [
        V("smile", "Hasta el final", "contigo y sonriendo."),
        Fv("p55", "Un beso en medio del lago", "y el mundo se detiene."),
        Fv("p56", "Con chaleco y todo,", "contigo todo es aventura."),
        Fv("st-luces2", "Mil luces", "y ninguna brilla como tú."),
        V("abrazo", "Si el mundo se acaba,", "que sea a tu lado.")
      ], {
        max: 80,
        interaccion: {
          tipo: "memory", titulo: "Memorama de nosotras",
          pares: [fo("p55"), fo("p53"), fo("p54"), fo("p56"), fo("p44"), fo("p01")]
        },
        recompensa: "Cupón: otro paseo en lancha juntas 🚤"
      }),

    peli(10, "El Próximo Viernes", T.viernes, fo("p54"),
      "Contigo no hace falta esperar al viernes: cada día es fiesta.",
      "Cada día contigo se siente viernes.", [
        V("viernes", "Contigo, cada día", "se siente viernes."),
        Fv("p54", "Hasta Santa sabe", "que eres mi regalo favorito."),
        Fv("st-cine1", "Plan de viernes:", "palomitas, película y tú."),
        Fv("p58", "Pastel, velitas", "y corona para la cumpleañera."),
        Fv("st-cine2", "Lo que sea,", "pero contigo."),
        Fv("p57", "Happy birthday", "a la más bonita."),
        V("cumple2", "Hoy celebramos", "tu vida.")
      ], {
        max: 90,
        interaccion: {
          tipo: "completar", titulo: "Completa la frase",
          frase: "Contigo, cada día se siente ___.",
          opciones: ["viernes", "lunes", "aburrido"], correcta: 0,
          ok: "¡Viernes! Porque contigo todo es fiesta. 🎉"
        },
        recompensa: "Cupón: una noche de película, tú eliges 🍿"
      }),

    peli(11, "Cerezo Rosa", T.cerezo, fo("st-cerezo1"),
      "Como un cerezo en flor: delicado, bonito y lleno de vida. Así es lo nuestro.",
      "Nuestro amor, como un cerezo rosa.", [
        V("cerezos", "Como un cerezo", "rosa en flor."),
        Fv("st-cerezo1", "Así floreces tú", "cada primavera."),
        Fv("st-cerezo3", "En cada estación a tu lado", "hay algo bonito."),
        Fv("st-cerezo2", "Delicada y fuerte", "al mismo tiempo."),
        Fv("st-cerezo5", "Pétalos que caen", "como besos."),
        V("kb-cerezo", "Un camino de flores", "para nosotras.")
      ], {
        max: 90,
        interaccion: {
          tipo: "quiz", titulo: "Trivia: nuestros cerezos",
          pregunta: "¿Por qué los cerezos son uno de nuestros símbolos?",
          opciones: ["Porque florecen bonito, como tú", "Porque cada primavera vuelven", "Porque son delicados y fuertes, como lo nuestro"], correcta: "todas",
          ok: "¡Todas son correctas! Como lo nuestro. 🌸"
        },
        recompensa: "Cupón: un picnic bajo los árboles 🌸"
      }),

    /* =================== SERIES =================== */

    {
      num: 12, tipo: "serie", titulo: "Lo Que Siento", anio: 2026, clasificacion: "TP",
      imagen: fo("p62"), ...T.cambiaste2, top10: false,
      sinopsis: "Tu día, tus flores y tus risas: lo que siento por ti en tres episodios.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [CV, PG, HQ].join(" · ")]),
      episodios: [
        ep("Tu Día", T.cambiaste2, "Todo lo que te deseo hoy.", [
          V("vela", "Que se cumplan", "todos tus deseos."),
          Fv("st-globos1", "Globos de colores", "para la más bonita."),
          Fv("st-pastel1", "Un pastel", "tan dulce como tú."),
          Fv("st-confeti", "Que hoy todo", "sea fiesta."),
          Fv("st-globos4", "Que nunca te falten", "sonrisas."),
          V("kb-globos", "Hoy celebro", "tu vida.")
        ], "Tu comida favorita, invito yo 🍰"),
        ep("Tus Flores", T.perfume2, "La flor más bonita eres tú.", [
          V("flor", "La flor más bonita", "eres tú."),
          Fv("p62", "Gerberas,", "alegres como tu risa."),
          Fv("p60", "Gardenias,", "con el perfume de nuestra canción."),
          Fv("p61", "Y cerezos,", "que florecen como lo nuestro."),
          Fv("st-gardenia3", "Nuestros símbolos", "cuentan nuestra historia."),
          V("kb-gerbera", "Para ti,", "todas nuestras flores.")
        ], "Un ramo de gerberas para ti 💐"),
        ep("Tus Risas", T.hasta2, "Lo que tu risa hace conmigo.", [
          V("risas", "Contigo me río", "como con nadie."),
          Fv("st-gerbera-r7", "Tu alegría", "es como una gerbera rosa al sol."),
          Fv("st-globos2", "Contigo todo", "es más divertido."),
          Fv("st-pastel3", "Hasta un pastel", "sabe mejor contigo."),
          Fv("st-rosa5", "Y cada día", "te quiero más."),
          V("kb-amanecer", "Cada amanecer", "a tu lado.")
        ], "Una tarde de risas, tú eliges el plan 😄")
      ]
    },
    {
      num: 13, tipo: "serie", titulo: "Para Siempre", anio: 2026, clasificacion: "TP",
      imagen: fo("st-mar2"), ...T.alcance2, top10: false,
      sinopsis: "Mi promesa, lo que viene y lo que siempre será. El último capítulo antes del final.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [AV, TH, JW].join(" · ")]),
      episodios: [
        ep("Mi Promesa", T.alcance2, "Lo que te prometo hoy.", [
          V("eligiendo", "Te elegiría", "mil veces más."),
          Fv("st-mar2", "En los días de sol", "y en los nublados."),
          Fv("st-mar4", "Siempre", "a tu lado."),
          Fv("st-rosa3", "Cuidándote", "y queriéndote."),
          Fv("st-vela1", "Una luz", "que nunca se apaga."),
          V("kb-vela", "Esa es", "mi promesa.")
        ], "Una carta escrita a mano para ti ✉️"),
        ep("Lo Que Viene", T.thousand2, "Todo lo que soñamos juntas.", [
          V("celebrar", "Por muchos cumpleaños", "más contigo."),
          Fv("st-mar3", "Más playas", "por conocer."),
          Fv("st-mar5", "Más atardeceres", "juntas."),
          Fv("st-cerezo7", "Más primaveras", "llenas de flores."),
          Fv("st-gerbera2", "Más jardines", "de tu mano."),
          V("kb-atardecer", "Lo mejor", "está por venir.")
        ], "Una cena para planear lo que viene 🥂"),
        ep("Hoy y Siempre", T.justway2, "El final de esta serie y lo que siempre será.", [
          V("siempre", "Hoy, mañana", "y siempre."),
          Fv("st-rosa4", "Gracias por existir,", "mi Chinísima."),
          Fv("st-gardenia4", "Gracias por elegirme", "cada día."),
          Fv("st-pastel4", "Que este cumpleaños", "sea el mejor de todos."),
          Fv("st-vela2", "Y que vengan muchos más", "a mi lado."),
          V("teamo", "Te amo,", "mi Chinísima. ❤️"),
          V("final", "Feliz cumpleaños, mi Chinísima…", "Ahora te toca a ti: ve a El Final. ❤️")
        ], "Ya puedes ver: EL FINAL 🔴")
      ]
    },
    {
      num: 14, tipo: "serie", titulo: "Nuestros Símbolos", anio: 2026, clasificacion: "TP",
      imagen: fo("st-gerbera-r1"), ...T.tequiero2, top10: false,
      sinopsis: "Gerberas rosas y blancas, gardenias, cerezos, el infinito, el arcoíris, el caracol, el torito y la cabrita: los símbolos que cuentan nuestra historia.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", [TQ, DS, CR, PV].join(" · ")]),
      episodios: [
        ep("Gerberas", T.tequiero2, "Rosas y blancas, alegres y llenas de vida, como nosotras.", [
          V("gerberas", "Gerberas rosas y blancas,", "como tú y yo."),
          Fv("st-gerbera-r1", "Rosas y blancas,", "como lo que siento por ti."),
          Fv("st-gerbera-r2", "Una junto a la otra,", "como nosotras."),
          Fv("st-gerbera-b1", "Blanca y sencilla,", "como tu corazón."),
          Fv("st-gerbera-r3", "Delicadas y bonitas,", "como tú."),
          Fv("st-gerbera-b2", "Brillan hasta", "en la noche."),
          Fv("st-gerbera-r6", "Un ramo de gerberas", "para cada día que te quiero.")
        ], "Un ramo de gerberas rosas y blancas para ti 💐"),
        ep("Gardenias", T.smile2, "El perfume que me recuerda a ti.", [
          V("gardenia2", "Tu perfume,", "de gardenias."),
          Fv("st-gardenia5", "Blancas y delicadas,", "como tus caricias."),
          Fv("st-gardenia7", "Escondida entre las hojas,", "la más bonita."),
          Fv("st-gardenia8", "Cada gardenia", "me recuerda a ti."),
          V("kb-gardenia", "Perfume de gardenias", "tiene tu boca.")
        ], "Una gardenia para tu cabello 🤍"),
        ep("Cerezos", T.cerezo2, "Lo nuestro florece cada primavera.", [
          Fv("st-cerezo6", "Un lago rosa", "para soñar juntas."),
          Fv("st-cerezo8", "Ramitas en flor,", "como nuestros días."),
          Fv("st-cerezo9", "Un camino de luces y flores", "contigo de la mano."),
          V("simbolos", "Gerberas, gardenias y cerezos:", "nuestros símbolos.")
        ], "Un paseo entre flores, juntas 🌸"),
        ep("Infinito y Arcoíris", T.viernes2, "Lo nuestro no tiene final, y siempre sale el sol.", [
          V("infinito", "Infinito,", "como lo nuestro."),
          Fv("st-infinito1", "Sin principio ni final:", "así te quiero."),
          V("arcoiris", "Después de la lluvia,", "siempre tú."),
          Fv("st-arcoiris1", "Un arcoíris", "en cada día contigo."),
          Fv("st-arcoiris2", "Todos los colores", "caben en lo nuestro."),
          Fv("st-arcoiris3", "Y después de cada tormenta,", "salimos más fuertes.")
        ], "Un día entero para nosotras, pase lo que pase 🌈"),
        ep("Caracol, Torito y Cabrita", T.smile3, "Nuestros pequeños símbolos, los más tiernos.", [
          V("caracol", "Sin prisa,", "pero siempre juntas."),
          Fv("st-caracol1", "Paso a pasito,", "a nuestro ritmo."),
          Fv("st-caracol2", "Con nuestra casita", "a cuestas."),
          Fv("st-caracol3", "Pequeñito,", "pero lleno de amor."),
          V("torcab", "Un torito y una cabrita,", "juntitos siempre."),
          Fv("st-torito1", "Un torito", "tierno y fuerte."),
          Fv("st-cabrita1", "Y una cabrita", "que no se rinde."),
          Fv("st-cabrita2", "Juntos son", "nuestra parte más tierna. ❤️")
        ], "Un peluche de nuestros símbolos 🧸")
      ]
    }
  ];


  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-chinisima"), texto: "El papel protagónico siempre fue tuyo, mi Chinísima." },
    { titulo: "Reparto", img: fo("perfil-pareja"), texto: "Mi Chinísima y quien te ama: el mejor equipo." },
    { titulo: "Locaciones", img: fo("st-mar1"), texto: "El mar, el cielo, las cascadas, las trajineras, los lagos y cada lugar donde fuimos felices." },
    { titulo: "Banda sonora", img: fo("st-globos3"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("st-vela2"), texto: "Hay escenas que solo existen para nosotras. Y así se quedan." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: "Después de 12 películas y 3 series, la cumpleañera toma la palabra. En este final, tú escribes el guion.",
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál es tu recuerdo favorito de nosotras?",
      "¿Qué canción de este regalo te recuerda más a mí?",
      "¿Qué deseo pediste al soplar tus velitas?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Mi Chinísima:

Llegaste al final del catálogo, pero no de lo que siento.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu recuerdo favorito: ${r[1]}. Yo también lo guardo en el corazón.

La canción que te recuerda a mí: ${r[2]}.
Y tu deseo de cumpleaños: ${r[3]}. Voy a hacer todo para que se cumpla.

${P.mensajeFinal}

Con todo mi corazón,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Mi Chinísima"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Escrito con todo el corazón"],
    ["Banda sonora", "Río Roma · Sin Bandera · Sonora Santanera · La Rondalla de Saltillo · Hombres G · Lady Gaga & Bruno Mars · Carlos Cuevas · Elvis Presley · Bruno Mars · Ed Sheeran · Taylor Swift · Christina Perri"],
    ["Canciones", M.canciones.join(" · ")],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Peinado", "Tus rizos, mi Chinísima"],
    ["Dobles de riesgo", "Ninguna. Todo lo que vivimos es real."],
    ["Agradecimientos especiales", "A ti, por un año más de vida y por compartirla conmigo."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Mi Chinísima. Todos los derechos reservados (para nosotras).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Mi Chinísima… este cumpleaños es solo el comienzo.",
    anuncio: "Próximamente",
    subtitulo: "Muchos cumpleaños más, juntas.",
    sorpresa: "¡Feliz cumpleaños! Te amo hoy, mañana y siempre. ❤️"
  };

  // Paquete de $199: los 7 juegos van como retos dentro de las películas; sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
