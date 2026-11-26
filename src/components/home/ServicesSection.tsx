import { Box, Send, PanelTop } from 'lucide-react'

const services = [
  {
    icon: Send,
    title: 'Telegram Mini Apps',
    description:
      'Fast, native-feeling web apps inside Telegram with bot workflows, haptic feedback, and zero-friction onboarding.',
    stack: 'TG SDK',
    technologies: 'React',
    timeline: '2-4 Weeks',
  },
  {
    icon: Box,
    title: 'TON & Token Gating',
    description:
      'Wallet verification, recurring TON billing, and automated channel access control built for community monetization.',
    stack: 'TON',
    technologies: 'Connect',
    timeline: '1-3 Weeks',
  },
  {
    icon: PanelTop,
    title: 'Bilingual CMS Sites',
    description:
      'Custom Next.js portfolios and business sites with English/Persian RTL switching and effortless Payload CMS editing.',
    stack: 'Payload',
    technologies: 'EN/FA',
    timeline: '2-3 Weeks',
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-10 lg:py-12">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="bg-telegram-accent h-[5px] w-9 rounded-full" />
          <h2 className="text-[30px] leading-[38px] font-bold tracking-[-0.02em] text-[#071f43] lg:text-[38px] lg:leading-[46px]">
            Services
          </h2>
        </div>
        <a
          href="mailto:rezavalidev@proton.me?subject=Discovery%20Call"
          className="text-light-primary hover:text-light-secondary mb-1 hidden shrink-0 text-sm font-bold transition-colors md:block"
        >
          Book a Discovery Call →
        </a>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon

          return (
            <article
              key={service.title}
              className="border-light-outline-variant flex min-h-[264px] flex-col rounded-[24px] border bg-white px-6 py-5"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-gradient-to-br from-[#2469a0] to-[#003b68] text-white">
                  <Icon
                    className="h-6 w-6"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                </div>
                <span className="text-light-primary mt-2 font-mono text-[11px] leading-4 font-semibold tracking-[0.02em]">
                  {service.stack} · {service.technologies}
                </span>
              </div>

              <h3 className="mb-2 text-[21px] leading-7 font-bold tracking-[-0.01em]">
                {service.title}
              </h3>
              <p className="text-light-on-surface-variant text-[16px] leading-[25px]">
                {service.description}
              </p>

              <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                <a
                  href={`mailto:rezavalidev@proton.me?subject=${encodeURIComponent(service.title)}%20Service`}
                  className="text-light-primary hover:text-light-secondary text-[13px] font-bold transition-colors"
                >
                  Request Service →
                </a>
                <span className="text-light-primary font-mono text-[11px] leading-4 font-semibold">
                  {service.timeline}
                </span>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
