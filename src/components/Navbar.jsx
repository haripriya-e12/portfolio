import { Download, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NAV_LINKS, PERSONAL_INFO, RESUME_CONFIG } from '../data/portfolioData'

export function Navbar({ activeSection, onDownloadResume }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLinkClick = () => {
    setMobileOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#7052C8]/15 bg-white/95 shadow-[0_6px_24px_-12px_rgba(48,36,90,0.14)] backdrop-blur-xl">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Brand Identity */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7052C8]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#7052C8] to-[#5638B0] font-display text-sm font-bold text-white shadow-sm shadow-[#7052C8]/30 transition-transform duration-300 group-hover:scale-105">
            {PERSONAL_INFO.initials}
          </span>
          <span className="font-display text-base font-bold tracking-tight text-[#30245A] sm:text-lg">
            {PERSONAL_INFO.name}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#F4F0FF] font-semibold text-[#7052C8] ring-1 ring-[#7052C8]/30'
                      : 'text-[#30245A]/80 hover:bg-[#F4F0FF]/70 hover:text-[#7052C8]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Desktop Download Resume Action */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={RESUME_CONFIG.filePath}
            download={RESUME_CONFIG.downloadName}
            onClick={onDownloadResume}
            className="btn-purple-gradient inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7052C8]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#7052C8]/20 bg-[#F4F0FF]/60 text-[#30245A] transition-colors hover:border-[#7052C8]/45 hover:text-[#7052C8] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-[#7052C8]/12 bg-white/98 px-4 pb-5 pt-3 backdrop-blur-xl md:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={handleLinkClick}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F4F0FF] font-semibold text-[#7052C8] ring-1 ring-[#7052C8]/25'
                        : 'text-[#30245A]/85 hover:bg-[#F4F0FF]/70 hover:text-[#7052C8]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <a
            href={RESUME_CONFIG.filePath}
            download={RESUME_CONFIG.downloadName}
            onClick={(event) => {
              setMobileOpen(false)
              onDownloadResume(event)
            }}
            className="btn-purple-gradient mt-4 flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </div>
      )}
    </header>
  )
}
