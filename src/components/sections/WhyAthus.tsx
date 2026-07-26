import { differentialsData } from '@/lib/data'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export function WhyAthus() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="diferenciais" className="bg-ink py-24 text-white lg:py-32">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col gap-16 lg:flex-row lg:gap-24">
          <div className="lg:w-2/5">
            <p className="kicker-on-dark mb-5">Por que a Athus</p>
            <h2 className="text-display-sm text-white md:text-display">
              Consultoria que <span className="text-peach">respira</span> o setor de saúde
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              Não somos uma consultoria genérica. Compreendemos a delicada balança entre
              rentabilidade e excelência clínica — e trabalhamos dentro dela.
            </p>
            <div className="mt-10 h-1.5 w-24 rounded-full bg-primary" />
          </div>

          <div ref={ref} className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:w-3/5">
            {differentialsData.map((diff, index) => {
              const Icon = diff.icon
              return (
                <div
                  key={diff.title}
                  className={`group opacity-0 ${isVisible ? 'animate-fade-in-up' : ''}`}
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-peach transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-xl leading-snug text-white">{diff.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-white/60">
                    {diff.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
