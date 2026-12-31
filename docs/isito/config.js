/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Isito
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a (ella, "Quien te ama"). Recibe: Isito. Sin aniversario ni historia.
   Contraseña: isito.
   29 fotos del cliente (cada una una sola vez en las escenas) + fotos de relleno de Unsplash
   (licencia Unsplash) + videos de relleno de Mixkit (licencia Mixkit). Sin animaciones generadas.
   Die With A Smile (Lady Gaga y Bruno Mars, canción del cliente) y canciones del proyecto original,
   desde su clímax: Can't Help Falling in Love (Elvis Presley), Lover (Taylor Swift) y A Thousand Years (Christina Perri).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Isito",
    apodos: ["Isito", "mi amor"],
    fechaInicio: "",
    aniosManual: 0,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Die With A Smile",
    artista: "Lady Gaga y Bruno Mars",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus abrazos", "Tu forma de hacerme reír"],
    suenos: ["Seguir conociendo pueblos y playas juntos", "Muchas Navidades más a tu lado", "Envejecer juntos, tomados de la mano"],
    mensajeFinal: "Isito, gracias por cada viaje, cada risa, cada abrazo y cada día a tu lado. Gracias por acompañarme, por apoyarme en cada meta y por hacerme sentir en casa donde sea que estemos. Eres mi compañero de aventuras, mi orgullo y mi lugar favorito. Quiero seguir recorriendo el mundo contigo, celebrar muchas Navidades más y llegar a viejitos tomados de la mano. Te amo con todo mi corazón. ❤"
  };
  P.anioInicio = new Date().getFullYear();
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-isito"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p10"), t1: fo("p14"), t2: fo("p30"),
    t3: fo("p20"), t4: fo("p18"), t5: fo("p08"),
    t6: fo("p04"), t7: fo("p26"),
    final: fo("p05"),
    puzzle: fo("p19"),
    puzzle2: "",
    postCreditos: fo("st24")
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/sonrisa.mp3",
      "assets/audio/falling.mp3",
      "assets/audio/lover.mp3",
      "assets/audio/thousand.mp3",
      "assets/audio/sonrisa2.mp3"
    ],
    canciones: [
      "Die With A Smile · Lady Gaga y Bruno Mars",
      "Can't Help Falling in Love · Elvis Presley",
      "Lover · Taylor Swift",
      "A Thousand Years · Christina Perri",
      "Die With A Smile · Lady Gaga y Bruno Mars"
    ],
    musica: "",
    videoFinal: "assets/video/v/vid-ocaso.mp4?v=1",
    audioRemitente: ""
  };

/* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "isito",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "527774587908", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Pueblos mágicos, playas, atardeceres, risas y luces de Navidad. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Isito.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Aventura", "Basada en una historia real"],
    filaRecomendada: "Para Isito, con todo mi amor"
  };

/* 5. PELÍCULAS Y SERIES */
  // V(n): video de relleno en assets/video/v/ · Fv(n): foto completa en assets/fotos/o/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/o/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Didier"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Si el Mundo Se Acabara", anio: 2026, clasificacion: "TP",
      imagen: fo("p10"), ...son(0), top10: true,
      sinopsis: "Si el mundo se acabara mañana, yo querría estar a tu lado. Selfies, risas y abrazos de dos que se eligen todos los días.",
      creditos: cred(["Guion", "Nuestra historia real"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Si el Mundo Se Acabara", duracion: 110, imagen: fo("p10"),
        descripcion: "Contigo, hasta el último día.",
        escenas: [
          Fv("st23", "Isito,", "esta es nuestra historia."),
          Fv("p10", "Si el mundo se acabara mañana,", "yo querría estar a tu lado."),
          Fv("p05", "Contigo cualquier lugar", "se vuelve mi lugar favorito."),
          Fv("p08", "Tu sonrisa", "me alegra cualquier día."),
          V("vid-abrazo", "Tus abrazos", "son mi hogar."),
          Fv("p16", "Contigo hasta un día normal", "se vuelve especial."),
          Fv("p03", "Mismo estilo,", "mismo corazón 🤘."),
          Fv("p25", "Tú y yo,", "el mejor equipo."),
          Fv("p24", "En las buenas, en las malas", "y en cada partido."),
          Fv("p28", "Contigo hasta la película más larga", "se me hace corta."),
          Fv("st09", "Y si tuviera que elegir otra vez,", "te elegiría a ti.")
        ],
        recompensa: "Cupón: una tarde de cine con palomitas, tú eliges la película 🍿❤"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Pueblos Mágicos", anio: 2026, clasificacion: "TP",
      imagen: fo("p14"), ...son(1), top10: true,
      sinopsis: "Taxco, Atlixco, Cholula y cada rincón que recorrimos de la mano. La magia no está en el lugar: está en ir contigo.",
      creditos: cred(["Guion", "Nuestros viajes"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Pueblos Mágicos", duracion: 110, imagen: fo("p14"),
        descripcion: "Cada rincón, contigo.",
        escenas: [
          Fv("st01", "Calles empedradas,", "iglesias y aventuras."),
          Fv("p26", "Contigo cada pueblo", "se vuelve mágico."),
          Fv("p14", "Entre flores y luces,", "tú eres lo más bonito."),
          Fv("st03", "Me encanta perderme contigo", "en cada callecita."),
          Fv("p17", "Noches de plática y paisaje,", "tú y yo."),
          Fv("p18", "Cholula, mi amor ❤", "(y de verdad lo eres)."),
          Fv("p19", "Atlixco", "se ve más bonito contigo."),
          Fv("st02", "Nos faltan muchos lugares", "por conocer."),
          Fv("p12", "Gracias por ser", "mi compañero de viaje."),
          Fv("p07", "A tu lado", "todo fluye."),
          Fv("p15", "Y desde aquí arriba lo digo:", "no puedo evitar enamorarme de ti.")
        ],
        recompensa: "Cupón: un nuevo pueblo mágico juntos, tú eliges cuál 🗺️"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Sol, Mar y Tú", anio: 2026, clasificacion: "TP",
      imagen: fo("p30"), ...son(2), top10: true,
      sinopsis: "Paseos en lancha, arena, mar y atardeceres. Nada se compara con el sol cuando estás tú.",
      creditos: cred(["Guion", "Nuestras escapadas al mar"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Sol, Mar y Tú", duracion: 110, imagen: fo("p30"),
        descripcion: "Tú, yo y el mar.",
        escenas: [
          V("vid-playa", "Tú, yo", "y el mar."),
          Fv("p01", "Paseo en lancha,", "viento en la cara y tú a mi lado."),
          Fv("p11", "Arena, sol", "y tu sonrisa."),
          Fv("st14", "Cada escapada contigo", "es un recuerdo para siempre."),
          Fv("p29", "Frente al mar", "te abrazo y el mundo se detiene."),
          Fv("p09", "Luces de colores,", "corazón contento."),
          Fv("p04", "Contigo hasta con un tigre", "me siento valiente 🐯."),
          Fv("st11", "Quiero muchas tardes así,", "contigo."),
          V("vid-sol", "Ningún atardecer", "brilla como tú."),
          Fv("p30", "Y así quiero ver todos los atardeceres:", "a tu lado.")
        ],
        recompensa: "Cupón: una escapada a la playa para ver el atardecer 🌅"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Mil Años Más", anio: 2026, clasificacion: "TP",
      imagen: fo("p27"), ...son(3), top10: true,
      sinopsis: "Lo que mi corazón quiere decirte: gracias, te admiro y te amo. Y quiero mil años más contigo.",
      creditos: cred(["Guion", "Mi carta para ti"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Mil Años Más", duracion: 110, imagen: fo("p27"),
        descripcion: "Mi carta para ti.",
        escenas: [
          Fv("st21", "Isito, quiero decirte algo", "con todo mi corazón:"),
          Fv("st15", "Gracias", "por llegar a mi vida."),
          Fv("p27", "Gracias por estar en cada logro", "y celebrar conmigo cada meta."),
          Fv("st18", "Contigo aprendí que los sueños", "se cumplen mejor de a dos."),
          Fv("st20", "Gracias por tu paciencia,", "tu cariño y tus risas."),
          V("vid-manos2", "Gracias por tomar mi mano", "en las buenas y en las malas."),
          Fv("p06", "Admiro al hombre", "que eres."),
          Fv("st22", "Eres mi compañero,", "mi orgullo y mi amor."),
          Fv("st17", "Y lo que siento por ti", "crece cada día."),
          V("vid-ocaso", "Te amo,", "y te amaré mil años más.")
        ],
        recompensa: "Cupón: una cena romántica, tú eliges el lugar 🥂"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Para Siempre", anio: 2026, clasificacion: "TP",
      imagen: fo("p20"), ...son(4), top10: true,
      sinopsis: "Luces de Navidad, nuestros sueños y la promesa de seguir juntos. En 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Luces de Navidad", duracion: 80, imagen: fo("p20"),
          descripcion: "La época más bonita, a tu lado.",
          escenas: [
            V("vid-esferas", "La época más bonita", "del año…"),
            Fv("p20", "es más bonita", "contigo."),
            Fv("p02", "Pijamas iguales", "y el corazón calientito."),
            Fv("p21", "Entre esferas y luces,", "eres mi mejor regalo."),
            Fv("p22", "Contigo hasta la Navidad", "tiene más magia."),
            Fv("p23", "Vueltas, risas", "y tú."),
            Fv("st08", "Quiero muchas Navidades más", "a tu lado."),
            V("vid-arbol", "Feliz Navidad,", "mi amor.")
          ],
          recompensa: "Cupón: una noche para ver luces de Navidad juntos 🎄"
        },
        {
          titulo: "Nuestros Sueños", duracion: 80, imagen: fo("st16"),
          descripcion: "Todo lo que nos falta por vivir.",
          escenas: [
            V("vid-paseo", "Nuestros sueños", "tienen tu nombre."),
            Fv("st06", "Más risas,", "más abrazos."),
            Fv("st07", "Más caminos de luces", "por recorrer juntos."),
            Fv("st16", "Seguir creciendo", "de la mano."),
            Fv("st19", "Celebrar cada meta", "como un equipo."),
            Fv("st10", "Y bailar contigo", "aunque no haya música.")
          ],
          recompensa: "Cupón: escribamos juntos nuestra lista de sueños ✨"
        },
        {
          titulo: "Para Siempre", duracion: 80, imagen: fo("st12"),
          descripcion: "Mi promesa para ti.",
          escenas: [
            V("vid-caminar", "Lo mejor", "está por venir."),
            Fv("st13", "Quiero llegar a viejitos", "tomados de la mano."),
            Fv("st12", "Te elijo hoy,", "mañana y siempre."),
            V("vid-estrellas", "Gracias por todo,", "mi amor."),
            Fv("st24", "Te amo, Isito.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-isito"), texto: "Para el papel principal solo había un candidato: tú, Isito." },
    { titulo: "Locaciones", img: fo("st01"), texto: "Taxco, Atlixco, Cholula, el mar, paseos en lancha y luces de Navidad." },
    { titulo: "Banda sonora", img: fo("st23"), texto: "Die With A Smile · Can't Help Falling in Love · Lover · A Thousand Years" },
    { titulo: "Escenas eliminadas", img: fo("st09"), texto: "Las mil selfies que tomamos hasta que salió la buena 🤭." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál ha sido tu viaje favorito conmigo?",
      "¿A qué lugar te gustaría que fuéramos juntos?",
      "¿Qué sueño te gustaría que cumpliéramos juntos?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Para Isito:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu viaje favorito conmigo: ${r[1]}. También lo guardo en mi corazón.

Quieres que vayamos a: ${r[2]}. Ahí nos vemos, de la mano.

Y el sueño que quieres cumplir: ${r[3]}. Lo cumpliremos juntos.

${P.mensajeFinal}

Con amor,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Isito"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Nuestra historia real"],
    ["Banda sonora", "Die With A Smile · Can't Help Falling in Love · Lover · A Thousand Years"],
    ["Locaciones", "Pueblos mágicos, playas, lanchas y cada lugar donde fuimos felices"],
    ["Vestuario", "Nuestras pijamas y suéteres navideños iguales 🎄"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Los atardeceres y las luces de Navidad"],
    ["Dobles de riesgo", "Ninguno. Ni con el tigre 🐯."],
    ["Agradecimientos especiales", "A ti, Isito, por cada día a mi lado."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Isito. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… nos quedan muchos caminos por recorrer.",
    anuncio: "Próxima temporada",
    subtitulo: "Más viajes, más Navidades, más amor. ✨",
    sorpresa: "Te amo, Isito ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
