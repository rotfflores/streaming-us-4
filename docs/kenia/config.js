/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Kenia
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a ("Quien te ama"). Recibe: Kenia. Sin fecha de aniversario. Contraseña: kenia.
   Sin historia escrita: textos de amor, gratitud, familia y metas a partir de sus fotos
   (Isla Mujeres, cenote Ik Kil, Chichén Itzá, Isla Columpios, Progreso, Campeche, Xochimilco,
   montaña y bosque, fiestas, en familia).
   33 fotos del cliente + 10 clips Ken Burns de sus fotos + animaciones hechas para este pedido
   + clips de stock (en vertical).
   Canción del cliente: Desde Que Llegaste (Reyli Barba). Relleno: 3 canciones en inglés del
   proyecto original (Elvis, Bruno Mars, Taylor Swift), cada una desde su clímax.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Kenia",
    apodos: ["Kenia", "mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Desde Que Llegaste",
    artista: "Reyli Barba",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu mirada", "Tu forma de amar"],
    suenos: ["Seguir conociendo lugares contigo", "Ver crecer a nuestra familia", "Envejecer juntos"],
    mensajeFinal: "Te amo, Kenia. Desde que llegaste, mi vida es más bonita. Gracias por cada aventura, por nuestra familia y por elegirme todos los días. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=2",
    perfilB: fo("perfil-kenia"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p06"), t1: fo("p17"), t2: fo("p12"),
    t3: fo("p10"), t4: fo("p27"), t5: fo("p20"),
    t6: fo("p30"), t7: fo("p24"),
    final: fo("p32"),
    puzzle: fo("p11"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/desdeque.mp3",
      "assets/audio/falling.mp3",
      "assets/audio/justway.mp3",
      "assets/audio/lover.mp3",
      "assets/audio/desdeque2.mp3"
    ],
    canciones: [
      "Desde Que Llegaste · Reyli Barba",
      "Can't Help Falling in Love · Elvis Presley",
      "Just the Way You Are · Bruno Mars",
      "Lover · Taylor Swift",
      "Desde Que Llegaste · Reyli Barba"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "kenia",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "527831089716", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Desde que llegaste, todo es más bonito. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Kenia.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Aventura en familia", "Basada en una historia real"],
    filaRecomendada: "Para Kenia, con todo mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Kenia"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Desde Que Llegaste", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Desde que llegaste a mi vida, todo cambió: los días brillan más y el corazón late distinto. Basada en una historia real.",
      creditos: cred(["Guion", "Lo que cambió desde que llegaste"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Desde Que Llegaste", duracion: 100,
        descripcion: "Cómo cambió mi vida contigo.",
        escenas: [
          V("titulo", "Kenia,", "esta historia es para ti."),
          Fv("p06", "Desde que llegaste,", "mi vida es otra."),
          Fv("p01", "Contigo aprendí que la felicidad", "se comparte."),
          V("kb24", "Un beso tuyo", "y el mundo se detiene."),
          Fv("p03", "A tu lado todo es una fiesta,", "hasta con sombrero."),
          V("companera", "Mi amor,", "mi compañera de vida."),
          Fv("p26", "Tu sonrisa", "es mi lugar seguro."),
          Fv("p28", "Contigo, cada celebración", "vale el doble."),
          Fv("p33", "Qué bonita te ves,", "y qué afortunado soy."),
          V("teamo", "Te amo.", "Gracias por llegar a mi vida.")
        ],
        recompensa: "Cupón: una cena romántica, tú eliges el lugar 🥂"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Mil Aventuras", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Isla Mujeres, Ik Kil, Chichén Itzá, Isla Columpios, Progreso, Campeche… cada viaje contigo es una aventura que no olvido.",
      creditos: cred(["Guion", "Nuestros viajes"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Mil Aventuras", duracion: 110,
        descripcion: "Los lugares que conocimos juntos.",
        escenas: [
          V("aventura", "Contigo, cada viaje", "es una aventura."),
          V("kb07", "Isla Mujeres,", "con el mar de fondo y tú a mi lado."),
          Fv("p13", "Con el viento en la cara", "y toda la familia a bordo."),
          V("kb14", "El cenote Ik Kil:", "un lugar mágico, y más contigo."),
          Fv("p15", "Nos atrevimos juntos", "a lanzarnos al agua."),
          V("kb16", "Chichén Itzá,", "historia frente a nosotros."),
          V("kb17", "En Isla Columpios,", "meciéndonos en el mar."),
          V("kb18", "Remando juntos,", "siempre en la misma dirección."),
          Fv("p19", "Progreso,", "sol, arena y sonrisas."),
          Fv("p20", "Y Campeche,", "otro lugar que ya es nuestro.")
        ],
        recompensa: "Cupón: un nuevo viaje juntos, tú eliges el destino ✈️"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Mi Favorito", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Playas, parques, trajineras y hasta lucha libre: mi momento favorito siempre es el que paso contigo.",
      creditos: cred(["Guion", "Mis momentos favoritos"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Mi Favorito", duracion: 110,
        descripcion: "Mis momentos favoritos contigo.",
        escenas: [
          V("mar", "Frente al mar,", "tú y yo."),
          V("kb11", "Un beso con vista al Caribe:", "mi recuerdo favorito."),
          Fv("p12", "Entre palmeras,", "contigo todo es paraíso."),
          Fv("p08", "Contigo volvemos a ser niños", "y nos divertimos como nunca."),
          Fv("p09", "Cada paseo a tu lado", "es mi plan favorito."),
          Fv("p02", "Cantando juntos", "nuestras canciones."),
          Fv("p05", "Hasta en la lucha libre", "hacemos el mejor equipo."),
          Fv("p04", "Contigo cualquier lugar", "se vuelve especial."),
          V("kb21", "Luces, agua y música,", "pero la que más brilla eres tú."),
          Fv("p23", "Y en Xochimilco,", "entre trajineras y colores.")
        ],
        recompensa: "Cupón: un día de paseo, tú decides a dónde 🌴"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Nuestra Familia", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Una familia, un hogar y muchos sueños por cumplir. Gracias por todo lo que hemos construido juntos.",
      creditos: cred(["Guion", "Familia, gratitud y sueños"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Nuestra Familia", duracion: 110,
        descripcion: "Nuestra familia y nuestros sueños.",
        escenas: [
          V("familia", "Nuestra familia,", "mi mayor tesoro."),
          Fv("p10", "Lo más bonito que tenemos", "son los nuestros."),
          Fv("p22", "Risas, agua y abrazos:", "así se ve la felicidad."),
          Fv("p25", "Juntos,", "así es como más disfrutamos."),
          V("gracias", "Gracias por tu amor,", "tu paciencia y tu fuerza."),
          V("hogar", "Gracias por el hogar", "que construimos juntos."),
          V("kb29", "Contigo me atrevo a todo,", "hasta a pedalear en el aire."),
          Fv("p31", "En el frío o en el calor,", "mi lugar es a tu lado."),
          V("metas", "Nos quedan muchos sueños", "por cumplir juntos."),
          V("elegiria", "Te volvería a elegir", "mil veces más.")
        ],
        recompensa: "Cupón: un día en familia, tú eliges el plan 🏡"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Para Siempre", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Lo que siento por ti, los días que compartimos y la promesa de seguir juntos. En 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Lo Que Siento", duracion: 80,
          descripcion: "Lo que provocas en mí.",
          escenas: [
            V("tuyyo", "Tú y yo,", "la mejor historia."),
            V("sonrisa", "Tu sonrisa", "ilumina mis días."),
            V("beso", "Tus besos", "siguen siendo mis favoritos."),
            Fv("p32", "Contigo, hasta las montañas", "se ven más bonitas."),
            V("mirada", "Tu mirada", "me sigue enamorando."),
            V("manos", "Tu mano en la mía", "es todo lo que necesito.")
          ],
          recompensa: "Cupón: un abrazo largo, sin prisa 🤗"
        },
        {
          titulo: "Nuestros Días", duracion: 80,
          descripcion: "La vida que compartimos.",
          escenas: [
            V("mesa", "Nuestros cafés,", "nuestras pláticas."),
            V("kb30", "Respirar aire de montaña", "a tu lado."),
            V("paseo", "Caminar contigo,", "sin prisa."),
            V("cena", "Cenas, risas", "y momentos sin fin."),
            V("regalo", "Cada día a tu lado", "es un regalo."),
            V("reina", "Para mí siempre serás", "mi reina.")
          ],
          recompensa: "Cupón: una tarde de café y plática ☕"
        },
        {
          titulo: "Para Siempre", duracion: 80,
          descripcion: "Mi promesa para ti.",
          escenas: [
            V("siluetas", "Lo que hemos construido", "vale la pena."),
            Fv("p27", "Te prometo seguir cuidándote", "y haciéndote sonreír."),
            V("promesa", "Te prometo amarte", "y cumplirlo cada día."),
            V("siempre", "Contigo,", "hoy, mañana y siempre."),
            V("teamare", "Te amaré", "toda la vida."),
            V("teamo", "Te amo, Kenia.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p06"), texto: "El papel principal siempre fue tuyo, Kenia." },
    { titulo: "Locaciones", img: fo("p07"), texto: "Isla Mujeres, Ik Kil, Chichén Itzá, Progreso, Campeche, Xochimilco… y todos los lugares que nos faltan." },
    { titulo: "Banda sonora", img: fo("p26"), texto: "Desde Que Llegaste · Can't Help Falling in Love · Just the Way You Are · Lover" },
    { titulo: "Escenas eliminadas", img: fo("p24"), texto: "Ninguna. Cada momento contigo vale la pena. ✨" }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál ha sido tu viaje favorito juntos?",
      "¿A qué lugar te gustaría que fuéramos la próxima vez?",
      "¿Qué sueño te gustaría que cumpliéramos juntos?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Para Kenia:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu viaje favorito: ${r[1]}. Lo guardo en mi corazón.

El lugar al que quieres ir: ${r[2]}. Me encantaría llevarte.

Y el sueño que quieres cumplir: ${r[3]}. Lo cumpliremos juntos.

${P.mensajeFinal}

Con amor,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Kenia"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Desde que llegaste"],
    ["Banda sonora", "Desde Que Llegaste · Can't Help Falling in Love · Just the Way You Are · Lover"],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Kenia, por tu amor, por nuestra familia y por caminar a mi lado."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Kenia. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… todavía nos quedan muchos lugares por conocer juntos.",
    anuncio: "Nueva temporada",
    subtitulo: "Más aventuras, más amor. ✨",
    sorpresa: "Te amo, Kenia ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
