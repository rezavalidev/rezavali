import ContactHeroSection from '@/components/contact/ContactHeroSection'
import ContactSection from '@/components/contact/ContactSection'

export default function ContactPage() {
  return (
    <main className="min-h-screen flex-1 bg-light-surface font-body text-light-on-surface antialiased">
      <ContactHeroSection />
      <ContactSection />
    </main>
  )
}
