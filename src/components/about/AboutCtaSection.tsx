import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function AboutCtaSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14 lg:py-16">
      <div className="from-light-inverse-surface via-light-primary to-light-primary-container text-light-inverse-on-surface flex flex-col justify-between gap-6 rounded-2xl bg-gradient-to-br p-8 lg:flex-row lg:items-center lg:p-10">
        <div className="flex max-w-2xl flex-col gap-2">
          <h2 className="font-headline text-[26px] leading-8 font-bold tracking-[-0.02em] lg:text-4xl lg:leading-11">
            Have a Telegram Mini App or website in mind?
          </h2>
          <p className="text-[15px] leading-6 opacity-90">
            Share your idea and timeline — I&apos;ll reply with a clear scope
            and architecture plan.
          </p>
        </div>
        <Link
          href="/contact"
          className="bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container inline-flex items-center justify-center gap-2 self-start rounded-full px-6 py-3 text-sm font-semibold whitespace-nowrap transition-colors lg:self-auto"
        >
          Get in Touch
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
