import { useEffect, useRef } from 'react';
import { useLenis } from '../layout/SmoothScroll';

export default function KineticRibbon({
  text,
  angle = -2,
  accent = false,
  baseSpeed = 0.65,
}) {
  const trackRef = useRef(null);
  const lenis = useLenis();
  const scrollBoostRef = useRef(0);
  const directionRef = useRef(1);

  useEffect(() => {
    if (lenis) {
      const onScroll = ({ velocity }) => {
        if (Math.abs(velocity) > 0.2) {
          directionRef.current = velocity >= 0 ? 1 : -1;
          scrollBoostRef.current = Math.min(8, Math.abs(velocity) * 0.22);
        }
      };
      lenis.on('scroll', onScroll);
      return () => lenis.off('scroll', onScroll);
    }

    let lastY = window.scrollY;
    const onNativeScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      if (Math.abs(dy) > 1) {
        directionRef.current = dy >= 0 ? 1 : -1;
        scrollBoostRef.current = Math.min(8, Math.abs(dy) * 0.16);
      }
    };
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    return () => window.removeEventListener('scroll', onNativeScroll);
  }, [lenis]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    let offsetPercent = 0;
    let rafId = null;

    const tick = () => {
      scrollBoostRef.current *= 0.92;
      const step = (baseSpeed + scrollBoostRef.current) * 0.045 * directionRef.current;
      offsetPercent -= step;

      if (offsetPercent <= -50) offsetPercent += 50;
      if (offsetPercent > 0) offsetPercent -= 50;

      track.style.transform = `translate3d(${offsetPercent.toFixed(3)}%, 0, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [baseSpeed]);

  const items = Array.from({ length: 6 }, () => text).join(' ');

  return (
    <div
      aria-hidden="true"
      className="relative z-20 -mx-6 my-4 overflow-hidden py-4 select-none sm:-mx-10"
    >
      <div
        className={`w-[112%] -ml-[6%] border-y py-3 backdrop-blur-sm ${
          accent
            ? 'border-[#FF2A2A]/45 bg-[#FF2A2A]/12 text-[#F2EFE9]'
            : 'border-white/[0.1] bg-[#0B0B10]/90 text-[#F2EFE9]'
        }`}
        style={{ transform: `rotate(${angle}deg)` }}
      >
        <div
          ref={trackRef}
          className="flex w-max whitespace-nowrap font-arch text-sm font-bold uppercase tracking-[0.16em] will-change-transform sm:text-base"
        >
          <span className="pr-4">{items}</span>
          <span className="pr-4">{items}</span>
        </div>
      </div>
    </div>
  );
}
