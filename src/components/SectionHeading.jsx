export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = ''
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignClass} ${className}`}>
      {eyebrow && (
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#8A867D] font-medium mb-3">
          {eyebrow}
        </p>
      )}
      {title && (
        <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1D1B] leading-[1.12]">
          {title}
        </h2>
      )}
      {description && (
        <p className="mt-4 text-sm sm:text-base text-[#5C5A54] leading-relaxed font-light">
          {description}
        </p>
      )}
    </div>
  );
}
