export default function SiteFooter() {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-lowest">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-6 py-6 sm:flex-row sm:items-center">
        <span className="text-xs font-semibold text-light-on-surface-variant">
          © 2026 Reza Vali. All rights reserved.
        </span>
        <div className="flex items-center gap-4 font-mono text-xs text-light-primary">
          <a href="https://github.com/rezavalidev" className="hover:underline">
            GitHub
          </a>
          <a href="https://x.com/rezavalidev" className="hover:underline">
            X
          </a>
          <a href="https://t.me/rezavalidev" className="hover:underline">
            Telegram
          </a>
          <span className="text-light-on-surface-variant">Build · Share · Grow</span>
        </div>
      </div>
    </footer>
  )
}
