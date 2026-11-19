import { useState } from 'react'
import type { BlogPost } from '../data/posts'
import { SITE_NAME } from '../lib/site'

type AboutMeProps = {
  latestPost?: BlogPost
}

const FORM_ENDPOINT = import.meta.env.VITE_FEEDBACK_FORM_ENDPOINT ?? ''

const fieldClass =
  'w-full border border-line bg-paper px-4 py-3 text-base text-ink placeholder:text-ink/40 focus:border-plum/60 focus:outline-none focus:ring-1 focus:ring-plum/40'

const AboutMe = ({ latestPost }: AboutMeProps) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'missing'>('idle')

  const canSubmit = FORM_ENDPOINT && message.trim().length > 0

  return (
    <section
      id="about"
      className="grid scroll-mt-8 gap-12 bg-card px-6 py-12 sm:px-10 md:py-16 lg:grid-cols-2 lg:gap-16 lg:px-14"
    >
      <div className="flex flex-col gap-6">
        <img
          src="/images/neelofar-khan.jpeg"
          alt="Neelofar Khan"
          className="h-28 w-28 rounded-full object-cover md:h-32 md:w-32"
        />
        <h2 className="font-display text-4xl font-normal leading-[1.1] tracking-[-0.02em] text-plum md:text-5xl">
          Hello, I’m Neelofar.
        </h2>
        <div className="flex max-w-xl flex-col gap-4 font-serif text-[1.15rem] leading-[1.75] text-ink/85">
          <p>
            Beauty and Mind is where I slow down and write about the things I make and the way making
            them feels: the small details that turn something useful into something lovely, the new tools
            changing how we work, and how to stay curious and steady through it all.
          </p>
          <p>Pull up a chair. I’m glad you’re here.</p>
        </div>
      </div>

      <form
        id="write"
        className="flex scroll-mt-8 flex-col gap-4"
        action={FORM_ENDPOINT || '#'}
        method="POST"
        onSubmit={(event) => {
          if (!FORM_ENDPOINT) {
            event.preventDefault()
            setStatus('missing')
          }
        }}
      >
        <div className="flex flex-col gap-2">
          <span className="font-serif text-[1.02rem] italic text-accent">
            Write to me
          </span>
          <p className="text-base text-ink/70">
            A thought, a question, or something a story stirred up. Your words come straight to me.
          </p>
        </div>
        <input type="hidden" name="site" value={SITE_NAME} />
        {latestPost ? <input type="hidden" name="story" value={latestPost.title} /> : null}
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-ink/70">Name</span>
          <input
            name="name"
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-ink/70">Email (optional, if you’d like a reply)</span>
          <input
            name="_replyto"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-ink/70">Message</span>
          <textarea
            name="message"
            rows={4}
            placeholder="What resonated with you?"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className={fieldClass}
          />
        </label>
        <button
          type={FORM_ENDPOINT ? 'submit' : 'button'}
          disabled={!canSubmit}
          className={`mt-2 inline-flex w-fit items-center justify-center px-7 py-3 text-base font-medium transition ${
            canSubmit ? 'bg-plum text-paper hover:bg-plum/90' : 'cursor-not-allowed bg-ink/10 text-ink/40'
          }`}
        >
          Send
        </button>
        {import.meta.env.DEV && !FORM_ENDPOINT ? (
          <p className="text-xs text-accent">
            Dev note: set VITE_FEEDBACK_FORM_ENDPOINT (e.g. a Formspree URL) to enable this form.
          </p>
        ) : null}
        {status === 'missing' ? (
          <p className="text-sm text-accent">Messages aren’t switched on just yet. Please check back soon.</p>
        ) : null}
      </form>
    </section>
  )
}

export default AboutMe
