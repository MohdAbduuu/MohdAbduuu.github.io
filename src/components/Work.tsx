import { useState } from 'react'
import {
  featuredProjects,
  otherProjects,
  projectCategories,
  type ProjectCategory,
} from '../content/site'
import { ArrowUpRight, SectionHeader } from './Icons'
import { Reveal } from './Reveal'

export function Work() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All')

  const visibleFeatured =
    activeCategory === 'All'
      ? featuredProjects
      : featuredProjects.filter((p) => p.category === activeCategory)

  const visibleOther =
    activeCategory === 'All'
      ? otherProjects
      : otherProjects.filter((p) => p.category === activeCategory)

  return (
    <section
      id="work"
      className="border-t border-steel/20 bg-oxford py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Selected Work"
            title="Projects & Engineering"
            subtitle="Open-source security tooling, offline AI systems built during my Nextbridge internship, and full-stack applications."
          />

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {projectCategories.map((category) => {
              const selected = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] rounded-md px-3.5 text-xs font-medium transition-colors ${
                    selected
                      ? 'bg-moonlight text-oxford'
                      : 'border border-steel/45 text-frost hover:border-frost hover:text-moonlight'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {visibleFeatured.length > 0 && (
          <div className="mt-12 space-y-5">
            {visibleFeatured.map((project, index) => (
              <Reveal key={project.id} delay={index * 45}>
                <article className="rounded-md border border-steel/30 bg-storm/35 p-6 transition-colors hover:border-frost/50 hover:bg-storm/55 md:p-7">
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-mono text-xs text-frost">
                          {project.context}
                        </span>
                        <span aria-hidden="true" className="text-steel">
                          ·
                        </span>
                        <span className="font-mono text-xs text-frost/80">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-2 text-xl font-semibold tracking-tight text-moonlight md:text-2xl">
                        {project.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-steel/60 px-3.5 text-xs font-medium text-moonlight transition-colors hover:border-frost hover:bg-oxford/60"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight />
                          <span className="sr-only"> (opens in new tab)</span>
                        </a>
                      ))}
                    </div>
                  </div>

                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-moonlight/85 md:text-base">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-frost">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-frost/70"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-steel/40 bg-oxford/50 px-2.5 py-1 font-mono text-[11px] text-frost"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        {visibleOther.length > 0 && (
          <div className="mt-14">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-frost">
              Additional Projects
            </h3>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              {visibleOther.map((project, index) => (
                <Reveal key={project.id} delay={index * 45}>
                  <article className="flex h-full flex-col justify-between rounded-md border border-steel/30 bg-storm/25 p-5 transition-colors hover:border-frost/50 hover:bg-storm/45">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className="font-mono text-[11px] text-frost/80">
                            {project.category}
                          </span>
                          <h4 className="mt-1 text-lg font-semibold text-moonlight">
                            {project.title}
                          </h4>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          {project.links.map((link) => (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-frost transition-colors hover:text-moonlight"
                            >
                              <span>{link.label}</span>
                              <ArrowUpRight />
                              <span className="sr-only">
                                {' '}
                                (opens in new tab)
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-moonlight/80">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-steel/35 bg-oxford/50 px-2 py-0.5 font-mono text-[11px] text-frost"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
