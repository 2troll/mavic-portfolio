/* Medición de las páginas HTML sueltas (las de cada guía: /private/, /tr/, /familias/,
 * /fr/, /madrid/, /ru/filipp/, Canarias…), que no cargan la app de React y por eso
 * no tenían ni Clarity ni ningún registro: no se sabía cuántos visitantes escribían
 * a cada guía. Hace lo mismo que src/lib/clarity.ts: Clarity sin cookies salvo que el
 * visitante haya aceptado el banner, y un evento por cada clic de contacto con el
 * nombre del guía (whatsapp_mario, telegram_filipp…).
 * Lo añade a cada página scripts/medicion.mjs al publicar. Si cambia un número o
 * un usuario, cambiarlo también en GUIA_POR_CONTACTO de src/lib/clarity.ts. */
(function () {
  if (window.clarity || navigator.webdriver) return
  // ?interno=1 deja este navegador fuera de los datos (los guías revisan aquí sus páginas).
  try {
    var interno = new URLSearchParams(location.search).get('interno')
    if (interno === '1') localStorage.setItem('tkg-interno', '1')
    if (interno === '0') localStorage.removeItem('tkg-interno')
    if (localStorage.getItem('tkg-interno')) return
  } catch (e) { /* Safari privado */ }
  var ID = 'yw7l1mlvxu'
  var WA = {
    '34665777507': 'tony', '34634193106': 'tony', '818085067586': 'larion', '817089968582': 'mario',
    '818024786402': 'ferhat', '817090508554': 'antonio', '818080155322': 'iheb',
    '34658694189': 'zahra',
  }
  var TG = { larik_yokota: 'larion', luigi19: 'tony' }
  // De quién es cada página, por su ruta (la primera que coincida).
  var RUTAS = [
    [/^\/ru\/filipp(\/|$)/, 'filipp'], [/^\/(ru|larion)(\/|$)/, 'larion'],
    [/^\/private(\/|$)/, 'mario'], [/^\/tr(\/|$)/, 'ferhat'], [/^\/familias(\/|$)/, 'antonio'],
    [/^\/(fr|en\/tokyo-anime-guide|ar\/tokyo)(\/|$)/, 'iheb'], [/^\/madrid(\/|$)/, 'zahra'],
    [/^\/(canary-islands|es\/canarias)(\/|$)/, 'canarias'],
  ]
  function guiaDePagina() {
    for (var i = 0; i < RUTAS.length; i++) if (RUTAS[i][0].test(location.pathname)) return RUTAS[i][1]
    return 'tony'
  }
  var PAGINA = guiaDePagina()
  // Filipp y Canarias aún no tienen contacto propio (coordina Tony con el suyo):
  // en sus páginas el clic cuenta para ellos, no para Tony.
  function guiaDe(deContacto) {
    return (PAGINA === 'filipp' || PAGINA === 'canarias') && (!deContacto || deContacto === 'tony') ? PAGINA : (deContacto || PAGINA)
  }
  function tipoDeClic(el) {
    var href = el.href || ''
    var texto = el.textContent || ''
    var m
    if (href.indexOf('paypal.me/') >= 0) return 'paypal'
    if ((m = href.match(/(?:wa\.me\/|whatsapp\.com\/send\/?\?phone=)\+?(\d{6,})/))) return 'whatsapp_' + guiaDe(WA[m[1]])
    if ((m = href.match(/\/\/(?:t\.me|telegram\.me)\/([A-Za-z0-9_]+)/))) return 'telegram_' + guiaDe(TG[m[1].toLowerCase()])
    if (/\/\/m\.me\//.test(href)) return 'messenger_' + PAGINA
    if (href.indexOf('mailto:') === 0) return 'correo'
    if (href.indexOf('tel:') === 0) return 'telefono'
    if (/paypal/i.test(texto)) return 'paypal'
    return null
  }

  var c = window.clarity = function () { (c.q = c.q || []).push(arguments) }
  var s = document.createElement('script')
  s.async = true
  s.src = 'https://www.clarity.ms/tag/' + ID
  document.head.appendChild(s)
  var consentimiento = 'denied'
  try { if (localStorage.getItem('tony-cookie-consent') === 'accepted') consentimiento = 'granted' } catch (e) { /* Safari privado */ }
  c('consentv2', { ad_Storage: consentimiento, analytics_Storage: consentimiento })

  try { c('set', 'zona_horaria', Intl.DateTimeFormat().resolvedOptions().timeZone) } catch (e) { /* navegador viejo */ }
  c('set', 'idioma_navegador', navigator.language || '?')
  c('set', 'seccion', location.pathname.split('/')[1] || 'raiz')
  c('set', 'hora_visitante', String(new Date().getHours()))
  c('set', 'guia', PAGINA)

  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest && e.target.closest('a[href]')
    if (!el) return
    var tipo = tipoDeClic(el)
    if (!tipo) return
    window.clarity('event', tipo)
    window.clarity('set', 'contacto', tipo)
    window.clarity('upgrade', tipo)
  }, { capture: true, passive: true })

  // Visitas con permiso y correo por tipo de visitante (hbh-visitantes). Solo en las
  // páginas de Tony: las de los demás guías son suyas y no se tocan.
  if (PAGINA === 'tony' && !/^\/(shuhei|josef|iheb|ferhat|partners|libro)(\/|$)/.test(location.pathname)) {
    var v = document.createElement('script')
    v.async = true
    v.src = '/visitas/v.js'
    v.setAttribute('data-marca', 'tkg')
    document.head.appendChild(v)
  }
})()
