// English footer: the single Tony footer (address, legal notice, big name). Never on /larion/.
import type { Pagina } from './contenido'
import type { CreditoPie } from './PieEs'
import { PieTony } from './PieTony'

export function PieEn({ barra }: { p: Pagina; barra?: boolean; creditos?: CreditoPie[]; idiomas?: { lang: string; ruta: string; texto: string }[] }) {
  return <PieTony lang="en" barra={barra} />
}
