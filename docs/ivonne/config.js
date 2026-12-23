/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Ivonne
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a ("Quien te ama"). Recibe: Ivonne (el cliente pidió incluir solo el nombre de Ivonne).
   Sin fecha de aniversario. Contraseña: chaparrita.
   Sin historia escrita: textos de amor, gratitud y metas a partir de sus fotos
   (salidas, noches, el carro, el parque, partidos con la camiseta de su equipo).
   23 fotos y 2 videos del cliente (cada uno una sola vez en las escenas) + fotos y videos
   de relleno de Unsplash (licencia Unsplash) + animaciones hechas para este pedido.
   Canciones del cliente, cada una desde su clímax: La Constante (Enrique Bunbury),
   No Te Apartes de Mí (Vicentico), Te Juro Que Te Amo, Muchas Gracias.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Ivonne",
    apodos: ["Ivonne", "mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "La Constante",
    artista: "Enrique Bunbury",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus besitos", "Tus abrazos"],
    suenos: ["Conocer muchos lugares contigo", "Ver mil atardeceres juntos", "Llegar a viejitos contigo"],
    mensajeFinal: "Te amo, Ivonne. Hoy te elijo a ti, y te elijo cada día. Gracias por tu amor, por cada salida, por cada abrazo y por hacer mi vida más bonita. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-ivonne"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p06"), t1: fo("p03"), t2: fo("p12"),
    t3: fo("p20"), t4: fo("p07"), t5: fo("p05"),
    t6: fo("p22"), t7: fo("p16"),
    final: fo("p23"),
    puzzle: fo("p05"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/constante.mp3",
      "assets/audio/noteapartes.mp3",
      "assets/audio/tejuro.mp3",
      "assets/audio/gracias.mp3",
      "assets/audio/constante2.mp3"
    ],
    canciones: [
      "La Constante · Enrique Bunbury",
      "No Te Apartes de Mí · Vicentico",
      "Te Juro Que Te Amo",
      "Muchas Gracias",
      "La Constante · Enrique Bunbury"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "chaparrita",
    pistaPassword: "Como te digo de cariño",
    estreno: ""
  };

  const notificacion = { whatsapp: "", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Hoy te elijo a ti, y te elijo cada día. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Ivonne.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Comedia", "Basada en una historia real"],
    filaRecomendada: "Para Ivonne, con todo mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Ivonne"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Te Elijo", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Hoy te elijo a ti para estar en mi vida, y te elijo cada día. Una película sobre lo que eres para mí. Basada en una historia real.",
      creditos: cred(["Guion", "Lo que siento por ti"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Te Elijo", duracion: 110,
        descripcion: "Lo que eres para mí.",
        escenas: [
          V("titulo", "Ivonne,", "esta historia es para ti."),
          Fv("p06", "Brillas tanto", "que todo a tu alrededor se ilumina."),
          V("telijo", "Hoy te elijo a ti", "y te elijo cada día."),
          Fv("p05", "Cachete con cachete,", "así quiero estar siempre."),
          Fv("st01", "Tu mano en la mía", "es todo lo que necesito."),
          Fv("p08", "Contigo, hasta un viaje en el carro", "es mi momento favorito."),
          V("vid-abrazo", "Tus abrazos", "son mi lugar seguro."),
          Fv("p22", "Tu sonrisa", "me cambia el día."),
          Fv("st02", "Contigo aprendí", "lo que es amar de verdad."),
          V("constante", "Pase lo que pase,", "serás mi constante.")
        ],
        recompensa: "Cupón: una cena romántica, tú eliges el lugar 🥂"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "No Te Apartes de Mí", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Nuestras salidas, nuestras noches y nuestras risas. Todo el amor que esperé de la vida lo encontré en ti.",
      creditos: cred(["Guion", "Nuestras salidas"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "No Te Apartes de Mí", duracion: 110,
        descripcion: "Nuestras salidas juntos.",
        escenas: [
          V("noteapartes", "No te apartes de mí,", "nunca."),
          Fv("p02", "Una salida contigo", "siempre es la mejor."),
          Fv("p03", "Tú y yo,", "la mejor compañía."),
          Fv("p04", "Abrazados así,", "el mundo puede esperar."),
          Fv("st03", "Contigo, cualquier noche", "se vuelve especial."),
          Fv("p01", "Un beso tuyo", "y todo está bien."),
          Fv("p09", "Hasta una comida sencilla", "sabe mejor a tu lado."),
          V("kb01", "Si me das la mano,", "bailo contigo toda la vida."),
          Fv("p19", "En el frío o en el calor,", "a tu lado siempre."),
          V("todoamor", "Todo el amor que esperé de la vida", "lo encontré en ti.")
        ],
        recompensa: "Cupón: una salida a donde tú quieras 🍻"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "El Mejor Equipo", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Con la camiseta puesta y el partido en la tele: juntos somos el mejor equipo. Y te juro que te amo.",
      creditos: cred(["Guion", "Tu fan número uno"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "El Mejor Equipo", duracion: 110,
        descripcion: "Tú y yo, en la misma cancha.",
        escenas: [
          V("equipo", "Juntos somos", "el mejor equipo."),
          Fv("p11", "Mismos colores,", "mismo corazón."),
          Fv("p12", "Con la camiseta puesta", "y tú a mi lado."),
          Fv("st04", "Ganemos o perdamos,", "contigo siempre gano."),
          Fv("p13", "Tu sonrisa", "es mi mejor jugada."),
          Fv("p14", "Un beso en pleno partido", "vale más que un campeonato."),
          V("kb02", "Contigo, cada día", "se siente como una final."),
          Fv("p15", "Que ruede el balón,", "yo solo te veo a ti."),
          Fv("p10", "Tú, mi fan número uno,", "y yo el tuyo."),
          V("gol", "Mi mejor gol", "fuiste tú.")
        ],
        recompensa: "Cupón: ver juntos el próximo partido, botanas incluidas ⚽"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Muchas Gracias", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Gracias por tu amor, por cada abrazo y por cada momento. Una película para darte las gracias por existir.",
      creditos: cred(["Guion", "Gratitud"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Muchas Gracias", duracion: 110,
        descripcion: "Todo lo que te agradezco.",
        escenas: [
          V("gracias", "Gracias", "por tanto amor."),
          Fv("p16", "Gracias por tus besitos", "y por tus detalles."),
          Fv("p20", "Gracias por las tardes", "en el parque conmigo."),
          Fv("st05", "Gracias por llenar", "mi vida de flores."),
          Fv("p21", "Gracias por quererme", "tal como soy."),
          V("vid-beso", "Gracias por cada beso", "que me das."),
          Fv("p17", "Gracias por las noches", "que se vuelven inolvidables."),
          Fv("p18", "Gracias por las locuras", "y las risas."),
          Fv("st06", "Gracias por cada momento", "a tu lado."),
          V("elegiria", "Te volvería a elegir", "mil veces más.")
        ],
        recompensa: "Cupón: un día entero solo para nosotros 💞"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Mi Constante", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Lo que siento por ti, los sueños que tenemos y la promesa de seguir juntos. En 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Lo Que Siento", duracion: 80,
          descripcion: "Lo que provocas en mí.",
          escenas: [
            V("tuyyo", "Tú y yo,", "la mejor historia."),
            Fv("p07", "Mi copiloto favorita,", "mi persona favorita."),
            Fv("st07", "Me encanta abrazarte", "y no soltarte."),
            V("mirada", "Tus ojos,", "mi lugar favorito."),
            Fv("st08", "Contigo, cualquier lugar", "se siente como hogar."),
            Fv("p23", "Así, juntitos,", "es como quiero estar.")
          ],
          recompensa: "Cupón: un abrazo largo, sin prisa 🤗"
        },
        {
          titulo: "Nuestros Sueños", duracion: 80,
          descripcion: "Todo lo que nos falta por vivir.",
          escenas: [
            V("metas", "Lo que viene", "lo quiero contigo."),
            Fv("st09", "Conocer muchos lugares", "de tu mano."),
            Fv("st10", "Ver juntos", "mil atardeceres más."),
            V("kb03", "Seguir sumando momentos", "que nunca olvidemos."),
            V("viejitos", "Quiero llegar", "a viejitos contigo."),
            V("regalo", "Cada día a tu lado", "es un regalo.")
          ],
          recompensa: "Cupón: una tarde de café y plática ☕"
        },
        {
          titulo: "Para Siempre", duracion: 80,
          descripcion: "Mi promesa para ti.",
          escenas: [
            Fv("st11", "Te prometo cuidarte", "y hacerte sonreír."),
            V("siempre", "Contigo,", "hoy, mañana y siempre."),
            Fv("st12", "Caminar a tu lado", "toda la vida."),
            V("teamare", "Te amaré", "toda la vida."),
            V("teamo", "Te amo, Ivonne.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p08"), texto: "El papel principal siempre fue tuyo, Ivonne." },
    { titulo: "Locaciones", img: fo("p17"), texto: "Nuestras salidas, el carro, el parque, las noches… y todos los lugares que nos faltan." },
    { titulo: "Banda sonora", img: fo("p14"), texto: "La Constante · No Te Apartes de Mí · Te Juro Que Te Amo · Muchas Gracias" },
    { titulo: "Escenas eliminadas", img: fo("p18"), texto: "Ninguna. Cada momento contigo vale la pena. ✨" }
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
`Para Ivonne:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu momento favorito: ${r[1]}. Lo guardo en mi corazón.

El lugar al que quieres ir: ${r[2]}. Me encantaría llevarte.

Y el sueño que quieres cumplir: ${r[3]}. Lo cumpliremos juntos.

${P.mensajeFinal}

Con amor,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Ivonne"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Hoy te elijo a ti"],
    ["Banda sonora", "La Constante · No Te Apartes de Mí · Te Juro Que Te Amo · Muchas Gracias"],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Ivonne, por tu amor, por tu sonrisa y por caminar a mi lado."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Ivonne. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… todavía nos quedan muchos momentos por vivir juntos.",
    anuncio: "Nueva temporada",
    subtitulo: "Más salidas, más partidos, más amor. ✨",
    sorpresa: "Te amo, Ivonne ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
