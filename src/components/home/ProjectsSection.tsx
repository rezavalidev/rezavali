import Image from 'next/image'

const projects = [
  {
    badge: 'Product · Ready',
    title: 'ChainBouncer',
    description: 'Token-gated access for Telegram channels & groups.',
    href: 'https://t.me/ChainBouncerBot/app?startapp=h3756zw5ufkszrugnpfqa2el',
    format: 'Telegram Mini App',
    image: '/images/chainbouncer.webp',
    imageAlt: 'ChainBouncer token-gated access screen',
    imageFit: 'object-cover',
    gradient: 'from-sky-50 via-cyan-50 to-white',
    imageGradient: 'from-slate-100 via-sky-100 to-cyan-100',
  },
  {
    badge: 'Experimental',
    title: 'GuildPass',
    description: 'Subscription-based access & TON billing Mini App.',
    href: 'https://t.me/GuildPassBot/app?startapp=rf0adp3ubqqgc82g1tugtvgw',
    format: 'Telegram Mini App',
    image: '/images/guildpass.webp',
    imageAlt: 'GuildPass subscription app displayed on a phone',
    imageFit: 'object-cover',
    gradient: 'from-violet-50 via-indigo-50 to-white',
    imageGradient: 'from-violet-100 via-indigo-100 to-sky-100',
  },
  {
    badge: 'Delivered',
    title: 'Morteza Khorsandi',
    description: 'Bilingual EN/FA woodturning portfolio with Payload CMS.',
    href: 'mailto:rezavalidev@proton.me?subject=Morteza%20Khorsandi%20case%20study',
    format: 'Portfolio Site',
    image: '/images/morteza-khorsandi.webp',
    imageAlt: 'Morteza Khorsandi woodturning portfolio displayed on a laptop',
    imageFit: 'object-cover',
    gradient: 'from-amber-50 via-orange-50 to-white',
    imageGradient: 'from-amber-100 via-orange-100 to-yellow-100',
  },
]

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-16"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="from-light-primary to-telegram-accent h-1 w-8 rounded-full bg-gradient-to-r" />
          <h2 className="text-light-on-surface text-[26px] leading-8 font-bold lg:text-[36px] lg:leading-[44px]">
            Featured Projects
          </h2>
        </div>
        <span className="text-light-primary hidden text-sm font-semibold sm:block">
          Click any project for case study →
        </span>
      </div>
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map(
          ({
            badge,
            title,
            description,
            href,
            format,
            image,
            imageAlt,
            imageFit,
            gradient,
            imageGradient,
          }) => (
            <a
              key={title}
              href={href}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-white/80 bg-gradient-to-br ${gradient} text-light-on-surface focus-visible:outline-light-primary shadow-sm shadow-slate-900/5 transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/10 focus-visible:outline-2 focus-visible:outline-offset-4`}
            >
              <div
                className={`relative aspect-video overflow-hidden bg-gradient-to-br ${imageGradient}`}
              >
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className={imageFit}
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                <div className="flex flex-col gap-4">
                  <span
                    className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-black/5 ring-inset ${
                      title === 'Morteza Khorsandi'
                        ? 'bg-success-container text-on-success-container'
                        : 'text-light-on-surface-variant bg-white/70'
                    }`}
                  >
                    {badge}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-2xl font-bold">{title}</h3>
                    <p className="text-light-on-surface-variant text-[15px] leading-6">
                      {description}
                    </p>
                  </div>
                </div>
                <div className="border-light-outline-variant/50 flex items-center justify-between border-t pt-4">
                  <span className="text-light-primary text-sm font-semibold group-hover:underline">
                    View Case Study →
                  </span>
                  <span className="text-light-on-surface-variant font-mono text-xs">
                    {format}
                  </span>
                </div>
              </div>
            </a>
          ),
        )}
      </div>
    </section>
  )
}
