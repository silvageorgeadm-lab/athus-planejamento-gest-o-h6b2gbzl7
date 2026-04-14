import { personasData } from '@/lib/data'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function TargetAudience() {
  const { ref, isVisible } = useScrollAnimation(0.2)

  return (
    <section id="publico-alvo" className="py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Desenvolvido para Líderes
          </h2>
          <p className="text-xl text-muted-foreground font-medium">
            Entendemos as pressões e necessidades específicas de quem está no comando das
            instituições de saúde.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {personasData.map((persona, index) => {
            const Icon = persona.icon
            return (
              <Card
                key={index}
                className={`bg-white border border-border shadow-sm hover:-translate-y-2 hover:shadow-2xl hover:border-black transition-all duration-500 rounded-md opacity-0 ${
                  isVisible ? 'animate-fade-in-up' : ''
                }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardHeader className="pt-10 px-8">
                  <div className="h-16 w-16 rounded-md bg-black flex items-center justify-center mb-6">
                    <Icon className="h-8 w-8 text-white" strokeWidth={2} />
                  </div>
                  <CardTitle className="text-2xl font-bold">{persona.title}</CardTitle>
                </CardHeader>
                <CardContent className="px-8 pb-10">
                  <div className="inline-block px-3 py-1 bg-secondary text-foreground text-xs font-bold uppercase tracking-wider rounded-sm mb-6">
                    {persona.focus}
                  </div>
                  <p className="text-muted-foreground text-lg leading-relaxed font-medium">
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
