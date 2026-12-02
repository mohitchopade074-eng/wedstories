export default function SectionHeading({
  title,
  description,
  align = 'left',
  className = ''
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-[65ch] ${alignClass} ${className}`}>
      {title && (
        <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-normal text-[var(--ws-ink)] leading-[1.12]">
          {title}
        </h2>
      )}
      {description && (
        <p className="mt-4 text-base text-[var(--ws-text-muted)] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
