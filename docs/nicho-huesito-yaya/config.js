/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Nicho, Huesito y Yaya
   Paquete Temporadas de Nosotros ($199): 12 películas, 3 series (3 episodios c/u)
   y 7 juegos como retos (Código secreto, 2 Trivias, Memorama, Adivinanza,
   Completa la frase, Ordena la historia). Sin juegos arcade.
   Envía: n/a (firma "Quien los ama"). Recibe: Nicho, Huesito y Yaya (familia).
   Aniversario: n/a. 20 años juntos (2006–2026). Contraseña: nicho.
   Historia del cliente (íntegra) en la película 0.
   10 canciones del cliente, cada una desde su clímax.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien los ama",
    nombreB: "Nicho, Huesito y Yaya",
    apodos: ["familia"],
    fechaInicio: "2006-01-01",
    aniosManual: 20,
    ciudad: "",
    primeraCita: "",
    cancion: "Aliado del Tiempo",
    artista: "Mariano Barba",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Nuestra familia", "Nuestra princesa", "Cada día juntos", "Nuestro hogar"],
    suenos: ["Seguir juntos muchos años más", "Ver siempre feliz a nuestra princesa", "Llegar a viejitos de la mano"],
    mensajeFinal: "20 hermosos años juntos, una princesa que es nuestro mayor regalo y todo el amor del mundo. Los amo hoy, mañana y siempre. ❤️"
  };
  P.anioInicio = 2006;
  P.anios = P.aniosManual;
  P.fechaCodigo = "2006";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const pf = (n) => fo("p" + n);
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-familia"),
    perfilPareja: fo("perfil-pareja"),
    t0: pf("12"), t1: pf("27"), t2: pf("01"), t3: pf("41"),
    t4: pf("49"), t5: pf("35"), t6: pf("14"), t7: pf("32"),
    final: pf("12"),
    puzzle: pf("12"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3";
  const c = {
    aliado: "Aliado del Tiempo · Mariano Barba",
    casi: "Casi Perfecto · Ana Cirré",
    celos: "Estos Celos · Vicente Fernández",
    cuerdas: "Tus Cuerdas de Amor · Julio Melgar ft. Lowsan Melgar",
    dance: "Dance Me to the End of Love · Leonard Cohen",
    hombre: "El Hombre Que Yo Amo · Myriam Hernández",
    incond: "La Incondicional · Luis Miguel",
    mujeriego: "Dice Que Soy Mujeriego",
    pacto: "Un Pacto con Dios · Rabito y Juan Fernández",
    siempre: "Por Siempre · Harold y Elena"
  };
  const t = (f, s) => ({ musica: A(f), cancion: s });
  const T = {
    aliado: t("aliado", c.aliado), aliado2: t("aliado-2", c.aliado),
    casi: t("casiperfecto", c.casi), casi2: t("casiperfecto-2", c.casi),
    celos: t("celos", c.celos), celos2: t("celos-2", c.celos),
    cuerdas: t("cuerdas", c.cuerdas), cuerdas2: t("cuerdas-2", c.cuerdas), cuerdas3: t("cuerdas-3", c.cuerdas),
    dance: t("danceme", c.dance), dance2: t("danceme-2", c.dance),
    hombre: t("hombre", c.hombre), hombre2: t("hombre-2", c.hombre),
    incond: t("incondicional", c.incond), incond2: t("incondicional-2", c.incond), incond3: t("incondicional-3", c.incond),
    mujeriego: t("mujeriego", c.mujeriego),
    pacto: t("pacto", c.pacto), pacto2: t("pacto-2", c.pacto),
    siempre: t("porsiempre", c.siempre), siempre2: t("porsiempre-2", c.siempre)
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.aliado.musica, T.casi2.musica, T.incond.musica, T.hombre.musica, T.pacto.musica, T.siempre.musica, T.dance.musica],
    canciones: [c.aliado, c.casi, c.incond, c.hombre, c.pacto, c.siempre, c.dance, c.cuerdas, c.celos, c.mujeriego],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "nicho",
    pistaPassword: "Un apodo de la familia (en minúsculas)",
    estreno: ""
  };

  const notificacion = { whatsapp: "527221082571", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor de familia",
    heroTag: "UNA PRODUCCIÓN DE QUIEN LOS AMA",
    heroTop: "N.º 1 en nuestro corazón",
    sinopsis: `Una tienda, una semana de novios y 20 hermosos años juntos. ` +
              `12 películas y 3 series de nuestra familia, para Nicho, Huesito y Yaya.`,
    estrenoTexto: "12 películas y 3 series originales para Nicho, Huesito y Yaya",
    generos: ["Familia", "Romance", "Basada en hechos reales"],
    filaRecomendada: "Para Nicho, Huesito y Yaya, con todo nuestro amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/p" + n + ".webp?v=1", texto: t });
  const cred = (...extra) => [["Protagonizada por", "Nicho, Huesito y Yaya"], ...extra, ["Dirección", "Quien los ama"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 5,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, descripcion, duracion: dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const ep = (titulo, track, descripcion, escenas, recompensa) => ({ titulo, descripcion, duracion: dur(escenas), escenas, ...track, recompensa });

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "Veinte Hermosos Años", T.aliado, pf("12"),
      "Nuestra historia, contada con nuestras propias palabras: de una tienda a 20 hermosos años juntos.",
      "Donde empieza nuestra historia.", [
        V("titulo", "Nos conocimos trabajando", "en una tienda comercial"),
        V("tienda", "y el tomo después", "un camino diferente"),
        V("regreso", "después de un año", "regreso a la tienda a buscarme"),
        Fv("05", "ahí comenzamos a salir", "duramos una semana de novios"),
        V("semana", "y decidimos vivir juntos.", "Eso fue en el 2006"),
        Fv("49", "y en 2007 tuvimos la llegada", "de nuestra princesa"),
        Fv("38", "la cual tiene discapacidad", "se llama síndrome de rett"),
        Fv("12", "y ahora en 2026 cumplimos", "20 hermosos años juntos"),
        V("veinte", "20 hermosos años", "y los que nos faltan."),
        Fv("01", "Gracias por esta historia.", "Los amamos. ❤️")
      ], {
        max: 120,
        interaccion: {
          tipo: "codigo", modo: "texto", titulo: "Código secreto: nuestro año",
          pregunta: "¿En qué año decidimos vivir juntos? Escribe el año.",
          placeholder: "AAAA", respuestas: ["2006"],
          pista: "Fue un año antes de que llegara nuestra princesa.",
          ok: "¡2006! El año en que empezó nuestro hogar. ❤️"
        },
        recompensa: "Cupón: una comida en familia, ustedes eligen el lugar 🍽️"
      }),

    peli(1, "Todo Empezó en una Tienda", T.casi2, pf("05"),
      "Dos compañeros de trabajo, un camino que se separa y un regreso que lo cambió todo.",
      "Cómo empezó lo nuestro.", [
        V("tienda", "Todo empezó", "en una tienda."),
        V("stk-cafe", "Compañeros de trabajo,", "sin saber lo que venía."),
        V("stk-primera-cita", "Quién iba a decir", "que ahí empezaba todo."),
        V("regreso", "Un año después,", "volviste a buscarme."),
        V("stk-n54", "Y esa vez", "ya no nos separamos."),
        Fv("05", "Empezamos a salir", "y todo fue tan natural."),
        V("semana", "Una semana de novios", "y a vivir juntos."),
        Fv("02", "La mejor decisión", "de nuestras vidas."),
        V("hogar", "Nuestro hogar,", "nuestro lugar.")
      ], {
        max: 106,
        interaccion: {
          tipo: "quiz", titulo: "Trivia: cómo nos conocimos",
          pregunta: "¿Dónde nos conocimos?",
          opciones: ["Trabajando en una tienda comercial", "En la escuela", "En una fiesta"], correcta: 0,
          ok: "¡En la tienda! Ahí empezó todo. 🛍️"
        },
        recompensa: "Cupón: un paseo juntos, como en los primeros días 🚶"
      }),

    peli(2, "Nuestra Princesa", T.incond, pf("38"),
      "En 2007 llegó nuestra princesa, nuestro mayor regalo. Esta película es para ella.",
      "Nuestro mayor regalo.", [
        V("princesa", "2007:", "llegó nuestra princesa."),
        Fv("49", "Tan pequeñita", "y ya era nuestro mundo entero."),
        Fv("38", "Su primer añito,", "con corona de princesa."),
        Fv("03", "Cada día con ella", "es un regalo."),
        Fv("05", "Su sonrisa", "nos cambió la vida."),
        V("regalo", "Nuestro mayor regalo,", "nuestra princesa."),
        Fv("13", "Nos enseña a amar", "sin medida."),
        Fv("08", "Es la reina", "de nuestra casa."),
        V("sonrisa", "Su sonrisa", "ilumina nuestra casa.")
      ], {
        max: 106,
        interaccion: {
          tipo: "adivinanza", titulo: "Adivinanza",
          texto: "Llegó en 2007, es la reina de la casa y con su sonrisa ilumina nuestros días. ¿Quién es?",
          placeholder: "Tu respuesta", respuestas: ["princesa", "nuestra princesa", "la princesa", "mi princesa", "nuestra hija", "mi hija", "hija"],
          pista: "Lleva corona en la película. 👑",
          ok: "¡Nuestra princesa! Lo más bonito que tenemos. 👑"
        },
        recompensa: "Cupón: un día dedicado a nuestra princesa 👑"
      }),

    peli(3, "El Día del Sí", T.hombre, pf("01"),
      "Vestido blanco, traje y nuestra princesa a nuestro lado. El día que dijimos que sí.",
      "El día que dijimos “sí, acepto”.", [
        V("boda", "El día que dijimos", "“sí, acepto”."),
        Fv("01", "Tú y yo,", "frente a todos."),
        Fv("09", "El vestido blanco", "y el corazón lleno."),
        Fv("22", "Juntos,", "como siempre lo soñamos."),
        Fv("21", "Rodeados de quienes", "nos quieren."),
        Fv("23", "Y nuestra princesa", "a nuestro lado."),
        V("stk-manos", "Una promesa", "para toda la vida."),
        Fv("01", "Te volvería a decir que sí", "mil veces."),
        V("porsiempre", "Juntos", "por siempre.")
      ], {
        max: 106,
        interaccion: {
          tipo: "memory", titulo: "Memorama de la familia",
          pares: [pf("01"), pf("12"), pf("27"), pf("41"), pf("49"), pf("17")]
        },
        recompensa: "Cupón: una cena romántica para recordar ese día 🥂"
      }),

    peli(4, "Aliado del Tiempo", T.aliado2, pf("02"),
      "De 2006 a 2026: el tiempo pasó y nos hizo más fuertes.",
      "El tiempo ha sido nuestro aliado.", [
        V("tiempo", "El tiempo", "es nuestro aliado."),
        Fv("49", "Empezamos siendo", "tan jóvenes."),
        Fv("03", "Aprendimos juntos", "a ser papás."),
        Fv("02", "Crecimos", "como familia."),
        Fv("04", "Paseos, risas", "y muchos recuerdos."),
        Fv("11", "Cada año", "nos quisimos más."),
        Fv("32", "Y hoy seguimos aquí,", "los tres juntos."),
        V("veinte", "20 hermosos años", "juntos.")
      ], {
        max: 94,
        interaccion: {
          tipo: "completar", titulo: "Completa la frase",
          frase: "En 2026 cumplimos ___ hermosos años juntos.",
          opciones: ["20", "10", "15"], correcta: 0,
          ok: "¡20 hermosos años! Y vamos por muchos más. ❤️"
        },
        recompensa: "Cupón: ver juntos nuestras fotos de estos 20 años 📸"
      }),

    peli(5, "Incondicional", T.incond3, pf("14"),
      "Lo que más agradecemos de estos 20 años: un amor que nunca nos ha soltado.",
      "Amor incondicional.", [
        V("incondicional", "Amor", "incondicional."),
        Fv("14", "Gracias por volver", "a buscarme."),
        Fv("17", "Gracias por elegirnos", "todos los días."),
        Fv("20", "Gracias por cada abrazo", "en los días difíciles."),
        V("stk-manos", "Gracias por nunca", "soltarme de la mano."),
        Fv("18", "Gracias por cuidar", "de nuestra princesa."),
        Fv("26", "Gracias por estos", "20 hermosos años."),
        V("fuerza", "Juntos somos", "más fuertes."),
        V("teamo", "Los amo", "con todo el corazón.")
      ], {
        max: 106,
        interaccion: {
          tipo: "quiz", titulo: "Trivia: lo que más agradecemos",
          pregunta: "¿Qué es lo que más agradecemos de estos 20 años?",
          opciones: ["Nuestro amor", "Nuestra princesa", "Cada día juntos"], correcta: "todas",
          ok: "¡Todas son correctas! Lo agradecemos todo. ❤️"
        },
        recompensa: "Cupón: un abrazo de los tres, sin prisa 🤗"
      }),

    peli(6, "Papá y Su Princesa", T.siempre, pf("35"),
      "Abrazos, besos y paseos. Un papá y su princesa, por siempre.",
      "Papá y su princesa.", [
        Fv("35", "Los abrazos de papá", "son los mejores."),
        V("besos", "Besos", "y más besos."),
        Fv("36", "Su lugar favorito:", "con papá."),
        Fv("40", "Juntitos", "en el parque."),
        V("abrazopapa", "Un abrazo", "que lo dice todo."),
        Fv("45", "Hasta con lentes de sol", "son el mejor equipo."),
        Fv("44", "Mejilla con mejilla.", "Puro amor."),
        Fv("46", "Besos", "de su princesa."),
        V("porsiempre", "Juntos", "por siempre.")
      ], { max: 105, recompensa: "Cupón: un paseo de papá y su princesa 🎈" }),

    peli(7, "Mamá y Su Princesa", T.casi, pf("08"),
      "Selfies, sonrisas y abrazos de mamá. Un amor casi perfecto.",
      "Mamá y su princesa.", [
        Fv("08", "Mamá y su princesa,", "siempre juntas."),
        Fv("10", "Las selfies", "más bonitas."),
        Fv("13", "Sonrisas", "que llenan la casa."),
        Fv("16", "Abrazadas", "bajo los árboles."),
        Fv("34", "Una tarde de paseo,", "las dos."),
        Fv("29", "Una mamá", "llena de amor."),
        V("sonrisa", "Su sonrisa", "ilumina nuestra casa.")
      ], { max: 83, recompensa: "Cupón: una tarde de mamá y su princesa 💅" }),

    peli(8, "Un Pacto con Dios", T.pacto, pf("22"),
      "Lo que Dios unió, nadie lo separa. Nuestra familia, en sus manos.",
      "Unidos ante Dios.", [
        V("pacto", "Un pacto", "con Dios."),
        Fv("22", "Lo que Dios unió,", "nadie lo separa."),
        Fv("23", "Gracias a Dios", "por nuestra familia."),
        V("cuerdas", "Unidos", "con cuerdas de amor."),
        Fv("12", "Él nos ha cuidado", "estos 20 años."),
        Fv("06", "Y en la mesa nunca", "nos ha faltado su amor."),
        V("stk-atardecer", "En las buenas y en las malas,", "juntos."),
        Fv("02", "Que nos siga bendiciendo", "muchos años más."),
        V("familia", "Nuestra", "familia.")
      ], {
        max: 106,
        interaccion: {
          tipo: "ordenar", titulo: "Ordena la historia",
          eventos: [
            "Nos conocimos trabajando en una tienda comercial,",
            "un año después regresaste a buscarme,",
            "en 2006 decidimos vivir juntos,",
            "en 2007 llegó nuestra princesa",
            "y en 2026 cumplimos 20 hermosos años. ❤️"
          ],
          ok: "¡Historia completa! 20 hermosos años y contando."
        },
        recompensa: "Cupón: un día en familia para dar gracias 🙏"
      }),

    peli(9, "Estos Celos", T.celos, pf("17"),
      "20 años después, todavía nos encelamos. Será que seguimos enamorados.",
      "Celosos, pero enamorados.", [
        V("celos", "Celosos,", "pero enamorados."),
        Fv("17", "20 años", "y seguimos así de pegados."),
        Fv("19", "Cómo no celarte", "si eres tan bonita."),
        Fv("14", "Mejilla con mejilla,", "nuestra pose favorita."),
        Fv("28", "Siempre arreglada,", "siempre hermosa."),
        Fv("20", "Lo nuestro", "sigue igual de vivo."),
        Fv("30", "Y esa mirada", "todavía me enamora."),
        Fv("26", "Celos de amor,", "nada más."),
        V("teamo", "Los amo", "con todo el corazón.")
      ], { max: 106, recompensa: "Cupón: una noche de baile, solo los dos 💃" }),

    peli(10, "Puras Risas", T.mujeriego, pf("24"),
      "Paseos, comidas, viajes en carro y muchas caras chistosas. Así somos.",
      "Así nos divertimos.", [
        Fv("06", "Una comida en familia", "y risas para todos."),
        Fv("24", "De copiloto,", "la princesa."),
        Fv("47", "Viajes en carro", "con la mejor compañía."),
        Fv("48", "¿Ya llegamos?", "Todavía no. 😄"),
        Fv("25", "Un día de playa", "y sol."),
        Fv("37", "Caras chistosas,", "especialidad de la casa."),
        V("mesa", "Hasta en la mesa", "hay juego y risas."),
        V("noches", "Los tres,", "siempre juntos.")
      ], { max: 94, recompensa: "Cupón: un paseo en carro, la princesa elige la música 🚗" }),

    peli(11, "Baila Conmigo Hasta el Final", T.dance, pf("41"),
      "Lo que soñamos: muchos años más, juntos, bailando hasta el final.",
      "Bailemos hasta el final.", [
        V("baila", "Bailemos", "hasta el final."),
        Fv("41", "Mi persona favorita", "son ustedes."),
        V("dibujo", "Así nos dibujamos:", "los tres juntos."),
        V("llavero", "Abrazados,", "como siempre."),
        V("metas", "Lo mejor", "está por venir."),
        Fv("27", "Más paseos", "en familia."),
        Fv("32", "Ver siempre feliz", "a nuestra princesa."),
        V("viejitos", "Quiero llegar", "a viejitos contigo."),
        V("teamo", "Los amo", "con todo el corazón.")
      ], { max: 106, recompensa: "Cupón: una noche de baile en la sala 🎶" }),

    /* =================== SERIES =================== */
    {
      num: 12, tipo: "serie", titulo: "Los Tres", anio: 2026, clasificacion: "TP",
      imagen: pf("27"), ...T.cuerdas, top10: false,
      sinopsis: "Paseos, tardes en casa y abrazos. La vida de nuestra familia, en tres episodios.",
      creditos: cred(["Banda sonora", c.cuerdas]),
      episodios: [
        ep("Paseos en Familia", T.cuerdas, "Jardines, parques y los tres juntos.", [
          Fv("27", "Una tarde", "en el jardín."),
          Fv("32", "Los tres,", "como debe ser."),
          Fv("33", "Paseando", "de la mano."),
          Fv("34", "Un descanso", "bajo la sombrilla."),
          Fv("04", "Y aventuras", "a la orilla del mar."),
          V("noches", "Los tres,", "siempre juntos.")
        ], "Cupón: un paseo en familia, ustedes eligen a dónde 🌳"),
        ep("En Casa", T.cuerdas2, "Nuestro lugar favorito: la casa, juntos.", [
          V("mesa", "Tardes", "en casa."),
          Fv("11", "Fiestas", "y abrazos."),
          Fv("39", "Cada octubre,", "un año más de recuerdos."),
          Fv("42", "Fotos", "que guardamos con amor."),
          Fv("43", "Momentos", "que nunca se olvidan."),
          V("hogar", "Nuestro hogar,", "nuestro lugar.")
        ], "Cupón: una tarde de películas en casa 🍿"),
        ep("Juntos en Todo", T.cuerdas3, "En cada paso, los tres.", [
          Fv("07", "En el parque,", "papá siempre cerca."),
          Fv("15", "Una banca,", "un perrito y mucho amor."),
          Fv("16", "Abrazos", "de mamá."),
          Fv("18", "Los tres,", "mejilla con mejilla."),
          V("abrazo", "Abrazos", "que curan todo."),
          V("familia", "Nuestra", "familia.")
        ], "Cupón: un abrazo de los tres cada noche 💞")
      ]
    },
    {
      num: 13, tipo: "serie", titulo: "Nuestra Historia de Amor", anio: 2026, clasificacion: "TP",
      imagen: pf("01"), ...T.hombre2, top10: false,
      sinopsis: "Cómo empezó, lo que somos y el día del sí. Nuestra historia de amor, en tres episodios.",
      creditos: cred(["Banda sonora", c.hombre + " · " + c.dance + " · " + c.siempre]),
      episodios: [
        ep("Cómo Empezó", T.hombre2, "Una tienda, un regreso y una semana de novios.", [
          V("tienda", "Todo empezó", "en una tienda."),
          V("stk-esc08", "Cada quien tomó", "su camino."),
          V("regreso", "Pero un año después,", "volviste por mí."),
          Fv("05", "Y comenzamos", "a salir."),
          V("semana", "Una semana de novios", "y a vivir juntos."),
          Fv("49", "Y en 2007, nuestra princesa.")
        ], "Cupón: volver juntos a donde empezó todo 🛍️"),
        ep("Tú y Yo", T.dance2, "20 años de selfies, abrazos y amor.", [
          Fv("14", "Tú y yo,", "así de simple."),
          Fv("17", "Siempre", "juntitos."),
          Fv("20", "Tu cara junto a la mía,", "mi foto favorita."),
          V("stk-nadacambiaria", "No cambiaría", "nada de lo vivido."),
          Fv("26", "20 años", "y te sigo eligiendo."),
          V("porsiempre", "Juntos", "por siempre.")
        ], "Cupón: una cita solo los dos 💑"),
        ep("Nuestra Boda", T.siempre2, "Vestido blanco, traje y un “sí” para siempre.", [
          V("boda", "El día que dijimos", "“sí, acepto”."),
          Fv("09", "Hermosa", "de blanco."),
          Fv("21", "Con quienes", "nos quieren."),
          Fv("22", "Juntos", "frente a todos."),
          Fv("23", "Y nuestra princesa", "a nuestro lado."),
          Fv("01", "Por siempre", "tú y yo.")
        ], "Cupón: bailar otra vez nuestra canción 💃")
      ]
    },
    {
      num: 14, tipo: "serie", titulo: "Lo Que Viene", anio: 2026, clasificacion: "TP",
      imagen: pf("12"), ...T.pacto2, top10: false,
      sinopsis: "Gracias, sueños y una promesa. El último capítulo antes del final.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", c.pacto + " · " + c.incond + " · " + c.celos]),
      episodios: [
        ep("Gracias", T.pacto2, "Todo lo que agradecemos.", [
          V("gracias", "Gracias", "por estos 20 años."),
          Fv("12", "Gracias por nuestra familia."),
          Fv("02", "Gracias por cada día", "juntos."),
          Fv("06", "Gracias por cada comida,", "cada risa y cada abrazo."),
          V("stk-atardecer", "Gracias por quedarte", "en las buenas y en las malas."),
          V("fuerza", "Juntos somos", "más fuertes.")
        ], "Cupón: un desayuno en familia ☕"),
        ep("Nuestros Sueños", T.incond2, "Lo que soñamos juntos.", [
          V("metas", "Lo mejor", "está por venir."),
          V("stk-mar-aereo", "Más viajes", "los tres juntos."),
          V("stk-orilla", "Más días de mar", "y de sol."),
          Fv("25", "Más paseos", "y más fotos."),
          V("stk-playa", "Y muchos atardeceres", "más."),
          V("viejitos", "Quiero llegar", "a viejitos contigo.")
        ], "Cupón: planear juntos nuestro próximo viaje ✈️"),
        ep("Para Siempre", T.celos2, "El final de esta serie y el principio de lo que sigue.", [
          V("veinte", "20 hermosos años", "y lo que falta."),
          Fv("12", "Nuestra familia,", "nuestro tesoro."),
          Fv("41", "Mis personas favoritas."),
          V("abrazopapa", "Abrazos", "para toda la vida."),
          V("teamo", "Los amo", "con todo el corazón."),
          V("continuara", "Esta historia continúa…", "Ahora les toca a ustedes: vayan a El Final. ❤️")
        ], "Ya pueden ver: EL FINAL 🔴")
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-familia"), texto: "Los papeles protagónicos siempre fueron suyos: Nicho, Huesito y Yaya." },
    { titulo: "Locaciones", img: pf("27"), texto: "La tienda donde nos conocimos, nuestra casa, los paseos y cada lugar donde fuimos felices." },
    { titulo: "Banda sonora", img: pf("01"), texto: M.canciones.join(" · ") },
    { titulo: "La estrella", img: pf("38"), texto: "Nuestra princesa, desde 2007. 👑" },
    { titulo: "Escenas eliminadas", img: pf("37"), texto: "Hay escenas que solo existen para nosotros. Y así se quedan." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Su Turno",
    sinopsis: "Después de 12 películas y 3 series, los protagonistas toman la palabra. En este final, ustedes escriben el guion.",
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál es tu recuerdo favorito de estos 20 años?",
      "¿Qué te gustaría que viviéramos juntos este año?",
      "¿A qué lugar te gustaría que fuéramos en familia?",
      "Escribe algo que quieras decirnos."
    ],
    carta: (r) =>
`Querida familia:

Llegaron al final del catálogo, pero no de nuestra historia.

El título favorito es "${r[0]}". El nuestro es cualquiera en el que salimos los tres.

El recuerdo favorito de estos 20 años: ${r[1]}. Lo guardamos en el corazón.

Lo que quieres que vivamos este año: ${r[2]}. Trato hecho.
Y el lugar al que quieres que vayamos: ${r[3]}. Ahí nos vemos.

${P.mensajeFinal}

Con todo el amor,
Quien los ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien los ama"],
    ["Protagonizada por", "Nicho, Huesito y Yaya"],
    ["Y la estrella de la casa", "Nuestra princesa 👑"],
    ["Guion", "20 años escritos con el corazón (2006–2026)"],
    ["Banda sonora", M.canciones.join(" · ")],
    ["Locaciones", "Una tienda comercial, nuestra casa y cada lugar donde fuimos felices"],
    ["Efectos especiales", "La sonrisa de nuestra princesa"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A Dios, por unirnos y cuidarnos estos 20 años."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Nicho, Huesito y Yaya. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Nicho, Huesito y Yaya… nuestra historia acaba de ser renovada por muchas temporadas más.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: más paseos, más abrazos y toda una vida juntos.",
    sorpresa: "20 hermosos años, y lo mejor está por venir. Los amo. ❤️"
  };

  // Paquete de $199: los 7 juegos van como retos dentro de las películas; sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
