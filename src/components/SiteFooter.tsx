import { Link } from 'react-router-dom'
import { SISTER_SITE, SITE_TAGLINE } from '../lib/site'
import Wordmark from './Wordmark'

const SiteFooter = () => {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-4 py-12 text-center sm:px-6 lg:px-10">
        <Link to="/" className="font-display text-3xl tracking-[-0.02em] text-plum">
          <Wordmark />
        </Link>
        <p className="font-serif text-lg italic text-ink/65">{SITE_TAGLINE}</p>
        <p className="mt-6 text-[0.95rem] text-ink/70">
          Also by me:{' '}
          <a
            href={SISTER_SITE.url}
            className="font-medium text-ink underline decoration-ink/30 underline-offset-4 transition hover:text-accent"
          >
            {SISTER_SITE.name}
          </a>
          <span className="text-ink/55"> · {SISTER_SITE.blurb}</span>
        </p>
        <p className="mt-4 text-sm text-ink/55">© {new Date().getFullYear()} Neelofar Khan</p>
      </div>
    </footer>
  )
}

export default SiteFooter
