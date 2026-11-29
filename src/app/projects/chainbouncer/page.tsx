import type { Metadata } from 'next'
import BackLink from '@/components/common/BackLink'
import ProjectCallout from '@/components/projects/ProjectCallout'
import ProjectHero from '@/components/projects/ProjectHero'
import ProjectPreviewCard from '@/components/projects/ProjectPreviewCard'
import ProjectTechnologyTags from '@/components/projects/ProjectTechnologyTags'
import ProjectHighlights from '@/components/projects/ProjectHighlights'

export const metadata: Metadata = {
  title: 'ChainBouncer — Case Study | Reza Vali',
  description:
    'A Telegram Mini App for TON and Jetton token-gated community access, invite links, and automated member checks.',
}

const highlights = [
  { title: 'Native TON', detail: '& Jetton Gating' },
  { title: '1-Time Links', detail: 'Auto-Expiring' },
  { title: '24/7 Checks', detail: 'Grace Period Flow' },
]

const technologies = [
  'Next.js',
  'Telegram Mini App',
  'TON Connect',
  'PostgreSQL',
]

export default function ChainBouncerProjectPage() {
  return (
    <main className="bg-light-surface font-body text-light-on-surface min-h-screen flex-1 antialiased">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 lg:gap-8 lg:py-16">
        <BackLink href="/#projects" label="Back to All Projects" />

        <ProjectHero
          badges={['Product · Ready for Launch']}
          handle="@ChainBouncerBot"
          title="ChainBouncer"
          description="A white-labeled Telegram Mini App built to automate community moderation and token-gated exclusivity. It instantly verifies native TON or Jetton balances, issues single-use invite links, and removes members who drop below holding thresholds."
          highlights={<ProjectHighlights items={highlights} />}
          technologies={<ProjectTechnologyTags items={technologies} />}
        >
          <ProjectPreviewCard
            caption="ChainBouncer Mini App Demo"
            videoSrc="https://embed.wave.video/6ni24UDpgsL9uutj"
          />
        </ProjectHero>

        <ProjectCallout
          title="Need a token-gated Telegram Mini App?"
          description="I can customize ChainBouncer or build a tailored Mini App for your community."
          actionLabel="Request Similar Build"
          href="/contact"
        />
      </div>
    </main>
  )
}
