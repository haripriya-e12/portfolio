import { AlertCircle, Check, Copy, Download, Info, Mail, Send } from 'lucide-react'
import { useState } from 'react'
import { CONTACT_CONFIG, RESUME_CONFIG, SOCIAL_LINKS } from '../data/portfolioData'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { SectionHeading } from './SectionHeading'
import { SocialLinks } from './SocialLinks'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm({ fullName, email, message }) {
  const errors = {}

  if (!fullName.trim()) {
    errors.fullName = 'Please enter your full name.'
  } else if (fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.'
  }

  if (!email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Please enter a valid email address (e.g., name@domain.com).'
  }

  if (!message.trim()) {
    errors.message = 'Please enter a message.'
  } else if (message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters long.'
  }

  return errors
}

export function Contact({ onDownloadResume }) {
  const { ref, isVisible } = useRevealOnScroll()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // { type: 'info' | 'success' | 'error', text: string }
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [copied, setCopied] = useState(false)

  const hasEmail = Boolean(SOCIAL_LINKS.email?.trim())
  const hasBackend = Boolean(CONTACT_CONFIG.formEndpoint?.trim())

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
    if (status) {
      setStatus(null)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const validationErrors = validateForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus({
        type: 'error',
        text: 'Please fix the highlighted fields before submitting.',
      })
      return
    }

    // Only attempt an actual submission when a real backend endpoint is configured
    if (hasBackend) {
      setIsSubmitting(true)
      try {
        const response = await fetch(CONTACT_CONFIG.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.fullName.trim(),
            email: formData.email.trim(),
            message: formData.message.trim(),
          }),
        })

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        setStatus({
          type: 'success',
          text: 'Your message was delivered successfully via the configured contact endpoint.',
        })
        setFormData({ fullName: '', email: '', message: '' })
      } catch {
        setStatus({
          type: 'error',
          text: 'Could not reach the configured contact endpoint. Please try again later or reach out via LinkedIn/GitHub.',
        })
      } finally {
        setIsSubmitting(false)
      }
      return
    }

    // Honest behavior when no backend / email API is connected yet: never fake a sent state
    setStatus({
      type: 'info',
      text: hasEmail
        ? 'Your input is valid, but no backend email API is connected to this static site yet. Use the "Open in Email App" button below or connect an endpoint in src/data/portfolioData.js.'
        : 'Your input is valid, but no backend email service or destination email address is configured yet. Add your email or a form endpoint in src/data/portfolioData.js, or connect via LinkedIn/GitHub.',
    })
  }

  const handleCopyMessage = async () => {
    const formatted = `From: ${formData.fullName.trim()} (${formData.email.trim()})\n\n${formData.message.trim()}`
    try {
      await navigator.clipboard.writeText(formatted)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const mailtoHref = hasEmail
    ? `mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${formData.fullName.trim()}`,
      )}&body=${encodeURIComponent(
        `Name: ${formData.fullName.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`,
      )}`
    : null

  return (
    <section
      id="contact"
      ref={ref}
      className={`reveal-section py-4 sm:py-6 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="section-surface rounded-[2rem] p-6 sm:p-10 lg:p-12">
          <SectionHeading
            eyebrow="Contact Me"
            title="Let's Connect"
            description="Open to internship opportunities, collaborative web development projects, and recruiter conversations."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Column: Socials & Resume CTA */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="glass-card rounded-3xl p-6 sm:p-8">
                <h3 className="text-xl font-bold text-[#30245A]">
                  Profiles &amp; Direct Links
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A3D78]">
                  Feel free to explore my code on GitHub, connect with me on LinkedIn, or download my resume.
                </p>

                <div className="mt-6">
                  <SocialLinks />
                </div>

                <div className="mt-8 border-t border-[#7052C8]/12 pt-6">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7052C8]">
                    Resume
                  </p>
                  <p className="mt-1.5 text-sm text-[#4A3D78]">
                    Download my one-page ATS-friendly PDF resume directly.
                  </p>
                  <a
                    href={RESUME_CONFIG.filePath}
                    download={RESUME_CONFIG.downloadName}
                    onClick={onDownloadResume}
                    className="btn-purple-gradient mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume (PDF)</span>
                  </a>
                </div>
              </div>

              {/* <div className="glass-card rounded-2xl p-5 text-xs leading-relaxed text-[#5C4E8E]">
                <div className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7052C8]" aria-hidden="true" />
                  <p>
                    <strong className="font-semibold text-[#30245A]">Note for integration:</strong>{' '}
                    This contact form validates every field client-side and does not fake message delivery. To enable live submissions, set{' '}
                    <code className="rounded bg-[#F4F0FF] px-1 py-0.5 font-mono text-[#7052C8]">
                      CONTACT_CONFIG.formEndpoint
                    </code>{' '}
                    in{' '}
                    <code className="rounded bg-[#F4F0FF] px-1 py-0.5 font-mono text-[#7052C8]">
                      src/data/portfolioData.js
                    </code>
                    .
                  </p>
                </div>
              </div> */}
            </div>

            {/* Right Column: Validated Contact Form */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-sm font-semibold text-[#30245A]"
                  >
                    Full Name <span className="text-[#7052C8]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    className={`w-full rounded-2xl border bg-[#F4F0FF]/45 px-4 py-3 text-sm text-[#30245A] placeholder-[#5C4E8E]/60 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.fullName
                        ? 'border-rose-500 focus:ring-rose-400/30'
                        : 'border-[#7052C8]/25 focus:border-[#7052C8] focus:ring-[#7052C8]/20'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-[#30245A]"
                  >
                    Email Address <span className="text-[#7052C8]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`w-full rounded-2xl border bg-[#F4F0FF]/45 px-4 py-3 text-sm text-[#30245A] placeholder-[#5C4E8E]/60 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-rose-500 focus:ring-rose-400/30'
                        : 'border-[#7052C8]/25 focus:border-[#7052C8] focus:ring-[#7052C8]/20'
                    }`}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-[#30245A]"
                  >
                    Message <span className="text-[#7052C8]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here (minimum 10 characters)..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={`w-full resize-y rounded-2xl border bg-[#F4F0FF]/45 px-4 py-3 text-sm text-[#30245A] placeholder-[#5C4E8E]/60 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.message
                        ? 'border-rose-500 focus:ring-rose-400/30'
                        : 'border-[#7052C8]/25 focus:border-[#7052C8] focus:ring-[#7052C8]/20'
                    }`}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-purple-gradient inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </div>

                {/* Honest Submission / Validation Status */}
                {status && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`rounded-2xl border p-4 text-sm ${
                      status.type === 'error'
                        ? 'border-rose-300 bg-rose-50 text-rose-800'
                        : status.type === 'success'
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                          : 'border-[#7052C8]/30 bg-[#F4F0FF] text-[#30245A]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#7052C8]" aria-hidden="true" />
                      <div className="space-y-3">
                        <p className="leading-relaxed">{status.text}</p>

                        {status.type === 'info' && (
                          <div className="flex flex-wrap gap-2.5">
                            {mailtoHref && (
                              <a
                                href={mailtoHref}
                                className="btn-purple-gradient inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
                              >
                                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Open in Email App</span>
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={handleCopyMessage}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#7052C8]/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#30245A] transition-colors hover:border-[#7052C8] hover:text-[#7052C8]"
                            >
                              {copied ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                                  <span>Copied Message</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5 text-[#7052C8]" aria-hidden="true" />
                                  <span>Copy Message</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
