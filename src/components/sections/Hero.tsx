import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Activity,
  LineChart,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  Building2,
  CheckCircle2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'
import { heroStats } from '@/lib/data'

/** Composição gráfica em arcos com visual de saúde, métricas e profundidade. */
function ArchGraphic() {
  return (
    <div className="relative mx-auto flex h-[340px] w-full max-w-lg items-end justify-center gap-3 sm:h-[420px] lg:h-[480px]">
      {/* Background ambient glow & wave pattern */}
      <div
        className="wave-lines pointer-events-none absolute inset-0 rounded-3xl opacity-30"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-72 w-72 rounded-full bg-petrol-500/20 blur-3xl" />

      {/* Arch 1 - Hospital Architecture visual */}
      <div className="relative h-[68%] w-1/3 overflow-hidden rounded-t-full border border-white/10 bg-gradient-to-b from-petrol-800/80 to-petrol-950/80 shadow-2xl backdrop-blur-md">
        <img
          src="https://img.usecurling.com/p/400/600?q=modern%20hospital%20architecture&color=blue"
          alt="Instalação hospitalar de ponta"
          className="h-full w-full object-cover opacity-40 mix-blend-luminosity transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-petrol-950 via-petrol-950/40 to-transparent" />
        <div className="absolute bottom-4 left-0 right-0 px-2 text-center">
          <span className="inline-block rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-peach backdrop-blur-sm">
            Hospitais & Clínicas
          </span>
        </div>
      </div>

      {/* Arch 2 (Center / Main) - Icons and primary gradient */}
      <div className="relative flex h-full w-1/3 flex-col items-center justify-between overflow-hidden rounded-t-full border border-white/20 bg-gradient-to-b from-primary/30 via-petrol-900/80 to-petrol-950 p-6 shadow-2xl backdrop-blur-lg">
        <div className="mt-4 flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-primary/30 text-peach shadow-inner">
          <Sparkles className="h-5 w-5 animate-pulse" />
        </div>

        <div className="my-auto flex flex-col items-center gap-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-peach shadow-lg backdrop-blur-md">
            <Activity className="h-6 w-6" strokeWidth={2} />
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-wine">
            <LineChart className="h-6 w-6" strokeWidth={2} />
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-peach shadow-lg backdrop-blur-md">
            <ShieldCheck className="h-6 w-6" strokeWidth={2} />
          </div>
        </div>

        <div className="mb-2 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-white/90">
            Metodologia
          </span>
        </div>
      </div>

      {/* Arch 3 - Doctors / Clinical visual */}
      <div className="relative h-[52%] w-1/4 overflow-hidden rounded-t-full border border-white/10 bg-gradient-to-b from-taupe/30 to-petrol-950/80 shadow-2xl backdrop-blur-md">
        <img
          src="https://img.usecurling.com/p/300/500?q=healthcare%20executives%20meeting&color=blue"
          alt="Gestão em saúde"
          className="h-full w-full object-cover opacity-35 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-petrol-950 via-petrol-950/30 to-transparent" />
      </div>

      {/* Floating Glassmorphism Badge 1 (Top Left) */}
      <div className="animate-float absolute -left-4 top-12 flex items-center gap-3 rounded-2xl border border-white/15 bg-petrol-950/80 p-3 pr-4 shadow-2xl backdrop-blur-xl sm:-left-8">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
          <TrendingUp className="h-5 w-5" />
        </div>
        <div>
          <p className="text-[11px] font-medium text-white/60">Aumento de Margem</p>
          <p className="text-sm font-bold text-white">+28% Margem EBITDA</p>
        </div>
      </div>

      {/* Floating Glassmorphism Badge 2 (Bottom Right) */}
      <div className="absolute -right-4 bottom-10 flex items-center gap-3 rounded-2xl border border-white/15 bg-petrol-950/80 p-3 pr-4 shadow-2xl backdrop-blur-xl sm:-right-8">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-peach/20 text-peach">
          <Building2 className="h-5 w-5" />
        </div>
        <div>
          <p className="text-[11px] font-medium text-white/60">Gestão Estruturada</p>
          <p className="text-sm font-bold text-white">Sem Improviso</p>
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  const { ref, isVisible } = useScrollAnimation(0.05)

  const displayStats =
    Array.isArray(heroStats) && heroStats.length > 0
      ? heroStats
      : [
          { label: 'Instituições de Saúde Atendidas', value: '+100' },
          { label: 'Em Resultados e Custos Geridos', value: '+R$ 1.2Bi' },
          { label: 'Retorno Sobre Investimento (ROI)', value: 'Até 6x' },
          { label: 'Foco em Hospitais e Clínicas', value: '100%' },
        ]

  return (
    <section className="panel-dark mesh-petrol relative w-full overflow-hidden bg-petrol-950 pb-16 pt-8 text-white shadow-panel lg:pb-24 lg:pt-14">
      {/* Wave background line graphics */}
      <div
        className="wave-lines pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-primary/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-petrol-500/10 blur-[150px]" />

      {/* Centered Content Container */}
      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column - Text Content */}
          <div
            ref={ref}
            className={`opacity-0 lg:col-span-7 ${isVisible ? 'animate-fade-in-up' : ''}`}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-peach/30 bg-peach/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-peach backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Gestão em saúde com método</span>
            </div>

            <h1 className="text-display-sm font-display font-extrabold leading-[1.12] text-white md:text-display lg:text-display-lg">
              Planejamento, Custos e Gestão Financeira Inteligente para{' '}
              <span className="text-primary underline decoration-peach/40 decoration-wavy underline-offset-8">
                Instituições de Saúde
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
              Sua instituição cresceu em volume de atendimento e agora precisa de método, clareza e
              menos improviso. A Athus estrutura o financeiro de hospitais, clínicas e laboratórios
              — da meta à execução, sem comprometer a qualidade do cuidado.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button
                asChild
                size="lg"
                className="group h-12 rounded-full bg-primary px-8 text-base font-semibold text-white shadow-wine transition-all hover:scale-[1.02] hover:bg-primary/90"
              >
                <a href="#contato">
                  Falar com Especialista
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-white/25 bg-white/5 px-8 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/15 hover:text-white"
              >
                <a href="#servicos">Conheça Nossas Frentes</a>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-medium text-white/70 sm:text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-peach" />
                <span>Segurança Financeira</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-peach" />
                <span>Crescimento Sustentável</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-peach" />
                <span>Redução de Glosas</span>
              </div>
            </div>
          </div>

          {/* Right Column - Arched Visual Graphic */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <ArchGraphic />
          </div>
        </div>

        {/* Stats / Impact Metrics Bar */}
        <div className="mt-16 border-t border-white/10 pt-10 sm:mt-20">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:gap-8">
            {displayStats.map(
              (
                stat: { value?: string; stat?: string; label?: string; description?: string },
                idx: number,
              ) => (
                <div key={idx} className="flex flex-col">
                  <span className="font-display text-2xl font-extrabold text-peach md:text-3xl lg:text-4xl">
                    {stat.value || stat.stat}
                  </span>
                  <span className="mt-1.5 text-xs font-medium leading-normal text-white/70 md:text-sm">
                    {stat.label || stat.description}
                  </span>
                </div>
              ),
            )}
          </div>
        </div>

        {/* Account Prompt */}
        <div className="mt-10 text-center text-sm text-white/60">
          Quer entender onde sua margem está sendo perdida?{' '}
          <Link
            to="/cadastro"
            className="font-semibold text-peach underline underline-offset-4 transition-colors hover:text-white"
          >
            Crie sua conta
          </Link>{' '}
          e acompanhe seus materiais.
        </div>
      </div>
    </section>
  )
}
