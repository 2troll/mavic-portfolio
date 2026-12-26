"""Plan B para móviles antiguos (iPhone 7/7 Plus/6s: iOS 15 como máximo).

Safari 15 no entiende color-mix(), overflow:clip ni las unidades cqi. Cuando la regla lleva además
var(), el navegador la acepta y luego la anula entera, así que NO vale poner antes un color normal:
hay que repetir la regla dentro de @supports not (...). Los navegadores modernos ignoran ese bloque.

Tampoco entiende @media (width>=40rem): se reescribe como min-width/max-width.

Uso: from compat_moviles import css_compat, html_compat   ·   python3 compat_moviles.py archivo.css|html ...
     python3 compat_moviles.py --dist carpeta   (web ya compilada: cambia también el nombre de los css con hash)
"""
import hashlib
import math
import re
import sys
from pathlib import Path

SIN_CLIP = "@supports not (overflow:clip)"
SIN_MIX = "@supports not (color:color-mix(in srgb,red,red))"
SIN_CQI = "@supports not (width:1cqi)"
# Ancho aproximado del contenedor en un móvil, en tanto por uno de la pantalla (para pasar cqi a vw)
CONTENEDOR = [(".no", .27), (".bn", .25), (".nn", .4), (".for", .4), (".fo", .5)]


def _cierre(s, i):
    """Posición del paréntesis que cierra el que está abierto en s[i]."""
    n = 0
    for j in range(i, len(s)):
        n += {"(": 1, ")": -1}.get(s[j], 0)
        if n == 0:
            return j
    raise ValueError("paréntesis sin cerrar: " + s[i:i + 80])


def _partes(s, sep):
    """Divide por sep sin entrar en paréntesis ni comillas."""
    out, n, q, ini = [], 0, "", 0
    for j, c in enumerate(s):
        if q:
            q = "" if c == q else q
        elif c in "\"'":
            q = c
        elif c in "()":
            n += 1 if c == "(" else -1
        elif c == sep and n == 0:
            out.append(s[ini:j])
            ini = j + 1
    return out + [s[ini:]]


def _rgb(color, raiz, salto=0):
    """'r,g,b' de un color sólido conocido, o None."""
    color = color.strip()
    m = re.fullmatch(r"var\((--[\w-]+)(?:,(.*))?\)", color)
    if m:
        v = raiz.get(m[1], m[2])
        return _rgb(v, raiz, salto + 1) if v and salto < 6 else None
    color = {"white": "#fff", "black": "#000"}.get(color, color)
    m = re.fullmatch(r"#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})", color)
    if not m:
        return None
    h = m[1] if len(m[1]) == 6 else "".join(c * 2 for c in m[1])
    return ",".join(str(int(h[i:i + 2], 16)) for i in (0, 2, 4))


def _mezcla(args, raiz):
    """Color parecido al de color-mix(in srgb, A p%, B)."""
    _, a, b = (x.strip() for x in _partes(args, ","))
    sep = lambda x: (re.sub(r"\s*\b[\d.]+%\s*$", "", x), re.search(r"([\d.]+)%\s*$", x))
    (a, pa), (b, pb) = sep(a), sep(b)
    p = float(pa[1]) if pa else 100 - float(pb[1]) if pb else 50
    if a == "transparent":
        a, b, p = b, a, 100 - p
    if b != "transparent":
        return a if p >= 50 else b
    if p >= 60:  # cabeceras y barras: mejor opacas que con el texto de debajo asomando
        return a
    return f"rgba({_rgb(a, raiz) or '127,127,127'},{p / 100:g})"


def _sin_mix(valor, raiz):
    while "color-mix(" in valor:
        i = valor.rindex("color-mix(")
        k = _cierre(valor, i + 9)
        valor = valor[:i] + _mezcla(valor[i + 10:k], raiz) + valor[k + 1:]
    return valor


def _regla(sel, cuerpo, raiz):
    mix, cqi, clip, nuevas = [], [], [], []
    for d in _partes(cuerpo, ";"):
        prop, _, valor = d.partition(":")
        if "color-mix(" in valor:
            mix.append(f"{prop.strip()}:{_sin_mix(valor.strip(), raiz)}")
        if re.search(r"[\d.]cqi\b", valor):
            f = next((f for s, f in CONTENEDOR if re.search(re.escape(s) + r"(?![\w-])", sel)), .88)
            cqi.append(prop.strip() + ":" + re.sub(r"([\d.]+)cqi\b", lambda m: f"{float(m[1]) * f:.4g}vw", valor.strip()))
        m = re.fullmatch(r"\s*overflow(-x)?\s*:\s*clip\s*", d)
        if m:
            clip.append("overflow-x:hidden" if m[1] else "overflow:hidden")
        nuevas.append(d)
    out = sel + "{" + ";".join(nuevas) + "}"
    limpio = re.sub(r"/\*.*?\*/", "", sel, flags=re.S).strip()
    if clip:
        # Aparte y solo donde no hay clip: junto a overflow-x:clip, un overflow:hidden dejaba
        # overflow-y:hidden en los móviles modernos y la página no bajaba con el dedo (26-12-2026).
        # hidden en <body> además de <html> crearía otro scroll y rompería las cabeceras fijas.
        partes = [p.strip() for p in _partes(limpio, ",")]
        partes = [p for p in partes if p != "body"]
        if partes:
            out += SIN_CLIP + "{" + ",".join(partes) + "{" + ";".join(clip) + "}}"
    if mix:
        out += SIN_MIX + "{" + limpio + "{" + ";".join(mix) + "}}"
    if cqi:
        out += SIN_CQI + "{" + limpio + "{" + ";".join(cqi) + "}}"
    return out


def _rangos(at):
    """@media (width>=40rem) -> (min-width:40rem). El «menor que» estricto resta una centésima."""
    def cota(eje, op, v):
        v = v.strip()
        if op in (">", "<"):
            m = re.fullmatch(r"([\d.]+)([a-z]+)", v)
            if not m:
                raise ValueError("rango no previsto: " + at)
            v = f"{float(m[1]) + (.01 if op == '>' else -.01):g}{m[2]}"
        return f"({'min' if op[0] == '>' else 'max'}-{eje}:{v})"

    vuelta = {"<": ">", "<=": ">=", ">": "<", ">=": "<="}
    n = r"([\d.]+[a-z]+)"
    at = re.sub(rf"\(\s*{n}\s*([<>]=?)\s*(width|height)\s*([<>]=?)\s*{n}\s*\)",
                lambda m: cota(m[3], vuelta[m[2]], m[1]) + " and " + cota(m[3], m[4], m[5]), at)
    at = re.sub(rf"\(\s*(width|height)\s*([<>]=?)\s*{n}\s*\)", lambda m: cota(m[1], m[2], m[3]), at)
    return re.sub(rf"\(\s*{n}\s*([<>]=?)\s*(width|height)\s*\)", lambda m: cota(m[3], vuelta[m[2]], m[1]), at)


def _bloques(css, raiz):
    out, i = [], 0
    while True:
        # se saltan comentarios y comillas al buscar la llave
        m = re.compile(r"(?:/\*.*?\*/|\"[^\"]*\"|'[^']*'|[^{\"'/]|/(?!\*))*\{", re.S).match(css, i)
        if not m:
            return "".join(out) + css[i:]
        sel, j, n = css[i:m.end() - 1], m.end(), 1
        for t in re.compile(r"/\*.*?\*/|\"[^\"]*\"|'[^']*'|[{}]", re.S).finditer(css, j):
            n += {"{": 1, "}": -1}.get(t[0], 0)
            if n == 0:
                break
        else:
            raise ValueError("llave sin cerrar: " + sel[-80:])
        cuerpo, i = css[j:t.start()], t.end()
        # sentencias sin bloque (@import…;) que preceden al selector
        corte = sel.rfind(";") + 1 if ";" in re.sub(r"/\*.*?\*/", "", sel, flags=re.S) else 0
        out.append(sel[:corte])
        sel = sel[corte:]
        at = re.sub(r"/\*.*?\*/", "", sel, flags=re.S).strip()
        # dentro de @supports (…color-mix…) solo entran navegadores que lo entienden
        if at.startswith("@supports not") or re.match(r"@supports[^{]*color-mix", at):
            out.append(sel + "{" + cuerpo + "}")
        elif re.match(r"@(media|supports|layer)", at):
            out.append(sel + "{" + _bloques(cuerpo, raiz) + "}")
        elif at.startswith("@"):
            out.append(sel + "{" + cuerpo + "}")
        else:
            out.append(_regla(sel, cuerpo, raiz))


def css_compat(css):
    css = re.sub(r"@media[^{;]*[<>][^{;]*(?=\{)", lambda m: _rangos(m[0]), css)
    if SIN_MIX in css or SIN_CQI in css:  # ya pasado
        return css
    raiz = {}
    for b in re.findall(r"(?:^|[}\s/]):root\s*\{([^}]*)\}", css):
        for k, v in re.findall(r"(--[\w-]+)\s*:\s*([^;]+)", b):
            raiz.setdefault(k, v.strip())
    return _bloques(css, raiz)


def html_compat(html):
    return re.sub(r"(<style[^>]*>)(.*?)(</style>)", lambda m: m[1] + css_compat(m[2]) + m[3], html, flags=re.S)


def _bloques_simples(css):
    """(cabecera, cuerpo) de cada bloque de primer nivel; cuerpo None si es una sentencia suelta."""
    css, i = re.sub(r"/\*.*?\*/", "", css, flags=re.S), 0
    while m := re.compile(r"\s*((?:\"[^\"]*\"|'[^']*'|[^{;\"'])*)([{;])").match(css, i):
        i = m.end()
        if m[2] == ";":
            yield m[1].strip(), None
            continue
        n = 1
        for t in re.compile(r"\"[^\"]*\"|'[^']*'|[{}]").finditer(css, i):
            n += {"{": 1, "}": -1}.get(t[0], 0)
            if n == 0:
                break
        else:
            raise ValueError("llave sin cerrar: " + m[1][-80:])
        yield m[1].strip(), css[i:t.start()]
        i = t.end()


def _oklch(m):
    """oklch() (Safari 15.4) a rgba()."""
    l, c, h = (float(x) for x in m.group(2, 4, 5))
    l = l / 100 if m[3] else l
    a, b = c * math.cos(math.radians(h)), c * math.sin(math.radians(h))
    x, y, z = ((l + p * a + q * b) ** 3 for p, q in
               ((.3963377774, .2158037573), (-.1055613458, -.0638541728), (-.0894841775, -1.291485548)))
    rgb = (4.0767416621 * x - 3.3077115913 * y + .2309699292 * z,
           -1.2684380046 * x + 2.6097574011 * y - .3413193965 * z,
           -.0041960863 * x - .7034186147 * y + 1.707614701 * z)
    gam = lambda v: round(255 * min(1, max(0, 12.92 * v if v <= .0031308 else 1.055 * v ** (1 / 2.4) - .055)))
    return f"rgba({','.join(str(gam(v)) for v in rgb)},{m[6] or 1})"


def _sin_capas(hojas):
    """Las hojas de una página, en orden, sin @layer: primero cada capa por su orden y al final lo que va suelto."""
    capas, suelto = {}, []
    for hoja in hojas:
        for cab, cuerpo in _bloques_simples(hoja):
            m = re.fullmatch(r"@layer\b\s*(.*)", cab, re.S)
            if m:
                for nombre in m[1].split(","):
                    capas.setdefault(nombre.strip(), []).append(cuerpo or "")
            elif cuerpo is not None:
                suelto.append(cab + "{" + cuerpo + "}")
    css = "".join(x for c in capas.values() for x in c) + "".join(suelto)
    if "@layer" in css:
        raise ValueError("queda un @layer anidado sin tratar")
    css = re.sub(r"(oklch)\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?\s*(?:/\s*([\d.]+%?)\s*)?\)", _oklch, css)
    return re.sub(r"(?<=[\d.])[sdl]v([hw])\b", r"v\1", css)


# iOS 15.0-15.3. Se escribe mientras la página carga para que no parpadee; si la navegación es interna
# (Astro cambia el <head> sin recargar) se vuelve a poner. document.write con la página ya cargada la borraría.
VIEJO_JS = ("<script data-astro-rerun>(function(){if(window.CSSLayerBlockRule)return;var u='%s',a=function(){return this[(arguments[0]<0?this.length:0)+(arguments[0]|0)]};"
            "[Array,String].forEach(function(T){if(!T.prototype.at)Object.defineProperty(T.prototype,'at',{value:a,writable:true,configurable:true})});"
            "if(document.readyState==='loading')document.write('<link rel=stylesheet href='+u+'>');"
            "else{var l=document.createElement('link');l.rel='stylesheet';l.href=u;document.head.appendChild(l)}})()</script>")


def _hojas_viejas(carpeta):
    usadas = set()
    for f in carpeta.rglob("*.html"):
        t = f.read_text(encoding="utf-8")
        if "window.CSSLayerBlockRule" in t:
            continue
        hojas = []
        for m in re.finditer(r"<style[^>]*>(.*?)</style>|<link\b[^>]*>", t, re.S):
            if m[1] is not None:
                hojas.append(m[1])
            elif re.search(r"rel=\"?stylesheet", m[0]):
                ruta = carpeta / re.search(r"href=\"?([^\"\s>?]+)", m[0])[1].lstrip("/")
                if ruta.is_file():
                    hojas.append(ruta.read_text(encoding="utf-8"))
        if not any("@layer" in h for h in hojas):
            continue
        css = _sin_capas(hojas)
        sitio = "_astro" if (carpeta / "_astro").is_dir() else "assets"
        nombre = f"{sitio}/viejo-{hashlib.sha256(css.encode()).hexdigest()[:8]}.css"
        (carpeta / nombre).write_text(css, encoding="utf-8")
        usadas.add(nombre)
        f.write_text(t.replace("</head>", VIEJO_JS % ("/" + nombre) + "</head>", 1), encoding="utf-8")
    return usadas


def _renombrar(carpeta, archivos):
    """Copia cada archivo con un nombre nuevo y cambia todas las citas. El antiguo se queda para quien lo tenga guardado.

    El sufijo sale de esta herramienta: el hash original ya identifica el contenido y así css y js
    (que se citan entre ellos) cambian de nombre a la vez.
    """
    marca = hashlib.sha256(Path(__file__).read_bytes()).hexdigest()[:6]
    nombres = {f.name: f"{f.stem}-{marca}{f.suffix}" for f in archivos}
    tocados = 0
    if nombres:
        cita = re.compile(r"(?<![\w-])(?:" + "|".join(map(re.escape, sorted(nombres, key=len, reverse=True))) + r")(?!\w)")
        for f in [x for x in carpeta.rglob("*") if x.suffix in (".html", ".js", ".mjs", ".css", ".json")]:
            t = f.read_text(encoding="utf-8")
            n = cita.sub(lambda m: nombres[m[0]], t)
            if n != t:
                f.write_text(n, encoding="utf-8")
                tocados += 1
        for f in archivos:
            f.with_name(nombres[f.name]).write_bytes(f.read_bytes())
    return len(nombres), tocados


def dist_compat(carpeta):
    """Arregla una web compilada. Lo que lleva hash se guarda un año en el móvil: si cambia el css, cambian los nombres."""
    carpeta = Path(carpeta)
    con_hash = lambda f: f.parent.name in ("assets", "_astro") and re.search(r"[.-][\w-]{8}\.(css|js)$", f.name)
    cambiados = 0
    for f in list(carpeta.rglob("*.css")) + list(carpeta.rglob("*.html")):
        if f.name.startswith("viejo-"):
            continue
        t = f.read_text(encoding="utf-8")
        n = html_compat(t) if f.suffix == ".html" else css_compat(t)
        if n != t:
            f.write_text(n, encoding="utf-8")
            cambiados += bool(f.suffix == ".css" and con_hash(f))
    renombrados = _renombrar(carpeta, [f for f in carpeta.rglob("*") if con_hash(f)] if cambiados else [])
    print(f"{carpeta}: {cambiados} css con hash arreglados, {renombrados[0]} archivos renombrados, "
          f"{renombrados[1]} con citas nuevas, {len(_hojas_viejas(carpeta))} hojas para iOS 15.0-15.3")


if __name__ == "__main__":
    if sys.argv[1:2] == ["--dist"]:
        dist_compat(sys.argv[2])
        sys.exit()
    for ruta in sys.argv[1:]:
        t = open(ruta, encoding="utf-8").read()
        n = html_compat(t) if ruta.endswith(".html") else css_compat(t)
        if n != t:
            open(ruta, "w", encoding="utf-8").write(n)
        print(ruta, f"+{len(n) - len(t)} caracteres")
