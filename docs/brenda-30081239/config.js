window.TDN = (() => {
  const foto = n => `assets/fotos/foto-${n}.webp`;
  const P = {
    nombreA: 'Tu cómplice', nombreB: 'Brenda', apodos: ['Bren', 'Brenda'], apodo: 'Bren',
    fechaInicio: '', fechaCodigo: '', anioInicio: 2026, anios: 0,
    ciudad: '', primeraCita: '', viajes: [], dificiles: [], gustosB: [],
    suenos: ['Seguir conociéndonos', 'Sumar risas', 'Escribir nuevos capítulos'],
    mensajeFinal: 'Bren, gracias por las pláticas que hacen desaparecer el reloj, por las risas y por esa química que no necesita explicación. Quiero seguir descubriendo contigo todo lo bonito que viene. Lo mejor apenas empieza. Spoiler: no pienso saltarme ni un solo capítulo contigo.'
  };
  const F = { hero: foto(4), perfilB: foto(1), perfilPareja: foto(4),
    t0: foto(1), t1: foto(2), t2: foto(3), t3: foto(4), t4: foto(5), t5: foto(6), t6: foto(7), t7: foto(7),
    final: foto(7), puzzle: foto(4), postCreditos: foto(7) };
  const tracks = [
    ['assets/audio/avicii.mp3', 'Waiting For Love — Avicii'],
    ['assets/audio/bryan.mp3', 'When You Love Someone (Classic Version) — Bryan Adams'],
    ['assets/audio/guns.mp3', "November Rain — Guns N’ Roses"]
  ];
  const sound = i => ({ musica: tracks[i][0], cancion: tracks[i][1] });
  const ep = (n, titulo, descripcion, lineas, clip, otras, i) => ({
    titulo, descripcion, duracion: 70, imagen: foto(n), ...sound(i),
    escenas: [ { img: foto(n), texto: lineas },
      { img: `assets/video/${clip}.mp4`, poster: `assets/fotos/ambiente-${clip}.webp`, texto: otras } ]
  });
  const movie = (num, titulo, sinopsis, episodio, i) => ({
    num, tipo: 'pelicula', titulo, anio: 2026, clasificacion: 'TP', imagen: episodio.imagen,
    top10: true, sinopsis, ...sound(i),
    creditos: [['Para', 'Brenda'], ['Guion', 'Una conexión que apenas empieza'], ['Ambientación', 'Imágenes simbólicas; no representan recuerdos personales']],
    episodios: [episodio]
  });
  const temporadas = [
    movie(0, 'El destino ya sabía',
      'Dos personas y una conexión que parece tener su propio guion. A veces, el comienzo es la parte más bonita.',
      ep(8, 'El destino ya sabía', 'Una historia que apenas empieza.',
        ['Hay encuentros que parecen traer su propia señal.', 'Como si el destino ya hubiera dejado una pista.'],
        'encuentro', ['No necesito adelantarme al final.', 'Me gusta descubrir este comienzo contigo, Bren.'], 0), 0),
    movie(1, 'Se nos borró el reloj',
      'Hay pláticas que no se miden en minutos: se miden en ganas de seguir. Y contigo siempre queda algo bonito por decir.',
      ep(2, 'Se nos borró el reloj', 'Cuando conversar se vuelve el mejor plan.',
        ['Entre una palabra y otra, el reloj pierde importancia.', 'Contigo, una plática siempre invita a otra.'],
        'mensaje', ['Me gusta esta forma de encontrarnos en lo que decimos.', 'Y todas las conversaciones que todavía nos esperan.'], 1), 1),
    movie(2, 'Risas de madrugada',
      'Una comedia romántica con la mejor química: esa que convierte una conversación en una sonrisa que se queda.',
      ep(3, 'Risas de madrugada', 'Una sonrisa y ganas de seguir aquí.',
        ['Hay risas que hacen más bonita la madrugada.', 'Y una complicidad que no necesita ensayar.'],
        'risas', ['Gracias por ese lado ligero y bonito de nosotros.', 'Ojalá sigamos sumando motivos para reír.'], 0), 0),
    movie(3, 'Pura química',
      'Lo que se siente no siempre necesita una explicación. A veces basta con querer quedarse un capítulo más.',
      ep(4, 'Pura química', 'Una conexión imposible de disimular.',
        ['Hay una química que no hace falta explicar.', 'Se nota en las ganas de seguir conociéndote.'],
        'baile', ['No quiero saltarme el comienzo ni correr al desenlace.', 'Quiero disfrutar cada capítulo contigo.'], 2), 2),
    { num: 4, tipo: 'serie', titulo: 'Lo Mejor Apenas Empieza', anio: 2026, clasificacion: 'TP',
      imagen: foto(5), top10: true, ...sound(1),
      sinopsis: 'Temporada 1 · Romance, Risas y Pura Química. Tres episodios para celebrar el presente e imaginar lo bonito que viene.',
      creditos: [['Protagonista', 'Brenda'], ['Próximos capítulos', 'Por escribir juntos'], ['Ambientación', 'Escenas simbólicas de uso permitido']],
      episodios: [
        ep(5, 'Qué bonito coincidir', '100% de coincidencia, muchas ganas de seguir.',
          ['Bren, qué bonito encontrar una conexión así.', 'De esas que invitan a seguir descubriendo a la otra persona.'],
          'cotidiano', ['Me gusta lo que estamos empezando.', 'Y quiero cuidarlo con atención, risas y cariño.'], 1),
        ep(6, 'Gracias por esta química', 'Una dedicatoria para lo que se siente hoy.',
          ['Gracias por las pláticas en las que se borra el reloj.', 'Y por esas risas que hacen que todo se sienta más cerca.'],
          'cafe', ['No hace falta un guion perfecto para disfrutar esto.', 'Solo ganas de seguir escribiéndolo contigo.'], 0),
        ep(7, 'No me salto ni un capítulo', 'Los próximos episodios son una invitación.',
          ['Mi deseo es seguir conociéndote, sin prisas.', 'Sumar conversaciones, risas y momentos que se sientan nuestros.'],
          'atardecer', ['Lo mejor apenas empieza, Bren.', 'Spoiler: no pienso saltarme ni un solo capítulo contigo.'], 2)
      ]
    }
  ];
  // La foto anterior del primer título pasa a la segunda película.
  const segunda = temporadas[1].episodios[0];
  const frases = segunda.escenas[0].texto;
  segunda.escenas[0].texto = [frases[0]];
  segunda.escenas.splice(1, 0, { img: foto(1), texto: [frases[1]] });
  return {
    pareja: P, fotos: F, temporadas, arcades: ['memory'],
    media: { intro: '', temporadas: tracks.map(x=>x[0]), canciones: tracks.map(x=>x[1]), musica: '',
      videoFinal: 'assets/video/montaje.mp4', audioRemitente: '' },
    acceso: { demo: false, password: 'brenda', pistaPassword: 'El nombre de la protagonista, en minúsculas.', estreno: '' },
    notificacion: { whatsapp: '525583551768', email: '', endpoint: '' },
    sitio: {
      url: 'https://streaming-us-4.rotfstudio.com/brenda-30081239/', titulo: 'Lo Mejor Apenas Empieza',
      coincidencia: 100, clasificacion: 'TP', clasificacionTexto: 'Romance, Risas y Pura Química',
      heroTag: 'TEMPORADA 1', heroTop: '100% de coincidencia · 2026',
      sinopsis: 'Dos personas a las que el destino ya les había avisado que iban a encontrarse. Entre pláticas en las que se borra el reloj, risas de madrugada y una conexión imposible de disimular, descubren que lo más bonito apenas está comenzando. Spoiler: no pienso saltarme ni un solo capítulo contigo, Bren.',
      generos: ['Romance', 'Risas', 'Pura Química'], filaRecomendada: 'Pura química',
      estrenoTexto: '4 películas · 1 serie de 3 episodios · Un memorama para Brenda'
    },
    extras: [
      { titulo: 'El guion', img: foto(2), texto: 'Un comienzo que merece disfrutarse sin adelantar capítulos.' },
      { titulo: 'La complicidad', img: foto(3), texto: 'Pláticas sin reloj, risas de madrugada y pura química.' },
      { titulo: 'Próximamente', img: foto(7), texto: 'Nuestro deseo: seguir descubriendo lo bonito que viene, sin prisas.' }
    ],
    final: {
      titulo: 'El próximo capítulo lo escribes tú', imagen: foto(7),
      sinopsis: 'Un cierre para esta dedicatoria y una invitación a imaginar lo que sigue.',
      preguntas: ['¿Qué título te hizo sonreír más?', '¿Qué te gusta de esta conexión?', '¿De qué te gustaría que platicáramos sin mirar el reloj?', '¿Qué te gustaría vivir en los próximos capítulos?', '¿Qué mensaje quieres dejar para esta historia?'],
      carta: r => `Bren:\n\nLo mejor apenas empieza.\n\nTu título favorito: ${r[0]}.\nLo que te gusta de esta conexión: ${r[1]}.\nUna conversación pendiente: ${r[2]}.\nTus deseos para lo que viene: ${r[3]}.\nTu mensaje: ${r[4]}.\n\n${P.mensajeFinal}\n\nCon cariño, para ti.`
    },
    creditos: [['Dedicado a', 'Brenda'], ['Título original', 'Lo Mejor Apenas Empieza'], ['Temporada', '1 · 2026'], ['Géneros', 'Romance, Risas y Pura Química'], ['Banda sonora', tracks.map(x=>x[1]).join(' · ')], ['Fotografías', 'Material proporcionado para esta dedicatoria'], ['Ambientación', 'Mixkit · Clips simbólicos de uso permitido'], ['Continuará', 'Sin saltarnos ni un capítulo']],
    postCreditos: { imagen: foto(7), etiqueta: 'CONTINUARÁ', texto: 'Bren, lo mejor apenas empieza.', anuncio: 'El siguiente capítulo', subtitulo: 'Por escribir, contigo.', sorpresa: 'Sin adelantar el final. Disfrutando el comienzo.' }
  };
})();
