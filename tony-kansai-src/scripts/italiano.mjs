#!/usr/bin/env node
// Página para viajeros italianos (8-12-2026, pedido de Tony): /it/guida-privata-giappone-kansai/
// El contacto es Antonio (coordinador), WhatsApp +81 70-9050-8554 (el mismo de /familias/).
// Datos que constan: Antonio habla español, japonés, inglés y catalán (NO italiano). Desde el
// 8-12 (dicho por Tony) hay 3 guías italianos en el equipo, preparados por Antonio → la página
// ofrece tour en italiano; sin nombres ni licencias (no constan). Antonio atiende en ES/EN. Precios = public/prices.json (fuente única).
// v2 (8-12): formato simple, un solo objetivo = escribir a Antonio. Efectos de React Bits
// (versión gratuita) vía src/islas/italiano.tsx → public/it/italiano.js. Tipografía: Bodoni Moda
// (de Parma, Bodoni) + Hanken Grotesk. Conceptos japoneses en romaji (shokunin, washoku).
// Fotos: public/familias/foto/<clave>-<ancho>.webp, créditos en scripts/familias-fotos.json.
// Ejecutar: node scripts/italiano.mjs
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://tonykansaiguide.com'
export const RUTA_ITALIANO = '/it/guida-privata-giappone-kansai/'
const URL_PAGINA = `${BASE}${RUTA_ITALIANO}`
const WA_NUMERO = '817090508554'
const WA_VISIBLE = '+81 70 9050 8554'
const MODIFICADO = '2026-12-08'
const PRECIOS = JSON.parse(readFileSync(join(root, 'public/prices.json'), 'utf8'))
const FOTOS = JSON.parse(readFileSync(join(root, 'scripts/familias-fotos.json'), 'utf8'))

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const yen = (n) => `<span class="yen">¥${n.toLocaleString('it-IT')}</span>`
const ORDEN = ['sakura', 'normal', 'otono', 'invierno']
const base = PRECIOS.base_prices_jpy
// Temporada de hoy (hora de Japón) para dejarla ya marcada en el HTML; el build diario de las 06:00 JST la renueva.
const hoyJP = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Tokyo' }))
const mdHoy = (hoyJP.getMonth() + 1) * 100 + hoyJP.getDate()
const idTemporada = (n) => (n >= 301 && n <= 425 ? 'sakura' : n >= 1020 && n <= 1212 ? 'otono' : n >= 1213 || n <= 229 ? 'invierno' : 'normal')
const TEMPORADA_HOY = idTemporada(mdHoy)
const ISO_HOY = `${hoyJP.getFullYear()}-${String(hoyJP.getMonth() + 1).padStart(2, '0')}-${String(hoyJP.getDate()).padStart(2, '0')}`
const temporada = (id) => PRECIOS.seasons.find((s) => s.id === id) ?? (() => { throw new Error(`italiano: falta la temporada ${id} en prices.json`) })()
const precio = (id, clave) => temporada(id).prices_jpy[clave] ?? base[clave]
const minimo = (clave) => Math.min(...ORDEN.map((id) => precio(id, clave)))

// Foto con srcset; falla en voz alta si falta el archivo (no deja imágenes rotas).
function foto(k, alt, sizes, { eager = false, ancho = [720, 1080, 1920] } = {}) {
  const f = FOTOS[k]
  if (!f) throw new Error(`italiano: sin foto «${k}» en familias-fotos.json`)
  const ws = ancho.filter((w) => f.anchos.includes(w))
  const alto = Math.round((ws.at(-1) * f.h) / f.w)
  const src = ws.map((w) => `/familias/foto/${k}-${w}.webp ${w}w`).join(', ')
  return `<img src="/familias/foto/${k}-${ws[1] ?? ws[0]}.webp" srcset="${src}" sizes="${sizes}" alt="${esc(alt)}" width="${ws.at(-1)}" height="${alto}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`
}

const T = {
  title: 'Guida privata in Giappone in italiano | Tokyo, Kyoto, Osaka, Nara · Tony Kansai Guide',
  desc: 'Viaggi su misura e tour privati in tutto il Giappone, in italiano: Kyoto, Osaka, Nara, Tokyo, Hakone, Alpi giapponesi, Hiroshima. Guide italiane del team Tony Kansai Guide, prezzo unico per gruppo in Kansai. Scrivete direttamente ad Antonio, il coordinatore, su WhatsApp.',
  h1: 'Il Giappone che cercate, spiegato da chi ci vive.',
  sub: 'Tour privati e viaggi su misura in tutto il Giappone, con guide italiane del nostro team. Una guida tutta per voi, un prezzo unico per il gruppo.',
  cta: 'Scrivi ad Antonio su WhatsApp',
  msg: 'Ciao Antonio, ho visto la pagina per viaggiatori italiani di Tony Kansai Guide. / Hello Antonio, I found your page for Italian travellers.\nDate / Dates:\nPersone / People:\nHotel o città / Hotel or city:\nCosa vorremmo vedere / What we would like to see:',
  manifesto: 'Templi dove il tempo rallenta. Maestri artigiani che lavorano come cent’anni fa. Una tavola che cambia a ogni stagione. È questo il Giappone che vi accompagniamo a vedere, da Tokyo a Hiroshima: a piedi, in treno, senza fretta.',
}

// Lo que buscan los viajeros italianos, según lo que se encontró (8-12): cultura/autenticidad,
// cocina, artesanía y arte (Forbes Italia 10-2026; análisis de viajes 2026). No es una encuesta.
const COSE = [
  ['01', 'Arte e templi', 'Kyoto', 'Kyoto è stata la capitale del Giappone per oltre mille anni. Templi, giardini, castelli e quartieri di legno che si percorrono a piedi, con qualcuno che vi spiega cosa state guardando e perché conta. A Nara, il Grande Buddha del Tōdai-ji; a Himeji, il castello bianco.'],
  ['02', 'Artigianato', 'Shokunin', 'In giapponese il maestro artigiano si chiama shokunin: dedica la vita a un solo mestiere. A un italiano suonerà familiare, è lo spirito della bottega. Vi consigliamo botteghe e laboratori da visitare lungo il percorso.'],
  ['03', 'Tavola', 'Washoku', 'La cucina giapponese segue le stagioni. A Osaka si mangia nei mercati e nei locali dove vanno i giapponesi, non dove fanno la fila i turisti. Pasti halal o vegetariani si possono pianificare.'],
  ['04', 'Quiete', 'Giardini e boschi', 'Il bosco di bambù di Arashiyama all’alba, il parco di Nara, i giardini dei templi. Il Giappone ha anche questo: luoghi dove fermarsi, senza fretta e senza folla di gruppo.'],
]

const DOVE = [
  ['Kansai', 'Kyoto, Osaka, Nara, Himeji, Kobe. Il cuore storico del Giappone: tour a giornata con tariffe fisse qui sotto.'],
  ['Tokyo e dintorni', 'Tokyo, Hakone e il Monte Fuji. Preventivo su misura.'],
  ['Alpi giapponesi', 'Takayama, Shirakawa-go e Kanazawa. Preventivo su misura.'],
  ['Hiroshima e Miyajima', 'Il Memoriale della Pace e l’isola sacra, in un giorno da Osaka.'],
]

const FAQ = [
  ['Dove si può andare?', 'In tutto il Giappone, con guide italiane in ogni zona. I tour a giornata in Kansai (Kyoto, Osaka, Nara, Himeji, Kobe, Hiroshima e Miyajima) hanno tariffe fisse per stagione; per Tokyo, Hakone, Monte Fuji, Alpi giapponesi, Kanazawa e viaggi di più giorni Antonio prepara un preventivo su misura.'],
  ['Quanto costa un tour privato?', `In Kansai il prezzo è per gruppo (fino a 6 persone), non a persona. Mezza giornata (4 ore) da ${yen(minimo('half_day_4h'))}, giornata intera (8 ore) da ${yen(minimo('full_day_8h'))}; la data del tour decide la stagione (tabella in questa pagina). Fuori dal Kansai il preventivo è su misura. Gruppi da 7 a 14 persone su richiesta, con supplemento.`],
  ['Che cosa è incluso?', 'Incontro in hotel, percorso, spiegazioni e aiuto con treni, biglietti e pranzo. Sono esclusi i biglietti d’ingresso e il trasporto della guida, che si pagano al momento. I pasti si pagano a parte.'],
  ['In che lingua si svolge il tour?', 'Nel team ci sono guide italiane in tutto il Giappone, preparate e coordinate da Antonio: il tour si svolge in italiano. Se preferite, è possibile anche in spagnolo o in inglese. Antonio, che coordina le prenotazioni, scrive in spagnolo, inglese e giapponese (e catalano): scrivetegli pure in inglese o spagnolo e vi mette in contatto con la vostra guida italiana.'],
  ['Come si prenota e come si paga?', 'Scrivete ad Antonio su WhatsApp con date, numero di persone e hotel. Il tour si paga in contanti, in yen, il giorno stesso, direttamente alla guida; con Wise solo ciò che va prenotato prima (biglietti, trasporti). La cancellazione è gratuita fino a 72 ore prima del tour (7 giorni nel periodo dei ciliegi in fiore).'],
  ['Va bene per genitori anziani o bambini? E per chi mangia halal?', 'Sì. Il percorso viene costruito sui vostri ritmi, con pause e soluzioni di mobilità già verificate. Pasti halal o vegetariani e pause per la preghiera possono essere pianificati durante la giornata.'],
]

// Paneles de ciudades (8-12-2026, efecto del reel «10 website effects»: paneles que se abren al hacer scroll).
const CITTA = [
  ['kioto', 'Kyoto', 'Mille anni da capitale', 'Il tempio di Kiyomizu-dera in autunno'],
  ['osaka', 'Osaka', 'Il castello, i mercati, la cucina di strada', 'Il castello di Osaka e il suo fossato'],
  ['nara', 'Nara', 'Il Grande Buddha e i cervi', 'Cervi davanti al Tōdai-ji di Nara'],
  ['himeji', 'Himeji', 'Il castello bianco, patrimonio UNESCO', 'Il castello di Himeji'],
  ['miyajima', 'Hiroshima', 'Il torii nel mare di Miyajima', 'Il grande torii di Itsukushima a Miyajima'],
]

const TEMPORADAS = {
  sakura: ['Ciliegi in fiore', '1 mar – 25 apr'],
  normal: ['Stagione normale', '26 apr – 19 ott'],
  otono: ['Autunno', '20 ott – 12 dic'],
  invierno: ['Inverno', '13 dic – 28 feb'],
}
const FILAS = [
  ['kyoto_short_tour_2h', 'Tour breve a Kyoto', '2 ore', false],
  ['half_day_4h', 'Mezza giornata', '4 ore', false],
  ['full_day_8h', 'Giornata intera', '8 ore', false],
  ['long_day_trip_from', 'Gita lunga', 'Hiroshima, Koyasan, Kumano…', true],
]

const CSS = `
:root{--carta:#f4efe4;--carta2:#ebe3d2;--sumi:#15130f;--tenue:#6a6154;--linea:rgba(21,19,15,.18);--shu:#b3321d;
--serif:'Bodoni Moda','Didot','Bodoni 72',Georgia,serif;--sans:'Hanken Grotesk',system-ui,-apple-system,'Segoe UI',sans-serif}
*{box-sizing:border-box}
html{background:var(--carta);-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;color:var(--sumi);font-family:var(--sans);font-size:18px;line-height:1.65}
a{color:inherit}
a:focus-visible,summary:focus-visible{outline:2px solid var(--shu);outline-offset:3px;border-radius:3px}
.cab{position:absolute;z-index:5;inset:0 0 auto 0;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:22px clamp(20px,5vw,64px)}
.cab a{text-decoration:none}
.marca{font-family:var(--serif);font-weight:600;font-size:20px}
.cab .mini{font-size:15px;font-weight:600;border:1px solid var(--sumi);border-radius:999px;padding:9px 18px;transition:background .2s,color .2s}
.cab .mini:hover{background:var(--sumi);color:var(--carta)}
.eroe{position:relative;min-height:100vh;min-height:100svh;display:flex;align-items:flex-end;overflow:hidden;background:var(--carta2)}
.seta{position:absolute;inset:0}
.leone{display:block;width:clamp(104px,11vw,148px);height:auto;border-radius:18px;margin:0 0 22px}
.eroe .dentro{position:relative;z-index:2;width:100%;padding:120px clamp(20px,5vw,64px) clamp(36px,7vh,72px)}
.et{margin:0 0 20px;font-size:13px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--shu)}
h1,.titolo{margin:0;max-width:11.5em;font-family:var(--serif);font-weight:500;font-size:clamp(46px,8.6vw,132px);line-height:.96;letter-spacing:-.025em;text-wrap:balance}
.sub{margin:26px 0 30px;max-width:34em;font-size:clamp(18px,1.55vw,22px);color:#2a261f}
.btn{display:inline-flex;align-items:center;gap:12px;min-height:60px;padding:0 32px;border-radius:999px;background:var(--sumi);color:var(--carta);font-weight:700;font-size:17px;text-decoration:none;transition:background .2s,transform .2s}
.btn:hover{background:var(--shu);transform:translateY(-2px)}
.btn svg{width:24px;height:24px;flex:none}
.btn.chiaro{background:var(--carta);color:var(--sumi)}.btn.chiaro:hover{background:#fff;color:var(--shu)}
.num{display:block;margin-top:16px;font-size:16px;font-weight:600}
.num small{display:block;font-weight:500;font-size:14px;color:#3a342b;margin-top:2px}
main section{padding:clamp(72px,10vw,140px) clamp(20px,5vw,64px)}
.larg{max-width:1100px;margin:0 auto}
.manifesto{padding-block:clamp(90px,13vw,190px)!important}
.manifesto .scroll-reveal{margin:0}
.manifesto .scroll-reveal-text{font-family:var(--serif);font-weight:500;font-size:clamp(30px,4.6vw,66px);line-height:1.18;letter-spacing:-.02em}
.scroll-reveal-word,.scroll-reveal-piece{display:inline-block}
.manifesto p.fb{margin:0;font-family:var(--serif);font-weight:500;font-size:clamp(30px,4.6vw,66px);line-height:1.18;letter-spacing:-.02em}
.striscia{margin:0;padding:0!important}
.quadro{position:relative;background:var(--carta)}
.quadro canvas{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .6s}
.ascii.pronto canvas{opacity:1}
.citta{padding:0!important;background:var(--sumi);color:var(--carta)}
.citta .testa{padding:clamp(72px,9vw,130px) clamp(20px,5vw,64px) clamp(24px,3vw,40px)}
.citta h2{margin:0;max-width:12em;color:var(--carta)}
.citta .et{color:#e98c75}
.pannelli{display:flex;gap:6px;height:100vh;height:100svh;padding:clamp(10px,1.4vw,18px)}
.pan{position:relative;flex:1 1 0;min-width:0;min-height:0;margin:0;overflow:hidden;border-radius:16px;background:#2a261f}
.pan:first-child{flex-grow:5}
.pan img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.12);transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}
.pan.aperto img,.pannelli:not(.vivo) .pan img{transform:scale(1)}
.pan::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(21,19,15,0) 40%,rgba(21,19,15,.72) 100%)}
.pan figcaption{position:absolute;z-index:2;left:clamp(14px,2vw,28px);right:clamp(14px,2vw,28px);bottom:clamp(14px,2.4vw,30px)}
.pan .nome{display:block;font-family:var(--serif);font-weight:500;font-size:clamp(44px,7vw,112px);line-height:.92;letter-spacing:-.02em;white-space:nowrap}
.pan .motto{display:block;margin-top:10px;font-size:clamp(15px,1.3vw,18px);font-weight:600;white-space:nowrap;opacity:0;transform:translateY(10px);transition:opacity .5s,transform .5s}
.pan.aperto .motto,.pannelli:not(.vivo) .motto{opacity:1;transform:none}
.pan .k{display:block;margin-bottom:6px;font-size:12px;font-weight:700;letter-spacing:.18em;color:#e98c75}
.crediti{padding:0 clamp(20px,5vw,64px) 22px;font-size:12px;color:#9d927f}
.crediti a{color:#cfc5b2}
.striscia img{display:block;width:100%;height:clamp(260px,46vw,640px);object-fit:cover}
.striscia figcaption{padding:10px clamp(20px,5vw,64px);font-size:12.5px;color:var(--tenue)}
h2{margin:0 0 .6em;font-family:var(--serif);font-weight:500;font-size:clamp(34px,5vw,64px);line-height:1.03;letter-spacing:-.02em}
.riga{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.4fr);gap:clamp(20px,5vw,72px);padding:clamp(28px,4vw,48px) 0;border-top:1px solid var(--linea)}
.riga:last-child{border-bottom:1px solid var(--linea)}
.riga .n{font-size:14px;font-weight:700;color:var(--shu);letter-spacing:.1em}
.riga h3{margin:6px 0 0;font-family:var(--serif);font-weight:500;font-size:clamp(30px,3.6vw,50px);line-height:1.05}
.riga.dove{padding:clamp(18px,2.4vw,28px) 0}.riga.dove h3{font-size:clamp(26px,2.8vw,38px)}
.riga .jp{display:block;margin-top:8px;font-size:14px;font-style:italic;color:var(--tenue)}
.riga p{margin:0;color:#3a342b;max-width:34em}
.prezzi{background:var(--carta2)}
.lista{margin:clamp(24px,3vw,40px) 0 0;padding:0;list-style:none;border-top:1px solid var(--linea)}
.lista li{display:flex;justify-content:space-between;gap:20px;align-items:baseline;padding:20px 0;border-bottom:1px solid var(--linea);font-size:clamp(18px,1.8vw,24px)}
.lista small{display:block;font-size:14px;color:var(--tenue)}
.lista .yen{font-family:var(--serif);font-weight:500;font-size:clamp(24px,2.6vw,36px);white-space:nowrap}
.oggi-riga{margin:clamp(20px,3vw,32px) 0;font-size:clamp(18px,1.6vw,22px);max-width:40em}
.stagioni{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.altre{grid-column:1/-1;margin:14px 0 0;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--tenue)}
.stag{background:var(--carta);border:1px solid var(--linea);border-radius:14px;padding:18px 18px 16px}
.stag h3{margin:0;font-family:var(--serif);font-weight:500;font-size:22px;line-height:1.1}
.stag .date{margin:2px 0 10px;font-size:13px;color:var(--tenue)}
.stag dl{margin:0}.stag dl>div{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:7px 0;border-top:1px solid var(--linea)}
.stag dt{font-size:14px;font-weight:600}.stag dt small{display:none}
.stag dd{margin:0}.stag dd .yen{font-family:var(--serif);font-weight:500;font-size:22px;white-space:nowrap}
.stag dd em{font-size:13px;font-style:normal;color:var(--tenue);margin-right:2px}
.stag .breve{margin:8px 0 0;font-size:13px;color:var(--tenue)}
.stag.attiva{grid-column:1/-1;order:-1;background:var(--sumi);color:var(--carta);border-color:var(--sumi);border-radius:22px;padding:clamp(26px,4vw,56px)}
.stag.attiva h3{font-size:clamp(34px,5vw,66px)}
.stag.attiva h3::after{content:'Il vostro periodo';display:block;margin-top:10px;font-family:var(--sans);font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#e98c75}
.stag.attiva .date{margin:10px 0 clamp(18px,3vw,36px);font-size:clamp(16px,1.6vw,20px);color:#cfc5b2}
.stag.attiva dl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(14px,2.4vw,40px)}
.stag.attiva dl>div{display:block;padding:18px 0 0;border-top:1px solid rgba(244,239,228,.28)}
.stag.attiva dt{font-size:clamp(16px,1.5vw,20px)}.stag.attiva dt small{display:inline;margin-left:8px;font-weight:400;color:#cfc5b2}
.stag.attiva dd{margin-top:6px}.stag.attiva dd .yen{font-size:clamp(34px,4.5vw,66px);line-height:1.05}
.stag.attiva dd em{font-size:clamp(16px,1.6vw,22px);color:#cfc5b2}
.stag.attiva .breve{margin-top:clamp(18px,3vw,32px);font-size:clamp(15px,1.4vw,18px);color:#cfc5b2}
.piccolo{margin:18px 0 0;max-width:56em;font-size:15px;color:var(--tenue)}
details.tab{margin-top:22px}
details.tab summary{cursor:pointer;font-weight:700;font-size:16px;color:var(--shu)}
.tabella{margin-top:16px;overflow-x:auto}
table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;min-width:560px;font-size:16px}
th,td{padding:14px 8px;text-align:right;border-bottom:1px solid var(--linea);white-space:nowrap}
th:first-child{text-align:left;padding-left:0;white-space:normal}
thead th{font-size:14px;vertical-align:bottom}
table small{display:block;font-weight:400;font-size:12.5px;color:var(--tenue)}
td.oggi,th.oggi{color:var(--shu)}
.contatto{background:var(--sumi);color:var(--carta);text-align:center}
.contatto h2{margin-inline:auto;max-width:11em}
.contatto p{margin:0 auto 30px;max-width:30em;color:#d8cfbd}
.contatto .num{color:var(--carta)}.contatto .num small{color:#b8ad98}
.contatto ul{display:inline-block;margin:0 0 32px;padding:0;list-style:none;text-align:left;color:#d8cfbd;font-size:16px}
.contatto li::before{content:'→ ';color:#e98c75}
.faq h2{font-size:clamp(30px,4vw,52px)}
details.q{border-top:1px solid var(--linea);padding:18px 0}
details.q:last-of-type{border-bottom:1px solid var(--linea)}
details.q summary{cursor:pointer;font-family:var(--serif);font-size:clamp(20px,2vw,27px);font-weight:500;list-style:none}
details.q summary::-webkit-details-marker{display:none}
details.q summary::after{content:'+';float:right;color:var(--shu)}
details.q[open] summary::after{content:'–'}
details.q p{margin:.7em 0 0;color:#3a342b;max-width:46em}
footer{padding:34px clamp(20px,5vw,64px) 120px;font-size:13px;color:var(--tenue);display:grid;gap:8px}
footer a{color:var(--sumi)}
.barra{position:fixed;z-index:9;left:12px;right:12px;bottom:12px;display:none}
.barra .btn{width:100%;justify-content:center;box-shadow:0 10px 30px rgba(0,0,0,.28)}
.fuori .barra{display:block}
@media (min-width:821px){.fuori .barra{left:auto;right:20px;width:auto}.barra .btn{width:auto}}
@media (max-width:820px){
 .pannelli{flex-direction:column;gap:5px}
 .pan .nome{font-size:clamp(38px,11vw,64px)}
 .pan .motto{white-space:normal}
 .pan .nome{transition:font-size .4s}
 .pannelli.vivo .pan:not(.aperto) .nome{font-size:30px}
 .pannelli.vivo .pan:not(.aperto) .k{display:none}
 .pannelli.vivo .pan:not(.aperto) figcaption{bottom:12px}
 .stagioni{grid-template-columns:1fr}
 .stag.attiva dl{grid-template-columns:1fr}
 body{font-size:17px}
 .riga{grid-template-columns:1fr;gap:12px}
 .btn{width:100%;justify-content:center}
 .cab .mini{display:none}
}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.btn{transition:none}.pannelli{height:auto;flex-direction:column}.pan{flex:none!important;height:46vh}.pan img{transform:none!important}.pan .motto{opacity:1;transform:none}}
`

const ICONO_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.26.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.4-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24Zm-3.5 4.43c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.16 1.76 2.67 4.25 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43l-.48-.01Z"/></svg>'

const soloTesto = (h) => h.replace(/<[^>]+>/g, '')
const NUMERO = `<span class="num" dir="ltr">WhatsApp ${WA_VISIBLE}<small>Antonio scrive in spagnolo, inglese e giapponese · i tour, in italiano</small></span>`

function pagina() {
  const wa = `https://wa.me/${WA_NUMERO}?text=${encodeURIComponent(T.msg)}`
  // Una tarjeta por temporada, precios en grande; la que corresponde a la fecha se resalta (script al final).
  const tarjeta = (id) => `<article class="stag${id === TEMPORADA_HOY ? ' attiva' : ''}" data-t="${id}"><h3>${esc(TEMPORADAS[id][0])}</h3><p class="date">${esc(TEMPORADAS[id][1])}</p><dl>${[['half_day_4h', 'Mezza giornata', '4 ore', false], ['full_day_8h', 'Giornata intera', '8 ore', false], ['long_day_trip_from', 'Gita lunga', 'Hiroshima, Koyasan…', true]].map(([c, n, d, da]) => `<div><dt>${esc(n)}<small>${esc(d)}</small></dt><dd>${da ? '<em>da</em> ' : ''}${yen(precio(id, c))}</dd></div>`).join('')}</dl><p class="breve">Tour breve a Kyoto (2 ore): ${yen(precio(id, 'kyoto_short_tour_2h'))}</p></article>`
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Person', '@id': `${URL_PAGINA}#antonio`, name: 'Antonio', jobTitle: 'Coordinatore di viaggi in Giappone', knowsLanguage: ['es', 'en', 'ja', 'ca'], worksFor: { '@type': 'LocalBusiness', '@id': `${BASE}/#negocio`, name: 'Tony Kansai Guide' }, sameAs: [`${BASE}/familias/`], contactPoint: { '@type': 'ContactPoint', telephone: `+${WA_NUMERO}`, contactType: 'customer service', availableLanguage: ['Spanish', 'English', 'Japanese', 'Catalan'] } },
      { '@type': 'Service', name: 'Guida privata in italiano in tutto il Giappone (Kyoto, Osaka, Nara, Tokyo, Hakone, Alpi giapponesi, Hiroshima)', description: T.desc, inLanguage: 'it', availableLanguage: ['Italian', 'Spanish', 'English'], url: URL_PAGINA, provider: { '@id': `${URL_PAGINA}#antonio` }, areaServed: ['Japan', 'Kyoto', 'Osaka', 'Nara', 'Kobe', 'Himeji', 'Hiroshima', 'Tokyo', 'Hakone', 'Takayama', 'Kanazawa'],
        offers: [['kyoto_short_tour_2h', 'Tour breve a Kyoto (2 ore)'], ['half_day_4h', 'Mezza giornata (4 ore)'], ['full_day_8h', 'Giornata intera (8 ore)']].map(([c, n]) => ({ '@type': 'AggregateOffer', name: n, priceCurrency: 'JPY', lowPrice: minimo(c), highPrice: Math.max(...ORDEN.map((id) => precio(id, c))) })) },
      { '@type': 'FAQPage', inLanguage: 'it', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: soloTesto(a) } })) },
    ],
  }
  const credito = (ks) => ks.map((k) => `<a href="${esc(FOTOS[k].kaynak)}" rel="nofollow">${esc(FOTOS[k].autor)}</a> (${esc(FOTOS[k].lisans)})`).join(' · ')
  const creditos = credito(['fushimi'])
  const creditiCitta = credito(CITTA.map((c) => c[0]))
  return `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(T.title)}</title>
<meta name="description" content="${esc(T.desc)}">
<link rel="canonical" href="${URL_PAGINA}">
<link rel="alternate" hreflang="it" href="${URL_PAGINA}">
<meta property="og:type" content="website">
<meta property="og:locale" content="it_IT">
<meta property="og:title" content="${esc(T.title)}">
<meta property="og:description" content="${esc(T.desc)}">
<meta property="og:url" content="${URL_PAGINA}">
<meta property="og:image" content="${BASE}/familias/foto/fushimi-1920.webp">
<meta name="theme-color" content="#f4efe4">
<link rel="icon" href="/marcas/guide-italiane-icono.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,500;6..96,600&family=Hanken+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>${CSS}</style>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body data-estatica="italiano">
<header class="cab">
<a class="marca" href="/">Tony Kansai Guide</a>
<a class="mini" href="${wa}" data-wa>Scrivi ad Antonio</a>
</header>
<main>
<section class="eroe" data-eroe style="padding:0">
<div class="seta" data-silk aria-hidden="true"></div>
<div class="dentro">
<img class="leone" src="/marcas/guide-italiane.webp" alt="" width="320" height="320">
<p class="et">Tutto il Giappone · Kyoto · Osaka · Tokyo · Hiroshima</p>
<div data-split data-text="${esc(T.h1)}"><h1>${esc(T.h1)}</h1></div>
<p class="sub">${esc(T.sub)}</p>
<a class="btn" href="${wa}" data-wa>${ICONO_WA}${esc(T.cta)}</a>
${NUMERO}
</div>
</section>

<section class="manifesto"><div class="larg">
<div data-reveal data-text="${esc(T.manifesto)}"><p class="fb">${esc(T.manifesto)}</p></div>
</div></section>

<figure class="striscia ascii" data-ascii data-src="/familias/foto/fushimi-1080.webp"><div class="quadro">${foto('fushimi', 'Il sentiero dei torii di Fushimi Inari a Kyoto', '100vw')}<canvas aria-hidden="true"></canvas></div><figcaption>Foto: ${creditos}</figcaption></figure>

<section><div class="larg">
<h2>In tutto il Giappone, non solo a Kyoto.</h2>
<p class="piccolo" style="margin:0 0 clamp(20px,3vw,36px)">Antonio organizza il viaggio dove volete andare, e in ogni zona avete una guida italiana del nostro team.</p>
${DOVE.map(([t, p]) => `<div class="riga dove"><div><h3>${esc(t)}</h3></div><p>${esc(p)}</p></div>`).join('\n')}
</div></section>

<section><div class="larg">
<h2>Quello che cercate, in quattro parole.</h2>
${COSE.map(([n, t, jp, p]) => `<div class="riga"><div><span class="n">${n}</span><h3>${esc(t)}</h3><span class="jp">${esc(jp)}</span></div><p>${esc(p)}</p></div>`).join('\n')}
</div></section>

<section class="citta" data-citta aria-label="Le città dei nostri tour">
<div class="testa"><p class="et">Cinque città, una guida tutta per voi</p><h2>Dove vi accompagniamo.</h2></div>
<div class="pannelli">
${CITTA.map(([k, nome, motto, alt], i) => `<figure class="pan${i === 0 ? ' aperto' : ''}">${foto(k, alt, '(max-width:820px) 100vw, 60vw')}<figcaption><span class="k">0${i + 1}</span><span class="nome">${esc(nome)}</span><span class="motto">${esc(motto)}</span></figcaption></figure>`).join('\n')}
</div>
<p class="crediti">Foto: ${creditiCitta}</p>
</section>

<section class="prezzi" id="tariffe"><div class="larg">
<h2>Quanto costa in Kansai</h2>
<p class="piccolo" style="margin:0">Per gruppo privato fino a 6 persone, non a persona. In yen giapponesi. Il prezzo dipende dalla data del tour. Fuori dal Kansai, preventivo su misura di Antonio.</p>
<p class="oggi-riga" id="oggi">Oggi è <strong id="oggi-data">${new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', timeZone: 'Asia/Tokyo' }).format(hoyJP)}</strong>: in grande, la stagione in corso (<strong id="oggi-stag">${esc(TEMPORADAS[TEMPORADA_HOY][0])}</strong>). Le altre sono qui sotto, in piccolo.</p>
<div class="stagioni">
<p class="altre">Le altre stagioni</p>
${ORDEN.map(tarjeta).join('\n')}
</div>
<p class="piccolo"><strong>Capodanno (28 dicembre – 4 gennaio):</strong> in questi giorni la tariffa viene confermata da Antonio prima della prenotazione.</p>
<p class="piccolo">Biglietti d’ingresso, trasporto della guida e pasti si pagano a parte, al momento. Gruppi da 7 a 14 persone su richiesta. La data del tour decide la stagione; la conferma è sempre scritta.</p>
</div></section>

<section class="contatto" id="contatto"><div class="larg">
<h2>Scrivete direttamente ad Antonio.</h2>
<p>Antonio è il coordinatore dei viaggi del team: vive in Giappone da 4 anni e prepara le nostre guide italiane, presenti in tutto il Giappone, e vi mette in contatto con quella giusta per il vostro gruppo.</p>
<ul><li>le date del viaggio</li><li>quante persone siete</li><li>l’hotel o la città</li><li>cosa vi piacerebbe vedere</li></ul><br>
<a class="btn chiaro" href="${wa}" data-wa>${ICONO_WA}${esc(T.cta)}</a>
${NUMERO}
</div></section>

<section class="faq"><div class="larg">
<h2>Domande frequenti</h2>
${FAQ.map(([q, a]) => `<details class="q"><summary>${esc(q)}</summary><p>${a}</p></details>`).join('\n')}
</div></section>
</main>
<footer>
<span><a href="/">Tony Kansai Guide</a> · Altre lingue: <a href="/familias/" hreflang="es" lang="es">Español</a> · <a href="/en/" hreflang="en" lang="en">English</a></span>
<span>Effetti: React Bits (MIT + Commons Clause), © David Haz · GSAP.</span>
</footer>
<div class="barra"><a class="btn" href="${wa}" data-wa>${ICONO_WA}${esc(T.cta)}</a></div>
<script>
// Barra de WhatsApp fija fuera del hero y del bloque de contacto, y temporada de HOY (fecha del visitante) en grande; el build diario de las 06:00 JST ya la deja puesta.
(function(){var h=document.querySelector('[data-eroe]');
var c=document.getElementById('contatto'),z=document.querySelector('[data-citta]'),v={h:1,c:0,z:0};function r(){document.documentElement.classList.toggle('fuori',!v.h&&!v.c&&!v.z)}
if('IntersectionObserver'in window){[[h,'h'],[c,'c'],[z,'z']].forEach(function(p){if(p[0])new IntersectionObserver(function(x){v[p[1]]=x[0].isIntersecting?1:0;r()}).observe(p[0])})}
var NOMI={sakura:'Ciliegi in fiore',normal:'Stagione normale',otono:'Autunno',invierno:'Inverno'};
function st(n){return n>=301&&n<=425?'sakura':n>=1020&&n<=1212?'otono':(n>=1213||n<=229)?'invierno':'normal'}
var o=new Date(),t=st((o.getMonth()+1)*100+o.getDate());
document.querySelectorAll('.stag').forEach(function(c){c.classList.toggle('attiva',c.getAttribute('data-t')===t)});
try{document.getElementById('oggi-data').textContent=new Intl.DateTimeFormat('it-IT',{day:'numeric',month:'long'}).format(o)}catch(e){}
document.getElementById('oggi-stag').textContent=NOMI[t]
})()
</script>
<script src="/it/italiano.js" defer></script>
</body>
</html>
`
}

function escribir() {
  const dir = join(root, 'public', RUTA_ITALIANO)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), pagina())
  console.log(`italiano: 1 página (${RUTA_ITALIANO}) · modificado ${MODIFICADO}`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) escribir()
