import type { ReactNode } from 'react'
import TelegramCta from '@/components/common/TelegramCta'

type ProjectHeroProps = {
  badges: string[]
  handle: string
  title: string
  description: string
  highlights: ReactNode
  technologies: ReactNode
  children: ReactNode
  ctaHref?: string
  ctaLabel?: string
}

export default function ProjectHero({
  badges,
  handle,
  title,
  description,
  highlights,
  technologies,
  children,
  ctaHref = 'https://t.me/ChainBouncerBot/app?startapp=h3756zw5ufkszrugnpfqa2el',
  ctaLabel = 'Open ChainBouncer Demo in Telegram',
}: ProjectHeroProps) {
  return (
    <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:items-start lg:gap-8">
      <div className="flex flex-col gap-6 lg:col-span-7">
        <div className="flex flex-wrap items-center gap-2">
          {badges.map((badge) => (
            <span
              key={badge}
              className="bg-light-surface-container text-light-primary rounded-full px-3 py-1 text-xs font-semibold"
            >
              {badge}
            </span>
          ))}
          <span className="text-light-on-surface-variant border-light-outline-variant bg-light-surface-container-low rounded-full border px-3 py-1 font-mono text-xs">
            {handle}
          </span>
        </div>

        <h1 className="font-headline text-[32px] leading-[38px] font-bold tracking-[-0.025em] text-balance lg:text-[52px] lg:leading-[58px]">
          {title}
        </h1>

        <p className="text-light-on-surface-variant max-w-prose text-lg leading-7 text-pretty">
          {description}
        </p>

        {highlights}
        {technologies}
        <TelegramCta
          href={ctaHref}
          label={ctaLabel}
        />
      </div>
      <div className="flex flex-col items-center gap-2 lg:col-span-5">
        {children}
      </div>
    </section>
  )
}
