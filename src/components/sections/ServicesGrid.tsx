import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { pillarsData, servicesData } from '@/lib/data'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

const customConsulting = servicesData.find((s) => s.id === 'consultoria-customizada')

export function ServicesGrid() {
  const { ref, isVisible } = useScrollAnimation(0.05)

  return (
    <section id="servicos" className="bg-secondary/40 py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="kicker mb-4">Nossas SOLUÇÕES</p>
          <h2 className="text-display-sm md:text-display">
            Três soluções para os desafios da sua instituição
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Metodologias desenhadas para a complexidade do setor de saúde — do controle diário de
            caixa ao plano estratégico de longo prazo.
          </p>
        </div>

        <div
          ref={ref}
          className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {pillarsData.map((pillar, index) => {
            const Icon = pillar.icon
            const subServices = pillar.serviceIds
              .map((id) => servicesData.find((s) => s.id === id)?.title)
              .filter(Boolean)

            return (
              <article
                key={pillar.id}
                className={`hover-lift group flex flex-col rounded-2xl border border-border bg-white p-8 opacity-0 hover:border-primary/40 ${
                  isVisible ? 'animate-fade-in-up' : ''
                }`}
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>

                <h3 className="text-xl leading-snug">{pillar.title}</h3>
                <p className="mt-3 text-xs font-semibold uppercase tracking-kicker text-primary">
                  {pillar.tagline}
                </p>

                <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                  {pillar.shortDescription}
                </p>

                <ul className="mt-6 flex-grow space-y-2">
                  {subServices.map((title) => (
                    <li
                      key={title}
                      className="flex items-start text-sm font-medium text-muted-foreground"
                    >
                      <span className="mr-2 text-primary">•</span>
                      {title}
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/solucoes/${pillar.id}`}
                  className="mt-8 inline-flex w-max items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition group-hover:border-primary group-hover:bg-primary group-hover:text-white"
                >
                  Saiba mais
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            )
          })}
        </div>

        {customConsulting && (
          <div className="panel-dark mesh-petrol mx-auto mt-8 flex max-w-6xl flex-col items-center justify-between gap-6 rounded-2xl px-8 py-8 md:flex-row md:py-6">
            <div>
              <h3 className="text-xl leading-snug text-white">{customConsulting.title}</h3>
              <p className="mt-1 text-sm text-white/60">{customConsulting.shortDescription}</p>
            </div>
            <Link
              to={`/servicos/${customConsulting.id}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-petrol transition hover:bg-peach"
            >
              Agendar Consulta
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
