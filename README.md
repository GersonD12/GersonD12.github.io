# Mi escritorio · portafolio 3D

Portafolio interactivo: mi escritorio real recreado en 3D (low-poly) con Three.js.

🌐 **En vivo:** https://gersond12.github.io/

Cada objeto abre una sección:

| Objeto | Sección |
|---|---|
| 🖥️ Monitor principal | Mi foto de fondo de pantalla y mis apps. Clic para acercarte; clic en un ícono abre la ficha del proyecto |
| 👋 Mi nombre (en el monitor) | Sobre mí |
| ⌨️ Teclado | Tecnologías que uso: lenguajes, frameworks y herramientas |
| 🎧 Audífonos | Mi música |
| 🎮 Consola / control | Juegos favoritos |
| 📱 Teléfono en el trípode | Redes sociales |
| 🖥️ Monitor 2 | Mi trayectoria como un `git log`. Clic para acercarte; clic en una línea abre esa experiencia o estudio |
| 🐭 Mouse, tablet, repisa, tela | Mensajitos sorpresa |

No usa ningún build ni `npm install`: son archivos estáticos listos para GitHub Pages.

## Editar el contenido

Todo está en **`data/contenido.js`**: nombre, proyectos, trayectoria, tecnologías, juegos, redes, música y los mensajes sorpresa.

- **Tu foto:** guárdala como `assets/foto.jpg` (horizontal, unos 1600×900 px). Es el fondo de pantalla del monitor; con `fondoEnfoque` eliges qué parte se ve.
- **Sobre mí:** se edita en `sobreMi` (bio, datos rápidos, "ahora mismo", gustos y botones).
- **Trayectoria:** se edita en `experiencia` y `formacion`. La pantalla del segundo monitor se arma sola con esas fechas.
- **Íconos y capturas de apps:** guárdalos en `assets/proyectos/` y pon la ruta en `icono` / `capturas`.
- **Spotify:** pega el link de una playlist en `musica.playlist` y se muestra el reproductor.

## Verlo en tu compu

```bash
python3 -m http.server 5173
```

Luego abre http://localhost:5173 (abrir `index.html` con doble clic no funciona por los módulos de JavaScript).

## Publicar en GitHub Pages

1. Sube estos archivos a tu repositorio (rama `main`, en la raíz).
2. En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. En uno o dos minutos queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.
   Si el repo se llama `TU-USUARIO.github.io`, queda directo en `https://TU-USUARIO.github.io/`.

## Estructura

```
index.html          página y menú
css/estilos.css     estilos de la interfaz y los modales
data/contenido.js   ✏️ tu contenido
js/main.js          cámara, mouse/touch, clics
js/escena.js        modelos 3D del escritorio (formas básicas)
js/pantallas.js     lo que se ve en los monitores y teléfonos
js/modales.js       contenido de cada modal
assets/             tus imágenes
```

## Ideas para mejorarlo después

- Reemplazar piezas por modelos `.glb` hechos en Blender (consola, audífonos, teclado).
- "Hornear" la iluminación en Blender para que se vea más realista y cargue más ligero.
