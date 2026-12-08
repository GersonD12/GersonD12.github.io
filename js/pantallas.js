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

// ---------- monitor secundario: mi trayectoria como un `git log` con enlaces ----------
const anio = (f) => String(f || '').slice(0, 4);

// hash corto estable para cada hito (solo decorativo)
const hash = (t) =>
  [...String(t)].reduce((a, ch) => (Math.imul(a, 31) + ch.charCodeAt(0)) >>> 0, 2166136261).toString(16).padStart(8, '0').slice(0, 7);

// Junta experiencia y formación, de la más nueva a la más vieja.
// Cada hito sabe qué abrir: { tipo: 'experiencia' | 'formacion', item }
export function hitosTrayectoria(c) {
  const hitos = [];
  for (const e of c.experiencia || []) {
    if (e.cv?.inicio) hitos.push({ id: `exp-${e.id}`, fecha: e.cv.inicio, texto: [e.puesto, e.lugar].filter(Boolean).join(' · '), color: '#40c4ff', icono: '💼', tipo: 'experiencia', item: e });
  }
  for (const f of c.formacion || []) {
    if (f.cv?.inicio) hitos.push({ id: `for-${f.id}`, fecha: f.cv.inicio, texto: f.corto || f.titulo, color: '#c678dd', icono: '🎓', tipo: 'formacion', item: f });
  }
  return hitos.sort((a, b) => (a.fecha < b.fecha ? 1 : -1));
}

function pantallaTrayectoria(c, renderer) {
  const W = 1400;
  const H = 788;
  const [cv, ctx] = lienzo(W, H);
  const tex = textura(cv, renderer);
  const hitos = hitosTrayectoria(c);
  const x0 = 70;
  const xg = x0 + 14;
  const yIni = 200;
  const alto = Math.min(86, Math.max(64, (H - yIni - 120) / Math.max(1, hitos.length)));
  const caben = Math.max(1, Math.floor((H - yIni - 110) / alto) + 1);
  const visibles = hitos.slice(0, caben);
  // zona clicable de cada línea
  const filas = visibles.map((h, i) => ({ h, y: yIni + i * alto, zona: { x: x0 - 20, y: yIni + i * alto - alto * 0.62, w: W - x0 - 30, h: alto } }));
  let cursor = true;
  let resaltado = null;

  function dibujar() {
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#121418';
    ctx.fillRect(0, 0, W, H);

    // barra de la ventana
    ctx.fillStyle = '#1c1f25';
    ctx.fillRect(0, 0, W, 58);
    ['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(34 + i * 30, 29, 9, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = '#8a91a0';
    ctx.font = `500 20px ${MONO}`;
    ctx.textAlign = 'center';
    ctx.fillText('mi-trayectoria — zsh', W / 2, 36);
    ctx.textAlign = 'left';

    // comando
    ctx.font = `600 30px ${MONO}`;
    ctx.fillStyle = '#39ff88';
    ctx.fillText('$', x0, 124);
    ctx.fillStyle = '#e6e9ef';
    ctx.fillText('git log --mi-trayectoria', x0 + 36, 124);

    // línea del historial
    if (filas.length > 1) {
      ctx.strokeStyle = '#3a3f4a';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(xg, filas[0].y - 10);
      ctx.lineTo(xg, filas[filas.length - 1].y - 10);
      ctx.stroke();
    }
    for (const { h, y, zona } of filas) {
      const activo = resaltado === h.id;
      if (activo) {
        ctx.fillStyle = 'rgba(64,196,255,0.12)';
        ctx.beginPath();
        ctx.roundRect(zona.x, zona.y, zona.w, zona.h, 12);
        ctx.fill();
      }
      ctx.fillStyle = h.color;
      ctx.beginPath();
      ctx.arc(xg, y - 10, activo ? 14 : 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = `400 26px ${MONO}`;
      ctx.fillStyle = '#e5c07b';
      ctx.fillText(hash(h.texto + h.fecha), xg + 40, y);
      ctx.fillStyle = '#8a91a0';
      ctx.fillText(anio(h.fecha), xg + 190, y);
      // el texto se ve como un enlace: subrayado y más brillante al pasar encima
      ctx.font = `500 31px ${MONO}`;
      const texto = recortar(ctx, h.texto, W - (xg + 290) - 110);
      ctx.fillStyle = activo ? '#ffffff' : '#9fd8ff';
      ctx.fillText(texto, xg + 290, y);
      const ancho = ctx.measureText(texto).width;
      ctx.fillStyle = activo ? '#ffffff' : 'rgba(159,216,255,0.45)';
      ctx.fillRect(xg + 290, y + 7, ancho, activo ? 3 : 2);
      ctx.fillStyle = activo ? '#40c4ff' : '#4b515c';
      ctx.fillText('↗', xg + 290 + ancho + 18, y);
    }
    if (hitos.length > visibles.length) {
      ctx.font = `400 24px ${MONO}`;
      ctx.fillStyle = '#6b7280';
      ctx.fillText(`… y ${hitos.length - visibles.length} más`, xg + 40, yIni + visibles.length * alto - 20);
    }

    // prompt con cursor
    const yp = H - 44;
    ctx.font = `600 30px ${MONO}`;
    ctx.fillStyle = '#39ff88';
    ctx.fillText('$', x0, yp);
    if (cursor) {
      ctx.fillStyle = '#40c4ff';
      ctx.fillRect(x0 + 36, yp - 26, 16, 32);
    }
    ctx.font = `400 22px ${MONO}`;
    ctx.fillStyle = '#6b7280';
    ctx.textAlign = 'right';
    ctx.fillText('toca una línea para abrirla', W - 50, yp);
    ctx.textAlign = 'left';
    tex.needsUpdate = true;
  }
  dibujar();

  return {
    textura: tex,
    // uv del raycast -> el hito bajo el puntero (o null)
    elementoEn(uv) {
      const x = uv.x * W;
      const y = (1 - uv.y) * H;
      const f = filas.find(({ zona: z }) => x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h);
      return f ? f.h : null;
    },
    resaltar(id) {
      if (id === resaltado) return;
      resaltado = id;
      dibujar();
    },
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
  const [cv, ctx] = lienzo(W * 2, H * 2); // doble resolución: la cámara se acerca a esta pantalla
  ctx.scale(2, 2);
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
    ctx.arc(x, 100, radio, 0, Math.PI * 2);
    ctx.fill();
    const icono = iconos[i];
    if (icono) {
      const s = radio * 1.05;
      ctx.drawImage(icono, x - s / 2, 100 - s / 2, s, s);
    } else {
      ctx.fillStyle = '#fff';
      ctx.font = `700 ${Math.round(radio * 0.85)}px ${FUENTE}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(r.emoji || r.nombre?.[0] || '•', x, 102);
    }
  });
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.font = `500 26px ${MONO}`;
  ctx.textAlign = 'center';
  ctx.fillText(redes[0]?.usuario || '@yo', W / 2, 198);
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.font = `400 15px ${MONO}`;
  ctx.fillText('toca para ver mis redes', W / 2, 238);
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
    trayectoria: pantallaTrayectoria(c, renderer),
    redes: pantallaRedes(c, iconosRedes, renderer),
    telefono: pantallaTelefono(renderer),
  };
}
