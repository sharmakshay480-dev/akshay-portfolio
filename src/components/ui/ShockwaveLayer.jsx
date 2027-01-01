import { useEffect, useState } from 'react';
import gsap from 'gsap';

const SHOCKWAVE_EVENT = 'vfx:shockwave';

/**
 * Fires a global crimson/white shockwave ring pulse + subtle micro camera-shake.
 */
export function triggerShockwave(x, y) {
  if (typeof window === 'undefined') return;
  const cx = typeof x === 'number' && Number.isFinite(x) ? x : window.innerWidth / 2;
  const cy = typeof y === 'number' && Number.isFinite(y) ? y : window.innerHeight / 2;
  window.dispatchEvent(new CustomEvent(SHOCKWAVE_EVENT, { detail: { x: cx, y: cy } }));
}

export default function ShockwaveLayer() {
  const [waves, setWaves] = useState([]);

  useEffect(() => {
    const onShockwave = (e) => {
      const { x, y } = e.detail || {
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
      };
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

      setWaves((prev) => [...prev.slice(-4), { id, x, y }]);

      // Subtle micro camera-shake (±2.5px, 180ms)
      gsap.killTweensOf(document.body);
      gsap.fromTo(
        document.body,
        { x: -2.5, y: 1.5 },
        {
          x: 2.5,
          y: -1.5,
          duration: 0.045,
          repeat: 3,
          yoyo: true,
          ease: 'power1.inOut',
          onComplete: () => {
            gsap.set(document.body, { clearProps: 'transform' });
          },
        }
      );

      setTimeout(() => {
        setWaves((prev) => prev.filter((w) => w.id !== id));
      }, 620);
    };

    window.addEventListener(SHOCKWAVE_EVENT, onShockwave);
    return () => window.removeEventListener(SHOCKWAVE_EVENT, onShockwave);
  }, []);

  if (waves.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9650] overflow-hidden"
    >
      {waves.map((wave) => (
        <div
          key={wave.id}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: wave.x, top: wave.y }}
        >
          {/* Outer Crimson Shockwave */}
          <div className="shockwave-ring-outer h-[360px] w-[360px] rounded-full border-2 border-[#FF2A2A]/90 shadow-[0_0_28px_rgba(255,42,42,0.55)]" />
          {/* Inner Warm-White Shockwave */}
          <div className="shockwave-ring-inner absolute inset-0 h-[360px] w-[360px] rounded-full border border-[#F2EFE9]/85" />
        </div>
      ))}
    </div>
  );
}
