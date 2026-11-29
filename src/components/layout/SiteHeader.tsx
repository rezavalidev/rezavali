'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import TelegramLogo from '../home/TelegramLogo'

const navLinks = [
  { href: '#projects', label: 'Projects' },
  { href: '#review', label: 'Review' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
]

export default function SiteHeader() {
  const pathname = usePathname()
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const sectionIds = navLinks.map(({ href }) => href.slice(1))
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    const updateFromScroll = () => {
      const marker = 112
      const candidates = sections.filter((section) => {
        const { top, bottom } = section.getBoundingClientRect()
        return top <= marker && bottom > marker
      })
      const active = candidates.find(
        (section) =>
          !candidates.some(
            (candidate) => candidate !== section && section.contains(candidate),
          ),
      )

      setActiveSection(active?.id ?? null)
    }

    const updateFromHash = () => {
      const id = window.location.hash.slice(1)
      setActiveSection(sectionIds.includes(id) ? id : null)
    }

    updateFromScroll()
    window.addEventListener('scroll', updateFromScroll, { passive: true })
    window.addEventListener('hashchange', updateFromHash)

    return () => {
      window.removeEventListener('scroll', updateFromScroll)
      window.removeEventListener('hashchange', updateFromHash)
    }
  }, [])

  return (
    <header className="border-light-outline-variant bg-light-surface-container-lowest sticky top-0 z-30 border-b">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <Link
          href="/"
          aria-label="Reza Vali home"
          className="group flex shrink-0 items-center gap-2 transition-opacity hover:opacity-80"
        >
          <TelegramLogo />
          <span className="font-headline text-[21px] leading-none font-bold tracking-[-0.045em]">
            <span className="text-light-on-surface">Reza</span>
            <span className="text-light-primary"> Vali</span>
          </span>
        </Link>
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navLinks.map(({ href, label }) => {
            const isActive = activeSection === href.slice(1)

            return (
              <a
                key={href}
                href={`/${href}`}
                aria-current={isActive ? 'location' : undefined}
                className={`border-b-2 py-1 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'border-light-primary text-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-primary border-transparent'
                }`}
              >
                {label}
              </a>
            )
          })}
          <Link
            href="/contact"
            aria-current={pathname === '/contact' ? 'page' : undefined}
            className={`border-b-2 py-1 text-sm font-semibold transition-colors ${
              pathname === '/contact'
                ? 'border-light-primary text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary border-transparent'
            }`}
          >
            Contact
          </Link>
        </nav>
        <Link
          href="/contact"
          className="from-light-inverse-surface via-light-primary to-light-primary-container hidden shrink-0 items-center justify-center gap-1 rounded-full bg-gradient-to-r px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95 lg:inline-flex"
        >
          <span aria-hidden="true">➤</span>
          <span>Let&apos;s Talk</span>
        </Link>
        <button
          type="button"
          aria-label={
            isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="text-light-on-surface-variant hover:text-light-primary inline-flex size-10 items-center justify-center rounded-full transition-colors md:hidden"
        >
          {isMenuOpen ? (
            <X aria-hidden="true" size={22} />
          ) : (
            <Menu aria-hidden="true" size={22} />
          )}
        </button>
        <nav
          id="mobile-navigation"
          aria-label="Mobile primary navigation"
          className={`border-light-outline-variant bg-light-surface-container-lowest divide-light-outline-variant/50 absolute top-full right-6 left-auto z-40 w-[calc(100vw-3rem)] max-w-sm flex-col divide-y rounded-xl border p-3 shadow-lg lg:hidden ${
            isMenuOpen ? 'flex' : 'hidden'
          }`}
        >
          {navLinks.map(({ href, label }) => {
            const isActive = activeSection === href.slice(1)

            return (
              <a
                key={href}
                href={`/${href}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setIsMenuOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-light-surface-container text-light-primary'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary'
                }`}
              >
                {label}
              </a>
            )
          })}
          <Link
            href="/contact"
            onClick={() => setIsMenuOpen(false)}
            className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
              pathname === '/contact'
                ? 'bg-light-surface-container text-light-primary'
                : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary'
            }`}
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  )
}
