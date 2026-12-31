export default function PerspectiveText({
  label,
  label2,
  href,
  onClick,
  className = '',
  accentHover = true,
  align = 'center',
  cursorLabel = 'OPEN',
}) {
  const secondaryLabel = label2 || label;

  const alignClasses = {
    start: 'items-start text-left',
    center: 'items-center text-center',
    end: 'items-end text-right',
  }[align] || 'items-center text-center';

  const content = (
    <span
      className={`group relative inline-flex flex-col justify-center overflow-hidden ${alignClasses} ${className}`}
      style={{ perspective: '600px' }}
    >
      <span
        className="relative flex flex-col justify-center transition-transform duration-[450ms] ease-[cubic-bezier(0.4,0,0.1,1)] group-hover:[transform:rotateX(90deg)]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <span className="inline-block uppercase transition-all duration-[450ms] ease-[cubic-bezier(0.4,0,0.1,1)] group-hover:-translate-y-full group-hover:opacity-0">
          {label}
        </span>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 top-0 inline-block origin-bottom uppercase opacity-0 transition-all duration-[450ms] ease-[cubic-bezier(0.4,0,0.1,1)] [transform:rotateX(-90deg)_translateY(50%)] group-hover:opacity-100 ${
            accentHover ? 'text-[#FF2A2A]' : 'text-[#F4F4F5]'
          }`}
        >
          {secondaryLabel}
        </span>
      </span>
    </span>
  );

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('mailto:');
    return (
      <a
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        data-cursor={cursorLabel}
        aria-label={label}
        className="inline-flex text-[#F4F4F5] no-underline"
      >
        {content}
      </a>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        data-cursor={cursorLabel}
        className="inline-flex bg-transparent text-[#F4F4F5]"
      >
        {content}
      </button>
    );
  }

  return content;
}
