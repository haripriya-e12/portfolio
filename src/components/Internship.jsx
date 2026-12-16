import { Award, Briefcase, CheckCircle2, Layers } from 'lucide-react'
import { INTERNSHIPS } from '../data/portfolioData'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { SectionHeading } from './SectionHeading'

export function Internship() {
  const { ref, isVisible } = useRevealOnScroll()

  return (
    <section
      id="internship"
      ref={ref}
      className={`reveal-section py-4 sm:py-6 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="section-surface rounded-[2rem] p-6 sm:p-10 lg:p-12">
          <SectionHeading
            eyebrow="Internship Experience"
            title="Practical Full Stack Exposure"
            description="Hands-on experience focused on full stack web development with the MERN stack."
          />

          <div className="relative space-y-8 pl-6 before:absolute before:bottom-3 before:left-2.5 before:top-3 before:w-0.5 before:bg-gradient-to-b before:from-[#7052C8] before:via-[#A78BFA] before:to-transparent sm:pl-9 sm:before:left-3.5">
            {INTERNSHIPS.map((item) => {
              const hasCertificate = Boolean(
                item.certificate?.label?.trim() || item.certificate?.url?.trim(),
              )

              return (
                <article key={item.id} className="relative">
                  {/* Timeline Indicator */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[23px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#7052C8] bg-white shadow-[0_0_12px_rgba(112,82,200,0.45)] sm:-left-[31px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7052C8]" />
                  </span>

                  <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8">
                    <div className="flex flex-col justify-between gap-4 border-b border-[#7052C8]/12 pb-6 md:flex-row md:items-center">
                      <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#7052C8]/25 bg-[#F4F0FF] px-3 py-1 font-mono text-xs font-semibold text-[#7052C8]">
                          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Domain: {item.domain}</span>
                        </div>

                        <h3 className="mt-3 flex items-center gap-2.5 text-2xl font-bold text-[#30245A]">
                          <Briefcase className="h-5 w-5 text-[#7052C8]" aria-hidden="true" />
                          <span>{item.role}</span>
                        </h3>
                      </div>

                      {/* Certificate Section (rendered only when certificate details are added) */}
                      {hasCertificate && (
                        <div className="shrink-0 rounded-2xl border border-[#7052C8]/20 bg-[#F4F0FF]/65 px-4 py-3">
                          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#7052C8]">
                            <Award className="h-4 w-4 text-[#7052C8]" aria-hidden="true" />
                            <span>Certificate</span>
                          </div>
                          {item.certificate.url?.trim() ? (
                            <a
                              href={item.certificate.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-1 inline-block text-sm font-semibold text-[#7052C8] underline decoration-[#7052C8]/40 underline-offset-4 hover:text-[#30245A]"
                            >
                              {item.certificate.label?.trim() || 'View Certificate'}
                            </a>
                          ) : (
                            <p className="mt-1 text-xs font-medium text-[#30245A]">
                              {item.certificate.label}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Key Responsibilities & Technologies */}
                    <div className="mt-6 grid gap-6 lg:grid-cols-12">
                      <div className="lg:col-span-7">
                        <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7052C8]">
                          Key Responsibilities &amp; Tasks
                        </h4>
                        <ul className="mt-3 space-y-2.5">
                          {item.tasks.map((task, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4A3D78]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#7052C8]"
                                aria-hidden="true"
                              />
                              <span>{task}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="lg:col-span-5">
                        <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7052C8]">
                          Technologies
                        </h4>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {item.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-[#7052C8]/20 bg-[#F4F0FF] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#30245A]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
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
