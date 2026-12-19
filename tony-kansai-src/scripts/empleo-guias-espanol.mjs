#!/usr/bin/env node
// Oferta de trabajo: guías que hablen español en todo Japón (16-12-2026).
// Abierta a estudiantes (también japoneses que estudian español), sin licencia.
// Genera dos páginas estáticas (data-estatica: rutas-estaticas.mjs no las pisa):
//   /es/empleo/guia-espanol-japon/          (español, la principal)
//   /ja/kyujin/supeingo-gaido/              (japonés, para estudiantes japoneses)
// Cada una lleva JobPosting (Google Empleos) y FAQPage en JSON-LD para buscadores e IAs.
// Tarifa pública: hasta 20.000 ¥ por jornada de 8 h. Ejecutar: node scripts/empleo-guias-espanol.mjs
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { cabeceraEsHTML, cabeceraEsCSS } from './cabecera-es.mjs'
import { pieEsHTML, pieEsCSS } from './pie-es.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://tonykansaiguide.com'
const WA = '34665777507'
const MAIL = 'tony@tonykansaiguide.com'
const PUBLICADO = '2026-12-16'
const CADUCA = '2027-06-30T23:59:00+09:00'

const RUTAS = { es: '/es/empleo/guia-espanol-japon/', ja: '/ja/kyujin/supeingo-gaido/' }
const NOMBRE_IDIOMA = { es: 'Español', ja: '日本語' }
const FOTO = '/familias/foto/fushimi'

const T = {
  es: {
    title: 'Trabajo de guía en español en Japón para estudiantes y residentes | Tony Kansai Guide',
    desc: 'Buscamos personas que hablen español en cualquier ciudad de Japón para guiar a viajeros: estudiantes, japoneses que hablan español y residentes. Jornada o media jornada, sin licencia, hasta 20.000 ¥ por día de 8 horas.',
    jobTitle: 'Guía turístico en español, freelance (estudiantes y residentes en Japón)',
    kicker: 'Freelance · Todo Japón · Abierto a estudiantes',
    h1: 'Trabaja de guía en español en Japón',
    sub: 'Viajeros de España y Latinoamérica nos piden guías en Osaka, Kioto, Nara, Tokio, Hiroshima y otras ciudades. Si hablas español y vives en Japón, aunque seas estudiante y no tengas licencia, puedes guiar con nosotros en tu propia ciudad.',
    wa: 'Apúntate por WhatsApp', mail: 'Apúntate por correo',
    ahoraH: 'Ahora mismo buscamos',
    ahora: 'Guías para un grupo de una agencia española (16 a 20 personas, transporte público): Kansai del 30 de mayo al 4 de junio de 2027 (Osaka, Kioto, Nara y un día en Hiroshima y Miyajima) y Tokio del 5 al 10 de junio de 2027. Puedes coger un bloque entero o solo algunos días.',
    trabajoH: 'El trabajo',
    trabajo: [
      'Guiar a viajeros que hablan español: familias, parejas, grupos pequeños y grupos de agencias.',
      'En tu ciudad o en la zona que conoces. Jornada completa (unas 8 horas) o media jornada (unas 4 horas).',
      'Jornada completa: hasta 20.000 ¥ por día. Media jornada: tarifa que acordamos contigo antes del tour.',
      'Tu transporte del día de trabajo va aparte de tu tarifa.',
      'Freelance: eliges los días que puedes. Sin mínimo y sin exclusividad.',
      'Antes de cada tour te damos la ruta, los horarios y una guía con la historia de cada sitio, explicada fácil.',
      'También puedes acompañar a estudiantes que llegan a Japón en sus primeros días (trenes, móvil, trámites del ayuntamiento, compras): <a href="/es/estudiantes-en-japon/">nuestro pack para estudiantes</a>.',
    ],
    perfilH: 'A quién buscamos',
    perfil: [
      'Personas que hablan español con fluidez: nativas o que lo han aprendido. Japoneses que estudian o hablan español, bienvenidos.',
      'Estudiantes de universidad, escuela de idiomas o máster, residentes, personas con visado de trabajo o working holiday.',
      'No hace falta licencia de guía: desde 2018 en Japón cualquiera puede guiar cobrando. Si ya has guiado, mejor, pero no es obligatorio.',
      'Ganas, puntualidad y buen trato con la gente. Que conozcas tu ciudad o tengas ganas de aprenderla.',
      'Tu estatus de residencia debe permitirte trabajar. Si tienes visado de estudiante, necesitas el permiso de actividad extra (資格外活動許可).',
    ],
    pasosH: 'Cómo apuntarte',
    pasos: [
      ['Mándanos un mensaje', 'Tu nombre, la ciudad donde vives, tus idiomas, si eres estudiante, los días que sueles tener libres y, si quieres, tu experiencia.'],
      ['Te contestamos', 'En 24 horas. Si encaja, hablamos un momento para conocernos y te explicamos cómo trabajamos.'],
      ['Primer tour', 'Te proponemos el siguiente tour que encaje con tus días y tu ciudad, con todo el plan preparado.'],
    ],
    privacidad: 'No publicamos tus datos. Solo los usamos para contactarte sobre tours.',
    faqH: 'Preguntas frecuentes',
    faq: [
      ['¿Necesito licencia de guía para trabajar de guía en Japón?', 'No. Desde la reforma de 2018 de la ley de guías-intérpretes (通訳案内士法), cualquier persona puede guiar a turistas cobrando en Japón. La licencia oficial solo es necesaria para usar el título de «guía-intérprete nacional».'],
      ['¿Puedo trabajar de guía si soy estudiante extranjero en Japón?', 'Sí, si tienes el permiso de actividad extra (資格外活動許可), que se suele pedir en el aeropuerto al llegar o en inmigración. Con visado de estudiante puedes trabajar hasta 28 horas por semana, y hasta 8 horas al día en las vacaciones largas de tu escuela. Por eso a los estudiantes les ofrecemos días sueltos o medias jornadas.'],
      ['Soy japonés y estudio español. ¿Puedo apuntarme?', 'Sí. Buscamos también estudiantes japoneses que hablen español para practicar con viajeros y ganar dinero. No hace falta un español perfecto: que te entiendan y que tengas ganas.'],
      ['¿Cuánto se cobra?', 'Hasta 20.000 ¥ por jornada completa de unas 8 horas. La media jornada se acuerda antes del tour. El transporte del día de trabajo va aparte.'],
      ['¿En qué ciudades?', 'Sobre todo Osaka, Kioto, Nara, Kobe, Hiroshima y Tokio, pero tenemos viajeros por todo Japón: apúntate desde cualquier ciudad.'],
      ['¿Tengo que saber mucha historia?', 'No. Te damos la ruta y una guía fácil con la historia de cada lugar para que puedas contarla con tus palabras.'],
    ],
    enlaces: 'Lo que reservan nuestros viajeros: tours privados en <a href="/es/osaka/">Osaka</a>, <a href="/es/kyoto/">Kioto</a>, <a href="/es/nara/">Nara</a> y <a href="/es/kobe/">Kobe</a>. Si eres mujer musulmana, mira también <a href="/es/empleo/guia-musulmana/">la oferta de guías musulmanas</a>.',
    compartirH: '¿Conoces a alguien?',
    compartir: 'Comparte esta página con tus compañeros de clase, tu grupo de la universidad o de intercambio.',
    copiar: 'Copiar enlace', copiado: 'Enlace copiado', waCompartir: 'Compartir por WhatsApp',
    waTexto: 'Hola, quiero apuntarme como guía en español.\nNombre:\nCiudad:\nIdiomas:\n¿Estudiante? (sí/no):\nDías libres:\nExperiencia (si tienes):',
    waShare: 'Trabajo de guía en español en Japón, abierto a estudiantes y sin licencia:',
    asunto: 'Quiero ser guía en español en Japón',
    credito: 'Foto: Fushimi Inari, Basile Morin, CC BY-SA 4.0',
    creditoUrl: 'https://commons.wikimedia.org/wiki/File:Double_torii_path_at_Fushimi_Inari_Taisha_Shrine,_Kyoto,_Japan.jpg',
    pie: 'Tony Kansai Guide · Guías en español en Japón',
  },
  ja: {
    title: 'スペイン語ガイド募集（学生歓迎・資格不要）日本全国 | Tony Kansai Guide',
    desc: 'スペイン語が話せる方を日本全国で募集しています。スペイン語を勉強中の日本人学生・留学生・在住者歓迎。通訳案内士の資格は不要。1日（8時間）最大20,000円、半日も可。',
    jobTitle: 'スペイン語観光ガイド（業務委託・学生歓迎）',
    kicker: '業務委託 · 日本全国 · 学生歓迎',
    h1: 'スペイン語ガイド募集',
    sub: 'スペインや中南米からの旅行者を、大阪・京都・奈良・東京・広島などで案内してくれる方を探しています。スペイン語を勉強している学生の方も大歓迎です。資格は不要。あなたの住んでいる街で働けます。',
    wa: 'WhatsAppで応募', mail: 'メールで応募',
    ahoraH: '現在の募集',
    ahora: 'スペインの旅行会社の団体（16〜20名、公共交通機関で移動）。関西：2027年5月30日〜6月4日（大阪・京都・奈良、広島・宮島への日帰り1日）、東京：2027年6月5日〜10日。全日程でも、数日だけでもOKです。',
    trabajoH: '仕事内容',
    trabajo: [
      'スペイン語を話す旅行者（家族、カップル、少人数グループ、旅行会社の団体）の観光案内。',
      'お住まいの街や詳しいエリアで。1日（約8時間）または半日（約4時間）。',
      '1日：最大20,000円。半日：ツアー前にご相談のうえ決定します。',
      '勤務日の交通費は報酬とは別です。',
      '業務委託：働ける日を選べます。最低日数なし、掛け持ちOK。',
      'ツアー前に、ルート・時間・各スポットの歴史をわかりやすくまとめた資料をお渡しします。',
    ],
    perfilH: '応募資格',
    perfil: [
      'スペイン語で会話ができる方（ネイティブでなくてもOK）。スペイン語を勉強中の日本人学生も歓迎。',
      '大学生・専門学校生・語学学校生・大学院生、日本在住の方。',
      '通訳案内士の資格は不要です（2018年の法改正以降、資格がなくても有償でガイドができます）。経験者は優遇。',
      '時間を守り、人と話すのが好きな方。',
      '外国籍の方は就労可能な在留資格、または資格外活動許可が必要です。',
    ],
    pasosH: '応募方法',
    pasos: [
      ['メッセージを送る', 'お名前、お住まいの街、話せる言語、学生かどうか、空いている曜日、（あれば）経験を教えてください。'],
      ['24時間以内に返信', '条件が合えば、少しお話をして仕事の進め方をご説明します。'],
      ['最初のツアー', 'あなたの街と空いている日に合うツアーを、プラン付きでご案内します。'],
    ],
    privacidad: '個人情報は公開しません。ツアーのご連絡にのみ使用します。',
    nota: '※ Tony は日本語を話せないため、この文章は翻訳ツールで翻訳しています。ご連絡はスペイン語または英語でお願いします（チームには日本語が話せるメンバーもいます）。',
    faqH: 'よくある質問',
    faq: [
      ['ガイドの仕事に通訳案内士の資格は必要ですか？', '不要です。2018年の通訳案内士法の改正により、資格がなくても有償で外国人旅行者を案内できるようになりました。'],
      ['スペイン語が完璧でなくても応募できますか？', 'はい。旅行者と会話ができれば大丈夫です。スペイン語を実際に使いながら収入を得られます。'],
      ['報酬はいくらですか？', '1日（約8時間）最大20,000円です。半日はツアー前に相談して決めます。交通費は別です。'],
      ['どの街で働けますか？', '主に大阪・京都・奈良・神戸・広島・東京ですが、日本全国から応募できます。'],
    ],
    enlaces: '',
    compartirH: '友だちに教える',
    compartir: 'スペイン語のクラスや大学の友だちにシェアしてください。',
    copiar: 'リンクをコピー', copiado: 'コピーしました', waCompartir: 'WhatsAppでシェア',
    waTexto: 'Hola, quiero apuntarme como guía en español. / スペイン語ガイドに応募します。\nNombre / 名前:\nCiudad / 街:\nIdiomas / 言語:\nEstudiante / 学生 (sí/no):\nDías libres / 空いている日:',
    waShare: 'スペイン語ガイド募集（学生歓迎・資格不要）:',
    asunto: 'スペイン語ガイド応募 / Guía en español',
    credito: '写真：伏見稲荷大社, Basile Morin, CC BY-SA 4.0',
    creditoUrl: 'https://commons.wikimedia.org/wiki/File:Double_torii_path_at_Fushimi_Inari_Taisha_Shrine,_Kyoto,_Japan.jpg',
    pie: 'Tony Kansai Guide · 日本全国のスペイン語ガイド',
  },
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const sinEtiquetas = (s) => s.replace(/<[^>]+>/g, '')
const waLink = (texto) => `https://wa.me/${WA}?text=${encodeURIComponent(texto)}`

const CIUDADES = [['Osaka', 'Osaka'], ['Kyoto', 'Kyoto'], ['Nara', 'Nara'], ['Kobe', 'Hyogo'], ['Hiroshima', 'Hiroshima'], ['Tokyo', 'Tokyo']]

function jobPosting(lang, t) {
  const lugar = ([ciudad, region]) => ({ '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: ciudad, addressRegion: region, addressCountry: 'JP' } })
  const html = `<p>${esc(t.sub)}</p><h3>${esc(t.ahoraH)}</h3><p>${esc(t.ahora)}</p><h3>${esc(t.trabajoH)}</h3><ul>${t.trabajo.map((x) => `<li>${esc(sinEtiquetas(x))}</li>`).join('')}</ul><h3>${esc(t.perfilH)}</h3><ul>${t.perfil.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><h3>${esc(t.pasosH)}</h3><ol>${t.pasos.map(([a, b]) => `<li>${esc(a)}: ${esc(b)}</li>`).join('')}</ol>`
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: t.jobTitle,
    description: html,
    inLanguage: lang,
    datePosted: PUBLICADO,
    validThrough: CADUCA,
    employmentType: ['CONTRACTOR', 'PART_TIME'],
    hiringOrganization: { '@type': 'Organization', name: 'Tony Kansai Guide', sameAs: `${BASE}/`, logo: `${BASE}/firma/sp/mini/tkg-v4.png` },
    jobLocation: CIUDADES.map(lugar),
    baseSalary: { '@type': 'MonetaryAmount', currency: 'JPY', value: { '@type': 'QuantitativeValue', maxValue: 20000, unitText: 'DAY' } },
    educationRequirements: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'no requirements' },
    experienceRequirements: 'no requirements',
    directApply: false,
    url: BASE + RUTAS[lang],
  }
}

function faqPage(t) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }
}

const CSS_ES = `:root{--fg:#1e2a36;--suave:#515b67;--fondo:#fdeff2;--verde:#2d684c;--bermellon:#2d684c;--linea:#eccdd5;--rosa:#8e3b55}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--fondo);color:var(--fg);font:18px/1.7 'Source Sans 3',system-ui,sans-serif}
[dir=rtl] body,[lang=ar] body{font-family:Tajawal,system-ui,sans-serif}
h1,h2{font-family:Fraunces,Georgia,serif;font-weight:700;line-height:1.15;letter-spacing:-.01em}
[dir=rtl] h1,[dir=rtl] h2{font-family:Tajawal,system-ui,sans-serif;font-weight:800;letter-spacing:0}
a{color:var(--verde)}
.kap{max-width:1040px;margin:0 auto;padding:0 20px}
header{position:absolute;inset:0 0 auto;z-index:2}
header .kap{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-block:16px;flex-wrap:wrap}
header a,header b{color:#fff;text-decoration:none;font-weight:700}
.idiomas{display:flex;gap:8px;font-size:15px;color:rgba(255,255,255,.75)}.idiomas a{font-weight:600;color:rgba(255,255,255,.85)}
.heroe{position:relative;min-height:min(88vh,860px);display:flex;align-items:flex-end;color:#fff;background:#0c2724;overflow:hidden}
.heroe img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55}
.heroe::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(12,39,36,.35),rgba(12,39,36,.92))}
.heroe .kap{position:relative;z-index:1;padding-block:140px 72px;width:100%}
.kicker{display:inline-block;font-size:14px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#f3c9a8}
[dir=rtl] .kicker{letter-spacing:0}
.heroe h1{font-size:clamp(36px,6.4vw,68px);margin:12px 0 18px;max-width:14em}
.heroe p{font-size:clamp(18px,2.2vw,22px);max-width:36em;color:rgba(255,255,255,.92);margin:0 0 30px}
.btns{display:flex;gap:12px;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 24px;border-radius:999px;font-weight:700;text-decoration:none;border:2px solid transparent;font-size:17px;cursor:pointer;font-family:inherit}
.btn.wa{background:var(--bermellon);color:#fff}.btn.wa:hover{background:#23513c}
.btn.borde{border-color:currentColor;color:inherit;background:transparent}
.heroe .btn.borde{color:#fff}
.credito{position:absolute;z-index:1;inset-inline-end:12px;bottom:8px;font-size:12px;color:rgba(255,255,255,.65)}
.bloque{padding-block:64px 8px}
.bloque h2{font-size:clamp(28px,3.6vw,40px);margin:0 0 22px;color:var(--fg)}
.dos{display:grid;grid-template-columns:1fr 1fr;gap:56px}
ul.lista{list-style:none;margin:0;padding:0}
ul.lista li{position:relative;padding-inline-start:30px;margin-bottom:14px}
ul.lista li::before{content:"";position:absolute;inset-inline-start:0;top:.62em;width:12px;height:2px;background:var(--rosa)}
ol.pasos{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:28px;counter-reset:paso}
ol.pasos li{counter-increment:paso;border-top:2px solid var(--rosa);padding-top:16px}
ol.pasos li::before{content:counter(paso,decimal-leading-zero);display:block;font-family:Fraunces,Georgia,serif;font-size:34px;color:var(--rosa);line-height:1;margin-bottom:10px}
ol.pasos b{display:block;font-size:19px;margin-bottom:4px}
ol.pasos p{margin:0;color:var(--suave)}
.nota{color:var(--suave);font-size:16px;margin-top:28px}
.final{margin-top:72px;background:#ffffff;color:var(--fg);padding-block:64px}
.final h2{color:var(--fg)}.final p{color:var(--suave);max-width:34em}
.final .btn.borde{color:var(--fg)}
footer{padding-block:28px;font-size:15px;color:var(--suave)}
footer a{color:var(--suave)}
.rev{opacity:0;transform:translateY(18px);transition:opacity .7s ease,transform .7s ease}.rev.vis{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.rev{opacity:1;transform:none;transition:none}}
@media (max-width:760px){body{font-size:17px}.dos{grid-template-columns:1fr;gap:8px}ol.pasos{grid-template-columns:1fr}.btn{width:100%}.heroe .kap{padding-block:120px 56px}.bloque{padding-block:48px 0}}`
const CSS = `:root{--fg:#1d2422;--suave:#56605d;--fondo:#f6f1e8;--verde:#123f3a;--bermellon:#c4472f;--linea:#e2d9c8}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--fondo);color:var(--fg);font:18px/1.7 'Source Sans 3',system-ui,sans-serif}
[dir=rtl] body,[lang=ar] body{font-family:Tajawal,system-ui,sans-serif}
h1,h2{font-family:Fraunces,Georgia,serif;font-weight:700;line-height:1.15;letter-spacing:-.01em}
[dir=rtl] h1,[dir=rtl] h2{font-family:Tajawal,system-ui,sans-serif;font-weight:800;letter-spacing:0}
a{color:var(--verde)}
.kap{max-width:1040px;margin:0 auto;padding:0 20px}
header{position:absolute;inset:0 0 auto;z-index:2}
header .kap{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-block:16px;flex-wrap:wrap}
header a,header b{color:#fff;text-decoration:none;font-weight:700}
.idiomas{display:flex;gap:8px;font-size:15px;color:rgba(255,255,255,.75)}.idiomas a{font-weight:600;color:rgba(255,255,255,.85)}
.heroe{position:relative;min-height:min(88vh,860px);display:flex;align-items:flex-end;color:#fff;background:#0c2724;overflow:hidden}
.heroe img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55}
.heroe::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(12,39,36,.35),rgba(12,39,36,.92))}
.heroe .kap{position:relative;z-index:1;padding-block:140px 72px;width:100%}
.kicker{display:inline-block;font-size:14px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#f3c9a8}
[dir=rtl] .kicker{letter-spacing:0}
.heroe h1{font-size:clamp(36px,6.4vw,68px);margin:12px 0 18px;max-width:14em}
.heroe p{font-size:clamp(18px,2.2vw,22px);max-width:36em;color:rgba(255,255,255,.92);margin:0 0 30px}
.btns{display:flex;gap:12px;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 24px;border-radius:999px;font-weight:700;text-decoration:none;border:2px solid transparent;font-size:17px;cursor:pointer;font-family:inherit}
.btn.wa{background:var(--bermellon);color:#fff}.btn.wa:hover{background:#a93a25}
.btn.borde{border-color:currentColor;color:inherit;background:transparent}
.heroe .btn.borde{color:#fff}
.credito{position:absolute;z-index:1;inset-inline-end:12px;bottom:8px;font-size:12px;color:rgba(255,255,255,.65)}
.bloque{padding-block:64px 8px}
.bloque h2{font-size:clamp(28px,3.6vw,40px);margin:0 0 22px;color:var(--verde)}
.dos{display:grid;grid-template-columns:1fr 1fr;gap:56px}
ul.lista{list-style:none;margin:0;padding:0}
ul.lista li{position:relative;padding-inline-start:30px;margin-bottom:14px}
ul.lista li::before{content:"";position:absolute;inset-inline-start:0;top:.62em;width:12px;height:2px;background:var(--bermellon)}
ol.pasos{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:28px;counter-reset:paso}
ol.pasos li{counter-increment:paso;border-top:2px solid var(--verde);padding-top:16px}
ol.pasos li::before{content:counter(paso,decimal-leading-zero);display:block;font-family:Fraunces,Georgia,serif;font-size:34px;color:var(--bermellon);line-height:1;margin-bottom:10px}
ol.pasos b{display:block;font-size:19px;margin-bottom:4px}
ol.pasos p{margin:0;color:var(--suave)}
.nota{color:var(--suave);font-size:16px;margin-top:28px}
.final{margin-top:72px;background:var(--verde);color:#fff;padding-block:64px}
.final h2{color:#fff}.final p{color:rgba(255,255,255,.88);max-width:34em}
.final .btn.borde{color:#fff}
footer{padding-block:28px;font-size:15px;color:var(--suave)}
footer a{color:var(--suave)}
.rev{opacity:0;transform:translateY(18px);transition:opacity .7s ease,transform .7s ease}.rev.vis{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.rev{opacity:1;transform:none;transition:none}}
@media (max-width:760px){body{font-size:17px}.dos{grid-template-columns:1fr;gap:8px}ol.pasos{grid-template-columns:1fr}.btn{width:100%}.heroe .kap{padding-block:120px 56px}.bloque{padding-block:48px 0}}`


const CSS_EXTRA = `.ahora{margin-top:40px;background:#fff;border:2px solid var(--linea);border-radius:18px;padding:22px 26px}
.ahora h2{font-size:clamp(22px,2.8vw,30px);margin:0 0 8px}.ahora p{margin:0}
.faq details{border-top:1px solid var(--linea);padding:14px 0}.faq details:last-child{border-bottom:1px solid var(--linea)}
.faq summary{cursor:pointer;font-weight:700;font-size:19px;list-style-position:outside}
.faq details p{margin:10px 0 0;color:var(--suave)}
[lang=ja] body,body[lang=ja]{font-family:'Noto Sans JP',system-ui,sans-serif}
[lang=ja] h1,[lang=ja] h2{font-family:'Noto Sans JP',system-ui,sans-serif;font-weight:800;letter-spacing:0}
[lang=ja] .kicker{letter-spacing:.02em}`

function pagina(lang) {
  const t = T[lang]
  const es = lang === 'es'
  const url = BASE + RUTAS[lang]
  const alternos = Object.entries(RUTAS).map(([l, r]) => `<link rel="alternate" hreflang="${l}" href="${BASE + r}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${BASE + RUTAS.es}">`
  const idiomas = Object.entries(RUTAS).map(([l, r]) => l === lang ? `<b>${NOMBRE_IDIOMA[l]}</b>` : `<a href="${r}" hreflang="${l}" lang="${l}">${NOMBRE_IDIOMA[l]}</a>`).join('<span aria-hidden="true">·</span>')
  const otros = Object.entries(RUTAS).filter(([l]) => l !== lang).map(([l, r]) => ({ lang: l, ruta: r, texto: NOMBRE_IDIOMA[l] }))
  const mailto = `mailto:${MAIL}?subject=${encodeURIComponent(t.asunto)}&body=${encodeURIComponent(t.waTexto)}`
  return `<!doctype html>
<html lang="${lang}" data-estatica="empleo">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
${alternos}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Tony Kansai Guide">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(t.h1)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:image" content="${BASE}${FOTO}-1920.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${es ? '#fdeff2' : '#123f3a'}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(jobPosting(lang, t))}</script>
<script type="application/ld+json">${JSON.stringify(faqPage(t))}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Source+Sans+3:wght@400;600;700${es ? '' : '&family=Noto+Sans+JP:wght@400;700;800'}&display=swap">
<style>
${es ? CSS_ES + cabeceraEsCSS + pieEsCSS : CSS}
${CSS_EXTRA}
</style>
</head>
<body>
${es ? cabeceraEsHTML({ actual: RUTAS.es, idiomas: otros }) : `<header><div class="kap"><a href="/es/">Tony Kansai Guide</a><nav class="idiomas" aria-label="Language">${idiomas}</nav></div></header>`}
<main>
<section class="heroe">
  <img src="${FOTO}-1920.webp" srcset="${FOTO}-720.webp 720w, ${FOTO}-1080.webp 1080w, ${FOTO}-1920.webp 1920w" sizes="100vw" alt="" fetchpriority="high">
  <div class="kap">
    <span class="kicker">${t.kicker}</span>
    <h1>${t.h1}</h1>
    <p>${t.sub}</p>
    <div class="btns">
      <a class="btn wa" href="${waLink(t.waTexto)}" target="_blank" rel="noopener">${t.wa}</a>
      <a class="btn borde" href="${esc(mailto)}">${t.mail}</a>
    </div>
  </div>
  <a class="credito" href="${t.creditoUrl}" rel="noopener" target="_blank">${t.credito}</a>
</section>
<section class="kap rev"><div class="ahora"><h2>${t.ahoraH}</h2><p>${t.ahora}</p></div></section>
<section class="kap bloque dos">
  <div class="rev"><h2>${t.trabajoH}</h2><ul class="lista">${t.trabajo.map((x) => `<li>${x}</li>`).join('')}</ul>${t.enlaces ? `<p class="nota">${t.enlaces}</p>` : ''}</div>
  <div class="rev"><h2>${t.perfilH}</h2><ul class="lista">${t.perfil.map((x) => `<li>${x}</li>`).join('')}</ul></div>
</section>
<section class="kap bloque rev">
  <h2>${t.pasosH}</h2>
  <ol class="pasos">${t.pasos.map(([a, b]) => `<li><b>${a}</b><p>${b}</p></li>`).join('')}</ol>
  <p class="nota">${t.privacidad}</p>${t.nota ? `\n  <p class="nota">${t.nota}</p>` : ''}
</section>
<section class="kap bloque rev faq">
  <h2>${t.faqH}</h2>
  ${t.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n  ')}
</section>
<section class="final">
  <div class="kap rev">
    <h2>${t.compartirH}</h2>
    <p>${t.compartir}</p>
    <div class="btns">
      <a class="btn wa" href="https://wa.me/?text=${encodeURIComponent(t.waShare + ' ' + url)}" target="_blank" rel="noopener">${t.waCompartir}</a>
      <button class="btn borde" type="button" id="copiar" data-ok="${esc(t.copiado)}">${t.copiar}</button>
    </div>
  </div>
</section>
</main>
${es ? pieEsHTML({ idiomas: otros, extra: esc(t.pie) }) : `<footer><div class="kap">${t.pie} · <a href="mailto:${MAIL}">${MAIL}</a></div></footer>`}
<script>
document.getElementById('copiar').addEventListener('click',function(e){var b=e.currentTarget;navigator.clipboard&&navigator.clipboard.writeText(${JSON.stringify(url)}).then(function(){b.textContent=b.dataset.ok})});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('vis');io.unobserve(x.target)}})},{threshold:.15});document.querySelectorAll('.rev').forEach(function(el){io.observe(el)})}else{document.querySelectorAll('.rev').forEach(function(el){el.classList.add('vis')})}
</script>
${es ? '<script src="/caida.js" defer></script>\n' : ''}</body>
</html>
`
}

for (const lang of Object.keys(RUTAS)) {
  const dir = join(root, 'public', RUTAS[lang])
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), pagina(lang))
  console.log('ok', RUTAS[lang])
}
