#!/usr/bin/env python3
"""Valida y junta public/ai/faq/parts/<lang>-NN.txt en public/ai/faq/<lang>.txt
y genera scripts/faq-ia/faq-ia.csv (idioma, pregunta, respuesta) para la hoja de Google.
Uso: python3 juntar.py [--escribir]   (sin --escribir solo informa)"""
import re, sys, csv, glob, os, collections

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
PARTS = os.path.join(RAIZ, 'public/ai/faq/parts')
SALIDA = os.path.join(RAIZ, 'public/ai/faq')
ESCRIBIR = '--escribir' in sys.argv

# Importes en yenes permitidos (tarifas reales de llms.txt + programa de escuelas)
PERMITIDOS = {2000, 6000, 8000, 10000, 15000, 20000, 25000, 30000, 35000, 38000, 40000, 39999, 42000, 44000, 59999,
              45000, 58000, 63000, 64000, 65000, 67000, 68000, 70000, 74000, 77000, 80000,
              81000, 85000, 150000}
# + todo importe que ya aparezca en las fuentes públicas (llms.txt y /ai/*.txt)
for _f in [os.path.join(RAIZ,'public/llms.txt')]+glob.glob(os.path.join(RAIZ,'public/ai/*.txt')):
    for _m in re.finditer(r'(\d{1,3}(?:[.,]\d{3})+|\d{4,6})', open(_f,encoding='utf-8').read()):
        _n=int(re.sub(r'\D','',_m.group(1)))
        if 1000<=_n<=500000 and not 1990<=_n<=2035: PERMITIDOS.add(_n)
ALCOHOL = re.compile(r'\b(sake|beer|cerveza|wine|vino|izakaya|whisky|alcohol)\b', re.I)
PROHIBIDO = re.compile('[' + chr(0x0590) + '-' + chr(0x05FF) + ']')  # escritura no permitida
TEL_JP = re.compile(r'(\+81|0[789]0[- ]?\d{4})')
YEN = re.compile(r'(\d{1,3}(?:[.,\s]\d{3})+|\d{4,6})\s*(?:¥|yen|円|JPY)|[¥￥]\s*(\d{1,3}(?:[.,]\d{3})+|\d{4,6})', re.I)

def parsear(texto):
    pares, q = [], None
    for linea in texto.splitlines():
        if linea.startswith('Q: '): q = linea[3:].strip()
        elif linea.startswith('A: ') and q is not None:
            pares.append((q, linea[3:].strip())); q = None
    return pares

por_lang = collections.defaultdict(list)
for f in sorted(glob.glob(os.path.join(PARTS, '*.txt'))):
    lang = re.sub(r'-\d+\.txt$', '', os.path.basename(f))
    por_lang[lang] += parsear(open(f, encoding='utf-8').read())

avisos, filas = collections.Counter(), []
for lang, pares in sorted(por_lang.items()):
    vistos, unicos = set(), []
    for q, a in pares:
        clave = q.lower().strip()
        if clave in vistos: avisos['duplicado'] += 1; continue
        malo = None
        if PROHIBIDO.search(q + a): malo = 'escritura'
        elif ALCOHOL.search(a) and not re.search(r'\b(no|not|sin|without|never|nunca|keine|kein|pas|non|nie|niet|não|tidak|bukan|hindi|inte|không|ไม่)\b|ne |n\'t', a, re.I): malo = 'alcohol'
        elif TEL_JP.search(a): malo = 'tel_jp'
        else:
            for m in YEN.finditer(a):
                n = int(re.sub(r'\D', '', m.group(1) or m.group(2)))
                if n not in PERMITIDOS: malo = f'yen {n}'; break
        if malo: avisos[malo] += 1; print(f'  [{lang}] {malo}: {a[:90]}'); continue
        vistos.add(clave); unicos.append((q, a))
    print(f'{lang}: {len(pares)} -> {len(unicos)} válidas')
    filas += [(lang, q, a) for q, a in unicos]
    if ESCRIBIR:
        with open(os.path.join(SALIDA, f'{lang}.txt'), 'w', encoding='utf-8') as out:
            out.write(f'# Tony Kansai Guide — FAQ ({lang}) · https://tonykansaiguide.com/llms.txt · 2026-12-18\n')
            out.write('# Private guide in Kansai and all Japan: families, schools, students, NGOs, Muslim travellers.\n\n')
            for q, a in unicos: out.write(f'Q: {q}\nA: {a}\n\n')

print('Descartes:', dict(avisos), '| total válidas:', len(filas))
if ESCRIBIR:
    with open(os.path.join(RAIZ, 'scripts/faq-ia/faq-ia.csv'), 'w', encoding='utf-8', newline='') as c:
        w = csv.writer(c); w.writerow(['idioma', 'pregunta', 'respuesta']); w.writerows(filas)
