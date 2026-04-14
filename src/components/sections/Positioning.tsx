import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export function Positioning() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div
          ref={ref}
          className={`max-w-4xl mx-auto text-center opacity-0 ${isVisible ? 'animate-fade-in-up' : ''}`}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light leading-tight text-foreground">
            A Athus capacita instituições de saúde a{' '}
            <span className="font-bold text-primary">otimizar sua performance financeira</span>,
            garantindo longevidade e excelência na entrega de valor ao paciente.
          </h2>
        </div>
      </div>
    </section>
  )
}
