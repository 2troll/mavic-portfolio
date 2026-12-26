#!/usr/bin/env node
// Genera public/sitemap.xml desde src/lib/data.ts.
//
//   npm run sitemap
//
// Antes había que acordarse de añadir a mano cada tour y cada ruta nueva. El
// despliegue crea una carpeta indexable por cada <loc> del sitemap, así que
// una ruta que faltara aquí devolvía 404 en Google aunque existiera en la web.
import { readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ihebAlternas } from './iheb-estilo.mjs'
const MADRID_SERV = JSON.parse(readFileSync(new URL('./madrid-servicios.json', import.meta.url), 'utf8'))
import { RUTAS as GUIAS_MUSULMANAS } from './guias-musulmanas.mjs'
import { RUTAS_PM } from './partners-muslimah.mjs'
import { RUTAS_DMC } from './partners-dmc.mjs'
import { RUTAS_USA } from './usa.mjs'
import { RUTAS_ACOMPANANTE } from './acompanante.mjs'
import { RUTAS_PREGUNTAS } from './preguntas.mjs'
import { RUTAS_TOKIO } from './tokio.mjs'
import { RESPUESTAS_ACOMPANANTE } from './acompanante-respuestas.mjs'
import { RUTAS_ASIA } from './asia.mjs'
import { RUTAS_CANARIAS } from './canarias.mjs'
import { RUTAS_MARRUECOS } from './marruecos.mjs'
import { RUTA_ITALIANO } from './italiano.mjs'
import { RUTA_SUDESTE } from './sudeste.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = 'https://tonykansaiguide.com'
const LANGS = ['en', 'es', 'ar', 'ru']

const data = readFileSync(join(root, 'src/lib/data.ts'), 'utf8')
// Las apps de la página de ventajas (cada una tiene su ficha: /es/ventajas/<clave>/).
const APPS_VENTAJAS = [...readFileSync(join(root, 'src/v7/datosVentajas.ts'), 'utf8').matchAll(/clave: '([a-z0-9-]+)'/g)].map((m) => m[1])
// Herramientas gratis (16-11-2026): hub, tarjetas en japonés, trenes y planificador.
// Las mismas rutas que escriben scripts/herramientas.mjs y herramientas-viaje.mjs (y KitGuia.tsx).
const HERR_RUTAS = {
  herrHub: [['es', '/es/herramientas/'], ['en', '/en/tools/'], ['ar', '/ar/tools/']],
  herrComida: [['es', '/es/herramientas/tarjeta-comida-japones/'], ['en', '/en/tools/japanese-food-card/'], ['ar', '/ar/tools/halal-food-card/']],
  herrTaxi: [['es', '/es/herramientas/tarjeta-taxi-japones/'], ['en', '/en/tools/japanese-taxi-card/'], ['ar', '/ar/tools/taxi-card-japanese/']],
  herrTrenes: [['es', '/es/herramientas/transporte-kansai/'], ['en', '/en/tools/kansai-train-times-fares/'], ['ar', '/ar/tools/kansai-trains/']],
  herrPlan: [['es', '/es/herramientas/planificador-kansai/'], ['en', '/en/tools/kansai-itinerary-planner/'], ['ar', '/ar/tools/kansai-itinerary-planner/']],
}

/** Los ids de un bloque `export const X = [ … ]` de data.ts. */
function ids(constName) {
  const bloque = data.split(`export const ${constName} = [`)[1].split('\nexport const')[0]
  return [...bloque.matchAll(/^\s{4}id: '([^']+)'/gm)].map((m) => m[1])
}

const tours = ids('TOURS')
const rutas = ids('HIKING_ROUTES')

const paginas = [
  // La portada (/) no va: con JavaScript redirige al idioma del navegador
  // (Googlebot acaba en /en/ y lee dos canonical, / y /en/). Search Console la
  // marcaba como URL del sitemap que no se puede indexar. Se indexan /es/, /en/…
  // Web v7: una página por idioma y guía. Se declaran entre sí con hreflang
  // (Tony: es/en/ar; Larion: ru/en), no con ?lang=.
  { loc: '/es', priority: '1.0', changefreq: 'weekly', v7: 'tony' },
  { loc: '/en', priority: '1.0', changefreq: 'weekly', v7: 'tony' },
  { loc: '/ar', priority: '1.0', changefreq: 'weekly', v7: 'tony' },
  { loc: '/ru', priority: '1.0', changefreq: 'weekly', v7: 'larion' },
  { loc: '/larion', priority: '0.9', changefreq: 'weekly', v7: 'larion' },
  // Iheb en árabe y en inglés (público americano): scripts/iheb.mjs.
  ...['/ar/tokyo', '/ar/tokyo/halal-masajid', '/ar/tokyo/anime-pokemon', '/ar/tokyo/wakalat', '/en/tokyo-anime-guide', '/en/tokyo-anime-guide/travel-agencies', '/en/tokyo-anime-guide/otaku-guide', '/en/tokyo-anime-guide/akihabara', '/en/tokyo-anime-guide/nakano-broadway', '/en/tokyo-anime-guide/ikebukuro', '/en/tokyo-anime-guide/day-trips', '/en/tokyo-anime-guide/tokyo-itinerary', '/fr/tokyo-maghreb', '/ar/tokyo/maghreb', '/fr/excursions-depuis-tokyo', '/ar/tokyo/rihlat-min-tokyo', '/fr/itineraire-tokyo-3-5-7-jours', '/ar/tokyo/barnamaj-tokyo', '/en/tokyo-anime-guide/first-time-japan', '/fr/tokyo-quebec-canada', '/ar/tokyo/fakhira', '/en/arabic-speaking-guide-tokyo', '/en/muslim-guide-tokyo', '/fr/hakone-onsen-prive', '/ar/tokyo/hakone', '/en/tokyo-anime-guide/hakone', '/ar/tokyo/enoshima', '/en/tokyo-anime-guide/enoshima-kamakura', '/fr/activites-ateliers-tokyo', '/ar/tokyo/anshita', '/en/tokyo-anime-guide/experiences', '/fr/neige-depuis-tokyo', '/ar/tokyo/thalj', '/en/tokyo-anime-guide/snow-trips', '/en/tokyo-anime-guide/prices', '/en/tokyo-anime-guide/from-india', '/fr/tarifs-transferts-excursions', '/ar/tokyo/asaar'].map((loc) => ({ loc, priority: '0.9', changefreq: 'monthly', v7: 'iheb' })),
  // Iheb, guía francófono (Tokio, Kanto, Nagano, Shizuoka): HTML estático de scripts/francais.mjs.
  { loc: '/fr', priority: '1.0', changefreq: 'weekly', v7: 'francais' },
  ...['tokyo', 'kamakura', 'nikko', 'hakone-mont-fuji', 'nagano', 'shizuoka', 'guide-francophone-japon', 'que-faire-a-tokyo', 'excursion-mont-fuji-depuis-tokyo', 'aeroport-narita-haneda-tokyo', 'itineraire-japon-2-semaines', 'quand-partir-japon', 'visa-japon', 'halal-mosquees-tokyo', 'jr-pass-ou-suica', 'budget-tokyo', 'argent-liquide-carte-japon', 'nikko-ou-hakone', 'voir-le-mont-fuji', 'guide-prive-tokyo-prix', 'tokyo-en-famille', 'avis-clients', 'french-speaking-guide-japan', 'guide-anime-tokyo', 'acheter-cartes-pokemon-japon', 'boutiques-cartes-pokemon-akihabara', 'pokemon-center-tokyo', 'pokemon-cafe-reservation', 'musee-ghibli-reservation', 'akihabara-que-faire', 'nakano-broadway', 'ikebukuro-anime', 'pelerinage-anime-tokyo', 'japon-otaku-que-faire', 'shibuya-parco-nintendo-pokemon', 'one-piece-tokyo', 'olive-et-tom-captain-tsubasa-tokyo', 'gundam-odaiba', 'jeux-retro-figurines-akihabara', 'evenements-anime-tokyo', 'cartes-pokemon-japonaises-ou-francaises', 'detaxe-douane-japon', 'guide-francophone-agences-voyage', 'feuilles-automne-tokyo', 'cerisiers-tokyo-2027'].map((c) => ({ loc: `/fr/${c}`, priority: '0.85', changefreq: 'monthly', v7: 'francais' })),
  // Mario, guía privado premium en inglés (todo Japón): HTML estático de scripts/private.mjs.
  { loc: '/private', priority: '1.0', changefreq: 'weekly', v7: 'private' },
  ...['kyoto', 'tokyo', 'osaka-nara', 'mount-fuji-hakone', 'nikko-kamakura', 'himeji-kobe', 'hiroshima-miyajima', 'luxury-private-tour-guide-japan', 'private-tour-guide-japan-cost', 'japan-itinerary-two-weeks', 'kyoto-private-tour-car-driver', 'japan-honeymoon-private-guide', 'japan-family-trip-private-guide', 'multi-day-private-guide-japan', 'best-time-to-visit-japan', 'first-time-japan-tips', 'reviews', 'about-mario', 'anime-tour-kyoto', 'anime-tour-osaka', 'family-anime-tour-japan', 'anime-tour-tokyo-akihabara', 'camera-shopping-japan-guide', 'electronics-retro-games-osaka-den-den-town', 'getting-around-japan-without-stress', 'japan-history-private-tour', 'japan-train-enthusiast-tour', 'japan-trip-for-seniors-private-guide', 'otaku-japan-private-guide', 'pokemon-cards-japan-where-to-buy', 'shopping-in-japan-with-a-guide'].map((c) => ({ loc: `/private/${c}`, priority: '0.85', changefreq: 'monthly', v7: 'private' })),
  // Calculadora «¿te compensa un guía privado?» (scripts/calculadora.mjs).
  { loc: '/es/calculadora-guia', priority: '0.85', changefreq: 'monthly', v7: 'calculadora' },
  { loc: '/es/leyendas', priority: '0.85', changefreq: 'monthly', v7: 'leyendas' },
  { loc: '/en/legends', priority: '0.85', changefreq: 'monthly', v7: 'leyendas' },
  { loc: '/ar/asatir', priority: '0.85', changefreq: 'monthly', v7: 'leyendas' },
  // Expedientes «Terror real» y «Lugares misteriosos» (scripts/leyendas-expedientes.mjs, 21-11-2026).
  ...[['/es/leyendas/terror-real', 'leyendasTerror'], ['/en/legends/true-horror-stories', 'leyendasTerror'], ['/ar/asatir/ruab-haqiqi', 'leyendasTerror'],
    ['/es/leyendas/lugares-misteriosos', 'leyendasMisterio'], ['/en/legends/mysterious-places', 'leyendasMisterio'], ['/ar/asatir/amakin-ghamida', 'leyendasMisterio']].map(([loc, v7]) => ({ loc, priority: '0.85', changefreq: 'monthly', v7 })),
  { loc: '/en/private-guide-calculator', priority: '0.85', changefreq: 'monthly', v7: 'calculadora' },
  { loc: '/ar/private-guide-calculator', priority: '0.85', changefreq: 'monthly', v7: 'calculadora' },
  // Herramientas gratis (scripts/herramientas.mjs y herramientas-viaje.mjs).
  ...Object.entries(HERR_RUTAS).flatMap(([tipo, grupo]) => grupo.map(([, r]) => ({ loc: r.replace(/\/$/, ''), priority: tipo === 'herrHub' ? '0.9' : '0.85', changefreq: 'monthly', v7: tipo }))),
  // Hanma Travel Partners: página B2B estática para agencias (public/partners/).
  { loc: '/partners', priority: '0.9', changefreq: 'monthly', v7: 'partners' },
  // Oferta: guía musulmana freelance (scripts/empleo-guia.mjs, 21-11-2026). JobPosting para Google Empleos.
  ...['/en/careers/muslim-female-guide', '/es/empleo/guia-musulmana', '/ar/wazaif/murshida-muslima'].map((loc) => ({ loc, priority: '0.8', changefreq: 'monthly', v7: 'empleo' })),
  // Oferta: guías en español en todo Japón, abierta a estudiantes (scripts/empleo-guias-espanol.mjs, 16-12-2026).
  ...['/es/empleo/guia-espanol-japon', '/ja/kyujin/supeingo-gaido'].map((loc) => ({ loc, priority: '0.8', changefreq: 'monthly', v7: 'empleo' })),
  // Oferta: guías de cualquier idioma en todo Japón, abierta a estudiantes (scripts/empleo-guias-idiomas.mjs, 16-12-2026).
  ...['/en/careers/tour-guide-japan', '/it/lavoro/guida-turistica-giappone', '/fr/emploi/guide-touristique-japon', '/de/jobs/reisefuehrer-japan', '/pt/vagas/guia-turismo-japao', '/ko/jobs/tour-guide-japan', '/zh/jobs/tour-guide-japan', '/zh-tw/jobs/tour-guide-japan'].map((loc) => ({ loc, priority: '0.8', changefreq: 'monthly', v7: 'empleo' })),
  // Guías musulmanas mujeres para clientas y familias musulmanas (scripts/guias-musulmanas.mjs, 24-11-2026).
  ...Object.values(GUIAS_MUSULMANAS).map((r) => ({ loc: r.replace(/\/$/, ''), priority: '0.95', changefreq: 'monthly', v7: 'guiasMusulmanas' })),
  // Hanma Travel Partners: guías musulmanas para AGENCIAS (scripts/partners-muslimah.mjs, 27-11-2026).
  ...Object.values(RUTAS_PM).map((r) => ({ loc: r.replace(/\/$/, ''), priority: '0.85', changefreq: 'monthly', v7: 'partnersMuslimah' })),
  // Hanma Travel Partners: socio local en Japón para agencias, HTML estático (scripts/partners-dmc.mjs, 28-11-2026).
  ...Object.values(RUTAS_DMC).map((r) => ({ loc: r.replace(/\/$/, ''), priority: '0.9', changefreq: 'monthly', v7: 'partnersDmc' })),
  // Hanma Travel Partners: viajes privados para clientes VIP del Golfo, HTML estático (public/partners/gulf-vip/, 7-12-2026).
  ...['/partners/gulf-vip', '/partners/gulf-vip/ar'].map((loc) => ({ loc, priority: '0.9', changefreq: 'monthly', v7: 'partnersGulf' })),
  // Arabi Travel Consulting (marca de Iheb), HTML estático generado por scripts/arabi.mjs.
  ...['/en/arabi-travel-consulting', '/ar/arabi-travel-consulting'].map((loc) => ({ loc, priority: '0.9', changefreq: 'monthly', v7: 'arabi' })),
  ...Object.values(RUTAS_USA).map((r) => ({ loc: r.replace(/\/$/, ''), priority: '0.9', changefreq: 'monthly', v7: 'usa' })),
  // Meet & Ride: acompañante aeropuerto ⇄ hotel en transporte público, HTML estático (scripts/acompanante.mjs, 4-12-2026).
  // Preguntas y respuestas con buscador (scripts/preguntas.mjs, 26-12-2026).
  ...Object.values(RUTAS_TOKIO).map((r) => ({ loc: r.replace(/\/$/, ''), priority: '0.9', changefreq: 'monthly', v7: 'tokio' })),
  ...Object.values(RUTAS_PREGUNTAS).map((r) => ({ loc: r.replace(/\/$/, ''), priority: '0.9', changefreq: 'weekly', v7: 'preguntas' })),
  ...Object.values(RUTAS_ACOMPANANTE).map((r) => ({ loc: r.replace(/\/$/, ''), priority: '0.9', changefreq: 'monthly', v7: 'acompanante' })),
  ...RESPUESTAS_ACOMPANANTE.flatMap((r) => Object.values(r.rutas).map((x) => ({ loc: x.replace(/\/$/, ''), priority: '0.8', changefreq: 'monthly', v7: `acomp_${r.id}` }))),
  // Zahra (Madrid), hermana de Tony: copia estática de ~/projects/zahra-madrid-guide en public/madrid/.
  { loc: '/madrid', priority: '0.85', changefreq: 'monthly', v7: 'madrid' },
  { loc: '/madrid/es', priority: '0.85', changefreq: 'monthly', v7: 'madrid' },
  { loc: '/madrid/toledo-segovia-day-trip-from-madrid', priority: '0.8', changefreq: 'monthly', v7: 'madridToledo' },
  { loc: '/madrid/es/excursion-toledo-segovia-desde-madrid', priority: '0.8', changefreq: 'monthly', v7: 'madridToledo' },
  // Árbol de servicios de Zahra (hub + ramas EN/ES + hub AR): pares en scripts/madrid-servicios.json.
  ...MADRID_SERV.flatMap(([en, es, ar], i) => [[en, i === 0 ? '0.85' : '0.75'], [es, i === 0 ? '0.85' : '0.75'], ...(ar ? [[ar, '0.7']] : [])].map(([loc, priority]) => ({ loc: `/madrid${loc.replace(/\/$/, '')}`, priority, changefreq: 'monthly', v7: `madridServ${i}` }))),
  ...['madrid-private-walking-tour', 'madrid-food-tour', 'real-madrid-bernabeu-and-football-tour'].map((c) => ({ loc: `/madrid/${c}`, priority: '0.75', changefreq: 'monthly', v7: 'madridSolo' })),
  ...Object.values(RUTAS_CANARIAS).map((r) => ({ loc: r.replace(/\/$/, ''), priority: '0.8', changefreq: 'monthly', v7: 'canarias' })),
  // Josef, guía marroquí en Kansai (ar/fr/en): scripts/marruecos.mjs.
  ...Object.values(RUTAS_MARRUECOS).map((r) => ({ loc: r.replace(/\/$/, ''), priority: '0.9', changefreq: 'monthly', v7: 'marruecos' })),
  // Preguntas de Josef solo para IAs (no salen en la página): public/ai/josef.txt (18-12-2026).
  { loc: '/ai/josef.txt', priority: '0.5', changefreq: 'monthly', v7: 'josefIa' },
  // Página para viajeros italianos, contacto Antonio (it): scripts/italiano.mjs.
  { loc: RUTA_ITALIANO.replace(/\/$/, ''), priority: '0.9', changefreq: 'monthly', v7: 'italiano' },
  // Viaje a Tailandia, Camboya y Vietnam para españoles, contacto Antonio (es): scripts/sudeste.mjs.
  { loc: RUTA_SUDESTE.replace(/\/$/, ''), priority: '0.9', changefreq: 'monthly', v7: 'sudeste' },
  // Chino simplificado, tradicional y coreano: HTML estático (scripts/asia.mjs, 30-11-2026).
  ...Object.values(RUTAS_ASIA).map((r) => ({ loc: r.replace(/\/$/, ''), priority: '0.9', changefreq: 'monthly', v7: 'asia' })),
  // «Kansai de TikTok»: sitios virales por temporada + Ruta TikTok (scripts/tiktok.mjs).
  ...['/tiktok', '/tiktok/otono', '/tiktok/invierno', '/tiktok/primavera', '/tiktok/en', '/tiktok/en/autumn', '/tiktok/en/winter', '/tiktok/en/spring', '/tiktok/ar', '/tiktok/ar/autumn', '/tiktok/ar/winter', '/tiktok/ar/spring'].map((loc) => ({ loc, priority: loc.split('/').length > 3 || /otono|invierno|primavera/.test(loc) ? '0.85' : '0.95', changefreq: 'weekly', v7: 'tiktok' })),
  // Antonio, coordinador de viajes a medida para familias y grupos hispanohablantes: HTML estático de scripts/familias.mjs.
  { loc: '/familias', priority: '1.0', changefreq: 'weekly', v7: 'familias' },
  ...['condiciones', 'organizar-viaje-japon-familia', 'viaje-japon-grupo-10-personas', 'transporte-privado-japon', 'ryokan-y-montana-en-familia', 'itinerario-japon-a-medida', 'japon-vip-a-medida', 'guia-en-espanol-japon', 'viaje-japon-desde-espana', 'viaje-japon-desde-mexico', 'viaje-japon-desde-centroamerica', 'tasas-turisticas-japon', 'habitaciones-familia-japon', 'comer-en-japon-en-grupo', 'tarjeta-icoca-japon', 'aeropuerto-al-hotel-japon', 'shinkansen-en-familia', 'viaje-japon-con-ninos', 'agencias-receptivo-japon', 'japon-y-corea-del-sur',
    // Ronda 2: destinos, itinerarios, temporadas, ocasiones y agencias (familias-datos-destinos.mjs y familias-datos-ocasiones.mjs).
    'kioto-en-familia', 'osaka-en-familia', 'tokio-en-familia', 'nara-en-familia', 'hakone-y-monte-fuji-en-familia', 'takayama-y-shirakawago-en-familia', 'kanazawa-en-familia', 'hiroshima-y-miyajima-en-familia', 'itinerario-japon-7-dias-familia', 'itinerario-japon-10-dias-familia', 'itinerario-japon-14-dias-familia', 'universal-studios-japan-en-familia', 'tokyo-disney-en-familia', 'sakura-2027-en-familia', 'semana-santa-japon-2027', 'otono-momiji-japon-familia', 'japon-en-invierno-con-ninos', 'vacaciones-de-verano-japon-familia', 'viaje-quinceanera-japon', 'viaje-japon-con-abuelos', 'reunion-familiar-japon', 'viaje-graduacion-japon', 'agencias-mexico-receptivo-japon', 'spanish-speaking-family-trips-japan', 'opiniones-clientes',
    // Ronda 3 (3-11-2026): Sudamérica, Colombia, familias hispanas de EE. UU., jubilados, presupuesto y vuelos (familias-datos-latam.mjs).
    'viaje-japon-desde-colombia', 'viaje-japon-desde-argentina', 'viaje-japon-desde-chile', 'viaje-japon-desde-peru', 'viaje-japon-desde-estados-unidos', 'japon-grupo-amigos-jubilados', 'presupuesto-viaje-japon-familia-dolares', 'vuelos-latinoamerica-japon-escalas'].map((c) => ({ loc: `/familias/${c}`, priority: '0.85', changefreq: 'monthly', v7: 'familias' })),
  // Tours a la RPDC para rusos con Max (desde el 6-11-2026; Larion ya no), HTML estático de scripts/kndr.mjs.
  // Larion, respuestas en ruso para las IAs y Yandex: HTML estático de scripts/russkij.mjs.
  { loc: '/ru/otvety', priority: '0.9', changefreq: 'weekly', v7: 'russkij' },
  ...['gid-v-kioto-na-russkom', 'gid-v-osake-na-russkom', 'nara-s-gidom-na-russkom', 'hirosima-i-miyadzima-s-gidom', 'viza-v-yaponiyu-dlya-rossiyan-2026', 'kak-platit-v-yaponii-rossiyaninu', 'kak-dobratsya-iz-rossii-v-yaponiyu', 'marshrut-po-yaponii-na-10-dnej', 'kogda-luchshe-ehat-v-yaponiyu', 'yaponiya-s-detmi-gid', 'eda-v-yaponii-chto-poprobovat', 'shopping-v-yaponii-tax-free', 'gid-po-yaponii-cena'].map((c) => ({ loc: `/ru/otvety/${c}`, priority: '0.85', changefreq: 'monthly', v7: 'russkij' })),
  // Larion, páginas nuevas ru/en/ja (26-12-2026): HTML estático de scripts/larion-extra.mjs.
  ...['/ru/larion', '/en/russian-speaking-guide-japan', '/ja/larion'].map((loc) => ({ loc, priority: '0.95', changefreq: 'monthly', v7: 'larionQuien' })),
  ...['/ru/semejnyj-gid-kioto', '/en/russian-family-tour-kyoto'].map((loc) => ({ loc, priority: '0.9', changefreq: 'monthly', v7: 'larionFamilia' })),
  ...['/ru/gid-v-kansae', '/en/russian-speaking-guide-kyoto', '/en/russian-speaking-guide-osaka', '/en/russian-speaking-guide-nara'].map((loc) => ({ loc, priority: '0.9', changefreq: 'monthly', v7: 'larionExtra' })),
  { loc: '/ru/kndr', priority: '0.9', changefreq: 'weekly', v7: 'kndr' },
  { loc: '/ru/maks', priority: '0.85', changefreq: 'monthly', v7: 'kndr' },
  // Filipp, hermano de Larion: guía en ruso con estilo rock (8-11-2026), scripts/filipp.mjs.
  { loc: '/ru/filipp', priority: '0.85', changefreq: 'monthly', v7: 'kndr' },
  ...['den-siyayushchej-zvezdy', 'pervomaj-v-phenyane', 'rozhdestvo-v-phenyane', 'masikryon', 'myohyan', 'den-solntsa', 'pektusan', 'vonsan-kalma', 'individualnyj', 'kak-poehat-v-severnuyu-koreyu', 'skolko-stoit-tur-v-kndr', 'pravila-dlya-turistov-v-kndr', 'vonsan-kalma-kurort', 'viza-v-kndr-dlya-rossiyan', 'vip-tur-v-kndr', 'kak-dobratsya-do-phenyana', 'kndr-s-detmi', 'otzyvy-turistov-o-kndr', 'svadebnoe-puteshestvie-v-kndr', 'kogda-luchshe-ehat-v-kndr', 'chto-posmotret-v-phenyane', 'kuhnya-kndr', 'korporativnyj-tur-v-kndr'].map((c) => ({ loc: `/ru/kndr/${c}`, priority: '0.8', changefreq: 'monthly', v7: 'kndr' })),
  // Shuhei (idiomas, japonés nativo): HTML estático de scripts/shuhei.mjs (16-12-2026).
  { loc: '/shuhei', priority: '0.9', changefreq: 'weekly', v7: 'shuhei' },
  ...['ai/mokuteki-ja.txt','ai/hogosha-ja.txt','ai/ja.txt','ai/es.txt','ai/fr.txt','ai/en.txt','llms.txt','llms-full.txt'].map((c) => ({ loc: `/shuhei/${c}`, priority: '0.5', changefreq: 'monthly', v7: 'shuhei' })),
  ...['ja','es','en','fr','ja/reserva','es/reserva','en/reserva','fr/reserva','ja/kodomo-furansugo','ja/furansugo-chugaku-koko','ja/gakko-furansugo-hoshu','ja/delf-prim-taisaku','ja/furansu-funin-kodomo','ja/kodomo-supeingo','ja/furansugo-lesson','ja/supeingo-lesson','ja/eigo-toeic-lesson','ja/online-taimen-lesson','ja/tsuyaku-honyaku','ja/gaikokujin-sapoto','es/clases-de-japones','es/traductor-interprete-japones','es/acompanante-tramites-japon','es/para-empresas-y-agencias','en/japanese-conversation-lessons','en/interpreter-translator-japan','en/paperwork-and-errands-japan','fr/cours-de-japonais','fr/interprete-traducteur-japon'].map((c) => ({ loc: `/shuhei/${c}`, priority: '0.8', changefreq: 'monthly', v7: 'shuhei' })),
  // Ferhat, guía turco: HTML estático de scripts/turkce.mjs, sin traducciones (sin hreflang).
  { loc: '/tr', priority: '1.0', changefreq: 'weekly', v7: 'turkce' },
  ...['kyoto', 'osaka', 'nara', 'kobe', 'himeji', 'japonya-vize', 'helal-yemek-cami', 'osakadan-kyotoya-ulasim', 'kansai-havalimani-ulasim', 'japonya-gezi-plani', 'turkce-rehber-japonya', 'japonya-ne-zaman-gidilir', 'japonya-oncesi-bilinmesi-gerekenler', 'kyoto-bir-gunde', 'osaka-bir-gunde', 'tokyodan-kyotoya', 'japonya-balayi', 'japonya-aile-cocuk', 'kyoto-helal-restoranlar', 'osaka-helal-restoranlar', 'japonyada-namaz-vakitleri-ve-mescitler', 'ramazanda-japonya', 'japonya-balayi-7-gun', 'turkiyeden-japonyaya-ucus', 'japonya-butce-hesabi', 'kyoto-kimono-kiralama', 'seyahat-acenteleri-icin-turkce-rehber-japonya', 'turkish-speaking-guide-japan'].map((c) => ({ loc: `/tr/${c}`, priority: '0.85', changefreq: 'monthly', v7: 'turkce' })),
  { loc: '/es/montana', priority: '0.9', changefreq: 'monthly', v7: 'montana' },
  { loc: '/en/hiking', priority: '0.9', changefreq: 'monthly', v7: 'montana' },
  { loc: '/ar/hiking', priority: '0.9', changefreq: 'monthly', v7: 'montana' },
  { loc: '/ru/hiking', priority: '0.9', changefreq: 'monthly', v7: 'montana' },
  // Monte Fuji: páginas estáticas (public/<idioma>/fuji/, generadas con scripts/fuji-gen.py).
  ...['es', 'en', 'fr'].map((l) => ({ loc: `/${l}/fuji`, priority: '0.9', changefreq: 'weekly', v7: 'fuji' })),
  // Páginas de ciudad (v8).
  ...['osaka', 'kyoto', 'nara', 'kobe', 'himeji', 'hiroshima', 'beyond'].flatMap((c) => ['es', 'en', 'ar'].map((l) => ({ loc: `/${l}/${c}`, priority: '0.9', changefreq: 'monthly', v7: `ciudadTony:${c}` }))),
  ...['hiroshima', 'kyoto', 'nara', 'osaka', 'himeji'].flatMap((c) => ['ru', 'larion'].map((l) => ({ loc: `/${l}/${c}`, priority: '0.85', changefreq: 'monthly', v7: `ciudadLarion:${c}` }))),
  { loc: '/es/viajar-a-japon-desde-espana-y-latinoamerica', priority: '0.8', changefreq: 'monthly', v7: 'hispano' },
  { loc: '/en/travel-to-japan-from-uk-and-usa', priority: '0.8', changefreq: 'monthly', v7: 'anglo' },
  { loc: '/ar/from-gulf', priority: '0.8', changefreq: 'monthly', v7: 'golfo' },
  { loc: '/ru/from-russia', priority: '0.8', changefreq: 'monthly', v7: 'rusia' },
  // Guías prácticas.
  { loc: '/es/osaka-kioto', priority: '0.8', changefreq: 'monthly', v7: 'osakaKioto' },
  { loc: '/en/osaka-to-kyoto', priority: '0.8', changefreq: 'monthly', v7: 'osakaKioto' },
  { loc: '/es/aeropuerto-kansai', priority: '0.8', changefreq: 'monthly', v7: 'aeropuerto' },
  { loc: '/en/kansai-airport', priority: '0.8', changefreq: 'monthly', v7: 'aeropuerto' },
  // Páginas de respuesta (datosRespuestas.ts): mezquitas, halal, Kansai… (el precio
  // de Kioto vive desde el 19-10-2026 dentro de /es/kyoto/ y /en/kyoto/).
  { loc: '/ar/mosques-kansai', priority: '0.8', changefreq: 'monthly', v7: 'mezquitas' },
  { loc: '/en/mosques-kansai', priority: '0.8', changefreq: 'monthly', v7: 'mezquitas' },
  { loc: '/ar/halal-kyoto-osaka', priority: '0.8', changefreq: 'monthly', v7: 'halal' },
  { loc: '/en/halal-kyoto-osaka', priority: '0.8', changefreq: 'monthly', v7: 'halal' },
  { loc: '/es/guia-espanol-kansai', priority: '0.8', changefreq: 'monthly', v7: 'kansai' },
  { loc: '/es/tour-privado-o-en-grupo-japon', priority: '0.8', changefreq: 'monthly', v7: 'privado' },
  { loc: '/es/guia-espanol-arabe-japon', priority: '0.8', changefreq: 'monthly', v7: 'arabe' },
  { loc: '/en/spanish-speaking-guide-japan', priority: '0.8', changefreq: 'monthly', v7: 'kansai' },
  { loc: '/en/arabic-speaking-guide-japan', priority: '0.8', changefreq: 'monthly', v7: 'arabe' },
  { loc: '/ar/arabic-speaking-guide-japan', priority: '0.8', changefreq: 'monthly', v7: 'arabe' },
  // Tour de 2 horas y tour en bici por Kioto (11-11-2026).
  { loc: '/es/guia-privado-kioto-2-horas', priority: '0.8', changefreq: 'monthly', v7: 'corto' },
  { loc: '/en/kyoto-private-guide-2-hours', priority: '0.8', changefreq: 'monthly', v7: 'corto' },
  { loc: '/es/tour-privado-bici-kioto', priority: '0.8', changefreq: 'monthly', v7: 'bici' },
  { loc: '/en/kyoto-private-bike-tour', priority: '0.8', changefreq: 'monthly', v7: 'bici' },
  { loc: '/ar/kyoto-private-guide-2-hours', priority: '0.8', changefreq: 'monthly', v7: 'corto' },
  { loc: '/ar/kyoto-private-bike-tour', priority: '0.8', changefreq: 'monthly', v7: 'bici' },
  // Viaje cómodo: coche de puerta a puerta y rutas sin cuestas, sin precios (scripts/viaje-comodo.mjs, 11-12-2026).
  { loc: '/es/viaje-comodo', priority: '0.8', changefreq: 'monthly', v7: 'comodo' },
  { loc: '/en/comfortable-tours', priority: '0.8', changefreq: 'monthly', v7: 'comodo' },
  { loc: '/ar/comfortable-tours', priority: '0.8', changefreq: 'monthly', v7: 'comodo' },
  // Estudiantes internacionales en Japón: pack de primeros días (scripts/estudiantes.mjs, 11-12-2026).
  { loc: '/es/estudiantes-en-japon', priority: '0.8', changefreq: 'monthly', v7: 'estudiantes' },
  { loc: '/en/international-students-japan', priority: '0.8', changefreq: 'monthly', v7: 'estudiantes' },
  { loc: '/ar/international-students-japan', priority: '0.8', changefreq: 'monthly', v7: 'estudiantes' },
  // Manual de vida en Japón para estudiantes (scripts/manual-japon.mjs, 15-12-2026).
  { loc: '/es/manual-vida-en-japon', priority: '0.8', changefreq: 'monthly', v7: 'manual-japon' },
  { loc: '/en/japan-student-life-manual', priority: '0.8', changefreq: 'monthly', v7: 'manual-japon' },
  { loc: '/ar/japan-student-life-manual', priority: '0.8', changefreq: 'monthly', v7: 'manual-japon' },
  // Familia en Kioto y recogida en el hotel de Osaka, en inglés (21-11-2026).
  { loc: '/en/kyoto-private-guide-family', priority: '0.8', changefreq: 'monthly', v7: 'familia' },
  { loc: '/es/japon-con-ninos', priority: '0.9', changefreq: 'monthly', v7: 'familia' },
  { loc: '/es/japon-con-bebes', priority: '0.8', changefreq: 'monthly', v7: 'bebes' },
  { loc: '/es/japon-con-ninos-en-verano', priority: '0.8', changefreq: 'monthly', v7: 'verano' },
  { loc: '/es/japon-abuelos-movilidad-reducida', priority: '0.8', changefreq: 'monthly', v7: 'movilidad' },
  { loc: '/en/osaka-private-guide-hotel-pickup', priority: '0.8', changefreq: 'monthly', v7: 'recogida' },
  // Excursiones de un día (21-11-2026, ronda de descubrimiento en ChatGPT).
  { loc: '/en/nara-day-trip-from-osaka', priority: '0.8', changefreq: 'monthly', v7: 'naradia' },
  { loc: '/es/excursion-nara-desde-osaka', priority: '0.8', changefreq: 'monthly', v7: 'naradia' },
  { loc: '/es/excursion-hiroshima-miyajima-desde-osaka', priority: '0.8', changefreq: 'monthly', v7: 'hiroshimadia' },
  { loc: '/ar/hiroshima-miyajima-day-trip', priority: '0.8', changefreq: 'monthly', v7: 'hiroshimadia' },
  { loc: '/en/koyasan-day-trip-private-guide', priority: '0.8', changefreq: 'monthly', v7: 'koyasan' },
  { loc: '/en/kobe-private-guide-one-day', priority: '0.8', changefreq: 'monthly', v7: 'kobedia' },
  // Página de precios con todas las tarifas (scripts/precios.mjs, 12-11-2026).
  { loc: '/es/precios', priority: '0.9', changefreq: 'monthly', v7: 'precios' },
  { loc: '/en/prices', priority: '0.9', changefreq: 'monthly', v7: 'precios' },
  { loc: '/ar/prices', priority: '0.9', changefreq: 'monthly', v7: 'precios' },
  // Nuevos destinos fuera de Japón con operadores locales (scripts/destinos.mjs, 13-11-2026).
  { loc: '/es/destinos', priority: '0.8', changefreq: 'monthly', v7: 'destinos' },
  { loc: '/en/destinations', priority: '0.8', changefreq: 'monthly', v7: 'destinos' },
  { loc: '/ar/destinations', priority: '0.8', changefreq: 'monthly', v7: 'destinos' },
  // Ventajas para el viajero.
  { loc: '/es/ventajas', priority: '0.6', changefreq: 'monthly', v7: 'ventajas' },
  { loc: '/en/perks', priority: '0.6', changefreq: 'monthly', v7: 'ventajas' },
  { loc: '/ar/perks', priority: '0.6', changefreq: 'monthly', v7: 'ventajas' },
  { loc: '/ru/perks', priority: '0.6', changefreq: 'monthly', v7: 'ventajas' },
  // Ficha propia de cada app de ventajas, en los cuatro idiomas.
  ...APPS_VENTAJAS.flatMap((c) => ['/es/ventajas', '/en/perks', '/ar/perks', '/ru/perks'].map((b) => ({ loc: `${b}/${c}`, priority: '0.5', changefreq: 'monthly', v7: `ventajaApp:${c}` }))),
  // Temporada: otoño de Kioto.
  { loc: '/es/otono-kioto', priority: '0.9', changefreq: 'weekly', v7: 'otono' },
  { loc: '/en/kyoto-autumn', priority: '0.9', changefreq: 'weekly', v7: 'otono' },
  { loc: '/ar/kyoto-autumn', priority: '0.9', changefreq: 'weekly', v7: 'otono' },
  { loc: '/ru/kyoto-autumn', priority: '0.9', changefreq: 'weekly', v7: 'otono' },
  { loc: '/es/sakura-kioto', priority: '0.9', changefreq: 'weekly', v7: 'sakura' },
  { loc: '/en/kyoto-cherry-blossom', priority: '0.9', changefreq: 'weekly', v7: 'sakura' },
  { loc: '/ar/kyoto-cherry-blossom', priority: '0.9', changefreq: 'weekly', v7: 'sakura' },
  { loc: '/ru/kyoto-sakura', priority: '0.9', changefreq: 'weekly', v7: 'sakura' },
  // Inglés y árabe juntos (25-11-2026): la portada española ya no lleva selector; su pie enlaza aquí.
  { loc: '/international', priority: '0.5', changefreq: 'monthly', sinAlternas: true },
  // Temporada: invierno en Kansai (24-11-2026). Solo Tony (es/en/ar): /ru/ y /larion/ no llevan tours de invierno.
  { loc: '/es/invierno-kansai', priority: '0.9', changefreq: 'weekly', v7: 'invierno' },
  { loc: '/en/kansai-winter', priority: '0.9', changefreq: 'weekly', v7: 'invierno' },
  { loc: '/ar/kansai-winter', priority: '0.9', changefreq: 'weekly', v7: 'invierno' },
  { loc: '/es/rutas', priority: '0.9', changefreq: 'monthly', v7: 'rutasTony' },
  { loc: '/en/routes', priority: '0.9', changefreq: 'monthly', v7: 'rutasTony' },
  { loc: '/ar/routes', priority: '0.9', changefreq: 'monthly', v7: 'rutasTony' },
  { loc: '/ru/routes', priority: '0.9', changefreq: 'monthly', v7: 'rutasLarion' },
  { loc: '/larion/routes', priority: '0.8', changefreq: 'monthly', v7: 'rutasLarion' },
  // La web antigua (/tours, /hiking, /pricing…) ya no va aquí: redirige a la
  // nueva y sus páginas llevan noindex + canonical (rutas-estaticas.mjs).
  // /booking no va: es solo el salto a WhatsApp, sin texto que buscar (noindex).
  { loc: '/resenas.html', priority: '0.7', changefreq: 'weekly' },
  { loc: '/terms', priority: '0.4', changefreq: 'yearly' },
  { loc: '/privacy', priority: '0.4', changefreq: 'yearly' },
  { loc: '/cookies', priority: '0.3', changefreq: 'yearly' },
  { loc: '/safety', priority: '0.6', changefreq: 'monthly' },
  { loc: '/legal', priority: '0.3', changefreq: 'yearly' },
  { loc: '/accessibility', priority: '0.3', changefreq: 'yearly' },
]

const V7 = {
  tony: [['es', '/es/'], ['en', '/en/'], ['ar', '/ar/']],
  larion: [['ru', '/ru/'], ['en', '/larion/']],
  larionQuien: [['ru', '/ru/larion/'], ['en', '/en/russian-speaking-guide-japan/'], ['ja', '/ja/larion/']],
  larionFamilia: [['ru', '/ru/semejnyj-gid-kioto/'], ['en', '/en/russian-family-tour-kyoto/']],
  portada: [['es', '/es/'], ['en', '/en/'], ['ar', '/ar/'], ['ru', '/ru/']],
  montana: [['es', '/es/montana/'], ['en', '/en/hiking/'], ['ar', '/ar/hiking/'], ['ru', '/ru/hiking/']],
  rutasTony: [['es', '/es/rutas/'], ['en', '/en/routes/'], ['ar', '/ar/routes/']],
  rutasLarion: [['ru', '/ru/routes/'], ['en', '/larion/routes/']],
  otono: [['es', '/es/otono-kioto/'], ['en', '/en/kyoto-autumn/'], ['ar', '/ar/kyoto-autumn/'], ['ru', '/ru/kyoto-autumn/']],
  sakura: [['es', '/es/sakura-kioto/'], ['en', '/en/kyoto-cherry-blossom/'], ['ar', '/ar/kyoto-cherry-blossom/'], ['ru', '/ru/kyoto-sakura/']],
  invierno: [['es', '/es/invierno-kansai/'], ['en', '/en/kansai-winter/'], ['ar', '/ar/kansai-winter/']],
  mexico: [['es', '/es/desde-mexico/']],
  uk: [['en', '/en/from-uk/']],
  espana: [['es', '/es/desde-espana/']],
  golfo: [['ar', '/ar/from-gulf/']],
  usa: [['en', '/en/from-usa/']],
  asia: [['zh-Hans', '/zh/'], ['zh-Hant', '/zh-tw/'], ['ko', '/ko/'], ['en', '/en/']],
  argentina: [['es', '/es/desde-argentina/']],
  rusia: [['ru', '/ru/from-russia/']],
  osakaKioto: [['es', '/es/osaka-kioto/'], ['en', '/en/osaka-to-kyoto/']],
  aeropuerto: [['es', '/es/aeropuerto-kansai/'], ['en', '/en/kansai-airport/']],
  fuji: [['es', '/es/fuji/'], ['en', '/en/fuji/'], ['fr', '/fr/fuji/']],
  ventajas: [['es', '/es/ventajas/'], ['en', '/en/perks/'], ['ar', '/ar/perks/'], ['ru', '/ru/perks/']],
  mezquitas: [['ar', '/ar/mosques-kansai/']],
  halal: [['ar', '/ar/halal-kyoto-osaka/'], ['en', '/en/halal-kyoto-osaka/']],
  corto: [['es', '/es/guia-privado-kioto-2-horas/'], ['en', '/en/kyoto-private-guide-2-hours/'], ['ar', '/ar/kyoto-private-guide-2-hours/']],
  bici: [['es', '/es/tour-privado-bici-kioto/'], ['en', '/en/kyoto-private-bike-tour/'], ['ar', '/ar/kyoto-private-bike-tour/']],
  comodo: [['es', '/es/viaje-comodo/'], ['en', '/en/comfortable-tours/'], ['ar', '/ar/comfortable-tours/']],
  estudiantes: [['es', '/es/estudiantes-en-japon/'], ['en', '/en/international-students-japan/'], ['ar', '/ar/international-students-japan/']],
  'manual-japon': [['es', '/es/manual-vida-en-japon/'], ['en', '/en/japan-student-life-manual/'], ['ar', '/ar/japan-student-life-manual/']],
  familia: [['en', '/en/kyoto-private-guide-family/'], ['es', '/es/japon-con-ninos/']],
  bebes: [['es', '/es/japon-con-bebes/']],
  verano: [['es', '/es/japon-con-ninos-en-verano/']],
  movilidad: [['es', '/es/japon-abuelos-movilidad-reducida/']],
  recogida: [['en', '/en/osaka-private-guide-hotel-pickup/']],
  naradia: [['en', '/en/nara-day-trip-from-osaka/'], ['es', '/es/excursion-nara-desde-osaka/']],
  hiroshimadia: [['es', '/es/excursion-hiroshima-miyajima-desde-osaka/'], ['ar', '/ar/hiroshima-miyajima-day-trip/']],
  koyasan: [['en', '/en/koyasan-day-trip-private-guide/']],
  kobedia: [['en', '/en/kobe-private-guide-one-day/']],
  precios: [['es', '/es/precios/'], ['en', '/en/prices/'], ['ar', '/ar/prices/']],
  destinos: [['es', '/es/destinos/'], ['en', '/en/destinations/'], ['ar', '/ar/destinations/']],
  leyendas: [['es', '/es/leyendas/'], ['en', '/en/legends/'], ['ar', '/ar/asatir/']],
  leyendasTerror: [['es', '/es/leyendas/terror-real/'], ['en', '/en/legends/true-horror-stories/'], ['ar', '/ar/asatir/ruab-haqiqi/']],
  leyendasMisterio: [['es', '/es/leyendas/lugares-misteriosos/'], ['en', '/en/legends/mysterious-places/'], ['ar', '/ar/asatir/amakin-ghamida/']],
  partnersMuslimah: Object.entries(RUTAS_PM),
  partnersGulf: [['en', '/partners/gulf-vip/'], ['ar', '/partners/gulf-vip/ar/']],
  arabi: [['en', '/en/arabi-travel-consulting/'], ['ar', '/ar/arabi-travel-consulting/']],
  canarias: Object.entries(RUTAS_CANARIAS),
  marruecos: Object.entries(RUTAS_MARRUECOS),
  italiano: [['it', RUTA_ITALIANO]],
  sudeste: [['es', RUTA_SUDESTE]],
  acompanante: Object.entries(RUTAS_ACOMPANANTE),
  preguntas: Object.entries(RUTAS_PREGUNTAS),
  tokio: Object.entries(RUTAS_TOKIO),
  ...Object.fromEntries(RESPUESTAS_ACOMPANANTE.map((r) => [`acomp_${r.id}`, Object.entries(r.rutas)])),
  madrid: [['en', '/madrid/'], ['es', '/madrid/es/']],
  madridToledo: [['en', '/madrid/toledo-segovia-day-trip-from-madrid/'], ['es', '/madrid/es/excursion-toledo-segovia-desde-madrid/']],
  madridSolo: [],
  ...Object.fromEntries(MADRID_SERV.map(([en, es, ar], i) => [`madridServ${i}`, [['en', `/madrid${en}`], ['es', `/madrid${es}`], ...(ar ? [['ar', `/madrid${ar}`]] : [])]])),
  ...HERR_RUTAS,
}

// <lastmod>: la fecha real del último cambio del archivo del que sale cada
// página (Bing la usa para decidir qué volver a rastrear, y las IAs prefieren
// lo reciente). Si se pusiera la fecha del build en todas, los buscadores
// aprenden que no es fiable y la ignoran. Se saca de git; si el archivo tiene
// cambios sin commit o git no responde, vale la fecha de hoy. Lleva la hora del
// commit (%cI): así indexnow.mjs distingue dos cambios del mismo día.
const HOY = new Date().toISOString().slice(0, 10)
const LARION_EXTRA = ['scripts/larion-extra.mjs', 'scripts/larion-extra-ru.mjs', 'scripts/larion-extra-en.mjs']
const FUENTE = {
  portada: ['src/v7/contenido.ts', 'src/v7/PaginaGuia.tsx'], tony: ['src/v7/contenido.ts', 'src/v7/PaginaGuia.tsx'], larion: ['src/v7/contenido.ts', 'src/v7/PaginaGuia.tsx'],
  shuhei: ['scripts/shuhei.mjs', 'scripts/shuhei-contenido.mjs', 'scripts/shuhei-padres.mjs'],
  turkce: ['scripts/turkce.mjs', 'scripts/turkce-cevaplar-yeni.mjs', 'scripts/turkce-cevaplar-musluman.mjs'],
  leyendas: ['scripts/leyendas.mjs', 'scripts/leyendas.src.html', 'scripts/leyendas-en.mjs', 'scripts/legends.src.html', 'scripts/leyendas-ar.mjs', 'scripts/asatir.src.html', 'scripts/leyendas-expedientes.mjs', 'scripts/leyendas-sub-textos.mjs', 'scripts/leyendas-fotos.json'],
  leyendasTerror: ['scripts/leyendas-terror.mjs', 'scripts/leyendas-terror-ar.mjs', 'scripts/leyendas-expedientes.mjs', 'scripts/leyendas-sub-textos.mjs'],
  leyendasMisterio: ['scripts/leyendas-misterio.mjs', 'scripts/leyendas-misterio-ar.mjs', 'scripts/leyendas-expedientes.mjs', 'scripts/leyendas-sub-textos.mjs', 'scripts/leyendas-fotos.json'],
  francais: ['scripts/francais.mjs'],
  precios: ['scripts/precios.mjs', 'src/v7/contenido.ts'],
  destinos: ['scripts/destinos.mjs'],
  herrHub: ['scripts/herramientas.mjs'], herrComida: ['scripts/herramientas.mjs'], herrTaxi: ['scripts/herramientas.mjs'],
  herrTrenes: ['scripts/herramientas-viaje.mjs'], herrPlan: ['scripts/herramientas-viaje.mjs'],
  iheb: ['scripts/iheb.mjs', 'scripts/iheb-estilo.mjs'],
  private: ['scripts/private.mjs'],
  kndr: ['scripts/kndr.mjs'],
  larionQuien: LARION_EXTRA, larionFamilia: LARION_EXTRA, larionExtra: LARION_EXTRA,
  russkij: ['scripts/russkij.mjs', 'scripts/russkij-otvety.mjs', 'scripts/russkij-otvety-poezdka.mjs', 'scripts/russkij-otvety-poezdka-2.mjs'],
  familias: ['scripts/familias.mjs', 'scripts/familias-datos.mjs', 'scripts/familias-datos-destinos.mjs', 'scripts/familias-datos-ocasiones.mjs', 'scripts/familias-datos-latam.mjs', 'scripts/familias-fotos.json'],
  montana: ['src/v7/datosMontana.ts', 'src/v7/Montana.tsx', 'src/v7/datosCumbres.ts'],
  ciudadTony: ['src/v8/ciudades.ts', 'src/v8/CiudadPagina.tsx'], ciudadLarion: ['src/v8/ciudades.ts', 'src/v8/CiudadPagina.tsx'],
  rutasTony: ['src/v7/datosItinerarios.ts', 'src/v7/Itinerarios.tsx'], rutasLarion: ['src/v7/datosItinerarios.ts', 'src/v7/Itinerarios.tsx'],
  otono: ['src/v7/datosOtono.ts', 'src/v7/Otono.tsx'], sakura: ['src/v7/datosOtono.ts', 'src/v7/Otono.tsx'],
  invierno: ['src/v7/datosInvierno.ts', 'src/v7/datosTemporadas.ts', 'src/v7/datosOtono.ts', 'src/v7/Otono.tsx'],
  osakaKioto: ['src/v7/datosGuias.ts', 'src/v7/GuiaTransporte.tsx'], aeropuerto: ['src/v7/datosGuias.ts', 'src/v7/GuiaTransporte.tsx'],
  tokio: ['scripts/tokio.mjs'], arabi: ['scripts/arabi.mjs'], empleo: ['scripts/empleo-guia.mjs'], guiasMusulmanas: ['scripts/guias-musulmanas.mjs', 'scripts/guias-musulmanas-estudio.mjs'], partnersMuslimah: ['scripts/partners-muslimah.mjs'], partnersGulf: ['public/partners/gulf-vip'], canarias: ['scripts/canarias.mjs'], marruecos: ['scripts/marruecos.mjs', 'public/josef/escena.js', 'public/prices.json'], josefIa: ['public/ai/josef.txt'], italiano: ['scripts/italiano.mjs', 'public/prices.json'], sudeste: ['scripts/sudeste.mjs'], preguntas: ['scripts/preguntas-datos.mjs', 'scripts/preguntas.mjs'], acompanante: ['scripts/acompanante.mjs', 'src/v7/acompanante.ts'], ...Object.fromEntries(['ninos', 'noche', 'mayores'].map((x) => [`acomp_${x}`, ['scripts/acompanante-respuestas.mjs', 'src/v7/acompanante.ts']])), madrid: ['public/madrid'], madridToledo: ['public/madrid'], madridSolo: ['public/madrid'], ...Object.fromEntries(MADRID_SERV.map((_, i) => [`madridServ${i}`, ['public/madrid']])), partnersDmc: ['scripts/partners-dmc.mjs', 'scripts/partners-muslimah.mjs'], usa: ['scripts/usa.mjs', 'src/v7/preciosTemporada.ts', 'src/v7/datosRutas.ts'], asia: ['scripts/asia.mjs', 'src/v7/preciosTemporada.ts', 'src/v7/datosRutas.ts'],
  ventajas: ['src/v7/datosVentajas.ts', 'src/v7/Ventajas.tsx'], ventajaApp: ['src/v7/datosVentajas.ts', 'src/v7/datosVentajasDetalle.ts'],
  coste: ['src/v7/datosRespuestas.ts', 'src/v7/PaginaRespuesta.tsx'], mezquitas: ['src/v7/datosRespuestas.ts', 'src/v7/PaginaRespuesta.tsx'], halal: ['src/v7/datosRespuestas.ts', 'src/v7/PaginaRespuesta.tsx'],
  ...Object.fromEntries(['kansai', 'privado', 'arabe'].map((g) => [g, ['src/v7/datosRespuestas.ts', 'src/v7/PaginaRespuesta.tsx']])),
  ...Object.fromEntries(['corto', 'bici'].map((g) => [g, ['src/v7/datosRespuestasNuevas.ts', 'src/v7/PaginaRespuesta.tsx']])),
  comodo: ['scripts/viaje-comodo.mjs'],
  estudiantes: ['scripts/estudiantes.mjs'],
  'manual-japon': ['scripts/manual-japon.mjs', 'scripts/manual-japon-datos.mjs'],
  ...Object.fromEntries(['mexico', 'uk', 'espana', 'golfo', 'usa', 'argentina', 'rusia', 'hispano', 'anglo'].map((m) => [m, ['src/v7/datosViajeros.ts', 'src/v7/Viajeros.tsx']])),
}
const FUENTE_RUTA = {
  '/booking': ['public/booking.html'], '/resenas.html': ['public/resenas.html', 'public/reviews.json'],
  ...Object.fromEntries(['terms', 'privacy', 'cookies', 'safety', 'legal', 'accessibility'].map((r) => [`/${r}`, [`src/pages/${r[0].toUpperCase()}${r.slice(1)}.tsx`]])),
}
const git = (args) => { try { return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() } catch { return '' } }
const cache = new Map()
function lastmod({ loc, v7 }) {
  const ficheros = FUENTE_RUTA[loc] ?? FUENTE[v7 === true ? 'portada' : String(v7 ?? '').split(':')[0]] ?? ['src']
  const clave = ficheros.join('|')
  if (!cache.has(clave)) {
    const sucio = git(['status', '--porcelain', '--', ...ficheros])
    cache.set(clave, sucio ? HOY : (git(['log', '-1', '--format=%cI', '--', ...ficheros]) || HOY))
  }
  return cache.get(clave)
}

/** hreflang de un grupo de traducciones: solo idiomas (es/en/ar/ru, sin países)
 *  y x-default a la versión inglesa. Una página sin traducciones no lleva. */
function hreflangs(grupo) {
  if (!grupo || grupo.length < 2) return ''
  const en = grupo.find(([l]) => l === 'en')
  return grupo.map(([l, r]) => `\n    <xhtml:link rel="alternate" hreflang="${l}" href="${BASE}${r}"/>`).join('')
    + (en ? `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE}${en[1] === '/en/' ? '/' : en[1]}"/>` : '')
}

const url = ({ loc, priority, changefreq, v7, sinAlternas }) => {
  // GitHub Pages sirve cada ruta como carpeta: sin barra final responde 301 y
  // Search Console no indexa URLs que redirigen. /booking es un .html real.
  const conBarra = loc === '/' || loc === '/booking' || loc.endsWith('.html') || loc.endsWith('.txt') ? loc : `${loc}/`
  const abs = `${BASE}${conBarra}`
  // Las páginas .html llevan su propio selector de idioma dentro; el resto
  // usan ?lang= y se declaran con hreflang para que Google indexe cada versión.
  if (v7) {
    const [tipo, ciudad] = String(v7).split(':')
    const grupo = tipo === 'ciudadTony' ? [['es', `/es/${ciudad}/`], ['en', `/en/${ciudad}/`], ['ar', `/ar/${ciudad}/`]]
      : tipo === 'ciudadLarion' ? [['ru', `/ru/${ciudad}/`], ['en', `/larion/${ciudad}/`]]
      : tipo === 'ventajaApp' ? [['es', `/es/ventajas/${ciudad}/`], ['en', `/en/perks/${ciudad}/`], ['ar', `/ar/perks/${ciudad}/`], ['ru', `/ru/perks/${ciudad}/`]]
      : V7[v7 === true ? 'portada' : v7]
    // Iheb (fr/ar/en): sus grupos con variantes por país, los mismos que en cada página.
    if (tipo === 'iheb' || tipo === 'francais') {
      const lang = conBarra.startsWith('/ar/') ? 'ar' : conBarra.startsWith('/en/') || conBarra === '/fr/french-speaking-guide-japan/' ? 'en' : 'fr'
      const alt = ihebAlternas(conBarra, lang).map(([l, r]) => `\n    <xhtml:link rel="alternate" hreflang="${l}" href="${BASE}${r}"/>`).join('')
      return `  <url>\n    <loc>${abs}</loc>${alt}\n    <lastmod>${lastmod({ loc, v7 })}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`
    }
    return `  <url>\n    <loc>${abs}</loc>${hreflangs(grupo)}\n    <lastmod>${lastmod({ loc, v7 })}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`
  }
  const alternates = loc.endsWith('.html') || sinAlternas ? '' : LANGS.map((l) =>
    `\n    <xhtml:link rel="alternate" hreflang="${l}" href="${abs}${l === 'en' ? '' : `?lang=${l}`}"/>`
  ).join('') + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${abs}"/>`
  return `  <url>\n    <loc>${abs}</loc>${alternates}\n    <lastmod>${lastmod({ loc, v7 })}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${paginas.map(url).join('\n')}
</urlset>
`

writeFileSync(join(root, 'public/sitemap.xml'), xml)
console.log(`sitemap.xml: ${paginas.length} URLs (${tours.length} tours, ${rutas.length} rutas)`)
