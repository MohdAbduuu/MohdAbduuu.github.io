import { useEffect, useState } from 'react'
import { links, navItems, profile } from '../content/site'
import { ArrowUpRight, CloseIcon, MenuIcon } from './Icons'

export function Header({ activeSection }: { activeSection: string }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)')
    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    mediaQuery.addEventListener('change', handleMediaChange)
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-steel/25 bg-oxford/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6 md:px-10">
        <a
          href="#home"
          onClick={closeMenu}
          className="inline-flex min-h-[44px] items-center text-sm font-semibold tracking-tight text-moonlight transition-colors hover:text-frost"
        >
          {profile.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`inline-flex min-h-[44px] items-center text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-moonlight'
                    : 'text-frost hover:text-moonlight'
                }`}
              >
                {item.label}
              </a>
            )
          })}

          <a
            href={links.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-steel/60 px-3.5 text-sm font-medium text-moonlight transition-colors hover:border-frost hover:bg-storm/50"
          >
            <span>Resume</span>
            <ArrowUpRight />
            <span className="sr-only"> (PDF, opens in new tab)</span>
          </a>
        </nav>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-steel/50 text-moonlight transition-colors hover:border-frost md:hidden"
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-steel/25 bg-oxford px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-steel/20">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={closeMenu}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-[48px] items-center text-base font-medium ${
                      isActive ? 'text-moonlight' : 'text-frost'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
            <li>
              <a
                href={links.resume}
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
                className="flex min-h-[48px] items-center gap-2 text-base font-medium text-moonlight"
              >
                <span>Resume (PDF)</span>
                <ArrowUpRight />
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
