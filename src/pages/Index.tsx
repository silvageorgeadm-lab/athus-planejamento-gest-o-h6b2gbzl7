import { Hero } from '@/components/sections/Hero'
import { PainPoints } from '@/components/sections/PainPoints'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { WhyAthus } from '@/components/sections/WhyAthus'
import { TargetAudience } from '@/components/sections/TargetAudience'
import { Positioning } from '@/components/sections/Positioning'
import { FAQ } from '@/components/sections/FAQ'
import { ContactForm } from '@/components/sections/ContactForm'
import { Newsletter } from '@/components/sections/Newsletter'

// LogoWall e Testimonials existem em src/components/sections mas não são
// renderizados aqui: os dados que consomem (clientLogos, testimonialsData
// em src/lib/data.ts) são placeholders explícitos. Ative-os quando houver
// logos de clientes e depoimentos reais e autorizados.

const Index = () => {
  return (
    <div className="w-full overflow-hidden">
      <Hero />
      <PainPoints />
      <Positioning />
      <ServicesGrid />
      <WhyAthus />
      <TargetAudience />
      <FAQ />
      <ContactForm />
      <Newsletter />
    </div>
  )
}

export default Index
