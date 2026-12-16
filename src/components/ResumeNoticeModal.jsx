import { FileWarning, FolderOpen, X } from 'lucide-react'
import { RESUME_CONFIG } from '../data/portfolioData'

export function ResumeNoticeModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#30245A]/40 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-card relative w-full max-w-lg rounded-3xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close resume instructions"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#7052C8]/20 bg-[#F4F0FF] text-[#30245A] transition-colors hover:border-[#7052C8] hover:text-[#7052C8]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#7052C8]/25 bg-[#F4F0FF] text-[#7052C8]">
            <FileWarning className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 id="resume-modal-title" className="text-xl font-bold text-[#30245A]">
              Resume PDF Not Added Yet
            </h3>
            <p className="font-mono text-xs font-semibold text-[#7052C8]">
              No fake or dummy resume is generated
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#4A3D78]">
          The Download Resume button is wired to a real PDF download link at{' '}
          <code className="rounded bg-[#F4F0FF] px-1.5 py-0.5 font-mono text-xs text-[#7052C8]">
            {RESUME_CONFIG.filePath}
          </code>
          , but your PDF file could not be loaded right now.
        </p>

        <div className="mt-5 rounded-2xl border border-[#7052C8]/20 bg-[#F4F0FF]/65 p-4 text-sm">
          <div className="flex items-center gap-2 font-semibold text-[#30245A]">
            <FolderOpen className="h-4 w-4 text-[#7052C8]" aria-hidden="true" />
            <span>Where to place your PDF resume</span>
          </div>
          <ol className="mt-2.5 list-inside list-decimal space-y-1.5 text-[#4A3D78]">
            <li>
              Save your resume PDF as{' '}
              <code className="font-mono text-xs text-[#7052C8]">
                {RESUME_CONFIG.downloadName}
              </code>
              .
            </li>
            <li>
              Place it inside{' '}
              <code className="font-mono text-xs text-[#7052C8]">
                {RESUME_CONFIG.expectedLocation}
              </code>
              .
            </li>
            <li>
              Click <strong>Download Resume</strong> again to download the PDF file.
            </li>
          </ol>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="btn-purple-gradient rounded-full px-5 py-2 text-sm font-semibold"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  )
}
