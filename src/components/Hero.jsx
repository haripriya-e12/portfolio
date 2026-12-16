import { ArrowRight, Download, Sparkles } from 'lucide-react'
import { PERSONAL_INFO, RESUME_CONFIG } from '../data/portfolioData'
import { DeveloperProfileCard } from './DeveloperProfileCard'

export function Hero({ onDownloadResume }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="section-surface relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-white via-white to-[#F4F0FF]/90 p-6 sm:p-10 lg:p-12">
          {/* Subtle decorative lavender glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#7052C8]/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#B9A4F4]/25 blur-3xl"
          />

          <div className="relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Hero Copy */}
            <div className="lg:col-span-7">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#7052C8]/25 bg-[#F4F0FF] px-4 py-1.5 text-sm font-semibold text-[#7052C8]">
                <Sparkles className="h-4 w-4 text-[#7052C8]" aria-hidden="true" />
                <span>{PERSONAL_INFO.welcomeMessage}</span>
              </div>

              <h1 className="font-display text-4xl font-bold leading-[1.12] tracking-tight text-[#30245A] sm:text-5xl lg:text-6xl">
                <span className="bg-gradient-to-r from-[#30245A] via-[#543B9E] to-[#7052C8] bg-clip-text text-transparent">
                  {PERSONAL_INFO.role}
                </span>
              </h1>

              <p className="mt-4 font-display text-lg font-semibold text-[#7052C8] sm:text-xl">
                {PERSONAL_INFO.subtitle}
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A3D78] sm:text-lg">
                {PERSONAL_INFO.introduction}
              </p>

              {/* Primary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="btn-purple-gradient group inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7052C8] sm:text-base"
                >
                  <span>View My Projects</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={RESUME_CONFIG.filePath}
                  download={RESUME_CONFIG.downloadName}
                  onClick={onDownloadResume}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#7052C8]/30 bg-white px-6 py-3.5 text-sm font-semibold text-[#30245A] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7052C8] hover:bg-[#F4F0FF] hover:text-[#7052C8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7052C8] sm:text-base"
                >
                  <Download className="h-4 w-4 text-[#7052C8]" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>

              {/* Quick Profile Highlights */}
              <div className="mt-10 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="glass-card rounded-2xl px-4 py-3">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7052C8]">
                    Degree
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#30245A]">
                    B.E. CSE
                  </p>
                </div>
                <div className="glass-card rounded-2xl px-4 py-3">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7052C8]">
                    Focus Stack
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#30245A]">
                    MERN Stack
                  </p>
                </div>
                <div className="glass-card rounded-2xl px-4 py-3">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7052C8]">
                    Institution
                  </p>
                  <p
                    className="mt-1 truncate text-sm font-bold text-[#30245A]"
                    title={PERSONAL_INFO.education.college}
                  >
                    Mahendra College
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Developer Profile Card */}
            <div className="lg:col-span-5">
              <DeveloperProfileCard />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
