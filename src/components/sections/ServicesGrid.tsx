import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { servicesData } from '@/lib/data'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export function ServicesGrid() {
  const { ref, isVisible } = useScrollAnimation(0.05)

  return (
    <section id="servicos" className="py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight text-foreground">
            Nossas Soluções
          </h2>
          <p className="text-xl text-muted-foreground font-medium">
            Metodologias exclusivas desenhadas para os desafios únicos do setor de saúde, garantindo
            precisão e resultados concretos.
          </p>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          {servicesData.map((service, index) => {
            const Icon = service.icon
            // Make the last two items center in the 3-col grid on large screens
            const isLastRow = index >= 3 && servicesData.length === 5

            return (
              <Card
                key={service.id}
                className={`group bg-white border border-border shadow-sm hover:shadow-2xl hover:border-primary transition-all duration-500 flex flex-col rounded-md overflow-hidden opacity-0 ${
                  isVisible ? 'animate-fade-in-up' : ''
                } ${isLastRow ? 'lg:col-span-1 lg:translate-x-1/2' : ''}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="h-2 w-full bg-transparent group-hover:bg-primary transition-colors duration-300" />
                <CardHeader className="pb-4 pt-8 px-8">
                  <div className="h-14 w-14 rounded-md bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                    <Icon className="h-7 w-7 text-primary" strokeWidth={2} />
                  </div>
                  <CardTitle className="text-2xl font-bold">{service.title}</CardTitle>
                  <p className="text-sm font-bold text-primary mt-3 uppercase tracking-wider">
                    {service.benefit}
                  </p>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-between px-8 pb-8 pt-0">
                  <CardDescription className="text-base mb-8 text-muted-foreground font-medium leading-relaxed">
                    {service.shortDescription}
                  </CardDescription>
                  <Button
                    asChild
                    variant="ghost"
                    className="w-max p-0 hover:bg-transparent hover:text-primary group/btn font-bold text-base"
                  >
                    <Link
                      to={`/servicos/${service.id}`}
                      className="flex items-center text-foreground group-hover:text-primary transition-colors"
                    >
                      {service.id === 'consultoria-customizada' ? 'Agendar Consulta' : 'Saiba mais'}
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover/btn:translate-x-2" />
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
