// Pieza central de /tr/: el relieve real de Kansai (国土地理院) que vuela de ciudad
// en ciudad según el scroll. Sin WebGL, sin JS o con «reducir movimiento» se queda
// la foto fija del mismo mapa y las tarjetas se leen igual.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.184.0/build/three.module.min.js'

const kok = document.querySelector('.sahne')
const tuval = kok && kok.querySelector('canvas')
const sakin = matchMedia('(prefers-reduced-motion: reduce)').matches

const merc = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360))
const resim = (src) => new Promise((ok, hata) => { const i = new Image(); i.onload = () => ok(i); i.onerror = hata; i.src = src })

async function baslat() {
  const B = await (await fetch('/tr/kansai/kansai.json')).json()
  const dar = innerWidth < 760
  const GEN = 100, DER = (GEN * B.h) / B.w, ABART = (2.3 * GEN) / 133100 // el mapa mide 133,1 km de ancho; relieve exagerado ×2,3
  const mN = merc(B.norte), mS = merc(B.sur)
  const yer = (lon, lat) => [((lon - B.oeste) / (B.este - B.oeste) - 0.5) * GEN, ((mN - merc(lat)) / (mN - mS) - 0.5) * DER]

  const renderer = new THREE.WebGLRenderer({ canvas: tuval, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  const sahne = new THREE.Scene()
  const kamera = new THREE.PerspectiveCamera(30, 1, 2, 2500)

  // Alturas: dem.png guarda los metros en R*256+G.
  const dem = await resim('/tr/kansai/dem.png')
  const c = Object.assign(document.createElement('canvas'), { width: B.w, height: B.h })
  const cx = c.getContext('2d', { willReadFrequently: true }); cx.drawImage(dem, 0, 0)
  const px = cx.getImageData(0, 0, B.w, B.h).data
  const metre = (u, v) => { // bilineal
    const x = Math.min(B.w - 1.001, Math.max(0, u * (B.w - 1))), y = Math.min(B.h - 1.001, Math.max(0, v * (B.h - 1)))
    const x0 = x | 0, y0 = y | 0, fx = x - x0, fy = y - y0
    const h = (i, j) => { const k = (j * B.w + i) * 4; return px[k] * 256 + px[k + 1] }
    return (h(x0, y0) * (1 - fx) + h(x0 + 1, y0) * fx) * (1 - fy) + (h(x0, y0 + 1) * (1 - fx) + h(x0 + 1, y0 + 1) * fx) * fy
  }
  const yuk = (m) => m * ABART
  const sx = dar ? 255 : 511, sz = Math.round(sx * B.h / B.w)
  const geo = new THREE.PlaneGeometry(GEN, DER, sx, sz); geo.rotateX(-Math.PI / 2)
  const pos = geo.attributes.position, uv = geo.attributes.uv
  for (let i = 0; i < pos.count; i++) pos.setY(i, yuk(metre(uv.getX(i), 1 - uv.getY(i))))

  const yukle = new THREE.TextureLoader()
  const doku = (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t }
  const mat = new THREE.MeshBasicMaterial({ map: doku(await yukle.loadAsync(`/tr/kansai/foto-${dar ? 1280 : 2048}.webp`)) })
  sahne.add(new THREE.Mesh(geo, mat))
  // La foto grande llega después: primero se ve algo, luego se afina.
  yukle.load(`/tr/kansai/foto-${dar ? 2048 : 4096}.webp`, (t) => { mat.map.dispose(); mat.map = doku(t); kirli = true })

  // Canto de la maqueta y su sombra sobre el papel.
  const kalin = 2.2
  const kutu = new THREE.Mesh(new THREE.BoxGeometry(GEN, kalin, DER), new THREE.MeshBasicMaterial({ color: 0x12283f, polygonOffset: true, polygonOffsetFactor: 4, polygonOffsetUnits: 60 })) // sin esto la tapa de la caja parpadea contra el mar
  kutu.position.y = -kalin / 2 - 0.02; sahne.add(kutu)
  const gc = Object.assign(document.createElement('canvas'), { width: 256, height: 256 }), g2 = gc.getContext('2d')
  const gr = g2.createRadialGradient(128, 128, 60, 128, 128, 128); gr.addColorStop(0, 'rgba(20,30,50,.34)'); gr.addColorStop(1, 'rgba(20,30,50,0)')
  g2.fillStyle = gr; g2.fillRect(0, 0, 256, 256)
  const golge = new THREE.Mesh(new THREE.PlaneGeometry(GEN * 1.5, DER * 1.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gc), transparent: true, depthWrite: false }))
  golge.rotation.x = -Math.PI / 2; golge.position.y = -kalin - 0.4; sahne.add(golge)

  // Paradas: cada tarjeta trae su cámara en data-*.
  const adimlar = [...kok.querySelectorAll('.adim')]
  const anahtar = adimlar.map((a) => {
    const d = a.dataset, [x, z] = yer(+d.lon, +d.lat)
    return { x, z, uzak: +d.uzak, az: (+d.az * Math.PI) / 180, el: (+d.el * Math.PI) / 180 }
  })
  const pinler = [...kok.querySelectorAll('.pin')].map((el) => {
    const [x, z] = yer(+el.dataset.lon, +el.dataset.lat)
    return { el, v: new THREE.Vector3(x, yuk(metre((x / GEN) + 0.5, (z / DER) + 0.5)) + 0.5, z), adim: +el.dataset.adim }
  })

  const su = { ...anahtar[0] }
  let hedef = { ...anahtar[0] }, etkin = -1, kirli = true, G = 1, Y = 1, olcek = 1
  const karis = (a, b, t) => a + (b - a) * t
  const yumusak = (t) => t * t * (3 - 2 * t)

  function olc() {
    G = kok.querySelector('.sahne-yapisik').clientWidth; Y = kok.querySelector('.sahne-yapisik').clientHeight
    renderer.setSize(G, Y, false)
    kamera.aspect = G / Y
    olcek = Math.max(1, 1.4 / kamera.aspect) // en vertical la cámara se aleja para que quepa lo mismo
    // El mapa se centra a la derecha de las tarjetas (PC) o encima de ellas (móvil).
    if (G >= 900) kamera.setViewOffset(G * 1.36, Y, 0, 0, G, Y)
    else kamera.setViewOffset(G, Y * 1.5, 0, Y * 0.5, G, Y)
    kamera.updateProjectionMatrix(); kirli = true
  }

  function oku() {
    // Índice fraccionario: qué tarjeta cruza el centro de la pantalla.
    const orta = innerHeight / 2
    let f = 0
    for (let i = 0; i < adimlar.length; i++) {
      const r = adimlar[i].getBoundingClientRect(), m = r.top + r.height / 2
      if (m <= orta) f = i
      if (m > orta) { if (i > 0) { const p = adimlar[i - 1].getBoundingClientRect(), pm = p.top + p.height / 2; f = i - 1 + (orta - pm) / (m - pm) } break }
    }
    f = Math.max(0, Math.min(adimlar.length - 1, f))
    const i = Math.min(adimlar.length - 2, f | 0), t = yumusak(Math.max(0, Math.min(1, (f - i - 0.22) / 0.56)))
    const a = anahtar[i], b = anahtar[i + 1]
    hedef = { x: karis(a.x, b.x, t), z: karis(a.z, b.z, t), uzak: (karis(a.uzak, b.uzak, t) + Math.sin(t * Math.PI) * Math.hypot(b.x - a.x, b.z - a.z) * 0.35) * olcek, az: karis(a.az, b.az, t), el: karis(a.el, b.el, t) }
    const yeni = Math.round(f)
    if (yeni !== etkin) { etkin = yeni; pinler.forEach((p) => p.el.classList.toggle('etkin', p.adim === etkin)); adimlar.forEach((el, k) => el.classList.toggle('etkin', k === etkin)) }
  }

  const v = new THREE.Vector3()
  function ciz() {
    requestAnimationFrame(ciz)
    oku()
    let fark = 0
    for (const k of ['x', 'z', 'uzak', 'az', 'el']) { const d = hedef[k] - su[k]; fark += Math.abs(d); su[k] += d * (sakin ? 1 : 0.085) }
    if (fark < 1e-4 && !kirli) return
    kirli = false
    const r = su.uzak * Math.cos(su.el)
    kamera.position.set(su.x + r * Math.sin(su.az), su.uzak * Math.sin(su.el), su.z + r * Math.cos(su.az))
    kamera.lookAt(su.x, 0, su.z)
    renderer.render(sahne, kamera)
    for (const p of pinler) {
      v.copy(p.v).project(kamera)
      const gor = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1
      p.el.style.visibility = gor ? 'visible' : 'hidden'
      if (gor) p.el.style.transform = `translate(${((v.x + 1) / 2 * G).toFixed(1)}px,${((1 - v.y) / 2 * Y).toFixed(1)}px)`
    }
  }

  new ResizeObserver(olc).observe(kok.querySelector('.sahne-yapisik')); olc()
  // Tocar un nombre del mapa lleva a su tarjeta.
  pinler.forEach((p) => p.el.addEventListener('click', () => adimlar[p.adim] && adimlar[p.adim].scrollIntoView({ behavior: sakin ? 'auto' : 'smooth', block: 'center' })))
  oku(); Object.assign(su, hedef); ciz()
  kok.classList.add('canli')
}

if (tuval) {
  let gl = null
  try { gl = document.createElement('canvas').getContext('webgl2') } catch { /* sin WebGL: queda la foto */ }
  if (gl) baslat().catch((e) => console.warn('harita:', e))
}
