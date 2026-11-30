import { useEffect, useRef, useState } from 'react'
import { links } from '../content/site'
import { ArrowUpRight, SectionHeader } from './Icons'

export function Contact() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>(
    'idle',
  )
  const resetTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current)
      }
    }
  }, [])

  const handleCopyEmail = async () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current)
    }

    try {
      if (!navigator.clipboard) {
        throw new Error('Clipboard unavailable')
      }
      await navigator.clipboard.writeText(links.email)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }

    resetTimerRef.current = window.setTimeout(() => {
      setCopyState('idle')
      resetTimerRef.current = null
    }, 2500)
  }

  return (
    <section
      id="contact"
      className="border-t border-steel/20 bg-oxford py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Contact"
              title="Get in touch"
              subtitle="Open to software engineering roles, internships, and collaborative technical projects."
            />
          </div>

          <div className="lg:col-span-6 lg:justify-self-end">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${links.email}`}
                  className="inline-flex min-h-[44px] items-center break-all text-base font-semibold text-moonlight underline decoration-steel underline-offset-4 transition-colors hover:text-frost sm:text-lg"
                >
                  {links.email}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[38px] items-center rounded-md border border-steel/60 px-3.5 font-mono text-xs font-medium text-moonlight transition-colors hover:border-frost hover:bg-storm/50"
                >
                  Copy email
                </button>
              </div>

              {copyState !== 'idle' && (
                <p aria-live="polite" className="text-xs text-frost">
                  {copyState === 'copied'
                    ? 'Copied to clipboard'
                    : 'Could not copy — use the email link above'}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-6 border-t border-steel/25 pt-4 text-sm">
                <a
                  href={links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-frost transition-colors hover:text-moonlight"
                >
                  <span>GitHub</span>
                  <ArrowUpRight />
                  <span className="sr-only"> (opens in new tab)</span>
                </a>

                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-frost transition-colors hover:text-moonlight"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight />
                  <span className="sr-only"> (opens in new tab)</span>
                </a>

                <a
                  href={links.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-frost transition-colors hover:text-moonlight"
                >
                  <span>Resume (PDF)</span>
                  <ArrowUpRight />
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
