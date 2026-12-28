// Cabecera estática de cada página (título, descripción, foto para compartir,
// idiomas hermanos). La lee scripts/rutas-estaticas.mjs al desplegar y la
// escribe en el index.html de cada carpeta: así Google, Bing y las vistas
// previas de WhatsApp ven el título de esa página, no el de la portada, sin
// esperar a que arranque React. Usa los mismos datos que las páginas.

import { tituloFicha } from '../v7/nombreFicha'
import { PAGINAS, HERMANAS } from '../v7/contenido'
import { MONTANA } from '../v7/datosMontana'
import { OTONO } from '../v7/datosOtono'
import { GUIAS_TRANSPORTE } from '../v7/datosGuias'
import { MERCADOS_TODOS as MERCADOS } from '../v7/datosViajeros'
import { APPS, SEO_VENTAJAS, RUTA_VENTAJAS, type Lang } from '../v7/datosVentajas'
import { T_RU } from '../v7/datosVentajasDetalle'
import { descripcionFicha } from '../v7/descripcionFicha'
import { PAGINAS_ITIN, SEO_ITIN } from '../v7/seoItin'
import type { ItinPaginaId } from '../v7/seoItin'
import { CIUDADES_LARION, CIUDADES_TONY, descripcionSeo, tituloSeo } from '../v8/ciudades'

export interface Cabecera {
  titulo: string
  descripcion: string
  imagen: string // ruta absoluta en el sitio (/v8/og/...)
  lang: string
  dir: 'ltr' | 'rtl'
  alternos: [string, string][] // [hreflang, ruta]
}

const dirDe = (l: string) => (l === 'ar' ? 'rtl' : 'ltr') as 'ltr' | 'rtl'
const sinBarras = (r: string) => r.replace(/^\/+|\/+$/g, '')

export function cabeceras(): Record<string, Cabecera> {
  const todas: Record<string, Cabecera> = {}

  // Páginas de idioma (Tony es/en/ar, Larion ru/larion).
  for (const p of Object.values(PAGINAS)) {
    todas[sinBarras(p.ruta)] = {
      titulo: p.seo.titulo, descripcion: p.seo.descripcion, imagen: `/v8/og/${p.id}.jpg`, lang: p.lang, dir: dirDe(p.lang),
      alternos: HERMANAS[p.guia].map((h) => [PAGINAS[h.id].lang, PAGINAS[h.id].ruta]),
    }
  }

  // Montaña.
  const montes = Object.values(MONTANA)
  for (const m of montes) {
    todas[sinBarras(m.ruta)] = {
      titulo: m.seo.titulo, descripcion: m.seo.descripcion, imagen: '/v8/og/montana.jpg', lang: m.lang, dir: dirDe(m.lang),
      alternos: montes.map((x) => [x.lang, x.ruta]),
    }
  }

  // Temporadas: otoño (momiji) y primavera (sakura) en Kioto; hreflang entre las de la misma.
  const otonos = Object.values(OTONO)
  for (const o of otonos) {
    todas[sinBarras(o.ruta)] = {
      titulo: o.seo.titulo, descripcion: o.seo.descripcion, imagen: '/v8/og/kyoto.jpg', lang: o.lang, dir: dirDe(o.lang),
      alternos: otonos.filter((x) => x.temporada === o.temporada).map((x) => [x.lang, x.ruta]),
    }
  }

  // Páginas por país de origen: cada una para un público, sin hermanas.
  for (const m of Object.values(MERCADOS)) {
    todas[sinBarras(m.ruta)] = { ...m.seo, imagen: `/v8/og/${m.lang}.jpg`, lang: m.lang, dir: dirDe(m.lang), alternos: [] }
  }

  // Guías prácticas (Osaka → Kioto, aeropuerto de Kansai): hreflang solo entre las de su grupo.
  const guias = Object.values(GUIAS_TRANSPORTE)
  for (const g of guias) {
    todas[sinBarras(g.ruta)] = {
      titulo: g.seo.titulo, descripcion: g.seo.descripcion, imagen: g.og, lang: g.lang, dir: 'ltr',
      alternos: guias.filter((x) => x.grupo === g.grupo).map((x) => [x.lang, x.ruta]),
    }
  }

  // El día, hora a hora.
  for (const [id, pg] of Object.entries(PAGINAS_ITIN) as [ItinPaginaId, (typeof PAGINAS_ITIN)[ItinPaginaId]][]) {
    const hermanas = Object.values(PAGINAS_ITIN).filter((x) => x.guia === pg.guia)
    todas[sinBarras(pg.ruta)] = {
      titulo: SEO_ITIN[id].titulo, descripcion: SEO_ITIN[id].descripcion, imagen: '/v8/og/rutas.jpg', lang: pg.lang, dir: dirDe(pg.lang),
      alternos: hermanas.map((x) => [x.lang, x.ruta]),
    }
  }

  // Ciudades (v8).
  const prefijos = [
    { p: 'es', lang: 'es', guia: 'tony' }, { p: 'en', lang: 'en', guia: 'tony' }, { p: 'ar', lang: 'ar', guia: 'tony' },
    { p: 'ru', lang: 'ru', guia: 'larion' }, { p: 'larion', lang: 'en', guia: 'larion' },
  ] as const
  for (const { p, lang, guia } of prefijos) {
    const lista = guia === 'larion' ? CIUDADES_LARION : CIUDADES_TONY
    const hermanos = prefijos.filter((x) => x.guia === guia)
    for (const id of lista) {
      todas[`${p}/${id}`] = {
        titulo: tituloSeo(id, lang, guia),
        // Lo que se busca (guía, idioma, ciudad), tres zonas, recogida, grupo y
        // precio desde: el lema poético no decía nada de eso (análisis IA, A09).
        descripcion: descripcionSeo(id, lang, guia),
        imagen: `/v8/og/${id}.jpg`, lang, dir: dirDe(lang),
        alternos: hermanos.map((h) => [h.lang, `/${h.p}/${id}/`]),
      }
    }
  }
  // Ventajas: la lista y la ficha de cada app, en los cuatro idiomas.
  const idiomasV = Object.keys(RUTA_VENTAJAS) as Lang[]
  for (const l of idiomasV) {
    todas[sinBarras(RUTA_VENTAJAS[l])] = {
      titulo: SEO_VENTAJAS[l].titulo, descripcion: SEO_VENTAJAS[l].descripcion, imagen: `/v8/og/${l}.jpg`, lang: l, dir: dirDe(l),
      alternos: idiomasV.map((x) => [x, RUTA_VENTAJAS[x]]),
    }
    for (const a of APPS) {
      // El ruso de las fichas vive en T_RU (datosVentajasDetalle.ts), igual que en FichaVentaja.textoApp.
      const t = (a.t as Record<string, { que: string } | undefined>)[l] ?? (l === 'ru' ? T_RU[a.clave] : undefined) ?? a.t.en
      todas[sinBarras(`${RUTA_VENTAJAS[l]}${a.clave}`)] = {
        titulo: tituloFicha(a, l, SEO_VENTAJAS[l].titulo), descripcion: descripcionFicha(a.clave, l, t.que), imagen: `/v8/og/${l}.jpg`, lang: l, dir: dirDe(l),
        alternos: idiomasV.map((x) => [x, `${RUTA_VENTAJAS[x]}${a.clave}/`]),
      }
    }
  }

  // Páginas legales: cada una con su título (antes todas heredaban el de la
  // portada y Google las veía duplicadas). Están en inglés y cambian con ?lang.
  const LEGALES: [string, string, string][] = [
    ['privacy', 'Privacy Policy', 'How Tony Kansai Guide handles your personal data: what we collect, why, how long we keep it and your rights.'],
    ['terms', 'Terms and Conditions', 'Terms for booking a private tour with Tony Kansai Guide: prices per group, payment, cancellation and responsibilities.'],
    ['cookies', 'Cookie Policy', 'Which cookies tonykansaiguide.com uses, what they do and how to accept, decline or delete them.'],
    ['safety', 'Safety on Tour', 'How we keep private tours in Kansai safe: emergencies, health, weather, hiking and useful numbers in Japan.'],
    ['legal', 'Legal Notice', 'Legal notice of Tony Kansai Guide, a private tour guide service in Kansai, Japan: owner, contact and conditions of use.'],
    ['accessibility', 'Accessibility', 'Accessibility statement for tonykansaiguide.com: what we support, known limits and how to report a problem.'],
  ]
  for (const [ruta, titulo, descripcion] of LEGALES) {
    todas[ruta] = { titulo: `${titulo} | Tony Kansai Guide`, descripcion, imagen: '/v8/og/es.jpg', lang: 'en', dir: 'ltr', alternos: [] }
  }
  return todas
}
