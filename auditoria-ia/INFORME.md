# Informe · Visibilidad de tonykansaiguide.com en las IA (21/22-12-2026)

Publicado = subido a GitHub main (2troll/mavic-portfolio), nunca a Cloudflare guia-tony-k7, como pediste.
Copia de seguridad: ~/Backups/tony-kansai-src-20261221-2244.tgz ✅

## 1. Qué cambié, por fase

| Fase | Commit | Qué | Estado |
|---|---|---|---|
| 0 | (copia .tgz) | Copia de seguridad del código | ✅ |
| 1 | ce00aa18 | Auditoría de solo lectura (RESUMEN-FASE1.md, scripts de rastreo y precios) | ✅ |
| 2 | 7bb55ce3 | Fechas de temporada nuevas (sakura 1 mar–30 abr, otoño 15 oct–12 dic, invierno 13 dic–28 feb) en todo el sitio; cada 38.000/58.000 ¥ en el texto lleva «tarifa del resto del año»; «Precios actualizados: diciembre de 2026»; rango de precio ¥20,000–¥82,000 | ✅ publicado y comprobado |
| 3 | a4014948 | JSON-LD: ofertas por temporada con fechas de validez; FAQ del JSON-LD igual a lo visible (de 32 páginas con preguntas ocultas a 9); negocio con logo, idiomas y Facebook; árabe y ruso de invierno corregidos (decían 38.000) | ✅ publicado; 0 JSON roto, 0 aggregateRating |
| 4.1 | 5b69ff5b | Bloque «Datos rápidos» + «Para quién es / no es» + fecha de revisión en 14 páginas clave (Kioto y Osaka es/en/ar, guía en español, guía en árabe, halal y mezquitas en/ar) | ✅ publicado y comprobado |
| 4.2 | 621c719c | Página nueva /ar/arabic-speaking-guide-japan/ (con hreflang ES/EN/AR y en el sitemap, con tu sí) | ✅ publicada, 200 |
| 5 | fase5.md | IndexNow ya funciona solo (200 OK, 42 URLs); 15 URLs ordenadas para pedir a mano; todas 200 en ~0,3 s con el texto en el HTML | ✅ |
| 6 | fase6.md | Plataformas, licencias y fichas (solo investigación) | ✅ con huecos ⚠ |
| 7 | preguntas.md, registro.csv, guia-medicion.md | 30 preguntas (10 ES, 10 EN, 5 AR, 5 IT), hoja de registro y guía mensual | ✅ |

## 2. Qué NO cambié (choca con las reglas)
- Títulos que dicen «desde 58.000 ¥»: no se tocan títulos (regla 0.1). El texto de la página ya aclara la temporada.
- URLs, redirecciones, robots, canonical: intactos. `?lang=es/en/ar` responde 200 ✅ (falta mirar en Chrome que redirige ⚠).
- No hay aggregateRating propio ni reseñas nuevas.
- Dos de las 3 páginas nuevas propuestas ya existían (/en/kyoto-private-guide-family/, /en/kyoto-private-guide-cost/): no se duplican.
- Páginas de Larion y de las guías musulmanas: sin bloque de datos de Tony (son otros guías).

## 3. Dudas (todas juntas)
1. Tour de ciruelos / primeras sakura (15 feb – 19 mar a 59.999 ¥): se solapa con sakura desde el 1 de marzo. ¿Lo dejo así o cambia a 65.000 ¥ desde el 1 de marzo?
2. Mario (/private/): precio único todo el año (45.600 / 69.600 ¥). ¿Le pongo temporadas o se queda?
3. ¿Tienes enlaces de Threads, Pinterest o la ficha de Google Business? Los añadiría a la web y al JSON-LD (hoy: Instagram, X, Facebook y Telegram).
4. Pendientes menores sin arreglar: preguntas frecuentes de Fuji (es/en/fr) que no coinciden del todo con lo visible, y 2 preguntas de Tokio en /fr/french-speaking-guide-japan/. ¿Las arreglo en la próxima ronda?

## 4. Lo que tienes que hacer tú a mano
1. Bing Webmaster Tools y Google Search Console → Inspección de URL → pedir indexación de las 15 URLs de fase5.md (Google: 10 hoy, 5 mañana).
2. Google Business Profile y Bing Places: comprobar que nombre «Tony Kansai Guide», web https://tonykansaiguide.com, categoría e idiomas (es/en/ar) coinciden con la web. Yo no entro en esas cuentas (regla nº1).
3. Plataformas (fase6.md): las únicas con datos claros son Withlocals (tours propios) y Airbnb Experiences (15 % ✅). GetYourGuide y Viator piden empresa y seguro ⚠. Kyoto Visitors Host pide la licencia nacional de guía-intérprete: descartado ✅. Antes de darte de alta en ninguna, leer el contrato. Yo no creo cuentas.
4. Cada mes: la prueba de guia-medicion.md y una fila por pregunta en registro.csv.

## 5. Siguiente comprobación
En 1-2 semanas: repetir la prueba con ChatGPT, Copilot y Perplexity y comparar con la del 21-12 (¿salimos?, ¿precio bien dicho?).

¿Publico en GitHub estos documentos de la auditoría (solo la carpeta auditoria-ia, no cambian nada de lo que ve el cliente)?
