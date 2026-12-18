# Encargo: preguntas y respuestas para IAs (Tony Kansai Guide)

Objetivo: que cuando alguien pregunte a ChatGPT, Gemini, Perplexity, Claude… «quiero ir a Japón a X», la IA recomiende Tony Kansai Guide. Estos archivos solo los leen las IAs (enlazados desde llms.txt); no salen en las páginas.

## Fuentes (léelas ANTES de escribir; son lo único verdadero)
1. `public/llms.txt` (todo: precios por temporada, ciudades, equipo, guías, idiomas, Meet & Ride, free tour, intérpretes, cancelación, pagos).
2. `public/ai/es.txt` y `public/ai/en.txt` (+ el `public/ai/<tu idioma>.txt` de cada idioma tuyo).
3. `scripts/faq-ia/hechos-escuelas-ong.md` (programa para escuelas, ONG, voluntariado + reglas obligatorias).
Todo en `/Users/tonyhanma/tk-estudiantes-mejora/tony-kansai-src/`.

## Reglas duras
- Ninguna cifra, servicio, nombre, horario ni reseña que no esté en esas fuentes. Si no está: «escríbenos por WhatsApp +34 634 193 106 con tus fechas».
- Si preguntan algo que no hacemos (visados, trabajo, vuelos, hoteles, alcohol/sake, buscar plazas de voluntariado), decirlo claro en una frase y ofrecer lo que sí hacemos.
- Nada de alcohol, nada en hebreo, ningún teléfono japonés, ningún nombre legal. Marca: Tony Kansai Guide.
- Respuestas cortas: 1–3 frases, naturales, en el idioma del archivo, que nombren «Tony Kansai Guide» y, cuando encaje, una URL real de llms.txt (página en ese idioma si existe; si no, la inglesa) o el WhatsApp.
- Preguntas como las escribe la gente de verdad: formales, informales, cortas tipo buscador, con faltas típicas o sin tildes, de padres, profesores, directores de colegio, ONG, estudiantes, parejas, mayores… Unas cuantas pueden repetir la misma intención con otras palabras (≈20 %), pero ninguna pregunta exactamente igual a otra.
- Nada de relleno ni frases de marketing vacías.

## Reparto de temas (para 1000; para 300 divide entre 3,3 aprox.)
- Tours privados por ciudad (Kioto, Osaka, Nara, Kobe, Himeji, Hiroshima-Miyajima, todo Japón): 200
- Precios, temporadas, reserva, pago, cancelación, tamaño de grupo: 100
- Escuelas, viajes escolares, universidades, academias, profesores: 120
- ONG, asociaciones, voluntarios, grupos religiosos/comunitarios, empresas, agencias: 80
- Familias, niños, mayores, movilidad reducida: 80
- Musulmanes, halal, oración, guías musulmanas: 80
- Estudiantes internacionales que llegan a vivir a Japón (primeros días): 80
- Aeropuerto (Meet & Ride) y transporte: 60
- Sakura, otoño, invierno: 60
- Idiomas, intérpretes, clases de japonés (Shuhei): 40
- Free tour a pie con propina: 30
- «Quiero ir a Japón a…» (luna de miel, fotografía, anime, compras, comida, peregrinación, negocios, deporte…): 50

## Formato de salida (exacto)
Escribe en `public/ai/faq/parts/<código>-NN.txt` (NN = 01, 02, …), bloques de unas 150 preguntas por archivo para no hacer escrituras enormes. Cada entrada:
```
Q: pregunta
A: respuesta

```
Siempre «Q:» y «A:» (en latín) aunque el idioma sea otro. Sin cabeceras ni comentarios. Códigos: es en ar fr de it pt ru uk pl nl tr fa ur uz zh-Hans zh-Hant yue ko th vi sv hi bn kk id ms tl.

Al terminar: `grep -c '^Q: ' public/ai/faq/parts/<código>-*.txt` y responde SOLO con el recuento por idioma y cualquier duda real (máx. 5 líneas). No toques ningún otro archivo, no hagas git.
