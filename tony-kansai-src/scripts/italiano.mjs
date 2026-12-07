#!/usr/bin/env node
// Página para viajeros italianos (8-12-2026, pedido de Tony): /it/guida-privata-giappone-kansai/
// El contacto es Antonio (coordinador), WhatsApp +81 70-9050-8554 (el mismo de /familias/).
// Datos que constan: Antonio habla español, japonés, inglés y catalán; NO consta que hable
// italiano ni que el equipo tenga guía en italiano → la página lo dice con honestidad
// (guía en español/inglés) y NO promete italiano. Precios = public/prices.json (fuente única).
// Estilo propio (papel marfil + serif editorial + foto grande), distinto de Josef/Ferhat.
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
const yen = (n) => `<span class="yen">¥${n.toLocaleString('en-US')}</span>`
const ORDEN = ['sakura', 'normal', 'otono', 'invierno']
const base = PRECIOS.base_prices_jpy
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
  title: 'Guida privata in Giappone per italiani | Kyoto, Osaka, Nara · Tony Kansai Guide',
  desc: 'Tour privati a Kyoto, Osaka, Nara, Himeji e Hiroshima con guide professionali del team Tony Kansai Guide. Prezzo unico per gruppo (fino a 6 persone), tariffe per stagione online, prenotazione diretta su WhatsApp con Antonio.',
  h1: 'Il Giappone, senza fretta e senza folla di gruppo.',
  sub: 'Tour privati a Kyoto, Osaka, Nara, Himeji e Hiroshima, con una guida professionale tutta per voi. Prezzo unico per il gruppo, non a persona.',
  cta: 'Scrivi ad Antonio su WhatsApp',
  nota: `Il tour breve a Kyoto (2 ore) parte da ${yen(base.kyoto_short_tour_2h)} per il gruppo`,
  msg: 'Ciao Antonio, ho visto la pagina per viaggiatori italiani di Tony Kansai Guide. / Hello Antonio, I found your page for Italian travellers.\nDate / Dates:\nPersone / People:\nHotel o città / Hotel or city:\nCosa vorremmo vedere / What we would like to see:',
}

const TEMA = [
  { k: 'kioto', et: 'Arte e storia', h: 'Mille anni di capitale imperiale', p: 'Kyoto è stata la capitale del Giappone per oltre mille anni: templi, giardini, castelli e quartieri di legno che ancora si percorrono a piedi. La guida vi spiega cosa state guardando e perché conta.' },
  { k: 'nara', et: 'Spiritualità', h: 'Nara e il Grande Buddha', p: 'A mezz’ora di treno da Kyoto, il Tōdai-ji custodisce una delle più grandi statue di Buddha in bronzo del mondo. Poi il parco, tra cervi e lanterne di pietra, senza correre.' },
  { k: 'himeji', et: 'Castelli', h: 'Himeji, il castello bianco', p: 'Il castello di Himeji, detto «dell’Airone bianco», è tra i meglio conservati del Giappone. Si visita in giornata da Osaka, anche in combinazione con Kobe.' },
  { k: 'osaka', et: 'Cucina e città', h: 'Osaka, castello e buona tavola', p: 'Mercati, street food, okonomiyaki, ramen e carne di Kobe. Possiamo pianificare pasti halal o vegetariani e dirvi dove mangiare davvero bene, non dove fanno la fila i turisti.' },
]

const ITINERARI = [
  ['Kyoto in 3 giorni', ['Giorno 1: Arashiyama (foresta di bambù), Kinkaku-ji (Padiglione d’Oro) e Ginkaku-ji (Padiglione d’Argento)', 'Giorno 2: Kiyomizu-dera e il quartiere di Gion', 'Giorno 3: Fushimi Inari al mattino presto e poi Nara']],
  ['Osaka e Himeji', ['Osaka: castello, Dotonbori, Shinsekai e i quartieri del cibo', 'Himeji: il castello e il giardino Koko-en, in giornata']],
  ['Hiroshima e Miyajima in un giorno', ['Il Memoriale della Pace e il Museo, poi il traghetto per l’isola di Miyajima e il torii nel mare']],
]

const FAQ = [
  ['Quanto costa un tour privato?', `Il prezzo è per gruppo (fino a 6 persone), non a persona. Mezza giornata (4 ore) da ${yen(minimo('half_day_4h'))}, giornata intera (8 ore) da ${yen(minimo('full_day_8h'))}; la data del tour decide la stagione. Gruppi da 7 a 14 persone su richiesta, con supplemento.`],
  ['Che cosa è incluso?', 'Incontro in hotel, percorso, spiegazioni e aiuto con treni, biglietti e pranzo. Sono esclusi i biglietti d’ingresso e il trasporto della guida, che si pagano al momento. I pasti si pagano a parte.'],
  ['In che lingua si svolge il tour?', 'Le guide e Antonio lavorano in spagnolo, inglese e giapponese (Antonio parla anche catalano). Al momento non garantiamo una guida in italiano: se l’inglese o lo spagnolo vanno bene al vostro gruppo, scriveteci; altrimenti vi diciamo subito con onestà cosa è possibile.'],
  ['Come si prenota e come si paga?', 'Scrivete ad Antonio su WhatsApp con date, numero di persone e hotel. Il pagamento avviene con Wise, Revolut o in contanti in yen; i dettagli dell’acconto vengono concordati per iscritto, senza pagare nulla alla richiesta.'],
  ['Posso cancellare?', 'Sì: la cancellazione è gratuita fino a 72 ore prima del tour (7 giorni nel periodo dei ciliegi in fiore).'],
  ['Va bene per genitori anziani o bambini?', 'Sì. Il percorso viene costruito sui vostri ritmi, con pause e soluzioni di mobilità già verificate.'],
  ['Possiamo mangiare halal o vegetariano?', 'Sì, pasti halal o vegetariani e pause per la preghiera possono essere pianificati durante la giornata.'],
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
  ['long_day_trip_from', 'Gita lunga', 'Koyasan, Amanohashidate, Kumano…', true],
]

const CSS = `
:root{--carta:#f6f1e7;--carta2:#ece4d4;--inchiostro:#1d1a16;--tenue:#6f665a;--linea:rgba(29,26,22,.16);--terra:#a9402a;--terra2:#c9573c;
--serif:'Fraunces','Iowan Old Style','Palatino Linotype',Georgia,serif;--sans:'Inter',system-ui,-apple-system,'Segoe UI',sans-serif}
*{box-sizing:border-box}
html{background:var(--carta);-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;color:var(--inchiostro);font-family:var(--sans);font-size:17px;line-height:1.65}
a{color:inherit}
a:focus-visible{outline:2px solid var(--terra);outline-offset:3px;border-radius:3px}
.cab{position:absolute;z-index:5;inset:0 0 auto 0;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:20px clamp(20px,5vw,64px);color:#fff;font-size:15px}
.cab a{text-decoration:none}
.cab .marca{font-family:var(--serif);font-weight:600;font-size:19px;letter-spacing:-.01em}
.cab nav{display:flex;gap:clamp(14px,2.6vw,32px)}
.cab nav a{opacity:.88}.cab nav a:hover{opacity:1}
.eroe{position:relative;min-height:100vh;min-height:100svh;display:flex;align-items:flex-end;color:#fff;background:#1d1a16;overflow:hidden}
.eroe img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 60%}
.eroe::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,15,10,.45) 0%,rgba(20,15,10,.12) 35%,rgba(20,15,10,.82) 100%)}
.eroe .dentro{position:relative;z-index:2;width:100%;padding:0 clamp(20px,5vw,64px) clamp(40px,8vh,88px)}
.et{margin:0 0 18px;font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#f3c9a8}
h1{margin:0;max-width:13em;font-family:var(--serif);font-weight:600;font-size:clamp(44px,8.4vw,128px);line-height:.98;letter-spacing:-.035em;text-wrap:balance}
.sub{margin:26px 0 30px;max-width:36em;font-size:clamp(17px,1.5vw,21px);color:#f1ebe0}
.btn{display:inline-flex;align-items:center;gap:12px;min-height:56px;padding:0 28px;border-radius:999px;background:var(--terra);color:#fff;font-weight:600;font-size:16px;text-decoration:none;transition:background .2s,transform .2s}
.btn:hover{background:var(--terra2);transform:translateY(-2px)}
.btn svg{width:22px;height:22px;flex:none}
.btn.chiaro{background:#fff;color:var(--inchiostro)}.btn.chiaro:hover{background:var(--carta)}
.nota{margin:16px 0 0;font-size:14px;color:#e6dccb}
main section{padding:clamp(72px,10vw,140px) clamp(20px,5vw,64px)}
.larg{max-width:1180px;margin:0 auto}
h2{margin:0 0 .5em;font-family:var(--serif);font-weight:600;font-size:clamp(34px,5vw,68px);line-height:1.03;letter-spacing:-.03em;text-wrap:balance}
.lead{max-width:40em;color:var(--tenue);font-size:clamp(17px,1.4vw,20px);margin:0}
.griglia{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(20px,3vw,40px);margin-top:clamp(36px,5vw,64px)}
.scheda{margin:0}
.scheda img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:4px}
.scheda .et{color:var(--terra);margin:18px 0 8px}
.scheda h3{margin:0 0 .35em;font-family:var(--serif);font-weight:600;font-size:clamp(24px,2.4vw,32px);line-height:1.12}
.scheda p{margin:0;color:var(--tenue)}
.carta2{background:var(--carta2)}
.itin{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(20px,3vw,44px);margin-top:clamp(32px,4vw,56px)}
.itin article{border-top:2px solid var(--inchiostro);padding-top:18px}
.itin h3{margin:0 0 .6em;font-family:var(--serif);font-size:24px;font-weight:600}
.itin ul{margin:0;padding-left:1.1em;color:var(--tenue)}.itin li{margin:.5em 0}
.tabella{margin-top:clamp(28px,4vw,48px);border-top:1px solid var(--linea);overflow-x:auto}
table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;min-width:560px}
th,td{padding:18px 10px;text-align:right;border-bottom:1px solid var(--linea);white-space:nowrap}
th:first-child{text-align:left;padding-left:0;white-space:normal}
thead th{font-weight:600;font-size:14px;vertical-align:bottom}
small{display:block;font-weight:400;font-size:12.5px;color:var(--tenue);margin-top:3px}
tbody th{font-weight:600}
td.oggi,th.oggi{color:var(--terra)}
.piccolo{margin:22px 0 0;max-width:60em;font-size:15px;color:var(--tenue)}
.antonio{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:clamp(28px,5vw,80px);align-items:center}
.antonio p{color:var(--tenue);max-width:32em}
.antonio .num{display:block;margin-top:16px;font-size:15px;color:var(--tenue)}
.passi{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(20px,3vw,44px);margin:clamp(28px,4vw,52px) 0 0;padding:0;list-style:none;counter-reset:p}
.passi li{counter-increment:p;border-top:1px solid var(--linea);padding-top:20px}
.passi li::before{content:'0' counter(p);display:block;font-family:var(--serif);font-size:15px;color:var(--terra);margin-bottom:12px}
.passi h3{margin:0 0 .35em;font-family:var(--serif);font-size:23px;font-weight:600}
.passi p{margin:0;color:var(--tenue)}
details{border-top:1px solid var(--linea);padding:18px 0}
details:last-of-type{border-bottom:1px solid var(--linea)}
summary{cursor:pointer;font-family:var(--serif);font-size:clamp(20px,2vw,26px);font-weight:600;list-style:none}
summary::-webkit-details-marker{display:none}
summary::after{content:'+';float:right;color:var(--terra)}
details[open] summary::after{content:'–'}
details p{margin:.7em 0 0;color:var(--tenue);max-width:46em}
.chiusura{text-align:center;background:var(--inchiostro);color:#fff}
.chiusura h2{margin-inline:auto;max-width:12em}
.chiusura p{margin:0 auto 28px;color:#d9d0c1;max-width:30em}
.chiusura .num{display:block;margin-top:16px;font-size:15px;color:#bdb3a2}
footer{padding:34px clamp(20px,5vw,64px) 110px;font-size:13px;color:var(--tenue);display:grid;gap:8px}
footer a{color:var(--inchiostro)}
.flota{position:fixed;z-index:9;right:16px;bottom:16px;display:none;align-items:center;justify-content:center;width:58px;height:58px;border-radius:50%;background:#25d366;color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.35)}
.flota svg{width:30px;height:30px}.fuori .flota{display:flex}
.js .rev{opacity:0;transform:translateY(22px);transition:opacity .8s ease,transform .8s ease}
.js .rev.vis{opacity:1;transform:none}
@media (max-width:820px){
 body{font-size:16px}
 .cab nav a.s2{display:none}
 .griglia,.itin,.passi,.antonio{grid-template-columns:1fr}
 .btn{width:100%;justify-content:center}
}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.js .rev{opacity:1;transform:none;transition:none}.btn{transition:none}}
`

const ICONO_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.26.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.4-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24Zm-3.5 4.43c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.16 1.76 2.67 4.25 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43l-.48-.01Z"/></svg>'

const soloTesto = (h) => h.replace(/<[^>]+>/g, '')

function pagina() {
  const wa = `https://wa.me/${WA_NUMERO}?text=${encodeURIComponent(T.msg)}`
  const fila = ([clave, nome, det, desde]) => `<tr><th scope="row">${esc(nome)}<small>${esc(det)}</small></th>${ORDEN.map((id) => `<td data-t="${id}">${desde ? 'da ' : ''}${yen(precio(id, clave))}</td>`).join('')}</tr>`
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Person', '@id': `${URL_PAGINA}#antonio`, name: 'Antonio', jobTitle: 'Coordinatore di viaggi in Giappone', knowsLanguage: ['es', 'en', 'ja', 'ca'], worksFor: { '@type': 'LocalBusiness', '@id': `${BASE}/#negocio`, name: 'Tony Kansai Guide' }, sameAs: [`${BASE}/familias/`], contactPoint: { '@type': 'ContactPoint', telephone: `+${WA_NUMERO}`, contactType: 'customer service', availableLanguage: ['Spanish', 'English', 'Japanese', 'Catalan'] } },
      { '@type': 'Service', name: 'Guida privata in Giappone (Kyoto, Osaka, Nara, Himeji, Hiroshima)', description: T.desc, inLanguage: 'it', url: URL_PAGINA, provider: { '@id': `${URL_PAGINA}#antonio` }, areaServed: ['Kyoto', 'Osaka', 'Nara', 'Kobe', 'Himeji', 'Hiroshima'],
        offers: [['kyoto_short_tour_2h', 'Tour breve a Kyoto (2 ore)'], ['half_day_4h', 'Mezza giornata (4 ore)'], ['full_day_8h', 'Giornata intera (8 ore)']].map(([c, n]) => ({ '@type': 'AggregateOffer', name: n, priceCurrency: 'JPY', lowPrice: minimo(c), highPrice: Math.max(...ORDEN.map((id) => precio(id, c))) })) },
      { '@type': 'FAQPage', inLanguage: 'it', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: soloTesto(a) } })) },
    ],
  }
  const creditos = ['fushimi', 'kioto', 'nara', 'himeji', 'osaka'].map((k) => `<a href="${esc(FOTOS[k].kaynak)}" rel="nofollow">${esc(FOTOS[k].autor)}</a> (${esc(FOTOS[k].lisans)})`).join(' · ')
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
<meta name="theme-color" content="#1d1a16">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<script>document.documentElement.classList.add('js')</script>
<style>${CSS}</style>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body data-estatica="italiano">
<header class="cab">
<a class="marca" href="/">Tony Kansai Guide</a>
<nav aria-label="Menu"><a class="s2" href="#esperienze">Esperienze</a><a class="s2" href="#itinerari">Itinerari</a><a href="#tariffe">Tariffe</a><a href="#antonio">Contatto</a></nav>
</header>
<main>
<section class="eroe" data-eroe style="padding:0">
${foto('fushimi', 'Il sentiero dei torii rossi di Fushimi Inari a Kyoto', '100vw', { eager: true })}
<div class="dentro">
<p class="et">Kyoto · Osaka · Nara · Himeji · Hiroshima</p>
<h1>${esc(T.h1)}</h1>
<p class="sub">${esc(T.sub)}</p>
<a class="btn" href="${wa}" data-wa>${ICONO_WA}${esc(T.cta)}</a>
<p class="nota">${T.nota}</p>
</div>
</section>

<section id="esperienze"><div class="larg">
<h2 class="rev">Quello che amate del viaggio, fatto bene.</h2>
<p class="lead rev">Pochi luoghi, scelti con cura, spiegati da una persona del posto. Niente corse da una foto all’altra.</p>
<div class="griglia">
${TEMA.map((t) => `<figure class="scheda rev">${foto(t.k, t.h, '(max-width:820px) 100vw, 560px')}<p class="et">${esc(t.et)}</p><h3>${esc(t.h)}</h3><p>${esc(t.p)}</p></figure>`).join('\n')}
</div>
</div></section>

<section id="itinerari" class="carta2"><div class="larg">
<h2 class="rev">Itinerari già collaudati</h2>
<p class="lead rev">Sono percorsi che facciamo davvero, non elenchi di tappe. Si adattano ai vostri tempi, ai bambini e ai genitori.</p>
<div class="itin">
${ITINERARI.map(([t, l]) => `<article class="rev"><h3>${esc(t)}</h3><ul>${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('\n')}
</div>
</div></section>

<section id="tariffe"><div class="larg">
<h2 class="rev">Tariffe per stagione</h2>
<p class="lead rev">Per gruppo privato fino a 6 persone, in yen giapponesi. La data del tour decide la stagione.</p>
<div class="tabella"><table>
<thead><tr><th scope="col">Tour</th>${ORDEN.map((id) => `<th scope="col" data-t="${id}">${esc(TEMPORADAS[id][0])}<small>${esc(TEMPORADAS[id][1])}</small></th>`).join('')}</tr></thead>
<tbody>
${FILAS.map(fila).join('\n')}
</tbody></table></div>
<p class="piccolo">Biglietti d’ingresso, trasporto della guida e pasti si pagano a parte, al momento. Gruppi da 7 a 14 persone su richiesta. Tariffe indicative, valide per le date dei tour; la conferma è sempre scritta.</p>
</div></section>

<section id="antonio" class="carta2"><div class="larg antonio">
<div>
<h2 class="rev">Scrivete ad Antonio</h2>
<p class="rev">Antonio è il coordinatore dei viaggi del team: vive in Giappone da 4 anni, ha viaggiato in tutto il Giappone e vi mette in contatto con la guida professionale giusta per il vostro gruppo.</p>
<p class="rev">Risponde in <strong>spagnolo, inglese e giapponese</strong> (e catalano). Mandategli date, numero di persone e hotel: vi propone il percorso e la tariffa della vostra stagione.</p>
<a class="btn rev" href="${wa}" data-wa>${ICONO_WA}${esc(T.cta)}</a>
<span class="num" dir="ltr">WhatsApp ${WA_VISIBLE}</span>
</div>
<div>
<ol class="passi" style="margin:0">
<li class="rev"><h3>Scrivete su WhatsApp</h3><p>Date, persone, hotel o città, cosa vi piacerebbe vedere.</p></li>
<li class="rev"><h3>Ricevete la proposta</h3><p>Un percorso e la tariffa della stagione, per iscritto.</p></li>
<li class="rev"><h3>Vi aspettiamo in hotel</h3><p>Il giorno del tour la guida vi attende nella hall e partite insieme.</p></li>
</ol>
</div>
</div></section>

<section id="domande"><div class="larg">
<h2 class="rev">Domande frequenti</h2>
<div style="margin-top:clamp(28px,4vw,48px)">
${FAQ.map(([q, a]) => `<details class="rev"><summary>${esc(q)}</summary><p>${a}</p></details>`).join('\n')}
</div>
</div></section>

<section class="chiusura"><div class="larg">
<h2>Il vostro Giappone, a misura vostra.</h2>
<p>Scriveteci le date: al resto pensiamo noi.</p>
<a class="btn chiaro" href="${wa}" data-wa>${ICONO_WA}${esc(T.cta)}</a>
<span class="num" dir="ltr">WhatsApp ${WA_VISIBLE}</span>
</div></section>
</main>
<footer>
<span><a href="/">Tony Kansai Guide</a> · Altre lingue: <a href="/familias/" hreflang="es" lang="es">Español</a> · <a href="/en/" hreflang="en" lang="en">English</a></span>
<span>Foto: ${creditos}</span>
</footer>
<a class="flota" href="${wa}" data-wa aria-label="${esc(T.cta)}">${ICONO_WA}</a>
<script>
// Aparece lo que entra en pantalla, botón de WhatsApp fuera del hero y estación de hoy resaltada.
(function(){var h=document.querySelector('[data-eroe]');
if('IntersectionObserver'in window){
 if(h)new IntersectionObserver(function(x){document.documentElement.classList.toggle('fuori',!x[0].isIntersecting)}).observe(h);
 var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vis');o.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
 document.querySelectorAll('.rev').forEach(function(n){o.observe(n)})
}else{document.querySelectorAll('.rev').forEach(function(n){n.classList.add('vis')})}
var d=new Date(),n=(d.getMonth()+1)*100+d.getDate(),t=n>=301&&n<=425?'sakura':n>=1020&&n<=1212?'otono':(n>=1213||n<=228)?'invierno':'normal';
document.querySelectorAll('[data-t="'+t+'"]').forEach(function(c){c.classList.add('oggi')})})()
</script>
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
