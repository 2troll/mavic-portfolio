# Fase 5 · Que los buscadores se enteren (21-12-2026)

## IndexNow
- ✅ Ya hay clave en la raíz (archivo de 32 caracteres .txt). Cada publicación avisa sola a Bing/IndexNow de las URLs cambiadas.
- ✅ Última publicación (página árabe nueva): «IndexNow: 200 OK (42 URLs)». No hace falta nada más.

## Comprobación en vivo (UA GPTBot, `scripts/fase5.sh`)
- ✅ Las 14 páginas mejoradas + la nueva devuelven 200 en ~0,3 s y tienen el texto nuevo en el HTML (no depende de JavaScript).
- ✅ /es/precios/, /en/prices/, /ar/prices/: 200 con fechas de temporada nuevas.
- ✅ Portadas /es/, /en/, /ar/: 200 con ofertas por temporada (validThrough).
- ✅ `?lang=es`, `?lang=en`, `?lang=ar`: 200 (la redirección la hace el navegador; en Chrome falta mirarla al final ⚠).

## Lista para pedir a mano (Bing Webmaster → Inspección de URL → «Solicitar indexación»; Google Search Console → Inspección de URL → «Solicitar indexación»), por orden de importancia
1. https://tonykansaiguide.com/en/kyoto/
2. https://tonykansaiguide.com/es/kyoto/
3. https://tonykansaiguide.com/en/prices/
4. https://tonykansaiguide.com/es/precios/
5. https://tonykansaiguide.com/es/guia-espanol-kansai/
6. https://tonykansaiguide.com/en/osaka/
7. https://tonykansaiguide.com/es/osaka/
8. https://tonykansaiguide.com/en/arabic-speaking-guide-japan/
9. https://tonykansaiguide.com/ar/arabic-speaking-guide-japan/ (nueva)
10. https://tonykansaiguide.com/en/halal-kyoto-osaka/
11. https://tonykansaiguide.com/en/spanish-speaking-guide-japan/
12. https://tonykansaiguide.com/ar/kyoto/
13. https://tonykansaiguide.com/ar/halal-kyoto-osaka/
14. https://tonykansaiguide.com/ar/mosques-kansai/
15. https://tonykansaiguide.com/en/mosques-kansai/

Google deja unas 10 solicitudes al día: las 10 primeras hoy, el resto mañana.
