// Escena de la portada de Shuhei: losas de cristal con palabras en 4 idiomas, cámara que vuela con el scroll.
// Referencia: igloo.inc (Three.js + scroll, grises azulados, cristal, tipografía mono). Aquí el contexto es idiomas.
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const sec = document.getElementById('mundo')
const canvas = sec && sec.querySelector('canvas')
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
if (sec && canvas && !reduce) {
  try { iniciar() } catch (e) { console.warn('mundo 3D desactivado', e) }
}

function iniciar() {
  const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
  if (!gl) return
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' })
  const movil = innerWidth < 760
  renderer.setPixelRatio(Math.min(devicePixelRatio, movil ? 1.5 : 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  const BG = new THREE.Color('#a6afba')
  const scene = new THREE.Scene()
  scene.background = BG
  scene.fog = new THREE.Fog(BG, 7, 44)
  const pm = new THREE.PMREMGenerator(renderer)
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture
  const cam = new THREE.PerspectiveCamera(55, 1, 0.1, 80)

  const PALABRAS = ['こんにちは', 'Bonjour', 'Hola', 'Hello', 'ありがとう', 'Merci', 'Gracias', 'Thank you', '日本語', 'Français', 'Español', 'English', 'あ', 'é', 'ñ', 'ç', 'ア', 'ü', 'さようなら', 'Au revoir', 'Adiós', 'Goodbye', 'はい', 'Oui', 'Sí', 'Yes']
  const BASE = +sec.dataset.n || 56
  const L = { ja: ['こんにちは', 'ありがとう', '日本語', 'さようなら', 'はい', 'あ', 'ア'], fr: ['Bonjour', 'Merci', 'Français', 'Au revoir', 'Oui', 'é', 'ç'], es: ['Hola', 'Gracias', 'Español', 'Adiós', 'Sí', 'ñ'], en: ['Hello', 'Thank you', 'English', 'Goodbye', 'Yes'] }[sec.dataset.lang]
  if (L) PALABRAS.unshift(...L, ...L)
  const N = movil ? Math.round(BASE * 0.6) : BASE, PASO = 2.7
  const acento = getComputedStyle(document.documentElement).getPropertyValue('--coral').trim() || '#cc785c'
  const FONT = '700 {S}px "Hiragino Sans","Yu Gothic","Noto Sans JP",Inter,system-ui,sans-serif'
  const vidrio = new THREE.MeshPhysicalMaterial({ color: 0xe4ecf3, roughness: 0.1, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08, transparent: true, opacity: 0.5, envMapIntensity: 1.5, ior: 1.5, specularIntensity: 1 })
  const coral = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(acento), roughness: 0.25, clearcoat: 1, transparent: true, opacity: 0.9, envMapIntensity: 1.2 })
  const losas = []

  function textura(txt) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256
    const x = c.getContext('2d'); let s = 120
    x.font = FONT.replace('{S}', s)
    while (x.measureText(txt).width > 450 && s > 30) { s -= 6; x.font = FONT.replace('{S}', s) }
    x.fillStyle = '#141413'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 256, 134)
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4
    return t
  }
  let sem = 7
  const rnd = () => { sem = (sem * 16807) % 2147483647; return sem / 2147483647 }
  for (let i = 0; i < N; i++) {
    const txt = PALABRAS[i % PALABRAS.length]
    const w = Math.min(3.6, 1.9 + txt.length * 0.34), h = 1.5
    const g = new THREE.Group()
    const caja = new THREE.Mesh(new RoundedBoxGeometry(w, h, 0.34, 3, 0.1), vidrio)
    const cara = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.9, w * 0.9 / 2), new THREE.MeshBasicMaterial({ map: textura(txt), transparent: true, depthWrite: false, fog: true }))
    cara.position.z = 0.19; g.add(caja, cara)
    const lado = rnd() < 0.5 ? -1 : 1
    const x = lado * (2.6 + rnd() * 6.5), y = (rnd() - 0.5) * 9
    g.position.set(x, y, -i * PASO - 4)
    g.rotation.set((rnd() - 0.5) * 0.5, -lado * (0.15 + rnd() * 0.5), (rnd() - 0.5) * 0.4)
    g.userData = { y0: y, f: rnd() * 6.28, v: 0.3 + rnd() * 0.4 }
    scene.add(g); losas.push(g)
  }
  // Losa final, coral, justo al final del recorrido.
  const fin = new THREE.Mesh(new RoundedBoxGeometry(5, 3, 0.5, 4, 0.15), coral)
  fin.position.set(0, 0, -N * PASO - 8); scene.add(fin)
  const rotulo = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.1), new THREE.MeshBasicMaterial({ map: textura(sec.dataset.fin || 'Shuhei'), transparent: true, depthWrite: false })); rotulo.position.z = 0.27; fin.add(rotulo)
  const luz = new THREE.DirectionalLight(0xffffff, 2.2); luz.position.set(4, 6, 8); scene.add(luz)

  // Motas de polvo de luz (partículas), como la atmósfera de la referencia.
  const np = movil ? 250 : 600, pos = new Float32Array(np * 3)
  for (let i = 0; i < np; i++) { pos[i * 3] = (rnd() - 0.5) * 26; pos[i * 3 + 1] = (rnd() - 0.5) * 14; pos[i * 3 + 2] = -rnd() * (N * PASO + 10) }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  scene.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.05, transparent: true, opacity: 0.8, depthWrite: false })))

  const caps = [...sec.querySelectorAll('.cap')]
  const barra = sec.querySelector('.mundo-barra i')
  let prog = 0, objetivo = 0, px = 0, py = 0, tx = 0, ty = 0, visible = true, t0 = performance.now()
  const medir = () => {
    const r = sec.getBoundingClientRect(), total = r.height - innerHeight
    objetivo = Math.min(1, Math.max(0, -r.top / total))
  }
  function tam() {
    const w = canvas.clientWidth, h = canvas.clientHeight
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix()
  }
  addEventListener('resize', () => { tam(); medir() })
  addEventListener('scroll', medir, { passive: true })
  addEventListener('pointermove', (e) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5 }, { passive: true })
  new IntersectionObserver(([e]) => { visible = e.isIntersecting }).observe(sec)
  document.documentElement.classList.add('mundo-3d')
  tam(); medir()

  const largo = N * PASO + 8
  function marco(now) {
    requestAnimationFrame(marco)
    if (!visible) return
    const t = (now - t0) / 1000
    prog += (objetivo - prog) * 0.07; px += (tx - px) * 0.05; py += (ty - py) * 0.05
    const z = 6 - prog * (largo - 1)
    cam.position.set(Math.sin(prog * 9) * 0.7 + px * 2.2, Math.cos(prog * 7) * 0.4 - py * 1.4, z)
    cam.lookAt(px * 1.2, -py * 0.8, z - 8)
    for (const g of losas) { const d = g.userData; g.position.y = d.y0 + Math.sin(t * d.v + d.f) * 0.35; g.rotation.y += 0.0007 }
    fin.rotation.y = t * 0.25
    renderer.render(scene, cam)
    // Capítulo activo según el progreso (5 tramos).
    const k = Math.min(caps.length - 1, Math.floor(prog * caps.length))
    caps.forEach((c, i) => c.classList.toggle('on', i === k))
    if (barra) barra.style.transform = `scaleX(${prog})`
  }
  requestAnimationFrame(marco)
}
