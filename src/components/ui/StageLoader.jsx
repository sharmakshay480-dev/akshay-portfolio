import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function StageLoader({ onComplete }) {
  const rootRef = useRef(null);
  const ringRef = useRef(null);
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const counter = { value: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete?.();
        },
      });

      tl.to(counter, {
        value: 100,
        duration: 1.5,
        ease: 'power2.inOut',
        onUpdate: () => {
          setPercent(Math.round(counter.value));
        },
      })
        .to(
          ringRef.current,
          {
            strokeDashoffset: 0,
            duration: 1.5,
            ease: 'power2.inOut',
          },
          0
        )
        .to(rootRef.current, {
          opacity: 0,
          duration: 0.45,
          delay: 0.15,
          ease: 'power2.out',
        });
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (done) return null;

  const circumference = 2 * Math.PI * 44;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[9950] flex items-center justify-center bg-[#050507] text-[#F4F4F5]"
    >
      {/* Top-Right Crisp Tabular Counter */}
      <div className="absolute right-6 top-6 sm:right-10 sm:top-8">
        <span className="font-mono text-sm font-medium tabular-nums tracking-[0.2em] text-[#F4F4F5] sm:text-base">
          {String(percent).padStart(3, '0')}
        </span>
      </div>

      {/* Centered Thin Glowing Ring */}
      <div className="relative flex h-28 w-28 items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute inset-2 rounded-full bg-[#FF2A2A]/15 blur-xl"
        />
        <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1.25"
          />
          <circle
            ref={ringRef}
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke="#FF2A2A"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
            style={{ filter: 'drop-shadow(0 0 10px rgba(255,42,42,0.75))' }}
          />
        </svg>
        <span className="absolute h-1.5 w-1.5 rounded-full bg-[#FF2A2A] shadow-[0_0_12px_#FF2A2A]" />
      </div>
    </div>
  );
}
