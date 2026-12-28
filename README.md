# Portafolio de Fabiana Orozco

Portafolio con seis casos de estudio en español (por defecto) e inglés. Hecho con Next.js (App Router), TypeScript y Tailwind CSS.

Proyecto open source destacado: [laravel-signed-tool-connector](https://github.com/Fabioro1993/laravel-signed-tool-connector), un paquete Laravel para conectar asistentes de IA mediante herramientas de solo lectura y peticiones firmadas.

## Desarrollo

```bash
npm install
npm run dev
```

El sitio queda en `http://localhost:3000`.

## Verificación

```bash
npm run lint
npm run typecheck
npm run build
```

### Teclado (manual, en Chromium)

En la portada, con la ventana en ancho de escritorio y luego a unos 360 px:

- [ ] `Tab` recorre nombre, idioma, menú, filtros, tarjetas en orden (en Susana, primero el caso y luego el SDK), open source y contacto. El foco siempre se ve y el encabezado no lo tapa.
- [ ] `Shift+Tab` hace el mismo recorrido al revés, sin quedarse atrapado.
- [ ] `Enter` y `Space` cambian el idioma y el filtro, y el foco se queda en el botón.
- [ ] `Enter` en el título de una tarjeta abre el caso; en "Ver SDK en GitHub", abre GitHub en otra pestaña.
- [ ] En un caso, `Enter` en "Volver a proyectos" lleva a la grilla.
- [ ] En una URL inexistente, `Enter` en "Ver proyectos" lleva a la grilla.

## Contenido

- `src/data/profile.ts`: perfil, stack, open source y contacto.
- `src/data/case-studies.ts`: dominios y casos de estudio.
- `public/diagrams/`: diagramas de arquitectura, uno por caso en `es/` y `en/`.

## Despliegue

Fuera de Vercel, define `NEXT_PUBLIC_SITE_URL` (por ejemplo, `https://midominio.com`) antes del build para que los metadatos usen la URL pública.
