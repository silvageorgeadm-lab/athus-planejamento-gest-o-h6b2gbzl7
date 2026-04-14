import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export function Positioning() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-32 bg-primary text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-black/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div
          ref={ref}
          className={`max-w-5xl mx-auto text-center opacity-0 ${isVisible ? 'animate-fade-in-up' : ''}`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            A Athus capacita instituições de saúde a{' '}
            <span className="text-black bg-white px-2 leading-normal">
              otimizar sua performance financeira
            </span>
            , garantindo longevidade e excelência na entrega de valor ao paciente.
          </h2>
        </div>
      </div>
    </section>
  )
}
