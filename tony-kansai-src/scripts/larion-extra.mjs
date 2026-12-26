#!/usr/bin/env node
// Páginas NUEVAS de Larion (26-12-2026): quién es, Kansai y familias en ruso; guía en ruso
// en inglés (Japón, Kioto, Osaka, Nara, familias) y una en japonés para hoteles y agencias.
//
//   node scripts/larion-extra.mjs      (en el build, después de russkij.mjs)
//
// Solo suma: no toca /ru/, /larion/ ni /ru/otvety/. La plantilla (CSS, héroe, caja de
// respuesta, tabla, menú y pie) es la de scripts/russkij.mjs; los campos del formulario
// repiten los del formulario de /ru/. Precios: preciosTemporada.ts, la fuente única.
// Solo entra en el JSON-LD lo que se lee en la página. Sin AggregateRating ni Review.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { CSS, YEN, TG_URL, TG_VISIBLE, TG_ICONO, LARION_FOTO, esc, foto, grande, srcset } from './russkij.mjs'
import { equipoHTML, equipoCSS, equipoFuente } from './equipo-estatico.mjs'
import { navHTML, pieHTML, tarjetasHTML, menuCSS } from './menu-estatico.mjs'
import { TEMPORADAS_PRECIO, TEMPORADAS_RU, TXT_TEMPORADAS, TXT_TEMPORADAS_RU, filaTemporada, proximaVentana } from '../src/v7/preciosTemporada.ts'
import { RU } from './larion-extra-ru.mjs'
import { EN, JA } from './larion-extra-en.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://tonykansaiguide.com'
const HOY = '2026-12-26'
const WA = 'https://wa.me/818085067586'
const WA_VISIBLE = '+81 80-8506-7586'
const PAGINAS = [...RU, ...EN, ...JA]

const T = {
  ru: {
    marca: 'Гид на русском · Ларион', inicio: '/ru/', nombre: 'Ларион', oficio: 'Частный русскоязычный гид в Японии', og: 'ru_RU',
    ceja: 'Частный гид на русском', corta: 'Короткий ответ', faq: 'Частые вопросы', ver: 'Читайте также', mas: 'Показать все', menu: 'Открыть меню', secciones: 'Разделы',
    quien: 'частный гид на русском и английском. Родился в Японии, живёт здесь 21 год. Отвечает сам.',
    tg: 'Написать в Telegram', wa: 'Написать в WhatsApp', pedir: 'Узнать цену и свободные даты', saltar: 'Рассчитать поездку',
    credito: 'Фото', act: 'Обновлено', contacto: 'Контакт', guia: 'Ларион', ciudades: 'Города', viaje: 'Поездка',
    pie: 'Ларион — частный гид на русском и английском в команде <a href="/ru/">Tony Kansai Guide</a>. Родился в Японии, японские и русские корни. Цена за всю группу, встреча в отеле.',
    precio: { cap: 'Цена за группу до 6 человек, в иенах', nota: `${TXT_TEMPORADAS_RU.nota} Транспорт, входные билеты и еда оплачиваются отдельно. Оплата наличными в иенах в день экскурсии, без предоплаты. Бесплатная отмена не позднее чем за 72 часа, позже — 50 %.` },
    f: { h: 'Напишите Лариону за минуту', p: 'Заполните, что знаете: сообщение соберётся само. Выберите Telegram или WhatsApp и нажмите «Отправить» уже там. Сайт ничего не сохраняет.',
      hola: 'Здравствуйте, Ларион! Пишу с сайта.', ciudad: 'Город', fecha: 'Дата', personas: 'Сколько вас', horas: 'Длительность', idioma: 'Язык', tipo: 'Что вам ближе', notas: 'Ещё (дети, старшие, еда, отель)',
      ciudades: ['Киото', 'Осака', 'Нара', 'Кобе', 'Химэдзи', 'Хиросима и Миядзима', 'Несколько городов'], h1: ['Полдня (4 часа)', 'Целый день (8 часов)', 'Несколько дней'], idiomas: ['Русский', 'Английский', 'Русский и английский'],
      tipos: ['Главное за один день', 'Семейный день', 'История и храмы', 'Еда и рынки', 'Природа', 'Посоветуйте вы'], elige: 'Выберите' },
    sug: 'Можно написать так', enlaces: {
      g: [['Экскурсии и цены', '/ru/'], ['Отзывы гостей', '/ru/otzyv/'], ['Все ответы', '/ru/otvety/']],
      c: [['Киото', '/ru/kyoto/'], ['Осака', '/ru/osaka/'], ['Нара', '/ru/nara/'], ['Хиросима', '/ru/hiroshima/'], ['Химэдзи', '/ru/himeji/']],
      v: [['Маршруты', '/ru/routes/'], ['Из России в Японию', '/ru/from-russia/'], ['Япония с детьми', '/ru/otvety/yaponiya-s-detmi-gid/'], ['Маршрут на 10 дней', '/ru/otvety/marshrut-po-yaponii-na-10-dnej/'], ['Горные маршруты', '/ru/hiking/']] },
  },
  en: {
    marca: 'Russian-speaking guide · Larion', inicio: '/en/russian-speaking-guide-japan/', nombre: 'Larion', oficio: 'Russian-speaking private guide in Japan', og: 'en_US',
    ceja: 'Private guide in Russian', corta: 'Short answer', faq: 'Questions people ask', ver: 'Keep reading', mas: 'See all', menu: 'Open menu', secciones: 'Sections',
    quien: 'private guide in Russian and English. Born in Japan, 21 years of life here. He replies himself.',
    tg: 'Message on Telegram', wa: 'Message on WhatsApp', pedir: 'Ask for dates and a price', saltar: 'Plan my tour',
    credito: 'Photo', act: 'Updated', contacto: 'Contact', guia: 'Larion', ciudades: 'Cities', viaje: 'Your trip',
    pie: 'Larion is a private guide in Russian and English with <a href="/en/">Tony Kansai Guide</a>. Born in Japan, Japanese and Russian heritage. One price per group, hotel pick-up.',
    precio: { cap: 'Price in yen for a group of up to 6', nota: `${TXT_TEMPORADAS.en.nota} Transport, tickets and meals are paid separately. You pay in cash, in yen, on the day, with no deposit. Free cancellation up to 72 hours before; after that, 50%.` },
    f: { h: 'Write to Larion in one minute', p: 'Fill in what you know and the message writes itself. Choose WhatsApp or Telegram and press send there. This site stores nothing.',
      hola: 'Hello Larion, I am writing from your website.', ciudad: 'City', fecha: 'Date', personas: 'Number of people', horas: 'Length', idioma: 'Tour language', tipo: 'What you would enjoy', notas: 'Anything else (children, older relatives, food, hotel)',
      ciudades: ['Kyoto', 'Osaka', 'Nara', 'Kobe', 'Himeji', 'Hiroshima and Miyajima', 'Several cities'], h1: ['Half day (4 hours)', 'Full day (8 hours)', 'Several days'], idiomas: ['Russian', 'English', 'Russian and English'],
      tipos: ['The highlights', 'A family day', 'History and temples', 'Food and markets', 'Nature', 'You suggest'], elige: 'Choose' },
    sug: 'You could write', enlaces: { g: [{ t: 'Ларион по-русски', h: '/ru/larion/', lang: 'ru', hreflang: 'ru' }, { t: 'ロシア語ガイド（日本語）', h: '/ja/larion/', lang: 'ja', hreflang: 'ja' }],
      c: [], v: [['Kyoto city guide', '/en/kyoto/'], ['Osaka city guide', '/en/osaka/'], ['Nara city guide', '/en/nara/'], ['Kansai routes', '/en/routes/']] },
  },
  ja: {
    marca: 'ラリオン', inicio: '/ja/larion/', nombre: 'ラリオン', oficio: 'ロシア語プライベートガイド', og: 'ja_JP',
    ceja: 'ロシア語プライベートガイド', corta: '要点', faq: 'よくあるご質問', ver: '関連ページ', mas: 'すべて表示', menu: 'メニューを開く', secciones: 'メニュー',
    quien: 'ロシア語と英語のプライベートガイド。日本生まれ、日本で暮らして21年。本人が返信します。',
    tg: 'Telegramで相談する', wa: 'WhatsAppで相談する', pedir: '空き状況と料金を問い合わせる', saltar: '問い合わせる',
    credito: '写真', act: '更新日', contacto: 'お問い合わせ', guia: 'ラリオン', ciudades: '都市', viaje: '他の言語',
    pie: 'ラリオンは<a href="/en/">Tony Kansai Guide</a>のロシア語・英語プライベートガイドです。',
    precio: { cap: '6名様までの1グループ料金（円）', nota: '料金はお一人様ではなく1グループの金額で、ツアー実施日の時期によって決まります。交通費、入場料、お食事代は別途です。当日、日本円の現金でお支払いください。前金は不要です。72時間前までキャンセル無料、それ以降は50%です。' },
    f: { h: 'お問い合わせ内容を作成', p: 'わかる項目だけご入力ください。文面が自動で作成されますので、WhatsAppまたはTelegramを開いて送信してください。このサイトには何も保存されません。',
      hola: 'ウェブサイトを見てご連絡しました。', ciudad: '都市', fecha: '日付', personas: '人数', horas: '時間', idioma: 'ガイドの言語', tipo: 'ご希望の内容', notas: 'その他（お子様、ご高齢の方、お食事、ホテルなど）',
      ciudades: ['京都', '大阪', '奈良', '神戸', '姫路', '広島・宮島', '複数の都市'], h1: ['半日（4時間）', '1日（8時間）', '複数日'], idiomas: ['ロシア語', '英語', 'ロシア語と英語'],
      tipos: ['定番の名所', 'ご家族向け', '歴史と寺社', '食と市場', '自然', 'おまかせ'], elige: '選択してください' },
    sug: '文例', enlaces: { g: [], c: [], v: [{ t: 'Русский', h: '/ru/larion/', lang: 'ru', hreflang: 'ru' }, { t: 'English', h: '/en/russian-speaking-guide-japan/', lang: 'en', hreflang: 'en' }] },
  },
}
const TEMP_JA = { sakura: ['桜の時期', '3月1日〜4月30日'], otono: ['紅葉の時期', '10月15日〜12月12日'], invierno: ['冬', '12月13日〜2月末'], normal: ['その他の時期', '5月1日〜10月14日'] }
const COLS_JA = ['時期', '期間', '半日（4時間）', '1日（8時間）', '遠方（〜から）']

const yen = (n, l) => l === 'ru' ? `${n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ')} ¥` : l === 'ja' ? `${n.toLocaleString('en-US')}円` : `¥${n.toLocaleString('en-US')}`
const temporada = (t, l) => l === 'ru' ? [TEMPORADAS_RU[t.id].nombre, TEMPORADAS_RU[t.id].fechas] : l === 'ja' ? TEMP_JA[t.id] : [t.nombre.en, t.fechas.en]
function precios(l) {
  const x = l === 'ru' ? TXT_TEMPORADAS_RU : TXT_TEMPORADAS.en
  const cab = l === 'ja' ? COLS_JA : [x.temporada, x.fechas, x.medio, x.completo, x.lejos]
  return `<div class="tabla-env"><table class="tabla"><caption>${T[l].precio.cap}</caption><thead><tr>${cab.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${TEMPORADAS_PRECIO.map((t) => {
    const f = filaTemporada(YEN, t)
    return `<tr>${temporada(t, l).map((c) => `<td>${esc(c)}</td>`).join('')}${[f.medio, f.completo, f.lejos].map((n) => `<td class="num">${yen(n, l)}</td>`).join('')}</tr>`
  }).join('')}</tbody></table></div>\n<p class="nota">${T[l].precio.nota}</p>`
}
const txt = (s, l) => s.replace(/\{\{yen:(medio|completo|lejos)\}\}/g, (_, k) => yen(YEN[k], l)).replace(/\{\{tg\}\}/g, TG_VISIBLE)
const html = (s, l) => txt(s.replace(/\{\{precios\}\}/g, precios(l)), l)

// Los botones son enlaces de verdad: sin JavaScript abren el chat igualmente.
const conTexto = (u, t) => `${u}?text=${encodeURIComponent(t)}`
const botones = (l, texto, id = '') => {
  const tg = `<a class="btn btn-tg"${id && ' data-tg'} href="${conTexto(TG_URL, texto)}">${TG_ICONO}${T[l].tg}</a>`
  const wa = `<a class="btn btn-wa"${id && ' data-wa'} href="${conTexto(WA, texto)}">${T[l].wa}</a>`
  return l === 'ru' ? tg + wa : wa + tg
}
const sel = (id, et, ops, l) => `<label for="${id}">${esc(et)}<select id="${id}" data-c="${esc(et)}"><option value="">${T[l].f.elige}</option>${ops.map((o) => `<option>${esc(o)}</option>`).join('')}</select></label>`
const formulario = (l) => { const f = T[l].f; return `<section class="pedir" id="pedir" data-hola="${esc(f.hola)}"><h2>${esc(f.h)}</h2><p>${esc(f.p)}</p>
<form onsubmit="return false"><div class="campos">
${sel('f-ciudad', f.ciudad, f.ciudades, l)}
<label for="f-fecha">${esc(f.fecha)}<input id="f-fecha" type="date" data-c="${esc(f.fecha)}"></label>
<label for="f-personas">${esc(f.personas)}<input id="f-personas" type="number" min="1" max="40" inputmode="numeric" data-c="${esc(f.personas)}"></label>
${sel('f-horas', f.horas, f.h1, l)}
${sel('f-idioma', f.idioma, f.idiomas, l)}
${sel('f-tipo', f.tipo, f.tipos, l)}
<label class="ancho" for="f-notas">${esc(f.notas)}<textarea id="f-notas" rows="3" data-c="${esc(f.notas.replace(/\s*[(（].*$/, ''))}"></textarea></label>
</div></form>
<div class="cta">${botones(l, f.hola, 'x')}</div>
<p class="nota">Telegram <a href="${TG_URL}">${TG_VISIBLE}</a> · WhatsApp <a href="${WA}">${WA_VISIBLE}</a></p></section>` }
const JS_FORM = `(function(){var p=document.getElementById('pedir');if(!p)return;var cs=[].slice.call(p.querySelectorAll('[data-c]'));function pon(){var l=[p.getAttribute('data-hola')];cs.forEach(function(c){var v=c.value.trim();if(v)l.push(c.getAttribute('data-c')+': '+v)});var t=encodeURIComponent(l.join('\\n'));p.querySelector('[data-wa]').href='${WA}?text='+t;p.querySelector('[data-tg]').href='${TG_URL}?text='+t}p.addEventListener('input',pon);p.addEventListener('change',pon);pon()})()`
const CSS_EXTRA = `.heroe .velo{background:linear-gradient(180deg,rgba(10,14,22,.38) 0%,rgba(10,14,22,.84) 100%)}
.btn-wa{background:#128C4B}.btn-claro{background:#fffdf8;color:#1a2231!important;justify-self:start}
.pedir{margin-top:44px;padding:22px;background:var(--papel);border:1px solid var(--linea);border-radius:10px;scroll-margin-top:16px}.pedir h2{margin-top:0}
.campos{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:14px;margin-top:18px}.campos .ancho{grid-column:1/-1}
.campos label{display:grid;gap:6px;font-weight:600;font-size:15px;min-width:0}
.campos input,.campos select,.campos textarea{width:100%;min-width:0;min-height:48px;padding:11px 12px;border:1px solid var(--linea);border-radius:8px;background:var(--bg);color:var(--tinta);font:400 16px/1.4 var(--cuerpo)}
.campos input[type=date]{-webkit-appearance:none;appearance:none}
.campos :focus-visible{outline:3px solid var(--acento);outline-offset:2px}.lista strong{font-weight:600}
:lang(ja) body{line-break:strict}:lang(ja) h1{font-size:clamp(25px,4.4vw,40px)}:lang(ja) h1,:lang(ja) h2{word-break:auto-phrase}`.replace(/\n/g, '')

const CIUDADES = { ru: ['Киото', 'Осака', 'Нара', 'Кобе', 'Химэдзи', 'Хиросима', 'Миядзима'], en: ['Kyoto', 'Osaka', 'Nara', 'Kobe', 'Himeji', 'Hiroshima', 'Miyajima'], ja: ['京都', '大阪', '奈良', '神戸', '姫路', '広島', '宮島'] }
const CIUDAD_DE = { kioto: 0, osaka: 1, nara: 2, familia: 0 }
const grupo = (o) => PAGINAS.filter((x) => x.grupo === o.grupo)
const url = (o) => BASE + o.ruta

function jsonld(o) {
  const l = o.lang, t = T[l], P = `${BASE}/#larion`
  const zona = o.grupo in CIUDAD_DE ? [CIUDADES[l][CIUDAD_DE[o.grupo]]] : CIUDADES[l]
  const oferta = (tt, k, horas) => {
    const v = tt.md && proximaVentana(tt.md, HOY)
    return { '@type': 'Offer', name: `${temporada(tt, l)[0]}, ${horas} h`, price: filaTemporada(YEN, tt)[k], priceCurrency: 'JPY', eligibleQuantity: { '@type': 'QuantitativeValue', maxValue: 6 }, url: `${url(o)}#pedir`, ...(v ? { validFrom: v.desde, validThrough: v.hasta } : {}) }
  }
  const persona = {
    '@type': 'Person', '@id': P, name: t.nombre, alternateName: ['Larion', 'Ларион', 'ラリオン'].filter((n) => n !== t.nombre), jobTitle: t.oficio, description: txt(o.lead, l),
    birthPlace: { '@type': 'Country', name: { ru: 'Япония', en: 'Japan', ja: '日本' }[l] }, knowsLanguage: ['ru', 'en'], image: BASE + LARION_FOTO,
    url: url(PAGINAS.find((x) => x.grupo === 'quien' && x.lang === l)), sameAs: [`${BASE}/ru/`, TG_URL], worksFor: { '@id': `${BASE}/#negocio` },
  }
  if (o.grupo !== 'quien') persona.description = t.quien
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': o.grupo === 'quien' ? 'ProfilePage' : 'WebPage', '@id': url(o), url: url(o), name: o.titulo, description: o.desc, inLanguage: l, dateModified: HOY, mainEntity: { '@id': o.grupo === 'quien' ? P : `${url(o)}#servicio` }, primaryImageOfPage: `${BASE}${foto(o.foto).dir}/${o.foto}-${grande(o.foto)}.webp` },
    persona,
    { '@type': 'Service', '@id': `${url(o)}#servicio`, name: o.h1, serviceType: t.oficio, provider: { '@id': P }, areaServed: zona.map((name) => ({ '@type': 'City', name })), availableChannel: { '@type': 'ServiceChannel', serviceUrl: `${url(o)}#pedir`, availableLanguage: ['ru', 'en'] },
      offers: TEMPORADAS_PRECIO.flatMap((tt) => [oferta(tt, 'medio', 4), oferta(tt, 'completo', 8)]) },
    { '@type': 'FAQPage', '@id': `${url(o)}#faq`, inLanguage: l, mainEntity: [[o.pregunta, o.otvet], ...o.faq].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: txt(a, l) } })) },
    { '@type': 'BreadcrumbList', itemListElement: [['Tony Kansai Guide', l === 'ru' ? `${BASE}/ru/` : `${BASE}/en/`], [o.corto, url(o)]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  ] }
}

function pagina(o) {
  const l = o.lang, t = T[l], de = PAGINAS.filter((x) => x.lang === l), F = foto(o.foto)
  const hermanas = grupo(o), propias = de.map((x) => [esc(x.corto), x.ruta])
  const img = `${F.dir}/${o.foto}-${grande(o.foto)}.webp`
  const alternos = [...hermanas.map((x) => [x.lang, url(x)]), ...(hermanas.length > 1 ? [['x-default', url(hermanas.find((x) => x.lang === 'en') ?? o)]] : [])]
  const nav = l === 'ja' ? [{ t: t.viaje, enlaces: t.enlaces.v }] : [{ t: t.guia, enlaces: [...propias, ...t.enlaces.g] }, ...(t.enlaces.c.length ? [{ t: t.ciudades, enlaces: t.enlaces.c }] : []), { t: t.viaje, enlaces: t.enlaces.v }]
  const idiomas = hermanas.filter((x) => x !== o).map((x) => `<a href="${x.ruta}" lang="${x.lang}" hreflang="${x.lang}">${{ ru: 'Русский', en: 'English', ja: '日本語' }[x.lang]}</a>`).join(' · ')
  return `<!doctype html>
<html lang="${l}" data-estatica="larion-extra">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(o.titulo)}</title>
<meta name="description" content="${esc(o.desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url(o)}">
${alternos.map(([h, u]) => `<link rel="alternate" hreflang="${h}" href="${u}">`).join('\n')}
<meta property="og:type" content="${o.grupo === 'quien' ? 'profile' : 'website'}">
<meta property="og:site_name" content="Tony Kansai Guide">
<meta property="og:locale" content="${t.og}">
<meta property="og:url" content="${url(o)}">
<meta property="og:title" content="${esc(o.titulo)}">
<meta property="og:description" content="${esc(o.desc)}">
<meta property="og:image" content="${BASE}${img}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(jsonld(o)).replace(/</g, '\\u003c')}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;500;600&family=JetBrains+Mono:wght@500&family=Unbounded:wght@500;700&display=swap">
${equipoFuente}
<style>${CSS}${equipoCSS}${menuCSS}${CSS_EXTRA}</style>
</head>
<body>
<header class="top"><div class="kap"><a class="marca" href="${t.inicio}">${t.marca}</a>
${navHTML({ etiqueta: t.secciones, abrir: t.menu, variante: 'kndr', grupos: nav, cta: { t: t.saltar, h: '#pedir' } })}</div></header>
<main>
<section class="heroe">
<img src="${img}" srcset="${srcset(o.foto)}" sizes="100vw" alt="${esc(o.fotoAlt)}" width="${F.w}" height="${F.h}" fetchpriority="high">
<div class="velo"><div class="kap"><p class="ceja">${t.ceja}</p>
<h1>${esc(o.h1)}</h1><p class="lead">${esc(o.lead)}</p><a class="btn btn-claro" href="#pedir">${t.pedir}</a></div></div>
<small class="credito">${t.credito}: <a href="${esc(F.kaynak)}" rel="nofollow">${esc(F.autor)}</a> · ${esc(F.lisans)}</small>
</section>
<div class="kap">
<div class="respuesta" id="otvet"><p class="ceja">${t.corta}</p><p><strong>${esc(o.pregunta)}</strong></p>
<p class="otvet">${esc(txt(o.otvet, l))}</p>
<div class="quien"><img src="${LARION_FOTO}" alt="${esc(`${t.nombre}, ${t.oficio}`)}" width="64" height="82"><p><strong>${t.nombre}</strong>: ${t.quien}</p></div>
<div class="cta">${botones(l, o.sugerencia)}</div>${idiomas ? `<p class="nota">${idiomas}</p>` : ''}</div>
<article class="texto">
${o.secciones.map(([h, c]) => `<h2>${esc(h)}</h2>\n${html(c, l)}`).join('\n')}
</article>
${formulario(l)}
<p class="nota">${t.sug}: ${l === 'en' ? '“' : l === 'ja' ? '「' : '«'}${esc(o.sugerencia)}${l === 'en' ? '”' : l === 'ja' ? '」' : '»'}</p>
<article class="texto"><h2>${t.faq}</h2>
${o.faq.map(([q, a]) => `<details class="faq"><summary>${esc(q)}</summary><p>${esc(txt(a, l))}</p></details>`).join('\n')}
</article>
${tarjetasHTML({ t: t.ver, enlaces: [...propias.filter(([, h]) => h !== o.ruta), ...(l === 'ru' ? [['Экскурсии Лариона и цены', '/ru/']] : t.enlaces.v)], mas: t.mas, variante: 'kndr' })}
</div>
</main>
<footer>${pieHTML({ variante: 'kndr', mas: t.mas, intro: `<p>${t.pie}</p>`, columnas: [
    { t: t.guia, enlaces: [...propias, ...t.enlaces.g] }, { t: t.viaje, enlaces: t.enlaces.v },
    { t: t.contacto, fija: true, html: `<p>Telegram: <a href="${TG_URL}">${TG_VISIBLE}</a></p><p>WhatsApp: <a href="${WA}">${WA_VISIBLE}</a></p>` },
  ], equipo: equipoHTML({ lang: l === 'ja' ? 'en' : l, actual: 'larion', variante: 'kndr' }), fin: `<span>© Tony Kansai Guide</span><span>${t.act}: ${HOY}</span>` })}</footer>
<a class="tg-fijo${l === 'ru' ? '' : ' btn-wa'}" href="${conTexto(l === 'ru' ? TG_URL : WA, T[l].f.hola)}">${l === 'ru' ? `${TG_ICONO} Telegram` : 'WhatsApp'}</a>
<script>${JS_FORM}</script>
</body>
</html>
`
}

// --- Validación: si algo falla, no se escribe nada ---
const errores = [], salida = new Map(PAGINAS.map((o) => [o, pagina(o)]))
const sitemap = readFileSync(join(root, 'scripts/build-sitemap.mjs'), 'utf8')
for (const [o, h] of salida) {
  const [mt, md] = o.lang === 'ja' ? [40, 125] : [65, 160]
  if ([...o.titulo].length > mt) errores.push(`${o.ruta}: título de ${[...o.titulo].length} (máx. ${mt})`)
  if ([...o.desc].length > md) errores.push(`${o.ruta}: descripción de ${[...o.desc].length} (máx. ${md})`)
  if ((h.match(/<h1[\s>]/g) ?? []).length !== 1) errores.push(`${o.ruta}: no tiene un solo h1`)
  if (/\{\{|undefined|NaN/.test(h)) errores.push(`${o.ruta}: marcador sin rellenar`)
  for (const [, p] of h.matchAll(/(?:src|href)="(\/[^"#?]*\.(?:webp|svg|jpg))"/g)) if (!existsSync(join(root, 'public', p))) errores.push(`${o.ruta}: falta ${p}`)
  if (!sitemap.includes(`'${o.ruta.slice(0, -1)}'`)) errores.push(`${o.ruta}: no está en build-sitemap.mjs`)
}
if (errores.length) throw new Error(`larion-extra:\n${errores.join('\n')}`)
for (const [o, h] of salida) {
  mkdirSync(join(root, 'public', o.ruta), { recursive: true })
  writeFileSync(join(root, 'public', o.ruta, 'index.html'), h)
}
console.log(`larion-extra: ${salida.size} páginas nuevas de Larion`)
