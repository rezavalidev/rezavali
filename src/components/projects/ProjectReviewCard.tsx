import Image from 'next/image'
import { Star } from 'lucide-react'

type ProjectReviewCardProps = {
  label: string
  quote: string
  clientName: string
  clientRole: string
  initials: string
  avatarSrc?: string
}

export default function ProjectReviewCard({
  label,
  quote,
  clientName,
  clientRole,
  initials,
  avatarSrc,
}: ProjectReviewCardProps) {
  return (
    <article className="border-light-outline-variant bg-light-surface-container-lowest flex flex-col gap-4 rounded-xl border p-6 lg:p-8">
      <div className="flex items-center justify-between">
        <div
          className="text-rating-gold flex items-center gap-0.5"
          aria-label="5 out of 5 stars"
        >
          {Array.from({ length: 5 }, (_, index) => (
            <Star
              key={index}
              className="size-4 fill-current"
              aria-hidden="true"
            />
          ))}
        </div>
        <span className="text-light-primary font-mono text-xs">{label}</span>
      </div>

      <blockquote className="text-light-on-surface text-lg leading-7 text-pretty">
        {quote}
      </blockquote>

      <div className="border-light-outline-variant flex items-center gap-2 border-t pt-2">
        {avatarSrc ? (
          <Image
            src={avatarSrc}
            alt=""
            width={44}
            height={44}
            className="size-11 rounded-full object-cover"
          />
        ) : (
          <span
            className="bg-light-surface-container text-light-primary flex size-11 items-center justify-center rounded-full text-sm font-semibold"
            aria-hidden="true"
          >
            {initials}
          </span>
        )}
        <div className="flex flex-col">
          <span className="font-headline text-base font-semibold">
            {clientName}
          </span>
          <span className="text-light-on-surface-variant text-xs font-semibold">
            {clientRole}
          </span>
        </div>
      </div>
    </article>
  )
}
