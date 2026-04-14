import { differentialsData } from '@/lib/data'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export function WhyAthus() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="diferenciais" className="py-24 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
          <div className="md:w-1/3">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Por que escolher a Athus?</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Não somos uma consultoria genérica. Respiramos o setor de saúde e compreendemos a
              delicada balança entre rentabilidade e excelência clínica.
            </p>
            <div className="h-1 w-20 bg-primary"></div>
          </div>

          <div ref={ref} className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
            {differentialsData.map((diff, index) => {
              const Icon = diff.icon
              return (
                <div
                  key={index}
                  className={`opacity-0 ${isVisible ? 'animate-fade-in-up' : ''}`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="mb-4 text-primary">
                    <Icon className="h-8 w-8" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{diff.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{diff.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
