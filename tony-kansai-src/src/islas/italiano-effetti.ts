// Efectos del reel «10 website effects AI won't add unless you NAME them» (8-12-2026, pedido de Tony):
// 1) «Expanding panels» (como la web SUMMITS): las 5 ciudades se abren una a una al hacer scroll.
// 2) «ASCII art»: la foto de Fushimi Inari aparece dibujada con caracteres y se convierte en foto al bajar.
// Sin JS o con «reducir movimiento» la página se ve igual de bien, solo sin animación.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function pannelli() {
  const box = document.querySelector<HTMLElement>('[data-citta] .pannelli')
  if (!box) return
  const pans = Array.from(box.querySelectorAll<HTMLElement>('.pan'))
  if (pans.length < 2) return
  box.classList.add('vivo')
  const apri = (i: number) => pans.forEach((p, j) => p.classList.toggle('aperto', j === i))
  gsap.set(pans, { flexGrow: (j: number) => (j === 0 ? 5 : 1) })
  apri(0)
  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut', duration: 1 },
    scrollTrigger: {
      trigger: box,
      start: 'top top',
      end: () => '+=' + Math.round(window.innerHeight * 0.85 * (pans.length - 1)),
      pin: true,
      scrub: 0.7,
      invalidateOnRefresh: true,
      onUpdate: (s) => apri(Math.min(pans.length - 1, Math.round(s.progress * (pans.length - 1)))),
    },
  })
  for (let i = 1; i < pans.length; i++) tl.to(pans, { flexGrow: (j: number) => (j === i ? 5 : 1) })
}

const RAMPA = ' .:-=+*#%@'

export function ascii() {
  const fig = document.querySelector<HTMLElement>('[data-ascii]')
  if (!fig) return
  const quadro = fig.querySelector<HTMLElement>('.quadro')
  const cv = fig.querySelector('canvas')
  const ctx = cv?.getContext('2d')
  if (!quadro || !cv || !ctx) return
  const img = new Image()
  img.decoding = 'async'
  img.src = fig.dataset.src || ''

  const grande = document.createElement('canvas')
  const piccolo = document.createElement('canvas')
  let W = 0, H = 0, dpr = 1, cw = 8, ch = 12, cols = 0, rows = 0
  let pix: Uint8ClampedArray = new Uint8ClampedArray(0)
  let ordine = new Float32Array(0)
  let p = 0, pronto = false, coda = 0

  // Recorte tipo object-fit: cover
  function cover(c: CanvasRenderingContext2D, w: number, h: number) {
    const r = Math.max(w / img.naturalWidth, h / img.naturalHeight)
    const sw = w / r, sh = h / r
    c.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, 0, 0, w, h)
  }

  function prepara() {
    const r = quadro!.getBoundingClientRect()
    W = Math.round(r.width); H = Math.round(r.height)
    if (!W || !H) return
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    cw = W < 700 ? 7 : 10
    ch = Math.round(cw * 1.5)
    cols = Math.ceil(W / cw); rows = Math.ceil(H / ch)
    cv!.width = W * dpr; cv!.height = H * dpr
    grande.width = W * dpr; grande.height = H * dpr
    cover(grande.getContext('2d')!, W * dpr, H * dpr)
    piccolo.width = cols; piccolo.height = rows
    const pc = piccolo.getContext('2d', { willReadFrequently: true })!
    cover(pc, cols, rows)
    pix = pc.getImageData(0, 0, cols, rows).data
    ordine = new Float32Array(cols * rows)
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const dx = x / cols - 0.5, dy = y / rows - 0.5
      ordine[y * cols + x] = 0.55 * Math.random() + 0.45 * Math.min(1, Math.hypot(dx, dy) * 1.6)
    }
    pronto = true
    disegna()
  }

  function disegna() {
    coda = 0
    if (!pronto) return
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx!.fillStyle = '#f4efe4'
    ctx!.fillRect(0, 0, W, H)
    ctx!.font = `600 ${Math.round(ch * 0.92)}px ui-monospace, Menlo, Consolas, monospace`
    ctx!.textBaseline = 'top'
    const soglia = p * 1.08
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const i = y * cols + x
      if (ordine[i] < soglia) {
        ctx!.drawImage(grande, x * cw * dpr, y * ch * dpr, cw * dpr, ch * dpr, x * cw, y * ch, cw, ch)
        continue
      }
      const k = i * 4, R = pix[k], G = pix[k + 1], B = pix[k + 2]
      const luz = (0.299 * R + 0.587 * G + 0.114 * B) / 255
      const c = RAMPA[Math.min(RAMPA.length - 1, Math.floor((1 - luz) * RAMPA.length))]
      if (c === ' ') continue
      ctx!.fillStyle = `rgb(${R * 0.8 | 0},${G * 0.8 | 0},${B * 0.8 | 0})`
      ctx!.fillText(c, x * cw, y * ch)
    }
  }
  const pide = () => { if (!coda) coda = requestAnimationFrame(disegna) }

  const listo = () => {
    prepara()
    fig.classList.add('pronto')
    ScrollTrigger.create({
      trigger: quadro, start: 'top 70%', end: 'bottom 30%', scrub: true,
      onUpdate: (s) => { p = gsap.parseEase('power1.inOut')(s.progress); pide() },
    })
    let t = 0
    window.addEventListener('resize', () => { clearTimeout(t); t = window.setTimeout(prepara, 200) })
  }
  if (img.complete && img.naturalWidth) listo()
  else img.addEventListener('load', listo, { once: true })
}
