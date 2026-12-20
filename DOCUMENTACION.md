# Portafolio Matias Minig · Documentación del rediseño 2026

Sitio personal publicado en GitHub Pages: <https://matiasminig.github.io/Portafolio/>

---

## 1. Objetivo del rediseño

| Antes (2023) | Ahora (2026) |
|---|---|
| Perfil de **desarrollador** (front/back) | Perfil de **Analista Funcional · UX/UI · IA** |
| Experiencia actual: "prácticas autodidactas" | Experiencia actual: **Enel Group** (oct 2024 – hoy) |
| Barras de habilidades con % | Habilidades agrupadas en etiquetas |
| Plantilla con secciones ocultas (una sola "pantalla") | Página única con scroll y navegación por secciones |
| Solo modo oscuro, fondo con foto | Modo claro y oscuro, fondo limpio |
| 7 librerías externas (14 MB en `vendor/`) | Solo Bootstrap 5.3 e Iconos por CDN |
| Teléfono, fecha de nacimiento y edad publicados | Solo email, LinkedIn y GitHub (menos spam) |

Los proyectos de desarrollo **no se borraron**. Se movieron a la sección "Laboratorio de desarrollo" y se presentan como base técnica.

---

## 2. Estructura de archivos

```
Portafolio/
├── index.html              ← toda la página
├── .nojekyll               ← le dice a GitHub Pages que no use Jekyll
├── DOCUMENTACION.md        ← este archivo
└── assets/
    ├── Matias-Minig-CV.pdf ← CV actualizado (Analista Funcional SSR, dic 2026)
    ├── css/style.css       ← estilos propios
    ├── js/main.js          ← interacciones (tema, menú, animaciones)
    └── img/
        ├── perfil.jpg      ← foto principal (4:5, recortada sin la marca de Gemini)
        ├── ciclismo.jpg    ← foto de "Sobre mí"
        ├── bix/            ← 6 pantallas conceptuales del caso Bix (generadas a partir del PRD)
        ├── keepitfit/      ← 13 pantallas del caso KeepItFit (600px de ancho, JPG)
        ├── calix/          ← 9 pantallas del caso CaliX, cada una en versión -dark.jpg y -light.jpg
        ├── og-image.jpg    ← imagen de preview al compartir el link (1200×630)
        └── favicon.png
```

### Qué borrar del repo actual
- `assets/vendor/` completa (glightbox, isotope, swiper, waypoints, purecounter, boxicons, remixicon y bootstrap local).
- `_config.yml` (lo reemplaza `.nojekyll`).
- `assets/img/bg.jpg` y `assets/img/me.jpg`, si ya no los usás.
- `assets/Matias Minig IT Es.pdf`, reemplazado por `Matias-Minig-CV.pdf`. **Sin espacios en el nombre:** los espacios en URLs se rompen fácil.

---

## 3. Sistema de diseño

### Stack
- **Bootstrap 5.3.3** (CDN): grilla, navbar responsive, collapse del menú móvil y modo oscuro nativo (`data-bs-theme`).
- **Bootstrap Icons 1.11.3** (CDN).
- **Capa propia** en `style.css` con tokens CSS inspirados en Material 3: superficies tonales, esquinas redondeadas, elevación suave y estados claros.

**¿Por qué no Material Design puro?** Las librerías oficiales de Material para la web están pensadas para frameworks (React, Angular). Para un sitio estático en GitHub Pages, Bootstrap más tokens propios da el mismo look con menos complejidad, y es algo que ya conocés.

### Colores (todos en `:root` dentro de `style.css`)

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `--brand` | `#0e6e7e` | `#4fc3d4` | Color principal: botones, links, íconos |
| `--brand-strong` | `#0a5361` | `#7fd8e4` | Hover |
| `--brand-soft` | `#e3f2f4` | `#12333b` | Fondos de íconos y etiquetas |
| `--accent` | `#f2a541` | `#f5b65c` | Acento cálido: marco de la foto, foco, "Actual" |
| `--bg` | `#f7f9fa` | `#0b1418` | Fondo de página |
| `--surface` | `#ffffff` | `#111e23` | Tarjetas |
| `--surface-2` | `#eef3f5` | `#15252b` | Secciones alternas |
| `--text` / `--text-muted` | `#13252c` / `#5a6d74` | `#e6eef0` / `#94a8ae` | Texto |

> Para cambiar el color de toda la web, editá solo `--brand` y `--brand-strong`, una vez en el bloque claro y otra en el oscuro.

### Tipografía
- **Plus Jakarta Sans** (400–800): títulos y texto.
- **JetBrains Mono** (500): fechas y "kickers" de sección (`SOBRE MÍ`, `EXPERIENCIA`…). Es un guiño técnico.
- Los títulos usan `clamp()` para escalar solos entre móvil y escritorio.

### Forma y elevación
- Radios: `--radius-sm` 10px · `--radius` 18px · `--radius-lg` 28px. Los botones y chips son tipo píldora (999px).
- Sombras: `--shadow-1` (reposo) y `--shadow-2` (hover o elementos destacados).

---

## 4. Secciones y componentes

| # | Sección (`id`) | Componentes / clases clave |
|---|---|---|
| 1 | `#inicio` (hero) | `.eyebrow`, `.hero-title .hl`, `.btn-brand`, `.btn-outline-brand`, `.hero-social`, `.hero-photo`, `.stat` |
| 2 | `#sobre-mi` | `.about-photo`, `.chip-list` (intereses) |
| 3 | `#servicios` | `.card-feature` (6 tarjetas) |
| 4 | `#experiencia` | `.timeline` → `.tl-item` → `.tl-card`, `.impact`, `.tags`; `<details class="earlier">` para la trayectoria 2010–2021 |
| 4b | `#proyectos` | `.card-feature` con `.tags`: proyectos destacados como Analista Funcional |
| 4b' | `#bix` | Caso actual (PRD Bix): `.badge-live`, estadísticas del research, `.reframe`, `.persona`, `.rule`, `.flow` (5 etapas), `.feat` (F1–F7), `.north` + `.heart` (métricas), galería `.screens-6` |
| 4c | `#keepitfit` | Caso de estudio UX/UI: `.case-meta`, `.case-hero`, `.case-box`, filtros `.filter`, galería `.screens` y visor `#screenModal` |
| 4d | `#calix` | Mismo esquema de caso de estudio + selector `.mode-switch` (Oscuro/Claro) |
| 5 | `#habilidades` | `.skill-group` + `.tags`, `.soft-skills`, `.ai-tools` |
| 6 | `#laboratorio` | `.project` (tarjeta-link a cada demo de Netlify) |
| 7 | `#formacion` | `.edu-list` → `.edu`, `.cert-box` |
| 8 | `#contacto` | `.contact-card`, `.contact-link` |

### Recetas rápidas

**Agregar una experiencia nueva:** copiá un `<li class="tl-item reveal">…</li>` dentro de `<ol class="timeline">` y ponelo arriba de todo. Para marcarlo como actual, sumá `<span class="badge-now">Actual</span>` y quitáselo al anterior.

**Agregar un proyecto:** copiá un bloque `<div class="col-md-6 col-lg-3 reveal"><a class="project">…</a></div>`. El ícono se elige en <https://icons.getbootstrap.com>.

**Agregar una etiqueta de herramienta:** `<li>Nombre</li>` dentro del `<ul class="tags">` que corresponda.

**Agregar una pantalla al caso KeepItFit:** exportá la pantalla desde Figma (PNG o JPG de 600px de ancho), guardala en `assets/img/keepitfit/` y copiá un bloque `<li class="screen" data-group="alumno">…</li>` dentro de `<ul class="screens">`. `data-group` puede ser `alumno`, `profesor` o `acceso`, que son los filtros. Cambiá `data-src`, `data-title`, `src` y `alt`.

**Pantallas con modo oscuro y claro (CaliX):** cada imagen y cada botón tienen `data-dark` y `data-light`. El selector Oscuro/Claro cambia todas a la vez. Para sumar una pantalla, guardá `nombre-dark.jpg` y `nombre-light.jpg` en `assets/img/calix/` y copiá un `<li class="screen">` de la galería de CaliX. Las pantallas cortas (login, registro) llevan la clase `short` para que no se recorten. Una pantalla que existe solo en oscuro (como el reproductor de música) usa el mismo archivo en `data-dark` y `data-light` y lleva la clase `dark-only`, que en modo claro le agrega la etiqueta "Solo oscuro".

**Agregar otro caso de estudio:** duplicá la sección `#keepitfit` completa, cambiale el `id` y usá otra carpeta de imágenes.

**WhatsApp:** el número está en el link `https://wa.me/5491122526435?text=…` (código de país + 9 + área + número, sin espacios ni signos). Aparece en tres lugares: el hero, la tarjeta de contacto y el botón flotante (`.wa-float`). Si cambiás de número, buscá `wa.me` y reemplazalo en los tres.

**Behance:** el ícono ya está preparado pero comentado (`<!-- Behance: activar… -->`) en el hero y en Contacto. Para activarlo, borrá las líneas `<!--` y `-->` que lo rodean.

**Animación de aparición:** cualquier elemento con clase `reveal` aparece suave al entrar en pantalla. Se desactiva solo si el usuario tiene "reducir movimiento" en su sistema.

---

## 5. JavaScript (`assets/js/main.js`)

Sin librerías extra. Hace 7 cosas:
1. **Tema claro/oscuro:** guarda la elección en `localStorage`. Si no hay elección, respeta la preferencia del sistema. Un script mínimo en el `<head>` lo aplica antes de pintar, para que no parpadee.
2. **Navbar** con borde y sombra al hacer scroll.
3. **Link activo** del menú según la sección visible (`IntersectionObserver`).
4. **Cierra el menú móvil** al tocar una opción.
5. **Reveal:** las animaciones de aparición.
6. **Casos de estudio:** cada sección `.case` tiene sus propios filtros; selector oscuro/claro en CaliX; visor con flechas (también ← → del teclado) que recorre solo las pantallas de ese caso y del filtro activo.
7. **Año** automático en el footer.

---

## 6. Accesibilidad y SEO incluidos
- Link "Saltar al contenido", foco visible con contorno naranja y `aria-label` en los botones de solo ícono.
- `alt` descriptivo en las fotos y `loading="lazy"` en las imágenes que están más abajo.
- Contraste AA en ambos temas.
- `meta description`, Open Graph y Twitter Card, para que el link se vea con foto y título al compartirlo en LinkedIn o WhatsApp.
- `rel="noopener"` en todos los links externos.

---

## 7. Cómo trabajarlo en VS Code

1. Cloná el repo y abrí la carpeta:
   ```bash
   git clone https://github.com/MatiasMinig/Portafolio.git
   code Portafolio
   ```
2. Creá una rama para el rediseño:
   ```bash
   git checkout -b rediseno-2026
   ```
3. Reemplazá `index.html` y `assets/css`, `assets/js` y `assets/img` por los nuevos. Agregá `.nojekyll` y borrá lo listado en la sección 2.
4. Copiá tu CV actualizado a `assets/Matias-Minig-CV.pdf`.
5. Instalá la extensión **Live Server** (Ritwick Dey). Clic derecho en `index.html` → *Open with Live Server*. Cada cambio se recarga solo.
6. Extensiones recomendadas: **Prettier** (formato), **HTMLHint** (errores de HTML), **Color Highlight** (ver colores en el CSS).
7. Probá en móvil con las DevTools del navegador (F12 → ícono de celular) y probá los dos temas.
8. Publicá:
   ```bash
   git add -A
   git commit -m "Rediseño 2026: perfil Analista Funcional / UX-UI"
   git checkout main && git merge rediseno-2026
   git push origin main
   ```
   GitHub Pages actualiza la web en 1–2 minutos.

---

## 8. Pendientes y mejoras sugeridas

- [x] CV actualizado incluido como `assets/Matias-Minig-CV.pdf`.
- [ ] Cada vez que actualices el CV, reemplazá ese archivo **con el mismo nombre** para que el botón siga funcionando.
- [ ] Revisar los textos y confirmar que no se mencione nada confidencial de Enel.
- [x] Caso de estudio UX/UI: KeepItFit.
- [x] Bix: confirmado que se puede mostrar públicamente. Rol: Product Designer, proyecto del Curso de Product Design + UX/UI con IA de Espacio UX (link en la sección y en Formación).
- [ ] Bix: cuando esté el diseño UI final, reemplazar las pantallas conceptuales de `assets/img/bix/` (mismos nombres) y quitar la nota "Ilustraciones a partir de los requisitos del PRD". Al terminar el curso, cambiar "Proyecto actual · En curso" y "2026 – En curso" en Formación.
- [ ] **KeepItFit, revisar antes de publicar:**
  - Revisar los textos del caso ("Qué resuelve", "Decisiones de diseño", herramientas) y ajustarlos a cómo lo trabajaste realmente.
  - Unificar el nombre de la marca en las pantallas: aparece como "KEEPLTFIT", "KEEPITFIT" y "Kinetic Precision".
  - En *Editar perfil* el prefijo de celular es +34 (España); en *Registro*, +54.
  - El reproductor de *Entrenamiento activo* muestra la tapa de un disco real; conviene reemplazarla por una genérica antes de publicarlo en Behance.
- [ ] **CaliX, revisar antes de publicar:**
  - [x] Corregidos: "Contraseña" (login oscuro), texto suelto del perfil claro.
  - [x] Tildes corregidas ("Días", "Cerrar Sesión").
  - Revisar títulos: la pantalla de edición ahora dice "Perfil" y la de perfil en modo claro dice "Editar Perfil" (quedaron invertidos).
  - Para reemplazar una pantalla corregida: exportarla, recortarla y guardarla con el mismo nombre en `assets/img/calix/` (por ejemplo `inicio-dark.jpg`).
- [ ] Subir KeepItFit a Behance como primer proyecto y activar el ícono de Behance.
- [ ] Renombrar las URLs de Netlify (`wizardly-neumann-4597be` → por ejemplo `prestamos-matias`) desde *Site settings → Change site name*.
- [ ] Opcional: botón de WhatsApp con `https://wa.me/549XXXXXXXXXX` si querés sumar ese canal.
- [ ] Opcional: versión en inglés (`/en/index.html`).
- [ ] Probar la preview del link en <https://www.opengraph.xyz> después de publicar.
