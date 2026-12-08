// ✏️  EDITA ESTE ARCHIVO
// Aquí vive TODO el contenido del portafolio. Para cambiar textos, proyectos,
// juegos, redes, música o tecnologías no necesitas tocar ningún otro archivo.
//
// Imágenes: guárdalas dentro de la carpeta /assets y escribe la ruta, por ejemplo
// "assets/foto.jpg" o "assets/proyectos/mi-app.png".
// Colores: usa formato hexadecimal, por ejemplo "#40c4ff".
//
// 📄 Bloques "cv": metadatos que NO se ven en la página; marcan qué tan importante
//   es cada cosa para tu currículum.
//   impacto: 3 = alto, 2 = medio, 1 = bajo (lo decides tú).
//   inicio / fin: 'AAAA-MM' (o 'AAAA'). fin: null = sigue activo.
//                 "Reciente" se calcula solo: activo o terminado hace menos de 2 años.
//                 Si faltan las dos fechas, no cuenta como reciente hasta que las completes.
//   logros: viñetas cortas, con números si los hay, listas para el CV.
// 💭 aprendizaje: lo que aprendiste con ese proyecto o experiencia, en primera persona.
//   Se muestra en el portafolio como "Lo que aprendí", antes de la historia
//   (si lo dejas en '', no aparece).
// Las reglas para armar el CV están en cv/FORMATO.md.

export const contenido = {
  nombre: 'Gerson Pérez Menchú',
  titulo: 'Desarrollador de software · apps y web',
  estado: 'Abierto a nuevos proyectos', // pon '' para ocultarlo

  // Tu foto es el FONDO DE PANTALLA del monitor (horizontal se ve mejor, ~1600x900).
  foto: 'assets/foto.jpg',
  // Foto cuadrada de tu cara para el círculo del modal "Sobre mí" (si la quitas, usa "foto").
  fotoPerfil: 'assets/perfil.jpg',
  // Qué parte de la foto se ve en el monitor: x 0 = izquierda, 1 = derecha; y 0 = arriba, 1 = abajo.
  // Las apps van a la derecha y tu nombre abajo a la izquierda; mueve esto si te tapan la cara.
  fondoEnfoque: { x: 0.5, y: 0.1 },

  // 📄 Datos generales del CV (no se muestran en el portafolio).
  // Sin teléfono ni datos sensibles: este repositorio es público.
  cv: {
    titular: 'Desarrollador de software | Flutter · Node.js · React · Firebase',
    ubicacion: 'Totonicapán, Guatemala',
    correo: 'gersonperez715@gmail.com',
    enlaces: [
      { texto: 'LinkedIn', url: 'https://www.linkedin.com/in/gerson-p-m-290188347/' },
      { texto: 'Portafolio', url: 'https://gersond12.github.io/' },
      { texto: 'Calet en Google Play', url: 'https://play.google.com/store/apps/details?id=com.gersonpm.calet' },
      { texto: 'DreamLab en TikTok', url: 'https://www.tiktok.com/@dreamlab77' },
    ],
    perfil:
      'Ingeniero en Sistemas con más de 2 años de experiencia profesional desarrollando y optimizando soluciones web y móviles. ' +
      'Experiencia con Flutter, Node.js, React, Firebase, PostgreSQL, Azure SQL Database y Python; optimización de consultas, tiempos ' +
      'de carga e interfaces de aplicaciones de gestión. Conocimientos en arquitectura limpia, Scrum, Kanban y configuración de flujos de ' +
      'desarrollo asistidos por inteligencia artificial. Creador de Calet, red social móvil publicada con 800 usuarios registrados.',
    competencias: {
      'Tecnologías principales': 'Flutter, Dart, JavaScript, Node.js, NestJS, React, Next.js, Python y C#',
      'Bases de datos y cloud': 'PostgreSQL, Azure SQL Database, SQL Server, MySQL, MongoDB, Firebase, DigitalOcean y Azure (1 año)',
      'Firebase': 'Cloud Firestore, Authentication, Storage y Cloud Functions',
      'Herramientas': 'Visual Studio Code, Cursor, Claude, Claude Code y Codex',
      'Prácticas': 'Git, arquitectura limpia, optimización móvil, Scrum, Kanban, PRDs, gestión por hitos y desarrollo asistido por IA',
      'Idiomas': 'Español nativo e inglés A1 básico',
    },
  },

  // 👋 Se abre al tocar tu nombre en el monitor
  sobreMi: {
    bio:
      'Soy Ingeniero en Sistemas de Totonicapán, Guatemala. Desarrollo apps móviles y web con Flutter, Node.js, React y Firebase, ' +
      'y me gusta que lo que construyo cargue rápido y se sienta bien al usarlo.\n\n' +
      'Creé Calet, una red social móvil publicada en Google Play que ya tiene 800 usuarios registrados. ' +
      'Trabajo con arquitectura limpia, Scrum y flujos de desarrollo asistidos por inteligencia artificial.',
    datos: { 'De': 'Totonicapán, Guatemala', 'Estudié': 'Ing. en Sistemas', 'Hago': 'Apps móviles y web' },
    ahora: {
      'Aprendiendo': 'Higgsfield, para crear imágenes con IA: con ella rediseñé los íconos de Calet',
      'Escuchando': 'Música navideña tranquila: Frank Sinatra y Bing Crosby',
      'Jugando': 'GTA 6, me llama la atención cómo evolucionan los gráficos',
    },
    gustos: ['Crear cosas', 'Tecnología', 'Estar con mi familia', 'La naturaleza', 'Música clásica', 'Leer la Biblia', 'Otras culturas', 'Videojuegos', 'Conquistadores, con cariño'],
    enlaces: [
      { texto: 'Escríbeme', url: 'mailto:gersonperez715@gmail.com' },
      // { texto: 'Descargar CV', url: 'assets/cv.pdf' },
    ],
  },

  // 💼 Experiencia laboral: se muestra en "Mi trayectoria" (segundo monitor)
  experiencia: [
    {
      id: 'gran-karmel',
      puesto: 'Project Manager',
      lugar: 'Centro de Convenciones Gran Karmel',
      corto: 'Gran Karmel',        // versión corta para las teclas de Tecnologías
      resumen: 'Software administrativo a la medida para el centro de convenciones más grande del occidente de Guatemala.',
      tecnologias: ['Next.js', 'NestJS', 'DigitalOcean', 'GitHub', 'Claude Code', 'Kanban', 'PRDs'],
      aprendizaje:
        'Con mis amigos conseguimos un contrato para desarrollar el software administrativo del Centro de Convenciones ' +
        'Gran Karmel, y en este proyecto soy el PM: dirijo al equipo, delego las tareas, cuido que los requerimientos estén ' +
        'al día y coordino cómo usamos la inteligencia artificial. Motivé al equipo a trabajar con agentes de IA.\n\n' +
        'Aquí apliqué lo que aprendí guiando a mi compañero en Calet. Con la IA, las tareas ya no son como antes: son más ' +
        'conceptuales, apegadas a los requerimientos y con límites claros según lo que se quiere conseguir, en lugar de ' +
        'instrucciones tan específicas.\n\n' +
        'Somos 5 personas, y aprendí a valorar las fortalezas de cada uno. Al delegar, intento aprovecharlas: no hay un ' +
        'estándar que sirva para todos y a veces hay que ajustar cosas, pero al final se trata de sacar la mejor versión ' +
        'de cada uno.\n\n' +
        'Estoy aprendiendo que la IA acelera mucho el proceso, pero lo más importante sigue siendo entender lo que el ' +
        'negocio necesita y que el sistema le dé una buena experiencia al usuario. No me preocupo solo por cumplir el ' +
        'contrato: a veces, en la toma de requerimientos se olvidan cosas, y si no representan una gran carga, las hacemos ' +
        'aunque no estén en el contrato, para que al final el sistema de verdad le sirva a la empresa.',
      cv: {
        impacto: 3,
        inicio: '2026-09',         // ≈ hace unos 3 meses; entrega prevista: febrero de 2027
        fin: null,
        logros: [
          'Lidero como Project Manager a un equipo de 5 personas en el desarrollo de un software administrativo a la medida para el Centro de Convenciones Gran Karmel, el más grande del occidente de Guatemala.',
          'Coordino al equipo: delego tareas, doy seguimiento a los requerimientos y defino cómo se integra la IA en el flujo de desarrollo.',
          'Impulsé el uso de agentes de IA (Claude Code) en el equipo para acelerar el desarrollo sin perder de vista lo que el negocio necesita.',
          'Organizo el trabajo por hitos con Kanban y PRDs; el sistema se construye con Next.js, NestJS y DigitalOcean.',
        ],
      },
    },
    {
      id: 'cooperativa-salcaja',
      puesto: 'Desarrollador Junior',
      lugar: 'Cooperativa Salcajá',
      resumen: 'Soluciones web y móviles para gestiones internas y de clientes.',
      tecnologias: ['Node.js', 'React', 'Flutter', 'Firebase', 'Python', 'PostgreSQL', 'Azure SQL Database'],
      aprendizaje:
        'En la Cooperativa pasé de la universidad a un trabajo con tiempos de entrega y roles definidos. En la universidad ' +
        'ya había intentado organizar roles y manejar los proyectos con GitHub, y funcionó, pero aquí todo era más formal. ' +
        'Aprendí a trabajar a un ritmo, también cuando los proyectos se aceleraban.\n\n' +
        'Descubrí que programar no es lo más difícil: lo difícil es entender el requerimiento. Si estuviera claro desde el ' +
        'inicio, uno solo se pondría a programar, pero hay que entender a la persona y acompañarla en el proceso. Cuando la ' +
        'empresa adoptó la inteligencia artificial lo confirmé: con IA, tener claros los requerimientos y acompañarla bien ' +
        'es todavía más importante.\n\n' +
        'Trabajando con otros desarrolladores aprendí que uno siempre puede aportar y siempre puede aprender. Las reuniones ' +
        'a veces eran aburridas, pero entendí que son muy necesarias. Aquí también tuve mi primer acercamiento a las bases ' +
        'de datos no relacionales: venía de las relacionales y me tomé como reto entender cómo funcionan las colecciones y ' +
        'los nodos, para optimizar recursos, mejorar consultas y reforzar la seguridad.\n\n' +
        'Con los usuarios aprendí que siempre se van a confundir, aunque las cosas parezcan claras, así que mientras más ' +
        'claras mejor: con el color, la forma o una animación. También vi la importancia de controlar las versiones y de la ' +
        'arquitectura limpia. Moverme entre tantas tecnologías me encantó: cada una tiene sus peculiaridades y está hecha ' +
        'para casos diferentes, y la IA me ayudó a aprender más rápido.\n\n' +
        'También fue mi primer acercamiento a tecnologías como el reconocimiento facial y la validación de credenciales y ' +
        'del DPI. Ahí se me abrieron los ojos: todo es posible si hay un buen equipo y presupuesto. Los retos técnicos se ' +
        'van superando, todo se aprende y todo se puede hacer. Le perdí el miedo a aprender cosas nuevas; ya no pienso que ' +
        'una tecnología me va a tomar demasiado tiempo. La que necesite, para lo que la necesite, la aprendo y la uso, sin ' +
        'tanto misticismo.\n\n' +
        'Lo que más me llevé fue la alegría de ver a personas usando lo que hice, y las ganas de que más gente use mis ' +
        'productos. También me confirmó que las aplicaciones móviles son una parte muy importante de todo esto.',
      cv: {
        impacto: 3,
        inicio: '2025-04',
        fin: '2026-05',
        logros: [
          'Desarrollé y mantuve soluciones web y móviles para registrar, consultar y dar seguimiento a gestiones internas y relacionadas con clientes.',
          'Mejoré interfaces y experiencia de usuario en aplicaciones de gestión utilizadas en procesos operativos.',
          'Optimicé estructuras y consultas de bases de datos para obtener mejores tiempos de respuesta y reducir tiempos de carga.',
          'Implementé funcionalidades con Node.js, React, Flutter, Firebase, Python, PostgreSQL y Azure SQL Database.',
          'Participé en análisis, desarrollo, pruebas, corrección y mejora continua dentro de equipos de trabajo con Scrum.',
        ],
      },
    },
    {
      id: 'smash-innovation',
      puesto: 'Piloto',
      lugar: 'Smash Innovation',
      resumen: 'Prototipos tecnológicos con la Red Nacional de Grupos Gestores, la Unión Europea y estudiantes de la Universidad de Chile.',
      aprendizaje:
        'Smash Innovation fue un programa de la universidad, y lo tomé porque vi la oportunidad de aprender con negocios ' +
        'reales. Trabajamos con emprendedores de Quetzaltenango, junto a estudiantes de la Universidad de Chile.\n\n' +
        'Diseñamos un prototipo para una empresa que hace zapatos, para que pudiera llevar mejor su proceso. No era ' +
        'funcional y no llegó más lejos, porque el tiempo era corto y el objetivo del programa era otro: ayudar a los ' +
        'negocios a dirigir sus estrategias y aprender de sus errores. Nuestro aporte fue mostrarles que necesitaban una ' +
        'herramienta así, para que en el futuro pudieran contratar a alguien que la construyera.\n\n' +
        'Lo que más me dejó fue conocer otras culturas y ver que hay muchas más formas de pensar que las de aquí. Una idea, ' +
        'aunque sea muy pequeña, tal vez no funcione en un lugar, pero puede funcionar muy bien en otra parte del mundo.',
      cv: {
        impacto: 2,
        inicio: '2024-01',
        fin: '2024-03',
        logros: [
          'Desarrollo de prototipos tecnológicos junto a la Red Nacional de Grupos Gestores, la Unión Europea y estudiantes de la Universidad de Chile.',
          'Diseñé junto a mi equipo el prototipo de una herramienta para gestionar el proceso de producción de una empresa de calzado de Quetzaltenango.',
        ],
      },
    },
  ],

  // 🎓 Formación: se muestra en "Mi trayectoria" (segundo monitor)
  formacion: [
    {
      id: 'umes-sistemas',
      titulo: 'Ingeniería en Sistemas, Informática y Ciencias de la Computación',
      corto: 'Ing. en Sistemas · UMES',   // versión corta para la pantalla del monitor
      lugar: 'Universidad Mesoamericana, Quetzaltenango',
      aprendizaje:
        'Mi primer acercamiento a la programación fue en el bachillerato. Al principio no era tan bueno, pero con el tiempo ' +
        'y los ejercicios me di cuenta de que me gustaba. Fui a las Olimpiadas de Programación Avanzada de la universidad, ' +
        'quedé en segundo lugar, y ahí dije: esta es mi carrera.\n\n' +
        'Me preparé gracias a mis profesores, que me motivaron a estudiar, y a un ambiente de compañeros muy competitivos. ' +
        'Lo más difícil fue ganarle a mis propios pensamientos: al ver a tantas personas que decían ser muy buenas, aprendí ' +
        'a enfocarme en lo mío, a ser muy bueno en lo que creo y a no fijarme en los demás. Al final, el puesto no era lo ' +
        'que más importaba; lo importante fue llegar lejos.\n\n' +
        'En la carrera, lo más difícil fue llevar los cursos que no me gustaban y convivir con catedráticos de los que ' +
        'esperaba aprender algo y al final no fue así. La universidad tampoco se centra en el proceso de aprender ' +
        'tecnologías nuevas; eso lo tuve que aprender por mi cuenta.\n\n' +
        'Lo que me llevo es que lo técnico importa mucho, pero también lo que no tiene que ver con programación. Las cosas ' +
        'que a veces parecen aburridas son las que, con el tiempo, más valor van tomando.',
      cv: {
        impacto: 2,
        inicio: '2020',
        fin: '2024',
        logros: ['Becario y segundo lugar en las Olimpiadas de Programación Avanzada de la universidad.'],
      },
    },
  ],

  // 🖥️ Monitor principal: cada proyecto es un ícono. Al tocarlo se abre su ficha.
  proyectos: [
    {
      id: 'calet',
      nombre: 'Calet',
      emoji: '💬',                 // se usa si no pones "icono"
      icono: 'assets/proyectos/calet.webp',
      color: '#5b8cff',
      resumen: 'Red social para clubes de Conquistadores y Guías Mayores. 800 usuarios y más de 1,000 descargas.',
      descripcion:
        'Calet es una red social para clubes de Conquistadores y Guías Mayores de la Iglesia Adventista. ' +
        'Conecta a jóvenes de su club, de su país y de otras partes del mundo. La diseñé y desarrollé de principio a fin ' +
        'con Flutter y Firebase. Salió el 1 de abril de 2026 y ya tiene 800 usuarios registrados y más de 1,000 descargas en Google Play.\n\n' +
        'Tiene clubes y comunidades con publicaciones, perfiles con fotos, un sistema de tarjetas para conectar cuando el ' +
        'interés es mutuo, chat privado, códigos QR para conectar en campamentos y congresos, y notificaciones en tiempo real. ' +
        'Implementé la autenticación, los datos, las imágenes y el backend con Authentication, Firestore, Storage y Cloud ' +
        'Functions, con arquitectura limpia para que el proyecto pueda crecer.\n\n' +
        'También hice su landing page (calet.app), con enlaces que abren perfiles, actividades y publicaciones directo en la app, ' +
        'y un dashboard de administración en Next.js para dar seguimiento, moderar y banear usuarios, atender soporte y preguntas, y cuidar la seguridad.',
      tecnologias: ['Flutter', 'Dart', 'Firebase', 'Cloud Functions', 'Notificaciones push', 'Next.js', 'Arquitectura limpia'],
      // Agrega aquí los datos que quieras, con el nombre que quieras:
      datos: { 'Lanzamiento': 'Abril 2026', 'Usuarios': '800 registrados', 'Descargas': '1,000+ (Google Play)', 'Rol': 'Creador y dev principal', 'Equipo': 'Yo y un colaborador', 'Plataformas': 'Android · iOS' },
      capturas: [],                // ['assets/proyectos/calet-1.png', 'assets/proyectos/calet-2.png']
      enlaces: [
        { texto: 'calet.app', url: 'https://calet.app' },
        { texto: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.gersonpm.calet' },
        { texto: 'App Store', url: 'https://apps.apple.com/us/app/calet/id6761416439' },
      ],
      aprendizaje:
        'Lo más difícil no fue programar: fue perder el miedo a publicar. El papeleo de las tiendas, las esperas y los rechazos ' +
        'por documentos me frustraron, pero entendí que eran parte del camino para que Calet llegara a Android y a iOS. ' +
        'Lo saqué adelante con paciencia y enfoque, haciendo también lo que no me gustaba hacer. Y descubrí que no era tan ' +
        'complicado: cuando uno no ve el horizonte claro, todo parece más difícil de lo que es.\n\n' +
        'Con usuarios reales aprendí que no siempre reaccionan como uno espera y que hay que estar pendiente de lo que pasa. ' +
        'Las actualizaciones no les llegan a todos al mismo tiempo: aunque deje listas las actualizaciones forzadas, siempre ' +
        'hay quien sigue con la versión anterior, así que cada cambio tiene que convivir con lo que ya existe.\n\n' +
        'Calet también fue donde aprendí a planificar: organizar el proyecto más allá de la arquitectura y trabajar con IA ' +
        'de forma ordenada, configurándola para que entienda mi idea y siga algo coherente. Ahí creé mi primer UI kit, con ' +
        'las formas y widgets de la app, para que todo tuviera coherencia y no se regara; algo que volví a aplicar en Biblia t.\n\n' +
        'En Calet tampoco trabajo solo: yo hago cerca del 80 %, pero tengo un compañero que trabaja conmigo y está ' +
        'aprendiendo. En la Cooperativa ya había trabajado en equipo, pero guiarlo a él me enseñó a delegar tareas y a dar ' +
        'seguimiento al proceso con el ritmo mucho más rápido que trae la IA. Eso es lo que ahora aplico como PM en Gran Karmel.\n\n' +
        'Si empezara hoy, le pondría más ganas a la sección de clubes, o la haría más simple desde el inicio; era un experimento ' +
        'y no sabía si iba a funcionar. Lo que más me cambió fue aprender a tener paciencia y a estar cerca de las personas ' +
        'para las que construyo: convivir con ellas y estar presente cuando pasan las cosas es la mejor forma de entender lo que necesitan.',
      cv: {
        impacto: 3,
        inicio: '2026-04',
        fin: null,
        rol: 'Creador y desarrollador principal',
        logros: [
          'Diseñé y desarrollé una red social móvil con Flutter y Firebase para Android e iOS, publicada el 1 de abril de 2026, con 800 usuarios registrados y más de 1,000 descargas en Google Play.',
          'Construí un dashboard de administración en Next.js para seguimiento, moderación y baneo de usuarios, soporte, preguntas frecuentes y seguridad, y una landing page con enlaces que abren el contenido directo en la app.',
          'Implementé autenticación, estructura y consultas de datos, almacenamiento de imágenes y lógica de backend con Authentication, Firestore, Storage y Cloud Functions.',
          'Apliqué arquitectura limpia para separar responsabilidades y facilitar el mantenimiento y crecimiento del proyecto.',
          'Optimicé consultas, manejo de imágenes y rendimiento para mejorar la experiencia y los tiempos de carga en dispositivos móviles.',
          'Configuré reglas, contexto y flujos de trabajo para apoyar el desarrollo mediante herramientas de inteligencia artificial.',
          'Guío a un colaborador en formación: delego tareas y doy seguimiento al proceso mientras desarrollo cerca del 80 % del producto.',
        ],
      },
    },
    {
      id: 'jolom',
      nombre: 'Jolom',
      emoji: '✂️',
      icono: 'assets/proyectos/jolom.webp',
      color: '#b06bff',
      resumen: 'Reserva citas en barberías, peluquerías y salones de Guatemala.',
      descripcion:
        'Jolom conecta a clientes con barberías, peluquerías y salones de Guatemala. Los clientes exploran negocios con sus servicios, precios en quetzales, ' +
        'horarios, fotos y ubicación, eligen un profesional y reservan su cita desde la app.\n\n' +
        'Los negocios crean su perfil, publican servicios con precio y duración, configuran horarios, descansos y ausencias, ' +
        'administran las citas desde un calendario, invitan profesionales a su equipo, ven estadísticas y comparten su ' +
        'información con un código QR.\n\n' +
        'Igual que Calet, tiene su landing page (jolom.app) y un dashboard de administración en Next.js para dar seguimiento, moderar y ' +
        'banear usuarios, atender soporte y preguntas, y cuidar la seguridad. El backend corre en Firebase con Cloud Functions y notificaciones.',
      tecnologias: ['Flutter', 'Dart', 'Firebase', 'Cloud Functions', 'Notificaciones push', 'Next.js'],
      datos: { 'Lanzamiento': '2026', 'Categoría': 'Estilo de vida', 'País': 'Guatemala', 'Plataformas': 'Android · iOS', 'Estado': 'En producción' },
      enlaces: [
        { texto: 'jolom.app', url: 'https://jolom.app' },
        { texto: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.gersonpm.jolom' },
        { texto: 'App Store', url: 'https://apps.apple.com/gt/app/jolom/id6795984927' },   // solo está en tiendas de Latinoamérica: con /us/ da error
        { texto: 'Ver el video', url: 'https://youtu.be/R7IslHYliHY' },   // mi experiencia hablando con negocios reales
      ],
      aprendizaje:
        'Jolom nació de un problema que yo mismo tenía: no saber si el barbero o estilista estaba disponible ese día. ' +
        'Por el trabajo salía a cierta hora y los turnos ya estaban llenos, sin forma de apartar uno. Siempre me ha ' +
        'gustado crear cosas, así que decidí resolverlo.\n\n' +
        'Diseñar para dos tipos de usuario me enseñó a priorizar. Es el dilema del huevo y la gallina: ¿quién va primero? ' +
        'Empecé por los dueños de los negocios, porque son ellos quienes motivan a sus clientes a instalar la app. Aprendí a ' +
        'distinguir qué es lo más importante, enfocarme ahí e ir mejorando lo demás poco a poco.\n\n' +
        'Lo que aprendí con Calet hizo todo más fácil: ya conocía el proceso de publicar y actualizar en las tiendas, sabía ' +
        'que necesitaba un dashboard y cómo configurarlo, y administrar la base de datos ya no era tan complicado. También fui ' +
        'a hablar con negocios reales, y lo conté en un video de mi canal de YouTube. Fue una experiencia muy bonita y algo ' +
        'que considero necesario al crear un producto.\n\n' +
        'Las pocas descargas me enseñaron que una idea en la mente puede sonar mucho mejor de lo que es al principio, y que ' +
        'las cosas llevan su tiempo. Son como las semillas: crecen en lo oscuro y hay que cuidarlas poco a poco. No cambiaría ' +
        'nada; aunque no fue el boom que esperaba, me gustó la experiencia.',
      cv: {
        impacto: 2,
        inicio: '2026-09',         // ≈ lanzamiento aproximado (hace unos 3 meses); corrígelo si recuerdas la fecha
        fin: null,                 // en producción
        logros: [
          'Desarrollé con Flutter una app de reservas para barberías y peluquerías, publicada en Google Play y App Store, con roles de cliente, negocio y profesional.',
          'Implementé agenda con horarios, descansos y ausencias, gestión de citas en calendario, invitaciones de equipo, estadísticas y notificaciones.',
          'Desarrollé el backend con Firebase y Cloud Functions, un dashboard de administración en Next.js (seguimiento, moderación, soporte y seguridad) y la landing page jolom.app.',
        ],
      },
    },
    {
      id: 'biblia-t',
      nombre: 'Biblia t',
      emoji: '📖',
      icono: 'assets/proyectos/biblia-t.webp',
      color: '#e0a458',
      resumen: 'La Biblia sin conexión: lee, subraya y toma notas con calma, sin anuncios.',
      descripcion:
        'Biblia t es una Biblia hecha para leer con calma: funciona sin internet, no tiene anuncios ni rastreo y no necesita cuenta. ' +
        'Trae la Reina-Valera 1909 en español, la World English Bible y la Bíblia Portuguesa Mundial, según el idioma de la app.\n\n' +
        'Permite subrayar versículos completos o solo unas palabras en varios colores, escribir notas y organizarlas en colecciones, ' +
        'y buscar palabras o frases exactas al instante. Tiene temas claros y oscuros, tamaño de letra ajustable y efecto de hoja al cambiar de capítulo.\n\n' +
        'Es mi app más nueva. Funciona completa sin conexión, y con una compra dentro de la app las notas se guardan en la nube. ' +
        'El backend está hecho con Firebase: Cloud Functions, autenticación, reglas de seguridad y monitoreo para saber si cada parte funciona. ' +
        'La desarrollé con Claude como asistente de programación.',
      tecnologias: ['Flutter', 'Dart', 'Firebase', 'Cloud Functions', 'Pagos in-app', 'Monitoreo', 'Claude'],
      datos: { 'Lanzamiento': 'Dic 2026', 'Categoría': 'Libros y consulta', 'Idiomas': 'Español · Inglés · Portugués', 'Plataformas': 'Android · iOS', 'Estado': 'En producción' },
      enlaces: [
        { texto: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.gersonpm.bibliat' },
        // { texto: 'App Store', url: 'https://apps.apple.com/us/app/biblia-t/id6844271630' },   // ⚠️ en revisión de Apple (8 dic 2026): activar cuando la aprueben
      ],
      aprendizaje:
        'Hice Biblia t para mí. Creo en Dios y me gusta leer la Biblia, pero las apps que encontraba estaban llenas de ' +
        'anuncios, me pedían crear una cuenta y tenían muchas cosas que me desconcentraban, cuando yo solo quería leer. ' +
        'Por eso funciona sin conexión, sin cuenta y sin anuncios: quería que fuera simple. Quien quiera guardar sus notas ' +
        'en la nube puede hacerlo con un pago simbólico, pero la app funciona completa sin eso. No espero que se haga viral.\n\n' +
        'Con Calet y Jolom aprendí a programar con IA, y aquí lo apliqué todo: probar distintas herramientas y planes, ' +
        'planificar y organizar el proyecto más allá de la arquitectura, y configurar la IA para que entienda mi idea, siga ' +
        'algo coherente, no haga más de lo necesario y los tokens me alcancen. También armé desde el inicio un UI kit propio ' +
        'con las formas y widgets de la app, algo que aprendí en Calet, para que todo tuviera coherencia y no se regara.\n\n' +
        'Fue mi primera app con pagos. Pensé que configurar los cobros y la parte de los bancos iba a ser más difícil, y no ' +
        'lo fue. Agregué monitoreo de errores por algo que viví en Calet: a veces los usuarios me decían que algo no ' +
        'funcionaba y yo no lograba replicarlo. Ahora me entero cuando algo falla.\n\n' +
        'Publicarla se sintió distinto: más fácil, más rápido, más automatizado y más tranquilo. Desde el primer día dejé ' +
        'lista la ficha de Google Play y los idiomas, porque ya no le tengo miedo a publicar.',
      cv: {
        impacto: 2,
        inicio: '2026-12',         // lanzada el 8 de diciembre de 2026
        fin: null,                 // en producción
        logros: [
          'Desarrollé con Flutter una Biblia offline-first en 3 idiomas, publicada en Google Play y App Store, sin cuenta, anuncios ni rastreo.',
          'Implementé subrayado por palabras o versículos, notas organizadas en colecciones y búsqueda exacta instantánea en toda la Biblia.',
          'Construí un backend con Firebase y Cloud Functions con autenticación, pagos in-app para sincronizar notas en la nube, reglas de seguridad y monitoreo, con desarrollo asistido por IA (Claude).',
        ],
      },
    },
    {
      id: 'meshop',
      nombre: 'MeShop',
      emoji: '🛒',
      icono: 'assets/proyectos/meshop.webp',
      color: '#ff7a59',
      resumen: 'App Android de compraventa entre estudiantes universitarios.',
      descripcion: 'Aplicación Android de compraventa universitaria desarrollada con Flutter y Supabase y publicada en Google Play.',
      tecnologias: ['Flutter', 'Dart', 'Supabase'],
      datos: { 'Origen': 'Proyecto universitario', 'Plataforma': 'Android', 'Descargas': '50+ (Google Play)', 'Estado': 'Sin mantenimiento desde dic 2023' },
      enlaces: [
        { texto: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.nibble.MeShop' },
      ],
      aprendizaje:
        'MeShop nació de un proyecto de la universidad, ya en los últimos semestres. Buscamos un problema real: los ' +
        'estudiantes de semestres avanzados se quedan con cosas que ya no usan, y los de primeros semestres las necesitan. ' +
        'La idea era que se las pudieran pasar y ahorrar un poco de dinero.\n\n' +
        'Elegí Supabase porque se decía que Firebase podía salir caro al escalar, y porque una base de datos relacional da ' +
        'mejores consultas. Siempre me ha gustado usar la mejor tecnología, pero aprendí que también hay que saber cuándo ' +
        'usarla: un proyecto que nace no tiene millones de usuarios, y Firebase casi no cobra al inicio. Lo importante es ' +
        'saber manejar lecturas y escrituras, y migrar si de verdad crece.\n\n' +
        'A los estudiantes les gustó, pero darle mantenimiento fue el problema. Era antes de la IA, cada funcionalidad ' +
        'tomaba mucho tiempo y con la universidad me sentí desbordado. Los anuncios los dimos casi por cortesía, sin cobrar ' +
        'nada, y aprendí que también hay que saber vender publicidad. Con el tiempo dejó de ser prioridad y se perdió la ' +
        'pasión, aunque si estuviera más cerca del problema me gustaría retomarlo: los universitarios son una comunidad muy ' +
        'bonita y un gran punto de partida.\n\n' +
        'Lo que más me dejó fue entender la importancia de un buen dashboard. El de MeShop era muy simple, y para saber ' +
        'cuántos usaban la app o qué estaban haciendo tenía que ir a la base de datos a hacer consultas a mano. Desde ' +
        'entonces es algo que tomo muy en cuenta en cada app, como en Calet y Jolom.',
      cv: {
        impacto: 1,                // proyecto abandonado: solo entra al CV si sobra espacio
        inicio: null,              // ⚠️ ¿cuándo empezaste?
        fin: '2023-12',            // última actualización en Google Play
        logros: ['Aplicación Android de compraventa universitaria desarrollada con Flutter y Supabase y publicada en Google Play.'],
      },
    },
    {
      id: 'itzam-wars',
      nombre: 'Itzam Wars',
      emoji: '⚔️',
      icono: 'assets/proyectos/itzam-wars.png',
      color: '#2ecc9a',
      resumen: 'Videojuego 3D para Android hecho en Unity durante la universidad.',
      descripcion:
        'Videojuego 3D desarrollado con Unity para un curso de programación de videojuegos de la universidad, junto a ' +
        'mis amigos. Hice la mayor parte de la programación y el modelado 3D en Blender, y lo publiqué en Google Play. ' +
        'Ya no está disponible porque dejé de darle mantenimiento.',
      tecnologias: ['Unity', 'C#', 'Blender', 'Modelado 3D'],
      datos: { 'Plataforma': 'Android', 'Equipo': 'Con amigos de la universidad', 'Estado': 'Retirado de Google Play' },
      enlaces: [],
      aprendizaje:
        'Itzam Wars nació en un curso de programación de videojuegos de la universidad, y lo hice con mis amigos. ' +
        'El nombre une el maya con la palabra en inglés para guerra.\n\n' +
        'Lo más difícil fue el modelado 3D. No sabía hacerlo, pero me llamó la atención y aprendí bastante de Blender. ' +
        'Me enseñó que no todo es fácil: si quiero aprender algo, tengo que invertirle tiempo, empezar por algo pequeño ' +
        'y después ir a lo grande.\n\n' +
        'Publicarlo en Google Play daba puntos extra, no era obligatorio, pero me propuse que mi juego iba a estar en la ' +
        'tienda y lo cumplí. Fue mi primera app publicada y fui el único de la clase que lo logró. Más que eso, me alegra ' +
        'haberme demostrado que podía hacerlo.\n\n' +
        'Trabajamos en equipo, pero como llevábamos varios proyectos a la vez, la mayor parte me tocó a mí. Aprendí a ' +
        'gestionar varios proyectos al mismo tiempo y a priorizar.\n\n' +
        'Lo dejé de mantener porque era un juego simple, sin una forma de generar ingresos, y hacerlo todo a mano, ' +
        'programación y gráficos, antes de la IA, era agotador. Lo que más me dejó fue aprender a ver las limitaciones: ' +
        'quise hacerlo en 3D cuando en 2D habría funcionado y rendido mejor. Ahí aprendí a elegir la herramienta, el ' +
        'lenguaje y el enfoque correctos para cada proyecto.',
      cv: {
        impacto: 2,
        inicio: null,              // ⚠️ falta la fecha
        fin: null,                 // ⚠️ ¿en qué año lo dejaste de mantener?
        logros: ['Videojuego 3D desarrollado con Unity y Blender y publicado en Google Play, aplicando programación y modelado 3D; único proyecto de la clase publicado en la tienda.'],
      },
    },
  ],

  // 🎮 Consola y control
  juegos: [
    // portada: imagen vertical (3:4) en assets/juegos. Si no hay, se usa "emoji".
    { nombre: 'Mortal Kombat', nota: 'Cualquier Mortal Kombat: todos me gustan.', portada: 'assets/juegos/mortal-kombat.jpg', emoji: '🐉', color: '#1f3b73' },
    { nombre: 'Call of Duty: Zombies', nota: 'El modo Zombies me encanta.', portada: 'assets/juegos/call-of-duty-zombies.jpg', emoji: '🧟', color: '#3a1a10' },
    { nombre: 'Fortnite', nota: 'Muy buenos recuerdos de la universidad.', portada: 'assets/juegos/fortnite.jpg', emoji: '🪂', color: '#3b6fd8' },
    { nombre: 'Left 4 Dead', nota: 'Otro clásico de zombies entre mis favoritos.', portada: 'assets/juegos/left-4-dead.jpg', emoji: '🧟', color: '#1f5c2a' },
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
      url: 'https://www.linkedin.com/in/gerson-p-m-290188347/',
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
    // Opcional: link de una playlist de Spotify (se muestra el reproductor). '' = sin reproductor.
    playlist: '',
    artistas: ['Michael Jackson', 'Bruno Mars', 'Frank Sinatra', 'Heritage Singers', 'André Rieu'],
    // La primera canción es la que aparece "sonando" al abrir.
    //   portada: imagen del álbum (assets/musica/). url: video de YouTube que se reproduce dentro del portafolio.
    canciones: [
      { titulo: 'Strangers in the Night', artista: 'Frank Sinatra', album: 'Strangers in the Night', anio: 1966,
        portada: 'assets/musica/strangers-in-the-night.jpg', url: 'https://youtu.be/Sek1vLw3s20' },
      { titulo: 'Thriller', artista: 'Michael Jackson', album: 'Thriller', anio: 1982,
        portada: 'assets/musica/thriller.jpg', url: 'https://youtu.be/-e-y-1VRZ3I' },
      { titulo: "Nothin' on You", artista: 'B.o.B ft. Bruno Mars', album: 'B.o.B Presents: The Adventures of Bobby Ray', anio: 2010,
        portada: 'assets/musica/nothin-on-you.jpg', url: 'https://youtu.be/8PTDv_szmL0' },
      // No encontré su álbum en las tiendas: la portada es un cuadro del video.
      { titulo: 'A Broken Heart', artista: 'Heritage Singers',
        portada: 'assets/musica/a-broken-heart.jpg', url: 'https://youtu.be/KHWXa0Kq1oI' },
      { titulo: 'Peacespeaker (en vivo desde Praga)', artista: 'Heritage Singers', album: 'Peacespeaker',
        portada: 'assets/musica/peacespeaker.jpg', url: 'https://youtu.be/lF8BTMZO0Jg' },
      { titulo: 'La vie en rose', artista: 'André Rieu', album: 'Music of the Night',   // por la música clásica · versión oficial de su canal en YouTube Music
        portada: 'assets/musica/la-vie-en-rose.jpg', url: 'https://youtu.be/4fvy8pHpfPI' },
    ],
  },

  // 📚 Pila de libros: libros y películas que me gustaron, con mi reseña.
  //   tipo: 'libro' o 'pelicula'. autor: quién lo escribió o quién la dirigió.
  //   portada: imagen vertical (assets/peliculas/ o assets/libros/). Para agregar uno, copia un bloque.
  librosPeliculas: [
    {
      tipo: 'libro', titulo: 'Reposo divino para la inquietud humana', autor: 'Samuele Bacchiocchi', anio: 1980,
      portada: 'assets/libros/reposo-divino.jpg',
      resena:
        'Muestra que el ser humano necesita, sí o sí, un día de descanso, y que así fue planeado desde la creación. ' +
        'Pero el verdadero descanso es más que físico: es un descanso integral. Es conectar con Dios, servir al prójimo ' +
        'y despreocuparse de uno mismo, y así prepararse para la semana y tomar fuerzas.\n\n' +
        'Es un día apartado por completo, alejado del trabajo y de todo lo que pueda distraer del verdadero centro: ' +
        'estar con el Creador.\n\n' +
        'El sábado tiene muchos simbolismos. Que Dios haya permitido que se siga guardando después de la creación demuestra ' +
        'que, para Él, el ser humano sigue siendo algo hermoso a pesar de sus imperfecciones. Cuando Dios descansó fue porque ' +
        'todo lo que había hecho era perfecto. Hoy ya no lo es, pero a través de la gracia de Jesús sí lo es.\n\n' +
        'Y en una sociedad donde estamos más conectados que nunca, también hay más soledad que nunca: las redes sociales ' +
        'nos alejan en lugar de acercarnos. Por eso el sábado es un día especial para acercarnos a las personas que nos rodean.',
    },
    {
      tipo: 'pelicula', titulo: 'Los Diez Mandamientos', autor: 'Cecil B. DeMille', anio: 1956,
      portada: 'assets/peliculas/los-diez-mandamientos.jpg',
      resena:
        'Me gusta su magnificencia. Es una película solemne que me hace pensar en lo grande que es Dios: ' +
        'que es todopoderoso y que puede hacer muchas cosas.',
    },
    {
      tipo: 'pelicula', titulo: 'La Pasión de Cristo', autor: 'Mel Gibson', anio: 2004,
      portada: 'assets/peliculas/la-pasion-de-cristo.jpg',
      resena:
        'Muestra hasta dónde puede llegar la maldad del ser humano y todo lo que es capaz de ocasionar. ' +
        'Y me recuerda que no depende tanto de lo que te pase, sino de cómo decides reaccionar.',
    },
    {
      tipo: 'pelicula', titulo: 'Rocky', autor: 'John G. Avildsen', anio: 1976,
      portada: 'assets/peliculas/rocky.jpg',
      resena:
        'Me motiva a perseguir mis sueños y a luchar por lo que quiero. Tal vez no consiga exactamente lo que busco, ' +
        'pero haberlo intentado y llegar más lejos de lo que habría llegado sin intentarlo ya vale la pena.\n\n' +
        'Y las canciones son tremendas: me encanta la música de toda la saga de Rocky.',
    },
  ],

  // ⌨️ Teclado: tecnologías que uso, agrupadas por categoría.
  //   desde: año en que empezaste a usarla; los años de experiencia se calculan solos.
  //   experiencia: texto fijo, para las que no tienen año de inicio.
  //   enUso: true si la sigues usando hoy.
  //   alias: otros nombres con los que aparece en tus proyectos (para mostrar dónde la usaste).
  //   Los proyectos y trabajos donde la usaste salen solos de sus "tecnologias".
  //   ≈ = año estimado a partir de tus proyectos y trabajos: corrígelo si no es así.
  tecnologias: [
    {
      categoria: 'Lenguajes',
      items: [
        { nombre: 'Dart', desde: 2023, enUso: true, color: '#40c4ff' },
        { nombre: 'JavaScript', desde: 2023, enUso: true, color: '#f7df1e' },
        { nombre: 'SQL', desde: 2021, enUso: true, color: '#e38c00' },
        { nombre: 'HTML / CSS', desde: 2023, enUso: true, color: '#e44d26' },   // dijiste 2022 o 2023
        { nombre: 'TypeScript', experiencia: '2 años', color: '#3178c6' },
        { nombre: 'Python', experiencia: '2 años', color: '#ffd43b' },
        { nombre: 'C#', experiencia: '3 años', color: '#9b4f96' },
      ],
    },
    {
      categoria: 'Móvil y web',
      items: [
        { nombre: 'Flutter', desde: 2023, enUso: true, color: '#40c4ff' },     // ≈ igual que Dart
        { nombre: 'Next.js', desde: 2026, enUso: true, color: '#e6e6e6' },     // ≈ dashboards de Calet y Jolom
        { nombre: 'React', experiencia: '1 año', color: '#61dafb' },           // ≈ Cooperativa Salcajá
        { nombre: 'Node.js', desde: 2023, enUso: true, color: '#68a063' },     // dijiste 3 o 4 años: en todos tus backends
        { nombre: 'NestJS', desde: 2026, enUso: true, color: '#e0234e' },      // ≈ Gran Karmel
      ],
    },
    {
      categoria: 'Backend y datos',
      items: [
        { nombre: 'Firebase', desde: 2025, enUso: true, color: '#ffca28', alias: ['Cloud Functions'] },  // ≈ desde la Cooperativa
        { nombre: 'Supabase', experiencia: '1 año', color: '#3ecf8e' },
        { nombre: 'PostgreSQL', experiencia: '1 año', color: '#6b9bd2' },      // ≈ Cooperativa Salcajá
        { nombre: 'Azure SQL', experiencia: '1 año', color: '#3b9ce8', alias: ['Azure SQL Database'] },
        { nombre: 'SQL Server', experiencia: '2 años', color: '#cc2927' },
        { nombre: 'MySQL', experiencia: '3 años', color: '#4479a1' },
        { nombre: 'MongoDB', experiencia: '1 año', color: '#47a248' },
      ],
    },
    {
      categoria: 'Cloud',
      items: [
        { nombre: 'DigitalOcean', desde: 2026, enUso: true, color: '#0080ff' }, // ≈ Gran Karmel
        { nombre: 'Azure', experiencia: '1 año', color: '#0089d6' },
      ],
    },
    {
      categoria: 'Herramientas',
      items: [
        { nombre: 'Git y GitHub', desde: 2023, enUso: true, color: '#f05032', alias: ['Git', 'GitHub'] },
        { nombre: 'Claude', desde: 2024, enUso: true, color: '#d97757', alias: ['Claude Code'] },
        { nombre: 'Cursor', desde: 2024, enUso: true, color: '#9aa4b2' },
        { nombre: 'Codex', desde: 2025, enUso: true, color: '#10a37f' },
        { nombre: 'Unity', experiencia: '1 año', color: '#c8ccd2' },
        { nombre: 'Blender', experiencia: '1 año', color: '#f5792a' },
      ],
    },
  ],

  // 🥚 Mensajitos al tocar objetos "decorativos". Cámbialos a tu estilo.
  curiosidades: {
    raton: '🖱️ Clic, clic. Sí, funciona.',
    macMini: '🍎 Mac mini: pequeñita, pero the best.',
    telefono: '📵 Modo no molestar: estoy programando.',
    repisa: '🔑 Si no encuentro mis llaves, están aquí.',
    tela: '🧵 Tejido típico. Le da el toque de casa al escritorio.',
  },
};
