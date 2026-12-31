import { useId, useState } from 'react';
import { motion } from 'framer-motion';

export default function KineticText({
  children,
  className = '',
  style,
  liquid = false,
  waveHeight = -5,
}) {
  const [hovered, setHovered] = useState(false);
  const filterId = useId().replace(/:/g, '');
  const text = typeof children === 'string' ? children : '';

  if (!text) {
    return (
      <span
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`inline-block whitespace-nowrap transition-transform duration-300 ${hovered ? '-translate-y-0.5 scale-[1.02]' : ''} ${className}`}
        style={style}
      >
        {children}
      </span>
    );
  }

  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`inline-flex flex-nowrap items-baseline whitespace-nowrap ${className}`}
      style={{
        ...style,
        filter: liquid && hovered ? `url(#kinetic-${filterId})` : style?.filter,
      }}
    >
      {liquid && (
        <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
          <defs>
            <filter id={`kinetic-${filterId}`}>
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.03 0.09"
                numOctaves="2"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale={hovered ? 5 : 0}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      {text.split('').map((char, idx) => {
        const displayChar = char === ' ' ? '\u00A0' : char;
        return (
          <motion.span
            key={`${idx}-${char}`}
            className="inline-block will-change-transform"
            animate={
              hovered
                ? {
                    y: [0, waveHeight, 0],
                    scaleY: [1, 1.09, 1],
                  }
                : { y: 0, scaleY: 1 }
            }
            transition={{
              duration: 0.42,
              delay: idx * 0.018,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {displayChar}
          </motion.span>
        );
      })}
    </span>
  );
}
