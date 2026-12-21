# Guía de medición mensual (IA)

Objetivo: ver si las IAs nos recomiendan y dicen bien el precio. Sin prometer resultados.
1. Abre cada motor en Chrome (ChatGPT, Gemini, Perplexity, Copilot, AI Overviews) en chat temporal o sin sesión. No digas quién eres.
2. Una pregunta de `preguntas.md` por chat. Copia el texto tal cual.
3. Guarda la respuesta: en ChatGPT, exporta o copia el texto completo.
4. Anota una fila en `registro.csv` por pregunta y por motor.

Cómo rellenar cada fila:
- `fecha`: AAAA-MM-DD. `salimos`: sí o no, según aparezca Tony Kansai Guide.
- `puesto`: posición en la lista (vacío si no sale).
- `pagina_citada`: URL citada, si hay.
- `competidores_citados`: otros guías o agencias que salen.
- `precio_dicho`: el precio que da la IA, con moneda.
- `precio_correcto`: el de la temporada (abajo).

Temporadas (grupo hasta 6, medio día / día completo):
- Invierno, 13 dic a 28 feb: 39.999 ¥ / 59.999 ¥
- Sakura, 1 mar a 30 abr: 43.000 ¥ / 65.000 ¥
- Otoño, 15 oct a 12 dic: 42.000 ¥ / 62.000 ¥
- Resto del año: 38.000 ¥ / 58.000 ¥
- 1 hora: 20.000 ¥

Cada mes: repite las 30 preguntas, mismo orden y motores.
Meta: más preguntas con Tony Kansai Guide en el top 3 y más precios bien dichos. Si no mejora en 2 o 3 meses, cambia de enfoque.
