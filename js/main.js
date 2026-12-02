import * as THREE from 'three';
import { contenido } from '../data/contenido.js';
import { abrirSeccion, abrirProyecto, cerrarModal, modalAbierto } from './modales.js';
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

let modo = 'general'; // 'general' o 'monitor'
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
  volver.hidden = nuevo !== 'monitor';
  ocultarEtiqueta();
  escena3D?.reencuadrar();
}

function activarSeccion(seccion) {
  ocultarPista();
  if (seccion === 'proyectos' && escena3D) irA('monitor');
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
volver.addEventListener('click', () => irA('general'));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (modalAbierto()) cerrarModal();
  else if (modo === 'monitor') irA('general');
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

    if (modo === 'monitor') {
      const { centro, normal, ancho, alto } = mundo.monitor;
      return { objetivo: centro.clone(), posicion: centro.clone().addScaledVector(normal, distancia(ancho * 1.08, alto * 1.25)), pan: 0, mov: 0.2 };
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
    // ¿qué hay en la pantalla del monitor bajo el puntero? (tu nombre o una app)
    const elemento = h.object === mundo.monitor.pantalla && h.uv ? pantallas.principal.elementoEn(h.uv) : null;
    return { datos: raiz.userData, elemento };
  }

  function hover(x, y) {
    const g = golpe(x, y);
    const el = g?.elemento;
    pantallas.principal.resaltar(el ? (el.tipo === 'perfil' ? 'perfil' : el.proyecto.id) : null);
    const seccion = g?.datos.seccion;
    seccionHover = seccion && seccion !== 'proyectos' ? seccion : null;

    let texto = '';
    if (el?.tipo === 'perfil') texto = '👋 Sobre mí';
    else if (el) texto = `${el.proyecto.emoji || '📱'} ${el.proyecto.nombre}`;
    else if (seccion === 'proyectos') texto = modo === 'monitor' ? '' : '🖥️ Mis proyectos · clic para acercarte';
    else if (g?.datos.etiqueta) texto = g.datos.etiqueta;

    const clicable = g && (el || (seccion && !(seccion === 'proyectos' && modo === 'monitor')) || g.datos.curiosidad);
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
      if (modo === 'monitor') irA('general');
      return;
    }
    if (g.elemento?.tipo === 'perfil') return abrirSeccion('sobreMi');
    if (g.elemento) return abrirProyecto(g.elemento.proyecto);
    const { seccion, curiosidad } = g.datos;
    if (seccion === 'proyectos') {
      if (modo !== 'monitor') irA('monitor');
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
      const alto = activa && activa !== 'proyectos' && obj.userData.seccion === activa ? 0.14 : 0;
      obj.position.y += (obj.userData.baseY + alto - obj.position.y) * k;
    }

    pantallas.principal.tick();
    pantallas.codigo.tick(t);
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
