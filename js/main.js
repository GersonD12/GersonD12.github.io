import * as THREE from 'three';
import { contenido } from '../data/contenido.js';
import { abrirSeccion, abrirProyecto, abrirEntrada, cerrarModal, modalAbierto } from './modales.js';
import { crearPantallas } from './pantallas.js';
import { construirEscena } from './escena.js';

const $ = (s) => document.querySelector(s);
const lienzo = $('#escena');
const etiqueta = $('#etiqueta');
const aviso = $('#aviso');
const pista = $('#pista');
const volver = $('#volver');
const carga = $('#carga');
const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;

$('#nombre').textContent = contenido.nombre;
$('#titulo').textContent = contenido.titulo;
document.title = `${contenido.nombre} · Mi escritorio`;
if (matchMedia('(hover: none)').matches) {
  pista.textContent = innerWidth < innerHeight ? 'Toca los objetos · desliza a los lados 👆' : 'Toca los objetos de mi escritorio 👆';
}

// Secciones que, en vez de abrir un modal, acercan la cámara a un monitor (clave en el mundo 3D)
const ACERCABLES = { proyectos: 'monitor', trayectoria: 'monitor2', redes: 'telefono' };
// Acercables que abren su ventana solos en cuanto la cámara termina de acercarse
const ABRE_DE_CERCA = ['redes'];
let temporizadorAbrir;
let modo = 'general'; // 'general' o una clave de ACERCABLES
let seccionDock = null;
let escena3D = null;

// ---------- interfaz ----------
let temporizadorAviso;
function avisar(texto) {
  aviso.textContent = texto;
  aviso.classList.add('visible');
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => aviso.classList.remove('visible'), 2800);
}

const ocultarPista = () => pista.classList.add('oculta');
const ocultarEtiqueta = () => etiqueta.classList.remove('visible');

function irA(nuevo) {
  modo = nuevo;
  volver.hidden = nuevo === 'general';
  ocultarEtiqueta();
  escena3D?.reencuadrar();
  // se abre cuando la cámara ya llegó (y no con el mismo toque, que podría "presionar" una red sin querer)
  clearTimeout(temporizadorAbrir);
  if (ABRE_DE_CERCA.includes(nuevo)) {
    temporizadorAbrir = setTimeout(() => modo === nuevo && !modalAbierto() && abrirSeccion(nuevo), reducido ? 150 : 850);
  }
}

function activarSeccion(seccion) {
  ocultarPista();
  if (ACERCABLES[seccion] && escena3D) irA(seccion);
  else abrirSeccion(seccion);
}

document.querySelectorAll('.dock button').forEach((b) => {
  const s = b.dataset.seccion;
  b.addEventListener('click', () => activarSeccion(s));
  b.addEventListener('pointerenter', () => (seccionDock = s));
  b.addEventListener('pointerleave', () => (seccionDock = null));
  b.addEventListener('focus', () => (seccionDock = s));
  b.addEventListener('blur', () => (seccionDock = null));
});
// botones dentro de los modales que llevan a otra sección
document.addEventListener('ir-a-seccion', (e) => {
  cerrarModal();
  activarSeccion(e.detail);
});
volver.addEventListener('click', () => irA('general'));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (modalAbierto()) cerrarModal();
  else if (modo !== 'general') irA('general');
});

// ---------- 3D ----------
async function iniciar3D() {
  const renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#140e0a');
  scene.fog = new THREE.Fog('#140e0a', 40, 80);
  const camera = new THREE.PerspectiveCamera(32, innerWidth / innerHeight, 0.1, 150);

  // Las pantallas usan estas fuentes; esperamos a que carguen para dibujarlas bien.
  await Promise.all(
    ['700 56px "Space Grotesk"', '500 22px "Space Grotesk"', '400 24px "JetBrains Mono"', '600 15px "JetBrains Mono"'].map((f) =>
      document.fonts.load(f),
    ),
  ).catch(() => {});

  const pantallas = await crearPantallas(contenido, renderer);
  const mundo = construirEscena(scene, pantallas);

  // ---------- cámara ----------
  const OBJETIVO = new THREE.Vector3(0.3, 2.6, 0);
  const DIRECCION = new THREE.Vector3(0, 0.25, 1).normalize();
  let pose;
  let pan = 0;

  function calcularPose() {
    const aspecto = innerWidth / innerHeight;
    const vertical = aspecto < 0.9;
    camera.fov = vertical ? 46 : 32;
    camera.aspect = aspecto;
    camera.updateProjectionMatrix();
    const tv = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const distancia = (ancho, alto) => Math.max(ancho / 2 / (tv * aspecto), alto / 2 / tv);

    if (ACERCABLES[modo]) {
      const { centro, normal, vista, ancho, alto } = mundo[ACERCABLES[modo]];
      return { objetivo: centro.clone(), posicion: centro.clone().addScaledVector(vista || normal, distancia(ancho * 1.08, alto * 1.25)), pan: 0, mov: 0.2 };
    }
    const ancho = vertical ? 11 : 18.5;
    return {
      objetivo: OBJETIVO.clone(),
      posicion: OBJETIVO.clone().addScaledVector(DIRECCION, distancia(ancho, 10.5)),
      pan: vertical ? (18.5 - ancho) / 2 : 0, // en celular se puede deslizar a los lados
      mov: 1,
    };
  }

  function reencuadrar() {
    pose = calcularPose();
    pan = THREE.MathUtils.clamp(pan, -pose.pan, pose.pan);
  }

  function redimensionar() {
    renderer.setSize(innerWidth, innerHeight, false);
    reencuadrar();
  }
  addEventListener('resize', redimensionar);
  redimensionar();

  // arranca un poco más lejos para que la cámara "entre" al cargar
  const camPos = pose.posicion.clone().add(new THREE.Vector3(0, 2, 5));
  const camObj = pose.objetivo.clone();

  // ---------- puntero ----------
  const raton = new THREE.Vector2();
  const ratonSuave = new THREE.Vector2();
  const rayo = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let seccionHover = null;
  let presion = null;

  function golpe(x, y) {
    ndc.set((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1);
    rayo.setFromCamera(ndc, camera);
    const h = rayo.intersectObjects(mundo.colisionables, false)[0];
    const raiz = h?.object.userData.raiz;
    if (!raiz) return null;
    // ¿qué hay en la pantalla bajo el puntero? (tu nombre, una app o una línea de la trayectoria)
    let elemento = null;
    if (h.uv && h.object === mundo.monitor.pantalla) elemento = pantallas.principal.elementoEn(h.uv);
    if (h.uv && h.object === mundo.monitor2.pantalla && modo === 'trayectoria') {
      const hito = pantallas.trayectoria.elementoEn(h.uv);
      if (hito) elemento = { tipo: 'hito', hito };
    }
    return { datos: raiz.userData, elemento };
  }

  function hover(x, y) {
    const g = golpe(x, y);
    const el = g?.elemento;
    pantallas.principal.resaltar(el?.tipo === 'perfil' ? 'perfil' : el?.tipo === 'proyecto' ? el.proyecto.id : null);
    pantallas.trayectoria.resaltar(el?.tipo === 'hito' ? el.hito.id : null);
    const seccion = g?.datos.seccion;
    seccionHover = seccion && !ACERCABLES[seccion] ? seccion : null;

    let texto = '';
    if (el?.tipo === 'perfil') texto = '👋 Sobre mí';
    else if (el?.tipo === 'hito') texto = `${el.hito.icono} ${el.hito.texto}`;
    else if (el) texto = `${el.proyecto.emoji || '📱'} ${el.proyecto.nombre}`;
    else if (ACERCABLES[seccion]) {
      if (modo !== seccion) texto = `${g.datos.etiqueta} · clic para acercarte`;
      else if (ABRE_DE_CERCA.includes(seccion)) texto = g.datos.etiqueta;
    }
    else if (g?.datos.etiqueta) texto = g.datos.etiqueta;

    const clicable = g && (el || (seccion && (modo !== seccion || ABRE_DE_CERCA.includes(seccion))) || g.datos.curiosidad);
    lienzo.style.cursor = clicable ? 'pointer' : '';

    if (!texto) return ocultarEtiqueta();
    etiqueta.textContent = texto;
    etiqueta.style.left = `${x}px`;
    etiqueta.style.top = `${y}px`;
    etiqueta.classList.toggle('izq', x > innerWidth - 280);
    etiqueta.classList.add('visible');
  }

  function clic(x, y) {
    ocultarPista();
    const g = golpe(x, y);
    if (!g) {
      if (modo !== 'general') irA('general');
      return;
    }
    const el = g.elemento;
    if (el?.tipo === 'perfil') return abrirSeccion('sobreMi');
    if (el?.tipo === 'hito') return abrirEntrada(el.hito.item);
    if (el) return abrirProyecto(el.proyecto);
    const { seccion, curiosidad } = g.datos;
    if (ACERCABLES[seccion]) {
      if (modo !== seccion) irA(seccion);
      else if (ABRE_DE_CERCA.includes(seccion)) abrirSeccion(seccion);
      return;
    }
    if (seccion) return abrirSeccion(seccion);
    if (curiosidad) avisar(contenido.curiosidades?.[curiosidad] || '👀');
  }

  lienzo.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') {
      raton.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
      hover(e.clientX, e.clientY);
    }
    if (presion && pose.pan) {
      pan = THREE.MathUtils.clamp(presion.pan - (e.clientX - presion.x) * 0.025, -pose.pan, pose.pan);
    }
  });
  lienzo.addEventListener('pointerdown', (e) => {
    presion = { x: e.clientX, y: e.clientY, pan };
  });
  lienzo.addEventListener('pointerup', (e) => {
    if (!presion) return;
    const quieto = Math.hypot(e.clientX - presion.x, e.clientY - presion.y) < 8;
    presion = null;
    if (quieto) clic(e.clientX, e.clientY);
  });
  lienzo.addEventListener('pointercancel', () => (presion = null));
  lienzo.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'mouse') return;
    raton.set(0, 0);
    seccionHover = null;
    pantallas.principal.resaltar(null);
    pantallas.trayectoria.resaltar(null);
    ocultarEtiqueta();
  });

  // ---------- animación ----------
  const reloj = new THREE.Clock();
  const destino = new THREE.Vector3();
  renderer.setAnimationLoop(() => {
    const dt = Math.min(reloj.getDelta(), 0.1);
    const t = reloj.elapsedTime;
    const suave = reducido ? 1 : 1 - Math.exp(-dt * 3.5);

    ratonSuave.lerp(raton, reducido ? 1 : 1 - Math.exp(-dt * 3));
    const px = reducido ? 0 : ratonSuave.x * pose.mov;
    const py = reducido ? 0 : ratonSuave.y * pose.mov;

    camPos.lerp(destino.set(px * 1.3 + pan, py * 0.6, 0).add(pose.posicion), suave);
    camObj.lerp(destino.set(px * 0.4 + pan, py * 0.2, 0).add(pose.objetivo), suave);
    camera.position.copy(camPos);
    camera.lookAt(camObj);

    // el objeto bajo el mouse (o el del menú) se levanta un poquito
    const activa = seccionHover || seccionDock;
    const k = reducido ? 1 : 1 - Math.exp(-dt * 12);
    for (const obj of mundo.interactivos) {
      const alto = activa && !ACERCABLES[activa] && obj.userData.seccion === activa ? 0.14 : 0;
      obj.position.y += (obj.userData.baseY + alto - obj.position.y) * k;
    }

    pantallas.principal.tick();
    pantallas.trayectoria.tick(t);
    renderer.render(scene, camera);
  });

  requestAnimationFrame(() => requestAnimationFrame(() => carga.classList.add('listo')));
  return { reencuadrar };
}

try {
  escena3D = await iniciar3D();
} catch (err) {
  console.error(err);
  carga.classList.add('listo');
  pista.textContent = 'El 3D no cargó en este navegador, pero puedes usar el menú 👇';
}
