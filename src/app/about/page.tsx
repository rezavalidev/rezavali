import AboutCtaSection from '@/components/about/AboutCtaSection'
import AboutHeroSection from '@/components/about/AboutHeroSection'
import CoreStackSection from '@/components/about/CoreStackSection'
import HowIBuildSection from '@/components/about/HowIBuildSection'

export default function AboutPage() {
  return (
    <main className="min-h-screen flex-1 bg-light-surface font-body text-light-on-surface antialiased">
      <AboutHeroSection />
      <HowIBuildSection />
      <CoreStackSection />
      <AboutCtaSection />
    </main>
  )
}
