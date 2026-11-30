import { education, experience } from '../content/site'
import { SectionHeader } from './Icons'
import { Reveal } from './Reveal'

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-steel/20 bg-oxford py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          eyebrow="Background"
          title="Experience & Education"
          subtitle="Industry internship experience alongside computer science fundamentals."
        />

        <div className="mt-12 space-y-14">
          <div>
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-frost">
              Experience
            </h3>

            <div className="mt-4 border-t border-steel/25">
              {experience.map((item) => (
                <Reveal
                  key={`${item.company}-${item.period}`}
                  className="grid grid-cols-1 gap-4 border-b border-steel/25 py-7 md:grid-cols-12 md:gap-8"
                >
                  <div className="md:col-span-4">
                    <p className="font-mono text-xs text-frost">
                      {item.period}
                    </p>
                    <p className="mt-1.5 text-lg font-semibold text-moonlight">
                      {item.company}
                    </p>
                    <p className="text-sm text-frost">{item.location}</p>
                  </div>

                  <div className="md:col-span-8">
                    <h4 className="text-base font-semibold text-moonlight md:text-lg">
                      {item.role}
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-moonlight/85">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-frost/70"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-frost">
              Education
            </h3>

            <div className="mt-4 border-t border-steel/25">
              {education.map((item) => (
                <Reveal
                  key={item.institution}
                  className="grid grid-cols-1 gap-3 border-b border-steel/25 py-6 md:grid-cols-12 md:gap-8"
                >
                  <div className="md:col-span-4">
                    <p className="font-mono text-xs text-frost">
                      {item.period}
                    </p>
                    <p className="mt-1 text-sm text-frost">{item.location}</p>
                  </div>

                  <div className="md:col-span-8">
                    <h4 className="text-base font-semibold text-moonlight md:text-lg">
                      {item.institution}
                    </h4>
                    <p className="mt-0.5 text-sm text-frost">{item.degree}</p>
                    {item.note && (
                      <p className="mt-2 text-sm leading-relaxed text-moonlight/80">
                        {item.note}
                      </p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
