# Portfolio (React + Vite)

Clon limpio y 100% editable de `https://vexoo.framer.website/`, sin dependencias ni marca de Framer.

## Cómo correrlo en local

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

Para compilar a producción:

```bash
npm run build
npm run preview
```

## Cómo personalizarlo

Todo el contenido editable está centralizado en **`src/data/portfolio.js`**:

- `site`: título y meta descripción.
- `profile`: tu nombre, rol, ciudad, zona horaria (`timezone`), email, teléfono, enlace de CV, disponibilidad, retratos y redes sociales.
- `stack`: iconos del carrusel horizontal en la página principal.
- `about`: texto editorial con efecto *reveal* palabra por palabra al hacer scroll.
- `portfolio.projects`: lista de proyectos (usa `span: 'half'` o `span: 'full'` para alternar el ancho en la grilla bento).
- `contact`: título, servicios, presupuestos y `formEndpoint`.

### Reemplazar imágenes
Guarda tus imágenes en `public/images/` (por ejemplo `public/images/mi-foto.jpg`) y referencia la ruta en `src/data/portfolio.js` como `'/images/mi-foto.jpg'`.

### Conectar el formulario de contacto
Crea un formulario gratis en [Formspree](https://formspree.io/) o [Web3Forms](https://web3forms.com/) y pega la URL en `contact.formEndpoint` dentro de `src/data/portfolio.js`. Mientras esté vacío, el formulario valida los campos y muestra un enlace `mailto:` prellenado.

## Despliegue rápido (Vercel o Netlify)
1. Sube esta carpeta a un repositorio en GitHub.
2. Impórtalo en Vercel o Netlify (detectan Vite automáticamente: comando `npm run build`, carpeta `dist`).
