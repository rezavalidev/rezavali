import Image from 'next/image'
import ButtonArrow from './ButtonArrow'

export default function HeroSection() {
  return (
    <section className="border-light-outline-variant from-light-surface via-light-surface-container-low to-light-surface-container-highest overflow-hidden border-b bg-gradient-to-br lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center">
      <div className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="grid items-center gap-8 md:grid-cols-12">
          <div className="flex flex-col gap-6 md:col-span-7">
            <span className="border-light-outline-variant text-light-primary inline-flex w-fit items-center gap-1.5 rounded-full border bg-white px-3 py-1.5 text-xs font-semibold">
              <span aria-hidden="true">➤</span>
              Telegram Mini Apps &amp; Portfolio Developer
            </span>
            <h1 className="text-light-on-surface max-w-3xl text-[32px] leading-[38px] font-bold tracking-tight lg:text-[52px] lg:leading-[58px]">
              Turning Ideas into Engaging{' '}
              <span className="text-light-primary">Telegram</span> Mini Apps
              &amp; Sites
            </h1>
            <p className="text-light-on-surface-variant/60 max-w-2xl text-lg leading-8">
              I build beautiful, high-performance Telegram Mini Apps, TON
              integrations, and bilingual Payload CMS portfolio websites that
              bring real value to users and businesses.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="from-light-inverse-surface via-light-primary to-light-primary-container inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95"
              >
                <span aria-hidden="true">➤</span>
                <span>View My Projects</span>
                <ButtonArrow />
              </a>
              <a
                href="mailto:rezavalidev@proton.me"
                className="border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low inline-flex items-center justify-center gap-2 rounded-full border bg-white px-6 py-3 text-sm font-semibold transition-colors"
              >
                <span>Start a Project</span>
                <ButtonArrow />
              </a>
            </div>
          </div>

          <div className="hidden justify-end md:col-span-5 md:flex">
            <div className="relative flex h-[300px] w-full max-w-[500px] items-center justify-center lg:h-[420px]">
              <Image
                src="/svgs/hero-graphic.svg"
                alt="Angled smartphone displaying a Telegram Mini App with a mountain landscape and Open App button"
                width={500}
                height={420}
                className="h-[250px] w-auto max-w-full object-contain lg:h-[350px]"
              />
              <span className="border-light-outline-variant text-light-on-surface absolute top-0 left-0 inline-flex items-center gap-1.5 rounded-full border bg-white px-2 py-1 text-[10px] font-semibold shadow-sm lg:px-3.5 lg:py-1.5 lg:text-xs">
                <span
                  aria-hidden="true"
                  className="bg-telegram-accent h-2 w-2 rounded-full"
                />
                Telegram Mini Apps
              </span>
              <span className="border-light-outline-variant text-light-primary absolute top-0 right-0 inline-flex items-center gap-1.5 rounded-full border bg-white px-2 py-1 text-[10px] font-semibold shadow-sm lg:px-3.5 lg:py-1.5 lg:text-xs">
                <span
                  aria-hidden="true"
                  className="bg-rating-gold h-2 w-2 rounded-full"
                />
                TON Connect
              </span>
              <span className="border-light-outline-variant text-light-on-surface absolute right-0 bottom-0 inline-flex items-center gap-1.5 rounded-full border bg-white px-2 py-1 text-[10px] font-semibold shadow-sm lg:px-3.5 lg:py-1.5 lg:text-xs">
                <span
                  aria-hidden="true"
                  className="bg-success h-2 w-2 rounded-full"
                />
                Payload CMS
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
