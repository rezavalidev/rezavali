import AboutSection from '@/components/home/AboutSection'
import HeroSection from '@/components/home/HeroSection'
import ProjectsSection from '@/components/home/ProjectsSection'
import ReviewSection from '@/components/home/ReviewSection'
import ServicesSection from '@/components/home/ServicesSection'

export default function Home() {
  return (
    <div className="bg-light-surface font-body text-light-on-surface min-h-screen antialiased">
      <main id="top" className="flex-1">
        <HeroSection />
        <ProjectsSection />
        <ReviewSection />
        <ServicesSection />
        <AboutSection />
      </main>
    </div>
  )
}
