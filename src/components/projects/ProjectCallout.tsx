import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

type ProjectCalloutProps = {
  title: string
  description: string
  actionLabel: string
  href: string
}

export default function ProjectCallout({
  title,
  description,
  actionLabel,
  href,
}: ProjectCalloutProps) {
  return (
    <section className="border-light-outline-variant bg-light-surface-container flex flex-col justify-between gap-6 rounded-xl border p-6 sm:flex-row sm:items-center lg:p-8">
      <div className="flex flex-col gap-2">
        <h2 className="font-headline text-xl leading-[26px] font-semibold tracking-tight">
          {title}
        </h2>
        <p className="text-light-on-surface-variant text-[15px] leading-6">
          {description}
        </p>
      </div>
      <Link
        href={href}
        className="bg-light-primary text-light-on-primary inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full px-5 py-3 text-sm font-semibold transition-colors hover:bg-light-primary-container sm:self-auto"
      >
        {actionLabel}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </section>
  )
}
