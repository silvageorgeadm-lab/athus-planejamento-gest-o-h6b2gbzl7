import { useParams, Navigate, Link } from 'react-router-dom'
import { ChevronLeft, ArrowRight } from 'lucide-react'
import { pillarsData, servicesData } from '@/lib/data'
import { Button } from '@/components/ui/button'
import { ContactForm } from '@/components/sections/ContactForm'
import { Seo } from '@/components/Seo'
import { useEffect } from 'react'

const PillarDetail = () => {
  const { pillarId } = useParams<{ pillarId: string }>()
  const pillar = pillarsData.find((p) => p.id === pillarId)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pillarId])

  if (!pillar) {
    return <Navigate to="/404" replace />
  }

  const Icon = pillar.icon
  const pillarServices = pillar.serviceIds
    .map((id) => servicesData.find((s) => s.id === id))
    .filter((s): s is (typeof servicesData)[number] => Boolean(s))

  return (
    <div className="w-full bg-background min-h-screen">
      <Seo
        title={`${pillar.title} | Athus Planejamento e Gestão`}
        description={pillar.tagline}
        path={`/solucoes/${pillar.id}`}
      />
      {/* Pillar Header */}
      <section className="bg-background pb-4 pt-4">
        <div className="container mx-auto px-4">
          <Button
            asChild
            variant="ghost"
            className="mb-4 -ml-4 rounded-full text-muted-foreground hover:text-foreground"
          >
            <Link to="/#servicos">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Voltar para soluções
            </Link>
          </Button>

          <div className="panel-dark mesh-petrol shadow-panel px-6 py-14 sm:px-12 lg:px-16">
            <div
              className="wave-lines pointer-events-none absolute -left-20 top-0 h-full w-56 opacity-40"
              aria-hidden="true"
            />
            <div className="relative flex flex-col items-start gap-8 md:flex-row">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-peach">
                <Icon className="h-7 w-7" strokeWidth={1.75} />
              </div>
              <div className="max-w-3xl animate-fade-in-up">
                <p className="kicker-on-dark mb-4">Frente de atuação</p>
                <h1 className="text-display-sm text-white md:text-display">{pillar.title}</h1>
                <p className="mt-6 text-lg leading-relaxed text-white/70">{pillar.tagline}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillar Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-12">
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <h2 className="mb-4 text-2xl text-foreground">Visão geral</h2>
                <p>{pillar.fullDescription}</p>
              </div>

              <div>
                <h2 className="mb-6 text-2xl text-foreground">Serviços inclusos</h2>
                <div className="grid grid-cols-1 gap-4">
                  {pillarServices.map((service) => (
                    <Link
                      key={service.id}
                      to={`/servicos/${service.id}`}
                      className="group flex items-center justify-between rounded-2xl border border-border bg-white p-5 transition hover:border-primary/40 hover:shadow-elevation"
                    >
                      <div>
                        <h3 className="font-semibold text-foreground transition-colors group-hover:text-primary">
                          {service.title}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {service.shortDescription}
                        </p>
                      </div>
                      <ArrowRight className="ml-4 h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-32 rounded-2xl border border-border bg-white p-8 shadow-elevation">
                <h3 className="mb-4 text-xl leading-snug">Deseja implementar esta solução?</h3>
                <p className="text-muted-foreground mb-6 text-sm">
                  Fale com um especialista e descubra como {pillar.title} pode ser aplicada à sua
                  realidade.
                </p>
                <Button
                  asChild
                  className="h-12 w-full rounded-full bg-primary text-base font-semibold text-white shadow-navy hover:bg-primary/90"
                >
                  <a href="#contato">Falar com consultor</a>
                </Button>

                <hr className="my-8 border-border" />

                <div className="space-y-4">
                  <h4 className="text-xs font-semibold uppercase tracking-kicker text-primary">
                    Outras soluções
                  </h4>
                  <ul className="space-y-3">
                    {pillarsData
                      .filter((p) => p.id !== pillar.id)
                      .map((p) => (
                        <li key={p.id}>
                          <Link
                            to={`/solucoes/${p.id}`}
                            className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center"
                          >
                            <ChevronLeft className="h-3 w-3 mr-1 rotate-180" />
                            {p.title}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactForm />
    </div>
  )
}

export default PillarDetail
