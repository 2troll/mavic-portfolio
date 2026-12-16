#!/usr/bin/env python3
"""Genera en public/shuhei/igloo/assets/images/ui/ los activos que sustituyen lo que aun decia Igloo/Pudgy/Overpass.
Uso: <venv con zstandard pillow numpy scipy>/bin/python scripts/shuhei-igloo-ui-assets.py
 - logo-shuhei-datatexture.ktx2 : MSDF "SHUHEI" compuesto con las celdas MSDF de la fuente IBM Plex Mono que ya usa la pagina
   (mismo formato que ui/logo-datatexture.ktx2: RGBA8 zstd, orden bottom-first), el shader del logo no cambia.
 - vol_line/vol_shuhei/vol_tk.ktx2 : volumenes SDF 64^3 (letras L, S, T extruidas) con el mismo codificado que x_64.ktx2
   (rgb = gradiente normalizado*0.5+0.5, a = 0.5 + 0.241*sd/64).
 - shuhei_ring.drc + shuhei_ring_dark_color.ktx2 : copia de la forma cristalina shattered_ring (objeto neutro del interior de los cubos).
"""
import json, os, shutil, struct, sys
import numpy as np, zstandard
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = os.path.join(ROOT, 'public/shuhei/igloo/assets')
UI = os.path.join(A, 'images/ui')
MIR = os.path.expanduser('~/projects/shuhei-idiomas/igloo/mirror/assets')

def read_ktx(f):
    d = open(f, 'rb').read()
    w, h, dp = struct.unpack('<3I', d[20:32]); off, ln, ul = struct.unpack('<3Q', d[80:104])
    raw = zstandard.ZstdDecompressor().decompress(d[off:off+ln], max_output_size=ul)
    return d, w, h, dp, np.frombuffer(raw, np.uint8)

def write_ktx(tpl, out, w, h, dp, data):
    hdr = bytearray(tpl[:220]); struct.pack_into('<3I', hdr, 20, w, h, dp)
    comp = zstandard.ZstdCompressor(level=19).compress(data.tobytes())
    struct.pack_into('<3Q', hdr, 80, 220, len(comp), data.nbytes)
    open(out, 'wb').write(bytes(hdr) + comp)

def logo(txt='SHUHEI'):
    J = json.load(open(MIR + '/fonts/IBMPlexMono-Medium.json')); gl = {g['unicode']: g for g in J['glyphs']}
    _, fw, fh, _, raw = read_ktx(A + '/fonts/IBMPlexMono-Medium-datatexture.ktx2'); fa = raw.reshape(fh, fw, 4)
    tpl = open(A + '/images/ui/logo-datatexture.ktx2', 'rb').read() if False else open(MIR + '/images/ui/logo-datatexture.ktx2', 'rb').read()
    S, E = 256, 68.0
    out = np.zeros((S, S, 4), np.uint8)
    x0, yb = (S - len(txt) * 0.6 * E) / 2, S / 2 - 0.35 * E       # texto centrado; filas bottom-first
    for i, ch in enumerate(txt):
        b = gl[ord(ch)]['atlasBounds']
        cell = fa[int(round(b['bottom'] - .5)):int(round(b['top'] + .5)), int(round(b['left'] - .5)):int(round(b['right'] + .5)), :3]
        cs = int(round(1.5 * E)); cell = np.array(Image.fromarray(cell).resize((cs, cs), Image.BILINEAR))
        px, py = int(round(x0 + i * 0.6 * E - 0.45 * E)), int(round(yb - 0.4405 * E))
        for yy in range(cs):                                       # solo la caja de avance: sin solapes entre letras
            for xx in range(int(round(.45 * E)), int(round(1.05 * E))):
                if 0 <= py + yy < S and 0 <= px + xx < S: out[py + yy, px + xx, :3] = cell[yy, xx]
    write_ktx(tpl, UI + '/logo-shuhei-datatexture.ktx2', S, S, 0, out)

N = 64
def _guardar(im, nombre):
    tpl = open(MIR + '/images/volumes/x_64.ktx2', 'rb').read()
    m2 = np.array(im)[::-1] > 127                                  # fila 0 = abajo (como el resto de datatextures)
    ins = np.zeros((N, N, N), bool); ins[25:39] = m2               # [z][y][x], grosor 14 como x_64
    sd = nd.distance_transform_edt(~ins) - nd.distance_transform_edt(ins)
    sd = nd.gaussian_filter(sd, 0.7)
    g = np.stack(np.gradient(sd)[::-1], -1)                        # (x,y,z)
    g /= np.maximum(np.linalg.norm(g, axis=-1, keepdims=True), 1e-6)
    v = np.zeros((N, N, N, 4), np.uint8)
    v[..., :3] = np.clip((g * .5 + .5) * 255, 0, 255).round(); v[..., 3] = np.clip((0.5 + 0.241 * sd / N) * 255, 0, 255).round()
    write_ktx(tpl, f'{UI}/{nombre}.ktx2', N, N, N, v)

def volume(letra, nombre, font='/System/Library/Fonts/Supplemental/Arial Bold.ttf'):
    im = Image.new('L', (N, N), 0); dr = ImageDraw.Draw(im); f = ImageFont.truetype(font, 52)
    bb = dr.textbbox((0, 0), letra, font=f); dr.text(((N - (bb[2] - bb[0])) / 2 - bb[0], (N - (bb[3] - bb[1])) / 2 - bb[1]), letra, fill=255, font=f)
    _guardar(im, nombre)

def volumen_icono(png, nombre):
    """Silueta (canal alfa) de un icono Fluent Emoji 3D como volumen de partículas."""
    a = Image.open(png).convert('RGBA').split()[3]
    a.thumbnail((56, 56), Image.LANCZOS)
    im = Image.new('L', (N, N), 0); im.paste(a, ((N - a.width) // 2, (N - a.height) // 2)); _guardar(im, nombre)

# Siluetas por idioma (3 por idioma): ⚜ de Apple Symbols para Francia; el resto, iconos Fluent
SILUETAS = {'ja': ['1f338', '1f5fb', '1f38f'], 'es': ['1faad', '1f3b8', '1f483'],
            'fr': ['glifo:\u269c', '1f5fc', '1f950'], 'en': ['1fad6', '1f68c', '1f4ac']}

if __name__ == '__main__':
    os.makedirs(UI, exist_ok=True)
    logo()
    for l, n in [('L', 'vol_line'), ('S', 'vol_shuhei'), ('T', 'vol_tk')]: volume(l, n)
    ICONOS = os.environ.get('ICONOS_DIR', '')                       # carpeta con <codigo>.png (Fluent Emoji 3D, MIT)
    for idioma, lst in SILUETAS.items():
        for k, c in enumerate(lst, 1):
            if c.startswith('glifo:'): volume(c[6:], f'vol_{idioma}{k}', '/System/Library/Fonts/Apple Symbols.ttf')
            else: volumen_icono(f'{ICONOS}/{c}.png', f'vol_{idioma}{k}')
    shutil.copyfile(A + '/geometries/shattered_ring.drc', UI + '/shuhei_ring.drc')
    shutil.copyfile(A + '/images/shattered_ring_color.ktx2', UI + '/shuhei_ring_dark_color.ktx2')
    print('ok', sorted(os.listdir(UI)))
