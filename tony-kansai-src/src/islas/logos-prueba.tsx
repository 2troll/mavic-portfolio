// Página de prueba (no se publica): 20+ propuestas de marca para Tony Kansai Guide.
// Efectos de Paper Shaders (Apache 2.0, los de liquid.paper.design) y CircularText de
// React Bits sobre letras de Google Fonts. Sin torii, sin flor, sin sello.
// Dos técnicas: (a) shaders que reciben la forma de las letras como imagen y
// (b) shaders de fondo recortados con mask-image a la forma de las letras.
import { createRoot } from 'react-dom/client'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import {
  LiquidMetal, GemSmoke, PulsingBorder, DotOrbit, MeshGradient, GrainGradient, Warp, Voronoi, Metaballs,
  Spiral, NeuroNoise, Waves, SmokeRing, ColorPanels, GodRays, ImageDithering, HalftoneCmyk, FlutedGlass, Swirl,
} from '@paper-design/shaders-react'
import CircularText from '../v7/reactbits/CircularText'

/** Texto en negro sobre transparente como data URL (Paper pide URL absoluta). Admite varias líneas con \n. */
async function letras(texto: string, peso: string, familia: string, tam: number, ancho = 1024, alto = 1024, extra = '', color = '#000') {
  const fuente = `${extra}${peso} ${tam}px ${familia}`
  await document.fonts.load(fuente, texto)
  const c = document.createElement('canvas'); c.width = ancho; c.height = alto
  const x = c.getContext('2d')!
  x.font = fuente; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = color
  const filas = texto.split('\n')
  filas.forEach((f, i) => x.fillText(f, ancho / 2, alto / 2 + (i - (filas.length - 1) / 2) * tam * 0.95 + tam * 0.06))
  return c.toDataURL('image/png')
}

/** Monta el lienzo solo cerca de la pantalla: el navegador aguanta ~16 contextos WebGL. */
function Perezoso({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [ver, setVer] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVer(e.isIntersecting), { rootMargin: '200px' })
    io.observe(ref.current!); return () => io.disconnect()
  }, [])
  return <div ref={ref} className="lienzo">{ver && children}</div>
}

/** Recorta cualquier fondo a la forma de las letras. */
const Mascara = ({ img, children }: { img: string; children: ReactNode }) => {
  const m = `url(${img}) center / contain no-repeat`
  return <div style={{ position: 'absolute', inset: 0, WebkitMask: m, mask: m } as CSSProperties}>{children}</div>
}

const s: CSSProperties = { width: '100%', height: '100%' }
const Plano = ({ t, f, c = '#ece6dc', st }: { t: string; f: string; c?: string; st?: CSSProperties }) => <span className="plano" style={{ font: f, color: c, ...st }}>{t}</span>

function App() {
  const [i, setI] = useState<Record<string, string> | null>(null)
  useEffect(() => {
    const L: [string, Parameters<typeof letras>][] = [
      ['tk', ['TK', '500', "'Newsreader'", 560]],
      ['tkG', ['TK', '600', "'Newsreader'", 620]],
      ['nombre', ['Tony\nKansai', '400', "'Newsreader'", 300]],
      ['kansai', ['関西', '600', "'Shippori Mincho'", 520]],
      ['unb', ['TONY\nKANSAI', '800', "'Unbounded'", 190]],
      ['syne', ['tk', '800', "'Syne'", 760]],
      ['ital', ['Kansai', '400', "'Instrument Serif'", 330, 1024, 1024, 'italic ']],
      ['grot', ['TK', '700', "'Space Grotesk'", 600]],
      ['bodoni', ['TK', '700', "'Bodoni Moda'", 600]],
      ['dm', ['Tony', '400', "'DM Serif Display'", 380]],
      ['zen', ['関西', '700', "'Zen Old Mincho'", 500]],
      ['unbTK', ['TK', '900', "'Unbounded'", 470]],
      ['k', ['K', '400', "'Bodoni Moda'", 820]],
      ['tkB', ['TK', '600', "'Newsreader'", 620, 1024, 1024, '', '#fff']],
    ]
    Promise.all(L.map(([, a]) => letras(...a))).then((v) => setI(Object.fromEntries(L.map(([k], n) => [k, v[n]]))))
  }, [])
  if (!i) return <p className="carga">Cargando las letras…</p>

  const ops: [string, ReactNode][] = [
    ['TK en metal líquido plateado · Newsreader', <LiquidMetal style={s} image={i.tk} colorBack="#00000000" colorTint="#ffe7c9" repetition={3} softness={0.15} shiftRed={0.2} shiftBlue={0.2} distortion={0.07} contour={0.4} angle={70} speed={0.8} fit="contain" scale={0.8} />],
    ['Tony Kansai en metal líquido, dos líneas', <LiquidMetal style={s} image={i.nombre} colorBack="#00000000" colorTint="#ffffff" repetition={2.5} softness={0.2} shiftRed={0.15} shiftBlue={0.3} distortion={0.06} contour={0.4} angle={60} speed={0.7} fit="contain" scale={0.9} />],
    ['TK de gema con humo de color dentro', <GemSmoke style={s} image={i.tkG} shape="none" colors={['#f2b8c6', '#ffe7c9', '#7aa7ff', '#c08cff']} colorBack="#00000000" colorInner="#171513" innerDistortion={0.6} outerDistortion={0} innerGlow={0.6} outerGlow={0} speed={0.8} fit="contain" scale={0.8} />],
    ['関西 (Kansai) en metal dorado', <LiquidMetal style={s} image={i.kansai} colorBack="#00000000" colorTint="#ffd98a" repetition={3} softness={0.25} shiftRed={0.25} shiftBlue={0.2} distortion={0.08} contour={0.5} angle={70} speed={0.8} fit="contain" scale={0.8} />],
    ['TK dentro de un anillo de luz que respira', <><PulsingBorder style={s} colorBack="#00000000" colors={['#f2b8c6', '#ffe7c9', '#e2775f']} roundness={1} thickness={0.06} softness={0.8} intensity={0.3} bloom={0.4} spots={4} spotSize={0.4} pulse={0.2} smoke={0.4} smokeSize={0.5} margin={0.14} aspectRatio="square" speed={0.8} /><Plano t="TK" f="500 84px Newsreader" st={{ letterSpacing: '-.04em' }} /></>],
    ['TK con órbitas de puntos (familia HBH)', <><div style={{ ...s, borderRadius: '50%', overflow: 'hidden' }}><DotOrbit style={s} colorBack="#171513" colors={['#f2b8c6', '#ffe7c9', '#8f887d']} size={0.6} sizeRange={0.5} spreading={0.6} stepsPerColor={2} speed={1} scale={0.5} /></div><Plano t="TK" f="500 84px Newsreader" /></>],
    ['TONY KANSAI ancho, relleno de atardecer en movimiento · Unbounded', <Mascara img={i.unb}><MeshGradient style={s} colors={['#ff7a59', '#ffd29d', '#c2416b', '#3b2a6b']} distortion={0.8} swirl={0.3} speed={0.6} /></Mascara>],
    ['tk minúscula con degradado granulado · Syne', <Mascara img={i.syne}><GrainGradient style={s} colorBack="#171513" colors={['#f9c5a7', '#e2775f', '#7a4cff']} softness={0.6} intensity={0.4} noise={0.35} shape="blob" speed={0.8} /></Mascara>],
    ['Kansai en cursiva, como mármol que fluye · Instrument Serif', <Mascara img={i.ital}><Warp style={s} colors={['#ece6dc', '#bfb3a3', '#6c5f52', '#fff6e8']} proportion={0.4} softness={1} distortion={0.3} swirl={0.8} swirlIterations={10} shape="edge" shapeScale={0.2} speed={0.5} /></Mascara>],
    ['TK de celdas de cristal · Space Grotesk', <Mascara img={i.grot}><Voronoi style={s} colors={['#ffe7c9', '#f2b8c6', '#9ec5ff']} stepsPerColor={2} colorGap="#171513" colorGlow="#ffffff" distortion={0.4} gap={0.04} glow={0.3} speed={0.5} scale={0.5} /></Mascara>],
    ['Gotas que se funden, con TONY KANSAI GUIDE girando (React Bits)', <div className="centro"><CircularText text="TONY KANSAI GUIDE ✦ OSAKA ✦ " size={250} fontSize={14} fontWeight={600} letterSpacing={2} spinDuration={30} onHover="slowDown" color="#ece6dc"><div style={{ width: 150, height: 150 }}><Metaballs style={s} colorBack="#00000000" colors={['#ffe7c9', '#f2b8c6', '#e2775f']} count={7} size={0.8} speed={1} /></div></CircularText></div>],
    ['TK hipnótico en espiral · Bodoni', <Mascara img={i.bodoni}><Spiral style={s} colorBack="#ece6dc" colorFront="#e2775f" density={0.9} distortion={0.2} strokeWidth={0.5} strokeTaper={0.3} strokeCap={0} noise={0.2} noiseFrequency={0.3} softness={0.1} speed={0.6} /></Mascara>],
    ['関西 de neón vivo · Zen Old Mincho', <Mascara img={i.zen}><NeuroNoise style={s} colorFront="#ffe7c9" colorMid="#f2799a" colorBack="#2a0f1e" brightness={0.1} contrast={0.4} speed={0.8} /></Mascara>],
    ['TK grabado en líneas, como un billete · Unbounded', <Mascara img={i.unbTK}><Waves style={s} colorFront="#ece6dc" colorBack="#171513" rotation={-20} shape={1} frequency={0.6} amplitude={0.4} spacing={0.7} proportion={0.2} softness={0} speed={0} /></Mascara>],
    ['TK dentro de un anillo de humo', <><SmokeRing style={s} colorBack="#00000000" colors={['#ffe7c9', '#f2b8c6', '#e2775f']} noiseScale={2.5} thickness={0.6} radius={0.3} innerShape={0.7} noiseIterations={8} speed={0.8} /><Plano t="TK" f="400 70px 'Bodoni Moda'" /></>],
    ['Insignia cuadrada con paneles de cristal y TK', <><div style={{ position: 'absolute', inset: '18%', borderRadius: 28, overflow: 'hidden' }}><ColorPanels style={s} colorBack="#171513" colors={['#ffe7c9', '#f2b8c6', '#e2775f', '#7aa7ff']} length={1.1} edges blur={0.2} fadeIn={1} fadeOut={0.3} density={3} gradient={0.6} speed={0.6} /></div><Plano t="TK" f="600 76px 'Space Grotesk'" c="#fff" /></>],
    ['Tony Kansai con rayos de luz de amanecer · DM Serif', <><GodRays style={s} colorBack="#00000000" colorBloom="#ffe7c9" colors={['#ffd29d55', '#f2b8c655', '#ffffff33']} spotty={0.3} midSize={0.2} midIntensity={0.4} density={0.3} intensity={0.6} bloom={0.4} speed={0.5} /><Plano t="Tony Kansai" f="400 52px 'DM Serif Display'" /></>],
    ['TK en píxeles de 1 bit, estilo retro', <ImageDithering style={s} image={i.tkB} colorBack="#171513" colorFront="#ece6dc" colorHighlight="#f2b8c6" type="4x4" size={2.5} colorSteps={2} originalColors={false} inverted={false} fit="contain" scale={0.8} />],
    ['TK de imprenta en trama CMYK', <HalftoneCmyk style={s} image={i.tkB} colorBack="#171513" colorC="#00b4ff" colorM="#ff3d8b" colorY="#ffe14d" colorK="#ece6dc" size={0.25} contrast={1} softness={0.4} grainSize={0.5} grainMixer={0} grainOverlay={0} gridNoise={0.2} floodC={0.1} floodM={0.1} floodY={0} floodK={0} fit="contain" scale={0.8} />],
    ['TK detrás de cristal acanalado', <FlutedGlass style={s} image={i.tkB} colorBack="#171513" colorShadow="#000000" colorHighlight="#ffe7c9" shadows={0.3} size={0.4} angle={0} distortion={0.5} shift={0} blur={0} edges={0.3} margin={0} fit="contain" scale={0.8} />],
    ['K sola de Bodoni con remolino de color', <Mascara img={i.k}><Swirl style={s} colorBack="#ffe7c9" colors={['#ffe7c9', '#f2b8c6', '#e2775f', '#7a4cff']} bandCount={4} twist={0.3} center={0.2} proportion={0.5} softness={0.4} noiseFrequency={0.4} noise={0.2} speed={0.6} /></Mascara>],
    ['Tony en metal líquido · DM Serif', <LiquidMetal style={s} image={i.dm} colorBack="#00000000" colorTint="#cfe3ff" repetition={4} softness={0.1} shiftRed={0.3} shiftBlue={0.3} distortion={0.05} contour={0.5} angle={90} speed={0.6} fit="contain" scale={0.85} />],
  ]
  return (
    <div className="rejilla">
      {ops.map(([t, el], n) => (
        <figure key={n}><Perezoso>{el}</Perezoso><figcaption><b>{n + 1}</b> {t}</figcaption></figure>
      ))}
    </div>
  )
}

createRoot(document.getElementById('app')!).render(<App />)
