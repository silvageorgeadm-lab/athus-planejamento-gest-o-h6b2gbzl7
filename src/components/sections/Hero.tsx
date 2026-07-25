import { Button } from '@/components/ui/button'
import { ArrowRight, TrendingUp, ShieldCheck } from 'lucide-react'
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
            <h1 className="font-extrabold tracking-tight text-foreground mb-8 leading-[1.1] font-semibold text-[2.94rem]">
              Planejamento, Custos e Gestão Financeira para{' '}
              <br className="hidden md:block" />
              <span className="text-primary relative inline-block">Instituições de Saúde</span>
            </h1>

            <p className="text-muted-foreground mb-12 max-w-3xl leading-relaxed font-medium text-[1.24rem]">
              Reduza custos estrategicamente, aumente a previsibilidade e alcance resultados
              sustentáveis sem comprometer a qualidade assistencial.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <Button asChild size="lg" className="h-14 px-8 text-base font-bold rounded-md shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 w-full sm:w-auto">
                <a href="#contato">
                  Falar com Especialista
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-14 px-8 text-base font-bold rounded-md w-full sm:w-auto"
              >
                <a href="#servicos">Conheça Nossas Frentes</a>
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
