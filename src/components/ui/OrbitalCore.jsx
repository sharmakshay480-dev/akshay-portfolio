import { useEffect, useRef } from 'react';
import { useLenis } from '../layout/SmoothScroll';

export default function OrbitalCore({ className = '' }) {
  const tiltRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const ring3Ref = useRef(null);
  const lenis = useLenis();
  const scrollBoostRef = useRef(0);

  // Track scroll velocity to speed up orbital rotation
  useEffect(() => {
    if (lenis) {
      const onScroll = ({ velocity }) => {
        scrollBoostRef.current = Math.min(6, Math.abs(velocity || 0) * 0.16);
      };
      lenis.on('scroll', onScroll);
      return () => lenis.off('scroll', onScroll);
    }

    let lastY = window.scrollY;
    const onNativeScroll = () => {
      const dy = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      scrollBoostRef.current = Math.min(6, dy * 0.12);
    };
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    return () => window.removeEventListener('scroll', onNativeScroll);
  }, [lenis]);

  // Cursor tilt + 3-ring independent rotation loop
  useEffect(() => {
    const target = { rx: 0, ry: 0 };
    const current = { rx: 0, ry: 0 };
    let a1 = 0;
    let a2 = 45;
    let a3 = 120;
    let rafId = null;

    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      target.ry = clamp(nx * 14, -14, 14);
      target.rx = clamp(-ny * 14, -14, 14);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const tick = () => {
      current.rx += (target.rx - current.rx) * 0.08;
      current.ry += (target.ry - current.ry) * 0.08;
      scrollBoostRef.current *= 0.93;

      const mult = 1 + scrollBoostRef.current;
      a1 = (a1 + 0.35 * mult) % 360;
      a2 = (a2 - 0.52 * mult) % 360;
      a3 = (a3 + 0.24 * mult) % 360;

      if (tiltRef.current) {
        tiltRef.current.style.transform = `perspective(1000px) rotateX(${current.rx.toFixed(2)}deg) rotateY(${current.ry.toFixed(2)}deg)`;
      }
      if (ring1Ref.current) {
        ring1Ref.current.style.transform = `rotateX(62deg) rotateY(18deg) rotateZ(${a1.toFixed(2)}deg)`;
      }
      if (ring2Ref.current) {
        ring2Ref.current.style.transform = `rotateX(-48deg) rotateY(-32deg) rotateZ(${a2.toFixed(2)}deg)`;
      }
      if (ring3Ref.current) {
        ring3Ref.current.style.transform = `rotateX(16deg) rotateY(68deg) rotateZ(${a3.toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex items-center justify-center ${className}`}
    >
      <div
        ref={tiltRef}
        className="relative flex h-[320px] w-[320px] items-center justify-center will-change-transform sm:h-[420px] sm:w-[420px]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Geodesic Core + Engine Thruster Glow Pulse */}
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#FF2A2A]/50 bg-[#FF2A2A]/10 shadow-[0_0_55px_rgba(255,42,42,0.35)]">
          <div className="h-7 w-7 animate-pulse rounded-full bg-[#FF2A2A]/60 blur-sm" />
          <div className="absolute h-3 w-3 rounded-full bg-[#F2EFE9] shadow-[0_0_16px_#FF2A2A]" />
        </div>

        {/* Orbital Ring 1 */}
        <div
          ref={ring1Ref}
          className="absolute inset-4 rounded-full border border-white/[0.16] will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#FF2A2A] shadow-[0_0_12px_#FF2A2A]" />
          <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#F2EFE9]" />
        </div>

        {/* Orbital Ring 2 */}
        <div
          ref={ring2Ref}
          className="absolute inset-10 rounded-full border border-[#FF2A2A]/35 will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <span className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#F2EFE9] shadow-[0_0_10px_#F2EFE9]" />
        </div>

        {/* Orbital Ring 3 */}
        <div
          ref={ring3Ref}
          className="absolute inset-16 rounded-full border border-dashed border-white/[0.22] will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <span className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#FF2A2A] shadow-[0_0_12px_#FF2A2A]" />
        </div>
      </div>
    </div>
  );
}
