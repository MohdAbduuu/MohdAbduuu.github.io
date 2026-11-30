import { awards, skillGroups } from '../content/site'
import { SectionHeader } from './Icons'
import { Reveal } from './Reveal'

export function About() {
  return (
    <section
      id="about"
      className="border-t border-steel/20 bg-oxford py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          eyebrow="Capabilities"
          title="Technical Skills & Recognition"
          subtitle="Core languages, machine learning tooling, web frameworks, and certifications."
        />

        <div className="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-frost">
              Technical Skills
            </h3>

            <dl className="mt-4 border-t border-steel/25">
              {skillGroups.map((group, index) => (
                <Reveal
                  key={group.category}
                  delay={index * 40}
                  className="grid grid-cols-1 gap-2 border-b border-steel/25 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <dt className="font-mono text-xs uppercase tracking-[0.08em] text-frost sm:col-span-4">
                    {group.category}
                  </dt>
                  <dd className="text-sm leading-relaxed text-moonlight/90 sm:col-span-8 md:text-base">
                    {group.items.join(' · ')}
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-frost">
              Awards &amp; Certifications
            </h3>

            <ul className="mt-4 border-t border-steel/25">
              {awards.map((award, index) => (
                <Reveal
                  as="li"
                  key={award.title}
                  delay={index * 40}
                  className="border-b border-steel/25 py-4"
                >
                  <p className="text-base font-semibold text-moonlight">
                    {award.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-frost">
                    {award.detail}
                  </p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
