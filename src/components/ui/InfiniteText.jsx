import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function InfiniteText({
  text,
  repeat = 6,
  duration = 18,
  hasStroke = true,
  className = '',
  itemClassName = '',
}) {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        track,
        { xPercent: 0 },
        {
          xPercent: -50,
          duration,
          ease: 'none',
          repeat: -1,
        }
      );
    }, trackRef);

    return () => ctx.revert();
  }, [duration, text, repeat]);

  const renderGroup = (groupKey) =>
    Array.from({ length: repeat }, (_, index) => {
      const isStroked = hasStroke && index % 2 === 1;
      return (
        <div
          key={`${groupKey}-${index}`}
          className={`flex shrink-0 items-center px-6 md:px-10 ${itemClassName}`}
        >
          <span
            className={`font-display text-4xl font-extrabold uppercase tracking-[-0.03em] md:text-6xl ${
              isStroked ? 'text-transparent' : 'text-[#F4F4F5]'
            }`}
            style={
              isStroked
                ? { WebkitTextStroke: '1px rgba(244, 244, 245, 0.25)' }
                : undefined
            }
          >
            {text}
          </span>
          <span
            aria-hidden="true"
            className="ml-6 inline-block h-1.5 w-1.5 rounded-full bg-[#FF2A2A] md:ml-10"
          />
        </div>
      );
    });

  return (
    <div className={`relative w-full overflow-hidden select-none ${className}`}>
      <div ref={trackRef} className="flex w-max whitespace-nowrap will-change-transform">
        <div className="flex items-center">{renderGroup('a')}</div>
        <div className="flex items-center" aria-hidden="true">
          {renderGroup('b')}
        </div>
      </div>
    </div>
  );
}
