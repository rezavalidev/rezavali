import type { Metadata } from 'next'
import Image from 'next/image'
import BackLink from '@/components/common/BackLink'
import ProjectCallout from '@/components/projects/ProjectCallout'
import ProjectHero from '@/components/projects/ProjectHero'
import ProjectTechnologyTags from '@/components/projects/ProjectTechnologyTags'
import ProjectHighlights from '@/components/projects/ProjectHighlights'
import ProjectReviewCard from '@/components/projects/ProjectReviewCard'

export const metadata: Metadata = {
  title: 'Morteza Khorsandi — Case Study | Reza Vali',
  description:
    'A custom bilingual portfolio website for contemporary woodturning artist Morteza Khorsandi, with a gallery, process showcase, journal, and Payload CMS.',
}

const highlights = [
  { title: 'Payload CMS', detail: 'Works, Blog, YouTube & Events' },
  { title: 'Bilingual RTL', detail: 'English & Persian Switcher' },
  { title: 'Self-Managed Content', detail: 'Publish New Work Independently' },
]

const technologies = ['Next.js', 'Payload CMS', 'i18n RTL', 'Gallery + Journal']

export default function MortezaKhorsandiProjectPage() {
  return (
    <main className="bg-light-surface font-body text-light-on-surface min-h-screen flex-1 antialiased">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 lg:gap-8 lg:py-16">
        <BackLink href="/#projects" label="Back to All Projects" />

        <ProjectHero
          badges={['Delivered Client Site']}
          handle="Bilingual EN / فارسی"
          title="Morteza Khorsandi"
          description="A custom bilingual portfolio website for contemporary woodturning artist Morteza Khorsandi. Designed with an editorial Gallery, Process showcase, and Journal (blog posts, YouTube videos, and events), backed by Payload CMS so he can publish and edit everything independently."
          highlights={<ProjectHighlights items={highlights} />}
          technologies={<ProjectTechnologyTags items={technologies} />}
          ctaHref="https://mortezakhorsandi.vercel.app/"
          ctaLabel="View the Live Site"
        >
          <div className="flex w-full flex-col items-center gap-2">
            <div className="border-light-outline-variant bg-light-inverse-surface w-full overflow-hidden rounded-xl border shadow-lg">
              <Image
                src="/images/mortezakhorsandi.webp"
                alt="Morteza Khorsandi portfolio website"
                width={1920}
                height={1080}
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="h-auto w-full"
              />
            </div>
            <span className="text-light-on-surface-variant font-mono text-xs">
              mortezakhorsandi.com
            </span>
          </div>
        </ProjectHero>

        <ProjectReviewCard
          label="Verified Client Review"
          quote="Reza built a portfolio website that truly represents my woodturning craft. English and Persian switching works seamlessly, and with Payload CMS I can add new gallery works, journal posts, YouTube videos, and events on my own in minutes."
          clientName="Morteza Khorsandi"
          clientRole="Contemporary Woodturning Artist"
          initials="MK"
          avatarSrc="/images/morteza-khorsandi.webp"
        />

        <ProjectCallout
          title="Need a bilingual portfolio website?"
          description="I can build a polished portfolio with a gallery, journal, and easy-to-manage CMS."
          actionLabel="Start a Project"
          href="/contact"
        />
      </div>
    </main>
  )
}
