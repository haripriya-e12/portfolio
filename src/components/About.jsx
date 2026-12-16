import { BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolioData'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { SectionHeading } from './SectionHeading'

export function About() {
  const { ref, isVisible } = useRevealOnScroll()

  return (
    <section
      id="about"
      ref={ref}
      className={`reveal-section py-4 sm:py-6 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="section-surface rounded-[2rem] p-6 sm:p-10 lg:p-12">
          <SectionHeading
            eyebrow="About Me"
            title="Building Foundations in Full Stack Development"
            description="Combining core computer science engineering principles with modern web technologies."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Biography Card */}
            <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 lg:col-span-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#7052C8]/25 bg-[#F4F0FF] text-[#7052C8]">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-[#30245A]">Who I Am</h3>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7052C8]">
                    {PERSONAL_INFO.role}
                  </p>
                </div>
              </div>

              <p className="text-base leading-relaxed text-[#4A3D78] sm:text-[17px]">
                {PERSONAL_INFO.aboutBio}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#7052C8]/12 pt-5">
                <span className="rounded-full border border-[#7052C8]/25 bg-[#F4F0FF] px-3.5 py-1 text-xs font-semibold text-[#7052C8]">
                  MERN Stack Learner
                </span>
                <span className="rounded-full border border-[#7052C8]/25 bg-[#F4F0FF] px-3.5 py-1 text-xs font-semibold text-[#30245A]">
                  Responsive Web Design
                </span>
                <span className="rounded-full border border-[#7052C8]/25 bg-[#F4F0FF] px-3.5 py-1 text-xs font-semibold text-[#7052C8]">
                  Continuous Practice
                </span>
              </div>
            </div>

            {/* Education Card */}
            <div className="glass-card glass-card-hover relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#7052C8]/10 blur-2xl"
              />

              <div className="relative">
                <div className="mb-6 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#7052C8]/25 bg-[#F4F0FF] text-[#7052C8]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-[#30245A]">Education</h3>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7052C8]">
                      Academic Background
                    </p>
                  </div>
                </div>

                <div className="space-y-4 rounded-2xl border border-[#7052C8]/15 bg-[#F4F0FF]/55 p-5">
                  <div>
                    <span className="inline-block rounded-full border border-[#7052C8]/25 bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#7052C8]">
                      Undergraduate Degree
                    </span>
                    <h4 className="mt-2.5 text-lg font-bold text-[#30245A]">
                      {PERSONAL_INFO.education.degree}
                    </h4>
                  </div>

                  <div className="space-y-2.5 text-sm text-[#30245A]">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7052C8]" aria-hidden="true" />
                      <span className="font-medium">{PERSONAL_INFO.education.college}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#7052C8]" aria-hidden="true" />
                      <span className="italic text-[#5C4E8E]">
                        {PERSONAL_INFO.education.period}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-[#7052C8]/15 pt-3">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7052C8]">
                      Focus Area
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#30245A]">
                      {PERSONAL_INFO.education.focus}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
