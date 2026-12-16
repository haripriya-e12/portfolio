import { Mail } from 'lucide-react'
import { SOCIAL_LINKS } from '../data/portfolioData'
import { GitHubIcon, LinkedInIcon } from './TechIcons'

export function SocialLinks({ compact = false }) {
  const hasEmail = Boolean(SOCIAL_LINKS.email?.trim())

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* LinkedIn */}
      <a
        href={SOCIAL_LINKS.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile (opens in a new tab)"
        className="group inline-flex items-center gap-2 rounded-full border border-[#7052C8]/25 bg-[#F4F0FF]/75 px-4 py-2 text-sm font-semibold text-[#30245A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7052C8] hover:bg-[#7052C8] hover:text-white"
      >
        <LinkedInIcon className="h-4 w-4 text-[#7052C8] transition-colors group-hover:text-white" />
        {!compact && <span>LinkedIn</span>}
      </a>

      {/* GitHub */}
      <a
        href={SOCIAL_LINKS.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile (opens in a new tab)"
        className="group inline-flex items-center gap-2 rounded-full border border-[#7052C8]/25 bg-[#F4F0FF]/75 px-4 py-2 text-sm font-semibold text-[#30245A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7052C8] hover:bg-[#7052C8] hover:text-white"
      >
        <GitHubIcon className="h-4 w-4 text-[#7052C8] transition-colors group-hover:text-white" />
        {!compact && <span>GitHub</span>}
      </a>

      {/* Email (Real mailto if configured, otherwise clear editable placeholder) */}
      {hasEmail ? (
        <a
          href={`mailto:${SOCIAL_LINKS.email}`}
          aria-label={`Send email to ${SOCIAL_LINKS.email}`}
          className="group inline-flex items-center gap-2 rounded-full border border-[#7052C8]/25 bg-[#F4F0FF]/75 px-4 py-2 text-sm font-semibold text-[#30245A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7052C8] hover:bg-[#7052C8] hover:text-white"
        >
          <Mail className="h-4 w-4 text-[#7052C8] transition-colors group-hover:text-white" aria-hidden="true" />
          {!compact && <span>{SOCIAL_LINKS.email}</span>}
        </a>
      ) : (
        <span
          title="Add your real email address in src/data/portfolioData.js"
          className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#7052C8]/35 bg-[#F4F0FF]/45 px-4 py-2 text-sm text-[#5C4E8E]"
        >
          <Mail className="h-4 w-4 text-[#7052C8]" aria-hidden="true" />
          {!compact && (
            <span className="italic">{SOCIAL_LINKS.emailPlaceholder} (Placeholder)</span>
          )}
        </span>
      )}
    </div>
  )
}
