// Genera el contenido de los modales a partir de data/contenido.js
import { contenido as C } from '../data/contenido.js';

const modal = document.getElementById('modal');
const tarjeta = modal.querySelector('.modal__tarjeta');
const cuerpo = document.getElementById('modal-contenido');
let anterior = null;
let abiertoEn = 0;

// ---------- utilidades seguras ----------
const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const enlace = (s) => {
  try {
    const u = new URL(s, location.href);
    return ['http:', 'https:', 'mailto:'].includes(u.protocol) ? esc(u.href) : '#';
  } catch {
    return '#';
  }
};

const color = (c, defecto = '#5b8cff') => (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c || '') ? c : defecto);
const lista = (a) => (Array.isArray(a) ? a : []);
const parrafos = (t) => esc(t).split(/\n\s*\n/).map((p) => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');

// id de un video de YouTube (youtu.be/ID, watch?v=ID, shorts/ID) para mostrar su miniatura
function youtubeId(link) {
  const m = String(link || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/);
  return m ? m[1] : null;
}

function spotify(link) {
  const m = String(link || '').match(/open\.spotify\.com\/(?:intl-\w+\/)?(?:embed\/)?(playlist|album|artist|track|show|episode)\/([A-Za-z0-9]+)/);
  return m ? { url: `https://open.spotify.com/embed/${m[1]}/${m[2]}?theme=0`, alto: m[1] === 'track' ? 152 : 352 } : null;
}

const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
// '2025-04' -> 'Abr 2025'; '2024' -> '2024'
const fecha = (f) => {
  const [a, m] = String(f || '').split('-');
  return m ? `${MESES[Number(m) - 1] || ''} ${a}`.trim() : a || '';
};
const periodo = (cv = {}) =>
  cv.inicio ? `${fecha(cv.inicio)} – ${cv.fin ? fecha(cv.fin) : 'Actualidad'}` : cv.fin ? fecha(cv.fin) : '';

// 💭 lo que aprendió con un proyecto o experiencia (solo si lo escribió)
const aprendizaje = (t) =>
  t ? `<h3 class="m-sub">Lo que aprendí</h3><blockquote class="aprendizaje">${parrafos(t)}</blockquote>` : '';

// una entrada de experiencia o formación para "Sobre mí"
const entrada = (e) => `
  <article class="linea">
    <div class="linea__cabeza">
      <strong>${esc(e.puesto || e.titulo)}</strong>
      ${periodo(e.cv) ? `<span class="linea__fecha">${esc(periodo(e.cv))}</span>` : ''}
    </div>
    ${e.lugar ? `<p class="linea__lugar">${esc(e.lugar)}</p>` : ''}
    ${lista(e.cv?.logros).length ? `<ul class="linea__logros">${e.cv.logros.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : e.resumen ? `<p>${esc(e.resumen)}</p>` : ''}
    ${e.aprendizaje ? `<blockquote class="aprendizaje"><span>Lo que aprendí</span>${parrafos(e.aprendizaje)}</blockquote>` : ''}
  </article>`;

const iniciales = (nombre) =>
  String(nombre || '?').trim().split(/\s+/).map((s) => s[0]).slice(0, 2).join('').toUpperCase();

const cabecera = (icono, titulo, sub) => `
  <header class="m-cabeza">
    <span class="m-icono" aria-hidden="true">${icono}</span>
    <div><h2 id="modal-titulo">${esc(titulo)}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}</div>
  </header>`;

const iconoApp = (p) =>
  `<span class="m-icono m-icono--app" style="--c:${color(p.color)}" aria-hidden="true">${
    p.icono ? `<img src="${esc(p.icono)}" alt="">` : esc(p.emoji || '📱')
  }</span>`;

// ---------- tarjetas de redes con mini vista previa ----------
const iconoRed = (r) => (r.icono ? `<img src="${esc(r.icono)}" alt="">` : esc(r.emoji || r.nombre?.[0] || '•'));

function plataforma(url) {
  try {
    const host = new URL(url).hostname;
    return ['github', 'linkedin', 'youtube', 'instagram', 'tiktok'].find((p) => host.includes(p)) || 'otra';
  } catch {
    return 'otra';
  }
}

// números pseudoaleatorios estables (la vista previa no cambia en cada visita)
function azarEstable(semilla, n, rango) {
  let s = [...String(semilla)].reduce((a, ch) => (Math.imul(a, 31) + ch.charCodeAt(0)) >>> 0, 7);
  return Array.from({ length: n }, () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return (s >>> 8) % rango;
  });
}

function vistaPrevia(r) {
  if (r.preview) return `<div class="vp"><img class="vp__img" src="${esc(r.preview)}" alt="" loading="lazy"></div>`;
  const avatar = r.avatar
    ? `<img class="vp__avatar" src="${esc(r.avatar)}" alt="">`
    : `<span class="vp__avatar vp__avatar--icono">${iconoRed(r)}</span>`;
  const lineas = (n) => `<span class="vp__lineas">${'<i></i>'.repeat(n)}</span>`;
  const [h1, h2, h3, h4, h5, h6] = azarEstable(r.usuario + r.url, 6, 360);

  switch (plataforma(r.url)) {
    case 'github': {
      const celdas = azarEstable(r.usuario, 7 * 22, 6).map((v) => `<i data-n="${Math.max(0, v - 1)}"></i>`).join('');
      return `<div class="vp vp--github"><div class="vp__fila">${avatar}${lineas(2)}</div><div class="vp__grafica">${celdas}</div></div>`;
    }
    case 'linkedin':
      return `<div class="vp vp--linkedin"><span class="vp__banner"></span><div class="vp__fila">${avatar}${lineas(2)}</div></div>`;
    case 'youtube':
      return `<div class="vp vp--youtube">
        <span class="vp__video" style="--h:${h1}"><span class="vp__play"></span><span class="vp__progreso"></span></span>
        <span class="vp__lado">${avatar}${lineas(3)}</span></div>`;
    case 'instagram':
      return `<div class="vp vp--instagram">
        <span class="vp__perfil"><span class="vp__anillo">${avatar}</span>${lineas(2)}</span>
        <span class="vp__mosaico">${[h1, h2, h3, h4, h5, h6].map((h) => `<i style="--h:${h}"></i>`).join('')}</span></div>`;
    case 'tiktok':
      return `<div class="vp vp--tiktok">
        ${lineas(3)}<span class="vp__vertical" style="--h:${h1}"></span>
        <span class="vp__acciones">${avatar}<i></i><i></i><i></i></span></div>`;
    default:
      return `<div class="vp vp--otra">${avatar}${lineas(3)}</div>`;
  }
}

const tarjetaRed = (r) => `
  <a class="red-card" href="${enlace(r.url)}" target="_blank" rel="noopener" style="--c:${color(r.color, '#444')}"
     aria-label="${esc(r.nombre)}${r.tipo ? ` (${esc(r.tipo)})` : ''}: ${esc(r.usuario)}">
    <div aria-hidden="true">${vistaPrevia(r)}</div>
    <div class="red-card__cuerpo">
      <div class="red-card__nombre">
        <span class="red-card__icono" aria-hidden="true">${iconoRed(r)}</span>
        <strong>${esc(r.nombre)}</strong>
        <span class="red-card__flecha" aria-hidden="true">↗</span>
      </div>
      <small>${esc(r.usuario)}</small>
      ${r.descripcion ? `<p>${esc(r.descripcion)}</p>` : ''}
    </div>
  </a>`;

// ---------- vistas ----------
// ---------- música: "Sonando ahora" ----------
const portadaImg = (c) =>
  c.portada || youtubeId(c.url)
    ? `<img src="${esc(c.portada || `https://i.ytimg.com/vi/${youtubeId(c.url)}/hqdefault.jpg`)}" alt="" loading="lazy">`
    : '<span class="portada__vacia"></span>';

// url() dentro de una variable CSS se resolvería desde css/: se pasa la dirección completa
const fondoPortada = (c) => (c?.portada ? `url('${esc(new URL(c.portada, location.href).href)}')` : 'none');

// Disco destacado: funda con la portada y un vinilo que sale y gira mientras suena
const disco = (c) => `
  <div class="disco__arte">
    <div class="vinilo" aria-hidden="true"><div class="vinilo__giro"><span style="background-image:url('${esc(c.portada || '')}')"></span></div></div>
    <div class="disco__funda">${portadaImg(c)}</div>
  </div>
  <div class="disco__info">
    <small>Sonando ahora</small>
    <strong>${esc(c.titulo)}</strong>
    <p>${esc(c.artista)}</p>
    ${c.album ? `<p class="disco__album">${esc(c.album)}${c.anio ? ` · ${esc(c.anio)}` : ''}</p>` : ''}
    ${youtubeId(c.url)
      ? `<div class="disco__botones">
          <button class="boton" type="button" data-reproducir>▶ Escuchar</button>
          <a class="disco__yt" href="${enlace(c.url)}" target="_blank" rel="noopener">Ver en YouTube ↗</a>
        </div>`
      : c.url ? `<div class="disco__botones"><a class="boton" href="${enlace(c.url)}" target="_blank" rel="noopener">Escuchar ↗</a></div>` : ''}
  </div>`;

function elegirCancion(i) {
  const c = lista(C.musica?.canciones)[i];
  const seccion = cuerpo.querySelector('.musica');
  if (!c || !seccion) return;
  seccion.classList.remove('sonando');
  seccion.style.setProperty('--portada', fondoPortada(c));
  seccion.dataset.actual = i;
  cuerpo.querySelector('[data-disco]').innerHTML = disco(c);
  const video = cuerpo.querySelector('[data-video]');
  video.innerHTML = '';
  video.hidden = true;
  cuerpo.querySelectorAll('[data-cancion]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cancion == i)));
}

function reproducir() {
  const seccion = cuerpo.querySelector('.musica');
  const c = lista(C.musica?.canciones)[Number(seccion?.dataset.actual || 0)];
  const id = youtubeId(c?.url);
  if (!id) return;
  const boton = cuerpo.querySelector('[data-reproducir]');
  const video = cuerpo.querySelector('[data-video]');
  const sonando = seccion.classList.toggle('sonando');
  if (boton) boton.textContent = sonando ? '■ Detener' : '▶ Escuchar';
  if (!sonando) {
    video.innerHTML = ''; // quitar el iframe detiene el video
    video.hidden = true;
    return;
  }
  video.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" title="${esc(c.titulo)} · ${esc(c.artista)}"
    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe>`;
  video.hidden = false;
}

// ---------- libros y películas ----------
const TIPOS_OBRA = { libro: { nombre: 'Libro', autor: 'Escrito por' }, pelicula: { nombre: 'Película', autor: 'Dirigida por' } };
const tipoObra = (o) => TIPOS_OBRA[o.tipo] || TIPOS_OBRA.libro;

// Ficha destacada: portada + datos arriba y mi reseña a todo lo ancho (las reseñas pueden ser largas)
const minutosLectura = (t) => Math.round(String(t || '').split(/\s+/).length / 180);
const fichaObra = (o) => `
  <div class="obra__cabeza">
    <div class="obra__portada">${o.portada ? `<img src="${esc(o.portada)}" alt="Portada de ${esc(o.titulo)}">` : ''}</div>
    <div class="obra__info">
      <small>${esc(tipoObra(o).nombre)}${o.anio ? ` · ${esc(o.anio)}` : ''}</small>
      <strong>${esc(o.titulo)}</strong>
      ${o.autor ? `<p>${esc(tipoObra(o).autor)} ${esc(o.autor)}</p>` : ''}
    </div>
  </div>
  ${o.resena
    ? `<h3 class="m-sub">Mi reseña${minutosLectura(o.resena) >= 1 ? ` <span>· ${minutosLectura(o.resena)} min de lectura</span>` : ''}</h3>
       <blockquote class="resena" data-resena>${parrafos(o.resena)}</blockquote>`
    : ''}`;

// Si la reseña es larga se muestra el inicio y un botón para leerla completa
function ajustarResena() {
  const r = cuerpo.querySelector('[data-resena]');
  if (!r) return;
  r.classList.remove('resena--recortada', 'resena--abierta');
  cuerpo.querySelector('[data-leer]')?.remove();
  if (r.scrollHeight <= 230) return;
  r.classList.add('resena--recortada');
  r.insertAdjacentHTML('afterend', '<button class="leer-mas" type="button" data-leer aria-expanded="false">Leer reseña completa</button>');
}

function alternarResena(boton) {
  const r = cuerpo.querySelector('[data-resena]');
  const abierta = r.classList.toggle('resena--abierta');
  boton.setAttribute('aria-expanded', String(abierta));
  boton.textContent = abierta ? 'Mostrar menos' : 'Leer reseña completa';
  if (!abierta) r.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function elegirObra(i) {
  const o = lista(C.librosPeliculas)[i];
  const ficha = cuerpo.querySelector('[data-ficha]');
  if (!o || !ficha) return;
  ficha.innerHTML = fichaObra(o);
  ajustarResena();
  ficha.classList.remove('obra--entra');
  void ficha.offsetWidth; // reinicia la animación
  ficha.classList.add('obra--entra');
  cuerpo.querySelectorAll('[data-obra]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.obra == i)));
  // en celular la ficha queda arriba: se vuelve a ella
  if (ficha.getBoundingClientRect().top < tarjeta.getBoundingClientRect().top) tarjeta.scrollTo({ top: 0, behavior: 'smooth' });
}

function filtrarObras(tipo) {
  cuerpo.querySelectorAll('[data-filtro]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtro === tipo)));
  cuerpo.querySelectorAll('[data-obra]').forEach((b) => (b.hidden = tipo !== 'todos' && b.dataset.tipo !== tipo));
}

const vistas = {
  sobreMi: () => {
    const s = C.sobreMi || {};
    const datos = Object.entries(s.datos || {});
    const ahora = Object.entries(s.ahora || {});
    const avatar = C.fotoPerfil || C.foto;
    return `
    <header class="m-cabeza">
      <span class="m-icono m-icono--foto" aria-hidden="true">
        ${esc(iniciales(C.nombre))}${avatar ? `<img src="${esc(avatar)}" alt="" data-respaldo>` : ''}
      </span>
      <div><h2 id="modal-titulo">${esc(C.nombre)}</h2>${C.titulo ? `<p>${esc(C.titulo)}</p>` : ''}</div>
    </header>
    ${C.estado ? `<p class="estado"><i aria-hidden="true"></i>${esc(C.estado)}</p>` : ''}
    ${s.bio ? `<div class="m-texto">${parrafos(s.bio)}</div>` : ''}
    ${datos.length ? `<h3 class="m-sub">Datos rápidos</h3><dl class="datos">${datos.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
    ${ahora.length ? `<h3 class="m-sub">Ahora mismo</h3><ul class="ahora">${ahora.map(([k, v]) => `<li><span>${esc(k)}</span>${esc(v)}</li>`).join('')}</ul>` : ''}
    ${lista(s.gustos).length ? `<h3 class="m-sub">Cosas que me gustan</h3><div class="chips chips--calidos">${s.gustos.map((g) => `<span>${esc(g)}</span>`).join('')}</div>` : ''}
    <div class="enlaces">
      ${lista(s.enlaces).map((e) => `<a class="boton" href="${enlace(e.url)}" target="_blank" rel="noopener">${esc(e.texto)} ↗</a>`).join('')}
      ${lista(C.experiencia).length || lista(C.formacion).length ? `<button class="boton boton--sec" type="button" data-abrir="trayectoria">🧭 Ver mi trayectoria →</button>` : ''}
    </div>`;
  },

  trayectoria: () =>
    cabecera('🧭', 'Mi trayectoria', 'Dónde he trabajado, estudiado y crecido') +
    (lista(C.experiencia).length ? `<h3 class="m-sub">Experiencia</h3><div class="lineas">${C.experiencia.map(entrada).join('')}</div>` : '') +
    (lista(C.formacion).length ? `<h3 class="m-sub">Formación</h3><div class="lineas">${C.formacion.map(entrada).join('')}</div>` : ''),


  librosPeliculas: () => {
    const obras = lista(C.librosPeliculas);
    const tipos = [...new Set(obras.map((o) => (TIPOS_OBRA[o.tipo] ? o.tipo : 'libro')))];
    return `
      <header class="musica__cabeza">
        <h2 id="modal-titulo">Libros y películas</h2>
        <p>Los que me gustaron y lo que me dejaron</p>
      </header>
      ${obras.length ? `<div class="obra obra--entra" data-ficha>${fichaObra(obras[0])}</div>` : ''}
      ${obras.length > 1
        ? `<div class="obras__cabeza">
            <h3 class="m-sub">Toca una portada</h3>
            ${tipos.length > 1
              ? `<div class="filtros">${[['todos', 'Todos'], ['libro', 'Libros'], ['pelicula', 'Películas']]
                  .map(([t, n]) => `<button type="button" data-filtro="${t}" aria-pressed="${t === 'todos'}">${n}</button>`)
                  .join('')}</div>`
              : ''}
          </div>
          <div class="obras">${obras
            .map(
              (o, i) => `
            <button class="obras__item" type="button" data-obra="${i}" data-tipo="${esc(TIPOS_OBRA[o.tipo] ? o.tipo : 'libro')}" aria-pressed="${i === 0}">
              ${o.portada ? `<img src="${esc(o.portada)}" alt="" loading="lazy">` : '<span class="obras__vacia"></span>'}
              <strong>${esc(o.titulo)}</strong>
              <small>${esc(tipoObra(o).nombre)}${o.anio ? ` · ${esc(o.anio)}` : ''}</small>
            </button>`,
            )
            .join('')}</div>`
        : ''}`;
  },

  juegos: () =>
    cabecera('🎮', 'Mis juegos favoritos', 'Lo que juego cuando cierro el editor') +
    `<div class="rejilla">${lista(C.juegos)
      .map(
        (j) => `
      <article class="juego">
        <div class="juego__portada" style="--c:${color(j.color, '#5b3df5')}">${
          j.portada ? `<img src="${esc(j.portada)}" alt="Portada de ${esc(j.nombre)}" loading="lazy">` : `<span aria-hidden="true">${esc(j.emoji || '🎮')}</span>`
        }</div>
        <h3>${esc(j.nombre)}</h3>
        ${j.plataforma ? `<p class="juego__plat">${esc(j.plataforma)}</p>` : ''}
        ${j.nota ? `<p class="juego__nota">${esc(j.nota)}</p>` : ''}
      </article>`,
      )
      .join('')}</div>`,

  redes: () => {
    // agrupa por "tipo" respetando el orden de contenido.js
    const grupos = [];
    for (const r of lista(C.redes)) {
      const tipo = r.tipo || '';
      const g = grupos.find((x) => x.tipo === tipo);
      g ? g.redes.push(r) : grupos.push({ tipo, redes: [r] });
    }
    return (
      cabecera('📱', 'Encuéntrame en', 'Sígueme, escríbeme o mándame un meme') +
      grupos
        .map(
          (g) =>
            (g.tipo && grupos.length > 1 ? `<h3 class="m-sub">${esc(g.tipo)}</h3>` : '') +
            `<div class="redes">${g.redes.map(tarjetaRed).join('')}</div>`,
        )
        .join('')
    );
  },

  musica: () => {
    const m = C.musica || {};
    const canciones = lista(m.canciones);
    const sp = spotify(m.playlist);
    const artistas = lista(m.artistas).map(esc);
    return `
      <section class="musica" style="--portada:${fondoPortada(canciones[0])}">
        <div class="musica__fondo" aria-hidden="true"></div>
        <header class="musica__cabeza">
          <h2 id="modal-titulo">Mi música</h2>
          <p>Lo que suena mientras programo</p>
        </header>
        ${canciones.length ? `<div class="disco" data-disco>${disco(canciones[0])}</div><div class="musica__video" data-video hidden></div>` : ''}
        ${canciones.length > 1
          ? `<h3 class="m-sub">Mi lista</h3><div class="portadas">${canciones
              .map(
                (c, i) => `
            <button class="portada" type="button" data-cancion="${i}" aria-pressed="${i === 0}">
              ${portadaImg(c)}
              <strong>${esc(c.titulo)}</strong><small>${esc(c.artista)}</small>
            </button>`,
              )
              .join('')}</div>`
          : ''}
        ${sp
          ? `<iframe class="spotify" src="${sp.url}" height="${sp.alto}" loading="lazy" title="Mi música en Spotify"
               allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`
          : ''}
        ${artistas.length
          ? `<p class="musica__artistas">En repetición: ${artistas.length > 1 ? artistas.slice(0, -1).join(', ') + ' y ' + artistas.at(-1) : artistas[0]}</p>`
          : ''}
      </section>`;
  },

  tecnologias: () =>
    cabecera('⌨️', 'Tecnologías que uso', 'Lenguajes, frameworks y herramientas con los que construyo') +
    lista(C.tecnologias)
      .map((g) => `<h3 class="m-sub">${esc(g.categoria)}</h3><div class="teclas">${lista(g.items).map(tecla).join('')}</div>`)
      .join(''),

  // Lista de proyectos: se usa si el 3D no carga
  proyectos: () =>
    cabecera('🖥️', 'Mis proyectos', 'Toca una app para ver más') +
    `<div class="apps">${lista(C.proyectos)
      .map((p) => `<button class="app" type="button" data-proyecto="${esc(p.id)}">${iconoApp(p)}<span>${esc(p.nombre)}</span></button>`)
      .join('')}</div>`,
};

function vistaProyecto(p) {
  const datos = Object.entries(p.datos || {});
  return `
    <header class="m-cabeza">
      ${iconoApp(p)}
      <div><h2 id="modal-titulo">${esc(p.nombre)}</h2>${p.resumen ? `<p>${esc(p.resumen)}</p>` : ''}</div>
    </header>
    ${lista(p.tecnologias).length ? `<div class="chips">${p.tecnologias.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
    ${aprendizaje(p.aprendizaje)}
    ${p.descripcion ? `<h3 class="m-sub">La historia</h3><div class="m-texto">${parrafos(p.descripcion)}</div>` : ''}
    ${datos.length ? `<h3 class="m-sub">Datos</h3><dl class="datos">${datos.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
    ${lista(p.capturas).length ? `<h3 class="m-sub">Capturas</h3><div class="capturas">${p.capturas.map((src) => `<img src="${esc(src)}" alt="Captura de ${esc(p.nombre)}" loading="lazy">`).join('')}</div>` : ''}
    ${lista(p.enlaces).length ? `<div class="enlaces">${p.enlaces.map((e, i) => `<a class="boton${i ? ' boton--sec' : ''}" href="${enlace(e.url)}" target="_blank" rel="noopener">${esc(e.texto)} ↗</a>`).join('')}</div>` : ''}`;
}

// ---------- tecnologías como teclas ----------
// "desde: 2023" se convierte en "3 años" y se actualiza solo cada año
function aniosDe(t) {
  if (!t.desde) return t.experiencia || '';
  const n = Math.max(1, new Date().getFullYear() - Number(t.desde));
  return `${n} ${n === 1 ? 'año' : 'años'}`;
}

// proyectos y trabajos donde aparece la tecnología (por nombre o alias)
function usadaEn(t) {
  const nombres = [t.nombre, ...lista(t.alias)].map((n) => n.toLowerCase());
  const tiene = (x) => lista(x.tecnologias).some((n) => nombres.includes(String(n).toLowerCase()));
  return [...lista(C.proyectos).filter(tiene).map((p) => p.nombre), ...lista(C.experiencia).filter(tiene).map((e) => e.corto || e.lugar)];
}

function tecla(t) {
  const anios = aniosDe(t);
  const donde = usadaEn(t);
  return `
    <div class="tecla" style="--c:${color(t.color, '#40c4ff')}">
      <span class="tecla__nombre">${esc(t.nombre)}</span>
      ${anios || t.enUso ? `<span class="tecla__exp">${esc(anios)}${t.enUso ? `<b class="tecla__uso">${anios ? ' · ' : ''}en uso</b>` : ''}</span>` : ''}
      ${donde.length ? `<span class="tecla__donde">${donde.slice(0, 3).map((n) => `<i title="${esc(n)}">${esc(n)}</i>`).join('')}${donde.length > 3 ? `<i>+${donde.length - 3}</i>` : ''}</span>` : ''}
    </div>`;
}

// Ficha de una experiencia o formación (se abre desde la terminal del segundo monitor)
function vistaEntrada(e) {
  const formacion = !e.puesto;
  return `
    ${cabecera(formacion ? '🎓' : '💼', e.puesto || e.titulo, [e.lugar, periodo(e.cv)].filter(Boolean).join(' · '))}
    ${lista(e.tecnologias).length ? `<div class="chips">${e.tecnologias.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
    ${aprendizaje(e.aprendizaje)}
    ${lista(e.cv?.logros).length ? `<h3 class="m-sub">${formacion ? 'Logros' : 'Lo que hice'}</h3><ul class="linea__logros linea__logros--suelta">${e.cv.logros.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : e.resumen ? `<div class="m-texto"><p>${esc(e.resumen)}</p></div>` : ''}`;
}

// ---------- abrir / cerrar ----------
function abrir(html) {
  if (modal.hidden) anterior = document.activeElement;
  abiertoEn = performance.now();
  cuerpo.innerHTML = html;
  // si la foto no existe, se quita y quedan las iniciales
  cuerpo.querySelectorAll('img[data-respaldo]').forEach((img) => img.addEventListener('error', () => img.remove()));
  modal.hidden = false;
  ajustarResena(); // (solo hace algo en Libros y películas)
  tarjeta.scrollTop = 0;
  modal.querySelector('.modal__cerrar').focus({ preventScroll: true });
}

export const abrirSeccion = (id) => vistas[id] && abrir(vistas[id]());
export const abrirProyecto = (p) => abrir(vistaProyecto(p));
export const abrirEntrada = (e) => abrir(vistaEntrada(e));
export const modalAbierto = () => !modal.hidden;

export function cerrarModal() {
  if (modal.hidden) return;
  modal.hidden = true;
  cuerpo.innerHTML = ''; // detiene el reproductor de Spotify si estaba sonando
  if (anterior && document.contains(anterior)) anterior.focus({ preventScroll: true });
}

// El mismo toque que abrió el modal (sobre todo en celular) no debe "presionar" lo que quedó debajo del dedo
modal.addEventListener(
  'click',
  (e) => {
    if (performance.now() - abiertoEn < 450) {
      e.preventDefault();
      e.stopPropagation();
    }
  },
  true,
);

modal.addEventListener('click', (e) => {
  if (e.target.closest('[data-cerrar]')) return cerrarModal();
  // botones que llevan a otra sección (p. ej. "Ver mi trayectoria"): main.js decide si acerca la cámara
  const seccion = e.target.closest('[data-abrir]');
  if (seccion) return document.dispatchEvent(new CustomEvent('ir-a-seccion', { detail: seccion.dataset.abrir }));
  const leer = e.target.closest('[data-leer]');
  if (leer) return alternarResena(leer);
  const obra = e.target.closest('[data-obra]');
  if (obra) return elegirObra(Number(obra.dataset.obra));
  const filtro = e.target.closest('[data-filtro]');
  if (filtro) return filtrarObras(filtro.dataset.filtro);
  const cancion = e.target.closest('[data-cancion]');
  if (cancion) return elegirCancion(Number(cancion.dataset.cancion));
  if (e.target.closest('[data-reproducir]')) return reproducir();
  const boton = e.target.closest('[data-proyecto]');
  if (boton) {
    const p = lista(C.proyectos).find((x) => x.id === boton.dataset.proyecto);
    if (p) abrirProyecto(p);
  }
});

// Mantiene el foco del teclado dentro del modal
modal.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const focos = [...tarjeta.querySelectorAll('a[href], button, iframe, [tabindex]:not([tabindex="-1"])')];
  if (!focos.length) return;
  const [primero, ultimo] = [focos[0], focos[focos.length - 1]];
  if (e.shiftKey && document.activeElement === primero) {
    e.preventDefault();
    ultimo.focus();
  } else if (!e.shiftKey && document.activeElement === ultimo) {
    e.preventDefault();
    primero.focus();
  }
});
