import { Button } from '@/components/ui/button'
import { ArrowRight, Activity } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'
import athusLogoImg from '@/assets/logo-athus_branco-0a21f.jpeg'

export function Hero() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="relative overflow-hidden bg-secondary/30 pt-16 pb-24 lg:pt-24 lg:pb-32">
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div
            ref={ref}
            className={`flex flex-col items-center opacity-0 ${isVisible ? 'animate-fade-in-up' : ''}`}
          >
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary mb-8">
              <Activity className="mr-2 h-4 w-4" />
              <span>Consultoria Especializada em Saúde</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 leading-tight">
              Gestão Financeira Inteligente para <br className="hidden md:block" />
              <span className="text-primary relative inline-block">
                Instituições de Saúde
                <svg
                  className="absolute -bottom-2 w-full h-3 text-primary/30"
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                >
                  <path d="M0,5 Q50,10 100,5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </span>
            </h1>

            <div className="flex justify-center mb-8 w-full max-w-md mx-auto">
              <img
                src={athusLogoImg}
                alt="Athus Logo"
                className="h-20 md:h-28 w-auto object-contain mix-blend-multiply"
              />
            </div>

            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
              Reduza custos estrategicamente, aumente a previsibilidade e alcance resultados
              sustentáveis sem comprometer a qualidade assistencial.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto text-base h-14 px-8 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 group"
              >
                <a href="#contato" className="flex items-center">
                  Agendar Diagnóstico Gratuito
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto text-base h-14 px-8 rounded-full border-gray-300"
              >
                <a href="#servicos">Conhecer Serviços</a>
              </Button>
            </div>
          </div>
        </div>

        <div
          className={`mt-20 relative mx-auto max-w-5xl opacity-0 ${isVisible ? 'animate-fade-in-up' : ''}`}
          style={{ animationDelay: '200ms' }}
        >
          <div className="aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl relative border border-border/50">
            <img
              src="https://img.usecurling.com/p/1200/600?q=healthcare%20finance&color=gray"
              alt="Gestão corporativa, financeira e saúde"
              className="object-cover w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

            <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 text-white flex justify-between items-end">
              <div>
                <p className="text-sm md:text-base font-medium opacity-80 mb-1">
                  Impacto Comprovado
                </p>
                <p className="text-2xl md:text-3xl font-bold">+R$ 50M Otimizados em 2023</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
