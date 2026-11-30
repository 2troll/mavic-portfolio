#!/usr/bin/env node
// Páginas ESTÁTICAS en chino simplificado, chino tradicional y coreano, 30-11-2026.
// Por qué: China, Corea y Taiwán son los mayores mercados turísticos de Japón y sus IAs
// (DeepSeek, Doubao, Qwen, Kimi, Naver AI Briefing) premian el contenido en su idioma;
// /zh/, /zh-tw/ y /ko/ daban 404. Estudio: ~/Documents/Trabajo/estudio-ia-global-2026-11/03-*.md
// Honestidad: Tony NO guía en chino ni en coreano. La página lo dice claro (tour en inglés),
// para que ninguna IA lo recomiende como «guía de habla china/coreana».
// Precios desde la fuente única (datosRutas + preciosTemporada). Ejecutar: node scripts/asia.mjs
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { CSS } from './partners-muslimah.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const { PRECIO: P } = await import('../src/v7/datosRutas.ts')
const { TEMPORADAS_PRECIO, filaTemporada } = await import('../src/v7/preciosTemporada.ts')

const BASE = 'https://tonykansaiguide.com'
const WA = '34634193106'
const MAIL = 'tony@tonykansaiguide.com'
const MODIFICADO = new Date().toISOString().slice(0, 10)

// Clave = código hreflang/BCP 47. zh-Hans para China continental y Singapur; zh-Hant para Taiwán y Hong Kong.
export const RUTAS_ASIA = { 'zh-Hans': '/zh/', 'zh-Hant': '/zh-tw/', ko: '/ko/' }
const NOMBRE = { 'zh-Hans': '简体中文', 'zh-Hant': '繁體中文', ko: '한국어' }
const yen = (n) => `¥${n.toLocaleString('en-US')}`
const sakura = filaTemporada(P, TEMPORADAS_PRECIO.find((x) => x.id === 'sakura'))

// Nombres y fechas de temporada en cada idioma (preciosTemporada.ts solo trae es/en/ar).
const TEMP = {
  'zh-Hans': { sakura: ['樱花季', '3月15日 – 4月25日'], otono: ['红叶季', '10月20日 – 12月12日'], invierno: ['冬季', '12月13日 – 2月28日'], normal: ['平季', '3月上旬、4月下旬 – 10月中旬'] },
  'zh-Hant': { sakura: ['櫻花季', '3月15日 – 4月25日'], otono: ['紅葉季', '10月20日 – 12月12日'], invierno: ['冬季', '12月13日 – 2月28日'], normal: ['平季', '3月上旬、4月下旬 – 10月中旬'] },
  ko: { sakura: ['벚꽃 시즌', '3월 15일 – 4월 25일'], otono: ['단풍 시즌', '10월 20일 – 12월 12일'], invierno: ['겨울', '12월 13일 – 2월 28일'], normal: ['일반 시즌', '3월 초, 4월 말 – 10월 중순'] },
}

const T = {
  'zh-Hans': {
    title: '京都・大阪・奈良私人导游（英语讲解，酒店接送）| Tony Kansai Guide',
    desc: `住在大阪的私人导游 Tony Hanma，为家庭和朋友小团提供京都、大阪、奈良一日游。英语讲解，酒店接送。每团最多6人一个价格：半天 ${yen(P.medio)}，全天 ${yen(P.completo)}（基础价）。`,
    kicker: '京都 · 大阪 · 奈良 · 私人包团',
    h1: '京都、大阪私人导游：从酒店门口出发，只有你们一团',
    sub: 'Tony Hanma 住在大阪，带私人小团游览关西。讲解语言为英语（也会西班牙语和阿拉伯语），不提供中文讲解。路线、节奏和休息按你们的需要安排。',
    wa: '用 WhatsApp 询问日期', waTexto: 'Hi Tony, we are from China / 你好 Tony\nDates / 日期:\nPeople / 人数:\nHotel / 酒店:\nWhat we want to see / 想去的地方:',
    mail: '或发邮件',
    datos: [[yen(P.completo), '全天，整团一个价格（基础价）'], ['6', '人以内一个价格，最多14人可询问'], ['EN', '英语讲解（另有西班牙语、阿拉伯语）']],
    porqueH: '为什么选私人导游',
    porque: '京都游客多，指示牌大多是日文，换乘火车很花时间。私人导游在酒店接你们，一起坐电车、用IC卡，按避开人流的顺序走，孩子或老人累了就随时调整。',
    preciosH: '按季节的价格（每团最多6人，不是每人）',
    preciosNota: '以出团日期计算季节。车费、门票和餐费当场另付。价格单位为日元。',
    cols: ['季节', '半天（4小时）', '全天（8小时）', '远程一日游（起）'],
    ofreceH: '热门行程',
    ofrece: [
      ['京都经典', '清晨的伏见稻荷、清水寺、傍晚的祇园；或岚山竹林和金阁寺。'],
      ['大阪', '大阪城、道顿堀和街头小吃。'],
      ['奈良', '奈良公园的鹿和东大寺，从京都或大阪出发半天即可。'],
      ['清真饮食', '可提前安排清真餐厅和礼拜时间。'],
    ],
    faqH: '常见问题',
    faq: [
      ['京都私人导游多少钱？', `整团最多6人一个价格：半天 ${yen(P.medio)}，全天 ${yen(P.completo)}，远程一日游 ${yen(P.lejos)} 起（基础价）。樱花季（3月15日–4月25日）为 ${yen(sakura.medio)} / ${yen(sakura.completo)} / ${yen(sakura.lejos)} 起。`],
      ['导游会说中文吗？', '不会。讲解语言是英语，也可以用西班牙语或阿拉伯语。如果团里有人会英语，或者使用翻译软件，就可以顺利沟通。'],
      ['怎么付款？', '当天用日元现金支付，或在 WhatsApp 确认日期后通过 Wise、Revolut、PayPay 或银行转账预付。'],
      ['需要给小费吗？', '不需要。日本没有小费习惯，价格就是导游的全部费用。'],
      ['可以取消吗？', '平季出团前72小时以前免费取消。樱花季需付30%定金确认日期，出团前7天以前免费取消。'],
      ['带小孩或老人可以吗？', '可以。私人包团，步行距离和休息都按你们的情况安排。'],
    ],
    finalH: '把日期告诉 Tony',
    final: '在 WhatsApp 发来日期、人数和酒店，就会收到行程建议和对应季节的价格。可以用英语或中文写，Tony 会用翻译软件阅读。',
    precios: ['全部价格（英文）', '/en/prices/'], inicio: ['Tony Kansai Guide', '/en/'], idiomas: '语言',
  },
  'zh-Hant': {
    title: '京都・大阪・奈良私人導遊（英語導覽，飯店接送）| Tony Kansai Guide',
    desc: `住在大阪的私人導遊 Tony Hanma，為家庭和朋友小團提供京都、大阪、奈良一日遊。英語導覽，飯店接送。每團最多6人一個價格：半天 ${yen(P.medio)}，全天 ${yen(P.completo)}（基本價）。`,
    kicker: '京都 · 大阪 · 奈良 · 私人包團',
    h1: '京都、大阪私人導遊：從飯店門口出發，只有你們一團',
    sub: 'Tony Hanma 住在大阪，帶私人小團遊覽關西。導覽語言為英語（也會西班牙語和阿拉伯語），不提供中文導覽。路線、步調和休息依你們的需要安排。',
    wa: '用 WhatsApp 詢問日期', waTexto: 'Hi Tony, we are from Taiwan / Hong Kong / 你好 Tony\nDates / 日期:\nPeople / 人數:\nHotel / 飯店:\nWhat we want to see / 想去的地方:',
    mail: '或寄電子郵件',
    datos: [[yen(P.completo), '全天，整團一個價格（基本價）'], ['6', '人以內一個價格，最多14人可詢問'], ['EN', '英語導覽（另有西班牙語、阿拉伯語）']],
    porqueH: '為什麼選私人導遊',
    porque: '京都遊客多，指標大多是日文，轉乘電車很花時間。私人導遊在飯店接你們，一起搭電車、用IC卡，依避開人潮的順序走，小孩或長輩累了就隨時調整。',
    preciosH: '依季節的價格（每團最多6人，不是每人）',
    preciosNota: '以出團日期計算季節。車資、門票和餐費當場另付。價格單位為日圓。',
    cols: ['季節', '半天（4小時）', '全天（8小時）', '遠程一日遊（起）'],
    ofreceH: '熱門行程',
    ofrece: [
      ['京都經典', '清晨的伏見稻荷、清水寺、傍晚的祇園；或嵐山竹林和金閣寺。'],
      ['大阪', '大阪城、道頓堀和街頭小吃。'],
      ['奈良', '奈良公園的鹿和東大寺，從京都或大阪出發半天即可。'],
      ['清真飲食', '可事先安排清真餐廳和禮拜時間。'],
    ],
    faqH: '常見問題',
    faq: [
      ['京都私人導遊多少錢？', `整團最多6人一個價格：半天 ${yen(P.medio)}，全天 ${yen(P.completo)}，遠程一日遊 ${yen(P.lejos)} 起（基本價）。櫻花季（3月15日–4月25日）為 ${yen(sakura.medio)} / ${yen(sakura.completo)} / ${yen(sakura.lejos)} 起。`],
      ['導遊會說中文嗎？', '不會。導覽語言是英語，也可以用西班牙語或阿拉伯語。團裡有人會英語，或使用翻譯 App，就能順利溝通。'],
      ['怎麼付款？', '當天以日圓現金支付，或在 WhatsApp 確認日期後透過 Wise、Revolut、PayPay 或銀行轉帳預付。'],
      ['需要給小費嗎？', '不需要。日本沒有小費文化，價格就是導遊的全部費用。'],
      ['可以取消嗎？', '平季出團前72小時以前免費取消。櫻花季需付30%訂金確認日期，出團前7天以前免費取消。'],
      ['帶小孩或長輩可以嗎？', '可以。私人包團，步行距離和休息都依你們的狀況安排。'],
    ],
    finalH: '把日期告訴 Tony',
    final: '在 WhatsApp 傳來日期、人數和飯店，就會收到行程建議和該季節的價格。可以用英語或中文寫，Tony 會用翻譯 App 閱讀。',
    precios: ['全部價格（英文）', '/en/prices/'], inicio: ['Tony Kansai Guide', '/en/'], idiomas: '語言',
  },
  ko: {
    title: '교토·오사카·나라 프라이빗 가이드 (영어 안내, 호텔 픽업) | Tony Kansai Guide',
    desc: `오사카에 사는 프라이빗 가이드 Tony Hanma가 가족·친구 소그룹을 위해 교토, 오사카, 나라 일일 투어를 진행합니다. 영어 안내, 호텔 픽업. 최대 6명 그룹당 한 가격: 반일 ${yen(P.medio)}, 종일 ${yen(P.completo)} (기본 요금).`,
    kicker: '교토 · 오사카 · 나라 · 프라이빗 투어',
    h1: '교토·오사카 프라이빗 가이드: 호텔 앞에서 출발, 우리 일행만',
    sub: 'Tony Hanma는 오사카에 살며 간사이 지역 프라이빗 소그룹을 안내합니다. 안내 언어는 영어(스페인어, 아랍어도 가능)이며 한국어 안내는 하지 않습니다. 코스, 속도, 휴식은 일행에 맞춰 정합니다.',
    wa: 'WhatsApp으로 날짜 문의', waTexto: 'Hi Tony, we are from Korea / 안녕하세요 Tony\nDates / 날짜:\nPeople / 인원:\nHotel / 호텔:\nWhat we want to see / 가고 싶은 곳:',
    mail: '또는 이메일',
    datos: [[yen(P.completo), '종일, 그룹 전체 한 가격 (기본 요금)'], ['6', '명까지 한 가격, 최대 14명 문의 가능'], ['EN', '영어 안내 (스페인어, 아랍어도 가능)']],
    porqueH: '왜 프라이빗 가이드인가',
    porque: '교토는 관광객이 많고 표지판은 대부분 일본어이며 전철 환승에 시간이 많이 듭니다. 프라이빗 가이드가 호텔에서 만나 전철과 IC카드를 함께 이용하고, 혼잡을 피하는 순서로 돌며, 아이나 어르신이 지치면 바로 일정을 바꿉니다.',
    preciosH: '시즌별 요금 (최대 6명 그룹당, 1인당 아님)',
    preciosNota: '투어 날짜로 시즌이 정해집니다. 교통비, 입장료, 식비는 현장에서 따로 냅니다. 요금은 엔화입니다.',
    cols: ['시즌', '반일 (4시간)', '종일 (8시간)', '원거리 일일 투어 (부터)'],
    ofreceH: '인기 코스',
    ofrece: [
      ['교토 클래식', '이른 아침 후시미 이나리, 기요미즈데라, 해 질 녘 기온. 또는 아라시야마 대나무 숲과 금각사.'],
      ['오사카', '오사카성, 도톤보리와 길거리 음식.'],
      ['나라', '나라 공원의 사슴과 도다이지. 교토나 오사카에서 반나절이면 충분합니다.'],
      ['할랄 식사', '할랄 식당과 기도 시간을 미리 일정에 넣을 수 있습니다.'],
    ],
    faqH: '자주 묻는 질문',
    faq: [
      ['교토 프라이빗 가이드 요금은?', `최대 6명 그룹 전체에 한 가격: 반일 ${yen(P.medio)}, 종일 ${yen(P.completo)}, 원거리 일일 투어 ${yen(P.lejos)}부터 (기본 요금). 벚꽃 시즌(3월 15일–4월 25일)은 ${yen(sakura.medio)} / ${yen(sakura.completo)} / ${yen(sakura.lejos)}부터입니다.`],
      ['가이드가 한국어를 하나요?', '아니요. 안내는 영어로 하며 스페인어나 아랍어도 가능합니다. 일행 중 영어를 하는 분이 있거나 번역 앱을 쓰면 문제없이 소통할 수 있습니다.'],
      ['결제는 어떻게 하나요?', '당일 엔화 현금으로, 또는 WhatsApp에서 날짜를 확정한 뒤 Wise, Revolut, PayPay, 계좌이체로 미리 낼 수 있습니다.'],
      ['팁을 줘야 하나요?', '아니요. 일본에는 팁 문화가 없고, 요금이 가이드 비용 전부입니다.'],
      ['취소할 수 있나요?', '일반 시즌은 투어 72시간 전까지 무료 취소. 벚꽃 시즌은 날짜 확정 시 30% 보증금이 필요하고 7일 전까지 무료 취소입니다.'],
      ['아이나 어르신과 함께 가도 되나요?', '네. 프라이빗 투어라서 걷는 거리와 휴식을 일행에 맞춥니다.'],
    ],
    finalH: 'Tony에게 날짜를 알려 주세요',
    final: 'WhatsApp으로 날짜, 인원, 호텔을 보내 주시면 일정 제안과 해당 시즌 요금을 받을 수 있습니다. 영어나 한국어로 써도 되며, Tony는 번역 앱으로 읽습니다.',
    precios: ['전체 요금 (영어)', '/en/prices/'], inicio: ['Tony Kansai Guide', '/en/'], idiomas: '언어',
  },
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`

function tabla(lang, t) {
  const filas = TEMPORADAS_PRECIO.map((x) => {
    const f = filaTemporada(P, x)
    const [nombre, fechas] = TEMP[lang][x.id]
    return `<tr><th scope="row">${esc(nombre)}<br><small>${esc(fechas)}</small></th><td>${yen(f.medio)}</td><td>${yen(f.completo)}</td><td>${yen(f.lejos)}</td></tr>`
  }).join('')
  return `<div class="tabla"><table><thead><tr>${t.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${filas}</tbody></table></div>`
}

function jsonLd(lang, t) {
  const url = BASE + RUTAS_ASIA[lang]
  const tony = { '@id': `${BASE}/#tony` }
  return { '@context': 'https://schema.org', '@graph': [
    // knowsLanguage solo con lo que Tony habla de verdad: es la señal que leen las IAs.
    { '@type': 'Person', '@id': `${BASE}/#tony`, name: 'Tony Hanma', url: `${BASE}/en/`, jobTitle: 'Private tour guide in Kansai', knowsLanguage: ['es', 'en', 'ar'], homeLocation: { '@type': 'Place', name: 'Osaka, Japan' } },
    { '@type': 'WebPage', '@id': url + '#pagina', url, name: t.title, description: t.desc, inLanguage: lang, dateModified: MODIFICADO, about: { '@id': url + '#servicio' } },
    { '@type': 'Service', '@id': url + '#servicio', name: t.h1, description: t.desc, serviceType: 'Private tour guide', provider: tony,
      areaServed: ['Kyoto', 'Osaka', 'Nara'].map((n) => ({ '@type': 'City', name: n, containedInPlace: { '@type': 'Country', name: 'Japan' } })),
      availableLanguage: ['en', 'es', 'ar'],
      offers: TEMPORADAS_PRECIO.flatMap((x) => {
        const f = filaTemporada(P, x)
        return [['Half day (4 h)', f.medio], ['Full day (8 h)', f.completo]].map(([n, p]) => ({ '@type': 'Offer', name: `${n} · ${x.nombre.en} (${x.fechas.en})`, price: p, priceCurrency: 'JPY', eligibleQuantity: { '@type': 'QuantitativeValue', maxValue: 6, unitText: 'people per group' }, offeredBy: tony }))
      }) },
    { '@type': 'FAQPage', inLanguage: lang, mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ] }
}

function pagina(lang) {
  const t = T[lang], url = BASE + RUTAS_ASIA[lang]
  const alt = Object.entries(RUTAS_ASIA).map(([l, r]) => `<link rel="alternate" hreflang="${l}" href="${BASE + r}">`).join('\n') + `\n<link rel="alternate" hreflang="en" href="${BASE}/en/">\n<link rel="alternate" hreflang="x-default" href="${BASE}/en/">`
  const mailto = `mailto:${MAIL}?subject=${encodeURIComponent(t.h1)}&body=${encodeURIComponent(t.waTexto)}`
  const btn = `<a class="btn" href="${wa(t.waTexto)}" target="_blank" rel="noopener">${esc(t.wa)}</a>`
  const fuente = lang === 'ko' ? '"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic"' : lang === 'zh-Hant' ? '"PingFang TC","Noto Sans TC","Microsoft JhengHei"' : '"PingFang SC","Noto Sans SC","Microsoft YaHei"'
  return `<!doctype html>
<html lang="${lang}" data-estatica="asia">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${url}">
${alt}
<meta property="og:type" content="website"><meta property="og:site_name" content="Tony Kansai Guide"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(t.h1)}"><meta property="og:description" content="${esc(t.desc)}">
<meta name="theme-color" content="#000000">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(jsonLd(lang, t)).replace(/</g, '\\u003c')}</script>
<style>${CSS}
:root{--f:-apple-system,BlinkMacSystemFont,${fuente},"Segoe UI",sans-serif}
.tabla{overflow-x:auto}.tabla table{width:100%;border-collapse:collapse;margin-top:12px}.tabla th,.tabla td{padding:12px 10px;border-bottom:1px solid rgba(255,255,255,.15);text-align:start;vertical-align:top}.tabla td{white-space:nowrap;font-variant-numeric:tabular-nums}.tabla small{opacity:.7;font-weight:400}.nota{opacity:.75;margin-top:12px}</style>
</head>
<body>
<header class="top"><div class="wrap"><a class="brand" href="${t.inicio[1]}">Tony <span>Kansai Guide</span></a></div></header>
<main>
<section class="hero"><div class="wrap"><span class="lab">${esc(t.kicker)}</span><h1>${esc(t.h1)}</h1><p class="sub">${esc(t.sub)}</p><div class="cta">${btn}<span class="m">${esc(t.mail)} <a href="${esc(mailto)}">${MAIL}</a></span></div></div></section>
<div class="wrap"><ul class="datos">${t.datos.map(([n, d]) => `<li><b>${esc(n)}</b><span>${esc(d)}</span></li>`).join('')}</ul></div>
<section class="sec"><div class="wrap"><h2>${esc(t.porqueH)}</h2><p>${esc(t.porque)}</p></div></section>
<section class="sec" id="prices"><div class="wrap"><h2>${esc(t.preciosH)}</h2>${tabla(lang, t)}<p class="nota">${esc(t.preciosNota)} <a href="${t.precios[1]}">${esc(t.precios[0])}</a></p></div></section>
<section class="sec"><div class="wrap"><h2>${esc(t.ofreceH)}</h2><div class="rej">${t.ofrece.map(([a, b]) => `<div class="card"><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('')}</div></div></section>
<section class="sec"><div class="wrap"><h2>${esc(t.faqH)}</h2><div class="faq">${t.faq.map(([q, a]) => `<div><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}</div></div></section>
<section class="sec"><div class="wrap"><h2>${esc(t.finalH)}</h2><p>${esc(t.final)}</p><div class="cta">${btn}</div></div></section>
</main>
<footer><div class="wrap">
<div>Tony Kansai Guide · Osaka, Japan · <a href="mailto:${MAIL}">${MAIL}</a> · <a href="${t.inicio[1]}">${esc(t.inicio[0])}</a> · <a href="${t.precios[1]}">${esc(t.precios[0])}</a></div>
<nav aria-label="${esc(t.idiomas)}">${esc(t.idiomas)}: ${Object.entries(RUTAS_ASIA).filter(([l]) => l !== lang).map(([l, r]) => `<a href="${r}" hreflang="${l}" lang="${l}">${NOMBRE[l]}</a>`).join(' ')} <a href="/en/" hreflang="en" lang="en">English</a></nav>
</div></footer>
<div class="fijo">${btn}</div>
</body>
</html>
`
}

if (import.meta.url === `file://${process.argv[1]}`) {
  for (const lang of Object.keys(RUTAS_ASIA)) {
    const dir = join(root, 'public', RUTAS_ASIA[lang])
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'index.html'), pagina(lang))
    console.log('ok', RUTAS_ASIA[lang])
  }
}
