#!/usr/bin/env python3
"""Hornea el relieve de Kansai para la pieza central de /tr/ (Ferhat).

    python3 scripts/hornear-kansai.py      (necesita Pillow)

Datos del 国土地理院 (GSI): elevación dem_png z10 y foto seamlessphoto z12 del
rectángulo Himeji – lago Biwa / Kioto – aeropuerto de Kansai. Escribe en
public/tr/kansai/: dem.png (altura en metros = R*256+G), foto-{1280,2048,4096}.webp
y kansai.json (límites y altura máxima). Fuente obligatoria en la web:
«出典：国土地理院». Se hornea para no depender del servidor del GSI en vivo.
"""
import io, json, math, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image, ImageChops

SALIDA = Path(__file__).resolve().parent.parent / 'public/tr/kansai'
# El oeste se corta en 134,625: más allá la foto del mar tiene una costura entre pasadas del satélite.
OESTE, ESTE, NORTE, SUR = 134.625, 136.08, 35.22, 34.28
UA = {'User-Agent': 'Mozilla/5.0 (relieve estatico; una sola descarga)'}


def px(lat, lon, z):
    n = 256 * 2 ** z
    x = (lon + 180) / 360 * n
    y = (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * n
    return x, y


def baja(url):
    for intento in range(4):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read()
        except urllib.error.HTTPError as e:
            if e.code == 404:
                return None  # mar abierto: sin tesela
            time.sleep(1 + intento)
        except Exception:
            time.sleep(1 + intento)
    sys.exit(f'no se pudo bajar {url}')


def mosaico(capa, ext, z, modo, fondo):
    x0, y0 = px(NORTE, OESTE, z); x1, y1 = px(SUR, ESTE, z)
    tx0, ty0, tx1, ty1 = int(x0 // 256), int(y0 // 256), int(x1 // 256), int(y1 // 256)
    lienzo = Image.new(modo, ((tx1 - tx0 + 1) * 256, (ty1 - ty0 + 1) * 256), fondo)
    teselas = [(x, y) for x in range(tx0, tx1 + 1) for y in range(ty0, ty1 + 1)]
    def una(t):
        d = baja(f'https://cyberjapandata.gsi.go.jp/xyz/{capa}/{z}/{t[0]}/{t[1]}.{ext}')
        return t, d
    with ThreadPoolExecutor(6) as ej:
        for (x, y), d in ej.map(una, teselas):
            if d:
                lienzo.paste(Image.open(io.BytesIO(d)).convert(modo), ((x - tx0) * 256, (y - ty0) * 256))
    print(capa, z, len(teselas), 'teselas')
    return lienzo.crop((round(x0 - tx0 * 256), round(y0 - ty0 * 256), round(x1 - tx0 * 256), round(y1 - ty0 * 256)))


SALIDA.mkdir(parents=True, exist_ok=True)

# Elevación: h = (R*65536 + G*256 + B) * 0,01 m; (128,0,0) = sin dato (mar).
bruto = mosaico('dem_png', 'png', 10, 'RGB', (128, 0, 0))
W, H = 768, round(768 * bruto.height / bruto.width)
bruto = bruto.resize((W, H), Image.NEAREST)  # los colores codifican alturas: sin interpolar
alturas = []
for r, g, b in bruto.get_flattened_data():
    v = r * 65536 + g * 256 + b
    alturas.append(0 if v >= 2 ** 23 else v * 0.01)
tope = max(alturas)
# Media 3×3: quita el escalón de NEAREST (Pillow no desenfoca imágenes en coma flotante).
def media(v):
    out = [0.0] * (W * H)
    for y in range(H):
        ys = (max(y - 1, 0), y, min(y + 1, H - 1))
        for x in range(W):
            xs = (max(x - 1, 0), x, min(x + 1, W - 1))
            out[y * W + x] = sum(v[j * W + i] for j in ys for i in xs) / 9
    return out
suave = media(alturas)
dem = Image.new('RGB', (W, H))
dem.putdata([(int(h) >> 8, int(h) & 255, 0) for h in suave])
dem.save(SALIDA / 'dem.png', optimize=True)

# Sombreado (luz del noroeste) para dar volumen a la foto, que va sin luces en la web.
def sombra():
    out = []
    for y in range(H):
        for x in range(W):
            a = suave[y * W + max(x - 1, 0)]; b = suave[y * W + min(x + 1, W - 1)]
            c = suave[max(y - 1, 0) * W + x]; d = suave[min(y + 1, H - 1) * W + x]
            s = 0.5 + ((b - a) * -0.9 + (d - c) * -0.9) / 260
            out.append(max(0.42, min(1.18, 0.5 + s)))
    return out
som = Image.new('F', (W, H)); som.putdata(sombra())

foto = mosaico('seamlessphoto', 'jpg', 12, 'RGB', (18, 44, 74))
som_g = som.resize(foto.size, Image.BICUBIC).point(lambda v: v * 170).convert('L')
foto = ImageChops.multiply(foto, Image.merge('RGB', [som_g] * 3).point(lambda v: min(255, int(v * 1.5))))
for ancho in (1280, 2048, 4096):
    foto.resize((ancho, round(ancho * foto.height / foto.width)), Image.LANCZOS).save(SALIDA / f'foto-{ancho}.webp', quality=78 if ancho > 2048 else 82, method=6)

(SALIDA / 'kansai.json').write_text(json.dumps({'oeste': OESTE, 'este': ESTE, 'norte': NORTE, 'sur': SUR, 'w': W, 'h': H, 'tope': round(tope)}))
print('dem', W, H, 'tope', round(tope), 'm · foto', foto.size)
