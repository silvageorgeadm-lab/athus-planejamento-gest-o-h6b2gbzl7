import { faqData } from '@/lib/data'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export function FAQ() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="faq" className="bg-background py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="kicker mb-4">Dúvidas frequentes</p>
          <h2 className="text-display-sm md:text-display">Perguntas frequentes</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Tire suas dúvidas sobre como trabalhamos com cada frente de atuação.
          </p>
        </div>

        <div
          ref={ref}
          className={`mx-auto max-w-3xl rounded-2xl border border-border bg-white px-8 opacity-0 ${
            isVisible ? 'animate-fade-in-up' : ''
          }`}
        >
          <Accordion type="single" collapsible>
            {faqData.map((item, index) => (
              <AccordionItem key={item.question} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-base font-semibold text-foreground hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
