import { Button } from '@/components/ui/button'
import { ArrowRight, Activity, TrendingUp, ShieldCheck } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export function Hero() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="relative overflow-hidden bg-background pt-16 pb-24 lg:pt-24 lg:pb-32 border-b border-border/50">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/4"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div
            ref={ref}
            className={`flex flex-col items-center opacity-0 ${isVisible ? 'animate-fade-in-up' : ''}`}
          >
            <div className="inline-flex items-center rounded-sm border border-black/10 bg-black/5 px-4 py-1.5 text-sm font-bold text-black mb-8 tracking-wide uppercase">
              <Activity className="mr-2 h-4 w-4 text-primary" />
              <span>Alta Performance em Saúde</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground mb-8 leading-[1.1]">
              Gestão Financeira Inteligente para <br className="hidden md:block" />
              <span className="text-primary relative inline-block">Instituições de Saúde</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl leading-relaxed font-medium">
              Reduza custos estrategicamente, aumente a previsibilidade e alcance resultados
              sustentáveis sem comprometer a qualidade assistencial.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto text-lg h-16 px-10 rounded-md font-bold shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 group bg-primary text-white hover:bg-primary/90"
              >
                <a href="#contato" className="flex items-center">
                  Agendar Diagnóstico Gratuito
                  <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>

            <div className="mt-12 flex flex-wrap justify-center items-center gap-8 md:gap-16 text-sm font-bold text-muted-foreground uppercase tracking-wider">
              <div className="flex items-center">
                <ShieldCheck className="mr-2 h-5 w-5 text-primary" /> Segurança Financeira
              </div>
              <div className="flex items-center">
                <TrendingUp className="mr-2 h-5 w-5 text-primary" /> Crescimento Sustentável
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
