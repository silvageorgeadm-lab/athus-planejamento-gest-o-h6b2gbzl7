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
    <section id="faq" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6 tracking-tight text-foreground">
            Perguntas Frequentes
          </h2>
          <p className="text-lg text-muted-foreground font-medium">
            Tire suas dúvidas sobre como trabalhamos com cada frente de atuação.
          </p>
        </div>

        <div
          ref={ref}
          className={`max-w-3xl mx-auto bg-white rounded-2xl border border-border shadow-sm px-8 opacity-0 ${
            isVisible ? 'animate-fade-in-up' : ''
          }`}
        >
          <Accordion type="single" collapsible>
            {faqData.map((item, index) => (
              <AccordionItem key={item.question} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-base font-bold text-foreground hover:no-underline">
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
