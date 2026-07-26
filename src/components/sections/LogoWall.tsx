import { clientLogos } from '@/lib/data'

/**
 * Mural de prova social em rolagem contínua.
 * Hoje renderiza os nomes em texto. Para usar logos reais, coloque os
 * arquivos em `src/assets/` e troque o <span> por <img src={logo.src} />.
 */
export function LogoWall() {
  const track = [...clientLogos, ...clientLogos]

  return (
    <section
      aria-label="Instituições atendidas"
      className="border-b border-border bg-background py-10"
    >
      <div className="marquee-mask overflow-hidden">
        <ul className="animate-marquee flex w-max items-center gap-14 px-6">
          {track.map((logo, index) => (
            <li
              key={`${logo.name}-${index}`}
              aria-hidden={index >= clientLogos.length}
              className="whitespace-nowrap text-lg font-medium tracking-tight text-muted-foreground/60 grayscale transition hover:text-foreground hover:grayscale-0"
            >
              {logo.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
