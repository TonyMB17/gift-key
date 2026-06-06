# Log del Proyecto: 5 Meses Contigo

**Última actualización:** 6 de junio de 2026  
**Fase actual:** Vista única implementada → Fase 4 (responsive y pulido) siguiente  
**Destinatario:** Key (Keyla)  
**Creador:** Anthony

---

## Resumen Ejecutivo

El proyecto es una experiencia web romántica e interactiva para celebrar el quinto mes de aniversario (06/01/2026 – 06/06/2026). Toda la experiencia vive en `flower.html` con scroll continuo. El acceso está protegido en `index.html` con la fecha del primer beso (`23-12-2025`).

---

## Estado por Fase

| Fase | Descripción | Estado |
|------|-------------|--------|
| 1 | Preparación y estructura | ✅ Completada |
| 2 | Personalización visual (paleta neon, fuentes, AOS) | ✅ Completada |
| 3 | Contenido personalizado (textos, fotos, música) | ✅ Completada |
| 3b | Vista única con scroll (carta + sorpresa integradas) | ✅ Completada |
| 4 | Responsive y pulido visual | ✅ Completada |
| 5 | Publicación en GitHub Pages | ⏳ Pendiente |

---

## Arquitectura Actual

### Páginas HTML

| Archivo | Rol | Estado | Integrado al flujo |
|---------|-----|--------|-------------------|
| `index.html` | Portada con saludo animado | ✅ Funcional | ✅ Punto de entrada |
| `index.html` | **Página única**: auth, bienvenida, flores, playlist, timeline, galería, carta y sorpresa | ✅ Funcional | ✅ Experiencia completa |
| `flower.html` | Redirección a `index.html#flores` | ✅ | ✅ |
| `recuerdos.html` | Redirección a `flower.html#timeline` | ✅ | ✅ |
| `carta.html` | Redirección a `flower.html#carta` | ✅ | ✅ |
| `sorpresa.html` | Redirección a `flower.html#sorpresa` | ✅ | ✅ |

### Scripts

| Archivo | Función | Estado |
|---------|---------|--------|
| `main.js` | Animaciones al cargar flores | ✅ |
| `anim.js` | Lógica adicional de animación/letras | ✅ |
| `playlist.js` | Control de playlist (6 canciones) | ✅ |
| `recuerdos.js` | Timeline dinámico + galería + visor modal | ✅ |
| `sorpresa.js` | Confeti al llegar a sorpresa + música especial | ✅ |
| `auth.js` | Contraseña por fecha | ✅ |
| `app.js` | Botón animado + desbloqueo de scroll al regalo | ✅ |

### Estilos

| Archivo | Alcance | Estado |
|---------|---------|--------|
| `css/style.css` | Portada (`index.html`) | ✅ |
| `css/main.css` | Flores, playlist, base compartida | ✅ |
| `css/anniversary.css` | Timeline, galería, secciones de recuerdos | ✅ |
| `css/carta.css` | Página de carta | ✅ |
| `css/sorpresa.css` | Página de sorpresa | ✅ |

### Multimedia

| Recurso | Detalle | Estado |
|---------|---------|--------|
| `img/mes1/` – `img/mes5/` | 15 fotos de timeline (3+3+3+2+4) | ✅ Validadas |
| `img/Galeria/` | 22 fotos en orden aleatorio | ✅ Validadas |
| `sound/playlist/` | 6 canciones a 128 kbps | ✅ Validadas |
| `img/flowers.png` | Favicon | ✅ |

---

## Flujo de Navegación Actual

```text
index.html (portada)
    └── flower.html (vista única con scroll)
            ├── #flores      → Flores animadas + playlist
            ├── #story       → Intro de la historia
            ├── #timeline    → Línea de tiempo (5 meses)
            ├── #gallery     → Galería de fotos
            ├── #carta       → Carta personal
            └── #sorpresa    → Clausura con confeti y música

Nav fija: enlaces a cada sección (#flores, #story, #timeline, #gallery, #carta, #sorpresa)
```

### Recorrido emocional

| Capítulo | Sección | Estado |
|----------|---------|--------|
| 1. Bienvenida | `index.html` | ✅ |
| 2. Jardín de flores | `#flores` | ✅ |
| 3. Cinco recuerdos | `#timeline` | ✅ |
| 4. Galería de momentos | `#gallery` | ✅ |
| 5. Carta final | `#carta` | ✅ |
| 6. Sorpresa de cierre | `#sorpresa` | ✅ |

---

## Detalle por Sección

### ✅ Portada (`index.html`)

- Saludo animado letra por letra: "Hola Key 💝"
- Descripción personalizada para 5 meses
- Botón "Abre tu regalo ✨" → `flower.html`
- AOS: fade-in y fade-up

### ✅ Escena de flores (`flower.html`)

- Flores neon animadas (paleta azul `#00D9FF` / morado `#B700FF`)
- Playlist modal con 6 canciones (`playlist.js`)
- Título personalizado para Key
- Enlace "Ver nuestros recuerdos" → scroll a `#timeline`
- Timeline vertical y galería embebidas (mismo `recuerdos.js`)
- Visor de fotos modal

### ✅ Recuerdos (`recuerdos.js` + secciones en `flower.html`)

- 5 meses con etiquetas, títulos, descripciones y fotos
- Galería de 22 imágenes con orden aleatorio
- Animaciones reveal al hacer scroll
- `recuerdos.html` mantiene las mismas secciones de forma standalone

### ✅ Carta (`#carta` en `flower.html` + `css/carta.css`)

- Sección integrada después de la galería
- Carta personal para Key, firmada por Anthony
- Efecto de sobre con animación flip
- Botón "Siguiente: La Sorpresa →" hace scroll a `#sorpresa`

### ✅ Sorpresa (`#sorpresa` en `flower.html` + `css/sorpresa.css` + `sorpresa.js`)

- Confeti neon al hacer scroll hasta la sección
- Corazones flotantes 💙💜
- Botón de música especial (`angel.mp3`) con confeti adicional
- Botón "Volver arriba" → `#flores`

---

## Contenido Personalizado (desde `DATOS_PROYECTO.md`)

| Dato | Valor | Estado |
|------|-------|--------|
| Nombre | Keyla (Key) | ✅ |
| Fecha inicio | 06/01/2026 | ✅ |
| Quinto mes | 06/06/2026 | ✅ |
| Textos portada y flores | Personalizados | ✅ |
| Descripciones 5 meses | En `recuerdos.js` | ✅ |
| Carta final | En `carta.html` | ✅ |
| Sorpresa final | En `sorpresa.html` | ✅ |
| Playlist | 6 canciones | ✅ |

---

## Problemas y Deuda Técnica Conocida

1. **Responsive sin validar** — No se ha probado en 320px–1024px+.
2. **Imágenes sin optimizar** — Algunas pueden superar 500 KB.
3. **Git sin commitear** — Cambios locales pendientes de versionar.
4. **Nav con 6 ítems** — En móvil puede requerir scroll horizontal en la barra de navegación.

---

## Siguiente Paso: Responsive y Pulido (Fase 4)

| Prioridad | Tarea |
|-----------|-------|
| 1 | Validar responsive (móvil, tablet, desktop) |
| 2 | Optimizar imágenes para web |
| 3 | Probar audio en iOS, Chrome, Firefox, Safari |
| 4 | Revisar performance con Lighthouse |
| 5 | Commit y publicación en GitHub Pages |

---

## Archivos de Referencia del Proyecto

| Archivo | Propósito |
|---------|-----------|
| `PLAN_PROYECTO.md` | Plan maestro y fases de trabajo |
| `DATOS_PROYECTO.md` | Textos, fotos y datos personalizables |
| `LOG_PROYECTO.md` | Este archivo — estado actual y bitácora |

---

## Historial de Cambios

### 2026-06-06 — Corrección de scroll y diseño responsivo

- Ocultado de sección `#welcome` al abrir el regalo para evitar doble scroll en desktop y mobile.
- Solucionado error de doble scrollbar aplicando bloqueo y scroll a nivel `html` en lugar de `body`.
- Añadida animación de transición (fadeout + slide up) para ocultar `#welcome` de forma suave.
- Corregido markup de título `.titulo` para usar etiquetas `<span>` semánticas y compactar la altura en mobile, previniendo que los textos tapen las flores.
- Removido completamente el navbar (`.memory-nav`) en HTML, CSS y JS, ya que el flujo se descubrirá deslizando hacia abajo.
- Optimizado tiempo de carga inicial de fuentes agregando etiquetas `preconnect` para Google Fonts.

### 2026-06-06 — Unificación en index.html

- Toda la experiencia consolidada en `index.html`
- Flujo: contraseña → bienvenida → botón pulsante → scroll a flores y resto de secciones
- Nav aparece tras abrir el regalo; scroll bloqueado hasta pulsar el botón

### 2026-06-06 — Acceso con contraseña

- Pantalla de acceso en `index.html` con pregunta del primer beso
- `flower.html` redirige a portada si no hay sesión válida
- Respuesta aceptada en formatos `23-12-2025`, `23/12/2025`, etc.

### 2026-06-06 — Vista única implementada

- Carta y sorpresa integradas como secciones `#carta` y `#sorpresa` en `flower.html`
- Nav fija con enlaces a todas las secciones
- Creado `sorpresa.js` (confeti al scroll + música especial)
- `carta.html`, `sorpresa.html` y `recuerdos.html` redirigen a anclas en `flower.html`
- Siguiente paso: validar responsive y publicar

### 2026-06-06 — Estado inicial del log

- Documentado estado real del proyecto tras Fase 3
- Identificada brecha principal: carta y sorpresa sin integrar al flujo

---

*Para Key, con cariño. 💙💜*
