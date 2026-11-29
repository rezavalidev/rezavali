import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function ContactHeroSection() {
  return (
    <section className="border-b border-light-outline-variant bg-gradient-to-br from-light-surface via-light-surface-container-low to-light-surface-container-highest py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6">
        <Link
          href="/"
          className="text-light-primary inline-flex self-start items-center gap-1 text-sm font-semibold hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Home
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-success-container text-on-success-container inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold">
            <span
              className="bg-success size-2 rounded-full"
              aria-hidden="true"
            />
            Available for New Projects
          </span>
          <span className="text-light-primary font-mono text-xs">
            Reply within 24 hours
          </span>
        </div>
        <h1 className="font-headline max-w-5xl text-[32px] leading-[38px] font-bold tracking-[-0.02em] text-balance lg:text-[52px] lg:leading-[58px]">
          Let&apos;s Build Your{' '}
          <span className="text-light-primary">
            Telegram Mini App
          </span>{' '}
          or Portfolio Site.
        </h1>
        <p className="text-light-on-surface-variant max-w-2xl text-[18px] leading-7 text-pretty">
          Tell me what you&apos;re launching—whether it&apos;s a
          TON-connected Mini App, a custom Telegram bot, or a bilingual
          Payload CMS portfolio website.
        </p>
      </div>
    </section>
  )
}
