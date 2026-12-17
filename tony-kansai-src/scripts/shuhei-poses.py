# Convierte las fotos de Shuhei generadas en Gemini (Nano Banana, fondo negro) en nubes de puntos de color.
# Uso: PYTHONPATH=<carpeta con pillow> python3 scripts/shuhei-poses.py <carpeta con p-*.jpeg>
import sys, json, glob, os, random, base64
from PIL import Image
N = 13000
src = sys.argv[1]
out = {}
for f in sorted(glob.glob(os.path.join(src, 'p-*.jpeg'))):
    k = os.path.basename(f)[2:-5]
    im = Image.open(f).convert('RGB')
    W = 300; H = round(im.size[1] * W / im.size[0]); s = im.resize((W, H), Image.LANCZOS)
    # el fondo es el negro conectado con el borde (así la ropa oscura, p. ej. pantalón, no se pierde)
    lum = lambda p: .3 * p[0] + .59 * p[1] + .11 * p[2]
    bg = set(); stack = [(x, y) for x in range(W) for y in (0, H - 1)] + [(x, y) for y in range(H) for x in (0, W - 1)]
    while stack:
        x, y = stack.pop()
        if (x, y) in bg or not (0 <= x < W and 0 <= y < H) or lum(s.getpixel((x, y))) > 26: continue
        bg.add((x, y)); stack += [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]
    pts = []
    for y in range(H):
        for x in range(W):
            if (x, y) not in bg:
                r, g, b = s.getpixel((x, y)); pts.append((x, y, r, g, b))
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys); h = y1 - y0 or 1
    pts.sort(key=lambda p: (p[1], p[0]))  # mismo orden en todas las poses => el cambio de pose es un fundido coherente
    random.seed(7); idx = [int(i * len(pts) / N) for i in range(N)]
    flat = bytearray()
    for i in idx:
        x, y, r, g, b = pts[i]
        nx = (x - (x0 + x1) / 2) / h; ny = (y1 - y) / h
        flat += bytes([max(0, min(255, round((nx + .6) / 1.2 * 255))), max(0, min(255, round(ny * 255))), r, g, b])
    out[k] = base64.b64encode(bytes(flat)).decode()
    print(k, len(pts), 'bbox', x1 - x0, h)
json.dump(out, open('public/shuhei/igloo/assets/poses.json', 'w'), separators=(',', ':'))
