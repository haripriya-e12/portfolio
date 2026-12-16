import { Mail } from 'lucide-react'
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData'
import { GitHubIcon, LinkedInIcon } from './TechIcons'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const hasEmail = Boolean(SOCIAL_LINKS.email?.trim())

  return (
    <footer className="border-t border-[#7052C8]/15 bg-white py-10 shadow-[0_-8px_28px_-16px_rgba(48,36,90,0.1)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="font-display text-lg font-bold text-[#30245A]">
            {PERSONAL_INFO.name}
          </p>
          <p className="mt-1 text-xs text-[#5C4E8E]">
            &copy; {CURRENT_YEAR} {PERSONAL_INFO.name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-[#30245A]">
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full border border-[#7052C8]/20 bg-[#F4F0FF]/70 px-3.5 py-1.5 font-medium transition-colors hover:border-[#7052C8] hover:bg-[#7052C8] hover:text-white"
          >
            <LinkedInIcon className="h-4 w-4 text-[#7052C8] transition-colors group-hover:text-white" />
            <span>LinkedIn</span>
          </a>

          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full border border-[#7052C8]/20 bg-[#F4F0FF]/70 px-3.5 py-1.5 font-medium transition-colors hover:border-[#7052C8] hover:bg-[#7052C8] hover:text-white"
          >
            <GitHubIcon className="h-4 w-4 text-[#7052C8] transition-colors group-hover:text-white" />
            <span>GitHub</span>
          </a>

          {hasEmail ? (
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="group inline-flex items-center gap-1.5 rounded-full border border-[#7052C8]/20 bg-[#F4F0FF]/70 px-3.5 py-1.5 font-medium transition-colors hover:border-[#7052C8] hover:bg-[#7052C8] hover:text-white"
            >
              <Mail className="h-4 w-4 text-[#7052C8] transition-colors group-hover:text-white" aria-hidden="true" />
              <span>{SOCIAL_LINKS.email}</span>
            </a>
          ) : (
            <span
              title="Editable email placeholder in src/data/portfolioData.js"
              className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#7052C8]/30 bg-[#F4F0FF]/45 px-3.5 py-1.5 text-xs italic text-[#5C4E8E]"
            >
              <Mail className="h-3.5 w-3.5 text-[#7052C8]" aria-hidden="true" />
              <span>{SOCIAL_LINKS.emailPlaceholder}</span>
            </span>
          )}
        </div>
      </div>
    </footer>
  )
}
