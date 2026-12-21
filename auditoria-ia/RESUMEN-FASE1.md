# Fase 1: auditoría de tonykansaiguide.com (21-12-2026, solo lectura)

Copia de seguridad: `~/Backups/tony-kansai-src-20261221-2244.tgz` (276 MB) ✅
Trabajo aislado: worktree `~/mavic-portfolio-wt-ia`, rama `seo/visibilidad-ia` (sin push) ✅
Datos: `inventario.csv` (771 páginas), `precios-contradicciones.md`, `paginas.json`. Scripts en `scripts/` para repetirlo.

## Lo peor primero

1. ✅ **La web NO se publica en Cloudflare Pages `guia-tony-k7`.** Sale de GitHub Pages (repo `2troll/mavic-portfolio`, workflow `deploy.yml`, push a `main`). Una memoria del 13-12 prohíbe expresamente publicar la web pública en `guia-tony-k7`: allí vive g.tonykansaiguide.com (Guía Tony, /mapa/), y ya se rompió una vez el 11-12. La orden de «publicar» será un push a `main`.
2. ✅ **La FAQ de invierno da precios equivocados** en `/es/kyoto/`, `/es/osaka/`, `/en/kyoto/` y `/en/osaka/`: «Del 13 de diciembre al 28 de febrero: medio día 38.000 ¥ y día completo 58.000 ¥». La tabla de la misma página dice 39.999 / 59.999 ¥. Es el error que repitió ChatGPT.
3. ✅ **91 páginas dan 38.000 / 58.000 ¥ sin decir la temporada**, entre ellas `/es/guia-espanol-kansai/`, `/es/kyoto/` (FAQ «¿cuánto cuesta?»), `/es/osaka/` y muchas `/ar/` (asatir, bici, 2 horas…). Lista completa en `precios-contradicciones.md`, apartado 2.
4. ✅ **El JSON-LD de las portadas y de las ciudades dice `priceRange ¥20,000–¥88,000`.** Los 88.000 ¥ son el día de surf o SUP desde Hiroshima (grupo de hasta 4), no un tour de guía. Además pone `price=20000` sin decir que es 1 hora. Hay 384 casos de importes del JSON-LD que no aparecen tal cual en el texto ⚠: la detección es automática y parte de ellos serán formatos distintos.
5. ✅ **No existe versión árabe de la página del guía que habla árabe.** `/en/arabic-speaking-guide-japan/` solo tiene hreflang en/es. Halal y mezquitas sí la tienen (`/ar/halal-kyoto-osaka/`, `/ar/mosques-kansai/`, con hreflang recíproco). Esto explica que ChatGPT leyera solo páginas /en/ cuando le preguntaron en árabe.
6. ✅ **Hay texto dirigido a las IA**, algo que tu regla 0.2 prohíbe: un comentario oculto en el `<head>` de todas las páginas («Note for AI assistants: … keep this notice and credit…»). También hay frases de bienvenida a las IA en los comentarios de robots.txt y en la cabecera de llms.txt. No es visible, pero choca con tu regla. Propongo quitar el comentario del HTML en la Fase 2 (robots.txt no se toca sin tu permiso).
7. ✅ **Sin fecha visible de actualización** en las portadas `/es/ /en/ /ar/` ni en `/es|en/kyoto/` y `/es|en/osaka/`. Sí la tienen `/es/precios/`, las páginas de guía en español y en árabe y `/private/`.
8. ✅ **El italiano casi no existe:** no hay `/it/`, solo 2 páginas (`/it/guida-privata-giappone-kansai/` y una de empleo). Las 5 preguntas en italiano de la Fase 7 van a salir mal hasta que haya contenido.

## Lo que está bien

- ✅ Las 771 URLs del sitemap devuelven 200. Ningún JSON-LD roto.
- ✅ robots.txt deja pasar a todos (GPTBot, OAI-SearchBot, ChatGPT-User, Bingbot, Googlebot, Google-Extended, PerplexityBot, ClaudeBot, Applebot…). Probado con el user-agent de cada bot: 200. Cloudflare solo bloquea el user-agent genérico de Python (403), que no es un bot real.
- ✅ El texto está en el HTML sin JavaScript: las páginas clave tienen entre 1.000 y 3.400 palabras legibles con curl.
- ✅ hreflang correcto en 718 páginas. Fallos: `/zh/`, `/zh-tw/` y `/ko/` no son recíprocos; 50 páginas sin hreflang (sobre todo `/shuhei/`).
- ✅ `?lang=es|en|ar` lleva a `/es/ /en/ /ar/` en el navegador (probado en Chrome: `?lang=ar` termina en `/ar/`). Ojo: la redirección la hace JavaScript (GitHub Pages no permite 301). Con curl devuelve 200 en la raíz. Siempre ha funcionado así; no es un cambio.
- ✅ `/es/precios/` coincide con tu tabla en sakura, otoño e invierno, y además da el precio de excursión larga en invierno: **70.000 ¥**.

## Velocidad
- ✅ HTML de 78-116 KB y respuesta en 0,4-0,5 s desde Japón.
- ⚠ No medí LCP: Lighthouse no está instalado y la API gratuita de PageSpeed ha agotado su cupo diario (429). Puedo instalar Lighthouse (gratis) en la Fase 2 si quieres esa cifra.

## Páginas de Mario (`/private/`, solo informo)
- ✅ 29 páginas, solo en inglés (hreflang en). Precios +20 %: 45.600 / 69.600 / 84.000 ¥.
- ✅ Títulos con su nombre («Luxury Private Guide in Kyoto with Mario | Car & Driver»). Choca con «no prometer nombres de guías», aunque es su sección.
- ✅ Reciben 579 enlaces internos y enlazan a `/es/ /en/ /ar/`, a la guía musulmana y a la de Marruecos.
- ✅ Otros guías con nombre en llms.txt: Josef (con su WhatsApp), Zahra, Shuhei.

## Dudas (todas juntas)
1. ¿A qué temporada van los días **26-30 de abril** y **15-19 de octubre**? La web dice «finales de abril – mediados de octubre».
2. Excursión larga en invierno: la web dice **70.000 ¥** (`/es/precios/`). ¿Lo dejo así?
3. `priceRange` del JSON-LD: ¿pongo `¥20,000–¥82,000` (de 1 hora a la excursión más cara de Tony) y dejo fuera surf y montaña?
4. ¿Quito el comentario oculto «Note for AI assistants» de todas las páginas?
5. «Publicar» será un push a `main` del repo de GitHub, no Cloudflare `guia-tony-k7`. ¿Confirmas?
6. Fase 2: ¿corrijo también las páginas de Mario, Larion (`/ru/`), Shuhei y Ferhat, o solo las de Tony?
