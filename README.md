# JHONDESER — Portafolio

Portafolio de desarrollador con la estética de la marca JHONDESER (Memento vivere).
Next.js (App Router) + React + TypeScript, CSS Modules, sin librerías extra.

## Arrancar

```bash
npm install
npm run dev
```

Abre http://localhost:3000 (si tu web de la marca ya usa ese puerto, Next elegirá el 3001).

## Editar contenido

Todo el texto está en `data/content.ts`: perfil, proyectos, stack, servicios, proceso y "sobre mí".
Busca los `TODO` para añadir GitHub, LinkedIn y la URL de la tienda.

## Proyectos

- `/proyectos`: todos los proyectos, del más reciente al más antiguo, con filtros por tipo
  (los filtros solo aparecen cuando hay más de una categoría).
- La portada muestra solo los marcados con `featured: true` (3–4 como mucho) y enlaza a `/proyectos`.
- Para añadir uno, copia un objeto de `projects` en `data/content.ts`. Si necesitas otra categoría,
  añádela a `projectCategories`.

## Webs para negocios locales

- `/servicios`: página pública para captar negocios (sin precios, solo "desde 300 €"). Contacto por WhatsApp o correo.
- `/planes-pdf`: planes con precios para compartir a mano. No está enlazada, lleva `noindex` y no sale en el sitemap,
  pero **cualquiera con el enlace la ve**. Botón "Guardar como PDF" → sale en 2 páginas A4.
- Todo el texto de las dos está en `data/servicios.ts`: planes, precios, mantenimiento, condiciones,
  sectores de ejemplo y preguntas. Busca los `TODO` (dominio, enlaces de las demos, fecha de la oferta).
- Para añadir un nicho nuevo (oficios, barbería…), añade un objeto a `sectors` cuando su demo esté publicada.

## Estructura

- `app/globals.css` — tokens de la marca (noche/día), grano, botones y animación de aparición
- `components/` — una sección por archivo, cada una con su estilo
- `components/Reveal.tsx` — fundido suave al hacer scroll (respeta "reducir movimiento")

## Publicar

Sube la carpeta a GitHub e impórtala en Vercel; no necesita configuración.
