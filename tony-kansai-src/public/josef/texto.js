// Tipografía en movimiento de la página de Josef (GSAP 3.15: SplitText y ScrambleText, ambos gratis).
// Cada efecto tiene una razón:
//  - portada: la palabra gigante sube letra a letra y el titular entra por líneas (jerarquía: primero lo grande);
//  - capítulos: el titular se revela por líneas cuando el capítulo pasa a primer plano (secuencia de la historia);
//  - KANSAI: su peso (Unbounded es variable, 400-900) crece cerca del puntero (respuesta al gesto);
//  - desenlace: «Welcome to Kansai.» se descifra desde kanji al salir de la oscuridad (la luz llega de Japón).
// El texto sigue estando en el HTML (indexable); aquí solo se anima. Sin GSAP o con movimiento reducido no se toca nada.
const raiz = document.documentElement
const gsap = window.gsap
const QUIETO = matchMedia('(prefers-reduced-motion: reduce)').matches
const RTL = raiz.dir === 'rtl'
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))

// Detalle: al cambiar de pestaña, el título te llama de vuelta (en el idioma de la página).
const TITULO_AUSENTE = { ar: 'يوسف ينتظركم في كانساي', fr: 'Josef vous attend au Kansai', en: 'Josef is waiting for you in Kansai', es: 'Josef te espera en Kansai' }
const tituloOriginal = document.title
document.addEventListener('visibilitychange', () => { document.title = document.hidden ? (TITULO_AUSENTE[raiz.lang] || tituloOriginal) : tituloOriginal })

async function iniciar() {
  if (!gsap || !window.SplitText || QUIETO) { raiz.classList.remove('pre-t'); return }
  gsap.registerPlugin(window.SplitText, window.ScrambleTextPlugin)
  await document.fonts.ready                           // dividir el texto con la fuente ya cargada

  const caps = [...document.querySelectorAll('[data-cap]')]
  const palabra = document.querySelector('[data-palabra]')
  const final = document.querySelector('[data-final]')
  const OPCIONES_LINEAS = { type: 'lines', mask: 'lines', linesClass: 'ln', autoSplit: true }

  // ---------- portada ----------
  const portada = caps[0]
  const hijos = [...portada.children]
  const h1 = portada.querySelector('h1')
  const resto = hijos.filter((el) => el !== h1)
  gsap.set(resto, { autoAlpha: 0, y: 18 })
  let letras = []
  if (palabra && !RTL) {
    const sp = window.SplitText.create(palabra, { type: 'chars', mask: 'chars', charsClass: 'ch', aria: 'none' })
    letras = sp.chars
    gsap.set(letras, { yPercent: 118 })
  } else if (palabra) gsap.set(palabra, { filter: 'blur(22px)' })
  // La animación se crea DENTRO de onSplit y se devuelve (patrón de GSAP): si el texto se vuelve a dividir
  // (carga de la fuente, giro de pantalla, cambio de ancho) la animación sigue sobre las líneas nuevas.
  window.SplitText.create(h1, {
    ...OPCIONES_LINEAS,
    onSplit(self) { return gsap.fromTo(self.lines, { yPercent: 115 }, { yPercent: 0, duration: 1.1, stagger: 0.12, ease: 'expo.out', delay: 0.7 }) },
  })
  raiz.classList.remove('pre-t')                       // ya está todo oculto por GSAP: sin parpadeo

  const intro = gsap.timeline({ delay: 0.15, defaults: { ease: 'expo.out' } })
  if (letras.length) intro.to(letras, { yPercent: 0, duration: 1.5, stagger: 0.08 }, 0)
  else if (palabra) intro.to(palabra, { filter: 'blur(0px)', duration: 1.6, clearProps: 'filter' }, 0)
  intro.to(resto, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out', clearProps: 'transform' }, 0.8)

  // ---------- capítulos 1..4: el titular entra por líneas al pasar a primer plano ----------
  const capitulos = caps.slice(1).map((cap) => {
    const cab = cap.querySelector('h2')
    const otros = [...cap.children].filter((el) => el !== cab)
    const c = { cap, cab, otros, lineas: [] }
    if (cab) window.SplitText.create(cab, { ...OPCIONES_LINEAS, onSplit(self) { c.lineas = self.lines; gsap.set(self.lines, { yPercent: c.visible ? 0 : 115 }) } })
    gsap.set(otros, { autoAlpha: 0, y: 14 })
    return c
  })
  const mostrar = (c) => {
    c.visible = true
    gsap.killTweensOf([...c.lineas, c.cab, ...c.otros])
    gsap.set(c.cab, { autoAlpha: 1 })
    gsap.fromTo(c.lineas, { yPercent: 115 }, { yPercent: 0, duration: 1, stagger: 0.1, ease: 'expo.out' })
    gsap.fromTo(c.otros, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08, delay: 0.25, ease: 'power3.out', clearProps: 'transform' })
  }
  const ocultar = (c) => {
    c.visible = false
    gsap.to([c.cab, ...c.otros], { autoAlpha: 0, duration: 0.25, overwrite: true })
  }
  const obs = new MutationObserver((lista) => lista.forEach((m) => {
    const c = capitulos.find((x) => x.cap === m.target)
    if (!c) return
    const activo = c.cap.hasAttribute('data-activo')
    if (activo && !c.visible) mostrar(c)
    else if (!activo && c.visible) ocultar(c)
  }))
  capitulos.forEach((c) => obs.observe(c.cap, { attributes: true, attributeFilter: ['data-activo'] }))

  // ---------- KANSAI: el peso de cada letra responde al puntero ----------
  if (letras.length && matchMedia('(pointer: fine)').matches) {
    const p = { x: -9999, y: -9999, activo: false }
    const pesos = letras.map(() => 640)
    addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { p.x = e.clientX; p.y = e.clientY; p.activo = true } }, { passive: true })
    const bucle = () => {
      requestAnimationFrame(bucle)
      if (!p.activo || document.hidden) return
      if (parseFloat(palabra.style.opacity || '1') < 0.5) return   // solo mientras la palabra se ve entera (portada)
      letras.forEach((el, i) => {
        const r = el.getBoundingClientRect()
        const d = Math.hypot(r.left + r.width / 2 - p.x, r.top + r.height / 2 - p.y)
        const objetivo = 640 + 260 * Math.pow(1 - clamp(d / 340), 1.6)     // 640 (reposo) a 900 (puntero encima)
        pesos[i] += (objetivo - pesos[i]) * 0.1
        el.style.fontVariationSettings = `"wght" ${pesos[i].toFixed(0)}`
      })
    }
    requestAnimationFrame(bucle)
  }

  // ---------- desenlace: «Welcome to Kansai.» se descifra desde kanji ----------
  if (final) {
    const h2 = final.querySelector('h2')
    const otros = [...final.children].filter((el) => el !== h2)
    const texto = h2.textContent
    gsap.set(otros, { autoAlpha: 0, y: 14 })
    let jugado = false
    new MutationObserver(() => {
      const o = parseFloat(final.style.opacity || '0')
      if (o > 0.35 && !jugado) {
        jugado = true
        if (!RTL) gsap.to(h2, { duration: 1.9, ease: 'none', scrambleText: { text: texto, chars: '歓迎関西旅道京都大阪奈良', revealDelay: 0.25, speed: 0.7 } })
        gsap.fromTo(otros, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12, delay: 0.7, ease: 'power3.out', clearProps: 'transform' })
      } else if (o < 0.02 && jugado) {
        jugado = false
        gsap.killTweensOf([h2, ...otros])
        h2.textContent = texto
        gsap.set(otros, { autoAlpha: 0, y: 14 })
      }
    }).observe(final, { attributes: true, attributeFilter: ['style'] })
  }
}
iniciar().catch((e) => { console.warn('Josef: tipografía animada desactivada.', e); raiz.classList.remove('pre-t') })
