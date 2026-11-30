import { links } from '../content/site'
import { ArrowUpRight } from './Icons'

export function Footer() {
  return (
    <footer className="border-t border-steel/20 bg-oxford py-8 text-frost">
      <div className="mx-auto flex max-w-6xl items-center justify-end gap-6 px-6 text-xs font-medium md:px-10">
        <a
          href={links.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[44px] items-center gap-1 transition-colors hover:text-moonlight"
        >
          <span>GitHub</span>
          <ArrowUpRight />
          <span className="sr-only"> (opens in new tab)</span>
        </a>

        <a
          href={links.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[44px] items-center gap-1 transition-colors hover:text-moonlight"
        >
          <span>LinkedIn</span>
          <ArrowUpRight />
          <span className="sr-only"> (opens in new tab)</span>
        </a>

        <a
          href="#home"
          className="inline-flex min-h-[44px] items-center transition-colors hover:text-moonlight"
        >
          Top ↑
        </a>
      </div>
    </footer>
  )
}
