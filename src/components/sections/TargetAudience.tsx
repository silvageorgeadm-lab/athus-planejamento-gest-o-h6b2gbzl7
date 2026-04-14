import { personasData } from '@/lib/data'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function TargetAudience() {
  const { ref, isVisible } = useScrollAnimation(0.2)

  return (
    <section id="publico-alvo" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Desenvolvido para Líderes</h2>
          <p className="text-lg text-muted-foreground">
            Entendemos as pressões e necessidades específicas de quem está no comando das
            instituições de saúde.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {personasData.map((persona, index) => {
            const Icon = persona.icon
            return (
              <Card
                key={index}
                className={`bg-white border-none shadow-sm hover:shadow-elevation transition-all duration-300 opacity-0 ${
                  isVisible ? 'animate-fade-in-up' : ''
                }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardHeader>
                  <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center mb-4 mx-auto md:mx-0">
                    <Icon className="h-7 w-7 text-primary" strokeWidth={1.5} />
                  </div>
                  <CardTitle className="text-xl text-center md:text-left">
                    {persona.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-medium text-foreground mb-3 text-center md:text-left">
                    {persona.focus}
                  </p>
                  <p className="text-muted-foreground leading-relaxed text-center md:text-left">
                    {persona.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
