import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const TELEMETRY_LINES = [
  'INITIALIZING 3D SPACE...',
  'LOADING AI & IOT MODULES...',
  'SYNCING 2026 ARCHIVE...',
  'READY.',
];

function getTelemetryIndex(pct) {
  if (pct < 30) return 0;
  if (pct < 65) return 1;
  if (pct < 95) return 2;
  return 3;
}

export default function StageLoader({ onComplete }) {
  const rootRef = useRef(null);
  const barRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const counter = { value: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onCompleteRef.current?.();
        },
      });

      tl.to(counter, {
        value: 100,
        duration: 1.25,
        ease: 'power2.inOut',
        onUpdate: () => {
          setPercent(Math.round(counter.value));
        },
      })
        .to(
          barRef.current,
          {
            scaleX: 1,
            duration: 1.25,
            ease: 'power2.inOut',
          },
          0
        )
        .to(rootRef.current, {
          opacity: 0,
          duration: 0.35,
          delay: 0.08,
          ease: 'power2.out',
        });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  if (done) return null;

  const activeLine = TELEMETRY_LINES[getTelemetryIndex(percent)];

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[9950] flex flex-col items-center justify-center bg-[#050507] px-6 text-[#F2EFE9]"
    >
      <div className="w-full max-w-md space-y-4">
        <div className="flex items-center justify-between gap-4 font-mono text-xs tracking-[0.2em] text-[#8E8E93]">
          <span className="truncate text-[#F2EFE9]/90">{activeLine}</span>
          <span className="shrink-0 tabular-nums text-[#FF2A2A]">
            {String(percent).padStart(3, '0')}
          </span>
        </div>

        {/* Razor-thin expanding crimson hairline */}
        <div className="h-[1px] w-full overflow-hidden bg-white/[0.08]">
          <div
            ref={barRef}
            className="h-full w-full origin-left scale-x-0 bg-[#FF2A2A] shadow-[0_0_14px_rgba(255,42,42,0.85)]"
          />
        </div>
      </div>
    </div>
  );
}
