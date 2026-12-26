import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { WA_TONY } from './contenido'
import type { Lang } from '../lib/i18n'

/**
 * «Vocecita» de reserva: tras 60 s de visita activa, una voz (la del propio
 * navegador, Web Speech API: gratis, sin claves ni servidores nuestros) dice
 * una broma en el idioma de la web invitando a reservar, y se puede charlar con
 * ella: botones de respuesta rápida o, si la persona quiere, el micrófono.
 *
 * Reglas de contenido: sólo bromas; nada de precios, plazos ni promesas (eso lo
 * dice Tony por WhatsApp). Nada de alcohol ni de Dios en las bromas.
 *
 * - Chrome/Safari no dejan hablar sin un toque previo: si no lo hubo, sale la
 *   burbuja con 🔊 y habla al pulsarlo.
 * - El micrófono sólo se pide al pulsar «Háblame» (en Chrome lo procesa Google).
 * - Una vez por sesión; «✕» la apaga para siempre en ese navegador.
 * - ?voz=ya → demo a los 3 s.
 */

const ESPERA_MS = 60_000
const CLAVE_APAGADA = 'tk-voz-off'
const CLAVE_SESION = 'tk-voz-hecha'

type Intencion = 'si' | 'pensando' | 'precio' | 'chiste' | 'gracias'

interface Textos {
  broma: string
  reservar: string
  hablame: string
  escuchando: string
  sinMic: string
  otra: string
  wa: string
  /** Botones de respuesta rápida (sin micrófono) */
  chips: Record<Intencion, string>
  /** Palabras que activan cada intención al reconocer voz (se miran en ORDEN) */
  claves: Record<Intencion, RegExp>
  /** Respuestas: rotan; «pensando» se pone dramática si insisten */
  resp: Record<Intencion, string[]>
  dramatica: string
  bcp: string
}

const T: Record<Lang, Textos> = {
  es: {
    broma: 'Oye… te escucho respirar. Llevas un minuto mirando y yo aquí, hablando sola. Reserva, anda, que luego dices que nadie te avisó.',
    reservar: 'Reservar', hablame: 'Háblame',
    escuchando: 'Te escucho… dime algo',
    sinMic: 'Tu navegador no me deja usar el micrófono. Usa los botones, que también muerdo poco.',
    otra: 'Te he oído, pero no te he entendido. Prueba con «sí», «lo pienso» o «cuéntame un chiste».',
    wa: 'Hola, quiero reservar un tour.',
    chips: { si: 'Sí, reservo', pensando: 'Lo estoy pensando', precio: '¿Cuánto cuesta?', chiste: 'Cuéntame un chiste', gracias: 'Gracias' },
    claves: {
      precio: /(cu[aá]nto|precio|cuesta|tarifa|barato|caro)/i,
      chiste: /(chiste|broma|gracios|r[ií]ete|divi[eé]rteme)/i,
      gracias: /(gracias|adi[oó]s|chao|hasta luego)/i,
      pensando: /(\bno\b|luego|despu[eé]s|m[aá]s tarde|pens|dud|ver[eé]|no s[eé]|quiz[aá])/i,
      si: /((^|\s)s[ií](\s|[.,!?]|$)|vale|claro|reserv|venga|dale|\bok\b|okay|de acuerdo|adelante)/i,
    },
    resp: {
      si: ['¡Así me gusta! Te llevo a reservar antes de que te arrepientas.', '¡Por fin! Ya me estaba quedando afónica. Vamos.'],
      pensando: ['Pensar es gratis, pero los templos de Kioto no se visitan solos.', 'Tómate tu tiempo. Yo aquí, haciéndome la interesante.', 'Los ciervos de Nara también dudan, hasta que ven una galleta.'],
      precio: ['De precios entiendo poco, soy una voz. Tony te lo cuenta por WhatsApp, y preguntar es gratis y sin compromiso.'],
      chiste: ['¿Por qué el ciervo de Nara hace una reverencia? Porque quiere galleta. Y tú, ¿qué quieres?', 'Llevo un minuto aquí y ya me sé la web entera. Tú llevas un minuto y aún no has reservado. Qué dos tipos de personas hay.', '¿Cómo se llama una guía a la que nadie reserva? Una guía muy descansada.'],
      gracias: ['¡De nada! Y si reservas, mejor que mejor.', 'Hasta luego. Yo me quedo aquí, esperando, sin hacer ruido. Bueno, un poco.'],
    },
    dramatica: 'Voy a llorar… bueno, no, soy una voz, no tengo ojos. Pero me ha dolido.',
    bcp: 'es-ES',
  },
  en: {
    broma: "Hey… I can hear you browsing. It's been a whole minute and I'm just talking to myself here. Book already, so you can't say nobody warned you.",
    reservar: 'Book now', hablame: 'Talk to me',
    escuchando: 'Listening… say something',
    sinMic: "Your browser won't let me use the microphone. Use the buttons, I don't bite much.",
    otra: 'I heard you, but I did not catch that. Try “yes”, “thinking about it” or “tell me a joke”.',
    wa: 'Hello, I would like to book a tour.',
    chips: { si: 'Yes, book it', pensando: "I'm thinking", precio: 'How much?', chiste: 'Tell me a joke', gracias: 'Thanks' },
    claves: {
      precio: /(how much|price|cost|cheap|expensive|rate)/i,
      chiste: /(joke|funny|make me laugh|entertain)/i,
      gracias: /(thank|bye|see you|goodbye)/i,
      pensando: /(\bno\b|later|not now|maybe|think|not sure|let me see|don'?t know)/i,
      si: /(\byes\b|yeah|yep|sure|\bok\b|okay|book|let'?s go|go ahead|do it)/i,
    },
    resp: {
      si: ["That's what I like to hear! Taking you to book before you change your mind.", "Finally! I was getting hoarse. Let's go."],
      pensando: ["Thinking is free, but the temples of Kyoto won't visit themselves.", 'Take your time. I will be right here, acting mysterious.', 'The deer in Nara hesitate too, until they see a cracker.'],
      precio: ["I'm just a voice, I'm hopeless with prices. Tony will tell you on WhatsApp, and asking is free with no commitment."],
      chiste: ['Why does the deer in Nara bow? Because it wants a cracker. And you, what do you want?', "I've been here a minute and I already know the whole website. You've been here a minute and haven't booked. Two kinds of people, I suppose.", 'What do you call a guide nobody books? A very well-rested guide.'],
      gracias: ["You're welcome! And if you book, even better.", "See you later. I'll wait here, quietly. Well, a little quietly."],
    },
    dramatica: "I'm going to cry… well, no, I'm a voice, I have no eyes. But that hurt.",
    bcp: 'en-US',
  },
  ar: {
    broma: 'يا هلا… سامعك تتصفح. صار لك دقيقة وأنا أحكي مع نفسي. احجز يا غالي، وبعدين لا تقول ما نبّهني أحد.',
    reservar: 'احجز الآن', hablame: 'كلّمني',
    escuchando: 'أسمعك… قل شيئاً',
    sinMic: 'المتصفح ما بسمح لي بالميكروفون. استخدم الأزرار، أنا ما بعض كثير.',
    otra: 'سمعتك بس ما فهمت. جرّب «نعم» أو «بفكّر» أو «احكيلي نكتة».',
    wa: 'مرحباً، أريد حجز جولة.',
    chips: { si: 'نعم، احجز', pensando: 'بفكّر', precio: 'كم السعر؟', chiste: 'احكيلي نكتة', gracias: 'شكراً' },
    claves: {
      precio: /(كم|سعر|تكلف|غالي|رخيص)/,
      chiste: /(نكتة|نكته|اضحكني|مزح)/,
      gracias: /(شكرا|شكراً|مع السلامة|باي)/,
      pensando: /(لا |^لا$|لاحقا|لاحقاً|بعدين|بفكر|أفكر|مش متأكد|ما أدري|ممكن)/,
      si: /(نعم|أيوه|ايوه|تمام|حسنا|حسناً|احجز|يلا|ماشي)/,
    },
    resp: {
      si: ['هذا اللي أحبه! آخذك للحجز قبل ما تغيّر رأيك.', 'أخيراً! كاد صوتي يروح. يلا بنا.'],
      pensando: ['التفكير مجاني، بس معابد كيوتو ما بتزور حالها.', 'خذ وقتك. أنا هنا، عم أمثّل دور الغامضة.', 'حتى الغزلان في نارا بتتردد، لين تشوف بسكويتة.'],
      precio: ['أنا مجرد صوت وما بفهم بالأسعار. طوني بيخبرك عبر واتساب، والسؤال مجاني وبدون التزام.'],
      chiste: ['ليش الغزال في نارا بينحني؟ لأنه بدو بسكويتة. وإنت، شو بدك؟', 'صار لي دقيقة هون وحفظت الموقع كله، وإنت صار لك دقيقة وما حجزت. شو هالنوعين من الناس!'],
      gracias: ['العفو! وإذا حجزت أحلى وأحلى.', 'بشوفك. أنا بستنّى هون بهدوء. يعني تقريباً بهدوء.'],
    },
    dramatica: 'رح ابكي… لا، أنا صوت وما عندي عيون. بس انجرحت.',
    bcp: 'ar-SA',
  },
  ru: {
    broma: 'Эй… я слышу, как ты листаешь. Целая минута прошла, а я тут разговариваю сама с собой. Бронируй уже, чтобы потом не говорить, что тебя не предупредили.',
    reservar: 'Забронировать', hablame: 'Поговори со мной',
    escuchando: 'Слушаю… скажи что-нибудь',
    sinMic: 'Браузер не даёт мне микрофон. Пользуйся кнопками, я почти не кусаюсь.',
    otra: 'Я тебя услышала, но не поняла. Попробуй «да», «я думаю» или «расскажи шутку».',
    wa: 'Здравствуйте, хочу забронировать тур.',
    chips: { si: 'Да, бронирую', pensando: 'Я думаю', precio: 'Сколько стоит?', chiste: 'Расскажи шутку', gracias: 'Спасибо' },
    claves: {
      precio: /(сколько|цена|стоит|дорого|дёшево|дешево)/i,
      chiste: /(шутк|анекдот|рассмеши|смешн)/i,
      gracias: /(спасибо|пока|до свидания)/i,
      pensando: /((^|\s)нет(\s|[.,!?]|$)|потом|позже|не сейчас|думаю|подумаю|не уверен|не знаю|может)/i,
      si: /((^|\s)(да|давай|ок)(\s|[.,!?]|$)|конечно|хорошо|бронир|поехали)/i,
    },
    resp: {
      si: ['Вот это я люблю! Веду тебя бронировать, пока не передумал.', 'Наконец-то! Я уже охрипла. Поехали.'],
      pensando: ['Думать бесплатно, но храмы Киото сами себя не посетят.', 'Не торопись. Я тут, изображаю загадочность.', 'Олени в Наре тоже сомневаются, пока не увидят печеньку.'],
      precio: ['Я всего лишь голос, в ценах не разбираюсь. Тони расскажет в WhatsApp, а спросить бесплатно и ни к чему не обязывает.'],
      chiste: ['Почему олень в Наре кланяется? Потому что хочет печеньку. А ты чего хочешь?', 'Я тут минуту и уже знаю весь сайт. Ты тут минуту и ещё не забронировал. Бывают же люди.'],
      gracias: ['Пожалуйста! А если забронируешь, будет ещё лучше.', 'До встречи. Я подожду тут тихо. Ну, почти тихо.'],
    },
    dramatica: 'Сейчас заплачу… ладно, нет, я голос, у меня нет глаз. Но было обидно.',
    bcp: 'ru-RU',
  },
}

const ORDEN: Intencion[] = ['precio', 'chiste', 'gracias', 'pensando', 'si']

type Reconocedor = {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

function crearReconocedor(): Reconocedor | null {
  const w = window as unknown as { SpeechRecognition?: new () => Reconocedor; webkitSpeechRecognition?: new () => Reconocedor }
  const C = w.SpeechRecognition ?? w.webkitSpeechRecognition
  return C ? new C() : null
}

function elegirVoz(bcp: string): SpeechSynthesisVoice | undefined {
  const voces = window.speechSynthesis.getVoices()
  const base = bcp.split('-')[0]
  return voces.find((v) => v.lang.replace('_', '-') === bcp) ?? voces.find((v) => v.lang.toLowerCase().startsWith(base))
}

// En el móvil la burbuja ocupa media pantalla: si hay un botón de WhatsApp a la vista,
// lo taparía justo cuando alguien iba a escribir (visto en Clarity el 26-12-2026).
const esMovil = () => window.innerWidth <= 900
const taparia = () => esMovil() && Array.from(document.querySelectorAll('a[href*="wa.me"]')).some((a) => {
  if (a.closest('.v7-barra-movil')) return false
  const c = a.getBoundingClientRect()
  return c.height > 0 && c.bottom > 0 && c.top < window.innerHeight
})

export default function VozReserva() {
  const { lang } = useLanguage()
  const { pathname } = useLocation()
  const tx = T[lang] ?? T.en
  const [visible, setVisible] = useState(false)
  const [necesitaToque, setNecesitaToque] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [escuchando, setEscuchando] = useState(false)
  const [charlando, setCharlando] = useState(false)
  const reco = useRef<Reconocedor | null>(null)
  const txRef = useRef(tx)
  txRef.current = tx
  const turno = useRef<Record<string, number>>({})
  const noes = useRef(0)

  const hablar = useCallback((texto: string, alFallar?: () => void) => {
    const s = typeof window !== 'undefined' ? window.speechSynthesis : undefined
    if (!s) { alFallar?.(); return }
    s.cancel()
    const u = new SpeechSynthesisUtterance(texto)
    u.lang = txRef.current.bcp
    const v = elegirVoz(txRef.current.bcp)
    if (v) u.voice = v
    u.rate = 1.02
    u.pitch = 1.1
    u.onerror = (e) => { if (e.error === 'not-allowed') alFallar?.() }
    s.speak(u)
  }, [])

  useEffect(() => {
    if (pathname.startsWith('/admin')) return
    const demo = new URLSearchParams(location.search).get('voz') === 'ya'
    const espera = demo ? 3000 : ESPERA_MS
    try {
      if (!demo && (localStorage.getItem(CLAVE_APAGADA) || sessionStorage.getItem(CLAVE_SESION))) return
    } catch { /* sin almacenamiento: sale una vez por carga */ }
    let activo = 0
    const id = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return
      activo += 1000
      if (activo < espera || taparia()) return
      window.clearInterval(id)
      try { sessionStorage.setItem(CLAVE_SESION, '1') } catch { /* nada */ }
      setMensaje(txRef.current.broma)
      setVisible(true)
      const hayToque = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation?.hasBeenActive
      if (hayToque === false) { setNecesitaToque(true); return }
      hablar(txRef.current.broma, () => setNecesitaToque(true))
    }, 1000)
    return () => window.clearInterval(id)
  }, [pathname, hablar])

  useEffect(() => () => { window.speechSynthesis?.cancel(); reco.current?.stop() }, [])

  const reservar = useCallback(() => {
    const dest = document.getElementById('contacto')
    if (dest) dest.scrollIntoView({ behavior: 'smooth' })
    else window.open(`https://wa.me/${WA_TONY}?text=${encodeURIComponent(txRef.current.wa)}`, '_blank', 'noopener')
  }, [])

  const cerrar = (paraSiempre: boolean) => {
    window.speechSynthesis?.cancel()
    reco.current?.stop()
    if (paraSiempre) { try { localStorage.setItem(CLAVE_APAGADA, '1') } catch { /* nada */ } }
    setVisible(false)
  }

  /** Responde a una intención: rota las frases y se pone dramática si insisten con el «no». */
  const responder = useCallback((i: Intencion) => {
    const t = txRef.current
    setCharlando(true)
    let frase: string
    if (i === 'pensando') {
      noes.current += 1
      if (noes.current >= 4) { frase = t.dramatica; noes.current = 0 }
      else frase = t.resp.pensando[(noes.current - 1) % t.resp.pensando.length]
    } else {
      const lista = t.resp[i]
      const n = turno.current[i] ?? 0
      turno.current[i] = n + 1
      frase = lista[n % lista.length]
    }
    setMensaje(frase)
    hablar(frase)
    if (i === 'si') window.setTimeout(reservar, 3000)
  }, [hablar, reservar])

  const escuchar = () => {
    const r = crearReconocedor()
    if (!r) { setMensaje(tx.sinMic); return }
    window.speechSynthesis?.cancel()
    r.lang = tx.bcp
    r.interimResults = false
    r.maxAlternatives = 3
    r.onresult = (e) => {
      const dicho = Array.from(e.results[0] ?? []).map((a) => a.transcript).join(' ')
      const i = ORDEN.find((k) => tx.claves[k].test(dicho))
      if (i) responder(i)
      else { setMensaje(tx.otra); hablar(tx.otra) }
    }
    r.onerror = () => { setEscuchando(false); setMensaje(tx.sinMic) }
    r.onend = () => setEscuchando(false)
    reco.current = r
    setMensaje(tx.escuchando)
    setEscuchando(true)
    try { r.start() } catch { setEscuchando(false) }
  }

  if (!visible) return null
  const rtl = lang === 'ar'
  const pill = { background: '#f4ede2', color: '#2b2118', border: 0, borderRadius: 999, padding: '9px 13px', fontSize: 15, cursor: 'pointer' } as const
  const chips: Intencion[] = ['pensando', 'precio', 'chiste']
  return (
    <div
      role="status"
      aria-live="polite"
      dir={rtl ? 'rtl' : 'ltr'}
      style={{
        position: 'fixed', bottom: esMovil() ? 'calc(88px + env(safe-area-inset-bottom, 0px))' : 20, [rtl ? 'right' : 'left']: 20, zIndex: 60,
        maxWidth: 'min(360px, calc(100vw - 100px))', background: '#fff', color: '#2b2118',
        border: '1px solid #e7dccb', borderRadius: 16, padding: '14px 16px 12px',
        boxShadow: '0 10px 30px rgba(0,0,0,.18)', fontSize: 16, lineHeight: 1.45,
      }}
    >
      <button
        type="button" onClick={() => cerrar(true)} aria-label="✕"
        style={{ position: 'absolute', top: 4, [rtl ? 'left' : 'right']: 8, background: 'none', border: 0, fontSize: 18, cursor: 'pointer', color: '#8a7b68', padding: 8 }}
      >✕</button>
      <p style={{ margin: '0 22px 10px 0' }}>{mensaje}</p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" onClick={reservar} style={{ ...pill, background: '#b0301f', color: '#fff', padding: '10px 16px' }}>
          {tx.reservar}
        </button>
        {necesitaToque && (
          <button type="button" onClick={() => { setNecesitaToque(false); hablar(mensaje) }} style={pill}>🔊</button>
        )}
        <button type="button" onClick={escuchar} disabled={escuchando} style={pill}>🎤 {escuchando ? '…' : tx.hablame}</button>
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
        {chips.map((k) => (
          <button key={k} type="button" onClick={() => responder(k)} style={{ ...pill, fontSize: 14, padding: '7px 11px' }}>{tx.chips[k]}</button>
        ))}
        {charlando && (
          <button type="button" onClick={() => responder('gracias')} style={{ ...pill, fontSize: 14, padding: '7px 11px' }}>{tx.chips.gracias}</button>
        )}
      </div>
    </div>
  )
}
