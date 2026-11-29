import DirectChannelsCard from './DirectChannelsCard'
import ProjectBriefForm from './ProjectBriefForm'
import TelegramProfileCard from './TelegramProfileCard'

export default function ContactSection() {
  return (
    <section
      id="contact-form"
      className="mx-auto max-w-6xl px-6 py-14 lg:py-16"
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <ProjectBriefForm />
        <aside className="flex flex-col gap-6 lg:col-span-5">
          <TelegramProfileCard />
          <DirectChannelsCard />
        </aside>
      </div>
    </section>
  )
}
