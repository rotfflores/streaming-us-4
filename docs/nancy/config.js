/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Nancy
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a (él, "Quien te ama"). Recibe: Nancy. Novios desde el 7/09/2022 (4 años).
   Contraseña: nancy. Historia del cliente (un malentendido, un beso robado, 7 de septiembre de 2022).
   30 fotos del cliente (cada una una sola vez en las escenas) + fotos de relleno de Unsplash
   (licencia Unsplash) + animaciones hechas para este pedido.
   Canciones del cliente, desde su clímax: No Paras de Hacerme Feliz (La Fiera de Ojinaga),
   El Color de Tus Ojos (BEMBE Orquesta), Ropa de Bazar (Ed Maverick) + A Thousand Years
   (Christina Perri, del proyecto original).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Nancy",
    apodos: ["Nancy", "mi amor"],
    fechaInicio: "2022-09-07",
    aniosManual: 4,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "No Paras de Hacerme Feliz",
    artista: "La Fiera de Ojinaga",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "El color de tus ojos", "Que me quieras tal como soy"],
    suenos: ["Muchos años más juntos", "Seguir viviendo aventuras", "Llegar a viejitos juntos"],
    mensajeFinal: "Nancy, todo empezó con un malentendido y un beso que te robé el 7 de septiembre de 2022. Hoy, 4 años después, te doy gracias por cada día a mi lado, por tu sonrisa y por hacerme tan feliz. Quiero seguir robándote besos toda la vida. Te amo. ❤"
  };
  P.anioInicio = 2022;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-nancy"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p03"), t1: fo("p17"), t2: fo("p12"),
    t3: fo("p23"), t4: fo("p26"), t5: fo("p09"),
    t6: fo("p21"), t7: fo("p30"),
    final: fo("p25"),
    puzzle: fo("p13"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/feliz.mp3",
      "assets/audio/ojos.mp3",
      "assets/audio/bazar.mp3",
      "assets/audio/thousand.mp3",
      "assets/audio/feliz-2.mp3"
    ],
    canciones: [
      "No Paras de Hacerme Feliz · La Fiera de Ojinaga",
      "El Color de Tus Ojos · BEMBE Orquesta",
      "Ropa de Bazar · Ed Maverick",
      "A Thousand Years · Christina Perri",
      "No Paras de Hacerme Feliz · La Fiera de Ojinaga"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

/* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "nancy",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "525540512848", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Un malentendido, un beso robado y un 7 de septiembre. 4 años después, ` +
              `4 películas y 1 serie de nuestra historia, para ti, Nancy.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Basada en una historia real", "Comedia romántica"],
    filaRecomendada: "Para Nancy, con todo mi amor"
  };

/* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Nancy"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Un Beso Robado", anio: 2022, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Un malentendido nos hizo vernos ese día. Un beso robado lo cambió todo. 7 de septiembre de 2022.",
      creditos: cred(["Guion", "Nuestra historia real"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Un Beso Robado", duracion: 100,
        descripcion: "Así empezó todo.",
        escenas: [
          V("titulo", "Nancy,", "esta es nuestra historia."),
          V("malentendido", "Todo empezó", "por un malentendido."),
          Fv("p01", "Ese día no teníamos planeado vernos…", "y aun así, ahí estábamos."),
          V("destino", "Creo que el destino", "sabía lo que hacía."),
          Fv("p02", "Platicamos, nos reímos…", "y yo no dejaba de mirarte."),
          V("robado", "Y entonces te robé un beso…", "el mejor robo de mi vida. 🤭"),
          Fv("st01", "Con ese beso", "empezó nuestra historia."),
          V("fecha2", "Era el 7 de septiembre de 2022,", "el día que empezó todo."),
          Fv("p03", "Desde ese día", "no has dejado de hacerme feliz."),
          Fv("p04", "Y yo no he dejado", "de robarte besos. 😘"),
          V("feliz", "No paras", "de hacerme feliz.")
        ],
        recompensa: "Cupón: un beso robado cuando menos te lo esperes 😘"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "El Color de Tus Ojos", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Tu mirada, tu sonrisa y todo lo que me haces sentir cuando estás cerca.",
      creditos: cred(["Guion", "Todo lo que me enamora de ti"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "El Color de Tus Ojos", duracion: 110,
        descripcion: "Todo lo que me enamora de ti.",
        escenas: [
          V("ojos", "Me pierdo", "en el color de tus ojos."),
          Fv("p05", "Cuando me miras así,", "el mundo se detiene."),
          Fv("st04", "Tu mirada es mi lugar", "favorito para perderme."),
          Fv("p06", "Contigo cualquier día", "se vuelve bonito."),
          Fv("p07", "Hasta un antojo", "sabe mejor a tu lado."),
          V("sonrisa", "Tu sonrisa", "es mi lugar favorito."),
          Fv("p08", "Nuestras citas, nuestras pláticas…", "son mis momentos favoritos."),
          Fv("st07", "Eres lo más bonito", "que me ha pasado."),
          Fv("p09", "Me encanta cómo", "se iluminan tus ojos cuando sonríes."),
          Fv("p10", "Y cómo me abrazas", "como si nada más existiera.")
        ],
        recompensa: "Cupón: una cita donde solo te mire a los ojos (sin celular) 👀❤"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Ropa de Bazar", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Las cosas sencillas, los paseos y las risas. Me quieres tal como soy, y yo a ti.",
      creditos: cred(["Guion", "Nuestros días sencillos"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Ropa de Bazar", duracion: 110,
        descripcion: "Me quieres tal como soy.",
        escenas: [
          V("bazar", "Me quieres", "tal como soy."),
          Fv("p11", "Contigo no necesito nada", "más que tu compañía."),
          Fv("st05", "No importa lo que traigamos puesto,", "lo que importa es estar juntos."),
          Fv("p12", "Una comida sencilla", "contigo es un banquete."),
          Fv("p13", "Cada paseo a tu lado", "se vuelve una aventura."),
          Fv("st06", "Contigo hasta las cosas más simples", "se vuelven especiales."),
          Fv("p14", "Hasta de vaquero", "me animo, si es contigo. 🤠"),
          V("kb01", "Contigo,", "cualquier lugar es especial."),
          Fv("p15", "Me haces sentir", "en casa."),
          Fv("st16", "Gracias por quererme", "así, como soy."),
          Fv("p16", "Y por reírte conmigo", "de todo. 😂")
        ],
        recompensa: "Cupón: una tarde de paseo y antojitos, tú eliges a dónde 🌮"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "4 Años Contigo", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Lo que mi corazón quiere decirte después de 4 años juntos.",
      creditos: cred(["Guion", "Mi dedicatoria para ti"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "4 Años Contigo", duracion: 110,
        descripcion: "Mi dedicatoria para ti.",
        escenas: [
          V("cuatro", "4 años", "a tu lado."),
          Fv("p17", "Nancy, quiero decirte algo", "con todo mi corazón:"),
          V("gracias", "Gracias", "por llegar a mi vida."),
          Fv("p18", "Gracias por cada abrazo,", "cada beso y cada risa."),
          Fv("st08", "Gracias por caminar a mi lado", "estos 4 años."),
          Fv("p19", "Hasta en los partidos", "eres mi mejor equipo. ⚽"),
          Fv("p20", "Gracias por tu paciencia", "y por tu cariño de todos los días."),
          V("kb02", "Contigo quiero", "recorrer todos los caminos."),
          Fv("p21", "Contigo aprendí", "lo que es ser feliz."),
          Fv("st09", "Y lo que siento por ti", "crece cada día más."),
          V("thousand", "Te amaré", "mil años más.")
        ],
        recompensa: "Cupón: una cena de aniversario, tú eliges el lugar 🥂"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "No Paras de Hacerme Feliz", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Lo que siento, nuestros sueños y la promesa de seguir juntos. En 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Lo Que Siento", duracion: 80,
          descripcion: "Lo que guardo en el corazón.",
          escenas: [
            V("beso", "Un beso tuyo", "y todo está bien."),
            Fv("p22", "Contigo hasta los trayectos", "se disfrutan."),
            Fv("st02", "Desde aquel beso robado", "no he dejado de quererte."),
            Fv("p23", "Eres mi persona favorita,", "mi calma y mi alegría."),
            Fv("st11", "Me encanta compartir", "la vida contigo."),
            Fv("p24", "Y que nunca se nos acaben", "las ganas de estar juntos.")
          ],
          recompensa: "Cupón: un abrazo largo, sin prisas 🤗"
        },
        {
          titulo: "Nuestros Sueños", duracion: 80,
          descripcion: "Todo lo que nos falta por vivir.",
          escenas: [
            V("metas", "Lo mejor", "está por venir."),
            Fv("p25", "Quiero seguir viviendo", "aventuras contigo."),
            V("viejitos", "Quiero llegar", "a viejitos contigo."),
            Fv("p26", "Más besos,", "más risas, más momentos así."),
            Fv("st12", "Mi meta", "es seguir a tu lado."),
            V("hogar", "Contigo me siento", "en casa."),
            Fv("p27", "Y celebrar juntos", "cada pequeño logro.")
          ],
          recompensa: "Cupón: una tarde para planear juntos nuestros sueños ✨"
        },
        {
          titulo: "Para Siempre", duracion: 80,
          descripcion: "Mi promesa para ti.",
          escenas: [
            V("siempre", "Contigo,", "siempre."),
            Fv("p28", "Contigo cada día", "es un día de feria. 🎡"),
            V("kb03", "Te elijo hoy,", "mañana y siempre."),
            Fv("p29", "Gracias por estos 4 años,", "mi amor."),
            Fv("st10", "Quiero seguir robándote besos", "toda la vida."),
            V("cuidar", "Quiero cuidarte", "toda la vida."),
            Fv("p30", "Y que esta historia", "nunca termine."),
            V("teamo", "Te amo, Nancy.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-nancy"), texto: "Un malentendido nos juntó… y el papel principal fue tuyo para siempre, Nancy." },
    { titulo: "Locaciones", img: fo("st01"), texto: "El lugar del beso robado, nuestras citas, paseos y todos los lugares que nos faltan." },
    { titulo: "Banda sonora", img: fo("st07"), texto: "No Paras de Hacerme Feliz · El Color de Tus Ojos · Ropa de Bazar · A Thousand Years" },
    { titulo: "Escenas eliminadas", img: fo("st02"), texto: "Todos los besos robados que no cupieron en esta película 😘." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Qué pensaste cuando te robé aquel beso?",
      "¿Cuál ha sido tu momento favorito en estos 4 años?",
      "¿Qué sueño te gustaría que cumpliéramos juntos?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Para Nancy:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Cuando te robé aquel beso pensaste: ${r[1]}. Yo solo pensé que no te quería dejar ir.

Tu momento favorito en estos 4 años: ${r[2]}. También lo guardo en mi corazón.

Y el sueño que quieres cumplir: ${r[3]}. Lo cumpliremos juntos.

${P.mensajeFinal}

Con amor,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Nancy"],
    ["Dirección", "Quien te ama"],
    ["Guion", "4 años de nuestra historia real"],
    ["Banda sonora", "No Paras de Hacerme Feliz · El Color de Tus Ojos · Ropa de Bazar · A Thousand Years"],
    ["Coordinación de malentendidos", "El destino"],
    ["Escena del beso robado", "Quien te ama 🤭"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Fotografía", "El color de tus ojos"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Nancy, por estos 4 años."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Nancy. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… nos quedan muchos besos por robar.",
    anuncio: "Temporada 5",
    subtitulo: "Más besos, más aventuras, más amor. ✨",
    sorpresa: "Te amo, Nancy ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
