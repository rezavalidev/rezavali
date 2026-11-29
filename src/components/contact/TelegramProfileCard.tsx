import Image from 'next/image'
import { Send } from 'lucide-react'

export default function TelegramProfileCard() {
  return (
    <div className="from-light-inverse-surface via-light-primary to-light-primary-container text-light-inverse-on-surface flex flex-col gap-4 rounded-[24px] bg-gradient-to-br p-6 lg:p-8">
      <div className="flex items-center gap-4">
        <Image
          src="/images/rezavali.webp"
          alt="Reza Vali"
          width={56}
          height={56}
          className="border-light-inverse-primary size-14 rounded-full border-2 object-cover"
        />
        <div className="flex flex-col">
          <span className="font-headline text-light-inverse-on-surface text-xl font-semibold">
            Reza Vali
          </span>
          <span className="text-light-inverse-primary font-mono text-xs">
            @rezavalidev on Telegram
          </span>
        </div>
      </div>
      <p className="text-light-inverse-on-surface text-[15px] leading-6 text-pretty opacity-90">
        Prefer a quick chat? Message me directly on Telegram for the fastest
        response on Mini App builds, TON integrations, or custom portfolio
        websites.
      </p>
      <a
        href="https://t.me/rezavalidev"
        target="_blank"
        rel="noreferrer"
        className="bg-light-surface-container-lowest text-light-primary inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors hover:bg-light-surface-container-low"
      >
        <Send className="size-4" aria-hidden="true" />
        Chat on Telegram
      </a>
    </div>
  )
}
