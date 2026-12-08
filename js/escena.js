// Construye el escritorio low-poly con formas básicas.
// Unidad: 1 = 10 cm. La superficie del escritorio está en y = 0 y la cámara mira hacia -z.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// ---------- utilidades ----------
const M = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.7, metalness: 0, ...extra });

function malla(geo, material) {
  const m = new THREE.Mesh(geo, material);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function caja(w, h, d, material, radio = 0) {
  const r = Math.min(radio, Math.min(w, h, d) / 2 - 0.001);
  const geo = r > 0.004 ? new RoundedBoxGeometry(w, h, d, 3, r) : new THREE.BoxGeometry(w, h, d);
  return malla(geo, material);
}

const cilindro = (rArriba, rAbajo, alto, material, lados = 16) =>
  malla(new THREE.CylinderGeometry(rArriba, rAbajo, alto, lados), material);

function pon(obj, x, y, z, padre) {
  obj.position.set(x, y, z);
  padre.add(obj);
  return obj;
}

function tubo(puntos, radio, material) {
  const curva = new THREE.CatmullRomCurve3(puntos.map((p) => new THREE.Vector3(...p)));
  return malla(new THREE.TubeGeometry(curva, 64, radio, 6, false), material);
}

// Cilindro que va del punto a al punto b
function barra(a, b, radio, material) {
  const va = new THREE.Vector3(...a);
  const dir = new THREE.Vector3(...b).sub(va);
  const m = cilindro(radio, radio, dir.length(), material, 8);
  m.position.copy(va).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return m;
}

// Aleatorio con semilla para que la escena se vea igual en cada visita
function azar(semilla) {
  return () => {
    semilla |= 0;
    semilla = (semilla + 0x6d2b79f5) | 0;
    let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function lienzo2D(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

function texturaCanvas(canvas) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---------- texturas procedurales ----------
function texturaMadera() {
  const [c, g] = lienzo2D(1024, 256);
  const r = azar(7);
  g.fillStyle = '#4b2515';
  g.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 160; i++) {
    const y = r() * 256;
    const a = 0.04 + r() * 0.12;
    g.strokeStyle = r() > 0.5 ? `rgba(130, 66, 34, ${a})` : `rgba(18, 7, 3, ${a + 0.05})`;
    g.lineWidth = 0.6 + r() * 2.6;
    g.beginPath();
    g.moveTo(0, y);
    for (let x = 0; x <= 1024; x += 48) g.lineTo(x, y + Math.sin(x * 0.006 + i) * 4);
    g.stroke();
  }
  return texturaCanvas(c);
}

function texturaTela() {
  const [c, g] = lienzo2D(256, 1024);
  const r = azar(21);
  const paleta = ['#0d6b34', '#0d6b34', '#0a4f27', '#101012', '#101012', '#b8222b', '#e8b828', '#1d4f9c', '#efe8da'];
  for (let x = 0; x < 256; ) {
    const w = 6 + Math.floor(r() * 26);
    g.fillStyle = paleta[Math.floor(r() * paleta.length)];
    g.fillRect(x, 0, w, 1024);
    x += w;
  }
  for (let y = 70; y < 1024; y += 150) {
    g.strokeStyle = r() > 0.5 ? '#efe8da' : '#e8b828';
    g.lineWidth = 5;
    g.beginPath();
    for (let x = 0; x <= 256; x += 16) g.lineTo(x, y + ((x / 16) % 2 ? 10 : -10));
    g.stroke();
    g.fillStyle = '#b8222b';
    for (let x = 8; x < 256; x += 32) {
      g.beginPath();
      g.moveTo(x, y + 22);
      g.lineTo(x + 9, y + 33);
      g.lineTo(x, y + 44);
      g.lineTo(x - 9, y + 33);
      g.fill();
    }
  }
  g.fillStyle = 'rgba(0, 0, 0, 0.14)';
  for (let y = 0; y < 1024; y += 4) g.fillRect(0, y, 256, 1);
  return texturaCanvas(c);
}

// ---------- escena ----------
export function construirEscena(scene, pantallas) {
  const interactivos = [];

  // Registra un objeto: guarda su sección/curiosidad y marca sus mallas para el raycast.
  function registrar(obj, datos) {
    scene.add(obj);
    obj.userData = { ...datos, baseY: obj.position.y };
    obj.traverse((o) => {
      if (o.isMesh) o.userData.raiz = obj;
    });
    if (datos.seccion) interactivos.push(obj);
    return obj;
  }

  const madera = M('#ffffff', { map: texturaMadera(), roughness: 0.55 });
  const negroMate = M('#1b1c1f', { roughness: 0.6 });
  const blanco = M('#f2f2ef', { roughness: 0.35 });
  const plata = M('#cfd2d6', { roughness: 0.3, metalness: 0.65 });
  const metal = M('#b9bcc2', { roughness: 0.3, metalness: 0.8 });

  // ---------- cuarto ----------
  // pared color blanco hueso
  const pared = new THREE.Mesh(new THREE.PlaneGeometry(90, 40), M('#e8e0d0', { roughness: 0.95 }));
  pared.receiveShadow = true;
  pared.position.set(0, 8, -3.9);
  scene.add(pared);

  const piso = new THREE.Mesh(new THREE.PlaneGeometry(90, 40), M('#24170f', { roughness: 0.9 }));
  piso.receiveShadow = true;
  piso.rotation.x = -Math.PI / 2;
  piso.position.set(0, -7.8, 10);
  scene.add(piso);

  // ---------- escritorio de madera ----------
  const mueble = new THREE.Group();
  scene.add(mueble);
  pon(caja(17, 0.45, 7.6, madera, 0.06), 0, -0.225, 0, mueble);
  pon(caja(16.4, 1.7, 0.3, madera), 0, -1.3, 3.4, mueble);
  for (const x of [-4.3, 4.3]) {
    pon(caja(5.4, 1.25, 0.12, madera, 0.03), x, -1.3, 3.6, mueble);
    pon(malla(new THREE.SphereGeometry(0.14, 12, 8), M('#2a1a10', { roughness: 0.4, metalness: 0.3 })), x, -1.25, 3.72, mueble);
  }
  for (const [x, z] of [[-8.1, -3.4], [8.1, -3.4], [-8.1, 3.4], [8.1, 3.4]]) {
    pon(caja(0.6, 7.6, 0.6, madera), x, -4.0, z, mueble);
  }
  // alfombrilla
  pon(caja(9.4, 0.05, 3.7, M('#3a3d43', { roughness: 0.95 }), 0.02), 0.2, 0.025, 1.15, scene);

  // ---------- tela típica colgada ----------
  const geoTela = new THREE.PlaneGeometry(3.6, 11, 28, 1);
  const pos = geoTela.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * 3.4) * 0.16);
  geoTela.computeVertexNormals();
  const tela = malla(geoTela, M('#ffffff', { map: texturaTela(), roughness: 0.95, side: THREE.DoubleSide }));
  tela.position.set(-9.7, 5.8, -3.7);
  registrar(tela, { curiosidad: 'tela' });

  // ---------- repisa con ganchos ----------
  const repisa = new THREE.Group();
  repisa.position.set(1.6, 0, -3.75);
  const maderaOscura = M('#3a2014', { roughness: 0.7 });
  pon(caja(8.6, 0.55, 0.16, maderaOscura, 0.03), 0, 8.15, 0.08, repisa);
  pon(caja(8.8, 0.22, 0.9, maderaOscura, 0.03), 0, 9.4, 0.45, repisa);
  for (const x of [-4.2, 4.2]) pon(caja(0.25, 1.5, 0.9, maderaOscura, 0.03), x, 8.6, 0.45, repisa);
  for (const x of [-2.6, -0.6, 1.2, 3.1]) {
    const gancho = malla(new THREE.TorusGeometry(0.1, 0.025, 6, 12, Math.PI), metal);
    gancho.rotation.z = Math.PI;
    pon(gancho, x, 7.85, 0.22, repisa);
  }
  const mosqueton = malla(new THREE.TorusGeometry(0.22, 0.04, 8, 20), metal);
  mosqueton.scale.set(0.6, 1.3, 1);
  pon(mosqueton, -2.6, 7.45, 0.24, repisa);
  pon(caja(0.6, 0.75, 0.18, M('#16171a', { roughness: 0.8 }), 0.1), -0.6, 7.35, 0.26, repisa);
  pon(caja(0.14, 0.9, 0.05, M('#2b2e33'), 0.02), 1.2, 7.4, 0.25, repisa);
  const caratula = malla(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 24), metal);
  caratula.rotation.x = Math.PI / 2;
  pon(caratula, 1.2, 7.15, 0.32, repisa);
  pon(malla(new THREE.TorusGeometry(0.12, 0.02, 6, 16), metal), 3.1, 7.65, 0.24, repisa);
  pon(malla(new THREE.CapsuleGeometry(0.1, 0.22, 4, 10), M('#c3262e', { roughness: 0.4 })), 3.1, 7.32, 0.25, repisa);
  registrar(repisa, { curiosidad: 'repisa' });

  // ---------- consola (izquierda) ----------
  const consola = new THREE.Group();
  consola.position.set(-6.9, 0, -0.9);
  consola.rotation.y = 0.12;
  const negroBrillo = M('#111215', { roughness: 0.3, metalness: 0.2 });
  pon(cilindro(0.75, 0.8, 0.12, negroBrillo, 24), 0, 0.06, 0, consola);
  pon(caja(0.55, 3.7, 2.2, negroBrillo, 0.08), 0, 1.98, 0, consola);
  const perfil = new THREE.Shape();
  perfil.moveTo(-1.15, 0.15);
  perfil.lineTo(1.1, 0.15);
  perfil.quadraticCurveTo(1.4, 2.0, 1.25, 3.9);
  perfil.quadraticCurveTo(0.1, 4.2, -1.3, 3.95);
  perfil.quadraticCurveTo(-1.0, 2.0, -1.15, 0.15);
  const geoPanel = new THREE.ExtrudeGeometry(perfil, {
    depth: 0.1, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 16,
  });
  for (const x of [0.3, -0.4]) {
    const panel = malla(geoPanel, blanco);
    panel.rotation.y = Math.PI / 2;
    pon(panel, x, 0, 0, consola);
  }
  pon(caja(0.6, 0.45, 0.6, blanco, 0.15), -0.05, 4.4, -0.5, consola);
  registrar(consola, { seccion: 'juegos', etiqueta: '🎮 Mis juegos favoritos' });

  // ---------- pila de libros: abre Libros y películas ----------
  const libros = new THREE.Group();
  libros.position.set(-6.2, 0, 2.85);
  libros.rotation.y = 0.12;
  const hojas = M('#efe6d2', { roughness: 0.95 });
  // ancho, grosor, fondo, color de la pasta, giro
  const pila = [
    [2.5, 0.34, 1.75, '#8a2a30', 0],
    [2.2, 0.28, 1.55, '#2c4c72', Math.PI + 0.16],   // este y el último, con las hojas hacia afuera
    [2.35, 0.24, 1.6, '#3f6a4a', -0.1],
    [1.9, 0.3, 1.35, '#c08a45', Math.PI + 0.24],
  ];
  let altura = 0;
  for (const [w, h, d, color, giro] of pila) {
    const pasta = M(color, { roughness: 0.6 });
    const libro = new THREE.Group();
    const tapa = 0.035;
    pon(caja(w, tapa, d, pasta, 0.012), 0, tapa / 2, 0, libro);
    pon(caja(w, tapa, d, pasta, 0.012), 0, h - tapa / 2, 0, libro);
    pon(caja(w - 0.04, h - 0.02, 0.06, pasta, 0.025), 0, h / 2, d / 2 - 0.03, libro); // lomo, hacia la cámara
    pon(caja(w - 0.1, h - tapa * 2, d - 0.1, hojas), 0, h / 2, -0.02, libro); // hojas
    libro.rotation.y = giro;
    pon(libro, 0, altura, 0, libros);
    altura += h;
  }
  registrar(libros, { seccion: 'librosPeliculas', etiqueta: '📚 Libros y películas' });

  // ---------- control ----------
  const control = new THREE.Group();
  control.position.set(-4.25, 0, 1.05);
  control.rotation.y = 0.3;
  const camo = M('#3b433e', { roughness: 0.55 });
  pon(caja(1.35, 0.3, 0.8, camo, 0.14), 0, 0.22, -0.05, control);
  for (const s of [-1, 1]) {
    const agarre = malla(new THREE.CapsuleGeometry(0.22, 0.45, 4, 10), camo);
    agarre.rotation.set(Math.PI / 2, 0, -s * 0.35);
    pon(agarre, s * 0.5, 0.2, 0.3, control);
    pon(cilindro(0.09, 0.1, 0.14, M('#1f2321'), 10), s * 0.22, 0.42, 0.12, control);
  }
  registrar(control, { seccion: 'juegos', etiqueta: '🎮 Mis juegos favoritos' });

  // ---------- trípode con teléfono ----------
  const tripode = new THREE.Group();
  tripode.position.set(-4.5, 0, -1.7);
  tripode.rotation.y = 0.24;
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 + 0.5;
    tripode.add(barra([0, 0.95, 0], [Math.cos(a) * 0.8, 0.02, Math.sin(a) * 0.8], 0.045, negroMate));
  }
  pon(cilindro(0.07, 0.07, 1.6, negroMate, 10), 0, 1.75, 0, tripode);
  pon(malla(new THREE.SphereGeometry(0.14, 12, 8), negroMate), 0, 2.6, 0, tripode);
  pon(caja(0.3, 0.85, 0.14, negroMate, 0.04), 0, 3.1, -0.06, tripode);
  pon(caja(1.65, 0.78, 0.09, M('#0c0c0e', { roughness: 0.25, metalness: 0.3 }), 0.08), 0, 3.1, 0.04, tripode);
  const pantallaRedes = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 0.66),
    new THREE.MeshBasicMaterial({ map: pantallas.redes, toneMapped: false }),
  );
  pon(pantallaRedes, 0, 3.1, 0.09, tripode);
  registrar(tripode, { seccion: 'redes', etiqueta: '📱 Mis redes sociales' });

  // cable rojo del teléfono
  scene.add(tubo([[-3.75, 3.0, -1.55], [-3.3, 1.6, -2.1], [-2.6, 0.06, -2.6], [-1.2, 0.05, -2.9]], 0.03, M('#c4252c', { roughness: 0.5 })));

  // ---------- teclado ----------
  const teclado = new THREE.Group();
  teclado.position.set(-1.6, 0.05, 1.25);
  teclado.rotation.y = 0.05;
  pon(caja(3.1, 0.26, 1.15, M('#15171b', { roughness: 0.5 }), 0.06), 0, 0.13, 0, teclado);
  const brillo = new THREE.Mesh(
    new THREE.PlaneGeometry(2.95, 1.0),
    new THREE.MeshBasicMaterial({ color: '#2bc8e8', toneMapped: false }),
  );
  brillo.rotation.x = -Math.PI / 2;
  pon(brillo, 0, 0.265, 0, teclado);

  const u = 0.19; // tamaño de una tecla
  const filas = [
    [...Array(13).fill(1), 2],
    [1.5, ...Array(12).fill(1), 1.5],
    [1.75, ...Array(11).fill(1), 2.25],
    [2.25, ...Array(10).fill(1), 2.75],
    [1.25, 1.25, 1.25, 6.25, 1.25, 1.25, 1.25, 1.25],
  ];
  const total = filas.reduce((n, f) => n + f.length, 0);
  const teclas = new THREE.InstancedMesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.18), M('#ffffff', { roughness: 0.45 }), total);
  teclas.castShadow = true;
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const posTecla = new THREE.Vector3();
  const escala = new THREE.Vector3();
  const col = new THREE.Color();
  let i = 0;
  filas.forEach((fila, r) => {
    let x = -7.5 * u;
    const z = (r - 2) * u;
    fila.forEach((ancho, k) => {
      posTecla.set(x + (ancho * u) / 2, 0.36, z);
      escala.set(ancho * u - u * 0.14, 0.15, u * 0.86);
      teclas.setMatrixAt(i, m4.compose(posTecla, q, escala));
      const oscura = ancho > 1 || (r === 0 && k === 0) || r === 4;
      teclas.setColorAt(i, col.set(oscura ? '#24272d' : '#e9ecef'));
      x += ancho * u;
      i++;
    });
  });
  teclado.add(teclas);
  pon(new THREE.PointLight('#3be6ff', 0.6, 2.5, 2), 0, 0.75, 0.2, teclado);
  registrar(teclado, { seccion: 'tecnologias', etiqueta: '⌨️ Tecnologías que uso' });

  // cable del teclado
  scene.add(tubo([[-1.5, 0.15, 0.66], [-1.2, 0.07, 0.1], [-0.6, 0.06, -1.0], [0.0, 0.07, -2.4]], 0.03, negroMate));

  // ---------- monitor principal ----------
  const monitor = new THREE.Group();
  monitor.position.set(0.6, 0, -2.0);
  const negroMon = M('#0d0e11', { roughness: 0.4, metalness: 0.2 });
  pon(caja(2.3, 0.1, 1.4, negroMon, 0.04), 0, 0.05, 0.1, monitor);
  pon(caja(0.4, 2.2, 0.18, negroMon, 0.05), 0, 1.15, -0.35, monitor);
  pon(caja(6.32, 3.72, 0.2, negroMon, 0.06), 0, 3.85, 0, monitor);
  pon(caja(3.6, 2.4, 0.3, negroMon, 0.1), 0, 3.6, -0.22, monitor);
  const pantalla = new THREE.Mesh(
    new THREE.PlaneGeometry(6.12, 3.5),
    new THREE.MeshBasicMaterial({ map: pantallas.principal.textura, toneMapped: false }),
  );
  pon(pantalla, 0, 3.87, 0.102, monitor);
  pon(new THREE.PointLight('#9db7ff', 7, 10, 2), 0, 3.3, 1.6, monitor);
  registrar(monitor, { seccion: 'proyectos', etiqueta: '🖥️ Mis proyectos' });

  // ---------- monitor secundario (derecha) ----------
  const monitor2 = new THREE.Group();
  monitor2.position.set(6.0, 0, -1.7);
  monitor2.rotation.y = -0.45;
  pon(cilindro(1.1, 1.15, 0.08, plata, 40), 0, 0.04, 0.2, monitor2);
  const cuello = caja(0.36, 2.0, 0.1, plata, 0.04);
  cuello.rotation.x = -0.12;
  pon(cuello, 0, 1.0, -0.15, monitor2);
  pon(caja(5.5, 3.2, 0.14, M('#e3e5e8', { roughness: 0.35, metalness: 0.4 }), 0.05), 0, 3.35, 0, monitor2);
  pon(caja(3.2, 2.0, 0.25, plata, 0.1), 0, 3.3, -0.18, monitor2);
  const pantalla2 = new THREE.Mesh(
    new THREE.PlaneGeometry(5.3, 2.98),
    new THREE.MeshBasicMaterial({ map: pantallas.trayectoria.textura, toneMapped: false }),
  );
  pon(pantalla2, 0, 3.42, 0.072, monitor2);
  pon(new THREE.PointLight('#8fb0ff', 3, 8, 2), 0, 3.0, 1.5, monitor2);
  registrar(monitor2, { seccion: 'trayectoria', etiqueta: '🧭 Mi trayectoria' });

  // ---------- audífonos acostados sobre la mesa ----------
  const audifonos = new THREE.Group();
  audifonos.position.set(6.6, 0.43, 2.1);
  audifonos.rotation.y = 0.35;
  const cuerpo = new THREE.Group(); // se arma de pie y luego se acuesta
  cuerpo.rotation.x = -Math.PI / 2;
  audifonos.add(cuerpo);
  const plataAuris = M('#b9bcc2', { roughness: 0.35, metalness: 0.5 });
  pon(malla(new THREE.TorusGeometry(0.95, 0.09, 8, 28, Math.PI), plataAuris), 0, 0.9, 0, cuerpo);
  const cojin = M('#55585e', { roughness: 0.95 });
  for (const s of [-1, 1]) {
    cuerpo.add(barra([s * 0.95, 0.9, 0], [s * 1.0, 0.5, 0], 0.05, plataAuris));
    pon(caja(0.42, 1.1, 0.85, plataAuris, 0.18), s * 1.02, 0, 0, cuerpo);
    pon(caja(0.28, 0.95, 0.72, cojin, 0.12), s * 0.78, 0, 0, cuerpo);
  }
  registrar(audifonos, { seccion: 'musica', etiqueta: '🎧 Mi música' });

  // ---------- mouse y teléfono sobre la alfombrilla ----------
  const raton = malla(new THREE.SphereGeometry(0.5, 12, 8), M('#1a2030', { roughness: 0.35, flatShading: true }));
  raton.scale.set(0.62, 0.34, 1);
  raton.position.set(3.1, 0.22, 1.6);
  raton.rotation.y = -0.1;
  registrar(raton, { curiosidad: 'raton' });

  const movil = new THREE.Group();
  movil.position.set(1.7, 0.05, 1.55);
  movil.rotation.y = 0.12;
  pon(caja(0.78, 0.09, 1.58, M('#4b6a3f', { roughness: 0.6 }), 0.1), 0, 0.045, 0, movil);
  const pantallaMovil = new THREE.Mesh(
    new THREE.PlaneGeometry(0.66, 1.42),
    new THREE.MeshBasicMaterial({ map: pantallas.telefono, color: '#bbbbbb', toneMapped: false }),
  );
  pantallaMovil.rotation.x = -Math.PI / 2;
  pon(pantallaMovil, 0, 0.092, 0, movil);
  registrar(movil, { curiosidad: 'telefono' });

  // ---------- detalles detrás de los monitores ----------
  // Mac mini
  const macMini = caja(1.3, 0.38, 1.3, plata, 0.12);
  macMini.position.set(2.6, 0.19, -3.1);
  registrar(macMini, { curiosidad: 'macMini' });
  pon(caja(0.8, 0.35, 0.5, negroMate, 0.08), -1.2, 0.175, -2.7, scene);
  pon(cilindro(0.35, 0.35, 0.08, blanco, 24), 1.9, 0.04, -2.6, scene);
  for (const puntos of [
    [[-1.0, 0.1, -2.5], [0.0, 0.05, -2.3], [1.2, 0.06, -2.6], [2.6, 0.05, -2.4], [3.4, 0.1, -2.6]],
    [[0.6, 0.6, -2.4], [0.9, 0.05, -2.9], [1.8, 0.05, -3.4], [2.5, -0.2, -3.85], [2.6, -4, -3.85]],
    [[7.6, 0.1, 1.8], [8.0, 0.05, 2.3], [8.35, 0.02, 2.8], [8.55, -0.2, 3.0], [8.6, -3, 3.1]],
  ]) {
    scene.add(tubo(puntos, 0.035, M('#0b0b0c', { roughness: 0.6 })));
  }

  // ---------- luces ----------
  scene.add(new THREE.HemisphereLight('#ffe3c4', '#1a0f08', 0.6));
  const sol = new THREE.DirectionalLight('#ffcf9a', 1.6);
  sol.position.set(-7, 15, 11);
  sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -13, right: 13, top: 13, bottom: -10, near: 1, far: 50 });
  sol.shadow.bias = -0.0004;
  sol.shadow.normalBias = 0.03;
  scene.add(sol, sol.target);
  const foco = new THREE.PointLight('#ffb36b', 120, 40, 2);
  foco.position.set(6, 12, 6);
  scene.add(foco);

  // ---------- datos para main.js ----------
  scene.updateMatrixWorld(true);
  const colisionables = [];
  scene.traverse((o) => {
    if (o.isMesh) colisionables.push(o);
  });

  return {
    interactivos,
    colisionables,
    monitor: {
      pantalla,
      centro: pantalla.getWorldPosition(new THREE.Vector3()),
      normal: new THREE.Vector3(0, 0, 1),
      ancho: 6.32,
      alto: 3.72,
    },
    monitor2: {
      pantalla: pantalla2,
      centro: pantalla2.getWorldPosition(new THREE.Vector3()),
      normal: new THREE.Vector3(0, 0, 1).applyQuaternion(pantalla2.getWorldQuaternion(new THREE.Quaternion())),
      // la cámara lo mira un poco desde la derecha para que el monitor principal no tape su orilla izquierda
      vista: new THREE.Vector3(0, 0, 1).applyQuaternion(pantalla2.getWorldQuaternion(new THREE.Quaternion())).add(new THREE.Vector3(0.38, 0, 0)).normalize(),
      ancho: 6.0,
      alto: 3.2,
    },
    // teléfono de las redes: se encuadra con un poco de aire alrededor
    telefono: {
      pantalla: pantallaRedes,
      centro: pantallaRedes.getWorldPosition(new THREE.Vector3()),
      normal: new THREE.Vector3(0, 0, 1).applyQuaternion(pantallaRedes.getWorldQuaternion(new THREE.Quaternion())),
      ancho: 2.6,
      alto: 1.4,
    },
  };
}
