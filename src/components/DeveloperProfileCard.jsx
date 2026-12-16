import { PERSONAL_INFO } from '../data/portfolioData'
import { TechIcon } from './TechIcons'

const CARD_BADGES = [
  { id: 'html', name: 'HTML' },
  { id: 'css', name: 'CSS' },
  { id: 'javascript', name: 'JavaScript' },
  { id: 'nodejs', name: 'Node.js' },
  { id: 'expressjs', name: 'Express.js' },
  { id: 'mongodb', name: 'MongoDB' },
]

const FLOATING_ORBS = [
  {
    id: 'javascript',
    label: 'JavaScript',
    position: 'left-0 top-2 sm:-left-4 sm:top-6',
    animation: 'animate-float-slow',
  },
  {
    id: 'nodejs',
    label: 'Node.js',
    position: 'right-0 top-4 sm:-right-4 sm:top-10',
    animation: 'animate-float-delayed',
  },
  {
    id: 'html',
    label: 'HTML',
    position: 'bottom-4 left-1 sm:-left-3 sm:bottom-10',
    animation: 'animate-float-delayed',
  },
  {
    id: 'mongodb',
    label: 'MongoDB',
    position: 'bottom-2 right-1 sm:-right-3 sm:bottom-6',
    animation: 'animate-float-slow',
  },
]

/**
 * Floating glassmorphism Developer Profile Card displayed in the Hero section.
 */
export function DeveloperProfileCard() {
  return (
    <div className="relative mx-auto w-full max-w-md px-3 py-6 sm:px-5 sm:py-8">
      {/* Ambient soft lavender & purple backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-[#7052C8]/20 via-[#B9A4F4]/30 to-[#F4F0FF] blur-3xl"
      />

      {/* Subtle decorative orbital ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-[2.25rem] border border-dashed border-[#7052C8]/20"
      />

      {/* Floating technology icons around the card */}
      {FLOATING_ORBS.map((orb) => (
        <div
          key={orb.id}
          title={orb.label}
          aria-hidden="true"
          className={`pointer-events-auto absolute z-20 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#7052C8]/20 bg-white/95 shadow-[0_12px_26px_-10px_rgba(112,82,200,0.32)] backdrop-blur-md transition-transform duration-300 hover:scale-110 sm:h-12 sm:w-12 ${orb.position} ${orb.animation}`}
        >
          <TechIcon id={orb.id} className="h-6 w-6" />
        </div>
      ))}

      {/* Main Glassmorphism Profile Card */}
      <div className="animate-float-slow relative z-10 rounded-[2rem] border border-white/80 bg-white/85 p-6 shadow-[0_24px_60px_-20px_rgba(112,82,200,0.28),0_8px_24px_-12px_rgba(48,36,90,0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#7052C8]/35 hover:shadow-[0_28px_64px_-18px_rgba(112,82,200,0.36)] sm:p-8">
        {/* Top subtle lavender accent strip */}
        <div
          aria-hidden="true"
          className="mx-auto mb-6 h-1 w-14 rounded-full bg-gradient-to-r from-[#A78BFA] via-[#7052C8] to-[#5638B0]"
        />

        {/* Circular Avatar & Identity */}
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-5">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#7052C8]/25 to-[#C4B5FD]/40 blur-md"
            />
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#7052C8] via-[#8567DF] to-[#5134A8] font-display text-3xl font-bold tracking-tight text-white shadow-lg shadow-[#7052C8]/30 ring-4 ring-[#F4F0FF] transition-transform duration-300 hover:scale-105">
              {PERSONAL_INFO.initials}
            </div>
          </div>

          <h2 className="font-display text-2xl font-bold tracking-tight text-[#30245A] sm:text-[26px]">
            {PERSONAL_INFO.name}
          </h2>

          <p className="mt-1.5 inline-flex items-center gap-2 rounded-full border border-[#7052C8]/20 bg-[#F4F0FF] px-4 py-1 text-sm font-semibold text-[#7052C8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7052C8]" aria-hidden="true" />
            <span>{PERSONAL_INFO.role}</span>
          </p>
        </div>

        {/* Minimal Divider */}
        <div className="my-6 h-px w-full bg-gradient-to-r from-transparent via-[#7052C8]/20 to-transparent" />

        {/* Core Tech Stack Badges */}
        <div>
          <p className="mb-3 text-center font-mono text-[11px] font-semibold uppercase tracking-widest text-[#5C4E8E]">
            Core Tech Stack
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-2">
            {CARD_BADGES.map((tech) => (
              <li
                key={tech.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#7052C8]/20 bg-[#F4F0FF]/80 px-3 py-1.5 text-xs font-semibold text-[#30245A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7052C8]/45 hover:bg-white hover:text-[#7052C8] hover:shadow-sm"
              >
                <TechIcon id={tech.id} className="h-3.5 w-3.5" />
                <span>{tech.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
