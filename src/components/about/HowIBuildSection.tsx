import { Languages, Smartphone, WalletCards } from 'lucide-react'

const approaches = [
  {
    icon: Smartphone,
    iconClass: 'from-light-inverse-surface via-light-primary to-light-primary-container',
    title: 'Telegram-Native Feel',
    description:
      'I design around Telegram’s WebView lifecycle, theme params, and haptic APIs so every Mini App feels instant and native on iOS, Android, and Desktop.',
  },
  {
    icon: WalletCards,
    iconClass: 'from-light-inverse-surface via-light-secondary to-light-primary',
    title: 'Reliable TON Flows',
    description:
      'From ChainBouncer token gating to GuildPass subscription billing, I build clean wallet verification and bot webhook pipelines that never drop users.',
  },
  {
    icon: Languages,
    iconClass: 'from-light-primary via-light-inverse-surface to-light-secondary',
    title: 'Bilingual & Self-Serve',
    description:
      'For portfolio and content sites, I pair Next.js with Payload CMS and full English/Persian RTL support so clients can publish new work in minutes.',
  },
]

export default function HowIBuildSection() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-14 lg:py-16">
      <div className="flex items-center gap-2">
        <span
          className="from-light-primary to-telegram-accent h-1 w-8 rounded-full bg-gradient-to-r"
          aria-hidden="true"
        />
        <h2 className="font-headline text-[26px] leading-8 font-bold tracking-[-0.02em] lg:text-4xl lg:leading-11">
          How I Build
        </h2>
      </div>
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
        {approaches.map(({ icon: Icon, iconClass, title, description }) => (
          <article
            key={title}
            className="border-light-outline-variant bg-light-surface-container-lowest flex flex-col gap-4 rounded-2xl border p-6"
          >
            <span
              className={`text-light-inverse-on-surface inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br ${iconClass}`}
            >
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <h3 className="font-headline text-xl leading-[26px] font-semibold">
              {title}
            </h3>
            <p className="text-light-on-surface-variant text-[15px] leading-6 text-pretty">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
