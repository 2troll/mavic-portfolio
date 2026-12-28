// Ficha propia de cada app de la página de ventajas (/es/ventajas/airalo/…):
// qué es, para qué sirve en Kansai, cómo empezar paso a paso, consejos y precio.
// Los textos largos están en datosVentajasDetalle.ts; aquí solo el armazón.

import { nombreFicha } from './nombreFicha'
import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { CodigoCifrado } from './Cocina'
import { APPS, CATEGORIAS, CIUDADES, type App, cuponDe, esAfiliado } from './datosVentajas'
import { DETALLE, T_RU } from './datosVentajasDetalle'
import { LOGOS, ICONOS_APP } from './logosMarcas'
import { IconoCanal } from './IconoWa'
import { GuiaTienda } from './GuiaTienda'
import { FOTO_EXP, FOTO_SOCIO, GALERIA_SOCIO } from './datosVentajasGuia'
import { FotoSocio, FotoZona } from './FotoZona'
import { ICONO_EXP } from './iconosExperiencia'
import { SelloVentaja, Vistazo } from './Vistazo'
import { AcuerdoSocio, ESCRIBIRLES, PaseTony, esCorreo } from './Acuerdo'
import './guia-tienda.css'

type Id = 'es' | 'en' | 'ar' | 'ru'

/** Texto corto de la tarjeta en cualquier idioma (el ruso vive en T_RU). */
export const textoApp = (a: App, id: Id) => (id === 'ru' ? a.t.ru ?? T_RU[a.clave] ?? a.t.en : a.t[id])

// Desde la ficha de un socio se vuelve a sus experiencias, no a «todas las apps».
const TODAS_EXP: Record<Id, string> = { es: 'Todas las experiencias', en: 'All experiences', ar: 'كل التجارب', ru: 'Все впечатления' }
// Fuera de Kansai (Tokio, Hokkaido, Kyushu…) el título no puede decir «en Kansai».
const PARA_QUIEN: Record<Id, string> = { es: 'Para quién es', en: 'Who it is for', ar: 'لمن تناسب', ru: 'Кому подойдёт' }
const KANSAI = new Set(['osaka', 'kioto', 'nara', 'kumano', 'kansai'])
const FOTOS_TIT: Record<Id, string> = { es: 'Fotos', en: 'Photos', ar: 'صور', ru: 'Фото' }

/** Galería con las fotos que nos mandó el socio (GALERIA_SOCIO), por actividad y con su crédito.
 *  srcset solo con los tamaños que de verdad existen (no se amplía ninguna foto). */
function GaleriaSocio({ clave, id, marca }: { clave: string; id: Id; marca: CSSProperties }) {
  const g = GALERIA_SOCIO[clave]
  if (!g) return null
  return (
    <section className="vt-ficha-bloque vt-galeria" style={marca}>
      <h2>{FOTOS_TIT[id]}</h2>
      {g.grupos.map((gr) => (
        <div className="vt-galeria-grupo" key={gr.titulo.en}>
          <h3>{gr.titulo[id]}</h3>
          <div className="vt-galeria-fotos">
            {gr.fotos.map((f) => {
              const base = `/v7/socios/${f.foto}`
              const tam = [600, 900].filter((w) => w < f.ancho).map((w) => `${base}-${w}.webp ${w}w`)
              return (
                <figure key={f.foto} style={{ flexGrow: f.ancho / f.alto, flexBasis: `${Math.round((f.ancho / f.alto) * 220)}px` }}>
                  <img src={f.ancho > 900 ? `${base}-900.webp` : `${base}.webp`} srcSet={[...tam, `${base}.webp ${f.ancho}w`].join(', ')}
                    sizes="(max-width: 800px) 100vw, 560px" width={f.ancho} height={f.alto} alt={f.alt[id]} loading="lazy" decoding="async" />
                </figure>
              )
            })}
          </div>
        </div>
      ))}
      <p className="vt-galeria-credito"><a href={g.web} target="_blank" rel="noopener noreferrer" dir="ltr">© {g.credito}</a></p>
    </section>
  )
}

export const MAS: Record<Id, string> = { es: 'Cómo funciona', en: 'How it works', ar: 'كيف يعمل', ru: 'Как это работает' }

const L: Record<Id, {
  todas: string; para: string; pasos: string; consejos: string; precio: string; abrir: string; cupon: string; copiar: string; copiado: string
  porque: string; porqueTexto: string; otras: string; nota: string
}> = {
  es: {
    todas: 'Todas las apps', para: 'Para qué te sirve en Kansai', pasos: 'Cómo empezar, paso a paso', consejos: 'Mis consejos', precio: 'Precio',
    abrir: 'Abrir', cupon: 'Tu código de descuento', copiar: 'Copiar', copiado: '¡Copiado!',
    porque: '¿Por qué abrirla desde mi botón?',
    porqueTexto: 'Si entras desde aquí, la app sabe que vienes de mi parte y me da una pequeña comisión. A ti no te cuesta nada más: el precio es el mismo y me ayudas a mantener esta guía gratis.',
    otras: 'Otras apps útiles', nota: 'Enlace de colaboración',
  },
  en: {
    todas: 'All apps', para: 'What it is good for in Kansai', pasos: 'How to get started, step by step', consejos: 'My tips', precio: 'Price',
    abrir: 'Open', cupon: 'Your discount code', copiar: 'Copy', copiado: 'Copied!',
    porque: 'Why open it from my button?',
    porqueTexto: 'If you come in from here, the app knows I sent you and pays me a small commission. It costs you nothing extra: same price, and you help me keep this guide free.',
    otras: 'More useful apps', nota: 'Partner link',
  },
  ar: {
    todas: 'كل التطبيقات', para: 'فيمَ يفيدك في كانساي', pasos: 'كيف تبدأ، خطوة بخطوة', consejos: 'نصائحي', precio: 'السعر',
    abrir: 'افتح', cupon: 'رمز الخصم', copiar: 'نسخ', copiado: 'تم النسخ!',
    porque: 'لماذا تفتحه من زرّي؟',
    porqueTexto: 'إذا دخلت من هنا يعرف التطبيق أنني من أرسلك ويمنحني عمولة صغيرة. لا يكلّفك ذلك شيئًا إضافيًا: السعر نفسه، وتساعدني على إبقاء هذا الدليل مجانيًا.',
    otras: 'تطبيقات مفيدة أخرى', nota: 'رابط شراكة',
  },
  ru: {
    todas: 'Все приложения', para: 'Чем полезно в Кансае', pasos: 'Как начать: шаг за шагом', consejos: 'Советы', precio: 'Цена',
    abrir: 'Открыть', cupon: 'Код на скидку', copiar: 'Скопировать', copiado: 'Скопировано!',
    porque: 'Почему лучше открыть по нашей кнопке?',
    porqueTexto: 'Если вы переходите отсюда, сервис знает, что вы от нас, и платит небольшую комиссию. Для вас цена та же, а вы помогаете сохранить этот гид бесплатным.',
    otras: 'Другие полезные приложения', nota: 'Партнёрская ссылка',
  },
}

const DIBUJO: Record<string, string> = {
  airalo: 'device-mobile', klook: 'ticket', gyg: 'compass', kkday: 'camera', trip: 'plane', agoda: 'bed', booking: 'building-skyscraper',
  welcome: 'plane-arrival', icoca: 'train', go: 'car', uber: 'steering-wheel', luup: 'scooter-electric', hello: 'bike', wise: 'credit-card',
  maps: 'map-2', traductor: 'language', radical: 'luggage',
  tiqets: 'ticket', kiwitaxi: 'car', intui: 'plane-arrival', yesim: 'device-mobile', iati: 'shield-check', airhelp: 'plane', mobal: 'device-mobile', flytographer: 'camera',
}
const Dibujo = ({ n, className }: { n: string; className?: string }) => (
  <svg className={className} aria-hidden="true"><use href={`/v7/ventajas-dibujos.svg#${n}`} /></svg>
)
function Logo({ a, className }: { a: App; className?: string }) {
  return (
    <span className={`${className ?? ''}${ICONOS_APP.has(a.clave) ? ' vt-ico-real' : ''}`} style={{ ['--marca' as string]: a.marca.fondo, ['--marca-tinta' as string]: a.marca.tinta }} aria-hidden="true">
      {ICONOS_APP.has(a.clave) ? <img src={`/v7/apps/${a.clave}.webp`} alt="" width="512" height="512" decoding="async" /> : a.marca.logo ? <svg viewBox="0 0 24 24"><path d={LOGOS[a.marca.logo]} fill="currentColor" /></svg>
        : <b dir="ltr">{(a.marca.palabra ?? a.nombre).length <= 4 ? a.marca.palabra : (a.marca.palabra ?? a.nombre).charAt(0)}</b>}
    </span>
  )
}

function Copiar({ texto, l }: { texto: string; l: (typeof L)[Id] }) {
  return (
    <button type="button" className="vt-copiar" onClick={(e) => {
      const b = e.currentTarget
      navigator.clipboard?.writeText(texto).then(() => { b.textContent = l.copiado; setTimeout(() => { b.textContent = l.copiar }, 1800) }).catch(() => window.prompt(l.copiar, texto))
    }}>{l.copiar}</button>
  )
}

export function FichaApp({ a, id, lista, wa, final }: {
  a: App; id: Id; lista: string; wa: string
  final: { finalTitulo: string; finalTexto: string; finalBoton: string }
}) {
  const l = L[id]
  const [pase, setPase] = useState(false)
  const d = DETALLE[a.clave]?.[id]
  const t = textoApp(a, id)
  const cupon = cuponDe(a)
  const href = a.codigo?.startsWith('http') ? a.codigo : a.enlace
  const colabora = esAfiliado(a)
  const flecha = id === 'ar' ? '←' : '→'
  const otras = [...APPS.filter((x) => x.cat === a.cat && x.clave !== a.clave), ...APPS.filter((x) => x.cat !== a.cat)].slice(0, 8)
  const marca = { ['--marca' as string]: a.marca.fondo, ['--marca-tinta' as string]: a.marca.tinta, ['--marca-boton' as string]: a.marca.boton ?? a.marca.tinta, ['--marca-boton-tinta' as string]: a.marca.botonTinta ?? a.marca.fondo }
  const Boton = () => (
    <a className="vt-boton" href={href} target="_blank" rel="noopener noreferrer sponsored">{l.abrir} {nombreFicha(a, id)} <span aria-hidden="true">{flecha}</span></a>
  )

  return (
    <main className="vt-ficha">
      <section className="vt-ficha-portada" style={marca}>
        <div className="vt-ficha-dentro">
          <div className="vt-ficha-texto">
            <Link to={a.cat === 'experiencias' ? `${lista}#experiencias` : lista} className="vt-ficha-volver"><span aria-hidden="true">{id === 'ar' ? '→' : '←'}</span> {a.cat === 'experiencias' ? TODAS_EXP[id] : l.todas}</Link>
            <div className="vt-ficha-marca">
              <Logo a={a} className="vt-ico vt-ico-grande" />
              <span className="vt-cat">{a.ciudad ? CIUDADES[a.ciudad][id] : CATEGORIAS[a.cat][id]}</span>
              <SelloVentaja a={a} id={id} grande />
            </div>
            <h1 dir={nombreFicha(a, id) === a.nombre ? 'ltr' : undefined}>{nombreFicha(a, id)}</h1>
            <p className="vt-que">{d?.intro ?? t.que}</p>
            {/* De un vistazo (17-11-2026): desde, duración, grupo y reserva, también en el HTML pregenerado. */}
            <Vistazo a={a} id={id} />
            <p className="vt-ventaja">{t.ventaja}</p>
            {cupon && (
              <div className="vt-cupon">
                <span>{l.cupon}</span>
                <bdi dir="ltr"><CodigoCifrado>{cupon}</CodigoCifrado></bdi>
                <Copiar texto={cupon} l={l} />
              </div>
            )}
            <div className="vt-acciones"><Boton />{colabora && <small className="vt-nota-colab">{l.nota}</small>}</div>
          </div>
          {FOTO_SOCIO[a.clave] ? (
            <div className="vt-escaparate con-foto">
              <FotoSocio {...FOTO_SOCIO[a.clave]} alt={FOTO_SOCIO[a.clave].alt[id]} className="vt-escaparate-foto" sizes="(max-width: 800px) 100vw, 480px" />
              <Logo a={a} className="vt-ico vt-ico-escaparate" />
            </div>
          ) : FOTO_EXP[a.clave] ? (
            <div className="vt-escaparate con-foto">
              <FotoZona zona={FOTO_EXP[a.clave]} lang={id} className="vt-escaparate-foto" sizes="(max-width: 800px) 100vw, 480px" />
              <Logo a={a} className="vt-ico vt-ico-escaparate" />
            </div>
          ) : ICONOS_APP.has(a.clave) ? (
            <div className="vt-escaparate" aria-hidden="true">
              <Logo a={a} className="vt-ico vt-ico-escaparate" />
            </div>
          ) : (
            <div className="vt-ficha-dibujo" aria-hidden="true">
              {ICONO_EXP[a.clave] && !DIBUJO[a.clave] ? (() => { const Ico = ICONO_EXP[a.clave]; return <Ico strokeWidth={1.3} /> })() : <Dibujo n={DIBUJO[a.clave] ?? 'sparkles'} />}
            </div>
          )}
        </div>
      </section>

      {/* «Cómo funciona con este socio» (20-11-2026): el mismo bloque que en la lista, también en el HTML pregenerado. */}
      {a.cat === 'experiencias' && (
        <div className="vt-ficha-bloque vt-ficha-acuerdo" style={marca}>
          <AcuerdoSocio a={a} id={id} nivel="h2" ficha onPase={() => setPase(true)} />
        </div>
      )}

      <GaleriaSocio clave={a.clave} id={id} marca={marca} />

      {d && (
        <>
          <section className="vt-ficha-bloque">
            <h2>{a.ciudad && !KANSAI.has(a.ciudad) ? PARA_QUIEN[id] : l.para}</h2>
            <ul className="vt-ficha-para">
              {d.para.map((x) => <li key={x}><Dibujo n="check" className="vt-ficha-check" /><span>{x}</span></li>)}
            </ul>
          </section>

          <section className="vt-ficha-bloque">
            <h2>{l.pasos}</h2>
            <ol className="vt-ficha-pasos" style={marca}>
              {d.pasos.map((x, n) => <li key={x}><span className="vt-ficha-num">{n + 1}</span><p>{x}</p></li>)}
            </ol>
            <div className="vt-ficha-cta" style={marca}><Boton /></div>
          </section>

          <section className="vt-ficha-bloque vt-ficha-dos">
            <div>
              <h2>{l.consejos}</h2>
              <ul className="vt-ficha-consejos">{d.consejos.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="vt-ficha-precio">
              <h2>{l.precio}</h2>
              <p>{d.precio}</p>
            </div>
          </section>
        </>
      )}

      <GuiaTienda clave={a.clave} nombre={nombreFicha(a, id)} id={id} wa={wa} />

      {colabora && (
        <section className="vt-ficha-bloque">
          <div className="vt-ficha-porque" style={marca}>
            <h2>{l.porque}</h2>
            <p>{l.porqueTexto}</p>
            <Boton />
          </div>
        </section>
      )}

      <section className="vt-ficha-bloque">
        <h2>{l.otras}</h2>
        <div className="vt-ficha-otras">
          {otras.map((x) => (
            <Link key={x.clave} to={`${lista}${x.clave}/`}><Logo a={x} className="vt-ico" /><span dir="ltr">{nombreFicha(x, id).replace('Google ', '')}</span></Link>
          ))}
        </div>
      </section>

      <section className="vt-final">
        <h2>{final.finalTitulo}</h2>
        <p>{final.finalTexto}</p>
        <a className="vt-wa vt-wa-grande" href={wa} target="_blank" rel="noopener noreferrer"><IconoCanal tg={wa.includes('t.me/')} /> {final.finalBoton}</a>
      </section>
      <AnimatePresence>{pase && <PaseTony id={id} socio={a} onCerrar={() => setPase(false)} />}</AnimatePresence>
    </main>
  )
}
