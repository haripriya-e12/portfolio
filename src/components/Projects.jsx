import { ExternalLink, FolderGit2, Info } from 'lucide-react'
import { PROJECTS } from '../data/portfolioData'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { SectionHeading } from './SectionHeading'
import { GitHubIcon } from './TechIcons'

export function Projects() {
  const { ref, isVisible } = useRevealOnScroll()

  return (
    <section
      id="projects"
      ref={ref}
      className={`reveal-section py-4 sm:py-6 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="section-surface rounded-[2rem] p-6 sm:p-10 lg:p-12">
          <SectionHeading
            eyebrow="Projects"
            title="Featured Work"
            description="Practical work showcasing responsive UI design and modern frontend engineering. Additional projects can be added easily in portfolioData.js."
          />

          <div className="grid gap-8 lg:grid-cols-1">
            {PROJECTS.map((project) => {
              const hasGithub = Boolean(project.githubUrl?.trim())
              const hasLive = Boolean(project.liveUrl?.trim())

              return (
                <article
                  key={project.id}
                  className="glass-card glass-card-hover overflow-hidden rounded-3xl"
                >
                  <div className="grid items-stretch lg:grid-cols-12">
                    {/* Project Screenshot / Visual Preview */}
                    <div className="relative overflow-hidden border-b border-[#7052C8]/15 bg-[#F4F0FF] lg:col-span-6 lg:border-b-0 lg:border-r">
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                      />
                      <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[#7052C8]/25 bg-white/95 px-3 py-1 font-mono text-xs font-semibold text-[#7052C8] shadow-sm backdrop-blur-md">
                        <FolderGit2 className="h-3.5 w-3.5 text-[#7052C8]" aria-hidden="true" />
                        <span>{project.status}</span>
                      </div>
                    </div>

                    {/* Project Details */}
                    <div className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-6">
                      <div>
                        <h3 className="text-2xl font-bold text-[#30245A] sm:text-3xl">
                          {project.title}
                        </h3>

                        <p className="mt-4 text-base leading-relaxed text-[#4A3D78]">
                          {project.description}
                        </p>

                        <div className="mt-6">
                          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7052C8]">
                            Technologies Used
                          </p>
                          <ul className="mt-2.5 flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <li
                                key={tech}
                                className="rounded-full border border-[#7052C8]/20 bg-[#F4F0FF] px-3 py-1 font-mono text-xs font-semibold text-[#30245A]"
                              >
                                {tech}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Project Action Links */}
                      <div className="mt-8 border-t border-[#7052C8]/12 pt-6">
                        <div className="flex flex-wrap items-center gap-3">
                          {hasGithub ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full border border-[#7052C8]/30 bg-white px-5 py-2.5 text-sm font-semibold text-[#30245A] transition-all hover:-translate-y-0.5 hover:border-[#7052C8] hover:bg-[#F4F0FF] hover:text-[#7052C8]"
                            >
                              <GitHubIcon className="h-4 w-4 text-[#7052C8]" />
                              <span>GitHub Repo</span>
                            </a>
                          ) : (
                            <span
                              title="Add githubUrl for this project in src/data/portfolioData.js"
                              className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-[#7052C8]/20 bg-[#F4F0FF]/55 px-5 py-2.5 text-sm font-medium text-[#5C4E8E]"
                            >
                              <GitHubIcon className="h-4 w-4 text-[#7052C8]/75" />
                              <span>GitHub Link (Add URL)</span>
                            </span>
                          )}

                          {hasLive ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-purple-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                            >
                              <ExternalLink className="h-4 w-4" aria-hidden="true" />
                              <span>Live Demo</span>
                            </a>
                          ) : (
                            <span
                              title="Add liveUrl for this project in src/data/portfolioData.js"
                              className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-[#7052C8]/25 bg-[#F4F0FF] px-5 py-2.5 text-sm font-medium text-[#7052C8]"
                            >
                              <ExternalLink className="h-4 w-4" aria-hidden="true" />
                              <span>Live Demo (Add URL)</span>
                            </span>
                          )}
                        </div>

                        {(!hasGithub || !hasLive) && (
                          <p className="mt-3 flex items-center gap-1.5 text-xs text-[#5C4E8E]">
                            <Info className="h-3.5 w-3.5 shrink-0 text-[#7052C8]" aria-hidden="true" />
                            <span>
                              Editable links: add your repository and deployed URLs in{' '}
                              <code className="rounded bg-[#F4F0FF] px-1.5 py-0.5 font-mono text-[#7052C8]">
                                src/data/portfolioData.js
                              </code>
                              .
                            </span>
                          </p>
                        )}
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
