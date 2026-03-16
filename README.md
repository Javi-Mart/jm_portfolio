# Portfolio Interactivo

Portafolio profesional construido con React, Vite y una escena 3D en WebGL para crear una experiencia visual inmersiva.

## Stack

- React 19
- Vite 8
- Three.js con `@react-three/fiber` y `@react-three/drei`

## Desarrollo

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Publicacion en GitHub Pages

El proyecto ya incluye [`.github/workflows/deploy.yml`](/C:/Users/javie/Documents/Playground/.github/workflows/deploy.yml) para desplegar automaticamente al hacer push a `master`.

Antes de publicarlo en GitHub:

1. En el repositorio, activa GitHub Pages con la fuente `GitHub Actions`.
2. Sube el proyecto a tu repo.
3. Haz push a `master`.

## Personalizacion rapida

- Edita el contenido principal en [`src/App.jsx`](/C:/Users/javie/Documents/Playground/src/App.jsx).
- Ajusta el look visual en [`src/App.css`](/C:/Users/javie/Documents/Playground/src/App.css) y [`src/index.css`](/C:/Users/javie/Documents/Playground/src/index.css).
- Modifica la escena 3D en [`src/components/SceneCanvas.jsx`](/C:/Users/javie/Documents/Playground/src/components/SceneCanvas.jsx).
