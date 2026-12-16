export function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#7052C8]/25 bg-[#F4F0FF] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#7052C8]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#7052C8]" />
        {eyebrow}
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-[#30245A] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[#4A3D78] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  )
}
