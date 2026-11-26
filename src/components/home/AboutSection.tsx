import AboutCard from './AboutCard'
import ContactCard from './ContactCard'

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-y border-light-outline-variant bg-gradient-to-br from-light-surface via-light-surface-container-low to-light-surface-container-high py-14 lg:py-16"
    >
      <div className="mx-auto grid max-w-6xl items-stretch gap-6 px-6 lg:grid-cols-12">
        <AboutCard />
        <ContactCard />
      </div>
    </section>
  )
}
