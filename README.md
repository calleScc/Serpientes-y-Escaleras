# 🎲 Serpientes y Escaleras Sonoro — Landing Page

Página web informativa del proyecto universitario **Serpientes y Escaleras Sonoro**,
un juego inclusivo para personas con discapacidad visual.

**Instituto Sudamericano · Carrera: Desarrollo de Software · Cuenca, Ecuador · 2026**

---

## 📁 Estructura del proyecto

```
ses-project/
├── index.html      ← Estructura HTML de la página
├── styles.css      ← Todos los estilos (tema madera/naturaleza)
├── scripts.js      ← Lógica interactiva (tablero, flujo, animaciones)
└── README.md       ← Este archivo
```

---

## 🚀 Cómo desplegar la página (SIN backend, sin Node.js)

Esta es una página estática pura (HTML + CSS + JS). No necesita ningún servidor
ni framework como Next.js. Puedes desplegarla gratis de varias formas:

---

### ✅ Opción 1: GitHub Pages (RECOMENDADA — completamente gratis)

1. Crea una cuenta en [github.com](https://github.com) si no tienes una.
2. Crea un repositorio nuevo (ej: `serpientes-escaleras-sonoro`).
3. Sube los 3 archivos (`index.html`, `styles.css`, `scripts.js`).
4. Ve a **Settings → Pages → Source** y selecciona `main` / `root`.
5. En 1-2 minutos tu página estará en:
   `https://tunombre.github.io/serpientes-escaleras-sonoro/`

**Comandos si usas Git:**
```bash
git init
git add .
git commit -m "Landing page SES"
git remote add origin https://github.com/tunombre/serpientes-escaleras-sonoro.git
git push -u origin main
```


---

### ✅ Opción 3: Vercel (también gratis)

1. Crea cuenta en [vercel.com](https://vercel.com)
2. Importa tu repositorio de GitHub (ver Opción 1 primero).
3. Vercel detecta automáticamente que es estático y despliega.
4. URL: `https://tu-proyecto.vercel.app`



---

## 📸 Agregar imágenes reales del prototipo

En la sección **Galería** (sección `#gallery` en `index.html`), 
reemplaza los bloques `.gallery-ph` con etiquetas `<img>`:

```html
<!-- Reemplaza esto: -->
<div class="gallery-ph">
  <i class="ph ph-grid-four ph-4x"></i>
  <span>Tablero táctil 50×50 cm...</span>
</div>

<!-- Con esto: -->
<img src="imagenes/tablero-completo.jpg" 
     alt="Tablero táctil 50×50 cm con braille y texturas"
     style="width:100%; aspect-ratio:16/8; object-fit:cover;" />
```

Crea una carpeta `imagenes/` y coloca tus fotos del prototipo ahí.

---

## 🛠️ Tecnologías usadas en la web

| Archivo | Responsabilidad |
|---------|----------------|
| `index.html` | Estructura semántica y accesible (ARIA, roles) |
| `styles.css` | Diseño visual, tema madera/naturaleza, responsive |
| `scripts.js` | Tablero animado, flujo del sistema, scroll reveal, menú |

- **Phosphor Icons** (CDN) — iconos modernos y consistentes
- **Clash Display + Outfit** (Google Fonts) — tipografías distintivas
- Sin frameworks, sin dependencias npm, sin build step

---

## ♿ Accesibilidad

- Atributos `aria-label` y `role` en todos los elementos interactivos
- Navegación completa por teclado (`Tab`, `Enter`, `Space`, `Escape`)
- Contraste de color pensado para legibilidad
- Estructura semántica HTML5 (`<nav>`, `<main>`, `<section>`, `<footer>`)

---

## 📄 Equipo

- Lenin Fabricio Remache Roldan
- Danny Ismael Calle Jimbo  
- Diego Alexander Cabrera Carrion
- Boris Mateo Urena Tuapante
