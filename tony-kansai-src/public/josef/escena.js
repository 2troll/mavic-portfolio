// Escena de portada de la página de Josef (guía marroquí en Kansai).
// Una katana antigua, dos farolillos chōchin al fondo y una carpa koi que nada
// a su alrededor; el scroll mueve la katana de capítulo en capítulo y enciende
// los farolillos. Modelos con licencia (créditos en el pie de la página):
// katana de Poly Haven (CC0), chōchin y koi de Sketchfab (CC BY 4.0).
// Sin WebGL o con error de carga la página se queda con el titular y el texto.
import * as THREE from 'three'
import { GLTFLoader } from './lib/loaders/GLTFLoader.js'
import { RoomEnvironment } from './lib/environments/RoomEnvironment.js'

const etapa = document.querySelector('[data-etapa]')
const lienzo = document.querySelector('[data-lienzo]')
const paneles = [...document.querySelectorAll('[data-cap]')]
const palabra = document.querySelector('[data-palabra]')
const raiz = document.documentElement
const RTL = raiz.dir === 'rtl'
const QUIETO = matchMedia('(prefers-reduced-motion: reduce)').matches
const BASE = new URL('.', import.meta.url).href

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const suave = (t) => t * t * (3 - 2 * t)
const mezcla = (a, b, t) => a + (b - a) * t

// ---------- progreso del scroll (0 → 1 a lo largo de la etapa fijada) ----------
let progreso = 0
function medirScroll() {
  const r = etapa.getBoundingClientRect()
  const recorrido = r.height - innerHeight
  progreso = recorrido > 0 ? clamp(-r.top / recorrido) : 0
}
function pintarPaneles() {
  const n = paneles.length
  const pos = progreso * (n - 1)
  paneles.forEach((p, i) => {
    const d = Math.abs(pos - i)
    const o = clamp(1 - (d - 0.28) / 0.3)
    p.style.opacity = o.toFixed(3)
    p.style.transform = `translate3d(0, ${((pos - i) * -36).toFixed(1)}px, 0)`
    p.style.pointerEvents = o > 0.6 ? 'auto' : 'none'
    p.toggleAttribute('data-activo', o > 0.6)
  })
  if (palabra) {
    palabra.style.opacity = clamp(1 - pos * 0.82, 0.07, 1).toFixed(3)
    palabra.style.transform = `translate(-50%, -50%) scale(${(1 + pos * 0.05).toFixed(3)})`
  }
  raiz.style.setProperty('--alba', suave(progreso).toFixed(3))
}
addEventListener('scroll', () => { medirScroll(); pintarPaneles() }, { passive: true })
addEventListener('resize', () => { medirScroll(); pintarPaneles() })
medirScroll(); pintarPaneles()

// ---------- escena 3D ----------
let renderer
try {
  renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true, powerPreference: 'high-performance' })
} catch (e) {
  console.warn('Josef: sin WebGL, la página sigue sin la escena 3D.', e)
}
if (renderer) iniciar().catch((e) => { console.error('Josef: no se pudo cargar la escena 3D.', e); raiz.classList.add('sin-3d') })
else raiz.classList.add('sin-3d')

async function iniciar() {
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.outputColorSpace = THREE.SRGBColorSpace

  const escena = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  escena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  escena.environmentIntensity = 0.55

  const camara = new THREE.PerspectiveCamera(32, 1, 0.1, 60)
  camara.position.set(0, 0, 7)

  const clave = new THREE.DirectionalLight(0xfff1dc, 2.4)
  clave.position.set(-3, 4, 5)
  const contra = new THREE.DirectionalLight(0x7fa8ff, 1.3)
  contra.position.set(4, -1, -3)
  escena.add(clave, contra, new THREE.AmbientLight(0x554a66, 0.5))

  const cargador = new GLTFLoader()
  const cargar = (f) => cargador.loadAsync(BASE + f)

  // Centra un modelo en el origen y lo escala para que su lado mayor mida `tam`.
  const normalizar = (obj, tam) => {
    const caja = new THREE.Box3().setFromObject(obj)
    const lado = caja.getSize(new THREE.Vector3())
    const centro = caja.getCenter(new THREE.Vector3())
    const k = tam / Math.max(lado.x, lado.y, lado.z)
    obj.position.sub(centro).multiplyScalar(k)
    obj.scale.multiplyScalar(k)
    const g = new THREE.Group()
    g.add(obj)
    return g
  }

  // ----- katana: lo primero que se ve -----
  const gKatana = new THREE.Group()   // posición e inclinación (scroll)
  const giro = new THREE.Group()      // giro lento sobre su propio eje
  gKatana.add(giro)
  escena.add(gKatana)
  const katana = (await cargar('katana.glb')).scene
  giro.add(normalizar(katana, 3.5))
  raiz.classList.add('con-3d')

  // ----- farolillos: detrás, se encienden al bajar -----
  const faroles = []
  cargar('farol.glb').then(({ scene }) => {
    const mats = []
    scene.traverse((o) => {
      if (!o.isMesh) return
      o.material.emissive = new THREE.Color(0xffa257)
      if (!o.material.emissiveMap) o.material.emissiveMap = o.material.map
      mats.push(o.material)
    })
    const base = normalizar(scene, 1.5)
    ;[-1, 1].forEach((lado, i) => {
      const f = i ? base.clone() : base
      const luz = new THREE.PointLight(0xff8a3c, 0, 9, 1.6)
      f.add(luz)
      escena.add(f)
      faroles.push({ g: f, luz, lado, fase: i * 1.7 })
    })
    faroles.mats = mats
  }).catch((e) => console.warn('Josef: farolillos no cargados.', e))

  // ----- koi: nada alrededor de la katana -----
  let koi = null, mezclador = null
  cargar('koi.glb').then((gltf) => {
    const modelo = gltf.scene
    // Hacia dónde mira el pez: del centro del cuerpo al centro del ojo.
    let cuerpo = null, ojo = null
    modelo.updateMatrixWorld(true)
    modelo.traverse((o) => {
      if (!o.isMesh) return
      o.frustumCulled = false
      if (/eye/i.test(o.name)) ojo = o
      else if (/body/i.test(o.name)) cuerpo = o
    })
    const centroDe = (o) => new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3())
    const frente = new THREE.Vector3(1, 0, 0)
    if (cuerpo && ojo) {
      const d = centroDe(ojo).sub(centroDe(cuerpo)); d.y = 0
      if (d.lengthSq() > 1e-9) {
        // Se queda con el eje dominante para que el pez no nade torcido.
        if (Math.abs(d.x) >= Math.abs(d.z)) frente.set(Math.sign(d.x), 0, 0)
        else frente.set(0, 0, Math.sign(d.z))
      }
    }
    const alineado = normalizar(modelo, 1.6)
    alineado.quaternion.setFromUnitVectors(frente, new THREE.Vector3(0, 0, 1))
    koi = new THREE.Group()
    koi.add(alineado)
    escena.add(koi)
    if (gltf.animations.length) {
      mezclador = new THREE.AnimationMixer(modelo)
      mezclador.clipAction(gltf.animations[0]).play()
    }
  }).catch((e) => console.warn('Josef: koi no cargada.', e))

  // ----- encuadre según la pantalla -----
  let visW = 4, visH = 4, vertical = false, encaje = 1
  function ajustar() {
    const w = lienzo.clientWidth, h = lienzo.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camara.aspect = w / h
    camara.updateProjectionMatrix()
    visH = 2 * camara.position.z * Math.tan(THREE.MathUtils.degToRad(camara.fov / 2))
    visW = visH * camara.aspect
    vertical = camara.aspect < 0.8
    encaje = vertical ? clamp(visW / 2.3, 0.6, 1) : clamp(visW / 6.2, 0.7, 1.15)
  }
  new ResizeObserver(ajustar).observe(lienzo)
  ajustar()

  // Estados de la katana por capítulo: x e y en fracción de la pantalla visible,
  // rz = inclinación, s = escala. En vertical la pieza sube y el texto va abajo.
  const lado = RTL ? -1 : 1
  const estados = () => vertical
    ? [
        { x: 0, y: 0.17, rz: -0.62, s: 0.78 },
        { x: 0.2, y: 0.2, rz: -0.16, s: 0.7 },
        { x: -0.18, y: 0.2, rz: 0.5, s: 0.7 },
        { x: 0, y: 0.17, rz: Math.PI / 2, s: 0.56 },
        { x: 0, y: 0.2, rz: -0.72, s: 0.72 },
      ]
    : [
        { x: 0, y: 0.1, rz: -1.26, s: 1 },
        { x: 0.24 * lado, y: 0, rz: -0.2, s: 0.92 },
        { x: -0.24 * lado, y: 0, rz: 0.46, s: 0.92 },
        { x: 0, y: 0.24, rz: Math.PI / 2, s: 0.9 },
        { x: 0.22 * lado, y: 0, rz: -0.8, s: 1.02 },
      ]

  const act = { x: 0, y: 0, rz: -1.26, s: 1, luz: 0 }
  const tangente = new THREE.Vector3(), siguiente = new THREE.Vector3()
  const reloj = new THREE.Clock()
  let t = 0, visible = true, primera = true
  new IntersectionObserver(([e]) => { visible = e.isIntersecting }).observe(etapa)

  function cuadro() {
    requestAnimationFrame(cuadro)
    const dt = Math.min(reloj.getDelta(), 0.05)
    if (!visible || document.hidden) return
    if (!QUIETO) t += dt

    const es = estados()
    const pos = progreso * (es.length - 1)
    const i = Math.min(es.length - 2, Math.floor(pos))
    const f = suave(clamp(pos - i))
    const a = es[i], b = es[i + 1]
    const k = primera ? 1 : 1 - Math.exp(-dt * 4.5)   // amortiguado
    primera = false
    act.x = mezcla(act.x, mezcla(a.x, b.x, f) * visW, k)
    act.y = mezcla(act.y, mezcla(a.y, b.y, f) * visH, k)
    act.rz = mezcla(act.rz, mezcla(a.rz, b.rz, f), k)
    act.s = mezcla(act.s, mezcla(a.s, b.s, f) * encaje, k)
    act.luz = mezcla(act.luz, suave(clamp(progreso * 1.35)), k)

    gKatana.position.set(act.x, act.y + Math.sin(t * 0.7) * 0.04, 0)
    gKatana.rotation.set(Math.sin(t * 0.4) * 0.06, 0, act.rz)
    gKatana.scale.setScalar(act.s)
    giro.rotation.y = t * 0.32 + progreso * Math.PI * 2

    // En la portada enmarcan el titular; después acompañan a la katana para dejar libre el texto.
    const junto = suave(clamp(pos))
    faroles.forEach((fa) => {
      const abierto = vertical ? visW * 0.3 : Math.min(visW * 0.4, 4)
      const sep = mezcla(abierto, vertical ? visW * 0.3 : 1.2, junto)
      const cx = vertical ? 0 : act.x * junto
      fa.g.position.set(cx + fa.lado * sep, visH * (vertical ? 0.375 : 0.3) + Math.sin(t * 0.6 + fa.fase) * 0.05, -3.2)
      fa.g.rotation.z = Math.sin(t * 0.5 + fa.fase) * 0.05
      fa.g.scale.setScalar(vertical ? 0.55 : 1)
      fa.luz.intensity = 4 + act.luz * 26
    })
    if (faroles.mats) faroles.mats.forEach((m) => { m.emissiveIntensity = 0.35 + act.luz * 1.5 })

    if (koi) {
      // Órbita inclinada alrededor de la katana: pasa por delante y por detrás.
      const rx = (vertical ? 0.62 : 1.0) * act.s / encaje * (vertical ? visW * 0.5 : 1.55)
      const rz = 0.95
      const orbita = (ang, v) => v.set(
        act.x + Math.cos(ang) * rx,
        act.y + Math.sin(ang * 2 + 0.6) * 0.16 + Math.sin(ang) * 0.24,
        Math.sin(ang) * rz,
      )
      const ang = t * 0.42 + progreso * 2.2
      orbita(ang, koi.position)
      orbita(ang + 0.06, siguiente)
      tangente.copy(siguiente)
      koi.lookAt(tangente)
      koi.rotateZ(Math.sin(t * 1.3) * 0.08)
      koi.scale.setScalar((vertical ? 0.62 : 0.9) * encaje)
      if (mezclador) mezclador.update(dt)
    }
    renderer.render(escena, camara)
  }
  cuadro()
}
