# Figuras de carton: las fotos de Shuhei (Gemini) recortadas con Apple Vision (fg.swift, local y gratis) -> webp con transparencia.
# Uso: PYTHONPATH=<pillow> python3 scripts/shuhei-cutouts.py <carpeta con <pose>.png recortados>
import sys, glob, os
from PIL import Image
out = 'public/shuhei/igloo/assets'
for f in sorted(glob.glob(os.path.join(sys.argv[1], '*.png'))):
    k = os.path.basename(f)[:-4]; im = Image.open(f).convert('RGBA')
    im = im.crop(im.getchannel('A').point(lambda v: 255 if v > 30 else 0).getbbox())
    H = 640; im = im.resize((round(im.size[0] * H / im.size[1]), H), Image.LANCZOS)
    p = os.path.join(out, 'fig-%s.webp' % k); im.save(p, 'WEBP', quality=86, method=6)
    print(k, im.size, os.path.getsize(p) // 1024, 'KB')
