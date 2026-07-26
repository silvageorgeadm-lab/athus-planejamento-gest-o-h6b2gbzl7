import { painPointsData } from '@/lib/data'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export function PainPoints() {
  const { ref, isVisible } = useScrollAnimation(0.05)

  return (
    <section id="desafios" className="bg-background py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="kicker mb-4">O ponto de partida</p>
          <h2 className="text-display-sm md:text-display">
            Algum desses sinais é <span className="text-primary">familiar</span>?
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Instituições de saúde em crescimento costumam enfrentar os mesmos gargalos de gestão —
            reconhecer o sinal é o primeiro passo para agir.
          </p>
        </div>

        <div
          ref={ref}
          className="mx-auto grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {painPointsData.map((item, index) => (
            <article
              key={item.title}
              className={`hover-lift group flex flex-col rounded-2xl border border-border bg-white p-8 opacity-0 hover:border-primary/40 ${
                isVisible ? 'animate-fade-in-up' : ''
              }`}
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <span className="mb-6 font-display text-sm font-semibold tabular-nums text-primary/50 transition-colors group-hover:text-primary">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-xl leading-snug">{item.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}

          <article className="panel-dark mesh-petrol flex flex-col justify-between rounded-2xl p-8">
            <h3 className="text-xl leading-snug text-white">
              Reconheceu sua instituição em algum desses pontos?
            </h3>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              O diagnóstico inicial identifica quais deles se aplicam ao seu caso e qual deveria ser
              atacado primeiro.
            </p>
            <a
              href="#contato"
              className="mt-8 inline-flex w-max items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-petrol transition hover:bg-peach"
            >
              Solicitar diagnóstico
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
