// Microsoft Clarity: mapas de calor (clics, movimiento, scroll) y grabaciones de
// sesión. Gratis y sin tarjeta. Se carga en TODAS las visitas al arrancar la
// app; lo que cambia con el banner es el consentimiento (Consent API v2):
// - «denied» (por defecto): Clarity graba sin cookies, que es lo que Microsoft
//   permite para visitantes de la UE sin consentimiento.
// - «granted»: solo si el visitante ha pulsado «Aceptar».
// Los campos de formulario los enmascara Clarity por defecto.
// El ID no es secreto: va visible en el código de cualquier web que use Clarity.
export const CLARITY_ID = 'yw7l1mlvxu'
export const CONSENT_KEY = 'tony-cookie-consent'

type Clarity = { (...a: unknown[]): void; q?: unknown[] }
type Estado = 'granted' | 'denied'

let cargado = false

const hayNavegador = () => typeof window !== 'undefined' && typeof document !== 'undefined'

function clarity(): Clarity | undefined {
  return hayNavegador() ? (window as unknown as { clarity?: Clarity }).clarity : undefined
}

// localStorage puede lanzar (Safari privado, cookies bloqueadas, iframe).
function leeConsentimiento(): string | null {
  try {
    return window.localStorage.getItem(CONSENT_KEY)
  } catch {
    return null
  }
}

function enviaConsentimiento(estado: Estado) {
  clarity()?.('consentv2', { ad_Storage: estado, analytics_Storage: estado })
}

/** Se llama una vez al arrancar la app, sin esperar al banner. */
export function cargarClarity() {
  if (cargado || !CLARITY_ID || !hayNavegador()) return
  // Las pruebas en el Mac (localhost) se colaban en los datos como visitas reales.
  if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname)) return
  // Tampoco los navegadores automáticos ni los nuestros: abrir una vez la web con
  // ?interno=1 deja ese navegador fuera de los datos (?interno=0 lo vuelve a contar).
  if (navigator.webdriver) return
  try {
    const interno = new URLSearchParams(window.location.search).get('interno')
    if (interno === '1') localStorage.setItem('tkg-interno', '1')
    if (interno === '0') localStorage.removeItem('tkg-interno')
    if (localStorage.getItem('tkg-interno')) return
  } catch { /* sin almacenamiento */ }
  cargado = true
  const w = window as unknown as { clarity?: Clarity }
  // Cola provisional: lo que se llame antes de que llegue el script se guarda
  // en `q` y Clarity lo procesa al cargar.
  w.clarity = w.clarity || function (...a: unknown[]) { (w.clarity!.q = w.clarity!.q || []).push(a) }
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.clarity.ms/tag/${CLARITY_ID}`
  document.head.appendChild(s)
  enviaConsentimiento(leeConsentimiento() === 'accepted' ? 'granted' : 'denied')
  etiquetar(w.clarity)
}

/** Lo llama el banner de cookies al aceptar (true) o rechazar (false). */
export function ponerConsentimiento(aceptado: boolean) {
  enviaConsentimiento(aceptado ? 'granted' : 'denied')
}

// De quién es cada WhatsApp o Telegram enlazado desde la app. Las páginas HTML
// sueltas de los demás guías usan la misma tabla en public/medicion.js: si cambia
// un número, cambiarlo en los dos sitios.
const GUIA_POR_CONTACTO: Record<string, string> = {
  '34665777507': 'tony', '34634193106': 'tony', '818085067586': 'larion', '817089968582': 'mario',
  '818024786402': 'ferhat', '817090508554': 'antonio', '818080155322': 'iheb',
  '34658694189': 'zahra',
  larik_yokota: 'larion', luigi19: 'tony',
}

// Qué contacto es cada clic, o null si no interesa.
function tipoDeClic(el: Element): string | null {
  if (el instanceof HTMLButtonElement) {
    const texto = el.textContent || ''
    if (/paypal/i.test(texto)) return 'paypal'
    // El botón del formulario de contacto envía por WhatsApp. Su texto cambia
    // con el idioma, así que se reconoce por ser el «submit» del formulario.
    if (el.closest('form.v7-formulario') && (el.type === 'submit' || /whatsapp|واتساب|telegram/i.test(texto))) {
      return /telegram/i.test(texto) ? 'telegram_formulario' : 'whatsapp_formulario'
    }
    return null
  }
  const href = (el as HTMLAnchorElement).href || ''
  if (href.includes('paypal.me/')) return 'paypal'
  // Un evento por guía (whatsapp_tony, whatsapp_larion, telegram_larion…): se mira de
  // quién es el número o el usuario, no la página. wa.me sin número es «compartir».
  const wa = href.match(/wa\.me\/\+?(\d{6,})/)
  if (wa) return `whatsapp_${GUIA_POR_CONTACTO[wa[1]] || 'otro'}`
  const tg = href.match(/\/\/t\.me\/([A-Za-z0-9_]+)/)
  if (tg) return `telegram_${GUIA_POR_CONTACTO[tg[1].toLowerCase()] || 'otro'}`
  if (href.startsWith('mailto:')) return 'correo'
  if (href.startsWith('tel:')) return 'telefono'
  // Después de WhatsApp: un enlace a wa.me cuyo texto nombre PayPal sigue siendo WhatsApp.
  if (/paypal/i.test(el.textContent || '')) return 'paypal'
  if (/reserv|book|precios|prices|#precios/.test(href)) return 'mira_precios_o_reserva'
  return null
}

// Se calcula al cargar el módulo (antes de que la raíz redirija a /es/ y se
// pierda el ?utm_source) y se guarda para toda la visita.
const ORIGEN = (() => {
  try {
    const guardado = sessionStorage.getItem('tkg-origen')
    if (guardado) return guardado
    const o = calcularOrigen()
    sessionStorage.setItem('tkg-origen', o)
    return o
  } catch { return calcularOrigen() }
})()
function origenVisita(): string { return ORIGEN }

function calcularOrigen(): string {
  const utm = new URLSearchParams(location.search).get('utm_source') || ''
  let ref = ''
  try { ref = document.referrer ? new URL(document.referrer).hostname : '' } catch { /* referer raro */ }
  const fuente = `${utm} ${ref}`.toLowerCase()
  const fuentes: [RegExp, string][] = [
    [/chatgpt|openai/, 'chatgpt'], [/perplexity/, 'perplexity'], [/copilot/, 'copilot'],
    [/gemini|bard/, 'gemini'], [/claude\.ai/, 'claude'], [/google\./, 'google'], [/bing\./, 'bing'],
    [/whatsapp|wa\.me/, 'whatsapp'], [/instagram|facebook|t\.co|telegram/, 'redes'],
  ]
  for (const [re, nombre] of fuentes) if (re.test(fuente)) return nombre
  if (ref && !ref.endsWith('tonykansaiguide.com')) return 'otra_web'
  return 'directo'
}

// Etiquetas para filtrar en Clarity: de qué zona horaria e idioma viene cada
// visita y a qué sección entró. Nada que identifique a la persona.
function etiquetar(c: Clarity) {
  try {
    c('set', 'zona_horaria', Intl.DateTimeFormat().resolvedOptions().timeZone)
  } catch { /* navegador viejo */ }
  c('set', 'idioma_navegador', navigator.language || '?')
  c('set', 'seccion', location.pathname.split('/')[1] || 'raiz')
  c('set', 'hora_visitante', String(new Date().getHours()))
  // De dónde llega: ChatGPT añade ?utm_source=chatgpt.com a sus enlaces y a
  // veces no manda referer, así que se miran las dos cosas. Sin esto no se
  // puede saber si los contactos vienen de verdad de las IAs.
  const origen = origenVisita()
  c('set', 'origen', origen)
  const deIa = ['chatgpt', 'perplexity', 'copilot', 'gemini', 'claude'].includes(origen)
  if (deIa) c('event', 'llega_desde_ia')

  // Lo que de verdad importa: quién llega a escribir o a pagar. Cada contacto
  // se marca como evento y su grabación se guarda siempre («upgrade»), aunque
  // Clarity esté recortando grabaciones por volumen.
  document.addEventListener('click', (e) => {
    const el = (e.target as Element | null)?.closest?.('a[href], button')
    if (!el) return
    const tipo = tipoDeClic(el)
    if (!tipo) return
    const cl = clarity()
    if (!cl) return
    cl('event', tipo)
    if (tipo !== 'mira_precios_o_reserva') {
      cl('set', 'contacto', tipo)
      cl('upgrade', tipo)
      if (deIa) cl('event', 'contacto_desde_ia')
    }
  }, { capture: true, passive: true })
}
