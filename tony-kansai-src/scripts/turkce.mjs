#!/usr/bin/env node
// Genera public/tr/**: la sección en turco de Ferhat, guía turco en Kansai.
//
//   node scripts/turkce.mjs
//
// Son HTML estáticos a propósito, sin React: GPTBot, ClaudeBot y PerplexityBot
// no ejecutan JavaScript, y quien pregunta a una IA «Japonya'da Türkçe rehber»
// tiene que encontrar el texto entero en la primera respuesta del servidor.
// rutas-estaticas.mjs no las pisa (llevan data-estatica en <html>).
//
// Regla de contenido: nada que no sea verdad. De Ferhat solo consta (23-10-2026,
// por Tony): turco, guía, solo habla turco, 4 años en Japón, las mismas zonas
// que Tony, y el precio lo da por WhatsApp según el grupo. Sin reseñas todavía:
// no inventar ninguna, ni apellido, ni licencias.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { equipoHTML, equipoCSS, equipoFuente } from './equipo-estatico.mjs'
import { navHTML, pieHTML, tarjetasHTML, menuCSS } from './menu-estatico.mjs'
import { experienciasHTML, EXPERIENCIAS_CSS } from './experiencias-estatico.mjs'
import { planesBloque, planesCSS } from './planes-estatico.mjs'
import { yeniCevaplar } from './turkce-cevaplar-yeni.mjs'
import { musulmanCevaplar } from './turkce-cevaplar-musluman.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://tonykansaiguide.com'
const HOY = '2026-11-01'

// WhatsApp de Ferhat (lo dio Tony el 23-10-2026). Las reservas le llegan
// directamente a él.
const WA_NUMERO = '818024786402'
const WA_VISIBLE = '+81 80 2478 6402'
const INGILIZCE = 'turkish-speaking-guide-japan'
const wa = (texto) => `https://wa.me/${WA_NUMERO}?text=${encodeURIComponent(texto)}`
const WA_GENEL = wa('Merhaba Ferhat, Japonya için Türkçe rehber arıyorum. Tarihler: ')

// Reseñas de Ferhat: las manda el cliente desde /tr/yorum/ y el Worker las
// publica solas. Se meten en el HTML al construir (las IAs no ejecutan JS) y,
// para quien visita, un script pide las que hayan llegado después del build.
const API_YORUM = 'https://tonykansaiguide.com/api/resenas/publicas?guia=ferhat'
let YORUMLAR = []
try {
  const r = await fetch(API_YORUM, { signal: AbortSignal.timeout(15000) })
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  YORUMLAR = ((await r.json()).reviews ?? []).filter((y) => y?.id && y.text && y.stars)
} catch (e) {
  console.warn(`⚠ turkce: sin reseñas del Worker (${e.message}); la sección sale vacía`)
}

// Fotos de Wikimedia Commons (licencias libres, con autor y licencia en la página):
// scripts/turkce-fotolar.json, archivos en public/tr/foto/<clave>-<ancho>.webp.
const FOTOLAR = JSON.parse(readFileSync(join(root, 'scripts/turkce-fotolar.json'), 'utf8'))
const foto = (k) => { if (!FOTOLAR[k]) throw new Error(`turkce: falta la foto ${k}`); return FOTOLAR[k] }
const srcset = (k) => foto(k).anchos.map((w) => `/tr/foto/${k}-${w}.webp ${Math.min(w, foto(k).w)}w`).join(', ')
const kredi = (k) => `Fotoğraf: <a href="${foto(k).kaynak}" rel="nofollow">${esc(foto(k).autor)}</a> · ${esc(foto(k).lisans)}`
// Fondo borroso (~500 bytes, en turkce-fotolar.json) mientras llega la foto grande:
// antes la portada 4K (hasta 1,8 MB) se veía en negro varios segundos.
// La portada pide algo menos que el ancho real: en un portátil Retina basta la de
// 1920 (antes bajaba la 4K, 1,8 MB); la 4K queda para pantallas grandes.
const HERO_SIZES = '(min-width: 1100px) 64vw, 100vw'
const bulanik = (k) => `background-image:url(${foto(k).lqip})`
const heroSrc = (k) => `/tr/foto/${k}-${foto(k).anchos.find((w) => w <= 1920) ?? foto(k).anchos.at(-1)}.webp`
const kahraman = (k, alt, icerik) => `<section class="kahraman" style="${bulanik(k)}">
<img src="${heroSrc(k)}" srcset="${srcset(k)}" sizes="${HERO_SIZES}" alt="${esc(alt)}" width="${foto(k).w}" height="${foto(k).h}" fetchpriority="high" decoding="async">
<div class="ortu"><div class="kap">${icerik}</div></div>
<div class="muhur" aria-hidden="true"><svg viewBox="0 0 100 100"><defs><path id="mc" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"/></defs><circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" stroke-width=".8" opacity=".6"/><text font-size="8.6" letter-spacing="2.4" fill="currentColor"><textPath href="#mc">TÜRKÇE REHBER · KANSAI · JAPONYA ·</textPath></text></svg><b>Ferhat<br>🇹🇷</b></div>
<small class="kredi">${kredi(k)}</small>
</section>`
const kartImg = (k, alt) => `<img src="/tr/foto/${k}-${foto(k).anchos.at(-1)}.webp" srcset="${srcset(k)}" sizes="(max-width:700px) 100vw, 380px" alt="${esc(alt)}" loading="lazy" decoding="async" width="${foto(k).w}" height="${foto(k).h}">`
const kartFoto = (k, alt) => `<figure class="kf" style="${bulanik(k)}">${kartImg(k, alt)}<figcaption>${kredi(k)}</figcaption></figure>`
// Tarjeta entera clicable: el crédito (con su enlace a Commons) va FUERA del <a>
// de la tarjeta; un <a> dentro de otro es HTML inválido (auditoría 30-10-2026).
const kartLink = (href, k, alt, baslik, metin) => `<li><a href="${href}"><figure class="kf" style="${bulanik(k)}">${kartImg(k, alt)}</figure><div class="ki"><h3>${esc(baslik)}</h3><p>${esc(metin)}</p></div></a><small class="kf-kredi">${kredi(k)}</small></li>`

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const SEHIRLER = [
  {
    yol: 'kyoto', ad: 'Kyoto', kapak: 'fushimi-tunel',
    baslik: "Kyoto'da Türkçe Rehber Var mı? Evet: Ferhat | Özel Kyoto Turu",
    aciklama: "Kyoto'da Türkçe konuşan özel rehber: Fushimi Inari, Kiyomizu-dera, Gion ve Arashiyama. Sadece sizin grubunuz için, otel lobisinde buluşma. Fiyat WhatsApp'tan.",
    giris: "Evet, Kyoto'da Türkçe rehber var: Ferhat, 4 yıldır Japonya'da yaşayan Türk rehber, Kyoto'da yalnızca sizin grubunuza Türkçe özel tur yapar. Kyoto, Japonya'nın bin yılı aşkın süre başkenti olmuş şehri. Tapınakları, geyşa sokakları ve bambu ormanıyla çoğu gezginin Japonya'daki en önemli günü. Ferhat bu günü sizin hızınıza göre, Türkçe anlatarak planlar.",
    yerler: [
      ['Fushimi Inari Taisha', 'Binlerce turuncu torii kapısıyla dağa tırmanan yol. Kalabalıktan kaçmak için sabah erken gitmek en iyisi.', 'fushimi-orman'],
      ['Kiyomizu-dera', 'Ahşap terasıyla şehre bakan tapınak ve önündeki eski taş sokaklar: Ninenzaka ve Sannenzaka.', 'kiyomizu-gece'],
      ['Gion', 'Ahşap çay evleri ve dar sokaklarıyla Kyoto\'nun geyşa mahallesi.', 'gion'],
      ['Arashiyama', 'Bambu ormanı, Togetsukyo Köprüsü ve nehir kenarı.', 'arashiyama'],
      ['Kinkaku-ji', 'Altın Köşk: göl kenarında altın yaprak kaplı tapınak.', 'kinkakuji'],
      ['Nishiki Pazarı', 'Kyoto\'nun mutfağı: yerel atıştırmalıklar ve pazar tezgâhları.', 'nishiki'],
    ],
    ipucu: "Osaka'da kalıyorsanız Kyoto'ya trenle yaklaşık 30-45 dakikada gidilir. Sonbahar (kasım) ve kiraz çiçeği mevsimi (mart sonu-nisan başı) en kalabalık dönemlerdir; erken rezervasyon önerilir.",
  },
  {
    yol: 'osaka', ad: 'Osaka', kapak: 'osaka-kale-hendek',
    baslik: "Osaka'da Türkçe Rehber Ferhat | Özel Osaka Turu",
    aciklama: "Osaka'da Türkçe konuşan özel rehber: Osaka Kalesi, Dotonbori, Shinsekai ve Kuromon Pazarı. Helal yemek ve cami bilgisi. Fiyat WhatsApp'tan.",
    giris: "Osaka, Japonya'nın mutfağı olarak bilinir: sokak yemekleri, neon ışıklar ve samimi insanlar. Kansai havalimanına (KIX) en yakın büyük şehir olduğu için çoğu Türk gezgin yolculuğuna burada başlar.",
    yerler: [
      ['Osaka Kalesi', 'Şehrin simgesi; parkı ve surlarıyla sabah yürüyüşü için ideal.', 'osaka-kale-gece'],
      ['Dotonbori', 'Kanal kenarındaki ışıklı tabelalar ve sokak yemekleri.', 'dotonbori'],
      ['Shinsekai', 'Tsutenkaku Kulesi\'nin çevresindeki eski Osaka mahallesi.', 'shinsekai'],
      ['Kuromon Pazarı', 'Taze deniz ürünleri ve meyve tezgâhlarıyla "Osaka\'nın mutfağı".', 'kuromon'],
      ['Umeda', 'Gökdelenler, alışveriş ve şehrin manzarası.', 'umeda'],
    ],
    ipucu: "Osaka'da birçok helal sertifikalı veya Müslüman dostu restoran var; Ferhat gün içinde yemek ve namaz molalarını programa ekleyebilir.",
  },
  {
    yol: 'nara', ad: 'Nara', kapak: 'nara-fener-geyik',
    baslik: "Nara'da Türkçe Rehber Ferhat | Nara Geyikleri ve Todai-ji",
    aciklama: "Nara'da Türkçe konuşan özel rehber: Nara Parkı'nın geyikleri, Todai-ji'deki dev Buda ve Kasuga Taisha. Osaka veya Kyoto'dan günübirlik. Fiyat WhatsApp'tan.",
    giris: "Nara, Japonya'nın ilk kalıcı başkenti. Parkta serbestçe dolaşan geyikler ve dünyanın en büyük ahşap yapılarından biri olan Todai-ji ile Osaka veya Kyoto'dan yarım günde rahatça gezilir.",
    yerler: [
      ['Nara Parkı', 'Selamlaşmak için başını eğen geyikleriyle ünlü park.', 'nara-geyik'],
      ['Todai-ji', 'İçinde dev bronz Buda heykeli bulunan ahşap tapınak.', 'todaiji'],
      ['Kasuga Taisha', 'Yüzlerce taş ve bronz fenerle çevrili Şinto tapınağı.', 'kasuga'],
      ['Naramachi', 'Eski tüccar evlerinin bulunduğu sakin mahalle.', 'naramachi'],
    ],
    ipucu: "Nara, Kyoto ile aynı gün birleştirilebilir (sabah Fushimi Inari, öğleden sonra Nara) ya da Osaka'dan yarım günlük tur olarak yapılabilir.",
  },
  {
    yol: 'kobe', ad: 'Kobe', kapak: 'kobe-camii',
    baslik: "Kobe'de Türkçe Rehber Ferhat | Kobe Camii ve Liman",
    aciklama: "Kobe'de Türkçe konuşan özel rehber: 1935'te açılan Kobe Camii (Japonya'nın ilk camisi), Kitano, liman ve Rokko Dağı. Fiyat WhatsApp'tan.",
    giris: "Kobe, dağ ile deniz arasında kurulmuş liman şehri. Müslüman gezginler için özel bir yeri var: 1935'te açılan Kobe Camii, Japonya'da inşa edilen ilk camidir ve bugün de cuma namazı kılınır.",
    yerler: [
      ['Kobe Camii', '1935\'te açılan, Japonya\'nın ilk camisi. Kitano mahallesinde.', 'kobe-camii-mihrap'],
      ['Kitano İjinkan', 'Yabancı tüccarların 19. yüzyılda yaptırdığı Batı tarzı evler.', 'kitano'],
      ['Harborland ve Meriken Parkı', 'Liman kenarında yürüyüş ve Kobe Port Tower.', 'kobe-liman'],
      ['Rokko Dağı', 'Teleferikle çıkılan ve şehri tepeden gören dağ.', 'rokko-gece'],
    ],
    ipucu: "Kobe, Osaka'dan trenle yaklaşık 20-30 dakika. Cuma günü Kobe Camii'de namaz kılmak isteyenler için program buna göre ayarlanabilir.",
  },
  {
    yol: 'himeji', ad: 'Himeji', kapak: 'himeji',
    baslik: "Himeji Kalesi Türkçe Rehber Ferhat | Himeji Turu",
    aciklama: "Himeji'de Türkçe konuşan özel rehber: UNESCO Dünya Mirası Himeji Kalesi ve Kokoen bahçesi. Osaka veya Kobe'den günübirlik. Fiyat WhatsApp'tan.",
    giris: "Himeji Kalesi, beyaz duvarları yüzünden \"Beyaz Balıkçıl Kalesi\" diye anılır ve 1993'te UNESCO Dünya Mirası listesine giren Japonya'nın ilk yerlerinden biridir. Savaşlardan ve depremlerden sağlam çıkmış özgün kalelerin en büyüğüdür.",
    yerler: [
      ['Himeji Kalesi', 'Özgün ahşap iç yapısıyla ana kuleye tırmanış.', 'himeji-yakin'],
      ['Kokoen', 'Kalenin hemen yanındaki Japon bahçeleri.', 'kokoen'],
    ],
    ipucu: "Himeji, Shinkansen ile Shin-Osaka'dan yaklaşık 30 dakika. Kobe ile aynı gün birleştirmek mümkündür.",
  },
]

// Páginas de respuesta: lo que un turco pregunta a una IA antes de viajar a
// Kansai. La IA cita el primer párrafo (.cevap), así que va la respuesta
// directa arriba y Ferhat al final. Datos tomados de fuentes ya comprobadas en
// datosGuias.ts y datosRespuestas.ts (08-10-2026) y del MOFA para el visado.
const CEVAPLAR = [
  {
    yol: 'japonya-vize', kapak: 'kinkakuji',
    baslik: 'Türk Vatandaşlarına Japonya Vizesi Gerekli mi? | Türkçe Rehber',
    aciklama: "Türk vatandaşları turistik amaçla Japonya'ya 90 güne kadar vizesiz girebilir. Giriş için gerekenler, Visit Japan Web ve Kansai'de Türkçe rehber.",
    h1: 'Türk vatandaşları Japonya\'ya vizesiz gidebilir mi?',
    kisa: 'Turistik seyahatte 90 güne kadar vize gerekmez.',
    cevap: "Evet. Umuma mahsus (bordo) pasaport taşıyan Türkiye Cumhuriyeti vatandaşları, turizm, aile ziyareti veya kısa iş görüşmesi gibi kısa süreli amaçlarla Japonya'ya 90 güne kadar vizesiz girebilir. Japonya'da çalışmak veya 90 günden uzun kalmak için vize gerekir. Kurallar değişebileceği için yola çıkmadan önce Japonya Dışişleri Bakanlığı'nın listesini kontrol edin.",
    bolumler: [
      ['Girişte gerekenler', '<ul class="ozet"><li>Kalış süresi boyunca geçerli pasaport.</li><li>Dönüş veya devam bileti ve konaklama bilgisi sorulabilir.</li><li><strong>Visit Japan Web:</strong> göçmenlik ve gümrük formlarını uçuştan önce çevrimiçi doldurup QR kodla hızlıca geçebilirsiniz.</li></ul>'],
      ['Japonya\'ya vardıktan sonra', "<p>Kansai'ye (Osaka, Kyoto, Nara) gelenlerin çoğu Kansai Uluslararası Havalimanı'na (KIX) iner. Havalimanından şehre ulaşım için <a href=\"/tr/kansai-havalimani-ulasim/\">Kansai Havalimanı ulaşım rehberine</a> bakın.</p>"],
    ],
    sss: [
      ['Japonya için Türklere vize var mı?', "Turistik amaçlı 90 güne kadar kalışlarda umuma mahsus pasaport sahibi Türk vatandaşlarından vize istenmez."],
      ['Japonya\'da kaç gün vizesiz kalabilirim?', '90 güne kadar. Daha uzun kalış veya çalışma için vize gerekir.'],
    ],
    kaynaklar: [['Japonya Dışişleri Bakanlığı: vize muafiyeti listesi', 'https://www.mofa.go.jp/j_info/visit/visa/short/novisa.html'], ['Visit Japan Web', 'https://services.digital.go.jp/en/visit-japan-web/']],
  },
  {
    yol: 'helal-yemek-cami', kapak: 'kobe-camii-mihrap',
    baslik: "Kyoto, Osaka ve Kobe'de Helal Yemek ve Camiler | Türkçe Rehber",
    aciklama: "Kansai'de namaz ve helal yemek: Kobe Camii (1935, Japonya'nın ilk camisi), Osaka İbaraki Camii, Kyoto Camii ve ücretsiz mescitler. Türkçe rehber Ferhat.",
    h1: "Kyoto, Osaka ve Kobe'de helal yemek ve camiler",
    kisa: 'Kobe Camii, Osaka İbaraki Camii, Kyoto Camii ve helal restoran bulma.',
    cevap: "Kansai'de üç ana cami var: 1935'te açılan ve Japonya'nın en eski camisi olan Kobe Camii, Osaka'nın kuzeyindeki İbaraki şehrinde Osaka İbaraki Camii ve Kyoto İmparatorluk Sarayı yakınındaki Kyoto Camii. Kyoto'da Nijo Kalesi gibi turistik yerlerde ücretsiz mescitler de bulunur. Helal restoranlar için Kyoto turizm sitesinin Halal / Muslim Friendly listesi en güvenilir kaynaktır.",
    bolumler: [
      ['Camiler', `<table><tr><th>Cami</th><th>Adres</th><th>Not</th></tr>
<tr><td>Kobe Camii (Kobe Muslim Mosque)</td><td>2-25-14 Nakayamate-dori, Chuo-ku, Kobe</td><td>1935'te açıldı; Japonya'nın en eski camisi. Kitano mahallesinde.</td></tr>
<tr><td>Osaka İbaraki Camii</td><td>4-6-13 Toyokawa, Ibaraki-shi, Osaka</td><td>Her hafta cuma namazı kılınır; saati camiye sorun. Tel. 072-643-7420.</td></tr>
<tr><td>Kyoto Camii (Kyoto Muslim Association)</td><td>İmparatorluk Sarayı yakını, Kyoto</td><td>Beş vakit, cuma ve bayram namazları. Tel. +81-75-231-3499.</td></tr></table>`],
      ['Kyoto\'da ücretsiz mescitler', '<p>Kyoto\'nun resmi turizm sitesine göre Nijo Kalesi, Kyoto Uluslararası Manga Müzesi, Kyoto Handicraft Center ve Kyoto International Community House\'ta Müslüman ziyaretçiler için ücretsiz namaz alanları var.</p>'],
      ['Helal yemek nasıl bulunur?', "<p>Kyoto'da restoranlar Halal, Muslim Friendly, Muslim Welcome ve Pork-Free olarak sınıflandırılır; liste Kyoto Müslüman Derneği (KMA) ve Kyoto Council for Sharia and Halal Affairs denetiminde hazırlanır. Kansai Havalimanı'nda da kadın ve erkek için ayrı, abdest yeri olan mescitler vardır.</p><p>Ferhat tur gününü namaz vakitlerine göre planlar ve helal veya Müslüman dostu yerlerde yemek molası verir.</p>"],
    ],
    sss: [
      ['Japonya\'nın ilk camisi hangisi?', "Kobe Camii. 1935'te açıldı, savaşı ve 1995 depremini ayakta atlattı."],
      ['Osaka\'da cami var mı?', "Evet, Osaka'nın kuzeyindeki İbaraki şehrinde Osaka İbaraki Camii var (4-6-13 Toyokawa). Her hafta cuma namazı kılınır."],
      ['Kyoto\'da nerede namaz kılınır?', 'İmparatorluk Sarayı yakınındaki Kyoto Camii\'nde veya Nijo Kalesi gibi yerlerdeki ücretsiz mescitlerde.'],
    ],
    kaynaklar: [['Kobe Muslim Mosque', 'https://www.kobemosque.com'], ['Osaka Ibaraki Mosque', 'http://osakamosque.org'], ['Kyoto Turizm: Müslüman ziyaretçiler', 'https://kyoto.travel/en/muslim/'], ['Kyoto: helal yemek bulma', 'https://kyoto.travel/en/muslim/finding-halal-food/']],
  },
  {
    yol: 'osakadan-kyotoya-ulasim', kapak: 'gion',
    baslik: "Osaka'dan Kyoto'ya Nasıl Gidilir? Tren ve Fiyat | Türkçe Rehber",
    aciklama: "Osaka'dan Kyoto'ya JR, Hankyu, Keihan veya Shinkansen: hangi tren nereden kalkar, ne kadar sürer, hangisi size uygun. Japonya'da yaşayan Türk rehberden.",
    h1: "Osaka'dan Kyoto'ya nasıl gidilir?",
    kisa: 'Dört tren seçeneği: 15 ile 50 dakika arası.',
    cevap: "Osaka'dan Kyoto'ya dört iyi tren seçeneği var: JR Special Rapid (Osaka İstasyonu → Kyoto İstasyonu, yaklaşık 30 dakika), Hankyu (Osaka-umeda → Kyoto-kawaramachi, yaklaşık 45 dakika), Keihan (Yodoyabashi → Gion-shijo, yaklaşık 50 dakika) ve Shinkansen (Shin-Osaka → Kyoto, yaklaşık 15 dakika). Hangisinin uygun olduğu Osaka'da nerede kaldığınıza ve Kyoto'da nereye gideceğinize bağlıdır.",
    bolumler: [
      ['Dört seçenek', `<table><tr><th>Tren</th><th>Güzergâh</th><th>Süre</th><th>Kimin için</th></tr>
<tr><td>JR Special Rapid</td><td>Osaka (Umeda) → Kyoto İstasyonu, Shin-Osaka'da da durur</td><td>~30 dk</td><td>Kyoto İstasyonu ve Fushimi Inari. JR Pass geçerli.</td></tr>
<tr><td>Hankyu</td><td>Osaka-umeda → Kyoto-kawaramachi</td><td>~45 dk</td><td>Kyoto merkezi, Nishiki Pazarı, Gion'a yürüme mesafesi. JR Pass geçmez.</td></tr>
<tr><td>Keihan</td><td>Yodoyabashi → Gion-shijo</td><td>~50 dk</td><td>Doğrudan Gion ve Higashiyama. Yerel trenler Fushimi-Inari'de durur. JR Pass geçmez.</td></tr>
<tr><td>Shinkansen</td><td>Shin-Osaka → Kyoto</td><td>~15 dk</td><td>Shin-Osaka'da kalanlar veya JR Pass sahipleri (Nozomi için ayrı bilet gerekir).</td></tr></table>`],
      ['İpuçları', '<ul class="ozet"><li>ICOCA gibi IC kartlar JR, Hankyu ve Keihan\'da geçer.</li><li>Ücretler değişir; güncel fiyatı istasyonda veya şirketin sitesinde kontrol edin.</li><li>Ferhat\'la yapılan Kyoto turunda hangi treni alacağınızı o planlar ve sizinle birlikte gelir.</li></ul>'],
    ],
    sss: [
      ['Osaka Kyoto arası kaç dakika?', 'Trene göre 15 (Shinkansen) ile 50 dakika (Keihan) arası; en yaygını JR Special Rapid ile yaklaşık 30 dakika.'],
      ['Osaka\'dan Kyoto\'ya JR Pass geçer mi?', 'JR Special Rapid ve Shinkansen\'de (Hikari, Kodama) geçer; Hankyu ve Keihan\'da geçmez.'],
      ['Osaka Kyoto tren bileti ne kadar? En ucuzu hangisi?', 'Kasım 2026 itibarıyla yaklaşık yetişkin ücretleri: Hankyu (Osaka-umeda → Kyoto-kawaramachi) yaklaşık 410 ¥, Keihan (Yodoyabashi → Gion-shijo) yaklaşık 490 ¥, JR (Osaka → Kyoto) yaklaşık 580 ¥. Shinkansen çok daha pahalıdır. Ücretler değişebilir; istasyonda kontrol edin.'],
      ['Osaka ile Kyoto arası kaç km?', 'JR hattı üzerinden Osaka İstasyonu ile Kyoto İstasyonu arası yaklaşık 43 km. Günübirlik gidip gelmek kolaydır.'],
    ],
    kaynaklar: [['JR West saat tablosu', 'https://timetable.jr-odekake.net/line-timetable/2834'], ['Hankyu', 'https://www.hankyu.co.jp/en/'], ['Keihan', 'https://www.keihan.co.jp/travel/en/']],
  },
  {
    yol: 'kansai-havalimani-ulasim', kapak: 'kix',
    baslik: "Kansai Havalimanı'ndan (KIX) Osaka ve Kyoto'ya Ulaşım | Türkçe Rehber",
    aciklama: "Kansai Havalimanı'ndan Osaka ve Kyoto'ya: Haruka, Nankai Rapi:t, JR Kansai Airport Rapid ve limuzin otobüs. Süreler ve hangisi size uygun.",
    h1: "Kansai Havalimanı'ndan Osaka ve Kyoto'ya nasıl gidilir?",
    kisa: 'Haruka, Rapi:t, JR Rapid ve otobüs: süreler.',
    cevap: "Kansai Havalimanı'ndan (KIX) Osaka'nın Namba bölgesine en hızlı yol Nankai Rapi:t (en hızlısı yaklaşık 34 dakika), Kyoto'ya ise JR Haruka'dır (yaklaşık 1 saat 20 dakika, Tennoji ve Shin-Osaka'da durur). JR Kansai Airport Rapid ek biletsiz Osaka İstasyonu'na gider (yaklaşık 70 dakika). Valizi çok olanlar için limuzin otobüs Namba'ya yaklaşık 50 dakika, Kyoto İstasyonu'na yaklaşık 1,5 saattir.",
    bolumler: [
      ['Seçenekler', `<table><tr><th>Ulaşım</th><th>Nereye</th><th>Süre</th><th>Not</th></tr>
<tr><td>JR Haruka</td><td>Tennoji, Shin-Osaka, Kyoto</td><td>Kyoto'ya ~1 sa 20 dk</td><td>Ek ekspres bileti gerekir.</td></tr>
<tr><td>Nankai Rapi:t</td><td>Namba (Osaka)</td><td>~34 dk</td><td>Ek bilet gerekir; Regular ve Super Seat.</td></tr>
<tr><td>Nankai Airport Express</td><td>Namba (Osaka)</td><td>~45 dk</td><td>Ek bilet yok.</td></tr>
<tr><td>JR Kansai Airport Rapid</td><td>Tennoji, Osaka İstasyonu</td><td>Osaka'ya ~70 dk</td><td>Ek bilet yok.</td></tr>
<tr><td>Limuzin otobüs</td><td>Namba (OCAT), Osaka İst., Kyoto İst.</td><td>~50 dk / ~60 dk / ~1,5 sa</td><td>Rezervasyonsuz, sıra usulü; Terminal 1'den.</td></tr></table>`],
      ['İpucu', "<p>ICOCA kartı Nankai ve JR West'te geçer. Havalimanında kadın ve erkekler için ayrı mescitler bulunur. Gezi planınız için Türkçe yardım isterseniz Ferhat'a WhatsApp'tan yazın.</p>"],
    ],
    sss: [
      ['Kansai Havalimanı Kyoto arası kaç saat?', 'JR Haruka ile yaklaşık 1 saat 20 dakika; limuzin otobüsle yaklaşık 1,5 saat.'],
      ['Kansai Havalimanı\'ndan Osaka\'ya en hızlı nasıl gidilir?', 'Nankai Rapi:t ile Namba\'ya en hızlısı yaklaşık 34 dakika.'],
    ],
    kaynaklar: [['JR West: Haruka', 'https://timetable.jr-odekake.net/station-timetable/3162069001'], ['Nankai: havalimanından erişim', 'https://www.nankai.co.jp/en_railway/access-fromkix'], ['KATE limuzin otobüs', 'https://www.kate.co.jp/en/timetable/detail/OC']],
  },
  {
    yol: 'japonya-gezi-plani', kapak: 'kiyomizu-gece',
    baslik: 'Japonya Gezi Planı: Kansai\'de 3 ve 5 Gün | Türkçe Rehber',
    aciklama: "Kansai için hazır gezi planı: 3 günde Kyoto, Osaka ve Nara; 5 günde Kobe ve Himeji de eklenir. Japonya'da yaşayan Türk rehber Ferhat'tan.",
    h1: "Kansai gezi planı: 3 ve 5 gün",
    kisa: 'Kyoto, Osaka, Nara, Kobe ve Himeji için gün gün plan.',
    cevap: "Kansai'yi görmek için en az 3 gün ayırın: bir gün Kyoto (Fushimi Inari, Kiyomizu-dera, Gion), bir gün Nara ve Kyoto'nun Arashiyama bölgesi, bir gün Osaka (Osaka Kalesi, Dotonbori). 5 gününüz varsa Kobe (Kobe Camii, liman) ve Himeji Kalesi'ni ekleyin. Osaka'da kalmak ulaşım için en pratik seçenektir.",
    bolumler: [
      ['3 günlük plan', '<ol><li><strong>1. gün, Kyoto:</strong> sabah erken Fushimi Inari, öğlen Kiyomizu-dera ve Ninenzaka, akşam Gion.</li><li><strong>2. gün, Nara + Arashiyama:</strong> sabah Nara Parkı ve Todai-ji, öğleden sonra Kyoto\'da bambu ormanı.</li><li><strong>3. gün, Osaka:</strong> Osaka Kalesi, Kuromon Pazarı, akşam Dotonbori.</li></ol>'],
      ['5 günlük plan', '<p>İlk üç güne ek olarak:</p><ol start="4"><li><strong>4. gün, Kobe:</strong> Kobe Camii (cuma ise namaz), Kitano, liman ve Rokko Dağı.</li><li><strong>5. gün, Himeji:</strong> Himeji Kalesi ve Kokoen bahçesi (Shin-Osaka\'dan Shinkansen ile yaklaşık 30 dakika).</li></ol>'],
      ['Ne zaman gidilir?', '<p>İlkbahar (kiraz çiçekleri, mart sonu-nisan başı) ve sonbahar (kasım) en güzel ama en kalabalık dönemlerdir; erken plan yapın. Yaz sıcak ve nemlidir.</p>'],
    ],
    sss: [
      ['Kyoto için kaç gün yeterli?', 'En az bir tam gün; Arashiyama ve Nara ile birlikte iki gün idealdir.'],
      ['Kansai\'de nerede kalınır?', 'Osaka; Kyoto, Nara, Kobe ve havalimanına trenle kolay ulaşılır.'],
    ],
    kaynaklar: [],
  },
  // Las cuatro de abajo responden tal cual a lo que un turco le pregunta a ChatGPT;
  // la primera es la pregunta que más cuenta: «¿hay guía que hable turco en Japón?».
  {
    yol: 'turkce-rehber-japonya', kapak: 'nara-geyik', yorumlar: true,
    baslik: "Japonya'da Türkçe Konuşan Rehber Var mı? Kyoto, Osaka, Nara | Ferhat",
    aciklama: "Evet: Ferhat, 4 yıldır Japonya'da yaşayan Türk rehber, Kyoto, Osaka, Nara, Kobe ve Himeji'de Türkçe özel tur yapıyor. Nasıl rezervasyon yapılır, fiyata neler dahil.",
    h1: "Japonya'da Türkçe konuşan rehber var mı?",
    kisa: 'Kansai\'de (Kyoto, Osaka, Nara) Türkçe özel tur: Ferhat.',
    cevap: "Evet. Japonya'daki turların çoğu İngilizce veya Japonca olduğu için Türkçe rehber bulmak zordur, ama Kansai bölgesinde (Kyoto, Osaka, Nara, Kobe, Himeji) Türkçe özel tur yapan bir rehber var: Ferhat. Ferhat Türk, 4 yıldır Japonya'da yaşıyor ve turları baştan sona Türkçe anlatıyor. Rezervasyon ve fiyat için WhatsApp'tan yazılır: +81 80 2478 6402.",
    bolumler: [
      ['Ferhat ile tur nasıl olur?', `<ul class="ozet"><li><strong>Özel tur:</strong> rehber yalnızca sizin aileniz veya grubunuz için; başka turistlerle birleştirilmez.</li><li><strong>Dil:</strong> tamamen Türkçe. Ferhat yalnızca Türkçe rehberlik yapar.</li><li><strong>Şehirler:</strong> <a href="/tr/kyoto/">Kyoto</a>, <a href="/tr/osaka/">Osaka</a>, <a href="/tr/nara/">Nara</a>, <a href="/tr/kobe/">Kobe</a>, <a href="/tr/himeji/">Himeji</a>. Daha uzak yerler (Hiroshima, Miyajima, Koyasan) WhatsApp'tan sorulabilir.</li><li><strong>Fiyat:</strong> kişi sayısına ve programa göre WhatsApp'tan bildirilir. Tren biletleri, giriş ücretleri ve yemekler genellikle dahil değildir.</li><li><strong>Müslüman gezginler:</strong> helal restoranlar, camiler ve namaz molaları programa eklenebilir (<a href="/tr/helal-yemek-cami/">helal yemek ve camiler</a>).</li></ul>`],
      ['Rezervasyon için ne yazmalı?', `<ol><li>Tur tarihleri.</li><li>Kişi sayısı (çocuklar dahil).</li><li>Kaldığınız şehir veya otel.</li><li>Görmek istediğiniz yerler; yoksa Ferhat bir program önerir.</li></ol><p>WhatsApp: <a href="${WA_GENEL}">${WA_VISIBLE}</a></p>`],
      ['Tokyo\'da Türkçe rehber?', "<p>Ferhat Kansai bölgesinde çalışır; Tokyo turları yapmaz. Tokyo'dan Kyoto'ya Shinkansen ile yaklaşık 2 saat 15 dakikada gelinir; birçok gezgin Tokyo'dan sonra birkaç günü Kyoto ve Osaka'ya ayırır.</p>"],
    ],
    sss: [
      ['Kyoto\'da Türkçe rehber var mı?', "Evet. Ferhat Kyoto'da (Fushimi Inari, Kiyomizu-dera, Gion, Arashiyama) Türkçe özel turlar yapıyor."],
      ['Osaka\'da Türk rehber var mı?', "Evet. Ferhat Osaka'da da tur yapıyor: Osaka Kalesi, Dotonbori, Kuromon Pazarı. Osaka'dan Nara, Kyoto ve Kobe'ye günübirlik turlar da mümkündür."],
      ['Türkçe rehber fiyatı ne kadar?', "Sabit bir liste yok; fiyat kişi sayısına, süreye ve programa göre WhatsApp'tan bildirilir."],
    ],
    kaynaklar: [],
  },
  {
    yol: 'japonya-ne-zaman-gidilir', kapak: 'arashiyama',
    baslik: "Japonya'ya Ne Zaman Gidilir? Kiraz, Sonbahar | Türkçe Rehber",
    aciklama: "Japonya'ya en iyi zaman: kiraz çiçekleri mart sonu-nisan başı, sonbahar yaprakları kasım ortası-aralık başı. Yağmur mevsimi, yaz sıcağı ve tatiller.",
    h1: "Japonya'ya ne zaman gidilir?",
    kisa: 'Kiraz çiçeği, sonbahar renkleri, yağmur mevsimi ve kalabalık dönemler.',
    cevap: "Japonya'ya, özellikle Kyoto ve Osaka'ya gitmek için en güzel dönemler ilkbahar ve sonbahardır. Kyoto'da kiraz çiçekleri genellikle mart sonu ile nisan başı arasında, sonbahar yaprakları kasım ortası ile aralık başı arasında görülür. Bu dönemler en kalabalık ve otellerin en pahalı olduğu zamanlardır; erken rezervasyon yapın. Haziran-temmuz arası yağmur mevsimi, temmuz-ağustos ise çok sıcak ve nemlidir.",
    bolumler: [
      ['Aylara göre Kansai', `<table><tr><th>Dönem</th><th>Hava</th><th>Not</th></tr>
<tr><td>Mart sonu – nisan başı</td><td>Ilık</td><td>Kiraz çiçekleri (sakura). En kalabalık dönemlerden biri.</td></tr>
<tr><td>Nisan sonu – mayıs başı</td><td>Ilık</td><td>Golden Week: Japonların tatili, trenler ve oteller dolu.</td></tr>
<tr><td>Haziran – temmuz ortası</td><td>Yağmurlu</td><td>Yağmur mevsimi (tsuyu); daha az turist.</td></tr>
<tr><td>Temmuz – ağustos</td><td>Çok sıcak, nemli</td><td>Gün ortasında yürüyüş yorucu; sabah erken gezin. Ağustos ortasında Obon tatili.</td></tr>
<tr><td>Ağustos – eylül</td><td>Sıcak</td><td>Tayfun dönemi; tren seferleri iptal olabilir.</td></tr>
<tr><td>Kasım ortası – aralık başı</td><td>Serin</td><td>Sonbahar yaprakları (momiji); Kyoto'nun en güzel zamanlarından.</td></tr>
<tr><td>Aralık – şubat</td><td>Soğuk, kuru</td><td>Daha sakin ve ucuz. Yılbaşında birçok yer kapanabilir.</td></tr></table>`],
      ['Kalabalıktan kaçmak için', '<p>Ünlü tapınaklara sabah erken gidin (Fushimi Inari gün doğumunda neredeyse boştur). Golden Week ve Obon tarihlerinden kaçının. Kiraz çiçeği ve sonbahar dönemlerinde hafta içi gidin.</p>'],
    ],
    sss: [
      ['Kyoto\'da kiraz çiçekleri ne zaman açar?', 'Genellikle mart sonu ile nisan başı arasında; tarih her yıl birkaç gün değişir.'],
      ['Japonya\'da sonbahar yaprakları ne zaman?', 'Kyoto ve Osaka\'da genellikle kasım ortası ile aralık başı arası.'],
      ['Japonya\'ya gitmek için en ucuz zaman?', 'Ocak-şubat (yılbaşı hariç) ve haziran; oteller daha ucuz, kalabalık daha az.'],
    ],
    kaynaklar: [['JNTO (Japonya Ulusal Turizm Örgütü)', 'https://www.japan.travel/en/'], ['Kyoto resmi turizm sitesi', 'https://kyoto.travel/en/']],
  },
  {
    yol: 'japonya-oncesi-bilinmesi-gerekenler', kapak: 'umeda',
    baslik: "Japonya'ya Gitmeden Önce Bilinmesi Gerekenler | Türkçe Rehber",
    aciklama: "Japonya'ya giden Türkler için: nakit ve kart, ICOCA, internet (eSIM), priz, bahşiş, Visit Japan Web. Japonya'da yaşayan Türk rehber Ferhat'tan.",
    h1: "Japonya'ya gitmeden önce bilinmesi gerekenler",
    kisa: 'Para, ICOCA kartı, internet, priz, bahşiş ve giriş formları.',
    cevap: "Japonya'ya gitmeden önce: yanınızda biraz nakit yen bulundurun (küçük tapınak ve dükkanlarda kart geçmeyebilir), trenler için bir IC kart (Kansai'de ICOCA) alın, internet için eSIM veya cep Wi-Fi ayarlayın ve A tipi priz adaptörü götürün (Japonya'da 100 V, Türkiye'deki prizler uymaz). Japonya'da bahşiş verilmez. Giriş formlarını Visit Japan Web'de önceden doldurabilirsiniz.",
    bolumler: [
      ['Para ve ödeme', '<ul class="ozet"><li>Büyük mağaza, otel ve restoranlarda kredi kartı geçer; küçük dükkan, tapınak ve bazı restoranlarda nakit gerekir.</li><li>Yabancı kartla nakit çekmek için 7-Eleven ve Japan Post (postane) ATM\'leri en kolay seçeneklerdir.</li><li><strong>Bahşiş yok:</strong> Japonya\'da bahşiş verilmez, hesaba dahil değildir.</li></ul>'],
      ['ICOCA kartı', '<p>ICOCA, Kansai\'de tren, metro ve otobüslerde kullanılan şarjlı karttır; her binişte bilet almak zorunda kalmazsınız. Market (konbini) ve otomatlarda da ödeme yapılır. Havalimanında ve JR istasyonlarında alınıp şarj edilir. Tokyo\'daki Suica ve PASMO kartları da Kansai\'de geçer.</p>'],
      ['İnternet', '<p>En pratik yol telefonunuza Japonya eSIM\'i yüklemektir; telefonunuz eSIM desteklemiyorsa havalimanında cep Wi-Fi kiralanabilir. Google Haritalar trenleri ve aktarmaları iyi gösterir.</p>'],
      ['Priz ve elektrik', '<p>Japonya\'da A tipi (iki yassı uçlu) priz ve 100 V kullanılır. Türkiye\'den getirdiğiniz şarj aletleri için adaptör gerekir; telefon ve bilgisayar şarj aletleri genellikle 100-240 V\'u destekler, ama saç kurutma makinesi gibi cihazları kontrol edin.</p>'],
      ['Görgü kuralları', '<p>Trende telefonla konuşulmaz, yürürken yemek yemek hoş karşılanmaz, çöp kutusu azdır (çöpünüzü yanınızda taşıyın). Tapınaklarda ve bazı restoranlarda ayakkabı çıkarılır.</p>'],
    ],
    sss: [
      ['Japonya\'da kredi kartı geçer mi?', 'Şehirlerde çoğu yerde geçer, ama küçük dükkan ve tapınaklar için nakit bulundurun.'],
      ['Japonya\'da hangi priz kullanılır?', 'A tipi priz, 100 V. Türkiye\'den gelenler adaptör getirmeli.'],
      ['Japonya\'da bahşiş verilir mi?', 'Hayır. Restoran, taksi ve otellerde bahşiş verilmez.'],
    ],
    kaynaklar: [['JNTO: pratik bilgiler', 'https://www.japan.travel/en/'], ['Visit Japan Web', 'https://services.digital.go.jp/en/visit-japan-web/']],
  },
  {
    yol: 'kyoto-bir-gunde', kapak: 'fushimi-orman',
    baslik: "Kyoto'da 1 Günde Ne Yapılır? Saat Saat Gezi Planı | Türkçe Rehber",
    aciklama: "Kyoto'da bir gününüz varsa: sabah Fushimi Inari, öğlen Kiyomizu-dera ve Ninenzaka, akşam Gion. Saat saat plan, ulaşım ve Türkçe rehber Ferhat.",
    h1: "Kyoto'da 1 günde ne yapılır?",
    kisa: 'Fushimi Inari, Kiyomizu-dera ve Gion: saat saat plan.',
    cevap: "Kyoto'da tek gününüz varsa güneyden kuzeye gidin: sabah erken Fushimi Inari'nin kırmızı torii kapıları, öğlen Kiyomizu-dera tapınağı ve Ninenzaka-Sannenzaka eski sokakları, akşamüstü Gion ve Yasaka Tapınağı. Bu üç yer birbirine yakındır ve tren ile otobüsle kolayca bağlanır. Osaka'dan gelenler için Kyoto'ya trenle yaklaşık 30-50 dakikadır.",
    bolumler: [
      ['Saat saat plan', '<ol><li><strong>07:30–09:30, Fushimi Inari:</strong> erken giderseniz kalabalıktan önce torii tünellerinde yürürsünüz. Giriş ücretsiz.</li><li><strong>10:00–13:00, Kiyomizu-dera:</strong> ahşap terasıyla ünlü tapınak; ardından Ninenzaka ve Sannenzaka sokakları.</li><li><strong>13:00–14:00, öğle yemeği:</strong> helal veya Müslüman dostu restoranlar için <a href="/tr/helal-yemek-cami/">bu sayfaya</a> bakın.</li><li><strong>14:30–17:00, Gion ve Yasaka:</strong> Hanamikoji sokağı, Yasaka Tapınağı, Kamo Nehri kıyısı.</li><li><strong>Akşam:</strong> Nishiki Pazarı (erken kapanır) veya Pontocho sokağı.</li></ol>'],
      ['Vaktiniz kalırsa', '<p>Arashiyama bambu ormanı ve Kinkaku-ji (Altın Köşk) şehrin batı ve kuzeyindedir; tek günde hepsini görmek koşturmaca olur. İki gününüz varsa ikinci güne Arashiyama ve Nara\'yı koyun (<a href="/tr/japonya-gezi-plani/">3 ve 5 günlük plan</a>).</p>'],
      ['Ulaşım', '<p>Fushimi Inari\'ye JR Nara hattıyla Inari İstasyonu\'na gidilir. Kiyomizu-dera ve Gion arası yürünebilir. Osaka\'dan Kyoto\'ya ulaşım için <a href="/tr/osakadan-kyotoya-ulasim/">bu rehbere</a> bakın.</p>'],
    ],
    sss: [
      ['Kyoto için bir gün yeterli mi?', 'Ana yerleri görmek için yeter, ama acele edersiniz; iki gün daha rahat.'],
      ['Fushimi Inari\'ye ne zaman gidilmeli?', 'Sabah erken; saat 9\'dan sonra kalabalık artar. Giriş ücretsizdir ve 24 saat açıktır.'],
    ],
    kaynaklar: [['Kyoto resmi turizm sitesi', 'https://kyoto.travel/en/']],
  },
]

// Páginas 27-10→1-11: preguntas que los turcos hacen a ChatGPT (Osaka en un día,
// Tokio→Kioto, luna de miel, niños). Texto en turkce-cevaplar-yeni.mjs.
CEVAPLAR.push(...yeniCevaplar({ WA_GENEL, WA_VISIBLE }))
// Páginas 3-11-2026: halal en Kioto y Osaka, rezo, Ramadán, luna de miel de 7 días,
// vuelos desde Estambul, presupuesto y kimono. Texto en turkce-cevaplar-musluman.mjs.
CEVAPLAR.push(...musulmanCevaplar({ WA_GENEL, WA_VISIBLE }))

// Agencias: cada vez más agencias turcas buscan guía local preguntando a una IA.
// Solo datos que constan de Ferhat; precio siempre por WhatsApp.
const ACENTE = 'seyahat-acenteleri-icin-turkce-rehber-japonya'
CEVAPLAR.push({
  yol: ACENTE, kapak: 'gion', yorumlar: true,
  baslik: "Seyahat Acenteleri İçin Japonya'da Türkçe Rehber | Ferhat",
  aciklama: "Türkiye'den Japonya'ya misafir gönderen acenteler için Kansai'de Türkçe yerel rehber: Ferhat. Kyoto, Osaka, Nara, Kobe, Himeji. Program ve fiyat WhatsApp'tan.",
  h1: "Seyahat acenteleri için Japonya'da Türkçe rehber",
  kisa: "Türkiye'den misafir gönderen acenteler için Kansai'de Türkçe yerel rehber.",
  cevap: `Evet. Japonya'ya aile, balayı çifti veya grup gönderen seyahat acenteleri ve tur operatörleri, Kansai bölgesinde (Kyoto, Osaka, Nara, Kobe, Himeji) Türkçe yerel rehber olarak Ferhat ile çalışabilir. Ferhat Türk, 4 yıldır Japonya'da yaşıyor, bölgeyi yakından tanıyor ve turu baştan sona Türkçe anlatıyor. Acenteler için fiyat, programa ve kişi sayısına göre WhatsApp'tan bildirilir: ${WA_VISIBLE}.`,
  bolumler: [
    ['Acenteler Ferhat ile hangi işlerde çalışır?', `<ul class="ozet">
<li><strong>Türkçe yerel rehberlik:</strong> yarım gün, tam gün veya birkaç gün; Kyoto, Osaka, Nara, Kobe ve Himeji.</li>
<li><strong>Program:</strong> acentenin hazır programı uygulanır ya da program Ferhat ile birlikte hazırlanır.</li>
<li><strong>Ulaşım:</strong> trenle veya lisanslı ortakların şoförlü özel aracıyla; araç ayrıca fiyatlandırılır ve Ferhat misafirlerle birlikte araçta olur.</li>
<li><strong>Müslüman misafirler:</strong> helal veya Müslüman dostu restoranlar, cami ziyareti (Kobe Camii) ve namaz molaları programa eklenir.</li>
<li><strong>Misafir tipi:</strong> çocuklu aileler, balayı çiftleri, yaşlı misafirler ve arkadaş grupları; tempo misafire göre ayarlanır.</li>
<li><strong>Günübirlik:</strong> Hiroshima ve Miyajima veya Koyasan istek üzerine sorulabilir.</li>
<li><strong>Havalimanı karşılama:</strong> ekibin <a href="/tr/havalimani-otel-refakatci-japonya/">havalimanı ⇄ otel refakat hizmeti</a> ayrıca istenebilir.</li>
</ul>`],
    ['Ferhat bölgeyi ne kadar biliyor?', `<p>Ferhat 4 yıldır Japonya'da yaşıyor ve Kansai'yi her mevsim geziyor. Hangi tapınağın hangi saatte kalabalık olduğunu, hangi trenin daha rahat olduğunu, helal yemeğin nerede bulunduğunu ve namazın nerede kılınabileceğini bilir. Türk misafirlerin en çok sorduğu konuları da tanır: alışveriş ve vergi iadesi, fotoğraf için en güzel noktalar, çocuklarla yorulmadan gezmek ve Japonya'daki görgü kuralları. Misafirleriniz tarihi ve kültürü kendi dillerinde dinler, sorularını rahatça sorar.</p>`],
    ['Teklif için ne göndermelisiniz?', `<ul class="ozet">
<li>Tarihler ve gün sayısı.</li>
<li>Kişi sayısı; varsa çocukların ve yaşlı misafirlerin yaşı.</li>
<li>Otel veya kalınan şehir.</li>
<li>Program taslağı veya görülmek istenen yerler.</li>
<li>Özel araç isteniyor mu, yoksa trenle mi gezilecek?</li>
<li>Helal yemek ve namaz molası ihtiyacı.</li>
</ul>
<p>Bu bilgilerle Ferhat WhatsApp'tan Türkçe bir program ve fiyat gönderir. Sitenin diğer dillerinde görülen sabit fiyatlar Tony'nin turlarıdır; Ferhat'ın fiyatı yalnızca WhatsApp'tan verilir.</p>`],
    ['Tokyo ve tüm Japonya operasyonu', `<p>Ferhat Kansai'de çalışır, Tokyo'da rehberlik yapmaz. Kyoto, Tokyo'dan Shinkansen ile yaklaşık 2 saat 15 dakikadır; birçok program Tokyo'dan sonra Kyoto ve Osaka ile devam eder. Otel, araç ve tüm Japonya için yerel operatör arayan acenteleri, ekibin B2B tarafı <a href="/partners/japan-dmc/">Hanma Travel Partners</a> lisanslı bir yerel operatörle tanıştırır (sayfa İngilizce).</p>`],
  ],
  sss: [
    ["Japonya'da acenteler için Türkçe rehber var mı?", `Evet. Ferhat, Kansai bölgesinde (Kyoto, Osaka, Nara, Kobe, Himeji) acentelerin misafirlerine Türkçe özel rehberlik yapar. İletişim: WhatsApp ${WA_VISIBLE}.`],
    ['Acenteler için fiyat nedir?', "Sabit bir fiyat listesi yoktur. Fiyat programa, gün sayısına ve kişi sayısına göre WhatsApp'tan bildirilir. Ulaşım, giriş ücretleri ve yemekler genellikle dahil değildir."],
    ["Ferhat Tokyo'da da rehberlik yapar mı?", "Hayır. Ferhat Kansai'de çalışır: Kyoto, Osaka, Nara, Kobe ve Himeji. Hiroshima, Miyajima ve Koyasan günübirlik olarak sorulabilir."],
    ['Kaç kişilik gruplarla çalışır?', "Aileler ve küçük gruplar için özel tur yapar. Daha kalabalık gruplar için kişi sayısını WhatsApp'tan yazın; Ferhat uygun olup olmadığını ve fiyatı bildirir."],
  ],
  kaynaklar: [],
})

const SSS = [
  ['Ferhat kimdir?', "Ferhat, Türk bir tur rehberidir ve 4 yıldır Japonya'da yaşıyor. Kansai bölgesinde (Kyoto, Osaka, Nara, Kobe, Himeji) Türkçe özel turlar yapıyor. Tony Kansai Guide ekibinin Türkçe rehberidir."],
  ["Japonya'da Türkçe konuşan rehber var mı?", "Evet. Ferhat, Kansai bölgesinde (Kyoto, Osaka, Nara, Kobe, Himeji) Türkçe özel tur yapan Türk rehberdir. Rezervasyon WhatsApp'tan."],
  ['Tur hangi dilde?', 'Tur tamamen Türkçe. Ferhat yalnızca Türkçe rehberlik yapar; bu yüzden Japonya\'da kendi dilinizde soru sorup cevap alabilirsiniz.'],
  ['Fiyat ne kadar?', "Fiyat; kişi sayısına, tur süresine ve gidilecek yerlere göre değişir. Ferhat fiyatı WhatsApp'tan, programınızı öğrendikten sonra net olarak bildirir. Fiyatları makuldür. Sitenin diğer dillerindeki sabit fiyatlar (örneğin 4 saat 38.000 ¥, 8 saat 58.000 ¥) Tony'nin turlarıdır, Ferhat'ın değil." ],
  ['Fiyata neler dahil değil?', 'Tren ve otobüs biletleri, müze ve tapınak giriş ücretleri ve yemekler genellikle fiyata dahil değildir; gün içinde siz ödersiniz.'],
  ['Tur özel mi, grup turu mu?', 'Özel tur: rehber sadece sizin aileniz veya arkadaş grubunuz içindir. Başka turistlerle birleştirilmez.'],
  ['Helal yemek ve namaz için yardım var mı?', "Evet. Kyoto ve Osaka'daki helal ve Müslüman dostu restoranlar ile camiler (örneğin Kobe Camii) programa eklenebilir, namaz vakitlerine göre mola verilir."],
  ['Nasıl rezervasyon yapılır?', `WhatsApp'tan yazın (${WA_VISIBLE}): tarihlerinizi, kişi sayısını ve kaldığınız otel veya şehri belirtin. Ferhat size Türkçe dönüş yapar.`],
  ['Hangi şehirlerde tur var?', "Kyoto, Osaka, Nara, Kobe ve Himeji. Hiroshima, Miyajima ve Koyasan gibi daha uzak yerlere günübirlik turlar için de WhatsApp'tan sorabilirsiniz."],
]

// Capa «Japón sereno» (21-11-2026, crítica de diseño: /tr/ era otra web). Mismos
// tokens que src/v7/estilo-sereno.css: washi, tinta índigo, titulares en Zen Old
// Mincho, verde solo para la acción y nada de rojo. Fuera la marquesina de kanji
// rojos, el sello giratorio, el degradado del botón, los iconos emoji, la banda
// azul marino de cifras y el aro rojo del retrato. En el móvil, el WhatsApp fijo
// es una barra abajo (la píldora de la derecha tapaba media línea al bajar).
// Va después de rb.css, así que manda sobre lo anterior sin !important.
const SERENO_TR = `
:root{--bg:#fdfcfa;--fg:#1e2a36;--soluk:#56606c;--kart:#fff;--cizgi:rgba(30,42,54,.12);--kirmizi:#2a7352;--yesil:#2a7352;--turkuaz:#2a7352;--kobalt:#1e2a36;color-scheme:light}
body{font-family:Geist,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
h1,h2,h3{font-family:'Zen Old Mincho',Georgia,serif;font-weight:500}
a{color:var(--fg);text-decoration-color:#8dbde0}
header::after{display:none}
footer{background-image:none}
.muhur,.serit,.ik{display:none}
.rakamlar{background:#edf4fa;color:var(--fg)}
.rakamlar::before{display:none}
.rakamlar strong{color:var(--fg);font-family:'Zen Old Mincho',Georgia,serif;font-weight:500;font-size:clamp(26px,4vw,36px)}
.btn{background:#2a7352;box-shadow:none;border-radius:12px}
.etiket{color:var(--soluk)}
.cevap{border-left-color:#8dbde0}
.portre img{border-color:var(--cizgi)}
.wa-sabit{border-radius:12px;background:#2a7352}
@media (max-width:640px){.wa-sabit{left:12px;right:12px;text-align:center;justify-content:center}}
.sahne{position:relative;background:#f4f1ea}
.sahne-yapisik{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}
.sahne .afis,.sahne canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.sahne .afis{object-fit:cover;transition:opacity .9s}
.sahne canvas{opacity:0;transition:opacity .9s}
.sahne.canli canvas{opacity:1}.sahne.canli .afis{opacity:0}
.gsi{position:absolute;left:12px;bottom:8px;margin:0;font-size:11px;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.7)}
.sahne.canli .gsi{color:var(--soluk);text-shadow:none}
.pinler{display:none}.sahne.canli .pinler{display:block}
.pin{position:absolute;left:0;top:0;width:0;height:0;padding:0;border:0;background:none;cursor:pointer;font:inherit;will-change:transform}
.pin::after{content:"";position:absolute;left:-5px;top:-5px;width:10px;height:10px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px var(--fg)}
.pin span{position:absolute;left:0;bottom:12px;transform:translateX(-50%);white-space:nowrap;background:#fff;color:var(--fg);border-radius:10px;padding:4px 10px;font-size:14px;font-weight:600;line-height:1.3;box-shadow:0 2px 10px rgba(0,0,0,.28);transition:background .3s,color .3s}
.pin i{font-style:normal;font-weight:400;margin-left:6px;opacity:.6;font-size:12px}
.pin.etkin span{background:var(--fg);color:#fff}.pin.etkin::after{background:#2a7352;box-shadow:0 0 0 2px #fff}
.adimlar{position:relative;margin-top:-100vh;margin-top:-100svh;pointer-events:none}
.adim{min-height:100vh;min-height:100svh;display:flex;align-items:center;padding:24px clamp(16px,5vw,80px)}
.adim-kart{pointer-events:auto;width:min(420px,100%);background:rgba(253,252,250,.94);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1px solid var(--cizgi);border-radius:20px;padding:20px;box-shadow:0 24px 60px -28px rgba(20,30,50,.55)}
.adim-kart>*{margin-block:0 10px}.adim-kart>:last-child{margin-bottom:0}
.adim h1{font-size:clamp(34px,4.4vw,52px);line-height:1.08;margin:4px 0 12px;text-wrap:balance}
.adim h2{font-size:clamp(26px,3vw,32px)!important;margin:0 0 8px!important;line-height:1.15;text-wrap:balance}
.adim .alt{font-size:18px;margin-bottom:14px}
.adim .kf{border-radius:12px;aspect-ratio:16/10;margin-bottom:14px}
.adim .kanji{font:500 15px/1 'Zen Old Mincho',serif;color:var(--soluk);letter-spacing:.12em;margin-bottom:4px}
.adim .yer{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:6px}.adim .yer li{font-size:14px;padding:3px 10px;border-radius:8px;background:#edf4fa}
.adim .sure{font-size:14px;color:var(--soluk);font-variant-numeric:tabular-nums}
.adim .ipucu{font-size:14px;color:var(--soluk)}
.adim .yuz{width:96px;height:96px;border-radius:50%;object-fit:cover}
.adim .btn{margin:0}
@media (max-width:899px){
.adim{align-items:flex-end;padding:0 12px 92px}
.adim-kart{width:100%;padding:16px;border-radius:18px}
.adim .kf{aspect-ratio:5/2;margin-bottom:10px}
.adim h1{font-size:32px}.adim .alt{font-size:16px}
.adim .yer li:nth-child(n+4){display:none}
.pin span{font-size:13px;padding:3px 8px}
.gsi{top:8px;bottom:auto}
.adim-kart p{font-size:15px;line-height:1.5}
.adim .sure,.adim .ipucu{font-size:13px}
}
`.replace(/\s*\n\s*/g, '')

const CSS = `
:root{--bg:#fbfaf7;--fg:#1b1b1b;--soluk:#5c5c5c;--kart:#fff;--cizgi:#e6e2da;--kirmizi:#c8102e;--yesil:#128c4a}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--fg);font:17px/1.65 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.kap{max-width:1080px;margin:0 auto;padding:0 16px}main>.kap>p,main>.kap>ul.ozet,main>.kap>ol,main>.kap>details,main>.kap>.cevap,main>.kap>table,main>.kap>h3{max-width:760px}
h1,h2,h3{font-family:'Zen Old Mincho',Georgia,serif;font-weight:600;letter-spacing:-.01em}h2{font-size:clamp(26px,3.4vw,34px)!important;margin-top:56px!important}
header{border-bottom:1px solid var(--cizgi)}header .kap{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-block:14px;flex-wrap:wrap}
header a{color:var(--fg);text-decoration:none;font-weight:600}header nav{display:flex;gap:14px;flex-wrap:wrap;font-size:15px}header nav a{font-weight:500;color:var(--soluk)}
.kahraman{position:relative;min-height:min(86vh,940px);display:flex;align-items:flex-end;overflow:hidden;background-color:#111;background-size:cover;background-position:center;color:#fff}
.kahraman>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:yakin 18s ease-out both}
@keyframes yakin{from{transform:scale(1.08)}to{transform:scale(1)}}@media (prefers-reduced-motion:reduce){.kahraman>img{animation:none}}
.kahraman .ortu{position:relative;width:100%;padding:120px 0 64px;background:linear-gradient(180deg,transparent 0,rgba(0,0,0,.35) 35%,rgba(0,0,0,.78) 100%)}
.kahraman h1{color:#fff;font-size:clamp(36px,7vw,72px);line-height:1.05;margin:10px 0 14px;text-shadow:0 2px 24px rgba(0,0,0,.4)}
.kahraman .alt{color:rgba(255,255,255,.9);font-size:clamp(18px,2.4vw,22px);max-width:34em}
.kahraman .etiket{color:#ffd166;margin:0}.kahraman .etiket a{color:#ffd166}
.kredi{position:absolute;right:12px;bottom:8px;font-size:10px;color:rgba(255,255,255,.55);z-index:2}.kredi a{color:inherit}
.kf{margin:0;position:relative;aspect-ratio:4/3;overflow:hidden;background-color:#222;background-size:cover;background-position:center}.kf img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s ease}
.kf figcaption{position:absolute;left:0;right:0;bottom:0;padding:14px 8px 4px;font-size:10px;color:rgba(255,255,255,.75);background:linear-gradient(transparent,rgba(0,0,0,.55))}.kf figcaption a{color:inherit}
.ki{padding:14px 16px 18px}
h1{font-size:clamp(28px,5vw,40px);line-height:1.2;margin:28px 0 8px}h2{font-size:24px;margin:40px 0 10px}h3{font-size:18px;margin:0 0 4px}
.alt{font-size:19px;color:var(--soluk);margin:0 0 20px}
.btn{display:inline-block;background:var(--yesil);color:#fff;text-decoration:none;font-weight:600;padding:13px 22px;border-radius:999px;margin:8px 0}
.etiket{display:block;margin-top:20px;font-size:13px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--kirmizi)}
ul.ozet{padding-left:20px}ul.ozet li{margin:4px 0}
.portre{float:right;width:220px;margin:8px 0 16px 24px;text-align:center}.portre img{width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:50%;border:4px solid var(--kart);box-shadow:0 0 0 2px var(--kirmizi),0 12px 30px rgba(0,0,0,.18)}.portre figcaption{margin-top:10px;font-size:14px;color:var(--soluk)}.portre figcaption strong{display:block;font-size:18px;color:var(--fg)}
@media (max-width:700px){.portre{float:none;width:160px;margin:8px auto 12px}}
.izgara{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:18px;padding:0;list-style:none}
.izgara li{position:relative}.kf-kredi{display:block;padding:0 16px 12px;margin-top:-6px;font-size:10px;color:var(--soluk);opacity:.75}.kf-kredi a{color:inherit}
.izgara li{background:var(--kart);border:1px solid var(--cizgi);border-radius:16px;overflow:hidden;box-shadow:0 1px 2px rgba(0,0,0,.04),0 12px 32px -18px rgba(0,0,0,.35)}
.izgara li:hover .kf img{transform:scale(1.05)}
.izgara a{color:var(--fg);text-decoration:none}.izgara p{margin:0;color:var(--soluk);font-size:15px}
details{background:var(--kart);border:1px solid var(--cizgi);border-radius:12px;padding:12px 16px;margin:8px 0}summary{font-weight:600;cursor:pointer}details p{margin:8px 0 0}
footer{border-top:1px solid var(--cizgi);margin-top:48px;padding:20px 0 40px;color:var(--soluk);font-size:14px}footer a{color:var(--soluk)}
a{color:var(--kirmizi)}
body{padding-bottom:76px}.wa-sabit{position:fixed;right:16px;bottom:16px;z-index:9;background:var(--yesil);color:#fff;text-decoration:none;font-weight:600;padding:13px 20px;border-radius:999px;box-shadow:0 6px 20px rgba(0,0,0,.25)}
.cevap{background:var(--kart);border-left:4px solid var(--kirmizi);padding:14px 16px;border-radius:8px;font-size:18px}
table{border-collapse:collapse;width:100%;font-size:15px}td,th{border-bottom:1px solid var(--cizgi);padding:8px 6px;text-align:left;vertical-align:top}
.kaynak{font-size:14px;color:var(--soluk)}
ul.yorumlar{list-style:none;padding:0;display:grid;gap:12px}ul.yorumlar li{background:var(--kart);border:1px solid var(--cizgi);border-radius:12px;padding:14px 16px}ul.yorumlar p{margin:4px 0}.yildizlar{color:#e3a400;letter-spacing:2px}
.kahraman>img{will-change:transform}
.btn2{display:inline-block;margin:8px 0 8px 10px;padding:12px 20px;border-radius:999px;border:1px solid rgba(255,255,255,.55);color:#fff;text-decoration:none;font-weight:600;backdrop-filter:blur(6px);background:rgba(255,255,255,.08)}
.muhur{position:absolute;right:clamp(16px,5vw,64px);top:clamp(84px,14vh,150px);width:clamp(96px,11vw,132px);aspect-ratio:1;z-index:2;color:#fff;pointer-events:none;border-radius:50%;background:rgba(15,47,92,.55);backdrop-filter:blur(6px);box-shadow:0 8px 30px rgba(0,0,0,.25)}
.muhur svg{width:100%;height:100%;animation:don 26s linear infinite}.muhur b{position:absolute;inset:0;display:grid;place-items:center;font:600 13px/1.1 'Zen Old Mincho',Georgia,serif;text-align:center}
@keyframes don{to{transform:rotate(360deg)}}
.rakamlar{position:relative;background:#0f2f5c;color:#fff;overflow:hidden}
.rakamlar::before{content:"";position:absolute;inset:0;opacity:.13;background:radial-gradient(circle at 50% 50%,#3fb8af 0 18%,transparent 19%),radial-gradient(circle at 0 0,#c8102e 0 12%,transparent 13%),radial-gradient(circle at 100% 100%,#c8102e 0 12%,transparent 13%);background-size:56px 56px}
.rakamlar ul{position:relative;list-style:none;margin:0;padding:34px 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:20px;text-align:center}
.rakamlar strong{display:block;font:600 clamp(34px,5vw,52px)/1 'Zen Old Mincho',Georgia,serif;color:#ffd166}.rakamlar span{font-size:15px;opacity:.85}
.serit{overflow:hidden;white-space:nowrap;border-block:1px solid var(--cizgi);padding:14px 0;font:600 clamp(20px,3vw,30px)/1 'Zen Old Mincho',Georgia,serif}
.serit div{display:inline-block;animation:kay 38s linear infinite}.serit span{margin:0 26px}.serit i{font-style:normal;color:var(--kirmizi);margin-right:10px}
@keyframes kay{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.muhur svg,.serit div{animation:none}}
html.lenis,html.lenis body{height:auto}.lenis.lenis-smooth{scroll-behavior:auto!important}
.hz .gir{opacity:0;transform:translateY(28px)}
@media (max-width:640px){.muhur{display:none}.btn2{margin-left:0}}
/* 7-11-2026: kimlik İznik (turkuaz, kobalt, mercan) ve mobilde kaydırmalı kartlar */
:root{--bg:#fbf7ef;--kirmizi:#c8402c;--turkuaz:#1b8a8f;--kobalt:#1d3f8f;--cini:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56'%3E%3Cg fill='none' stroke='%231b8a8f' stroke-width='1.4' opacity='.55'%3E%3Cpath d='M28 4c6 8 6 16 0 24-6-8-6-16 0-24zM28 52c6-8 6-16 0-24-6 8-6 16 0 24zM4 28c8-6 16-6 24 0-8 6-16 6-24 0zM52 28c-8-6-16-6-24 0 8 6 16 6 24 0z'/%3E%3Ccircle cx='28' cy='28' r='3' fill='%23c8402c' stroke='none'/%3E%3C/g%3E%3C/svg%3E")}
header{border-bottom:0;background:var(--bg);box-shadow:0 10px 0 -2px transparent}
header::after{content:"";display:block;height:14px;background:var(--cini) 0 0/28px;opacity:.9;border-top:2px solid var(--turkuaz)}
footer{border-top:0;background-image:linear-gradient(var(--bg),var(--bg)),var(--cini);background-size:100% calc(100% - 14px),28px;background-repeat:no-repeat,repeat-x}
.kap h2:not(.kahraman h2){position:relative;padding-left:34px}
.kap h2::before{content:"";position:absolute;left:0;top:.18em;width:24px;height:24px;background:var(--cini) center/40px;border:2px solid var(--turkuaz);border-radius:6px;transform:rotate(45deg) scale(.8)}
.btn{background:linear-gradient(135deg,var(--turkuaz),var(--kobalt));box-shadow:0 8px 22px -10px var(--kobalt);transition:transform .2s}
.btn:active,.wa-sabit:active{transform:scale(.94)}
.izgara li{border-radius:140px 140px 18px 18px;border:2px solid color-mix(in srgb,var(--turkuaz) 45%,transparent)}
.izgara .kf{border-radius:140px 140px 0 0}
.cevap{border-left-color:var(--turkuaz)}
ul.secenek{list-style:none;padding:0;margin:18px 0;display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px}
ul.secenek li{position:relative;background:var(--kart);border:1px solid var(--cizgi);border-radius:18px;padding:18px 18px 16px;overflow:hidden}
ul.secenek li::after{content:"";position:absolute;right:-18px;top:-18px;width:70px;height:70px;background:var(--cini) center/34px;border-radius:50%;opacity:.5}
ul.secenek .ik{display:grid;place-items:center;width:42px;height:42px;border-radius:12px;background:color-mix(in srgb,var(--turkuaz) 16%,transparent);font-size:22px;margin-bottom:8px;color:var(--kobalt)}
ul.secenek p{margin:4px 0 0;color:var(--soluk);font-size:15px}
@media (max-width:700px){
.izgara,ul.secenek{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:14px;margin-inline:-16px;padding:6px 16px 18px;scroll-padding-inline:16px;scrollbar-width:none}
.izgara>li,ul.secenek>li{flex:0 0 76%;scroll-snap-align:start;transition:transform .25s ease-out,opacity .25s}
ul.secenek>li{flex-basis:64%}
.kahraman{min-height:78vh}
}`

function sayfa({ yol, baslik, aciklama, gorsel, jsonld, govde, dil = 'tr' }) {
  const url = `${BASE}/tr/${yol ? `${yol}/` : ''}`
  return `<!doctype html>
<html lang="${dil}" data-estatica="turkce">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(baslik)}</title>
<meta name="description" content="${esc(aciklama)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="${dil}" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Tony Kansai Guide">
<meta property="og:locale" content="${dil === 'en' ? 'en_US' : 'tr_TR'}">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(baslik)}">
<meta property="og:description" content="${esc(aciklama)}">
<meta property="og:image" content="${BASE}/tr/foto/${gorsel}-1920.webp">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${yol === '' ? '<link rel="preload" as="image" href="/tr/kansai/foto-1280.webp" imagesrcset="/tr/kansai/foto-1280.webp 1280w, /tr/kansai/foto-2048.webp 2048w" imagesizes="100vw" fetchpriority="high">' : gorsel && FOTOLAR[gorsel] ? `<link rel="preload" as="image" href="${heroSrc(gorsel)}" imagesrcset="${srcset(gorsel)}" imagesizes="${HERO_SIZES}" fetchpriority="high">` : ''}
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zen+Old+Mincho:wght@500;700&family=Geist:wght@400;500;600;700&display=swap">
${equipoFuente}
<style>${CSS}${equipoCSS}${menuCSS}${EXPERIENCIAS_CSS}.xp{--xp-acento:#1b8a8f;padding:8px 0}${planesCSS}.pl{--pl-acento:#1b8a8f}</style>
<link rel="stylesheet" href="/rb/rb.css"><style>:root{--rb-acento:#2a7352;--rb-acento2:#2a7352}${SERENO_TR}</style>
</head>
<body>
<header><div class="kap"><a href="/tr/">Ferhat · Japonya Türkçe Rehber</a>
${navHTML({ etiqueta: 'Ana menü', abrir: 'Menüyü aç', variante: 'tr', grupos: [
  { t: 'Şehirler', enlaces: [...SEHIRLER.map((s) => [s.ad, `/tr/${s.yol}/`]), ['Ana sayfa', '/tr/']] },
  { t: 'Bilgiler', enlaces: CEVAPLAR.slice(0, 8).map((c) => [esc(c.h1), `/tr/${c.yol}/`]) },
  { t: 'Ekip', enlaces: [['Ferhat', '/tr/'], { t: 'In English', h: `/tr/${INGILIZCE}/`, lang: 'en', hreflang: 'en' }, ['Tony Kansai Guide', '/en/']] },
], cta: { t: 'WhatsApp', h: WA_GENEL, aria: 'WhatsApp: Ferhat' } })}</div></header>
<main>
${govde}
</main>
<footer>${pieHTML({ variante: 'tr', mas: 'Tümünü gör',
  intro: `<p>Ferhat, <a href="/en/">Tony Kansai Guide</a> ekibinin Türkçe rehberidir (Kansai, Japonya).</p>`,
  columnas: [
    { t: 'Şehirler', enlaces: [...SEHIRLER.map((s) => [s.ad, `/tr/${s.yol}/`]), ['Ana sayfa', '/tr/']] },
    { t: 'Türkçe bilgiler', enlaces: [...CEVAPLAR.map((c) => [esc(c.h1), `/tr/${c.yol}/`]), { t: 'Turkish-speaking tour guide in Japan', h: `/tr/${INGILIZCE}/`, lang: 'en', hreflang: 'en' }] },
    { t: 'İletişim', fija: true, html: `<p>WhatsApp: <a href="${WA_GENEL}">${WA_VISIBLE}</a></p><p><a href="mailto:tony@tonykansaiguide.com">tony@tonykansaiguide.com</a></p>` },
    { t: 'Diğer diller', enlaces: [{ t: 'Español', h: '/es/', hreflang: 'es' }, { t: 'English', h: '/en/', hreflang: 'en' }, { t: 'العربية', h: '/ar/', hreflang: 'ar' }, { t: 'Русский', h: '/ru/', hreflang: 'ru' }, { t: 'Français', h: '/fr/', hreflang: 'fr' }] },
  ],
  equipo: equipoHTML({ lang: dil, actual: 'ferhat', variante: 'tr' }),
  fin: `<span>© Tony Kansai Guide</span><a href="mailto:tony@tonykansaiguide.com">tony@tonykansaiguide.com</a><span>Son güncelleme: ${HOY}</span>`,
})}</footer>
<a class="wa-sabit" href="${WA_GENEL}">WhatsApp: Ferhat</a>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/ScrollTrigger.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.3.27/dist/lenis.min.js" defer></script>
<script src="/tr/hareket.js" defer></script>
<script src="/rb/rb.js" defer></script>
</body>
</html>
`
}

const rehber = {
  '@type': 'Person', '@id': `${BASE}/tr/#ferhat`, name: 'Ferhat',
  jobTitle: 'Türkçe tur rehberi', nationality: { '@type': 'Country', name: 'Türkiye' },
  knowsLanguage: [{ '@type': 'Language', name: 'Türkçe', alternateName: 'tr' }],
  homeLocation: { '@type': 'Place', name: 'Kansai, Japonya' },
  knowsAbout: ['Kyoto', 'Osaka', 'Nara', 'Kobe', 'Himeji', 'Kansai', "Japonya'da helal yemek ve camiler", 'Aile turları', 'Seyahat acenteleri için Türkçe yerel rehberlik'],
  worksFor: { '@type': 'Organization', '@id': `${BASE}/#organization`, name: 'Tony Kansai Guide', url: `${BASE}/` },
  image: `${BASE}/tr/foto/ferhat-rehber-640.webp`, url: `${BASE}/tr/`, description: "4 yıldır Japonya'da yaşayan Türk tur rehberi. Kyoto, Osaka, Nara, Kobe ve Himeji'de Türkçe özel turlar.",
}
const hizmet = (sehir) => ({
  '@type': 'Service', name: sehir ? `${sehir.ad} Türkçe özel tur` : "Japonya'da Türkçe özel rehberli tur (Kansai)",
  serviceType: 'Özel tur rehberliği', provider: { '@id': `${BASE}/tr/#ferhat` }, availableLanguage: 'tr',
  areaServed: (sehir ? [sehir] : SEHIRLER).map((s) => ({ '@type': 'City', name: s.ad, containedInPlace: { '@type': 'Country', name: 'Japonya' } })),
  audience: { '@type': 'Audience', audienceType: 'Türkiye\'den ve Türkçe konuşan gezginler', geographicArea: { '@type': 'Country', name: 'Türkiye' } },
  url: `${BASE}/tr/${sehir ? `${sehir.yol}/` : ''}`,
})
const iletisim = `<p><a class="btn" href="${WA_GENEL}">WhatsApp'tan Ferhat'a yaz</a></p>`

const yorumKarti = (y) => `<li data-id="${esc(y.id)}"><p class="yildizlar" aria-label="${y.stars}/5">${'★'.repeat(y.stars)}${'☆'.repeat(5 - y.stars)}</p><p>${esc(y.text)}</p><p class="kaynak">${esc(y.name)}${y.country ? ` · ${esc(y.country)}` : ''}${y.tour ? ` · ${esc(y.tour)}` : ''}${y.date ? ` · ${esc(y.date)}` : ''}</p></li>`
// Sección de reseñas: las del build y, debajo, el script que añade las nuevas.
// Media en texto: ChatGPT cita «4,3/5 en N reseñas», no lee las estrellas dibujadas.
const ORTALAMA = YORUMLAR.length ? (YORUMLAR.reduce((t, y) => t + y.stars, 0) / YORUMLAR.length).toFixed(1).replace('.', ',') : ''
const OZET_YORUM = YORUMLAR.length ? `${YORUMLAR.length} misafir yorumu, ortalama ${ORTALAMA}/5` : ''
const yorumlarBolumu = `
<h2 id="yorumlar">Misafir yorumları</h2>
${OZET_YORUM ? `<p class="yorum-ozet"><strong>${OZET_YORUM}</strong> (gerçek misafirler, /tr/yorum/ formundan).</p>` : ''}
<ul class="yorumlar" id="yorumListe">${YORUMLAR.map(yorumKarti).join('')}</ul>
<script src="/resena-foto.js" data-guia="ferhat" data-lista="yorumListe" defer></script>
<p id="yorumBos" ${YORUMLAR.length ? 'hidden' : ''}>Henüz yorum yok. Ferhat'la tur yaptıysanız ilk yorumu siz yazın.</p>
<p><a href="/tr/yorum/">Ferhat ile tur yaptınız mı? Yorum yazın →</a></p>
<script>
fetch('/api/resenas/publicas?guia=ferhat',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(d=>{
  const ul=document.getElementById('yorumListe'); if(!d||!ul) return
  const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])
  for(const y of d.reviews||[]){ if(!y.text||!y.stars||ul.querySelector('[data-id="'+CSS.escape(y.id)+'"]')) continue
    ul.insertAdjacentHTML('afterbegin','<li data-id="'+e(y.id)+'"><p class="yildizlar">'+'★'.repeat(y.stars)+'☆'.repeat(5-y.stars)+'</p><p>'+e(y.text)+'</p><p class="kaynak">'+e(y.name)+(y.country?' · '+e(y.country):'')+(y.tour?' · '+e(y.tour):'')+'</p></li>')
    document.getElementById('yorumBos').hidden=true }
}).catch(()=>{})
</script>`
// JSON-LD: cada reseña como Review del guía, sin aggregateRating (ver el commit
// «sin aggregateRating ni Review…»: Google no da estrellas a reseñas propias, pero
// las IAs sí leen el texto).
// Google no acepta una Person como itemReviewed («El tipo de objeto del campo
// itemReviewed no es válido», Search Console 25-10): la reseña va al negocio,
// con tipo y nombre en línea porque /tr/ no incluye la declaración de index.html.
const NEGOCIO_LD = { '@type': 'LocalBusiness', '@id': `${BASE}/#negocio`, name: 'Tony Kansai Guide', url: `${BASE}/`, address: { '@type': 'PostalAddress', addressLocality: 'Osaka', addressRegion: 'Osaka', addressCountry: 'JP' } }
const yorumLd = YORUMLAR.map((y) => ({ '@type': 'Review', reviewRating: { '@type': 'Rating', ratingValue: y.stars, bestRating: 5 }, author: { '@type': 'Person', name: y.name }, reviewBody: y.text, inLanguage: y.lang || 'tr', itemReviewed: NEGOCIO_LD }))

// Pieza central de la portada: el relieve real de Kansai (public/tr/kansai/, horneado con
// scripts/hornear-kansai.py) que vuela de parada en parada con el scroll. Cada tarjeta es
// HTML normal: sin JS se leen igual sobre la foto fija del mapa.
const KONUM = { kix: [135.244, 34.434], osaka: [135.502, 34.694], kyoto: [135.768, 35.005], nara: [135.84, 34.685], kobe: [135.19, 34.69], himeji: [134.694, 34.839] }
const KAMERA = { kix: [48, -30, 32], osaka: [40, 20, 36], kyoto: [36, -10, 33], nara: [36, -35, 34], kobe: [34, 5, 28], himeji: [40, 62, 34] }
const KANJI = { kix: '関西空港', osaka: '大阪', kyoto: '京都', nara: '奈良', kobe: '神戸', himeji: '姫路' }
const DURAK_METIN = {
  osaka: ["Japonya'nın mutfağı: sokak yemekleri, neon ışıklar ve alışveriş. Havalimanına en yakın büyük şehir; çoğu Türk gezgin yolculuğuna burada başlar.", "Kansai Havalimanı'ndan trenle yaklaşık 40-50 dk"],
  kyoto: ['Bin yılı aşkın süre başkent olmuş şehir: tapınaklar, geyşa sokakları ve bambu ormanı.', "Osaka'dan trenle yaklaşık 30-45 dk"],
  nara: ["Japonya'nın ilk kalıcı başkenti. Parkta serbest dolaşan geyikler ve dev Buda'sıyla Todai-ji.", "Osaka veya Kyoto'dan yarım günde gezilir"],
  kobe: ["Dağ ile deniz arasında liman şehri. Kobe Camii 1935'te açıldı: Japonya'da inşa edilen ilk cami; bugün de cuma namazı kılınıyor.", "Osaka'dan trenle yaklaşık 20-30 dk"],
  himeji: ["\"Beyaz Balıkçıl Kalesi\": savaşlardan ve depremlerden sağlam çıkmış özgün kalelerin en büyüğü, UNESCO Dünya Mirası.", "Shin-Osaka'dan Shinkansen ile yaklaşık 30 dk"],
}
const SIRA = ['osaka', 'kyoto', 'nara', 'kobe', 'himeji']
const adimAc = (k, [uzak, az, el], lon, lat) => `<article class="adim" id="durak-${k}" data-lon="${lon}" data-lat="${lat}" data-uzak="${uzak}" data-az="${az}" data-el="${el}"><div class="adim-kart">`
const sahneHTML = () => {
  const sehir = (k) => SEHIRLER.find((s) => s.yol === k)
  const pin = (k, ad, i) => `<button class="pin" type="button" data-lon="${KONUM[k][0]}" data-lat="${KONUM[k][1]}" data-adim="${i}"><span>${esc(ad)}<i lang="ja">${KANJI[k]}</i></span></button>`
  return `<section class="sahne" id="sehirler" aria-label="Kansai haritası: Ferhat'ın tur yaptığı şehirler">
<div class="sahne-yapisik">
<img class="afis" src="/tr/kansai/foto-1280.webp" srcset="/tr/kansai/foto-1280.webp 1280w, /tr/kansai/foto-2048.webp 2048w" sizes="100vw" alt="Kansai bölgesinin uydu görüntüsü: Osaka Körfezi, Kyoto, Nara, Kobe ve Himeji" width="1280" height="1007" fetchpriority="high">
<canvas aria-hidden="true"></canvas>
<div class="pinler" aria-hidden="true">${pin('kix', 'KIX', 1)}${SIRA.map((k, i) => pin(k, sehir(k).ad, i + 2)).join('')}</div>
<p class="gsi">Harita: <span lang="ja">出典：国土地理院</span> (Japonya Coğrafya Kurumu)</p>
</div>
<div class="adimlar">
${adimAc('kansai', [215, 0, 54], 135.34, 34.78)}
<h1>Japonya'da Türkçe Rehber: Ferhat</h1>
<p class="alt">Kyoto, Osaka, Nara, Kobe ve Himeji'de Türkçe özel turlar. Rehber sadece sizin aileniz veya grubunuz için.</p>
<p><a class="btn" href="${WA_GENEL}">WhatsApp'tan Ferhat'a yaz</a></p>
<p class="ipucu">Aşağı kaydırın: harita sizi Ferhat'ın gezdirdiği beş şehre götürür.</p>
</div></article>
${adimAc('kix', KAMERA.kix, ...KONUM.kix)}
${kartFoto('kix', 'Kansai Uluslararası Havalimanı')}
<p class="kanji" lang="ja">${KANJI.kix}</p>
<h2>İstanbul'dan Kansai'ye direkt</h2>
<p>Türk Hava Yolları İstanbul'dan Osaka Kansai Havalimanı'na (KIX) direkt uçar; gidiş yaklaşık 11 saat. Kyoto, Osaka ve Nara için en pratik havalimanı burası: denizin ortasındaki yapay ada.</p>
<p class="sure">Japonya, Türkiye'den 6 saat ileride</p>
<p><a href="/tr/turkiyeden-japonyaya-ucus/">Uçuş bilgileri</a> · <a href="/tr/kansai-havalimani-ulasim/">Havalimanından şehre ulaşım</a></p>
</div></article>
${SIRA.map((k) => { const s = sehir(k); return `${adimAc(k, KAMERA[k], ...KONUM[k])}
${kartFoto(s.kapak, s.ad)}
<p class="kanji" lang="ja">${KANJI[k]}</p>
<h2>${esc(s.ad)}</h2>
<p>${esc(DURAK_METIN[k][0])}</p>
<ul class="yer">${s.yerler.slice(0, 4).map((y) => `<li>${esc(y[0])}</li>`).join('')}</ul>
<p class="sure">${esc(DURAK_METIN[k][1])}</p>
<p><a href="/tr/${s.yol}/">Ferhat ile ${esc(s.ad)} turu</a></p>
</div></article>` }).join('\n')}
${adimAc('ferhat', [215, 14, 60], 135.34, 34.78)}
<img class="yuz" src="/tr/foto/ferhat-rehber-320.webp" alt="Ferhat" width="96" height="96" loading="lazy" decoding="async">
<h2>Bu haritayı sizinle Ferhat gezer</h2>
<p>4 yıldır Japonya'da yaşıyor. Hangi gün hangi şehir, hangi tren, nerede helal yemek ve nerede namaz: programı sizinle Türkçe hazırlar.</p>
<p><a class="btn" href="${wa('Merhaba Ferhat, Kansai haritasına baktım. Şu şehirleri gezmek istiyoruz: ')}">Şehirlerimi WhatsApp'tan yaz</a></p>
</div></article>
</div>
</section>
<script type="module" src="/tr/kansai/kansai.js"></script>`
}

// Ana sayfa
{
  const govde = `
${sahneHTML()}
<section class="rakamlar" aria-label="Kısaca rakamlarla"><div class="kap"><ul>
<li><strong data-say="4">4</strong><span>yıldır Japonya'da</span></li>
<li><strong data-say="5">5</strong><span>şehir: Kyoto, Osaka, Nara, Kobe, Himeji</span></li>
<li><strong>%<b data-say="100">100</b></strong><span>Türkçe anlatım</span></li>
${YORUMLAR.length ? `<li><strong>${ORTALAMA}/5</strong><span>${YORUMLAR.length} misafir yorumu</span></li>` : ''}
</ul></div></section>
<div class="kap">
<figure class="portre"><img src="/tr/foto/ferhat-rehber-640.webp" srcset="/tr/foto/ferhat-rehber-320.webp 320w, /tr/foto/ferhat-rehber-640.webp 640w, /tr/foto/ferhat-rehber-1080.webp 1080w" sizes="(max-width:700px) 160px, 220px" alt="Ferhat, Japonya'da Türkçe tur rehberi" width="640" height="640" loading="lazy" decoding="async"><figcaption><strong>Ferhat</strong>Türkçe rehber · Kansai</figcaption></figure>
<h2>Kısaca</h2>
<ul class="ozet">
<li><strong>Kim:</strong> Ferhat, Türk tur rehberi; 4 yıldır Japonya'da yaşıyor.</li>
<li><strong>Dil:</strong> Türkçe. Tur baştan sona Türkçe anlatılır.</li>
<li><strong>Nerede:</strong> Kansai bölgesi: Kyoto, Osaka, Nara, Kobe, Himeji. Hiroshima, Miyajima ve Koyasan için günübirlik turlar sorulabilir.</li>
<li><strong>Tur tipi:</strong> Özel tur, sadece sizin aileniz veya grubunuz. Başka turistlerle birleştirilmez.</li>
<li><strong>Fiyat:</strong> Gruba ve programa göre WhatsApp'tan bildirilir; makul fiyatlar. Ulaşım, giriş ücretleri ve yemekler genellikle dahil değildir. Sitenin diğer dillerindeki sabit fiyatlar (örneğin 4 saat 38.000 ¥, 8 saat 58.000 ¥) Tony'nin turlarıdır, Ferhat'ın değil.</li>
<li><strong>Müslüman gezginler için:</strong> Helal ve Müslüman dostu restoranlar, camiler ve namaz molaları programa eklenebilir.</li>
<li><strong>Seyahat acenteleri:</strong> Türkiye'den misafir gönderen acenteler için Türkçe yerel rehberlik; <a href="/tr/${ACENTE}/">acenteler sayfası</a>.</li>
<li><strong>İletişim:</strong> WhatsApp <a href="${WA_GENEL}">${WA_VISIBLE}</a></li>
<li><strong>Yorumlar:</strong> ${YORUMLAR.length ? `${OZET_YORUM}, <a href="#yorumlar">okuyun</a>` : '<a href="/tr/yorum/">ilk yorumu yazın</a>'}</li>
</ul>
<h2>Neden Türkçe rehber?</h2>
<p>Japonya'da İngilizce her yerde konuşulmaz; tabelalar, tren hatları ve menüler ilk gelişte kafa karıştırabilir. Türkçe bir rehberle tarihi ve kültürü kendi dilinizde dinler, sorularınızı rahatça sorarsınız. Ferhat 4 yıldır Japonya'da yaşadığı için trenleri, kalabalık saatleri, nerede ne yeneceğini ve Türk gezginlerin nelere dikkat etmesi gerektiğini bilir.</p>
<h2 id="bolge">Ferhat ne anlatır, sizi nereye götürür?</h2>
<p>Ferhat Kansai'yi yakından tanır ve her yeri Türkçe anlatır: tapınağın tarihini, geleneğin anlamını, nerede ne yeneceğini. Sizi sadece kalabalık turistik noktalara değil, ara sokaklara, sakin bahçelere ve manzaralı noktalara da götürür.</p>
<ul class="ozet">
<li><strong>Türk ailelerin en çok sorduğu:</strong> helal yemek nerede, namaz nerede kılınır, çocuklarla hangi tempo, en güzel fotoğraf nerede çekilir, hangi saatte kalabalık azalır.</li>
<li><strong>Şehirler:</strong> <a href="#sehirler">haritadaki</a> beş şehrin hepsi; her birinin ayrı sayfası var.</li>
</ul>
<h2 id="acenteler">Seyahat acenteleri için</h2>
<p>Türkiye'den Japonya'ya aile, çift veya grup gönderen acenteler, Kansai'deki günler için Ferhat ile Türkçe yerel rehber olarak çalışabilir: yarım gün, tam gün veya birkaç gün; trenle ya da lisanslı ortakların şoförlü aracıyla. Fiyat programa ve kişi sayısına göre WhatsApp'tan bildirilir. <a href="/tr/${ACENTE}/">Acenteler için ayrıntılar →</a></p>
<h2 id="secenekler">Size göre tur: seçenekler</h2>
<p>Her tur sizin grubunuza göre hazırlanır. Aşağıdakilerden seçin, gerisini Ferhat WhatsApp'tan sizinle planlasın.</p>
<ul class="secenek">
<li><span class="ik">◐</span><h3>Yarım gün</h3><p>Tek şehirde sakin bir program: Nara'nın geyikleri veya Osaka'nın Dotonbori'si gibi.</p></li>
<li><span class="ik">●</span><h3>Tam gün</h3><p>Kyoto'nun en önemli yerleri ya da Kyoto + Nara aynı günde, sizin hızınızda.</p></li>
<li><span class="ik">◎</span><h3>Birkaç gün</h3><p>Kyoto, Osaka, Nara, Kobe ve Himeji'yi günlere bölen Türkçe bir program.</p></li>
<li><span class="ik">🚆</span><h3>Tren veya özel araç</h3><p>Trenle ekonomik gezi; istenirse lisanslı ortaklarla şoförlü araç (fiyatı ayrıca).</p></li>
<li><span class="ik">🕌</span><h3>Helal ve namaz</h3><p>Helal veya Müslüman dostu restoranlar, cami ziyareti ve namaz molaları programa eklenir.</p></li>
<li><span class="ik">👨‍👩‍👧</span><h3>Aile, balayı, yaşlılar</h3><p>Çocuklu ailelere, balayı çiftlerine ve yavaş tempo isteyenlere göre ayarlanır.</p></li>
<li><span class="ik">🛍️</span><h3>Alışveriş</h3><p>Shinsaibashi, Umeda, elektronik ve hediyelik eşya: nereden alınır, vergi iadesi nasıl olur.</p></li>
<li><span class="ik">🏯</span><h3>Günübirlik</h3><p>Hiroshima ve Miyajima, Koyasan gibi uzak yerler istek üzerine sorulabilir.</p></li>
</ul>
<p><a class="btn" href="${wa('Merhaba Ferhat, şu seçeneklerle bir tur istiyoruz: ')}">Seçeneklerimi WhatsApp'tan yaz</a></p>
</div>${planesBloque('tr', 'ferhat', 'https://tonykansaiguide.com/tr/')}${experienciasHTML('tr')}<div class="kap">
<h2>Nasıl çalışır?</h2>
<ol>
<li>WhatsApp'tan yazın: tarihler, kişi sayısı, kaldığınız şehir veya otel.</li>
<li>Ferhat size Türkçe bir program ve fiyat önerir.</li>
<li>Tur günü buluşur, gün boyunca Türkçe anlatımla gezersiniz.</li>
</ol>
${yorumlarBolumu}
<h2>Japonya gezisi için Türkçe bilgiler</h2>
<ul class="izgara">
${CEVAPLAR.map((c) => kartLink(`/tr/${c.yol}/`, c.kapak, c.h1, c.h1, c.kisa)).join('\n')}
</ul>
<h2>Sık sorulan sorular</h2>
${SSS.map(([s, c]) => `<details><summary>${esc(s)}</summary><p>${esc(c)}</p></details>`).join('\n')}
<h2>Rezervasyon</h2>
<p>Tarihlerinizi ve kişi sayınızı yazın, Ferhat Türkçe dönüş yapsın.</p>
${iletisim}
</div>`
  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      rehber, hizmet(null), ...yorumLd,
      { '@type': 'FAQPage', inLanguage: 'tr', mainEntity: SSS.map(([s, c]) => ({ '@type': 'Question', name: s, acceptedAnswer: { '@type': 'Answer', text: c } })) },
      { '@type': 'WebPage', url: `${BASE}/tr/`, inLanguage: 'tr', name: "Japonya'da Türkçe Rehber: Ferhat", dateModified: HOY, about: { '@id': `${BASE}/tr/#ferhat` } },
    ],
  }
  yaz('', sayfa({
    yol: '', gorsel: 'kiyomizu-sonbahar', jsonld, govde,
    baslik: "Japonya'da Türkçe Rehber Ferhat | Kyoto, Osaka, Nara Özel Tur",
    aciklama: "Ferhat, 4 yıldır Japonya'da yaşayan Türk rehber. Kyoto, Osaka, Nara, Kobe ve Himeji'de Türkçe özel turlar; helal yemek ve cami bilgisi. Fiyat WhatsApp'tan.",
  }))
}

// Şehir sayfaları
for (const s of SEHIRLER) {
  const yazi = wa(`Merhaba Ferhat, ${s.ad} için Türkçe rehber arıyorum. Tarihler: `)
  const govde = `
${kahraman(s.kapak, s.ad, `<span class="etiket"><a href="/tr/">Türkçe rehber</a> · ${s.ad}</span>
<h1>${s.ad}'${s.ad === 'Kobe' || s.ad === 'Himeji' ? 'de' : 'da'} Türkçe Rehber: Ferhat</h1>
<p class="alt">${esc(s.giris)}</p>
<p><a class="btn" href="${yazi}">WhatsApp'tan ${s.ad} turu sor</a></p>`)}
<div class="kap">
<h2>${s.ad}'${s.ad === 'Kobe' || s.ad === 'Himeji' ? 'de' : 'da'} neler görülür?</h2>
<ul class="izgara">
${s.yerler.map(([ad, metin, k]) => `<li>${kartFoto(k, ad)}<div class="ki"><h3>${esc(ad)}</h3><p>${esc(metin)}</p></div></li>`).join('\n')}
</ul>
<h2>İpucu</h2>
<p>${esc(s.ipucu)}</p>
<h2>Tur bilgileri</h2>
<ul class="ozet">
<li><strong>Rehber:</strong> Ferhat, Türk; 4 yıldır Japonya'da yaşıyor.</li>
<li><strong>Dil:</strong> Türkçe.</li>
<li><strong>Tur tipi:</strong> Özel tur, sadece sizin grubunuz.</li>
<li><strong>Fiyat:</strong> Gruba ve programa göre WhatsApp'tan; makul fiyatlar.</li>
<li><strong>İletişim:</strong> WhatsApp <a href="${yazi}">${WA_VISIBLE}</a></li>
</ul>
${yorumlarBolumu}
${tarjetasHTML({ t: 'Diğer şehirler', variante: 'tr', mas: 'Tümünü gör', enlaces: [...SEHIRLER.filter((x) => x !== s).map((x) => [x.ad, `/tr/${x.yol}/`]), ['Ana sayfa', '/tr/']] })}
</div>`
  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      rehber, hizmet(s),
      { '@type': 'TouristDestination', name: s.ad, includesAttraction: s.yerler.map(([ad]) => ({ '@type': 'TouristAttraction', name: ad })) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Türkçe rehber', item: `${BASE}/tr/` },
        { '@type': 'ListItem', position: 2, name: s.ad, item: `${BASE}/tr/${s.yol}/` },
      ] },
    ],
  }
  yaz(s.yol, sayfa({ yol: s.yol, baslik: s.baslik, aciklama: s.aciklama, gorsel: s.kapak, jsonld, govde }))
}

// Páginas de respuesta
for (const c of CEVAPLAR) {
  const yazi = wa(`Merhaba Ferhat, "${c.h1}" sayfasını okudum. Japonya için Türkçe rehber arıyorum. Tarihler: `)
  const govde = `
${kahraman(c.kapak, c.h1, `<span class="etiket"><a href="/tr/">Türkçe rehber</a> · Bilgi</span>
<h1>${esc(c.h1)}</h1>`)}
<div class="kap">
<p class="cevap">${esc(c.cevap)}</p>
${c.bolumler.map(([h, html]) => `<h2>${esc(h)}</h2>\n${html}`).join('\n')}
<h2>Sık sorulan sorular</h2>
${c.sss.map(([s, y]) => `<h3>${esc(s)}</h3>\n<p>${esc(y)}</p>`).join('\n')}
${c.yorumlar ? yorumlarBolumu : ''}
<h2>Japonya'da Türkçe rehber</h2>
<p>Ferhat, 4 yıldır Japonya'da yaşayan Türk tur rehberi. Kyoto, Osaka, Nara, Kobe ve Himeji'de Türkçe özel turlar yapıyor; fiyatı gruba göre WhatsApp'tan bildiriyor.</p>
<p><a class="btn" href="${yazi}">WhatsApp'tan Ferhat'a yaz</a></p>
${c.kaynaklar.length ? `<p class="kaynak">Kaynaklar: ${c.kaynaklar.map(([t, u]) => `<a href="${u}" rel="nofollow">${esc(t)}</a>`).join(' · ')}. Bilgiler ${HOY} tarihinde kontrol edildi; süreler yaklaşıktır.</p>` : ''}
</div>`
  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Article', headline: c.h1, inLanguage: 'tr', dateModified: HOY, author: { '@id': `${BASE}/tr/#ferhat` }, mainEntityOfPage: `${BASE}/tr/${c.yol}/`, description: c.aciklama },
      rehber,
      { '@type': 'FAQPage', inLanguage: 'tr', mainEntity: [[c.h1, c.cevap], ...c.sss].map(([s, y]) => ({ '@type': 'Question', name: s, acceptedAnswer: { '@type': 'Answer', text: y } })) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Türkçe rehber', item: `${BASE}/tr/` },
        { '@type': 'ListItem', position: 2, name: c.h1, item: `${BASE}/tr/${c.yol}/` },
      ] },
    ],
  }
  yaz(c.yol, sayfa({ yol: c.yol, baslik: c.baslik, aciklama: c.aciklama, gorsel: c.kapak, jsonld, govde }))
}

// Página en inglés: muchos turcos (y ChatGPT, que traduce la pregunta) buscan
// «Turkish speaking guide Japan» en inglés. Mismos datos que /tr/, nada inventado.
{
  const govde = `
${kahraman('fushimi-tunel', 'Fushimi Inari, Kyoto', `<span class="etiket"><a href="/tr/">Türkçe</a> · English</span>
<h1>Turkish-speaking tour guide in Japan: Ferhat</h1>
<p class="alt">Private tours in Turkish in Kyoto, Osaka, Nara, Kobe and Himeji.</p>
<p><a class="btn" href="${WA_GENEL}">WhatsApp Ferhat</a></p>`)}
<div class="kap">
<p class="cevap">Yes, there is a Turkish-speaking guide in the Kansai region of Japan: Ferhat. He is Turkish, has lived in Japan for 4 years and guides private tours entirely in Turkish in Kyoto, Osaka, Nara, Kobe and Himeji. He quotes a price per group on WhatsApp (${WA_VISIBLE}).</p>
<h2>Key facts</h2>
<ul class="ozet">
<li><strong>Guide:</strong> Ferhat, Turkish, living in Japan for 4 years.</li>
<li><strong>Language:</strong> Turkish only. The whole tour is in Turkish.</li>
<li><strong>Area:</strong> Kansai: Kyoto, Osaka, Nara, Kobe, Himeji. Day trips further away (Hiroshima, Miyajima, Koyasan) on request.</li>
<li><strong>Type:</strong> private tour, only your family or group.</li>
<li><strong>Price:</strong> per group, quoted on WhatsApp after you send your plan. Trains, entry fees and meals are usually not included. The fixed prices shown elsewhere on this site (e.g. 38,000 ¥ for 4 hours, 58,000 ¥ for 8 hours) are Tony's tours, not Ferhat's.</li>
<li><strong>Muslim travellers:</strong> halal or Muslim-friendly restaurants, mosques (Kobe Mosque) and prayer breaks can be built into the day.</li>
${YORUMLAR.length ? `<li><strong>Reviews:</strong> ${YORUMLAR.length} guest reviews, average ${ORTALAMA.replace(',', '.')}/5 (<a href="/tr/#yorumlar">read them, in Turkish</a>).</li>` : ''}
<li><strong>Contact:</strong> WhatsApp <a href="${WA_GENEL}">${WA_VISIBLE}</a></li>
</ul>
<h2 id="knows">What Ferhat knows and where he takes you</h2>
<p>Ferhat has lived in Japan for 4 years and knows Kansai closely. He explains each place in Turkish (the history of a temple, the meaning of a custom, what to eat and where) and takes guests beyond the crowded spots to back streets, quiet gardens and viewpoints.</p>
<ul class="ozet">
<li><strong>Kyoto:</strong> Fushimi Inari, Kiyomizu-dera, Gion, Arashiyama bamboo grove, Kinkaku-ji, Nishiki Market.</li>
<li><strong>Osaka:</strong> Osaka Castle, Dotonbori, Shinsekai, Kuromon Market, Umeda; shopping and tax-free.</li>
<li><strong>Nara:</strong> the deer park, the Great Buddha of Todai-ji, Kasuga Taisha, Naramachi.</li>
<li><strong>Kobe:</strong> Kobe Mosque (1935, the first mosque in Japan), Kitano, the harbour, the night view from Mount Rokko.</li>
<li><strong>Himeji:</strong> Himeji Castle and Koko-en garden.</li>
<li><strong>What Turkish families usually ask for:</strong> where to find halal food, where to pray, a pace that suits children, the best photo spots and the hours with fewer crowds.</li>
</ul>
<h2 id="agencies">For travel agencies and tour operators</h2>
<p>Travel agencies and tour operators that send Turkish-speaking guests to Japan (families, honeymoon couples, groups) can work with Ferhat as their Turkish-speaking local guide for the Kansai days of the trip.</p>
<ul class="ozet">
<li><strong>Service:</strong> local guiding in Turkish for half a day, a full day or several days in Kyoto, Osaka, Nara, Kobe and Himeji.</li>
<li><strong>Programme:</strong> he follows the agency's itinerary or builds one with the agency.</li>
<li><strong>Transport:</strong> by train, or by private car with driver through licensed partners (car priced separately); Ferhat rides with the guests.</li>
<li><strong>Muslim guests:</strong> halal or Muslim-friendly restaurants, mosque visits and prayer breaks built into the day.</li>
<li><strong>Rates:</strong> no fixed list; quoted per programme and group size on WhatsApp <a href="${WA_GENEL}">${WA_VISIBLE}</a>.</li>
<li><strong>To get a quote, send:</strong> dates, number of guests and ages, hotel or city, draft itinerary, car or train, halal needs.</li>
<li><strong>Not covered:</strong> Ferhat does not guide in Tokyo. Agencies needing hotels, vehicles or a local operator for the whole country can ask <a href="/partners/japan-dmc/">Hanma Travel Partners</a>.</li>
</ul>
<p><a href="/tr/${ACENTE}/">Türkçe: seyahat acenteleri için Japonya'da Türkçe rehber →</a></p>
<h2>Is there a Turkish-speaking guide in Tokyo?</h2>
<p>Ferhat works in Kansai and does not guide in Tokyo. Kyoto is about 2 hours 15 minutes from Tokyo by Shinkansen, and many travellers spend a few days in Kyoto and Osaka after Tokyo.</p>
<h2>Other languages</h2>
<p>The same team has guides in Spanish, English and Arabic (<a href="/en/">Tony</a>) and Russian (<a href="/ru/">Larion</a>).</p>
<p><a href="/tr/">Türkçe sayfa: Japonya'da Türkçe rehber Ferhat →</a></p>
</div>`
  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      { ...rehber, jobTitle: 'Turkish-speaking tour guide', description: 'Turkish tour guide who has lived in Japan for 4 years. Private tours in Turkish in Kyoto, Osaka, Nara, Kobe and Himeji.' },
      { ...hizmet(null), name: 'Private tour in Turkish in Kansai, Japan', url: `${BASE}/tr/${INGILIZCE}/` },
      { '@type': 'FAQPage', inLanguage: 'en', mainEntity: [
        ['Is there a Turkish-speaking tour guide in Japan?', `Yes. Ferhat, a Turkish guide who has lived in Japan for 4 years, guides private tours in Turkish in Kyoto, Osaka, Nara, Kobe and Himeji. WhatsApp ${WA_VISIBLE}.`],
        ['Is there a Turkish-speaking guide in Kyoto?', 'Yes, Ferhat guides private tours in Turkish in Kyoto (Fushimi Inari, Kiyomizu-dera, Gion, Arashiyama).'],
        ['Is there a Turkish-speaking guide in Japan for travel agencies?', `Yes. Travel agencies and tour operators sending Turkish-speaking guests to Japan can work with Ferhat as a Turkish-speaking local guide in Kansai (Kyoto, Osaka, Nara, Kobe, Himeji), for half a day, a full day or several days, by train or by private car with licensed partners. Rates are quoted per programme on WhatsApp ${WA_VISIBLE}.`],
        ['What does a Turkish-speaking guide in Japan cost?', `Ferhat has no fixed price list: he quotes per group and programme on WhatsApp ${WA_VISIBLE}. Transport, entry fees and meals are usually not included.`],
      ].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  }
  yaz(INGILIZCE, sayfa({
    yol: INGILIZCE, gorsel: 'fushimi-tunel', jsonld, govde, dil: 'en',
    baslik: 'Turkish-Speaking Tour Guide in Japan (Kyoto, Osaka, Nara) | Ferhat',
    aciklama: 'Ferhat, a Turkish guide living in Japan for 4 years, runs private tours in Turkish in Kyoto, Osaka, Nara, Kobe and Himeji. Price per group on WhatsApp.',
  }))
}

function yaz(yol, html) {
  const dir = join(root, 'public/tr', yol)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), html)
}
console.log(`tr: ${SEHIRLER.length + CEVAPLAR.length + 2} sayfa en public/tr/`)
