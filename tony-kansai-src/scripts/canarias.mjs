#!/usr/bin/env node
// Guías privados en las Islas Canarias (2-12-2026, pedido de Tony): su familia vive allí y
// su padre y sus hermanos guían. Salen con nombres de guía (Patrick, Wilson y Roberto), que
// es lo que pidió Tony. Público: sobre todo turistas de habla inglesa (Reino Unido, Irlanda,
// EE. UU.), y también hispanohablantes.
// Solo hechos ciertos: tres guías locales, inglés y español, contacto por el WhatsApp de Tony
// o por el Messenger de la página de Facebook de Tony Kansai Guide.
// Sin licencias, sin años de experiencia, sin precios ni reseñas: precio a petición.
// Rutas: /canary-islands/ (en) · /es/canarias/ (es). Ejecutar: node scripts/canarias.mjs
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://tonykansaiguide.com'
const WA = '34634193106'
const MAIL = 'tony@tonykansaiguide.com'
// Messenger de la página de Facebook «Tony Kansai Guide» (4-12-2026): en EE. UU. casi nadie usa
// WhatsApp, y Messenger es lo que tienen a mano. El enlace m.me con el id abre el chat de la página.
const MESSENGER = 'https://m.me/61596734232406'
// Instagram DM: tercera vía, para quien no usa ni WhatsApp ni Messenger (Tony, 4-12: «cualquier forma que nos conecten»).
const INSTAGRAM = 'https://ig.me/m/tonykansaiguide'
const MODIFICADO = '2026-12-04'

export const RUTAS_CANARIAS = { en: '/canary-islands/', es: '/es/canarias/' }

const GUIAS = ['Patrick', 'Wilson', 'Roberto']

const T = {
  en: {
    lang: 'en',
    title: 'Private Guides in Gran Canaria, in English | Las Palmas & the Whole Island',
    desc: 'Private English-speaking guides in Gran Canaria: Las Palmas and the whole island with Patrick, Wilson and Roberto, a local family of guides. Hotel pick-up, price per group on request.',
    kicker: 'Gran Canaria · Canary Islands · Private guides',
    h1: 'Private guides in Gran Canaria, in English',
    sub: 'Patrick, Wilson and Roberto are a family of guides from Las Palmas. They show you Gran Canaria the way locals know it, from Las Palmas to the mountains and the south coast: just your party, at your pace, in English or Spanish.',
    cta: 'Message us on WhatsApp',
    ctaMsn: 'Message us on Messenger',
    msg: 'Hello, I found your Gran Canaria guides on the website.\nWhere we are staying:\nDates:\nPeople:\nWhat we would like to see:',
    garantia: 'Free quote, no commitment',
    guiasH: 'Your guides',
    guiaTxt: 'Local guide in Gran Canaria · English and Spanish',
    porqueH: 'Why a local guide',
    porque: [
      ['Just your party', 'No coach and no strangers: the day is planned around you, your family or your friends.'],
      ['Local knowledge', 'A family that lives in Las Palmas knows the quiet viewpoints, the village food and the best time of day for each place.'],
      ['In your language', 'All three guide in English, and in Spanish if you prefer.'],
      ['Easy to book', 'One message on WhatsApp, Messenger or Instagram with your hotel area, dates and group size. We reply with a plan and a price.'],
    ],
    ideasH: 'Ideas for your day',
    ideas: [
      'Las Palmas: Vegueta old town, the cathedral, Casa de Colón and Las Canteras beach',
      'The mountains: Roque Nublo, Tejeda and the pine forests of the summit',
      'Villages and local food: Teror, Arucas, Agaete and the markets',
      'The south and the coast: Maspalomas dunes, Puerto de Mogán and natural pools',
      'A slow day for families, children or grandparents',
    ],
    pasosH: 'How it works',
    pasos: [['Send a message', 'Tell us where you are staying, your dates, how many you are and what you enjoy.'], ['Get a plan and a price', 'We suggest a day and a price for your whole group.'], ['Meet your guide', 'Your guide picks you up and the day is yours.']],
    faqH: 'Questions',
    faq: [
      ['Where do you guide?', 'All of Gran Canaria: Las Palmas, the north, the mountains and the south (Maspalomas, Playa del Inglés, Mogán). We pick you up at your hotel.'],
      ['How much does a private guide cost?', 'The price is per group, not per person, and depends on the length of the day and the route. Send your dates and group size for a free quote.'],
      ['Do the guides speak English?', 'Yes. Patrick, Wilson and Roberto guide in English and in Spanish.'],
      ['Can we bring children or older relatives?', 'Yes. Tell us when you write and the day is planned at an easy pace.'],
    ],
    finalH: 'Plan your day in Gran Canaria',
    final: 'Hotel area, dates and group size are enough to start.',
    mail: 'or email',
    otro: 'Español',
    pie: 'A family of guides, from the team behind Tony Kansai Guide. Also in Spain: Madrid with Zahra',
    pieMadrid: '/madrid/',
  },
  es: {
    lang: 'es',
    title: 'Guías privados en Gran Canaria | Las Palmas y toda la isla',
    desc: 'Guías privados en Gran Canaria, en español e inglés: Las Palmas y toda la isla con Patrick, Wilson y Roberto, una familia de guías de aquí. Recogida en tu hotel, precio por grupo a petición.',
    kicker: 'Gran Canaria · Islas Canarias · Guías privados',
    h1: 'Guías privados en Gran Canaria',
    sub: 'Patrick, Wilson y Roberto son una familia de guías de Las Palmas. Te enseñan Gran Canaria como la conoce la gente de aquí, de Las Palmas a la cumbre y al sur: solo tu grupo, a tu ritmo, en español o en inglés.',
    cta: 'Escríbenos por WhatsApp',
    ctaMsn: 'Escríbenos por Messenger',
    msg: 'Hola, he visto en la web los guías de Gran Canaria.\nDónde nos alojamos:\nFechas:\nPersonas:\nQué nos gustaría ver:',
    garantia: 'Presupuesto gratis y sin compromiso',
    guiasH: 'Tus guías',
    guiaTxt: 'Guía local en Gran Canaria · español e inglés',
    porqueH: 'Por qué un guía local',
    porque: [
      ['Solo tu grupo', 'Sin autobús ni desconocidos: el día se organiza para ti, tu familia o tus amigos.'],
      ['Conocen la isla', 'Una familia que vive en Las Palmas conoce los miradores tranquilos, la comida de los pueblos y la mejor hora para cada sitio.'],
      ['En tu idioma', 'Los tres guían en español y en inglés.'],
      ['Fácil de reservar', 'Un mensaje por WhatsApp, Messenger o Instagram con la zona del hotel, las fechas y cuántos sois. Te contestamos con un plan y un precio.'],
    ],
    ideasH: 'Ideas para tu día',
    ideas: [
      'Las Palmas: Vegueta, la catedral, la Casa de Colón y Las Canteras',
      'La cumbre: Roque Nublo, Tejeda y los pinares',
      'Pueblos y comida canaria: Teror, Arucas, Agaete y los mercados',
      'El sur y la costa: dunas de Maspalomas, Puerto de Mogán y piscinas naturales',
      'Un día tranquilo para familias, niños o abuelos',
    ],
    pasosH: 'Cómo funciona',
    pasos: [['Escríbenos', 'Dinos dónde te alojas, las fechas, cuántos sois y qué os gusta.'], ['Recibe plan y precio', 'Te proponemos un día y un precio para todo el grupo.'], ['Conoce a tu guía', 'Tu guía te recoge y el día es vuestro.']],
    faqH: 'Preguntas',
    faq: [
      ['¿Dónde guiáis?', 'Toda Gran Canaria: Las Palmas, el norte, la cumbre y el sur (Maspalomas, Playa del Inglés, Mogán). Te recogemos en tu hotel.'],
      ['¿Cuánto cuesta un guía privado?', 'El precio es por grupo, no por persona, y depende de la duración y de la ruta. Mándanos fechas y cuántos sois y te damos presupuesto gratis.'],
      ['¿Hablan inglés?', 'Sí. Patrick, Wilson y Roberto guían en español y en inglés.'],
      ['¿Podemos ir con niños o con personas mayores?', 'Sí. Dínoslo al escribir y el día se organiza a un ritmo cómodo.'],
    ],
    finalH: 'Organiza tu día en Gran Canaria',
    final: 'Con la zona del hotel, las fechas y cuántos sois basta para empezar.',
    mail: 'o por correo',
    otro: 'English',
    pie: 'Una familia de guías, del equipo de Tony Kansai Guide. También en España: Madrid con Zahra',
    pieMadrid: '/madrid/es/',
  },
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const waUrl = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`

function pagina(id) {
  const t = T[id]
  const otroId = id === 'en' ? 'es' : 'en'
  const url = BASE + RUTAS_CANARIAS[id]
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TravelAgency', '@id': `${BASE}/canary-islands/#guias`, name: 'Gran Canaria private guides',
        url, description: t.desc, areaServed: { '@type': 'Place', name: 'Gran Canaria, Canary Islands, Spain' }, address: { '@type': 'PostalAddress', addressLocality: 'Las Palmas de Gran Canaria', addressRegion: 'Canarias', addressCountry: 'ES' },
        knowsLanguage: ['en', 'es'], telephone: `+${WA}`, email: MAIL,
        employee: GUIAS.map((n) => ({ '@type': 'Person', name: n, jobTitle: id === 'en' ? 'Private tour guide' : 'Guía privado', knowsLanguage: ['en', 'es'] })),
        parentOrganization: { '@type': 'Organization', name: 'Tony Kansai Guide', url: BASE },
      },
      { '@type': 'FAQPage', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'WebPage', url, name: t.title, inLanguage: t.lang, dateModified: MODIFICADO },
    ],
  }
  return `<!doctype html>
<html lang="${t.lang}" data-estatica="canarias">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${BASE}${RUTAS_CANARIAS.en}">
<link rel="alternate" hreflang="es" href="${BASE}${RUTAS_CANARIAS.es}">
<link rel="alternate" hreflang="x-default" href="${BASE}${RUTAS_CANARIAS.en}">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>
:root{--fondo:#f6f3ec;--tinta:#1e2a36;--suave:#4a5563;--azul:#1e3a5f;--mar:#2a7f9e;--linea:#e2ddd2;--blanco:#fff}
*{box-sizing:border-box}body{margin:0;font:17px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif;background:var(--fondo);color:var(--tinta)}
a{color:var(--azul)}.kap{max-width:880px;margin:0 auto;padding:0 20px}
header{padding:16px 0;border-bottom:1px solid var(--linea)}header .kap{display:flex;justify-content:space-between;align-items:center}
.marca{font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:14px;text-decoration:none;color:var(--tinta)}
.heroe{padding:44px 0 32px;background:linear-gradient(180deg,#e4f1f5 0,var(--fondo) 100%)}
.kicker{font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--mar);font-weight:700;margin:0 0 8px}
h1{font:600 clamp(32px,7vw,48px)/1.12 Georgia,"Times New Roman",serif;margin:0 0 16px}
h2{font:600 clamp(24px,4.5vw,32px)/1.2 Georgia,serif;margin:0 0 18px}
.sub{font-size:19px;color:var(--suave);margin:0 0 24px;max-width:38em}
.btn{display:inline-flex;align-items:center;gap:10px;background:var(--azul);color:#fff;text-decoration:none;font-weight:700;padding:16px 26px;border-radius:14px;font-size:18px}
.botones{display:flex;flex-wrap:wrap;gap:10px}.final .botones{justify-content:center}.btn-msn{background:#0866ff}.btn-ig{background:#c13584}
.garantia{margin:12px 0 0;color:var(--suave);font-size:15px}
section{padding:36px 0;border-top:1px solid var(--linea)}
.guias{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;list-style:none;padding:0;margin:0}
.guias li{background:var(--blanco);border:1px solid var(--linea);border-radius:16px;padding:20px}
.guias b{display:block;font:600 24px Georgia,serif;margin-bottom:4px}.guias span{color:var(--suave);font-size:15px}
.ini{width:48px;height:48px;border-radius:50%;background:var(--mar);color:#fff;display:grid;place-items:center;font-weight:700;margin-bottom:12px}
.rej{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px}.rej h3{margin:0 0 6px;font-size:18px}.rej p{margin:0;color:var(--suave)}
ul.ideas{padding-left:20px;margin:0}ul.ideas li{margin:6px 0}
ol.pasos{counter-reset:p;list-style:none;padding:0;margin:0;display:grid;gap:14px}
ol.pasos li{counter-increment:p;padding-left:46px;position:relative}ol.pasos li::before{content:counter(p);position:absolute;left:0;top:0;width:32px;height:32px;border-radius:50%;background:var(--azul);color:#fff;display:grid;place-items:center;font-weight:700}
details{background:var(--blanco);border:1px solid var(--linea);border-radius:12px;padding:14px 18px;margin:0 0 10px}summary{font-weight:700;cursor:pointer}
.final{text-align:center}.final p{color:var(--suave)}
footer{padding:28px 0 90px;color:var(--suave);font-size:14px;border-top:1px solid var(--linea)}
.wa-fijo{position:fixed;right:16px;bottom:16px;background:#1f8f4e;color:#fff;border-radius:999px;padding:14px 20px;font-weight:700;text-decoration:none;box-shadow:0 6px 20px rgba(0,0,0,.18)}
</style>
</head>
<body>
<header><div class="kap"><a class="marca" href="${RUTAS_CANARIAS[id]}">Gran Canaria Guides</a><a href="${RUTAS_CANARIAS[otroId]}" hreflang="${otroId}">${t.otro}</a></div></header>
<main>
<div class="heroe"><div class="kap">
<p class="kicker">${esc(t.kicker)}</p>
<h1>${esc(t.h1)}</h1>
<p class="sub">${esc(t.sub)}</p>
<div class="botones"><a class="btn" href="${waUrl(t.msg)}" rel="noopener">${esc(t.cta)}</a><a class="btn btn-msn" href="${MESSENGER}" rel="noopener">${esc(t.ctaMsn)}</a><a class="btn btn-ig" href="${INSTAGRAM}" rel="noopener">Instagram</a></div>
<p class="garantia">${esc(t.garantia)}</p>
</div></div>
<section><div class="kap">
<h2>${esc(t.guiasH)}</h2>
<ul class="guias">${GUIAS.map((n) => `<li><div class="ini" aria-hidden="true">${n[0]}</div><b>${n}</b><span>${esc(t.guiaTxt)}</span></li>`).join('')}</ul>
</div></section>
<section><div class="kap">
<h2>${esc(t.porqueH)}</h2>
<div class="rej">${t.porque.map(([h, p]) => `<div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
</div></section>
<section><div class="kap">
<h2>${esc(t.ideasH)}</h2>
<ul class="ideas">${t.ideas.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
</div></section>
<section><div class="kap">
<h2>${esc(t.pasosH)}</h2>
<ol class="pasos">${t.pasos.map(([h, p]) => `<li><strong>${esc(h)}.</strong> ${esc(p)}</li>`).join('')}</ol>
</div></section>
<section><div class="kap">
<h2>${esc(t.faqH)}</h2>
${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
</div></section>
<section class="final"><div class="kap">
<h2>${esc(t.finalH)}</h2>
<p>${esc(t.final)}</p>
<div class="botones"><a class="btn" href="${waUrl(t.msg)}" rel="noopener">${esc(t.cta)}</a><a class="btn btn-msn" href="${MESSENGER}" rel="noopener">${esc(t.ctaMsn)}</a><a class="btn btn-ig" href="${INSTAGRAM}" rel="noopener">Instagram</a></div>
<p class="garantia">${esc(t.mail)} <a href="mailto:${MAIL}">${MAIL}</a></p>
</div></section>
</main>
<footer><div class="kap">${esc(t.pie.split(':')[0])}: <a href="${t.pieMadrid}">${esc(t.pie.split(': ')[1])}</a> · WhatsApp <a href="${waUrl(t.msg)}">+34 634 193 106</a> · <a href="${MESSENGER}" rel="noopener">Messenger</a> · <a href="${INSTAGRAM}" rel="noopener">Instagram</a></div></footer>
<a class="wa-fijo" href="${waUrl(t.msg)}" rel="noopener">WhatsApp</a>
</body>
</html>
`
}

for (const id of Object.keys(RUTAS_CANARIAS)) {
  const dir = join(root, 'public', RUTAS_CANARIAS[id])
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), pagina(id))
}
console.log('canarias.mjs: 2 páginas (/canary-islands/, /es/canarias/)')
