interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'start';
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col gap-3 ${align === 'center' ? 'items-center text-center' : 'items-start text-start'}`}
    >
      {eyebrow && (
        <span className={`text-xs font-semibold uppercase tracking-[0.25em] ${light ? 'text-gold' : 'text-gold'}`}>
          {eyebrow}
        </span>
      )}
      <h2
        className={`max-w-2xl font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.75rem] ${
          light ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`max-w-2xl text-base leading-relaxed ${light ? 'text-white/70' : 'text-navy/70'}`}>
          {subtitle}
        </p>
      )}
      <div className={`mt-1 h-1 w-20 rounded-full bg-gold ${align === 'center' ? '' : ''}`} />
    </div>
  );
}
