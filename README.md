# page_confession_valentines_day

pagina de confencion

# SYSTEM ERROR: LOVE NOT FOUND? // Valentine Landing Page

Una landing page Cyber-Glitch / Anime para una propuesta especial.

## 🚀 Cómo abrir (Local)

1.  Abre una terminal en esta carpeta.
2.  Instala las dependencias (solo la primera vez):
    ```bash
    npm install
    ```
3.  Inicia el servidor de desarrollo:
    ```bash
    npm run dev
    ```
4.  Abre el link que aparece (ej: `http://localhost:5173`) en tu navegador.

## 🛠️ Build & Deploy

Para generar la versión final para subir a Vercel, Netlify o GitHub Pages:

```bash
npm run build
```

Esto creará una carpeta `dist/` con los archivos listos para producción.

## 🎥 Cambiar el Video del Hero

El archivo de video se encuentra en:
`public/animacion.mp4`

Para cambiarlo, simplemente reemplaza ese archivo con otro video MP4 del mismo nombre, o edita `index.html` y cambia la ruta en la etiqueta `<source>`:

```html
<video id="hero-video" ...>
  <source src="/nuevo-video.mp4" type="video/mp4" />
</video>
```

**Nota:** Para mejor rendimiento del scroll, usa videos con muchos keyframes (GOP bajo).

## ⚠️ Assets

- **Video**: `public/animacion.mp4` (Scroll-driven)
- **Referencia**: `public/lr.png`
