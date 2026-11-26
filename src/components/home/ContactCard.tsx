import { Rocket } from 'lucide-react'
import ButtonArrow from './ButtonArrow'

export default function ContactCard() {
  return (
    <article className="flex min-h-[316px] flex-col items-center justify-center gap-4 rounded-[24px] border border-light-outline-variant bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-surface-container-high p-6 text-center sm:p-8 lg:col-span-5">
      <span
        className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-light-primary"
        aria-hidden="true"
      >
        <Rocket className="h-6 w-6" strokeWidth={2.2} />
      </span>
      <h2 className="max-w-[18rem] text-2xl leading-[1.25] font-bold">
        Let&apos;s build something amazing together!
      </h2>
      <p className="max-w-sm text-base leading-6 text-light-on-surface-variant">
        Available for new Telegram Mini Apps, TON integrations, and custom CMS
        websites.
      </p>
      <a
        href="mailto:rezavalidev@proton.me"
        className="inline-flex items-center justify-center gap-1 rounded-full bg-gradient-to-r from-light-inverse-surface via-light-primary to-light-primary-container px-6 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition-opacity hover:opacity-95"
      >
        Start a Project <ButtonArrow />
      </a>
    </article>
  )
}
