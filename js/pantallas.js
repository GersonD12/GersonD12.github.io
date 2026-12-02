// Dibuja el contenido de las pantallas (monitores y teléfonos) en canvas 2D
// y lo usa como textura en la escena 3D.
import * as THREE from 'three';

const FUENTE = '"Space Grotesk", system-ui, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, monospace';

const colorSeguro = (c, defecto) => (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c || '') ? c : defecto);

function cargarImagen(src) {
  return new Promise((ok) => {
    if (!src) return ok(null);
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = () => ok(null);
    img.src = src;
  });
}

function lienzo(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

function textura(canvas, renderer) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}

function imagenCubre(ctx, img, x, y, w, h) {
  const r = Math.max(w / img.width, h / img.height);
  const iw = img.width * r;
  const ih = img.height * r;
  ctx.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
}

function recortar(ctx, texto, max) {
  texto = String(texto ?? '');
  if (ctx.measureText(texto).width <= max) return texto;
  while (texto.length > 1 && ctx.measureText(texto + '…').width > max) texto = texto.slice(0, -1);
  return texto + '…';
}

function oscurecer(hex, f) {
  return '#' + new THREE.Color(hex).multiplyScalar(f).getHexString();
}

function brillo(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

const iniciales = (nombre) =>
  String(nombre || '?').trim().split(/\s+/).map((s) => s[0]).slice(0, 2).join('').toUpperCase();

// ---------- monitor principal: tu foto de fondo + tu nombre + apps ----------
function pantallaPrincipal(c, foto, iconos, renderer) {
  const W = 1600;
  const H = 915;
  const [cv, ctx] = lienzo(W, H);
  const tex = textura(cv, renderer);
  const proyectos = c.proyectos || [];
  const n = proyectos.length;
  const limitar = (v, d) => Math.max(0, Math.min(1, Number.isFinite(+v) ? +v : d));
  const enfoque = { x: limitar(c.fondoEnfoque?.x, 0.5), y: limitar(c.fondoEnfoque?.y, 0.4) };

  // apps: cuadrícula en el lado derecho
  const cols = n > 6 ? 3 : 2;
  const filas = Math.max(1, Math.ceil(n / cols));
  const tam = filas <= 3 ? 122 : filas === 4 ? 96 : 78;
  const celdaW = cols === 2 ? 220 : 160;
  const area = { x: W - 40 - cols * celdaW, y: 200, h: H - 240 };
  const celdaH = Math.min(area.h / filas, tam + 90);
  const rects = proyectos.map((p, i) => {
    const x = area.x + (i % cols) * celdaW;
    const y = area.y + Math.floor(i / cols) * celdaH;
    return { p, img: iconos[i], x: x + (celdaW - tam) / 2, y, celda: { x, y: y - 10, w: celdaW, h: tam + 64 } };
  });

  const zonas = { perfil: null, barra: null }; // zonas clicables de "sobre mí"
  let resaltado = null; // 'perfil' o id de un proyecto
  let minuto = -1;

  function fondo() {
    if (foto) {
      const r = Math.max(W / foto.width, H / foto.height);
      const iw = foto.width * r;
      const ih = foto.height * r;
      ctx.drawImage(foto, (W - iw) * enfoque.x, (H - ih) * enfoque.y, iw, ih);
    } else {
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, '#24305e');
      g.addColorStop(1, '#0b0d18');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      brillo(ctx, 1250, 180, 560, 'rgba(64, 196, 255, 0.22)');
      brillo(ctx, 260, 860, 520, 'rgba(255, 150, 80, 0.18)');
      // silueta de respaldo: aquí va tu foto
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.beginPath();
      ctx.arc(700, 330, 120, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(700, 760, 270, 260, 0, Math.PI, 0);
      ctx.fill();
    }
    // capas oscuras para que el texto se lea sobre cualquier foto
    let g = ctx.createLinearGradient(area.x - 220, 0, W, 0);
    g.addColorStop(0, 'rgba(6,8,16,0)');
    g.addColorStop(1, 'rgba(6,8,16,0.62)');
    ctx.fillStyle = g;
    ctx.fillRect(area.x - 220, 0, W - area.x + 220, H);
    g = ctx.createLinearGradient(0, H - 400, 0, H);
    g.addColorStop(0, 'rgba(6,8,16,0)');
    g.addColorStop(1, 'rgba(6,8,16,0.55)');
    ctx.fillStyle = g;
    ctx.fillRect(0, H - 400, W, 400);
  }

  function barraSuperior() {
    ctx.fillStyle = 'rgba(10,12,20,0.5)';
    ctx.fillRect(0, 0, W, 44);
    ctx.font = `600 20px ${FUENTE}`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    const texto = '◉  ' + c.nombre;
    zonas.barra = { x: 0, y: 0, w: 44 + ctx.measureText(texto).width, h: 44 };
    if (resaltado === 'perfil') {
      ctx.fillStyle = 'rgba(64,196,255,0.3)';
      ctx.fillRect(0, 0, zonas.barra.w, 44);
    }
    ctx.fillStyle = '#eef2fa';
    ctx.fillText(texto, 24, 23);
    ctx.textAlign = 'right';
    ctx.fillText(new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' }), W - 24, 23);
  }

  function tarjetaPerfil() {
    const activo = resaltado === 'perfil';
    const pad = 36;
    const boton = 'Sobre mí  →';
    ctx.font = `700 66px ${FUENTE}`;
    const wNombre = ctx.measureText(c.nombre).width;
    ctx.font = `400 24px ${MONO}`;
    const wTitulo = ctx.measureText(c.titulo || '').width;
    ctx.font = `600 20px ${FUENTE}`;
    const wBoton = ctx.measureText(boton).width + 44;
    ctx.font = `500 19px ${FUENTE}`;
    const wEstado = c.estado ? ctx.measureText(c.estado).width + 40 : 0;
    const w = Math.min(area.x - 160, Math.max(420, wNombre, wTitulo, wBoton + wEstado) + pad * 2);
    const h = 252;
    const x = 48;
    const y = H - 48 - h;
    zonas.perfil = { x, y, w, h };

    ctx.save();
    if (activo) {
      ctx.shadowColor = '#40c4ff';
      ctx.shadowBlur = 44;
    }
    ctx.fillStyle = activo ? 'rgba(14,20,36,0.8)' : 'rgba(10,12,22,0.62)';
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 34);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = activo ? 'rgba(64,196,255,0.95)' : 'rgba(255,255,255,0.14)';
    ctx.lineWidth = activo ? 3 : 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 34);
    ctx.stroke();

    const max = w - pad * 2;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = 'rgba(255,255,255,0.62)';
    ctx.font = `400 21px ${MONO}`;
    ctx.fillText('hola, soy 👋', x + pad, y + 54);
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 66px ${FUENTE}`;
    ctx.fillText(recortar(ctx, c.nombre, max), x + pad, y + 124);
    ctx.fillStyle = '#a9bddb';
    ctx.font = `400 24px ${MONO}`;
    ctx.fillText(recortar(ctx, c.titulo, max), x + pad, y + 164);

    const by = y + 190;
    ctx.fillStyle = activo ? '#40c4ff' : 'rgba(64,196,255,0.2)';
    ctx.beginPath();
    ctx.roundRect(x + pad, by, wBoton, 40, 20);
    ctx.fill();
    ctx.fillStyle = activo ? '#06121c' : '#bfefff';
    ctx.font = `600 20px ${FUENTE}`;
    ctx.textBaseline = 'middle';
    ctx.fillText(boton, x + pad + 22, by + 21);
    if (c.estado && wBoton + wEstado <= max) {
      const ex = x + pad + wBoton + 22;
      ctx.fillStyle = '#39ff88';
      ctx.beginPath();
      ctx.arc(ex + 6, by + 20, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#c9ffe0';
      ctx.font = `500 19px ${FUENTE}`;
      ctx.fillText(c.estado, ex + 22, by + 21);
    }
  }

  function apps() {
    const x0 = area.x + (celdaW - tam) / 2;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.65)';
    ctx.shadowBlur = 14;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 34px ${FUENTE}`;
    ctx.fillText('Mis proyectos', x0, 118);
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = `400 18px ${MONO}`;
    ctx.fillText(`toca una app · ${n} ${n === 1 ? 'proyecto' : 'proyectos'}`, x0, 150);
    ctx.restore();

    for (const r of rects) {
      const activo = r.p.id === resaltado;
      const w = tam * (activo ? 1.08 : 1);
      const x = r.x - (w - tam) / 2;
      const y = r.y - (w - tam) / 2;
      const col = colorSeguro(r.p.color, '#5b8cff');
      ctx.save();
      ctx.shadowColor = activo ? col : 'rgba(0,0,0,0.5)';
      ctx.shadowBlur = activo ? 44 : 18;
      ctx.shadowOffsetY = activo ? 0 : 6;
      const gi = ctx.createLinearGradient(x, y, x, y + w);
      gi.addColorStop(0, col);
      gi.addColorStop(1, oscurecer(col, 0.45));
      ctx.fillStyle = gi;
      ctx.beginPath();
      ctx.roundRect(x, y, w, w, w * 0.24);
      ctx.fill();
      ctx.restore();
      if (r.img) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(x, y, w, w, w * 0.24);
        ctx.clip();
        imagenCubre(ctx, r.img, x, y, w, w);
        ctx.restore();
      } else {
        ctx.fillStyle = 'rgba(255,255,255,0.13)';
        ctx.beginPath();
        ctx.roundRect(x + 5, y + 5, w - 10, w * 0.42, [w * 0.2, w * 0.2, 10, 10]);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = `${Math.round(w * 0.5)}px ${FUENTE}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(r.p.emoji || '📱', x + w / 2, y + w / 2 + w * 0.04);
      }
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#ffffff';
      ctx.font = `500 ${tam > 100 ? 23 : 19}px ${FUENTE}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(recortar(ctx, r.p.nombre, celdaW - 16), r.x + tam / 2, r.y + tam + 42);
      ctx.restore();
    }
  }

  function dibujar() {
    fondo();
    barraSuperior();
    tarjetaPerfil();
    apps();
    tex.needsUpdate = true;
  }

  return {
    textura: tex,
    // uv del raycast -> { tipo: 'perfil' } | { tipo: 'proyecto', proyecto } | null
    elementoEn(uv) {
      const x = uv.x * W;
      const y = (1 - uv.y) * H;
      const dentro = (z) => z && x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h;
      if (dentro(zonas.perfil) || dentro(zonas.barra)) return { tipo: 'perfil' };
      const r = rects.find((r) => dentro(r.celda));
      return r ? { tipo: 'proyecto', proyecto: r.p } : null;
    },
    resaltar(clave) {
      if (clave === resaltado) return;
      resaltado = clave;
      dibujar();
    },
    tick() {
      const m = new Date().getMinutes();
      if (m !== minuto) {
        minuto = m;
        dibujar();
      }
    },
  };
}

// ---------- monitor secundario: editor de código decorativo ----------
const CODIGO = [
  "import 'package:vida/cafe.dart';",
  '',
  'class Yo extends StatelessWidget {',
  '  Yo({super.key});',
  '',
  "  final pasion = 'crear apps';",
  '  final combustible = Cafe.doble();',
  '',
  '  @override',
  '  Widget build(BuildContext context) {',
  '    return Escritorio(',
  '      modo: Modo.nocturno,',
  '      musica: true,',
  '      bugs: 0, // 🤞',
  '    );',
  '  }',
  '}',
];
const PALABRAS = new Set(['import', 'class', 'extends', 'final', 'return', 'const', 'super', 'true', 'false', 'var', 'void']);

function colorear(linea) {
  const partes = [];
  const re = /(\/\/.*$)|('[^']*')|(@\w+)|(\b\d+\b)|([A-Za-z_]\w*)|(\s+|.)/gu;
  let m;
  while ((m = re.exec(linea))) {
    const t = m[0];
    const siguiente = linea[m.index + t.length];
    let col = '#abb2bf';
    if (m[1]) col = '#7f848e';
    else if (m[2]) col = '#98c379';
    else if (m[3]) col = '#c678dd';
    else if (m[4]) col = '#d19a66';
    else if (m[5]) {
      if (PALABRAS.has(t)) col = '#c678dd';
      else if (/^[A-Z]/.test(t)) col = '#e5c07b';
      else if (siguiente === '(') col = '#61afef';
      else if (siguiente === ':') col = '#e06c75';
    }
    partes.push([t, col]);
  }
  return partes;
}

function pantallaCodigo(renderer) {
  const W = 1400;
  const H = 788;
  const [cv, ctx] = lienzo(W, H);
  const tex = textura(cv, renderer);
  const lineas = CODIGO.map(colorear);
  let cursor = true;

  function dibujar() {
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#1b1d23';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#14161a';
    ctx.fillRect(0, 0, 60, H);
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i === 0 ? '#c8cdd6' : '#4b515c';
      ctx.beginPath();
      ctx.roundRect(18, 30 + i * 62, 24, 24, 6);
      ctx.fill();
    }
    ctx.fillStyle = '#17191e';
    ctx.fillRect(60, 0, 270, H);
    ctx.font = `600 15px ${MONO}`;
    ctx.fillStyle = '#8a91a0';
    ctx.fillText('EXPLORADOR', 82, 34);
    const archivos = [
      ['▾ lib', 0, '#c8cdd6'], ['main.dart', 1, '#8fb7ff'], ['yo.dart', 1, '#ffffff'], ['cafe.dart', 1, '#8fb7ff'],
      ['▸ widgets', 1, '#c8cdd6'], ['▸ assets', 0, '#c8cdd6'], ['pubspec.yaml', 0, '#d19a66'], ['README.md', 0, '#8a91a0'],
    ];
    archivos.forEach(([nombre, nivel, col], i) => {
      const y = 78 + i * 34;
      if (nombre === 'yo.dart') {
        ctx.fillStyle = 'rgba(64,196,255,0.14)';
        ctx.fillRect(60, y - 22, 270, 32);
      }
      ctx.fillStyle = col;
      ctx.font = `400 17px ${MONO}`;
      ctx.fillText(nombre, 84 + nivel * 22, y);
    });
    ctx.fillStyle = '#17191e';
    ctx.fillRect(330, 0, W - 330, 46);
    ctx.fillStyle = '#1b1d23';
    ctx.fillRect(330, 0, 170, 46);
    ctx.fillStyle = '#40c4ff';
    ctx.fillRect(330, 0, 170, 3);
    ctx.font = `400 17px ${MONO}`;
    ctx.fillStyle = '#e6e9ef';
    ctx.fillText('yo.dart', 360, 29);
    ctx.fillStyle = '#7d8492';
    ctx.fillText('cafe.dart', 530, 29);

    const x0 = 420;
    const y0 = 100;
    ctx.font = `400 21px ${MONO}`;
    lineas.forEach((partes, i) => {
      const y = y0 + i * 34;
      ctx.fillStyle = '#4b515c';
      ctx.textAlign = 'right';
      ctx.fillText(String(i + 1), x0 - 28, y);
      ctx.textAlign = 'left';
      let x = x0;
      for (const [t, col] of partes) {
        ctx.fillStyle = col;
        ctx.fillText(t, x, y);
        x += ctx.measureText(t).width;
      }
      if (i === 13 && cursor) {
        ctx.fillStyle = '#40c4ff';
        ctx.fillRect(x + 4, y - 22, 3, 28);
      }
    });
    ctx.fillStyle = '#0e7490';
    ctx.fillRect(0, H - 34, W, 34);
    ctx.fillStyle = '#e8f7ff';
    ctx.font = `400 16px ${MONO}`;
    ctx.fillText('main   ✓ 0 errores   Dart   UTF-8', 20, H - 11);
    tex.needsUpdate = true;
  }
  dibujar();

  return {
    textura: tex,
    tick(t) {
      const visible = Math.floor(t * 1.8) % 2 === 0;
      if (visible !== cursor) {
        cursor = visible;
        dibujar();
      }
    },
  };
}

// ---------- teléfono del trípode: adelanto de redes ----------
function pantallaRedes(c, iconos, renderer) {
  const W = 600;
  const H = 264;
  const [cv, ctx] = lienzo(W, H);
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#1a1033');
  g.addColorStop(1, '#3a1440');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const redes = (c.redes || []).slice(0, 7);
  const paso = Math.min(120, (W - 40) / Math.max(1, redes.length));
  const radio = Math.min(42, paso * 0.4);
  const x0 = W / 2 - ((redes.length - 1) * paso) / 2;
  redes.forEach((r, i) => {
    const x = x0 + i * paso;
    ctx.fillStyle = colorSeguro(r.color, '#7b5cff');
    ctx.beginPath();
    ctx.arc(x, 110, radio, 0, Math.PI * 2);
    ctx.fill();
    const icono = iconos[i];
    if (icono) {
      const s = radio * 1.05;
      ctx.drawImage(icono, x - s / 2, 110 - s / 2, s, s);
    } else {
      ctx.fillStyle = '#fff';
      ctx.font = `700 ${Math.round(radio * 0.85)}px ${FUENTE}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(r.emoji || r.nombre?.[0] || '•', x, 112);
    }
  });
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.font = `500 26px ${MONO}`;
  ctx.textAlign = 'center';
  ctx.fillText(redes[0]?.usuario || '@yo', W / 2, 212);
  return textura(cv, renderer);
}

// ---------- teléfono sobre la alfombrilla ----------
function pantallaTelefono(renderer) {
  const W = 280;
  const H = 600;
  const [cv, ctx] = lienzo(W, H);
  ctx.fillStyle = '#081013';
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 10) ctx.lineTo(x, 320 + i * 44 + Math.sin(x / 40 + i * 1.3) * 20);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fillStyle = `rgba(40, 200, 190, ${0.16 + i * 0.13})`;
    ctx.fill();
  }
  ctx.fillStyle = '#e8fffb';
  ctx.font = `600 66px ${FUENTE}`;
  ctx.textAlign = 'center';
  ctx.fillText(new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' }), W / 2, 150);
  return textura(cv, renderer);
}

export async function crearPantallas(c, renderer) {
  const [foto, iconos, iconosRedes] = await Promise.all([
    cargarImagen(c.foto),
    Promise.all((c.proyectos || []).map((p) => cargarImagen(p.icono))),
    Promise.all((c.redes || []).slice(0, 7).map((r) => cargarImagen(r.icono))),
  ]);
  const principal = pantallaPrincipal(c, foto, iconos, renderer);
  principal.tick();
  return {
    principal,
    codigo: pantallaCodigo(renderer),
    redes: pantallaRedes(c, iconosRedes, renderer),
    telefono: pantallaTelefono(renderer),
  };
}
