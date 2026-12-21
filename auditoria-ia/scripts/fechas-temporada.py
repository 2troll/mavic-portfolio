#!/usr/bin/env python3
"""Fase 2 · cierra los huecos de temporada (decisión de Tony, 21-12-2026):
   sakura 1 mar – 30 abr · otoño 15 oct – 12 dic · resto del año 1 may – 14 oct.
Solo toca RANGOS de temporada (el mes de inicio y el de fin juntos), nunca fechas sueltas
como «octubre de 2026». También pasa la cancelación de sakura de 7 días a la norma única de 72 h.
Uso: python3 fechas-temporada.py <raíz tony-kansai-src> [--aplicar]
"""
import re, sys, pathlib

RAIZ = pathlib.Path(sys.argv[1])
APLICAR = "--aplicar" in sys.argv
EXT = {".ts", ".tsx", ".mjs", ".js", ".json", ".html", ".txt", ".md"}
SALTA = {"node_modules", "dist", ".ssr", "reviews-img"}

MAR = r"(?:marzo|March|Mar|مارس|марта|Mart|mars)"
ABR = r"(?:abril|April|Apr|أبريل|апреля|Nisan|avril|aprile)"
OCT = r"(?:octubre|October|Oct|أكتوبر|октября|Ekim|octobre|ottobre)"
DIC = r"(?:diciembre|December|Dec|ديسمبر|декабря|Aralık|décembre|dicembre)"
NO_NUM = r"[^0-9٠-٩\n<]{1,18}"

REGLAS = [
    # sakura: «1 de marzo – 25 de abril», «from 1 March to 25 April», «١ مارس – ٢٥ أبريل»
    (re.compile(rf"({MAR}{NO_NUM})25(\s*(?:de\s+)?{ABR})"), r"\g<1>30\2"),
    (re.compile(rf"({MAR}{NO_NUM})٢٥(\s*{ABR})"), r"\g<1>٣٠\2"),
    # otoño: «20 de octubre – 12 de diciembre», «From 20 October to 12 December»
    (re.compile(rf"(?<![0-9])20(\s*(?:de\s+)?{OCT}{NO_NUM}12\s*(?:de\s+)?{DIC})"), r"15\1"),
    (re.compile(rf"(?<![٠-٩])٢٠(\s*{OCT}{NO_NUM}١٢\s*{DIC})"), r"١٥\1"),
    # resto del año
    (re.compile(r"finales de abril\s*[–-]\s*mediados de octubre"), "1 de mayo – 14 de octubre"),
    (re.compile(r"late April\s*[–-]\s*mid[- ]October"), "1 May – 14 October"),
    (re.compile(r"من أواخر أبريل إلى منتصف أكتوبر"), "من 1 مايو إلى 14 أكتوبر"),
    (re.compile(r"أواخر أبريل\s*[–-]\s*منتصف أكتوبر"), "1 مايو – 14 أكتوبر"),
    # cancelación de sakura: norma única de 72 h (los 7 días de Civitatis en las comparativas no se tocan)
    (re.compile(r"cancelación gratuita hasta 7 días antes del tour"), "cancelación gratuita hasta 72 horas antes del tour (con menos de 72 horas, el 50 %)"),
    (re.compile(r"free cancellation up to 7 days before the tour"), "free cancellation up to 72 hours before the tour (under 72 hours, 50 %)"),
    (re.compile(r"والإلغاء مجاني حتى 7 أيام قبل الجولة"), "والإلغاء مجاني حتى 72 ساعة قبل الجولة (وأقل من 72 ساعة: 50 %)"),
    (re.compile(r"бесплатная отмена не позднее чем за 7 дней до экскурсии"), "бесплатная отмена не позднее чем за 72 часа до экскурсии (позже — 50 %)"),
]

total = 0
for f in RAIZ.rglob("*"):
    if f.suffix not in EXT or not f.is_file() or SALTA & set(f.parts):
        continue
    t = f.read_text(errors="ignore")
    n = t
    cambios = 0
    for rx, rep in REGLAS:
        n, k = rx.subn(rep, n)
        cambios += k
    if cambios:
        total += cambios
        print(f"{cambios:4} {f.relative_to(RAIZ)}")
        if APLICAR:
            f.write_text(n)
print("TOTAL", total, "(aplicado)" if APLICAR else "(simulación)")
