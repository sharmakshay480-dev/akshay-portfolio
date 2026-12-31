import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { portfolioData } from '../../data/portfolioData';

export default function StageLoader({ onComplete }) {
  const rootRef = useRef(null);
  const fullNameRef = useRef(null);
  const roleRef = useRef(null);
  const progressBarRef = useRef(null);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const counter = { value: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete?.();
        },
      });

      tl.to(counter, {
        value: 100,
        duration: 1.8,
        ease: 'power2.inOut',
        onUpdate: () => {
          setPercent(Math.round(counter.value));
        },
      })
        .to(
          progressBarRef.current,
          {
            scaleX: 1,
            duration: 1.8,
            ease: 'power2.inOut',
          },
          0
        )
        .to(fullNameRef.current, {
          yPercent: -100,
          opacity: 0,
          duration: 0.6,
          ease: 'power4.inOut',
        })
        .fromTo(
          roleRef.current,
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.6, ease: 'power4.out' },
          '-=0.35'
        )
        .to(rootRef.current, {
          scale: 0.94,
          borderRadius: '1.25rem',
          duration: 0.45,
          delay: 0.35,
          ease: 'power2.inOut',
        })
        .to(rootRef.current, {
          yPercent: -100,
          duration: 0.65,
          ease: 'power3.inOut',
        });
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[9980] flex flex-col justify-between bg-[#08080A] px-6 py-8 text-[#F4F4F5] md:px-12 md:py-12"
    >
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-[#8E8E93]">
        <span>SYS.INIT // 01</span>
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF2A2A]" />
          PORTFOLIO STAGE
        </span>
      </div>

      <div className="relative overflow-hidden py-4">
        <div ref={fullNameRef}>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-[-0.03em] text-[#F4F4F5] sm:text-6xl md:text-7xl">
            {portfolioData.profile.displayName}
          </h2>
        </div>
        <div ref={roleRef} className="absolute inset-x-0 top-4 opacity-0">
          <p className="font-display text-2xl font-bold uppercase tracking-[-0.02em] text-[#F4F4F5] sm:text-4xl md:text-5xl">
            {portfolioData.profile.shortRole}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="h-[1px] w-full overflow-hidden bg-white/[0.08]">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left scale-x-0 bg-[#FF2A2A] shadow-[0_0_20px_rgba(255,42,42,0.6)]"
          />
        </div>
        <div className="flex items-end justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#8E8E93]">
            PIET · Embedded AI &amp; Systems
          </span>
          <span className="font-mono text-3xl font-semibold tabular-nums tracking-tight text-[#F4F4F5] md:text-5xl">
            {String(percent).padStart(3, '0')}%
          </span>
        </div>
      </div>
    </div>
  );
}
