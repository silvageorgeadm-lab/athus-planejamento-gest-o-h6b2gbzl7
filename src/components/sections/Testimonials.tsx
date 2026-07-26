import { Quote } from 'lucide-react'
import { testimonialsData } from '@/lib/data'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

/**
 * ATENÇÃO: `testimonialsData` contém texto de exemplo.
 * Substitua por depoimentos reais e autorizados por escrito, ou remova
 * esta seção de `src/pages/Index.tsx` até ter material aprovado.
 */
export function Testimonials() {
  const { ref, isVisible } = useScrollAnimation(0.05)

  return (
    <section id="depoimentos" className="bg-secondary/40 py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="kicker mb-4">Prova social</p>
          <h2 className="text-display-sm md:text-display">
            Instituições que evoluíram a gestão com a Athus
          </h2>
        </div>

        <div ref={ref} className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonialsData.map((item, index) => (
            <figure
              key={index}
              className={`flex flex-col justify-between rounded-2xl border border-border bg-white p-8 opacity-0 ${
                isVisible ? 'animate-fade-in-up' : ''
              }`}
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <Quote className="h-8 w-8 text-primary/30" strokeWidth={1.5} />
              <blockquote className="mt-6 text-lg leading-relaxed text-foreground">
                {item.quote}
              </blockquote>
              <figcaption className="mt-8 border-t border-border pt-6">
                <p className="font-semibold text-foreground">{item.name}</p>
                <p className="text-sm text-muted-foreground">
                  {item.role} — {item.company}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
