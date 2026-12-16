/**
 * Crisp, brand-accurate SVG icons for each listed technical skill.
 */
export function TechIcon({ id, className = 'h-7 w-7' }) {
  switch (id) {
    case 'html':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M5 4L7 25.5L16 28L25 25.5L27 4H5Z" fill="#E34F26" />
          <path d="M16 6V26.2L23.3 24.1L24.9 6H16Z" fill="#EF652A" />
          <path
            d="M10.2 10.5H21.8L21.5 13.3H13.3L13.6 16.2H21.2L20.5 23L16 24.3L11.5 23L11.2 19.3H14L14.2 21L16 21.5L17.8 21L18.1 18.8H11L10.2 10.5Z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'css':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M5 4L7 25.5L16 28L25 25.5L27 4H5Z" fill="#1572B6" />
          <path d="M16 6V26.2L23.3 24.1L24.9 6H16Z" fill="#33A9DC" />
          <path
            d="M10.3 10.5H21.7L21.4 13.3H15.8L21.1 15.6L20.4 23L16 24.3L11.5 23L11.2 19.3H14L14.2 21L16 21.5L17.8 21L18.1 18.3H11.1L11.4 15.6L16.3 13.3H10.5L10.3 10.5Z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#F7DF1E" />
          <path
            d="M17.3 22.8C17.8 23.7 18.7 24.4 20 24.4C21.2 24.4 22.1 23.8 22.1 22.8C22.1 21.8 21.4 21.4 19.8 20.7L19 20.4C16.9 19.5 15.6 18.3 15.6 15.9C15.6 13.7 17.3 12 19.9 12C21.8 12 23.1 12.6 24.1 14.3L21.8 15.8C21.3 14.9 20.7 14.5 19.9 14.5C19 14.5 18.4 15 18.4 15.8C18.4 16.7 19 17.1 20.5 17.7L21.3 18.1C23.8 19.1 25 20.3 25 22.8C25 25.6 22.8 27 19.9 27C17.1 27 15.3 25.7 14.5 24L17.3 22.8ZM9.6 23.1C10 23.9 10.5 24.4 11.4 24.4C12.3 24.4 12.8 24 12.8 22.5V12.2H15.7V22.6C15.7 25.6 13.9 27 11.4 27C9.1 27 7.8 25.8 7.1 24.3L9.6 23.1Z"
            fill="#111827"
          />
        </svg>
      )

    case 'c':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M16 3L27.5 9.5V22.5L16 29L4.5 22.5V9.5L16 3Z" fill="#2563EB" />
          <path d="M27.5 9.5V22.5L16 29V16L27.5 9.5Z" fill="#1D4ED8" />
          <path
            d="M21 12.8C20 11.5 18.3 10.7 16.3 10.7C12.9 10.7 10.3 13 10.3 16C10.3 19 12.9 21.3 16.3 21.3C18.4 21.3 20.1 20.4 21.1 19.1L18.7 17.4C18.1 18.1 17.3 18.5 16.3 18.5C14.6 18.5 13.4 17.4 13.4 16C13.4 14.6 14.6 13.5 16.3 13.5C17.3 13.5 18.1 13.9 18.7 14.6L21 12.8Z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'cpp':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M16 3L27.5 9.5V22.5L16 29L4.5 22.5V9.5L16 3Z" fill="#0284C7" />
          <path d="M27.5 9.5V22.5L16 29V16L27.5 9.5Z" fill="#0369A1" />
          <path
            d="M17.2 13.1C16.4 12 15.1 11.3 13.5 11.3C10.7 11.3 8.7 13.4 8.7 16C8.7 18.6 10.7 20.7 13.5 20.7C15.1 20.7 16.4 20 17.2 18.9L15.1 17.4C14.7 17.9 14.1 18.2 13.5 18.2C12.2 18.2 11.3 17.2 11.3 16C11.3 14.8 12.2 13.8 13.5 13.8C14.2 13.8 14.7 14.1 15.1 14.6L17.2 13.1Z"
            fill="#FFFFFF"
          />
          <path d="M19.5 14V18M17.5 16H21.5M24.5 14V18M22.5 16H26.5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      )

    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M16 3L27 9.3V22.7L16 29L5 22.7V9.3L16 3Z" fill="#16A34A" fillOpacity="0.2" stroke="#22C55E" strokeWidth="1.8" />
          <path
            d="M12.5 20.2V11.8L19.5 20.2V11.8"
            stroke="#4ADE80"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'expressjs':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="7" fill="#1E293B" stroke="#C4B5FD" strokeOpacity="0.4" strokeWidth="1.5" />
          <text x="16" y="19.5" textAnchor="middle" fill="#E2E8F0" fontFamily="monospace" fontWeight="700" fontSize="11.5">
            ex
          </text>
        </svg>
      )

    case 'mongodb':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M16 4C16 4 22.5 10.5 22.5 17.5C22.5 22.3 19.2 25.5 16 27.5C12.8 25.5 9.5 22.3 9.5 17.5C9.5 10.5 16 4 16 4Z"
            fill="#10B981"
          />
          <path d="M16 4C16 4 22.5 10.5 22.5 17.5C22.5 22.3 19.2 25.5 16 27.5V4Z" fill="#059669" />
          <path d="M16 12V28.5" stroke="#D1FAE5" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )

    default:
      return null
  }
}

export function LinkedInIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5ZM6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56ZM8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  )
}

export function GitHubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 8.84 21.49C9.34 21.58 9.52 21.27 9.52 21V19.31C6.73 19.91 6.14 17.97 6.14 17.97C5.68 16.81 5.03 16.5 5.03 16.5C4.12 15.88 5.1 15.9 5.1 15.9C6.1 15.97 6.63 16.93 6.63 16.93C7.52 18.45 8.97 18.01 9.54 17.76C9.63 17.11 9.89 16.67 10.17 16.42C7.95 16.17 5.62 15.31 5.62 11.48C5.62 10.39 6 9.5 6.65 8.8C6.55 8.54 6.2 7.52 6.75 6.14C6.75 6.14 7.59 5.87 9.5 7.16A9.58 9.58 0 0 1 12 6.82C12.85 6.82 13.71 6.94 14.5 7.16C16.41 5.87 17.25 6.14 17.25 6.14C17.8 7.52 17.45 8.54 17.35 8.8C18 9.5 18.38 10.39 18.38 11.48C18.38 15.32 16.04 16.16 13.81 16.41C14.17 16.72 14.49 17.33 14.49 18.27V21C14.49 21.27 14.67 21.59 15.18 21.49A10 10 0 0 0 12 2Z" />
    </svg>
  )
}
