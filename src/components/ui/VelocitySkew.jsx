import { useEffect, useRef } from 'react';
import { useLenis } from '../layout/SmoothScroll';

export default function VelocitySkew({ children, className = '' }) {
  const wrapRef = useRef(null);
  const lenis = useLenis();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;

    let targetSkew = 0;
    let currentSkew = 0;
    let rafId = null;

    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

    const onLenisScroll = ({ velocity }) => {
      targetSkew = clamp((velocity || 0) * 0.08, -2.5, 2.5);
    };

    if (lenis) {
      lenis.on('scroll', onLenisScroll);
    }

    const tick = () => {
      currentSkew += (targetSkew - currentSkew) * 0.1;
      targetSkew *= 0.9;

      if (Math.abs(currentSkew) < 0.01) {
        currentSkew = 0;
      }

      el.style.transform =
        currentSkew === 0 ? 'none' : `skewY(${currentSkew.toFixed(3)}deg)`;

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (lenis) lenis.off('scroll', onLenisScroll);
      if (rafId) cancelAnimationFrame(rafId);
      el.style.transform = 'none';
    };
  }, [lenis]);

  return (
    <div ref={wrapRef} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
