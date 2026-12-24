/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Brenda Anaí
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: Silverio. Recibe: Brenda Anaí. Sin fecha de aniversario ni historia. Contraseña: brinda.
   16 fotos + 1 video del cliente (cada uno una sola vez en las escenas) + fotos de relleno de Unsplash
   (licencia Unsplash) + animaciones hechas para este pedido.
   Canciones del cliente, desde su clímax: Superestrella (Aitana), Vámonos de Viaje (Bandalos Chinos),
   Ser Parte (Siddhartha), Que La Envidia Los Mate (Keith Nieto).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Silverio",
    nombreB: "Brenda Anaí",
    apodos: ["Brenda", "mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Ser Parte",
    artista: "Siddhartha",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus ojos", "Tu forma de ser"],
    suenos: ["Conocer muchos lugares juntos", "Cumplir juntos nuestras metas", "Llegar a viejitos contigo"],
    mensajeFinal: "Brenda Anaí, gracias por llegar a mi vida y por dejarme ser parte de la tuya. Eres mi superestrella, la que ilumina mis días. Quiero seguir viajando contigo, cumplir juntos cada sueño y tomar tu mano hoy y siempre. Te amo. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-brinda"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p07"), t1: fo("p08"), t2: fo("p03"),
    t3: fo("p15"), t4: fo("p12"), t5: fo("p14"),
    t6: fo("p04"), t7: fo("p10"),
    final: fo("p09"),
    puzzle: fo("p13"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/superestrella.mp3",
      "assets/audio/viaje.mp3",
      "assets/audio/serparte.mp3",
      "assets/audio/envidia.mp3",
      "assets/audio/serparte2.mp3"
    ],
    canciones: [
      "Superestrella · Aitana",
      "Vámonos de Viaje · Bandalos Chinos",
      "Ser Parte · Siddhartha",
      "Que La Envidia Los Mate · Keith Nieto",
      "Ser Parte · Siddhartha"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "brinda",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "529511005087", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Eres mi superestrella, la que ilumina mis días. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Brenda Anaí.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Aventura", "Basada en una historia real"],
    filaRecomendada: "Para Brenda Anaí, con todo mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=2", poster: "assets/video/v/" + n + ".webp?v=2", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Brenda Anaí"], ...extra, ["Dirección", "Silverio"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Mi Superestrella", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Entre todas las estrellas del cielo, tú eres la que más brilla. Una película sobre la mujer que ilumina mi vida.",
      creditos: cred(["Guion", "Tú brillas"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Mi Superestrella", duracion: 110,
        descripcion: "La que ilumina mi vida.",
        escenas: [
          V("titulo", "Brenda Anaí,", "esta historia es para ti."),
          Fv("p01", "Desde que llegaste,", "todo brilla más."),
          V("superestrella", "Eres mi superestrella,", "la que ilumina mis días."),
          Fv("st10", "Entre millones de estrellas,", "yo te elegí a ti."),
          Fv("p07", "Tu sonrisa", "le da luz a mi vida."),
          V("sonrisa", "Tu sonrisa", "es mi lugar favorito."),
          Fv("st11", "Brillas", "como nadie más."),
          Fv("p13", "Contigo", "todo es más bonito."),
          Fv("p16", "Te amo mucho,", "y te lo diré siempre."),
          V("allofme", "Todo de mí", "ama todo de ti.")
        ],
        recompensa: "Cupón: una noche de estrellas, tú y yo ✨"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Vámonos de Viaje", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Montañas, caminos y cielos azules. Cualquier lugar es el mejor destino si voy contigo.",
      creditos: cred(["Guion", "Nuestras aventuras"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Vámonos de Viaje", duracion: 110,
        descripcion: "Nuestras aventuras juntos.",
        escenas: [
          V("viaje", "Vámonos de viaje,", "tú y yo."),
          V("vid-mirador", "Contigo, frente al mundo,", "todo se ve más bonito."),
          Fv("p02", "Mi lugar favorito", "es a tu lado."),
          Fv("st06", "No importa el camino", "si lo recorro contigo."),
          Fv("p08", "Cada paseo contigo", "es una aventura."),
          Fv("st08", "Quiero conocer el mundo", "de tu mano."),
          Fv("p10", "Tú y yo,", "siempre juntos."),
          V("kb03", "Hay tantos lugares", "que nos faltan por conocer."),
          Fv("st09", "Y en cada uno", "quiero reír contigo."),
          V("juntos", "Juntos", "en todo.")
        ],
        recompensa: "Cupón: un paseo juntos, tú eliges a dónde 🏔️"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Ser Parte de Ti", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Lo que más quiero en la vida es ser parte de la tuya. Una película sobre lo que siento por ti.",
      creditos: cred(["Guion", "Lo que siento por ti"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Ser Parte de Ti", duracion: 110,
        descripcion: "Lo que siento por ti.",
        escenas: [
          V("serparte", "Quiero ser parte", "de tu vida."),
          Fv("p03", "De tus risas,", "de tus días y de tus sueños."),
          Fv("st01", "Quiero estar contigo", "en lo alto y en lo difícil."),
          Fv("p04", "Abrazarte", "es mi lugar seguro."),
          Fv("st02", "Contigo aprendí", "lo que es querer de verdad."),
          Fv("p14", "Tus ojos", "me dicen todo."),
          V("hogar", "Contigo", "me siento en casa."),
          Fv("p09", "Gracias por dejarme", "ser parte de tu historia."),
          Fv("st16", "Mi corazón", "es todo tuyo."),
          V("cuidar", "Quiero cuidarte", "toda la vida.")
        ],
        recompensa: "Cupón: una tarde de café y plática ☕"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Que la Envidia los Mate", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Lo nuestro es de verdad, y no nos importa lo que digan. Una película sobre un amor que nadie puede apagar.",
      creditos: cred(["Guion", "Lo nuestro es de verdad"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Que la Envidia los Mate", duracion: 110,
        descripcion: "Un amor que nadie puede apagar.",
        escenas: [
          V("envidia", "Lo nuestro", "es de verdad."),
          Fv("p05", "Que digan lo que quieran,", "yo te elijo a ti."),
          Fv("st05", "Nadie entiende", "lo que tú y yo sentimos."),
          Fv("p06", "Contigo soy feliz,", "y eso se nota."),
          V("beso", "Un beso tuyo", "y todo está bien."),
          Fv("p15", "Gracias por tu cariño", "y por tu paciencia."),
          Fv("st17", "Gracias por quedarte", "a mi lado."),
          V("gracias", "Gracias", "por llegar a mi vida."),
          Fv("st03", "Eres lo más bonito", "que me ha pasado."),
          V("feel", "Para que sientas", "todo mi amor.")
        ],
        recompensa: "Cupón: una cena romántica, tú eliges el lugar 🥂"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Para Siempre", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Tu mano en la mía, nuestros sueños y la promesa de seguir juntos. En 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Tu Mano en la Mía", duracion: 80,
          descripcion: "Una promesa.",
          escenas: [
            V("promesa", "Tu mano en la mía,", "una promesa."),
            Fv("p11", "Tomarte de la mano", "es mi lugar favorito."),
            Fv("st14", "Nunca te voy a soltar."),
            Fv("p12", "Contigo quiero", "construir un futuro."),
            Fv("st15", "Mi promesa:", "amarte cada día.")
          ],
          recompensa: "Cupón: un abrazo largo, sin prisa 🤗"
        },
        {
          titulo: "Nuestras Metas", duracion: 80,
          descripcion: "Todo lo que nos falta por vivir.",
          escenas: [
            V("metas", "Lo mejor", "está por venir."),
            V("montana", "Contigo,", "hasta la cima."),
            Fv("st04", "Cumplir juntos", "cada uno de nuestros sueños."),
            V("kb01", "Muchos abrazos", "y muchos besos más."),
            Fv("st07", "Muchas aventuras", "por vivir."),
            V("navidad", "Muchas Navidades", "a tu lado.")
          ],
          recompensa: "Cupón: un día entero solo para nosotros 💞"
        },
        {
          titulo: "Para Siempre", duracion: 80,
          descripcion: "Mi promesa para ti.",
          escenas: [
            V("siempre", "Contigo,", "hoy, mañana y siempre."),
            Fv("st13", "Caminar juntos", "toda la vida."),
            V("kb02", "Bajo el mismo cielo,", "siempre tú y yo."),
            V("viejitos", "Quiero llegar", "a viejitos contigo."),
            Fv("st12", "Eres mi estrella", "más bonita."),
            V("teamo", "Te amo, Brenda Anaí.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-brinda"), texto: "El papel principal siempre fue tuyo, Brenda Anaí." },
    { titulo: "Locaciones", img: fo("st01"), texto: "Montañas, caminos y cielos azules, y todos los lugares que nos faltan por conocer." },
    { titulo: "Banda sonora", img: fo("st11"), texto: "Superestrella · Vámonos de Viaje · Ser Parte · Que La Envidia Los Mate" },
    { titulo: "Escenas eliminadas", img: fo("st16"), texto: "Ninguna. Cada momento a tu lado vale la pena. ✨" }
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
`Para Brenda Anaí:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu momento favorito: ${r[1]}. Lo guardo en mi corazón.

El lugar al que quieres ir: ${r[2]}. Me encantaría llevarte.

Y el sueño que quieres cumplir: ${r[3]}. Lo cumpliremos juntos.

${P.mensajeFinal}

Con amor,
Silverio`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Silverio"],
    ["Protagonizada por", "Brenda Anaí"],
    ["Dirección", "Silverio"],
    ["Guion", "Ser parte de ti"],
    ["Banda sonora", "Superestrella · Vámonos de Viaje · Ser Parte · Que La Envidia Los Mate"],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Brenda Anaí, por dejarme ser parte de tu vida."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Brenda Anaí. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… todavía nos quedan muchos momentos por vivir juntos.",
    anuncio: "Nueva temporada",
    subtitulo: "Más viajes, más abrazos, más amor. ✨",
    sorpresa: "Te amo, Brenda Anaí ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
