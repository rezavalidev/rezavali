import { ArrowUpRight } from 'lucide-react'

type TelegramCtaProps = {
  href?: string
  label?: string
  className?: string
}

export default function TelegramCta({
  href = 'https://t.me/rezavalidev',
  label = 'Chat on Telegram',
  className = '',
}: TelegramCtaProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`text-light-primary inline-flex w-fit items-center gap-2 text-sm font-semibold underline-offset-4 transition-colors hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`}
    >
      {label}
      <ArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  )
}
