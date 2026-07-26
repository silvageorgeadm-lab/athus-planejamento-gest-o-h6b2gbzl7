import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export function Positioning() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="panel-dark mesh-petrol shadow-panel px-6 py-20 sm:px-12 lg:px-20 lg:py-28">
          <div
            className="wave-lines pointer-events-none absolute -left-20 top-0 h-full w-64 opacity-40"
            aria-hidden="true"
          />
          <div
            ref={ref}
            className={`relative mx-auto max-w-4xl text-center opacity-0 ${
              isVisible ? 'animate-fade-in-up' : ''
            }`}
          >
            <p className="kicker-on-dark mb-6">Nosso posicionamento</p>
            <h2 className="text-display-sm leading-[1.2] text-white md:text-display">
              A Athus capacita instituições de saúde a{' '}
              <span className="text-peach">otimizar sua performance financeira</span>, garantindo
              longevidade e excelência na entrega de valor ao paciente.
            </h2>
          </div>
        </div>
      </div>
    </section>
  )
}
