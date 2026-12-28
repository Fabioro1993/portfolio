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

## Contenido

- `src/data/profile.ts`: perfil, stack, open source y contacto.
- `src/data/case-studies.ts`: dominios y casos de estudio.
- `public/diagrams/`: diagramas de arquitectura, uno por caso en `es/` y `en/`.

## Despliegue

Fuera de Vercel, define `NEXT_PUBLIC_SITE_URL` (por ejemplo, `https://midominio.com`) antes del build para que los metadatos usen la URL pública.
