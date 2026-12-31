import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DEPTH_RINGS = [-120, -320, -540, -760];

export default function SpatialRoom() {
  const cameraSwayRef = useRef(null);
  const corridorRef = useRef(null);

  // Cursor-linked 3D camera sway
  useEffect(() => {
    const target = { rx: 0, ry: 0 };
    const current = { rx: 0, ry: 0 };
    let rafId = null;

    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      target.ry = clamp(nx * 3.2, -3.2, 3.2);
      target.rx = clamp(-ny * 2.6, -2.6, 2.6);
    };

    const onDeviceOrientation = (e) => {
      if (e.beta === null || e.gamma === null) return;
      target.ry = clamp((e.gamma / 45) * 3, -3, 3);
      target.rx = clamp(((e.beta - 45) / 45) * 3, -3, 3);
    };

    const tick = () => {
      current.rx += (target.rx - current.rx) * 0.08;
      current.ry += (target.ry - current.ry) * 0.08;

      if (cameraSwayRef.current) {
        cameraSwayRef.current.style.transform = `rotateX(${current.rx.toFixed(3)}deg) rotateY(${current.ry.toFixed(3)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('deviceorientation', onDeviceOrientation, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('deviceorientation', onDeviceOrientation);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Link room depth to overall page scroll progress
  useEffect(() => {
    const corridor = corridorRef.current;
    if (!corridor) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        corridor,
        { z: 0 },
        {
          z: 420,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.2,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] overflow-hidden"
      style={{ perspective: '1000px' }}
    >
      <div
        ref={cameraSwayRef}
        className="relative h-full w-full will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          ref={corridorRef}
          className="relative h-full w-full will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Receding Grid Floor (rotateX(75deg)) */}
          <div
            className="absolute -left-[25%] bottom-[-15%] h-[130vh] w-[150%] origin-bottom opacity-35"
            style={{
              transform: 'rotateX(75deg) translateZ(-60px)',
              backgroundImage: `
                linear-gradient(to right, rgba(255, 42, 42, 0.28) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255, 255, 255, 0.14) 1px, transparent 1px)
              `,
              backgroundSize: '80px 80px',
              maskImage: 'radial-gradient(ellipse at 50% 35%, black 15%, transparent 72%)',
              WebkitMaskImage: 'radial-gradient(ellipse at 50% 35%, black 15%, transparent 72%)',
            }}
          />

          {/* Receding Ceiling (rotateX(-75deg)) */}
          <div
            className="absolute -left-[25%] top-[-15%] h-[130vh] w-[150%] origin-top opacity-25"
            style={{
              transform: 'rotateX(-75deg) translateZ(-60px)',
              backgroundImage: `
                linear-gradient(to right, rgba(255, 255, 255, 0.14) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255, 42, 42, 0.22) 1px, transparent 1px)
              `,
              backgroundSize: '80px 80px',
              maskImage: 'radial-gradient(ellipse at 50% 65%, black 15%, transparent 72%)',
              WebkitMaskImage: 'radial-gradient(ellipse at 50% 65%, black 15%, transparent 72%)',
            }}
          />

          {/* Left Side Wall */}
          <div
            className="absolute -top-[10%] left-0 h-[120vh] w-[60vw] origin-left opacity-25"
            style={{
              transform: 'rotateY(78deg) translateZ(-40px)',
              backgroundImage:
                'linear-gradient(to bottom, transparent 48%, rgba(255, 42, 42, 0.35) 50%, transparent 52%)',
            }}
          />

          {/* Right Side Wall */}
          <div
            className="absolute -top-[10%] right-0 h-[120vh] w-[60vw] origin-right opacity-25"
            style={{
              transform: 'rotateY(-78deg) translateZ(-40px)',
              backgroundImage:
                'linear-gradient(to bottom, transparent 48%, rgba(255, 42, 42, 0.35) 50%, transparent 52%)',
            }}
          />

          {/* Staggered Glowing Depth Rings */}
          {DEPTH_RINGS.map((zDepth, idx) => (
            <div
              key={zDepth}
              className="absolute left-1/2 top-1/2 h-[66vh] w-[68vw] -translate-x-1/2 -translate-y-1/2 rounded-xl border"
              style={{
                borderColor:
                  idx % 2 === 0 ? 'rgba(255, 42, 42, 0.14)' : 'rgba(255, 255, 255, 0.06)',
                transform: `translate(-50%, -50%) translateZ(${zDepth}px)`,
                boxShadow:
                  idx % 2 === 0 ? '0 0 36px rgba(255, 42, 42, 0.08)' : undefined,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
