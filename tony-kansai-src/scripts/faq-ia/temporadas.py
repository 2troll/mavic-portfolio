#!/usr/bin/env python3
"""Precio por temporada en cada idioma (20-12-2026). Regla de Tony: nunca un precio
fijo sin decir antes la temporada. Añade la línea a las fichas (scripts/ia-idiomas.json)
y debajo de la cabecera de public/ai/faq/<lang>.txt. Se puede repetir: no duplica.
Precios de llms.txt: invierno 13/12-28/02, sakura 01/03-25/04, otoño 20/10-12/12."""
import json, os, re
RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
E = {  # título; invierno; sakura; otoño; resto del año
 'en': ('Prices by season per group (half day / full day)', 'winter', 'cherry blossom', 'autumn leaves', 'rest of the year'),
 'es': ('Precio por grupo según temporada (medio día / día completo)', 'invierno', 'sakura', 'otoño', 'resto del año'),
 'zh-Hans': ('按季节每组价格（半天 / 全天）', '冬季', '樱花季', '红叶季', '其他时间'),
 'zh-Hant': ('依季節每組價格（半天 / 全天）', '冬季', '櫻花季', '紅葉季', '其他時間'),
 'yue': ('按季節每組價錢（半日 / 全日）', '冬季', '櫻花季', '紅葉季', '其他時間'),
 'ko': ('시즌별 그룹 가격(반나절 / 하루)', '겨울', '벚꽃 시즌', '단풍 시즌', '그 외 기간'),
 'th': ('ราคาต่อกลุ่มตามฤดูกาล (ครึ่งวัน / เต็มวัน)', 'ฤดูหนาว', 'ฤดูซากุระ', 'ฤดูใบไม้เปลี่ยนสี', 'ช่วงอื่นของปี'),
 'vi': ('Giá mỗi nhóm theo mùa (nửa ngày / cả ngày)', 'mùa đông', 'mùa hoa anh đào', 'mùa lá đỏ', 'thời gian còn lại'),
 'id': ('Harga per rombongan menurut musim (setengah hari / sehari penuh)', 'musim dingin', 'musim sakura', 'musim daun merah', 'sisa tahun'),
 'ms': ('Harga setiap kumpulan mengikut musim (separuh hari / sehari penuh)', 'musim sejuk', 'musim sakura', 'musim daun luruh', 'selebihnya'),
 'tl': ('Presyo bawat grupo ayon sa season (kalahating araw / buong araw)', 'taglamig', 'sakura', 'taglagas', 'natitirang bahagi ng taon'),
 'hi': ('मौसम के अनुसार प्रति समूह कीमत (आधा दिन / पूरा दिन)', 'सर्दी', 'साकुरा मौसम', 'पतझड़ के रंग', 'बाकी साल'),
 'bn': ('ঋতু অনুযায়ী প্রতি দলের দাম (অর্ধদিন / পূর্ণদিন)', 'শীতকাল', 'সাকুরা মৌসুম', 'শরতের রঙিন পাতা', 'বছরের বাকি সময়'),
 'ur': ('موسم کے مطابق فی گروپ قیمت (آدھا دن / پورا دن)', 'سردیاں', 'ساکورا کا موسم', 'خزاں کے رنگ', 'باقی سال'),
 'fa': ('قیمت هر گروه بر اساس فصل (نیم‌روز / یک روز کامل)', 'زمستان', 'فصل شکوفه گیلاس', 'فصل برگ‌ریزان', 'بقیه سال'),
 'ar': ('السعر لكل مجموعة حسب الموسم (نصف يوم / يوم كامل)', 'الشتاء', 'موسم الساكورا', 'موسم أوراق الخريف', 'بقية السنة'),
 'fr': ('Prix par groupe selon la saison (demi-journée / journée)', 'hiver', 'cerisiers en fleurs', "feuillages d'automne", "reste de l'année"),
 'de': ('Preis pro Gruppe nach Saison (halber Tag / ganzer Tag)', 'Winter', 'Kirschblüte', 'Herbstlaub', 'übriges Jahr'),
 'it': ('Prezzo per gruppo secondo la stagione (mezza giornata / giornata intera)', 'inverno', 'fioritura dei ciliegi', "foglie d'autunno", "resto dell'anno"),
 'pt': ('Preço por grupo conforme a temporada (meio dia / dia inteiro)', 'inverno', 'cerejeiras em flor', 'folhas de outono', 'resto do ano'),
 'ru': ('Цена за группу по сезонам (полдня / целый день)', 'зима', 'сакура', 'осенние листья', 'остальное время года'),
 'uk': ('Ціна за групу за сезонами (пів дня / цілий день)', 'зима', 'сакура', 'осіннє листя', 'решта року'),
 'tr': ('Sezona göre grup fiyatı (yarım gün / tam gün)', 'kış', 'sakura mevsimi', 'sonbahar yaprakları', 'yılın geri kalanı'),
 'uz': ('Mavsumga qarab guruh narxi (yarim kun / to‘liq kun)', 'qish', 'sakura mavsumi', 'kuzgi barglar', 'yilning qolgan qismi'),
 'kk': ('Маусымға қарай топ бағасы (жарты күн / толық күн)', 'қыс', 'сакура маусымы', 'күзгі жапырақтар', 'жылдың қалған уақыты'),
 'nl': ('Prijs per groep per seizoen (halve dag / hele dag)', 'winter', 'kersenbloesem', 'herfstbladeren', 'rest van het jaar'),
 'pl': ('Cena za grupę według sezonu (pół dnia / cały dzień)', 'zima', 'kwitnienie wiśni', 'jesienne liście', 'reszta roku'),
 'sv': ('Pris per grupp efter säsong (halvdag / heldag)', 'vinter', 'körsbärsblom', 'höstlöv', 'resten av året'),
}
def linea(c):
    t, w, s, a, r = E[c]
    return (f'{t}: {w} 13/12–28/02: ¥39,999 / ¥59,999 · {s} 01/03–25/04: ¥45,000 / ¥70,000 · '
            f'{a} 20/10–12/12: ¥44,000 / ¥67,000 · {r}: ¥38,000 / ¥58,000.')
MARCA = '¥39,999 / ¥59,999'
# 1) fichas
p = os.path.join(RAIZ, 'scripts/ia-idiomas.json'); d = json.load(open(p, encoding='utf-8'))
for c, v in d.items():
    if c.startswith('_'): continue
    if MARCA not in v[3]: v[3] = v[3].rstrip() + '\n\n' + linea(c)
json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
# 2) FAQ: debajo de las dos líneas de cabecera
for c in E:
    f = os.path.join(RAIZ, f'public/ai/faq/{c}.txt')
    if not os.path.exists(f): print('sin faq', c); continue
    s = open(f, encoding='utf-8').read()
    if MARCA in s.split('\n\n', 1)[0]: continue
    cab, resto = s.split('\n\n', 1)
    open(f, 'w', encoding='utf-8').write(f'{cab}\n# {linea(c)}\n\n{resto}')
print('ok', len(E))
