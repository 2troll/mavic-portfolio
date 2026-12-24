// Páginas de reserva de Shuhei: /shuhei/{ja,es,fr,en}/reserva/ (formulario que NO envía nada a ningún servidor).
// El JS arma un resumen de texto, lo copia al portapapeles y abre el chat de LINE (LINE no admite texto precargado).
// Lo llama scripts/shuhei.mjs (generarReserva) con sus utilidades; aquí viven textos, campos, CSS y JS.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const DIAS = {
  ja: ['月', '火', '水', '木', '金', '土', '日'], es: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], fr: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']
}

// Textos por idioma. Pronombres de Shuhei neutros (se usa el nombre).
const T = {
  es: {
    title: 'Reservar clases o ayuda con Shuhei | Formulario de reserva', desc: 'Cuenta qué necesitas (clases, interpretación, traducción, trámites o mediación) y prepara un resumen para enviar a Shuhei por LINE. No se envía nada a ningún servidor.',
    h1: 'Reserva: cuéntame todo lo que necesitas', lead: 'Rellena solo lo que te sirva. Al final se genera un resumen para pegar en el chat de LINE de Shuhei, que te responderá con disponibilidad y precio.',
    honest: 'Cómo funciona: este formulario no envía nada por internet. Al pulsar el botón, el resumen se copia a tu portapapeles y se abre LINE. LINE no permite precargar texto, así que tienes que pegarlo en el chat (mantén pulsado y elige Pegar).',
    price: ['Clases de japonés: 6.000 ¥ por hora.', 'Clases de francés, español e inglés: 20.000 ¥ por hora online, 30.000 ¥ por hora en persona (transporte aparte).', 'Otros servicios: el precio se acuerda antes de empezar.', 'Pago con Wise o efectivo.', 'Cancelación gratis hasta 72 horas antes; después, la mitad.'],
    contact: 'Tus datos', name: 'Tu nombre', line: 'Tu ID o nombre en LINE', lineHelp: 'Para que Shuhei te encuentre y te responda.', needs: 'Qué necesitas', needsHelp: 'Marca uno o varios; aparecerán sus preguntas.',
    svc: { clases: 'Clases', interp: 'Interpretación y traducción', tramites: 'Trámites y acompañamiento', inter: 'Intermediación con empresas o agentes' },
    notes: 'Algo más que quieras contar', send: 'Enviar por LINE', preview: 'Resumen (puedes editarlo antes de enviar)', copied: 'Resumen copiado. Ahora pégalo en el chat de LINE que se acaba de abrir.', manual: 'No pude copiar solo: selecciona el resumen de abajo, cópialo y pégalo en LINE.', openLine: 'Abrir LINE de nuevo', needSvc: 'Marca al menos un servicio.', back: 'Volver a Shuhei', sumHead: 'Solicitud de reserva (web de Shuhei)', req: 'obligatorio', pick: 'Elige', lang: 'Idioma',
    f: {
      c_idioma: ['Idioma que quieres aprender', ['Francés', 'Español', 'Inglés', 'Japonés']], c_nivel: ['Nivel actual', ['Desde cero', 'Básico', 'Intermedio', 'Avanzado', 'No lo sé']],
      c_obj: ['Objetivo (viaje, examen, trabajo, conversación...)'], c_modo: ['Modalidad', ['Online', 'Presencial', 'Paseo por un parque']], c_ciudad: ['Ciudad y zona (si es presencial o paseo)'],
      c_freq: ['Frecuencia deseada', ['Una sola clase', '1 vez por semana', '2 veces por semana', '3 o más por semana', 'Aún no lo sé']], c_dias: ['Días posibles'], c_horas: ['Horas posibles (hora de Japón)'], c_edad: ['Edad del alumno (solo si es menor)'],
      i_de: ['Idioma de origen', ['Japonés', 'Francés', 'Español', 'Inglés', 'Otro']], i_a: ['Idioma de destino', ['Japonés', 'Francés', 'Español', 'Inglés', 'Otro']],
      i_serv: ['Servicio', ['Interpretación presencial', 'Interpretación online', 'Traducción de documento', 'Otro']], i_que: ['Tipo de documento o evento (reunión, visita, contrato...)'], i_fecha: ['Fecha o plazo'],
      i_quien: ['Solicitante', ['Particular', 'Empresa']], i_urg: ['Urgencia', ['Sin prisa', 'En una semana', 'En 48 horas', 'Hoy o mañana']], i_det: ['Lugar, duración o extensión aproximada'],
      t_que: ['Qué trámite necesitas (ayuntamiento, banco, móvil, médico, alquiler...)'], t_donde: ['Dónde (ciudad y oficina o lugar)'], t_fecha: ['Fecha deseada'], t_det: ['Qué idioma necesitas y otros detalles'],
      m_quien: ['Empresa o agente con quien hay que tratar'], m_nec: ['Qué necesitas conseguir o resolver'], m_fecha: ['Plazo'], m_det: ['Datos de contacto o contexto útil']
    }
  },
  en: {
    title: 'Book lessons or help with Shuhei | Booking form', desc: 'Tell us what you need (lessons, interpreting, translation, paperwork or mediation) and prepare a summary to send to Shuhei on LINE. Nothing is sent to any server.',
    h1: 'Booking: tell me everything you need', lead: 'Fill in only what applies. At the end a summary is generated for you to paste into Shuhei\u2019s LINE chat; Shuhei will reply with availability and price.',
    honest: 'How it works: this form sends nothing over the internet. When you press the button, the summary is copied to your clipboard and LINE opens. LINE cannot pre-fill text, so you need to paste it into the chat yourself (long-press, then Paste).',
    price: ['Japanese lessons: 6,000 yen per hour.', 'French, Spanish and English lessons: 20,000 yen per hour online, 30,000 yen per hour in person (transport extra).', 'Other services: the price is agreed before starting.', 'Payment by Wise or cash.', 'Free cancellation up to 72 hours before; after that, half is charged.'],
    contact: 'Your details', name: 'Your name', line: 'Your LINE ID or display name', lineHelp: 'So Shuhei can find you and reply.', needs: 'What do you need', needsHelp: 'Tick one or more; their questions will appear.',
    svc: { clases: 'Lessons', interp: 'Interpreting and translation', tramites: 'Paperwork and accompaniment', inter: 'Mediation with companies or agents' },
    notes: 'Anything else you want to add', send: 'Send via LINE', preview: 'Summary (you can edit it before sending)', copied: 'Summary copied. Now paste it into the LINE chat that just opened.', manual: 'I could not copy automatically: select the summary below, copy it and paste it into LINE.', openLine: 'Open LINE again', needSvc: 'Tick at least one service.', back: 'Back to Shuhei', sumHead: 'Booking request (Shuhei website)', req: 'required', pick: 'Choose', lang: 'Language',
    f: {
      c_idioma: ['Language you want to learn', ['French', 'Spanish', 'English', 'Japanese']], c_nivel: ['Current level', ['Complete beginner', 'Basic', 'Intermediate', 'Advanced', 'Not sure']],
      c_obj: ['Goal (travel, exam, work, conversation...)'], c_modo: ['Format', ['Online', 'In person', 'Walk in a park']], c_ciudad: ['City and area (if in person or walk)'],
      c_freq: ['Preferred frequency', ['One lesson only', 'Once a week', 'Twice a week', 'Three or more a week', 'Not sure yet']], c_dias: ['Possible days'], c_horas: ['Possible times (Japan time)'], c_edad: ['Student\u2019s age (only if a minor)'],
      i_de: ['Source language', ['Japanese', 'French', 'Spanish', 'English', 'Other']], i_a: ['Target language', ['Japanese', 'French', 'Spanish', 'English', 'Other']],
      i_serv: ['Service', ['Interpreting in person', 'Interpreting online', 'Document translation', 'Other']], i_que: ['Type of document or event (meeting, visit, contract...)'], i_fecha: ['Date or deadline'],
      i_quien: ['Requested by', ['Individual', 'Company']], i_urg: ['Urgency', ['No rush', 'Within a week', 'Within 48 hours', 'Today or tomorrow']], i_det: ['Place, duration or approximate length'],
      t_que: ['What errand or procedure (city hall, bank, phone, doctor, rental...)'], t_donde: ['Where (city and office or place)'], t_fecha: ['Preferred date'], t_det: ['Language needed and other details'],
      m_quien: ['Company or agent to deal with'], m_nec: ['What you need to get done'], m_fecha: ['Deadline'], m_det: ['Contact details or useful context']
    }
  },
  fr: {
    title: 'Réserver des cours ou une aide avec Shuhei | Formulaire de réservation', desc: 'Indiquez ce dont vous avez besoin (cours, interprétation, traduction, démarches ou médiation) et préparez un résumé à envoyer à Shuhei sur LINE. Rien n\u2019est envoyé à un serveur.',
    h1: 'Réservation : dites-moi tout ce dont vous avez besoin', lead: 'Remplissez seulement ce qui vous concerne. À la fin, un résumé est généré à coller dans le chat LINE de Shuhei, qui vous répondra avec ses disponibilités et le tarif.',
    honest: 'Fonctionnement : ce formulaire n\u2019envoie rien par internet. En appuyant sur le bouton, le résumé est copié dans votre presse-papiers et LINE s\u2019ouvre. LINE ne permet pas de pré-remplir un message : il faut le coller vous-même dans le chat (appui long, puis Coller).',
    price: ['Cours de japonais : 6 000 yens de l\u2019heure.', 'Cours de français, d\u2019espagnol et d\u2019anglais : 20 000 yens de l\u2019heure en ligne, 30 000 yens en personne (transport en plus).', 'Autres services : le prix est convenu avant de commencer.', 'Paiement par Wise ou en espèces.', 'Annulation gratuite jusqu\u2019à 72 heures avant ; ensuite, la moitié est due.'],
    contact: 'Vos coordonnées', name: 'Votre nom', line: 'Votre identifiant ou nom LINE', lineHelp: 'Pour que Shuhei vous retrouve et vous réponde.', needs: 'Votre besoin', needsHelp: 'Cochez une ou plusieurs options ; les questions correspondantes apparaissent.',
    svc: { clases: 'Cours', interp: 'Interprétation et traduction', tramites: 'Démarches et accompagnement', inter: 'Médiation avec des entreprises ou des agents' },
    notes: 'Autre chose à ajouter', send: 'Envoyer par LINE', preview: 'Résumé (modifiable avant l\u2019envoi)', copied: 'Résumé copié. Collez-le maintenant dans le chat LINE qui vient de s\u2019ouvrir.', manual: 'Copie automatique impossible : sélectionnez le résumé ci-dessous, copiez-le et collez-le dans LINE.', openLine: 'Rouvrir LINE', needSvc: 'Cochez au moins un service.', back: 'Retour à Shuhei', sumHead: 'Demande de réservation (site de Shuhei)', req: 'obligatoire', pick: 'Choisir', lang: 'Langue',
    f: {
      c_idioma: ['Langue à apprendre', ['Français', 'Espagnol', 'Anglais', 'Japonais']], c_nivel: ['Niveau actuel', ['Débutant complet', 'Élémentaire', 'Intermédiaire', 'Avancé', 'Je ne sais pas']],
      c_obj: ['Objectif (voyage, examen, travail, conversation...)'], c_modo: ['Format', ['En ligne', 'En présentiel', 'Promenade dans un parc']], c_ciudad: ['Ville et quartier (présentiel ou promenade)'],
      c_freq: ['Fréquence souhaitée', ['Un seul cours', 'Une fois par semaine', 'Deux fois par semaine', 'Trois fois ou plus par semaine', 'Pas encore décidé']], c_dias: ['Jours possibles'], c_horas: ['Horaires possibles (heure du Japon)'], c_edad: ['Âge de l\u2019élève (seulement si mineur)'],
      i_de: ['Langue source', ['Japonais', 'Français', 'Espagnol', 'Anglais', 'Autre']], i_a: ['Langue cible', ['Japonais', 'Français', 'Espagnol', 'Anglais', 'Autre']],
      i_serv: ['Service', ['Interprétation sur place', 'Interprétation en ligne', 'Traduction de document', 'Autre']], i_que: ['Type de document ou d\u2019événement (réunion, visite, contrat...)'], i_fecha: ['Date ou échéance'],
      i_quien: ['Demandeur', ['Particulier', 'Entreprise']], i_urg: ['Urgence', ['Pas pressé', 'Sous une semaine', 'Sous 48 heures', 'Aujourd\u2019hui ou demain']], i_det: ['Lieu, durée ou longueur approximative'],
      t_que: ['Quelle démarche (mairie, banque, téléphone, médecin, location...)'], t_donde: ['Où (ville et bureau ou lieu)'], t_fecha: ['Date souhaitée'], t_det: ['Langue nécessaire et autres détails'],
      m_quien: ['Entreprise ou agent à contacter'], m_nec: ['Ce qu\u2019il faut obtenir ou régler'], m_fecha: ['Échéance'], m_det: ['Coordonnées ou contexte utile']
    }
  },
  ja: {
    title: 'レッスン・通訳・手続きのご予約フォーム | しゅうへい', desc: 'レッスン、通訳・翻訳、手続きサポート、企業との連絡のご希望を入力すると、LINEで送る文章のまとめができます。入力した内容が自動で送信されることはありません。',
    h1: 'ご予約：ご希望をくわしくお知らせください', lead: '当てはまる項目だけ入力してください。最後に、しゅうへいのLINEに貼り付けるまとめが作られます。空き状況と料金は、LINEでお返事します。',
    honest: 'しくみ：このフォームはインターネットに何も送信しません。ボタンを押すと、まとめがクリップボードにコピーされ、LINEが開きます。LINEは文章の事前入力ができないため、トークに貼り付けてください（長押しして「ペースト」）。',
    price: ['フランス語・スペイン語・英語レッスン：オンライン1時間 20,000円、対面1時間 30,000円（交通費別）。', '日本語レッスン（外国の方向け）：1時間 6,000円。', 'その他のサービス：開始前に料金を相談して決めます。', 'お支払い：Wiseまたは現金。', '72時間前までキャンセル無料、それ以降は半額。'],
    contact: 'お客様の情報', name: 'お名前', line: 'LINEのIDまたは表示名', lineHelp: 'しゅうへいがLINEで見つけて返信するために必要です。', needs: 'ご希望の内容', needsHelp: '複数選べます。選ぶと、その質問が表示されます。',
    svc: { clases: 'レッスン', interp: '通訳・翻訳', tramites: '手続き・同行サポート', inter: '企業・担当者との仲介' },
    notes: 'その他、お伝えしたいこと', send: 'LINEで送る', preview: 'まとめ（送る前に編集できます）', copied: 'まとめをコピーしました。開いたLINEのトークに貼り付けてください。', manual: '自動でコピーできませんでした。下のまとめを選択してコピーし、LINEに貼り付けてください。', openLine: 'LINEをもう一度開く', needSvc: 'サービスを1つ以上選んでください。', back: 'しゅうへいのページへ戻る', sumHead: 'ご予約のご相談（しゅうへいのウェブサイト）', req: '必須', pick: '選択', lang: '言語',
    f: {
      c_idioma: ['学びたい言語', ['フランス語', 'スペイン語', '英語', '日本語']], c_nivel: ['現在のレベル', ['まったくの初心者', '初級', '中級', '上級', 'わからない']],
      c_obj: ['目的（旅行、試験、仕事、会話など）'], c_modo: ['受講方法', ['オンライン', '対面', '公園を散歩しながら']], c_ciudad: ['都市・エリア（対面・散歩の場合）'],
      c_freq: ['ご希望の頻度', ['1回のみ', '週1回', '週2回', '週3回以上', 'まだ決めていない']], c_dias: ['都合のよい曜日'], c_horas: ['都合のよい時間帯（日本時間）'], c_edad: ['生徒さんの年齢（未成年の場合のみ）'],
      i_de: ['元の言語', ['日本語', 'フランス語', 'スペイン語', '英語', 'その他']], i_a: ['訳す先の言語', ['日本語', 'フランス語', 'スペイン語', '英語', 'その他']],
      i_serv: ['サービス', ['対面通訳', 'オンライン通訳', '書類の翻訳', 'その他']], i_que: ['書類またはイベントの種類（会議、見学、契約書など）'], i_fecha: ['日程または期限'],
      i_quien: ['ご依頼者', ['個人', '企業']], i_urg: ['お急ぎ度', ['急ぎではない', '1週間以内', '48時間以内', '今日か明日']], i_det: ['場所、所要時間、または分量のめやす'],
      t_que: ['手続きの内容（役所、銀行、携帯、病院、賃貸など）'], t_donde: ['場所（都市と窓口・施設）'], t_fecha: ['ご希望の日'], t_det: ['必要な言語、その他の詳細'],
      m_quien: ['やり取りが必要な企業・担当者'], m_nec: ['実現・解決したいこと'], m_fecha: ['期限'], m_det: ['連絡先、参考になる情報']
    }
  }
}

// Estructura de los servicios: [id, tipo, ancho completo?]. Tipos: t texto, s select, c checks, a textarea, d fecha, n número corto.
const SERV = {
  clases: [['c_idioma', 's'], ['c_nivel', 's'], ['c_obj', 'a'], ['c_modo', 'c'], ['c_ciudad', 't'], ['c_freq', 's'], ['c_dias', 'dias'], ['c_horas', 't'], ['c_edad', 't']],
  interp: [['i_de', 's'], ['i_a', 's'], ['i_serv', 's'], ['i_que', 't'], ['i_fecha', 'd'], ['i_quien', 's'], ['i_urg', 's'], ['i_det', 'a']],
  tramites: [['t_que', 'a'], ['t_donde', 't'], ['t_fecha', 'd'], ['t_det', 'a']],
  inter: [['m_quien', 't'], ['m_nec', 'a'], ['m_fecha', 'd'], ['m_det', 'a']]
}

const CSS = `
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;font:400 16px/1.65 var(--sans);color:#e6f1fa;background:radial-gradient(1200px 600px at 70% -10%,#1d3a55 0,transparent 60%),linear-gradient(180deg,#0a1520 0,#0f2133 55%,#0a1520 100%) fixed;min-height:100vh}
:root{--sans:system-ui,-apple-system,"Hiragino Sans","Noto Sans JP","Segoe UI",sans-serif;--mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;--ice:linear-gradient(180deg,#eaf6ff 0,#a9d4f2 100%);--ink:#0f2238;--glass:rgba(255,255,255,.07);--edge:rgba(255,255,255,.22)}
.wrap{max-width:760px;margin:0 auto;padding:0 20px}
header.top{border-bottom:1px solid var(--edge)}header.top .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-top:10px;padding-bottom:10px}
.brand{display:inline-flex;align-items:center;gap:10px;min-height:44px;color:#e6f1fa;text-decoration:none;font:500 1rem var(--mono)}.brand img{border-radius:9px;width:40px;height:40px}
nav.lang{display:flex;flex-wrap:wrap}nav.lang a{display:inline-flex;align-items:center;min-height:44px;padding:0 10px;color:#bcd6ea;text-decoration:none;font:400 .85rem var(--mono)}nav.lang a[aria-current]{color:#fff;text-decoration:underline;text-underline-offset:4px}
main{padding:36px 0 56px}
.et{font:500 12px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:#8fb3cf;margin:0 0 14px}
h1{font-size:clamp(1.6rem,6vw,2.4rem);line-height:1.2;letter-spacing:-.02em;font-weight:500;margin:0 0 14px;color:#fff}
html[lang=ja] h1,html[lang=ja] p{word-break:auto-phrase;line-break:strict}
.lead{color:#c9deee;margin:0 0 20px}
.nota{border:1px solid var(--edge);background:var(--glass);border-radius:16px;padding:16px 18px;margin:0 0 16px;font-size:.95rem;color:#d6e7f4}
ul.precio{list-style:none;margin:0 0 24px;padding:0;display:grid;gap:6px;font:400 .9rem var(--mono);color:#d6e7f4}ul.precio li::before{content:"\\00b7\\00a0";color:#8fb3cf}
fieldset,.tarj{border:1px solid var(--edge);background:var(--glass);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-radius:16px;padding:20px 18px;margin:0 0 18px;min-width:0}
legend,h2.leg{font:500 1.05rem var(--mono);color:#fff;padding:0 6px;margin:0}
.f{margin:0 0 16px;min-width:0}.f:last-child{margin-bottom:0}
label.l,.f>span.l{display:block;font-size:.92rem;color:#cfe3f2;margin-bottom:6px}.ay{display:block;font-size:.82rem;color:#8fb3cf;margin-top:4px}
input[type=text],input[type=date],select,textarea{width:100%;min-height:44px;padding:10px 12px;font:400 16px/1.4 var(--sans);color:var(--ink);background:#f2f9ff;border:1px solid #fff;border-radius:10px}
textarea{min-height:96px;resize:vertical}
.ops{display:flex;flex-wrap:wrap;gap:8px}
.ops label{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:6px 14px;border:1px solid var(--edge);border-radius:9999px;cursor:pointer;font-size:.92rem;color:#e6f1fa;background:rgba(255,255,255,.05)}
.ops input{width:20px;height:20px;accent-color:#a9d4f2;margin:0}
.ops label:has(input:checked){background:var(--ice);color:var(--ink);border-color:#fff}
:focus-visible{outline:3px solid #fff;outline-offset:2px;box-shadow:0 0 0 5px #3b82c4}
.btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:12px 26px;border-radius:9999px;border:1px solid #fff;background:var(--ice);color:var(--ink);font:500 1rem var(--mono);text-decoration:none;cursor:pointer;transition:filter .2s,transform .2s}
.btn:hover{filter:brightness(1.06)}.btn:active{transform:translateY(1px)}
.btn.sec{background:rgba(255,255,255,.08);color:#e6f1fa;border-color:var(--edge)}
.acc{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:8px 0 16px}
#estado{min-height:1.6em;margin:0 0 12px;color:#cfe8ff;font-size:.95rem}#estado.err{color:#ffc9c9}
#prev{font:400 .85rem/1.5 var(--mono);min-height:180px}
.vol{display:none}
footer{border-top:1px solid var(--edge);padding:20px 0 32px;color:#8fb3cf;font-size:.85rem}footer a{color:#cfe8ff;display:inline-flex;min-height:44px;align-items:center}
.req{color:#8fb3cf;font-size:.85em}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function campo(lang, id, tipo) {
  const t = T[lang]
  const [lab, opts] = t.f[id]
  const L = esc(lab)
  if (tipo === 's') return `<div class="f"><label class="l" for="${id}">${L}</label><select id="${id}" name="${id}"><option value="">${esc(t.pick)}</option>${opts.map((o) => `<option>${esc(o)}</option>`).join('')}</select></div>`
  if (tipo === 'a') return `<div class="f"><label class="l" for="${id}">${L}</label><textarea id="${id}" name="${id}" rows="3"></textarea></div>`
  if (tipo === 'd') return `<div class="f"><label class="l" for="${id}">${L}</label><input type="date" id="${id}" name="${id}"></div>`
  if (tipo === 'c' || tipo === 'dias') {
    const lista = tipo === 'dias' ? DIAS[lang] : opts
    return `<div class="f" role="group" aria-labelledby="${id}-l" data-g="${id}"><span class="l" id="${id}-l">${L}</span><div class="ops">${lista.map((o, i) => `<label><input type="checkbox" name="${id}" value="${esc(o)}">${esc(o)}</label>`).join('')}</div></div>`
  }
  return `<div class="f"><label class="l" for="${id}">${L}</label><input type="text" id="${id}" name="${id}" autocomplete="off"></div>`
}

// JS en línea: sin dependencias. Muestra solo las secciones marcadas, arma el resumen, copia y abre LINE.
const js = (lang, lineUrl) => {
  const t = T[lang]
  const cfg = { line: lineUrl, head: t.sumHead, copied: t.copied, manual: t.manual, needSvc: t.needSvc, needName: t.name + ' (' + t.req + ')', needLine: t.line + ' (' + t.req + ')' }
  return `(function(){var C=${JSON.stringify(cfg).replace(/</g, '\\u003c')};var f=document.getElementById('rf'),est=document.getElementById('estado'),prev=document.getElementById('prev'),box=document.getElementById('prevbox');
var svc=[].slice.call(f.querySelectorAll('input[name=svc]'));
function sync(){svc.forEach(function(c){var s=document.getElementById('s-'+c.value);if(s)s.hidden=!c.checked});}
svc.forEach(function(c){c.addEventListener('change',sync)});sync();
function lab(el){var l=el.querySelector('label.l,span.l');if(!l)return '';var c=l.cloneNode(true);[].slice.call(c.querySelectorAll('.req')).forEach(function(r){r.remove()});return c.textContent.replace(/\\s+/g,' ').trim()}
function lines(root){var o=[];[].slice.call(root.querySelectorAll('.f')).forEach(function(d){var v='';var g=d.getAttribute('data-g');if(g){v=[].slice.call(d.querySelectorAll('input:checked')).map(function(i){return i.value}).join(', ')}else{var i=d.querySelector('input,select,textarea');v=i?i.value.trim():''}if(v)o.push(lab(d)+': '+v)});return o}
function build(){var out=[C.head,''];var top=lines(document.getElementById('datos'));out=out.concat(top);
svc.forEach(function(c){if(!c.checked)return;var s=document.getElementById('s-'+c.value);out.push('');out.push('['+c.parentNode.textContent.trim()+']');out=out.concat(lines(s))});
var n=document.getElementById('notas');if(n&&n.value.trim()){out.push('');out.push(lab(n.parentNode)+': '+n.value.trim())}return out.join('\\n')}
function copiar(txt,fin){var ok=false;try{var a=document.createElement('textarea');a.value=txt;a.setAttribute('readonly','');a.style.cssText='position:fixed;left:-9999px;top:0';document.body.appendChild(a);a.select();ok=document.execCommand('copy');document.body.removeChild(a)}catch(e){}
if(ok||!(navigator.clipboard&&navigator.clipboard.writeText)){fin(ok);return}
navigator.clipboard.writeText(txt).then(function(){fin(true)},function(){fin(false)})}
function aviso(ok){est.className=ok?'':'err';est.textContent=ok?C.copied:C.manual;if(!ok){prev.focus();prev.select()}}
f.addEventListener('submit',function(e){e.preventDefault();est.className='';
var nm=document.getElementById('nombre'),ln=document.getElementById('lineid');if(!nm.value.trim()){est.className='err';est.textContent=C.needName;nm.focus();return}if(!ln.value.trim()){est.className='err';est.textContent=C.needLine;ln.focus();return}
if(!svc.some(function(c){return c.checked})){est.className='err';est.textContent=C.needSvc;svc[0].focus();return}
var txt=build();box.hidden=false;prev.value=txt;copiar(txt,aviso);window.open(C.line,'_blank','noopener')});
document.getElementById('relee').addEventListener('click',function(){var t=prev.value||build();copiar(t,aviso);window.open(C.line,'_blank','noopener')});
})();`
}

function jsonld(lang, url, base, foto) {
  const t = T[lang]
  return `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebPage', '@id': url, url, name: t.title, description: t.desc, inLanguage: lang, about: { '@id': `${base}/shuhei/#shuhei` } },
      { '@type': 'Person', '@id': `${base}/shuhei/#shuhei`, name: lang === 'ja' ? 'しゅうへい' : 'Shuhei', image: `${base}${foto}`, url: `${base}/shuhei/` }
    ]
  }).replace(/</g, '\\u003c')}</script>`
}

// Genera las 4 páginas y devuelve los slugs (para rutas/sitemap).
export function generarReserva({ root, base, foto, og, lineUrl, fuentes, etiq }) {
  const slugs = []
  for (const lang of ['ja', 'es', 'en', 'fr']) {
    const t = T[lang]
    const slug = `${lang}/reserva`
    const url = `${base}/shuhei/${slug}/`
    const nav = ['ja', 'es', 'en', 'fr'].map((l) => `<a href="/shuhei/${l}/reserva/" hreflang="${l}"${l === lang ? ' aria-current="page"' : ''}>${etiq[l]}</a>`).join('')
    const secciones = Object.keys(SERV).map((k) => `<fieldset id="s-${k}" hidden><legend>${esc(t.svc[k])}</legend>${SERV[k].map(([id, tipo]) => campo(lang, id, tipo)).join('')}</fieldset>`).join('\n')
    const html = `<!doctype html>
<html lang="${lang}" data-estatica="shuhei">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="icon" href="/marcas/shuhei-icono.png" type="image/png">
<meta name="color-scheme" content="dark">
<link rel="canonical" href="${url}">
${['ja', 'es', 'en', 'fr'].map((l) => `<link rel="alternate" hreflang="${l}" href="${base}/shuhei/${l}/reserva/">`).join('\n')}
<meta property="og:type" content="website"><meta property="og:site_name" content="Tony Kansai Guide"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.desc)}"><meta property="og:url" content="${url}">${og(lang)}
${fuentes}<style>${CSS}</style>
${jsonld(lang, url, base, foto)}
</head>
<body>
<header class="top"><div class="wrap"><a class="brand" href="/shuhei/${lang}/"><img src="/marcas/shuhei.webp" alt="" width="34" height="34"><span>${lang === 'ja' ? 'しゅうへい' : 'Shuhei'}</span></a><nav class="lang" aria-label="Languages">${nav}</nav></div></header>
<main><div class="wrap">
<p class="et">${lang === 'ja' ? 'しゅうへい' : 'Shuhei'} · ${esc(etiq[lang])}</p>
<h1>${esc(t.h1)}</h1>
<p class="lead">${esc(t.lead)}</p>
<p class="nota">${esc(t.honest)}</p>
<ul class="precio">${t.price.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
<form id="rf" novalidate>
<fieldset id="datos"><legend>${esc(t.contact)}</legend>
<div class="f"><label class="l" for="nombre">${esc(t.name)} <span class="req">(${esc(t.req)})</span></label><input type="text" id="nombre" name="nombre" autocomplete="name" required></div>
<div class="f"><label class="l" for="lineid">${esc(t.line)} <span class="req">(${esc(t.req)})</span></label><input type="text" id="lineid" name="lineid" autocomplete="off" required aria-describedby="lineh"><span class="ay" id="lineh">${esc(t.lineHelp)}</span></div>
</fieldset>
<fieldset><legend>${esc(t.needs)}</legend><p class="ay" style="margin:0 0 10px">${esc(t.needsHelp)}</p>
<div class="ops">${Object.keys(SERV).map((k) => `<label><input type="checkbox" name="svc" value="${k}">${esc(t.svc[k])}</label>`).join('')}</div></fieldset>
${secciones}
<div class="tarj"><div class="f"><label class="l" for="notas">${esc(t.notes)}</label><textarea id="notas" name="notas" rows="3"></textarea></div></div>
<p id="estado" role="status" aria-live="polite"></p>
<div class="acc"><button class="btn" type="submit">${esc(t.send)}</button></div>
<div id="prevbox" hidden><div class="f"><label class="l" for="prev">${esc(t.preview)}</label><textarea id="prev" rows="10"></textarea></div><button class="btn sec" type="button" id="relee">${esc(t.openLine)}</button></div>
</form>
</div></main>
<footer><div class="wrap"><a href="/shuhei/${lang}/">${esc(t.back)}</a></div></footer>
<script>${js(lang, lineUrl)}</script>
</body></html>
`
    // validación nativa mínima: required se comprueba en el submit del navegador solo si no hay novalidate; aquí se hace a mano abajo
    const dir = join(root, 'public', 'shuhei', slug)
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'index.html'), html)
    slugs.push(slug)
  }
  return slugs
}
