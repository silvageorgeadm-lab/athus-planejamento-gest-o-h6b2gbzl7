import { Hero } from '@/components/sections/Hero'
import { PainPoints } from '@/components/sections/PainPoints'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { WhyAthus } from '@/components/sections/WhyAthus'
import { TargetAudience } from '@/components/sections/TargetAudience'
import { Positioning } from '@/components/sections/Positioning'
import { FAQ } from '@/components/sections/FAQ'
import { ContactForm } from '@/components/sections/ContactForm'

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
    </div>
  )
}

export default Index
