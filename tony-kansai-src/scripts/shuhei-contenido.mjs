// Contenido de la sección de Shuhei (idiomas). Solo datos que constan (16-12-2026, por Tony):
// japonés nativo; francés C1 (certificado); español B2 (certificado pendiente);
// inglés TOEIC 880 (sin prueba oral). Precios (Luigi 24-12-2026: «desorbitados» para padres japoneses): francés/español/inglés 20.000 ¥/h online y 30.000 ¥/h en persona + transporte; clases de japonés para extranjeros 6.000 ¥/h. Sin reseñas, apellido ni experiencia inventada.
// Hasta que Shuhei dé su propio contacto, el LINE es el de trabajo de Tony y el WhatsApp es de prueba.

import { PAGINA_PADRES } from './shuhei-padres.mjs'
import { PAGINAS_BUSQUEDA } from './shuhei-busquedas.mjs'

// Instagram de Shuhei: poner aquí la URL completa cuando la dé; vacío = no sale en la web.
export const IG_URL = ''
export const LINE_URL = 'https://line.me/ti/p/HVsSYrtFPd'
export const WA_NUMERO = '34665777507' // WhatsApp de trabajo de Tony (ya público en la web); icono de prueba

// Textos de interfaz por idioma
export const UI = {
  ja: {
    nombre: 'しゅうへい', marca: 'しゅうへい｜語学・通訳・サポート', inicio: 'トップ', servicios: 'サービス', preguntas: 'よくある質問',
    contacto: 'まずはお気軽にご相談ください', contactoP: '内容・希望日時・レベルを書いてくだされば、折り返しご連絡します。レッスンの料金は決まっています。通訳・翻訳・同行などの料金は、内容を伺ったうえで、始める前にお伝えします。',
    line: 'LINEで相談', wa: 'WhatsApp', otros: '他のサービス', idiomas: '話せる言語', cred: '語学力',
    credL: ['日本語：母語', 'フランス語：C1（証明書あり）', 'スペイン語：B2（証明書は取得予定）', '英語：TOEIC 880（スピーキング試験は未受験）'],
    pie: 'このページは tonykansaiguide.com の一部です。', pieEnlace: 'Tony Kansai Guide（日本ガイド）', waTexto: 'こんにちは、しゅうへいさんのページを見て連絡しました。内容：',
    reserva: 'ご予約フォーム', sello: '語', saludo: 'ご相談は LINE または WhatsApp で。', lang: 'ja', cambiar: 'Languages'
  },
  es: {
    nombre: 'Shuhei', marca: 'Shuhei · idiomas, traducción y ayuda en Japón', inicio: 'Inicio', servicios: 'Servicios', preguntas: 'Preguntas frecuentes',
    contacto: 'Cuéntame qué necesitas', contactoP: 'Escribe qué necesitas, para cuándo y tu nivel de japonés. Se te responde con una propuesta. Las clases tienen precio fijo; el resto de servicios se acuerda antes de empezar.',
    line: 'Escribir por LINE', wa: 'WhatsApp', otros: 'Otros servicios', idiomas: 'Idiomas', cred: 'Idiomas y certificados',
    credL: ['Japonés: lengua materna', 'Francés: C1 (certificado)', 'Español: B2 (certificado pendiente)', 'Inglés: TOEIC 880 (sin prueba oral)'],
    pie: 'Esta página forma parte de tonykansaiguide.com.', pieEnlace: 'Tony Kansai Guide (guía en Japón)', waTexto: 'Hola, escribo desde la página de Shuhei (idiomas). Necesito: ',
    reserva: 'Formulario de reserva', sello: '語', saludo: 'Escríbenos por LINE o WhatsApp.', lang: 'es', cambiar: 'Languages'
  },
  en: {
    nombre: 'Shuhei', marca: 'Shuhei · languages, interpreting and help in Japan', inicio: 'Home', servicios: 'Services', preguntas: 'FAQ',
    contacto: 'Tell me what you need', contactoP: 'Write what you need, the dates and your Japanese level. You get a proposal back. Lessons have a fixed price; other services are priced before we start.',
    line: 'Message on LINE', wa: 'WhatsApp', otros: 'Other services', idiomas: 'Languages', cred: 'Languages and certificates',
    credL: ['Japanese: native', 'French: C1 (certified)', 'Spanish: B2 (certificate pending)', 'English: TOEIC 880 (no speaking test)'],
    pie: 'This page is part of tonykansaiguide.com.', pieEnlace: 'Tony Kansai Guide (guide in Japan)', waTexto: 'Hello, I am writing from Shuhei\'s page (languages). I need: ',
    reserva: 'Booking form', sello: '語', saludo: 'Message us on LINE or WhatsApp.', lang: 'en', cambiar: 'Languages'
  },
  fr: {
    nombre: 'Shuhei', marca: 'Shuhei · langues, interprétariat et aide au Japon', inicio: 'Accueil', servicios: 'Services', preguntas: 'Questions fréquentes',
    contacto: 'Dites-moi ce dont vous avez besoin', contactoP: 'Écrivez votre besoin, les dates et votre niveau de japonais. Vous recevez une proposition. Les cours ont un prix fixe ; pour les autres services, il est convenu avant de commencer.',
    line: 'Écrire sur LINE', wa: 'WhatsApp', otros: 'Autres services', idiomas: 'Langues', cred: 'Langues et certificats',
    credL: ['Japonais : langue maternelle', 'Français : C1 (certifié)', 'Espagnol : B2 (certificat à venir)', 'Anglais : TOEIC 880 (sans épreuve orale)'],
    pie: 'Cette page fait partie de tonykansaiguide.com.', pieEnlace: 'Tony Kansai Guide (guide au Japon)', waTexto: 'Bonjour, j\'écris depuis la page de Shuhei (langues). J\'ai besoin de : ',
    reserva: 'Formulaire de réservation', sello: '語', saludo: 'Écrivez-nous sur LINE ou WhatsApp.', lang: 'fr', cambiar: 'Languages'
  }
}

// Páginas: ruta bajo /shuhei/. hub = portada del idioma.
export const PAGINAS = [
  // ───────────── 日本語 ─────────────
  { lang: 'ja', slug: 'ja', hub: true,
    title: 'しゅうへい｜子どもと大人のフランス語・スペイン語レッスン、通訳・翻訳',
    desc: 'フランス語（C1）・スペイン語（B2）・英語のレッスンを日本語で説明。小学生から高校生のお子さまのフランス語も1対1で。通訳・翻訳、企業の言語対応も。オンライン・対面。',
    h1: 'フランス語・スペイン語・英語を、日本語で、わかりやすく。',
    lead: 'しゅうへいは日本語が母語で、フランス語・スペイン語・英語を話します。語学レッスン、通訳・翻訳、外国の方の手続きや日常のサポート、企業の言語対応まで、言葉に関わることをまとめてお手伝いします。',
    blocks: [
      { h: 'できること', ul: ['お子さまのフランス語・スペイン語レッスン（学校の授業、DELF・仏検、留学準備）', 'フランス語のレッスン（初心者から会話・試験対策まで）', 'スペイン語のレッスン（旅行会話から日常会話まで）', '英語のレッスン、TOEIC対策', 'オンライン、または対面（公園での会話練習など、場所は相談）', '日本語⇄フランス語・スペイン語・英語の通訳・翻訳', '外国の方の役所・銀行・病院などへの同行と通訳', '企業・旅行会社・店舗の外国語対応'] },
      { h: 'こんな方へ', ps: ['お子さまにフランス語やスペイン語を学ばせたい保護者の方。フランス語やスペイン語を、自分のペースで話せるようになりたい方。海外旅行・留学・仕事の前に、実際に使える言葉を身につけたい方。外国人のお客様や取引先への対応で困っている企業の方。日本で暮らす外国の方で、手続きや電話の対応に不安がある方。'] },
      { h: '進め方', ps: ['1. LINEかWhatsAppで、目的・希望日時・現在のレベルを送ってください。2. 内容に合わせた進め方と料金をご提案します。3. 納得いただけたら開始。オンラインか対面かは相談で決めます。'] }
    ],
    faq: [['料金はいくらですか？', 'フランス語・スペイン語・英語のレッスンはオンラインが1時間20,000円、対面が1時間30,000円（交通費別）、外国の方向けの日本語レッスンは1時間6,000円です。通訳・翻訳・同行などは内容（時間、場所）によって変わるため、ご相談のうえ事前にお伝えします。'], ['初心者でも大丈夫ですか？', 'はい。日本語で説明できるので、初心者の方にも向いています。'], ['対面はどこでできますか？', 'お住まいの地域に合わせて相談します。オンラインなら全国どこでも可能です。']] },
  PAGINA_PADRES,
  ...PAGINAS_BUSQUEDA,
  { lang: 'ja', slug: 'ja/furansugo-lesson', title: 'フランス語レッスン（日本語で説明）｜しゅうへい（フランス語C1）',
    desc: 'フランス語C1の日本人講師によるレッスン。初心者の入門、旅行・日常会話、留学準備まで。日本語でていねいに説明。オンライン・対面の相談可。',
    h1: 'フランス語レッスン｜日本語で説明、実際に話せるように',
    lead: 'しゅうへいはフランス語C1の証明書を持つ日本人です。文法を日本語で整理しながら、あいさつ・買い物・レストラン・旅行など、すぐ使える会話を中心に練習します。',
    blocks: [
      { h: 'レッスン内容', ul: ['発音とあいさつから始める入門', '旅行・日常会話（ホテル、レストラン、道案内）', '留学や仕事に向けた会話練習', '文法のつまずきを日本語で整理', '希望があれば、日本語⇄フランス語の簡単な翻訳練習'] },
      { h: '進め方', ps: ['最初に目的とレベルを聞き、あなたに合わせて内容を決めます。教材の指定がある場合は、それに合わせることもできます。1回の長さと頻度は相談で決めます。'] }
    ],
    faq: [['料金はいくらですか？', 'オンラインが1時間20,000円、対面が1時間30,000円（交通費別）です。'], ['子どもも受けられますか？', 'はい。小学生から高校生まで、日本語で説明しながら1対1で進めます。くわしくは「子どものフランス語レッスン」のページをご覧ください。'], ['試験対策はできますか？', 'はい。DELFや仏検に向けて、会話、聞き取り、読解、作文の練習ができます。試験の種類と日程を教えてください。合格をお約束するものではありません。'], ['体験はできますか？', '無料体験はありませんが、1回だけのお申し込みができます。1回受けてから、続けるかどうかをお決めください。']] },
  { lang: 'ja', slug: 'ja/supeingo-lesson', title: 'スペイン語レッスン（日本語で説明）｜しゅうへい（スペイン語B2）',
    desc: 'スペイン語B2の日本人講師によるレッスン。旅行会話・日常会話・基礎文法を日本語で説明。オンライン・対面の相談可。',
    h1: 'スペイン語レッスン｜旅行から日常会話まで',
    lead: 'しゅうへいのスペイン語はB2レベルです（証明書は取得予定）。日本語で文法のポイントを説明しながら、旅行や日常でよく使う表現を練習します。',
    blocks: [
      { h: 'レッスン内容', ul: ['あいさつ・自己紹介・買い物などの基本表現', '旅行会話（空港、ホテル、レストラン）', '動詞の活用など、つまずきやすい文法の整理', 'スペイン語圏の方との会話の準備'] },
      { h: '大切にしていること', ps: ['初心者の方には日本語で丁寧に、会話に慣れてきたらなるべくスペイン語で話す時間を増やします。レベルや目的に合わせて調整します。'] }
    ],
    faq: [['料金はいくらですか？', 'オンラインが1時間20,000円、対面が1時間30,000円（交通費別）です。'], ['子どもも受けられますか？', 'はい。年齢と目的に合わせて、日本語で説明しながら1対1で進めます。'], ['ネイティブの先生ではないのですか？', 'しゅうへいは日本語が母語です。日本語で説明できることが、日本人の学習者にとっての強みです。'], ['レベルは？', 'B2です（証明書は取得予定）。']] },
  { lang: 'ja', slug: 'ja/eigo-toeic-lesson', title: '英語レッスン・TOEIC対策｜しゅうへい（TOEIC 880）',
    desc: 'TOEIC 880の講師による英語レッスン。TOEICのリスニング・リーディング対策、日常英会話。オンライン・対面の相談可。',
    h1: '英語レッスンとTOEIC対策',
    lead: 'しゅうへいはTOEIC 880（リスニング・リーディング）です。スコアを伸ばしたい方、仕事や旅行で英語を使いたい方に、目的に合わせて練習をサポートします。',
    blocks: [
      { h: 'レッスン内容', ul: ['TOEICのリスニング・リーディング対策', '日常英会話、旅行英語', '仕事で使うメールや表現の確認'] },
      { h: 'お伝えしておくこと', ps: ['TOEIC 880はスピーキング試験を含まないスコアです。会話の練習もできますが、スピーキングの公式スコアはありません。'] }
    ],
    faq: [['料金はいくらですか？', 'オンラインが1時間20,000円、対面が1時間30,000円（交通費別）です。'], ['目標スコアに合わせられますか？', '現在のスコアと目標、試験日を教えてください。それに合わせて進め方を相談します。']] },
  { lang: 'ja', slug: 'ja/online-taimen-lesson', title: 'オンライン・対面の語学レッスン｜公園での会話練習も相談可｜しゅうへい',
    desc: 'フランス語・スペイン語・英語のレッスンを、オンラインまたは対面で。公園を歩きながらの会話練習など、場所と形式は相談で決められます。',
    h1: 'オンラインでも、対面でも。場所は相談で。',
    lead: '教室にこだわらず、あなたに合う形でレッスンをします。画面越しのオンライン、カフェや公園での対面など、続けやすい方法を一緒に決めましょう。',
    blocks: [
      { h: '形式', ul: ['オンライン（ビデオ通話）', '対面（カフェ、公園など。地域は相談）', '短時間の会話練習や、試験前の集中レッスン'] },
      { h: '流れ', ps: ['LINEかWhatsAppで希望の言語・目的・日時・場所を送ってください。対面は、お住まいの地域によってお受けできるか相談になります。'] }
    ],
    faq: [['海外からでも受けられますか？', 'オンラインなら可能です。時差は相談で調整します。']] },
  { lang: 'ja', slug: 'ja/tsuyaku-honyaku', title: '通訳・翻訳（日本語・フランス語・スペイン語・英語）｜しゅうへい',
    desc: '日本語⇄フランス語・スペイン語・英語の通訳・翻訳。商談、案内、メール、資料など。公的な宣誓翻訳ではありません。相談から見積もり。',
    h1: '通訳・翻訳｜日本語とフランス語・スペイン語・英語',
    lead: '日本語を母語とし、フランス語・スペイン語・英語を使えるしゅうへいが、会話の通訳や文書の翻訳をお手伝いします。',
    blocks: [
      { h: '対応できること', ul: ['商談・打ち合わせ・案内での通訳', 'メール、ウェブサイト、資料の翻訳', '店舗やホテルの案内文、メニューの翻訳', '旅行会社・ガイドの外国語対応の補助'] },
      { h: 'ご注意', ps: ['宣誓翻訳や公的機関に提出する認証付き翻訳は承っていません。必要な場合は、その旨を先にお伝えください。'] }
    ],
    faq: [['どの言語の組み合わせですか？', '日本語とフランス語、スペイン語、英語の間です。', ], ['急ぎでも頼めますか？', '内容と日程を送ってください。対応できるかどうかをお返事します。']] },
  { lang: 'ja', slug: 'ja/gaikokujin-sapoto', title: '外国人の生活サポート・手続き同行（通訳）｜しゅうへい',
    desc: '日本で暮らす・旅行する外国の方の、役所・銀行・病院・賃貸の手続き同行、電話や書類の通訳サポート。法的な代理ではなく通訳・同行です。',
    h1: '日本での手続きや連絡を、ことばの面からサポート',
    lead: '日本語が不安な外国の方のために、窓口への同行、電話のやり取り、書類の読み解きをお手伝いします。フランス語・スペイン語・英語に対応します。',
    blocks: [
      { h: 'サポート例', ul: ['役所・銀行・携帯ショップ・病院への同行と通訳', '不動産会社への問い合わせや内見の通訳', '書類や通知の内容の説明', '電話での問い合わせの通訳'] },
      { h: 'ご注意', ps: ['しゅうへいは弁護士・行政書士ではありません。法律上の代理や申請書類の作成代行はできません。ことばの面での同行・通訳・説明が中心です。'] }
    ],
    faq: [['同行の料金は？', '内容と時間によって変わります。事前にお伝えします。']] },

  // ───────────── Español ─────────────
  { lang: 'es', slug: 'es', hub: true,
    title: 'Shuhei: japonés nativo para clases, traducción y ayuda en Japón (ES, FR, EN)',
    desc: 'Japonés nativo que habla francés (C1), español (B2) e inglés: clases de japonés, traducción, interpretación, ayuda con trámites y apoyo a empresas.',
    h1: 'Un japonés nativo que habla español, francés e inglés',
    lead: 'Shuhei es japonés y habla francés (C1), español (B2, certificado pendiente) e inglés (TOEIC 880). Ayuda a quien quiere aprender japonés, a quien necesita traducir o hablar con una empresa japonesa y a quien necesita compañía para un trámite en Japón.',
    blocks: [
      { h: 'Qué ofrece', ul: ['Clases y conversación en japonés, online o en persona', 'Traducción e interpretación entre japonés y español, francés o inglés', 'Acompañamiento en trámites, llamadas y papeles', 'Apoyo de idiomas para empresas, tiendas, hoteles y agencias', 'Intermediario con compañías y proveedores japoneses'] },
      { h: 'Cómo se trabaja', ps: ['Escribes por LINE o WhatsApp con lo que necesitas y para cuándo. Se te propone cómo hacerlo y el precio antes de empezar. Online desde cualquier país; en persona, según la ciudad y a consultar.'] }
    ],
    faq: [['¿Cuánto cuesta?', 'Las clases de japonés cuestan 6.000 ¥ por hora, online o en persona. Traducción, interpretación y acompañamiento dependen del servicio, la duración y el lugar, y se acuerdan por escrito antes de empezar.'], ['¿Puedo aprender japonés sin saber nada?', 'Sí. Hay clases desde cero y también conversación para quien ya tiene base.'], ['¿Es traductor jurado?', 'No. Las traducciones no son juradas ni oficiales. Si necesitas una traducción jurada, dilo antes.']] },
  { lang: 'es', slug: 'es/clases-de-japones', title: 'Clases de japonés con un japonés nativo (en español, francés o inglés) | Shuhei',
    desc: 'Aprende japonés con un hablante nativo: conversación, pronunciación y vocabulario para viajar o vivir en Japón. Online o en persona, explicado en español.',
    h1: 'Clases de japonés con un hablante nativo',
    lead: 'Aprender con alguien que habla japonés de nacimiento y que, además, ha estudiado idiomas, ayuda a entender por qué se dice cada cosa. Shuhei explica en español, francés o inglés según prefieras.',
    blocks: [
      { h: 'Qué se puede trabajar', ul: ['Conversación para viajar o vivir en Japón', 'Pronunciación y entonación naturales', 'Frases útiles: restaurantes, transporte, compras, médico', 'Preparar una entrevista, un viaje o una mudanza', 'Práctica de conversación paseando, si se quedan en persona'] },
      { h: 'Antes de empezar', ps: ['Dinos tu nivel, tu objetivo y cuánto tiempo tienes. Shuhei no es una academia ni tiene título oficial de profesor de japonés: ofrece práctica y conversación con un nativo, adaptada a ti.'] }
    ],
    faq: [['¿Se explica en español?', 'Sí, el español de Shuhei es B2. También puede explicar en francés (C1) o inglés.'], ['¿Se puede preparar el JLPT?', 'Se puede practicar conversación y vocabulario. Si buscas preparación específica de un examen, pregúntalo antes.']] },
  { lang: 'es', slug: 'es/traductor-interprete-japones', title: 'Traductor e intérprete de japonés (ES, FR, EN) para viajes y negocios | Shuhei',
    desc: 'Interpretación y traducción entre japonés y español, francés o inglés: reuniones, llamadas, correos, menús y documentos. No son traducciones juradas.',
    h1: 'Traducción e interpretación de japonés',
    lead: 'Para hablar con una empresa japonesa, entender un documento o hacerte entender en una gestión. Shuhei es japonés nativo y trabaja con español, francés e inglés.',
    blocks: [
      { h: 'Casos habituales', ul: ['Reuniones y visitas con empresas japonesas', 'Correos y mensajes a proveedores o alojamientos', 'Menús, folletos, páginas web y documentos', 'Llamadas a hoteles, restaurantes o tiendas'] },
      { h: 'Importante', ps: ['Las traducciones no son juradas ni tienen validez oficial. Para trámites oficiales te indicamos qué se necesita antes de empezar.'] }
    ],
    faq: [['¿En qué idiomas?', 'Japonés con español, francés o inglés.'], ['¿Se puede hacer por teléfono o videollamada?', 'Sí, se puede acordar según el caso.']] },
  { lang: 'es', slug: 'es/acompanante-tramites-japon', title: 'Acompañante para trámites y llamadas en Japón (español, francés, inglés) | Shuhei',
    desc: 'Ayuda con idioma para ir al ayuntamiento, banco, hospital, alquiler de piso o llamadas en Japón. Acompaña e interpreta; no es abogado ni gestor.',
    h1: 'Compañía e interpretación para tus trámites en Japón',
    lead: 'Si necesitas ir a una ventanilla, llamar a una empresa o entender un papel en japonés, Shuhei puede acompañarte o ayudarte a distancia con el idioma.',
    blocks: [
      { h: 'Ejemplos', ul: ['Ayuntamiento, banco, teléfono móvil, hospital', 'Preguntas a inmobiliarias y visitas a pisos', 'Explicar el contenido de un aviso o formulario', 'Llamadas a empresas con interpretación'] },
      { h: 'Lo que no es', ps: ['Shuhei no es abogado ni gestor administrativo (gyōsei shoshi). No presenta trámites en tu nombre ni da asesoría legal: ayuda con el idioma y la comunicación.'] }
    ],
    faq: [['¿Dónde puede acompañar?', 'Depende de la ciudad. Escribe dónde estás y para cuándo, y se confirma.'], ['¿Cuánto cuesta?', 'Se acuerda antes según horas y lugar.']] },
  { lang: 'es', slug: 'es/para-empresas-y-agencias', title: 'Apoyo en japonés para empresas, hoteles y agencias (ES, FR, EN) | Shuhei',
    desc: 'Intermediación y comunicación en japonés para empresas, agencias y tiendas que trabajan con Japón: correos, llamadas, reuniones y contenidos.',
    h1: 'Un puente de idioma entre tu empresa y Japón',
    lead: 'Para agencias, tiendas, hoteles y empresas que trabajan con clientes o proveedores japoneses y necesitan hablar claro, también en japonés.',
    blocks: [
      { h: 'Qué se puede hacer', ul: ['Comunicación con proveedores y clientes japoneses', 'Reuniones y llamadas con interpretación', 'Traducción de textos para web, carteles y presentaciones', 'Preparar y revisar mensajes en japonés'] },
      { h: 'Cómo empezar', ps: ['Cuéntanos qué empresa eres, qué necesitas y para cuándo. Se te propone un formato (por horas o por proyecto) y el precio antes de empezar.'] }
    ],
    faq: [['¿Trabaja con agencias de viajes?', 'Sí, puede ayudar con la comunicación en japonés. Esta página forma parte de la web de Tony Kansai Guide, que trabaja con agencias.']] },

  // ───────────── English ─────────────
  { lang: 'en', slug: 'en', hub: true,
    title: 'Shuhei: Japanese lessons, interpreting and help in Japan (EN, FR, ES)',
    desc: 'Native Japanese speaker with French (C1), Spanish (B2) and English (TOEIC 880): Japanese lessons, interpreting, translation and help with paperwork in Japan.',
    h1: 'A native Japanese speaker who also speaks English, French and Spanish',
    lead: 'Shuhei is Japanese and speaks French (C1), Spanish (B2, certificate pending) and English (TOEIC 880). Shuhei helps people who want to learn Japanese, who need to talk to a Japanese company, or who need language help with something in Japan.',
    blocks: [
      { h: 'What Shuhei offers', ul: ['Japanese conversation lessons, online or in person', 'Interpreting and translation between Japanese and English, French or Spanish', 'Company for errands, calls and paperwork', 'Language support for businesses, shops, hotels and agencies'] },
      { h: 'How it works', ps: ['Send a message on LINE or WhatsApp with what you need and when. You get a proposal and a price before anything starts. Online from anywhere; in person depends on the city.'] }
    ],
    faq: [['How much does it cost?', 'Japanese lessons are 6,000 yen per hour, online or in person. Translation, interpreting and accompaniment depend on the service, length and place, and are agreed in writing before starting.'], ['Is Shuhei a sworn translator?', 'No. Translations are not sworn or official. Tell us first if you need a certified translation.'], ['Can I learn Japanese from zero?', 'Yes. There are beginner lessons and conversation practice for those who already have a base.']] },
  { lang: 'en', slug: 'en/japanese-conversation-lessons', title: 'Japanese lessons with a native speaker, explained in English | Shuhei',
    desc: 'Learn Japanese with a native speaker: conversation, pronunciation and practical phrases for travel or life in Japan. Online or in person.',
    h1: 'Japanese conversation lessons with a native speaker',
    lead: 'Learning with someone who speaks Japanese from birth and has studied other languages helps you understand why things are said the way they are. Shuhei explains in English, French or Spanish.',
    blocks: [
      { h: 'What you can practise', ul: ['Conversation for travel or living in Japan', 'Natural pronunciation and intonation', 'Useful phrases: restaurants, transport, shopping, clinics', 'Preparing for an interview, a trip or a move', 'Walking conversation practice, if we meet in person'] },
      { h: 'What this is', ps: ['This is conversation practice with a native speaker, adapted to you. It is not an accredited Japanese-language school. Tell us your level and goal when you write.'] }
    ],
    faq: [['Do you teach in English?', 'Yes. Shuhei\'s English is TOEIC 880 (listening and reading, no speaking test). Shuhei can also explain in French or Spanish.']] },
  { lang: 'en', slug: 'en/interpreter-translator-japan', title: 'Japanese interpreter and translator (EN, FR, ES) for travel and business | Shuhei',
    desc: 'Interpreting and translation between Japanese and English, French or Spanish for meetings, calls, emails, menus and documents. Not sworn translation.',
    h1: 'Japanese interpreting and translation',
    lead: 'For talking to a Japanese company, understanding a document or getting your point across. Shuhei is a native Japanese speaker and works with English, French and Spanish.',
    blocks: [
      { h: 'Typical jobs', ul: ['Meetings and visits with Japanese companies', 'Emails and messages to suppliers or accommodation', 'Menus, brochures, websites and documents', 'Phone calls to hotels, restaurants or shops'] },
      { h: 'Please note', ps: ['Translations are not sworn and have no official validity. For official procedures we tell you what is required before starting.'] }
    ],
    faq: [['Which language pairs?', 'Japanese with English, French or Spanish.']] },
  { lang: 'en', slug: 'en/paperwork-and-errands-japan', title: 'Help with paperwork, errands and calls in Japan (EN, FR, ES) | Shuhei',
    desc: 'A Japanese speaker to come with you or help remotely with the city office, bank, hospital, rentals and phone calls in Japan. Language help, not legal advice.',
    h1: 'Language help for paperwork and errands in Japan',
    lead: 'If you need to go to a counter, call a company or understand a Japanese document, Shuhei can come with you or help you remotely with the language.',
    blocks: [
      { h: 'Examples', ul: ['City office, bank, mobile phone shop, hospital', 'Questions to real-estate agents and apartment viewings', 'Explaining a notice or a form', 'Phone calls with interpreting'] },
      { h: 'What this is not', ps: ['Shuhei is not a lawyer or an administrative scrivener (gyosei shoshi). Shuhei does not file procedures on your behalf or give legal advice. Shuhei helps with language and communication.'] }
    ],
    faq: [['Where can Shuhei go with me?', 'It depends on the city. Tell us where you are and when, and we confirm.']] },

  // ───────────── Français ─────────────
  { lang: 'fr', slug: 'fr', hub: true,
    title: 'Shuhei : cours de japonais, interprétariat et aide au Japon (FR, EN, ES)',
    desc: 'Japonais de langue maternelle, français C1, espagnol B2 et anglais TOEIC 880 : cours de japonais, interprétariat, traduction et aide pour vos démarches.',
    h1: 'Un Japonais qui parle français, anglais et espagnol',
    lead: 'Shuhei est japonais et parle français (niveau C1), espagnol (B2, certificat à venir) et anglais (TOEIC 880). Shuhei aide ceux qui veulent apprendre le japonais, parler à une entreprise japonaise ou être accompagnés pour une démarche au Japon.',
    blocks: [
      { h: 'Les services proposés', ul: ['Cours et conversation en japonais, en ligne ou en personne', 'Interprétariat et traduction entre japonais et français, anglais ou espagnol', 'Accompagnement pour démarches, appels et papiers', 'Soutien linguistique pour entreprises, boutiques, hôtels et agences'] },
      { h: 'Comment ça se passe', ps: ['Écrivez sur LINE ou WhatsApp avec votre besoin et vos dates. Vous recevez une proposition et un prix avant de commencer. En ligne de n\'importe où ; en personne selon la ville.'] }
    ],
    faq: [['Combien ça coûte ?', 'Les cours de japonais coûtent 6 000 ¥ de l\'heure, en ligne ou en personne. Traduction, interprétariat et accompagnement dépendent du service, de la durée et du lieu, et le prix est convenu avant de commencer.'], ['Shuhei est-il traducteur assermenté ?', 'Non. Les traductions ne sont ni assermentées ni officielles. Précisez-le avant si vous avez besoin d\'une traduction certifiée.']] },
  { lang: 'fr', slug: 'fr/cours-de-japonais', title: 'Cours de japonais avec un locuteur natif, expliqués en français | Shuhei',
    desc: 'Apprenez le japonais avec un locuteur natif qui parle français (C1) : conversation, prononciation, phrases utiles au Japon. En ligne ou en personne.',
    h1: 'Cours de japonais avec un locuteur natif',
    lead: 'Apprendre avec quelqu\'un dont le japonais est la langue maternelle, et qui parle français au niveau C1, aide à comprendre pourquoi on dit les choses ainsi. Les explications se font en français, en anglais ou en espagnol.',
    blocks: [
      { h: 'Ce qu\'on peut travailler', ul: ['Conversation pour voyager ou vivre au Japon', 'Prononciation et intonation naturelles', 'Phrases utiles : restaurant, transports, achats, médecin', 'Préparer un entretien, un voyage ou un déménagement'] },
      { h: 'À savoir', ps: ['Il s\'agit de pratique et de conversation avec un natif, adaptées à votre niveau. Ce n\'est pas une école de langue accréditée. Indiquez votre niveau et votre objectif en écrivant.'] }
    ],
    faq: [['Les cours sont-ils en français ?', 'Oui : le français de Shuhei est certifié C1. Shuhei peut aussi expliquer en anglais ou en espagnol.']] },
  { lang: 'fr', slug: 'fr/interprete-traducteur-japon', title: 'Interprète et traducteur japonais (FR, EN, ES) pour voyage et affaires | Shuhei',
    desc: 'Interprétariat et traduction entre japonais et français, anglais ou espagnol : réunions, appels, courriels, menus et documents. Traductions non assermentées.',
    h1: 'Interprétariat et traduction japonais',
    lead: 'Pour parler à une entreprise japonaise, comprendre un document ou vous faire comprendre lors d\'une démarche. Shuhei est de langue maternelle japonaise et travaille en français, anglais et espagnol.',
    blocks: [
      { h: 'Cas fréquents', ul: ['Réunions et visites avec des entreprises japonaises', 'Courriels et messages à des fournisseurs ou hébergements', 'Menus, brochures, sites web et documents', 'Appels à des hôtels, restaurants ou boutiques', 'Accompagnement pour mairie, banque, hôpital ou location (langue seulement, pas de conseil juridique)'] },
      { h: 'Important', ps: ['Les traductions ne sont pas assermentées et n\'ont pas de valeur officielle. Shuhei n\'est ni avocat ni conseiller administratif : Shuhei aide pour la langue et la communication.'] }
    ],
    faq: [['Quelles langues ?', 'Japonais avec français, anglais ou espagnol.']] }
]

// Páginas equivalentes entre idiomas (hreflang). El hub lleva x-default a /shuhei/; el resto, a la inglesa.
export const ALTERNAS = [
  { 'x-default': '', ja: 'ja', es: 'es', en: 'en', fr: 'fr' },
  { 'x-default': 'en/japanese-conversation-lessons', es: 'es/clases-de-japones', en: 'en/japanese-conversation-lessons', fr: 'fr/cours-de-japonais' },
  { 'x-default': 'en/interpreter-translator-japan', ja: 'ja/tsuyaku-honyaku', es: 'es/traductor-interprete-japones', en: 'en/interpreter-translator-japan', fr: 'fr/interprete-traducteur-japon' },
  { 'x-default': 'en/paperwork-and-errands-japan', ja: 'ja/gaikokujin-sapoto', es: 'es/acompanante-tramites-japon', en: 'en/paperwork-and-errands-japan' }
]

// Portada raíz /shuhei/ (selector de idioma)
export const RAIZ = {
  title: 'Shuhei: japonés nativo | レッスン・通訳 | lessons, interpreting, cours',
  desc: 'Japonés nativo que habla francés, español e inglés. Lessons, interpreting and translation in Japan. フランス語・スペイン語・英語のレッスンと通訳。',
  h1: 'Shuhei',
  lead: 'Lenguas, clases y ayuda en Japón. Languages, lessons and help in Japan. 語学・通訳・サポート. Langues, cours et aide au Japon.',
  tarjetas: [
    { lang: 'ja', t: '日本語', d: 'フランス語・スペイン語・英語のレッスン、通訳・翻訳、手続きサポート', href: '/shuhei/ja/' },
    { lang: 'es', t: 'Español', d: 'Clases de japonés, traducción, trámites y apoyo para empresas', href: '/shuhei/es/' },
    { lang: 'en', t: 'English', d: 'Japanese lessons, interpreting and help with errands in Japan', href: '/shuhei/en/' },
    { lang: 'fr', t: 'Français', d: 'Cours de japonais, interprétariat et aide au Japon', href: '/shuhei/fr/' }
  ]
}
