// ✏️  EDITA ESTE ARCHIVO
// Aquí vive TODO el contenido del portafolio. Para cambiar textos, proyectos,
// juegos, redes, música o lenguajes no necesitas tocar ningún otro archivo.
//
// Imágenes: guárdalas dentro de la carpeta /assets y escribe la ruta, por ejemplo
// "assets/foto.jpg" o "assets/proyectos/mi-app.png".
// Colores: usa formato hexadecimal, por ejemplo "#40c4ff".

export const contenido = {
  nombre: 'Gerson Pérez Menchú',
  titulo: 'Flutter developer · hago apps',
  estado: 'Abierto a nuevos proyectos', // pon '' para ocultarlo

  // Tu foto es el FONDO DE PANTALLA del monitor (horizontal se ve mejor, ~1600x900).
  foto: 'assets/foto.jpg',
  // Foto cuadrada de tu cara para el círculo del modal "Sobre mí" (si la quitas, usa "foto").
  fotoPerfil: 'assets/perfil.jpg',
  // Qué parte de la foto se ve en el monitor: x 0 = izquierda, 1 = derecha; y 0 = arriba, 1 = abajo.
  // Las apps van a la derecha y tu nombre abajo a la izquierda; mueve esto si te tapan la cara.
  fondoEnfoque: { x: 0.5, y: 0.1 },

  // 👋 Se abre al tocar tu nombre en el monitor
  sobreMi: {
    bio:
      'Cuéntale a la gente quién eres en 2 o 3 frases: de dónde eres, qué te emociona construir y cómo llegaste a programar.\n\n' +
      'Un segundo párrafo puede hablar de lo que buscas ahora o de algo que te haga único.',
    datos: { 'De': 'Ciudad, País', 'Hago': 'Apps móviles', 'Café al día': '☕☕☕' },
    ahora: {
      'Aprendiendo': 'Animaciones 3D en la web',
      'Escuchando': 'Tu canción del momento',
      'Jugando': 'Tu juego del momento',
    },
    gustos: ['Videojuegos', 'Música', 'Café', 'Tecnología'],
    enlaces: [
      { texto: 'Escríbeme', url: 'mailto:tu@correo.com' },
      // { texto: 'Descargar CV', url: 'assets/cv.pdf' },
    ],
  },

  // 🖥️ Monitor principal: cada proyecto es un ícono. Al tocarlo se abre su ficha.
  proyectos: [
    {
      id: 'proyecto-1',
      nombre: 'Proyecto 1',
      emoji: '🚀',                 // se usa si no pones "icono"
      icono: '',                   // opcional: 'assets/proyectos/proyecto-1.png'
      color: '#5b8cff',
      resumen: 'Una frase que explique qué hace y para quién es.',
      descripcion:
        'Cuenta la historia: qué problema resolvía, qué hiciste tú y qué aprendiste.\n\n' +
        'Puedes escribir varios párrafos separándolos con una línea en blanco.',
      tecnologias: ['Flutter', 'Dart', 'Firebase'],
      // Agrega aquí los datos que quieras, con el nombre que quieras:
      datos: { 'Año': '2025', 'Rol': 'Desarrollo completo', 'Plataformas': 'Android · iOS' },
      capturas: [],                // ['assets/proyectos/p1-1.png', 'assets/proyectos/p1-2.png']
      enlaces: [
        { texto: 'Ver código', url: 'https://github.com/' },
      ],
    },
    {
      id: 'proyecto-2',
      nombre: 'Proyecto 2',
      emoji: '🛒',
      color: '#ff7a59',
      resumen: 'Resumen corto del proyecto 2.',
      descripcion: 'Descripción más larga del proyecto 2.',
      tecnologias: ['Flutter', 'REST API'],
      datos: { 'Año': '2024', 'Estado': 'En la tienda' },
      enlaces: [],
    },
    {
      id: 'proyecto-3',
      nombre: 'Proyecto 3',
      emoji: '📊',
      color: '#2ecc9a',
      resumen: 'Resumen corto del proyecto 3.',
      tecnologias: ['Flutter', 'Supabase'],
      datos: { 'Año': '2024' },
    },
    {
      id: 'proyecto-4',
      nombre: 'Proyecto 4',
      emoji: '🎯',
      color: '#b06bff',
      resumen: 'Resumen corto del proyecto 4.',
      tecnologias: ['Dart'],
    },
    {
      id: 'proyecto-5',
      nombre: 'Proyecto 5',
      emoji: '💬',
      color: '#ffc542',
      resumen: 'Resumen corto del proyecto 5.',
      tecnologias: ['Flutter'],
    },
  ],

  // 🎮 Consola y control
  juegos: [
    { nombre: 'Juego favorito 1', plataforma: 'Consola', nota: 'Por qué te gusta, en una frase.', emoji: '🗡️', color: '#5b3df5', portada: '' },
    { nombre: 'Juego favorito 2', plataforma: 'Consola', nota: 'Las horas que le has metido.', emoji: '🏎️', color: '#e0412f' },
    { nombre: 'Juego favorito 3', plataforma: 'PC', nota: 'Con quién lo juegas.', emoji: '⚽', color: '#1f9d55' },
    { nombre: 'Juego favorito 4', plataforma: 'Móvil', nota: 'El que juegas en los builds lentos.', emoji: '👾', color: '#f59e0b' },
  ],

  // 📱 Teléfono en el trípode (las primeras 7 salen en su pantalla)
  // tipo:        agrupa las tarjetas (Profesional, Técnico, Personal…)
  // descripcion: una frase corta sobre lo que publicas ahí
  // icono:       ícono de la red en assets/redes (si no hay, se usa "emoji")
  // avatar:      foto redonda que sale en la vista previa (si no hay, sale el ícono)
  // preview:     opcional, una captura de tu perfil (ej. 'assets/redes/preview-github.jpg')
  //              reemplaza el dibujo de la vista previa
  redes: [
    {
      nombre: 'GitHub', tipo: 'Profesional', usuario: '@GersonD12',
      url: 'https://github.com/GersonD12',
      descripcion: 'Mi código: apps en Flutter, experimentos y proyectos personales.',
      icono: 'assets/redes/github.svg', avatar: 'assets/perfil.jpg', emoji: '🐙', color: '#30363d',
    },
    {
      nombre: 'LinkedIn', tipo: 'Profesional', usuario: 'Gerson Pérez Menchú',
      url: 'https://www.linkedin.com/in/gerson-p%C3%A9rez-mench%C3%BA-290188347/',
      descripcion: 'Mi perfil profesional: experiencia, estudios y proyectos.',
      icono: 'assets/redes/linkedin.svg', avatar: 'assets/perfil.jpg', emoji: 'in', color: '#0a66c2',
    },
    {
      nombre: 'YouTube', tipo: 'Técnico', usuario: '@dreamlab7-7',
      url: 'https://www.youtube.com/@dreamlab7-7',
      descripcion: 'Videos técnicos: programación, tecnología y lo que voy aprendiendo.',
      icono: 'assets/redes/youtube.svg', emoji: '▶️', color: '#e62117',
    },
    {
      nombre: 'Instagram', tipo: 'Técnico', usuario: '@dream_labgt',
      url: 'https://www.instagram.com/dream_labgt/',
      descripcion: 'Tecnología en formato corto: tips y avances de mis proyectos.',
      icono: 'assets/redes/instagram.svg', emoji: '📸', color: '#d6249f',
    },
    {
      nombre: 'TikTok', tipo: 'Técnico', usuario: '@dreamlab77',
      url: 'https://www.tiktok.com/@dreamlab77',
      descripcion: 'Clips rápidos de tecnología y programación.',
      icono: 'assets/redes/tiktok.svg', emoji: '🎵', color: '#ee1d52',
    },
    {
      nombre: 'YouTube', tipo: 'Personal', usuario: '@gersonp.m9474',
      url: 'https://www.youtube.com/@gersonp.m9474',
      descripcion: 'Mi canal personal: lo que me gusta fuera del código.',
      icono: 'assets/redes/youtube.svg', avatar: 'assets/perfil.jpg', emoji: '▶️', color: '#e62117',
    },
    {
      nombre: 'Instagram', tipo: 'Personal', usuario: '@davidhttps200',
      url: 'https://www.instagram.com/davidhttps200/',
      descripcion: 'Mi día a día: fotos y momentos fuera de la pantalla.',
      icono: 'assets/redes/instagram.svg', avatar: 'assets/perfil.jpg', emoji: '📸', color: '#d6249f',
    },
  ],

  // 🎧 Audífonos
  musica: {
    // Pega el link de una playlist, álbum o canción de Spotify (o deja '').
    // Ej: 'https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M'
    playlist: '',
    artistas: ['Artista 1', 'Artista 2', 'Artista 3', 'Artista 4'],
    canciones: [
      { titulo: 'Canción 1', artista: 'Artista 1', url: '' },
      { titulo: 'Canción 2', artista: 'Artista 2', url: '' },
      { titulo: 'Canción 3', artista: 'Artista 3', url: '' },
    ],
  },

  // ⌨️ Teclado. "nivel" va de 0 a 100.
  lenguajes: [
    { nombre: 'Dart', nivel: 90, experiencia: '4 años', color: '#40c4ff' },
    { nombre: 'JavaScript', nivel: 70, experiencia: '3 años', color: '#f7df1e' },
    { nombre: 'TypeScript', nivel: 55, experiencia: '2 años', color: '#3178c6' },
    { nombre: 'Python', nivel: 50, experiencia: '2 años', color: '#ffd43b' },
    { nombre: 'SQL', nivel: 60, experiencia: '3 años', color: '#e38c00' },
    { nombre: 'HTML / CSS', nivel: 75, experiencia: '4 años', color: '#e44d26' },
  ],

  // 🥚 Mensajitos al tocar objetos "decorativos". Cámbialos a tu estilo.
  curiosidades: {
    raton: '🖱️ Clic, clic. Sí, funciona.',
    telefono: '📵 Modo no molestar: estoy programando.',
    tablet: '📝 Aquí boceto las apps antes de programarlas.',
    monitor2: '🐛 Aquí es donde pasa la magia (y los bugs).',
    repisa: '🔑 Si no encuentro mis llaves, están aquí.',
    tela: '🧵 Tejido típico. Le da el toque de casa al escritorio.',
  },
};
