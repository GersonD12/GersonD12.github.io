# Formato del CV

Reglas para generar el CV a partir de `data/contenido.js`. El modelo es el CV de 2026
(una página, estilo sobrio, títulos de sección en azul con línea debajo).

## Principio

El CV **no crece** con cada proyecto nuevo: siempre es **1 página** y solo entra lo que más
demuestra de lo que soy capaz. Lo que no cabe sigue en el portafolio.

## De dónde sale cada cosa

| Sección del CV | Fuente en `contenido.js` |
|---|---|
| Encabezado | `nombre`, `cv.titular`, `cv.ubicacion`, `cv.correo`, `cv.enlaces` |
| Perfil profesional | `cv.perfil` |
| Experiencia profesional | `experiencia` |
| Proyecto destacado | `proyectos` |
| Competencias técnicas | `cv.competencias` |
| Formación y experiencia adicional | `formacion`, lo que sobra de `experiencia` y `proyectos` |

No se incluye teléfono ni datos sensibles: el repositorio es público. Si un CV necesita
teléfono, se agrega a mano al final.

## Metadatos `cv` de cada elemento

- `impacto`: 3 = alto, 2 = medio, 1 = bajo. Lo decide Gerson.
- `inicio` / `fin`: `'AAAA-MM'` o `'AAAA'`. `fin: null` = sigue activo.
- **Reciente** (se calcula, no se escribe): activo (`fin: null` con `inicio` conocido), o terminado hace menos de **24 meses**. Si faltan `inicio` y `fin`, no cuenta como reciente: hay que preguntarle las fechas a Gerson.
- `logros`: viñetas listas para el CV, en pasado y primera persona ("Diseñé…", "Optimicé…"), con números cuando los hay.
- `aprendizaje` (fuera del bloque `cv`): reflexión personal. **No va en el CV**; sirve para entrevistas o cartas de presentación.

Los metadatos no se ven en la página.

## Orden y límites

Ordenar siempre por: **impacto** (mayor primero), luego **reciente**, luego fecha de fin más nueva.

1. **Encabezado**: nombre, titular, ubicación · correo, enlaces.
2. **Perfil profesional**: un párrafo de 3–4 líneas. Actualizarlo si cambia lo principal (años de experiencia, proyecto estrella).
3. **Experiencia profesional**: hasta **3** trabajos con impacto ≥ 2. Cada uno con puesto | lugar, fechas y hasta **5** viñetas (menos en los más antiguos).
4. **Proyecto destacado**: **1** proyecto (2 como máximo si ambos tienen impacto 3 y son recientes), con rol, fechas y hasta **5** viñetas.
5. **Competencias técnicas**: las líneas de `cv.competencias`, en negrita la etiqueta.
6. **Formación y experiencia adicional**: en dos columnas, hasta **4** entradas cortas (título, lugar/fechas, 1–2 líneas). Entra la formación y lo mejor de lo que no cupo arriba (impacto ≥ 2).

Elementos con impacto 1, o con impacto 2 que no son recientes cuando falta espacio, se quedan fuera.
