// Página de viajeros por idioma (/es/viajar-a-japon-desde-espana-y-latinoamerica/, /en/travel-to-japan-from-uk-and-usa/, /ar/from-gulf/): lo práctico del
// viaje y el tour con precio en su moneda al cambio del día. Los textos están en
// datosViajeros.ts; aquí solo la maqueta, igual para todos los mercados.

// Texto visible sin «hasta 6» ni primera persona (vozEmpresa.ts); los datos no cambian.
import { SEDE } from './sede'
import { PreciosPorTemporada, textoPorTemporada } from './PreciosPorTemporada'
import { visible } from './vozEmpresa'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useLanguage } from '../contexts/LanguageContext'
import { GUIAS, CORREO, PAGAR, CREDITOS, enlaceGuia, contactoLd } from './contenido'
import { PagoEnEfectivo } from './Pagos'
import { PAGINAS } from './contenido'
import { Mundo } from './Mundo'
import { MenuAr } from './MenuAr'
import { PieTony } from './PieTony'
import { CabeceraEs } from './CabeceraEs'
import { PieEs } from './PieEs'
import { CabeceraEn } from './CabeceraEn'
import { PieEn } from './PieEn'
import { foto } from './foto'
import { Logo } from './Logo'
import { IconoCanal } from './IconoWa'
import { BarraWa } from './BarraWa'
import { useCambio } from './cambio'
import { yenLocal, PIE } from './formato'
import { MERCADOS_TODOS as MERCADOS } from './datosViajeros'
import creditosZonas from '../v8/creditosZonas.json'
import type { MercadoId } from './datosViajeros'
import './v7.css'
import './estilo-pixel.css'
import { FranjaVentajas } from './FranjaVentajas'

/** Secciones de HTML estático (Iheb, /fr/, /tr/…): enlace normal, no del router, o saldría el 404 de la app. */
const ESTATICA = /^\/(ar\/tokyo|en\/tokyo-anime-guide|en\/arabic-speaking-guide-tokyo|en\/muslim-guide-tokyo|fr|tr|familias|private)\//

const BASE = 'https://tonykansaiguide.com'
const YENES = [38000, 58000] as const
/** Crédito de cada foto de portada (están en CREDITOS de contenido.ts). */
const CREDITO_FOTO: Record<string, string> = { '/v7/fotos/kioto.jpg': 'Kioto: Fushimi Inari', '/v7/fotos/nara.jpg': 'Nara: ciervos', '/v7/fotos/miyajima.jpg': 'Miyajima: torii' }

export default function Viajeros({ id }: { id: MercadoId }) {
  const m = MERCADOS[id]
  const { setLang } = useLanguage()
  useEffect(() => { setLang(m.lang) }, [m.lang, setLang])
  const cambios = useCambio([...m.divisas])
  // El guía de la página: Tony por defecto; Larion en la de Rusia (su Telegram, sin el PayPal de Tony).
  const g = GUIAS[m.guia ?? 'tony']
  const wa = enlaceGuia(m.guia ?? 'tony', m.saludo)
  const tg = !!g.tg
  const pie = PIE[m.lang]
  const pagar = (m.guia ?? 'tony') === 'tony' ? PAGAR[m.lang] : undefined
  const zona = (creditosZonas as Record<string, { autor: string; licencia: string; url: string }>)[m.foto.match(/zonas\/([a-z-]+)\.jpg$/)?.[1] ?? '']
  const credito = CREDITOS.find((c) => c.foto === CREDITO_FOTO[m.foto]) ?? (zona && { foto: m.fotoAlt, ...zona })
  // Cada moneda con su símbolo y su código detrás: «$6,607 MXN · $367 USD», «£276 · €326».
  const enDivisa = (yenes: number) => cambios.map(({ divisa, tasa }) => {
    const n = new Intl.NumberFormat(divisa === 'USD' ? 'en-US' : m.locale, { style: 'currency', currency: divisa, maximumFractionDigits: 0 }).format(yenes * tasa)
    return n.startsWith('$') ? `${n} ${divisa}` : n
  }).join(' · ')
  const dir = m.lang === 'ar' ? 'rtl' : 'ltr'
  const flecha = dir === 'rtl' ? '←' : '→'
  const lead = () => window.gtag?.('event', 'generate_lead', { pagina: `viajeros-${id}`, canal: 'whatsapp' })
  const ld = {
    '@context': 'https://schema.org', '@type': 'TouristTrip', name: m.seo.titulo.split(' | ')[0],
    description: m.seo.descripcion, url: `${BASE}${m.ruta}`, inLanguage: m.lang, touristType: m.touristType,
    offers: YENES.map((y, i) => ({ '@type': 'Offer', name: m.planes[i], price: y, priceCurrency: 'JPY', url: `${BASE}${m.ruta}` })),
    // El negocio es el #negocio común del index.html; el teléfono va en la persona del guía.
    provider: { '@type': 'Person', name: g.nombre, ...contactoLd(m.guia ?? 'tony'), worksFor: { '@id': `${BASE}/#negocio` } },
  }

  return (
    <div className={`v7 v7-pagina v7-otono lang-${m.lang}`} lang={m.lang} dir={dir}>
      <Helmet>
        <html lang={m.lang} dir={dir} />
        <title>{m.seo.titulo}</title>
        <meta name="description" content={m.seo.descripcion} />
        <link rel="canonical" href={`${BASE}${m.ruta}`} />
        <meta property="og:title" content={m.seo.titulo} />
        <meta property="og:description" content={m.seo.descripcion} />
        <meta property="og:url" content={`${BASE}${m.ruta}`} />
        <meta property="og:image" content={`${BASE}/v8/og/${m.lang}.jpg`} />
        <script type="application/ld+json">{JSON.stringify(ld)}</script>
      </Helmet>

      {/* En español e inglés (Tony), la cabecera y el pie comunes (árbol de la web, 25-11-2026). */}
      {m.lang === 'es' ? <CabeceraEs activo={m.ruta} /> : m.lang === 'en' && (m.guia ?? 'tony') === 'tony' ? <CabeceraEn activo={m.ruta} /> : <header className="v7-cabecera cristal">
        <Link to={m.inicio} className="v7-marca" aria-label="Tony Kansai Guide"><Logo /></Link>
        {/* Sin selector de idiomas: el hueco empuja los botones a la derecha. */}
        {m.lang === 'ar' ? <Mundo lang="ar" /> : <span aria-hidden="true" style={{ flex: 1 }} />}
        <a className="v7-boton v7-boton-peq" href={wa} target="_blank" rel="noopener noreferrer" aria-label={visible(m.final.boton)}>
          <span className="v7-solo-ancho">{m.escribe}</span><span className="v7-solo-movil"><IconoCanal tg={tg} /></span>
        </a>
        {m.lang === 'ar' && <MenuAr />}
      </header>}

      <main>
        <section className="v7-otono-hero">
          <img {...foto(m.foto, '(max-width: 820px) calc(100vw - 32px), 50vw')} alt={m.fotoAlt} {...{ fetchpriority: 'high' }} />
          <div className="v7-otono-hero-texto">
            <p className="v7-antetitulo">{m.bandera} {m.antetitulo}</p>
            <h1>{m.titulo}</h1>
            <p>{m.sub}</p>
            <a className="v7-boton" href={wa} target="_blank" rel="noopener noreferrer" onClick={lead}><IconoCanal tg={tg} /> {visible(m.cta)}</a>
          </div>
        </section>

        <section className="v7-seccion">
          <h2>{m.practicoTitulo}</h2>
          <ul className="v7-otono-sitios">
            {m.practico.map((x) => (
              <li key={x.t} className="tarjeta">
                <span className="v7-otono-kanji" aria-hidden="true">{x.icono}</span>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </li>
            ))}
          </ul>
        </section>

        {m.paises?.map((p) => (
          <section key={p.nombre} className="v7-seccion">
            <h2>{p.bandera} {p.nombre}</h2>
            <ul className="v7-otono-sitios">
              {p.practico.map((x) => (
                <li key={x.t} className="tarjeta">
                  <span className="v7-otono-kanji" aria-hidden="true">{x.icono}</span>
                  <h3>{x.t}</h3>
                  <p>{x.d}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="v7-seccion" id="precios">
          <h2>{visible(m.preciosTitulo)}</h2>
          <div className="v7-planes">
            {YENES.map((y, i) => (
              <article key={y} className={`v7-plan tarjeta ${i === 1 ? 'v7-plan-destacado' : ''}`}>
                <h3>{m.planes[i]}</h3>
                <PreciosPorTemporada tramo={i === 0 ? 'medio' : 'completo'} lang={m.lang} titulo={false} grupo={false} />
                <p className="v7-plan-grupo">{visible(m.porGrupo)}</p>
                                                {pagar && <PagoEnEfectivo lang={m.lang} />}
              </article>
            ))}
          </div>
          <ul className="v7-notas">
            {pagar && <li>{pagar.nota}</li>}
            {m.notas.map((n) => <li key={n}>{n}</li>)}
          </ul>
          {cambios.length > 0 && <p className="v7-fuente-cambio">≈ {m.aprox} · <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer">Rates by Exchange Rate API</a></p>}
        </section>

        <section className="v7-seccion">
          <h2>{m.ideasTitulo}</h2>
          <ul className="v7-otono-sitios">
            {m.ideas.map((x) => (
              <li key={x.t} className="tarjeta">
                <h3>{ESTATICA.test(x.a) ? <a href={x.a}>{x.t} {flecha}</a> : <Link to={x.a}>{x.t} {flecha}</Link>}</h3>
                <p>{x.d}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="v7-seccion v7-otono-final">
          <h2>{m.final.titulo}</h2>
          <p className="v7-entradilla">{m.final.texto}</p>
          <a className="v7-boton" href={wa} target="_blank" rel="noopener noreferrer" onClick={lead}><IconoCanal tg={tg} /> {visible(m.final.boton)}</a>
          <p><Link to={m.inicio}>{m.final.principal}</Link></p>
        </section>
      </main>
      <BarraWa href={wa} lang={m.lang} pagina={`viajeros-${id}`} />

      <FranjaVentajas lang={m.lang} />

      {m.lang === 'es' ? <PieEs p={PAGINAS.es} creditos={credito ? [credito] : undefined} /> : m.lang === 'en' && (m.guia ?? 'tony') === 'tony' ? <PieEn p={PAGINAS.en} creditos={credito ? [credito] : undefined} /> : m.lang === 'ar' ? <PieTony lang="ar" /> : <footer className="v7-pie">
        <div className="v7-pie-fila">
          <div><strong><Logo /></strong><p><a href={`mailto:${CORREO}`}>{CORREO}</a></p>{SEDE[m.lang] && <p>{SEDE[m.lang]}</p>}</div>
          <nav>
            <Link to={m.inicio}>Tony Kansai Guide</Link>
            <Link to={`/legal/?lang=${m.lang}`}>{pie.legal}</Link>
            <Link to={`/terms/?lang=${m.lang}`}>{pie.condiciones}</Link>
            <Link to={`/privacy/?lang=${m.lang}`}>{pie.privacidad}</Link>
          </nav>
        </div>
        {credito && (
          <details className="v7-creditos">
            <summary>{pie.creditos}</summary>
            <ul lang="es"><li>{credito.foto}: <a href={credito.url} target="_blank" rel="noopener noreferrer">{credito.autor}</a>, {credito.licencia}</li></ul>
          </details>
        )}
      </footer>}
    </div>
  )
}
