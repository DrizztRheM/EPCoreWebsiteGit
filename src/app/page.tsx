import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import ScrollProductSection from '@/components/ScrollProductSection'
import FeaturesSection from '@/components/FeaturesSection'
import CTASection from '@/components/CTASection'

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ScrollProductSection />
      <FeaturesSection />
      <CTASection />
    </main>
  )
}
