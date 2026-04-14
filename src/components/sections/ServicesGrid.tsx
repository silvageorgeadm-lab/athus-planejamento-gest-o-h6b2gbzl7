import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { servicesData } from '@/lib/data'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export function ServicesGrid() {
  const { ref, isVisible } = useScrollAnimation(0.05)

  return (
    <section id="servicos" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossas Soluções</h2>
          <p className="text-lg text-muted-foreground">
            Metodologias exclusivas desenhadas para os desafios únicos do setor de saúde, garantindo
            precisão e resultados.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => {
            const Icon = service.icon
            // Make the last two items center in the 3-col grid on large screens
            const isLastRow = index >= 3 && servicesData.length === 5

            return (
              <Card
                key={service.id}
                className={`hover-lift border-t-4 border-t-transparent hover:border-t-primary transition-all duration-300 flex flex-col opacity-0 ${
                  isVisible ? 'animate-fade-in-up' : ''
                } ${isLastRow ? 'lg:col-span-1 lg:translate-x-1/2' : ''}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader className="pb-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <p className="text-sm font-medium text-primary mt-2">{service.benefit}</p>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-between pt-0">
                  <CardDescription className="text-base mb-6 text-muted-foreground line-clamp-3">
                    {service.shortDescription}
                  </CardDescription>
                  <Button
                    asChild
                    variant="ghost"
                    className="w-max p-0 hover:bg-transparent hover:text-primary group"
                  >
                    <Link
                      to={`/servicos/${service.id}`}
                      className="flex items-center font-semibold"
                    >
                      {service.id === 'consultoria-customizada' ? 'Agendar Consulta' : 'Saiba mais'}
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
