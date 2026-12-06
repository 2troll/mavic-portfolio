// Página de prueba (no se publica): seis propuestas de marca para Tony Kansai Guide,
// todas con efectos de Paper Shaders (Apache 2.0, los de liquid.paper.design) sobre
// letras de Google Fonts. Sin torii, sin flor, sin sello.
import { createRoot } from 'react-dom/client'
import { useEffect, useState } from 'react'
import { LiquidMetal, GemSmoke, PulsingBorder, DotOrbit } from '@paper-design/shaders-react'

/** Dibuja un texto en negro sobre transparente y lo devuelve como data URL (Paper pide URL absoluta). */
async function letras(texto: string, fuente: string, tam: number, ancho = 1024, alto = 1024) {
  const [peso, familia] = fuente.split(/ (.+)/)
  fuente = `${peso} ${tam}px ${familia}`
  await document.fonts.load(fuente)
  const c = document.createElement('canvas'); c.width = ancho; c.height = alto
  const x = c.getContext('2d')!
  x.font = fuente; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#000'
  const filas = texto.split('\n')
  filas.forEach((f, i) => x.fillText(f, ancho / 2, alto / 2 + (i - (filas.length - 1) / 2) * tam * 0.95 + tam * 0.06))
  return c.toDataURL('image/png')
}

const SERIF = "'Newsreader'"
const MINCHO = "'Shippori Mincho'"

function App() {
  const [img, setImg] = useState<Record<string, string>>({})
  useEffect(() => {
    Promise.all([
      letras('TK', `500 ${SERIF}`, 560),
      letras('Tony\nKansai', `400 ${SERIF}`, 300),
      letras('関西', `600 ${MINCHO}`, 520),
      letras('TK', `600 ${SERIF}`, 620),
    ]).then(([tk, nombre, kansai, tkGrueso]) => setImg({ tk, nombre, kansai, tkGrueso }))
  }, [])
  if (!img.tk) return <p className="carga">Cargando…</p>
  const s = { width: '100%', height: '100%' }
  const ops: [string, string, JSX.Element][] = [
    ['1', 'Monograma TK en metal líquido', <LiquidMetal style={s} image={img.tk} colorBack="#00000000" colorTint="#ffe7c9" repetition={3} softness={0.15} shiftRed={0.2} shiftBlue={0.2} distortion={0.07} contour={0.4} angle={70} speed={0.8} fit="contain" scale={0.8} />],
    ['2', 'Nombre completo en metal líquido', <LiquidMetal style={s} image={img.nombre} colorBack="#00000000" colorTint="#ffffff" repetition={2.5} softness={0.2} shiftRed={0.15} shiftBlue={0.3} distortion={0.06} contour={0.4} angle={60} speed={0.7} fit="contain" scale={0.9} />],
    ['3', 'TK de gema con humo de color dentro', <GemSmoke style={s} image={img.tkGrueso} shape="none" colors={['#f2b8c6', '#ffe7c9', '#7aa7ff', '#c08cff']} colorBack="#00000000" colorInner="#171513" innerDistortion={0.6} outerDistortion={0} innerGlow={0.6} outerGlow={0} speed={0.8} fit="contain" scale={0.8} />],
    ['4', '関西 (Kansai) en metal líquido', <LiquidMetal style={s} image={img.kansai} colorBack="#00000000" colorTint="#ffd98a" repetition={3} softness={0.25} shiftRed={0.25} shiftBlue={0.2} distortion={0.08} contour={0.5} angle={70} speed={0.8} fit="contain" scale={0.8} />],
    ['5', 'TK dentro de un anillo de luz que respira', <div style={{ position: 'relative', ...s }}><PulsingBorder style={s} colorBack="#00000000" colors={['#f2b8c6', '#ffe7c9', '#e2775f']} roundness={1} thickness={0.06} softness={0.8} intensity={0.3} bloom={0.4} spots={4} spotSize={0.4} pulse={0.2} smoke={0.4} smokeSize={0.5} margin={0.14} aspectRatio="square" speed={0.8} /><span className="tk-plano">TK</span></div>],
    ['6', 'TK sobre órbitas de puntos', <div style={{ position: 'relative', ...s, borderRadius: '50%', overflow: 'hidden' }}><DotOrbit style={s} colorBack="#171513" colors={['#f2b8c6', '#ffe7c9', '#8f887d']} size={0.6} sizeRange={0.5} spreading={0.6} stepsPerColor={2} speed={1} scale={0.5} /><span className="tk-plano">TK</span></div>],
  ]
  return (
    <div className="rejilla">
      {ops.map(([n, t, el]) => (
        <figure key={n}><div className="lienzo">{el}</div><figcaption><b>{n}</b> {t}</figcaption></figure>
      ))}
    </div>
  )
}

createRoot(document.getElementById('app')!).render(<App />)
