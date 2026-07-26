import { Link } from 'react-router-dom'
import { ArrowRight, Activity, LineChart, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

/** Composição gráfica em arcos — substitua por uma fotografia se preferir. */
function ArchGraphic() {
  return (
    <div className="relative mx-auto flex h-[300px] w-full max-w-md items-end justify-center gap-3 sm:h-[380px] lg:h-[440px]">
      <div className="wave-lines absolute inset-0 rounded-panel opacity-40" aria-hidden="true" />
      <div className="relative h-[62%] w-1/3 rounded-t-full bg-gradient-to-b from-petrol-400/70 to-petrol-600/20 backdrop-blur-sm" />
      <div className="relative flex h-full w-1/3 flex-col items-center justify-center gap-6 rounded-t-full bg-gradient-to-b from-primary/40 via-petrol-600/40 to-transparent">
        <Activity className="h-9 w-9 text-peach" strokeWidth={1.5} />
        <LineChart className="h-9 w-9 text-white/80" strokeWidth={1.5} />
        <ShieldCheck className="h-9 w-9 text-peach/70" strokeWidth={1.5} />
      </div>
      <div className="relative h-[46%] w-1/4 rounded-t-full bg-gradient-to-b from-taupe/25 to-transparent" />
    </div>
  )
}

export function Hero() {
  const { ref, isVisible } = useScrollAnimation(0.05)

  return (
    <section className="bg-background pb-8 pt-4 lg:pb-14">
      <div className="container mx-auto px-4">
        <div className="panel-dark mesh-petrol shadow-panel">
          <div
            className="wave-lines pointer-events-none absolute -left-24 top-0 h-full w-72 opacity-50"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 items-center gap-10 px-6 pb-14 pt-14 sm:px-10 lg:grid-cols-2 lg:gap-6 lg:px-16 lg:pt-20">
            <div ref={ref} className={`opacity-0 ${isVisible ? 'animate-fade-in-up' : ''}`}>
              <p className="kicker-on-dark mb-5">Gestão em saúde com método</p>

              <h1 className="text-display-sm text-white md:text-display lg:text-display-lg">
                Planejamento, custos e gestão financeira que viram{' '}
                <span className="text-peach">resultado assistencial</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
                Sua instituição cresceu em volume de atendimento e agora precisa de método, clareza
                e menos improviso. A Athus estrutura o financeiro de hospitais, clínicas e
                laboratórios — da meta à execução, sem comprometer a qualidade do cuidado.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  asChild
                  size="lg"
                  className="group h-12 rounded-full bg-primary px-7 text-base font-semibold text-white shadow-wine hover:bg-primary/90"
                >
                  <a href="#contato">
                    Agendar diagnóstico
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-white/30 bg-transparent px-7 text-base font-semibold text-white hover:border-white hover:bg-white/10 hover:text-white"
                >
                  <a href="#servicos">Ver nossas frentes</a>
                </Button>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-semibold uppercase tracking-wider text-white/50">
                <div className="flex items-center">
                  <ShieldCheck className="mr-2 h-4 w-4 text-peach" /> Segurança Financeira
                </div>
                <div className="flex items-center">
                  <LineChart className="mr-2 h-4 w-4 text-peach" /> Crescimento Sustentável
                </div>
              </div>
            </div>

            <div className="lg:justify-self-end">
              <ArchGraphic />
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Quer entender onde sua margem está sendo perdida?{' '}
          <Link
            to="/cadastro"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Crie sua conta
          </Link>{' '}
          e acompanhe seus materiais.
        </p>
      </div>
    </section>
  )
}
