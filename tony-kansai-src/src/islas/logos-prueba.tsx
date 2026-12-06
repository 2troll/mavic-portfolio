// Página de prueba (no se publica): 50+ propuestas de marca para Tony Kansai Guide.
// Todo sale de librerías: Paper Shaders (Apache 2.0, liquid.paper.design), React Bits
// (MIT + Commons Clause, en src/v7/reactbits) y Google Fonts (OFL). Sin torii, sin flor, sin sello.
// Formatos variados: monograma, firma, nombre apilado, insignia, píldora, letrero de
// aeropuerto, símbolo + nombre, constelación real de las 5 ciudades, fuentes de color.
import { createRoot } from 'react-dom/client'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import {
  LiquidMetal, GemSmoke, PulsingBorder, DotOrbit, MeshGradient, GrainGradient, Warp, Voronoi, Metaballs,
  Spiral, NeuroNoise, Waves, SmokeRing, ColorPanels, GodRays, ImageDithering, FlutedGlass, Swirl,
  Dithering, StaticRadialGradient, Water,
} from '@paper-design/shaders-react'
import CircularText from '../v7/reactbits/CircularText'
import SplitFlapText from '../v7/reactbits/SplitFlapText'
import DecryptedText from '../v7/reactbits/DecryptedText'
import RotatingText from '../v7/reactbits/RotatingText'
import GradientText from '../v7/reactbits/GradientText'
import ShinyText from '../v7/reactbits/ShinyText'
import VariableProximity from '../v7/reactbits/VariableProximity'
import StarBorder from '../v7/reactbits/StarBorder'

/** Texto sobre transparente como data URL (Paper pide URL absoluta). Admite varias líneas con \n. */
async function letras(texto: string, fuente: string, tam: number, o: { an?: number; al?: number; color?: string; linea?: number } = {}) {
  const { an = 1024, al = 1024, color = '#000', linea = 0.95 } = o
  const f = fuente.replace('$', `${tam}px`)
  await document.fonts.load(f, texto)
  const c = document.createElement('canvas'); c.width = an; c.height = al
  const x = c.getContext('2d')!
  x.font = f; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = color
  const filas = texto.split('\n')
  filas.forEach((r, i) => x.fillText(r, an / 2, al / 2 + (i - (filas.length - 1) / 2) * tam * linea + tam * 0.06))
  return c.toDataURL('image/png')
}

/** Monta solo cerca de la pantalla: el navegador aguanta ~16 contextos WebGL. */
function Perezoso({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [ver, setVer] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVer(e.isIntersecting), { rootMargin: '150px' })
    io.observe(ref.current!); return () => io.disconnect()
  }, [])
  return <div ref={ref} className="lienzo">{ver && children}</div>
}

/** Recorta cualquier fondo animado a la forma de las letras. */
const Mascara = ({ img, children, st }: { img: string; children: ReactNode; st?: CSSProperties }) => {
  const m = `url(${img}) center / contain no-repeat`
  return <div style={{ position: 'absolute', inset: 0, WebkitMask: m, mask: m, ...st } as CSSProperties}>{children}</div>
}
const s: CSSProperties = { width: '100%', height: '100%' }
const C = ({ children, st }: { children: ReactNode; st?: CSSProperties }) => <div className="centro" style={st}>{children}</div>
const T = ({ t, f, c = '#ece6dc', st }: { t: ReactNode; f: string; c?: string; st?: CSSProperties }) => <span style={{ font: f, color: c, ...st }}>{t}</span>
const Sub = ({ t, st }: { t: string; st?: CSSProperties }) => <span className="sub" style={st}>{t}</span>

// Las 5 ciudades en su sitio real (lon, lat) para la constelación.
const CIUDADES: [string, number, number][] = [['Himeji', 134.69, 34.84], ['Kobe', 135.19, 34.69], ['Osaka', 135.50, 34.69], ['Kyoto', 135.77, 35.01], ['Nara', 135.80, 34.68]]
function Constelacion({ nombre = true }: { nombre?: boolean }) {
  const px = ([, lo, la]: [string, number, number]) => [10 + (lo - 134.62) / 1.25 * 280, 40 + (35.06 - la) / 0.42 * 130]
  const p = CIUDADES.map(px)
  return (
    <svg viewBox="0 0 300 220" style={{ width: '88%' }}>
      <polyline points={p.map((q) => q.join(',')).join(' ')} fill="none" stroke="#ece6dc55" strokeWidth="1.5" className="traza" />
      <line x1={p[2][0]} y1={p[2][1]} x2={p[4][0]} y2={p[4][1]} stroke="#ece6dc33" />
      {p.map((q, n) => <g key={n}><circle cx={q[0]} cy={q[1]} r={n === 2 ? 7 : 5} fill="#ffe7c9" className="brilla" style={{ animationDelay: `${n * 0.4}s` }} /><text x={q[0]} y={q[1] - 12} fontSize="12" fill="#8f887d" textAnchor="middle" fontFamily="Geist, sans-serif">{CIUDADES[n][0]}</text></g>)}
      {nombre && <text x="150" y="205" textAnchor="middle" fontSize="34" fill="#ece6dc" fontFamily="Fraunces" fontStyle="italic" fontWeight="600">Tony Kansai</text>}
    </svg>
  )
}

type Op = [string, string, ReactNode]

function App() {
  const [i, setI] = useState<Record<string, string> | null>(null)
  useEffect(() => {
    const L: [string, Parameters<typeof letras>][] = [
      ['bagel', ['TK', "400 $ 'Bagel Fat One'", 560]],
      ['firma', ['Tony', "400 $ 'Pinyon Script'", 400]],
      ['dela', ['関西', "400 $ 'Dela Gothic One'", 470]],
      ['clima', ['TONY\nKANSAI', "400 $ 'Climate Crisis'", 190, { linea: 1.05 }]],
      ['rubikTK', ['TK', "400 $ 'Rubik Mono One'", 470]],
      ['reggae', ['関西', "400 $ 'Reggae One'", 470]],
      ['unb', ['TONY\nKANSAI', "800 $ 'Unbounded'", 190]],
      ['fraunI', ['Kansai', "italic 900 $ 'Fraunces'", 330]],
      ['syne', ['tk', "800 $ 'Syne'", 760]],
      ['stencil', ['TONY\nKANSAI', "800 $ 'Big Shoulders Stencil Display'", 330, { linea: 0.85 }]],
      ['abril', ['Kansai', "400 $ 'Abril Fatface'", 300]],
      ['bungee', ['TK', "400 $ 'Bungee'", 520]],
      ['zen', ['関西', "700 $ 'Zen Old Mincho'", 500]],
      ['unbTK', ['TK', "900 $ 'Unbounded'", 470]],
      ['rubikN', ['TONY\nKANSAI', "400 $ 'Rubik Mono One'", 160]],
      ['bodoniK', ['K', "400 $ 'Bodoni Moda'", 820]],
      ['abrilTK', ['TK', "400 $ 'Abril Fatface'", 600, { color: '#fff' }]],
      ['dot', ['TONY\nKANSAI', "400 $ 'DotGothic16'", 220, { color: '#fff' }]],
      ['playI', ['Kansai', "italic 700 $ 'Playfair Display'", 300, { color: '#fff' }]],
      ['gloock', ['Tony\nKansai', "400 $ 'Gloock'", 260]],
      ['yuji', ['関西', "400 $ 'Yuji Syuku'", 560]],
      ['agua', ['Kansai', "600 $ 'Lora'", 300, { color: '#fff' }]],
      ['monoton', ['TK', "400 $ 'Monoton'", 520]],
    ]
    Promise.all(L.map(([, a]) => letras(...a))).then((v) => setI(Object.fromEntries(L.map(([k], n) => [k, v[n]]))))
  }, [])
  if (!i) return <p className="carga">Cargando letras…</p>
  const LM = (img: string, tint: string, extra: object = {}) => <LiquidMetal style={s} image={img} colorBack="#00000000" colorTint={tint} repetition={3} softness={0.15} shiftRed={0.25} shiftBlue={0.25} distortion={0.07} contour={0.45} angle={70} speed={0.8} fit="contain" scale={0.82} {...extra} />

  const grupos: [string, Op[]][] = [
    ['Metal líquido y gema', [
      ['TK gordito de cromo', 'Bagel Fat One + LiquidMetal', LM(i.bagel, '#ffe7c9')],
      ['Tony, firma en cromo', 'Pinyon Script + LiquidMetal', LM(i.firma, '#ffffff', { repetition: 2 })],
      ['関西 de bloque en oro', 'Dela Gothic One + LiquidMetal', LM(i.dela, '#ffd98a')],
      ['TONY KANSAI apilado en cromo', 'Climate Crisis + LiquidMetal', LM(i.clima, '#cfe3ff', { scale: 0.9 })],
      ['TK de gema con humo', 'Rubik Mono One + GemSmoke', <GemSmoke style={s} image={i.rubikTK} shape="none" colors={['#f2b8c6', '#ffe7c9', '#7aa7ff', '#c08cff']} colorBack="#00000000" colorInner="#171513" innerDistortion={0.6} outerDistortion={0} innerGlow={0.6} outerGlow={0} speed={0.8} fit="contain" scale={0.8} />],
      ['関西 de gema', 'Reggae One + GemSmoke', <GemSmoke style={s} image={i.reggae} shape="none" colors={['#00e0c6', '#7aa7ff', '#ffe7c9']} colorBack="#00000000" colorInner="#10161a" innerDistortion={0.7} outerDistortion={0} innerGlow={0.7} outerGlow={0} speed={0.8} fit="contain" scale={0.8} />],
    ]],
    ['Letras rellenas de color en movimiento', [
      ['TONY KANSAI de atardecer', 'Unbounded + MeshGradient', <Mascara img={i.unb}><MeshGradient style={s} colors={['#ff7a59', '#ffd29d', '#c2416b', '#3b2a6b']} distortion={0.8} swirl={0.3} speed={0.6} /></Mascara>],
      ['Kansai suave y redonda', 'Fraunces cursiva + MeshGradient', <Mascara img={i.fraunI}><MeshGradient style={s} colors={['#9ec5ff', '#f2b8c6', '#ffe7c9', '#c08cff']} distortion={1} swirl={0.6} speed={0.8} /></Mascara>],
      ['tk granulada', 'Syne + GrainGradient', <Mascara img={i.syne}><GrainGradient style={s} colorBack="#171513" colors={['#f9c5a7', '#e2775f', '#7a4cff']} softness={0.6} intensity={0.4} noise={0.35} shape="blob" speed={0.8} /></Mascara>],
      ['TONY KANSAI de plantilla, como cajas de carga', 'Big Shoulders Stencil + GrainGradient', <Mascara img={i.stencil}><GrainGradient style={s} colorBack="#e2775f" colors={['#ffd29d', '#ff7a59', '#b3262f']} softness={0.4} intensity={0.5} noise={0.5} shape="wave" speed={0.6} /></Mascara>],
      ['Kansai de mármol', 'Abril Fatface + Warp', <Mascara img={i.abril}><Warp style={s} colors={['#ece6dc', '#bfb3a3', '#6c5f52', '#fff6e8']} proportion={0.4} softness={1} distortion={0.3} swirl={0.8} swirlIterations={10} shape="edge" shapeScale={0.2} speed={0.5} /></Mascara>],
      ['TK de vidriera', 'Bungee + Voronoi', <Mascara img={i.bungee}><Voronoi style={s} colors={['#ffe7c9', '#f2b8c6', '#9ec5ff']} stepsPerColor={2} colorGap="#171513" colorGlow="#ffffff" distortion={0.4} gap={0.04} glow={0.3} speed={0.5} scale={0.4} /></Mascara>],
      ['関西 de neón', 'Zen Old Mincho + NeuroNoise', <Mascara img={i.zen}><NeuroNoise style={s} colorFront="#ffe7c9" colorMid="#f2799a" colorBack="#8a2a52" brightness={0.45} contrast={0.3} speed={0.8} /></Mascara>],
      ['TK grabado, como un billete', 'Unbounded + Waves', <Mascara img={i.unbTK}><Waves style={s} colorFront="#ece6dc" colorBack="#171513" rotation={-20} shape={1} frequency={0.6} amplitude={0.4} spacing={0.7} proportion={0.2} softness={0} speed={0} /></Mascara>],
      ['TONY KANSAI hipnótico', 'Rubik Mono One + Spiral', <Mascara img={i.rubikN}><Spiral style={s} colorBack="#ece6dc" colorFront="#e2775f" density={0.9} distortion={0.2} strokeWidth={0.5} strokeTaper={0.3} strokeCap={0} noise={0.2} noiseFrequency={0.3} softness={0.1} speed={0.6} /></Mascara>],
      ['K sola con remolino', 'Bodoni + Swirl', <Mascara img={i.bodoniK}><Swirl style={s} colorBack="#ffe7c9" colors={['#ffe7c9', '#f2b8c6', '#e2775f', '#7a4cff']} bandCount={4} twist={0.3} center={0.2} proportion={0.5} softness={0.4} noiseFrequency={0.4} noise={0.2} speed={0.6} /></Mascara>],
      ['Tony Kansai editorial en tinta que se mueve', 'Gloock + Warp', <Mascara img={i.gloock}><Warp style={s} colors={['#ece6dc', '#ffe7c9', '#d9cfc0']} proportion={0.5} softness={1} distortion={0.2} swirl={0.4} swirlIterations={6} shape="stripes" shapeScale={0.1} speed={0.4} /></Mascara>],
    ]],
    ['Imprenta, píxel y cristal', [
      ['TONY KANSAI de videojuego', 'DotGothic16 + ImageDithering', <ImageDithering style={s} image={i.dot} colorBack="#171513" colorFront="#9ef0c8" colorHighlight="#ffe7c9" type="4x4" size={2.5} colorSteps={2} originalColors={false} inverted={false} fit="contain" scale={0.85} />],
      ['Kansai tras cristal acanalado', 'Playfair cursiva + FlutedGlass', <FlutedGlass style={s} image={i.playI} colorBack="#171513" colorShadow="#000000" colorHighlight="#ffe7c9" shadows={0.3} size={0.5} angle={0} distortion={0.6} shift={0} blur={0} edges={0.3} margin={0} fit="contain" scale={0.85} />],
      ['関西 a pincel en oro', 'Yuji Syuku + LiquidMetal', LM(i.yuji, '#ffd98a', { scale: 0.85 })],
      ['TK de neón de líneas', 'Monoton + LiquidMetal', LM(i.monoton, '#f2b8c6', { contour: 0.2 })],
    ]],
    ['Símbolo + nombre', [
      ['Anillo de luz + TK', 'PulsingBorder + Fraunces', <><PulsingBorder style={s} colorBack="#00000000" colors={['#f2b8c6', '#ffe7c9', '#e2775f']} roundness={1} thickness={0.06} softness={0.8} intensity={0.3} bloom={0.4} spots={4} spotSize={0.4} pulse={0.2} smoke={0.4} smokeSize={0.5} margin={0.16} aspectRatio="square" speed={0.8} /><C><T t="TK" f="italic 600 80px Fraunces" /></C></>],
      ['Píldora de luz con el nombre', 'PulsingBorder + Bricolage', <><PulsingBorder style={{ position: 'absolute', left: '0%', right: '0%', top: '33%', height: '34%' }} colorBack="#00000000" colors={['#7aa7ff', '#f2b8c6', '#ffe7c9']} roundness={1} thickness={0.12} softness={0.7} intensity={0.3} bloom={0.4} spots={3} spotSize={0.4} pulse={0.2} smoke={0.3} smokeSize={0.5} margin={0.08} aspectRatio="auto" speed={0.8} /><C><T t="Tony Kansai Guide" f="700 19px 'Bricolage Grotesque'" /></C></>],
      ['Planeta de puntos + nombre debajo', 'Dithering + Michroma', <C st={{ flexDirection: 'column', gap: 18 }}><div style={{ width: 150, height: 150 }}><Dithering style={s} colorBack="#171513" colorFront="#ffe7c9" shape="sphere" type="4x4" size={2} speed={0.6} /></div><T t="TONY KANSAI" f="400 20px Michroma" st={{ letterSpacing: '.3em' }} /></C>],
      ['Orbe + nombre al lado', 'MeshGradient + Bricolage', <C st={{ gap: 14 }}><div style={{ width: 80, height: 80, borderRadius: '50%', overflow: 'hidden' }}><MeshGradient style={s} colors={['#ff7a59', '#ffd29d', '#7a4cff', '#f2b8c6']} distortion={1} swirl={0.8} speed={1} /></div><div style={{ display: 'grid', lineHeight: 1 }}><T t="Tony Kansai" f="800 30px 'Bricolage Grotesque'" st={{ letterSpacing: '-.03em' }} /><Sub t="private guide · Osaka" /></div></C>],
      ['Sol saliendo detrás de KANSAI', 'StaticRadialGradient + Syncopate', <><div style={{ position: 'absolute', left: '15%', right: '15%', top: '22%', height: '35%', borderRadius: '999px 999px 0 0', overflow: 'hidden' }}><StaticRadialGradient style={s} colorBack="#171513" colors={['#ffd29d', '#ff7a59', '#c2416b']} radius={0.9} focalDistance={0.9} focalAngle={0} falloff={0.2} mixing={0.6} distortion={0} distortionShift={0} distortionFreq={12} grainMixer={0} grainOverlay={0.1} offsetY={0.6} /></div><C st={{ top: '32%' }}><T t="KANSAI" f="700 40px Syncopate" st={{ letterSpacing: '.2em' }} /></C></>],
      ['Anillo de humo + firma', 'SmokeRing + Pinyon Script', <><SmokeRing style={s} colorBack="#00000000" colors={['#ffe7c9', '#f2b8c6', '#e2775f']} noiseScale={2.5} thickness={0.6} radius={0.3} innerShape={0.7} noiseIterations={8} speed={0.8} /><C><T t="Tony" f="400 64px 'Pinyon Script'" /></C></>],
      ['Órbitas de puntos (familia HBH)', 'DotOrbit + Fraunces', <><div style={{ ...s, borderRadius: '50%', overflow: 'hidden' }}><DotOrbit style={s} colorBack="#171513" colors={['#f2b8c6', '#ffe7c9', '#8f887d']} size={0.6} sizeRange={0.5} spreading={0.6} stepsPerColor={2} speed={1} scale={0.5} /></div><C><T t="TK" f="900 84px Fraunces" /></C></>],
      ['Insignia de paneles de cristal', 'ColorPanels + Bungee', <><div style={{ position: 'absolute', inset: '18%', borderRadius: 28, overflow: 'hidden' }}><ColorPanels style={s} colorBack="#171513" colors={['#ffe7c9', '#f2b8c6', '#e2775f', '#7aa7ff']} length={1.1} edges blur={0.2} fadeIn={1} fadeOut={0.3} density={3} gradient={0.6} speed={0.6} /></div><C><T t="TK" f="400 72px Bungee" c="#fff" /></C></>],
      ['Rayos de amanecer + nombre', 'GodRays + Gloock', <><GodRays style={s} colorBack="#00000000" colorBloom="#ffe7c9" colors={['#ffd29d55', '#f2b8c655', '#ffffff33']} spotty={0.3} midSize={0.2} midIntensity={0.4} density={0.3} intensity={0.6} bloom={0.4} speed={0.5} /><C><T t="Tony Kansai" f="400 48px Gloock" /></C></>],
      ['Gotas + nombre girando', 'Metaballs + CircularText', <C><CircularText text="TONY KANSAI GUIDE ✦ OSAKA ✦ " size={250} fontSize={14} fontWeight={600} letterSpacing={2} spinDuration={30} onHover="slowDown" color="#ece6dc"><div style={{ width: 150, height: 150 }}><Metaballs style={s} colorBack="#00000000" colors={['#ffe7c9', '#f2b8c6', '#e2775f']} count={7} size={0.8} speed={1} /></div></CircularText></C>],
      ['Constelación real de las 5 ciudades', 'SVG con coordenadas reales + Fraunces', <C><Constelacion /></C>],
      ['関西 de pincel + nombre latino', 'Yuji Syuku + Geist', <C st={{ flexDirection: 'column', gap: 6 }}><T t="関西" f="400 120px 'Yuji Syuku'" /><T t="TONY KANSAI GUIDE" f="500 13px Geist" st={{ letterSpacing: '.45em' }} c="#8f887d" /></C>],
    ]],
    ['Fuentes de color y con carácter', [
      ['TK en 3D de color', 'Nabla (fuente de color)', <C><T t="TK" f="400 150px Nabla" /></C>],
      ['Tony Kansai inflado', 'Honk (fuente de color)', <C><T t={<>Tony<br />Kansai</>} f="400 78px/0.9 Honk" st={{ textAlign: 'center' }} /></C>],
      ['KANSAI picante', 'Bungee Spice (fuente de color)', <C><T t="KANSAI" f="400 62px 'Bungee Spice'" /></C>],
      ['TONY KANSAI de tubos de neón', 'Monoton', <C><T t={<>TONY<br />KANSAI</>} f="400 58px/1.05 Monoton" c="#f2b8c6" st={{ textAlign: 'center', textShadow: '0 0 18px #f2799a' }} /></C>],
      ['Kansai de luz de neón', 'Tilt Neon', <C><T t="Kansai" f="400 86px 'Tilt Neon'" c="#ffe7c9" st={{ textShadow: '0 0 10px #ffb37a, 0 0 30px #ff7a59' }} /></C>],
      ['KANSAI de prisma', 'Tilt Prism', <C><T t="KANSAI" f="400 70px 'Tilt Prism'" c="#ece6dc" /></C>],
      ['関西 de doble línea', 'Train One', <C><T t="関西" f="400 140px 'Train One'" c="#ece6dc" /></C>],
      ['tony kansai de máquina', 'Major Mono Display', <C><T t={<>tony<br />kansai</>} f="400 54px/1 'Major Mono Display'" st={{ textAlign: 'center' }} /></C>],
      ['TK de pantalla antigua', 'Sixtyfour', <C><T t="TK" f="400 120px Sixtyfour" c="#9ef0c8" st={{ textShadow: '0 0 14px #2bd68a' }} /></C>],
      ['TONY KANSAI con fallo digital', 'Rubik Glitch', <C><T t={<>TONY<br />KANSAI</>} f="400 60px/1 'Rubik Glitch'" st={{ textAlign: 'center' }} /></C>],
      ['Nombre apilado de revista, en vertical', 'Fraunces + Geist', <C st={{ gap: 18 }}><T t="TONY KANSAI GUIDE" f="500 12px Geist" c="#8f887d" st={{ writingMode: 'vertical-rl', letterSpacing: '.4em' }} /><div style={{ width: 1, height: 160, background: '#ece6dc33' }} /><T t={<>Tony<br /><i>Kansai</i></>} f="600 64px/0.95 Fraunces" st={{ letterSpacing: '-.03em' }} /></C>],
      ['Firma de Tony Hanma que se dibuja', 'Mrs Saint Delafield (trazo SVG)', <C><svg viewBox="0 0 320 140" style={{ width: '90%' }}><text x="160" y="95" textAnchor="middle" fontFamily="'Mrs Saint Delafield'" fontSize="78" className="firma-trazo">Tony Hanma</text></svg></C>],
    ]],
    ['Animados de React Bits', [
      ['Letrero de salidas de aeropuerto', 'SplitFlapText', <C><SplitFlapText text="TONY KANSAI" fontSize={30} tileColor="#24211e" textColor="#ffe7c9" loop={false} /></C>],
      ['Nombre que se descifra', 'DecryptedText + Space Mono', <C><T t={<DecryptedText text="TONY KANSAI GUIDE" speed={60} maxIterations={14} sequential animateOn="view" />} f="700 26px 'Space Mono'" st={{ letterSpacing: '.1em' }} /></C>],
      ['Tony Kansai · ciudad que cambia', 'RotatingText + Fraunces', <C st={{ flexDirection: 'column', gap: 6 }}><T t="Tony Kansai" f="italic 600 44px Fraunces" /><T t={<RotatingText texts={['Kyoto', 'Osaka', 'Nara', 'Kobe', 'Himeji']} rotationInterval={1800} staggerDuration={0.03} />} f="500 22px Geist" c="#f2b8c6" /></C>],
      ['Nombre con degradado que corre', 'GradientText + Fraunces', <C><T t={<GradientText colors={['#ffe7c9', '#f2b8c6', '#7aa7ff', '#ffe7c9']} animationSpeed={6}>Tony Kansai</GradientText>} f="900 56px Fraunces" /></C>],
      ['Nombre con brillo que pasa', 'ShinyText + Syncopate', <C><T t={<ShinyText text="TONY KANSAI" color="#8f887d" shineColor="#ffffff" speed={3} />} f="700 34px Syncopate" st={{ letterSpacing: '.15em' }} /></C>],
      ['Letras que engordan al acercar el ratón', 'VariableProximity + Roboto Flex', <C><VariableProximity label="Tony Kansai" fromFontVariationSettings="'wght' 200, 'wdth' 60" toFontVariationSettings="'wght' 1000, 'wdth' 150" radius={140} falloff="linear" fontSize={52} style={{ fontFamily: "'Roboto Flex'", color: '#ece6dc' }} idleWave /></C>],
      ['Píldora con estrella que la recorre', 'StarBorder + Bricolage', <C><StarBorder color="#ffe7c9" duration={4} backgroundColor="#1f1c1a" textColor="#ece6dc"><span style={{ font: "700 22px 'Bricolage Grotesque'", padding: '6px 14px', display: 'inline-block' }}>Tony Kansai Guide</span></StarBorder></C>],
      ['Insignia redonda clásica con TK', 'CircularText + Abril Fatface', <C><CircularText text="PRIVATE TOURS ✦ KYOTO ✦ OSAKA ✦ NARA ✦ " size={230} fontSize={13} fontWeight={600} letterSpacing={2} spinDuration={40} onHover="slowDown" color="#ece6dc" ring ringColor="rgba(236,230,220,.25)"><T t="TK" f="400 72px 'Abril Fatface'" /></CircularText></C>],
    ]],
    ['Más fuera de la caja', [
      ['Cartel de estación japonesa', 'Formato de los carteles de andén + Dela Gothic', <C><div className="estacion"><div className="est-arriba"><T t="トニー関西" f="400 30px 'Dela Gothic One'" c="#171513" /><T t="Tony Kansai" f="700 15px Geist" c="#171513" st={{ letterSpacing: '.12em' }} /></div><div className="est-linea"><span>← Kyoto</span><span>Nara →</span></div></div></C>],
      ['Tarjeta de embarque KIX → TK', 'Billete de avión + Space Mono', <C><div className="billete"><div><small>FROM</small><b>KIX</b></div><span className="avion">✈</span><div><small>TO</small><b>TK</b></div><div className="b-pie">TONY KANSAI GUIDE · GATE 01 · PRIVATE</div></div></C>],
      ['Etiqueta de maleta', 'Etiqueta de equipaje + Bricolage', <C><div className="etiqueta"><span className="ojal" /><T t="TONY KANSAI" f="800 30px 'Bricolage Grotesque'" c="#171513" st={{ letterSpacing: '-.02em' }} /><T t="OSAKA · EST. 2026 · HANDLE WITH CARE" f="500 9px Geist" c="#171513" st={{ letterSpacing: '.18em' }} /></div></C>],
      ['KAN / SAI gigante y cortado', 'Recorte editorial + Fraunces', <div className="cortado"><span>KAN</span><span>SAI</span><small>Tony Kansai Guide</small></div>],
      ['関 enorme detrás del nombre', 'Kanji de fondo + Gloock', <C><span className="kanji-fondo">関</span><T t={<>Tony<br />Kansai</>} f="400 60px/0.92 Gloock" st={{ position: 'relative' }} /></C>],
      ['Luna granulada sobre el nombre', 'GrainGradient esfera + Fraunces', <C st={{ flexDirection: 'column', gap: 10 }}><div style={{ width: 150, height: 150 }}><GrainGradient style={s} colorBack="#00000000" colors={['#ffe7c9', '#f2b8c6', '#8f887d']} softness={0.5} intensity={0.3} noise={0.5} shape="sphere" speed={0.4} /></div><T t="Tony Kansai" f="italic 600 36px Fraunces" /></C>],
      ['Kansai bajo el agua', 'Lora + Water', <Water style={s} image={i.agua} colorBack="#0d1b24" colorHighlight="#ffffff" highlights={0.1} layering={0.4} edges={0.6} caustic={0.03} waves={0.4} size={0.8} speed={0.8} fit="contain" scale={1.05} />],
      ['TK de gotas que se juntan', 'Metaballs dentro de las letras', <Mascara img={i.bagel}><Metaballs style={s} colorBack="#e2775f" colors={['#ffe7c9', '#ffd29d', '#f2b8c6']} count={14} size={0.9} speed={1.2} /></Mascara>],
      ['Nombre en 3D extruido', 'Climate Crisis + sombras apiladas', <C><T t={<>TONY<br />KANSAI</>} f="400 46px/1 'Climate Crisis'" c="#ffe7c9" st={{ textShadow: Array.from({ length: 10 }, (_, k) => `${k + 1}px ${k + 1}px 0 ${k < 9 ? '#e2775f' : '#7a2147'}`).join(','), textAlign: 'center' }} /></C>],
      ['Solo contorno con luz que corre', 'Fraunces en trazo SVG', <C><svg viewBox="0 0 320 120" style={{ width: '92%' }}><defs><linearGradient id="corre" x1="0" x2="1"><stop offset="0" stopColor="#f2b8c6" /><stop offset=".5" stopColor="#ffe7c9" /><stop offset="1" stopColor="#7aa7ff" /><animateTransform attributeName="gradientTransform" type="translate" values="-1 0;1 0;-1 0" dur="5s" repeatCount="indefinite" /></linearGradient></defs><text x="160" y="80" textAnchor="middle" fontFamily="Fraunces" fontWeight="900" fontSize="66" fill="none" stroke="url(#corre)" strokeWidth="1.6">Kansai</text></svg></C>],
      ['Cubo que gira con las 5 ciudades', 'CSS 3D + Syncopate', <C st={{ flexDirection: 'column', gap: 26 }}><div className="cubo">{['TONY', 'KYOTO', 'OSAKA', 'NARA'].map((c, k) => <span key={c} style={{ transform: `rotateX(${k * 90}deg) translateZ(28px)` }}>{c}</span>)}</div><T t="KANSAI GUIDE" f="700 14px Syncopate" c="#8f887d" st={{ letterSpacing: '.4em' }} /></C>],
      ['トニー vertical en katakana', 'Dela Gothic vertical + nombre', <C st={{ gap: 20 }}><T t="トニー" f="400 64px 'Dela Gothic One'" st={{ writingMode: 'vertical-rl', textOrientation: 'upright' }} c="#ffe7c9" /><div style={{ display: 'grid', textAlign: 'left' }}><T t="Tony" f="900 40px/1 Fraunces" /><T t="Kansai" f="900 40px/1 Fraunces" c="#f2b8c6" /><Sub t="GUIDE · OSAKA" st={{ marginTop: 8 }} /></div></C>],
      ['Letras que respiran solas', 'Roboto Flex animada', <C><T t="Tony Kansai" f="400 54px 'Roboto Flex'" st={{ animation: 'respira 3s ease-in-out infinite alternate' }} /></C>],
      ['TK de plasma de puntos', 'Dithering dentro de las letras', <Mascara img={i.rubikTK}><Dithering style={s} colorBack="#22304d" colorFront="#ffe7c9" shape="warp" type="4x4" size={2} speed={0.8} /></Mascara>],
    ]],
  ]
  let n = 0
  return (
    <>
      {grupos.map(([g, ops]) => (
        <section key={g}><h2>{g}</h2><div className="rejilla">
          {ops.map(([t, como, el]) => { n += 1; return (
            <figure key={n}><Perezoso>{el}</Perezoso><figcaption><b>{n}</b> {t}<small>{como}</small></figcaption><Voto id={n} titulo={t} como={como} /></figure>
          ) })}
        </div></section>
      ))}
      <Barra />
    </>
  )
}

/* ───── Votación: nota del 1 al 10 y «quiero este ambiente en una página», guardado en el navegador ───── */
type V = { nota?: number; ambiente?: boolean; pagina?: string; t: string; como: string }
const CLAVE = 'votos-logos-tk'
const leer = (): Record<string, V> => JSON.parse(localStorage.getItem(CLAVE) || '{}')
const avisar = () => window.dispatchEvent(new Event('votos'))

function Voto({ id, titulo, como }: { id: number; titulo: string; como: string }) {
  const [v, setV] = useState<V>(() => leer()[id] || { t: titulo, como })
  const guardar = (nv: V) => { const todo = leer(); todo[id] = { ...nv, t: titulo, como }; localStorage.setItem(CLAVE, JSON.stringify(todo)); setV(nv); avisar() }
  return (
    <div className="voto">
      <div className="notas" role="group" aria-label={`Nota del ${id}`}>
        {Array.from({ length: 10 }, (_, k) => k + 1).map((x) => (
          <button key={x} type="button" aria-pressed={v.nota === x} className={v.nota && x <= v.nota ? 'llena' : ''} onClick={() => guardar({ ...v, nota: v.nota === x ? undefined : x })}>{x}</button>
        ))}
      </div>
      <label className="amb"><input type="checkbox" checked={!!v.ambiente} onChange={(e) => guardar({ ...v, ambiente: e.target.checked })} /> Quiero este ambiente (letra y fondo) en una página</label>
      {v.ambiente && <input className="pag" placeholder="¿En qué página? (portada, Ferhat, precios…)" value={v.pagina || ''} onChange={(e) => guardar({ ...v, pagina: e.target.value })} />}
    </div>
  )
}

function Barra() {
  const [todo, setTodo] = useState(leer)
  const [copiado, setCopiado] = useState(false)
  useEffect(() => { const f = () => setTodo(leer()); window.addEventListener('votos', f); return () => window.removeEventListener('votos', f) }, [])
  const filas = Object.entries(todo).filter(([, v]) => v.nota || v.ambiente).sort((a, b) => (b[1].nota || 0) - (a[1].nota || 0))
  const texto = () => ['Mis votos de logos (página de 67 propuestas):', ...filas.map(([n, v]) => `#${n} ${v.t} (${v.como}): ${v.nota ? `${v.nota}/10` : 'sin nota'}${v.ambiente ? ` · AMBIENTE PARA PÁGINA${v.pagina ? `: ${v.pagina}` : ''}` : ''}`)].join('\n')
  const copiar = async () => { await navigator.clipboard.writeText(texto()); setCopiado(true); setTimeout(() => setCopiado(false), 1800) }
  const top = filas.slice(0, 3).map(([n, v]) => `#${n} (${v.nota ?? '–'})`).join(' · ')
  return (
    <div className="barra">
      <span>{filas.length ? `${filas.length} votados · mejores: ${top}` : 'Vota del 1 al 10 en cada logo'}</span>
      <button type="button" onClick={copiar} disabled={!filas.length}>{copiado ? '✓ Copiado' : 'Copiar para Claude'}</button>
    </div>
  )
}

createRoot(document.getElementById('app')!).render(<App />)
