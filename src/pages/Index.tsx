import { Hero } from '@/components/sections/Hero'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { WhyAthus } from '@/components/sections/WhyAthus'
import { TargetAudience } from '@/components/sections/TargetAudience'
import { Positioning } from '@/components/sections/Positioning'
import { ContactForm } from '@/components/sections/ContactForm'

const Index = () => {
  return (
    <div className="w-full overflow-hidden">
      <Hero />
      <Positioning />
      <ServicesGrid />
      <WhyAthus />
      <TargetAudience />
      <ContactForm />
    </div>
  )
}

export default Index
