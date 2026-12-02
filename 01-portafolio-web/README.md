# Q.Web — Portafolio

Portafolio profesional de una sola página para presentar experiencia, formación, habilidades y proyectos. Construido con JavaScript modular y Vite, sin frameworks ni dependencias de ejecución.

## Requisitos

- Node.js 20.19+ o 22.12+
- npm

## Desarrollo y compilación

```sh
npm install
npm run dev
npm run build
npm run preview
```

El build de producción se genera en `dist/` y se puede desplegar directamente en Vercel. `vercel.json` define el fallback de la SPA y las cabeceras HTTP.

## Estructura

- `src/main.js`: renderizado seguro y validación del formulario.
- `src/data/profile.js`: perfil, trayectoria, habilidades y formación.
- `src/data/projects.js`: tres espacios para proyectos verificables.
- `styles.css`: diseño responsive y accesibilidad de movimiento reducido.

El formulario solo valida los datos en el navegador y no los envía. Para recibir mensajes, conecta un proveedor de formularios o un backend antes de publicar.
