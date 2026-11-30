import porscheWide960 from '../assets/porsche-wide-960.jpg'
import porscheWide1600 from '../assets/porsche-wide-1600.jpg'
import { links, profile } from '../content/site'
import {
  ArrowRight,
  ArrowUpRight,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons'

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex flex-col overflow-hidden bg-oxford lg:min-h-[calc(100svh-4rem)] lg:flex-row lg:items-center"
    >
      {/* Mobile / Tablet wide car banner fading downward */}
      <div className="relative h-[44vh] min-h-[260px] w-full overflow-hidden lg:hidden">
        <img
          src={porscheWide1600}
          srcSet={`${porscheWide960} 960w, ${porscheWide1600} 1600w`}
          sizes="100vw"
          width={1600}
          height={1000}
          alt="A pale blue Porsche 911 Carrera RS parked in front of a white colonial building"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[35%_62%]"
        />
        <div
          aria-hidden="true"
          className="hero-fade-mobile pointer-events-none absolute inset-0"
        />
      </div>

      {/* Desktop wide left-side car fading horizontally toward right details */}
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[68%] overflow-hidden lg:block">
        <img
          src={porscheWide1600}
          srcSet={`${porscheWide960} 960w, ${porscheWide1600} 1600w`}
          sizes="68vw"
          width={1600}
          height={1000}
          alt="A pale blue Porsche 911 Carrera RS parked in front of a white colonial building"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[28%_60%]"
        />
        <div
          aria-hidden="true"
          className="hero-fade-desktop pointer-events-none absolute inset-0"
        />
      </div>

      {/* Foreground right-aligned personal details */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-2 md:px-10 lg:py-20">
        <div className="ml-auto w-full lg:w-[46%] xl:w-[43%]">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-frost">
            {profile.location} · ITU CS
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-moonlight sm:text-5xl">
            {profile.name}
          </h1>

          <p className="mt-3 text-base font-medium text-frost sm:text-lg">
            {profile.role}
          </p>

          <p className="mt-5 text-base leading-relaxed text-moonlight/85">
            {profile.summary}
          </p>

          <p className="mt-4 font-mono text-xs leading-relaxed text-frost/90">
            {profile.status}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#work"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-md bg-moonlight px-5 text-sm font-semibold text-oxford transition-colors hover:bg-frost"
            >
              <span>View Work</span>
              <ArrowRight className="transition-transform duration-150 group-hover:translate-x-0.5" />
            </a>

            <a
              href={links.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-steel px-5 text-sm font-semibold text-moonlight transition-colors hover:border-frost hover:bg-storm/50"
            >
              <span>Download CV</span>
              <ArrowUpRight />
              <span className="sr-only"> (PDF, opens in new tab)</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-steel/30 pt-6 text-sm">
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-frost transition-colors hover:text-moonlight"
            >
              <GitHubIcon />
              <span>GitHub</span>
              <span className="sr-only"> (opens in new tab)</span>
            </a>

            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-frost transition-colors hover:text-moonlight"
            >
              <LinkedInIcon />
              <span>LinkedIn</span>
              <span className="sr-only"> (opens in new tab)</span>
            </a>

            <a
              href={`mailto:${links.email}`}
              className="inline-flex min-h-[44px] items-center gap-2 text-frost transition-colors hover:text-moonlight"
            >
              <MailIcon />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
