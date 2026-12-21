#!/usr/bin/env python3
"""Rastrea la web publicada tal como la ve un bot SIN JavaScript (solo lectura).

Uso: python3 rastrear.py <carpeta_salida>
Saca: inventario.csv, paginas.json (datos brutos para el resto de la auditoría).
Por qué la versión publicada y no el código: lo que leen ChatGPT/Bing es el HTML
servido, después de los scripts de despliegue (rutas-estaticas, textos-ia...).
"""
import csv, json, re, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from urllib.parse import urljoin, urlparse

BASE = "https://tonykansaiguide.com"
UA = "Mozilla/5.0 (auditoria-ia; lectura)"
# Precio en yenes: 38.000 ¥ · ¥38,000 · 38000円 · JPY 38,000
RE_PRECIO = re.compile(r"(?:¥|JPY)\s?\d{1,3}(?:[.,\s]\d{3})+|\d{1,3}(?:[.,\s]\d{3})+\s?(?:¥|円|yenes|yen|JPY|ين)", re.I)
RE_TEMPORADA = re.compile(r"invierno|sakura|otoño|temporada|resto del año|winter|autumn|fall|spring|season|cherry|"
                          r"inverno|autunno|stagione|зим|осен|сакур|сезон|الشتاء|الخريف|الساكورا|موسم|hiver|automne|saison", re.I)
RE_FECHA_ACT = re.compile(r"actualizad|updated|last update|aggiornat|обновлен|تحديث|mis à jour|güncellen", re.I)


LOCAL = __import__("os").environ.get("LOCAL")  # carpeta deploy/ para auditar antes de publicar


def get(url):
    if LOCAL:
        ruta = __import__("pathlib").Path(LOCAL) / urlparse(url).path.lstrip("/")
        if ruta.is_dir() or not ruta.suffix:
            ruta = ruta / "index.html"
        return (200, ruta.read_text(errors="replace")) if ruta.exists() else (404, "")
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, ""
    except Exception as e:  # registrar el fallo, no ocultarlo
        return f"ERR {e}", ""


class Lector(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title = self.desc = self.canon = ""
        self.h1 = []
        self.hreflang = {}
        self.links = set()
        self.jsonld = []
        self.texto = []
        self.faq_tags = 0
        self._en = None  # etiqueta cuyo texto capturamos (title/h1/script-ld)
        self._salta = 0  # dentro de script/style/noscript
        self._buf = ""

    def handle_starttag(self, tag, a):
        a = dict(a)
        if tag == "meta" and a.get("name", "").lower() == "description":
            self.desc = a.get("content", "")
        elif tag == "link" and a.get("rel", "").lower() == "canonical":
            self.canon = a.get("href", "")
        elif tag == "link" and a.get("rel", "").lower() == "alternate" and a.get("hreflang"):
            self.hreflang[a["hreflang"]] = a.get("href", "")
        elif tag == "a" and a.get("href"):
            self.links.add(a["href"])
        elif tag in ("details", "summary"):
            self.faq_tags += 1
        if tag == "script" and a.get("type") == "application/ld+json":
            self._en, self._buf = "ld", ""
        elif tag in ("script", "style", "noscript", "template"):
            self._salta += 1
        elif tag in ("title", "h1"):
            self._en, self._buf = tag, ""

    def handle_endtag(self, tag):
        if tag == "script" and self._en == "ld":
            self.jsonld.append(self._buf)
            self._en = None
        elif tag in ("script", "style", "noscript", "template"):
            self._salta = max(0, self._salta - 1)
        elif tag == self._en:
            (self.h1.append if tag == "h1" else lambda t: setattr(self, "title", t))(self._buf.strip())
            self._en = None

    def handle_data(self, d):
        if self._en:
            self._buf += d
        if not self._salta and self._en != "ld":
            self.texto.append(d)


def tipos_ld(bloques):
    tipos, errores = [], 0
    def recoge(o):
        if isinstance(o, dict):
            t = o.get("@type")
            if t:
                tipos.extend(t if isinstance(t, list) else [t])
            for v in o.values():
                recoge(v)
        elif isinstance(o, list):
            for v in o:
                recoge(v)
    datos = []
    for b in bloques:
        try:
            o = json.loads(b)
            datos.append(o)
            recoge(o)
        except Exception:
            errores += 1
    return sorted(set(tipos)), errores, datos


def precios_ld(datos):
    """Precios declarados en el JSON-LD (offers.price / priceRange)."""
    out = []
    def rec(o):
        if isinstance(o, dict):
            for k in ("price", "lowPrice", "highPrice", "priceRange"):
                if k in o:
                    out.append(f"{k}={o[k]}")
            for v in o.values():
                rec(v)
        elif isinstance(o, list):
            for v in o:
                rec(v)
    rec(datos)
    return out


def analiza(url):
    status, html = get(url)
    p = Lector()
    try:
        p.feed(html)
    except Exception:
        pass
    texto = re.sub(r"\s+", " ", " ".join(p.texto)).strip()
    precios = []
    for m in RE_PRECIO.finditer(texto):
        ctx = texto[max(0, m.start() - 90): m.end() + 200]
        precios.append({"precio": m.group(0), "temporada": bool(RE_TEMPORADA.search(ctx)), "ctx": ctx})
    tipos, err_ld, datos = tipos_ld(p.jsonld)
    path = urlparse(url).path
    return {
        "url": url, "status": status, "path": path,
        "idioma": path.strip("/").split("/")[0] if path.strip("/") else "(raíz)",
        "title": p.title, "desc": p.desc, "h1": " | ".join(p.h1),
        "palabras": len(texto.split()), "precios": precios,
        "jsonld_tipos": tipos, "jsonld_errores": err_ld, "jsonld_precios": precios_ld(datos),
        "faq": p.faq_tags > 0 or "FAQPage" in tipos or bool(re.search(r"preguntas frecuentes|FAQ|الأسئلة الشائعة|domande frequenti|частые вопросы", texto, re.I)),
        "fecha_act": bool(RE_FECHA_ACT.search(texto)),
        "hreflang": p.hreflang, "canonical": p.canon,
        "links": sorted({urlparse(urljoin(url, l)).path for l in p.links if urlparse(urljoin(url, l)).netloc in ("", "tonykansaiguide.com")}),
        "texto_inicio": texto[:400],
    }


def main(salida):
    sm = get(BASE + "/sitemap.xml")[1]
    urls = re.findall(r"<loc>([^<]+)</loc>", sm)
    with ThreadPoolExecutor(8) as ex:
        pags = list(ex.map(analiza, urls))
    en_sitemap = {urlparse(u).path for u in urls}
    entrantes = {}
    for pg in pags:
        for l in pg["links"]:
            if l != pg["path"]:
                entrantes[l] = entrantes.get(l, 0) + 1
    # hreflang correcto = la página se nombra a sí misma y cada alternativa la nombra de vuelta
    porpath = {pg["path"]: pg for pg in pags}
    for pg in pags:
        hl = pg["hreflang"]
        if not hl:
            pg["hreflang_ok"] = "sin hreflang"
            continue
        propio = pg["path"] in {urlparse(h).path for h in hl.values()}
        reciproco = all(
            pg["path"] in {urlparse(h).path for h in porpath.get(urlparse(h).path, {}).get("hreflang", {}).values()}
            for h in hl.values() if urlparse(h).path in porpath)
        pg["hreflang_ok"] = "sí" if propio and reciproco else ("falta autorreferencia" if not propio else "no recíproco")
    json.dump(pags, open(f"{salida}/paginas.json", "w"), ensure_ascii=False, indent=1)
    with open(f"{salida}/inventario.csv", "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["url", "estado", "idioma", "title", "meta description", "h1", "palabras", "precios (contexto)",
                    "temporada junto al precio", "JSON-LD tipos", "JSON-LD errores", "FAQ visible", "fecha actualización visible",
                    "enlaces internos que recibe", "en sitemap", "hreflang correcto", "canonical"])
        for pg in pags:
            pr = pg["precios"]
            tmp = "—" if not pr else ("sí" if all(x["temporada"] for x in pr) else ("no" if not any(x["temporada"] for x in pr) else "parcial"))
            w.writerow([pg["url"], pg["status"], pg["idioma"], pg["title"], pg["desc"], pg["h1"], pg["palabras"],
                        " ‖ ".join(f'{x["precio"]} «{x["ctx"]}»' for x in pr[:12]), tmp,
                        ", ".join(pg["jsonld_tipos"]), pg["jsonld_errores"], "sí" if pg["faq"] else "no",
                        "sí" if pg["fecha_act"] else "no", entrantes.get(pg["path"], 0),
                        "sí" if pg["path"] in en_sitemap else "no", pg["hreflang_ok"], pg["canonical"]])
    print(len(pags), "páginas rastreadas")


if __name__ == "__main__":
    main(sys.argv[1])
