/* Barra fija de WhatsApp en el móvil para las páginas HTML sueltas de herramientas y
 * calculadora (25-12-2026): entran muchos visitantes desde los buscadores y el único
 * botón grande estaba al final. Copia el botón que ya tiene la página (mismo texto y
 * mismo mensaje); sale al pasar la primera pantalla y se aparta cuando el botón
 * original o el pie están a la vista. La añade scripts/medicion.mjs al publicar. */
(function () {
  if (!window.matchMedia || !matchMedia('(max-width: 860px)').matches || !('IntersectionObserver' in window)) return
  var original = document.querySelector('main a.btn[href*="wa.me"], .cierre a.btn[href*="wa.me"], a#r-wa')
  if (!original) return
  var caja = document.createElement('div')
  caja.style.cssText = 'position:fixed;z-index:40;left:8px;right:8px;bottom:max(10px,env(safe-area-inset-bottom));padding:4px;border-radius:16px;background:rgba(255,255,255,.96);border:1px solid rgba(30,42,54,.12);box-shadow:0 12px 32px -14px rgba(30,42,54,.4);transform:translateY(160%);visibility:hidden;transition:transform .3s,visibility .3s'
  var a = document.createElement('a')
  a.rel = 'noopener noreferrer'; a.target = '_blank'
  var texto = original.textContent.replace(/[→←]/g, '').replace(/\s+/g, ' ').trim()
  a.textContent = /whatsapp|واتساب/i.test(texto) ? texto : texto + ' · WhatsApp'
  a.setAttribute('data-barra-wa', '')
  a.style.cssText = 'display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 14px;border-radius:12px;background:#2a7352;color:#fff;font:600 16px/1.2 inherit;font-family:inherit;text-decoration:none;text-align:center'
  caja.appendChild(a); document.body.appendChild(caja)
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) caja.style.transition = 'none'
  var tapado = {}, pie = document.querySelector('footer')
  function pinta() {
    var ver = scrollY > innerHeight * 0.6 && !tapado.boton && !tapado.pie
    if (ver) a.href = original.href // la calculadora cambia el mensaje según lo elegido
    caja.style.transform = ver ? 'none' : 'translateY(160%)'
    caja.style.visibility = ver ? 'visible' : 'hidden'
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { tapado[e.target === original ? 'boton' : 'pie'] = e.isIntersecting })
    pinta()
  })
  io.observe(original); if (pie) io.observe(pie)
  addEventListener('scroll', pinta, { passive: true })
})()
