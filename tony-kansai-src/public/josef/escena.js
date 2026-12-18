// Escena de portada de la página de Josef (guía marroquí en Kansai).
// Una katana antigua, dos farolillos chōchin al fondo y una carpa koi que nada
// a su alrededor; el scroll mueve la katana de capítulo en capítulo y enciende
// los farolillos. Modelos con licencia (créditos en el pie de la página):
// katana de Poly Haven (CC0), chōchin y koi de Sketchfab (CC BY 4.0).
// Sin WebGL o con error de carga la página se queda con el titular y el texto.
import * as THREE from 'three'
import { GLTFLoader } from './lib/loaders/GLTFLoader.js'
import { RoomEnvironment } from './lib/environments/RoomEnvironment.js'
import { EffectComposer } from './lib/postprocessing/EffectComposer.js'
import { RenderPass } from './lib/postprocessing/RenderPass.js'
import { UnrealBloomPass } from './lib/postprocessing/UnrealBloomPass.js'
import { OutputPass } from './lib/postprocessing/OutputPass.js'

const etapa = document.querySelector('[data-etapa]')
const lienzo = document.querySelector('[data-lienzo]')
const paneles = [...document.querySelectorAll('[data-cap]')]
const palabra = document.querySelector('[data-palabra]')
const kanjis = [...document.querySelectorAll('[data-kj]')]
const apagon = document.querySelector('[data-apagon]')
const luz = document.querySelector('[data-luz]')
const final = document.querySelector('[data-final]')
const raiz = document.documentElement
const RTL = raiz.dir === 'rtl'
const QUIETO = matchMedia('(prefers-reduced-motion: reduce)').matches
// Móvil (dedo o pantalla estrecha): menos píxeles al principio y bajada de calidad antes, para que el scroll vaya fluido.
const MOVIL = matchMedia('(pointer: coarse)').matches || innerWidth < 760
const BASE = new URL('.', import.meta.url).href

// Scroll con inercia (Lenis, MIT): un paso de rueda ya no salta medio desenlace de golpe.
if (window.Lenis && !QUIETO) {
  const lenis = new window.Lenis({ lerp: 0.075, wheelMultiplier: 0.85, anchors: true, stopInertiaOnNavigate: true })
  if (window.gsap) {
    // un solo reloj para Lenis y GSAP (receta oficial): sin saltos entre los dos
    window.gsap.ticker.add((t) => lenis.raf(t * 1000))
    window.gsap.ticker.lagSmoothing(0)
  } else {
    const bucle = (ms) => { lenis.raf(ms); requestAnimationFrame(bucle) }
    requestAnimationFrame(bucle)
  }
}

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const suave = (t) => t * t * (3 - 2 * t)
const mezcla = (a, b, t) => a + (b - a) * t

// ---------- progreso del scroll (0 → 1 a lo largo de la etapa fijada) ----------
// Los capítulos usan el 80 % del recorrido; el 20 % final es el desenlace:
// la koi ataca la pantalla, el iris negro se lo traga todo y sale una luz con el contacto.
const CAPITULOS = 0.58
let progreso = 0   // 0 → 1 a lo largo de los capítulos
let fin = 0        // 0 → 1 a lo largo del desenlace (valor real del scroll)
let finS = 0       // el mismo, amortiguado: lo usan la koi, el iris y la luz para que todo fluya
function medirScroll() {
  const r = etapa.getBoundingClientRect()
  const recorrido = r.height - innerHeight
  const bruto = recorrido > 0 ? clamp(-r.top / recorrido) : 0
  progreso = clamp(bruto / CAPITULOS)
  fin = clamp((bruto - CAPITULOS) / (1 - CAPITULOS))
}
function pintarFinal() {
  if (!apagon) return
  // 0–0.2: la koi se gira hacia ti; 0.15–0.45: se lanza y abre la boca; 0.36–0.56: el iris se cierra; 0.56–0.6: oscuridad;
  // 0.6–0.9: la luz crece; 0.82+: aparece el texto
  const o = suave(clamp((finS - 0.44) / 0.16))
  const r = 100 - 112 * o
  apagon.style.opacity = o > 0 ? '1' : '0'
  apagon.style.background = `radial-gradient(circle farthest-corner at 50% 50%, transparent ${r.toFixed(1)}%, #000 ${(r + 12).toFixed(1)}%)`
  const l = suave(clamp((finS - 0.64) / 0.26))
  luz.style.opacity = l > 0 ? '1' : '0'
  luz.style.background = `radial-gradient(circle farthest-corner at 50% 50%, rgba(255,214,172,.85) 0, rgba(238,106,60,.6) ${(l * 26).toFixed(1)}%, rgba(122,42,22,.5) ${(l * 58).toFixed(1)}%, transparent ${(l * 100).toFixed(1)}%)`
  const f = suave(clamp((finS - 0.84) / 0.12))
  final.style.opacity = f.toFixed(3)
  final.style.transform = `translate3d(0, ${((1 - f) * 24).toFixed(1)}px, 0)`
  final.style.pointerEvents = f > 0.6 ? 'auto' : 'none'
}
// Ambiente de color por capítulo: bermellón del atardecer (portada), añil (idiomas), verde bambú (lugares),
// dorado (el día) y carmín (reserva); en el desenlace vuelve al bermellón de los farolillos.
window.josefEstado = { fin: 0, prog: 0 }   // lo lee sonido.js (viento y gotas siguen a la historia)
const AMBIENTES = [[238, 106, 60], [64, 98, 196], [38, 150, 110], [230, 170, 54], [206, 58, 72]]
const amb = [...AMBIENTES[0]]
function objetivoAmbiente() {
  const pos = progreso * (AMBIENTES.length - 1)
  const i = Math.min(AMBIENTES.length - 2, Math.floor(pos))
  const f = suave(clamp(pos - i))
  const vuelta = suave(clamp(finS / 0.4))
  return AMBIENTES[i].map((v, k) => mezcla(mezcla(v, AMBIENTES[i + 1][k], f), AMBIENTES[0][k], vuelta))
}
let finPintado = -1, ultimoCuadro = performance.now()
function animarFinal(ahora) {
  requestAnimationFrame(animarFinal)
  const dt = Math.min((ahora - ultimoCuadro) / 1000, 0.05)
  ultimoCuadro = ahora
  const meta = objetivoAmbiente()
  const ka = QUIETO ? 1 : 1 - Math.exp(-dt * 2.6)
  for (let k = 0; k < 3; k++) amb[k] += (meta[k] - amb[k]) * ka
  raiz.style.setProperty('--amb', amb.map((v) => Math.round(v)).join(','))
  finS = QUIETO ? fin : finS + (fin - finS) * (1 - Math.exp(-dt * 5.5))
  window.josefEstado.fin = finS; window.josefEstado.prog = progreso
  if (Math.abs(fin - finS) < 1e-4) finS = fin
  if (finS !== finPintado) { finPintado = finS; pintarFinal(); pintarPaneles() }
}
requestAnimationFrame(animarFinal)
function pintarPaneles() {
  const n = paneles.length
  const pos = progreso * (n - 1)
  paneles.forEach((p, i) => {
    const d = Math.abs(pos - i)
    const o = clamp(1 - (d - 0.28) / 0.3) * (1 - suave(clamp(finS / 0.12)))
    p.style.opacity = o.toFixed(3)
    p.style.transform = `translate3d(0, ${((pos - i) * -36).toFixed(1)}px, 0)`
    p.style.pointerEvents = o > 0.6 ? 'auto' : 'none'
    p.toggleAttribute('data-activo', o > 0.6)
    const k = kanjis[i]
    if (k) {
      k.style.opacity = o.toFixed(3)
      k.style.transform = `translate3d(0, calc(-50% + ${((pos - i) * -70).toFixed(1)}px), 0)`
    }
  })
  if (palabra) {
    palabra.style.opacity = (clamp(1 - pos * 0.82, 0.07, 1) * (1 - suave(clamp(finS / 0.12)))).toFixed(3)
    palabra.style.transform = `translate(-50%, -50%) scale(${(1 + pos * 0.05).toFixed(3)})`
  }
  raiz.style.setProperty('--alba', suave(progreso).toFixed(3))
}
// Línea de progreso de la historia (arriba del todo): cuánto de la escena has recorrido
function pintarProgreso() {
  const r = etapa.getBoundingClientRect()
  const t = clamp(-r.top / Math.max(1, r.height - innerHeight))
  raiz.style.setProperty('--prog', t.toFixed(4))
}
// Un solo trabajo por fotograma aunque el móvil dispare muchos eventos de scroll seguidos.
let scrollPendiente = false
addEventListener('scroll', () => {
  if (scrollPendiente) return
  scrollPendiente = true
  requestAnimationFrame(() => { scrollPendiente = false; medirScroll(); pintarProgreso(); pintarPaneles() })
}, { passive: true })
pintarProgreso()
addEventListener('resize', () => { medirScroll(); pintarPaneles() })
medirScroll(); pintarPaneles()

// ---------- escena 3D ----------
let renderer
// Sin WebGL (lo detecta el <head>): ni lo intenta; se queda la foto real de la escena.
if (!raiz.classList.contains('sin-3d')) try {
  renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: !(MOVIL && (devicePixelRatio || 1) >= 2), alpha: true, powerPreference: 'high-performance' })
} catch (e) {
  console.warn('Josef: sin WebGL, la página sigue sin la escena 3D.', e)
}
if (renderer) iniciar().catch((e) => { console.error('Josef: no se pudo cargar la escena 3D.', e); raiz.classList.add('sin-3d') })
else raiz.classList.add('sin-3d')

async function iniciar() {
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, MOVIL ? 2 : 3))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.0
  renderer.outputColorSpace = THREE.SRGBColorSpace

  const escena = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  escena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  escena.environmentIntensity = 0.7

  const camara = new THREE.PerspectiveCamera(32, 1, 0.1, 60)
  camara.position.set(0, 0, 7)

  // Postproceso: brillo suave (bloom) en las zonas más luminosas, sobre todo los farolillos encendidos.
  const composer = new EffectComposer(renderer)
  composer.addPass(new RenderPass(escena, camara))
  const bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.3, 0.5, 1.15)
  // El bloom suma luz pero NO opacidad: así el lienzo sigue siendo transparente sobre el degradado de la página.
  bloom.blendMaterial.blending = THREE.CustomBlending
  bloom.blendMaterial.blendEquation = THREE.AddEquation
  bloom.blendMaterial.blendSrc = THREE.OneFactor
  bloom.blendMaterial.blendDst = THREE.OneFactor
  bloom.blendMaterial.blendSrcAlpha = THREE.ZeroFactor
  bloom.blendMaterial.blendDstAlpha = THREE.OneFactor
  composer.addPass(bloom)
  const bloomPaso = bloom
  composer.addPass(new OutputPass())

  // Luces: una principal cálida y suave, un contraluz neutro (sin azules ni morados) y el rebote
  // anaranjado de los farolillos; el brillo de los farolillos lo da el bloom (más abajo).
  const clave = new THREE.DirectionalLight(0xffeedd, 2.2)
  clave.position.set(-3, 4, 5)
  const contra = new THREE.DirectionalLight(0xe9e4dc, 1.1)
  contra.position.set(4, -1, -3)
  const relleno = new THREE.HemisphereLight(0xfff2e2, 0x1b1411, 0.45)
  escena.add(clave, contra, relleno)

  // Detalle 1: una luz de farolillo que sigue al puntero (se nota en el filo de la katana y en la koi).
  const faroMano = new THREE.PointLight(0xffb070, 0, 9, 1.5)
  escena.add(faroMano)

  // Detalle 2: luciérnagas (hotaru) que flotan despacio entre la escena. Dos grupos que parpadean a contratiempo.
  const puntoLuz = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64
    const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32)
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64)
    return new THREE.CanvasTexture(c)
  })()
  const luciernagas = [0, 1].map((k) => {
    const n = 45, pos = new Float32Array(n * 3), base = []
    for (let i = 0; i < n; i++) { const b = [(Math.random() - 0.5) * 11, (Math.random() - 0.5) * 6.4, -4 + Math.random() * 6.5, Math.random() * 6.28, 0.15 + Math.random() * 0.3]; base.push(b); pos.set(b.slice(0, 3), i * 3) }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const mat = new THREE.PointsMaterial({ size: 0.095, map: puntoLuz, color: 0xffc27a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
    const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; escena.add(pts)
    return { pts, mat, base, pos, k, ox: new Float32Array(n), oy: new Float32Array(n), vx: new Float32Array(n), vy: new Float32Array(n) }
  })
  // al asustar a la koi, las luciérnagas salen despedidas en todas direcciones y luego vuelven
  addEventListener('josef:koi', () => luciernagas.forEach((g) => { for (let i = 0; i < g.base.length; i++) { const a = Math.random() * 6.283, v = 0.1 + Math.random() * 0.22; g.vx[i] = Math.cos(a) * v; g.vy[i] = Math.sin(a) * v } }))

  const cargador = new GLTFLoader()
  const aniso = renderer.capabilities.getMaxAnisotropy()
  const cargar = (f) => cargador.loadAsync(BASE + f).then((g) => {
    g.scene.traverse((o) => {
      const ms = Array.isArray(o.material) ? o.material : [o.material]
      ms.forEach((m) => m && ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap'].forEach((k) => { if (m[k]) m[k].anisotropy = aniso }))
    })
    return g
  })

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
  let koi = null, mezclador = null, mandibula = null, mandibula0 = 0, labioSup = null, labioInf = null
  const vA = new THREE.Vector3(), vB = new THREE.Vector3()
  const MAT_DIENTE = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.34, clearcoat: 0.7, clearcoatRoughness: 0.22, sheen: 0.4, sheenColor: new THREE.Color(0xfff2d8), side: THREE.DoubleSide })
  const MAT_ENCIA = new THREE.MeshPhysicalMaterial({ color: 0x9a3b3f, roughness: 0.42, clearcoat: 0.8, clearcoatRoughness: 0.18 })
  const MAT_BOCA = new THREE.MeshStandardMaterial({ color: 0x3a0608, roughness: 0.7, side: THREE.DoubleSide })

  // Dientes (el modelo no trae) clavados a los huesos del labio superior y de la mandíbula,
  // repartidos en arco entre las dos comisuras de la boca, más un fondo rojo oscuro.
  function prepararBoca(modelo, marco) {
    const hueso = (n) => modelo.getObjectByName(n)
    mandibula = hueso('Jaw_M_088')
    const sup = hueso('UpperLip_M_096'), inf = hueso('LowerLip_M_089')
    labioSup = sup; labioInf = inf
    const cR = hueso('CornerLip_R_074'), cL = hueso('CornerLip_L_0107')
    if (!mandibula || !sup || !inf || !cR || !cL) { console.warn('Josef: faltan huesos de la boca.'); return }
    mandibula0 = mandibula.rotation.x
    marco.updateMatrixWorld(true)
    const aMarco = (o) => marco.worldToLocal(o.getWorldPosition(new THREE.Vector3()))
    const pS = aMarco(sup), pI = aMarco(inf), a = aMarco(cL), b = aMarco(cR)
    const ancho = a.distanceTo(b)
    const punta = pS.clone().lerp(pI, 0.5)
    const ctrl = punta.clone().multiplyScalar(2).sub(a.clone().add(b).multiplyScalar(0.5)) // punto de control de la curva
    // Dientes más creíbles: colmillos finos y curvados hacia la garganta, de tamaño y ángulo irregulares,
    // con esmalte degradado (base ocre, punta clara) y clavados en una encía húmeda.
    const N = 9
    const largo = ancho * 0.2
    const dientes = []
    let semilla = 7
    const azar = () => { semilla = (semilla * 16807) % 2147483647; return semilla / 2147483647 }   // fijo: sale igual cada vez
    const curva = (u) => a.clone().multiplyScalar((1 - u) * (1 - u)).addScaledVector(ctrl, 2 * u * (1 - u)).addScaledVector(b, u * u)
    const colmillo = (alto, radio, doblez) => {
      const g = new THREE.ConeGeometry(radio, alto, 20, 10, true)
      g.translate(0, alto / 2, 0)                              // base en el origen, punta hacia +y
      const pos = g.attributes.position, col = []
      const base = new THREE.Color(0xc9b78e), punta = new THREE.Color(0xf7f1e2), c = new THREE.Color()
      for (let i = 0; i < pos.count; i++) {
        const t = pos.getY(i) / alto
        pos.setX(i, pos.getX(i) - Math.abs(doblez) * t * t * alto)   // se curva hacia la garganta (la boca mira a +x)
        c.copy(base).lerp(punta, Math.min(1, t * 1.4)); col.push(c.r, c.g, c.b)
      }
      g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
      g.computeVertexNormals()
      return g
    }
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1)
      const base = curva(u)
      const centro = 1 - Math.abs(u - 0.5) * 1.6
      for (const arriba of [true, false]) {
        const alto = largo * (0.7 + centro * 1.0) * (0.7 + azar() * 0.6)
        const d = new THREE.Mesh(colmillo(alto, ancho * (0.03 + azar() * 0.014), arriba ? 0.35 : -0.35), MAT_DIENTE)
        d.frustumCulled = false
        d.position.copy(base)
        d.position.y = arriba ? pS.y - ancho * 0.05 : pI.y + ancho * 0.05
        if (arriba) d.rotation.x = Math.PI                      // punta hacia abajo
        d.rotation.z += (azar() - 0.5) * 0.28                   // cada diente, algo torcido
        d.rotation.x += (azar() - 0.5) * 0.18
        marco.add(d)
        dientes.push([d, arriba ? sup : mandibula])
      }
    }
    // encías: un tubo rosado húmedo siguiendo el arco, por encima y por debajo de la fila de dientes
    for (const arriba of [true, false]) {
      const yEncia = arriba ? pS.y - ancho * 0.05 : pI.y + ancho * 0.05
      const arco = new THREE.CatmullRomCurve3(Array.from({ length: 12 }, (_, i) => { const q = curva(i / 11); q.y = yEncia; return q }))
      const g = new THREE.Mesh(new THREE.TubeGeometry(arco, 40, ancho * 0.032, 10, false), MAT_ENCIA)
      g.frustumCulled = false
      g.scale.set(1, 1, 1)
      marco.add(g)
      dientes.push([g, arriba ? sup : mandibula])
    }
    marco.updateMatrixWorld(true)
    dientes.forEach(([d, h]) => h.attach(d))
  }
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
    prepararBoca(modelo, alineado)
    escena.add(koi)
    if (gltf.animations.length) {
      mezclador = new THREE.AnimationMixer(modelo)
      mezclador.clipAction(gltf.animations[0]).play()
    }
  }).catch((e) => console.warn('Josef: koi no cargada.', e))

  // ----- calidad adaptativa: si los cuadros tardan, baja sola el brillo y la resolución -----
  let prTope = MOVIL ? 2 : 3, nivelCalidad = 0, emaDt = 1 / 60, muestras = 0
  const NIVELES = [{ pr: 3, bloom: true }, { pr: 1.5, bloom: false }, { pr: 1, bloom: false }]
  function vigilarRendimiento(delta) {
    if (QUIETO || delta > 0.25) return            // pestaña que vuelve de segundo plano: no cuenta
    emaDt += (delta - emaDt) * 0.04
    if (++muestras < (MOVIL ? 60 : 150) || emaDt < (MOVIL ? 0.021 : 0.03) || nivelCalidad >= NIVELES.length - 1) return
    nivelCalidad++; muestras = 0; emaDt = 1 / 60
    prTope = NIVELES[nivelCalidad].pr; bloomPaso.enabled = NIVELES[nivelCalidad].bloom
    ajustar()
    raiz.dataset.calidad = String(nivelCalidad)
  }

  // ----- encuadre según la pantalla -----
  let visW = 4, visH = 4, vertical = false, encaje = 1
  function ajustar() {
    const w = lienzo.clientWidth, h = lienzo.clientHeight
    if (!w || !h) return
    // Calidad 4K: nitidez de pantalla retina hasta un tope de ~8,3 millones de píxeles (3840x2160) para no ahogar la GPU.
    const pr = Math.max(1, Math.min(devicePixelRatio || 1, prTope, Math.sqrt(8.3e6 / (w * h))))
    renderer.setPixelRatio(pr)
    renderer.setSize(w, h, false)
    composer.setPixelRatio(pr)
    composer.setSize(w, h)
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
  const puntero = { x: 0, y: 0, sx: 0, sy: 0, activo: false }
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { puntero.activo = true; puntero.x = (e.clientX / innerWidth - 0.5) * 2; puntero.y = (e.clientY / innerHeight - 0.5) * 2 } }, { passive: true })
  const vKoi = new THREE.Vector3()
  const koiBajo = (x, y) => {
    if (!koi || finS > 0.05 || visible === false) return false
    koi.getWorldPosition(vKoi).project(camara)
    const px = (vKoi.x * 0.5 + 0.5) * innerWidth, py = (-vKoi.y * 0.5 + 0.5) * innerHeight
    const radio = (0.85 * koi.scale.x / visH) * innerHeight
    window.josefEstado.koiPx = [px, py, radio]   // última posición de la koi en pantalla (la usan las pruebas)
    return Math.hypot(x - px, y - py) < Math.max(radio, 34)
  }
  let ultimoHover = 0
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || e.timeStamp - ultimoHover < 90) return
    ultimoHover = e.timeStamp
    document.documentElement.classList.toggle('koi-hover', koiBajo(e.clientX, e.clientY))
  }, { passive: true })
  addEventListener('pointerdown', (e) => {
    if (QUIETO || e.target.closest('a, button')) return
    if (koiBajo(e.clientX, e.clientY)) { empujon = 1; dispatchEvent(new CustomEvent('josef:koi')) }
  }, { passive: true })
  const inicioAtaque = new THREE.Vector3(0.1, 0.3, 0.4), finAtaque = new THREE.Vector3(0, 0, 6.75), puntoAtaque = new THREE.Vector3()
  const ANGULO_BOCA = 1.05
  const reloj = new THREE.Clock()
  let t = 0, orbitaT = 0, visible = true, primera = true
  let empujon = 0   // 1 justo tras tocar la koi, vuelve a 0: la koi se asusta, acelera y da una vuelta de campana
  new IntersectionObserver(([e]) => { visible = e.isIntersecting }).observe(etapa)

  function cuadro() {
    requestAnimationFrame(cuadro)
    const delta = reloj.getDelta()
    const dt = Math.min(delta, 0.05)
    vigilarRendimiento(delta)
    if (!visible || document.hidden) return
    if (!QUIETO) t += dt

    // luces: base cálida y un 30 % del color del capítulo (el contraluz, más)
    clave.color.setRGB(mezcla(1, amb[0] / 255, 0.3), mezcla(0.93, amb[1] / 255, 0.3), mezcla(0.87, amb[2] / 255, 0.3))
    contra.color.setRGB(mezcla(0.91, amb[0] / 255, 0.55), mezcla(0.89, amb[1] / 255, 0.55), mezcla(0.86, amb[2] / 255, 0.55))
    relleno.color.setRGB(mezcla(1, amb[0] / 255, 0.25), mezcla(0.95, amb[1] / 255, 0.25), mezcla(0.89, amb[2] / 255, 0.25))

    // luz de farolillo en la mano: sigue al ratón con inercia y se apaga en el desenlace
    const vivoPuntero = QUIETO ? 0 : (puntero.activo ? 1 : 0)
    faroMano.position.set(puntero.sx * visW * 0.5, -puntero.sy * visH * 0.5, 2.1)
    faroMano.intensity += (vivoPuntero * 9 * (1 - suave(clamp(finS / 0.2))) - faroMano.intensity) * 0.08
    faroMano.color.setRGB(mezcla(1, amb[0] / 255, 0.35), mezcla(0.7, amb[1] / 255, 0.35), mezcla(0.44, amb[2] / 255, 0.35))
    // luciérnagas: deriva suave, parpadeo a contratiempo, tintadas por el ambiente y fuera en el desenlace
    const px = puntero.sx * visW * 0.5, py = -puntero.sy * visH * 0.5
    const atrae = puntero.activo && !QUIETO && finS < 0.1
    luciernagas.forEach((g) => {
      for (let i = 0; i < g.base.length; i++) {
        const b = g.base[i]
        const x0 = b[0] + Math.sin(t * b[4] + b[3]) * 0.35
        const y0 = b[1] + Math.cos(t * b[4] * 0.8 + b[3]) * 0.3 + Math.sin(t * 0.12 + b[3]) * 0.2
        // curiosidad: las cercanas al puntero se acercan un poco (campana gaussiana), despacio
        let tx = 0, ty = 0
        if (atrae) { const dx = px - x0, dy = py - y0, w = Math.exp(-(dx * dx + dy * dy) / 2.4); tx = dx * 0.5 * w; ty = dy * 0.5 * w }
        g.ox[i] += (tx - g.ox[i]) * 0.035; g.oy[i] += (ty - g.oy[i]) * 0.035
        g.vx[i] *= 0.95; g.vy[i] *= 0.95
        g.pos[i * 3] = x0 + g.ox[i] + g.vx[i] * 6
        g.pos[i * 3 + 1] = y0 + g.oy[i] + g.vy[i] * 6
      }
      g.pts.geometry.attributes.position.needsUpdate = true
      const parpadeo = 0.5 + 0.5 * Math.sin(t * 1.1 + g.k * Math.PI)
      g.mat.opacity = QUIETO ? 0.25 : (0.12 + 0.48 * parpadeo) * (1 - suave(clamp(finS / 0.18)))
      g.mat.color.setRGB(mezcla(1, amb[0] / 255, 0.3), mezcla(0.76, amb[1] / 255, 0.3), mezcla(0.48, amb[2] / 255, 0.3))
    })

    // paralaje suave con el puntero (solo fuera del desenlace y sin reducción de movimiento)
    const libre = QUIETO ? 0 : 1 - suave(clamp(finS / 0.22))
    const kp = 1 - Math.exp(-dt * 3.2)
    puntero.sx += (puntero.x - puntero.sx) * kp
    puntero.sy += (puntero.y - puntero.sy) * kp
    camara.position.x = puntero.sx * 0.42 * libre
    camara.position.y = -puntero.sy * 0.24 * libre
    camara.lookAt(0, 0, 0)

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
      fa.luz.intensity = (4 + act.luz * 26) * (1 + 0.06 * Math.sin(t * 9 + fa.fase * 3) + 0.035 * Math.sin(t * 23 + fa.fase))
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
      empujon = Math.max(0, empujon - dt * 0.55)
      orbitaT += dt * 0.42 * (1 - suave(clamp(finS / 0.12))) * (1 + 9 * empujon * empujon)   // la órbita se frena sola cuando empieza el desenlace
      const ang = orbitaT + progreso * 2.2
      orbita(ang, koi.position)
      orbita(ang + 0.06, siguiente)
      tangente.copy(siguiente)
      koi.lookAt(tangente)
      koi.rotateZ(Math.sin(t * 1.3) * 0.08 + (empujon > 0 ? suave(1 - empujon) * Math.PI * 2 : 0))   // vuelta de campana: acaba en 2π = sin salto
      koi.scale.setScalar((vertical ? 0.62 : 0.9) * encaje * (1 + 0.16 * Math.sin(Math.PI * (1 - empujon)) * (empujon > 0 ? 1 : 0)))
      // Desenlace, atado al scroll (finS). El punto que viaja es la BOCA de la koi: se separa de la
      // órbita y se gira hacia ti, acelera hacia la cámara y acaba pasando de largo: la cámara entra por la boca.
      if (finS > 0) {
        const giroE = suave(clamp(finS / 0.22))
        const lanzaE = (() => { const u = clamp((finS - 0.1) / 0.4); return u * u * (3 - 2 * u) * (0.3 + 0.7 * u) })()
        const qOrbita = koi.quaternion.clone()
        puntoAtaque.lerpVectors(inicioAtaque, finAtaque, lanzaE)
        koi.position.lerp(puntoAtaque, giroE)
        koi.lookAt(camara.position)
        const qCamara = koi.quaternion.clone()
        koi.quaternion.copy(qOrbita).slerp(qCamara, giroE)
        koi.rotateZ(Math.sin(t * 1.3) * 0.08 * (1 - giroE))
        koi.scale.multiplyScalar(1 + lanzaE * 0.8)
        // el resto de la escena se encoge y se apaga para que solo quede la koi
        const vacio = 1 - giroE
        gKatana.scale.multiplyScalar(Math.max(vacio, 0.0001))
        faroles.forEach((fa) => { fa.g.scale.multiplyScalar(Math.max(vacio, 0.0001)); fa.luz.intensity *= vacio })
      }
      if (mezclador) mezclador.update(dt)
      if (mandibula) {
        // abre del todo mientras se acerca y cierra de golpe (el mordisco) cuando el iris ya tapa la pantalla
        const abre = suave(clamp((finS - 0.1) / 0.18))
        mandibula.rotation.x = mandibula0 + abre * ANGULO_BOCA
      }
      // El nado serpentea y descentra la cabeza: se corrige para que la boca (punto medio de los labios)
      // esté exactamente en el punto de la trayectoria.
      if (labioSup && labioInf && finS > 0) {
        koi.updateMatrixWorld(true)
        labioSup.getWorldPosition(vA); labioInf.getWorldPosition(vB)
        vA.lerp(vB, 0.5)
        koi.position.addScaledVector(puntoAtaque.clone().sub(vA), suave(clamp(finS / 0.22)))
      }
    }
    // el brillo crece con los farolillos y se apaga cuando entra la oscuridad del desenlace
    bloom.threshold = 1.15 + 1.1 * suave(clamp(finS / 0.2))   // en el ataque solo brilla lo realmente intenso: la koi no se quema
    bloom.strength = (0.22 + act.luz * 0.3) * (1 - suave(clamp((finS - 0.4) / 0.2)))
    composer.render()
  }
  cuadro()
}
