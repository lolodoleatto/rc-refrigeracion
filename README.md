# RC Refrigeración Industrial · Landing

Sitio hecho con **Next.js (React)**, exportado como página estática.

## Usarlo en tu compu

1. Instalá [Node.js](https://nodejs.org) (versión 20 o más nueva).
2. En esta carpeta corré:
   ```bash
   npm install
   npm run dev
   ```
3. Abrí http://localhost:3000. Cada cambio que guardes se ve al instante.

## Qué editar y dónde

| Quiero cambiar…                          | Archivo                    |
|------------------------------------------|----------------------------|
| WhatsApp, dirección, servicios, productos, fotos de la galería, historia | `lib/site.js` |
| Textos de cada sección                   | `app/page.jsx`             |
| Colores y tipografías                    | `app/globals.css` (arriba, en `:root`) |
| Logo                                     | `public/logo*.png`, `components/Logo.jsx` |
| Fotos                                    | `public/img/`              |

**Pendientes antes de publicar:** número de WhatsApp corporativo y número de la dirección del taller (en `lib/site.js`).

## Publicar en Vercel (recomendado, gratis)

1. Subí esta carpeta a un repositorio de GitHub.
2. Entrá a [vercel.com](https://vercel.com), iniciá sesión con GitHub y tocá **Add New → Project**.
3. Elegí el repositorio y tocá **Deploy**. No hace falta configurar nada.
4. Para usar un dominio propio: en el proyecto de Vercel, **Settings → Domains**.

Cada vez que subas un cambio a GitHub, Vercel publica la nueva versión solo.

## Publicar en Hostinger (si ya tienen hosting ahí)

```bash
npm run build
```
Se genera la carpeta `out/`. Subí **todo su contenido** a `public_html` desde el administrador de archivos de Hostinger.
