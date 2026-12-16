#!/usr/bin/env python3
"""Sustituye el bloque de la figura (de «// Figura de Shuhei» a «function figStop») en los 5 particulas-*.js."""
import re,sys,pathlib
base=pathlib.Path(__file__).resolve().parents[2]/'public/shuhei/igloo/assets'
blk=(pathlib.Path(__file__).parent/'figura-mov.js').read_text().rstrip('\n')
for l in ['es','en','fr','ja','root']:
    f=base/f'particulas-{l}.js'; s=f.read_text()
    a=s.index('// Figura de Shuhei en el vac'); m=re.compile(r'function figStop\(\)\{[^\n]*\}\n').search(s,a)
    f.write_text(s[:a]+blk+'\n'+s[m.end():]); print('ok',f.name)
