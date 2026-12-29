// Portada de Tony (/es/, /en/, /ar/), 26-12-2026. Tony: «simplísima… como la página
// que le hicimos a Viajar por Asia, más concreta, con el estilo Sakura nuestro».
// Copia de la portada de viajarporasia-v2 (Heroe.astro, TarjetaExcursion.astro,
// Datos.astro y el bloque «¿Eres agencia?») con los datos y colores de esta web.
// Solo pinta: las piezas que ya existían (visor, reseñas, tabla de temporadas,
// formulario, preguntas) llegan de PaginaGuia. Conserva los id de siempre
// (#experiencias, #precios, #resenas, #contacto): hay enlaces antiguos a ellos.
import type { ReactNode } from 'react'
import type { Pagina } from './contenido'
import type { Tramo } from './datosRutas'
import { foto } from './foto'
import { FotoTony } from './FotoTony'
import { IconoWa } from './IconoWa'
import './portada-tony.css'

type Idioma = 'es' | 'en' | 'ar'
type Tres = Record<Idioma, string>
const t = (es: string, en: string, ar: string): Tres => ({ es, en, ar })
const enCiudad = (slug: string) => t(`/es/${slug}/`, `/en/${slug}/`, `/ar/${slug}/`)

/** Con «tramo», el precio sale de PRECIO (los tramos son los de META, datosRutas).
 *  Tokio, el Fuji y la montaña no tienen un precio único publicado: llevan un dato,
 *  no una cifra inventada. fotoAr: en árabe, sin templos ni santuarios. */
const SITIOS: { kanji: string; nombre: Tres; foto: string; fotoAr?: string; ruta: Tres; tramo?: Tramo; dato?: Tres }[] = [
  { kanji: '京都', nombre: t('Kioto', 'Kyoto', 'كيوتو'), foto: '/v8/zonas/kioto-kiyomizu', fotoAr: '/v8/zonas/kioto-arashiyama', ruta: enCiudad('kyoto'), tramo: 'medio' },
  { kanji: '大阪', nombre: t('Osaka', 'Osaka', 'أوساكا'), foto: '/v8/zonas/osaka-castillo', ruta: enCiudad('osaka'), tramo: 'medio' },
  { kanji: '奈良', nombre: t('Nara', 'Nara', 'نارا'), foto: '/v8/zonas/nara-parque', ruta: enCiudad('nara'), tramo: 'medio' },
  { kanji: '姫路', nombre: t('Himeji', 'Himeji', 'هيميجي'), foto: '/v8/zonas/himeji-castillo', ruta: enCiudad('himeji'), tramo: 'completo' },
  { kanji: '広島', nombre: t('Hiroshima y Miyajima', 'Hiroshima and Miyajima', 'هيروشيما ومياجيما'), foto: '/v8/zonas/hiroshima-miyajima', fotoAr: '/v8/zonas/hiroshima-cupula', ruta: enCiudad('hiroshima'), tramo: 'lejos' },
  { kanji: '東京', nombre: t('Tokio', 'Tokyo', 'طوكيو'), foto: '/v7/fotos/tokio-noche', ruta: t('/es/tokio/', '/en/tokyo/', '/ar/tokyo/'), dato: t('Hakone y Kanazawa', 'Hakone, Kanazawa', 'مرشد بالعربية') },
  { kanji: '富士', nombre: t('Monte Fuji', 'Mount Fuji', 'جبل فوجي'), foto: '/v7/fotos/fuji', ruta: enCiudad('fuji'), dato: t('Subida con guía', 'Guided climb', 'صعود مع مرشد') },
  { kanji: '山', nombre: t('Montaña', 'Hiking', 'الجبال'), foto: '/v8/zonas/lejos-kumano', fotoAr: '/v8/zonas/nara-yoshino', ruta: t('/es/montana/', '/en/hiking/', '/ar/hiking/'), dato: t('18 rutas con guía', '18 guided routes', '18 مساراً مع مرشد') },
]
const TXT = {
  destinos: t('¿Adónde te llevamos?', 'Where shall we take you?', 'إلى أين نأخذك؟'),
  desde: t('desde', 'from', 'ابتداءً من'),
  grupo: t('por grupo', 'per group', 'للمجموعة'),
  medio: t('Medio día · 4 h', 'Half day · 4 h', 'نصف يوم · 4 ساعات'),
  completo: t('Día completo · 8 h', 'Full day · 8 h', 'يوم كامل · 8 ساعات'),
  lejos: t('Excursión lejana', 'Day trip further away', 'رحلة بعيدة'),
}

interface Props {
  p: Pagina
  /** Enlace de WhatsApp con el mensaje ya escrito. */
  wa: string
  precio: Record<Tramo, string>
  temporada: string
  nota?: { media: string; texto: string }
  gratis: string
  musulmanes?: { txt: string; ruta: string }
  visor: ReactNode
  resenas: ReactNode
  contacto: ReactNode
  /** Preguntas plegadas; recibe los enlaces que cierran la última. */
  plegados: (enlaces: ReactNode) => ReactNode
}

/** Página de preguntas con buscador (scripts/preguntas.mjs). */
const PREGUNTAS: Record<Idioma, { titulo: string; sub: string; boton: string; mas: string; texto: string; ruta: string }> = {
  es: { titulo: '¿Tienes una pregunta?', sub: 'Precios, trenes, niños, lluvia, comida halal… Escríbela y mira la respuesta.', boton: 'Ver todas las preguntas', mas: 'Precios por temporada y más información', texto: 'Todas las preguntas y respuestas', ruta: '/es/preguntas/' },
  en: { titulo: 'Do you have a question?', sub: 'Prices, trains, children, rain, halal food… Type it and see the answer.', boton: 'See all the questions', mas: 'Prices by season and more information', texto: 'All questions and answers', ruta: '/en/questions/' },
  ar: { titulo: 'هل لديك سؤال؟', sub: 'الأسعار، القطارات، الأطفال، المطر، الطعام الحلال… اكتب سؤالك واقرأ الجواب.', boton: 'كل الأسئلة', mas: 'الأسعار حسب الموسم ومعلومات أخرى', texto: 'كل الأسئلة والأجوبة', ruta: '/ar/questions/' },
}

export function PortadaTony({ p, wa, precio, temporada, nota, gratis, musulmanes, visor, resenas, contacto, plegados }: Props) {
  const l = p.lang as Idioma
  const flecha = p.dir === 'rtl' ? '←' : '→'
  const e = p.experiencias, r = p.precioRef
  const botonWa = (txt: string) => (
    <a className="pt-boton" href={wa} target="_blank" rel="noopener noreferrer"><IconoWa /> {txt}</a>
  )
  return (
    <div className="pt">
      <section className="pt-heroe">
        {/* Como la portada de github.com: la imagen llena todo el ancho y, centrados
            encima, quiénes somos, el titular, la frase y el botón (Tony, 29-12-2026). */}
        <div className="pt-visor">{visor}</div>
        <div className="pt-heroe-texto">
          <FotoTony l={l} clase="pt-foto" lado={104} perezosa={false} />
          <h1>{p.hero.titulo}</h1>
          <p className="pt-lead">{p.hero.sub}</p>
          <div className="pt-acciones">
            {botonWa(p.hero.cta)}
            <a className="pt-pildora" href="#precios">{TXT.desde[l]} <bdi dir="ltr">{precio.medio}</bdi> {TXT.grupo[l]}</a>
          </div>
          {nota && <p className="pt-nota"><a href="#resenas"><span aria-hidden="true">★★★★★</span> <b>{nota.media}</b> · {nota.texto}</a></p>}
        </div>
      </section>

      <section id="experiencias" className="pt-bloque">
        <h2>{TXT.destinos[l]}</h2>
        <ul className="pt-tarjetas">
          {SITIOS.map((s) => (
            <li key={s.kanji}>
              {/* <a> y no <Link>: varias de estas páginas son HTML estático fuera del router. */}
              <a className="pt-tarjeta" href={s.ruta[l]}>
                <span className="pt-marco">
                  <img {...foto((l === 'ar' && s.fotoAr) || s.foto, '(max-width: 759px) 75vw, 45vw')} alt={s.nombre[l]} width={600} height={400} loading="lazy" decoding="async" />
                </span>
                <h3>{s.nombre[l]}</h3>
                <p>{s.tramo ? <>{TXT.desde[l]} <b><bdi dir="ltr">{precio[s.tramo]}</bdi></b></> : s.dato?.[l]}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {resenas}

      {r && (
        <section id="precios" className="pt-plena">
          <img className="pt-plena-foto" {...foto('/v8/zonas/kioto-arashiyama', '(max-width: 759px) 75vw, 100vw')} alt="" loading="lazy" decoding="async" />
          <div className="pt-plena-in">
          <h2>{r.titulo}</h2>
          <ul className="pt-precios">
            {(['medio', 'completo', 'lejos'] as const).map((k) => (
              <li key={k}><span>{TXT[k][l]}</span><b><bdi dir="ltr">{precio[k]}</bdi></b></li>
            ))}
          </ul>
          <p className="pt-letra">{r.texto}</p>
          <p className="pt-letra">{temporada} · {TXT.grupo[l]} · {gratis}</p>
          <a className="pt-pildora" href={r.ruta}>{r.enlace}</a>
          </div>
        </section>
      )}

      {/* Sigue el ritmo de arriba: foto · blanco · foto. Tras los precios, las preguntas
          sobre blanco; y cierra «Cuéntanos tu viaje» sobre foto (Tony, 29-12-2026). */}
      <section className="pt-bloque pt-mas">
        <h2>{PREGUNTAS[l].titulo}</h2>
        <p className="pt-mas-sub">{PREGUNTAS[l].sub}</p>
        <a className="pt-mas-boton" href={PREGUNTAS[l].ruta}>{PREGUNTAS[l].boton}</a>
        {/* Sigue en el HTML: respalda el FAQPage y lo leen los buscadores. */}
        <details className="pt-mas-todo">
        <summary>{PREGUNTAS[l].mas}</summary>
        {plegados(
          <ul className="pt-puertas">
            {musulmanes && <li><a href={musulmanes.ruta}>{musulmanes.txt} {flecha}</a></li>}
            {e?.otras.map((o) => <li key={o.ruta}><a href={o.ruta}>{o.texto} {flecha}</a></li>)}
            <li><a href={PREGUNTAS[l].ruta}>{PREGUNTAS[l].texto} {flecha}</a></li>
            {p.resenas && <li><a href={`/opinar.html?lang=${l}`}>{p.resenas.opinar} {flecha}</a></li>}
          </ul>,
        )}
        {e && (
          <details className="v7-plegado">
            <summary>{e.titulo}</summary>
            <p>{e.sub}</p>
            {e.lista.map((x) => <p key={x.ruta}><a href={x.ruta}><b>{x.titulo}</b></a>. {x.texto}</p>)}
          </details>
        )}
        </details>
      </section>

      {contacto}
    </div>
  )
}
