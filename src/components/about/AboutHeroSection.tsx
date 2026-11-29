import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Send, UserRound } from 'lucide-react'

export default function AboutHeroSection() {
  return (
    <section className="border-b border-light-outline-variant bg-gradient-to-br from-light-surface via-light-surface-container-low to-light-surface-container-highest">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:py-16">
        <Link
          href="/"
          className="text-light-primary mb-8 inline-flex items-center gap-1 text-sm font-semibold hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Home
        </Link>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <span className="border-light-outline-variant bg-light-surface-container-lowest text-light-primary inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold">
              <UserRound className="size-4" aria-hidden="true" />
              Independent Developer · Telegram &amp; Web
            </span>
            <h1 className="font-headline text-[32px] leading-[38px] font-bold tracking-[-0.02em] text-balance lg:text-[52px] lg:leading-[58px]">
              Crafting <span className="text-light-primary">Telegram Mini Apps</span>{' '}
              &amp; Bilingual Web Experiences
            </h1>
            <p className="text-light-on-surface-variant max-w-prose text-lg leading-7 text-pretty">
              I&apos;m Reza Vali, a full-stack product engineer focused on
              building fast, native-feeling Telegram Mini Apps, TON Connect
              integrations, and bilingual Payload CMS websites that clients can
              manage effortlessly.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="from-light-inverse-surface via-light-primary to-light-primary-container inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r px-6 py-3 text-sm font-semibold whitespace-nowrap text-white transition-opacity hover:opacity-95"
              >
                <Send className="size-4" aria-hidden="true" />
                Start a Project
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#projects"
                className="border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold whitespace-nowrap transition-colors"
              >
                View My Work
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <article className="border-light-outline-variant bg-light-surface-container-lowest flex w-full max-w-sm flex-col items-center gap-4 rounded-2xl border p-6 text-center shadow-sm">
              <Image
                src="/images/rezavali.webp"
                alt="Reza Vali"
                width={160}
                height={160}
                className="border-light-surface-container size-40 rounded-full border-4 object-cover"
              />
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-xl font-semibold">
                  Reza Vali
                </h2>
                <p className="text-light-primary font-mono text-xs">
                  React · Next.js · TON · Payload CMS
                </p>
              </div>
              <div className="border-light-outline-variant grid w-full grid-cols-2 gap-2 border-t pt-4">
                <div className="bg-light-surface-container-low flex flex-col rounded-xl p-2">
                  <span className="font-headline text-xl font-semibold">
                    3+ Yrs
                  </span>
                  <span className="text-light-on-surface-variant text-xs font-semibold">
                    Product Dev
                  </span>
                </div>
                <div className="bg-light-surface-container-low flex flex-col rounded-xl p-2">
                  <span className="font-headline text-xl font-semibold">
                    EN / FA
                  </span>
                  <span className="text-light-on-surface-variant text-xs font-semibold">
                    Bilingual RTL
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
