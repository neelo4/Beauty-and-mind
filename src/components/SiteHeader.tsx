import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SITE_TAGLINE } from '../lib/site'
import Wordmark from './Wordmark'

const menuLinks = [
  { label: 'Home', to: '/' },
  { label: 'Stories', to: '/#stories' },
  { label: 'About', to: '/#about' },
  { label: 'Write to me', to: '/#write' },
]

const SiteHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="relative mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 md:pb-12 md:pt-8 lg:px-10">
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2 sm:gap-4 md:grid-cols-[1fr_auto_1fr]">
        <div className="flex items-center gap-8">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="-ml-1 flex h-10 w-10 flex-col items-start justify-center gap-[7px] p-1 text-ink"
          >
            <span
              className={`block h-[1.5px] w-7 bg-current transition-transform duration-300 ${menuOpen ? 'translate-y-[8.5px] rotate-45' : ''}`}
            />
            <span
              className={`block h-[1.5px] w-7 bg-current transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`block h-[1.5px] w-7 bg-current transition-transform duration-300 ${menuOpen ? '-translate-y-[8.5px] -rotate-45' : ''}`}
            />
          </button>
        </div>

        <Link to="/" className="flex flex-col items-center text-center text-plum" onClick={closeMenu}>
          <span className="whitespace-nowrap font-display text-[2.1rem] font-normal leading-none tracking-[-0.02em] sm:text-6xl md:text-7xl">
            <Wordmark />
          </span>
          <span className="mt-3 font-serif text-[0.95rem] italic text-ink/65 sm:text-lg md:text-xl">
            {SITE_TAGLINE}
          </span>
        </Link>

        <nav className="flex h-10 w-10 items-center justify-end gap-7 text-[1.05rem] text-ink/85 md:w-auto">
          <Link to="/#stories" className="hidden transition hover:text-accent md:inline">
            Stories
          </Link>
          <Link to="/#about" className="hidden transition hover:text-accent md:inline">
            About
          </Link>
        </nav>
      </div>
      <div className="mt-6 h-px bg-line md:mt-8" aria-hidden="true" />

      {menuOpen ? (
        <nav
          id="site-menu"
          className="absolute left-4 right-4 top-full z-20 border border-line bg-card px-6 py-5 shadow-[0_20px_40px_-24px_rgba(42,41,38,0.35)] sm:left-6 sm:right-auto sm:w-72 lg:left-10"
        >
          <ul className="flex flex-col gap-3">
            {menuLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  onClick={closeMenu}
                  className="block font-display text-2xl text-ink transition hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}

export default SiteHeader
