// Logo: sello TK bermellón (hanko), elegido por Tony el 17-12-2026 para sustituir
// al torii. Se sirve como imagen (/logo-sello-192.png) para que sea el mismo
// sello en la web, el favicon y Facebook.

export function Logo({ texto = true }: { texto?: boolean }) {
  return (
    <span className="v7-logo">
      <img src="/logo-sello-192.png" width="28" height="28" alt="" aria-hidden="true" style={{ borderRadius: 4, display: 'block' }} />
      {texto && <span className="v7-logo-texto">Tony Kansai Guide</span>}
    </span>
  )
}
