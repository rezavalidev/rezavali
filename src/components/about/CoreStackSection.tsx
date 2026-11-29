import {
  Code2,
  Database,
  Layers3,
  Palette,
  Send,
  SquarePen,
  Terminal,
  WalletCards,
} from 'lucide-react'

const technologies = [
  { name: 'React', icon: Code2, color: 'text-light-primary' },
  { name: 'Next.js', icon: Layers3, color: 'text-light-on-surface' },
  { name: 'TypeScript', icon: Terminal, color: 'text-light-primary' },
  { name: 'Tailwind', icon: Palette, color: 'text-light-secondary' },
  { name: 'Postgres', icon: Database, color: 'text-light-primary' },
  { name: 'TON', icon: WalletCards, color: 'text-light-primary' },
  { name: 'Payload', icon: SquarePen, color: 'text-light-on-surface' },
  { name: 'TG API', icon: Send, color: 'text-light-primary' },
]

export default function CoreStackSection() {
  return (
    <section className="border-y border-light-outline-variant bg-light-surface-container-low py-10 lg:py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span
              className="from-light-primary to-telegram-accent h-1 w-8 rounded-full bg-gradient-to-r"
              aria-hidden="true"
            />
            <h2 className="font-headline text-[26px] leading-8 font-bold tracking-[-0.02em] lg:text-4xl lg:leading-11">
              Core Stack
            </h2>
          </div>
          <span className="text-light-primary font-mono text-xs">
            Production-Tested Tools
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
          {technologies.map(({ name, icon: Icon, color }) => (
            <div
              key={name}
              className="border-light-outline-variant bg-light-surface-container-lowest flex flex-col items-center gap-1.5 rounded-2xl border p-4 text-center"
            >
              <Icon className={`size-6 ${color}`} aria-hidden="true" />
              <span className="text-sm font-semibold">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
