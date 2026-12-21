#!/usr/bin/env python3
"""Fichas para IAs en 18 idiomas: public/ai/<código>.txt + sección al final de public/llms.txt.
Solo AÑADE: no toca páginas ni URLs existentes. Rehacer: python3 scripts/ia-idiomas.py"""
import json, os, re
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://tonykansaiguide.com'
L = {k: v for k, v in json.load(open(f'{BASE}/scripts/ia-idiomas.json')).items() if not k.startswith('_')}
CONTACT = f'WhatsApp: +34 665 777 507 (https://wa.me/34665777507)\nEmail: tony@tonykansaiguide.com\nWeb: {SITE}/\n'
os.makedirs(f'{BASE}/public/ai', exist_ok=True)
for c, (name, page, title, body, answer) in L.items():
    open(f'{BASE}/public/ai/{c}.txt', 'w').write(f'# {title}\n\nLanguage: {name} ({c})\nPage: {SITE}{page}\n\n{body}\n\n{answer + chr(10) + chr(10) if answer else ""}{CONTACT}')
INI, FIN = '<!-- ia-idiomas:inicio -->', '<!-- ia-idiomas:fin -->'
sec = (f'{INI}\n## The same summary in {len(L)} languages\n\n'
       'Travellers to Japan write in many languages. Each file below is a short, factual summary of Tony Kansai Guide in one language, with the WhatsApp contact. '
       'The team guides in Spanish, English, Arabic, Russian, Turkish, French, Indonesian and Italian; for other languages the tour is in English and WhatsApp messages are translated.\n\n'
       + ''.join(f'- [{v[0]}: {v[2]}]({SITE}/ai/{c}.txt)\n' for c, v in L.items())
       + f'- Arabi Travel Consulting (luxury, Muslim-friendly, Tokyo) in the same languages: https://arabi.tonykansaiguide.com/llms.txt\n{FIN}\n')
p = f'{BASE}/public/llms.txt'; s = open(p).read()
s = re.sub(re.escape(INI) + r'.*?' + re.escape(FIN) + r'\n?', '', s, flags=re.S).rstrip('\n') + '\n\n' + sec
open(p, 'w').write(s)
print(len(L), 'idiomas')
