import { useState } from 'react'
import { SKILLS } from '../data/portfolioData'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { SectionHeading } from './SectionHeading'
import { TechIcon } from './TechIcons'

const CATEGORIES = ['All', 'Frontend', 'Programming', 'Backend', 'Database']

const LEVEL_STYLES = {
  Comfortable: 'border-[#7052C8]/30 bg-[#F4F0FF] text-[#7052C8]',
  Intermediate: 'border-[#30245A]/20 bg-[#F4F0FF]/80 text-[#30245A]',
  Exploring: 'border-[#7052C8]/25 bg-white text-[#7052C8]',
  Foundational: 'border-[#7052C8]/25 bg-[#F4F0FF] text-[#4A3D78]',
}

export function Skills() {
  const { ref, isVisible } = useRevealOnScroll()
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory)

  return (
    <section
      id="skills"
      ref={ref}
      className={`reveal-section py-4 sm:py-6 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="section-surface rounded-[2rem] p-6 sm:p-10 lg:p-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Technical Skills"
              title="Core Technologies & Stack"
              description="Foundational programming languages and web development technologies I practice and build with."
            />

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="mb-10 flex flex-wrap gap-2"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                      active
                        ? 'btn-purple-gradient'
                        : 'border border-[#7052C8]/20 bg-[#F4F0FF]/70 text-[#30245A] hover:border-[#7052C8]/45 hover:text-[#7052C8]'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredSkills.map((skill) => {
              const levelClass =
                LEVEL_STYLES[skill.level] ??
                'border-[#7052C8]/25 bg-[#F4F0FF] text-[#7052C8]'

              return (
                <article
                  key={skill.id}
                  className="glass-card glass-card-hover group flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#7052C8]/20 bg-[#F4F0FF]/80 transition-transform duration-300 group-hover:scale-105">
                        <TechIcon id={skill.id} className="h-7 w-7" />
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${levelClass}`}
                      >
                        {skill.level}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-[#30245A]">
                      {skill.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A3D78]">
                      {skill.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#7052C8]/12 pt-3">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7052C8]">
                      {skill.category}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7052C8]/60 transition-colors group-hover:bg-[#7052C8]" />
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
