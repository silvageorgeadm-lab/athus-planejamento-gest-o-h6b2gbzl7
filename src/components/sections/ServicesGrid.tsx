import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { pillarsData, servicesData } from '@/lib/data'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

const customConsulting = servicesData.find((s) => s.id === 'consultoria-customizada')

export function ServicesGrid() {
  const { ref, isVisible } = useScrollAnimation(0.05)

  return (
    <section id="servicos" className="py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight text-foreground">
            Nossas Frentes de Atuação
          </h2>
          <p className="text-xl text-muted-foreground font-medium">
            Três frentes especializadas para os desafios únicos do setor de saúde, garantindo
            precisão e resultados concretos.
          </p>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          {pillarsData.map((pillar, index) => {
            const Icon = pillar.icon
            const subServices = pillar.serviceIds
              .map((id) => servicesData.find((s) => s.id === id)?.title)
              .filter(Boolean)

            return (
              <Card
                key={pillar.id}
                className={`group bg-white border border-border shadow-sm hover:shadow-2xl hover:border-primary transition-all duration-500 flex flex-col rounded-md overflow-hidden opacity-0 ${
                  isVisible ? 'animate-fade-in-up' : ''
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="h-2 w-full bg-transparent group-hover:bg-primary transition-colors duration-300" />
                <CardHeader className="pb-4 pt-8 px-8">
                  <div className="h-14 w-14 rounded-md bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                    <Icon className="h-7 w-7 text-primary" strokeWidth={2} />
                  </div>
                  <CardTitle className="text-2xl font-bold">{pillar.title}</CardTitle>
                  <p className="text-sm font-bold text-primary mt-3 uppercase tracking-wider">
                    {pillar.tagline}
                  </p>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-between px-8 pb-8 pt-0">
                  <div>
                    <CardDescription className="text-base mb-6 text-muted-foreground font-medium leading-relaxed">
                      {pillar.shortDescription}
                    </CardDescription>
                    <ul className="space-y-2 mb-8">
                      {subServices.map((title) => (
                        <li
                          key={title}
                          className="text-sm text-muted-foreground font-medium flex items-start"
                        >
                          <span className="mr-2 text-primary">•</span>
                          {title}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button
                    asChild
                    variant="ghost"
                    className="w-max p-0 hover:bg-transparent hover:text-primary group/btn font-bold text-base"
                  >
                    <Link
                      to={`/solucoes/${pillar.id}`}
                      className="flex items-center text-foreground group-hover:text-primary transition-colors"
                    >
                      Saiba mais
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover/btn:translate-x-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {customConsulting && (
          <div className="max-w-7xl mx-auto mt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-black text-white rounded-md px-8 py-8 md:py-6">
              <div>
                <h3 className="text-xl font-bold mb-1">{customConsulting.title}</h3>
                <p className="text-gray-400 text-sm font-medium">
                  {customConsulting.shortDescription}
                </p>
              </div>
              <Button
                asChild
                variant="secondary"
                className="shrink-0 font-bold rounded-md"
                size="lg"
              >
                <Link to={`/servicos/${customConsulting.id}`} className="flex items-center">
                  Agendar Consulta
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
