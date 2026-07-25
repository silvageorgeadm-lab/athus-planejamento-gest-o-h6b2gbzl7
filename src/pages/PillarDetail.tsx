import { useParams, Navigate, Link } from 'react-router-dom'
import { ChevronLeft, ArrowRight } from 'lucide-react'
import { pillarsData, servicesData } from '@/lib/data'
import { Button } from '@/components/ui/button'
import { ContactForm } from '@/components/sections/ContactForm'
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
      {/* Pillar Header */}
      <section className="bg-secondary/30 pt-16 pb-20 border-b border-border/50">
        <div className="container mx-auto px-4">
          <Button
            asChild
            variant="ghost"
            className="mb-8 -ml-4 text-muted-foreground hover:text-foreground"
          >
            <Link to="/#servicos">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Voltar para Soluções
            </Link>
          </Button>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="h-20 w-20 rounded-2xl bg-white shadow-sm border border-border flex items-center justify-center shrink-0 text-primary">
              <Icon className="h-10 w-10" />
            </div>
            <div className="max-w-3xl animate-fade-in-up">
              <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary mb-4 uppercase tracking-wider">
                Frente de Atuação
              </div>
              <h1 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
                {pillar.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">{pillar.tagline}</p>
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
                <h2 className="text-2xl font-bold text-foreground mb-4">Visão Geral</h2>
                <p>{pillar.fullDescription}</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Serviços Inclusos</h2>
                <div className="grid grid-cols-1 gap-4">
                  {pillarServices.map((service) => (
                    <Link
                      key={service.id}
                      to={`/servicos/${service.id}`}
                      className="group flex items-center justify-between p-5 bg-white rounded-lg border border-border shadow-sm hover:border-primary hover:shadow-md transition-all"
                    >
                      <div>
                        <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {service.shortDescription}
                        </p>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground shrink-0 ml-4 transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-32 bg-white rounded-2xl border border-border shadow-lg p-8">
                <h3 className="text-xl font-bold mb-4">Deseja implementar esta solução?</h3>
                <p className="text-muted-foreground mb-6 text-sm">
                  Fale com um especialista e descubra como {pillar.title} pode ser aplicada à sua
                  realidade.
                </p>
                <Button asChild className="w-full h-12 text-base shadow-md">
                  <a href="#contato">Falar com Consultor</a>
                </Button>

                <hr className="my-8 border-border" />

                <div className="space-y-4">
                  <h4 className="font-semibold text-sm text-foreground uppercase tracking-wider">
                    Outras Soluções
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
