import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { WA_TONY } from './contenido'
import type { Lang } from '../lib/i18n'

/**
 * «Vocecita» de reserva: tras 60 s de visita activa, una voz (la del propio
 * navegador, Web Speech API: gratis, sin claves ni servidores nuestros) dice
 * una broma en el idioma de la web invitando a reservar.
 *
 * - Chrome/Safari no dejan hablar sin que la persona haya tocado la página
 *   antes: si no hubo toque, sale la burbuja con un botón 🔊 y habla al pulsarlo.
 * - El micrófono es opcional y sólo se pide al pulsar «Háblame». Es el
 *   reconocimiento de voz del navegador (en Chrome lo procesa Google).
 * - Una sola vez por sesión; «✕» la apaga para siempre en ese navegador.
 */

const ESPERA_MS = 60_000
const CLAVE_APAGADA = 'tk-voz-off'
const CLAVE_SESION = 'tk-voz-hecha'

interface Textos {
  /** Locución (se oye) */
  broma: string
  reservar: string
  hablame: string
  escuchando: string
  sinMic: string
  /** Respuestas a lo que diga la persona */
  si: string
  no: string
  otra: string
  /** Mensaje de WhatsApp prellenado */
  wa: string
  /** Palabras que cuentan como «sí» / «no» al reconocer voz */
  palabrasSi: RegExp
  palabrasNo: RegExp
  /** Código BCP-47 para voz y reconocimiento */
  bcp: string
}

const T: Record<Lang, Textos> = {
  es: {
    broma: 'Oye… te escucho respirar. Llevas un minuto mirando y yo aquí, hablando sola. Reserva, anda, que luego dices que nadie te avisó.',
    reservar: 'Reservar',
    hablame: 'Háblame',
    escuchando: 'Te escucho… di «sí» o «luego»',
    sinMic: 'Tu navegador no deja usar el micrófono aquí. Pulsa Reservar y ya.',
    si: '¡Así me gusta! Te llevo a reservar.',
    no: 'Vale, vale. Pero yo sigo aquí, mirándote.',
    otra: 'Te he oído, pero no te he entendido. Pulsa Reservar y lo hablamos.',
    wa: 'Hola, quiero reservar un tour.',
    palabrasSi: /\b(s[ií]|vale|claro|reserv\w*|venga|dale|ok|okay)\b/i,
    palabrasNo: /\b(no|luego|despu[eé]s|ahora no|m[aá]s tarde)\b/i,
    bcp: 'es-ES',
  },
  en: {
    broma: "Hey… I can hear you browsing. It's been a whole minute and I'm just talking to myself here. Book already, so you can't say nobody warned you.",
    reservar: 'Book now',
    hablame: 'Talk to me',
    escuchando: 'Listening… say “yes” or “later”',
    sinMic: "Your browser won't let me use the microphone here. Just press Book now.",
    si: "That's what I like to hear! Taking you to book.",
    no: "Fine, fine. But I'm still here, watching you.",
    otra: "I heard you, but I didn't catch that. Press Book now and we'll talk.",
    wa: 'Hello, I would like to book a tour.',
    palabrasSi: /\b(yes|yeah|yep|sure|ok|okay|book\w*|let'?s go|go)\b/i,
    palabrasNo: /\b(no|later|not now|maybe)\b/i,
    bcp: 'en-US',
  },
  ar: {
    broma: 'يا هلا… سامعك تتصفح. صار لك دقيقة وأنا أحكي مع نفسي. احجز يا غالي، وبعدين لا تقول ما نبّهني أحد.',
    reservar: 'احجز الآن',
    hablame: 'كلّمني',
    escuchando: 'أسمعك… قل «نعم» أو «لاحقاً»',
    sinMic: 'المتصفح لا يسمح باستخدام الميكروفون هنا. اضغط احجز الآن.',
    si: 'هذا ما أحب سماعه! آخذك إلى الحجز.',
    no: 'حسناً حسناً. لكنني ما زلت هنا أراقبك.',
    otra: 'سمعتك لكنني لم أفهم. اضغط احجز الآن ونتكلم.',
    wa: 'مرحباً، أريد حجز جولة.',
    palabrasSi: /(نعم|أيوه|ايوه|تمام|حسنا|حسناً|احجز|يلا)/,
    palabrasNo: /(لا|لاحقا|لاحقاً|بعدين|مو الحين)/,
    bcp: 'ar-SA',
  },
  ru: {
    broma: 'Эй… я слышу, как ты листаешь. Целая минута прошла, а я тут разговариваю сама с собой. Бронируй уже, чтобы потом не говорить, что тебя не предупредили.',
    reservar: 'Забронировать',
    hablame: 'Поговори со мной',
    escuchando: 'Слушаю… скажи «да» или «потом»',
    sinMic: 'Браузер не разрешает микрофон здесь. Просто нажми «Забронировать».',
    si: 'Вот это я люблю! Веду тебя бронировать.',
    no: 'Ладно, ладно. Но я всё ещё здесь, смотрю на тебя.',
    otra: 'Я тебя услышала, но не поняла. Нажми «Забронировать», и поговорим.',
    wa: 'Здравствуйте, хочу забронировать тур.',
    palabrasSi: /(да|давай|конечно|хорошо|бронир\w*|ок)/i,
    palabrasNo: /(нет|потом|позже|не сейчас)/i,
    bcp: 'ru-RU',
  },
}

// Los tipos de reconocimiento de voz no están en lib.dom de TypeScript.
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
  // Prefiere la variante exacta, luego cualquiera del idioma; mejor las «locales».
  return (
    voces.find((v) => v.lang.replace('_', '-') === bcp) ??
    voces.find((v) => v.lang.toLowerCase().startsWith(base))
  )
}

export default function VozReserva() {
  const { lang } = useLanguage()
  const { pathname } = useLocation()
  const tx = T[lang] ?? T.en
  const [visible, setVisible] = useState(false)
  const [necesitaToque, setNecesitaToque] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [escuchando, setEscuchando] = useState(false)
  const reco = useRef<Reconocedor | null>(null)
  const txRef = useRef(tx)
  txRef.current = tx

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
    // «not-allowed» = el navegador exige un toque antes de hablar.
    u.onerror = (e) => { if (e.error === 'not-allowed') alFallar?.() }
    s.speak(u)
  }, [])

  // Cuenta 60 s de visita activa (pestaña visible) y salta una sola vez.
  useEffect(() => {
    if (pathname.startsWith('/admin')) return
    // ?voz=ya → demo: salta a los 3 s e ignora «ya salió / apagada».
    const demo = new URLSearchParams(location.search).get('voz') === 'ya'
    const espera = demo ? 3000 : ESPERA_MS
    try {
      if (!demo && localStorage.getItem(CLAVE_APAGADA) || sessionStorage.getItem(CLAVE_SESION)) return
    } catch { /* sin almacenamiento: puede salir, pero sólo una vez por carga */ }
    let activo = 0
    const id = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return
      activo += 1000
      if (activo < espera) return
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

  const escuchar = () => {
    const r = crearReconocedor()
    if (!r) { setMensaje(tx.sinMic); return }
    window.speechSynthesis?.cancel()
    r.lang = tx.bcp
    r.interimResults = false
    r.maxAlternatives = 3
    r.onresult = (e) => {
      const alts = Array.from(e.results[0] ?? []).map((a) => a.transcript)
      const dicho = alts.join(' ')
      // «no» se mira primero: «no, luego» no debe contar como «sí».
      if (tx.palabrasNo.test(dicho)) { setMensaje(tx.no); hablar(tx.no) }
      else if (tx.palabrasSi.test(dicho)) { setMensaje(tx.si); hablar(tx.si); window.setTimeout(reservar, 2500) }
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
  return (
    <div
      role="status"
      aria-live="polite"
      dir={rtl ? 'rtl' : 'ltr'}
      style={{
        position: 'fixed', bottom: 20, [rtl ? 'right' : 'left']: 20, zIndex: 60,
        maxWidth: 'min(340px, calc(100vw - 100px))', background: '#fff', color: '#2b2118',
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
        <button type="button" onClick={reservar} style={{ background: '#b0301f', color: '#fff', border: 0, borderRadius: 999, padding: '10px 16px', fontSize: 15, cursor: 'pointer' }}>
          {tx.reservar}
        </button>
        {necesitaToque && (
          <button
            type="button"
            onClick={() => { setNecesitaToque(false); hablar(tx.broma) }}
            style={{ background: '#f4ede2', border: 0, borderRadius: 999, padding: '10px 14px', fontSize: 15, cursor: 'pointer' }}
          >🔊</button>
        )}
        <button
          type="button" onClick={escuchar} disabled={escuchando}
          style={{ background: '#f4ede2', border: 0, borderRadius: 999, padding: '10px 14px', fontSize: 15, cursor: 'pointer' }}
        >🎤 {tx.hablame}</button>
      </div>
    </div>
  )
}
