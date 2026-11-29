import { AtSign, Code2, Mail } from 'lucide-react'

export default function DirectChannelsCard() {
  return (
    <div className="bg-light-surface-container-lowest border-light-outline-variant flex flex-col gap-4 rounded-[24px] border p-6">
      <h3 className="font-headline text-light-on-surface text-xl font-semibold">
        Direct Channels
      </h3>
      <div className="flex flex-col gap-2">
        <a
          href="mailto:hello@rezavali.dev"
          className="bg-light-surface-container-low border-light-outline-variant hover:border-light-primary flex items-center justify-between rounded-xl border p-3 transition-colors"
        >
          <span className="flex items-center gap-2">
            <Mail
              className="text-light-primary size-5"
              aria-hidden="true"
            />
            <span className="text-light-on-surface text-sm font-semibold">
              Email
            </span>
          </span>
          <span className="text-light-primary font-mono text-xs">
            hello@rezavali.dev
          </span>
        </a>
        <a
          href="https://x.com/rezavalidev"
          target="_blank"
          rel="noreferrer"
          className="bg-light-surface-container-low border-light-outline-variant hover:border-light-primary flex items-center justify-between rounded-xl border p-3 transition-colors"
        >
          <span className="flex items-center gap-2">
            <AtSign
              className="text-light-primary size-5"
              aria-hidden="true"
            />
            <span className="text-light-on-surface text-sm font-semibold">
              X (Twitter)
            </span>
          </span>
          <span className="text-light-primary font-mono text-xs">
            @rezavalidev
          </span>
        </a>
        <a
          href="https://github.com/rezavalidev"
          target="_blank"
          rel="noreferrer"
          className="bg-light-surface-container-low border-light-outline-variant hover:border-light-primary flex items-center justify-between rounded-xl border p-3 transition-colors"
        >
          <span className="flex items-center gap-2">
            <Code2
              className="text-light-primary size-5"
              aria-hidden="true"
            />
            <span className="text-light-on-surface text-sm font-semibold">
              GitHub
            </span>
          </span>
          <span className="text-light-primary min-w-0 break-all text-right font-mono text-xs">
            github.com/rezavalidev
          </span>
        </a>
      </div>
    </div>
  )
}
