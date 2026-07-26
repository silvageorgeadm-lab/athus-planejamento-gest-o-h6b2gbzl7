import { personasData } from '@/lib/data'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export function TargetAudience() {
  const { ref, isVisible } = useScrollAnimation(0.15)

  return (
    <section id="publico-alvo" className="bg-background py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="kicker mb-4">Para quem é</p>
          <h2 className="text-display-sm md:text-display">Desenvolvido para quem decide</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Entendemos as pressões específicas de quem está no comando de uma instituição de saúde —
            e falamos a linguagem de cada função.
          </p>
        </div>

        <div ref={ref} className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          {personasData.map((persona, index) => {
            const Icon = persona.icon
            return (
              <article
                key={persona.title}
                className={`hover-lift group flex flex-col rounded-2xl border border-border bg-white p-8 opacity-0 ${
                  isVisible ? 'animate-fade-in-up' : ''
                } hover:border-primary/40`}
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-full bg-petrol text-white transition-colors group-hover:bg-primary">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="text-xl leading-snug">{persona.title}</h3>
                <p className="mt-4 inline-flex max-w-full break-words text-center rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-kicker text-petrol">
                  {persona.focus}
                </p>
                <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                  {persona.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
