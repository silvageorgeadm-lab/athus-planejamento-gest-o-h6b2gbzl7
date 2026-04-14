import { differentialsData } from '@/lib/data'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export function WhyAthus() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="diferenciais" className="py-28 bg-black text-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          <div className="lg:w-1/3">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8 tracking-tight leading-tight">
              Por que escolher a Athus?
            </h2>
            <p className="text-gray-400 text-xl leading-relaxed mb-10 font-medium">
              Não somos uma consultoria genérica. Respiramos o setor de saúde e compreendemos a
              delicada balança entre rentabilidade e excelência clínica.
            </p>
            <div className="h-2 w-24 bg-primary rounded-full"></div>
          </div>

          <div ref={ref} className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {differentialsData.map((diff, index) => {
              const Icon = diff.icon
              return (
                <div
                  key={index}
                  className={`opacity-0 group ${isVisible ? 'animate-fade-in-up' : ''}`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="mb-6 h-14 w-14 rounded-md bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-primary/50 group-hover:bg-primary/10 transition-colors">
                    <Icon className="h-7 w-7 text-primary" strokeWidth={2} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{diff.title}</h3>
                  <p className="text-gray-400 text-lg leading-relaxed font-medium">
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
