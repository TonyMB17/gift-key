# Plan del Proyecto: 5 Meses Contigo

## Objetivo

Crear una experiencia web romántica, interactiva y responsive para celebrar el quinto mes de aniversario, usando como base una plantilla moderna de flores animadas con paleta neon azul-morado.

La idea principal es que la página no sea solo un mensaje bonito, sino **un recorrido emocional sorprendente**: una entrada especial, flores animadas con transiciones elegantes, recuerdos desbloqueables, una carta final y una sorpresa de cierre.

Este es un **regalo de aniversario** diseñado para impresionar, emocionar y crear un recuerdo digital duradero.

## Base Actual

El proyecto ya cuenta con una plantilla interactiva y moderna compatible con GitHub Pages:

### Archivos HTML
- `index.html`: pantalla inicial con saludo animado y botón de entrada.
- `flower.html`: escena principal con flores neon animadas y música.
- `recuerdos.html`: línea de tiempo de meses y galería de fotos responsive.

### Estilos y Animaciones
- `css/style.css`: estilos de la pantalla inicial.
- `css/main.css`: estilos y animaciones de la escena de flores.
- `css/anniversary.css`: estilos de la página de recuerdos.
- **Fuentes Google**: "Norican" (principal) y "Fuzzy Bubbles" (secundaria).
- **Paleta de colores**: Neon azul (#00D9FF) y morado (#B700FF).
- **Animaciones AOS**: Scroll animations en todos los elementos clave.

### Scripts
- `main.js`: activa las animaciones al cargar.
- `anim.js`: lógica adicional de animación/letras.
- `playlist.js`: control de música de fondo.
- `recuerdos.js`: renderizado dinámico de timeline y galería con AOS.
- **AOS (Animate On Scroll)**: librería CDN para animaciones elegantes.

### Multimedia
- `img/flowers.png`: ícono/imagen base.
- `img/mes1/` a `img/mes5/`: fotos de cada mes.
- `img/Galeria/`: galería de momentos especiales.
- `sound/`: carpeta de música de fondo.

## Concepto Creativo

**Tema**: "Cinco meses floreciendo contigo" - Un regalo digital interactivo para sorprender y emocionar.

**Filosofía del Diseño**:
- Cada elemento debe causar sorpresa y admiración.
- Las animaciones deben ser elegantes, nunca abrumadoras.
- Los colores neon crean un ambiente moderno y vibrante.
- Las transiciones suave con AOS hacen la experiencia fluida.
- El flujo debe contar una historia emocional.

**Estructura del Recorrido** (Capítulos emocionales):

1. **Bienvenida** → Saludo personalizado con animación fade-in.
2. **Jardín de Flores** → Flores neon animadas con música de fondo.
3. **Cinco Recuerdos** → Línea de tiempo mes a mes con fotos.
4. **Galería de Momentos** → Mural interactivo de instantes especiales.
5. **Carta Final** → Mensaje personal que se revela con emoción.
6. **Sorpresa de Cierre** → Confeti, animaciones y mensaje de clausura.

**Diseño Visual**:
- Paleta: Neon azul (#00D9FF) y morado (#B700FF) sobre fondo oscuro.
- Fuentes elegantes: "Norican" para títulos, "Fuzzy Bubbles" para cuerpo.
- Animaciones suaves con AOS (fade-up, fade-in, zoom-in, flip).
- Cada flor representa un mes o un recuerdo importante.

## Funcionalidades Implementadas y Pendientes

### ✅ 1. Portada Personalizada (index.html)

**Estado**: Base implementada con animaciones.

Cambios realizados:
- ✅ Saludo con animación fade-in suave.
- ✅ Descripción con animación fade-up.
- ✅ Botón "ABRIR MI REGALO" con animación.

Pendiente:
- 🔄 Personalizar nombre de la pareja.
- 🔄 Personalizar frase de bienvenida.

---

### ✅ 2. Escena de Flores Animadas (flower.html)

**Estado**: Completamente implementada y estilizada.

Cambios realizados:
- ✅ Paleta visual actualizada a neon azul-morado.
- ✅ Fuentes elegantes implementadas.
- ✅ Título con animación fade-up.
- ✅ Enlace a recuerdos con animación.
- ✅ Control de música mejorado.

Pendiente:
- 🔄 Personalizar título principal.
- 🔄 Validar audio en diferentes navegadores.

---

### ✅ 3. Línea de Tiempo de Recuerdos (recuerdos.html)

**Estado**: Completamente funcional con animaciones cascada.

Cambios realizados:
- ✅ Timeline dinámico con 5 meses.
- ✅ Animaciones fade-up con delays escalonados.
- ✅ Fotos por mes desde `img/mes1/` a `img/mes5/`.
- ✅ Visor de fotos modal.

Pendiente:
- 🔄 Validar que las fotos se muestren correctamente.

---

### ✅ 4. Galería de Fotos Responsive

**Estado**: Completamente funcional con animaciones zoom.

Cambios realizados:
- ✅ Grid responsive con 2+ columnas.
- ✅ Animaciones zoom-in con delays.
- ✅ Visor modal elegante.
- ✅ Fallback para imágenes faltantes.

Pendiente:
- 🔄 Optimizar imágenes para velocidad.

---

### ⏳ 5. Carta Final

**Estado**: Página HTML creada ✅ | Contenido pendiente 🔄

Estructura implementada:
- ✅ Página `carta.html` con diseño elegante.
- ✅ Animaciones AOS en todos los elementos.
- ✅ Efecto de sobre visual (flip animation).
- ✅ Estructura de carta con secciones.
- 🔄 Personalizar contenido y mensaje.

Cómo usar:
- Abre `carta.html` en editor.
- Reemplaza el contenido placeholder con tu mensaje personal.
- Actualiza firma y fecha si lo deseas.

---

### ⏳ 6. Botón Sorpresa

**Estado**: Página HTML creada ✅ | Funcionalidades implementadas ✅

Características implementadas:
- ✅ Página `sorpresa.html` como clausura emocional.
- ✅ Confeti animado con canvas (efecto neon).
- ✅ Corazones flotantes con animación suave.
- ✅ Título principal con text-shadow neon.
- ✅ Mensajes motivadores con AOS.
- ✅ Botón para reproducir música especial.
- ✅ Navegación de regreso al inicio.

Cómo usar:
- El confeti se lanza automáticamente al cargar.
- Click en "Reproducir Música Especial" para reproducir audio.
- Los corazones flotan continuamente.
- La música seleccionada es `angel.mp3` (puedes cambiarla).

## Requisitos Responsive (Fase 4)

El proyecto debe verse impecable en:

| Dispositivo | Ancho | Estado |
|-------------|-------|--------|
| Móvil pequeño | 320px - 480px | ⏳ Por validar |
| Móvil grande | 481px - 767px | ⏳ Por validar |
| Tablet | 768px - 1024px | ⏳ Por validar |
| Desktop | 1025px+ | ⏳ Por validar |

### Criterios de Validación:

- ✅ Fuentes: Usar `clamp()` para tamaños variables (ya implementado en algunos).
- ⏳ Textos: Sin `letter-spacing` excesivo en móvil.
- ⏳ Alturas: Sin alturas fijas que corten contenido.
- ✅ Scroll: Corregido y validado (eliminado doble scroll ocultando welcome-hero).
- ✅ Flores: Validar que no tapen textos principales (reestructurado título con spans y alturas compactadas).
- ⏳ Botones: Mínimo 44x44px para fácil toque en móvil.
- ⏳ Imágenes: Optimizadas para web (max 500KB cada una).
- ⏳ Animaciones: AOS suave, no abrumador en móvil.
- ⏳ Audio: Validar autoplay en iOS y navegadores.
- ⏳ Performance: Cargar en <3 segundos en conexión 4G.

### Herramientas de Test:
- DevTools de Chrome/Firefox (responsive design mode).
- Lighthouse para performance.
- WebPageTest para velocidad real.
- Prueba en dispositivos físicos si es posible.

## Estructura Recomendada

Mantener el proyecto simple para GitHub Pages:

```text
/
+-- index.html
+-- flower.html
+-- recuerdos.html
+-- carta.html
+-- main.js
+-- anim.js
+-- css/
|   +-- style.css
|   +-- main.css
|   +-- anniversary.css
+-- img/
|   +-- flowers.png
|   +-- recuerdos/
+-- sound/
```

`anniversary.css` serviria para las nuevas secciones, sin mezclar demasiado con la animacion original de flores.

## Plan de Trabajo

### Fase 1: Preparacion ✅ COMPLETADA

- ✅ Corregir textos visibles principales.
- ✅ Renombrar títulos del navegador.
- ✅ Crear `DATOS_PROYECTO.md` para centralizar información.
- ✅ Definir estructura del proyecto.

### Fase 2: Personalizacion Visual ✅ COMPLETADA

- ✅ Actualizar fuentes a "Norican" (principal) y "Fuzzy Bubbles" (secundaria).
- ✅ Implementar paleta neon azul y morado en todos los archivos CSS.
- ✅ Agregar AOS (Animate On Scroll) a todos los archivos HTML.
- ✅ Crear animaciones elegantes en elementos clave:
  - Página de inicio: fade-in en saludo, fade-up en descripción y botón
  - Página de flores: fade-up en título y enlace
  - Página de recuerdos: fade-up en contenido y títulos
  - Timeline: cascada de fade-up con delays escalonados
  - Galería: zoom-in con delays variados

### Fase 3: Contenido Personalizado ✅ COMPLETADA

- ✅ Completar `DATOS_PROYECTO.md` con textos y datos.
- ✅ Crear página de carta (`carta.html`).
- ✅ Crear página de sorpresa (`sorpresa.html`).
- ✅ Personalizar mensajes en `index.html` y `flower.html`.
- ✅ Escribir carta personal en `carta.html`.
- ✅ Definir sorpresa final en `sorpresa.html`.
- ✅ Validar contenido de timeline y galería.

### Fase 4: Responsive y Pulido Visual ⏳ SIGUIENTE

- Ajustar estilos para celular, tablet y escritorio.
- Revisar tamaños de texto con `clamp()`.
- Revisar espaciados verticales.
- Validar que las animaciones AOS no rompan el layout.
- Optimizar imágenes para velocidad.
- Probar en navegadores reales (Chrome, Firefox, Safari).

### Fase 5: Publicacion ⏳ FINAL

- Probar localmente en navegador.
- Subir cambios a GitHub.
- Activar GitHub Pages.
- Revisar la URL publicada desde celular y escritorio.
- Validar que todas las animaciones y audios funcionan correctamente.

## Datos Pendientes

Estos datos deben completarse en `DATOS_PROYECTO.md`:

### Información Personal
- [ ] Nombre o apodo de tu pareja
- [ ] Fecha exacta de inicio de la relación
- [ ] Edad o signo zodiacal (opcional)

### Mensajes Personalizados
- [ ] Frase de bienvenida en `index.html`
- [ ] Título principal en `flower.html`
- [ ] Descripción de cada mes (5)
- [ ] Carta final completa
- [ ] Frase de cierre/sorpresa

### Contenido Visual
- [ ] Validar que las fotos de cada mes se carguen correctamente
- [ ] Validar que las fotos de galería se carguen correctamente
- [ ] Decidir si agregar emojis o símbolos especiales

### Multimedia
- [ ] Seleccionar canción de fondo (si deseas cambiarla)
- [ ] Seleccionar música para la sorpresa final (opcional)

## Prioridad Inmediata (Fase 3 y 4)

Ahora conviene trabajar en:

1. ✅ **COMPLETADA**: Actualizar visual y animaciones (Fase 2).
2. ✅ **COMPLETADA**: Completar contenido personalizado (Fase 3).
3. 🔄 **AHORA**: Revisar responsive en móvil, tablet y desktop.
4. ⏳ **LUEGO**: Optimizar imágenes y performance.
5. ⏳ **LUEGO**: Probar audios en diferentes navegadores.
6. ⏳ **FINAL**: Publicar en GitHub Pages (Fase 5).

Con esto el proyecto tendrá una experiencia completa, sorprendente y lista para impresionar.
