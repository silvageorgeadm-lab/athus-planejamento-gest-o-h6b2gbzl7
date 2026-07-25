import { painPointsData } from '@/lib/data'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export function PainPoints() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6 tracking-tight text-foreground">
            Algum desses sinais é familiar?
          </h2>
          <p className="text-lg text-muted-foreground font-medium">
            Instituições de saúde em crescimento costumam enfrentar os mesmos gargalos de gestão —
            reconhecer o sinal é o primeiro passo para agir.
          </p>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto"
        >
          {painPointsData.map((point, index) => {
            const Icon = point.icon
            return (
              <div
                key={point.title}
                className={`p-6 rounded-md border border-border bg-secondary/20 opacity-0 ${
                  isVisible ? 'animate-fade-in-up' : ''
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="h-12 w-12 rounded-md bg-white flex items-center justify-center mb-5 border border-border">
                  <Icon className="h-6 w-6 text-primary" strokeWidth={2} />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">{point.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {point.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
