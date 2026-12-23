export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const isCenter = align === 'center';

  return (
    <div
      className={`${isCenter ? 'mx-auto text-center items-center' : 'text-left items-start'} flex flex-col gap-3 max-w-2xl ${className}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
          <span className="h-px w-6 bg-[#D4AF37]/60" aria-hidden="true" />
          {eyebrow}
          {isCenter && <span className="h-px w-6 bg-[#D4AF37]/60" aria-hidden="true" />}
        </span>
      )}
      <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm leading-relaxed text-[#94A3B8] sm:text-base">{subtitle}</p>
      )}
    </div>
  );
}
