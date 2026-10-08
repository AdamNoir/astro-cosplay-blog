# Blueberry Icecherry — Y2K Cosplay Blog

Sitio estático hecho con Astro inspirado en blogs personales japoneses de principios de los 2000. El objetivo visual es deliberadamente Y2K, pero la implementación usa componentes, Content Collections y JavaScript vanilla para mantener el proyecto pequeño, rápido y fácil de mantener.

## Stack

- Astro
- TypeScript (configuración strict de Astro)
- Content Collections con JSON
- CSS responsive sin framework
- JavaScript vanilla para carrusel, lightbox y efectos visuales

## Estructura

```text
src/
├── components/        # Componentes visuales reutilizables
├── content/           # Datos editables de eventos y photo sets
├── layouts/           # Layout base y metadata
├── pages/             # Rutas Astro
├── scripts/           # Interactividad del carrusel/lightbox
└── styles/            # CSS global y estilos de componentes
public/
└── images/             # Imágenes referenciadas desde JSON
```

## Editar contenido

Los eventos se administran desde `src/content/events.json` y los photo sets desde `src/content/sets.json`. Los schemas de `src/content.config.ts` validan los datos durante el build.

Las imágenes usadas por los JSON viven en `public/images/`, por lo que sus rutas deben comenzar con `/images/`.

## Comandos

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
```

## Decisiones técnicas

El sitio evita frameworks de UI y librerías de carrusel para mantener una huella pequeña. El lightbox usa el elemento nativo `<dialog>`, tiene navegación por teclado y ajusta su layout para pantallas móviles usando unidades dinámicas de viewport (`dvh`) y safe areas de iOS.

## Deploy

El proyecto es compatible con hosting estático como Netlify. La ruta `src/pages/404.astro` genera la página 404 personalizada.

## Previews

![Desktop Version](/.github/screenshots/preview-2.png)

![Mobil Version](/.github/screenshots/preview-1.png)
