import type { Metadata } from 'next'
import BackLink from '@/components/common/BackLink'
import ProjectCallout from '@/components/projects/ProjectCallout'
import ProjectHero from '@/components/projects/ProjectHero'
import ProjectPreviewCard from '@/components/projects/ProjectPreviewCard'
import ProjectTechnologyTags from '@/components/projects/ProjectTechnologyTags'
import ProjectHighlights from '@/components/projects/ProjectHighlights'

export const metadata: Metadata = {
  title: 'GuildPass — Case Study | Reza Vali',
  description:
    'A Telegram Bot and Mini App for recurring paid community access with automated crypto billing, expiration tracking, and revenue splits.',
}

const highlights = [
  { title: 'Crypto Billing', detail: 'TON Subscriptions' },
  { title: 'Auto Expiry', detail: 'Group Access Sync' },
  { title: 'Rev Splits', detail: 'Automated Payouts' },
]

const technologies = [
  'Next.js',
  'Telegram Mini App',
  'TON Connect',
  'PostgreSQL',
]

export default function GuildPassProjectPage() {
  return (
    <main className="bg-light-surface font-body text-light-on-surface min-h-screen flex-1 antialiased">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 lg:gap-8 lg:py-16">
        <BackLink href="/#projects" label="Back to All Projects" />

        <ProjectHero
          badges={['Experimental Project']}
          handle="@GuildPassBot"
          title="GuildPass"
          description="An experimental Telegram Bot & Mini App built to turn Telegram groups or channels into recurring revenue streams with zero manual administration—featuring automated crypto billing, expiration tracking, and revenue splits."
          highlights={<ProjectHighlights items={highlights} />}
          technologies={<ProjectTechnologyTags items={technologies} />}
          ctaHref="https://t.me/GuildPassBot/app?startapp=rf0adp3ubqqgc82g1tugtvgw"
          ctaLabel="Open GuildPass Demo in Telegram"
        >
          <ProjectPreviewCard
            caption="GuildPass Subscription Demo"
            videoSrc="https://embed.wave.video/0cr9LBs5uJB1mObn"
          />
        </ProjectHero>

        <ProjectCallout
          title="Want a custom Telegram subscription bot?"
          description="Let’s adapt this architecture for your paid community or SaaS."
          actionLabel="Discuss Subscription Build"
          href="/contact"
        />
      </div>
    </main>
  )
}
