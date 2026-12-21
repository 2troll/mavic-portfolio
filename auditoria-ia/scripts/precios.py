#!/usr/bin/env python3
"""Cruza cada precio publicado con la tabla oficial del prompt y escribe precios-contradicciones.md.

La temporada de un precio se deduce de la palabra de temporada MÁS CERCANA antes del precio
(ventana de 120 caracteres). Es una heurística: el informe enseña el contexto para revisarlo a ojo.
"""
import json, re, collections, sys

OFICIAL = {  # medio día, día completo, excursión larga; 1 h y 2 h valen todo el año
    "invierno": {39999, 59999, 70000},
    "sakura": {43000, 65000, 82000},
    "otoño": {42000, 62000, 78000},
    "resto": {38000, 58000, 70000},
}
COMUNES = {20000, 25000, 5000, 6000, 8000}  # 1 h, 2 h, fee, horas extra: no dependen de temporada
VIEJOS = {45000: "sakura antiguo", 64000: "¿?", 70000: "sakura antiguo (ahora 65.000)"}
PAL = {
    "invierno": r"invierno|winter|inverno|зим|الشتاء|hiver|kış",
    "sakura": r"sakura|cherry|primavera|spring|сакур|весн|الساكورا|الربيع|printemps|cerezo",
    "otoño": r"otoño|autumn|\bfall\b|autunno|осен|الخريف|automne|momiji|sonbahar",
    "resto": r"resto del año|rest of the year|resto dell|остальн|باقي|reste de l|verano|summer|estate|лет|الصيف|été|"
             r"temporada baja|off-?season|low season|standard|fuera de temporada|base",
}
# Secciones de otros guías con tarifas propias (Mario +20 %, Larion, Shuhei, Ferhat...): se listan aparte.
AJENAS = ("/private/", "/ru/", "/shuhei/", "/tr/", "/madrid/", "/partners/", "/tiktok/")
RE_N = re.compile(r"\D")


def temporada(ctx_antes):
    mejor, pos = None, -1
    for t, pat in PAL.items():
        for m in re.finditer(pat, ctx_antes, re.I):
            if m.start() > pos:
                mejor, pos = t, m.start()
    return mejor


def main(carpeta):
    P = json.load(open(f"{carpeta}/paginas.json"))
    malos, sin_temp, ld = [], collections.defaultdict(list), []
    for p in P:
        ajena = p["path"].startswith(AJENAS)
        for x in p["precios"]:
            n = int(RE_N.sub("", x["precio"]) or 0)
            ctx = x["ctx"]
            antes = ctx[: ctx.find(x["precio"])][-120:]
            t = temporada(antes)
            if t and n in set().union(*OFICIAL.values()) | set(VIEJOS) and n not in OFICIAL[t]:
                malos.append((ajena, p["path"], t, x["precio"], ctx))
            despues = ctx[ctx.find(x["precio"]) + len(x["precio"]):]
            if n in (38000, 58000) and t is None and not re.search(PAL["resto"] + r"|temporada|season|موسم|сезон|sezon|saison|stagion", despues, re.I):
                sin_temp[p["path"]].append(ctx)
        # JSON-LD frente al texto visible
        vis = {int(RE_N.sub("", x["precio"]) or 0) for x in p["precios"]}
        for pr in p["jsonld_precios"]:
            nums = [int(v) for v in re.findall(r"\d{4,}", pr.replace(",", "").replace(".", ""))]
            raros = [v for v in nums if v not in vis]
            if raros:
                ld.append((p["path"], pr, raros))
    with open(f"{carpeta}/precios-contradicciones.md", "w") as f:
        f.write("# Contradicciones de precio (web publicada, rastreo sin JavaScript, 21-12-2026)\n\n")
        f.write("Tabla de referencia: la del prompt (invierno 39.999/59.999 · sakura 43.000/65.000/82.000 · "
                "otoño 42.000/62.000/78.000 · resto 38.000/58.000/70.000).\n"
                "Método ⚠: la temporada se deduce de la palabra de temporada más cercana antes del precio; "
                "revisar el contexto de cada fila.\n\n")
        propios = [m for m in malos if not m[0]]
        ajenos = [m for m in malos if m[0]]
        f.write(f"## 1. Precio que no corresponde a su temporada, páginas de Tony ({len(propios)})\n\n")
        for _, path, t, pr, ctx in propios:
            f.write(f"- `{path}` · dice **{pr}** junto a «{t}» · …{ctx}…\n")
        f.write(f"\n## 2. 38.000 / 58.000 ¥ sin temporada al lado ({len(sin_temp)} páginas)\n\n")
        for path, cs in sorted(sin_temp.items()):
            f.write(f"- `{path}` ({len(cs)}×) · …{cs[0]}…\n")
        f.write(f"\n## 3. JSON-LD con importes que no se ven en el texto ({len(ld)})\n\n")
        for path, pr, raros in ld[:200]:
            f.write(f"- `{path}` · `{pr}` · no visible: {raros}\n")
        f.write(f"\n## 4. Secciones de otros guías (tarifas propias; solo informativo) ({len(ajenos)})\n\n")
        for _, path, t, pr, ctx in ajenos[:60]:
            f.write(f"- `{path}` · {pr} junto a «{t}»\n")
    print("propios:", len(propios), "sin temporada:", len(sin_temp), "ld:", len(ld), "ajenos:", len(ajenos))


if __name__ == "__main__":
    main(sys.argv[1])
