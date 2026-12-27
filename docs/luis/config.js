/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Luis
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a (ella, "Quien te ama"). Recibe: Luis. Novios desde el 29/12/2018 (8 años el 29/12/2026).
   Contraseña: luis. Historia y dedicatoria de la clienta (clínica, la fiesta del frío, 29 de diciembre).
   18 fotos del cliente (cada una una sola vez en las escenas) + fotos de relleno de Unsplash
   (licencia Unsplash) + animaciones hechas para este pedido.
   Canciones del proyecto original, desde su clímax: Can't Help Falling in Love (Elvis Presley),
   Just the Way You Are (Bruno Mars), Lover (Taylor Swift) y A Thousand Years (Christina Perri).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Luis",
    apodos: ["Luis", "mi amor"],
    fechaInicio: "2018-12-29",
    aniosManual: 8,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Can't Help Falling in Love",
    artista: "Elvis Presley",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus abrazos", "Que me sigas eligiendo"],
    suenos: ["Muchos años más juntos", "Seguir viviendo experiencias bonitas", "Llegar a viejitos juntos"],
    mensajeFinal: "Luis, agradezco haberte conocido. Amo estar contigo, estoy orgullosa de que seas mi pareja y deseo muchos años más juntos. Y a pesar de los disgustos que tenemos cada mes 🤭, te voy a seguir eligiendo. Feliz 8.º aniversario. Te amo. ❤"
  };
  P.anioInicio = 2018;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-luis"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p07"), t1: fo("p02"), t2: fo("p03"),
    t3: fo("p13"), t4: fo("p15"), t5: fo("p16"),
    t6: fo("p01"), t7: fo("p10"),
    final: fo("p18"),
    puzzle: fo("p04"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/falling.mp3",
      "assets/audio/justway.mp3",
      "assets/audio/lover.mp3",
      "assets/audio/thousand.mp3",
      "assets/audio/falling-2.mp3"
    ],
    canciones: [
      "Can't Help Falling in Love · Elvis Presley",
      "Just the Way You Are · Bruno Mars",
      "Lover · Taylor Swift",
      "A Thousand Years · Christina Perri",
      "Can't Help Falling in Love · Elvis Presley"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

/* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "luis",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "525633230177", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Una clínica, una fiesta fría y un 29 de diciembre. 8 años después, ` +
              `4 películas y 1 serie de nuestra historia, para ti, Luis.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Aniversario", "Basada en una historia real"],
    filaRecomendada: "Para Luis, con todo mi amor"
  };

/* 5. PELÍCULAS Y SERIES */
  // V(n): animación o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Luis"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "El Visto Bueno", anio: 2018, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Llegaste a pedir empleo y yo di el visto bueno. Una fiesta fría y un 29 de diciembre lo cambiaron todo.",
      creditos: cred(["Guion", "Nuestra historia real"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "El Visto Bueno", duracion: 110,
        descripcion: "Así empezó todo.",
        escenas: [
          V("titulo", "Luis,", "esta es nuestra historia."),
          V("clinica", "Todo empezó en una clínica:", "llegaste a pedir empleo."),
          V("vistobueno", "Y yo di el visto bueno", "para que te contrataran. 🤭"),
          Fv("p07", "Vivimos muchas experiencias bonitas", "en la clínica."),
          Fv("p01", "Luego vino aquella fiesta…", "y ahí comenzó todo."),
          V("frio", "Hacía mucho frío", "y tuvimos que dormir abrazados. 🙊"),
          Fv("st02", "Es algo que nos encanta", "recordar."),
          V("fecha", "Como una semana después, el 29 de diciembre de 2018,", "me pediste que fuera tu novia."),
          Fv("p17", "Y desde entonces", "no puedo evitar enamorarme de ti."),
          V("falling", "No puedo evitar", "enamorarme de ti.")
        ],
        recompensa: "Cupón: una noche de cobijas y abrazos, como en aquella fiesta 🥶❤"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Te Sigo Eligiendo", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "8 años, muchos besos y uno que otro disgusto. Y aun así, siempre tú.",
      creditos: cred(["Guion", "8 años eligiéndonos"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Te Sigo Eligiendo", duracion: 110,
        descripcion: "Así como eres, así te amo.",
        escenas: [
          V("ocho", "8 años", "eligiéndonos."),
          Fv("p02", "Ocho años de besos", "entre luces y risas."),
          V("justway", "Así como eres,", "así te amo."),
          Fv("st14", "Aunque cada mes tengamos", "algún disgustito 🤭…"),
          V("eligiendo", "te voy a seguir", "eligiendo."),
          Fv("p16", "Contigo hasta un helado", "sabe mejor."),
          Fv("st07", "Te elijo hoy", "y te elijo mañana."),
          Fv("p08", "Eres mi persona,", "mi calma y mi lugar seguro."),
          V("sonrisa", "Tu sonrisa", "es mi lugar favorito.")
        ],
        recompensa: "Cupón: un perdón sin discutir, válido para el próximo disgustito 🤭"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Mi Persona Favorita", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Cascadas, paseos, luces y aventuras. Todo es más bonito cuando es contigo.",
      creditos: cred(["Guion", "Nuestras aventuras"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Mi Persona Favorita", duracion: 110,
        descripcion: "Todo es mejor contigo.",
        escenas: [
          V("lover", "Mi persona", "favorita."),
          Fv("p03", "Cascadas, caminos y aventuras:", "todo es mejor contigo."),
          Fv("p15", "Contigo quiero", "conocer cada rincón."),
          Fv("p04", "En el agua o en tierra,", "a donde sea, pero contigo."),
          V("kb01", "Contigo,", "cualquier lugar es especial."),
          Fv("p06", "Hasta los lugares mágicos", "son más mágicos contigo."),
          Fv("p05", "Paseos sencillos", "que se vuelven inolvidables."),
          Fv("p10", "Contigo me río", "como con nadie."),
          Fv("st08", "Y nos faltan muchos caminos", "por recorrer juntos.")
        ],
        recompensa: "Cupón: un paseo sorpresa, tú eliges el destino 🌿"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Mil Años Más", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Lo que mi corazón quiere decirte en nuestro 8.º aniversario.",
      creditos: cred(["Guion", "Mi dedicatoria para ti"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Mil Años Más", duracion: 110,
        descripcion: "Mi dedicatoria para ti.",
        escenas: [
          V("thousand", "Te amaré", "mil años más."),
          Fv("p18", "Luis, quiero decirte algo", "con todo mi corazón:"),
          V("gracias", "Agradezco", "haberte conocido."),
          Fv("p11", "Amo", "estar contigo."),
          V("orgullosa", "Estoy orgullosa", "de que seas mi pareja."),
          Fv("p13", "Deseo muchos años más", "juntos."),
          Fv("st09", "Y a pesar de los disgustos que tenemos cada mes 🤭,", "te voy a seguir eligiendo."),
          Fv("p09", "Contigo, hasta las siestas", "son mi momento favorito."),
          V("kb02", "Feliz aniversario,", "mi amor."),
          Fv("st10", "29 de diciembre: 8 años juntos.", "Por muchos más, Luis.")
        ],
        recompensa: "Cupón: una cena de aniversario, tú eliges el lugar 🥂"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Para Siempre", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Una notita, nuestros sueños y la promesa de seguir juntos. En 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "La Notita", duracion: 80,
          descripcion: "Palabras que guardo en el corazón.",
          escenas: [
            V("nota", "Hay palabras", "que se guardan para siempre."),
            Fv("p12", "\u201c¡Oye! No dejas de gustarme…\u201d", "\u201cSonríe, que te ves hermosa.\u201d"),
            Fv("st04", "Escuché a mi corazón…", "y me dijo que eras tú."),
            V("beso", "Un beso tuyo", "y todo está bien."),
            Fv("st05", "Cada día me sigues", "haciendo sonreír."),
            Fv("st16", "Nuestra historia", "se sigue escribiendo.")
          ],
          recompensa: "Cupón: una notita escrita a mano, de mí para ti 💌"
        },
        {
          titulo: "Nuestros Sueños", duracion: 80,
          descripcion: "Todo lo que nos falta por vivir.",
          escenas: [
            V("metas", "Lo mejor", "está por venir."),
            Fv("p14", "Celebrar juntos", "cada pequeño gran momento."),
            V("viejitos", "Quiero llegar", "a viejitos contigo."),
            Fv("st12", "Más Navidades", "con luces y abrazos."),
            V("hogar", "Contigo me siento", "en casa."),
            Fv("st15", "Mi meta", "es seguir a tu lado.")
          ],
          recompensa: "Cupón: una tarde para planear juntos nuestros sueños ✨"
        },
        {
          titulo: "Para Siempre", duracion: 80,
          descripcion: "Mi promesa para ti.",
          escenas: [
            V("siempre", "Contigo,", "siempre."),
            Fv("st03", "Muchos años más", "abrazados como esa primera noche."),
            V("kb03", "Te elijo hoy,", "mañana y siempre."),
            Fv("st01", "Gracias por estos 8 años,", "mi amor."),
            V("cuidar", "Quiero cuidarte", "toda la vida."),
            V("teamo", "Te amo, Luis.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-luis"), texto: "Yo di el visto bueno… y el papel principal fue tuyo para siempre, Luis." },
    { titulo: "Locaciones", img: fo("st02"), texto: "Una clínica, una fiesta muy fría, cascadas, paseos y todos los lugares que nos faltan." },
    { titulo: "Banda sonora", img: fo("st16"), texto: "Can't Help Falling in Love · Just the Way You Are · Lover · A Thousand Years" },
    { titulo: "Escenas eliminadas", img: fo("st14"), texto: "Los disgustitos de cada mes 🤭. Al final, siempre te vuelvo a elegir." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Qué recuerdas de aquella fiesta en la que hacía tanto frío?",
      "¿Cuál ha sido tu momento favorito en estos 8 años?",
      "¿Qué sueño te gustaría que cumpliéramos juntos?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Para Luis:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

De aquella fiesta recuerdas: ${r[1]}. Yo recuerdo el frío… y tus abrazos.

Tu momento favorito en estos 8 años: ${r[2]}. También lo guardo en mi corazón.

Y el sueño que quieres cumplir: ${r[3]}. Lo cumpliremos juntos.

${P.mensajeFinal}

Con amor,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Luis"],
    ["Dirección", "Quien te ama"],
    ["Visto bueno", "Quien te ama 🤭"],
    ["Guion", "8 años de nuestra historia real"],
    ["Banda sonora", "Can't Help Falling in Love · Just the Way You Are · Lover · A Thousand Years"],
    ["Locaciones", "Una clínica, una fiesta muy fría y cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Calefacción", "Tus abrazos"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Luis, por estos 8 años."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Luis. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… nos quedan muchos años más juntos.",
    anuncio: "Temporada 9",
    subtitulo: "Más abrazos, más aventuras, más amor. ✨",
    sorpresa: "Feliz aniversario, Luis. Te amo ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
