import { useMemo, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Internship } from './components/Internship'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { ResumeNoticeModal } from './components/ResumeNoticeModal'
import { Skills } from './components/Skills'
import { NAV_LINKS, RESUME_CONFIG } from './data/portfolioData'
import { useActiveSection } from './hooks/useActiveSection'

export function App() {
  const sectionIds = useMemo(() => NAV_LINKS.map((item) => item.id), [])
  const activeSection = useActiveSection(sectionIds)
  const [resumeModalOpen, setResumeModalOpen] = useState(false)

  /**
   * Verifies that the real PDF file exists at RESUME_CONFIG.filePath before
   * triggering a download; prevents Vite's SPA fallback from saving index.html as a PDF.
   */
  const handleDownloadResume = async (event) => {
    event.preventDefault()

    try {
      const response = await fetch(RESUME_CONFIG.filePath, { method: 'HEAD' })
      const contentType = response.headers.get('content-type') || ''

      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        const link = document.createElement('a')
        link.href = RESUME_CONFIG.filePath
        link.download = RESUME_CONFIG.downloadName
        document.body.appendChild(link)
        link.click()
        link.remove()
        return
      }
    } catch {
      // Fall through to helpful instructions modal when PDF is not present
    }

    setResumeModalOpen(true)
  }

  return (
    <div className="portfolio-bg grid-pattern relative min-h-screen text-[#30245A]">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-[#7052C8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        onDownloadResume={handleDownloadResume}
      />

      <main className="space-y-8 pb-14 sm:space-y-10 sm:pb-20">
        <Hero onDownloadResume={handleDownloadResume} />
        <About />
        <Skills />
        <Projects />
        <Internship />
        <Contact onDownloadResume={handleDownloadResume} />
      </main>

      <Footer />

      <ResumeNoticeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  )
}

export default App
